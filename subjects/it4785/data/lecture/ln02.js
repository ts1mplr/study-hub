window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 2,
  title: "Các hàm",
  slide: "Giáo trình · Ch.2",
  pages: "tr. 25–38",
  shortChapter: 2,
  quizChapter: 2,
  summary: "Cấu trúc chương trình Kotlin (hàm main(), args, mọi thứ trừ vòng lặp đều là biểu thức, kiểu Unit), định nghĩa hàm (tham số mặc định, bắt buộc, đặt tên), hàm rút gọn (expression body), lambda và hàm bậc cao (kiểu hàm, tham chiếu hàm ::, cú pháp gọi tham số cuối cùng / trailing lambda), bộ lọc danh sách (it, eager filter vs lazy Sequence, map, flatten).",
  sections: [
    {
      heading: "2.1. Các chương trình trong Kotlin",
      bodyHtml: `<p>Trước khi có thể viết mã và chạy các chương trình, ta cần:</p>
<ul>
  <li>Tạo một tệp trong dự án</li>
  <li>Tạo một hàm <code>main()</code></li>
  <li>Truyền tham số cho <code>main()</code> (Tùy chọn)</li>
  <li>Sử dụng các tham số được truyền trong các lời gọi hàm (Tùy chọn)</li>
  <li>Chạy chương trình</li>
</ul>
<p>Trong cửa sổ dự án, nhấp chuột phải vào thư mục <code>src</code>.</p>
<ul>
  <li>Chọn <b>New &gt; Kotlin Class/File</b>.</li>
  <li>Chọn <b>File</b>, đặt tên tệp là <code>Hello.kt</code>, và nhấn <b>Enter</b>.</li>
</ul>
<p>Bây giờ ta sẽ thấy một tệp trong thư mục <code>src</code> có tên là <code>Hello.kt</code>.</p>
<p><b>Tạo một hàm main()</b></p>
<p><code>main()</code> là điểm bắt đầu cho việc thực thi một chương trình Kotlin.</p>
<p>Trong tệp <code>Hello.kt</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun main(args: Array&lt;String&gt;) {
     println("Hello, world!")
}</code></pre></div>
<p>Các tham số <code>args</code> trong hàm <code>main()</code> là tùy chọn.</p>
<p>Như trong các ngôn ngữ khác, hàm <code>main()</code> trong Kotlin chỉ định điểm bắt đầu cho việc thực thi. Bất kỳ tham số dòng lệnh nào được truyền dưới dạng một mảng các chuỗi.</p>
<p>Tương tự như hàm <code>printHello()</code> trước đó, hàm này không có câu lệnh trả về. Mọi hàm trong Kotlin đều trả về một giá trị nào đó, ngay cả khi không có gì được chỉ định rõ ràng. Vì vậy, một hàm như hàm <code>main()</code> này trả về kiểu <code>kotlin.Unit</code>, đó là cách Kotlin nói rằng không có giá trị.</p>
<div class="th-note"><b>Lưu ý:</b> Khi một hàm trả về <code>kotlin.Unit</code>, không cần phải chỉ định nó một cách rõ ràng. Điều này khác với một số ngôn ngữ khác, nơi ta phải nói rõ rằng hàm không trả về gì.</div>
<p><b>Chạy chương trình Kotlin</b></p>
<p>Để chạy chương trình, nhấp vào biểu tượng <b>Run</b> ở bên trái của hàm <code>main()</code>.</p>
<p>IntelliJ IDEA chạy chương trình và hiển thị kết quả.</p>
<p><b>Truyền tham số cho main()</b></p>
<p>Chọn <b>Chạy &gt; Chỉnh sửa Cấu hình</b> để mở cửa sổ <b>Cấu hình Chạy/Gỡ lỗi</b>.</p>
<p>Nhập <code>Kotlin!</code> vào trường <b>Program arguments</b> và nhấp vào <b>OK</b>.</p>
<p>Vì bạn đang chạy chương trình từ IntelliJ IDEA chứ không phải từ dòng lệnh, bạn cần chỉ định bất kỳ tham số nào cho chương trình một cách hơi khác.</p>
<p><b>Sử dụng tham số trong main()</b></p>
<p>Sử dụng <code>args[0]</code> để truy cập tham số đầu vào đầu tiên được truyền cho <code>main()</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun main(args: Array&lt;String&gt;) {
     println("Hello, \${args[0]}")
}</code></pre></div>
<div class="th-note"><code>=&gt; Hello, Kotlin!</code></div>
<p>Trước đó, chúng ta đã truyền <code>"Kotlin!"</code> làm tham số cho <code>main()</code>.</p>
<p>Trong <code>Hello.kt</code>, thay đổi thông điệp chào hỏi để sử dụng tham số đầu tiên được truyền vào chương trình (thông qua cửa sổ Cấu hình Chạy/Gỡ lỗi ở slide trước), <code>args[0]</code>, thay vì <code>"world"</code>.</p>
<p>Ví dụ này sử dụng mẫu chuỗi. Mẫu chuỗi cho phép bạn tham chiếu các biến bên trong khai báo chuỗi.</p>
<p><b>(Hầu hết) Mọi thứ trong Kotlin đều là một biểu thức</b></p>
<p>Trong Kotlin, gần như mọi thứ là một biểu thức và có một giá trị. Ngay cả một biểu thức <code>if</code> cũng có giá trị.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val temperature = 20
val isHot = if (temperature &gt; 40) true else false
println(isHot)</code></pre></div>
<div class="th-note"><code>=&gt; false</code></div>
<p>Khai báo một biến bằng từ khóa <code>val</code> có tên là <code>temperature</code> và khởi tạo nó bằng 20. Sau đó khai báo một biến <code>val</code> khác có tên là <code>isHot</code> và gán giá trị trả về của một câu lệnh <code>if/else</code> cho <code>isHot</code>. Bây giờ chạy chương trình, và thấy rằng giá trị của biểu thức <code>if</code> được trả về.</p>
<div class="th-note"><b>Lưu ý:</b> Vòng lặp là ngoại lệ cho "mọi thứ có giá trị." Không có giá trị hợp lý cho các vòng lặp <code>for</code> hoặc <code>while</code>, vì vậy chúng không có giá trị. Nếu bạn cố gắng gán giá trị của một vòng lặp cho một thứ gì đó, trình biên dịch sẽ báo lỗi.</div>
<p>Đôi khi, giá trị đó là <code>kotlin.Unit</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val isUnit = println("This is an expression")
println(isUnit)</code></pre></div>
<div class="th-note"><code>=&gt; This is an expression kotlin.Unit</code></div>
<p>Lệnh <code>println()</code> đầu tiên in chuỗi <code>"This is an expression"</code>; lệnh <code>println()</code> thứ hai in giá trị trả về của câu lệnh <code>println()</code> đầu tiên.</p>
<p>Một số ngôn ngữ khác có các câu lệnh điều khiển, là những dòng mã không có giá trị. Trong Kotlin, gần như mọi thứ là một biểu thức và có một giá trị—ngay cả khi giá trị đó là <code>kotlin.Unit</code>. (<code>Unit</code> của Kotlin tương đương với <code>void</code> của Java.)</p>
<p>Để chứng minh, trong hàm <code>main()</code> trong file <code>Hello.kt</code>, chúng ta đã viết một số mã để gán giá trị của hàm <code>println()</code> cho một biến có tên là <code>isUnit</code>, và sau đó in nó. Vì <code>println()</code> không trả về giá trị, nó trả về <code>kotlin.Unit</code>.</p>`
    },
    {
      heading: "2.2. Các hàm trong Kotlin",
      bodyHtml: `<div class="th-def"><p>Hàm là một khối mã riêng biệt thực hiện một thao tác và có thể trả về một giá trị. Trong Kotlin, các hàm được khai báo bằng từ khóa <code>fun</code> và có thể nhận tham số với giá trị được đặt tên hoặc giá trị mặc định. Một hàm liên kết với một lớp cụ thể được gọi là phương thức.</p></div>
<p>Hàm mang các đặc điểm sau:</p>
<ul>
  <li>Một khối mã thực hiện một nhiệm vụ cụ thể.</li>
  <li>Phân chia một chương trình lớn thành các phần nhỏ hơn.</li>
  <li>Được khai báo bằng từ khóa <code>fun</code>.</li>
  <li>Có thể nhận các tham số với giá trị được đặt tên hoặc mặc định.</li>
</ul>
<p>Trước đó, bạn đã tạo một hàm đơn giản in <code>"Hello World"</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun printHello() {
     println("Hello World")
}
printHello()</code></pre></div>
<p>Ta định nghĩa các hàm bằng từ khóa <code>fun</code>, theo sau là tên của hàm. Như trong các ngôn ngữ lập trình khác, dấu ngoặc đơn <code>()</code> dành cho các tham số của hàm, nếu có. Dấu ngoặc nhọn bao quanh mã của hàm. Không có kiểu trả về cho hàm này, vì nó không trả về bất kỳ thứ gì.</p>
<p>Nếu một hàm không trả về bất kỳ giá trị hữu ích nào, kiểu trả về của nó là <code>Unit</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun printHello(name: String?): Unit {
     println("Hi there!")
}</code></pre></div>
<p><code>Unit</code> là một kiểu chỉ có một giá trị: <code>Unit</code>. Khai báo kiểu trả về <code>Unit</code> là tùy chọn. Hai đoạn mã sau tương đương với nhau.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun printHello(name: String?): Unit {
     println("Hi there!")
}</code></pre></div>
<p>tương đương với:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun printHello(name: String?) {
     println("Hi there!")
}</code></pre></div>
<p><b>Tham số của hàm</b></p>
<p>Các hàm có thể có:</p>
<ul>
  <li>Tham số mặc định</li>
  <li>Tham số bắt buộc</li>
  <li>Tham số được truyền theo tên</li>
</ul>
<p><b>Tham số mặc định</b></p>
<p>Giá trị mặc định cung cấp một giá trị dự phòng nếu không có giá trị tham số nào được truyền.</p>
<p>Trong <code>Hello.kt</code>, hãy viết một hàm <code>drive()</code> với một tham số có kiểu dữ liệu <code>String</code> có tên là <code>speed</code> để in tốc độ của xe. Tham số <code>speed</code> có giá trị mặc định là <code>"fast"</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun drive(speed: String = "fast") {
    println("driving $speed")
}</code></pre></div>
<p>Sử dụng <code>"="</code> sau kiểu dữ liệu để định nghĩa giá trị mặc định.</p>
<p>Từ hàm <code>main()</code>, gọi hàm <code>drive()</code> theo ba cách.</p>
<ul>
  <li>Gọi hàm sử dụng giá trị mặc định.</li>
  <li>Gọi hàm và truyền tham số <code>speed</code> mà không có tên.</li>
  <li>Gọi hàm bằng cách gọi tên cho tham số <code>speed</code>.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>drive() =&gt; driving fast
drive("slow") =&gt; driving slow
drive(speed = "turtle-like") =&gt; driving turtle-like</code></pre></div>
<p><b>Tham số bắt buộc</b></p>
<p>Nếu không chỉ định giá trị mặc định cho một tham số, giá trị truyền vào tương ứng là bắt buộc.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun tempToday(day: String, temp: Int) {
     println("Today is $day and it's $temp degrees.")
}</code></pre></div>
<p>Hàm <code>tempToday()</code> nhận hai tham số, <code>day</code> và <code>temp</code>, cả hai đều là bắt buộc.</p>
<p>Các hàm có thể có sự kết hợp của tham số mặc định và bắt buộc.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun reformat(str: String,
     divideByCamelHumps: Boolean,
     wordSeparator: Char,
     normalizeCase: Boolean = true){ }</code></pre></div>
<p>Truyền vào các tham số bắt buộc.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>reformat("Today is a day like no other day", false, '_')</code></pre></div>
<p>Trong ví dụ trên, chúng ta sử dụng hàm <code>reformat()</code> để áp dụng một định dạng được chỉ định, hoặc kết hợp các định dạng cho <code>String</code>. Các tham số của <code>reformat()</code> chứa tên và kiểu của chúng. Tham số <code>normalizeCase</code> có giá trị mặc định.</p>
<p>Các tham số mặc định và được đặt tên giúp giảm thiểu việc viết chồng và cải thiện tính dễ đọc của mã nguồn.</p>
<p><b>Tham số được đặt tên</b></p>
<p>Để cải thiện tính dễ đọc, hãy sử dụng tên cho các tham số bắt buộc.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>reformat(str, divideByCamelHumps = false, wordSeparator = '_')</code></pre></div>
<p>Việc gọi tên các tham số mặc định sau các tham số bắt buộc được coi là phong cách tốt, bằng cách này, người gọi chỉ cần chỉ định các tham số bắt buộc.</p>
<p>Các tham số có thể được truyền vào một hàm với tên của chúng (tham số được đặt tên). Sử dụng tham số được đặt tên rất tiện lợi khi một hàm có số lượng tham số lớn hoặc có các tham số mặc định.</p>`
    },
    {
      heading: "2.3. Các hàm rút gọn",
      bodyHtml: `<p>Các hàm rút gọn, hoặc các hàm biểu thức, giúp mã nguồn ngắn gọn và dễ đọc hơn.</p>
<p>Khi một hàm trả về một biểu thức duy nhất, dấu ngoặc nhọn có thể được bỏ qua và phần thân được chỉ định sau ký hiệu <code>"="</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun double(x: Int): Int {
     return x * 2
}
// =&gt; Phiên bản đầy đủ

fun double(x: Int):Int = x * 2
// =&gt; Phiên bản gọn nhẹ</code></pre></div>`
    },
    {
      heading: "2.4. Lambda và hàm bậc cao",
      bodyHtml: `<p>Các hàm trong Kotlin là các hàm bậc nhất (first-class):</p>
<ul>
  <li>Các hàm Kotlin có thể được lưu trữ trong các biến và cấu trúc dữ liệu.</li>
  <li>Chúng có thể được truyền như tham số cho, và trả về từ, các hàm bậc cao khác.</li>
  <li>Chúng ta có thể sử dụng các hàm bậc cao để tạo ra các hàm "tích hợp" mới.</li>
</ul>
<p><b>Hàm lambda</b></p>
<p>Ngoài các hàm được đặt tên truyền thống, Kotlin hỗ trợ lambda. Lambda là một biểu thức tạo ra một hàm. Nhưng thay vì khai báo một hàm được đặt tên, bạn khai báo một hàm không có tên. Điều làm cho điều này hữu ích là biểu thức lambda giờ đây có thể được truyền như dữ liệu. Trong các ngôn ngữ khác, lambda được gọi là hàm ẩn danh, hàm chữ, hoặc các tên tương tự.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var dirtLevel = 20
val waterFilter = {level: Int -&gt; level / 2}
println(waterFilter(dirtLevel))</code></pre></div>
<div class="th-note"><code>=&gt; 10</code></div>
<p>Giống như các hàm được đặt tên, lambda có thể có các tham số. Đối với lambda, các tham số (và kiểu của chúng, nếu cần) được đặt ở phía bên trái của mũi tên <code>-&gt;</code>. Mã để thực thi được đặt ở phía bên phải của mũi tên. Khi lambda được gán cho một biến, bạn có thể gọi nó giống như một hàm.</p>
<p><b>Cú pháp cho kiểu hàm</b></p>
<p>Cú pháp của Kotlin cho các kiểu hàm có liên quan chặt chẽ với cú pháp của nó cho lambda. Khai báo một biến chứa một hàm.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val waterFilter: (Int) -&gt; Int = {level -&gt; level / 2}</code></pre></div>
<p>Đây là ý nghĩa của đoạn mã trên:</p>
<ul>
  <li>Tạo một biến kiểu hàm có tên là <code>waterFilter</code>.</li>
  <li><code>waterFilter</code> có thể là bất kỳ hàm nào nhận một tham số kiểu nguyên <code>Int</code> và trả về một giá trị kiểu nguyên <code>Int</code>.</li>
  <li>Gán một lambda cho <code>waterFilter</code>.</li>
  <li>Lambda trả về giá trị của tham số <code>level</code> chia cho 2.</li>
</ul>
<p>Lưu ý rằng bạn không cần phải chỉ định kiểu của tham số lambda nữa. Kiểu được tính toán bằng suy luận kiểu.</p>
<p><b>Hàm bậc cao</b></p>
<p>Sức mạnh thực sự của lambda là sử dụng chúng để tạo ra các hàm bậc cao, nơi tham số cho một hàm là một hàm khác, hoặc trả về một hàm.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun encodeMsg(msg: String, encode: (String) -&gt; String): String {
     return encode(msg)
}</code></pre></div>
<p>Phần thân của hàm <code>encodeMsg()</code> gọi hàm được truyền ở tham số thứ hai <code>encode()</code>, và truyền tham số đầu tiên <code>msg</code> cho nó.</p>
<p>Ở đây, việc cho phép bộ mã hóa được truyền dưới dạng hàm có nghĩa là ta có thể sử dụng các thuật toán mã hóa tốt hơn hoặc khác nhau mà không cần phải cố định một cái vào ứng dụng. Nó cũng cung cấp tính trừu tượng bằng cách cho phép một bộ nhận được sử dụng ở các nơi khác nhau mà không cần mã chuyên biệt.</p>
<p>Để gọi hàm này, truyền vào một chuỗi và một hàm.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val enc1: (String) -&gt; String = { input -&gt; input.toUpperCase() }
println(encodeMsg("abc", enc1))</code></pre></div>
<p>Sử dụng kiểu hàm tách biệt việc triển khai của nó khỏi việc sử dụng, cho phép bạn sử dụng bất kỳ thứ gì thỏa mãn điều kiện khai báo, trong trường hợp này là bất kỳ thứ gì nhận một <code>String</code> và trả về một <code>String</code>: <code>(String) -&gt; String</code>.</p>
<p><b>Truyền tham chiếu hàm</b></p>
<p>Sử dụng toán tử <code>::</code> để truyền một hàm được đặt tên như một tham số cho một hàm khác.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun enc2(input:String): String = input.reversed()
encodeMessage("abc", ::enc2)</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc viết nhầm tên hàm là <code>encodeMessage</code> trong khi hàm đã định nghĩa phía trên là <code>fun encodeMsg</code>. Khi chạy thực tế cần sửa thành <code>encodeMsg("abc", ::enc2)</code>.</div>
<p>Toán tử <code>::</code> cho Kotlin biết rằng bạn đang truyền tham chiếu hàm như một tham số, và không cố gắng gọi hàm.</p>
<p><b>Cú pháp gọi tham số cuối cùng</b></p>
<p>Khi làm việc với các hàm bậc cao, Kotlin ưu tiên rằng bất kỳ tham số nào nhận một hàm là tham số cuối cùng. Kotlin có một cú pháp đặc biệt, được gọi là cú pháp gọi tham số cuối cùng, giúp mã trở nên ngắn gọn hơn.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>encodeMsg("acronym", { input -&gt; input.toUpperCase() })</code></pre></div>
<p>Trong trường hợp này, ta có thể truyền một lambda cho tham số hàm, nhưng không cần phải đặt lambda bên trong dấu ngoặc đơn.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>encodeMsg("acronym") { input -&gt; input.toUpperCase() }</code></pre></div>
<p><b>Sử dụng hàm bậc cao</b></p>
<p>Nhiều hàm tích hợp của Kotlin được định nghĩa bằng cú pháp gọi tham số cuối cùng. Ví dụ sau mô tả cách gọi hàm <code>repeat()</code> đã được giới thiệu ở bài trước.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>inline fun repeat(times: Int, action: (Int) -&gt; Unit)
repeat(3) {
     println("Hello")
}</code></pre></div>
<div class="th-note"><code>=&gt; Hello</code><br><code>Hello</code><br><code>Hello</code></div>
<p>Chúng ta sẽ nói thêm về cách các hàm bậc cao có thể được sử dụng trong phần tiếp theo về "Bộ lọc Danh sách."</p>`
    },
    {
      heading: "2.5. Bộ lọc danh sách",
      bodyHtml: `<p>Bộ lọc là một cách nhanh chóng để lấy một phần của danh sách dựa trên một số điều kiện. Ở đây, chúng ta áp dụng một bộ lọc danh sách để chỉ chọn các màu có <code>"red"</code> trong tên của chúng.</p>
<p><b>Lặp qua danh sách</b></p>
<p>Nếu một hàm chữ chỉ có một tham số, bạn có thể bỏ qua khai báo của nó và dấu mũi tên <code>"-&gt;"</code>. Tham số được khai báo ngầm dưới tên <code>it</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val ints = listOf(1, 2, 3)
ints.filter { it &gt; 0 }</code></pre></div>
<p>Bộ lọc lặp qua một tập hợp, trong đó <code>it</code> là giá trị của phần tử trong quá trình lặp. Điều này tương đương với:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>ints.filter { n: Int -&gt; n &gt; 0 }
// hoặc
ints.filter { n -&gt; n &gt; 0 }</code></pre></div>
<p>Hàm với đúng một tham số không yêu cầu bạn định nghĩa tham số một cách rõ ràng; bạn chỉ cần sử dụng <code>it</code>. Điều này làm cho nhiều cấu trúc ngôn ngữ như <code>filter</code> dễ sử dụng hơn vì bạn không phải chỉ định tên của tham số.</p>
<p>Tại mỗi bước, chúng ta có thể bỏ qua tính hình thức vì hệ thống kiểu có thể suy ra nội dung được mong đợi là gì. Với <code>it</code>, không có câu hỏi về kiểu sẽ là gì, và chỉ có một giá trị được cung cấp cho khối mã.</p>
<p>Điều kiện bộ lọc trong dấu ngoặc nhọn kiểm tra từng mục khi bộ lọc lặp qua. Nếu biểu thức trả về <code>true</code>, mục đó được bao gồm.</p>
<p>Hãy sử dụng một bộ lọc để in chỉ các phần bắt đầu bằng chữ cái <code>"b"</code>. Đầu ra được bộ lọc ghi lại được hiển thị trong kết quả.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val books = listOf("nature", "biology", "birds")
println(books.filter { it[0] == 'b' })</code></pre></div>
<div class="th-note"><code>=&gt; [biology, birds]</code></div>
<p><b>Bộ lọc tích cực và lười biếng</b></p>
<p>Đánh giá các biểu thức trong danh sách:</p>
<ul>
  <li><b>Tích cực:</b> xảy ra bất kể kết quả có được sử dụng hay không</li>
  <li><b>Lười biếng:</b> chỉ xảy ra nếu cần thiết tại thời điểm chạy</li>
</ul>
<p>Đánh giá lười biếng của danh sách hữu ích nếu ta không cần toàn bộ kết quả, hoặc nếu danh sách đặc biệt lớn và nhiều bản sao không thể chứa trong bộ nhớ.</p>
<p>Các thao tác lười biếng tốn kém hơn riêng lẻ (do tăng các phân bổ nhỏ và nhánh) so với các thao tác tích cực, và chúng nên được giới hạn trong trường hợp có lợi ích rõ ràng. Sử dụng đánh giá lười biếng đặc biệt hữu ích khi làm việc với các tập hợp lớn, nơi bạn muốn tránh thực hiện các thao tác tốn kém khi bạn chỉ cần một phần của kết quả.</p>
<p>Bộ lọc là tích cực theo mặc định. Một danh sách mới được tạo mỗi khi bạn sử dụng bộ lọc.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val instruments = listOf("viola", "cello", "violin")
val eager = instruments.filter { it [0] == 'v' }
println("eager: " + eager)</code></pre></div>
<div class="th-note"><code>=&gt; eager: [viola, violin]</code></div>
<p>Trong Kotlin, danh sách kết quả có thể được tạo ngay lập tức, hoặc khi danh sách được truy cập. Nghĩa là, nó có thể là tích cực hoặc lười biếng tùy thuộc vào cách chúng ta cần. Theo mặc định, <code>filter</code> là tích cực, và mỗi khi bạn sử dụng <code>filter</code>, một danh sách được tạo ra.</p>
<p>Để làm cho bộ lọc lười biếng, ta có thể sử dụng một <code>Sequence</code>, là một tập hợp chỉ có thể nhìn vào một mục tại một thời điểm, bắt đầu từ đầu và đi đến cuối. Thuận tiện, đây chính là API mà một bộ lọc lười biếng cần.</p>
<p><code>Sequence</code> là các cấu trúc dữ liệu sử dụng đánh giá lười biếng, và có thể được sử dụng với các bộ lọc để làm cho chúng lười biếng.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val instruments = listOf("viola", "cello", "violin")
val filtered = instruments.asSequence().filter { it[0] == 'v'}
println("filtered: " + filtered)</code></pre></div>
<div class="th-note"><code>=&gt; filtered: kotlin.sequences.FilteringSequence@386cc1c4</code></div>
<p><code>Sequence</code> cho phép bạn xử lý các phần tử từng cái một cho đến khi một điều kiện lọc được thỏa mãn, giảm thiểu việc xử lý không cần thiết.</p>
<p>Ở đây, chúng ta đánh giá bộ lọc bằng một <code>Sequence</code> với <code>asSequence()</code>. Gán sequence cho một biến có tên là <code>filtered</code>, và in nó.</p>
<p>Khi trả về kết quả bộ lọc dưới dạng một sequence, biến <code>filtered</code> sẽ không chứa một danh sách mới, nó sẽ chứa một sequence của các phần tử danh sách và kiến thức về bộ lọc để áp dụng cho các phần tử đó. Bất cứ khi nào ta truy cập các phần tử của sequence, bộ lọc được áp dụng, và kết quả được trả về.</p>
<p><code>Sequence</code> có thể được chuyển đổi lại thành danh sách bằng <code>toList()</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val filtered = instruments.asSequence().filter { it[0] == 'v'}
val newList = filtered.toList()
println("new list: " + newList)</code></pre></div>
<div class="th-note"><code>=&gt; new list: [viola, violin]</code></div>
<p><b>Các phép biến đổi danh sách khác</b></p>
<p>Hàm <code>map()</code> thực hiện cùng một phép biến đổi trên mọi mục và trả về danh sách mới với số lượng phần tử tương đương.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numbers = setOf(1, 2, 3)
println(numbers.map { it * 3 })</code></pre></div>
<div class="th-note"><code>=&gt; [3, 6, 9]</code></div>
<p>Hàm <code>flatten()</code> trả về một danh sách duy nhất của tất cả các phần tử của các tập hợp lồng nhau, số lượng phần tử bằng tổng số lượng phần tử của các danh sách con.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numberSets = listOf(setOf(1, 2, 3), setOf(4, 5), setOf(1, 2))
println(numberSets.flatten())</code></pre></div>
<div class="th-note"><code>=&gt; [1, 2, 3, 4, 5, 1, 2]</code></div>`
    },
    {
      heading: "2.6. Bài tập",
      bodyHtml: `<details class="th-ex"><summary>Bài tập chương 2 (Android Development with Kotlin)</summary><div class="th-ex-body"><p>Bài tập chương 2: <code>https://developer.android.com/courses/pathways/android-development-with-kotlin-2</code></p></div></details>`
    }
  ],
  examTraps: [
    "Gần như mọi thứ trong Kotlin đều là biểu thức có giá trị (kể cả <code>if/else</code> và <code>println()</code> trả về <code>kotlin.Unit</code>), NGOẠI TRỪ các vòng lặp <code>for</code> và <code>while</code> không có giá trị trả về.",
    "Trong giáo trình gốc mục 2.4, hàm được định nghĩa là <code>encodeMsg</code> nhưng ở ví dụ tham chiếu hàm <code>::enc2</code> lại viết tên <code>encodeMessage(\"abc\", ::enc2)</code> — khi code thực tế phải thống nhất tên <code>encodeMsg</code>.",
    "Mặc định <code>filter</code> là đánh giá <b>tích cực (eager)</b> và tạo ngay một danh sách mới; gọi <code>asSequence()</code> sẽ chuyển sang đánh giá <b>lười biếng (lazy)</b> — in trực tiếp sẽ ra địa chỉ đối tượng <code>FilteringSequence@...</code> chứ không phải mảng kết quả cho đến khi gọi <code>toList()</code>.",
    "Tham số <code>::enc2</code> truyền <i>tham chiếu hàm</i> chứ không gọi hàm; cú pháp gọi tham số cuối cùng (trailing lambda) cho phép đưa lambda ra ngoài ngoặc đơn <code>encodeMsg(\"acronym\") { ... }</code>.",
    "Với lambda chỉ có đúng 1 tham số, có thể bỏ phần khai báo và mũi tên <code>-&gt;</code>, dùng biến ngầm định <code>it</code>."
  ]
});
