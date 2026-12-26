window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 3,
  title: "Lớp và đối tượng",
  slide: "Giáo trình · Ch.3",
  pages: "tr. 39–57",
  shortChapter: 2,
  quizChapter: 2,
  summary: "Lập trình hướng đối tượng trong Kotlin: định nghĩa lớp, hàm khởi tạo chính/phụ, khối init, thuộc tính và getter/setter tùy chỉnh; kế thừa đơn, giao diện (interface), từ khóa open/override/final, lớp trừu tượng (abstract class); hàm mở rộng (extension function); các lớp đặc biệt (data class, Pair/Triple và infix to, enum class, object/singleton, companion object); tổ chức mã nguồn (nhiều thực thể trong 1 file, package, visibility modifiers public/private/protected).",
  sections: [
    {
      heading: "3.1. Lớp",
      bodyHtml: `<div class="th-def"><p>Lớp là bản thiết kế cho các đối tượng. Mỗi lớp có thể chứa các thuộc tính và phương thức để thao tác trên đối tượng. Bạn có thể có các lớp khác nhau cho các loại đối tượng khác nhau.</p></div>
<p>Ví dụ, chúng ta có một lớp (hoặc bản thiết kế) cho một Ngôi nhà. Từ bản thiết kế, chúng ta có thể tạo các thực thể đối tượng Ngôi nhà thực tế. Mỗi thực thể đối tượng Ngôi nhà có tất cả các trường và phương thức được liệt kê trong định nghĩa của lớp.</p>
<p>Định nghĩa của một lớp được viết trong một tệp Kotlin.</p>
<p><b>Lớp Ngôi nhà</b></p>
<p>Dữ liệu</p>
<ul>
  <li>Màu sắc ngôi nhà (<code>String</code>)</li>
  <li>Số lượng cửa sổ (<code>Int</code>)</li>
  <li>Có đang rao bán (<code>Boolean</code>)</li>
</ul>
<p>Hành vi</p>
<ul>
  <li><code>updateColor()</code></li>
  <li><code>putOnSale()</code></li>
</ul>
<p>Lớp Ngôi nhà chứa bản thiết kế của những gì tạo nên một Ngôi nhà. Nó có các thuộc tính như màu sắc (là một <code>String</code>), số lượng cửa sổ (một <code>Int</code>), và liệu ngôi nhà có đang rao bán hay không (một <code>Boolean</code>).</p>
<p>Lớp Ngôi nhà cũng chứa các phương thức như cập nhật màu sắc ngôi nhà hoặc đặt ngôi nhà vào trạng thái rao bán.</p>
<p>Chúng ta sử dụng lớp để tạo các thực thể đối tượng của lớp. Ở bên phải là 3 thực thể đối tượng Ngôi nhà khác nhau có các thuộc tính khác nhau. Chúng có màu sắc khác nhau và một trong số đó thậm chí đang rao bán.</p>
<p><b>Định nghĩa và sử dụng lớp</b></p>
<p>Định nghĩa lớp</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class House {
     val color: String = "white"
     val numberOfWindows: Int = 2
     val isForSale: Boolean = false
     fun updateColor(newColor: String){...}
           ...
     }</code></pre></div>
<p>Tạo một thực thể đối tượng mới</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val myHouse = House()
println(myHouse)</code></pre></div>
<p>Hãy xem xét mã nguồn để định nghĩa và sử dụng một lớp. Để định nghĩa một lớp, sử dụng từ khóa <code>class</code> theo sau là tên của lớp, trong trường hợp này là <code>House</code>. Sau đó, sử dụng dấu ngoặc nhọn bao quanh phần thân của lớp. Bên trong định nghĩa lớp này, chúng ta thấy 3 thuộc tính và 1 hàm.</p>
<p>Sử dụng cú pháp ở bên phải để tạo một thực thể đối tượng mới của lớp <code>House</code>. Sử dụng tên lớp theo sau bởi dấu ngoặc đơn. Trong các ngôn ngữ khác, bạn có thể sử dụng từ khóa “new” để tạo các thực thể đối tượng mới, nhưng trong Kotlin không có từ khóa “new”. Đây là một lý do khác khiến Kotlin là một ngôn ngữ ngắn gọn hơn!</p>
<p><b>Hàm khởi tạo</b></p>
<p>Khi một hàm khởi tạo được định nghĩa trong khai báo lớp, nó có thể chứa:</p>
<ul>
  <li>Không có tham số
    <div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class A</code></pre></div>
  </li>
  <li>Có tham số
    <ul>
      <li>Không được đánh dấu bằng <code>var</code> hoặc <code>val</code> → bản sao chỉ tồn tại trong phạm vi của hàm khởi tạo.
        <div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class B(x: Int)</code></pre></div>
      </li>
      <li>Được đánh dấu bằng <code>var</code> hoặc <code>val</code> → bản sao tồn tại trong tất cả các thực thể của lớp.
        <div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class C(val y: Int)</code></pre></div>
      </li>
    </ul>
  </li>
</ul>
<p>Khai báo lớp bao gồm tên lớp, tiêu đề (chỉ định các tham số kiểu, hàm tạo chính, v.v.) và phần thân lớp, được bao quanh bởi dấu ngoặc nhọn. Cả tiêu đề và phần thân đều là tùy chọn; nếu lớp không có phần thân, dấu ngoặc nhọn có thể được bỏ qua, như trong ví dụ trên.</p>
<p>Một lớp trong Kotlin có thể có một hàm khởi tạo chính và một hoặc nhiều hàm khởi tạo phụ. Hàm khởi tạo chính là một phần của tiêu đề lớp: nó xuất hiện sau tên lớp (và các tham số kiểu tùy chọn).</p>
<p>Đây là các ví dụ khác nhau về cách bạn có thể định nghĩa các hàm khởi tạo với hoặc không có tham số.</p>
<p>Hàm khởi tạo cho lớp <code>A</code> không có tham số.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class A
val aa = A()</code></pre></div>
<p>Hàm khởi tạo cho lớp <code>B</code> có 1 tham số đầu vào: <code>x</code> là một <code>Int</code>. Vì tham số không được đánh dấu là <code>var</code> hoặc <code>val</code>, biến <code>x</code> không tồn tại ngoài phạm vi của hàm khởi tạo. Do đó, nếu chúng ta tạo một thực thể đối tượng có tên là <code>bb</code> và cố gắng gọi thuộc tính <code>x</code> trên nó, chúng ta sẽ nhận được lỗi biên dịch. Thuộc tính <code>x</code> không tồn tại trên đối tượng.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class B(x: Int)
val bb = B(12)
println(bb.x)</code></pre></div>
<div class="th-note"><code>=&gt; lỗi biên dịch tham chiếu không xác định</code></div>
<p>Trong trường hợp thứ ba, chúng ta có một hàm khởi tạo cho lớp <code>C</code> với 1 tham số đầu vào: một <code>val</code> có tên là <code>y</code>. Nếu bạn tạo một thực thể đối tượng có tên là <code>cc</code>, bạn có thể truy cập thuộc tính <code>y</code>, trong trường hợp này có giá trị là 42.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class C(val y: Int)
val cc = C(42)
println(cc.y)</code></pre></div>
<div class="th-note"><code>=&gt; 42</code></div>
<p>Tóm lại, bạn có thể định nghĩa các thuộc tính trực tiếp trong hàm tạo, sử dụng <code>var</code> hoặc <code>val</code> (như trong ví dụ thứ ba).</p>
<p><b>Các thực thể lớp có thể có giá trị mặc định.</b></p>
<ul>
  <li>Sử dụng giá trị mặc định để giảm số lượng hàm tạo cần thiết</li>
  <li>Các tham số mặc định có thể được kết hợp với các tham số bắt buộc</li>
  <li>Ngắn gọn hơn (không cần có nhiều phiên bản hàm tạo)</li>
</ul>
<p>Tương tự như cách chúng ta đã học về các tham số mặc định trong hàm ở Bài 2, chúng ta có thể có các tham số mặc định cho các hàm tạo.</p>
<p>Điều đó có nghĩa là các tham số có thể có giá trị mặc định và không cần được chỉ định khi đối tượng được khởi tạo. Nếu không cung cấp giá trị mặc định, thì tham số là bắt buộc trong hàm tạo. Bạn có thể kết hợp các tham số mặc định và bắt buộc trong một hàm tạo.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Box(val length: Int, val width:Int = 20, val height:Int = 40)
val box1 = Box(100, 20, 40)
val box2 = Box(length = 100)
val box3 = Box(length = 100, width = 20, height = 40)</code></pre></div>
<p>Đối với khai báo lớp <code>Box</code> này, <code>width</code> và <code>height</code> có giá trị mặc định. Không có giá trị mặc định được cung cấp cho <code>length</code>, vì vậy việc chỉ định <code>length</code> là bắt buộc khi tạo một đối tượng <code>Box</code> mới. Vì ba tham số này được đánh dấu bằng <code>val</code>, chúng ta biết đây là các biến thành viên của lớp <code>Box</code>.</p>
<p>Dưới khai báo lớp, chúng ta có ba ví dụ về cách bạn sẽ tạo các đối tượng <code>Box</code> mới. Mặc dù chúng chỉ định các đối số hàm tạo theo các cách khác nhau, ba đối tượng <code>Box</code> này là tương đương.</p>
<p><b>Hàm khởi tạo chính</b></p>
<p>Đối với tất cả các ví dụ chúng ta đã thấy cho đến nay, hàm khởi tạo nằm trong tiêu đề lớp. Đây được gọi là hàm khởi tạo chính.</p>
<p>Cú pháp này làm cho Kotlin ngắn gọn hơn khi định nghĩa các lớp.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Circle(i: Int) {
     init {
           ...
     }
}

class Circle {
     constructor(i: Int) {
     ...
     }
}</code></pre></div>
<p>Về mặt kỹ thuật, đoạn mã đầu tiên tương đương với đoạn thứ hai (dài dòng hơn). Đoạn mã thứ hai trông giống như cách bạn sẽ định nghĩa một lớp trong một ngôn ngữ khác, nơi hàm tạo được định nghĩa rõ ràng một mình.</p>
<p>Nhưng trong Kotlin, hãy viết theo đoạn mã đầu tiên. Bạn có để ý đến khối <code>init</code>? Hãy xem xét điều đó.</p>
<p>Trong Kotlin, bạn không thể đặt bất kỳ mã nào bên trong hàm khởi tạo chính, vì vậy hãy đặt đoạn mã khởi tạo trong một khối <code>init</code> - còn được gọi là khối khởi tạo. Bạn có thể có nhiều hơn 1 khối <code>init</code> trong định nghĩa lớp. Các khối này chỉ được thực thi theo thứ tự xuất hiện trong mã. Các khối <code>init</code> này thực chất trở thành phần thân của hàm tạo chính.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Square(val side: Int) {
     init {
           println(side * 2)
     }
}

val s = Square(10)</code></pre></div>
<div class="th-note"><code>=&gt; 20</code></div>
<p>Trong ví dụ này, chúng ta có một lớp <code>Square</code> nơi hàm khởi tạo chính có 1 tham số đầu vào: độ dài cạnh là một số nguyên kiểu <code>Int</code>. Chúng ta muốn thực hiện một số công việc trong hàm tạo của lớp <code>Square</code>, vì vậy chúng ta thiết lập một khối <code>init</code>. Bên trong nó, chúng ta có một câu lệnh <code>println</code>.</p>
<p>Sau khi định nghĩa lớp, chúng ta tạo một thực thể đối tượng <code>Square</code> mới với cạnh là 10. Ngay khi nó được khởi tạo, khối <code>init</code> được thực thi và câu lệnh <code>println</code> sẽ in giá trị 20 ra màn hình.</p>
<p>Điều gì xảy ra nếu chúng ta cần nhiều hàm khởi tạo? Ngoài hàm khởi tạo chính, một lớp có thể có một hoặc nhiều hàm khởi tạo phụ. Sử dụng từ khóa <code>constructor</code> để khai báo chúng.</p>
<p>Một hàm khởi tạo phụ phải gọi hàm khởi tạo chính bằng từ khóa <code>this</code>. Hoặc nó phải gọi một hàm khởi tạo phụ khác mà hàm đó có lời gọi hàm khởi tạo chính.</p>
<div class="th-note"><b>Cảnh báo:</b> Việc sử dụng nhiều hàm tạo dẫn đến nhiều đường dẫn mã và các vấn đề với việc kiểm thử. Trước khi viết một hàm tạo phụ, hãy xem xét liệu một hàm khởi tạo khác có hoạt động thay thế hay không, để giữ định nghĩa lớp gọn gàng.</div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Circle(val radius:Double) {
     constructor(name:String) : this(1.0)
     constructor(diameter:Int) : this(diameter / 2.0) {
           println("in diameter constructor")
     }
     init {
           println("Area: \${Math.PI * radius * radius}")
     }
}

val c = Circle(3)</code></pre></div>
<p>Trong lớp <code>Circle</code>, chúng ta có một hàm khởi tạo chính (nhận giá trị bán kính kiểu <code>Double</code> làm đầu vào) và 2 hàm khởi tạo phụ.</p>
<p>Để định nghĩa một hàm khởi tạo phụ, bắt đầu với từ khóa <code>constructor</code> theo sau bởi các tham số, một dấu hai chấm, và một lời gọi đến hàm khởi tạo mặc định với <code>this</code> (nhận bán kính làm đầu vào). Đối với các lớp có nhiều hàm tạo như thế này, khối <code>init</code> chạy trước bất kỳ mã nào trong hàm tạo phụ. Do đó, câu lệnh <code>println</code> sẽ được thực thi trước bất kỳ mã nào trong các hàm tạo phụ.</p>
<p><b>Thuộc tính</b></p>
<p>Định nghĩa các thuộc tính trong một lớp bằng <code>val</code> hoặc <code>var</code>, như bạn đã học trước đó. Truy cập các thuộc tính này bằng cách sử dụng tên đối tượng theo sau bởi “.” và tên thuộc tính. Nếu thuộc tính được khai báo là <code>var</code>, thì bạn cũng có thể thiết lập thuộc tính bằng ký pháp chấm. Bạn không thể sửa đổi thuộc tính của một đối tượng nếu nó được khai báo là <code>val</code>. Bạn sẽ nhận được lỗi rằng <code>val</code> không thể được gán lại.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Person(var name: String)
fun main() {
     val person = Person("Alex")
     println(person.name)   // Truy cập với .&lt;tên thuộc tính&gt;
     person.name = "Joey"   // Thiết lập với .&lt;tên thuộc tính&gt;
     println(person.name)
}</code></pre></div>
<p>Trong ví dụ này, chúng ta tạo một lớp <code>Person</code> với một thuộc tính <code>name</code>. Trong hàm <code>main</code>, tạo một thực thể đối tượng <code>Person</code>. Sau đó truy cập và thiết lập thuộc tính <code>name</code> của nó bằng ký pháp chấm. Vì <code>name</code> là một <code>var</code>, chúng ta có thể thay đổi thuộc tính <code>name</code> bằng setter. Nếu nó được khai báo với <code>val</code> trong hàm tạo của lớp <code>Person</code>, chúng ta sẽ không thể thay đổi nó.</p>
<p>Nếu bạn không muốn hành vi get/set mặc định cho một thuộc tính, thì bạn có thể tùy chỉnh getter hoặc setter của riêng bạn cho một thuộc tính. Một lần nữa, bạn chỉ có thể ghi đè <code>set()</code> nếu thuộc tính được định nghĩa là <code>var</code>.</p>
<p>Đây là định dạng chung để khai báo một thuộc tính có thể thay đổi trong một lớp. Khai báo nó với <code>var</code> và sau đó là tên thuộc tính. Sử dụng dấu hai chấm theo sau bởi kiểu dữ liệu. Sau đó, đặt nó bằng một giá trị ban đầu (có thể là một biểu thức). Sau đó, bạn có thể tùy chọn ghi đè hàm <code>get()</code> hoặc <code>set()</code> cho thuộc tính.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Person(val firstName: String, val lastName:String) {
     val fullName:String
     get() {
          return "$firstName $lastName"
     }
}
val person = Person("John", "Doe")
println(person.fullName)</code></pre></div>
<div class="th-note"><code>=&gt; John Doe</code></div>
<p>Hãy xem xét một ví dụ trong lớp <code>Person</code>. Định nghĩa một biến có tên là <code>fullName</code>, với một hàm getter tùy chỉnh kết hợp tên và họ thành một <code>String</code> duy nhất. Bạn có thể truy cập <code>fullName</code> như một thuộc tính (sử dụng <code>person.fullName</code> trong ví dụ), và hàm <code>get()</code> được thực thi ngay lập tức.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var fullName:String = ""
get() = "$firstName $lastName"
set(value) {
     val components = value.split(" ")
     firstName = components[0]
     lastName = components[1]
     field = value
}
person.fullName = "Jane Smith"</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Ở ví dụ getter phía trên, <code>firstName</code> và <code>lastName</code> được khai báo là <code>val</code> nên không thể gán lại bên trong <code>set(value)</code>; muốn đoạn setter này biên dịch được cần đổi chúng thành <code>var</code> (và đặt thuộc tính <code>fullName</code> bên trong thân lớp <code>Person</code>).</div>
<p>Đối với thuộc tính đó, bạn cũng có thể định nghĩa một hàm setter tùy chỉnh nhận một chuỗi duy nhất và chia nó thành các thành phần tên và họ. Bạn có thể thiết lập <code>fullName</code> như một thuộc tính, sử dụng <code>person.fullName = &lt;tên mới&gt;</code>, là “Jane Smith” trong ví dụ. Hàm <code>set()</code> cơ bản sẽ được gọi.</p>
<p><b>Hàm thành viên</b></p>
<p>Ngoài các hàm tạo và thuộc tính, các lớp cũng có thể có các hàm thành viên. Khai báo các hàm theo các quy tắc chúng ta đã thảo luận trong “Các hàm” ở Bài 2.</p>
<ul>
  <li>Sử dụng từ khóa <code>fun</code></li>
  <li>Có thể có các tham số mặc định hoặc bắt buộc</li>
  <li>Chỉ định kiểu trả về (nếu không phải là <code>Unit</code>)</li>
</ul>`
    },
    {
      heading: "3.2. Kế thừa",
      bodyHtml: `<p>Các lớp rất hữu ích, và bạn có thể nhận được nhiều lợi ích hơn từ chúng bằng cách kế thừa các thuộc tính và hành vi từ các lớp khác. Hãy nói về kế thừa trong Kotlin ở bài tiếp theo.</p>
<p>Kotlin có cấu trúc kế thừa chỉ từ một lớp cha duy nhất. Lớp con kế thừa tất cả các thuộc tính và phương thức của lớp cha bao gồm cả những thuộc tính và phương thức mà lớp cha được kế thừa.</p>
<p>Nếu không muốn bị giới hạn bởi việc kế thừa từ một lớp, ta có thể định nghĩa thêm các giao diện (interface) khi mà có thể thực hiện bất kỳ giao diện nào nếu cần.</p>
<p><b>Các giao diện</b></p>
<p>Cung cấp các thuộc tính và phương thức mà các lớp thực hiện cần phải tuân theo. Giao diện chứa định nghĩa các phương thức và tên các thuộc tính, hoặc cũng có thể được kế thừa từ thuộc tính khác.</p>
<p>Cú pháp khai báo giao diện:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>interface Tên_giao_diện {
     // Thân giao diện
}</code></pre></div>
<p>Ví dụ về khai báo và thực hiện giao diện:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>interface Shape {
     fun computeArea() : Double
}
class Circle(val radius:Double) : Shape {
     override fun computeArea() = Math.PI * radius * radius
}

val c = Circle(3.0)
println(c.computeArea())</code></pre></div>
<div class="th-note"><code>=&gt; 28.274333882308138</code></div>
<p>Trong ví dụ này, ta định nghĩa một giao diện tên là <code>Shape</code> với nội dung khai báo phương thức <code>computeArea()</code>, phương thức này không nhận tham số và trả về giá trị kiểu <code>Double</code>. Bất kỳ lớp nào thực hiện giao diện này đều phải viết chồng để định nghĩa nội dung cụ thể của phương thức <code>computeArea()</code> cho lớp đó. Lớp <code>Circle</code> thực hiện giao diện <code>Shape</code> và viết chồng phương thức <code>computeArea()</code> để tính diện tích hình tròn.</p>
<p>Bên dưới, một thực thể của lớp <code>Circle</code> được khởi tạo, gọi phương thức <code>computeArea()</code> để tính và in ra diện tích.</p>
<p><b>Mở rộng các lớp</b></p>
<p>Để mở rộng tính năng cho một lớp, có thể thực hiện các phương án sau:</p>
<ul>
  <li>Tạo một lớp mới kế thừa từ lớp hiện tại.</li>
  <li>Thêm chức năng cho một lớp mà không cần tạo lớp mới (các hàm mở rộng).</li>
</ul>
<p><b>Tạo lớp con mới</b></p>
<p>Các lớp trong Kotlin mặc định là lớp cuối, không được kế thừa. Để một lớp có thể được kế thừa, thì cần sử dụng từ khóa <code>open</code> khi khai báo lớp đó. Đối với các phương thức và thuộc tính cũng tương tự như vậy. Các phương thức và thuộc tính được viết chồng sử dụng từ khóa <code>override</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Định nghĩa lớp A
class A
// Định nghĩa lớp B kế thừa lớp A
class B: A()</code></pre></div>
<div class="th-note"><code>=&gt; Kotlin: This type is final, so it cannot be extended.</code></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Định nghĩa lớp C
open class C
// Định nghĩa lớp D kế thừa lớp C
class D: C()</code></pre></div>
<p>Bởi vì lớp cha cần phải có một trong các hàm khởi tạo được sử dụng, ngay cả khi hàm khởi tạo không có tham số, do đó ta có thể dễ dàng phân biệt đâu là lớp cha và đâu là giao diện qua việc có hoặc không có cặp dấu đóng mở ngoặc.</p>
<p><b>Viết chồng</b></p>
<p>Các thuộc tính và phương thức cần viết chồng phải có từ khóa <code>open</code> khi khai báo. Từ khóa <code>override</code> được sử dụng để viết chồng một thuộc tính và phương thức ở lớp con. Một thuộc tính hoặc phương thức được khai báo bằng từ khóa <code>override</code> thì cũng có thể được viết chồng, trừ khi chúng được đánh dấu bởi từ khóa <code>final</code>.</p>
<p><b>Các lớp trừu tượng</b></p>
<p>Lớp trừu tượng được khai báo bởi từ khóa <code>abstract</code>, các lớp này không được sử dụng để khởi tạo các đối tượng mà được sử dụng làm lớp cơ sở cho các lớp con.</p>
<p>Lớp trừu tượng hoạt động tương tự như giao diện với việc thêm khả năng lưu trữ thông tin, nghĩa là ta có thể khởi tạo giá trị cho các thuộc tính hoặc định nghĩa nội dung của các phương thức.</p>
<p>Các thuộc tính và phương thức được khai báo bởi từ khóa <code>abstract</code> thì bắt buộc phải được viết chồng. Lớp trừu tượng cũng có thể bao gồm cả các thuộc tính và phương thức không có từ khóa <code>abstract</code>, không nhất thiết phải viết chồng ở các lớp con.</p>
<p>Ví dụ về lớp trừu tượng:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>abstract class Food {
     abstract val kcal : Int
     abstract val name : String
     fun consume() = println("I'm eating \${name}")
}
class Pizza() : Food() {
     override val kcal = 600
     override val name = "Pizza"
}
fun main() {
     Pizza().consume()    // "I'm eating Pizza"
}</code></pre></div>
<p>Lớp trừu tượng chia sẻ một vài điểm chung với giao diện khi chúng đều không được sử dụng trực tiếp và có các phương thức và thuộc tính cần phải viết chồng ở lớp con. Lớp trừu tượng khác với giao diện ở chỗ nó có thể có các thuộc tính hoặc phương thức được định nghĩa một cách đầy đủ và được kế thừa ở lớp con. Trong ví dụ trên, lớp <code>Pizza</code> kế thừa phương thức <code>consume()</code> từ lớp trừu tượng <code>Food</code>, nó không phải định nghĩa lại phương thức này nhưng phải viết chồng thuộc tính <code>kcal</code> và <code>name</code>.</p>`
    },
    {
      heading: "3.3. Các hàm mở rộng",
      bodyHtml: `<p>Hàm mở rộng trong Kotlin là một tính năng mạnh mẽ cho phép "mở rộng" các lớp hiện có bằng cách thêm các hàm mới mà không cần sửa đổi mã nguồn của lớp gốc. Điều này giúp code trở nên sạch sẽ, dễ đọc hơn và hỗ trợ lập trình hướng đối tượng mà không làm thay đổi cấu trúc lớp ban đầu.</p>
<p>Cú pháp định nghĩa hàm mở rộng:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun ClassName.functionName(params) {
     // Thân hàm
}</code></pre></div>
<ul>
  <li>Khi sử dụng hàm mở rộng, cách gọi chúng giống hệt như gọi một phương thức thành viên của lớp gốc. Ví dụ, nếu bạn mở rộng lớp <code>String</code> với hàm <code>fun String.isEmail(): Boolean ...</code> , thì bạn có thể gọi <code>myString.isEmail()</code> – trông như thể lớp <code>String</code> (do Kotlin cung cấp) đã có sẵn hàm này từ đầu. Đây là thiết kế của Kotlin để làm cho code dễ đọc và tự nhiên hơn. Tuy nhiên, đây chỉ là "ảo giác" cú pháp; hàm mở rộng thực chất là các hàm tĩnh (static functions) được biên dịch dưới dạng gọi tĩnh, không phải là phần của lớp gốc.</li>
  <li>Hàm mở rộng không thay đổi bất kỳ thứ gì trong lớp gốc. Chúng chỉ thêm chức năng mới ở mức biên dịch, và mã bytecode của lớp gốc vẫn giữ nguyên. Ví dụ, nếu bạn mở rộng lớp <code>List&lt;Int&gt;</code> với hàm <code>fun List&lt;Int&gt;.sumEven(): Int ...</code> , lớp <code>List</code> không bị chỉnh sửa; hàm này chỉ tồn tại trong scope của file hoặc module nơi bạn định nghĩa nó.</li>
  <li>Hàm mở rộng không phải là thành viên thực sự của lớp, nên chúng không thể truy cập các thành viên <code>private</code> hoặc <code>protected</code> của lớp đó. Ví dụ, nếu lớp <code>Person</code> có biến private <code>private val secret: String</code>, thì hàm mở rộng <code>fun Person.revealSecret() println(secret)</code> sẽ báo lỗi biên dịch vì không thấy <code>secret</code>.</li>
</ul>
<div class="th-note"><b>Lưu ý đính chính:</b> Trong giáo trình gốc, cú pháp <code>fun Person.revealSecret() println(secret)</code> bị thiếu cặp ngoặc nhọn <code>{ ... }</code> hoặc dấu <code>=</code>; cú pháp đúng là <code>fun Person.revealSecret() { println(secret) }</code> (hoặc <code>= println(secret)</code>), và vẫn sẽ báo lỗi biên dịch vì không truy cập được thuộc tính <code>private val secret</code>.</div>
<p><b>Lý do sử dụng các hàm mở rộng:</b></p>
<ul>
  <li>Trong Kotlin, nhiều lớp (đặc biệt là các lớp trong thư viện chuẩn hoặc thư viện bên thứ ba) được đánh dấu là <code>final</code>, nghĩa là chúng không thể được kế thừa để mở rộng chức năng. Hàm mở rộng cung cấp một cách để thêm các phương thức mới mà không cần kế thừa.</li>
  <li>Khi sử dụng các thư viện bên thứ ba hoặc các lớp từ Java/Kotlin Standard Library (như <code>List</code>, <code>String</code>, hoặc các lớp từ Android SDK), bạn không có quyền sửa đổi mã nguồn của chúng. Hàm mở rộng cho phép bạn thêm các phương thức tùy chỉnh mà không cần tạo lớp bao bọc (wrapper) hoặc kế thừa.</li>
  <li>Khi bạn sở hữu một lớp, bạn có thể muốn giữ API cốt lõi (các phương thức chính) sạch sẽ và tập trung vào chức năng chính của lớp, trong khi các phương thức hỗ trợ (helper methods) có thể được định nghĩa bên ngoài dưới dạng hàm mở rộng.</li>
</ul>
<p>Ví dụ định nghĩa hàm mở rộng:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun Int.isOdd(): Boolean { return this % 2 == 1 }

\\\\ Call isOdd() on an Int
3.isOdd()</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc dùng nhầm hai dấu gạch chéo ngược <code>\\</code> cho dòng chú thích; cú pháp chú thích một dòng trong Kotlin là <code>// Call isOdd() on an Int</code>.</div>`
    },
    {
      heading: "3.4. Các lớp đặc biệt",
      bodyHtml: `<p><b>Lớp dữ liệu (data class)</b></p>
<p>Data class trong Kotlin là một loại lớp đặc biệt được thiết kế để lưu trữ dữ liệu một cách đơn giản và hiệu quả. Chúng được tối ưu hóa để giảm bớt mã lệnh (boilerplate code) mà lập trình viên phải viết, nhờ vào các phương thức tự động sinh ra bởi Kotlin.</p>
<ul>
  <li>Data class được tạo ra với mục đích chính là lưu trữ dữ liệu, tương tự như các lớp POJO (Plain Old Java Object) trong Java, nhưng với cú pháp ngắn gọn hơn và nhiều tính năng tích hợp. Chúng được sử dụng để đại diện cho các thực thể dữ liệu (như <code>User</code>, <code>Product</code>, v.v.) mà không cần chứa nhiều logic phức tạp.</li>
  <li>Để khai báo một data class, bạn cần thêm từ khóa <code>data</code> trước từ khóa <code>class</code>. Từ khóa này báo cho trình biên dịch Kotlin biết rằng lớp này là một data class, từ đó tự động sinh ra các phương thức đặc biệt (như <code>toString()</code>, <code>equals()</code>, <code>hashCode()</code>, v.v.).</li>
  <li>Khi bạn khai báo một data class, Kotlin tự động tạo các getter cho tất cả các thuộc tính (<code>val</code> hoặc <code>var</code>) và setter cho các thuộc tính có thể thay đổi (<code>var</code>) trong constructor chính. Điều này giúp truy cập và sửa đổi dữ liệu một cách dễ dàng.</li>
  <li>Data class tự động cung cấp các phương thức tiện ích sau:
    <ul>
      <li><code>toString()</code>: Trả về một chuỗi đại diện cho đối tượng, hiển thị tất cả các thuộc tính trong constructor chính.</li>
      <li><code>equals()</code>: So sánh hai đối tượng dựa trên giá trị của các thuộc tính trong constructor chính.</li>
      <li><code>hashCode()</code>: Tạo mã băm (hash code) dựa trên các thuộc tính trong constructor chính, đảm bảo tính nhất quán với <code>equals()</code> để sử dụng trong các tập hợp như <code>HashMap</code> hoặc <code>HashSet</code>.</li>
      <li><code>copy()</code>: Tạo một bản sao của đối tượng với khả năng thay đổi một số thuộc tính.</li>
      <li>Destructuring operators (Toán tử phân rã): Cho phép phân rã đối tượng thành các biến riêng lẻ.</li>
    </ul>
  </li>
</ul>
<p>Cú pháp định nghĩa lớp dữ liệu:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>data class &lt;Tên_Lớp&gt;( // Danh sách thuộc tính )</code></pre></div>
<p>Ví dụ định nghĩa lớp dữ liệu:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Định nghĩa lớp
data class Player(val name: String, val score: Int)

// Sử dụng lớp
val firstPlayer = Player("Lauren", 10)
println(firstPlayer)
// =&gt; Player(name=Lauren, score=10)
// Phân rã thành các biến riêng lẻ
val (name, score) = firstPlayer</code></pre></div>
<p><b>Lớp Pair và lớp Triple</b></p>
<p><code>Pair</code> và <code>Triple</code> là các lớp đã được định nghĩa trước cho phép lưu 2 hoặc 3 thành phần dữ liệu trong một đối tượng. Để truy nhập vào các thành phần này, ta sử dụng thuộc tính <code>.first</code>, <code>.second</code> và <code>.third</code>. Tuy nhiên các lớp dữ liệu tự định nghĩa sẽ là lựa chọn tốt hơn khi nó chứa các tên có ý nghĩa hơn.</p>
<p>Ví dụ:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val bookAuthor = Pair("Harry Potter", "J.K. Rowling")
println(bookAuthor)</code></pre></div>
<div class="th-note"><code>=&gt; (Harry Potter, J.K. Rowling)</code></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val bookAuthorYear = Triple("Harry Potter", "J.K. Rowling", 1997)
println(bookAuthorYear)
println(bookAuthorYear.third)</code></pre></div>
<div class="th-note"><code>=&gt; (Harry Potter, J.K. Rowling, 1997)</code><br><code>1997</code></div>
<div class="th-note"><b>Chú ý:</b> Các thuộc tính <code>first</code>, <code>second</code>, và <code>third</code> có thể có các kiểu dữ liệu khác nhau, như trong ví dụ <code>bookAuthorYear</code>.</div>
<p>Lớp <code>Pair</code> có một hàm đặc biệt là hàm <code>to</code> cho phép ghép 2 đối tượng với nhau, đây là hàm <code>infix</code>, có thể lược bỏ dấu ngoặc và dấu chấm khi gọi hàm.</p>
<p>Ví dụ:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val bookAuth1 = "Harry Potter".to("J. K. Rowling")
val bookAuth2 = "Harry Potter" to "J. K. Rowling"</code></pre></div>
<div class="th-note"><code>=&gt; bookAuth1 and bookAuth2 are Pair (Harry Potter, J. K. Rowling)</code></div>
<p>Và cũng được sử dụng trong các dữ liệu tập hợp như <code>Map</code> và <code>HashMap</code>. Ví dụ:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val map = mapOf(1 to "x", 2 to "y", 3 to "zz")</code></pre></div>
<div class="th-note"><code>=&gt; map of Int to String 1=x, 2=y, 3=zz</code></div>
<p><b>Lớp enum</b></p>
<p>Lớp enum (<code>enum class</code>) trong Kotlin là một loại lớp đặc biệt được sử dụng để định nghĩa một tập hợp các giá trị hằng số (constants). Chúng rất hữu ích khi bạn muốn giới hạn một biến hoặc đối tượng chỉ nhận một trong số các giá trị được xác định trước.</p>
<ul>
  <li>Lớp enum được dùng để biểu diễn một tập hợp hữu hạn các giá trị cố định, gọi là các hằng số enum (enum constants). Mỗi hằng số là một instance của lớp enum và được đảm bảo chỉ thuộc tập hợp các giá trị đã định nghĩa. Điều này rất hữu ích khi bạn muốn mô hình hóa các lựa chọn cố định, như trạng thái, ngày trong tuần, hoặc các loại cụ thể.</li>
  <li>Trong Kotlin, các hằng số của lớp enum (như <code>MONDAY</code>, <code>TUESDAY</code> trong ví dụ trên) không tự động ánh xạ trực tiếp đến một giá trị nguyên thủy cụ thể (như số nguyên hoặc chuỗi) mà bạn có thể thấy ngay lập tức. Thay vào đó, chúng là các đối tượng (instances) của lớp enum, và giá trị của chúng được xử lý nội bộ bởi Kotlin.</li>
  <li>Để khai báo một lớp enum trong Kotlin, bạn sử dụng từ khóa <code>enum</code> trước từ khóa <code>class</code>, theo sau là tên lớp và danh sách các hằng số. Cú pháp này báo cho trình biên dịch rằng đây là một lớp enum, từ đó cung cấp các tính năng đặc biệt như khả năng liệt kê các hằng số hoặc sử dụng chúng trong các biểu thức <code>when</code>.</li>
</ul>
<p>Cú pháp định nghĩa lớp enum:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>enum class EnumClass {NAME_1, NAME_2, ..., NAME_n}</code></pre></div>
<p>Truy nhập theo cú pháp <code>EnumClass.&lt;ConstantName&gt;</code></p>
<p>Ví dụ về lớp enum:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>enum class Color(val r: Int, val g: Int, val b: Int) {
    RED(255, 0, 0), GREEN(0, 255, 0), BLUE(0, 0, 255)
}

println("" + Color.RED.r + " " + Color.RED.g + " " + Color.RED.b)</code></pre></div>
<div class="th-note"><code>=&gt; 255 0 0</code></div>
<p><b>Object/singleton</b></p>
<p>Trong Kotlin, <code>object</code> là một cách đặc biệt để định nghĩa một lớp với một instance duy nhất (singleton), đảm bảo rằng chỉ có một đối tượng của lớp đó tồn tại trong suốt vòng đời của ứng dụng. Đây là một cách tích hợp để triển khai mẫu thiết kế Singleton (Singleton Pattern) mà không cần viết mã phức tạp như trong Java.</p>
<ul>
  <li>Trong một số trường hợp, bạn muốn đảm bảo rằng chỉ có một instance duy nhất của một lớp được tạo ra trong ứng dụng, ví dụ như để quản lý cấu hình toàn cục, kết nối cơ sở dữ liệu, hoặc các tài nguyên dùng chung. <code>Object</code> trong Kotlin tự động đảm bảo rằng chỉ có một instance được tạo và cung cấp điểm truy cập toàn cục cho instance này.</li>
  <li>Để khai báo một singleton trong Kotlin, bạn sử dụng từ khóa <code>object</code> thay vì <code>class</code>. Điều này báo cho trình biên dịch rằng đây là một đối tượng singleton, và Kotlin sẽ tự động tạo một instance duy nhất của đối tượng này khi nó được truy cập lần đầu tiên.</li>
  <li>Vì <code>object</code> là một singleton, bạn truy cập các thuộc tính và phương thức của nó trực tiếp thông qua tên của đối tượng, tương tự như cách truy cập các thành viên tĩnh (static) trong Java. Không cần tạo instance, vì instance duy nhất đã được Kotlin quản lý.</li>
</ul>
<p>Ví dụ về object/singleton:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>object Calculator {
     fun add(n1: Int, n2: Int): Int {
           return n1 + n2
     }
}

println(Calculator.add(2,4))</code></pre></div>
<div class="th-note"><code>=&gt; 6</code></div>
<p><b>Companion objects</b></p>
<p>Companion object trong Kotlin là một đối tượng đặc biệt được liên kết với một lớp, cho phép tất cả các instance của lớp đó chia sẻ một tập hợp các biến hoặc hàm duy nhất. Nó tương tự như các thành viên tĩnh (static) trong Java, nhưng được triển khai theo cách hướng đối tượng hơn.</p>
<ul>
  <li>Companion object là một singleton được liên kết với một lớp, chứa các biến và hàm mà tất cả các instance của lớp đó có thể truy cập. Nó được sử dụng để lưu trữ các thuộc tính hoặc hành vi chung, không phụ thuộc vào từng instance cụ thể của lớp. Điều này rất hữu ích cho các trường hợp như hằng số, hàm tiện ích, hoặc factory methods.</li>
  <li>Để khai báo một companion object, bạn sử dụng từ khóa <code>companion</code> bên trong khối <code>object</code> trong một lớp. Từ khóa này báo cho Kotlin rằng đây là một đối tượng đặc biệt liên kết với lớp, và các thành viên của nó có thể được truy cập thông qua tên lớp mà không cần tạo instance.</li>
  <li>Các thành viên của companion object được truy cập trực tiếp thông qua tên lớp, tương tự như cách truy cập các thành viên tĩnh trong Java. Bạn không cần tạo instance của lớp để sử dụng các thuộc tính hoặc hàm trong companion object.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class PhysicsSystem {
     companion object WorldConstants {
           val gravity = 9.8
           val unit = "metric"
           fun computeForce(mass: Double, accel: Double): Double {
                return mass * accel
           }
     }
}
println(PhysicsSystem.WorldConstants.gravity)
println(PhysicsSystem.WorldConstants.computeForce(10.0, 10.0))</code></pre></div>
<div class="th-note"><code>=&gt; 9.8</code><br><code>100.0</code></div>`
    },
    {
      heading: "3.5. Tổ chức mã nguồn",
      bodyHtml: `<p><b>Một file, nhiều thực thể</b></p>
<p>Trong nhiều ngôn ngữ lập trình như Java, có một quy ước phổ biến là mỗi tệp chỉ nên chứa một class hoặc interface công khai (public). Điều này xuất phát từ việc Java yêu cầu tên tệp phải khớp với tên của class/interface công khai duy nhất trong tệp đó. Tuy nhiên, Kotlin không áp đặt quy ước này, mang lại sự linh hoạt hơn trong cách tổ chức mã nguồn.</p>
<p>Kotlin khuyến khích lập trình viên nhóm các class, interface, hoặc các cấu trúc liên quan về mặt chức năng hoặc ngữ nghĩa vào cùng một tệp, thay vì tách chúng ra thành nhiều tệp riêng lẻ. Điều này giúp mã nguồn dễ đọc, dễ bảo trì và phản ánh tốt hơn mối quan hệ giữa các thành phần.</p>
<p>Mặc dù Kotlin cho phép đặt nhiều thực thể trong cùng một tệp, chúng ta cần cẩn thận để tránh làm cho tệp trở nên quá dài hoặc lộn xộn, vì điều này có thể gây khó khăn cho việc đọc và bảo trì mã.</p>
<p><b>Các gói</b></p>
<p>Trong Kotlin, việc tổ chức mã nguồn là rất quan trọng để đảm bảo dự án dễ đọc, dễ bảo trì và có cấu trúc rõ ràng, đặc biệt khi dự án lớn lên với nhiều tệp và module. Kotlin cung cấp một số phương tiện tổ chức mã nguồn, bao gồm: các gói (packages), tệp, hàm và biến cấp cao, object và companion object, modules.</p>
<p>Trong Kotlin (và Java), định danh (identifiers) của package thường được đặt tên theo quy ước sử dụng các từ in thường (lowercase), phân tách bằng dấu chấm (<code>.</code>). Điều này nhằm đảm bảo tính thống nhất và tránh nhầm lẫn khi làm việc với các package.</p>
<p>Trong Kotlin, nếu một tệp thuộc về một package cụ thể, chúng ta cần khai báo package bằng từ khóa <code>package</code> ở dòng mã không phải chú thích đầu tiên trong tệp. Điều này đảm bảo rằng trình biên dịch Kotlin biết được tệp thuộc không gian tên nào.</p>
<p>Hình trên là ví dụ về một cây phân cấp lớp. Trong ví dụ này, nếu lớp <code>Moped</code> và các lớp con của nó không quá dài thì có thể tổ chức vào một file, tương tự với lớp <code>Car</code>.</p>
<p><b>Kiểm soát phạm vi truy nhập</b></p>
<p>Trong Kotlin, visibility modifiers là các từ khóa được sử dụng để kiểm soát phạm vi truy cập (accessibility) của các thành phần như class, biến, hàm, hoặc thuộc tính. Mục tiêu là áp dụng nguyên tắc đóng gói (encapsulation) trong lập trình hướng đối tượng, giúp:</p>
<ul>
  <li>Ẩn các chi tiết triển khai không cần thiết.</li>
  <li>Bảo vệ dữ liệu khỏi việc bị truy cập hoặc sửa đổi không mong muốn.</li>
  <li>Tăng tính bảo trì và an toàn của mã nguồn.</li>
</ul>
<p>Kotlin cung cấp các từ khóa điều chỉnh phạm vi:</p>
<ul>
  <li><code>public</code>: Có thể truy cập từ mọi nơi (mặc định).</li>
  <li><code>private</code>: Chỉ truy cập được trong phạm vi class hoặc tệp chứa nó.</li>
  <li><code>protected</code>: Chỉ truy cập được trong class và các lớp con (subclass).</li>
</ul>`
    },
    {
      heading: "3.6. Bài tập",
      bodyHtml: `<details class="th-ex"><summary>Bài tập chương 3 (Android Development with Kotlin)</summary><div class="th-ex-body"><p>Bài tập chương 3: <code>https://developer.android.com/courses/pathways/android-development-with-kotlin-3</code></p></div></details>`
    }
  ],
  examTraps: [
    "Tham số hàm khởi tạo chính KHÔNG có <code>var</code> hoặc <code>val</code> (ví dụ <code>class B(x: Int)</code>) chỉ tồn tại trong phạm vi hàm tạo/khối <code>init</code> — truy cập <code>bb.x</code> bên ngoài sẽ lỗi biên dịch.",
    "Trong lớp có cả khối <code>init</code> và hàm tạo phụ (<code>constructor</code>), hàm tạo phụ bắt buộc gọi hàm tạo chính qua <code>this(...)</code>, và khối <code>init</code> LUÔN chạy trước phần thân hàm tạo phụ.",
    "Các lớp, thuộc tính và phương thức trong Kotlin mặc định là <code>final</code> (không cho kế thừa/ghi đè). Muốn kế thừa hoặc viết chồng phải đánh dấu <code>open</code>; phân biệt kế thừa lớp cha (có ngoặc <code>: C()</code>) và thực thi interface (không có ngoặc <code>: Shape</code>).",
    "Hàm mở rộng (extension function) thực chất được biên dịch thành hàm tĩnh (static), KHÔNG sửa đổi lớp gốc và KHÔNG thể truy cập thành viên <code>private</code> hoặc <code>protected</code> của lớp đó.",
    "Kotlin không có từ khóa <code>new</code> khi khởi tạo đối tượng, không có từ khóa <code>static</code> (thay bằng <code>object</code> singleton hoặc <code>companion object</code>), và visibility modifier mặc định là <code>public</code>.",
    "Trong ví dụ setter của <code>fullName</code> mục 3.1 giáo trình gốc, <code>firstName</code>/<code>lastName</code> được khai báo <code>val</code> ở ví dụ getter phía trên — muốn gán lại trong <code>set()</code> phải đổi chúng thành <code>var</code>."
  ]
});
