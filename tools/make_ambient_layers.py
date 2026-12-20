"""Rebuild the 7A layers, then run node tools/make_ambience.js --manifest-only.
Uses the same NumPy and SoundFile dependencies as make_interior_ambience.py.
All inputs are distinct from the outputs so repeated builds never reprocess a mix.
"""
import numpy as np
import soundfile as sf

from make_interior_ambience import RATE, ROOT, muffled, render


def quiet_layers():
    # Unoccupied stone spaces: isolated small sounds, no tonal pad or footsteps.
    render("stone_hush", 101, [
        (4, "crypt_stone_settle_2", .012, -.18, 1400),
        (32, "cave_grit_1", .006, .21, 1600),
        (61, "crypt_stone_settle_4", .009, .06, 1150),
        (88, "cave_grit_3", .006, -.22, 1750),
    ], fade=.38, reflections=[(.052, .20, .46), (.091, .12, -.52)])
    # Guard patrols are scheduled separately. Keep this safe for unstaffed yards.
    render("fort_courtyard", 83, [
        (3, "camp_canvas_3", .018, -.42, 3200),
        (18, "warehouse_beam_2", .011, .26, 1900),
        (35, "camp_canvas_1", .015, .38, 2800),
        (46, "wild_wings_3", .011, -.24, 3500),
        (63, "warehouse_beam_1", .009, -.31, 1800),
        (74, "camp_canvas_4", .016, .35, 3100),
    ], reflections=[(.075, .16, .3)])
    render("stable_stalls", 91, [
        (2, "camp_bedding_2", .016, .23, 2900),
        (11, "stable_tack_4", .011, .31, 3700),
        (24, "home_floorboard_3", .011, -.35, 1800),
        (39, "camp_bedding_1", .018, -.20, 3100),
        (53, "stable_tack_2", .010, -.23, 3400),
        (71, "camp_bedding_4", .015, .14, 2800),
        (82, "warehouse_beam_4", .009, -.35, 1600),
    ])
    render("wood_edge", 89, [
        (3, "wild_brush_4", .026, -.30, 4100),
        (16, "wood_branch_1", .019, .41, 2900),
        (31, "wild_wings_1", .020, -.35, 4500),
        (43, "wild_brush_2", .023, .44, 3700),
        (61, "wood_branch_3", .017, -.12, 2800),
        (76, "wild_brush_1", .028, -.32, 3900),
    ])
    render("wild_ravine", 97, [
        (3, "wild_scree_3", .024, -.40, 3500),
        (21, "cave_grit_4", .016, .27, 2700),
        (42, "wild_scree_1", .019, .37, 3200),
        (67, "cave_grit_2", .013, -.28, 2500),
        (82, "wild_scree_4", .018, -.36, 3300),
    ], reflections=[(.16, .33, .65), (.31, .21, -.56), (.49, .11, .25)])


def write(name, data):
    assert np.isfinite(data).all() and 0 < np.max(abs(data)) < .99
    dest = ROOT / (name + ".ogg")
    sf.write(dest, data, RATE, subtype="OPUS")
    assert sf.info(dest).frames == len(data)


def excerpt(track, name, at, start, duration, gain, fade):
    samples = round(duration * RATE)
    data, rate = sf.read(ROOT / (name + ".ogg"), start=start * RATE, frames=samples, always_2d=True)
    assert rate == RATE and len(data) == samples
    ramp = np.linspace(0, 1, round(fade * RATE))[:, None]
    data[:len(ramp)] *= ramp
    data[-len(ramp):] *= ramp[::-1]
    track[at * RATE:at * RATE + samples] += gain * data


def layered_mixes():
    # Mask the ten-second cricket pattern with irregular windows of different phases.
    marsh = np.zeros((96 * RATE, 2))
    for at, start, length, gain in [(2,1,13,.45), (18,6,9,.31), (32,3,15,.42),
                                     (53,2,11,.36), (69,8,8,.28), (81,4,12,.38)]:
        excerpt(marsh, "marshland_night_crickets_shallowwater_ambience", at, start, length, gain, 2)
    write("marsh_insects", marsh)
    table = np.zeros((86 * RATE, 2))
    for at, start, length, gain in [(3,2,6,.35), (24,11,6,.29), (49,6,5,.31), (72,16,5,.27)]:
        excerpt(table, "ambience_background_coins_shuffling", at, start, length, gain, .25)
    for at, take in [(13,2), (40,4), (61,1)]:
        excerpt(table, "hall_dice_" + str(take), at, 0, 2, .18, .10)
    write("gaming_tables", table)
    # Both source files already loop. Filtering the full cycle preserves their seams.
    for name, source, cutoff in [("curtain_chatter", "ambience_background_chatter", 760),
                                 ("pavilion_camp", "military_camp_ambience", 1050)]:
        write(name, muffled(source, cutoff))


if __name__ == "__main__":
    quiet_layers()
    layered_mixes()
