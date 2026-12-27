window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions[2] = [
  {
    "id": "it3120_ch02_001",
    "chapter": 2,
    "topic": "Ước lượng UCP · Trọng số tác nhân (UAW)",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 6 · Đề CK 20221 · Đề Chẵn · Câu 5",
    "type": "mc",
    "kind": "theory",
    "q": "Loại tác nhân nào trong các trường hợp được liệt kê có trọng số được đánh giá cao nhất?",
    "opts": [
      "Hệ thống ngoại với giao diện dựa trên API",
      "Hệ quản trị CSDL",
      "Hệ thống ngoại với giao diện dựa trên TCP/IP",
      "Tác nhân là người"
    ],
    "ans": 3,
    "hint": "Trong UCP (Use Case Points): Simple (API)=1, Average (TCP/IP hoặc dòng lệnh)=2, Complex (người qua GUI)=3.",
    "exp": "Đáp án đúng: <b>Tác nhân là người</b>. Theo phương pháp Use Case Points (UCP), trọng số tác nhân lần lượt là: Đơn giản (hệ thống ngoài qua API) = 1; Trung bình (giao thức như TCP/IP hoặc giao diện dòng lệnh) = 2; Phức tạp (tác nhân người tương tác qua GUI) = 3."
  },
  {
    "id": "it3120_ch02_002",
    "chapter": 2,
    "topic": "Phương pháp UCP · Hệ số môi trường (ECF)",
    "source": "Đề CK 20251 · Q14",
    "type": "mc",
    "kind": "theory",
    "q": "Theo phương pháp UCP điều nào làm tăng thời gian phát triển hệ thống?",
    "opts": [
      "Tăng kinh nghiệm về hệ thống tương tự",
      "Tăng nhân sự bán thời gian",
      "Tăng động lực làm việc",
      "Giữ yêu cầu ổn định"
    ],
    "ans": 1,
    "hint": "Trong 8 yếu tố môi trường (EF) của UCP, yếu tố F7 (Part-time staff) có trọng số âm (-1).",
    "exp": "Đáp án đúng: <b>Tăng nhân sự bán thời gian</b>. Trong công thức UCP, nhân sự bán thời gian (F7) mang trọng số âm (<code>-1</code>); khi giá trị F7 tăng thì <code>EFactor</code> giảm, kéo theo hệ số môi trường <code>ECF = 1.4 - 0.03 × EFactor</code> <b>tăng lên</b>, làm tăng nỗ lực ước lượng và kéo dài thời gian phát triển. Ba yếu tố còn lại đều giúp giảm thời gian."
  }
];
