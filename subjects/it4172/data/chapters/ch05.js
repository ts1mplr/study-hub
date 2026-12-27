window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.chapterQuestions = window.STUDY_HUB_IT4172_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4172_DATA.chapterQuestions[5] = [
  {
    id: "it4172_ch05_001",
    chapter: 5,
    topic: "Vai trò của Cyclic Prefix (CP) trong OFDM",
    source: "Lecture Notes · Ch.5.1 (tr.136–138)",
    type: "mc",
    q: "Trong hệ thống MIMO-OFDM ở Chương 5, mục đích chính của việc chèn tiền tố vòng (Cyclic Prefix, CP) có độ dài $N_G$ vào mỗi ký hiệu OFDM là gì?",
    opts: [
      "Chống nhiễu liên ký hiệu (ISI) và chuyển tích chập tuyến tính thành tích chập vòng.",
      "Tăng gấp đôi tốc độ dữ liệu trên mỗi sóng mang con.",
      "Loại bỏ hoàn toàn nhiễu trắng cộng (AWGN) ở phía thu.",
      "Thay thế hoàn toàn khối FFT và IFFT."
    ],
    ans: 0,
    hint: "CP sao chép phần cuối của ký hiệu OFDM lên đầu để độ dài CP lớn hơn trễ trải kênh đa đường.",
    exp: "Tiền tố vòng (CP) giúp <b>Chống nhiễu liên ký hiệu (ISI) và chuyển tích chập tuyến tính thành tích chập vòng.</b> Nhờ đó khối FFT ở phía thu biến kênh đa đường thành phép nhân từng phần tử đơn giản trên mỗi sóng mang con."
  },
  {
    id: "it4172_ch05_002",
    chapter: 5,
    topic: "Ước lượng kênh LS (Least Squares)",
    source: "Lecture Notes · Ch.5.2 (tr.140–141)",
    type: "mc",
    q: "Trong bộ ước lượng kênh dựa trên tín hiệu hoa tiêu (pilot) ở Chương 5, công thức ước lượng bình phương tối thiểu $\\hat{\\mathbf{h}}_{\\text{LS}}(t) = (\\mathbf{X}^H \\mathbf{X})^{-1}\\mathbf{X}^H \\mathbf{y}_b(t)$ có hạn chế chính nào?",
    opts: [
      "Nhạy cảm với nhiễu nền và không tận dụng tương quan thống kê của kênh truyền.",
      "Đòi hỏi biết trước chính xác ma trận hiệp phương sai kênh $\\mathbf{R}_{hh}$ và công suất nhiễu $\\sigma_w^2$.",
      "Chỉ hoạt động được với hệ thống SISO, không áp dụng được cho MIMO 2×2.",
      "Không thể tính toán trong miền tần số sau khối FFT."
    ],
    ans: 0,
    hint: "So sánh ước lượng LS với ước lượng MMSE trong phương trình (5.12) và (5.15) của Lecture Notes.",
    exp: "Ước lượng LS rất đơn giản vì không cần thông tin thống kê kênh, nhưng do đó <b>Nhạy cảm với nhiễu nền và không tận dụng tương quan thống kê của kênh truyền.</b> (Khác với MMSE dùng $\\mathbf{R}_{hh}$ và $\\sigma_w^2$.)"
  },
  {
    id: "it4172_ch05_003",
    chapter: 5,
    topic: "Biểu diễn tín hiệu phức đưa vào DNN",
    source: "Lecture Notes · Ch.5.2 (tr.142–143)",
    type: "mc",
    q: "Vì kênh truyền ước lượng $\\hat{\\mathbf{h}}_{\\text{LS}}(t)$ có giá trị phức trong khi mạng nơ-ron sâu (DNN) tiêu chuẩn xử lý số thực, tác giả Lecture Notes đã biểu diễn đầu vào/đầu ra 4 mẫu kênh phức của mỗi cặp ăng-ten thành véc-tơ bao nhiêu phần tử thực?",
    opts: [
      "8 phần tử thực gồm phần thực và phần ảo của 4 mẫu kênh.",
      "4 phần tử thực chỉ giữ lại biên độ của kênh.",
      "4 phần tử thực chỉ giữ lại pha của kênh.",
      "16 phần tử thực do nhân chéo các cặp sóng mang."
    ],
    ans: 0,
    hint: "Mỗi số phức được tách thành cặp $(\\mathrm{Re}\\{\\cdot\\}, \\mathrm{Im}\\{\\cdot\\})$.",
    exp: "Theo phương trình (5.18)–(5.20) và kiến trúc DNN-1 $(8, 16, 16, 16, 8)$, DNN-2 $(8, 32, 32, 32, 8)$, lớp đầu vào và đầu ra có đúng <b>8 phần tử thực gồm phần thực và phần ảo của 4 mẫu kênh.</b>"
  },
  {
    id: "it4172_ch05_004",
    chapter: 5,
    topic: "Hàm mất mát khi huấn luyện DNN ước lượng kênh",
    source: "Lecture Notes · Ch.5.2 (tr.143)",
    type: "mc",
    q: "Hàm mất mát (loss function) được sử dụng để huấn luyện mô hình ước lượng kênh hỗ trợ bởi DNN trong Lecture Notes là:",
    opts: [
      "Sai số bình phương trung bình (MSE) giữa kênh ước lượng và kênh thực tế.",
      "Hàm Cross-Entropy cho bài toán phân loại nhị phân.",
      "Tỉ lệ lỗi bit BER đo trực tiếp bằng mô phỏng Monte Carlo.",
      "Chuẩn $L_1$ của sai số pha giữa các sóng mang."
    ],
    ans: 0,
    hint: "Xem phương trình (5.21): $L(\\mathbf{W}, \\mathbf{B}) = \\dfrac{1}{NT}\\sum\\sum \\|\\hat{\\mathbf{h}}_n(t) - \\mathbf{h}_n(t)\\|_2^2$.",
    exp: "Mục tiêu huấn luyện DNN là tối thiểu hóa <b>Sai số bình phương trung bình (MSE) giữa kênh ước lượng và kênh thực tế.</b>"
  },
  {
    id: "it4172_ch05_005",
    chapter: 5,
    topic: "Kiến trúc DNN-1 và DNN-2 trong MIMO-OFDM",
    source: "Lecture Notes · Ch.5.2–5.3 (tr.142–147)",
    type: "ms",
    q: "Chọn các phát biểu <b>đúng</b> về hai mô hình ước lượng kênh DNN-1 và DNN-2 trong Chương 5:",
    opts: [
      "Cả hai mô hình đều có 3 lớp ẩn.",
      "DNN-1 có số nơ-ron mỗi lớp ẩn là 16, còn DNN-2 có số nơ-ron mỗi lớp ẩn là 32.",
      "Cả hai đều tinh chỉnh từ ước lượng LS thô thay vì thay thế toàn bộ khối FFT.",
      "Mô hình DNN-2 luôn giảm sai số gấp đôi so với DNN-1 nhờ tăng gấp đôi số nơ-ron."
    ],
    ans: [0, 1, 2],
    hint: "Đọc kết luận ở mục 5.3 trang 147 về so sánh hiệu suất giữa DNN-1 và DNN-2.",
    exp: "DNN-1 $(8, 16, 16, 16, 8)$ và DNN-2 $(8, 32, 32, 32, 8)$ đều có <b>3 lớp ẩn</b> và học tinh chỉnh từ ước lượng LS ban đầu. Tuy nhiên trong kết quả mô phỏng (tr.147), hai mô hình chỉ khác nhau một chút nên việc tăng gấp đôi nơ-ron không mặc nhiên giảm sai số gấp đôi."
  },
  {
    id: "it4172_ch05_006",
    chapter: 5,
    topic: "Phân bổ sóng mang con trong MIMO 2×2 OFDM",
    source: "Lecture Notes · Ch.5.1 (tr.137)",
    type: "mc",
    q: "Trong hệ thống MIMO-OFDM $2 \\times 2$ trình bày ở mục 5.1, véc-tơ ký hiệu $\\mathbf{x}(t) = [x_1(t), x_2(t), \\dots, x_N(t)]$ được tách gửi lên 2 ăng-ten phát Tx1 và Tx2 như thế nào?",
    opts: [
      "Tx1 phát các phần tử chỉ số lẻ, Tx2 phát các phần tử chỉ số chẵn.",
      "Cả hai ăng-ten phát bản sao giống hệt nhau trên toàn bộ $N$ sóng mang.",
      "Tx1 phát nửa đầu tần số thấp, Tx2 phát nửa sau tần số cao.",
      "Tx1 phát phần thực, Tx2 phát phần ảo."
    ],
    ans: 0,
    hint: "Xem phương trình (5.2)–(5.3): $\\mathbf{x}_1(t) = \\mathbf{x}_{\\text{odd}}(t)$ và $\\mathbf{x}_2(t) = \\mathbf{x}_{\\text{even}}(t)$.",
    exp: "Theo phương trình (5.2) và (5.3), <b>Tx1 phát các phần tử chỉ số lẻ, Tx2 phát các phần tử chỉ số chẵn.</b>"
  }
];
