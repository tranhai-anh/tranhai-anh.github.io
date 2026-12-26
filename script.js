const root = document.documentElement, $ = s => document.querySelector(s);
const vi = () => root.lang === 'vi', L = p => p[vi() ? 1 : 0];

/* giải thưởng */
function drawAwards() {
  $('#list').innerHTML = AWARDS.map((g, i) => `<div class="grade"><h3>${L(g.grade)}<small>${g.year}</small></h3><div>` + g.items.map((a, k) =>
    `<article class="award"><div><h4>${L(a.prize)}</h4><p><strong>${L(a.name)}</strong></p>${L(a.more) ? `<p>${L(a.more)}</p>` : ''}${L(a.when) ? `<p class="when">${L(a.when)}</p>` : ''}</div>` +
    (a.cert ? `<button class="cert" type="button" data-i="${i}" data-k="${k}" aria-label="${vi() ? 'Xem giấy chứng nhận' : 'View certificate'}: ${L(a.prize)}, ${L(a.name)}">${vi() ? 'Xem giấy chứng nhận' : 'View certificate'}</button>` : '') + '</article>').join('') + '</div></div>').join('');
}
const view = $('#view');
$('#list').addEventListener('click', e => { const b = e.target.closest('.cert'); if (!b) return; const a = AWARDS[b.dataset.i].items[b.dataset.k], im = view.querySelector('img');
  im.src = a.cert; im.alt = L(a.prize) + ', ' + L(a.name); view.querySelector('p').textContent = im.alt; view.showModal(); view.append(cv); });
view.addEventListener('close', () => document.body.prepend(cv));
view.addEventListener('click', e => { if (e.target === view) view.close(); });

/* biểu đồ bụi */
const bars = $('#bars'); let chosen = PM25.indexOf(Math.max(...PM25));
PM25.forEach(v => { const d = document.createElement('div'); d.style.setProperty('--h', v + '%'); bars.append(d); });
function pick(i) { chosen = i; [...bars.children].forEach((d, k) => d.classList.toggle('on', k === i)); const d = new Date(START + i * 36e5), h = String(d.getUTCHours()).padStart(2, '0') + ':00', n = d.getUTCDate();
  $('#read').innerHTML = (vi() ? `${h} ngày ${n}/12: ` : `${n} December, ${h}: `) + `<b>${PM25[i]}</b>`; }
const at = e => { const r = bars.getBoundingClientRect(); pick(Math.max(0, Math.min(PM25.length - 1, Math.floor((e.clientX - r.left) / r.width * PM25.length)))); };
$('#plot').addEventListener('pointermove', at); $('#plot').addEventListener('pointerdown', at);
function ticks() { $('#ticks').innerHTML = PM25.map((_, i) => { const d = new Date(START + i * 36e5); return i && d.getUTCHours() === 0 ? `<span style="left:${i / PM25.length * 100}%">${vi() ? d.getUTCDate() + '/12' : d.getUTCDate() + ' Dec'}</span>` : ''; }).join('') + `<span style="left:0">18:00</span>`; }

/* vài cánh hoa thật (cắt từ ảnh bìa) rơi nhẹ chỗ bấm */
const cv = $('#petals'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');
const PETAL = ['petal-1.png', 'petal-2.png'].map(f => { const i = new Image(); i.src = f; return i; });
let W, H, petals = [], last = 0, running = false;
function size() { const r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); }
function bloom(x, y) { if (calm.matches) return; const n = 3 + (Math.random() < .4), a0 = Math.random() * 6.3;
  for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.283 + Math.random() * .6, v = .7 + Math.random() * 1.1; petals.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .6, s: 20 + Math.random() * 11, r: Math.random() * 6.3, w: (Math.random() - .5) * .022, f: Math.random() * 6.3, q: .014 + Math.random() * .014, l: 1, d: .0052 + Math.random() * .002, i: PETAL[i % 2] }); }
  if (petals.length > 24) petals.splice(0, petals.length - 24); if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
function frame(t) { const k = Math.min(3, (t - last) / 16.7); last = t; g.clearRect(0, 0, W, H); petals = petals.filter(p => (p.l -= p.d * k) > 0 && p.y < H + 40);
  for (const p of petals) { p.f += p.q * k; p.vx *= Math.pow(.975, k); p.vy = p.vy * Math.pow(.975, k) + .022 * k; p.x += (p.vx + Math.sin(p.f) * .4) * k; p.y += p.vy * k; p.r += p.w * k; if (!p.i.naturalWidth) continue;
    const h = p.s * p.i.naturalHeight / p.i.naturalWidth; g.save(); g.globalAlpha = Math.min(1, p.l * 2, (1 - p.l) * 12); g.shadowColor = 'rgba(60,25,32,.28)'; g.shadowBlur = 5; g.shadowOffsetY = 2; g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, .45 + .55 * Math.abs(Math.cos(p.f))); g.drawImage(p.i, -p.s / 2, -h / 2, p.s, h); g.restore(); }
  if (petals.length) requestAnimationFrame(frame); else { running = false; g.clearRect(0, 0, W, H); } }
addEventListener('click', e => { let x = e.clientX, y = e.clientY; if (!e.detail && e.target.getBoundingClientRect) { const r = e.target.getBoundingClientRect(); x = r.x + r.width / 2; y = r.y + r.height / 2; } bloom(x, y); }, true);
addEventListener('resize', size);

/* đổi tiếng */
function setLang(l) { root.lang = l; $('#lang').textContent = l === 'vi' ? 'English' : 'Tiếng Việt'; drawAwards(); pick(chosen); ticks(); }
$('#lang').onclick = () => { const l = vi() ? 'en' : 'vi'; setLang(l); try { localStorage.setItem('lang', l); } catch (e) {} };
let first = 'en'; try { first = localStorage.getItem('lang') || 'en'; } catch (e) {}
size(); setLang(first);
