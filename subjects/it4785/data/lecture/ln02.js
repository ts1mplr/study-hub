window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 2,
  title: "Hàm, Lambda & Lập trình hàm Kotlin",
  slide: "Slide Lesson 2 · Đầy đủ",
  pages: "51 slides",
  shortChapter: 2,
  quizChapter: 2,
  summary: "Tổng hợp đầy đủ Lesson 2 (IT4785/IT4785E 2026.1, 51 slides): cấu trúc chương trình Kotlin và hàm main(args), quy tắc mọi thứ (trừ vòng lặp) đều là biểu thức và kiểu Unit, khai báo hàm với tham số mặc định/bắt buộc/đặt tên, hàm thu gọn một biểu thức (single-expression), hàm bậc nhất, lambda và kiểu hàm, hàm bậc cao (higher-order functions), tham chiếu hàm (::), cú pháp trailing lambda, bộ lọc danh sách eager filter so với lazy asSequence().filter().toList(), map() và flatten().",
  sections: [
    {
      heading: "2.1. Chương trình trong Kotlin và hàm main()",
      bodyHtml: `<p>Quy trình tạo và chạy một chương trình Kotlin trong IntelliJ IDEA:</p>
<ol>
  <li>Trong ngăn <b>Project</b>, nhấp chuột phải vào thư mục <code>src</code> → chọn <b>New &gt; Kotlin File/Class</b> → chọn <b>File</b>, đặt tên <code>Hello</code> (tạo tệp <code>Hello.kt</code>).</li>
  <li>Khai báo hàm <code>main()</code> — <b>điểm bắt đầu thực thi</b> của chương trình Kotlin. Tham số <code>args: Array&lt;String&gt;</code> là không bắt buộc.</li>
  <li>Nhấp biểu tượng <b>Run</b> bên trái hàm <code>main()</code> để chạy và xem kết quả trên bảng điều khiển.</li>
  <li>Muốn truyền đối số cho <code>main()</code>: vào <b>Run &gt; Edit Configurations</b> → nhập giá trị vào <b>Program arguments</b> → truy cập qua <code>args[0]</code>.</li>
</ol>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Cơ bản
fun main(args: Array&lt;String&gt;) {
    println("Hello, world!")
}

// Dùng đối số dòng lệnh (ví dụ Program arguments: Kotlin!)
fun main(args: Array&lt;String&gt;) {
    println("Hello, \${args[0]}")
}
// =&gt; Hello, Kotlin!</code></pre></div>
<div class="th-note"><p><b>Lưu ý biên/lỗi runtime:</b> Nếu gọi <code>args[0]</code> khi chưa truyền bất kỳ đối số nào trong <b>Program arguments</b>, chương trình sẽ ném lỗi <code>ArrayIndexOutOfBoundsException</code>.</p></div>`
    },
    {
      heading: "2.2. Biểu thức và kiểu dữ liệu Unit",
      bodyHtml: `<div class="th-def"><p><b>(Hầu hết) mọi thứ đều là biểu thức:</b> Trong Kotlin, gần như mọi cấu trúc đều trả về một giá trị — ngay cả <code>if/else</code> hay <code>when</code>. Ngoại lệ chính là các vòng lặp (<code>for</code>, <code>while</code>), vốn không phải biểu thức nên không thể gán cho biến.</p></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val temperature = 20
val isHot = if (temperature &gt; 40) true else false
println(isHot)
// =&gt; false</code></pre></div>
<p>Đôi khi giá trị của biểu thức là <code>kotlin.Unit</code> (kiểu chỉ có đúng một giá trị là <code>Unit</code>, đóng vai trò tương tự <code>void</code> trong Java):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val isUnit = println("This is an expression")
println(isUnit)
// =&gt; This is an expression
// =&gt; kotlin.Unit</code></pre></div>`
    },
    {
      heading: "2.3. Hàm trong Kotlin và các loại tham số",
      bodyHtml: `<p>Hàm là một khối mã thực hiện tác vụ cụ thể, giúp chia nhỏ chương trình thành các mô-đun, được khai báo bằng từ khóa <code>fun</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun printHello() {
    println("Hello World")
}
printHello()

// Hai khai báo dưới đây hoàn toàn tương đương (không bắt buộc ghi : Unit)
fun printHello(name: String?): Unit {
    println("Hi there!")
}
fun printHello(name: String?) {
    println("Hi there!")
}</code></pre></div>
<p><b>Tham số mặc định, tham số bắt buộc và đối số đặt tên:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Tham số mặc định dùng "=" ngay sau kiểu dữ liệu
fun drive(speed: String = "fast") {
    println("driving $speed")
}
drive()                      // =&gt; driving fast
drive("slow")                // =&gt; driving slow
drive(speed = "turtle-like") // =&gt; driving turtle-like

// Tham số bắt buộc: không có giá trị mặc định =&gt; bắt buộc truyền đối số
fun tempToday(day: String, temp: Int) {
    println("Today is $day and it's $temp degrees.")
}

// Kết hợp tham số bắt buộc và mặc định
fun reformat(
    str: String,
    divideByCamelHumps: Boolean,
    wordSeparator: Char,
    normalizeCase: Boolean = true
) {
    // ...
}
reformat("Today is a day like no other day", false, '_')
// Dùng đối số đặt tên để tăng khả năng đọc:
reformat(str, divideByCamelHumps = false, wordSeparator = '_')</code></pre></div>
<div class="th-note"><p><b>Quy ước thiết kế hàm:</b> Nên đặt <b>tham số mặc định sau tham số bắt buộc (vị trí)</b> để nơi gọi chỉ cần truyền các đối số bắt buộc mà không phải viết lại tên tham số. (Ở slide l02 tr. 22, đoạn mã minh họa <code>reformat</code> bị thiếu dấu <code>}</code> đóng hàm.)</p></div>`,
      visual: {
        kind: "table",
        headers: ["Loại tham số / đối số", "Cú pháp", "Đặc điểm"],
        rows: [
          ["<b>Bắt buộc (Required)</b>", "<code>temp: Int</code>", "Không có giá trị mặc định; bắt buộc truyền khi gọi hàm."],
          ["<b>Mặc định (Default)</b>", "<code>speed: String = \"fast\"</code>", "Cung cấp giá trị dự phòng nếu nơi gọi bỏ qua tham số đó; giảm nhu cầu viết nhiều hàm nạp chồng (overload)."],
          ["<b>Đặt tên (Named arg)</b>", "<code>wordSeparator = '_'</code>", "Ghi rõ tên tham số tại nơi gọi giúp mã dễ đọc và rõ nghĩa hơn."]
        ],
        caption: "Phân loại tham số và đối số của hàm trong Kotlin (Slide l02, tr. 19–23)"
      }
    },
    {
      heading: "2.4. Hàm thu gọn (Single-expression function)",
      bodyHtml: `<p>Với hàm chỉ gồm một biểu thức trả về, Kotlin cho phép bỏ cặp ngoặc nhọn <code>{}</code> và từ khóa <code>return</code>, thay bằng dấu <code>=</code> để mã ngắn gọn và dễ đọc hơn:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Phiên bản đầy đủ (block body) — BẮT BUỘC có từ khóa return
fun double(x: Int): Int {
    return x * 2
}

// Phiên bản thu gọn (single-expression body) — không cần return
fun double(x: Int): Int = x * 2</code></pre></div>
<div class="th-note"><p><b>Đính chính slide l02, tr. 25:</b> Trên slide gốc, ô <i>"Phiên bản đầy đủ"</i> viết <code>fun double(x: Int): Int { x * 2 }</code> thiếu từ khóa <code>return</code>. Trong Kotlin, hàm có thân khối <code>{}</code> và kiểu trả về khác <code>Unit</code> <b>bắt buộc phải có <code>return</code></b>, nếu không sẽ báo lỗi biên dịch <i>missing return statement</i>.</p></div>`
    },
    {
      heading: "2.5. Hàm bậc nhất, Lambda và cú pháp kiểu hàm",
      bodyHtml: `<div class="th-def"><p><b>Hàm là công dân hạng nhất (First-class functions):</b> Trong Kotlin, hàm có thể được lưu vào biến hoặc cấu trúc dữ liệu, truyền làm đối số cho hàm khác và được trả về từ hàm khác (hàm bậc cao). Nhờ đó có thể xây dựng các tiện ích hàm rất linh hoạt.</p></div>
<p><b>Biểu thức Lambda:</b> là một hàm ẩn danh (không tên), đặt trong cặp dấu ngoặc nhọn <code>{ tham số -&gt; thân hàm }</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var dirtLevel = 20
val waterFilter = { level: Int -&gt; level / 2 }
println(waterFilter(dirtLevel))
// =&gt; 10</code></pre></div>
<p><b>Cú pháp kiểu hàm (Function type):</b> khai báo rõ kiểu của biến lưu hàm bằng cú pháp <code>(KiểuThamSố) -&gt; KiểuTrảVề</code>; khi đó bên trong lambda không cần lặp lại kiểu của tham số nữa:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val waterFilter: (Int) -&gt; Int = { level -&gt; level / 2 }
//  ^tên biến   ^kiểu hàm        ^giá trị lambda</code></pre></div>`
    },
    {
      heading: "2.6. Hàm bậc cao, tham chiếu hàm :: và trailing lambda",
      bodyHtml: `<p><b>Hàm bậc cao (Higher-order function):</b> là hàm nhận hàm khác làm tham số hoặc trả về một hàm. Dùng kiểu hàm giúp tách biệt phần <i>triển khai</i> thuật toán với nơi <i>sử dụng</i>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun encodeMsg(msg: String, encode: (String) -&gt; String): String {
    return encode(msg)
}

// Cách 1: Truyền biến kiểu hàm (lưu ý: Kotlin mới dùng uppercase() thay cho toUpperCase())
val enc1: (String) -&gt; String = { input -&gt; input.uppercase() }
println(encodeMsg("abc", enc1))   // =&gt; ABC

// Cách 2: Truyền tham chiếu hàm có tên bằng toán tử ::
fun enc2(input: String): String = input.reversed()
println(encodeMsg("abc", ::enc2)) // =&gt; cba

// Cách 3: Trailing lambda (cú pháp gọi tham số cuối cùng)
encodeMsg("acronym", { input -&gt; input.uppercase() })
encodeMsg("acronym") { input -&gt; input.uppercase() } // Đưa lambda ra ngoài ()</code></pre></div>
<div class="th-thm"><p><b>Phân biệt <code>::enc2</code> và <code>enc2()</code>:</b> Toán tử <code>::</code> báo cho Kotlin biết ta đang truyền <b>tham chiếu tới hàm</b> làm đối số (không phải gọi thực thi hàm ngay lập tức). Ngoài ra, theo quy ước Kotlin, tham số kiểu hàm luôn nên đặt ở <b>vị trí cuối cùng</b> để gọi được theo cú pháp trailing lambda.</p></div>
<p>Nhiều hàm tích hợp sẵn của Kotlin được định nghĩa theo cú pháp này, ví dụ <code>repeat</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>inline fun repeat(times: Int, action: (Int) -&gt; Unit)

repeat(3) {
    println("Hello")
}</code></pre></div>
<div class="th-note"><p><b>Ghi chú slide l02, tr. 31–33:</b> Slide gốc định nghĩa hàm tên <code>encodeMsg</code> ở tr. 30 nhưng ở tr. 32–33 gọi nhầm thành <code>encodeMessage</code>; đồng thời dùng <code>toUpperCase()</code> vốn đã bị deprecated từ Kotlin 1.5 (nên thay bằng <code>uppercase()</code>).</p></div>`
    },
    {
      heading: "2.7. Bộ lọc danh sách eager, lazy (Sequence), map và flatten",
      bodyHtml: `<p><b>Bộ lọc <code>filter()</code> và tham số ngầm <code>it</code>:</b> Khi lambda chỉ có <b>một tham số duy nhất</b>, ta có thể bỏ khai báo tham số và mũi tên <code>-&gt;</code>, thay bằng tên ngầm định <code>it</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val ints = listOf(1, 2, 3)
// Ba cách viết sau tương đương nhau:
ints.filter { n: Int -&gt; n &gt; 0 }
ints.filter { n -&gt; n &gt; 0 }
ints.filter { it &gt; 0 }

val books = listOf("nature", "biology", "birds")
println(books.filter { it[0] == 'b' })
// =&gt; [biology, birds]</code></pre></div>
<p>Ví dụ minh họa trong slide (tr. 36): lọc danh sách màu <code>[đỏ, đỏ cam, đỏ đậm, cam, cam sáng, vàng nghệ]</code> theo điều kiện chứa chữ <code>"đỏ"</code> trả về <code>[đỏ, đỏ cam, đỏ đậm]</code>.</p>
<p><b>Eager filter so với Lazy filter (<code>asSequence()</code>):</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val instruments = listOf("viola", "cello", "violin")

// Eager (mặc định): thực thi ngay và tạo ra một List mới
val eager = instruments.filter { it[0] == 'v' }
println("eager: " + eager)
// =&gt; eager: [viola, violin]

// Lazy (Sequence): CHƯA lọc ngay — chỉ giữ tham chiếu FilteringSequence
val filtered = instruments.asSequence().filter { it[0] == 'v' }
println("filtered: " + filtered)
// =&gt; filtered: kotlin.sequences.FilteringSequence@386cc1c4

// Chuyển lại sang List để thực sự đánh giá (terminal operation)
val newList = filtered.toList()
println("new list: " + newList)
// =&gt; new list: [viola, violin]</code></pre></div>
<p><b>Các phép biến đổi danh sách khác: <code>map()</code> và <code>flatten()</code></b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// map(): áp dụng cùng một phép biến đổi lên từng phần tử
val numbers = setOf(1, 2, 3)
println(numbers.map { it * 3 })
// =&gt; [3, 6, 9]

// flatten(): gộp tập hợp lồng nhau thành một danh sách phẳng
val numberSets = listOf(setOf(1, 2, 3), setOf(4, 5), setOf(1, 2))
println(numberSets.flatten())
// =&gt; [1, 2, 3, 4, 5, 1, 2]</code></pre></div>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí", "Eager (<code>list.filter</code>)", "Lazy (<code>list.asSequence().filter</code>)"],
        rows: [
          ["Thời điểm thực thi", "Ngay lập tức, bất kể kết quả có dùng hay không", "Chỉ thực thi khi cần ở thời gian chạy (khi gọi thao tác kết thúc như <code>toList()</code>)"],
          ["Cấp phát bộ nhớ", "Tạo danh sách mới sau mỗi bước lọc", "Không tạo danh sách trung gian; hữu ích khi dữ liệu lớn hoặc RAM hạn chế"],
          ["Giá trị trả về trực tiếp", "<code>List&lt;T&gt;</code> (in thẳng ra các phần tử)", "<code>Sequence&lt;T&gt;</code> (VD: <code>FilteringSequence@...</code>)"]
        ],
        caption: "So sánh bộ lọc eager và lazy trong Kotlin (Slide l02, tr. 39–42)"
      }
    },
    {
      heading: "2.8. Tóm tắt và câu hỏi tự kiểm tra Lesson 2",
      bodyHtml: `<p><b>Tóm tắt Lesson 2:</b> Tạo tệp và chạy hàm <code>main(args)</code>; hiểu giá trị biểu thức và kiểu <code>Unit</code>; dùng tham số mặc định/bắt buộc/đặt tên và hàm thu gọn một biểu thức; thành thạo lambda, kiểu hàm, hàm bậc cao, tham chiếu <code>::</code>, trailing lambda; phân biệt bộ lọc eager và lazy (<code>asSequence()</code> → <code>toList()</code>) cùng <code>map()</code>/<code>flatten()</code>.</p>
<details class="th-ex"><summary>Câu 1: Các hàm trong Kotlin được tạo bằng từ khóa nào?</summary><div class="th-ex-body"><p>A. <code>void</code> | B. <code>fun</code> | C. <code>function</code> | D. <code>def</code></p><p><b>Đáp án: B</b> — Từ khóa <code>fun</code>.</p></div></details>
<details class="th-ex"><summary>Câu 2: Kiểu trả về mặc định của hàm không trả về giá trị hữu ích trong Kotlin là gì?</summary><div class="th-ex-body"><p>A. <code>Int</code> | B. <code>Double</code> | C. <code>void</code> | D. <code>Unit</code></p><p><b>Đáp án: D</b> — <code>Unit</code> (tương đương <code>void</code> của Java, không bắt buộc ghi tường minh).</p></div></details>
<details class="th-ex"><summary>Câu 3: Hàm in một dòng trong Kotlin là hàm nào?</summary><div class="th-ex-body"><p>A. <code>println()</code> | B. <code>printLine()</code> | C. <code>linePrint()</code> | D. <code>line()</code></p><p><b>Đáp án: A</b> — <code>println()</code> in nội dung kèm ký tự xuống dòng.</p></div></details>
<details class="th-ex"><summary>Câu 4: Câu lệnh <code>when</code> trong Kotlin tương tự câu lệnh nào ở ngôn ngữ khác?</summary><div class="th-ex-body"><p>A. <code>if</code> | B. <code>break</code> | C. <code>switch</code> | D. <code>continue</code></p><p><b>Đáp án: C</b> — Tương tự <code>switch</code> nhưng mạnh hơn (hỗ trợ range, biểu thức trả về giá trị).</p></div></details>
<details class="th-ex"><summary>Câu 5: Lambda trong Kotlin là gì?</summary><div class="th-ex-body"><p>A. Một loại dữ liệu | B. Một loại lớp | C. Một giao diện | D. Một biểu thức mô tả hàm không có tên</p><p><b>Đáp án: D</b> — Lambda là biểu thức mô tả hàm ẩn danh (không tên).</p></div></details>`
    }
  ],
  examTraps: [
    "Đính chính slide l02 tr. 25: hàm thân khối có kiểu trả về khác <code>Unit</code> (<code>fun double(x: Int): Int { x * 2 }</code>) BẮT BUỘC phải có từ khóa <code>return</code>; chỉ hàm thu gọn một biểu thức (<code>= x * 2</code>) mới bỏ <code>return</code>.",
    "Trong Kotlin, hầu hết cấu trúc (kể cả <code>if/else</code>, <code>println()</code> trả về <code>Unit</code>) đều là biểu thức có giá trị, NHƯNG vòng lặp (<code>for</code>, <code>while</code>) là ngoại lệ — không thể gán vào biến.",
    "Truyền hàm có tên cho hàm bậc cao phải dùng toán tử tham chiếu hàm <code>::tenHam</code> (ví dụ <code>encodeMsg(\"abc\", ::enc2)</code>), KHÔNG phải <code>enc2()</code>.",
    "Trailing lambda chỉ áp dụng được khi tham số có kiểu hàm nằm ở <b>vị trí cuối cùng</b> trong danh sách tham số; biến ngầm <code>it</code> chỉ dùng được khi lambda có đúng <b>1 tham số</b>.",
    "Bộ lọc <code>list.filter { ... }</code> mặc định là <b>eager</b> (tạo list mới ngay lập tức). Ngược lại <code>list.asSequence().filter { ... }</code> là <b>lazy</b>: in trực tiếp sẽ ra <code>FilteringSequence@...</code> chứ chưa lọc phần tử cho đến khi gọi thao tác kết thúc như <code>toList()</code>.",
    "Truy cập <code>args[0]</code> trong <code>main(args: Array&lt;String&gt;)</code> khi không truyền đối số dòng lệnh sẽ ném <code>ArrayIndexOutOfBoundsException</code>.",
    "Slide l02 tr. 31–33 gọi nhầm <code>encodeMessage</code> thay vì <code>encodeMsg</code> đã định nghĩa ở tr. 30, và dùng <code>toUpperCase()</code> (đã deprecated từ Kotlin 1.5, nên đổi sang <code>uppercase()</code>)."
  ]
});
