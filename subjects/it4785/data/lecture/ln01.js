window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 1,
  title: "Tổng quan Android & Cơ bản Kotlin",
  slide: "Slide Lesson 1 · Đầy đủ",
  pages: "118 slides",
  shortChapter: 1,
  quizChapter: 1,
  summary: "Tổng hợp đầy đủ Lesson 1 (IT4785/IT4785E 2026.1, 118 slides): giới thiệu học phần và lộ trình 4 Unit hướng Jetpack Compose; hệ sinh thái, kiến trúc 5 tầng nền tảng Android (System và User Apps, Java API Framework, ART, Native C/C++ Libraries, HAL, Linux Kernel), thách thức tương thích và khối xây dựng ứng dụng; cơ bản Kotlin gồm toán tử, kiểu dữ liệu, chuyển đổi kiểu tường minh, chuỗi và string template, biến val/var và suy luận kiểu, luồng điều khiển (if/else, range, when, for, while, do-while, repeat), danh sách/mảng và an toàn null (nullable ?, safe call ?., khẳng định !!, Elvis ?:).",
  sections: [
    {
      heading: "1.1. Giới thiệu học phần IT4785 và lộ trình",
      bodyHtml: `<p>Học phần <b>IT4785/IT4785E – Lập trình di động</b> (khối lượng 2-1-0-4) do thầy <b>Tống Văn Vạn</b> (Khoa Kỹ thuật máy tính, Trường CNTT và Truyền thông, email: <code>vantv@soict.hust.edu.vn</code>) phụ trách, với các hướng nghiên cứu chính gồm Network Security, Traffic Fingerprinting, Vulnerability Detection và Network Management.</p>
<div class="th-def"><p><b>Mục tiêu &amp; phạm vi:</b> Giữa các nền tảng di động (Android, iOS, Windows bản tablet, Tizen, thiết bị IoT), môn học tập trung vào <b>Android</b> — nền tảng phổ biến nhất, mã nguồn mở theo giấy phép Apache, được Google hỗ trợ cho đa dạng thiết bị (điện thoại, máy tính bảng, TV, IoT, ô tô) — bằng cách tiếp cận <b>native</b> (ưu tiên Kotlin/Java, tham khảo thêm Java).</p></div>
<p><b>So sánh các cách tiếp cận lập trình di động:</b></p>
<ul>
  <li><b>Native:</b> Không chỉ học ngôn ngữ mà còn tìm hiểu sâu nền tảng, lớp hệ điều hành (OS), giao tiếp phần cứng và đạt <b>hiệu năng</b> tốt nhất.</li>
  <li><b>Web-based:</b> Chạy trên trình duyệt / webview.</li>
  <li><b>Multi-platform:</b> Flutter, React Native, Xamarin, Unity,…</li>
</ul>
<p>Một số dự án Android minh họa trong slide: <b>Smart Locker</b>, <b>Access Control</b>, <b>VNeID</b>. Tài liệu tham khảo chính gồm Android Developer (Google), Codelab for Android Developer, Android Programming Tutorial và học liệu của nhóm chuyên môn.</p>
<p><b>Đánh giá môn học &amp; quy định nộp bài:</b></p>
<ul>
  <li><b>Quá trình (40%):</b> <code>(Trung bình cộng Quiz/BT Tuần + Thi giữa kỳ) / 2</code>.</li>
  <li><b>Cuối kỳ (60%):</b> Thi cuối kỳ. Tham dự trên lớp, làm quiz; <b>Demo project</b> không bắt buộc nhưng có điểm cộng.</li>
  <li><b>Nộp bài tập tuần trên Teams:</b> Nén mã nguồn với tên tệp <code>HoVaTen_MSSV_LessonX.zip</code> (<code>X</code> là số thứ tự lesson) và dọn bớt các thư mục tạm/build trước khi nén để giảm dung lượng (nộp tệp dung lượng lớn sẽ bị trừ điểm).</li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Unit", "Thời lượng", "Nội dung chính"],
        rows: [
          ["<b>Unit 1</b>", "3 tuần", "Get Started with Kotlin: Basics, Functions, Classes &amp; Objects, Extensions"],
          ["<b>Unit 2</b>", "3 tuần", "Introduction to Android: First App, Layouts, Navigation"],
          ["<b>Unit 3</b>", "6 tuần", "Android App Architecture: App Architecture, Data Persistence, Display Lists, Connect to Internet, Background Work"],
          ["<b>Unit 4</b>", "1 tuần", "App Design: App UI Design"],
          ["<b>Mở rộng</b>", "Tùy chọn", "Working with Native C; Working with hardware peripherals"]
        ],
        caption: "Nội dung môn học IT4785(E) trong 13 tuần (Slide l01a, tr. 20)"
      }
    },
    {
      heading: "1.2. Hệ sinh thái Android",
      bodyHtml: `<div class="th-def"><p><b>Android</b> là hệ điều hành di động mã nguồn mở dựa trên <b>nhân Linux</b>, thiết kế giao diện cho màn hình cảm ứng, có thể tùy chỉnh cao bởi các nhà sản xuất thiết bị. Android chiếm hơn <b>80%</b> thị phần smartphone, chạy trên đồng hồ, TV, ô tô và có hơn <b>2 triệu ứng dụng</b> trên Google Play Store (theo số liệu slide).</p></div>
<p><b>Tương tác người dùng, cảm biến và màn hình chính:</b></p>
<ul>
  <li><b>Thao tác &amp; ngoại vi:</b> Vuốt, chạm, chụm; bàn phím ảo (ký tự, số, biểu tượng cảm xúc); hỗ trợ Bluetooth, bộ điều khiển USB và thiết bị ngoại vi.</li>
  <li><b>Cảm biến (Sensors):</b> Tự động xoay màn hình theo hướng cầm; cập nhật vị trí trên bản đồ khi đi bộ; nghiêng thiết bị để lái xe ảo/điều khiển đồ chơi; di chuyển quá nhanh làm gián đoạn tương tác trong game.</li>
  <li><b>Màn hình chính (Home screen):</b> Biểu tượng trình khởi chạy (launcher icons), tiện ích tự cập nhật (widgets), nhiều trang màn hình, thư mục sắp xếp ứng dụng, hỗ trợ giọng nói <code>"OK Google"</code>.</li>
  <li><b>Ví dụ ứng dụng:</b> Pandora, Pokémon GO, Facebook Messenger.</li>
</ul>
<p><b>Công cụ phát triển và phân phối:</b></p>
<ul>
  <li><b>Android SDK (Software Development Kit):</b> Công cụ phát triển (trình gỡ lỗi, trình giám sát, trình soạn thảo), thư viện (bản đồ, thiết bị đeo), thiết bị ảo (emulator), tài liệu (<code>developers.android.com</code>) và mã mẫu.</li>
  <li><b>Android Studio:</b> IDE chính thức để phát triển, chạy, gỡ lỗi, kiểm thử, đóng gói; tích hợp công cụ theo dõi/đánh giá hiệu suất, thiết bị ảo, góc nhìn dự án và trình chỉnh sửa bố cục trực quan.</li>
  <li><b>Google Play Store:</b> Cửa hàng ứng dụng chính thức và dịch vụ phân phối kỹ thuật số do Google vận hành.</li>
</ul>`
    },
    {
      heading: "1.3. Kiến trúc nền tảng Android",
      bodyHtml: `<p>Kiến trúc nền tảng Android được tổ chức thành một <b>ngăn xếp 5 tầng</b> từ ứng dụng người dùng đến nhân hệ điều hành:</p>
<div class="th-thm"><p><b>Quy tắc cách ly &amp; đặc quyền hệ thống:</b> Trong Android, <b>ứng dụng hệ thống không có trạng thái đặc biệt nào</b> so với ứng dụng do lập trình viên viết — ứng dụng của bạn có thể thay thế hoặc gọi trực tiếp khả năng của ứng dụng hệ thống (ví dụ: gửi tin nhắn SMS thông qua ứng dụng SMS mặc định). Đồng thời, <b>mỗi ứng dụng chạy trong một tiến trình riêng với một phiên bản Android Runtime (ART) riêng</b>.</p></div>`,
      visual: {
        kind: "table",
        headers: ["Tầng (trên → dưới)", "Thành phần", "Vai trò &amp; đặc điểm chính"],
        rows: [
          ["<b>1. Apps</b>", "System and User Applications", "Không có đặc quyền đặc biệt; cung cấp khả năng cốt lõi cho nhà phát triển (VD: gọi ứng dụng hệ thống để gửi SMS)."],
          ["<b>2. Framework</b>", "Java API Framework", "Cung cấp toàn bộ tính năng hệ điều hành Android qua API Java: cấu trúc phân cấp giao diện, trình quản lý thông báo (Notification Manager), quản lý Activity cho vòng đời và điều hướng."],
          ["<b>3. Runtime &amp; Native</b>", "Android Runtime (ART) &amp; Native C/C++ Libraries", "ART thực thi ứng dụng (mỗi app một tiến trình và một instance ART riêng). Thư viện C/C++ cốt lõi cung cấp quyền truy cập tới các thành phần và dịch vụ hệ thống Android gốc."],
          ["<b>4. Hardware Abstraction</b>", "Hardware Abstraction Layer (HAL)", "Các giao diện tiêu chuẩn đóng gói khả năng phần cứng thiết bị thành thư viện để framework gọi (VD: Camera, mô-đun Bluetooth)."],
          ["<b>5. Kernel</b>", "Linux Kernel", "Quản lý đa luồng, bộ nhớ cấp thấp, tính năng bảo mật và <b>trình điều khiển phần cứng (drivers)</b>."]
        ],
        caption: "Ngăn xếp 5 tầng kiến trúc nền tảng Android (Slide l01b, tr. 15–22)"
      }
    },
    {
      heading: "1.4. Lịch sử phiên bản, phát triển ứng dụng và thách thức",
      bodyHtml: `<div class="th-note"><p><b>Ghi chú slide:</b> Ở Slide l01b tr. 22, mục cuối của Linux Kernel ghi <i>"Tài xế"</i> — đây là lỗi dịch máy từ <b>Drivers (trình điều khiển phần cứng)</b>. Ngoài ra, bảng phiên bản Android trong slide (tr. 23–24) trích từ bộ slide cũ của Google nên dừng ở Pie 9.0 (API 28).</p></div>`,
      visual: {
        kind: "table",
        headers: ["Codename", "Phiên bản", "Thời điểm phát hành", "API Level"],
        rows: [
          ["Honeycomb", "3.0 – 3.2.6", "Feb 2011", "11 – 13"],
          ["Ice Cream Sandwich", "4.0 – 4.0.4", "Oct 2011", "14 – 15"],
          ["Jelly Bean", "4.1 – 4.3.1", "July 2012", "16 – 18"],
          ["KitKat", "4.4 – 4.4.4", "Oct 2013", "19 – 20"],
          ["Lollipop", "5.0 – 5.1.1", "Nov 2014", "21 – 22"],
          ["Marshmallow", "6.0 – 6.0.1", "Oct 2015", "23"],
          ["Nougat", "7.0 – 7.1", "Sept 2016", "24 – 25"],
          ["Oreo", "8.0 – 8.1", "Sept 2017", "26 – 27"],
          ["Pie", "9.0", "Aug 2018", "28"]
        ],
        caption: "Các phiên bản Android được trình bày trong slide (l01b, tr. 23–24)"
      }
    },
    {
      heading: "1.5. Khối xây dựng và thách thức phát triển Android",
      bodyHtml: `<p><b>Một ứng dụng Android là gì?</b> Gồm một hoặc nhiều màn hình tương tác, được viết bằng <b>Kotlin/Java</b>, sử dụng Android SDK cùng thư viện/Android Application Framework và được thực thi bởi máy ảo <b>Android Runtime (ART)</b>.</p>
<p><b>5 thách thức chính khi phát triển ứng dụng Android:</b></p>
<ul>
  <li><b>Đa dạng màn hình:</b> Nhiều kích thước và độ phân giải màn hình khác nhau.</li>
  <li><b>Hiệu năng (Performance):</b> Giữ ứng dụng phản hồi nhanh và mượt mà.</li>
  <li><b>Bảo mật (Security):</b> Bảo vệ an toàn mã nguồn và dữ liệu người dùng.</li>
  <li><b>Khả năng tương thích (Compatibility):</b> Đảm bảo hoạt động tốt trên các phiên bản nền tảng cũ hơn (nhiều API Level khác nhau).</li>
  <li><b>Tiếp thị (Marketing):</b> Hiểu thị trường và người dùng mục tiêu.</li>
</ul>
<p><b>4 khối xây dựng ứng dụng Android:</b></p>
<ul>
  <li><b>Tài nguyên (Resources):</b> Hình ảnh, chuỗi ký tự, màu sắc (dưới dạng tệp XML tài nguyên như strings/colors) và các tệp đa phương tiện.</li>
  <li><b>Thành phần (Components):</b> Các Activity, Service và lớp hỗ trợ viết bằng mã Kotlin/Java.</li>
  <li><b>Manifest:</b> Khai báo thông tin về ứng dụng cho môi trường chạy (runtime).</li>
  <li><b>Cấu hình bản dựng (Build configuration):</b> Phiên bản APK/cấu hình đóng gói trong các tệp <b>Gradle</b>.</li>
</ul>
<div class="th-note"><p><b>Tài liệu gốc của học phần 2026.1:</b> Slide bài giảng tham khảo khóa học chính thức <b>Android Basics with Compose</b> của Google tại <code>https://developer.android.com/courses/android-basics-compose/course</code>.</p></div>`
    },
    {
      heading: "1.6. Bắt đầu với Kotlin và các toán tử",
      bodyHtml: `<p>Trong phần đầu Kotlin (Lesson 1c), ta tạo dự án Kotlin trên <b>IntelliJ IDEA</b> và dùng cửa sổ <b>REPL (Read-Eval-Print-Loop)</b> trong menu <b>Tools → Kotlin → Kotlin REPL</b> để thử nhanh biểu thức. Nhấn <code>Ctrl + Enter</code> (hoặc <code>Command + Enter</code> trên macOS) để thực thi.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun printHello() {
    println("Hello World")
}
printHello()</code></pre></div>
<p>Kết quả trong REPL dùng ký hiệu <code>=&gt;</code> kèm theo kiểu dữ liệu của biểu thức (ví dụ: <code>kotlin.Int = 2</code>).</p>
<p><b>Toán tử số học trên số nguyên và số thực:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>1 + 1       // =&gt; kotlin.Int = 2
53 - 3      // =&gt; kotlin.Int = 50
50 / 10     // =&gt; kotlin.Int = 5
9 % 3       // =&gt; kotlin.Int = 0
1.0 / 2.0   // =&gt; kotlin.Double = 0.5
2.0 * 3.5   // =&gt; kotlin.Double = 7.0</code></pre></div>
<div class="th-def"><p><b>Số là nguyên thủy nhưng gọi được phương thức:</b> Kotlin lưu trữ số ở dạng nguyên thủy (primitive) để tối ưu hiệu năng, nhưng vẫn cho phép gọi phương thức toán tử trên số như thể chúng là đối tượng:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>2.4.div(2)    // =&gt; kotlin.Double = 1.2
3.5.plus(4)   // =&gt; kotlin.Double = 7.5
2.times(3)    // =&gt; kotlin.Int = 6</code></pre></div></div>`,
      visual: {
        kind: "table",
        headers: ["Nhóm toán tử", "Ký hiệu"],
        rows: [
          ["Toán tử toán học", "<code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code>"],
          ["Toán tử gán", "<code>=</code>"],
          ["Toán tử bằng / khác", "<code>==</code> <code>!=</code>"],
          ["Toán tử tăng và giảm", "<code>++</code> <code>--</code>"],
          ["Toán tử so sánh", "<code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code>"]
        ],
        caption: "Các nhóm toán tử cơ bản trong Kotlin (Slide l01c, tr. 10)"
      }
    },
    {
      heading: "1.7. Kiểu dữ liệu, chuyển đổi kiểu và chuỗi",
      bodyHtml: `<p>Các kiểu số trong Kotlin đều bắt đầu bằng chữ in hoa. Kết quả phép toán giữ nguyên kiểu rộng hơn của toán hạng (ví dụ <code>Double * Int</code> cho <code>Double</code>, còn <code>Int / Int</code> thực hiện phép chia lấy phần nguyên):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>6.0 * 50     // =&gt; kotlin.Double = 300.0
6.0 * 50.0   // =&gt; kotlin.Double = 300.0
6 * 50       // =&gt; kotlin.Int = 300
1 / 2        // =&gt; kotlin.Int = 0
1.0 / 2.0    // =&gt; kotlin.Double = 0.5</code></pre></div>
<div class="th-note"><p><b>Đính chính slide l01c, tr. 18:</b> Dòng cuối trên slide in nhầm <code>1.0*2.0 =&gt; kotlin.Double = 0.5</code>; thực tế phép nhân cho <code>2.0</code>, còn kết quả <code>0.5</code> tương ứng với <code>1.0 / 2.0</code>.</p></div>
<p><b>Chuyển đổi kiểu tường minh (Explicit type conversion):</b> Kotlin <b>không</b> tự động ép kiểu giữa các kiểu số.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val i: Int = 6
val b: Byte = i
// =&gt; error: type mismatch: inferred type is Int but Byte was expected

println(i.toByte())
// =&gt; 6</code></pre></div>
<p><b>Dấu gạch dưới cho số dài (numeric underscores):</b> giúp hằng số lớn dễ đọc hơn mà không đổi giá trị.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val oneMillion = 1_000_000
val idNumber = 999_99_9999L
val hexBytes = 0xFF_EC_DE_5E
val bytes = 0b11010010_01101001_10010100_10010010</code></pre></div>
<p><b>Chuỗi (String), ghép chuỗi và mẫu chuỗi (String templates):</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val s1 = "Hello world!"
val s2 = "Hello world!\\n"   // Ký tự thoát (escape)
val text = """
    var bikes = 50
"""                         // Chuỗi nguyên bản (raw string) 3 dấu nháy

val numberOfDogs = 3
val numberOfCats = 2
"I have $numberOfDogs dogs" + " and $numberOfCats cats"
// =&gt; I have 3 dogs and 2 cats

val i = 10
println("i = $i")                 // =&gt; i = 10

val s = "abc"
println("$s.length is \${s.length}") // =&gt; abc.length is 3

val numberOfShirts = 10
val numberOfPants = 5
"I have \${numberOfShirts + numberOfPants} items of clothing"
// =&gt; I have 15 items of clothing</code></pre></div>`,
      visual: {
        kind: "table",
        headers: ["Loại", "Bit", "Phạm vi / Ghi chú"],
        rows: [
          ["<code>Long</code>", "64", "Từ -2<sup>63</sup> đến 2<sup>63</sup> - 1"],
          ["<code>Int</code>", "32", "Từ -2<sup>31</sup> đến 2<sup>31</sup> - 1"],
          ["<code>Short</code>", "16", "Từ -32768 đến 32767"],
          ["<code>Byte</code>", "8", "Từ -128 đến 127"],
          ["<code>Double</code>", "64", "16 – 17 chữ số có nghĩa"],
          ["<code>Float</code>", "32", "6 – 7 chữ số có nghĩa"],
          ["<code>Char</code>", "16", "Ký tự Unicode 16 bit"],
          ["<code>Boolean</code>", "8", "Đúng/sai; toán tử: <code>||</code> (OR), <code>&amp;&amp;</code> (AND), <code>!</code> (NOT)"]
        ],
        caption: "Các kiểu dữ liệu cơ bản trong Kotlin (Slide l01c, tr. 16–17)"
      }
    },
    {
      heading: "1.8. Biến, suy luận kiểu và tính bất biến",
      bodyHtml: `<div class="th-def"><p>Kotlin là ngôn ngữ <b>kiểu tĩnh (statically typed)</b>: kiểu dữ liệu được phân giải tại thời điểm biên dịch và <b>không bao giờ thay đổi</b> sau khi đã gán (dù khai báo tường minh hay do trình biên dịch suy luận).</p></div>
<ul>
  <li><b>Khai báo kiểu tường minh:</b> dùng dấu hai chấm <code>:</code> sau tên biến.</li>
  <li><b><code>var</code> (mutable):</b> biến có thể gán lại giá trị mới (cùng kiểu).</li>
  <li><b><code>val</code> (immutable / read-only):</b> biến chỉ được gán một lần; không bắt buộc nhưng được khuyến nghị dùng trong hầu hết trường hợp.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var width: Int = 12
var length: Double = 2.5

var score = 10            // Suy luận kiểu Int, có thể đổi giá trị
val name = "Jennifer"     // Suy luận kiểu String, không thể gán lại

var count = 1
count = 2                 // Hợp lệ

val size = 1
size = 2                  // =&gt; Error: val cannot be reassigned</code></pre></div>`
    },
    {
      heading: "1.9. Luồng điều khiển, phạm vi và vòng lặp",
      bodyHtml: `<p>Kotlin cung cấp các cấu trúc điều khiển: <code>if/else</code>, <code>when</code>, <code>for</code>, <code>while</code>/<code>do-while</code> và <code>repeat</code>.</p>
<p><b>Câu lệnh <code>if/else</code> và phạm vi (Range):</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numberOfCups = 30
val numberOfPlates = 50
if (numberOfCups &gt; numberOfPlates) {
    println("Too many cups!")
} else {
    println("Not enough cups!")
}
// =&gt; Not enough cups!

val guests = 30
if (guests == 0) {
    println("No guests")
} else if (guests &lt; 20) {
    println("Small group of people")
} else {
    println("Large group of people!")
}
// =&gt; Large group of people!

// Lưu ý: KHÔNG có dấu cách quanh toán tử ..
val numberOfStudents = 50
if (numberOfStudents in 1..100) {
    println(numberOfStudents)
}
// =&gt; 50</code></pre></div>
<p><b>Câu lệnh và biểu thức <code>when</code>:</b> có thể dùng như câu lệnh hoặc biểu thức trả về giá trị (tương tự <code>switch</code> nâng cao).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>when (results) {
    0 -&gt; println("No results")
    in 1..39 -&gt; println("Got results!")
    else -&gt; println("That's a lot of results!")
}</code></pre></div>
<p><b>Vòng lặp <code>for</code>, <code>while</code>, <code>do-while</code> và <code>repeat</code>:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val pets = arrayOf("dog", "cat", "canary")
for (element in pets) {
    print(element + " ")
}
// =&gt; dog cat canary

for ((index, element) in pets.withIndex()) {
    println("Item at $index is $element\\n")
}
// =&gt; Item at 0 is dog / Item at 1 is cat / Item at 2 is canary

for (i in 1..5) print(i)           // =&gt; 12345
for (i in 5 downTo 1) print(i)     // =&gt; 54321
for (i in 3..6 step 2) print(i)    // =&gt; 35
for (i in 'd'..'g') print(i)       // =&gt; defg

var bicycles = 0
while (bicycles &lt; 50) {
    bicycles++
}
println("$bicycles bicycles in the bicycle rack\\n")
// Thực tế in: 50 bicycles in the bicycle rack

do {
    bicycles--
} while (bicycles &gt; 50)
println("$bicycles bicycles in the bicycle rack\\n")
// Thực tế in: 49 bicycles in the bicycle rack

repeat(2) {
    print("Hello!")
}
// =&gt; Hello!Hello!</code></pre></div>
<div class="th-note"><p><b>Đính chính slide l01c, tr. 40:</b> Slide gốc in nhầm output là <code>49</code> sau vòng <code>while</code> và <code>50</code> sau vòng <code>do-while</code>. Thực tế, sau khi <code>bicycles</code> tăng đến <code>50</code> thì điều kiện <code>bicycles &lt; 50</code> mới sai (nên in <code>50</code>); tiếp đó vòng <code>do</code> luôn chạy thân ít nhất 1 lần trước khi kiểm tra nên giảm về <code>49</code>, rồi dừng vì <code>49 &gt; 50</code> sai (nên in <code>49</code>).</p></div>`
    },
    {
      heading: "1.10. Danh sách và mảng",
      bodyHtml: `<p><b>Danh sách (List):</b> Tập hợp có thứ tự, cho phép phần tử trùng lặp và truy cập bằng chỉ mục (index). Kotlin tách biệt danh sách chỉ đọc (<code>listOf</code>) và danh sách có thể thay đổi (<code>mutableListOf</code>).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Danh sách không thể thay đổi (read-only)
val instruments = listOf("trumpet", "piano", "violin")
println(instruments)
// =&gt; [trumpet, piano, violin]

// Danh sách có thể thay đổi (mutable)
val myList = mutableListOf("trumpet", "piano", "violin")
myList.remove("violin")
// =&gt; kotlin.Boolean = true</code></pre></div>
<p><b>Mảng (Array):</b> Lưu trữ nhiều phần tử, truy cập bằng chỉ mục, phần tử có thể thay đổi nhưng <b>kích thước cố định</b>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val pets = arrayOf("dog", "cat", "canary")
println(java.util.Arrays.toString(pets))
// =&gt; [dog, cat, canary]

// Mảng hỗn hợp kiểu vs mảng kiểu nguyên thủy
val mix = arrayOf("hats", 2)
val numbers = intArrayOf(1, 2, 3)

// Kết hợp mảng bằng toán tử +
val numbers2 = intArrayOf(4, 5, 6)
val combined = numbers2 + numbers
println(java.util.Arrays.toString(combined))
// =&gt; [4, 5, 6, 1, 2, 3]</code></pre></div>
<div class="th-thm"><p><b>Quy tắc <code>val</code> với bộ sưu tập/mảng:</b> Khai báo <code>val myList = mutableListOf(...)</code> hoặc <code>val pets = arrayOf(...)</code> chỉ ngăn không cho gán biến sang một đối tượng danh sách/mảng khác; nội dung phần tử bên trong <b>vẫn thay đổi được</b>.</p></div>`,
      visual: {
        kind: "table",
        headers: ["Hàm tạo", "Kiểu dữ liệu", "Thay đổi phần tử", "Thay đổi kích thước"],
        rows: [
          ["<code>listOf(...)</code>", "<code>List&lt;T&gt;</code>", "Không", "Không"],
          ["<code>mutableListOf(...)</code>", "<code>MutableList&lt;T&gt;</code>", "Có", "Có (add/remove)"],
          ["<code>arrayOf(...)</code>", "<code>Array&lt;T&gt;</code>", "Có", "Không (cố định)"],
          ["<code>intArrayOf(...)</code>", "<code>IntArray</code>", "Có", "Không (cố định)"]
        ],
        caption: "So sánh nhanh List và Array trong Kotlin (Slide l01c, tr. 43–49)"
      }
    },
    {
      heading: "1.11. Kiểm tra biến null an toàn (Null Safety)",
      bodyHtml: `<div class="th-def"><p>Trong Kotlin, <b>theo mặc định mọi biến đều không thể mang giá trị <code>null</code></b> (non-null type). Thiết kế này giúp loại bỏ phần lớn lỗi <code>NullPointerException</code> ngay từ lúc biên dịch.</p></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var numberOfBooks: Int = null
// =&gt; error: null can not be a value of a non-null type Int

// Thêm ? sau kiểu để khai báo kiểu có thể null (nullable)
var numberOfBooks: Int? = null</code></pre></div>
<p><b>So sánh cách kiểm tra null kiểu cũ và kiểu Kotlin (Safe call <code>?.</code>):</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Kiểm tra tường minh kiểu Java
var numberOfBooks: Int? = 6
if (numberOfBooks != null) {
    numberOfBooks = numberOfBooks.dec()
}

// Cách viết Kotlin với safe call ?.
var books: Int? = 6
books = books?.dec()   // Nếu null thì bỏ qua lời gọi và trả về null</code></pre></div>
<div class="th-note"><p><b>Ghi chú slide l01c, tr. 54:</b> Slide gốc viết <code>var numberOfBooks = 6</code> (suy luận thành non-null <code>Int</code>) rồi dùng <code>!= null</code> và <code>?.dec()</code>. Trong trình biên dịch Kotlin thực tế, hai lệnh đó trên biến non-null sẽ gây cảnh báo <i>unnecessary safe call / always true</i>; biến phải mang kiểu nullable (<code>Int?</code>) mới cần kiểm tra null.</p></div>
<p><b>Toán tử khẳng định non-null (<code>!!</code>) và toán tử Elvis (<code>?:</code>):</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Buộc coi s là non-null; ném NullPointerException nếu s == null
val len = s!!.length

// Toán tử Elvis ?: — nếu vế trái null thì lấy giá trị dự phòng vế phải
numberOfBooks = numberOfBooks?.dec() ?: 0</code></pre></div>`,
      visual: {
        kind: "table",
        headers: ["Toán tử", "Tên gọi", "Hành vi khi gặp <code>null</code>"],
        rows: [
          ["<code>T?</code>", "Nullable type", "Cho phép biến kiểu <code>T</code> nhận giá trị <code>null</code>."],
          ["<code>?.</code>", "Safe call", "Không gọi phương thức/thuộc tính; toàn biểu thức trả về <code>null</code>."],
          ["<code>?:</code>", "Elvis operator", "Trả về biểu thức dự phòng bên phải nếu biểu thức bên trái là <code>null</code>."],
          ["<code>!!</code>", "Non-null assertion", "Chủ động ném <code>NullPointerException</code> (chỉ dùng khi thật sự cần)."]
        ],
        caption: "Tóm tắt bộ toán tử Null Safety trong Kotlin (Slide l01c, tr. 51–56)"
      }
    },
    {
      heading: "1.12. Tóm tắt và câu hỏi tự kiểm tra Lesson 1",
      bodyHtml: `<p><b>Tóm tắt Lesson 1:</b> Nắm tổng quan môn IT4785 và lộ trình Compose; hiểu hệ sinh thái, ngăn xếp 5 tầng kiến trúc Android, thách thức tương thích và 4 khối xây dựng ứng dụng; thực hành được REPL, toán tử, kiểu dữ liệu, chuyển đổi kiểu, chuỗi và template, biến <code>val</code>/<code>var</code>, luồng điều khiển/vòng lặp, <code>List</code>/<code>Array</code> và Null Safety.</p>
<details class="th-ex"><summary>Câu 1: Tệp Kotlin được lưu bằng đuôi tệp nào?</summary><div class="th-ex-body"><p>Các lựa chọn: A. <code>.java</code> | B. <code>.kot</code> | C. <code>.kt</code> hoặc <code>.kts</code> | D. <code>.android</code></p><p><b>Đáp án: C</b> — Tệp mã nguồn Kotlin có phần mở rộng <code>.kt</code> (hoặc <code>.kts</code> cho Kotlin Script).</p></div></details>
<details class="th-ex"><summary>Câu 2: Từ khóa nào dùng để xác định biến không thể thay đổi?</summary><div class="th-ex-body"><p>Các lựa chọn: A. <code>var</code> | B. <code>val</code> | C. <code>immulvar</code> | D. <code>immutableVar</code></p><p><b>Đáp án: B</b> — <code>val</code> khai báo biến chỉ gán một lần (read-only reference).</p></div></details>
<details class="th-ex"><summary>Câu 3: Kotlin có khả năng tương tác với ngôn ngữ lập trình Java không?</summary><div class="th-ex-body"><p>Các lựa chọn: A. Có | B. Không</p><p><b>Đáp án: A</b> — Kotlin tương tác đầy đủ (interoperable) với Java trên JVM/ART (như ví dụ gọi <code>java.util.Arrays.toString(...)</code> ngay trong bài).</p></div></details>
<details class="th-ex"><summary>Câu 4: Lệnh nào trả về độ dài của chuỗi trong Kotlin?</summary><div class="th-ex-body"><p>Các lựa chọn: A. <code>str.length</code> | B. <code>length(str)</code> | C. <code>str.lengthOf</code> | D. <code>str.getLength()</code></p><p><b>Đáp án: A</b> — <code>length</code> là thuộc tính của <code>String</code> (ví dụ <code>\${s.length}</code>).</p></div></details>
<details class="th-ex"><summary>Câu 5: Lựa chọn nào dùng để viết mã null-safe trong Kotlin?</summary><div class="th-ex-body"><p>Các lựa chọn: A. Dãy | B. Lớp kín | C. Toán tử Elvis | D. Hàm Lambda</p><p><b>Đáp án: C</b> — Toán tử Elvis (<code>?:</code>) cung cấp giá trị mặc định khi vế trái mang giá trị <code>null</code>.</p></div></details>
<details class="th-ex"><summary>Câu 6: Làm sao để tạo ArrayList trong Kotlin đúng cách?</summary><div class="th-ex-body"><p>Các lựa chọn: A. <code>hashMapOf(...)</code> | B. <code>enum class Color</code> | C. <code>hashSetOf(...)</code> | D. <code>val list = arrayListOf(1, 2, 3)</code></p><p><b>Đáp án: D</b> — Hàm <code>arrayListOf(...)</code> khởi tạo một <code>ArrayList</code>.</p></div></details>`
    }
  ],
  examTraps: [
    "Kiến trúc Android: ứng dụng hệ thống (System Apps) KHÔNG có đặc quyền đặc biệt hơn ứng dụng người dùng; mỗi app chạy trong một tiến trình riêng với một instance Android Runtime (ART) riêng.",
    "Tầng Linux Kernel trong slide l01b tr. 22 ghi nhầm <i>\"Tài xế\"</i> do dịch máy — đáp án đúng là <b>drivers (trình điều khiển phần cứng)</b>, cùng với quản lý đa luồng, bộ nhớ cấp thấp và bảo mật.",
    "Kotlin KHÔNG tự động chuyển đổi kiểu số (cả mở rộng lẫn thu hẹp / implicit numeric conversion): gán trực tiếp <code>val b: Byte = i</code> (với <code>i: Int</code>) sẽ báo lỗi <i>type mismatch</i>; phải gọi <code>i.toByte()</code>.",
    "Đính chính slide l01c tr. 18: <code>1.0 * 2.0</code> cho kết quả <code>2.0</code> (KHÔNG phải <code>0.5</code>; <code>0.5</code> là kết quả của <code>1.0 / 2.0</code>). Phép chia hai số nguyên <code>1 / 2</code> cho <code>0</code>.",
    "Đính chính slide l01c tr. 40: sau <code>var bicycles = 0; while (bicycles &lt; 50) { bicycles++ }</code>, giá trị in ra là <b>50</b> (không phải 49); tiếp theo vòng <code>do { bicycles-- } while (bicycles &gt; 50)</code> luôn chạy thân 1 lần nên in ra <b>49</b> (không phải 50).",
    "Phân biệt <code>val</code> với tính bất biến nội dung: <code>val myList = mutableListOf(...)</code> và <code>val pets = arrayOf(...)</code> vẫn cho phép sửa/thêm/xóa phần tử bên trong; riêng mảng luôn có kích thước cố định.",
    "Không đặt khoảng trắng quanh toán tử phạm vi <code>..</code> (viết <code>1..100</code>); muốn lặp giảm dần phải dùng <code>downTo</code> (ví dụ <code>5 downTo 1</code>), không phải <code>5..1</code>.",
    "Null Safety: <code>Int</code> mặc định không nhận <code>null</code>; <code>!!</code> sẽ ném <code>NullPointerException</code> nếu giá trị là <code>null</code>; ưu tiên dùng safe call <code>?.</code> kết hợp Elvis <code>?:</code>."
  ]
});
