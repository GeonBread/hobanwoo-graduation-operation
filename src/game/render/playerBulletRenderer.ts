import "./weaponVisuals";
/** Shared projectile silhouettes and music beam rendering. */
type GameSceneRenderEngine=any;
function drawHobanuMusicBeam(engine: GameSceneRenderEngine, b: any): void {
  const ctx = engine.ctx;
  const startX = engine.player.x + engine.player.width / 2;
  const startY = engine.player.y - 8;
  const rawTargets = [...(engine.enemies || [])]
    .filter((e: any) => e.active)
    .map((e: any) => {
      const x = e.x + e.width / 2;
      const y = e.y + e.height / 2;
      return { x, y, d: Math.hypot(x - startX, y - startY) };
    })
    .sort((a: any, c: any) => a.d - c.d)
    .slice(0, Math.min(2, b.playerBeamMaxTargets ?? 2));

  if (engine.bossEntity && engine.bossEntity.active) {
    rawTargets.push({
      x: engine.bossEntity.x + engine.bossEntity.width / 2,
      y: engine.bossEntity.y + engine.bossEntity.height / 2,
      d: 0,
    });
  }

  const targets: Array<{ x: number; y: number; slot: number }> = [];
  for (let i = 0; i < Math.min(2, rawTargets.length); i += 1) {
    targets.push({ x: rawTargets[i].x, y: rawTargets[i].y, slot: i });
  }
  if (targets.length === 0) targets.push({ x: startX, y: 40, slot: 0 });

  for (const target of targets) {
    HobanwooWeaponVisuals.beam(ctx, startX, startY, target.x, target.y, performance.now()/1000, Math.min(1,(b.playerBulletLife??.25)/.12), {big:!!b.playerBeamBig,phase:b.playerBeamPhase??0,slot:target.slot,amp:b.playerBeamAmp,color:b.color,thickness:b.playerBeamThickness,core:b.playerBeamCore,label:b.playerBulletLabel});
  }
}

export function renderPlayerBulletByStyle(
  engine: GameSceneRenderEngine,
  b: any,
  cx: number,
  cy: number,
  w2: number,
  h2: number,
): void {
  if (b.playerBulletKind === "musicBeam") {
    drawHobanuMusicBeam(engine, b);
    return;
  }

  HobanwooWeaponVisuals.projectile(engine.ctx, b, cx, cy, performance.now() / 1000);
}
