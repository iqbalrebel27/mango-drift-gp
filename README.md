# 🥭 MANGO DRIFT GP — drift to charge, release to BOOST!

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=mango-drift-gp)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/iqbalrebel27/mango-drift-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=mango-drift-gp)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/iqbalrebel27/mango-drift-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=mango-drift-gp)

**Hold SHIFT through the Toucan Hairpin and Mango the toucan's kart
charges blue → gold → red: release for a MINI, SUPER or ULTRA drift
boost. 2 tracks, 12 named zones, 8 racers, 8 items, 3 laps, 36 item
boxes and 90 coins — now in pseudo-3D chase-cam, Mango's kart huge
in the foreground and the whole pack ahead of you.**

You are **Mango**, a toucan with a sunset beak and a number-1 kart,
racing seven animal rivals — Pico the parrot, Luna the cat, Bruno
the bear, Kiki the monkey, Sable the fox, Otto the otter and Nina
the panda — around two circuits you pick on the cover (keys `1`/`2`):
🌴 **Palmito Bay** (Palmito Straight, Toucan Hairpin, Mango Grove,
Coconut Bridge, Lagoon Bend, Sunset Chicane) and 🌋 **Sunset
Volcano** (Ember Straight, Lava Hairpin, Pineapple Ridge, Obsidian
Bridge, Caldera Bend, Twilight Chicane), each with its own sky,
landmark and roadside. Stray off the asphalt and the kart bogs
down; hug the racing line, drift every bend, spend items wisely.

## The race

- **Drift-charge boost (the signature move)** — hold `SHIFT` while
  steering at speed: sparks turn blue, then gold, then red as the
  big DRIFT CHARGE bar fills. Release past the MINI / SUPER / ULTRA
  marks for a matching flame boost. AI rivals drift-boost too.
- **Pseudo-3D chase-cam** — the road bends away from the same spline
  the logic drives on; rival karts, `?` boxes, coins, palms and zone
  billboards all project by real distance ahead.
- **8-racer grid** with live position (POS n/8), lap counter (3
  laps), a live leaderboard, a circuit minimap, zone signs,
  speedometer and race clock — all in one bright frame.
- **8 items** from 36 rainbow `?` boxes: 🥭 Mango Boost, 🌶 Chili
  Rocket, 🥥 Coconut Shield, 🍌 Banana Peel (dropped behind you),
  🌧 Rain Cloud (slows the leader), 🪶 Golden Feather (boost +
  shield), 🍍 Pineapple Bomb (spins the kart ahead) and ⭐ Starfruit
  Star (invincible boost). Trailing racers draw stronger items.
- **90 coins** on the racing line, kart-vs-kart bumps, banana slips
  (a shield eats one), rubber-banding AI that drift-boosts, a
  3-2-1-GO countdown and a confetti podium with full results.
- **9 achievements** plus best time and win count persist in
  `localStorage` between visits.

## Controls

`WASD` / arrow keys drive · `SHIFT` drift (hold, then release) ·
`SPACE` use item · `1`/`2` pick track on the cover · `P` pause · `R` restart. Mouse/touch buttons
under the track mirror every control, and the START / RACE AGAIN
buttons are clickable.

## Play

Open `game/index.html` in a desktop browser — static files, no
network, no build step. Screenshots in `screenshots/` are real
1280×480 renders of the cover, a lap-2 ULTRA drift on Palmito Bay,
a lap-3 chili-rocket moment on Sunset Volcano and the podium
(`?scene=cover|race|items|finish`, `?track=0|1`).
