"""Rebuild sparse indoor layers from existing cues (numpy, soundfile with Opus).
Run from the repository, then node tools/make_ambience.js --manifest-only.
"""
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1] / "ambience"
RATE = 48000


def render(name, seconds, events):
    track = np.zeros((seconds * RATE, 2))
    for start, cue, level, pan, cutoff in events:
        data, rate = sf.read(ROOT / (cue + ".ogg"), always_2d=True)
        assert rate == RATE
        # Remove sub-bass and soften the high end, especially through closed walls.
        mono = data.mean(axis=1)
        freq = np.fft.rfftfreq(len(mono), 1 / RATE)
        response = freq**2 / (freq**2 + 95**2) / np.sqrt(1 + (freq / cutoff)**6)
        sound = np.fft.irfft(np.fft.rfft(mono) * response, n=len(mono))
        ramp = np.linspace(0, 1, RATE // 8)
        sound[:len(ramp)] *= ramp
        sound[-len(ramp):] *= ramp[::-1]
        # Match perceived event levels without amplifying the gaps between them.
        sound *= min(level / np.sqrt(np.mean(sound**2)), 0.17 / np.max(abs(sound)))
        offset = start * RATE
        track[offset:offset + len(sound)] += sound[:, None] * np.sqrt([1-pan, 1+pan])
    assert not track[:RATE].any() and not track[-RATE:].any()
    dest = ROOT / (name + ".ogg")
    sf.write(dest, track, RATE, subtype="OPUS")
    check, rate = sf.read(dest)
    assert rate == RATE and check.shape == track.shape and np.max(abs(check)) < 0.3
    print(name, seconds, "seconds,", len(events), "events")


if __name__ == "__main__":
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
