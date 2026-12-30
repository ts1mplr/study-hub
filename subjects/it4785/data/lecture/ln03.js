window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 3,
  title: "Lớp, Đối tượng & OOP trong Kotlin",
  slide: "Slide Lesson 3 · Đầy đủ",
  pages: "56 slides",
  shortChapter: 2,
  quizChapter: 2,
  summary: "Tổng hợp đầy đủ Lesson 3 (IT4785/IT4785E 2026.1, 56 slides): lớp và thực thể đối tượng, hàm dựng chính/phụ và khối init (kèm thứ tự thực thi), tham số mặc định, thuộc tính với getter/setter tùy chỉnh (field); kế thừa đơn, interface, từ khóa open/override/final và abstract class; hàm mở rộng (extension functions, edge case isOdd số âm); các lớp đặc biệt (data class, Pair/Triple, infix to, enum class, object singleton, companion object); tổ chức mã nguồn theo tệp/package và từ khóa mức độ hiển thị (public, private, protected, internal).",
  sections: [
    {
      heading: "3.1. Lớp, thực thể đối tượng và hàm dựng",
      bodyHtml: `<div class="th-def"><p><b>Lớp (Class)</b> là bản thiết kế (blueprint) của các đối tượng, gồm <b>dữ liệu</b> (thuộc tính) và <b>hành vi</b> (phương thức) hoạt động trên các thực thể đối tượng (instances). Kotlin <b>không dùng từ khóa <code>new</code></b> khi khởi tạo đối tượng.</p></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class House {
    val color: String = "white"
    val numberOfWindows: Int = 2
    val isForSale: Boolean = false
    fun updateColor(newColor: String) { /* ... */ }
}

val myHouse = House()   // Không cần từ khóa new
println(myHouse)</code></pre></div>
<p><b>Hàm dựng (Constructor) trong tiêu đề lớp và tham số mặc định:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class A
class B(x: Int)        // x chỉ tồn tại trong phạm vi hàm dựng
class C(val y: Int)    // y là thuộc tính tồn tại ở mọi thực thể

val aa = A()
val bb = B(12)
println(bb.x)          // =&gt; compiler error: unresolved reference
val cc = C(42)
println(cc.y)          // =&gt; 42

// Tham số mặc định giúp giảm số lượng hàm dựng cần viết
class Box(val length: Int, val width: Int = 20, val height: Int = 40)
val box1 = Box(100, 20, 40)
val box2 = Box(length = 100)
val box3 = Box(length = 100, width = 20, height = 40)</code></pre></div>
<p><b>Hàm dựng chính, khối khởi tạo <code>init</code> và hàm dựng phụ:</b></p>
<ul>
  <li>Mọi mã khởi tạo bắt buộc của hàm dựng chính được đặt trong khối <code>init</code> (cho phép nhiều khối <code>init</code>, trở thành phần thân của hàm dựng chính).</li>
  <li>Hàm dựng phụ khai báo bằng từ khóa <code>constructor</code>, và <b>bắt buộc phải ủy nhiệm</b> qua <code>: this(...)</code> về hàm dựng chính (hoặc gọi một hàm dựng phụ khác cuối cùng cũng gọi hàm dựng chính). Phần thân hàm dựng phụ là tùy chọn.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Square(val side: Int) {
    init {
        println(side * 2)
    }
}
val s = Square(10)   // =&gt; 20

class Circle(val radius: Double) {
    constructor(name: String) : this(1.0)
    constructor(diameter: Int) : this(diameter / 2.0) {
        println("in diameter constructor")
    }
    init {
        println("Area: \${Math.PI * radius * radius}")
    }
}
val c = Circle(3)
// Thứ tự chạy:
// 1) Gọi : this(3 / 2.0) =&gt; chạy init trước: in "Area: 7.0685834705770345"
// 2) Sau đó mới chạy thân hàm dựng phụ: in "in diameter constructor"</code></pre></div>`,
      visual: {
        kind: "table",
        headers: ["Dạng hàm dựng chính", "Ý nghĩa tham số", "Truy cập <code>obj.param</code>"],
        rows: [
          ["<code>class A</code>", "Không có tham số (hàm dựng mặc định rỗng)", "Không có"],
          ["<code>class B(x: Int)</code>", "Không có <code>val</code>/<code>var</code> → chỉ tồn tại trong hàm dựng và khối <code>init</code>", "Lỗi biên dịch (<i>unresolved reference</i>)"],
          ["<code>class C(val y: Int)</code>", "Có <code>val</code>/<code>var</code> → tự động tạo thuộc tính thành viên", "Hợp lệ (đọc với <code>val</code>, đọc/ghi với <code>var</code>)"]
        ],
        caption: "Khác biệt giữa các dạng tham số hàm dựng chính (Slide l03, tr. 7–8)"
      }
    },
    {
      heading: "3.2. Thuộc tính, getter và setter tùy chỉnh",
      bodyHtml: `<p>Thuộc tính trong lớp được khai báo bằng <code>val</code> hoặc <code>var</code>, truy cập bằng ký hiệu dấu chấm <code>.</code> (và chỉ gán giá trị mới được nếu khai báo là <code>var</code>).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Person(var name: String)
fun main() {
    val person = Person("Alex")
    println(person.name)   // Truy cập bằng .&lt;tên thuộc tính&gt;
    person.name = "Joey"   // Gán giá trị mới (vì name là var)
    println(person.name)
}</code></pre></div>
<p><b>Getter và Setter tùy chỉnh:</b> có thể ghi đè <code>get()</code> (cho cả <code>val</code>/<code>var</code>) và <code>set(value)</code> (chỉ cho <code>var</code>):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Getter tùy chỉnh (thuộc tính tính toán)
class Person(val firstName: String, val lastName: String) {
    val fullName: String
        get() {
            return "$firstName $lastName"
        }
}
val person = Person("John", "Doe")
println(person.fullName)   // =&gt; John Doe

// Setter tùy chỉnh (yêu cầu firstName và lastName phải là var!)
class EditablePerson(var firstName: String, var lastName: String) {
    var fullName: String = ""
        get() = "$firstName $lastName"
        set(value) {
            val components = value.split(" ")
            firstName = components[0]
            lastName = components[1]
            field = value
        }
}
val p = EditablePerson("John", "Doe")
p.fullName = "Jane Smith"</code></pre></div>
<div class="th-note"><p><b>Đính chính slide l03, tr. 19:</b> Trên slide gốc, ví dụ <code>set(value)</code> gán lại <code>firstName</code> và <code>lastName</code> nhưng trước đó (tr. 18) lại khai báo hai thuộc tính này là <code>val</code> — phải đổi sang <code>var</code> mới biên dịch được. Ngoài ra, nếu chuỗi truyền vào không chứa khoảng trắng, <code>components[1]</code> sẽ ném <code>IndexOutOfBoundsException</code>; việc gán <code>field = value</code> cũng không được đọc lại trong <code>get()</code>.</p></div>
<p><b>Hàm thành phần (Member functions):</b> Khai báo bên trong lớp giống như hàm ở Lesson 2 (từ khóa <code>fun</code>, có thể dùng tham số mặc định/bắt buộc và khai báo kiểu trả về nếu khác <code>Unit</code>).</p>`
    },
    {
      heading: "3.3. Tính kế thừa, giao diện và lớp trừu tượng",
      bodyHtml: `<div class="th-thm"><p><b>Nguyên tắc kế thừa trong Kotlin:</b> Kotlin chỉ hỗ trợ <b>đơn kế thừa lớp</b> (mỗi lớp con có đúng một lớp cha/superclass), nhưng có thể triển khai <b>nhiều giao diện (interface)</b>. Mặc định mọi lớp, thuộc tính và phương thức trong Kotlin đều là <b><code>final</code></b> (không cho kế thừa hay ghi đè) trừ khi được đánh dấu <b><code>open</code></b> hoặc <b><code>abstract</code></b>.</p></div>
<p><b>Giao diện (Interface):</b> định nghĩa hợp đồng gồm chữ ký phương thức và tên thuộc tính; có thể kế thừa từ giao diện khác.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>interface Shape {
    fun computeArea(): Double
}

class Circle(val radius: Double) : Shape {
    override fun computeArea() = Math.PI * radius * radius
}

val c = Circle(3.0)
println(c.computeArea())   // =&gt; 28.274333882308138</code></pre></div>
<p><b>Lớp <code>final</code> mặc định, từ khóa <code>open</code> và <code>override</code>:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class A
class B : A   // =&gt; Error: A is final and cannot be inherited from (và thiếu () gọi constructor)

open class C
class D : C() // Hợp lệ</code></pre></div>
<ul>
  <li>Thuộc tính và phương thức muốn cho lớp con ghi đè phải đánh dấu <code>open</code> (nếu không sẽ báo lỗi biên dịch).</li>
  <li>Ở lớp con, phải dùng từ khóa <code>override</code>. Một thành phần đã đánh dấu <code>override</code> vẫn tiếp tục ghi đè được ở các lớp con sâu hơn, <b>trừ khi thêm từ khóa <code>final</code></b> (<code>final override</code>).</li>
</ul>
<p><b>Lớp trừu tượng (Abstract class):</b> không thể khởi tạo trực tiếp, phải kế thừa. Tương tự interface nhưng có khả năng <b>lưu trữ trạng thái</b>; có thể chứa cả thành phần trừu tượng (bắt buộc lớp con ghi đè) lẫn thành phần cụ thể (không trừu tượng).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>abstract class Food {
    abstract val kcal: Int
    abstract val name: String
    fun consume() = println("I'm eating \${name}")
}

class Pizza() : Food() {
    override val kcal = 600
    override val name = "Pizza"
}

fun main() {
    Pizza().consume()   // "I'm eating Pizza"
}</code></pre></div>`,
      visual: {
        kind: "table",
        headers: ["Tình huống thiết kế", "Lựa chọn phù hợp"],
        rows: [
          ["Xác định một loạt hành vi chung hoặc kiểu dữ liệu, hoặc cần đa kế thừa hành vi", "<b>Interface</b> (một lớp triển khai được nhiều interface)"],
          ["Hành vi gắn riêng với một loại đối tượng cụ thể", "<b>Class</b> (đánh dấu <code>open</code> nếu muốn cho phân lớp con)"],
          ["Cần chia sẻ trạng thái/mã chung và bắt lớp con cài đặt một số thuộc tính/phương thức trừu tượng", "<b>Abstract class</b> (chỉ mở rộng được 1 lớp)"]
        ],
        caption: "Hướng dẫn chọn Interface, Class hay Abstract class (Slide l03, tr. 32)"
      }
    },
    {
      heading: "3.4. Hàm mở rộng (Extension Functions)",
      bodyHtml: `<div class="th-def"><p><b>Hàm mở rộng</b> cho phép thêm phương thức mới vào một lớp đã tồn tại (kể cả lớp <code>final</code> hoặc lớp thư viện bạn không sở hữu) mà <b>không cần sửa đổi mã nguồn của lớp đó</b> và không cần tạo lớp con. Hàm mở rộng <b>không thể truy cập các thành phần <code>private</code></b> của lớp đích.</p></div>
<p><b>Lý do nên dùng hàm mở rộng:</b></p>
<ul>
  <li>Thêm chức năng vào các lớp không phải <code>open</code>.</li>
  <li>Mở rộng các lớp từ thư viện bên ngoài mà bạn không sở hữu.</li>
  <li>Tách biệt API lõi sạch sẽ với các hàm trợ giúp (helper functions). Nên đặt hàm mở rộng ở nơi dễ tìm (cùng tệp với lớp hoặc tệp helper đặt tên rõ ràng).</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Cú pháp: fun ClassName.functionName(params): ReturnType { body }
fun Int.isOdd(): Boolean {
    return this % 2 == 1
}

3.isOdd()   // =&gt; true</code></pre></div>
<div class="th-note"><p><b>Bẫy số âm (edge case):</b> Cách viết <code>this % 2 == 1</code> trên slide l03 tr. 36 chạy đúng với số dương, nhưng trả về <code>false</code> cho số lẻ âm (ví dụ <code>(-3) % 2 == -1</code>). Để đúng cho mọi số nguyên, nên viết <code>return this % 2 != 0</code>.</p></div>`
    },
    {
      heading: "3.5. Các lớp đặc biệt trong Kotlin",
      bodyHtml: `<p><b>1. Lớp dữ liệu (<code>data class</code>):</b> tồn tại chuyên để lưu trữ dữ liệu; trình biên dịch tự động sinh getter (và setter cho <code>var</code>), cùng các phương thức <code>toString()</code>, <code>equals()</code>, <code>hashCode()</code>, <code>copy()</code> và các toán tử phá hủy (destructuring <code>componentN()</code>).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>data class Player(val name: String, val score: Int)
val firstPlayer = Player("Lauren", 10)
println(firstPlayer)
// =&gt; Player(name=Lauren, score=10)</code></pre></div>
<p><b>2. <code>Pair</code>, <code>Triple</code> và hàm infix <code>to</code>:</b> là các <code>data class</code> dựng sẵn lưu 2 hoặc 3 giá trị (truy cập qua <code>.first</code>, <code>.second</code>, <code>.third</code>). Tuy nhiên khi dữ liệu mang ý nghĩa nghiệp vụ rõ ràng, nên ưu tiên tự định nghĩa <code>data class</code> có tên thuộc tính ý nghĩa.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val bookAuthor = Pair("Harry Potter", "J.K. Rowling")
println(bookAuthor)              // =&gt; (Harry Potter, J.K. Rowling)

val bookAuthorYear = Triple("Harry Potter", "J.K. Rowling", 1997)
println(bookAuthorYear.third)    // =&gt; 1997

// Biến thể infix "to" bỏ dấu ngoặc và dấu chấm — rất hay dùng với mapOf / HashMap
val bookAuth1 = "Harry Potter".to("J. K. Rowling")
val bookAuth2 = "Harry Potter" to "J. K. Rowling"
val map = mapOf(1 to "x", 2 to "y", 3 to "zz")
// =&gt; {1=x, 2=y, 3=zz}</code></pre></div>
<p><b>3. Lớp liệt kê (<code>enum class</code>):</b> định nghĩa tập hợp hữu hạn các hằng số được đặt tên (có thể kèm thuộc tính).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>enum class Color(val r: Int, val g: Int, val b: Int) {
    RED(255, 0, 0), GREEN(0, 255, 0), BLUE(0, 0, 255)
}
println("" + Color.RED.r + " " + Color.RED.g + " " + Color.RED.b)
// =&gt; 255 0 0</code></pre></div>
<p><b>4. Đối tượng Singleton (<code>object</code>) và đối tượng <code>companion</code>:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Singleton: chỉ tồn tại duy nhất một thực thể
object Calculator {
    fun add(n1: Int, n2: Int): Int {
        return n1 + n2
    }
}
println(Calculator.add(2, 4))   // =&gt; 6

// Companion object: dùng chung giữa mọi thực thể của lớp
class PhysicsSystem {
    companion object WorldConstants {
        val gravity = 9.8
        val unit = "metric"
        fun computeForce(mass: Double, accel: Double): Double {
            return mass * accel
        }
    }
}
println(PhysicsSystem.WorldConstants.gravity)                // =&gt; 9.8
println(PhysicsSystem.WorldConstants.computeForce(10.0, 10.0)) // =&gt; 100.0
// Mẹo Kotlin: có thể gọi tắt trực tiếp PhysicsSystem.gravity</code></pre></div>
<div class="th-note"><p><b>Đính chính slide l03:</b> Ở tr. 43, câu đầu dòng viết nhầm <i>"Dùng this để yêu cầu..."</i> (ý chỉ dùng hằng enum để giới hạn giá trị thực thể). Ở tr. 48, kết quả hai lệnh <code>println</code> in liền trên slide là <code>9.8100.0</code>, thực tế xuất ra <b>hai dòng riêng</b>: <code>9.8</code> và <code>100.0</code>.</p></div>`,
      visual: {
        kind: "table",
        headers: ["Cấu trúc", "Từ khóa", "Đặc điểm / cách truy cập"],
        rows: [
          ["Data class", "<code>data class</code>", "Lưu dữ liệu; tự sinh <code>toString()</code>, <code>equals()</code>, <code>hashCode()</code>, <code>copy()</code>, destructuring."],
          ["Pair / Triple", "<code>Pair</code>, <code>Triple</code>, <code>to</code>", "Data class dựng sẵn chứa 2–3 phần tử; truy cập <code>.first</code>, <code>.second</code>, <code>.third</code>."],
          ["Enum class", "<code>enum class</code>", "Tập hằng số hữu hạn có tên; truy cập <code>EnumName.CONSTANT</code>."],
          ["Singleton", "<code>object</code>", "Duy nhất 1 thực thể toàn cục; truy cập <code>ObjectName.member</code>."],
          ["Companion object", "<code>companion object</code>", "Gắn với lớp (tương tự static ở Java); truy cập <code>ClassName.member</code>."]
        ],
        caption: "So sánh các lớp đặc biệt trong Kotlin (Slide l03, tr. 38–48)"
      }
    },
    {
      heading: "3.6. Tổ chức mã nguồn, gói và từ khóa mức độ hiển thị",
      bodyHtml: `<p><b>Một tệp, nhiều thực thể:</b> Kotlin <b>không bắt buộc</b> mỗi tệp chỉ chứa một lớp/giao diện như Java; có thể nhóm các cấu trúc liên quan trong cùng một tệp (vẫn cần chú ý giữ tệp gọn gàng, tránh quá dài/lộn xộn).</p>
<p><b>Gói (Package):</b> khai báo ở dòng mã đầu tiên (không phải nhận xét) bằng từ khóa <code>package</code> với các từ viết thường phân cách bằng dấu chấm, ví dụ: <code>package org.example.game</code>.</p>
<p>Ví dụ hệ phân cấp gói phương tiện trong slide (tr. 52):</p>
<ul>
  <li><code>org.example.vehicle</code> → <code>Vehicle</code> (Xe cộ)</li>
  <li><code>org.example.vehicle.car</code> → <code>Car</code>, <code>Sedan</code>, <code>Hatchback</code></li>
  <li><code>org.example.vehicle.moped</code> → <code>Moped</code>, <code>Moped50cc</code>, <code>Moped100cc</code></li>
</ul>
<div class="th-note"><p><b>Ghi chú về <code>internal</code>:</b> Slide l03 tr. 53 liệt kê 3 từ khóa <code>public</code>, <code>private</code>, <code>protected</code>; ngoài ra Kotlin còn có từ khóa thứ 4 là <b><code>internal</code></b> (hiển thị trong cùng một <b>module</b>). Cũng lưu ý <code>protected</code> không áp dụng cho khai báo cấp cao nhất (top-level), chỉ dùng cho thành viên bên trong lớp.</p></div>`,
      visual: {
        kind: "table",
        headers: ["Từ khóa", "Phạm vi hiển thị (visibility)"],
        rows: [
          ["<code>public</code> <i>(mặc định)</i>", "Nhìn thấy ở mọi nơi bên ngoài lớp/tệp, bao gồm biến và phương thức của lớp."],
          ["<code>private</code>", "Chỉ hiển thị bên trong chính lớp đó (hoặc bên trong cùng tệp nguồn đối với hàm/khai báo top-level)."],
          ["<code>protected</code>", "Giống <code>private</code> nhưng nhìn thấy thêm ở các <b>lớp con</b> kế thừa lớp đó (không dùng cho top-level)."],
          ["<code>internal</code> <i>(bổ sung Kotlin)</i>", "Hiển thị ở bất kỳ đâu trong <b>cùng một module</b> biên dịch."]
        ],
        caption: "4 mức độ hiển thị (visibility modifiers) trong Kotlin (Slide l03, tr. 53 + bổ sung internal)"
      }
    },
    {
      heading: "3.7. Tóm tắt và bài tập tự kiểm tra Lesson 3",
      bodyHtml: `<p><b>Tóm tắt Lesson 3:</b> Thành thạo định nghĩa lớp, hàm dựng chính/phụ, khối <code>init</code>, thuộc tính với getter/setter tùy chỉnh; áp dụng kế thừa đơn, <code>interface</code>, <code>open</code>/<code>override</code>/<code>final</code>, <code>abstract class</code>; viết extension functions; sử dụng <code>data class</code>, <code>Pair</code>/<code>Triple</code>/<code>to</code>, <code>enum class</code>, <code>object</code>, <code>companion object</code>; tổ chức mã theo tệp/package và kiểm soát truy cập bằng visibility modifiers.</p>
<details class="th-ex"><summary>Bài tập 1: Dự đoán thứ tự in khi gọi <code>val c = Circle(3)</code></summary><div class="th-ex-body"><p><b>Đáp án:</b> Khối <code>init</code> chạy <b>trước</b> phần thân hàm dựng phụ vì <code>constructor(diameter: Int)</code> ủy nhiệm qua <code>: this(diameter / 2.0)</code> tới hàm dựng chính trước tiên. Do đó dòng <code>Area: 7.0685834705770345</code> được in trước, sau đó mới in <code>in diameter constructor</code>.</p></div></details>
<details class="th-ex"><summary>Bài tập 2: Vì sao <code>class B(x: Int); println(B(12).x)</code> báo lỗi biên dịch?</summary><div class="th-ex-body"><p><b>Đáp án:</b> Vì <code>x</code> không có từ khóa <code>val</code> hoặc <code>var</code> nên chỉ là tham số tạm trong hàm dựng chính/khối <code>init</code>, không phải thuộc tính của thực thể.</p></div></details>
<details class="th-ex"><summary>Bài tập 3: Sửa lỗi hàm mở rộng <code>Int.isOdd()</code> khi kiểm tra số âm <code>(-3).isOdd()</code></summary><div class="th-ex-body"><p><b>Đáp án:</b> Trong Kotlin/JVM, <code>(-3) % 2</code> bằng <code>-1</code> chứ không phải <code>1</code>. Sửa lại thành <code>fun Int.isOdd(): Boolean = this % 2 != 0</code>.</p></div></details>
<details class="th-ex"><summary>Bài tập 4: Khi nào dùng <code>object</code> vs <code>companion object</code> vs <code>data class</code>?</summary><div class="th-ex-body"><p><b>Đáp án:</b> Dùng <code>data class</code> để lưu trữ dữ liệu thuần (tự sinh <code>equals/hashCode/toString/copy</code>); dùng <code>object</code> khi cần duy nhất một thực thể toàn cục (singleton); dùng <code>companion object</code> khi muốn chia sẻ hằng số/phương thức chung gắn với một lớp (gọi qua <code>ClassName.member</code>).</p></div></details>`
    }
  ],
  examTraps: [
    "Tham số hàm dựng chính KHÔNG có <code>val</code>/<code>var</code> (ví dụ <code>class B(x: Int)</code>) chỉ tồn tại trong phạm vi hàm dựng/<code>init</code> — truy cập <code>bb.x</code> từ bên ngoài sẽ báo lỗi <i>unresolved reference</i>.",
    "Hàm dựng phụ (<code>constructor</code>) bắt buộc phải ủy nhiệm qua <code>: this(...)</code> về hàm dựng chính; khối <code>init</code> luôn chạy <b>TRƯỚC</b> phần thân của hàm dựng phụ.",
    "Mặc định mọi lớp, thuộc tính và phương thức trong Kotlin là <b><code>final</code></b> — muốn kế thừa hoặc ghi đè phải thêm từ khóa <code>open</code>; ở lớp con bắt buộc ghi <code>override</code> (và có thể khóa lại bằng <code>final override</code>).",
    "Trong ví dụ getter/setter tùy chỉnh (slide l03 tr. 19), <code>firstName</code>/<code>lastName</code> phải là <code>var</code> (không phải <code>val</code>) thì <code>set(value)</code> mới gán lại được; <code>value.split(\" \")</code> dễ gây <code>IndexOutOfBoundsException</code> nếu thiếu khoảng trắng.",
    "Hàm mở rộng (extension function) KHÔNG thực sự sửa lớp đích và KHÔNG truy cập được thuộc tính/phương thức <code>private</code>; bẫy số âm với <code>fun Int.isOdd() = this % 2 == 1</code> vì <code>(-3) % 2 == -1</code> (nên dùng <code>!= 0</code>).",
    "Kotlin mặc định là <code>public</code> (khác với package-private ở Java). Slide l03 tr. 53 liệt kê <code>public</code>, <code>private</code>, <code>protected</code> và bỏ sót <b><code>internal</code></b> (hiển thị trong cùng một module). <code>protected</code> không dùng được ở mức top-level.",
    "Đính chính slide l03 tr. 48: hai lệnh <code>println</code> của <code>PhysicsSystem.WorldConstants</code> in trên hai dòng riêng (<code>9.8</code> và <code>100.0</code>), không phải dính liền <code>9.8100.0</code>; có thể gọi tắt trực tiếp <code>PhysicsSystem.gravity</code>.",
    "Kotlin chỉ hỗ trợ đơn kế thừa lớp (1 superclass) nhưng triển khai được nhiều <code>interface</code>, và KHÔNG dùng từ khóa <code>new</code> khi khởi tạo đối tượng."
  ]
});
