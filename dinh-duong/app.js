{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'hoc-dinh-duong-v1';
let S = { done: {}, quiz: {}, cur: null, known: [], tab: 0, menu: null, day: 0, mg: 'all', meal: [] };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const C = COURSES.slice().sort((a, b) => a.n - b.n);
const total = C.reduce((s, c) => s + c.L.length, 0);
const doneOf = id => (S.done[id] || []).length;
const isDone = (id, i) => (S.done[id] || []).includes(i);
if (!S.cur || !C.find(c => c.id === S.cur.c)) S.cur = { c: C[0]?.id, i: 0 };

function nextLesson() {
  for (const c of C) for (let i = 0; i < c.L.length; i++) if (!isDone(c.id, i)) return { c: c.id, i };
  return null;
}

function stats() {
  const d = C.reduce((s, c) => s + doneOf(c.id), 0);
  const qs = Object.entries(S.quiz).filter(([k]) => !k.endsWith('a')).map(([, v]) => v), right = qs.filter(Boolean).length;
  $('stats').innerHTML = [
    [d + '/' + total, 'bài đã học'],
    [C.length, 'khóa'],
    [MENUS.length, 'thực đơn 7 ngày'],
    [qs.length ? Math.round(right / qs.length * 100) + '%' : '–', 'câu kiểm tra trả lời đúng']
  ].map(([b, s]) => `<div class="stat"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  const nx = nextLesson();
  const g = $('goNext');
  if (nx) { const c = C.find(x => x.id === nx.c); g.textContent = 'Học tiếp: ' + c.L[nx.i].t; g.dataset.c = nx.c; g.dataset.i = nx.i; }
  else { g.textContent = 'Bạn đã học xong tất cả bài'; delete g.dataset.c; }
  $('subCount').textContent = `${C.length} khóa, ${total} bài về thực phẩm và cách áp dụng cho từng nhóm người. Mỗi bài đi qua căn bản, nguyên lý, thực hành rồi kiểm tra.`;
}

function courses() {
  const part = (p, label) => `<p class="part">${label}</p><div class="courses">` + C.filter(c => c.p === p).map(c => {
    const pct = Math.round(doneOf(c.id) / c.L.length * 100);
    return `<button class="crs" type="button" data-c="${esc(c.id)}" aria-pressed="${S.cur.c === c.id}"><span class="ico">${icon(CIC[c.id], 40)}</span><b>Khóa ${c.n}. ${esc(c.t)}</b><span>${c.L.length} bài · đã học ${doneOf(c.id)}</span><div class="bar"><i style="width:${pct}%"></i></div></button>`;
  }).join('') + '</div>';
  $('courses').innerHTML = part('A', 'Phần A. Kiến thức thực phẩm') + part('B', 'Phần B. Áp dụng cho từng nhóm người');
}

function toc() {
  const c = C.find(x => x.id === S.cur.c);
  $('toc').innerHTML = `<p class="part">Khóa ${c.n}. ${esc(c.t)}</p><p class="note">${esc(c.d)}</p>` + c.L.map((l, i) =>
    `<button type="button" data-i="${i}" class="${isDone(c.id, i) ? 'd' : ''}" aria-current="${i === S.cur.i}"><span class="n">${isDone(c.id, i) ? '✓' : i + 1}</span><span>${esc(l.t)}</span></button>`).join('');
}

// Hình của bài: o = phần (0 căn bản, 1 nguyên lý, 2 thực hành), p = đặt sau ý thứ mấy (bỏ trống = đầu phần)
let figs = [];
const figAt = p => figs.filter(f => (f.p || 0) === p).map(hinhHTML).join('');
const pairs = (arr) => figAt(0) + (arr || []).map(([h, b], n) => `<div class="pt"><b>${esc(h)}</b><p>${esc(b)}</p></div>` + figAt(n + 1)).join('');
const CIC = { k01: 'dia', k02: 'com', k03: 'ca', k04: 'dauphu', k05: 'rau', k06: 'dauan', k07: 'nuoc', k08: 'noi', k09: 'thuoc', k10: 'can', k11: 'bacsi', k12: 'giuong', k13: 'be', k14: 'cannang', k15: 'tim' };
function table(t) {
  if (!t) return '';
  const head = t.slice(0, -1), rows = t[t.length - 1];
  return `<div class="scroll2"><table class="${head.length > 4 ? 'stack' : ''}"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
const anBox = a => a ? `<div class="an"><div class="g"><h4>Nên ăn</h4><ul>${a.nen.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="y"><h4>Nên hạn chế</h4><ul>${a.han.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="r"><h4>Cần tránh</h4><ul>${a.tranh.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>` : '';
const mauBox = m => m ? `<div class="mau"><h3>Thực đơn mẫu 1 ngày</h3><dl>${m.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>` : '';

function lesson() {
  const c = C.find(x => x.id === S.cur.c), i = S.cur.i, l = c.L[i];
  const tabs = ['Căn bản', 'Nguyên lý', 'Thực hành', 'Kiểm tra'];
  let body = '';
  figs = (HINH[c.id + '-' + i] || []).filter(f => (f.o || 0) === S.tab);
  if (S.tab === 0) body = pairs(l.pts) + table(l.tbl);
  if (S.tab === 1) body = pairs(l.nl) + (l.sai ? `<h3 style="margin-top:20px">Hiểu lầm hay gặp</h3><div class="sai">${l.sai.map(([a, b]) => `<div><p><s>${esc(a)}</s></p><p>${esc(b)}</p></div>`).join('')}</div>` : '');
  if (S.tab === 2) body = anBox(l.an) + pairs(l.th) + mauBox(l.mau) + `<div class="task"><b>Bài tập:</b> ${esc(l.task)}</div>`;
  if (S.tab === 3) body = l.q.map((q, j) => {
    const k = c.id + '-' + i + '-' + j, a = S.quiz[k + 'a'];
    return `<div class="q"><p>${j + 1}. ${esc(q[0])}</p><div class="opts">${q[1].map((o, n) => {
      let cl = ''; if (a !== undefined) { if (n === q[2]) cl = 'ok'; else if (n === a) cl = 'no'; }
      return `<button type="button" class="${cl}" data-q="${j}" data-n="${n}">${esc(o)}</button>`;
    }).join('')}</div>${a !== undefined ? `<p class="why">${a === q[2] ? 'Đúng. ' : 'Chưa đúng. '}${esc(q[3])}</p>` : ''}</div>`;
  }).join('');
  $('lesson').innerHTML = `<p class="note">Khóa ${c.n} · Bài ${i + 1}/${c.L.length}</p><h2>${esc(l.t)}</h2><p class="lead">${esc(l.lead)}</p>
  <div class="tabs" role="tablist">${tabs.map((t, n) => `<button type="button" role="tab" data-tab="${n}" aria-selected="${S.tab === n}">${t}</button>`).join('')}</div>
  <div>${body}</div><p class="src">Nguồn: ${esc(l.src)}</p>
  <div class="acts"><button class="b" type="button" data-nav="-1" ${i === 0 && c === C[0] ? 'disabled' : ''}>Bài trước</button>
  ${S.tab < 3 ? `<button class="b" type="button" data-tab="${S.tab + 1}">Sang ${tabs[S.tab + 1].toLowerCase()}</button>` : ''}
  <button class="b p" type="button" id="markDone">${isDone(c.id, i) ? 'Đã học ✓ · Bài tiếp' : 'Đánh dấu đã học · Bài tiếp'}</button></div>`;
}

function go(cid, i, tab = 0) { S.cur = { c: cid, i }; S.tab = tab; save(); renderLearn(); }
function step(d) {
  let ci = C.findIndex(x => x.id === S.cur.c), i = S.cur.i + d;
  if (i < 0) { if (ci === 0) return; ci--; i = C[ci].L.length - 1; }
  if (i >= C[ci].L.length) { if (ci === C.length - 1) return; ci++; i = 0; }
  go(C[ci].id, i);
  $('bai-hoc').scrollIntoView();
}
function renderLearn() { stats(); courses(); toc(); lesson(); }

$('courses').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { go(b.dataset.c, 0); $('bai-hoc').scrollIntoView(); } });
$('toc').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { go(S.cur.c, +b.dataset.i); $('lesson').scrollIntoView(); } });
$('lesson').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.tab) { S.tab = +t.dataset.tab; save(); lesson(); return; }
  if (t.dataset.nav) return step(+t.dataset.nav);
  if (t.dataset.q !== undefined) {
    const c = C.find(x => x.id === S.cur.c), q = c.L[S.cur.i].q[+t.dataset.q];
    const k = c.id + '-' + S.cur.i + '-' + t.dataset.q;
    if (S.quiz[k + 'a'] !== undefined) return;
    S.quiz[k + 'a'] = +t.dataset.n; S.quiz[k] = +t.dataset.n === q[2];
    save(); stats(); lesson(); return;
  }
  if (t.id === 'markDone') {
    const a = S.done[S.cur.c] = S.done[S.cur.c] || [];
    if (!a.includes(S.cur.i)) a.push(S.cur.i);
    save(); step(1);
  }
});
$('goNext').addEventListener('click', e => { const d = e.currentTarget.dataset; if (d.c) go(d.c, +d.i); });
$('plate').addEventListener('click', e => {
  const a = e.target.closest('[data-part]'); if (!a) return;
  if (a.dataset.part === 'B') { const c = C.find(x => x.p === 'B'); if (c) go(c.id, 0); }
  if (a.dataset.part === 'A') { const c = C.find(x => x.p === 'A'); if (c && C.find(x => x.id === S.cur.c).p !== 'A') go(c.id, 0); }
});
// Thực đơn
const MG = [['all', 'Tất cả'], ['tuoi', 'Theo độ tuổi'], ['benh', 'Theo bệnh'], ['hoiphuc', 'Hồi phục'], ['can', 'Tăng, giảm cân']];
function menus() {
  $('mFilter').innerHTML = MG.map(([k, t]) => `<button class="chip" type="button" data-g="${k}" aria-pressed="${S.mg === k}">${t}<small>${k === 'all' ? MENUS.length : MENUS.filter(m => m.g === k).length}</small></button>`).join('');
  const GO = ['tuoi', 'benh', 'hoiphuc', 'can'], ID = ['td-tre13', 'td-tieuhoc', 'td-dayth', 'td-truongthanh', 'td-mangthai', 'td-caotuoi', 'td-dtd', 'td-tha', 'td-momau', 'td-gout', 'td-than', 'td-gan', 'td-daday', 'td-saumo', 'td-omday', 'td-khonuot', 'td-tangcan', 'td-giamcan'];
  const rank = m => GO.indexOf(m.g) * 100 + (ID.includes(m.id) ? ID.indexOf(m.id) : 99);
  const list = MENUS.filter(m => S.mg === 'all' || m.g === S.mg).sort((a, b) => rank(a) - rank(b));
  if (!list.find(m => m.id === S.menu)) { S.menu = list[0]?.id; S.day = 0; }
  $('mList').innerHTML = list.map(m => `<button class="mi" type="button" data-m="${esc(m.id)}" aria-pressed="${m.id === S.menu}"><b>${esc(m.t)}</b><span>Khoảng ${m.kcal.toLocaleString('vi-VN')} kcal · ${m.dam} g đạm mỗi ngày</span></button>`).join('');
  const m = MENUS.find(x => x.id === S.menu);
  if (!m) { $('mView').innerHTML = '<p class="note">Chưa có thực đơn.</p>'; return; }
  const c = C.find(x => x.id === m.lk);
  $('mView').innerHTML = `<div class="panel"><h3 style="font-size:26px">${esc(m.t)}</h3><p>${esc(m.doi)}</p>
  <div class="mhead"><div class="big"><b>${m.kcal.toLocaleString('vi-VN')}</b><span>kcal mỗi ngày, xấp xỉ</span></div><div class="big"><b>${m.dam} g</b><span>đạm mỗi ngày</span></div>${c ? `<button class="b" type="button" data-lk="${esc(c.id)}">Học khóa ${c.n} liên quan</button>` : ''}</div>
  <h4>Nguyên tắc</h4><ul>${m.nt.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
  <div class="days" role="tablist">${m.d.map((_, i) => `<button type="button" role="tab" data-d="${i}" aria-selected="${S.day === i}">Ngày ${i + 1}</button>`).join('')}</div>
  ${m.d[S.day].map(([a, b]) => `<div class="meal"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}
  <div class="acts"><button class="b" type="button" id="mCopy">Chép cả tuần</button><span class="note" id="mMsg" aria-live="polite"></span></div>
  <h4 style="margin-top:22px">Đổi món tương đương</h4>${table(['Món trong thực đơn', 'Có thể đổi bằng', m.dm])}
  <h4>Đi chợ cả tuần</h4>${table(['Nhóm', 'Cần mua', m.cho])}
  <p class="task"><b>Lưu ý:</b> ${esc(m.luu)}</p></div>`;
}
$('mFilter').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { S.mg = b.dataset.g; save(); menus(); } });
$('mList').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { S.menu = b.dataset.m; S.day = 0; save(); menus(); } });
$('mView').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.d) { S.day = +b.dataset.d; save(); menus(); }
  if (b.dataset.lk) { go(b.dataset.lk, 0); $('bai-hoc').scrollIntoView(); }
  if (b.id === 'mCopy') {
    const m = MENUS.find(x => x.id === S.menu);
    const txt = m.t + '\n' + m.doi + '\nKhoảng ' + m.kcal + ' kcal, ' + m.dam + ' g đạm/ngày\n\n' + m.d.map((d, i) => 'Ngày ' + (i + 1) + '\n' + d.map(([a, b]) => '- ' + a + ': ' + b).join('\n')).join('\n\n') + '\n\nĐi chợ cả tuần\n' + m.cho.map(([a, b]) => '- ' + a + ': ' + b).join('\n') + '\n\nLưu ý: ' + m.luu;
    navigator.clipboard.writeText(txt).then(() => $('mMsg').textContent = 'Đã chép.', () => $('mMsg').textContent = 'Trình duyệt không cho chép.');
  }
});

// Tra cứu thực phẩm
let fSort = { k: 0, dir: 1 };
const FH = ['Thực phẩm', 'Nhóm', 'Năng lượng (kcal)', 'Đạm (g)', 'Béo (g)', 'Bột đường (g)', 'Xơ (g)', 'Ghi chú'];
$('fg').innerHTML = '<option value="">Tất cả nhóm</option>' + [...new Set(FOODS.map(f => f[1]))].map(g => `<option>${esc(g)}</option>`).join('');
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();
function foodRows() {
  const q = fold($('fq').value.trim()), g = $('fg').value;
  return FOODS.filter(f => (!g || f[1] === g) && (!q || fold(f[0] + ' ' + f[7]).includes(q)))
    .sort((a, b) => { const x = a[fSort.k], y = b[fSort.k]; return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'vi')) * fSort.dir; });
}
function foods() {
  const rows = foodRows();
  $('fCount').textContent = rows.length + ' / ' + FOODS.length + ' thực phẩm';
  $('fTable').innerHTML = `<thead><tr>${FH.map((h, i) => `<th class="sort${i >= 2 && i <= 6 ? ' num' : ''}" data-k="${i}" aria-sort="${fSort.k === i ? (fSort.dir > 0 ? 'ascending' : 'descending') : 'none'}">${h}${fSort.k === i ? (fSort.dir > 0 ? ' ↑' : ' ↓') : ''}</th>`).join('')}</tr></thead><tbody>` +
    rows.map(f => `<tr>${f.map((x, i) => `<td class="${i >= 2 && i <= 6 ? 'num' : ''}">${esc(typeof x === 'number' ? x.toLocaleString('vi-VN') : x)}</td>`).join('')}</tr>`).join('') + '</tbody>';
}
$('fq').addEventListener('input', foods); $('fg').addEventListener('change', foods);
$('fTable').addEventListener('click', e => { const th = e.target.closest('th'); if (!th) return; const k = +th.dataset.k; fSort = { k, dir: fSort.k === k ? -fSort.dir : (k >= 2 ? -1 : 1) }; foods(); });
addEventListener('claude:export', e => e.detail.setRows('#fTable', FOODS.map(f => Object.fromEntries(FH.map((h, i) => [h, String(f[i])])))));

// Máy tính năng lượng
const n = id => parseFloat($(id).value) || 0;
const fmt = x => Math.round(x).toLocaleString('vi-VN');
function calc() {
  const w = n('cW'), h = n('cH'), a = n('cAge'), m = $('cSex').value === 'm';
  const bmr = 10 * w + 6.25 * h - 5 * a + (m ? 5 : -161);
  const tdee = bmr * n('cAct'), goal = Math.max(tdee + n('cGoal'), m ? 1500 : 1200);
  const bmi = h ? w / ((h / 100) ** 2) : 0;
  const pro = n('cPro') * w, fatK = goal * n('cFat') / 100, carbK = Math.max(goal - pro * 4 - fatK, 0);
  const bmiTxt = bmi < 18.5 ? 'thiếu cân' : bmi < 23 ? 'bình thường' : bmi < 25 ? 'thừa cân' : 'béo phì';
  $('cOut').innerHTML = [[fmt(bmr), 'kcal chuyển hóa cơ bản'], [fmt(tdee), 'kcal tiêu hao mỗi ngày'], [fmt(goal), 'kcal mục tiêu'], [bmi.toFixed(1).replace('.', ','), 'BMI, ' + bmiTxt + ' (ngưỡng châu Á)']].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('');
  const rows = [['Đạm', pro * 4, pro, 'var(--tom)'], ['Chất béo', fatK, fatK / 9, 'var(--yolk)'], ['Bột đường', carbK, carbK / 4, 'var(--leaf)']];
  $('cMac').innerHTML = rows.map(([t, k, g, col]) => `<div><span>${t}</span><i style="width:${Math.min(k / goal * 100, 100)}%;background:${col}"></i><span class="num">${fmt(g)} g · ${Math.round(k / goal * 100)}%</span></div>`).join('') +
    (goal === (m ? 1500 : 1200) && tdee + n('cGoal') < goal ? '<p class="note">Mục tiêu đã được giữ ở mức tối thiểu an toàn khi tự áp dụng.</p>' : '');
}
['cSex', 'cAge', 'cW', 'cH', 'cAct', 'cGoal', 'cPro', 'cFat'].forEach(id => { $(id).addEventListener('input', calc); $(id).addEventListener('change', calc); });

// Cộng năng lượng bữa
$('dSel').innerHTML = DISHES.map((d, i) => `<option value="${i}">${esc(d[0])} · ${esc(d[1])}</option>`).join('');
function meal() {
  S.meal = S.meal.filter(([i]) => DISHES[i]);
  $('dList').innerHTML = S.meal.map(([i, q], k) => `<li><span>${esc(DISHES[i][0])} × ${String(q).replace('.', ',')}</span><span class="num">${fmt(DISHES[i][2] * q)} kcal</span><button class="x" type="button" data-k="${k}" aria-label="Bỏ món">×</button></li>`).join('') || '<li class="note">Chưa chọn món nào.</li>';
  const t = [2, 3, 4, 5].map(j => S.meal.reduce((s, [i, q]) => s + DISHES[i][j] * q, 0));
  $('dOut').innerHTML = [[fmt(t[0]), 'kcal'], [fmt(t[1]) + ' g', 'đạm'], [fmt(t[2]) + ' g', 'chất béo'], [fmt(t[3]) + ' g', 'bột đường']].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('');
}
$('dAdd').addEventListener('click', () => { const q = n('dQty') || 1; S.meal.push([+$('dSel').value, q]); save(); meal(); });
$('dClear').addEventListener('click', () => { S.meal = []; save(); meal(); });
$('dList').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { S.meal.splice(+b.dataset.k, 1); save(); meal(); } });

// Thẻ ôn
let ci = 0, flip = false;
const deck = () => { const k = CARDS.map((_, i) => i).filter(i => !S.known.includes(i)); return k.concat(S.known.filter(i => CARDS[i])); };
function card() {
  const d = deck(); if (!d.length) { $('card').textContent = 'Chưa có thẻ.'; return; }
  ci = (ci + d.length) % d.length; const c = CARDS[d[ci]];
  $('card').textContent = flip ? c[1] : c[0];
  $('card').classList.toggle('back', flip);
  const k = S.known.filter(i => CARDS[i]).length;
  $('cardStat').innerHTML = `<b>${k}/${CARDS.length}</b><span>thẻ đã nhớ · đang xem thẻ ${ci + 1}${S.known.includes(d[ci]) ? ' (đã nhớ)' : ''}</span>`;
}
$('card').addEventListener('click', () => { flip = !flip; card(); });
$('cNext').addEventListener('click', () => { ci++; flip = false; card(); });
$('cPrev').addEventListener('click', () => { ci--; flip = false; card(); });
$('cKnow').addEventListener('click', () => { const i = deck()[ci]; if (i !== undefined && !S.known.includes(i)) { S.known.push(i); save(); } flip = false; card(); });
$('cReset').addEventListener('click', () => { S.known = []; ci = 0; flip = false; save(); card(); });
addEventListener('keydown', e => { if (e.target.closest('input,select,textarea')) return; if (document.activeElement === $('card') || $('the-on').contains(document.activeElement)) { if (e.key === 'ArrowRight') $('cNext').click(); if (e.key === 'ArrowLeft') $('cPrev').click(); } });

renderLearn(); menus(); foods(); calc(); meal(); card();
}
