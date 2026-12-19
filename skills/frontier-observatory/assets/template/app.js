import { TELEMETRY } from './data.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt2 = n => String(n).padStart(2, '0');
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

const P = TELEMETRY.profile;

// ---------- HYDRATE PROFILE & DYNAMIC COPY ----------
document.title = `Frontier 2027 · ${P.ownerName}`;
$('#brandName').textContent = P.brandLabel;
$('#badgeLabel').textContent = P.badgeLabel;
$('#cityCode').textContent = P.cityCode;
$('#heroEyebrow').textContent = P.eyebrow;
$('#heroLede').innerHTML = P.ledeHtml;
$('#heroEssayLink').href = P.essayUrl;
$('#heroEssayLink').textContent = P.essayLabel;
$('#secondaryLink').href = P.secondaryLinkUrl;
$('#secondaryLink').textContent = P.secondaryLinkLabel;
$('#footerEssayLink').href = P.essayUrl;
$('#footerLeft').textContent = P.footerLeft;
$('#footerRight').textContent = P.footerRight;

$('#inflectionTitle').innerHTML = `${TELEMETRY.inflectionCopy.headline}<span>.</span>`;
$('#inflectionDesc').innerHTML = TELEMETRY.inflectionCopy.descHtml;
$('#waveReadout').textContent = TELEMETRY.inflectionCopy.peakBadge;
$('#peakLegend').textContent = TELEMETRY.inflectionCopy.peakLegend;
$('#stealthChip').textContent = `Stealth Floor (${(100 - TELEMETRY.github.stealthRatio).toFixed(1)}% Public)`;
$('#circadianTitle').textContent = `24-HOUR CIRCADIAN RADAR · ${TELEMETRY.localGit.commits2026.toLocaleString()} COMMITS`;
$('#circadianSub').textContent = TELEMETRY.inflectionCopy.circadianSubtitle;
$('#darkMatterChip').textContent = `Dark Matter (${TELEMETRY.github.stealthRatio}% Stealth)`;
$('#galaxyStatus').textContent = `${TELEMETRY.github.totals.y2026.toLocaleString()} CONTRIBUTIONS · ${TELEMETRY.github.orgs.length} ORGS`;
$('#splitDaysBadge').textContent = `${TELEMETRY.localGit.splitDaysPct} SPLIT DAYS`;
$('#brainFreezeTitle').textContent = TELEMETRY.localGit.brainFreezeTitle;
$('#brainFreezeBody').innerHTML = TELEMETRY.localGit.brainFreezeHtml;
$('#fleetSub').textContent = TELEMETRY.agentFleet.subtitle;

$('#granolaEyebrow').textContent = TELEMETRY.granola.sectionEyebrow;
$('#granolaTitle').innerHTML = `${TELEMETRY.granola.headline}<span>.</span>`;
$('#granolaDesc').innerHTML = TELEMETRY.granola.descHtml;
$('#spectrumTopRight').textContent = TELEMETRY.granola.spectrumTopRight;
$('#smokingGunTitle').textContent = TELEMETRY.granola.smokingGunTitle;
$('#smokingGunBody').innerHTML = TELEMETRY.granola.smokingGunHtml;

$('#noteFocus').textContent = TELEMETRY.simulator.baselineFocusNote;
$('#noteSwarms').textContent = TELEMETRY.simulator.baselineSwarmsNote;
$('#notePublic').textContent = TELEMETRY.simulator.baselinePublicNote;
$('#noteEcon').textContent = TELEMETRY.simulator.baselineEconNote;

// Render Hero Telemetry Strip
$('#telemetryStrip').innerHTML = TELEMETRY.kpis.map(k => `
  <a class="kpi" href="${k.href}">
    <span class="micro kpi-label">${k.label}</span>
    <strong class="kpi-val ${k.cls}">${k.val}</strong>
    <span class="kpi-sub">${k.sub}</span>
  </a>
`).join('') + `
  <a class="kpi" href="#protocol">
    <span class="micro kpi-label">06 · 90-Day Protocol</span>
    <strong class="kpi-val hot" id="heroProgress">00 / 18</strong>
    <span class="kpi-sub" id="heroReadiness">1% Readiness: -- / 100</span>
  </a>
`;

// ---------- LIVE LOCAL CLOCK ----------
const clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: P.timeZone || 'UTC', timeStyle: 'medium' });
const tickClock = () => { $('#clock').textContent = clockFmt.format(new Date()); };
tickClock();
setInterval(tickClock, 1000);

// ---------- PERSISTENT CHECKLIST STATE ----------
const storageKey = P.storageKey || 'frontier.observatory.v1';
let done = {};
let storageOk = true;
try { done = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { storageOk = false; }

function totalActionCount() {
  return TELEMETRY.pillars.reduce((s, p) => s + p.actions.length, 0);
}
function completedCount() {
  let n = 0;
  TELEMETRY.pillars.forEach((p, i) => p.actions.forEach((_, j) => { if (done[`${i}-${j}`]) n++; }));
  return n;
}
function pillarScore(i) {
  const base = TELEMETRY.pillars[i].baseScore;
  const total = TELEMETRY.pillars[i].actions.length || 1;
  const checked = TELEMETRY.pillars[i].actions.filter((_, j) => done[`${i}-${j}`]).length;
  return Math.min(100, Math.round(base + checked * ((100 - base) / total)));
}
function overallReadiness() {
  const sum = TELEMETRY.pillars.reduce((acc, _, i) => acc + pillarScore(i), 0);
  return Math.round(sum / TELEMETRY.pillars.length);
}

// ---------- MODAL ----------
const modal = $('#modal');
function openModal(tag, title, html) {
  $('#modalTag').textContent = tag;
  $('#modalBody').innerHTML = `<h2 id="modalTitle">${title}</h2>${html}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
$('#modalClose').onclick = () => modal.close();
modal.onclick = e => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  }
};

// ---------- AMBIENT SYNTH ----------
let audioCtx = null;
const soundBtn = $('#sound');
const speakerPath = 'M3 9h4l5-4v14l-5-4H3z';
soundBtn.innerHTML = svg(speakerPath + 'M16 9l6 6m0-6-6 6');
soundBtn.onclick = async () => {
  if (!audioCtx) {
    audioCtx = new AudioContext();
    const gain = audioCtx.createGain();
    gain.gain.value = 0.025;
    gain.connect(audioCtx.destination);
    [110, 164.81, 220.3, 277.18, 329.4].forEach(f => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(gain);
      osc.start();
    });
  }
  const turningOn = soundBtn.getAttribute('aria-pressed') === 'false';
  if (turningOn) await audioCtx.resume(); else await audioCtx.suspend();
  soundBtn.setAttribute('aria-pressed', String(turningOn));
  soundBtn.innerHTML = svg(speakerPath + (turningOn ? 'M16 8q4 4 0 8m3-11q7 7 0 14' : 'M16 9l6 6m0-6-6 6'));
};

// ---------- BACKGROUND STARFIELD ----------
function drawStarfield() {
  const c = $('#starfield');
  const dpr = Math.min(2, devicePixelRatio || 1);
  c.width = innerWidth * dpr;
  c.height = innerHeight * dpr;
  const ctx = c.getContext('2d');
  let seed = 8821;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const count = Math.min(600, Math.floor((c.width * c.height) / 5200));
  for (let i = 0; i < count; i++) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    const r = Math.pow(rand(), 4) * 1.5 + 0.4;
    const tint = rand() > 0.85 ? '255,165,120' : '196,220,255';
    ctx.fillStyle = `rgba(${tint},${0.14 + rand() * 0.6})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}
drawStarfield();

// ---------- HERO ORBITAL TELEMETRY GLOBE ----------
const heroOrbits = TELEMETRY.heroOrbits;
const orbitPoint = (o, t) => [
  o.u * Math.cos(t) * Math.cos(o.a) - o.v * Math.sin(t) * Math.sin(o.a),
  o.u * Math.cos(t) * Math.sin(o.a) + o.v * Math.sin(t) * Math.cos(o.a)
];

$('#orbitNodes').innerHTML = heroOrbits.map((o, idx) => {
  const [x, y] = orbitPoint(o, o.t0);
  const leftPct = Math.max(14, Math.min(88, 50 + x * 56));
  const topPct = Math.max(14, Math.min(86, 50 + y * 56));
  const isLeft = o.forceLeft || x < 0;
  return `<button class="node ${o.cls} ${isLeft ? 'left' : ''}" data-orbit-idx="${idx}" style="left:${leftPct}%;top:${topPct}%"><i></i><span>${o.name}<small>${o.sub}</small></span></button>`;
}).join('');

$$('#orbitNodes .node').forEach(btn => {
  btn.onclick = () => {
    const o = heroOrbits[+btn.dataset.orbitIdx];
    const g = TELEMETRY.galaxy.find(x => x.id === o.target) || TELEMETRY.galaxy[0];
    openModal(`ORBITAL TELEMETRY · ${g.metric}`, g.name, `
      <p>${g.note}</p>
      <div class="callout-box">
        <span class="micro hot-txt">2027 STRATEGIC VERDICT</span>
        <p>${g.kind === 'exp'
          ? 'Core exponential candidate. Protect uninterrupted deep-work mornings and move to autonomous eval-gated loops.'
          : g.kind === 'probe'
          ? 'High-signal frontier proof. Publish benchmarks publicly to exit private stealth.'
          : 'Gravitational drag. Price on outcome/equity or quarantine to Friday afternoons.'}</p>
      </div>
      ${g.url ? `<p style="margin-top:14px"><a class="source-pill micro" href="${g.url}" target="_blank" rel="noopener">Open live surface ↗</a></p>` : ''}
    `);
  };
});

let orbitRunning = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let orbitElapsed = 0, orbitLast = 0, orbitCtx = null;
const debrisAngles = Array.from({ length: 46 }, (_, i) => ({
  ang: (i / 46) * Math.PI * 2,
  r: 0.78 + ((i * 37) % 10) * 0.009,
  spd: 0.00008 + ((i * 19) % 7) * 0.000018
}));

function resizeOrbit() {
  const c = $('#orbitCanvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  c.width = c.clientWidth * dpr;
  c.height = c.clientHeight * dpr;
  orbitCtx = c.getContext('2d');
  drawOrbit();
}

function drawOrbit() {
  if (!orbitCtx) return;
  const c = $('#orbitCanvas');
  const ctx = orbitCtx;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, c.width, c.height);
  const s = c.width / 1.9;
  ctx.translate(c.width / 2, c.height / 2);
  ctx.scale(s, s);

  ctx.fillStyle = 'rgba(167,139,250,0.42)';
  debrisAngles.forEach(d => {
    const a = d.ang + orbitElapsed * d.spd;
    const x = Math.cos(a) * d.r;
    const y = Math.sin(a) * d.r * 0.38;
    const rx = x * Math.cos(0.35) - y * Math.sin(0.35);
    const ry = x * Math.sin(0.35) + y * Math.cos(0.35);
    ctx.beginPath();
    ctx.arc(rx, ry, 0.0045, 0, Math.PI * 2);
    ctx.fill();
  });

  heroOrbits.forEach((o, i) => {
    ctx.beginPath();
    ctx.ellipse(0, 0, o.u, o.v, o.a, 0, Math.PI * 2);
    ctx.strokeStyle = i === 0 ? 'rgba(255,107,43,0.75)' : i < 3 ? 'rgba(212,229,255,0.34)' : 'rgba(92,200,255,0.28)';
    ctx.lineWidth = (i === 0 ? 1.4 : 0.9) / s * (devicePixelRatio || 1);
    ctx.stroke();

    for (let j = 0; j < 2; j++) {
      const t = orbitElapsed * (0.00022 + i * 0.00005) + j * Math.PI + i * 1.1;
      const [px, py] = orbitPoint(o, t);
      ctx.beginPath();
      ctx.ellipse(0, 0, o.u, o.v, o.a, t - 0.22, t);
      ctx.lineWidth = 0.0038;
      ctx.strokeStyle = o.color;
      ctx.stroke();

      ctx.fillStyle = o.color;
      ctx.shadowColor = o.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(px, py, 0.0062, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });
}

function tickOrbit(ts) {
  if (orbitRunning && !modal.open && ts - orbitLast > 28) {
    orbitElapsed += Math.min(ts - orbitLast, 60);
    orbitLast = ts;
    drawOrbit();
  }
  if (orbitRunning) requestAnimationFrame(tickOrbit);
}
function syncPauseBtn() {
  $('#pauseOrbit').innerHTML = svg(orbitRunning ? 'M8 5v14m8-14v14' : 'M6 4v16l14-8z');
  if (orbitRunning) requestAnimationFrame(tickOrbit);
}
$('#pauseOrbit').onclick = () => { orbitRunning = !orbitRunning; syncPauseBtn(); };
$('#expandOrbit').onclick = () => {
  const on = $('#orbit').classList.toggle('expanded');
  $('#expandOrbit').setAttribute('aria-pressed', String(on));
  setTimeout(resizeOrbit, 480);
};

// ---------- VIZ 2: 36-MONTH SINGULARITY INFLECTION WAVE ----------
let waveMode = 'all';
let waveHoverIdx = -1;
const publicFrac = Math.max(0.005, (100 - TELEMETRY.github.stealthRatio) / 100);

function drawInflection() {
  const canvas = $('#inflectionCanvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const data = TELEMETRY.github.monthly;
  const padL = 44, padR = 20, padT = 28, padB = 34;
  const gw = w - padL - padR, gh = h - padT - padB;
  const maxVal = Math.max(100, ...data.map(d => d.v));
  const maxV = Math.ceil((maxVal * 1.12) / 50) * 50;
  const xAt = i => padL + (i / (data.length - 1)) * gw;
  const yAt = v => padT + gh - (v / maxV) * gh;

  ctx.font = '10px Fragment, monospace';
  ctx.fillStyle = '#7e8a9c';
  [0, 0.25, 0.5, 0.75, 1].forEach(f => {
    const val = Math.round(maxV * f);
    const y = yAt(val);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.fillText(String(val), 6, y + 3);
  });

  [0, 12, 24].forEach((idx, k) => {
    if (idx >= data.length) return;
    const x = xAt(idx);
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(x, padT);
    ctx.lineTo(x, padT + gh);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#9aa6b8';
    ctx.fillText(data[idx].m.slice(0, 4), x + 5, h - 10);
  });

  const novIdx = Math.max(0, data.findIndex(d => d.m === '2025-11'));
  const novX = xAt(novIdx);
  const laserGrad = ctx.createLinearGradient(0, padT, 0, padT + gh);
  laserGrad.addColorStop(0, 'rgba(92,200,255,0.9)');
  laserGrad.addColorStop(1, 'rgba(92,200,255,0.1)');
  ctx.strokeStyle = laserGrad;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(novX, padT - 4);
  ctx.lineTo(novX, padT + gh);
  ctx.stroke();
  ctx.fillStyle = '#5cc8ff';
  ctx.fillText('NOV ’25 · OPUS 4.5', Math.min(w - 150, novX - 42), padT - 10);

  ctx.fillStyle = 'rgba(255,107,43,0.045)';
  ctx.fillRect(novX, padT, w - padR - novX, gh);

  if (waveMode === 'elad') {
    const startBase = Math.max(10, maxV * 0.014);
    const rate = Math.pow((maxV * 0.85) / startBase, 1 / (data.length - 1));
    ctx.beginPath();
    data.forEach((_, i) => {
      const expVal = startBase * Math.pow(rate, i);
      const x = xAt(i), y = yAt(Math.min(maxV, expVal));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = 'rgba(167,139,250,0.85)';
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const areaGrad = ctx.createLinearGradient(0, padT, 0, padT + gh);
  areaGrad.addColorStop(0, 'rgba(255,107,43,0.42)');
  areaGrad.addColorStop(0.75, 'rgba(255,107,43,0.06)');
  areaGrad.addColorStop(1, 'rgba(255,107,43,0)');

  ctx.beginPath();
  data.forEach((d, i) => {
    const x = xAt(i), y = yAt(d.v);
    if (i === 0) ctx.moveTo(x, y);
    else {
      const px = xAt(i - 1), py = yAt(data[i - 1].v);
      const cx = (px + x) / 2;
      ctx.bezierCurveTo(cx, py, cx, y, x, y);
    }
  });
  ctx.lineTo(xAt(data.length - 1), padT + gh);
  ctx.lineTo(xAt(0), padT + gh);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  ctx.beginPath();
  data.forEach((d, i) => {
    const x = xAt(i), y = yAt(d.v);
    if (i === 0) ctx.moveTo(x, y);
    else {
      const px = xAt(i - 1), py = yAt(data[i - 1].v);
      const cx = (px + x) / 2;
      ctx.bezierCurveTo(cx, py, cx, y, x, y);
    }
  });
  ctx.strokeStyle = '#ff6b2b';
  ctx.lineWidth = 2.4;
  ctx.shadowColor = '#ff6b2b';
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.shadowBlur = 0;

  if (waveMode === 'stealth') {
    ctx.beginPath();
    data.forEach((d, i) => {
      const x = xAt(i), y = yAt(d.v * publicFrac);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#5cc8ff';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#5cc8ff';
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#5cc8ff';
    ctx.fillText(`PUBLIC SIGNAL FLOOR (${(publicFrac * 100).toFixed(1)}% VISIBLE)`, padL + 12, padT + gh - 12);
  }

  let peakIdx = 0;
  data.forEach((d, i) => { if (d.v > data[peakIdx].v) peakIdx = i; });
  [novIdx, peakIdx].forEach((idx, k) => {
    const x = xAt(idx), y = yAt(data[idx].v);
    const col = k === 0 ? '#5cc8ff' : '#a78bfa';
    ctx.fillStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  if (waveHoverIdx >= 0 && waveHoverIdx < data.length) {
    const d = data[waveHoverIdx];
    const x = xAt(waveHoverIdx), y = yAt(d.v);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, padT);
    ctx.lineTo(x, padT + gh);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

$('#inflectionCanvas').onmousemove = e => {
  const c = e.currentTarget;
  const rect = c.getBoundingClientRect();
  const relX = e.clientX - rect.left;
  const data = TELEMETRY.github.monthly;
  const idx = Math.max(0, Math.min(data.length - 1, Math.round(((relX - 44) / (rect.width - 64)) * (data.length - 1))));
  waveHoverIdx = idx;
  drawInflection();
  const d = data[idx];
  const tip = $('#inflectionTip');
  tip.hidden = false;
  tip.style.left = `${Math.min(rect.width - 190, Math.max(12, relX + 12))}px`;
  tip.style.top = '18px';
  tip.innerHTML = `<strong>${d.m} · ${d.v}</strong><span>${d.event || (d.m >= '2025-11' ? 'Post-Opus 4.5 Regime' : 'Pre-Inflection Baseline')}</span><span>Est. Public Visible: ~${Math.round(d.v * publicFrac)}</span>`;
};
$('#inflectionCanvas').onmouseleave = () => {
  waveHoverIdx = -1;
  $('#inflectionTip').hidden = true;
  drawInflection();
};
$$('[data-wave]').forEach(btn => {
  btn.onclick = () => {
    $$('[data-wave]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    waveMode = btn.dataset.wave;
    $('#waveReadout').textContent = waveMode === 'stealth'
      ? `${TELEMETRY.github.stealthRatio}% DARK MATTER`
      : waveMode === 'elad'
      ? 'ACTUAL VS COMPOUNDING EXPONENT'
      : TELEMETRY.inflectionCopy.peakBadge;
    drawInflection();
  };
});

// ---------- VIZ 2B: 24-HOUR POLAR CIRCADIAN RADAR ----------
function drawRadarClock() {
  const canvas = $('#radarClockCanvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const cx = w / 2, cy = h / 2;
  const maxR = Math.min(w, h) * 0.39;
  const hours = TELEMETRY.localGit.byHour;
  const maxH = Math.max(1, ...hours);

  [0.25, 0.5, 0.75, 1].forEach(f => {
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * f, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.font = '10px Fragment, monospace';
  ctx.fillStyle = '#8d99aa';
  [0, 3, 6, 9, 12, 15, 18, 21].forEach(hr => {
    const ang = (hr / 24) * Math.PI * 2 - Math.PI / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fmt2(hr) + 'h', cx + Math.cos(ang) * (maxR + 18), cy + Math.sin(ang) * (maxR + 18));
  });

  hours.forEach((val, hr) => {
    const a1 = (hr / 24) * Math.PI * 2 - Math.PI / 2 - 0.09;
    const a2 = (hr / 24) * Math.PI * 2 - Math.PI / 2 + 0.09;
    const r = Math.max(8, (val / maxH) * maxR);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a1, a2);
    ctx.closePath();
    const isPeak = val >= maxH * 0.85;
    const isNightWave = hr >= 20 && val >= maxH * 0.25;
    ctx.fillStyle = isPeak ? 'rgba(255,107,43,0.85)' : isNightWave ? 'rgba(167,139,250,0.85)' : 'rgba(92,200,255,0.42)';
    ctx.fill();
  });

  ctx.fillStyle = '#070a0f';
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,107,43,0.6)';
  ctx.stroke();
  ctx.fillStyle = '#ff8b57';
  ctx.font = '11px Fragment, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(TELEMETRY.inflectionCopy.peakHourLabel, cx, cy - 3);
  ctx.fillStyle = '#b4c0d0';
  ctx.font = '9px Fragment, monospace';
  ctx.fillText(TELEMETRY.inflectionCopy.peakHourCount, cx, cy + 9);
}

const maxDow = Math.max(1, ...TELEMETRY.github.byDow.map(x => x.v));
$('#dowStrip').innerHTML = TELEMETRY.github.byDow.map(x => `
  <div class="dow-col">
    <b>${x.v}</b>
    <div class="dow-track"><div class="dow-fill ${x.v >= maxDow * 0.9 ? 'hotbar' : ''}" style="height:${Math.round((x.v / maxDow) * 100)}%"></div></div>
    <span>${x.d}</span>
  </div>
`).join('');

// ---------- VIZ 3: INTERACTIVE ECOSYSTEM GALAXY CANVAS ----------
let galaxyFilter = 'all';
let galaxySelected = TELEMETRY.galaxy[0];
let galaxyHover = null;
let galaxyTick = 0;

const ringGroups = { exp: [], probe: [], linear: [], debris: [] };
TELEMETRY.galaxy.forEach(g => (ringGroups[g.kind] || ringGroups.debris).push(g));
const ringCfg = {
  exp:    { r: 0.27, offset: -0.55, speed:  0.00014 },
  probe:  { r: 0.50, offset:  0.32, speed:  0.00009 },
  linear: { r: 0.72, offset: -0.18, speed:  0.00006 },
  debris: { r: 0.91, offset:  0.52, speed: -0.00004 }
};
const galaxyBodies = [];
Object.entries(ringGroups).forEach(([kind, items]) => {
  const cfg = ringCfg[kind];
  items.forEach((g, idx) => {
    const angle = cfg.offset + (idx / Math.max(1, items.length)) * Math.PI * 2;
    const radius = Math.max(7, Math.min(25, 6 + Math.sqrt(g.mass || 20) * 0.62));
    galaxyBodies.push({ ...g, baseR: cfg.r, angle, speed: cfg.speed, radius, px: 0, py: 0 });
  });
});

function updateInspector(g) {
  const kindMap = {
    exp: ['EXPONENTIAL VEHICLE', 'pill-hot'],
    probe: ['FRONTIER PROBE', 'pill-cyan'],
    linear: ['LINEAR CONSULTING / OPS', 'pill-linear'],
    debris: ['SIDE-QUEST DEBRIS', 'pill-debris']
  };
  const [label, cls] = kindMap[g.kind] || kindMap.debris;
  const el = $('#insKind');
  el.className = cls;
  el.textContent = label + (g.public ? ' · PUBLIC' : ' · PRIVATE');
  $('#insMetric').textContent = g.metric;
  $('#insName').textContent = g.name;
  $('#insNote').textContent = g.note;
}

function drawGalaxy() {
  const canvas = $('#galaxyCanvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const cx = w / 2, cy = h / 2;
  const rxScale = w * 0.44, ryScale = h * 0.42;
  const colors = { exp: '#ff6b2b', probe: '#5cc8ff', linear: '#fbbf24', debris: '#a78bfa' };

  [0.27, 0.50, 0.72, 0.91].forEach((r, idx) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rxScale * r, ryScale * r, 0, 0, Math.PI * 2);
    ctx.strokeStyle = idx === 0 ? 'rgba(255,107,43,0.32)' : 'rgba(255,255,255,0.08)';
    ctx.setLineDash(idx === 3 ? [3, 5] : []);
    ctx.lineWidth = 1;
    ctx.stroke();
  });
  ctx.setLineDash([]);

  const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 34);
  coreGrad.addColorStop(0, 'rgba(255,107,43,0.9)');
  coreGrad.addColorStop(0.5, 'rgba(255,107,43,0.18)');
  coreGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '10px Fragment, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(P.shortName || 'YOU', cx, cy + 3);

  galaxyBodies.forEach(b => {
    const a = b.angle + galaxyTick * b.speed;
    b.px = cx + Math.cos(a) * rxScale * b.baseR;
    b.py = cy + Math.sin(a) * ryScale * b.baseR;

    const dimmed =
      (galaxyFilter === 'exp' && b.kind !== 'exp' && b.kind !== 'probe') ||
      (galaxyFilter === 'drag' && b.kind !== 'linear' && b.kind !== 'debris') ||
      (galaxyFilter === 'dark' && !b.public);

    const col = colors[b.kind] || '#a78bfa';
    ctx.strokeStyle = dimmed ? 'rgba(255,255,255,0.03)' : `${col}2c`;
    ctx.lineWidth = b.kind === 'exp' ? 1.4 : 0.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(b.px, b.py);
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha = dimmed ? 0.14 : 1;
    if (!dimmed) {
      ctx.shadowColor = col;
      ctx.shadowBlur = b.id === galaxySelected.id ? 22 : 12;
    }
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(b.px, b.py, b.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    if (b.id === galaxySelected.id || b === galaxyHover) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(b.px, b.py, b.radius + 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = dimmed ? '#6b7280' : '#f1f5f9';
    ctx.font = (b.kind === 'exp' ? '12px' : '10.5px') + ' Supreme, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.name, b.px, b.py - b.radius - 7);
    ctx.restore();
  });
}

function hitGalaxy(e) {
  const rect = $('#galaxyCanvas').getBoundingClientRect();
  const mx = e.clientX - rect.left, my = e.clientY - rect.top;
  return galaxyBodies.find(b => Math.hypot(b.px - mx, b.py - my) <= b.radius + 9) || null;
}
$('#galaxyCanvas').onmousemove = e => {
  const hit = hitGalaxy(e);
  $('#galaxyCanvas').style.cursor = hit ? 'pointer' : 'default';
  if (hit !== galaxyHover) {
    galaxyHover = hit;
    if (hit) updateInspector(hit);
  }
};
$('#galaxyCanvas').onclick = e => {
  const hit = hitGalaxy(e);
  if (hit) { galaxySelected = hit; updateInspector(hit); drawGalaxy(); }
};
$$('[data-galaxy]').forEach(btn => {
  btn.onclick = () => {
    $$('[data-galaxy]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    galaxyFilter = btn.dataset.galaxy;
    $('#galaxyStatus').textContent =
      galaxyFilter === 'dark' ? `DARK MATTER MODE · ONLY ${(publicFrac * 100).toFixed(1)}% PUBLICLY VISIBLE` :
      galaxyFilter === 'exp' ? 'FILTERED TO EXPONENTIAL VEHICLES + PROBES' :
      galaxyFilter === 'drag' ? 'FILTERED TO LINEAR CONSULTING + SIDE-QUEST DRAG' :
      `${TELEMETRY.github.totals.y2026.toLocaleString()} CONTRIBUTIONS · ${TELEMETRY.github.orgs.length} ORGS`;
    drawGalaxy();
  };
});

function tickGalaxy() {
  if (orbitRunning && !modal.open) {
    galaxyTick += 16;
    drawGalaxy();
  }
  requestAnimationFrame(tickGalaxy);
}

$('#entropyBars').innerHTML = TELEMETRY.localGit.contextSwitch.map((r, i) => `
  <div class="bar-row">
    <span class="micro">${r.repos}</span>
    <div class="bar-track"><div class="bar-fill ${i === 0 ? 'cyan-fill' : i >= 3 ? 'warn-fill' : ''}" style="width:${Math.min(100, Math.round(r.pct * 1.75))}%"></div></div>
    <span class="bar-val">${r.days}d (${r.pct}%)</span>
  </div>
`).join('');

const totalFleet = Math.max(1, TELEMETRY.agentFleet.models.reduce((s, m) => s + m.threads, 0));
$('#modelFleet').innerHTML = TELEMETRY.agentFleet.models.map(m => `
  <div class="bar-row wide-label">
    <span class="micro">${m.name}</span>
    <div class="bar-track"><div class="bar-fill" style="width:${Math.round((m.threads / totalFleet) * 100)}%;background:${m.color}"></div></div>
    <span class="bar-val">${m.threads}</span>
  </div>
`).join('');

$('#heavyThreads').innerHTML = `<span class="micro" style="color:#8f9bab">${TELEMETRY.agentFleet.listHeader}</span>` +
  TELEMETRY.agentFleet.heaviest.map(t => `<div class="heavy-item"><span>${t.title} <small style="color:#7e8b9d">(${t.project})</small></span><b>${t.items} items</b></div>`).join('');

// ---------- VIZ 4: MEETINGS & TRACKER DOSSIERS ----------
const maxTheme = Math.max(1, ...TELEMETRY.granola.themes.map(t => t.pct));
$('#themeSpectrum').innerHTML = TELEMETRY.granola.themes.map((t, i) => `
  <div class="bar-row wide-label">
    <span class="micro">${t.label}</span>
    <div class="bar-track"><div class="bar-fill ${i < 3 ? '' : 'cyan-fill'}" style="width:${Math.round((t.pct / maxTheme) * 100)}%"></div></div>
    <span class="bar-val">${t.count}</span>
  </div>
`).join('');

$('#dossierGrid').innerHTML = TELEMETRY.granola.dossiers.map((d, idx) => `
  <button class="dossier" data-dossier="${idx}">
    <div class="dossier-head">
      <span class="micro hot-txt">${d.date}</span>
      <span class="micro dossier-badge">${d.leadDays}</span>
    </div>
    <h3>${d.headline}</h3>
    <blockquote>${d.quote}</blockquote>
    <span class="d-meta">${d.source} · Maps to: ${d.eladChapter}</span>
    <span class="d-open">Inspect forensic dossier →</span>
  </button>
`).join('');

$$('[data-dossier]').forEach(btn => {
  btn.onclick = () => {
    const d = TELEMETRY.granola.dossiers[+btn.dataset.dossier];
    openModal(`${d.date} · ${d.eladChapter}`, d.headline, `
      <p style="color:#8fa0b5;font-size:14px">${d.source}</p>
      <div class="callout-box"><span class="micro hot-txt">VERBATIM SIGNAL</span><p>${d.quote}</p></div>
      <h3 style="margin:18px 0 8px;font-size:16px">Evidence Mined From Your Logs</h3>
      <ul>${d.facts.map(f => `<li>${f}</li>`).join('')}</ul>
      <div class="callout-box warn-border"><span class="micro cyan-txt">2027 PERSONAL LEVER</span><p>${d.action}</p></div>
    `);
  };
});

// ---------- VIZ 5: TIME DISPLACEMENT SIMULATOR ----------
const simCfg = TELEMETRY.simulator;
let econMult = simCfg.target.econ;
const slFocus = $('#slFocus'), slSwarms = $('#slSwarms'), slPublic = $('#slPublic');
slFocus.value = simCfg.target.focus;
slSwarms.value = simCfg.target.swarms;
slPublic.value = simCfg.target.pub;

function computeSim() {
  const focus = +slFocus.value;
  const swarms = +slSwarms.value;
  const pub = +slPublic.value;

  $('#outFocus').textContent = focus + '%';
  $('#outSwarms').textContent = swarms + ' swarms';
  $('#outPublic').textContent = pub + '% public';

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const linearCurve = [], baselineCurve = [], expCurve = [];
  const growthRate = 0.045 + (focus / 100) * 0.08 + swarms * 0.015 + Math.log1p(pub) * 0.014;
  const leverageScale = 0.72 + econMult * 0.28;

  for (let i = 0; i < 12; i++) {
    linearCurve.push(1 + i * 0.14);
    baselineCurve.push(1.8 + 2.6 * (1 - Math.exp(-i * 0.24)));
    expCurve.push(1.8 * Math.pow(1 + growthRate, i) * (1 + (i / 11) * (leverageScale - 1)));
  }

  const endMult = expCurve[11] / linearCurve[11];
  const offsetMonths = Math.max(2.5, Math.min(30, 3.2 + (endMult - 1.5) * 2.1 + (pub > 10 ? 2.1 : 0)));
  const prob = Math.max(12, Math.min(97, Math.round(18 + focus * 0.42 + swarms * 3.8 + Math.min(20, pub) * 0.8 + econMult * 6)));

  $('#simOffset').textContent = `+${offsetMonths.toFixed(1)} mo`;
  $('#simMult').textContent = `${endMult.toFixed(1)}×`;
  $('#simProb').textContent = `${prob}%`;

  let verdict = '';
  if (swarms === 0) verdict = 'Warning: With 0 scheduled swarms, you hit a manual calendar ceiling by Q2 2027—no matter how fast you code.';
  else if (pub < 5) verdict = 'High internal speed, but <5% public signal traps you in stealth dark matter—missing frontier lab access and exponential capital.';
  else if (focus < 50) verdict = 'Fragmented gravity: splitting <50% focus across too many repos dilutes compounding even with strong agent tooling.';
  else if (econMult < 1.5) verdict = 'Selling linear hours caps your upside even if your personal output 10Xs. Shift at least one flagship track to PaaS/equity.';
  else verdict = `Escape velocity unlocked: ${focus}% focus + ${swarms} eval-gated swarms + ${pub}% public signal puts you ~${offsetMonths.toFixed(1)} months ahead of the market.`;
  $('#simVerdict').textContent = verdict;

  drawSim(months, linearCurve, baselineCurve, expCurve);
}

function drawSim(labels, linear, baseline, exp) {
  const canvas = $('#simCanvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const padL = 42, padR = 18, padT = 20, padB = 30;
  const gw = w - padL - padR, gh = h - padT - padB;
  const maxY = Math.max(12, ...exp) * 1.12;
  const xAt = i => padL + (i / (labels.length - 1)) * gw;
  const yAt = v => padT + gh - (v / maxY) * gh;

  ctx.font = '10px Fragment, monospace';
  [0, 0.25, 0.5, 0.75, 1].forEach(f => {
    const val = maxY * f;
    const y = yAt(val);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.fillStyle = '#7f8c9e';
    ctx.fillText(val.toFixed(0) + '×', 6, y + 3);
  });

  labels.forEach((lbl, i) => {
    if (i % 2 === 0 || i === 11) {
      ctx.fillStyle = '#8d99aa';
      ctx.fillText(lbl, xAt(i) - 10, h - 8);
    }
  });

  ctx.beginPath();
  exp.forEach((v, i) => { if (i === 0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
  for (let i = baseline.length - 1; i >= 0; i--) ctx.lineTo(xAt(i), yAt(baseline[i]));
  ctx.closePath();
  const g = ctx.createLinearGradient(0, padT, 0, padT + gh);
  g.addColorStop(0, 'rgba(255,107,43,0.34)');
  g.addColorStop(1, 'rgba(255,107,43,0.02)');
  ctx.fillStyle = g;
  ctx.fill();

  const plotLine = (arr, color, width, dash = [], glow = false) => {
    ctx.beginPath();
    arr.forEach((v, i) => { if (i === 0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = 12; }
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.setLineDash([]);
  };

  plotLine(linear, '#64748b', 1.6, [4, 4]);
  plotLine(baseline, '#5cc8ff', 2.2, [6, 3]);
  plotLine(exp, '#ff6b2b', 3, [], true);

  const ex = xAt(11), ey = yAt(exp[11]);
  ctx.fillStyle = '#ff6b2b';
  ctx.shadowColor = '#ff6b2b';
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(ex, ey, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

[slFocus, slSwarms, slPublic].forEach(el => el.oninput = computeSim);
$$('#econMode .seg').forEach(btn => {
  btn.onclick = () => {
    $$('#econMode .seg').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    econMult = +btn.dataset.econ;
    computeSim();
  };
});
$('#presetBaseline').onclick = () => {
  slFocus.value = simCfg.baseline.focus;
  slSwarms.value = simCfg.baseline.swarms;
  slPublic.value = simCfg.baseline.pub;
  econMult = simCfg.baseline.econ;
  $$('#econMode .seg').forEach(b => b.classList.toggle('active', Number(b.dataset.econ) === econMult));
  $('#presetBaseline').classList.add('active'); $('#presetOnePct').classList.remove('active');
  computeSim();
};
$('#presetOnePct').onclick = () => {
  slFocus.value = simCfg.target.focus;
  slSwarms.value = simCfg.target.swarms;
  slPublic.value = simCfg.target.pub;
  econMult = simCfg.target.econ;
  $$('#econMode .seg').forEach(b => b.classList.toggle('active', Number(b.dataset.econ) === econMult));
  $('#presetOnePct').classList.add('active'); $('#presetBaseline').classList.remove('active');
  computeSim();
};

// ---------- VIZ 6: 6-AXIS EXPANDING RADAR HEXAGON + PROTOCOL CARDS ----------
let phaseFilter = 'all';

function drawHexRadar() {
  const canvas = $('#hexCanvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const cx = w / 2, cy = h / 2;
  const maxR = Math.min(w, h) * 0.36;
  const n = TELEMETRY.pillars.length;
  const pt = (i, frac) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * maxR * frac, cy + Math.sin(a) * maxR * frac];
  };

  [0.25, 0.5, 0.75, 1].forEach(f => {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const [x, y] = pt(i, f);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = f === 1 ? 'rgba(92,200,255,0.28)' : 'rgba(255,255,255,0.09)';
    ctx.stroke();
  });

  ctx.font = '11px Fragment, monospace';
  TELEMETRY.pillars.forEach((p, i) => {
    const [x, y] = pt(i, 1);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.stroke();
    const [lx, ly] = pt(i, 1.2);
    ctx.fillStyle = '#c8d3e3';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.short.toUpperCase(), lx, ly);
  });

  ctx.beginPath();
  TELEMETRY.pillars.forEach((p, i) => {
    const [x, y] = pt(i, p.baseScore / 100);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(92,200,255,0.65)';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  TELEMETRY.pillars.forEach((_, i) => {
    const [x, y] = pt(i, pillarScore(i) / 100);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,107,43,0.26)';
  ctx.fill();
  ctx.strokeStyle = '#ff6b2b';
  ctx.lineWidth = 2.4;
  ctx.shadowColor = '#ff6b2b';
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  TELEMETRY.pillars.forEach((_, i) => {
    const [x, y] = pt(i, pillarScore(i) / 100);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, 3.6, 0, Math.PI * 2);
    ctx.fill();
  });
}

function renderProtocol() {
  $('#pillarCards').innerHTML = TELEMETRY.pillars.map((p, i) => {
    const sc = pillarScore(i);
    const items = p.actions.map((text, j) => {
      if (phaseFilter !== 'all' && Number(phaseFilter) !== j) return '';
      const key = `${i}-${j}`;
      return `<label class="check"><input type="checkbox" data-key="${key}" ${done[key] ? 'checked' : ''}><span>${text}</span></label>`;
    }).join('');
    return `
      <article class="p-card">
        <div class="p-top micro"><span>${p.tag}</span><span>${sc} / 100</span></div>
        <h3>${p.title}</h3>
        <div class="p-ev"><b>Mined evidence:</b> ${p.evidence}</div>
        <div class="check-list">${items}</div>
      </article>
    `;
  }).join('');

  $$('#pillarCards input[type=checkbox]').forEach(cb => {
    cb.onchange = () => {
      done[cb.dataset.key] = cb.checked;
      try { localStorage.setItem(storageKey, JSON.stringify(done)); } catch { storageOk = false; }
      syncProgress();
    };
  });
}

function syncProgress() {
  const n = completedCount();
  const tot = totalActionCount();
  const ready = overallReadiness();
  $('#heroProgress').textContent = `${fmt2(n)} / ${tot}`;
  $('#heroReadiness').textContent = `1% Readiness: ${ready} / 100`;
  $('#radarScore').textContent = `${ready} / 100`;
  $('#protocolTotal').textContent = `${n} of ${tot} actions complete`;
  $('#protocolBar').style.width = `${(n / Math.max(1, tot)) * 100}%`;
  $('#saveState').textContent = storageOk ? 'Saved in browser' : 'Session only';
  renderProtocol();
  drawHexRadar();
}

$$('[data-phase]').forEach(btn => {
  btn.onclick = () => {
    $$('[data-phase]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    phaseFilter = btn.dataset.phase;
    renderProtocol();
  };
});

// ---------- SCROLLSPY ----------
const navLinks = $$('.topbar nav a');
const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-30% 0px -55% 0px' });
sections.forEach(s => io.observe(s));

// ---------- INIT & RESIZE ----------
function renderAllCanvases() {
  drawStarfield();
  resizeOrbit();
  drawInflection();
  drawRadarClock();
  drawGalaxy();
  computeSim();
  drawHexRadar();
}

window.addEventListener('resize', renderAllCanvases);
new ResizeObserver(resizeOrbit).observe($('#space'));

updateInspector(galaxySelected);
syncProgress();
syncPauseBtn();
renderAllCanvases();
requestAnimationFrame(tickGalaxy);
