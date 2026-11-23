import type { PlayerWeaponStyle } from '../entities';
declare global {
  var HobanwooWeaponVisuals: {
    projectile(ctx: CanvasRenderingContext2D, bullet: any, x: number, y: number, time?: number): void;
    beam(ctx: CanvasRenderingContext2D, x: number, y: number, targetX: number, targetY: number, time?: number, alpha?: number, options?: { big?: boolean; phase?: number; slot?: number; amp?: number; color?: string; thickness?: number; core?: number; label?: string }): void;
    pickup(ctx: CanvasRenderingContext2D, type: string, x: number, y: number, time?: number): boolean;
    status(ctx: CanvasRenderingContext2D, style: PlayerWeaponStyle, remaining: number, x: number, y: number): void;
  };
}
export function renderSpecialWeaponStatus(engine: any) {
  HobanwooWeaponVisuals.status(engine.ctx, engine.player.weaponStyle, engine.player.specialWeaponRemaining, 14, engine.canvas.height - 62);
}
