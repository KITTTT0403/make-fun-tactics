# Emberfall Tactics ⚔️

A complete turn-based tactics game in a **single HTML file** — no build step, no
dependencies, no install. Open `index.html` in any modern browser (desktop or
mobile) and play.

## How to play

You command the **blue squad** (Knight 🛡️, Archer 🏹, Mage 🧙, Rider 🐴)
against an AI-controlled red squad on an 8×8 battlefield.

- **Tap/click** one of your units to select it.
- **Blue dots** show where it can move (BFS pathfinding — units and terrain block paths).
- **Red outlines** show enemies in attack range; tap one to attack.
- Each unit may **move once and attack once per turn**, in any order.
- Press **End Turn** and the AI takes its turn: it advances on your weakest
  units, prefers forest cover, and focus-fires low-HP targets.
- **Win** by eliminating the whole enemy squad; lose if yours falls.

## Rules & terrain

| Terrain | Effect |
|---|---|
| 🌲 Forest | +1 defence (takes 1 less damage) |
| 〰️ Water | Impassable |
| 🪨 Rock | Impassable |

| Class | HP | Attack | Move | Range |
|---|---|---|---|---|
| 🛡️ Knight | 16 | 5 | 2 | 1 |
| 🏹 Archer | 9 | 4 | 2 | 3 |
| 🧙 Mage | 8 | 6 | 2 | 2 |
| 🐴 Rider | 12 | 4 | 4 | 1 |

Damage has ±1 variance, so no two battles play out the same.

## Features

- Animated damage numbers, hit shake, HP bars, battle log
- Responsive layout with touch support — plays great on phones
- Unit inspector panel, round counter, victory/defeat overlay, instant restart
- Pure vanilla HTML/CSS/JS in one file (~15 KB)

## Run it

Just open `index.html`, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Repository layout
- `game/index.html` — the complete game (open it in any browser, no build step)
- `src/main.ts` — TypeScript entry point documenting the game modules
- `screenshots/` — gameplay screenshots
- `transcript.md` — AI conversation transcript for this entry
- `vendor/` — no third-party dependencies
