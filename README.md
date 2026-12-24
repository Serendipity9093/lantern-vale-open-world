# lantern-vale-open-world

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Serendipity9093/lantern-vale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Serendipity9093/lantern-vale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Lantern Vale — Courier of the River Lanterns** is a top-down open-world
delivery adventure in a single self-contained HTML file. You are the vale's
lantern courier on festival day: carry tea, river-silk and lantern oil
between nine landmarks across a 5200×3400 valley, light the Watchtower
beacon, and get home before the Festival of Lanterns begins.

## The world

- A winding Lantern River with two bridges (Stone Bridge, South Ford
  Bridge), a road network, tea terraces, crop fields, bamboo groves,
  blossom trees, meadows and ~80 buildings in village clusters.
- Nine labelled landmarks: Lantern Town, Willow Market, Tea Terraces,
  Eastbank Harbor, Watchtower Hill, Bamboo Hollow, River Shrine and the
  two bridges.
- Eight named villagers who wander their home ground and talk: Elder Mei,
  Merchant Bo, Fisher An, Keeper Rui, Little Fen, Poet Lin, Farmer Tao
  and Smith Gan.
- A five-step linked delivery chain, an animated golden route with the
  distance in paces, a live minimap and a full parchment valley map (M).
- Twelve lost golden lanterns hidden around the vale to collect.
- Three ways to travel: on foot (faster on roads), by lantern cart
  (fastest on roads) and by river boat (the river only — water blocks
  walking except at bridges, and buildings collide).
- A ~5-minute day cycle (dawn, morning, afternoon, dusk, night) with
  stars, fireflies, lit windows and lantern glow, plus periodic rain.
- Procedural canvas art and WebAudio synth sound; no external assets,
  no network requests, deterministic seeded world generation.

## Controls

| Key | Action |
| --- | --- |
| WASD / arrows | Move |
| Shift | Run |
| E | Talk / ride cart / board or dock boat |
| M | Valley map |
| F | Lantern light on/off |
| H | Help overlay |
| N | Mute / unmute sound |
| Esc | Close map, dialogue or help |

Touch devices get a drag joystick plus E and MAP buttons. Progress
(quest step and golden lanterns) is saved in `localStorage`.

## Run it

Open `game/index.html` in any desktop browser — it works fully offline.

To produce the make.fun hand-in bundle (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes
`out/dossier.json` using the vendored `vendor/makefun-game.ts`.

Screenshot presets: `game/index.html?shot=1` … `?shot=4` (Lantern Town at
dusk, sailing to the harbor, the lit beacon at night, the valley map).

## License

MIT — see [LICENSE](LICENSE).
