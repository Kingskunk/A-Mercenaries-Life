"""Rebuild indoor layers from existing cues (numpy, soundfile with Opus).
Run from the repository, then node tools/make_ambience.js --manifest-only.
"""
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1] / "ambience"
RATE = 48000


def muffled(cue, cutoff, frames=-1):
    data, rate = sf.read(ROOT / (cue + ".ogg"), frames=frames, always_2d=True)
    mono = data.mean(axis=1)
    freq = np.fft.rfftfreq(len(mono), 1 / rate)
    response = freq**2 / (freq**2 + 95**2) / np.sqrt(1 + (freq / cutoff)**6)
    sound = np.fft.irfft(np.fft.rfft(mono) * response, n=len(mono))
    if rate != RATE:
        # Farm carts are 44.1 kHz. Interpolate after low-pass filtering.
        positions = np.arange(round(len(sound) * RATE / rate)) * rate / RATE
        sound = np.interp(positions, np.arange(len(sound)), sound)
    return sound


def settlement(place, source):
    # Keep one uninterrupted street recording. Blend only across the loop seam.
    fade = 4 * RATE
    sound = muffled(source, 1100, 100 * RATE)
    track = sound[fade:].copy()
    angle = np.linspace(0, np.pi / 2, fade)
    track[-fade:] = track[-fade:] * np.cos(angle) + sound[:fade] * np.sin(angle)
    # Keep isolated loud transients from setting the level for the whole street.
    track = .22 * np.tanh(track * (.016 / np.std(track)) / .22)
    # Put the codec boundary at a gentle zero crossing.
    edge = track[:RATE]
    cut = np.argmin(np.abs(edge[:-1]) + np.abs(edge[1:])) + 1
    track = np.roll(track, -cut)
    dest = ROOT / ("interior_" + place + ".ogg")
    sf.write(dest, track, RATE, subtype="OPUS")
    check, rate = sf.read(dest)
    assert rate == RATE and len(check) == 96 * RATE
    levels = np.std(check.reshape(-1, RATE // 4), axis=1)
    assert levels.min() > .001, (place, levels.min())
    print(place, "minimum quarter-second RMS", round(levels.min(), 5), "mean", round(levels.mean(), 5))


def render(name, seconds, events, fade=0.125, reflections=()):
    track = np.zeros((seconds * RATE, 2))
    for start, cue, level, pan, cutoff in events:
        sound = muffled(cue, cutoff)
        ramp = np.linspace(0, 1, min(int(RATE * fade), len(sound) // 2))
        sound[:len(ramp)] *= ramp
        sound[-len(ramp):] *= ramp[::-1]
        # Match perceived event levels without amplifying the gaps between them.
        sound *= min(level / np.sqrt(np.mean(sound**2)), 0.17 / np.max(abs(sound)))
        offset = start * RATE
        for delay, gain, position in [(0, 1, pan), *reflections]:
            start = offset + round(delay * RATE)
            track[start:start + len(sound)] += sound[:, None] * gain * np.sqrt([1-position, 1+position])
    assert not track[:RATE].any() and not track[-RATE:].any()
    dest = ROOT / (name + ".ogg")
    sf.write(dest, track, RATE, subtype="OPUS")
    check, rate = sf.read(dest)
    assert rate == RATE and check.shape == track.shape and np.max(abs(check)) < 0.3
    print(name, seconds, "seconds,", len(events), "events")


def cellar():
    # Only the low, distant wash of traffic through masonry. No close footsteps,
    # drips, knocks or voices that could be mistaken for a clue in Hartwell.
    render("cellar_overhead", 103, [
        (4, "town_wagon_2", .012, -.10, 215),
        (29, "farm_cart_1", .010, .08, 185),
        (48, "town_wagon_4", .013, .12, 230),
        (74, "town_wagon_1", .009, -.12, 195),
        (91, "farm_cart_3", .011, .06, 210),
    ], fade=1.5)


if __name__ == "__main__":
    cellar()
    for place, source in [("city", "city_day"), ("town", "medieval_town_day"),
                          ("village", "small_town_or_large_village_day")]:
        settlement(place, source)
    render("shop_room", 79, [
        (3, "home_floorboard_2", .009, -.24, 2300),
        (18, "warehouse_beam_3", .006, .31, 1600),
        (38, "home_floorboard_4", .008, .12, 2100),
        (51, "home_floorboard_1", .007, -.32, 1900),
        (71, "warehouse_beam_1", .006, -.14, 1800),
    ])
    render("home_room", 97, [
        (5, "warehouse_beam_2", .007, .22, 1500),
        (32, "warehouse_beam_4", .005, -.3, 1700),
        (69, "warehouse_beam_3", .006, .1, 1400),
    ])
    render("interior_canvas", 83, [
        (4, "camp_canvas_1", .008, .24, 2600),
        (28, "camp_canvas_3", .009, -.2, 2400),
        (63, "camp_canvas_4", .007, .12, 2300),
    ])
    render("interior_street", 113, [
        (7, "town_steps_2", .012, -.4, 560),
        (31, "town_wagon_3", .014, .32, 470),
        (64, "town_steps_4", .011, .24, 510),
        (97, "town_wagon_1", .013, -.36, 490),
    ])
