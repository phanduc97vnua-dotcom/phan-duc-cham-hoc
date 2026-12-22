HINH['k01-0'] = [
  { k: 'mon', t: 'Sáu nhóm chất và nơi tìm thấy chúng', c: 'Ba nhóm màu vàng cho năng lượng. Ba nhóm màu xanh không cho năng lượng nhưng thiếu là sinh bệnh.', d: [
    ['com', 'Bột đường', '4 kcal/g', 'Nhiên liệu chính của não và cơ', 'y'],
    ['ca', 'Chất đạm', '4 kcal/g', 'Xây cơ, enzym, kháng thể', 'y'],
    ['dauan', 'Chất béo', '9 kcal/g', 'Dự trữ, giúp hấp thu A, D, E, K', 'y'],
    ['cam', 'Vitamin', '0 kcal', 'Giúp enzym hoạt động', 'b'],
    ['hopsua', 'Chất khoáng', '0 kcal', 'Xương, máu, điện giải', 'b'],
    ['nuoc', 'Nước', '0 kcal', 'Vận chuyển, điều nhiệt', 'b']] },
  { p: 2, k: 'cot', dv: 'kcal/g', t: 'Mỗi gam cho bao nhiêu năng lượng?', c: 'Một gam béo cho năng lượng gấp hơn hai lần một gam đạm hay bột đường. Cồn cũng cho nhiều năng lượng.', d: [
    ['dauan', 'Chất béo', 9, 'r'], ['ruou', 'Cồn', 7, 'v'], ['com', 'Bột đường', 4, 'y'], ['ca', 'Chất đạm', 4, 'b'], ['xo', 'Chất xơ', 2, 'g']] },
  { p: 5, k: 'phan', i: 'nangluong', t: 'Năng lượng một ngày đi đâu?', c: 'Phần lớn năng lượng dùng để giữ cơ thể sống. Hoạt động thể lực là phần thay đổi nhiều nhất giữa người này và người khác.', d: [
    ['Chuyển hóa cơ bản: tim đập, thở, giữ ấm', 65, 'b', '60–70%'], ['Hoạt động thể lực', 25, 'g', 'Phần còn lại'], ['Tiêu hóa thức ăn', 10, 'y', 'khoảng 10%']] }];
HINH['k01-1'] = [
  { p: 2, k: 've', vb: '0 0 360 190', t: 'Mua 250 g cá, ăn được bao nhiêu?', c: 'Cá có tỉ lệ thải bỏ 40%: mua 250 g thì bỏ đầu, xương, ruột 100 g, còn 150 g ăn được. Bảng chỉ tính trên phần ăn được.', s: `
<rect x="10" y="92" width="340" height="34" rx="8" fill="var(--G)"/><path d="M214 92h128a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H214z" fill="var(--X)"/>
<text x="112" y="114" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">Ăn được 150 g</text><text x="282" y="114" font-size="14" font-weight="800" text-anchor="middle" fill="#14231a">Bỏ 100 g</text>
{ca 20 6 72}<text x="108" y="40" font-size="15" font-weight="800" fill="var(--ink)">Mua 250 g cá nguyên con</text><text x="108" y="62" font-size="13" fill="var(--ink)">Tỉ lệ thải bỏ khoảng 40%</text>
<text x="180" y="154" font-size="14" text-anchor="middle" fill="var(--ink)">Lượng mua = phần ăn được ÷ (1 − thải bỏ)</text><text x="180" y="177" font-size="15" font-weight="800" text-anchor="middle" fill="var(--ink)">150 ÷ 0,6 = 250 g</text>` },
  { p: 3, k: 'buoc', t: 'Gạo và cơm: cùng năng lượng, khác khối lượng', c: 'Nấu cơm chỉ thêm nước. Lấy số của gạo áp cho cơm sẽ tính thừa khoảng 2,5 lần.', d: [
    ['hatgao', '100 g gạo sống', 'Khoảng 344 kcal'], ['noi', 'Nấu chín, ngậm nước', 'Nặng lên 2,2–2,5 lần'], ['com', '100 g cơm chín', 'Chỉ còn khoảng 130 kcal']] },
  { p: 4, k: 'cot', dv: 'g', t: 'Đạm trong 100 g ăn được (sống)', c: 'Thịt nạc đứng đầu, trứng và đậu phụ cũng là nguồn đạm tốt.', d: [
    ['thitdo', 'Thịt bò loại I', 21, 'b'], ['thitdo', 'Thịt lợn nạc', 19, 'b'], ['ca', 'Cá chép', 16, 'b'], ['trung', 'Trứng gà', 14.8, 'b'], ['dauphu', 'Đậu phụ', 10.9, 'g'], ['hatgao', 'Gạo tẻ máy', 7.9, 'y'], ['sua', 'Sữa bò tươi', 3.9, 'x']] }];
HINH['k01-2'] = [
  { p: 1, k: 've', vb: '0 0 360 300', t: 'Ô vuông thức ăn: mỗi bữa đủ bốn ô', c: 'Nhìn mâm cơm rồi hỏi: còn trống ô nào? Bát cháo chỉ có gạo và nước là thiếu ba ô.', s: `
<rect x="10" y="8" width="166" height="138" rx="14" fill="#ffe9a8"/><rect x="184" y="8" width="166" height="138" rx="14" fill="#cfe4f5"/><rect x="10" y="154" width="166" height="138" rx="14" fill="#fbd6cf"/><rect x="184" y="154" width="166" height="138" rx="14" fill="#cfe9d0"/>
<text x="93" y="32" font-size="15" font-weight="800" text-anchor="middle" fill="#14231a">1. Bột đường</text><text x="267" y="32" font-size="15" font-weight="800" text-anchor="middle" fill="#14231a">2. Chất đạm</text><text x="93" y="178" font-size="15" font-weight="800" text-anchor="middle" fill="#14231a">3. Chất béo</text><text x="267" y="178" font-size="15" font-weight="800" text-anchor="middle" fill="#14231a">4. Rau, quả</text>
{com 20 42 52}{bun 78 42 48}{khoailang 122 44 46}{banhmi 62 94 50}{thitdo 194 42 50}{ca 246 42 50}{trung 298 44 44}{dauphu 246 94 48}
{dauan 20 188 50}{lac 68 190 46}{vung 116 190 46}{molon 68 240 46}{rau 194 188 50}{carot 246 190 46}{cam 296 190 46}{chuoi 246 240 46}` },
  { p: 3, k: 'thap', t: 'Tháp dinh dưỡng: tầng càng rộng ăn càng nhiều', c: 'Tháp nói về lượng, không xếp hạng tốt xấu. Muối ở đỉnh nghĩa là chỉ cần rất ít.', d: [
    ['muoi', 'Muối', 'Dưới 5 g mỗi ngày', 'r'], ['dauan', 'Dầu mỡ, đường', 'Ăn ít', 'y'], ['ca', 'Thịt, cá, trứng, đậu, sữa', 'Ăn vừa phải', 'b'], ['rau', 'Rau và trái cây', 'Ít nhất 400 g mỗi ngày', 'g'], ['com', 'Ngũ cốc và nước', 'Nền của bữa ăn', 'v']] },
  { p: 5, k: 'dia', t: 'Đĩa ăn cân đối', c: 'Cách nhớ nhanh nhất khi ngồi vào bàn: rau nửa đĩa, tinh bột và đạm mỗi thứ một phần tư.', d: [
    [25, 'Tinh bột, ưu tiên nguyên hạt', 'y', ['com'], '1/4 đĩa'], [25, 'Thực phẩm giàu đạm', 'b', ['ca'], '1/4 đĩa'], [50, 'Rau và trái cây', 'g', ['rau', 'cachua', 'carot'], '1/2 đĩa']] }];
HINH['k01-3'] = [
  { p: 1, k: 'cot', dv: 'kcal/g', t: 'Một gam thức ăn chứa bao nhiêu năng lượng?', c: 'Càng nhiều nước và xơ thì càng nhẹ năng lượng. Càng nhiều béo thì càng đậm đặc.', d: [
    ['rau', 'Rau muống luộc', .25, 'g', '0,2–0,3'], ['sua', 'Sữa tươi không đường', .65, 'g', '0,6–0,7'], ['com', 'Cơm trắng', 1.3, 'g', '1,3'], ['trung', 'Trứng gà luộc', 1.6, 'y', '1,5–1,7'], ['banhmi', 'Bánh mì trắng', 2.7, 'y', '2,6–2,8'], ['lac', 'Lạc rang', 5.8, 'r', 'khoảng 5,8'], ['dauan', 'Dầu ăn', 9, 'r', '9']] },
  { p: 4, k: 'sosanh', t: 'Cùng kiến thức, áp dụng ngược chiều', c: 'Người thừa cân cần thức ăn nhẹ năng lượng. Người gầy, người ốm cần thức ăn đậm đặc. Cả hai đều cần nhiều vi chất.', d: [
    ['g', 'beo', 'Người thừa cân', ['Giảm mật độ năng lượng', 'Nhiều rau, canh, trái cây, đạm nạc', 'Ăn no mà ít kcal hơn']],
    ['y', 'gay', 'Người gầy, ốm, chán ăn', ['Tăng mật độ năng lượng', 'Thêm dầu, sữa, trứng, lạc vừng', 'Bát nhỏ mà vẫn đủ kcal']]] },
  { o: 2, p: 3, k: 'sosanh', t: 'Hai bữa phụ gần bằng nhau về năng lượng', c: 'Năng lượng gần như nhau nhưng giá trị dinh dưỡng chênh rất xa.', d: [
    ['r', 'banhkeo', 'Snack 40 g: khoảng 200 kcal', ['Tinh bột, dầu, muối', 'Gần như không có vi chất']],
    ['g', 'hopsua', 'Sữa 180 ml và 1 chuối: khoảng 230 kcal', ['Có đạm và canxi', 'Có kali và chất xơ']]] }];
HINH['k01-4'] = [
  { p: 2, k: 'sosanh', t: 'Hai loại sắt, hấp thu khác nhau', c: 'Sắt trong thịt dễ hấp thu và ít bị cản. Sắt trong rau, đậu cần được giúp thêm.', d: [
    ['b', 'thitdo', 'Sắt heme: hấp thu 15–35%', ['Thịt đỏ, gan, tiết, cá', 'Ít bị thức ăn khác ảnh hưởng']],
    ['g', 'dau', 'Sắt không heme: 2–20%', ['Rau, đậu, ngũ cốc, trứng', 'Tăng khi có vitamin C, thịt cá', 'Giảm khi có trà, phytate, canxi']]] },
  { p: 4, k: 'cot', dv: '%', max: 60, t: 'Bao nhiêu phần canxi được hấp thu?', c: 'Rau bó xôi có canxi nhưng oxalate giữ lại gần hết. Cải làn thì ngược lại.', d: [
    ['rau', 'Cải làn, cải xoăn', 50, 'g', 'khoảng 50%'], ['sua', 'Sữa', 30, 'b', 'khoảng 30%'], ['rau', 'Rau bó xôi', 5, 'r', 'khoảng 5%']] },
  { o: 1, p: 1, k: 've', vb: '0 0 360 220', t: 'Vitamin C mở cửa cho sắt', c: 'Vitamin C đổi Fe3+ thành Fe2+ dễ tan, nên qua được thành ruột. Tannin trong trà giữ sắt lại trong lòng ruột.', s: `
<text x="8" y="20" font-size="13" font-weight="800" fill="var(--ink)">Lòng ruột</text><text x="352" y="20" font-size="13" font-weight="800" text-anchor="end" fill="var(--ink)">Máu</text>
<path d="M226 30h26v44c0 6-8 6-8 12s8 6 8 12v18h-26v-18c0-6 8-6 8-12s-8-6-8-12zM226 124h26v84h-26z" fill="#e9a79b"/>
<rect x="296" y="30" width="56" height="178" rx="12" fill="#f3b9b3"/>
<circle cx="34" cy="74" r="21" fill="#b3261e"/><text x="34" y="79" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">Fe3+</text>{oi 64 52 44}
<path d="M114 74h22m-7-6 8 6-8 6" fill="none" stroke="var(--ink)" stroke-width="2.500"/>
<circle cx="166" cy="74" r="21" fill="#2e7d32"/><text x="166" y="79" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">Fe2+</text>
<path d="M192 80h98m-9-7 10 7-10 7" fill="none" stroke="#2e7d32" stroke-width="4"/>
<circle cx="324" cy="80" r="19" fill="#2e7d32"/><text x="324" y="85" font-size="12" font-weight="800" text-anchor="middle" fill="#fff">Fe2+</text>
<text x="100" y="116" font-size="13" text-anchor="middle" fill="var(--ink)">Có vitamin C: qua được</text>
<circle cx="34" cy="162" r="21" fill="#b3261e"/><text x="34" y="167" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">Fe3+</text>{tra 64 140 44}
<path d="M114 164h98" fill="none" stroke="#d9482f" stroke-width="4"/><path d="M204 154l16 20M220 154l-16 20" stroke="#d9482f" stroke-width="4"/>
<text x="100" y="206" font-size="13" text-anchor="middle" fill="var(--ink)">Uống trà cùng bữa: bị giữ</text>` }];
HINH['k01-5'] = [
  { p: 1, k: 'buoc', t: 'Bốn nhóm NOVA: từ tươi đến siêu chế biến', c: 'Càng sang phải càng xa thực phẩm ban đầu.', d: [
    ['rau', '1. Tươi, tối thiểu', 'Rau, gạo, cá, trứng, sữa tươi'], ['dauan', '2. Nguyên liệu nấu', 'Dầu, muối, đường, nước mắm'], ['duamuoi', '3. Chế biến', 'Dưa muối, cá khô, phô mai'], ['nuocngot', '4. Siêu chế biến', 'Nước ngọt, mì gói, xúc xích, snack']] },
  { p: 4, k: 'mon', t: 'Thử nghiệm 2 tuần của Kevin Hall (NIH, 2019)', c: 'Được ăn tự do, nhóm ăn đồ siêu chế biến ăn nhiều hơn hẳn dù thực đơn đưa ra có cùng calo, đường, béo và xơ.', d: [
    ['nguoi', 'Người tham gia', '20 người', 'Ăn tự do', 'x'], ['nangluong', 'Ăn thêm mỗi ngày', '+500 kcal', 'Khi ăn đồ siêu chế biến', 'r'], ['cannang', 'Cân nặng', '+0,9 kg', 'Sau 2 tuần', 'r']] },
  { o: 1, p: 1, k: 'tam', i: 'banhkeo', n: 'Vì sao dễ ăn quá tay?', t: 'Bốn lý do đồ siêu chế biến khiến ăn nhiều', c: 'Đây là các giả thuyết chính, tác động cùng lúc.', d: [
    ['dongho', 'Mềm, ít nhai', 'Ăn nhanh, tín hiệu no đến muộn', 'y'], ['nangluong', 'Đậm năng lượng', 'Ít thức ăn mà nhiều kcal', 'r'], ['muoi', 'Đường, béo, muối', 'Pha đúng khẩu vị nên khó dừng', 'r'], ['xo', 'Ít xơ, ít đạm', 'Kém no lâu', 'y']] }];
