// Dựng hình minh họa trong bài. Dữ liệu ở data/hinh-*.js, đặc tả ở SPEC-HINH.md
var hinhHTML = (() => {
const E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const T = t => 't-' + (t || 'x');
const ic = (n, s = 44) => n ? `<span class="ico">${icon(n, s)}</span>` : '';
const num = v => Number(v).toLocaleString('vi-VN');
const K = {
  cot(f) {
    const co = f.d.some(r => r[0]), mx = f.max || Math.max(...f.d.map(r => r[2]), f.nguong ? f.nguong[0] : 0) * 1.02, w = v => Math.max(.6, v / mx * 100).toFixed(2);
    return `<div class="h-cot">${f.d.map(r => `<div class="ro">${r[0] ? ic(r[0], 40) : co ? '<span class="ico" style="background:none;width:50px"></span>' : ''}<div class="nd"><div class="hd"><span>${E(r[1])}</span><b>${r[4] ? E(r[4]) : num(r[2]) + ' ' + E(f.dv || '')}</b></div><div class="tr"><i class="${T(r[3])}" style="width:${w(r[2])}%"></i>${f.nguong ? `<u style="left:${w(f.nguong[0])}%"></u>` : ''}</div></div></div>`).join('')}${f.nguong ? `<p class="ng"><u></u>${E(f.nguong[1])}</p>` : ''}</div>`;
  },
  sosanh: f => `<div class="h-ss" style="--n:${f.d.length}">${f.d.map(r => `<div class="${T(r[0])}">${ic(r[1], 64)}<h4>${E(r[2])}</h4><ul>${r[3].map(x => `<li>${E(x)}</li>`).join('')}</ul></div>`).join('')}</div>`,
  buoc: f => `<ol class="h-bc" style="--n:${f.d.length}">${f.d.map(r => `<li>${ic(r[0], 52)}<div><b>${E(r[1])}</b><p>${E(r[2])}</p></div></li>`).join('')}</ol>`,
  mon: f => `<div class="h-mon" style="--n:${[0, 1, 2, 3, 4, 5, 3, 4, 4, 3][f.d.length] || 4}">${f.d.map(r => `<div class="${T(r[4])}">${ic(r[0], 56)}<b>${E(r[1])}</b>${r[2] ? `<strong>${E(r[2])}</strong>` : ''}${r[3] ? `<span>${E(r[3])}</span>` : ''}</div>`).join('')}</div>`,
  phan(f) {
    const s = f.d.reduce((a, r) => a + r[1], 0); let a = 0;
    const seg = f.d.map(r => { const L = r[1] / s * 100, o = `<circle class="s-${r[2]}" r="15.915" cx="21" cy="21" fill="none" stroke-width="9" stroke-dasharray="${Math.max(.1, L - .7).toFixed(2)} ${(100 - Math.max(.1, L - .7)).toFixed(2)}" stroke-dashoffset="${(25 - a).toFixed(2)}"/>`; a += L; return o; }).join('');
    return `<div class="h-ph"><div class="vg"><svg viewBox="0 0 42 42" aria-hidden="true">${seg}</svg>${f.i ? ic(f.i, 64) : ''}</div><ul>${f.d.map(r => `<li><i class="${T(r[2])}"></i><b>${r[3] ? E(r[3]) : num(r[1]) + (f.dv === undefined ? '%' : ' ' + E(f.dv))}</b><span>${E(r[0])}</span></li>`).join('')}</ul></div>`;
  },
  dia(f) {
    const s = f.d.reduce((a, r) => a + r[0], 0); let a = -Math.PI / 2, o = '';
    const P = (g, R) => [100 + R * Math.cos(g), 100 + R * Math.sin(g)];
    f.d.forEach(r => {
      const b = a + r[0] / s * 2 * Math.PI, [x, y] = P(a, 80), [u, v] = P(b, 80);
      o += `<path class="f-${r[2]}" d="M100 100L${x.toFixed(1)} ${y.toFixed(1)}A80 80 0 ${b - a > Math.PI ? 1 : 0} 1 ${u.toFixed(1)} ${v.toFixed(1)}z" stroke="#fff" stroke-width="3"/>`;
      const n = r[3].length; r[3].forEach((q, i) => { const m = a + (b - a) * (i + .5) / n, [cx, cy] = P(m, n === 1 ? 46 : 52), z = Math.min(38, Math.max(24, (b - a) * 52 / n * .85)); o += `<svg x="${(cx - z / 2).toFixed(1)}" y="${(cy - z / 2).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}" viewBox="0 0 48 48">${ICON[q] || ''}</svg>`; });
      a = b;
    });
    return `<div class="h-ph h-dia"><div class="vg"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="97" fill="#fff" stroke="#c9d6cb" stroke-width="2"/>${o}</svg></div><ul>${f.d.map(r => `<li><i class="${T(r[2])}"></i><b>${E(r[4] || '')}</b><span>${E(r[1])}</span></li>`).join('')}</ul></div>`;
  },
  thang(f) {
    const lo = f.min || 0, hi = f.d[f.d.length - 1][0]; let a = lo;
    const pc = v => ((v - lo) / (hi - lo) * 100).toFixed(2);
    const seg = f.d.map(r => { const o = `<i class="${T(r[2])}" style="width:${(pc(r[0]) - pc(a)).toFixed(2)}%"></i>`; a = r[0]; return o; }).join('');
    return `<div class="h-th"><div class="tr">${seg}</div><div class="tk">${f.d.slice(0, -1).map(r => `<span style="left:${pc(r[0])}%">${num(r[0])}</span>`).join('')}</div><ul>${f.d.map(r => `<li><i class="${T(r[2])}"></i><b>${E(r[1])}</b><span>${E(r[3] || '')}</span></li>`).join('')}</ul></div>`;
  },
  thap: f => `<div class="h-tp">${f.d.map((r, i) => `<div class="${T(r[3])}" style="--w:${Math.round(46 + 54 * (f.d.length === 1 ? 1 : i / (f.d.length - 1)))}%">${ic(r[0], 44)}<div><b>${E(r[1])}</b><span>${E(r[2])}</span></div></div>`).join('')}</div>`,
  tam: f => `<div class="h-tam"><div class="giua">${icon(f.i, 120)}<b>${E(f.n)}</b></div><ul>${f.d.map(r => `<li class="${T(r[3])}">${ic(r[0], 44)}<div><b>${E(r[1])}</b><span>${E(r[2])}</span></div></li>`).join('')}</ul></div>`,
  // hình vẽ riêng: {ten x y cỡ} trong chuỗi svg sẽ thành hình trong bộ hình
  ve: f => `<svg class="h-ve" viewBox="${E(f.vb)}" role="img" aria-label="${E(f.c)}">${f.s.replace(/\{(\w+) ([\d.-]+) ([\d.-]+) ([\d.]+)\}/g, (m, n, x, y, z) => `<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 48 48">${ICON[n] || ''}</svg>`)}</svg>`
};
return f => K[f.k] ? `<figure class="hinh"><h3>${E(f.t)}</h3>${K[f.k](f)}<figcaption>${E(f.c)}</figcaption></figure>` : '';
})();
