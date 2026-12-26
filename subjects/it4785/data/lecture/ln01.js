window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 1,
  title: "Cơ bản về Kotlin",
  slide: "Giáo trình · Ch.1",
  pages: "tr. 3–24",
  shortChapter: 1,
  quizChapter: 1,
  summary: "Giới thiệu giáo trình (Lời nói đầu) và kiến thức nền tảng về ngôn ngữ lập trình Kotlin: cài đặt IntelliJ IDEA và chương trình Hello World đầu tiên, các toán tử, kiểu dữ liệu nguyên thủy và chuỗi (string template), biến val/var và suy luận kiểu, câu lệnh điều kiện &amp; vòng lặp (if/else, range, when, for, while, do-while, repeat), danh sách và mảng (listOf, mutableListOf, arrayOf, intArrayOf), an toàn null (nullable type, safe call ?., khẳng định non-null !!, toán tử Elvis ?:).",
  sections: [
    {
      heading: "Lời nói đầu",
      bodyHtml: `<p>Mục đích của cuốn sách này để giúp sinh viên nắm được các kiến thức cơ bản trong phát triển ứng dụng cho thiết bị di động. Giáo trình tập trung vào nền tảng Android, một trong các nền tảng thiết bị di động phổ biến nhất hiện nay.</p>
<p>Nội dung cuốn sách trình bày lần lượt các kỹ thuật cơ bản trong Android để giúp sinh viên có thể xây dựng một ứng dụng đầy đủ. Một số thuật ngữ nếu dịch ra tiếng Việt sẽ không diễn tả được hết nội hàm, do đó nhóm tác giả sẽ giữ nguyên thuật ngữ tiếng Anh gốc. Nội dung bao gồm các bài sau:</p>
<ul>
  <li>Bài 1. Cơ bản về Kotlin</li>
  <li>Bài 2. Hàm trong ngôn ngữ Kotlin</li>
  <li>Bài 3. Lớp và đối tượng trong Kotlin</li>
  <li>Bài 4. Xây dựng ứng dụng Android đầu tiên</li>
  <li>Bài 5. Bố cục - Layout</li>
  <li>Bài 6. Điều hướng các màn hình trong Android</li>
  <li>Bài 7. Activity và Fragment.</li>
  <li>Bài 8. Kiến trúc chương trình.</li>
  <li>Bài 9. Lưu trữ dữ liệu trong Android.</li>
  <li>Bài 10. Một số giao diện nâng cao.</li>
  <li>Bài 11. Lập trình kết nối Internet.</li>
  <li>Bài 12. Lập trình native với ngôn ngữ C trên Android.</li>
  <li>Bài 13. Giới thiệu phương pháp lập trình giao tiếp với các thiết bị ngoại vi trên Android.</li>
</ul>
<p>Giáo trình dành cho các bạn có mong muốn học phát triển ứng dụng cho thiết bị di động trên nền tảng Android. Toàn bộ nội dung của giáo trình được tham khảo chính từ bộ slide hướng dẫn lập trình Android của Google. Link đến tài liệu gốc có thể tìm thấy ở đây: <code>https://drive.google.com/drive/folders/1eu-LXxiHocSktGYpG04PfE9Xmr_pBY5P</code></p>
<div class="th-note"><p><i>Hà Nội, ngày 25 tháng 08 năm 2025</i><br><b>Hoàng Văn Hiệp, Nguyễn Hồng Quang, Lê Bá Vui, Nguyễn Đình Thuận</b></p></div>`
    },
    {
      heading: "1.1. Bắt đầu",
      bodyHtml: `<p>Để bắt đầu với lập trình bằng ngôn ngữ Kotlin, phần mềm IntelliJ IDEA bản Community được chọn sử dụng. Phần mềm này được tải miễn phí ở địa chỉ <code>https://www.jetbrains.com/idea/download</code></p>
<p>IntelliJ IDEA là một Môi trường Phát triển Tích hợp (IDE) mạnh mẽ được tạo ra bởi JetBrains. Nó chủ yếu được thiết kế cho phát triển Java, nhưng cũng hỗ trợ nhiều ngôn ngữ khác như Kotlin, Scala, Groovy, JavaScript, TypeScript, SQL, Python (thông qua plugin), và nhiều ngôn ngữ khác.</p>
<p>Để tạo một dự án lập trình bằng ngôn ngữ Kotlin, ta cần thực hiện theo các bước như sau:</p>
<ul>
  <li>Nhấp vào <b>New Project</b> để bắt đầu một dự án mới.</li>
  <li>Chọn <b>Kotlin</b>, sau đó đặt tên cho dự án và nhấp vào <b>Create</b>.</li>
</ul>
<p>Sau khi tạo xong project, IDE sẽ hiển thị nội dung file <code>Main.kt</code> với mã nguồn minh họa.</p>
<p>Nhập mã dưới đây vào file <code>Main.kt</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun printHello() {
     println("Hello World")
}

fun main() {
     printHello()
}</code></pre></div>
<p>Hãy xem nhanh mã Kotlin trong ví dụ trên.</p>
<ul>
  <li>Từ khóa <code>fun</code> chỉ định một hàm, theo sau là tên hàm.</li>
  <li>Như trong các ngôn ngữ lập trình khác, dấu ngoặc đơn dùng cho các tham số của hàm (nếu có), và dấu ngoặc nhọn bao quanh mã của hàm.</li>
  <li>Không có kiểu trả về vì hàm không trả về bất kỳ giá trị nào.</li>
  <li>Lưu ý rằng không có dấu chấm phẩy ở cuối các dòng. Việc thêm dấu chấm phẩy là tùy chọn, tuy nhiên nếu đặt các câu lệnh trên cùng một dòng, thì cần phải có dấu chấm phẩy để ngăn cách các câu lệnh.</li>
</ul>`
    },
    {
      heading: "1.2. Các toán tử",
      bodyHtml: `<p>Hãy bắt đầu khám phá Kotlin bằng cách xem xét các thành phần chính của nó, bắt đầu với các toán tử số học. Như trong các ngôn ngữ khác, Kotlin sử dụng <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> và <code>%</code> cho phép cộng, trừ, nhân, chia và lấy nguyên (hoặc dư). Ngoài ra còn có các toán tử tăng và giảm, toán tử so sánh, toán tử gán, và toán tử kiểm tra bằng.</p>
<ul>
  <li>Toán tử số học: <code>+ - * / %</code></li>
  <li>Toán tử tăng và giảm: <code>++ --</code></li>
  <li>Toán tử so sánh: <code>&lt; &lt;= &gt; &gt;=</code></li>
  <li>Toán tử gán: <code>=</code></li>
  <li>Toán tử kiểm tra bằng: <code>== !=</code></li>
</ul>
<p>Các toán tử số học rất đơn giản và hoạt động tương tự như nhiều ngôn ngữ lập trình khác.</p>
<p>Dưới đây là các ví dụ về toán tử với số nguyên:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>1 + 1 =&gt; 2
53 - 3 =&gt; 50
50 / 10 =&gt; 5
9 % 3 =&gt; 0</code></pre></div>
<p>Và toán tử với số thực:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>1.0 / 2.0 =&gt; 0.5
2.0 * 3.5 =&gt; 7.0</code></pre></div>
<p>Kotlin hỗ trợ các kiểu dữ liệu số khác nhau, như <code>Int</code>, <code>Long</code>, <code>Double</code>, và <code>Float</code>. Lưu ý rằng chúng đều bắt đầu bằng chữ in hoa.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>1 + 1 =&gt; kotlin.Int = 2
53 - 3 =&gt; kotlin.Int = 50
50 / 10 =&gt; kotlin.Int = 5
1.0 / 2.0 =&gt; kotlin.Double = 0.5
2.0 * 3.5 =&gt; kotlin.Double = 7.0</code></pre></div>
<p>Kotlin giữ các số dưới dạng nguyên thủy nhưng cho phép bạn gọi các phương thức trên số như thể chúng là đối tượng.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>2.times(3) =&gt; kotlin.Int = 6
3.5.plus(4) =&gt; kotlin.Double = 7.5
2.4.div(2) =&gt; kotlin.Double = 1.2</code></pre></div>`
    },
    {
      heading: "1.3. Kiểu dữ liệu",
      bodyHtml: `<p>Các kiểu số nguyên trong Kotlin có kích thước tiêu chuẩn giống như trong các ngôn ngữ khác.</p>
<p><b>Các kiểu dữ liệu số nguyên.</b></p>
<table>
  <thead>
    <tr>
      <th>Kiểu</th>
      <th>Số bit</th>
      <th>Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Long</code></td>
      <td>64</td>
      <td>Từ −2<sup>63</sup> đến 2<sup>63</sup> − 1</td>
    </tr>
    <tr>
      <td><code>Int</code></td>
      <td>32</td>
      <td>Từ −2<sup>31</sup> đến 2<sup>31</sup> − 1</td>
    </tr>
    <tr>
      <td><code>Short</code></td>
      <td>16</td>
      <td>Từ -32768 đến 32767</td>
    </tr>
    <tr>
      <td><code>Byte</code></td>
      <td>8</td>
      <td>Từ -128 đến 127</td>
    </tr>
  </tbody>
</table>
<p>Và các kiểu dữ liệu số khác.</p>
<table>
  <thead>
    <tr>
      <th>Kiểu</th>
      <th>Số bit</th>
      <th>Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Double</code></td>
      <td>64</td>
      <td>16-17 chữ số có nghĩa</td>
    </tr>
    <tr>
      <td><code>Float</code></td>
      <td>32</td>
      <td>6-7 chữ số có nghĩa</td>
    </tr>
    <tr>
      <td><code>Char</code></td>
      <td>16</td>
      <td>Ký tự Unicode 16-bit</td>
    </tr>
    <tr>
      <td><code>Boolean</code></td>
      <td>8</td>
      <td>True hoặc false. Các phép toán bao gồm: <code>||</code> - phép hoặc lười, <code>&amp;&amp;</code> - phép và lười, <code>!</code> - phủ định</td>
    </tr>
  </tbody>
</table>
<p>Kết quả của các phép toán giữ nguyên kiểu của các toán hạng.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>6*50 =&gt; kotlin.Int = 300
6.0*50.0 =&gt; kotlin.Double = 300.0
6.0*50 =&gt; kotlin.Double = 300.0
1/2 =&gt; kotlin.Int = 0
1.0/2.0 =&gt; kotlin.Double = 0.5</code></pre></div>
<p>Kotlin không tự động chuyển đổi giữa các kiểu số, vì vậy ta không thể gán trực tiếp giá trị <code>Short</code> cho biến <code>Long</code>, hoặc <code>Byte</code> cho <code>Int</code>. Chuyển đổi số ngầm định là nguồn lỗi phổ biến trong các chương trình, nhưng có thể tránh điều đó bằng cách gán giá trị của các kiểu khác nhau bằng cách ép kiểu.</p>
<p>Trong ví dụ dưới đây, trước tiên ta sẽ khai báo một biến và xem điều gì xảy ra nếu gán lại nó với một kiểu không khớp. Sau đó, chúng ta sử dụng <code>toByte()</code> để ép kiểu và in nó ra mà không có lỗi.</p>
<p><b>Gán một Int cho một Byte</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val i: Int = 6
val b: Byte = i
println(b)</code></pre></div>
<div class="th-note"><code>=&gt; Lỗi cú pháp: Initializer type mismatch: expected 'Byte', actual 'Int'.</code></div>
<p><b>Chuyển đổi Int sang Byte với ép kiểu</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val i: Int = 6
println(i.toByte())</code></pre></div>
<div class="th-note"><code>=&gt; 6</code></div>
<p>Sử dụng dấu gạch dưới để làm cho các hằng số số dài dễ đọc hơn.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val oneMillion = 1_000_000
val idNumber = 999_99_9999L
val hexBytes = 0xFF_EC_DE_5E
val bytes = 0b11010010_01101001_10010100_10010010</code></pre></div>
<p>Chuỗi là tập hợp các ký tự được bao quanh bởi dấu ngoặc kép, có thể chứa cả khoảng trắng và số. Kotlin có hai loại chuỗi ký tự: chuỗi có ký tự thoát (có thể chứa các ký tự thoát) và chuỗi thô có thể chứa dấu xuống dòng và bất kỳ ký tự nào. Chuỗi thô được giới hạn bởi ba dấu ngoặc kép (<code>"""</code>), không chứa ký tự thoát và có thể chứa dấu xuống dòng và bất kỳ ký tự nào khác.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val s1 = "Hello world!"
val s2 = "Hello world!\\n"
val text = """
  var bikes = 50
"""</code></pre></div>
<p>Chuỗi trong Kotlin hoạt động tương tự như chuỗi trong các ngôn ngữ lập trình khác, sử dụng <code>"</code> cho chuỗi và <code>'</code> cho ký tự đơn, và có thể nối chuỗi bằng toán tử <code>+</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numberOfDogs = 3
val numberOfCats = 2
"I have $numberOfDogs dogs" + " and $numberOfCats cats"</code></pre></div>
<div class="th-note"><code>=&gt; I have 2 dogs and 3 cats</code></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc in nhầm thứ tự hai số ở dòng kết quả (<code>I have 2 dogs and 3 cats</code>). Với <code>val numberOfDogs = 3</code> và <code>val numberOfCats = 2</code>, kết quả thực tế khi chạy là <code>I have 3 dogs and 2 cats</code>.</div>
<p>Bạn có thể tạo mẫu chuỗi bằng cách kết hợp chúng với các giá trị. Trong ví dụ này, <code>$numberOfDogs</code> và <code>$numberOfCats</code> được thay thế bằng giá trị của các biến đó. Đây được gọi là nội suy biến.</p>
<p>Chuỗi ký tự có thể chứa các biểu thức mẫu; các đoạn mã được đánh giá và kết quả của chúng được nối vào chuỗi.</p>
<p>Biểu thức mẫu bắt đầu bằng dấu đô la (<code>$</code>) và có thể là một giá trị đơn giản:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val i = 10
println("i = $i")</code></pre></div>
<div class="th-note"><code>=&gt; i = 10</code></div>
<p>Hoặc một biểu thức trong dấu ngoặc nhọn:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val s = "abc"
println("$s.length is \${s.length}")</code></pre></div>
<div class="th-note"><code>=&gt; abc.length is 3</code></div>
<p>Như trong các ngôn ngữ khác, một giá trị có thể là kết quả của một biểu thức. Sử dụng dấu ngoặc nhọn để định nghĩa biểu thức.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numberOfShirts = 10
val numberOfPants = 5
"I have \${numberOfShirts + numberOfPants} items of clothing"</code></pre></div>
<div class="th-note"><code>=&gt; I have 15 items of clothing</code></div>`
    },
    {
      heading: "1.4. Biến",
      bodyHtml: `<p>Kotlin có khả năng suy luận kiểu dữ liệu mạnh mẽ, và thường chỉ cần để trình biên dịch thực hiện công việc bằng cách suy ra kiểu. Tuy nhiên, bạn có thể khai báo kiểu của một biến một cách rõ ràng.</p>
<p><b>Xác định kiểu biến</b></p>
<p>Kiểu dữ liệu lưu trữ trong một biến được suy ra khi trình biên dịch có thể xác định từ ngữ cảnh. Nếu muốn, ta cũng có thể chỉ định kiểu của biến một cách rõ ràng, sử dụng ký hiệu dấu hai chấm.</p>
<p>Một số lưu ý về ký hiệu dấu hai chấm:</p>
<ul>
  <li>Kiểu dữ liệu được đặt sau tên biến</li>
  <li>Luôn đặt một khoảng trắng sau dấu <code>:</code></li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var width: Int = 12
var length: Double = 2.5</code></pre></div>
<div class="th-def"><b>Quan trọng:</b> Một khi kiểu đã được gán bởi bạn hoặc trình biên dịch, bạn không thể thay đổi kiểu hoặc sẽ nhận được lỗi.</div>
<p><b>Biến có thể thay đổi và không thể thay đổi</b></p>
<p>Kotlin hỗ trợ hai loại biến: có thể thay đổi giá trị và không thể thay đổi giá trị. Với <code>var</code>, ta có thể gán một giá trị, sau đó thay đổi giá trị đó sau này trong chương trình. Với <code>val</code>, ta chỉ có thể gán giá trị một lần. Nếu cố gắng thay đổi nó thành giá trị khác, sẽ nhận được lỗi cú pháp.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var score = 10
val name = "Jennifer"</code></pre></div>
<p>Kotlin không bắt buộc tính bất biến, mặc dù điều này được khuyến nghị. Về cơ bản, hãy sử dụng <code>val</code> thay vì <code>var</code>.</p>
<p>Hãy xem một ví dụ sau đây. Ta có thể gán giá trị cho biến <code>count</code>, sau đó gán lại nó một giá trị mới, vì nó được định nghĩa với <code>var</code>. Việc cố gắng gán giá trị mới cho biến <code>size</code> sẽ gây ra lỗi vì nó được định nghĩa với <code>val</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var count = 1
count = 2

val size = 1
size = 2</code></pre></div>
<div class="th-note"><code>=&gt; Lỗi: val không thể được gán lại</code></div>
<p>Lưu ý rằng trong Kotlin, theo mặc định, các biến không thể là <code>null</code>. Chúng ta sẽ nói về an toàn null sau trong bài học này.</p>`
    },
    {
      heading: "1.5. Câu lệnh điều kiện",
      bodyHtml: `<p>Kotlin cung cấp các biểu thức điều kiện sau:</p>
<ul>
  <li>Câu lệnh If/Else</li>
  <li>Câu lệnh When</li>
  <li>Vòng lặp For</li>
  <li>Vòng lặp While</li>
</ul>
<p><b>Câu lệnh if/else</b></p>
<p>Câu lệnh điều kiện phổ biến nhất là câu lệnh <code>if/else</code>. Câu lệnh <code>if</code> cho phép chỉ định một khối mã (mã trong dấu ngoặc nhọn sau <code>if</code>) chỉ được thực thi nếu điều kiện đã cho là đúng. Nếu điều kiện sai, thì mã được chỉ định bởi câu lệnh <code>else</code> sẽ được thực thi. Lưu ý rằng khối <code>else</code> không bắt buộc.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numberOfCups = 30
val numberOfPlates = 50

if (numberOfCups &gt; numberOfPlates) {
     println("Too many cups!")
} else {
     println("Not enough cups!")
}</code></pre></div>
<div class="th-note"><code>=&gt; Not enough cups!</code></div>
<p>Như trong các ngôn ngữ khác, có thể kiểm tra nhiều trường hợp bằng cách sử dụng <code>else if</code>. Lưu ý rằng ta có thể sử dụng bất kỳ toán tử so sánh hoặc bằng nào trong các điều kiện <code>if/else</code>, không chỉ <code>==</code> hoặc <code>&lt;</code> như đã thấy ở trên, cũng có thể sử dụng toán tử logic và (<code>"&amp;&amp;"</code>), và logic hoặc (<code>"||"</code>).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val guests = 30
if (guests == 0) {
     println("No guests")
} else if (guests &lt; 20) {
     println("Small group of people")
} else {
     println("Large group of people!")
}</code></pre></div>
<div class="th-note"><code>=&gt; Large group of people!</code></div>
<p><b>Phạm vi</b></p>
<p>Một phạm vi (hoặc "khoảng") xác định các ranh giới bao gồm xung quanh một khoảng liên tục của các giá trị của một số kiểu có thể so sánh, chẳng hạn như <code>IntRange</code> (ví dụ, các số nguyên từ 1 đến 100 bao gồm cả hai đầu). Số đầu tiên là điểm bắt đầu, số thứ hai là điểm kết thúc.</p>
<p>Tất cả các phạm vi đều có giới hạn, và phía bên trái của phạm vi luôn <code>&lt;=</code> phía bên phải của phạm vi.</p>
<p>Trong Kotlin, điều kiện kiểm tra cũng có thể sử dụng phạm vi. Phạm vi cho phép chỉ định một tập hợp con của một nhóm lớn hơn, ví dụ, chúng ta chỉ quan tâm đến các số nguyên từ 1 đến 100 (tức là, một phạm vi các giá trị kiểu <code>Int</code>, hoặc <code>IntRange</code>). Có các lớp tương đương với <code>IntRange</code> cho các kiểu dữ liệu khác, như <code>CharRange</code> và <code>LongRange</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numberOfStudents = 50
if (numberOfStudents in 1..100) {
     println(numberOfStudents)
}</code></pre></div>
<div class="th-note"><code>=&gt; 50</code><br><b>Lưu ý:</b> Không có khoảng trắng xung quanh toán tử "phạm vi đến" (<code>1..100</code>)</div>
<p>Ta cũng có thể định nghĩa giá trị bước nhảy giữa các phần tử trong giới hạn của phạm vi. Ví dụ, trong <code>1..8</code>, nếu chúng ta định nghĩa kích thước bước là 2, phạm vi của chúng ta sẽ bao gồm các phần tử 1, 3, 5, 7.</p>
<p>Ví dụ:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>for (i in 1..8 step 2) print(i)</code></pre></div>
<div class="th-note"><code>=&gt; 1357</code></div>
<p><b>Câu lệnh when</b></p>
<p>Có một cách gọn gàng hơn để viết một loạt các câu lệnh <code>if/else</code> trong Kotlin, sử dụng câu lệnh <code>when</code>. Nó giống như câu lệnh <code>switch</code> trong các ngôn ngữ khác. Các điều kiện trong câu lệnh <code>when</code> cũng có thể sử dụng phạm vi.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>when (results) {
     0  -&gt; println("No results")
     in 1..39 -&gt; println("Got results!")
     else -&gt; println("That's a lot of results!")
}</code></pre></div>
<div class="th-note"><code>=&gt; That’s a lot of results!</code></div>
<p>Ngoài câu lệnh <code>when</code>, cũng có thể định nghĩa một biểu thức <code>when</code> cung cấp giá trị trả về.</p>
<p>Ví dụ:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val month = 1
val result = when (month) {
     1, 3, 5, 7, 8, 10, 12 -&gt; "31 days"
     4, 6, 9, 11 -&gt; "30 days"
     else -&gt; "28 or 29 days"
}</code></pre></div>
<div class="th-note"><code>=&gt; kết quả là "31 days"</code></div>
<p><b>Vòng lặp for</b></p>
<p>Kotlin hỗ trợ các vòng lặp <code>for</code>, <code>while</code>, <code>do-while</code>. Hãy xem xét các ví dụ của từng loại, bắt đầu với vòng lặp <code>for</code>.</p>
<p>Trong ví dụ dưới, chúng ta sử dụng vòng lặp <code>for</code> để lặp qua mảng và in các phần tử.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val pets = arrayOf("dog", "cat", "canary")
for (element in pets) {
     print(element + " ")
}</code></pre></div>
<div class="th-note"><code>=&gt; dog cat canary</code></div>
<p>Với cú pháp này, ta không cần định nghĩa một biến lặp và tăng nó cho mỗi lần lặp. Cũng có thể lặp qua các phần tử và chỉ số cùng một lúc.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>for ((index, element) in pets.withIndex()) {
     println("Item at $index is $element\\n")
}</code></pre></div>
<div class="th-note"><code>=&gt; Item at 0 is dog Item at 1 is cat Item at 2 is canary</code></div>
<p>Ta có thể chỉ định phạm vi của số hoặc ký tự, theo thứ tự bảng chữ cái, hoặc có thể định nghĩa kích thước bước, cũng có thể bước lùi bằng <code>downTo</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>for (i in 1..5) print(i)
// =&gt; 12345

for (i in 5 downTo 1) print(i)
// =&gt; 54321

for (i in 3..6 step 2) print(i)
// =&gt; 35

for (i in 'd'..'g') print (i)
// =&gt; defg</code></pre></div>
<p><b>Vòng lặp while</b></p>
<p>Như các ngôn ngữ khác, Kotlin có vòng lặp <code>while</code>, <code>do...while</code>, và các toán tử <code>++</code> và <code>--</code>. Hãy xem các ví dụ sau:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var bicycles = 0
while (bicycles &lt; 50) {
     bicycles++
}
println("$bicycles bicycles in the bicycle rack\\n")</code></pre></div>
<div class="th-note"><code>=&gt; 50 bicycles in the bicycle rack</code></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>do {
     bicycles--
} while (bicycles &gt; 50)
println("$bicycles bicycles in the bicycle rack\\n")</code></pre></div>
<div class="th-note"><code>=&gt; 49 bicycles in the bicycle rack</code></div>
<p><b>Vòng lặp repeat</b></p>
<p>Kotlin cung cấp thêm hàm bậc cao <code>repeat</code> cho phép lặp lại một khối mã bên trong dấu ngoặc nhọn của nó. Số trong dấu ngoặc đơn là số lần nó nên được lặp lại. Trong ví dụ sau, lệnh in được thực thi hai lần.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>repeat(2) {
     print("Hello!")
}</code></pre></div>
<div class="th-note"><code>=&gt; Hello!Hello!</code></div>`
    },
    {
      heading: "1.6. Danh sách và mảng",
      bodyHtml: `<p>Danh sách là một tập hợp có thứ tự với quyền truy cập vào các phần tử của nó thông qua các chỉ số—các số nguyên phản ánh vị trí của chúng. Các phần tử có thể xuất hiện nhiều lần trong một danh sách.</p>
<p>Một ví dụ về danh sách là một câu: nó là một nhóm các từ, thứ tự của chúng quan trọng, và chúng có thể lặp lại.</p>
<p><b>Danh sách bất biến sử dụng listOf()</b></p>
<p>Danh sách được tạo bằng <code>listOf()</code> không thể thay đổi (bất biến), không thêm bớt cũng như không thay đổi được giá trị của các phần tử. Ví dụ này khai báo một danh sách sử dụng <code>listOf()</code> và in nó ra.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val instruments = listOf("trumpet", "piano", "violin")
println(instruments)</code></pre></div>
<div class="th-note"><code>=&gt; [trumpet, piano, violin]</code></div>
<p><b>Danh sách có thể thay đổi sử dụng mutableListOf()</b></p>
<p>Chúng ta sẽ sử dụng <code>mutableListOf()</code> để tạo một danh sách có thể thay đổi. Trong ví dụ, phương thức <code>remove()</code> trả về <code>true</code> khi nó xóa thành công mục được truyền vào.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val myList = mutableListOf("trumpet", "piano", "violin")
myList.remove("violin")</code></pre></div>
<div class="th-note"><code>=&gt; kotlin.Boolean = true</code></div>
<p>Với danh sách được định nghĩa bằng <code>val</code>, ta không thể thay đổi danh sách mà biến tham chiếu đến, nhưng vẫn có thể thay đổi nội dung của danh sách.</p>
<p><b>Mảng</b></p>
<p>Mảng được sử dụng để tổ chức dữ liệu sao cho một tập hợp các giá trị liên quan có thể được sắp xếp hoặc tìm kiếm dễ dàng.</p>
<ul>
  <li>Mảng lưu trữ nhiều mục.</li>
  <li>Các phần tử mảng có thể được truy cập thông qua chỉ số của chúng.</li>
  <li>Các phần tử mảng có thể thay đổi.</li>
  <li>Kích thước mảng là cố định.</li>
</ul>
<p>Ví dụ về một mảng các chuỗi có thể được tạo bằng <code>arrayOf()</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val pets = arrayOf("dog", "cat", "canary")
println(java.util.Arrays.toString(pets))</code></pre></div>
<div class="th-note"><code>=&gt; [dog, cat, canary]</code></div>
<p>Với mảng được định nghĩa bằng <code>val</code>, không thể thay đổi mảng mà biến tham chiếu đến, nhưng vẫn có thể thay đổi nội dung của mảng.</p>
<p>Trong Kotlin, ta có thể khai báo mảng với hỗn hợp các kiểu, hoặc chỉ một kiểu cho tất cả các phần tử. Trong ví dụ thứ hai, mặc dù chúng ta định nghĩa một mảng chỉ chứa số nguyên bằng <code>intArrayOf()</code>. Có các hàm khởi tạo tương ứng cho mảng của các kiểu khác.</p>
<p>Mảng có thể chứa các kiểu khác nhau.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val mix = arrayOf("hats", 2)</code></pre></div>
<p>Mảng cũng có thể chỉ chứa một kiểu (số nguyên trong trường hợp này).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numbers = intArrayOf(1, 2, 3)</code></pre></div>
<p>Trong ví dụ này, chúng ta kết hợp hai mảng và sau đó in mảng kết quả.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val numbers = intArrayOf(1,2,3)
val numbers2 = intArrayOf(4,5,6)
val combined = numbers2 + numbers
println(Arrays.toString(combined))</code></pre></div>`
    },
    {
      heading: "1.7. An toàn null",
      bodyHtml: `<p>Một đặc điểm nổi bật của Kotlin là nỗ lực loại bỏ nguy cơ tham chiếu null trong mã nguồn. Tham chiếu null xảy ra khi mã nguồn cố gắng truy cập một biến không tham chiếu đến bất kỳ thứ gì (mang giá trị <code>null</code>), có thể làm dừng thực thi mã và gây ra <code>NullPointerException</code>.</p>
<p>Trong Kotlin, các biến mặc định không được mang giá trị null. Ta không thể khai báo một biến kiểu <code>Int</code> và gán <code>null</code> cho nó.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var numberOfBooks: Int = null</code></pre></div>
<div class="th-note"><code>=&gt; lỗi: Null cannot be a value of a non-null type 'Int'.</code></div>
<p>Hãy nói về biến có thể mang giá trị null so với biến không thể mang giá trị null. Các lỗi lập trình liên quan đến null đã gây ra vô số lỗi. Kotlin tìm cách giảm lỗi bằng cách giới thiệu các biến không thể mang giá trị null. Vì các biến không thể là null theo mặc định, nên ít có nguy cơ thực thi mã thất bại do <code>NullPointerException</code>. Trong ví dụ với dòng mã ở trên, không được trình biên dịch cho phép.</p>
<p>Toán tử gọi an toàn (<code>?</code>) đặt sau kiểu dữ liệu, chỉ ra rằng một biến có thể là null.</p>
<p>Ví dụ này sẽ khai báo một biến thuộc kiểu dữ liệu <code>Int?</code> có thể mang giá trị null.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var numberOfBooks: Int? = null</code></pre></div>
<p>Ta có thể kiểm tra giá trị null bằng toán tử <code>?</code>, giúp tránh phải viết nhiều câu lệnh <code>if/else</code>.</p>
<p>Ví dụ này sẽ kiểm tra xem biến <code>numberOfBooks</code> có phải là null hay không. Sau đó gọi phương thức để giảm giá trị biến đó.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var numberOfBooks = 6
if (numberOfBooks != null) {
     numberOfBooks = numberOfBooks.dec()
}</code></pre></div>
<p>Bây giờ hãy xem cách viết theo phong cách Kotlin, sử dụng toán tử gọi an toàn.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var numberOfBooks = 6
numberOfBooks = numberOfBooks?.dec()</code></pre></div>
<p>Mặc dù ví dụ đầu tiên được viết bằng Kotlin, nhưng nó giống cách kiểm tra null trong Java hoặc các ngôn ngữ khác. Nó vẫn là Kotlin, nhưng không phải là cách đặc trưng của Kotlin. Dòng mã cuối cùng trong ví dụ chỉ đơn giản nói "gọi <code>dec()</code> trên <code>numberOfBooks</code> nếu nó không phải là null."</p>
<p>Nếu chắc chắn một biến không phải là null, hãy sử dụng <code>!!</code> để ép biến thành kiểu không null. Sau đó, có thể gọi các phương thức/thuộc tính trên nó.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val len = s!!.length</code></pre></div>
<div class="th-note"><code>=&gt; Dòng mã này sẽ gây ra một NullPointerException nếu s là null.</code><br><b>Cảnh báo:</b> Vì <code>!!</code> sẽ gây ra một ngoại lệ, nó chỉ nên được sử dụng khi việc giữ giá trị null là bất thường.</div>
<p><b>Toán tử Elvis</b></p>
<p>Toán tử <code>?:</code> đôi khi được gọi là "toán tử Elvis," vì nó giống như một khuôn mặt cười nghiêng sang một bên với kiểu tóc pompadour, giống như cách Elvis Presley chải tóc.</p>
<p>Ví dụ này sẽ liên kết các kiểm tra null với toán tử <code>?:</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>numberOfBooks = numberOfBooks?.dec() ?: 0</code></pre></div>
<p>Ví dụ này được diễn giải như sau:</p>
<div class="th-def"><p>"Nếu <code>numberOfBooks</code> không phải là null, gọi hàm giảm và sử dụng nó; nếu không, sử dụng giá trị sau <code>?:</code>, tức là giá trị <code>0</code>."</p></div>
<p>Nếu <code>numberOfBooks</code> là null, việc đánh giá sẽ dừng lại, và phương thức <code>dec()</code> không được gọi. Kết hợp các kiểm tra null với toán tử Elvis giúp giảm chúng thành một dòng duy nhất, và tránh phải sử dụng câu lệnh <code>if/else</code> dài hơn.</p>`
    },
    {
      heading: "1.8. Bài tập",
      bodyHtml: `<details class="th-ex"><summary>Bài tập chương 1 (Android Development with Kotlin)</summary><div class="th-ex-body"><p>Bài tập chương 1: <code>https://developer.android.com/courses/pathways/android-development-with-kotlin-1</code></p></div></details>`
    }
  ],
  examTraps: [
    "Kotlin KHÔNG tự động chuyển đổi (implicit conversion) giữa các kiểu số — gán trực tiếp <code>val b: Byte = i</code> (với <code>i: Int</code>) sẽ báo lỗi <i>Initializer type mismatch</i>; phải gọi hàm ép kiểu tường minh như <code>i.toByte()</code>.",
    "Trong giáo trình gốc (mục 1.3), ví dụ <code>numberOfDogs = 3</code>, <code>numberOfCats = 2</code> in kết quả ghi nhầm là <code>I have 2 dogs and 3 cats</code>; thực tế khi chạy sẽ ra <code>I have 3 dogs and 2 cats</code>.",
    "Phân biệt <code>val</code> (chỉ gán tham chiếu một lần) với tính bất biến nội dung: <code>val myList = mutableListOf(...)</code> và <code>val pets = arrayOf(...)</code> vẫn cho phép sửa/xóa phần tử bên trong.",
    "Toán tử <code>!!</code> sẽ ném <code>NullPointerException</code> nếu biến đang mang giá trị <code>null</code>; ưu tiên dùng safe call <code>?.</code> kết hợp toán tử Elvis <code>?:</code>.",
    "Không đặt khoảng trắng quanh toán tử phạm vi <code>..</code> (viết <code>1..100</code>); vế trái của range luôn phải <code>&lt;=</code> vế phải (muốn đi lùi phải dùng <code>downTo</code>)."
  ]
});
