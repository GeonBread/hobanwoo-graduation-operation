import type { PlayerWeaponStyle, PowerUp } from "../entities";

export const SPECIAL_WEAPON_SECONDS = 10;
type WeaponState = { weaponStyle?: PlayerWeaponStyle; specialWeaponRemaining?: number; powerLevel?: number };
export function effectiveWeaponStyle(player: WeaponState): PlayerWeaponStyle {
  return (player.specialWeaponRemaining ?? 0) > 0 && (player.weaponStyle === 'humanities' || player.weaponStyle === 'arts') ? player.weaponStyle : 'science';
}
export function effectiveWeaponLevel(player: WeaponState): number {
  return effectiveWeaponStyle(player) === 'science' ? Math.max(1, Math.min(5, player.powerLevel ?? 1)) : 5;
}
export function activateSpecialWeapon(player: WeaponState, style: 'humanities' | 'arts') {
  player.weaponStyle = style;
  player.specialWeaponRemaining = SPECIAL_WEAPON_SECONDS;
}
export function tickSpecialWeapon(player: WeaponState, dt: number) {
  player.specialWeaponRemaining = Math.max(0, (player.specialWeaponRemaining ?? 0) - Math.max(0, dt));
  if (!player.specialWeaponRemaining) player.weaponStyle = 'science';
}
/** Conditional drop mix; retain existing heal/satellite odds and split the power pool. */
export function rollWeaponPickup(allowSatellite = false, roll = Math.random()): PowerUp['type'] {
  if (allowSatellite && roll < .18) return 'satellite';
  if (roll < (allowSatellite ? .42 : .34)) return 'heal';
  const powerPool = (roll - (allowSatellite ? .42 : .34)) / (allowSatellite ? .58 : .66);
  return powerPool < .60 ? 'power' : powerPool < .80 ? 'humanities' : 'arts';
}
