/**
 * Emberfall Tactics — entry point.
 *
 * The playable game ships as a single self-contained file at
 * `game/index.html` (vanilla HTML/CSS/JS, no build step, no dependencies),
 * so it can be opened directly in any modern browser or served statically.
 *
 * Game systems implemented in game/index.html:
 *  - 8x8 grid battlefield with forest (+1 defence), water and rock terrain.
 *  - Four classes per squad: Knight, Archer, Mage, Rider.
 *  - BFS movement ranges, attack ranges, move+attack once per unit per turn.
 *  - AI opponent: advances on weakest units, prefers forest cover,
 *    focus-fires low-HP targets.
 *  - HP bars, damage numbers, battle log, victory/defeat overlay, restart.
 */
export const GAME_ENTRY = "game/index.html";
export const BOARD_SIZE = 8;
export const CLASSES = ["Knight", "Archer", "Mage", "Rider"] as const;

export function launch(): void {
  window.location.href = GAME_ENTRY;
}
