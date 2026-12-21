window.STUDY_HUB_TEMPLATE_DATA = window.STUDY_HUB_TEMPLATE_DATA || {};
window.STUDY_HUB_TEMPLATE_DATA.lectureNotes = [];

window.STUDY_HUB_TEMPLATE_DATA.lectureNotes.push({
  chapter: 1,
  slide: "Giáo trình · Ch.1",
  pages: "tr. 1–12",
  shortChapter: 1,
  quizChapter: 1,
  title: "Cơ sở & Biểu diễn dữ liệu (Mẫu giáo trình đầy đủ)",
  summary: "Mẫu trang giáo trình đầy đủ hỗ trợ mục lục dính có thể thu gọn, tìm kiếm & highlight từ khóa trong chương, callout định nghĩa/định lý/lưu ý, ví dụ gập mở, khối code, bảng và hình minh họa.",
  sections: [
    {
      heading: "1.1 Định nghĩa & Callout chuẩn",
      bodyHtml: `<div class="th-def"><b>Định nghĩa:</b> Bit (binary digit) là đơn vị thông tin nhỏ nhất, chỉ nhận một trong hai trạng thái $0$ hoặc $1$.</div>
<p>Một byte gồm $8$ bit, có thể biểu diễn $2^8 = 256$ giá trị phân biệt (từ $0$ đến $255$ với số nguyên không dấu).</p>
<div class="th-thm"><b>Tính chất:</b> Với $n$ bit, số trạng thái phân biệt là $2^n$.</div>
<div class="th-note"><b>Lưu ý khi biên soạn:</b> Nếu môn có <code>katex: false</code> (như Android/Lập trình), KHÔNG dùng <code>$...$</code> và luôn escape <code>&amp;lt;</code>, <code>&amp;gt;</code>, <code>&amp;amp;</code> cho thẻ XML hoặc generics (VD: <code>List&amp;lt;String&amp;gt;</code>).</div>`,
      visual: {
        kind: "table",
        headers: ["Thành phần HTML", "Class / Tag", "Công dụng"],
        rows: [
          ["Định nghĩa", "<code>.th-def</code>", "Khung xanh nhấn định nghĩa quan trọng"],
          ["Định lý / Tính chất", "<code>.th-thm</code>", "Khung xanh lá nhấn kết quả cốt lõi"],
          ["Ghi chú", "<code>.th-note</code>", "Khung xám cho nhận xét, mẹo đọc"],
          ["Ví dụ / Bài tập", "<code>details.th-ex</code>", "Khối gập/mở lời giải gọn gàng"],
          ["Khối code", "<code>.code-block</code>", "Hiển thị code có tiêu đề &amp; cuộn ngang"]
        ],
        caption: "Các khối trình bày chuẩn dùng chung toàn Study Hub"
      }
    },
    {
      heading: "1.2 Ví dụ gập/mở & Khối code",
      bodyHtml: `<p>Chèn khối code trực tiếp trong <code>bodyHtml</code> bằng cấu trúc <code>.code-block</code> (nhớ escape <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code> nếu có thẻ XML/generic):</p>
<div class="code-block"><div class="code-head"><span>Kotlin / Generic</span></div><pre><code>val items: List&lt;String&gt; = listOf("Alpha", "Beta")
items.forEach { println(it) }</code></pre></div>
<details class="th-ex"><summary>Ví dụ 1.1: Số giá trị biểu diễn bằng 4 bit</summary><div class="th-ex-body"><p>Với $n = 4$, ta có $2^4 = 16$ giá trị phân biệt (từ $0$ đến $15$).</p></div></details>`
    },
    {
      heading: "1.3 Liên kết chéo với Bản rút gọn & Trắc nghiệm",
      bodyHtml: `<p>Nếu số chương trong giáo trình khác số chương của bản rút gọn hoặc ngân hàng câu hỏi, đặt <code>shortChapter</code> và <code>quizChapter</code> tương ứng (hoặc <code>null</code> nếu chương đó không có bản rút gọn/trắc nghiệm, ví dụ chương thực hành).</p>`
    }
  ],
  examTraps: [
    "Khi số chương giáo trình lệch với bản rút gọn, luôn khai báo <code>shortChapter</code> và <code>quizChapter</code> rõ ràng.",
    "Nếu môn đặt <code>katex: true</code>, công thức hệ phương trình / phân nhánh phải dùng block <code>$$...$$</code>."
  ]
});
