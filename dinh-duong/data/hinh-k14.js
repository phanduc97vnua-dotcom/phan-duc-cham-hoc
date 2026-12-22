HINH['k14-0'] = [
  { k: 've', vb: '0 0 360 186', t: 'Cán cân năng lượng: nghiêng bên nào, cân nặng theo bên đó', c: 'Chỉ khi lệch kéo dài thì cân nặng mới đổi. Cân nặng thay đổi thì mức tiêu hao cũng tự điều chỉnh theo.', s: [[62, 12, 'Ăn dư', 'Cân tăng', '#c96a00'], [180, 0, 'Ăn vừa đủ', 'Cân ổn định', '#2e7d32'], [298, -12, 'Ăn thiếu', 'Cân giảm', '#2f6fb0']].map(([x, d, a, b, m]) => `
<text x="${x}" y="18" font-size="14" font-weight="800" text-anchor="middle" fill="var(--ink)">${a}</text>
<path d="M${x} 56V134M${x - 20} 135h40" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M${x - 34} ${56 + d}L${x + 34} ${56 - d}" stroke="${m}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="56" r="5" fill="var(--ink)"/>
${[[-34, d], [34, -d]].map(([e, q]) => `<path d="M${x + e} ${56 + q}l-18 42h36z" fill="none" stroke="var(--ink)" stroke-width="1.500"/><path d="M${x + e - 20} ${98 + q}h40c-2 10-38 10-40 0z" fill="${m}"/>`).join('')}
{com ${x - 47} ${70 + d} 27}{chay ${x + 21} ${70 - d} 27}
<text x="${x - 34}" y="153" font-size="12" text-anchor="middle" fill="var(--ink)">Ăn vào</text><text x="${x + 32}" y="153" font-size="12" text-anchor="middle" fill="var(--ink)">Tiêu hao</text>
<text x="${x}" y="177" font-size="14" font-weight="800" text-anchor="middle" fill="var(--ink)">${b}</text>`).join('') },
  { p: 4, k: 've', vb: '0 0 360 232', t: 'Cắt 500 kcal mỗi ngày: dự đoán và thực tế', c: 'Quy tắc 7.700 kcal cho đường thẳng giảm mãi. Mô hình động cho đường cong: khoảng một nửa trong năm đầu, tổng cộng khoảng 20 kg rồi đi ngang.', s: `
<text x="8" y="16" font-size="12" fill="var(--ink)">Số kg giảm được</text>
<path d="M44 30V204H346" fill="none" stroke="var(--ink)" stroke-width="2"/>
<text x="37" y="35" font-size="12" text-anchor="end" fill="var(--ink)">0</text><text x="37" y="101" font-size="12" text-anchor="end" fill="var(--ink)">10</text><text x="37" y="168" font-size="12" text-anchor="end" fill="var(--ink)">20</text>
<path d="M44 163.300H346" stroke="var(--ink)" stroke-width="1.200" stroke-dasharray="3 5" opacity=".6"/>
<path d="M44 30L122.300 204" stroke="var(--R)" stroke-width="4" stroke-dasharray="9 5"/>
<path d="M${Array.from({ length: 34 }, (_, i) => i / 8).map(t => (44 + 72 * t).toFixed(1) + ' ' + (30 + 133.3 * (1 - .5 ** t)).toFixed(1)).join('L')}" fill="none" stroke="var(--G)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="116" cy="96.700" r="6" fill="var(--G)" stroke="#fff" stroke-width="2"/>
<text x="130" y="72" font-size="13" font-weight="800" fill="var(--ink)">Mô hình động: chậm dần</text><text x="130" y="89" font-size="13" fill="var(--ink)">1 năm khoảng một nửa</text>
<text x="130" y="188" font-size="13" font-weight="800" fill="var(--ink)">Quy tắc 7.700: 24 kg/năm</text>
${[1, 2, 3, 4].map(n => `<path d="M${44 + 72 * n} 200v8" stroke="var(--ink)" stroke-width="2"/><text x="${44 + 72 * n - (n === 4 ? 4 : 0)}" y="224" font-size="12" text-anchor="middle" fill="var(--ink)">${n} năm</text>`).join('')}` },
  { p: 5, k: 'thang', min: 15, t: 'Thang BMI dùng cho người Việt', c: 'Ngưỡng cho người châu Á. Nhìn thêm vòng eo: nam từ 90 cm, nữ từ 80 cm là béo bụng dù BMI bình thường.', d: [
    [18.5, 'Gầy', 'b', 'Dưới 18,5'], [23, 'Bình thường', 'g', '18,5–22,9'], [25, 'Thừa cân', 'y', '23–24,9'], [30, 'Béo phì', 'r', 'Từ 25 trở lên']] }];
HINH['k14-1'] = [
  { p: 1, k: 'mon', t: 'Gầy kèm dấu hiệu này: đi khám trước khi tăng cân', c: 'Ăn thêm không chữa được nguyên nhân bệnh. Tìm bệnh trước, tư vấn tăng cân sau.', d: [
    ['giam', 'Sụt cân không rõ lý do', 'Trên 5%', 'Trong 6–12 tháng', 'r'], ['tim', 'Hồi hộp, run tay', '', 'Ăn nhiều vẫn sụt: nghĩ tới cường giáp', 'r'], ['nuoc', 'Khát, tiểu nhiều', '', 'Nghĩ tới đái tháo đường', 'r'], ['phoi', 'Ho kéo dài, sốt chiều', '', 'Nghĩ tới lao', 'r']] },
  { p: 2, k: 'cot', dv: 'kcal', t: 'Nam 22 tuổi, 50 kg, cao 170 cm cần ăn bao nhiêu?', c: 'Từ mức nền, nhân hệ số vận động, rồi cộng thêm 300–500 kcal. Phần cộng thêm chỉ nhỏ, không cần ăn gấp đôi.', d: [
    ['ngu', 'Chuyển hóa cơ bản (BMR)', 1460, 'x', 'khoảng 1.460 kcal'], ['chay', 'Tổng tiêu hao, vận động vừa', 2260, 'b', 'khoảng 2.260 kcal'], ['com', 'Mục tiêu để tăng cân', 2650, 'g', '2.550–2.750 kcal']] },
  { o: 1, p: 1, k: 'sosanh', t: 'Cùng ăn dư, năng lượng đi về đâu?', c: 'Tập kháng lực là tín hiệu bảo cơ thể dùng năng lượng và đạm để xây cơ.', d: [
    ['g', 'ta', 'Ăn dư và tập kháng lực', ['Tập 2–4 buổi/tuần, tăng tải dần', 'Bật tín hiệu tổng hợp đạm cơ (mTOR)', 'Cân tăng có phần cơ']],
    ['r', 'nguoi', 'Ăn dư mà không tập', ['Cơ không nhận được tín hiệu tải', 'Cơ thể chủ yếu tích mỡ']]] }];
HINH['k14-2'] = [
  { p: 1, k: 've', vb: '0 0 360 196', t: 'Công thức một bữa phụ: ghép ba nguồn', c: 'Mỗi ô chọn một món, ví dụ chuối, sữa và lạc. Bữa phụ là phần cộng thêm, không thay bữa chính.', s: [[8, '#ffe9a8', 'Tinh bột, quả', ['chuoi', 'banhmi', 'khoailang', 'yenmach']], [128, '#cfe4f5', 'Đạm', ['sua', 'trung', 'suachua', 'suadau']], [248, '#e2d6f3', 'Béo tốt', ['lac', 'hatdieu', 'occho', 'oliu']]].map(([x, m, t, I]) => `<rect x="${x}" y="6" width="104" height="136" rx="12" fill="${m}"/><text x="${x + 52}" y="28" font-size="13" font-weight="800" text-anchor="middle" fill="#14231a">${t}</text>${I.map((n, i) => `{${n} ${x + 8 + i % 2 * 46} ${40 + (i >> 1) * 48} 42}`).join('')}`).join('') + `
<path d="M115 74h10M120 69v10M235 74h10M240 69v10" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
<text x="180" y="166" font-size="13" text-anchor="middle" fill="var(--ink)">Mỗi bữa phụ nhắm tới</text><text x="180" y="187" font-size="16" font-weight="800" text-anchor="middle" fill="var(--ink)">250–400 kcal, 10–20 g đạm</text>` },
  { p: 4, k: 'cot', dv: 'kcal', t: 'Thêm một chút, được bao nhiêu năng lượng?', c: 'Ghép vài thứ nhỏ là đủ 300–500 kcal, không cần ăn thêm một bữa lớn.', d: [
    ['lac', 'Lạc rang 30 g', 170, 'v', 'khoảng 170 kcal'], ['hopsua', 'Sữa tươi nguyên kem 220 ml', 140, 'b', 'khoảng 140 kcal'], ['oliu', 'Dầu ô liu 1 thìa canh', 120, 'v', 'khoảng 120 kcal'], ['lac', 'Bơ lạc 1 thìa canh (16 g)', 95, 'v', 'khoảng 95 kcal'], ['com', 'Cơm thêm nửa bát (65 g)', 85, 'y', 'khoảng 85 kcal']] },
  { p: 5, k: 'buoc', t: 'Chen bữa phụ vào lúc nào trong ngày?', c: 'Cách bữa chính khoảng 2–3 giờ để không làm bữa chính bị giảm.', d: [
    ['lac', 'Giữa sáng', 'Lạc, hạt, chuối, sữa'], ['suachua', 'Giữa chiều', 'Sữa chua, hạt, bánh mì'], ['ta', 'Sau tập', '20–30 g đạm và bột đường'], ['sua', 'Trước ngủ', 'Nhẹ: sữa hoặc sữa chua']] }];
HINH['k14-3'] = [
  { p: 1, k: 'mon', t: 'Giảm ít mà lợi nhiều: chương trình DPP', c: 'Ở người tiền đái tháo đường, giảm cân vừa phải cộng vận động đã giảm hơn một nửa số ca mới mắc so với giả dược.', d: [
    ['cannang', 'Giảm cân nặng', 'khoảng 7%', 'Người 80 kg: khoảng 5–6 kg', 'b'], ['chay', 'Vận động', '150 phút', 'Mỗi tuần', 'b'], ['dung', 'Ca mới mắc đái tháo đường', 'giảm 58%', 'So với giả dược', 'g']] },
  { p: 3, k: 'phan', i: 'cannang', t: 'Không tập thì cân mất đi gồm những gì?', c: 'Có thể tới khoảng một phần tư là khối nạc. Đủ đạm 1,2–1,6 g/kg và tập kháng lực 2–3 buổi/tuần giúp giữ lại phần này.', d: [
    ['Phần còn lại, chủ yếu là mỡ', 75, 'y', 'Phần lớn'], ['Khối nạc, trong đó có cơ', 25, 'r', 'Có thể tới khoảng 1/4']] },
  { p: 5, k: 'tam', i: 'cannang', n: 'Giảm được và giữ được', t: 'Năm thói quen quan trọng hơn tên chế độ ăn', c: 'Chế độ tốt nhất là chế độ người đó duy trì được.', d: [
    ['nhatky', 'Tự theo dõi', 'Ghi chép ăn uống, cân hằng tuần', 'g'], ['dia', 'Lập kế hoạch bữa ăn', 'Biết trước hôm nay ăn gì', 'g'], ['ngu', 'Ngủ đủ', 'Thiếu ngủ ảnh hưởng tới cân nặng', 'b'], ['nao', 'Quản lý stress', 'Stress cũng ảnh hưởng tới cân nặng', 'b'], ['nguoi', 'Có người hỗ trợ', 'Gia đình, bạn bè, người tư vấn', 'v']] }];
HINH['k14-4'] = [
  { p: 1, k: 'thang', t: 'Mật độ năng lượng: bao nhiêu kcal trong 1 g?', c: 'Ăn nhiều món ở đầu bên trái thì bụng vẫn đầy mà ít kcal.', d: [
    [.6, 'Rất thấp: dưới 0,6', 'g', 'Rau, canh, quả nhiều nước'], [1.5, 'Thấp: 0,6–1,5', 'b', 'Cơm, cá hấp, đậu phụ, ức gà luộc'], [4, 'Vừa: 1,5–4', 'y', 'Bánh mì, thịt mỡ, phô mai'], [9, 'Cao: trên 4', 'r', 'Lạc, dầu, bánh quy, snack chiên']] },
  { p: 4, k: 'cot', dv: 'kcal', t: 'Năng lượng ẩn nằm ở đâu?', c: 'Phần thêm vào và đồ uống có thể nhiều kcal hơn hẳn một đĩa rau. Số ước tính, mỗi quán một khác.', d: [
    ['trasua', 'Trà sữa trân châu, ly 500 ml', 375, 'r', '300–450 kcal'], ['molon', 'Mỡ hành, nước béo, dầu chiên xào', 200, 'r', 'thêm 100–300 kcal'], ['caphe', 'Cà phê sữa đá, 1 ly', 125, 'y', '100–150 kcal'], ['dauan', 'Dầu ăn, 1 thìa canh', 105, 'y', '90–120 kcal'], ['canh', 'Canh rau hoặc rau luộc, 200 g', 40, 'g', '20–60 kcal']] },
  { o: 1, p: 3, k: 've', vb: '0 0 360 218', t: 'Hai đĩa khoai cùng khoảng 300 kcal', c: 'Khoai luộc 80–90 kcal/100 g, khoai chiên có thể trên 300 kcal/100 g. Cùng năng lượng nhưng đĩa luộc nhiều gấp khoảng 3,5 lần.', s: `
<circle cx="92" cy="84" r="80" fill="#fff" stroke="#b9c9bd" stroke-width="2"/><circle cx="92" cy="84" r="66" fill="none" stroke="#dfe8e0" stroke-width="2"/><circle cx="268" cy="84" r="80" fill="#fff" stroke="#b9c9bd" stroke-width="2"/><circle cx="268" cy="84" r="66" fill="none" stroke="#dfe8e0" stroke-width="2"/>
${[0, 1, 2, 3, 4, 5].map(i => `{khoaitay ${(92 + 43 * Math.cos(i * Math.PI / 3) - 23).toFixed(1)} ${(84 + 43 * Math.sin(i * Math.PI / 3) - 23).toFixed(1)} 46}`).join('')}{khoaitay 69 61 46}
${[[-24, 6, 20], [-14, -8, -35], [-4, 10, 60], [4, -4, 10], [12, 8, -20], [20, -6, 45], [0, 2, -65], [-10, 14, -10], [14, 16, 80]].map(([x, y, r], i) => `<rect x="${268 + x - 19}" y="${84 + y - 4}" width="38" height="8" rx="2" fill="${i % 2 ? '#f0b429' : '#e59a1c'}" stroke="#b8730f" transform="rotate(${r} ${268 + x} ${84 + y})"/>`).join('')}
<text x="92" y="186" font-size="14" font-weight="800" text-anchor="middle" fill="var(--ink)">Luộc: khoảng 350 g</text><text x="268" y="186" font-size="14" font-weight="800" text-anchor="middle" fill="var(--ink)">Chiên: khoảng 100 g</text>
<text x="92" y="206" font-size="13" text-anchor="middle" fill="var(--ink)">Đầy đĩa, no bụng</text><text x="268" y="206" font-size="13" text-anchor="middle" fill="var(--ink)">Ít nước, thấm dầu</text>` }];
HINH['k14-5'] = [
  { p: 1, k: 've', vb: '0 0 360 214', t: 'Ba kiểu nhịn ăn gián đoạn trông như thế nào?', c: 'Các thử nghiệm cho thấy giảm cân không khác có ý nghĩa so với hạn chế năng lượng thông thường. Lợi ích là giúp một số người ăn ít đi dễ hơn.', s: `
<text x="94" y="18" font-size="14" font-weight="800" text-anchor="middle" fill="var(--ink)">16:8 (ví dụ 11–19 giờ)</text>
<circle cx="94" cy="122" r="68" fill="#5b6b8c"/><path d="M94 122L111.600 187.700A68 68 0 0 1 28.300 104.400z" fill="#3c9a45"/><circle cx="94" cy="122" r="68" fill="none" stroke="var(--ink)" stroke-width="2"/>
<text x="68" y="140" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">Ăn</text><text x="68" y="156" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">8 giờ</text><text x="116" y="94" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">Nhịn</text><text x="116" y="110" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">16 giờ</text>
<text x="94" y="48" font-size="12" text-anchor="middle" fill="var(--ink)">0h</text><text x="166" y="126" font-size="12" fill="var(--ink)">6h</text><text x="118" y="205" font-size="12" text-anchor="middle" fill="var(--ink)">11h</text><text x="24" y="102" font-size="12" text-anchor="end" fill="var(--ink)">19h</text>
<text x="202" y="50" font-size="14" font-weight="800" fill="var(--ink)">5:2 (một tuần)</text>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${212 + i * 22}" cy="70" r="${i === 1 || i === 4 ? 5 : 9.5}" fill="${i === 1 || i === 4 ? '#e59a1c' : '#3c9a45'}"/>`).join('')}
<text x="202" y="98" font-size="12" fill="var(--ink)">2 ngày: 500–600 kcal</text>
<text x="202" y="136" font-size="14" font-weight="800" fill="var(--ink)">Nhịn cách ngày</text>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${212 + i * 22}" cy="156" r="${i % 2 ? 5 : 9.5}" fill="${i % 2 ? '#e59a1c' : '#3c9a45'}"/>`).join('')}
<text x="202" y="184" font-size="12" fill="var(--ink)">Xen ngày ăn, ngày nhịn</text>` },
  { p: 4, k: 'sosanh', t: 'Detox, nước ép: lời hứa và thực tế', c: 'Cân tụt vài ngày không phải là thải độc, và thường quay lại ngay.', d: [
    ['r', 'nuocep', 'Lời quảng cáo', ['Thải sạch độc tố', 'Giảm cân nhanh trong vài ngày']],
    ['b', 'cqgan', 'Điều thật sự xảy ra', ['Gan, thận, phổi, ruột đã là hệ thải độc', 'Cân giảm do ăn rất ít, mất nước, mất glycogen', 'Rủi ro: thiếu đạm, hạ đường máu']]] },
  { o: 1, p: 1, k: 've', vb: '0 0 360 214', t: 'Nhiều con đường, cùng một cửa', c: 'Mỗi chế độ là một cách khác nhau để ăn ít hơn. Khi năng lượng tương đương, kết quả giảm cân gần như nhau.', s: `
${[['16:8: bớt giờ ăn', '#cfe4f5'], ['5:2: bớt ngày ăn', '#e2d6f3'], ['Keto: rất ít bột đường', '#ffe9a8'], ['Ăn ít chất béo', '#cfe9d0']].map(([t, m], i) => `<rect x="6" y="${8 + i * 51}" width="154" height="40" rx="10" fill="${m}"/><text x="83" y="${33 + i * 51}" font-size="13" font-weight="600" text-anchor="middle" fill="#14231a">${t}</text><path d="M162 ${28 + i * 51}L190 ${76 + i * 20}" stroke="var(--ink)" stroke-width="2.500"/>`).join('')}
<rect x="190" y="62" width="88" height="88" rx="14" fill="#2e7d32"/><text x="234" y="102" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">Thiếu hụt</text><text x="234" y="121" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">năng lượng</text>
<path d="M281 106h13m-7-7 8 7-8 7" fill="none" stroke="var(--ink)" stroke-width="3"/>{cannang 298 72 58}<text x="327" y="148" font-size="13" font-weight="800" text-anchor="middle" fill="var(--ink)">Giảm cân</text>` }];
HINH['k14-6'] = [
  { p: 2, k: 'cot', dv: '%', max: 100, t: 'Người giữ cân thành công có thói quen gì?', c: 'Sổ đăng ký NWCR ở Mỹ: những người đã giảm ít nhất khoảng 13,6 kg và giữ được ít nhất 1 năm.', d: [
    ['chay', 'Vận động khoảng 1 giờ mỗi ngày', 90, 'g', 'khoảng 90%'], ['trung', 'Ăn sáng hằng ngày', 78, 'g', 'khoảng 78%'], ['cannang', 'Tự cân ít nhất mỗi tuần', 75, 'b', 'khoảng 75%'], ['dongho', 'Xem tivi dưới 10 giờ mỗi tuần', 62, 'b', 'khoảng 62%']] },
  { p: 5, k: 've', vb: '0 0 360 220', t: 'Dùng semaglutide rồi ngừng: cân nặng đi thế nào?', c: 'Hình phác theo STEP 1 và phần mở rộng. Một năm sau khi ngừng thuốc và ngừng chương trình lối sống, khoảng hai phần ba số cân đã giảm quay lại.', s: `
<path d="M46 34V186H350" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M46 40H350" stroke="var(--ink)" stroke-width="1.200" stroke-dasharray="3 5" opacity=".6"/><text x="6" y="45" font-size="12" fill="var(--ink)">Cân</text><text x="6" y="59" font-size="12" fill="var(--ink)">đầu</text>
<path d="M200 28V186" stroke="var(--ink)" stroke-width="1.500" stroke-dasharray="4 4"/><text x="200" y="20" font-size="13" font-weight="800" text-anchor="middle" fill="var(--ink)">Ngừng thuốc</text>
<path d="M46 40C90 52 140 59 200 59" fill="none" stroke="var(--X)" stroke-width="3.500" stroke-dasharray="7 4"/><text x="98" y="76" font-size="12" fill="var(--ink)">Giả dược: 2,4%</text>
<path d="M46 40C84 110 138 158 200 159" fill="none" stroke="var(--G)" stroke-width="5" stroke-linecap="round"/><path d="M200 159C246 156 276 92 330 80" fill="none" stroke="var(--R)" stroke-width="5" stroke-linecap="round"/><circle cx="200" cy="159" r="6" fill="var(--G)" stroke="#fff" stroke-width="2"/>
<text x="58" y="162" font-size="13" font-weight="800" fill="var(--ink)">Giảm 14,9%</text><text x="352" y="64" font-size="13" font-weight="800" text-anchor="end" fill="var(--ink)">Lấy lại khoảng 2/3</text>
<text x="46" y="206" font-size="12" text-anchor="middle" fill="var(--ink)">Bắt đầu</text><text x="200" y="206" font-size="12" text-anchor="middle" fill="var(--ink)">Tuần 68</text><text x="322" y="206" font-size="12" text-anchor="middle" fill="var(--ink)">1 năm sau</text>` },
  { o: 1, p: 3, k: 'tam', i: 'thuoc', n: 'Đang dùng GLP-1', t: 'Thuốc giúp ăn ít, còn ăn gì là việc của mình', c: 'Mục tiêu là cân giảm chủ yếu từ mỡ, giữ được cơ và ít tác dụng phụ. Thuốc phải do bác sĩ kê và theo dõi.', d: [
    ['trung', 'Đạm mỗi bữa', 'Khoảng 1,0–1,5 g/kg mỗi ngày', 'g'], ['ta', 'Tập kháng lực', '2–3 buổi mỗi tuần để giữ cơ', 'g'], ['nuoc', 'Đủ nước, tăng xơ dần', 'Khoảng 1,5–2 lít, đỡ táo bón', 'b'], ['bat', 'Bữa nhỏ, ăn chậm', 'Dừng khi vừa no để đỡ buồn nôn', 'b'], ['chien', 'Tránh món nhiều mỡ, chiên', 'Dễ gây buồn nôn, đầy bụng', 'r'], ['canhbao', 'Đau bụng dữ dội, nôn kéo dài', 'Bù nước và báo bác sĩ', 'r']] }];
