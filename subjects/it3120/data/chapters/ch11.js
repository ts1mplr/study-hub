window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[11] = [
  {
    id: "it3120_ch11_001",
    chapter: 11,
    topic: "Sơ đồ bố cục giao diện (UI Layout)",
    source: "Tổng ôn 1 · Câu 5 · Tổng ôn 2 · Câu 13 · Thi thử 20242 · Câu 20",
    type: "mc",
    q: "Chọn mô tả đúng về sơ đồ bố cục giao diện như trong hình vẽ:",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 300 165\" width=\"100%\" style=\"max-width:300px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"10\" width=\"276\" height=\"145\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><line x1=\"12\" y1=\"42\" x2=\"288\" y2=\"42\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"22\" y=\"32\" font-size=\"16\" font-weight=\"700\" fill=\"var(--ink)\">[XOR] TopView</text><rect x=\"26\" y=\"56\" width=\"116\" height=\"84\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><line x1=\"26\" y1=\"80\" x2=\"142\" y2=\"80\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"34\" y=\"73\" font-size=\"13.5\" fill=\"var(--ink)\">View1</text><rect x=\"158\" y=\"56\" width=\"116\" height=\"84\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><line x1=\"158\" y1=\"80\" x2=\"274\" y2=\"80\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"166\" y=\"73\" font-size=\"13.5\" fill=\"var(--ink)\">View2</text></svg>"
    },
    opts: [
      "Người lập trình có thể tư lựa chọn triển khai View1 hoặc View2",
      "Ở 1 thời điểm chỉ có 1 khung nhìn View1 hoặc View2 được hiển thị.",
      "Các khung nhìn View1 và View2 cùng được hiển thị hoặc cùng được ẩn đi",
      "Các khung nhìn View1 và View2 được hiển thị đồng thời"
    ],
    ans: 1,
    hint: "Từ khóa [XOR] biểu thị phép tuyển loại trừ (exclusive OR) giữa các khung nhìn con.",
    exp: "Đáp án chính xác là: <b>Ở 1 thời điểm chỉ có 1 khung nhìn View1 hoặc View2 được hiển thị.</b> Nhãn <code>[XOR]</code> trên khung chứa <code>TopView</code> chỉ ra rằng các khung nhìn con bên trong loại trừ lẫn nhau: tại một thời điểm chỉ một trong hai khung nhìn <code>View1</code> hoặc <code>View2</code> được hiển thị (giống tab hoặc card layout)."
  },
  {
    id: "it3120_ch11_002",
    chapter: 11,
    topic: "Quy trình thiết kế giao diện đồ họa",
    source: "Tổng ôn 1 · Câu 10",
    type: "mc",
    q: "Giai đoạn nào trong thiết kế giao diện đồ họa tập trung vào cơ sở đảm bảo tính nhất quán giữa các giao diện khác nhau trong hệ thống?",
    opts: [
      "Vẽ nguyên mẫu giao diện",
      "Lựa chọn hình tượng giao diện",
      "Biên soạn quy chuẩn giao diện",
      "Thiết kế cấu trúc và lô-gic điều hướng"
    ],
    ans: 2,
    hint: "Tài liệu nào quy định chung về màu sắc, phông chữ, bố cục và thành phần chuẩn cho toàn bộ màn hình?",
    exp: "Đáp án chính xác là: <b>Biên soạn quy chuẩn giao diện</b>. Quy chuẩn giao diện (Interface Standards / Style Guide) xác định thống nhất các yếu tố như màu sắc, biểu tượng, kiểu chữ, vị trí nút lệnh để đảm bảo tính nhất quán (consistency) trên toàn hệ thống."
  },
  {
    id: "it3120_ch11_003",
    chapter: 11,
    topic: "Quy chuẩn giao diện (UI Standards)",
    source: "Thi thử 20221 · Câu 23",
    type: "mc",
    q: "Trong thiết kế giao diện quy chuẩn giao diện giữ vai trò nào?",
    opts: [
      "Đảm bảo yêu cầu hiệu năng",
      "Đảm bảo hiệu quả sử dụng",
      "Đảm bảo tính nhất quán",
      "Đảm bảo tính bảo mật"
    ],
    ans: 2,
    hint: "Vai trò trực tiếp nhất của bộ quy chuẩn/style guide khi nhiều màn hình được thiết kế song song.",
    exp: "Đáp án chính xác là: <b>Đảm bảo tính nhất quán</b>. Quy chuẩn giao diện (Interface Standards) đóng vai trò đảm bảo tính nhất quán về diện mạo và hành vi tương tác giữa các màn hình khác nhau, giúp người dùng dễ học và ít mắc lỗi."
  },
  {
    id: "it3120_ch11_004",
    chapter: 11,
    topic: "Thiết kế giao diện nhập liệu",
    source: "Thi thử 20242 · Câu 1",
    type: "mc",
    q: "Chọn 1 biện pháp hiệu quả để hạn chế lỗi nhập liệu khi thiết kế giao diện nhập?",
    opts: [
      "Sử dụng mầu sắc rực rỡ.",
      "Kiểm tra dữ liệu nhập, chỉ tiếp nhận dữ liệu nhập thỏa mãn ràng buộc.",
      "Cung cấp các phím tắt.",
      "Cung cấp các hướng dẫn chi tiết."
    ],
    ans: 1,
    hint: "Biện pháp kỹ thuật trực tiếp ngăn dữ liệu sai đi vào hệ thống là gì?",
    exp: "Đáp án chính xác là: <b>Kiểm tra dữ liệu nhập, chỉ tiếp nhận dữ liệu nhập thỏa mãn ràng buộc.</b> Kiểm tra tính hợp lệ (input validation) trực tiếp chặn và phản hồi ngay các giá trị sai định dạng hoặc vi phạm miền ràng buộc, giúp hạn chế lỗi nhập liệu hiệu quả nhất."
  }
];
