import * as THREE from 'three';

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

/** Warm architectural oak plank flooring texture (Floor 88) */
export function makeOakFloorTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#332b24' : '#d9cbb8';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      const toneShift = ((row * 7 + col * 13) % 5) * 4 - 8;
      const baseR = (isNight ? 54 : 216) + toneShift;
      const baseG = (isNight ? 45 : 200) + toneShift;
      const baseB = (isNight ? 38 : 178) + toneShift;
      ctx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
      ctx.fillRect(x, y, 254, plankH - 2);

      ctx.strokeStyle = isNight ? 'rgba(20,14,10,0.22)' : 'rgba(130,98,68,0.14)';
      ctx.lineWidth = 1;
      for (let g = 0; g < 6; g++) {
        const gy = y + 8 + g * 9;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(x + 85, gy + (g % 2 === 0 ? 2 : -2), x + 170, gy - 1, x + 254, gy);
        ctx.stroke();
      }
    }
    ctx.fillStyle = isNight ? 'rgba(10,12,18,0.45)' : 'rgba(110,92,72,0.22)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Honed architectural terrazzo stone tile texture (Floor 88) */
export function makeTerrazzoTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#1e2b42' : '#edf1f6';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = isNight ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const fleckColors = isNight
    ? ['rgba(148,163,184,0.18)', 'rgba(56,189,248,0.14)', 'rgba(15,23,42,0.3)']
    : ['rgba(100,116,139,0.16)', 'rgba(203,213,225,0.45)', 'rgba(180,148,112,0.15)'];
  for (let i = 0; i < 420; i++) {
    const fx = (i * 97) % 512;
    const fy = (i * 193) % 512;
    const r = 1.2 + (i % 3) * 1.1;
    ctx.fillStyle = fleckColors[i % fleckColors.length];
    ctx.fillRect(fx, fy, r, r);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Plush Scandinavian Woven Bouclé / Herringbone Wool Area Rug Texture */
export function makeWovenRugTexture(
  isNight: boolean,
  style: 'oatmeal' | 'slate' | 'warm-sand' | 'sage' | 'terracotta' | 'starlight'
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);

  const palettes = {
    oatmeal: isNight
      ? { base: '#2c3340', yarnA: '#353e4d', yarnB: '#232934', border: '#4b5563', trim: '#8b6f4e' }
      : { base: '#e5ddd0', yarnA: '#ede6db', yarnB: '#d8cebe', border: '#c4b6a0', trim: '#9c7c58' },
    slate: isNight
      ? { base: '#222d40', yarnA: '#2a374e', yarnB: '#1b2434', border: '#384863', trim: '#64748b' }
      : { base: '#cfd8e3', yarnA: '#dae2ec', yarnB: '#c0ccd9', border: '#a3b3c6', trim: '#64748b' },
    'warm-sand': isNight
      ? { base: '#332d28', yarnA: '#3d3630', yarnB: '#29231f', border: '#4e443c', trim: '#a16207' }
      : { base: '#dfd3c3', yarnA: '#e9dfd1', yarnB: '#d2c3b0', border: '#bda990', trim: '#9a6b3e' },
    sage: isNight
      ? { base: '#1a2e2c', yarnA: '#223a38', yarnB: '#132422', border: '#2e4d4a', trim: '#2dd4bf' }
      : { base: '#d7e6e1', yarnA: '#e2efea', yarnB: '#c7dbd4', border: '#a9c7bd', trim: '#0f766e' },
    terracotta: isNight
      ? { base: '#34231d', yarnA: '#402c24', yarnB: '#281a15', border: '#593c30', trim: '#d97706' }
      : { base: '#e6d3c5', yarnA: '#efe0d4', yarnB: '#d8c0ae', border: '#c29c82', trim: '#b45309' },
    starlight: isNight
      ? { base: '#1a223b', yarnA: '#232e4f', yarnB: '#12182b', border: '#33416e', trim: '#e2c07d' }
      : { base: '#dce3f0', yarnA: '#e7edf7', yarnB: '#cdd7e8', border: '#a8b7d4', trim: '#b8944f' },
  };
  const p = palettes[style];

  ctx.fillStyle = p.base;
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 6) {
    for (let x = 0; x < 512; x += 12) {
      const shift = (y / 6) % 2 === 0 ? 0 : 6;
      ctx.fillStyle = (x + y) % 18 === 0 ? p.yarnA : p.yarnB;
      ctx.fillRect((x + shift) % 512, y, 8, 3);
    }
  }

  ctx.fillStyle = isNight ? 'rgba(255,255,255,0.03)' : 'rgba(90,72,52,0.05)';
  for (let i = 0; i < 900; i++) {
    const fx = (i * 131) % 512;
    const fy = (i * 227) % 512;
    ctx.fillRect(fx, fy, 2, 2);
  }

  ctx.strokeStyle = p.border;
  ctx.lineWidth = 18;
  ctx.strokeRect(18, 18, 476, 476);

  ctx.strokeStyle = p.trim;
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, 440, 440);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Architectural Brushed-Bronze & Gold Reception Emblem Plaque Texture (Floor 88) */
export function makeReceptionPlaqueTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 128);
  const grad = ctx.createLinearGradient(0, 0, 512, 128);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(1, '#1e293b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 38px system-ui, -apple-system, sans-serif';
  ctx.fillText('WATCHTOWER AI', 256, 48);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('FLOOR 88 · NORDIC GOVERNANCE SANCTUARY', 256, 90);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Dynamic Real-Time 3D Floor 88 Executive Governance Wall Dashboard Texture */
export function makeGovernanceWallTexture(params: {
  solvedCount: number;
  charter: boolean;
  shadow: boolean;
  euRisk: boolean;
  vendor: boolean;
  gate: boolean;
  mode: 'story' | 'exam';
}): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 576);
  const { solvedCount, charter, shadow, euRisk, vendor, gate, mode } = params;
  const allDone = solvedCount >= 5;

  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#0b1324');
  bg.addColorStop(1, '#132038');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  ctx.strokeStyle = allDone ? '#10b981' : '#38bdf8';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 1000, 552);

  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(24, 24, 976, 86);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#38bdf8';
  ctx.font = '800 20px monospace';
  ctx.fillText(`WATCHTOWER AI · LIVE TELEMETRY · ${mode === 'exam' ? 'AIGP EXAM MODE' : 'STORY MODE'}`, 48, 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('DOMAIN I: AI GOVERNANCE READINESS', 48, 86);

  const pillColor = allDone ? '#059669' : solvedCount >= 3 ? '#2563eb' : '#d97706';
  ctx.fillStyle = pillColor;
  ctx.fillRect(736, 42, 240, 50);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 24px monospace';
  ctx.fillText(allDone ? '5/5 CERTIFIED' : `${solvedCount}/5 KEYS LIT`, 856, 68);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(48, 134, 928, 22);
  ctx.fillStyle = allDone ? '#10b981' : '#38bdf8';
  ctx.fillRect(48, 134, Math.max(24, (solvedCount / 5) * 928), 22);

  const pillars = [
    { num: '01', name: 'RACI Governance Charter', ref: 'NIST GOVERN · 3LoD', ok: charter },
    { num: '02', name: 'AI Inventory & Shadow Guard', ref: 'ISO 42001 · RAG', ok: shadow },
    { num: '03', name: 'EU AI Act Risk Classification', ref: 'Art. 5 & Art. 6(3)', ok: euRisk },
    { num: '04', name: 'Vendor Transparency & GPAI', ref: 'Art. 25 · 10^25 FLOPs', ok: vendor },
    { num: '05', name: 'Pre-Launch Conformity Gate', ref: 'Art. 27 FRIA · CE Mark', ok: gate },
  ];

  pillars.forEach((pl, idx) => {
    const y = 182 + idx * 72;
    ctx.fillStyle = pl.ok ? 'rgba(16, 185, 129, 0.14)' : 'rgba(248, 113, 113, 0.1)';
    ctx.fillRect(48, y, 928, 58);

    ctx.strokeStyle = pl.ok ? 'rgba(16, 185, 129, 0.55)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, y, 928, 58);

    ctx.fillStyle = pl.ok ? '#10b981' : '#f59e0b';
    ctx.beginPath();
    ctx.arc(82, y + 29, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${pl.num} · ${pl.name}`, 112, y + 29);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 18px monospace';
    ctx.fillText(pl.ref, 560, y + 29);

    ctx.textAlign = 'right';
    ctx.fillStyle = pl.ok ? '#34d399' : '#fbbf24';
    ctx.font = '900 20px monospace';
    ctx.fillText(pl.ok ? 'VERIFIED' : 'PENDING', 954, y + 29);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Pale Scandinavian Blonde Birch Plank Flooring Texture (Floor 89 — Domain II) */
export function makeBirchFloorTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#28313b' : '#ebe4d8';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      const shift = ((row * 5 + col * 11) % 5) * 3 - 6;
      const r = (isNight ? 46 : 234) + shift;
      const g = (isNight ? 54 : 226) + shift;
      const b = (isNight ? 64 : 212) + shift;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, 254, plankH - 2);

      ctx.strokeStyle = isNight ? 'rgba(15,23,42,0.18)' : 'rgba(148,136,118,0.12)';
      ctx.lineWidth = 1;
      for (let gLine = 0; gLine < 5; gLine++) {
        const gy = y + 10 + gLine * 10;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(x + 90, gy + 1.5, x + 170, gy - 1.5, x + 254, gy);
        ctx.stroke();
      }
    }
    ctx.fillStyle = isNight ? 'rgba(10,16,26,0.4)' : 'rgba(148,136,120,0.18)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Frosted Ice-Marble & Sea-Glass Cleanroom Concourse Tile Texture (Floor 89) */
export function makeIceMarbleTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#152736' : '#e6f2f5';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = isNight ? 'rgba(45,212,191,0.14)' : 'rgba(13,148,136,0.18)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  ctx.strokeStyle = isNight ? 'rgba(148,163,184,0.09)' : 'rgba(100,116,139,0.12)';
  ctx.lineWidth = 1.5;
  for (let v = 0; v < 14; v++) {
    const startY = (v * 39) % 512;
    ctx.beginPath();
    ctx.moveTo(0, startY);
    ctx.bezierCurveTo(160, startY + 24, 340, startY - 22, 512, startY + 12);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Brushed Silver & Sea-Glass Reception Plaque Texture (Floor 89) */
export function makeFloor89PlaqueTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 128);
  const grad = ctx.createLinearGradient(0, 0, 512, 128);
  grad.addColorStop(0, '#0f1f2e');
  grad.addColorStop(1, '#163242');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#2dd4bf';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f0fdfa';
  ctx.font = '900 36px system-ui, -apple-system, sans-serif';
  ctx.fillText('WATCHTOWER AI', 256, 48);

  ctx.fillStyle = '#5eead4';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('FLOOR 89 · DATA & PRIVACY STUDIO', 256, 90);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Dynamic Real-Time 3D Floor 89 Domain II Data Governance Wall Display Texture */
export function makeDomainTwoWallTexture(params: {
  solvedCount: number;
  vault: boolean;
  pii: boolean;
  lineage: boolean;
  transfers: boolean;
  dataGate: boolean;
  mode: 'story' | 'exam';
}): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 576);
  const { solvedCount, vault, pii, lineage, transfers, dataGate, mode } = params;
  const allDone = solvedCount >= 5;

  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#071b24');
  bg.addColorStop(1, '#0e2a36');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  ctx.strokeStyle = allDone ? '#10b981' : '#2dd4bf';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 1000, 552);

  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(24, 24, 976, 86);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#5eead4';
  ctx.font = '800 20px monospace';
  ctx.fillText(`FLOOR 89 · DATA & PRIVACY LAB · ${mode === 'exam' ? 'AIGP EXAM MODE' : 'STORY MODE'}`, 48, 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('DOMAIN II: DATA GOVERNANCE & PRIVACY', 48, 86);

  const pillColor = allDone ? '#059669' : solvedCount >= 3 ? '#0d9488' : '#d97706';
  ctx.fillStyle = pillColor;
  ctx.fillRect(736, 42, 240, 50);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 24px monospace';
  ctx.fillText(allDone ? '5/5 CERTIFIED' : `${solvedCount}/5 KEYS LIT`, 856, 68);

  ctx.fillStyle = '#13313d';
  ctx.fillRect(48, 134, 928, 22);
  ctx.fillStyle = allDone ? '#10b981' : '#2dd4bf';
  ctx.fillRect(48, 134, Math.max(24, (solvedCount / 5) * 928), 22);

  const pillars = [
    { num: '01', name: 'Lawful Basis & Consent Vault', ref: 'GDPR Art. 5 & 6 · CCPA', ok: vault },
    { num: '02', name: 'HIPAA Safe Harbor & PII Scrubber', ref: '18 IDs · DICOM · PETs', ok: pii },
    { num: '03', name: 'Scraping Opt-Outs & Data Lineage', ref: 'Art. 53 · Synthetic', ok: lineage },
    { num: '04', name: 'Cross-Border Bridge & Art. 22', ref: 'SCCs + TIA · Human Review', ok: transfers },
    { num: '05', name: 'Art. 10 Data Quality & Erasure', ref: 'Art. 10(5) · GDPR Art. 17', ok: dataGate },
  ];

  pillars.forEach((pl, idx) => {
    const y = 182 + idx * 72;
    ctx.fillStyle = pl.ok ? 'rgba(16, 185, 129, 0.16)' : 'rgba(45, 212, 191, 0.08)';
    ctx.fillRect(48, y, 928, 58);

    ctx.strokeStyle = pl.ok ? 'rgba(16, 185, 129, 0.6)' : 'rgba(94, 234, 212, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, y, 928, 58);

    ctx.fillStyle = pl.ok ? '#10b981' : '#fbbf24';
    ctx.beginPath();
    ctx.arc(82, y + 29, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f0fdfa';
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${pl.num} · ${pl.name}`, 112, y + 29);

    ctx.fillStyle = '#99f6e4';
    ctx.font = '700 18px monospace';
    ctx.fillText(pl.ref, 560, y + 29);

    ctx.textAlign = 'right';
    ctx.fillStyle = pl.ok ? '#34d399' : '#fbbf24';
    ctx.font = '900 20px monospace';
    ctx.fillText(pl.ok ? 'VERIFIED' : 'PENDING', 954, y + 29);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Rich Nordic Smoked-Ash / Charcoal Oak Plank Flooring Texture (Floor 90 — Domain III) */
export function makeSmokedOakFloorTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#1f1b1a' : '#4a3d35';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      const shift = ((row * 7 + col * 13) % 5) * 3 - 6;
      const r = (isNight ? 38 : 82) + shift;
      const g = (isNight ? 33 : 68) + shift;
      const b = (isNight ? 31 : 59) + shift;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, 254, plankH - 2);

      ctx.strokeStyle = isNight ? 'rgba(0,0,0,0.22)' : 'rgba(28,20,14,0.16)';
      ctx.lineWidth = 1;
      for (let gLine = 0; gLine < 5; gLine++) {
        const gy = y + 10 + gLine * 10;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(x + 90, gy + 1.8, x + 170, gy - 1.8, x + 254, gy);
        ctx.stroke();
      }
    }
    ctx.fillStyle = isNight ? 'rgba(0,0,0,0.45)' : 'rgba(24,18,14,0.25)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Honed Nordic Volcanic Basalt & Warm Copper-Vein Foundry Deck Texture (Floor 90) */
export function makeBasaltFoundryTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#18181b' : '#323033';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = isNight ? 'rgba(217,119,6,0.2)' : 'rgba(194,116,59,0.24)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  ctx.strokeStyle = isNight ? 'rgba(245,158,11,0.08)' : 'rgba(251,191,36,0.09)';
  ctx.lineWidth = 1.5;
  for (let v = 0; v < 12; v++) {
    const startY = (v * 43) % 512;
    ctx.beginPath();
    ctx.moveTo(0, startY);
    ctx.bezierCurveTo(170, startY + 26, 350, startY - 22, 512, startY + 14);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Brushed Copper & Basalt Reception Plaque Texture (Floor 90) */
export function makeFloor90PlaqueTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 128);
  const grad = ctx.createLinearGradient(0, 0, 512, 128);
  grad.addColorStop(0, '#1c1512');
  grad.addColorStop(1, '#312119');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fffbeb';
  ctx.font = '900 36px system-ui, -apple-system, sans-serif';
  ctx.fillText('WATCHTOWER AI', 256, 48);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('FLOOR 90 · AI SAFETY & TESTING FOUNDRY', 256, 90);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Dynamic Real-Time 3D Floor 90 Domain III AI Safety Foundry Wall Display Texture */
export function makeDomainThreeWallTexture(params: {
  solvedCount: number;
  architecture: boolean;
  fairness: boolean;
  redTeam: boolean;
  xai: boolean;
  deployGate: boolean;
  mode: 'story' | 'exam';
}): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 576);
  const { solvedCount, architecture, fairness, redTeam, xai, deployGate, mode } = params;
  const allDone = solvedCount >= 5;

  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#18110e');
  bg.addColorStop(1, '#291c15');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  ctx.strokeStyle = allDone ? '#10b981' : '#f59e0b';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 1000, 552);

  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(24, 24, 976, 86);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fbbf24';
  ctx.font = '800 20px monospace';
  ctx.fillText(`FLOOR 90 · AI SAFETY FOUNDRY · ${mode === 'exam' ? 'AIGP EXAM MODE' : 'STORY MODE'}`, 48, 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('DOMAIN III: TRUSTWORTHY AI DEVELOPMENT', 48, 86);

  const pillColor = allDone ? '#059669' : solvedCount >= 3 ? '#d97706' : '#ea580c';
  ctx.fillStyle = pillColor;
  ctx.fillRect(736, 42, 240, 50);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 24px monospace';
  ctx.fillText(allDone ? '5/5 CERTIFIED' : `${solvedCount}/5 KEYS LIT`, 856, 68);

  ctx.fillStyle = '#33221a';
  ctx.fillRect(48, 134, 928, 22);
  ctx.fillStyle = allDone ? '#10b981' : '#f59e0b';
  ctx.fillRect(48, 134, Math.max(24, (solvedCount / 5) * 928), 22);

  const pillars = [
    { num: '01', name: 'Annex IV Blueprints & GPAI 10^25 FLOPs', ref: 'Art. 11, 51 & 55', ok: architecture },
    { num: '02', name: 'Proxy Bias & 4/5ths Fairness Prism', ref: '80% Rule · NIST MEASURE', ok: fairness },
    { num: '03', name: 'Prompt Injection & Red-Team Defense', ref: 'NIST AI 600-1 · OWASP', ok: redTeam },
    { num: '04', name: 'SHAP/LIME XAI & Art. 14/50 Oversight', ref: 'Art. 14 · Art. 50 Mark', ok: xai },
    { num: '05', name: 'Shadow Mode, Concept Drift & Kill Switch', ref: 'Art. 72 & 73 · Rollback', ok: deployGate },
  ];

  pillars.forEach((pl, idx) => {
    const y = 182 + idx * 72;
    ctx.fillStyle = pl.ok ? 'rgba(16, 185, 129, 0.16)' : 'rgba(245, 158, 11, 0.08)';
    ctx.fillRect(48, y, 928, 58);

    ctx.strokeStyle = pl.ok ? 'rgba(16, 185, 129, 0.6)' : 'rgba(251, 191, 36, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, y, 928, 58);

    ctx.fillStyle = pl.ok ? '#10b981' : '#fbbf24';
    ctx.beginPath();
    ctx.arc(82, y + 29, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fffbeb';
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${pl.num} · ${pl.name}`, 112, y + 29);

    ctx.fillStyle = '#fde68a';
    ctx.font = '700 18px monospace';
    ctx.fillText(pl.ref, 560, y + 29);

    ctx.textAlign = 'right';
    ctx.fillStyle = pl.ok ? '#34d399' : '#fbbf24';
    ctx.font = '900 20px monospace';
    ctx.fillText(pl.ok ? 'VERIFIED' : 'PENDING', 954, y + 29);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Pale Moonlit Nordic Ash Wood Plank Flooring Texture (Floor 91 — Starlight Observatory) */
export function makeMoonAshFloorTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#1d2436' : '#dfe4ec';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      const shift = ((row * 9 + col * 11) % 5) * 3 - 6;
      const r = (isNight ? 36 : 220) + shift;
      const g = (isNight ? 44 : 226) + shift;
      const b = (isNight ? 62 : 236) + shift;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, 254, plankH - 2);

      ctx.strokeStyle = isNight ? 'rgba(15,23,42,0.22)' : 'rgba(100,116,139,0.12)';
      ctx.lineWidth = 1;
      for (let gLine = 0; gLine < 5; gLine++) {
        const gy = y + 10 + gLine * 10;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(x + 90, gy + 1.5, x + 170, gy - 1.5, x + 254, gy);
        ctx.stroke();
      }
    }
    ctx.fillStyle = isNight ? 'rgba(8,12,24,0.45)' : 'rgba(100,116,139,0.18)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Midnight-Indigo Starlight Slate with Champagne-Gold Celestial Grid (Floor 91 Central Observatory Deck) */
export function makeStarlightSlateTexture(isNight: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = isNight ? '#0f172e' : '#243152';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = isNight ? 'rgba(226,192,125,0.24)' : 'rgba(226,192,125,0.32)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Tiny champagne starlight flecks embedded in the polished midnight stone
  ctx.fillStyle = 'rgba(254, 243, 199, 0.35)';
  for (let i = 0; i < 120; i++) {
    const sx = (i * 197 + 23) % 512;
    const sy = (i * 313 + 71) % 512;
    ctx.fillRect(sx, sy, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Champagne-Gold & Midnight-Indigo Reception Plaque Texture (Floor 91) */
export function makeFloor91PlaqueTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 128);
  const grad = ctx.createLinearGradient(0, 0, 512, 128);
  grad.addColorStop(0, '#0b1126');
  grad.addColorStop(1, '#1c264a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#e2c07d';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 36px system-ui, -apple-system, sans-serif';
  ctx.fillText('WATCHTOWER AI', 256, 48);

  ctx.fillStyle = '#fde68a';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('FLOOR 91 · STARLIGHT OBSERVATORY', 256, 90);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Dynamic Real-Time 3D Floor 91 Domain IV Operations & Incident Telemetry Wall Texture */
export function makeDomainFourWallTexture(params: {
  solvedCount: number;
  postMarket: boolean;
  incident: boolean;
  audit: boolean;
  changeCtrl: boolean;
  decommission: boolean;
  mode: 'story' | 'exam';
}): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 576);
  const { solvedCount, postMarket, incident, audit, changeCtrl, decommission, mode } = params;
  const allDone = solvedCount >= 5;

  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#090f24');
  bg.addColorStop(1, '#161e40');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  ctx.strokeStyle = allDone ? '#10b981' : '#818cf8';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 1000, 552);

  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(24, 24, 976, 86);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#c7d2fe';
  ctx.font = '800 20px monospace';
  ctx.fillText(`FLOOR 91 · STARLIGHT PENTHOUSE · ${mode === 'exam' ? 'AIGP EXAM MODE' : 'STORY MODE'}`, 48, 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('DOMAIN IV: AI OPS, INCIDENTS & LIFECYCLE', 48, 86);

  const pillColor = allDone ? '#059669' : solvedCount >= 3 ? '#4f46e5' : '#6366f1';
  ctx.fillStyle = pillColor;
  ctx.fillRect(736, 42, 240, 50);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 24px monospace';
  ctx.fillText(allDone ? '5/5 MASTER' : `${solvedCount}/5 KEYS LIT`, 856, 68);

  ctx.fillStyle = '#1e254d';
  ctx.fillRect(48, 134, 928, 22);
  ctx.fillStyle = allDone ? '#10b981' : '#818cf8';
  ctx.fillRect(48, 134, Math.max(24, (solvedCount / 5) * 928), 22);

  const pillars = [
    { num: '01', name: 'Post-Market Telemetry & Drift KPIs', ref: 'Art. 72 · ISO 42001 Cl.9', ok: postMarket },
    { num: '02', name: 'Incident Response & Dual Clocks', ref: 'Art. 73 (2/10/15d) · 72h', ok: incident },
    { num: '03', name: 'Independent Audits & 6-Mo Log Vault', ref: 'Art. 12/19/43 · CAPA', ok: audit },
    { num: '04', name: 'Change Control & Substantial Mod.', ref: 'Art. 25 · Art. 43(4)', ok: changeCtrl },
    { num: '05', name: 'Responsible Decommissioning & Archive', ref: 'Art. 18 (10yr) · Sunset', ok: decommission },
  ];

  pillars.forEach((pl, idx) => {
    const y = 182 + idx * 72;
    ctx.fillStyle = pl.ok ? 'rgba(16, 185, 129, 0.16)' : 'rgba(129, 140, 248, 0.1)';
    ctx.fillRect(48, y, 928, 58);

    ctx.strokeStyle = pl.ok ? 'rgba(16, 185, 129, 0.6)' : 'rgba(165, 180, 252, 0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, y, 928, 58);

    ctx.fillStyle = pl.ok ? '#10b981' : '#e2c07d';
    ctx.beginPath();
    ctx.arc(82, y + 29, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${pl.num} · ${pl.name}`, 112, y + 29);

    ctx.fillStyle = '#c7d2fe';
    ctx.font = '700 18px monospace';
    ctx.fillText(pl.ref, 560, y + 29);

    ctx.textAlign = 'right';
    ctx.fillStyle = pl.ok ? '#34d399' : '#fde68a';
    ctx.font = '900 20px monospace';
    ctx.fillText(pl.ok ? 'VERIFIED' : 'PENDING', 954, y + 29);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
