// The Velvet Vault — render.js
// One job: paint everything on the canvas — the museum, Vera, Marlow, the
// hotspots, the inventory strip and the dialogue. It only reads state.

import { VIEW, PALETTE, HOTSPOT_HINTS, FLOOR_Y } from './config.js';

const P = PALETTE;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function velvetDrape(ctx, x, y, w, h) {
  const grad = ctx.createLinearGradient(x, y, x + w, y);
  grad.addColorStop(0, P.velvetDark);
  grad.addColorStop(0.5, P.velvet);
  grad.addColorStop(1, P.velvetDark);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(x + (w * i) / 6, y);
    ctx.lineTo(x + (w * i) / 6, y + h);
    ctx.stroke();
  }
  ctx.fillStyle = P.goldDark;
  ctx.fillRect(x, y + h - 6, w, 6);
}

function drawWall(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, P.wallTop);
  wall.addColorStop(1, P.wallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW.W, FLOOR_Y);
  // Wainscot rail.
  ctx.fillStyle = P.goldDark;
  ctx.fillRect(0, FLOOR_Y - 26, VIEW.W, 6);
  // Moonlit arched window.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(560, 60);
  ctx.lineTo(560, 190);
  ctx.lineTo(720, 190);
  ctx.lineTo(720, 60);
  ctx.quadraticCurveTo(640, -10, 560, 60);
  ctx.closePath();
  const moon = ctx.createLinearGradient(560, 0, 720, 190);
  moon.addColorStop(0, '#dfe9ff');
  moon.addColorStop(1, P.moonlight);
  ctx.fillStyle = moon;
  ctx.fill();
  ctx.strokeStyle = P.gold;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(42,30,63,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 20); ctx.lineTo(640, 190); ctx.moveTo(560, 125); ctx.lineTo(720, 125); ctx.stroke();
  ctx.fillStyle = '#f6f1d8';
  ctx.beginPath(); ctx.arc(675, 70, 22, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Velvet drapes framing the window.
  velvetDrape(ctx, 520, 30, 34, 190);
  velvetDrape(ctx, 726, 30, 34, 190);
  // Moonlight pool on the floor.
  ctx.fillStyle = 'rgba(157,184,232,0.10)';
  ctx.beginPath();
  ctx.moveTo(580, FLOOR_Y);
  ctx.lineTo(700, FLOOR_Y);
  ctx.lineTo(760, 800);
  ctx.lineTo(520, 800);
  ctx.closePath();
  ctx.fill();
}

function drawFloor(ctx) {
  const fl = ctx.createLinearGradient(0, FLOOR_Y, 0, VIEW.H);
  fl.addColorStop(0, P.floorTop);
  fl.addColorStop(1, P.floorBottom);
  ctx.fillStyle = fl;
  ctx.fillRect(0, FLOOR_Y, VIEW.W, VIEW.H - FLOOR_Y);
  ctx.strokeStyle = 'rgba(203,184,163,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = FLOOR_Y + 14 + i * 26;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW.W, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(203,184,163,0.15)';
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(640 + i * 90, FLOOR_Y);
    ctx.lineTo(640 + i * 190, VIEW.H);
    ctx.stroke();
  }
  // Crimson runner carpet down the middle.
  ctx.fillStyle = '#5d1a24';
  ctx.beginPath();
  ctx.moveTo(560, FLOOR_Y); ctx.lineTo(720, FLOOR_Y);
  ctx.lineTo(790, VIEW.H); ctx.lineTo(490, VIEW.H);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = P.gold; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(575, FLOOR_Y); ctx.lineTo(505, VIEW.H); ctx.moveTo(705, FLOOR_Y); ctx.lineTo(775, VIEW.H); ctx.stroke();
}

function drawPainting(ctx, state) {
  // Gold frame.
  ctx.fillStyle = P.gold;
  rr(ctx, 244, 144, 182, 222, 6); ctx.fill();
  ctx.fillStyle = '#3a2418';
  ctx.fillRect(254, 154, 162, 202);
  if (state.flags.swapped) {
    // The replica: same pose, wrong smile, flat colours.
    ctx.fillStyle = '#7a2b3a';
    ctx.fillRect(258, 158, 154, 194);
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath(); ctx.ellipse(335, 235, 34, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c1a12';
    ctx.beginPath(); ctx.ellipse(335, 195, 36, 26, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c1a12';
    ctx.beginPath(); ctx.ellipse(322, 232, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(348, 232, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2c1a12'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(335, 258, 16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = '#d9a441';
    ctx.font = 'italic 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('— a copy —', 335, 345);
  } else {
    // The real Duchess: velvet gown, knowing smile, painted light.
    const gown = ctx.createLinearGradient(258, 158, 412, 352);
    gown.addColorStop(0, '#8a2432');
    gown.addColorStop(1, '#3d0f1c');
    ctx.fillStyle = gown;
    ctx.fillRect(258, 158, 154, 194);
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath(); ctx.ellipse(335, 230, 30, 40, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4ead8';
    ctx.beginPath(); ctx.ellipse(335, 190, 34, 24, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d1428';
    ctx.beginPath(); ctx.ellipse(324, 228, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(346, 228, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a2432'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(335, 250, 12, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.arc(335, 305, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.gold;
    ctx.font = 'italic 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('The Duchess, 1887', 335, 345);
  }
  // Plaque.
  ctx.fillStyle = P.goldDark;
  ctx.fillRect(300, 372, 70, 16);
  ctx.fillStyle = P.ink;
  ctx.font = '11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('DUCHESS', 335, 384);
}

function drawDesk(ctx, state) {
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(60, 500, 180, 16);
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(70, 516, 12, 44);
  ctx.fillRect(218, 516, 12, 44);
  // Curator's notes, glowing faintly when unread.
  ctx.save();
  ctx.translate(150, 470);
  ctx.rotate(-0.06);
  ctx.fillStyle = state.flags.readNote ? '#e8dcc0' : '#f4ead8';
  ctx.fillRect(-34, -22, 68, 44);
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 1;
  ctx.strokeRect(-34, -22, 68, 44);
  ctx.strokeStyle = '#3a2418';
  ctx.beginPath();
  ctx.moveTo(-26, -10); ctx.lineTo(26, -10);
  ctx.moveTo(-26, 0); ctx.lineTo(20, 0);
  ctx.moveTo(-26, 10); ctx.lineTo(26, 10);
  ctx.stroke();
  ctx.restore();
  if (!state.flags.readNote) {
    ctx.fillStyle = 'rgba(255,220,120,0.5)';
    ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('✦ read the note ✦', 150, 440);
  }
  // Brass lamp.
  ctx.strokeStyle = P.gold; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(210, 500); ctx.lineTo(210, 462); ctx.stroke();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath(); ctx.moveTo(196, 462); ctx.lineTo(224, 462); ctx.lineTo(218, 444); ctx.lineTo(202, 444); ctx.closePath(); ctx.fill();
}

function drawCase(ctx, state) {
  ctx.fillStyle = 'rgba(200,220,255,0.14)';
  ctx.fillRect(880, 380, 150, 150);
  ctx.strokeStyle = P.gold; ctx.lineWidth = 4;
  ctx.strokeRect(880, 380, 150, 150);
  ctx.fillStyle = '#2c2138';
  ctx.fillRect(872, 530, 166, 14);
  ctx.fillStyle = P.goldDark;
  ctx.fillRect(872, 544, 166, 8);
  if (!state.flags.caseCut) {
    ctx.save();
    ctx.translate(955, 450);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = 'rgba(190,220,255,0.9)';
    ctx.fillRect(-16, -16, 32, 32);
    ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.arc(945, 440, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = P.inkDim;
  ctx.font = '12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('GLASS STAR — REPLICA', 955, 572);
}

function drawVault(ctx, state) {
  ctx.fillStyle = '#3c3a44';
  rr(ctx, 1080, 190, 140, 330, 10); ctx.fill();
  ctx.strokeStyle = P.gold; ctx.lineWidth = 5;
  rr(ctx, 1080, 190, 140, 330, 10); ctx.stroke();
  // Rivets.
  ctx.fillStyle = P.goldDark;
  for (const [rx, ry] of [[1092, 202], [1208, 202], [1092, 508], [1208, 508]]) {
    ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 2); ctx.fill();
  }
  if (state.flags.vaultOpen) {
    ctx.fillStyle = '#0a0612';
    rr(ctx, 1096, 230, 108, 240, 6); ctx.fill();
    // The Velvet Star glowing inside.
    const glow = ctx.createRadialGradient(1150, 340, 4, 1150, 340, 60);
    glow.addColorStop(0, 'rgba(190,120,255,0.95)');
    glow.addColorStop(1, 'rgba(190,120,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(1150, 340, 60, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(1150, 340);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#c98cff';
    ctx.fillRect(-18, -18, 36, 36);
    ctx.restore();
    ctx.fillStyle = P.ink;
    ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('TAKE THE STAR', 1150, 500);
  } else {
    // Dial.
    ctx.fillStyle = '#191420';
    ctx.beginPath(); ctx.arc(1150, 330, 52, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = P.gold; ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.fillStyle = P.gold;
      ctx.beginPath();
      ctx.arc(1150 + Math.cos(a) * 42, 330 + Math.sin(a) * 42, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(1150, 330); ctx.lineTo(1150 + 26, 330 - 30); ctx.stroke();
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(state.flags.dialOpen ? (state.flags.dialEntry || '____').split('').join(' ') : 'VAULT', 1150, 430);
    ctx.fillStyle = P.inkDim;
    ctx.font = '12px Georgia, serif';
    ctx.fillText('four digits · a year', 1150, 452);
  }
}

function drawLasers(ctx, state) {
  const on = state.lasers.on;
  ctx.save();
  ctx.globalAlpha = on ? 0.95 : 0.12;
  ctx.strokeStyle = on ? '#ff2e3e' : '#7a2b33';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const y = 478 + i * 14;
    ctx.beginPath(); ctx.moveTo(1012, y); ctx.lineTo(1218, y); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = on ? P.danger : P.ok;
  ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(on ? '● LASERS LIVE' : '○ lasers dark — now!', 1115, 548);
}

function drawVera(ctx, state) {
  const v = state.vera;
  const bobY = v.walking ? Math.abs(Math.sin(v.bob)) * -6 : 0;
  const x = v.x;
  const y = v.y + bobY;
  ctx.save();
  ctx.translate(x, y);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath(); ctx.ellipse(0, 4, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Burgundy coat.
  ctx.fillStyle = '#6d1f2c';
  ctx.beginPath();
  ctx.moveTo(-14, -78); ctx.lineTo(14, -78); ctx.lineTo(20, -6); ctx.lineTo(-20, -6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4d1220';
  ctx.fillRect(-20, -6, 40, 6);
  // Head + wide-brim hat.
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(0, -92, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c1a12';
  ctx.beginPath(); ctx.ellipse(0, -102, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-11, -122, 22, 20);
  // A glint of the thief's eye.
  ctx.fillStyle = '#1d1428';
  ctx.beginPath(); ctx.arc(5 * v.facing, -94, 2, 0, Math.PI * 2); ctx.fill();
  // Walking legs.
  ctx.strokeStyle = '#2c1a12'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const swing = v.walking ? Math.sin(v.bob) * 10 : 0;
  ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(-6 + swing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -6); ctx.lineTo(6 - swing, 0); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = P.ink;
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Vera', x, y - 132);
}

function drawGuard(ctx, state) {
  const g = state.guard;
  const x = g.x;
  const y = FLOOR_Y;
  const walkSwing = Math.sin(state.timeMs / 160) * 6;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath(); ctx.ellipse(0, 4, 28, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Navy uniform.
  ctx.fillStyle = '#22355e';
  ctx.beginPath();
  ctx.moveTo(-16, -84); ctx.lineTo(16, -84); ctx.lineTo(22, -4); ctx.lineTo(-22, -4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.gold;
  ctx.fillRect(-16, -52, 32, 3);
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(0, -98, 13, 0, Math.PI * 2); ctx.fill();
  // Cap + moustache.
  ctx.fillStyle = '#16233f';
  ctx.beginPath(); ctx.ellipse(0, -108, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-12, -124, 24, 16);
  ctx.fillStyle = '#3a2418';
  ctx.fillRect(-8, -94, 16, 4);
  // Lantern swinging in his hand.
  const lx = 26 * g.dir + Math.sin(state.timeMs / 300) * 4;
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(18 * g.dir, -60); ctx.lineTo(lx, -40); ctx.stroke();
  const glow = ctx.createRadialGradient(lx, -36, 2, lx, -36, 34);
  glow.addColorStop(0, 'rgba(255,217,119,0.85)');
  glow.addColorStop(1, 'rgba(255,217,119,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(lx, -36, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd977';
  ctx.fillRect(lx - 5, -44, 10, 12);
  // Legs.
  ctx.strokeStyle = '#16233f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7, -4); ctx.lineTo(-7 + walkSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7, -4); ctx.lineTo(7 - walkSwing, 0); ctx.stroke();
  ctx.restore();
  // Suspicion meter above his head.
  if (g.suspicion > 8) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(x - 30, y - 150, 60, 8);
    ctx.fillStyle = g.suspicion > 55 ? P.danger : '#ffb84d';
    ctx.fillRect(x - 29, y - 149, 58 * (g.suspicion / 100), 6);
  }
  ctx.fillStyle = P.ink;
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Marlow', x, y - 158);
  if (g.mood === 'wary') {
    ctx.fillStyle = '#ffb84d';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('?', x + 24, y - 132);
  }
  if (g.mood === 'distracted') {
    ctx.fillStyle = P.moonlight;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('♪', x + 24, y - 132);
  }
}

function drawHotspotLabels(ctx, state) {
  ctx.textAlign = 'center';
  for (const h of [
    { id: 'painting', x: 335, y: 130 },
    { id: 'desk', x: 150, y: 420 },
    { id: 'case', x: 955, y: 368 },
    { id: 'vault', x: 1150, y: 178 },
  ]) {
    const active = state.hover === h.id;
    ctx.font = (active ? 'bold ' : '') + '13px Georgia, serif';
    const w = ctx.measureText(HOTSPOT_HINTS[h.id]).width + 16;
    ctx.fillStyle = active ? 'rgba(217,164,65,0.95)' : 'rgba(20,12,30,0.78)';
    rr(ctx, h.x - w / 2, h.y - 16, w, 22, 11); ctx.fill();
    ctx.strokeStyle = active ? '#ffe1a1' : P.goldDark; ctx.lineWidth = 1;
    rr(ctx, h.x - w / 2, h.y - 16, w, 22, 11); ctx.stroke();
    ctx.fillStyle = active ? '#1d1428' : P.ink;
    ctx.fillText(HOTSPOT_HINTS[h.id], h.x, h.y - 1);
  }
  if (state.hover) {
    ctx.fillStyle = 'rgba(20,12,30,0.85)';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('click to walk over and use it', 640, 606);
  }
}

function drawItemIcon(ctx, item, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (item.kind === 'painting') {
    ctx.fillStyle = P.gold; ctx.fillRect(-16, -12, 32, 24);
    ctx.fillStyle = '#7a2b3a'; ctx.fillRect(-13, -9, 26, 18);
    ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.arc(0, -1, 6, 0, Math.PI * 2); ctx.fill();
  } else if (item.kind === 'cutter') {
    ctx.strokeStyle = '#c9d4e8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-12, 10); ctx.lineTo(10, -8); ctx.stroke();
    ctx.fillStyle = '#8a6420'; ctx.fillRect(-14, 8, 8, 6);
    ctx.fillStyle = '#9db8e8'; ctx.beginPath(); ctx.arc(12, -10, 5, 0, Math.PI * 2); ctx.fill();
  } else if (item.kind === 'gem') {
    ctx.save(); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = item.id === 'star' ? '#c98cff' : 'rgba(190,220,255,0.9)';
    ctx.fillRect(-9, -9, 18, 18); ctx.restore();
  }
  ctx.restore();
}

function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(16,10,24,0.92)';
  ctx.fillRect(0, 668, VIEW.W, 62);
  ctx.strokeStyle = P.goldDark; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 668); ctx.lineTo(VIEW.W, 668); ctx.stroke();
  ctx.fillStyle = P.gold;
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('POCKETS', 24, 694);
  state.inventory.forEach((item, i) => {
    const x = 130 + i * 150;
    const selected = state.selectedItem === item.id;
    ctx.fillStyle = selected ? 'rgba(217,164,65,0.35)' : 'rgba(255,255,255,0.06)';
    rr(ctx, x, 676, 140, 46, 8); ctx.fill();
    ctx.strokeStyle = selected ? '#ffe1a1' : P.goldDark; ctx.lineWidth = selected ? 2 : 1;
    rr(ctx, x, 676, 140, 46, 8); ctx.stroke();
    drawItemIcon(ctx, item, x + 24, 699);
    ctx.fillStyle = P.ink;
    ctx.font = '13px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText(item.name, x + 46, 694);
    ctx.fillStyle = P.inkDim;
    ctx.font = '11px Georgia, serif';
    ctx.fillText(selected ? 'armed — click a spot' : 'click to arm', x + 46, 712);
  });
  ctx.fillStyle = P.inkDim;
  ctx.font = 'italic 12px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText('Click a pocket item, then click where to use it.', VIEW.W - 24, 694);
  ctx.fillText('Hover the gallery — the cursor changes over things you can use.', VIEW.W - 24, 712);
}

function drawDialogue(ctx, state) {
  const line = state.timeMs < state.dialogueUntilMs ? state.dialogue : '';
  const msg = state.timeMs < state.messageUntilMs ? state.message : '';
  if (!line && !msg) return;
  ctx.fillStyle = 'rgba(16,10,24,0.94)';
  rr(ctx, 24, 596, VIEW.W - 48, 60, 10); ctx.fill();
  ctx.strokeStyle = P.panelEdge; ctx.lineWidth = 1.5;
  rr(ctx, 24, 596, VIEW.W - 48, 60, 10); ctx.stroke();
  ctx.fillStyle = P.ink;
  ctx.font = 'italic 16px Georgia, serif'; ctx.textAlign = 'left';
  wrapText(ctx, line || msg, 44, 622, VIEW.W - 88, 20);
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, cy);
      line = w;
      cy += lh;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, cy);
}

function drawDial(ctx, state) {
  if (!state.flags.dialOpen) return;
  ctx.fillStyle = 'rgba(8,4,14,0.72)';
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);
  ctx.fillStyle = P.panel;
  rr(ctx, 440, 200, 400, 340, 14); ctx.fill();
  ctx.strokeStyle = P.panelEdge; ctx.lineWidth = 2;
  rr(ctx, 440, 200, 400, 340, 14); ctx.stroke();
  ctx.fillStyle = P.ink;
  ctx.font = 'bold 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE VAULT DIAL', 640, 244);
  ctx.font = 'italic 14px Georgia, serif'; ctx.fillStyle = P.inkDim;
  ctx.fillText('Four digits. The year the Duchess smiled.', 640, 268);
  ctx.fillStyle = '#0a0612';
  rr(ctx, 540, 284, 200, 44, 8); ctx.fill();
  ctx.fillStyle = P.ink;
  ctx.font = 'bold 28px Georgia, monospace';
  ctx.fillText((state.flags.dialEntry || '____').split('').join(' '), 640, 316);
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  digits.forEach((d, i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = 490 + col * 60;
    const y = 360 + row * 64;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    rr(ctx, x, y, 48, 48, 8); ctx.fill();
    ctx.strokeStyle = P.goldDark; ctx.lineWidth = 1;
    rr(ctx, x, y, 48, 48, 8); ctx.stroke();
    ctx.fillStyle = P.ink;
    ctx.font = 'bold 22px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(d, x + 24, y + 32);
  });
  ctx.fillStyle = P.inkDim;
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('click the digits — the curator\'s note knows the year', 640, 512);
}

function drawOverlay(ctx, state) {
  ctx.fillStyle = 'rgba(10,6,18,0.82)';
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);
  ctx.textAlign = 'center';
  if (state.screen === 'title') {
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText('THE VELVET VAULT', 640, 250);
    ctx.fillStyle = P.ink;
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('a museum-heist point & click', 640, 300);
    ctx.font = '17px Georgia, serif'; ctx.fillStyle = P.inkDim;
    ctx.fillText('You are Vera, a retired thief. Tonight, one last job:', 640, 360);
    ctx.fillText('steal the Velvet Star from the vault — without old Marlow noticing.', 640, 388);
    ctx.fillText('Read the curator\'s note. Swap the painting. Mind the lasers.', 640, 416);
    ctx.fillStyle = P.gold;
    rr(ctx, 520, 460, 240, 56, 12); ctx.fill();
    ctx.fillStyle = '#1d1428';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('BEGIN THE NIGHT', 640, 496);
    ctx.fillStyle = P.inkDim;
    ctx.font = '13px Georgia, serif';
    ctx.fillText('click to walk · click a pocket item, then a spot, to use it · ?shot=play for a staged scene', 640, 560);
  } else if (state.screen === 'won') {
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText('THE VELVET STAR IS YOURS', 640, 300);
    ctx.fillStyle = P.ink;
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('Marlow is still admiring your replica. One last job, done perfectly.', 640, 350);
    ctx.font = '17px Georgia, serif'; ctx.fillStyle = P.inkDim;
    ctx.fillText('Click anywhere to case the museum again.', 640, 400);
  } else if (state.screen === 'caught') {
    ctx.fillStyle = P.danger;
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText('CAUGHT!', 640, 300);
    ctx.fillStyle = P.ink;
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('Marlow saw you lingering by the Duchess one time too many.', 640, 350);
    ctx.font = '17px Georgia, serif'; ctx.fillStyle = P.inkDim;
    ctx.fillText('Click anywhere to try the night again.', 640, 400);
  }
}

export function render(ctx, state) {
  ctx.clearRect(0, 0, VIEW.W, VIEW.H);
  drawWall(ctx, state);
  drawFloor(ctx);
  drawPainting(ctx, state);
  drawDesk(ctx, state);
  drawCase(ctx, state);
  drawVault(ctx, state);
  drawLasers(ctx, state);
  drawHotspotLabels(ctx, state);
  drawGuard(ctx, state);
  drawVera(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  drawDial(ctx, state);
  if (state.screen !== 'play') drawOverlay(ctx, state);
}

// Where a staged screenshot should put Vera / the guard / the dialogue.
export function stageShot(state, shot) {
  if (shot === 'play') {
    state.screen = 'play';
    state.vera.x = 420;
    state.vera.targetX = 420;
    state.guard.x = 720;
    state.guard.dir = 1;
    state.guard.suspicion = 30;
    state.lasers.on = false;
    state.lasers.phaseMs = 2400;
    state.dialogue = 'Vera: "The lasers are dark for a breath. The vault dial takes a year — and the note said 1887..."';
    state.dialogueUntilMs = 99999999;
    state.hover = 'vault';
  } else if (shot === 'dial') {
    state.screen = 'play';
    state.flags.readNote = true;
    state.flags.dialOpen = true;
    state.vera.x = 1080;
    state.vera.targetX = 1080;
    state.guard.x = 300;
    state.guard.dir = 1;
    state.lasers.on = false;
    state.lasers.phaseMs = 2400;
    state.dialogue = 'Vera: "The dial waits for four digits. The Duchess smiled in 1887 — that has to be the year."';
    state.dialogueUntilMs = 99999999;
    state.hover = null;
  } else if (shot === 'solved') {
    state.screen = 'won';
    state.flags.vaultOpen = true;
    state.flags.swapped = true;
    state.flags.readNote = true;
    state.flags.starTaken = true;
    state.inventory = [
      { id: 'cutter', name: 'Glass cutter', kind: 'cutter' },
      { id: 'star', name: 'The Velvet Star', kind: 'gem' },
    ];
    state.vera.x = 1120;
    state.vera.targetX = 1120;
    state.guard.x = 360;
    state.guard.distracted = true;
    state.dialogue = 'The Velvet Star is yours. Marlow is still admiring your replica. One last job, done perfectly.';
    state.dialogueUntilMs = 99999999;
  } else {
    state.screen = 'title';
  }
}
