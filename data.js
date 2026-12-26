// ====== SỬA GIẢI THƯỞNG Ở ĐÂY ======  mỗi mục: [tiếng Anh, tiếng Việt]
const AWARDS = [
 { grade: ['Grade 12', 'Lớp 12'], year: '2025–2026', items: [
  { prize: ['Gold Medal', 'Huy chương Vàng'], name: ['1 IDEA 1 WORLD, Istanbul', '1 IDEA 1 WORLD, Istanbul'], more: ['International innovation, design and startup competition. Entered online, team of six.', 'Cuộc thi quốc tế về sáng tạo, thiết kế và khởi nghiệp. Dự thi trực tuyến, nhóm sáu người.'], when: ['March 2026', '3/2026'], cert: 'cert-1i1w-2026.jpg' },
  { prize: ['Second Prize', 'Giải Nhì'], name: ['Provincial contest for excellent students, English', 'Học sinh giỏi cấp tỉnh, môn Tiếng Anh'], more: ['Quang Ninh Department of Education and Training.', 'Sở Giáo dục và Đào tạo Quảng Ninh.'], when: ['December 2025', '12/2025'], cert: 'cert-provincial-2025.jpg' } ] },
 { grade: ['Grade 11', 'Lớp 11'], year: '2024–2025', items: [
  { prize: ['Silver Medal', 'Huy chương Bạc'], name: ['Internet Olympiads of English (IOE), national round', 'Olympic Tiếng Anh trên Internet (IOE), cấp quốc gia'], more: ['', ''], when: ['April 2025', '4/2025'], cert: 'cert-ioe-national-2025.jpg' },
  { prize: ['Second Prize', 'Giải Nhì'], name: ['Provincial contest for excellent students, English', 'Học sinh giỏi cấp tỉnh, môn Tiếng Anh'], more: ['Quang Ninh Department of Education and Training.', 'Sở Giáo dục và Đào tạo Quảng Ninh.'], when: ['December 2024', '12/2024'], cert: 'cert-provincial-2024.jpg' },
  { prize: ['Second Prize', 'Giải Nhì'], name: ['IOE, provincial round', 'IOE, cấp tỉnh'], more: ['', ''], when: ['March 2025', '3/2025'], cert: 'cert-ioe-province-2025.jpg' },
  { prize: ['Consolation Prize', 'Giải Khuyến khích'], name: ['iSpeak English debate', 'Tranh biện tiếng Anh iSpeak'], more: ['Team leader. Quang Ninh Department of Education and Training.', 'Đội trưởng. Sở Giáo dục và Đào tạo Quảng Ninh.'], when: ['November 2024', '11/2024'], cert: 'cert-ispeak-2024.jpg' } ] },
 { grade: ['Grade 10', 'Lớp 10'], year: '2023–2024', items: [
  { prize: ['Bronze Prize', 'Giải Đồng'], name: ['IOE, national round', 'IOE, cấp quốc gia'], more: ['I was in grade 10 and competed in the grade 11 category.', 'Mình học lớp 10 và thi ở khối 11.'], when: ['May 2024', '5/2024'], cert: 'cert-ioe-national-2024.jpg' },
  { prize: ['First Prize', 'Giải Nhất'], name: ['IOE, provincial round', 'IOE, cấp tỉnh'], more: ['', ''], when: ['March 2024', '3/2024'], cert: 'cert-ioe-province-2024.jpg' },
  { prize: ['First Prize', 'Giải Nhất'], name: ['Golden Bell English quiz', 'Rung chuông vàng Tiếng Anh'], more: ['Quang Yen Youth Union and Zika English Center. Scholarship worth 10 million VND.', 'Thị đoàn Quảng Yên và Trung tâm Anh ngữ Zika. Học bổng trị giá 10 triệu đồng.'], when: ['', ''], cert: 'cert-golden-bell.jpg' } ] },
];
// PM2.5 trung bình từng giờ, bắt đầu 18:00 ngày 24/12/2026. Có số mới thì thay ở đây.
const START = Date.UTC(2026, 11, 24, 18);
const PM25 = [72.9,81.7,85.3,85.1,86.0,90.5,58.4,38.8,36.4,32.2,18.9,11.1,6.2,8.2,14.7,13.5,14.0,12.4,11.3,12.7,12.0,17.0,23.4,34.2,26.3,20.1,14.8,15.5,16.9,17.6,19.0,23.5,27.2,30.0,32.5,33.1,33.7,34.1,34.8,39.1,38.2,40.9,32.7,32.5,47.7,45.5,49.6];
