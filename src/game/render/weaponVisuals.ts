/** WEAPON_RENDERER_SELF_CONTAINED_FIX_20261124
 * Artwork is initialized inside this module before GameCanvas can render.
 * No public script, index.html tag or extra JS module is required.
 */
import type { PlayerWeaponStyle } from '../entities';

type WeaponVisualsApi = {
    projectile(ctx: CanvasRenderingContext2D, bullet: any, x: number, y: number, time?: number): void;
    beam(ctx: CanvasRenderingContext2D, x: number, y: number, targetX: number, targetY: number, time?: number, alpha?: number, options?: { big?: boolean; phase?: number; slot?: number; amp?: number; color?: string; thickness?: number; core?: number; label?: string }): void;
    pickup(ctx: CanvasRenderingContext2D, type: string, x: number, y: number, time?: number): boolean;
    status(ctx: CanvasRenderingContext2D, style: PlayerWeaponStyle, remaining: number, x: number, y: number): void;
  };

declare global {
  var HobanwooWeaponVisuals: WeaponVisualsApi;
}

/* Shared Canvas artwork for the main game, CH3 wave iframe and weapon preview. */
export const HobanwooWeaponVisuals: WeaponVisualsApi = (() => {
  const colors = {science:['#39dfff','#b8fbff'],humanities:['#ffbd59','#fff2ba'],arts:['#f26cdb','#d9bbff']};
  function polygon(c, points, fill, stroke='#092238', width=1.8) {
    c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
    c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }
  function line(c,points,color,width=1.4){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  function star(c,x,y,r,color){polygon(c,[[x,y-r],[x+r*.24,y-r*.24],[x+r,y],[x+r*.24,y+r*.24],[x,y+r],[x-r*.24,y+r*.24],[x-r,y],[x-r*.24,y-r*.24]],color,null);}
  function circle(c,x,y,r,fill,stroke: string | null = null,width=1.5){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
  function glyph(c,label,x=0,y=0,size=19,color='#fff4cc'){
    c.fillStyle=color;c.font=`900 ${size}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(label,x,y);
  }
  function jamo(c,label){
    const ink='#ffdd85';c.lineCap='round';
    if(label==='ㅇ'){c.strokeStyle=ink;c.lineWidth=3.4;c.beginPath();c.arc(0,0,8,0,Math.PI*2);c.stroke();}
    else if(label==='ㄴ')line(c,[[-8,-9],[-8,9],[9,9]],ink,3.4);
    else if(label==='ㅁ')line(c,[[-8,-9],[8,-9],[8,9],[-8,9],[-8,-9]],ink,3.4);
    else if(label==='ㅅ'){line(c,[[0,-9],[-9,9]],ink,3.4);line(c,[[0,-9],[9,9]],ink,3.4);}
    else if(label==='ㅎ'){line(c,[[-3,-12],[3,-12]],ink,2.8);line(c,[[-9,-7],[9,-7]],ink,2.8);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(0,4,7,0,Math.PI*2);c.stroke();}
    else line(c,[[-9,-9],[8,-9],[8,9]],ink,3.4);
  }
  function projectile(c,b,x,y,time=0){
    const kind=b.playerBulletKind||b.kind||'gear';
    const style=b.playerWeaponStyle||b.style||(['book','letter','speech'].includes(kind)?'humanities':['palette','janggu','ball','whistle'].includes(kind)?'arts':'science');
    const size=b.playerBulletSize||b.visualSize||20;
    const scale=size/22;
    const rotation=b.playerBulletRotation??time*(kind==='gear'?4:kind==='atom'?1.3:2);
    c.save();c.translate(x,y);c.scale(scale,scale);c.lineJoin='round';c.lineCap='round';c.shadowBlur=0;
    if(style==='science'){
      if(kind==='gear'){
        c.rotate(rotation);
        const teeth=[];for(let i=0;i<48;i++){const a=i*Math.PI/24,r=(i%4===1||i%4===2)?21:16.5;teeth.push([Math.cos(a)*r,Math.sin(a)*r]);}
        polygon(c,teeth,'#153b53','#66eeff',2);
        circle(c,0,0,11,'#0b1c32','#b6faff',1.8);
        for(let i=0;i<3;i++){const a=i*Math.PI*2/3;line(c,[[Math.cos(a)*4,Math.sin(a)*4],[Math.cos(a)*10,Math.sin(a)*10]],'#4b9bb8',2.2);}
        circle(c,0,0,4,'#e7ffff','#49d9ff',1);
        for(let i=0;i<4;i++){const a=i*Math.PI/2;circle(c,Math.cos(a)*13.4,Math.sin(a)*13.4,1.2,'#fff');}
      }else if(kind==='atom'){
        const rings=['#48dfff','#7cf6bd','#97bfff'];
        for(let i=0;i<3;i++){
          const a=i*Math.PI/3+rotation*.18;c.save();c.rotate(a);c.strokeStyle='#071728';c.lineWidth=4;c.beginPath();c.ellipse(0,0,23,8,0,0,Math.PI*2);c.stroke();c.strokeStyle=rings[i];c.lineWidth=1.8;c.stroke();
          const p=time*4+i*2;circle(c,Math.cos(p)*23,Math.sin(p)*8,2.8,'#f4ffff',rings[i],1);c.restore();
        }
        circle(c,-2,1,4.8,'#54dfff','#e1ffff',1.2);circle(c,3,-2,4,'#a0f5bd','#fff',1);
      }else{
        // A readable equation with PCB terminals, rather than another pointed dart.
        c.scale(1.45,1.2);
        polygon(c,[[-28,-12],[-20,-17],[21,-17],[28,-10],[28,12],[20,17],[-21,17],[-28,10]],'#0a273c','#4cceef',1.6);
        for(const side of [-1,1]){line(c,[[side*28,-5],[side*34,-5],[side*34,-12]],'#80f5c4',1.4);circle(c,side*34,-13,1.8,'#aaffdf');line(c,[[side*28,5],[side*34,5],[side*34,11]],'#80f5c4',1.4);}
        glyph(c,'V=IR',0,0,17,'#deffff');line(c,[[-19,11],[15,11]],'#387087',1);
      }
    }else if(style==='humanities'){
      if(kind==='book'){
        c.rotate(Math.sin(rotation*.5)*.09);
        polygon(c,[[-21,-15],[-6,-18],[0,-13],[6,-18],[21,-15],[19,17],[5,15],[0,19],[-5,15],[-19,17]],'#9f343b','#160d1c',2.5);
        polygon(c,[[-18,-13],[-6,-15],[-1,-10],[-1,13],[-6,11],[-17,14]],'#fff5d8','#e4be79',1);
        polygon(c,[[18,-13],[6,-15],[1,-10],[1,13],[6,11],[17,14]],'#ffe5ab','#e4be79',1);
        for(let i=0;i<4;i++){line(c,[[-14,-7+i*5],[-5,-8+i*5]],'#b98452',1);line(c,[[5,-8+i*5],[14,-7+i*5]],'#b98452',1);}
        polygon(c,[[8,-14],[12,-13],[10,4],[7,1]],'#d34e49',null);line(c,[[0,-11],[0,16]],'#80522e',1.5);
      }else if(kind==='letter'){
        // Exposed Korean letter strokes; no common gem/container silhouette.
        c.rotate(Math.sin(rotation*.25)*.12);c.shadowColor='#f7af48';c.shadowBlur=3;jamo(c,b.playerBulletLabel||'ㄱ');c.shadowBlur=0;
        line(c,[[-14,16],[-7,19],[5,18]],'#9b713f',1.4);circle(c,13,-14,1.7,'#ffe6a3');
      }else{
        c.rotate(-.08);c.fillStyle='#fff5d3';c.strokeStyle='#3b2537';c.lineWidth=2.4;c.beginPath();c.roundRect(-21,-16,42,29,10);c.fill();c.stroke();
        polygon(c,[[3,11],[0,23],[14,11]],'#fff5d3','#3b2537',2);line(c,[[4,10],[12,10]],'#fff5d3',3);
        glyph(c,b.playerBulletLabel||'!',0,-1,25,'#9e403b');
      }
    }else{
      if(kind==='palette'){
        c.rotate(rotation*.45);
        c.fillStyle='#ffe6b4';c.strokeStyle='#412338';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-20);c.bezierCurveTo(25,-23,29,5,14,16);c.bezierCurveTo(2,27,-22,15,-22,0);c.bezierCurveTo(-22,-11,-12,-20,0,-20);c.closePath();c.moveTo(-4.5,3);c.ellipse(-9,3,4.5,5.5,0,0,Math.PI*2);c.fill('evenodd');c.stroke();
        for(const [px,py,color] of [[-11,-9,'#ff5d73'],[1,-13,'#ffc43d'],[13,-6,'#59d49a'],[11,7,'#65baff'],[-1,13,'#b083ec']])circle(c,px,py,4.2,color,'#4e293a',.9);
        c.strokeStyle='#9d704a';c.lineWidth=1.3;c.beginPath();c.ellipse(-9,3,4.5,5.5,-.3,0,Math.PI*2);c.stroke();
        // Brush running diagonally across the palette.
        line(c,[[1,11],[22,-18]],'#4d2935',5);line(c,[[1,11],[18,-13]],'#e89857',2.8);polygon(c,[[18,-15],[21,-22],[25,-25],[24,-17]],'#a44c9d','#45263a',1);
      }else if(kind==='janggu'){
        c.rotate(Math.sin(rotation*.4)*.18);
        polygon(c,[[-24,-15],[-10,-9],[0,-5],[10,-9],[24,-15],[24,15],[10,9],[0,5],[-10,9],[-24,15]],'#c36b42','#432533',2.5);
        polygon(c,[[-19,-12],[-4,-4],[4,-4],[19,-12],[19,12],[4,4],[-4,4],[-19,12]],'#9b493c',null);
        for(const side of [-1,1]){c.fillStyle='#fff1c8';c.strokeStyle='#50333a';c.lineWidth=2;c.beginPath();c.ellipse(side*24,0,5,16,0,0,Math.PI*2);c.fill();c.stroke();}
        line(c,[[-20,-11],[20,11],[-20,11],[20,-11],[-20,-11]],'#f4cd88',1.5);line(c,[[0,-5],[0,5]],'#ffad6c',3);
        line(c,[[-10,-21],[17,-16]],'#fff0cd',2.7);circle(c,-11,-21,2.5,'#f6c898');
      }else if(kind==='ball'){
        c.rotate(rotation*.8);circle(c,0,0,19,'#f7fbff','#263947',2.3);
        const pent=[];for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;pent.push([Math.cos(a)*7,Math.sin(a)*7]);}polygon(c,pent,'#25394e',null);
        for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5,px=Math.cos(a)*15,py=Math.sin(a)*15;line(c,[[Math.cos(a)*7,Math.sin(a)*7],[px,py]],'#526779',1.1);c.save();c.translate(px,py);c.rotate(a);polygon(c,[[-4,-4],[3,-5],[4,3],[-4,5]],'#334a61',null);c.restore();}
        line(c,[[-24,-6],[-29,2]],'#7cdcf5',1.8);line(c,[[-24,3],[-28,8]],'#7cdcf5',1.5);
      }else{
        c.rotate(-.4+Math.sin(rotation*.3)*.14);
        circle(c,-7,4,12,'#dce8f7','#3a3151',2.3);
        polygon(c,[[-6,-8],[10,-8],[21,-15],[25,-7],[14,0],[6,12],[-5,14]],'#a9bad8','#3a3151',2.3);
        polygon(c,[[7,-6],[14,-9],[17,-5],[11,-2]],'#263248',null);line(c,[[-10,-3],[-4,-6],[4,-6]],'#fff',2);
        c.strokeStyle='#b39af2';c.lineWidth=1.8;c.beginPath();c.arc(-15,17,4,0,Math.PI*2);c.stroke();
        line(c,[[26,-16],[29,-23]],'#e8baff',2);line(c,[[30,-9],[38,-10]],'#e8baff',2);
      }
    }
    c.restore();
  }
  function pickup(c,type,x,y,time=0){
    if(type!=='humanities'&&type!=='arts')return false;
    const [color,light]=colors[type];
    c.save();c.translate(x,y);c.scale(1+Math.sin(time*3)*.025,1+Math.sin(time*3)*.025);c.lineJoin='round';
    c.shadowBlur=0;
    polygon(c,[[0,-27],[23,-14],[23,14],[0,27],[-23,14],[-23,-14]],'#152339',color,2.5);
    c.shadowBlur=0;
    polygon(c,[[0,-22],[18,-11],[18,11],[0,22],[-18,11],[-18,-11]],'#29304a',color+'66',1);
    c.fillStyle=light;c.font='900 21px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(type==='humanities'?'文':'♫',0,-3);
    c.fillStyle='#fff';c.font='bold 9px sans-serif';c.fillText('LV5 · 10s',0,13);
    c.restore();return true;
  }
  function status(c,style,remaining,x,y){
    if(!(remaining>0)||style==='science')return;
    const color=(colors[style]||colors.science)[0];c.save();c.translate(x,y);
    c.fillStyle='#0b1529ed';c.beginPath();c.roundRect(0,0,174,43,9);c.fill();
    c.strokeStyle=color+'99';c.lineWidth=1;c.stroke();c.fillStyle=color;c.font='bold 13px sans-serif';c.textAlign='left';c.textBaseline='top';
    c.fillText((style==='humanities'?'문과탄':'예체능탄')+' LV5',10,8);
    c.fillStyle='#fff';c.textAlign='right';c.fillText(remaining.toFixed(1)+'s',164,8);
    c.fillStyle='#ffffff22';c.fillRect(10,31,154,3);c.fillStyle=color;c.fillRect(10,31,154*Math.min(1,remaining/10),3);c.restore();
  }
function buildHobanuMusicLaserPath(params) {
    const points = [];
    for (let index = 0; index <= 18; index += 1) {
        const t = index / 18;
        const baseX = params.startX + (params.targetX - params.startX) * t;
        const baseY = params.startY + (params.targetY - params.startY) * t;
        const envelope = Math.sin(t * Math.PI);
        const snake = Math.sin(t * Math.PI * 3.8 +
            params.elapsedMs * 0.018 +
            params.phase +
            params.slot * 0.8) *
            params.amplitude *
            envelope;
        const crackle = Math.sin(t * Math.PI * 11 +
            params.elapsedMs * 0.055 +
            params.phase * 1.5 +
            params.slot * 1.1) *
            (params.big ? 2.6 : 1.8) *
            envelope;
        const branchSpread = (params.slot - 1) * (params.big ? 6 : 4) * envelope;
        points.push({
            x: baseX + snake + crackle + branchSpread,
            y: baseY +
                Math.cos(t * Math.PI * 4.8 +
                    params.elapsedMs * 0.022 +
                    params.phase +
                    params.slot * 0.5) *
                    (params.big ? 2.4 : 1.6) *
                    envelope,
        });
    }
    return points;
}
function drawHobanuMusicLaserDesignOnly(params) {
    const { ctx, points, color, thickness, core, big, elapsedMs } = params;
    if (points.length < 2)
        return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const baseAlpha = ctx.globalAlpha;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = baseAlpha * 0.10;
    strokeHobanuMusicLaserPath(ctx, points, color, thickness + 24);
    ctx.globalAlpha = baseAlpha * 0.18;
    strokeHobanuMusicLaserPath(ctx, points, color, thickness + 12);
    ctx.restore();
    ctx.shadowColor = color;
    ctx.shadowBlur = 0;
    // 원본 SECTION 5의 디자인 계층만 반영:
    // 굵은 검은 외곽선 -> 메인 색상 -> 흰색 코어 -> 얇은 흔들림 하이라이트
    strokeHobanuMusicLaserPath(ctx, points, "#000", thickness);
    ctx.shadowBlur = 12;
    strokeHobanuMusicLaserPath(ctx, points, color, core);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = baseAlpha * 0.92;
    strokeHobanuMusicLaserPath(ctx, points, "#fff", big ? 3.4 : 2.4);
    ctx.globalAlpha = baseAlpha * 0.38;
    drawHobanuMusicLaserJitterHighlight(ctx, params);
    ctx.globalAlpha = baseAlpha;
    drawHobanuMusicLaserMeasureLines(ctx, points, big);
    drawHobanuMusicLaserNotes(ctx, params);
    drawHobanuMusicLaserStartNode(ctx, points[0], color, big);
    drawHobanuMusicLaserEndNode(ctx, params);
    ctx.restore();
}
function strokeHobanuMusicLaserPath(ctx, points, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let index = 1; index < points.length; index += 1) {
        ctx.lineTo(points[index].x, points[index].y);
    }
    ctx.stroke();
}
function drawHobanuMusicLaserJitterHighlight(ctx, params) {
    const { points, big, phase, slot, elapsedMs } = params;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = big ? 1.5 : 1.1;
    ctx.beginPath();
    for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        const jitterX = Math.sin(elapsedMs * 0.11 + phase + slot * 0.7 + index * 0.9) *
            (big ? 2.2 : 1.7);
        const jitterY = Math.cos(elapsedMs * 0.13 + phase + slot * 0.6 + index * 0.8) *
            (big ? 1.5 : 1.1);
        if (index === 0)
            ctx.moveTo(point.x + jitterX, point.y + jitterY);
        else
            ctx.lineTo(point.x + jitterX, point.y + jitterY);
    }
    ctx.stroke();
}
function drawHobanuMusicLaserMeasureLines(ctx, points, big) {
    const indices = big ? [4, 8, 12, 16] : [5, 10, 15];
    for (const rawIndex of indices) {
        const index = Math.min(rawIndex, points.length - 2);
        if (index < 0)
            continue;
        const point = points[index];
        const next = points[index + 1];
        const angle = Math.atan2(next.y - point.y, next.x - point.x);
        const normalX = -Math.sin(angle);
        const normalY = Math.cos(angle);
        const halfLength = big ? 17 : 13;
        ctx.strokeStyle = "#000";
        ctx.lineWidth = big ? 5 : 4;
        ctx.beginPath();
        ctx.moveTo(point.x - normalX * halfLength, point.y - normalY * halfLength);
        ctx.lineTo(point.x + normalX * halfLength, point.y + normalY * halfLength);
        ctx.stroke();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = big ? 2.5 : 2;
        ctx.beginPath();
        ctx.moveTo(point.x - normalX * (halfLength - 2), point.y - normalY * (halfLength - 2));
        ctx.lineTo(point.x + normalX * (halfLength - 2), point.y + normalY * (halfLength - 2));
        ctx.stroke();
    }
}
function drawHobanuMusicLaserNotes(ctx, params) {
    const { points, color, slot, big } = params;
    const indices = big ? [3, 7, 11, 15] : [4, 8, 12];
    for (let noteIndex = 0; noteIndex < indices.length; noteIndex += 1) {
        const index = Math.min(indices[noteIndex], points.length - 2);
        if (index < 0)
            continue;
        const point = points[index];
        const next = points[index + 1];
        const angle = Math.atan2(next.y - point.y, next.x - point.x);
        const normalX = -Math.sin(angle);
        const normalY = Math.cos(angle);
        const side = (noteIndex + slot) % 2 === 0 ? 1 : -1;
        const offset = big ? 16 : 12;
        const glyph = noteIndex % 2 === 0 ? "♪" : "♫";
        drawHobanuMusicLaserNoteGlyph({
            ctx,
            x: point.x + normalX * offset * side,
            y: point.y + normalY * offset * side,
            angle: angle + side * 0.25,
            fontSize: big ? 17 : 14,
            color: noteIndex % 2 === 0 ? "#fff" : color,
            flip: side,
            glyph,
        });
    }
}
function drawHobanuMusicLaserStartNode(ctx, point, color, big) {
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#000";
    ctx.lineWidth = big ? 6 : 5;
    ctx.beginPath();
    ctx.arc(point.x, point.y, big ? 10 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = big ? 4.5 : 3.5;
    ctx.beginPath();
    ctx.arc(point.x, point.y, big ? 5.6 : 4.5, 0, Math.PI * 2);
    ctx.stroke();
}
function drawHobanuMusicLaserEndNode(ctx, params) {
    const { points, color, slot, big, label, elapsedMs } = params;
    const end = points[points.length - 1];
    const outerRadius = big ? 10 : 8;
    const innerRadius = big ? 5 : 4;
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#000";
    ctx.lineWidth = big ? 4.5 : 3.5;
    ctx.beginPath();
    for (let index = 0; index < 8; index += 1) {
        const angle = (Math.PI / 4) * index + elapsedMs * 0.006 + slot * 0.2;
        const radius = index % 2 === 0 ? outerRadius : innerRadius;
        const x = end.x + Math.cos(angle) * radius;
        const y = end.y + Math.sin(angle) * radius;
        if (index === 0)
            ctx.moveTo(x, y);
        else
            ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawHobanuMusicLaserNoteGlyph({
        ctx,
        x: end.x,
        y: end.y - (big ? 10 : 8),
        angle: 0,
        fontSize: big ? 16 : 13,
        color,
        flip: 1,
        glyph: label === "♫" ? "♫" : "♪",
    });
}
function drawHobanuMusicLaserNoteGlyph(params) {
    const { ctx, x, y, angle, fontSize, color, flip, glyph } = params;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(flip, 1);
    ctx.font = `900 ${Math.max(12, Math.round(fontSize))}px Noto Sans KR, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#000";
    ctx.fillStyle = color;
    ctx.strokeText(glyph, 0, 0);
    ctx.fillText(glyph, 0, 0);
    ctx.restore();
}

  // Original pre-patch music laser artwork with additive glow behind the linework.
  function beam(c,x,y,tx,ty,time=0,alpha=1,options: any={}){
    const big=options.big??true,phase=options.phase??0,slot=options.slot??0;
    const points=buildHobanuMusicLaserPath({startX:x,startY:y,targetX:tx,targetY:ty,amplitude:options.amp??(big?16:11),phase,slot,big,elapsedMs:time*1000});
    c.save();c.globalAlpha*=Math.min(1,Math.max(0,alpha));
    drawHobanuMusicLaserDesignOnly({ctx:c,points,color:options.color||'#ff5fd2',thickness:options.thickness??(big?16:11),core:options.core??(big?9:6),phase,slot,big,label:options.label||(big?'♫':'♪'),elapsedMs:time*1000});
    c.restore();
  }
  return {projectile,pickup,status,beam};
})();

// Compatibility with v2 callers that import this file for its side effects.
globalThis.HobanwooWeaponVisuals = HobanwooWeaponVisuals;

export function renderSpecialWeaponStatus(engine: any) {
  HobanwooWeaponVisuals.status(engine.ctx, engine.player.weaponStyle, engine.player.specialWeaponRemaining, 14, engine.canvas.height - 62);
}
