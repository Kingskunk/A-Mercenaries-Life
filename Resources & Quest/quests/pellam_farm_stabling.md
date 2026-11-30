# Pellam farm: your horse in the byre

Status: **built 2026-11-30** (the designer's go: "Yes, as recommended"). Parent: `FARM_PLAN.md`.

## What it does

- **Free board at Barleycross.** Once the player owns the half share (`pf_owned`), a horse costs nothing while they are at Barleycross (overworld tile `fv`): it lives in the farm's byre. The rule is in one place, `calendar.txt horse_rate_here`, read by both the daily bill (`horse_upkeep`) and the stall page. Elsewhere the board is unchanged (1 copper a day in a village, 2 elsewhere), and so is Barleycross without the farm.
- **The byre stall.** "See to [horse] in the byre" on the farm yard menu (also shown for a recovered stray being led home). It is the shared stall page (`stable_yard.txt st_stall_menu`) in a home mode: the farm sets `stall_home` "pellam_byre" before the gosub and clears it after; the page ignores a stale value anywhere but Barleycross.
  - Title "THE BYRE: THE PELLAM FARM"; the horse stands in the old ox stall (or beside the ox, once there is one).
  - No ostler and no board line. Grooming and an apple as at any stall; a scoop of the farm's own oats is free; a loose shoe is fixed with a tool kit, Mending, or the farrier sent for up the Lane (2 copper, 1 hour); no board to settle.
- **The yard** says the horse looks out over the byre's half-door (or shifts in the straw at night).

## Not built (held for later)

- **Putting the horse to work** while the player walks: it would need a "horse left at the farm" state read by travel pace and every `has_horse` check (95 places). A Phase 6 or later idea.
- **A stable building** on the farm: not needed while the byre has room.

## Checks

7 `pfst_*` play scripts (byre care, the ox line, the farrier, a stale home flag at an inn, free board with and without the farm, the yard's way in). The existing stable, horse, road-pace and river scripts still pass.
