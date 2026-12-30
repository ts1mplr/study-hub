window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.oldExams = [
  {
    "id": "it4785_gk261_001",
    "chapter": 1,
    "topic": "Kotlin cơ bản · Biến",
    "source": "Đề GK 20261 · Mã đề A · Câu 1",
    "type": "mc",
    "kind": "theory",
    "q": "Trong Kotlin, từ khóa nào dùng để khai báo biến không thể gán lại giá trị?",
    "opts": [
      "var",
      "val",
      "const",
      "let"
    ],
    "ans": 1,
    "hint": "Phân biệt từ khóa khai báo biến chỉ đọc và biến có thể thay đổi trong Kotlin.",
    "exp": "Đáp án đúng: <b>val</b>. Trong Kotlin, <code>val</code> khai báo biến chỉ đọc (read-only), không thể gán lại giá trị sau khi khởi tạo; <code>var</code> cho phép gán lại."
  },
  {
    "id": "it4785_gk261_002",
    "chapter": 2,
    "topic": "Kotlin · Hàm",
    "source": "Đề GK 20261 · Mã đề A · Câu 2",
    "type": "mc",
    "kind": "theory",
    "q": "Hàm trong Kotlin được khai báo bằng từ khóa nào?",
    "opts": [
      "function",
      "def",
      "fun",
      "void"
    ],
    "ans": 2,
    "hint": "Nhớ cú pháp khai báo hàm cơ bản của Kotlin.",
    "exp": "Đáp án đúng: <b>fun</b>. Kotlin sử dụng từ khóa <code>fun</code> để khai báo hàm."
  },
  {
    "id": "it4785_gk261_003",
    "chapter": 1,
    "topic": "Kotlin cơ bản · Kiểu trả về",
    "source": "Đề GK 20261 · Mã đề A · Câu 3",
    "type": "mc",
    "kind": "theory",
    "q": "Nếu một hàm không trả về giá trị hữu ích nào, kiểu dữ liệu trả về của hàm là gì?",
    "opts": [
      "Int",
      "Boolean",
      "Null",
      "Unit"
    ],
    "ans": 3,
    "hint": "Kiểu tương đương với void trong Java/C.",
    "exp": "Đáp án đúng: <b>Unit</b>. Trong Kotlin, kiểu trả về mặc định của hàm không trả về giá trị là <code>Unit</code> (tương đương <code>void</code> trong Java/C)."
  },
  {
    "id": "it4785_gk261_004",
    "chapter": 2,
    "topic": "Kotlin · Sequence & Bộ lọc",
    "source": "Đề GK 20261 · Mã đề A · Câu 4",
    "type": "mc",
    "kind": "theory",
    "q": "Cho <code>val filtered = instruments.asSequence().filter { it[0] == 'v' }</code>. Nhận định nào đúng?",
    "opts": [
      "filtered là một List mới chứa các phần tử bắt đầu bằng 'v'",
      "Bộ lọc chạy ngay lập tức trên toàn bộ danh sách (eager)",
      "Bộ lọc chỉ chạy khi cần và muốn có danh sách kết quả phải gọi filtered.toList()",
      "Không thể chuyển filtered trở lại thành List"
    ],
    "ans": 2,
    "hint": "Phân biệt Collection (eager) và Sequence (lazy) trong Kotlin.",
    "exp": "Đáp án đúng: <b>Bộ lọc chỉ chạy khi cần và muốn có danh sách kết quả phải gọi filtered.toList()</b>. <code>asSequence()</code> tạo ra một <code>Sequence</code> đánh giá lười (lazy): các phép biến đổi trung gian như <code>filter</code> chỉ thực thi khi có thao tác kết thúc như <code>toList()</code>."
  },
  {
    "id": "it4785_gk261_005",
    "chapter": 2,
    "topic": "Kotlin OOP · Singleton",
    "source": "Đề GK 20261 · Mã đề A · Câu 5",
    "type": "mc",
    "kind": "theory",
    "q": "Khi chỉ muốn một thực thể duy nhất của lớp tồn tại (singleton), ta dùng từ khóa nào thay cho class?",
    "opts": [
      "object",
      "static",
      "companion",
      "single"
    ],
    "ans": 0,
    "hint": "Kotlin không có từ khóa static như Java.",
    "exp": "Đáp án đúng: <b>object</b>. Từ khóa <code>object</code> trong Kotlin dùng để khai báo một singleton — chỉ có duy nhất một thực thể tồn tại."
  },
  {
    "id": "it4785_gk261_006",
    "chapter": 2,
    "topic": "Kotlin OOP · Visibility modifier",
    "source": "Đề GK 20261 · Mã đề A · Câu 6",
    "type": "mc",
    "kind": "theory",
    "q": "Mức hiển thị mặc định của các biến và phương thức của lớp trong Kotlin là gì?",
    "opts": [
      "private",
      "protected",
      "public",
      "internal"
    ],
    "ans": 2,
    "hint": "Khác với Java (mặc định package-private), Kotlin chọn phạm vi rộng nhất.",
    "exp": "Đáp án đúng: <b>public</b>. Mặc định mọi khai báo lớp, thuộc tính và phương thức trong Kotlin đều có phạm vi truy cập <code>public</code>."
  },
  {
    "id": "it4785_gk261_007",
    "chapter": 4,
    "topic": "Compose State · Switch",
    "source": "Đề GK 20261 · Mã đề A · Câu 7",
    "type": "mc",
    "kind": "calc",
    "q": "Người dùng chạm vào Switch. Điều gì xảy ra?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "var notifications by remember { mutableStateOf(false) }\nRow(verticalAlignment = Alignment.CenterVertically) {\n    Switch(checked = notifications, onCheckedChange = {})\n    Text(\"Nhận thông báo\")\n}"
    },
    "opts": [
      "Switch chuyển sang bật vì người dùng đã chạm",
      "Lỗi biên dịch vì lambda onCheckedChange rỗng",
      "Switch bật và notifications tự đổi thành true",
      "Switch vẫn tắt"
    ],
    "ans": 3,
    "hint": "Kiểm tra xem callback onCheckedChange có cập nhật state notifications hay không.",
    "exp": "Đáp án đúng: <b>Switch vẫn tắt</b>. <code>Switch</code> trong Compose là thành phần có trạng thái được điều khiển (stateless/controlled) theo <code>checked = notifications</code>. Vì <code>onCheckedChange = {}</code> rỗng nên <code>notifications</code> vẫn là <code>false</code>, Switch vẫn tắt."
  },
  {
    "id": "it4785_gk261_008",
    "chapter": 2,
    "topic": "Kotlin · Function reference",
    "source": "Đề GK 20261 · Mã đề A · Câu 8",
    "type": "mc",
    "kind": "theory",
    "q": "Trong lệnh <code>encodeMsg(\"abc\", ::enc2)</code>, toán tử <code>::</code> có vai trò gì?",
    "opts": [
      "Chuyển tham chiếu đến hàm enc2 làm đối số, không gọi hàm",
      "Gọi hàm enc2 và truyền kết quả vào encodeMsg",
      "Khai báo enc2 là hàm lambda",
      "Truy cập hàm tĩnh của lớp enc2"
    ],
    "ans": 0,
    "hint": "Xem cách truyền một hàm có sẵn vào hàm bậc cao trong Kotlin.",
    "exp": "Đáp án đúng: <b>Chuyển tham chiếu đến hàm enc2 làm đối số, không gọi hàm</b>. Toán tử <code>::</code> (function reference) tạo tham chiếu đến hàm <code>enc2</code> để truyền làm đối số cho higher-order function mà không thực thi hàm ngay."
  },
  {
    "id": "it4785_gk261_009",
    "chapter": 1,
    "topic": "Kotlin cơ bản · Phép chia số nguyên",
    "source": "Đề GK 20261 · Mã đề A · Câu 9",
    "type": "mc",
    "kind": "calc",
    "q": "Biến <code>val r = 7 / 2</code> có kiểu và giá trị nào?",
    "opts": [
      "kotlin.Double = 3.5",
      "kotlin.Int = 3",
      "kotlin.Int = 4",
      "kotlin.Double = 3.0"
    ],
    "ans": 1,
    "hint": "Chú ý kiểu dữ liệu của hai toán hạng 7 và 2.",
    "exp": "Đáp án đúng: <b>kotlin.Int = 3</b>. Cả <code>7</code> và <code>2</code> đều là literal kiểu <code>Int</code> nên phép chia <code>7 / 2</code> là phép chia nguyên, trả về <code>kotlin.Int</code> có giá trị <code>3</code>."
  },
  {
    "id": "it4785_gk261_010",
    "chapter": 1,
    "topic": "Kotlin cơ bản · String template",
    "source": "Đề GK 20261 · Mã đề A · Câu 10",
    "type": "mc",
    "kind": "calc",
    "q": "Đoạn mã sau in ra gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "val a = 4\nval b = 6\nprintln(\"Sum: ${a + b}, a=$a\")"
    },
    "opts": [
      "Sum: 4 + 6, a=4",
      "Sum: 46, a=4",
      "Sum: 10, a=4",
      "Sum: a + b, a=4"
    ],
    "ans": 2,
    "hint": "Phân biệt $biến và ${biểu_thức} trong chuỗi Kotlin.",
    "exp": "Đáp án đúng: <b>Sum: 10, a=4</b>. Trong string template của Kotlin, <code>${a + b}</code> tính biểu thức <code>4 + 6 = 10</code>, còn <code>$a</code> chèn giá trị <code>4</code> nên kết quả là <code>Sum: 10, a=4</code>."
  },
  {
    "id": "it4785_gk261_011",
    "chapter": 1,
    "topic": "Kotlin cơ bản · Biểu thức when",
    "source": "Đề GK 20261 · Mã đề A · Câu 11",
    "type": "mc",
    "kind": "calc",
    "q": "Với <code>val results = 39</code>, biểu thức <code>when</code> sau in ra nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "when (results) {\n    0 -> println(\"No Results\")\n    in 1..39 -> println(\"Got results!\")\n    else -> println(\"That's lots of results!\")\n}"
    },
    "opts": [
      "Got results!",
      "No results",
      "That's lots of results!",
      "Không in gì"
    ],
    "ans": 0,
    "hint": "Kiểm tra xem toán tử .. có bao gồm cận trên 39 hay không.",
    "exp": "Đáp án đúng: <b>Got results!</b>. Trong Kotlin, dải <code>1..39</code> bao gồm cả hai đầu mút (inclusive), nên <code>39 in 1..39</code> là đúng và in ra <code>Got results!</code>."
  },
  {
    "id": "it4785_gk261_012",
    "chapter": 2,
    "topic": "Kotlin · Tham số mặc định & đặt tên",
    "source": "Đề GK 20261 · Mã đề A · Câu 12",
    "type": "mc",
    "kind": "calc",
    "q": "Cho hàm sau. Lời gọi nào <b>không</b> hợp lệ?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "fun reformat(str: String,\n    divideByCamelHumps: Boolean,\n    wordSeparator: Char,\n    normalizeCase: Boolean = true) { ... }"
    },
    "opts": [
      "reformat(\"x\", false, '_')",
      "reformat(\"x\", false, '_', false)",
      "reformat(\"x\", divideByCamelHumps = false, wordSeparator = '_')",
      "reformat(\"x\", false)"
    ],
    "ans": 3,
    "hint": "Xác định các tham số không có giá trị mặc định trong chữ ký hàm.",
    "exp": "Đáp án đúng: <b>reformat(\"x\", false)</b>. Tham số <code>wordSeparator: Char</code> không có giá trị mặc định nên bắt buộc phải truyền. Lời gọi <code>reformat(\"x\", false)</code> bị thiếu đối số cho <code>wordSeparator</code>."
  },
  {
    "id": "it4785_gk261_013",
    "chapter": 2,
    "topic": "Kotlin · Lambda",
    "source": "Đề GK 20261 · Mã đề A · Câu 13",
    "type": "mc",
    "kind": "calc",
    "q": "Đoạn mã sau in ra nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "val f: (Int) -> Int = { it * 3 }\nprintln(f(f(2)))"
    },
    "opts": [
      "6",
      "18",
      "12",
      "36"
    ],
    "ans": 1,
    "hint": "Tính lần lượt từ lời gọi hàm bên trong ra bên ngoài.",
    "exp": "Đáp án đúng: <b>18</b>. Ta có <code>f(2) = 2 * 3 = 6</code>, sau đó <code>f(f(2)) = f(6) = 6 * 3 = 18</code>."
  },
  {
    "id": "it4785_gk261_014",
    "chapter": 2,
    "topic": "Kotlin OOP · Kế thừa & Interface",
    "source": "Đề GK 20261 · Mã đề A · Câu 14",
    "type": "mc",
    "kind": "theory",
    "q": "Cho <code>open class Animal</code>, <code>open class Bird</code>, <code>interface Swimmer</code>, <code>interface Flyer</code>. Khai báo nào hợp lệ?",
    "opts": [
      "class Duck : Animal(), Swimmer, Flyer",
      "class Duck : Animal(), Bird()",
      "class Duck : Swimmer(), Flyer()",
      "class Duck : Animal(), Bird(), Swimmer"
    ],
    "ans": 0,
    "hint": "Kiểm tra số lớp cha tối đa và cách viết constructor khi kế thừa/triển khai interface.",
    "exp": "Đáp án đúng: <b>class Duck : Animal(), Swimmer, Flyer</b>. Kotlin chỉ hỗ trợ đơn kế thừa lớp (có gọi constructor <code>()</code>) và đa triển khai interface (không có dấu <code>()</code>). Vì vậy chỉ <code>class Duck : Animal(), Swimmer, Flyer</code> hợp lệ."
  },
  {
    "id": "it4785_gk261_015",
    "chapter": 2,
    "topic": "Kotlin OOP · Extension function",
    "source": "Đề GK 20261 · Mã đề A · Câu 15",
    "type": "mc",
    "kind": "calc",
    "q": "Đoạn mã sau in ra nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "fun String.shout(): String = this.toUpperCase() + \"!\"\nprintln(\"hi\".shout())"
    },
    "opts": [
      "hi!",
      "Hi!",
      "HI!",
      "Lỗi biên dịch vì String không phải lớp open"
    ],
    "ans": 2,
    "hint": "Extension function có thể thêm vào lớp final; theo dõi kỹ kết quả của toUpperCase().",
    "exp": "Đáp án đúng: <b>HI!</b>. Extension function không yêu cầu lớp đích phải là <code>open</code>. Gọi <code>\"hi\".shout()</code> thực thi <code>\"hi\".toUpperCase() + \"!\"</code>, trả về <code>HI!</code> (lưu ý: đáp án gốc trên bảng khóa ghi nhầm B — kết quả thực thi chuẩn Kotlin là C: <code>HI!</code>)."
  },
  {
    "id": "it4785_gk261_016",
    "chapter": 1,
    "topic": "Kiến trúc Android",
    "source": "Đề GK 20261 · Mã đề A · Câu 16",
    "type": "mc",
    "kind": "theory",
    "q": "Ứng dụng của bạn cần gửi tin nhắn SMS mà không tự xây dựng chức năng này. Theo kiến trúc nền tảng Android, bạn tận dụng thành phần nào?",
    "opts": [
      "Linux Kernel",
      "Ứng dụng hệ thống",
      "Hardware Abstraction Layer",
      "Native C/C++ Libraries"
    ],
    "ans": 1,
    "hint": "Xem lại 5 tầng trong kiến trúc phần mềm Android.",
    "exp": "Đáp án đúng: <b>Ứng dụng hệ thống</b>. Các ứng dụng hệ thống (System Apps) như Nhắn tin (SMS), Danh bạ, Trình duyệt, Điện thoại được cài sẵn ở tầng trên cùng và ứng dụng bên thứ ba có thể tận dụng chúng thay vì tự xây lại."
  },
  {
    "id": "it4785_gk261_017",
    "chapter": 1,
    "topic": "Tổng quan Android · Thách thức",
    "source": "Đề GK 20261 · Mã đề A · Câu 17",
    "type": "mc",
    "kind": "theory",
    "q": "Nhóm phát triển muốn ứng dụng chạy ổn định cả trên Android 5.0 Lollipop lẫn Android 9.0 Pie. Đây là thách thức nào trong phát triển ứng dụng Android?",
    "opts": [
      "Khả năng tương thích",
      "Hiệu năng",
      "Bảo mật",
      "Tiếp thị"
    ],
    "ans": 0,
    "hint": "Từ khóa: chạy ổn định trên nhiều phiên bản Android khác nhau.",
    "exp": "Đáp án đúng: <b>Khả năng tương thích</b>. Sự phân mảnh nhiều phiên bản hệ điều hành Android trên các thiết bị khiến việc đảm bảo ứng dụng chạy ổn định trên nhiều API level là thách thức về <b>khả năng tương thích</b> (compatibility)."
  },
  {
    "id": "it4785_gk261_018",
    "chapter": 2,
    "topic": "Kotlin · Higher-order function",
    "source": "Đề GK 20261 · Mã đề A · Câu 18",
    "type": "mc",
    "kind": "calc",
    "q": "Đoạn mã sau in ra nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "fun encodeMsg(msg: String, encode: (String) -> String): String {\n    return encode(msg)\n}\nfun enc2(input: String): String = input.reversed()\nprintln(encodeMsg(encodeMsg(\"abc\", ::enc2)) { it.toUpperCase() })"
    },
    "opts": [
      "ABC",
      "cba",
      "abc",
      "CBA"
    ],
    "ans": 3,
    "hint": "Thực hiện bước đảo chuỗi bên trong trước rồi mới chuyển chữ hoa.",
    "exp": "Đáp án đúng: <b>CBA</b>. Lời gọi bên trong <code>encodeMsg(\"abc\", ::enc2)</code> đảo ngược chuỗi thành <code>\"cba\"</code>. Sau đó lời gọi bên ngoài áp dụng trailing lambda <code>{ it.toUpperCase() }</code> thành <code>\"CBA\"</code>."
  },
  {
    "id": "it4785_gk261_019",
    "chapter": 1,
    "topic": "Kotlin cơ bản · Vòng lặp while & do-while",
    "source": "Đề GK 20261 · Mã đề A · Câu 19",
    "type": "mc",
    "kind": "calc",
    "q": "Sau khi chạy đoạn mã sau, dòng cuối in ra nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "var bicycles = 0\nwhile (bicycles < 50) {\n    bicycles++\n}\ndo {\n    bicycles--\n} while (bicycles > 50)\nprintln(bicycles)"
    },
    "opts": [
      "50",
      "51",
      "49",
      "0"
    ],
    "ans": 2,
    "hint": "Nhớ sự khác nhau giữa while và do-while ở lần lặp đầu tiên.",
    "exp": "Đáp án đúng: <b>49</b>. Sau vòng <code>while (bicycles &lt; 50)</code>, <code>bicycles</code> có giá trị <code>50</code>. Vòng <code>do-while</code> luôn chạy ít nhất 1 lần nên giảm <code>bicycles</code> xuống <code>49</code>; điều kiện <code>49 &gt; 50</code> sai nên vòng dừng và in <code>49</code>."
  },
  {
    "id": "it4785_gk261_020",
    "chapter": 2,
    "topic": "Kotlin · Collections & Transformations",
    "source": "Đề GK 20261 · Mã đề A · Câu 20",
    "type": "mc",
    "kind": "calc",
    "q": "Đoạn mã sau in ra nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "val sets = listOf(setOf(1, 2, 3), setOf(4, 5), setOf(1, 2))\nprintln(sets.flatten().filter { it > 1 }.map { it * 2 })"
    },
    "opts": [
      "[4, 6, 8, 10]",
      "[4, 6, 8, 10, 4]",
      "[2, 3, 4, 5, 2]",
      "[6, 8, 10]"
    ],
    "ans": 1,
    "hint": "Lưu ý flatten() trả về List (không tự loại bỏ phần tử trùng lặp).",
    "exp": "Đáp án đúng: <b>[4, 6, 8, 10, 4]</b>. <code>flatten()</code> gộp thành <code>List</code> giữ nguyên phần tử trùng: <code>[1, 2, 3, 4, 5, 1, 2]</code>. <code>filter { it &gt; 1 }</code> còn <code>[2, 3, 4, 5, 2]</code>. <code>map { it * 2 }</code> cho ra <code>[4, 6, 8, 10, 4]</code>."
  },
  {
    "id": "it4785_gk261_021",
    "chapter": 2,
    "topic": "Kotlin OOP · Khối init",
    "source": "Đề GK 20261 · Mã đề A · Câu 21",
    "type": "mc",
    "kind": "calc",
    "q": "<code>Square(3)</code> in ra gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "class Square(val side: Int) {\n    init { print(\"A$side\") }\n    init { print(\"B${side * 2}\") }\n}"
    },
    "opts": [
      "B6A3",
      "A3B6",
      "A3",
      "Lỗi biên dịch vì có nhiều khối init"
    ],
    "ans": 1,
    "hint": "Kiểm tra thứ tự thực thi của các khối init trong lớp Kotlin.",
    "exp": "Đáp án đúng: <b>A3B6</b>. Một lớp Kotlin có thể có nhiều khối <code>init</code> và chúng được thực thi tuần tự từ trên xuống dưới theo thứ tự xuất hiện: khối 1 in <code>A3</code>, khối 2 in <code>B6</code> → <code>A3B6</code>."
  },
  {
    "id": "it4785_gk261_022",
    "chapter": 3,
    "topic": "Jetpack Compose · remember",
    "source": "Đề GK 20261 · Mã đề A · Câu 22",
    "type": "mc",
    "kind": "theory",
    "q": "Trong <code>var result by remember { mutableStateOf(1) }</code>, hàm <code>remember</code> có vai trò gì?",
    "opts": [
      "Tạo state quan sát được",
      "Cho phép đọc/ghi trực tiếp như một biến",
      "Cập nhật cây UI",
      "Lưu object qua các lần recomposition"
    ],
    "ans": 3,
    "hint": "Phân biệt vai trò của remember, mutableStateOf và từ khóa by.",
    "exp": "Đáp án đúng: <b>Lưu object qua các lần recomposition</b>. <code>mutableStateOf(1)</code> tạo state quan sát được, từ khóa <code>by</code> ủy quyền để đọc/ghi trực tiếp như biến, còn <code>remember</code> lưu giữ đối tượng state đó qua các lần recomposition để không bị khởi tạo lại."
  },
  {
    "id": "it4785_gk261_023",
    "chapter": 3,
    "topic": "Jetpack Compose · Layout cơ bản",
    "source": "Đề GK 20261 · Mã đề A · Câu 23",
    "type": "mc",
    "kind": "theory",
    "q": "Layout composable nào sắp xếp các phần tử con theo chiều ngang?",
    "opts": [
      "Box",
      "Column",
      "Row",
      "Nest"
    ],
    "ans": 2,
    "hint": "Nhớ 3 layout composable cơ bản trong Compose.",
    "exp": "Đáp án đúng: <b>Row</b>. Trong Jetpack Compose: <code>Row</code> xếp con theo chiều ngang, <code>Column</code> xếp con theo chiều dọc, và <code>Box</code> xếp chồng các con lên nhau."
  },
  {
    "id": "it4785_gk261_024",
    "chapter": 3,
    "topic": "Tài nguyên Android · strings.xml",
    "source": "Đề GK 20261 · Mã đề A · Câu 24",
    "type": "mc",
    "kind": "theory",
    "q": "Tài nguyên chuỗi <code>app_name</code> trong <code>res/values/strings.xml</code> được tham chiếu trong mã như thế nào?",
    "opts": [
      "R.drawable.app_name",
      "res.values.app_name",
      "R.string.app_name",
      "strings.app_name"
    ],
    "ans": 2,
    "hint": "Cú pháp truy cập tài nguyên chuỗi qua lớp R.",
    "exp": "Đáp án đúng: <b>R.string.app_name</b>. Các tài nguyên chuỗi trong <code>res/values/strings.xml</code> được truy cập thông qua lớp <code>R</code> theo cú pháp <code>R.string.&lt;tên_chuỗi&gt;</code>, tức là <code>R.string.app_name</code>."
  },
  {
    "id": "it4785_gk261_025",
    "chapter": 4,
    "topic": "Compose UI · TextField",
    "source": "Đề GK 20261 · Mã đề A · Câu 25",
    "type": "mc",
    "kind": "theory",
    "q": "Tham số nào của <code>TextField</code> là hàm callback được gọi khi giá trị thay đổi?",
    "opts": [
      "value",
      "label",
      "onValueChange",
      "keyboardOptions"
    ],
    "ans": 2,
    "hint": "Tìm tham số bắt đầu bằng \"on...\" nhận sự kiện thay đổi giá trị.",
    "exp": "Đáp án đúng: <b>onValueChange</b>. <code>TextField</code> nhận <code>value</code> là chuỗi hiển thị hiện tại và <code>onValueChange: (String) -&gt; Unit</code> là lambda callback được gọi mỗi khi người dùng thay đổi nội dung nhập."
  },
  {
    "id": "it4785_gk261_026",
    "chapter": 4,
    "topic": "Compose UI · Checkbox",
    "source": "Đề GK 20261 · Mã đề A · Câu 26",
    "type": "mc",
    "kind": "theory",
    "q": "Trạng thái của <code>Checkbox</code> được điều khiển và cập nhật qua cặp tham số nào?",
    "opts": [
      "selected và onClick",
      "value và onValueChange",
      "enabled và onClick",
      "checked và onCheckedChange"
    ],
    "ans": 3,
    "hint": "Tương tự Switch, Checkbox quản lý trạng thái bật/tắt kiểu Boolean.",
    "exp": "Đáp án đúng: <b>checked và onCheckedChange</b>. <code>Checkbox</code> trong Compose nhận trạng thái Boolean qua <code>checked</code> và callback cập nhật trạng thái qua <code>onCheckedChange</code>."
  },
  {
    "id": "it4785_gk261_027",
    "chapter": 5,
    "topic": "Material Design 3 · MaterialTheme",
    "source": "Đề GK 20261 · Mã đề A · Câu 27",
    "type": "mc",
    "kind": "theory",
    "q": "Cách đọc màu primary từ theme trong Compose là gì?",
    "opts": [
      "MaterialTheme.typography.primary",
      "Color.primary",
      "MaterialTheme.shapes.primary",
      "MaterialTheme.colorScheme.primary"
    ],
    "ans": 3,
    "hint": "Xem lại 3 thuộc tính chính của MaterialTheme: colorScheme, typography, shapes.",
    "exp": "Đáp án đúng: <b>MaterialTheme.colorScheme.primary</b>. Trong Material 3 cho Compose, bảng màu được truy cập qua <code>MaterialTheme.colorScheme</code> (ví dụ <code>MaterialTheme.colorScheme.primary</code>)."
  },
  {
    "id": "it4785_gk261_028",
    "chapter": 4,
    "topic": "Compose State · Recomposition",
    "source": "Đề GK 20261 · Mã đề A · Câu 28",
    "type": "mc",
    "kind": "calc",
    "q": "Điều gì xảy ra khi người dùng nhấn nút Roll?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "@Composable\nfun DiceResult() {\n    var result = 1\n    Column {\n        Text(\"Kết quả: $result\")\n        Button(onClick = { result = 5 }) { Text(\"Roll\") }\n    }\n}"
    },
    "opts": [
      "Text hiển thị \"Kết quả: 5\"",
      "Lỗi biên dịch",
      "Text vẫn hiển thị \"Kết quả: 1\"",
      "Ứng dụng dừng đột ngột"
    ],
    "ans": 2,
    "hint": "Kiểm tra xem biến result có được Compose theo dõi để vẽ lại UI hay không.",
    "exp": "Đáp án đúng: <b>Text vẫn hiển thị \"Kết quả: 1\"</b>. <code>var result = 1</code> là biến cục bộ thông thường, không phải Compose <code>State</code> (như <code>remember { mutableStateOf(1) }</code>). Do đó thay đổi <code>result = 5</code> không kích hoạt recomposition và UI vẫn hiển thị <code>Kết quả: 1</code>."
  },
  {
    "id": "it4785_gk261_029",
    "chapter": 4,
    "topic": "Kotlin Null Safety · Elvis operator",
    "source": "Đề GK 20261 · Mã đề A · Câu 29",
    "type": "mc",
    "kind": "calc",
    "q": "Với <code>amountInput = \"12.5x\"</code>, biến <code>amount</code> có giá trị nào?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "val amount = amountInput.toDoubleOrNull() ?: 0.0"
    },
    "opts": [
      "12.5",
      "null",
      "0.0",
      "NumberFormatException"
    ],
    "ans": 2,
    "hint": "Theo dõi kết quả của toDoubleOrNull() khi chuỗi có ký tự chữ và toán tử Elvis ?:.",
    "exp": "Đáp án đúng: <b>0.0</b>. Chuỗi <code>\"12.5x\"</code> không phải số hợp lệ nên <code>toDoubleOrNull()</code> trả về <code>null</code> (không ném ngoại lệ). Toán tử Elvis <code>?: 0.0</code> thay thế <code>null</code> bằng <code>0.0</code>."
  },
  {
    "id": "it4785_gk261_030",
    "chapter": 4,
    "topic": "Compose UI · KeyboardOptions",
    "source": "Đề GK 20261 · Mã đề A · Câu 30",
    "type": "mc",
    "kind": "theory",
    "q": "Ô nhập email cần bàn phím kiểu số và nút hành động Done. Giá trị nào đúng cho tham số <code>keyboardOptions</code>?",
    "opts": [
      "KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Done)",
      "KeyboardOptions(keyboardType = ImeAction.Done, imeAction = KeyboardType.Email)",
      "KeyboardOptions(visualTransformation = KeyboardType.Number)",
      "KeyboardOptions(imeAction = KeyboardType.Number)"
    ],
    "ans": 0,
    "hint": "Kiểm tra kỹ tên tham số và kiểu enum KeyboardType / ImeAction.",
    "exp": "Đáp án đúng: <b>KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Done)</b>. Phương án A là lựa chọn duy nhất đúng cả tên tham số lẫn kiểu dữ liệu khớp yêu cầu \"bàn phím kiểu số và nút hành động Done\" trong đề bài (<code>keyboardType = KeyboardType.Number</code>, <code>imeAction = ImeAction.Done</code>). Phương án B bị hoán đổi tên tham số và kiểu (<code>ImeAction</code> gán vào <code>keyboardType</code> và ngược lại). (Đề gốc in chữ \"Ô nhập email cần bàn phím kiểu số...\".)"
  },
  {
    "id": "it4785_gk261_031",
    "chapter": 4,
    "topic": "Compose UI · Slider state",
    "source": "Đề GK 20261 · Mã đề A · Câu 31",
    "type": "mc",
    "kind": "theory",
    "q": "Khai báo state nào phù hợp cho <code>Slider</code> có <code>valueRange = 0f..100f</code> và giá trị ban đầu 50?",
    "opts": [
      "var volume by remember { mutableIntStateOf(50) }",
      "var volume by remember { mutableFloatStateOf(50f) }",
      "var volume by remember { mutableStateOf(\"50\") }",
      "var volume = 50f"
    ],
    "ans": 1,
    "hint": "Chú ý kiểu dữ liệu của valueRange trên Slider.",
    "exp": "Đáp án đúng: <b>var volume by remember { mutableFloatStateOf(50f) }</b>. Composable <code>Slider</code> nhận giá trị kiểu <code>Float</code> (khớp <code>valueRange = 0f..100f</code>) và cần được bọc trong <code>remember</code> để kích hoạt recomposition khi kéo thanh trượt."
  },
  {
    "id": "it4785_gk261_032",
    "chapter": 5,
    "topic": "Compose Lists · LazyColumn padding",
    "source": "Đề GK 20261 · Mã đề A · Câu 32",
    "type": "mc",
    "kind": "theory",
    "q": "Đoạn mã sau có vấn đề gì nếu mục tiêu là mỗi thẻ cách nhau và cách mép?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "LazyColumn(modifier = Modifier.padding(8.dp)) {\n    items(affirmationList) { affirmation ->\n        AffirmationCard(affirmation = affirmation)\n    }\n}"
    },
    "opts": [
      "Padding áp lên toàn bộ danh sách nên các thẻ vẫn sát nhau",
      "Mỗi thẻ tự cách nhau 8dp",
      "Lỗi biên dịch vì LazyColumn không nhận modifier",
      "Padding bị bỏ qua hoàn toàn"
    ],
    "ans": 0,
    "hint": "Phân biệt padding lên container danh sách và khoảng cách giữa từng item.",
    "exp": "Đáp án đúng: <b>Padding áp lên toàn bộ danh sách nên các thẻ vẫn sát nhau</b>. <code>Modifier.padding(8.dp)</code> đặt trực tiếp trên <code>LazyColumn</code> chỉ tạo khoảng đệm ở viền ngoài toàn bộ danh sách; muốn các thẻ cách nhau cần thêm <code>verticalArrangement = Arrangement.spacedBy(...)</code> hoặc đặt padding trên từng item."
  },
  {
    "id": "it4785_gk261_033",
    "chapter": 5,
    "topic": "Compose Lists · GridCells.Fixed",
    "source": "Đề GK 20261 · Mã đề A · Câu 33",
    "type": "mc",
    "kind": "calc",
    "q": "<code>LazyVerticalGrid(columns = GridCells.Fixed(2))</code> hiển thị 7 mục. Lưới có bao nhiêu hàng?",
    "opts": [
      "3",
      "3,5",
      "7",
      "4"
    ],
    "ans": 3,
    "hint": "Số hàng phải là số nguyên chứa đủ cả 7 mục.",
    "exp": "Đáp án đúng: <b>4</b>. Với 2 cột cố định và 7 phần tử: 3 hàng đầu chứa 6 phần tử, phần tử thứ 7 nằm ở hàng thứ 4 (<code>ceil(7 / 2) = 4</code> hàng)."
  },
  {
    "id": "it4785_gk261_034",
    "chapter": 5,
    "topic": "Compose Lists · GridCells.Adaptive",
    "source": "Đề GK 20261 · Mã đề A · Câu 34",
    "type": "mc",
    "kind": "calc",
    "q": "Một lưới dùng <code>GridCells.Adaptive(minSize = 128.dp)</code> trên màn hình rộng 400dp (bỏ qua padding). Lưới có bao nhiêu cột?",
    "opts": [
      "3",
      "4",
      "2",
      "1"
    ],
    "ans": 0,
    "hint": "Mỗi cột phải đạt độ rộng tối thiểu 128dp.",
    "exp": "Đáp án đúng: <b>3</b>. <code>GridCells.Adaptive</code> bố trí tối đa số cột sao cho mỗi cột rộng ít nhất <code>minSize</code>: <code>floor(400 / 128) = floor(3.125) = 3</code> cột (nếu 4 cột thì mỗi cột chỉ rộng 100dp &lt; 128dp)."
  },
  {
    "id": "it4785_gk261_035",
    "chapter": 5,
    "topic": "Compose UI · Image ContentScale",
    "source": "Đề GK 20261 · Mã đề A · Câu 35",
    "type": "mc",
    "kind": "theory",
    "q": "<code>Image</code> sau được hiển thị như thế nào trong <code>Card</code>?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "Image(\n    painter = painterResource(affirmation.imageResourceId),\n    contentDescription = null,\n    modifier = Modifier.fillMaxWidth().height(194.dp),\n    contentScale = ContentScale.Crop\n)"
    },
    "opts": [
      "Ảnh giữ kích thước gốc, rộng 194dp",
      "Ảnh cao 194dp, rộng bằng ảnh gốc, hai bên có khoảng trống",
      "Ảnh lấp đầy toàn bộ màn hình",
      "Ảnh rộng hết chiều ngang, cao 194dp, phần thừa bị cắt để lấp đầy khung"
    ],
    "ans": 3,
    "hint": "Nhớ cách hoạt động của ContentScale.Crop so với Fit.",
    "exp": "Đáp án đúng: <b>Ảnh rộng hết chiều ngang, cao 194dp, phần thừa bị cắt để lấp đầy khung</b>. <code>fillMaxWidth().height(194.dp)</code> định khung ảnh rộng hết chiều ngang Card và cao 194dp; <code>ContentScale.Crop</code> giữ nguyên tỷ lệ ảnh, phóng/thu để lấp đầy khung và cắt phần dư bên ngoài."
  },
  {
    "id": "it4785_gk261_036",
    "chapter": 4,
    "topic": "Kiểm thử Android · Unit Test",
    "source": "Đề GK 20261 · Mã đề A · Câu 36",
    "type": "mc",
    "kind": "calc",
    "q": "Giả sử <code>calculateTip</code> bị viết nhầm thành <code>return amount * tipPercent / 10</code>. Test <code>assertEquals(20.0, actual, 0.001)</code> với <code>amount = 100.0</code> và <code>tipPercent = 20.0</code> cho kết quả gì?",
    "opts": [
      "Test đạt vì có sai số cho phép 0.001",
      "Test không đạt",
      "Lỗi biên dịch",
      "Test bị bỏ qua"
    ],
    "ans": 1,
    "hint": "Tính giá trị actual từ công thức bị viết nhầm rồi so sánh với 20.0.",
    "exp": "Đáp án đúng: <b>Test không đạt</b>. Với công thức sai, <code>actual = 100.0 * 20.0 / 10 = 200.0</code>. Chênh lệch so với giá trị kỳ vọng <code>20.0</code> là <code>180.0 &gt; 0.001</code> nên assertion thất bại (test không đạt)."
  },
  {
    "id": "it4785_gk261_037",
    "chapter": 3,
    "topic": "Jetpack Compose · Annotation",
    "source": "Đề GK 20261 · Mã đề A · Câu 37",
    "type": "mc",
    "kind": "theory",
    "q": "Trong Jetpack Compose, hàm mô tả giao diện người dùng được đánh dấu bằng chú thích nào?",
    "opts": [
      "@Preview",
      "@Composable",
      "@Compose",
      "@UIElement"
    ],
    "ans": 1,
    "hint": "Phân biệt annotation đánh dấu hàm UI và annotation xem trước trong Android Studio.",
    "exp": "Đáp án đúng: <b>@Composable</b>. Annotation <code>@Composable</code> báo cho Compose compiler rằng hàm đó mô tả một phần giao diện người dùng."
  },
  {
    "id": "it4785_gk261_038",
    "chapter": 4,
    "topic": "Compose State · Property delegation",
    "source": "Đề GK 20261 · Mã đề A · Câu 38",
    "type": "mc",
    "kind": "theory",
    "q": "Với khai báo <code>var records by remember { mutableStateOf&lt;Set&lt;Any&gt;&gt;(emptySet()) }</code>, biến <code>records</code> được đọc/ghi với kiểu nào?",
    "opts": [
      "MutableState&lt;Set&lt;Any&gt;&gt;",
      "Any",
      "List&lt;Any&gt;",
      "Set&lt;Any&gt;"
    ],
    "ans": 3,
    "hint": "Phân biệt khai báo bằng dấu = và ủy quyền bằng từ khóa by.",
    "exp": "Đáp án đúng: <b>Set&lt;Any&gt;</b>. Toán tử ủy quyền thuộc tính <code>by</code> tự động gọi <code>getValue</code>/<code>setValue</code> trên <code>MutableState&lt;Set&lt;Any&gt;&gt;</code>, nên biến <code>records</code> được đọc/ghi trực tiếp với kiểu <code>Set&lt;Any&gt;</code>."
  },
  {
    "id": "it4785_gk261_039",
    "chapter": 4,
    "topic": "Compose State · Stateless Composable",
    "source": "Đề GK 20261 · Mã đề A · Câu 39",
    "type": "mc",
    "kind": "calc",
    "q": "Cho <code>Counter</code> stateless (nút hiển thị <code>\"Count: $count\"</code> và gọi <code>onIncrement</code> khi nhấn). Người dùng nhấn mỗi nút 3 lần. Ba nút hiển thị gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "@Composable\nfun CounterApp() {\n    var counter1 by remember { mutableIntStateOf(1) }\n    var counter2 by remember { mutableIntStateOf(1) }\n    var counter3 by remember { mutableIntStateOf(2) }\n    Column {\n        Counter(\"Đếm số tự nhiên\", counter1) {}\n        Counter(\"Đếm số lẻ\", counter2) {}\n        Counter(\"Đếm số chẵn\", counter3) {}\n    }\n}"
    },
    "opts": [
      "Count: 4, Count: 4, Count: 5",
      "Count: 3, Count: 3, Count: 3",
      "Count: 1, Count: 1, Count: 2",
      "Count: 4, Count: 4, Count: 4"
    ],
    "ans": 2,
    "hint": "Kiểm tra nội dung các lambda trailing {} được truyền vào từng Counter.",
    "exp": "Đáp án đúng: <b>Count: 1, Count: 1, Count: 2</b>. Cả ba lời gọi <code>Counter(...)</code> đều truyền lambda <code>onIncrement</code> rỗng <code>{}</code> nên không có state nào thay đổi khi nhấn. Giá trị hiển thị vẫn giữ nguyên ban đầu: <code>1, 1, 2</code>."
  },
  {
    "id": "it4785_gk261_040",
    "chapter": 4,
    "topic": "Compose UI · PasswordVisualTransformation",
    "source": "Đề GK 20261 · Mã đề A · Câu 40",
    "type": "mc",
    "kind": "calc",
    "q": "Người dùng nhập <code>\"abc123\"</code> vào ô mật khẩu. Lệnh <code>Text(\"Độ dài: ${password.length}, giá trị: $password\")</code> hiển thị nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "var password by remember { mutableStateOf(\"\") }\nTextField(\n    value = password,\n    onValueChange = { password = it },\n    singleLine = true,\n    visualTransformation = PasswordVisualTransformation()\n)\nText(\"Độ dài: ${password.length}, giá trị: $password\")"
    },
    "opts": [
      "Độ dài: 6, giá trị: ••••••",
      "Độ dài: 0, giá trị: (rỗng)",
      "Không hiển thị gì vì singleLine = true",
      "Độ dài: 6, giá trị: abc123"
    ],
    "ans": 3,
    "hint": "VisualTransformation chỉ tác động lên lớp hiển thị hay thay đổi cả dữ liệu state?",
    "exp": "Đáp án đúng: <b>Độ dài: 6, giá trị: abc123</b>. <code>PasswordVisualTransformation()</code> chỉ thay đổi cách hiển thị ký tự thành dấu chấm bên trong <code>TextField</code>, không mã hóa hay thay đổi chuỗi gốc lưu trong state <code>password</code>. Do đó <code>Text</code> bên dưới vẫn in ra giá trị thật <code>abc123</code> với độ dài 6."
  },
  {
    "id": "it4785_old_006",
    "chapter": 9,
    "topic": "Code Completion · JSONObject",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15427 (1/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Để phân tích chuỗi JSON <code>str</code> thành đối tượng trong Android (package <code>org.json</code>), điền <b>tên lớp</b> cần dùng vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "ParseJson.java",
      "code": "String str = \"{\\\"name\\\":\\\"John\\\", \\\"age\\\":30, \\\"city\\\":\\\"New York\\\"}\";\n/*[1]*/ j = new /*[1]*/(str);\nString name = j.getString(\"name\");\nint age = j.getInt(\"age\");"
    },
    "ans": "JSONObject",
    "acceptText": [
      "jsonobject"
    ],
    "disp": "JSONObject",
    "hint": "Chuỗi bắt đầu bằng dấu ngoặc nhọn { ... } là một đối tượng JSON, không phải mảng JSONArray.",
    "exp": "<b>JSONObject</b> (thuộc <code>org.json.JSONObject</code>) biểu diễn một đối tượng JSON <code>{ key: value }</code>. Sau đó lấy trường bằng <code>getString()</code>, <code>getInt()</code>, v.v."
  },
  {
    "id": "it4785_old_007",
    "chapter": 9,
    "topic": "Code Completion · JSONObject getInt",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15427 (2/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Điền <b>tên phương thức</b> để đọc giá trị số nguyên <code>age</code> từ đối tượng <code>JSONObject j</code> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "ParseJsonAge.java",
      "code": "JSONObject j = new JSONObject(str);\nString name = j.getString(\"name\");\nint age = j./*[1]*/(\"age\");"
    },
    "ans": "getInt",
    "acceptText": [
      "getint"
    ],
    "disp": "getInt",
    "hint": "Tương tự getString() cho kiểu String.",
    "exp": "Để lấy giá trị kiểu <code>int</code> theo khóa từ <code>JSONObject</code>, gọi <b>j.getInt(\"age\")</b>."
  },
  {
    "id": "it4785_old_011",
    "chapter": 9,
    "topic": "Code Completion · HttpURLConnection",
    "source": "Ngân hàng IT4785 (điền code) · Câu 17505 (1/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Đoạn mã sau tải file MP3 từ Internet về Internal Storage. Điền <b>phương thức</b> trả về kích thước file (tính bằng byte) của <code>HttpURLConnection con</code> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "DownloadFile.java",
      "code": "URL url = new URL(\"https://example.com/test.mp3\");\nHttpURLConnection con = (HttpURLConnection) url.openConnection();\ncon.setRequestMethod(\"GET\");\nLog.v(\"TAG\", \"Code: \" + con.getResponseCode());\nLog.v(\"TAG\", \"Size: \" + con./*[1]*/());"
    },
    "ans": "getContentLength",
    "acceptText": [
      "getcontentlength",
      "getcontentlengthlong"
    ],
    "disp": "getContentLength",
    "hint": "Tương ứng với HTTP header Content-Length.",
    "exp": "<b>con.getContentLength()</b> trả về giá trị trường header <code>Content-Length</code> (số byte của file tải về)."
  },
  {
    "id": "it4785_old_012",
    "chapter": 9,
    "topic": "Code Completion · InputStream / FileOutputStream",
    "source": "Ngân hàng IT4785 (điền code) · Câu 17505 (2/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Tiếp nối bài tải file MP3, điền <b>phương thức</b> lấy luồng dữ liệu đầu vào từ kết nối HTTP <code>con</code> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "DownloadStream.java",
      "code": "InputStream iStream = con./*[1]*/();\nFileOutputStream oStream = openFileOutput(\"test.mp3\", MODE_PRIVATE);\nbyte[] buffer = new byte[1024];\nint len;\nwhile ((len = iStream.read(buffer)) != -1)\n    oStream.write(buffer, 0, len);\noStream.close();\niStream.close();"
    },
    "ans": "getInputStream",
    "acceptText": [
      "getinputstream"
    ],
    "disp": "getInputStream",
    "hint": "Đọc dữ liệu tải về từ server dùng InputStream.",
    "exp": "<b>con.getInputStream()</b> mở luồng byte đọc nội dung phản hồi (body) từ máy chủ HTTP."
  },
  {
    "id": "it4785_old_013",
    "chapter": 1,
    "topic": "Đề GK 20231 · Kotlin Default Return Type",
    "source": "Đề GK 20231 · #ba6075",
    "type": "mc",
    "q": "Kiểu trả về mặc định của một hàm (function) trong Kotlin khi không khai báo kiểu trả về là gì?",
    "opts": [
      "Unit",
      "Double",
      "void",
      "Int"
    ],
    "ans": 0,
    "hint": "Kotlin không dùng từ khóa void như Java/C.",
    "exp": "Mặc định mọi hàm Kotlin không chỉ định kiểu trả về đều trả về <b>Unit</b> (tương đương <code>void</code> trong Java nhưng là một singleton object thực thụ)."
  },
  {
    "id": "it4785_old_014",
    "chapter": 1,
    "topic": "Đề GK 20231 · Kotlin when statement",
    "source": "Đề GK 20231 · #76c978 · Đề GK 20241 · 154043 · Câu 15",
    "type": "mc",
    "q": "Câu lệnh <code>when</code> trong Kotlin tương đương với cấu trúc điều khiển nào trong Java / C / C++?",
    "opts": [
      "continue",
      "break",
      "switch",
      "if"
    ],
    "ans": 2,
    "hint": "So sánh một giá trị với nhiều nhánh điều kiện.",
    "exp": "<code>when</code> trong Kotlin là phiên bản mạnh mẽ và linh hoạt hơn của câu lệnh <b>switch</b> trong Java/C."
  },
  {
    "id": "it4785_old_021",
    "chapter": 7,
    "topic": "Đề GK 20231 · Dialog che một phần Activity",
    "source": "Đề GK 20231 · #311261",
    "type": "mc",
    "q": "Khi một hộp thoại (dialog) xuất hiện và che khuất <b>một phần</b> màn hình của Activity, phương thức vòng đời nào sẽ được gọi?",
    "opts": [
      "onDestroy() vì Activity không còn được tương tác.",
      "onPause() vì Activity mất focus nhưng vẫn còn nhìn thấy một phần.",
      "onStop() vì Activity bị che khuất hoàn toàn.",
      "onPause() và onStop() cùng lúc."
    ],
    "ans": 1,
    "hint": "Phân biệt 'mất focus' và 'không còn nhìn thấy'.",
    "exp": "Vì Activity vẫn nhìn thấy ở phía sau hộp thoại, hệ thống chỉ gọi <b>onPause()</b>, KHÔNG gọi <code>onStop()</code>."
  },
  {
    "id": "it4785_old_025",
    "chapter": 6,
    "topic": "Đề GK 20231 · Implicit Intent sai",
    "source": "Đề GK 20231 · #865fie · Đề GK 20201 · Đề 1 · Câu 15",
    "type": "mc",
    "q": "Phát biểu nào sau đây là <b>SAI</b> về Intent (đặc biệt là Implicit Intent)?",
    "opts": [
      "Intent được kích hoạt bằng phương thức startActivity().",
      "Để gọi Implicit Intent, bạn BẮT BUỘC phải biết tên lớp của Activity đích.",
      "Explicit Intent yêu cầu chỉ rõ class của Activity muốn mở.",
      "Android runtime có thể hiển thị hộp thoại chọn ứng dụng nếu có nhiều app đáp ứng được Implicit Intent."
    ],
    "ans": 1,
    "hint": "Biết rõ tên class đích là đặc trưng của Explicit Intent, KHÔNG phải Implicit Intent.",
    "exp": "<b>Implicit Intent</b> chỉ mô tả hành động (action) và dữ liệu (data/URI), KHÔNG cần biết tên class của Activity đích. Phát biểu khẳng định bắt buộc phải biết tên class đích là <b>SAI</b> (đó là đặc trưng của Explicit Intent)."
  },
  {
    "id": "it4785_old_026",
    "chapter": 6,
    "topic": "Đề GK 20231 · Implicit Intent Code",
    "source": "Đề GK 20231 · #fbb3e2 · #0f1c53",
    "type": "mc",
    "q": "Cho đoạn mã Kotlin gửi tin nhắn SMS sau. Giá trị thích hợp nhất để điền vào chỗ trống <code>[ ]</code> là gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "SmsIntent.kt",
      "code": "val intent = Intent([ ], Uri.parse(\"smsto:123456789\"))\nintent.putExtra(\"sms_body\", \"hello\")\nstartActivity(intent)"
    },
    "opts": [
      "Intent.ACTION_SENDTO",
      "Intent.ACTION_SEND_SMS",
      "Intent.ACTION_SEND",
      "Intent.ACTION_SEND_MULTIPLE"
    ],
    "ans": 0,
    "hint": "Hành động mở ứng dụng nhắn tin kèm URI smsto: để người dùng xác nhận gửi.",
    "exp": "<b>Intent.ACTION_SENDTO</b> (hoặc <code>ACTION_VIEW</code> với scheme <code>sms:</code>/<code>smsto:</code>) dùng để gửi dữ liệu tới một địa chỉ xác định trong URI mà không yêu cầu quyền gọi trực tiếp."
  },
  {
    "id": "it4785_old_027",
    "chapter": 6,
    "topic": "Đề GK 20231 · Intent mở web",
    "source": "Đề GK 20231 · #9450be",
    "type": "mc",
    "q": "Để phân tích chuỗi địa chỉ website thành đối tượng <code>Uri</code> cho Implicit Intent trong Kotlin, đoạn mã chuẩn là:",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "OpenWeb.kt",
      "code": "val address = [1].parse(\"https://soict.hust.edu.vn\")\nval intent = Intent([2], address)\nstartActivity(intent)"
    },
    "opts": [
      "[1] = Uri, [2] = Intent.ACTION_VIEW",
      "[1] = URL, [2] = Intent.ACTION_OPEN",
      "[1] = String, [2] = Intent.ACTION_SEND",
      "[1] = HttpUrl, [2] = Intent.ACTION_BROWSER"
    ],
    "ans": 0,
    "hint": "Intent nhận tham số thứ 2 kiểu android.net.Uri.",
    "exp": "Sử dụng <b>Uri.parse(\"https://...\")</b> kết hợp với hành động chuẩn <b>Intent.ACTION_VIEW</b> để mở trình duyệt."
  },
  {
    "id": "it4785_old_028",
    "chapter": 2,
    "topic": "Đề GK 20231 · Abstract Class Kotlin",
    "source": "Đề GK 20231 · #716dd3",
    "type": "ms",
    "q": "Chọn TẤT CẢ các phát biểu <b>ĐÚNG</b> về lớp trừu tượng (<code>abstract class</code>) trong Kotlin:",
    "opts": [
      "Có thể được lớp con kế thừa và cài đặt các thành viên trừu tượng.",
      "Có thể khai báo cả thuộc tính/phương thức trừu tượng lẫn phương thức đã có phần cài đặt.",
      "Có thể khởi tạo trực tiếp đối tượng bằng từ khóa gọi constructor của lớp abstract.",
      "Lớp abstract mặc định có thể được kế thừa bởi lớp con."
    ],
    "ans": [
      0,
      1,
      3
    ],
    "hint": "Không thể tạo instance trực tiếp từ một abstract class.",
    "exp": "Lớp <code>abstract</code> không thể khởi tạo trực tiếp đối tượng; nó mặc định mở để kế thừa và có thể chứa cả thành viên trừu tượng lẫn cụ thể."
  },
  {
    "id": "it4785_old_029",
    "chapter": 2,
    "topic": "Đề GK 20231 · Khởi tạo đối tượng",
    "source": "Đề GK 20231 · #23f10d",
    "type": "sa",
    "saMode": "text",
    "q": "Điền từ khóa tiếng Anh còn thiếu: <i>\"The [___] is called when you create an instance of a class.\"</i>",
    "ans": "constructor",
    "acceptText": [
      "constructor",
      "hàm tạo",
      "ham tao"
    ],
    "disp": "constructor",
    "hint": "Trong Kotlin có primary constructor và secondary constructor.",
    "exp": "<b>Constructor</b> (hàm khởi tạo) được gọi tự động mỗi khi tạo một thể hiện (instance) mới của lớp."
  },
  {
    "id": "it4785_old_030",
    "chapter": 3,
    "topic": "Đề GK 20231 · Toast vs Logcat",
    "source": "Đề GK 20231 · #5421c",
    "type": "mc",
    "q": "Khi gỡ lỗi (debug) ứng dụng Android, phát biểu nào sau đây là ĐÚNG về sự khác biệt giữa <code>Toast</code> và <code>Logcat</code>?",
    "opts": [
      "Toast hiển thị thông điệp tạm thời trên màn hình thiết bị, còn Logcat ghi log chi tiết trên máy tính phát triển.",
      "Toast chỉ dùng được trên thiết bị thật, không chạy trên máy ảo AVD.",
      "Logcat hiển thị hộp thoại popup chặn thao tác người dùng.",
      "Logcat chỉ ghi được lỗi mức ERROR."
    ],
    "ans": 0,
    "hint": "Logcat hỗ trợ các mức Verbose, Debug, Info, Warn, Error, Assert.",
    "exp": "<b>Toast</b> hiện thông báo ngắn trực tiếp trên thiết bị người dùng, còn <b>Logcat</b> ghi nhật ký theo mức độ (<code>Log.v/d/i/w/e</code>) để lập trình viên theo dõi trong Android Studio."
  },
  {
    "id": "it4785_old_035",
    "chapter": 1,
    "topic": "Đề GK 20231 · Cách tiếp cận phát triển Android",
    "source": "Đề GK 20231 · #0af446",
    "type": "ms",
    "q": "Những cách tiếp cận hoặc ngôn ngữ nào có thể dùng để phát triển ứng dụng Android?",
    "opts": [
      "Native approach: Java/Kotlin",
      "Web-based approach",
      "Universal Windows Platform (UWP) approach",
      "Objective-C",
      "Flutter"
    ],
    "ans": [
      0,
      1,
      4
    ],
    "hint": "UWP dành cho hệ sinh thái Windows; Objective-C dành cho iOS/macOS.",
    "exp": "Ứng dụng Android có thể được phát triển bằng <b>Native (Java/Kotlin)</b>, <b>Web-based (hybrid/PWA)</b> hoặc đa nền tảng như <b>Flutter</b>. UWP là của Windows và Objective-C là của Apple."
  },
  {
    "id": "it4785_old_037",
    "chapter": 7,
    "topic": "Đề GK 20231 · onSaveInstanceState",
    "source": "Đề GK 20231 · #0bd251",
    "type": "mc",
    "q": "Việc ghi đè phương thức <code>onSaveInstanceState()</code> KHÔNG phù hợp trong tình huống nào?",
    "opts": [
      "Lưu một số trạng thái của Activity để khôi phục khi thiết bị thay đổi cấu hình",
      "Lưu một số trạng thái của Activity để khôi phục khi người dùng xoay màn hình",
      "Lưu một số trạng thái của Activity để khôi phục khi người dùng đổi ngôn ngữ thiết bị",
      "Lưu dữ liệu vào thẻ nhớ SD để sử dụng lâu dài về sau"
    ],
    "ans": 3,
    "hint": "Bundle của onSaveInstanceState chỉ giữ dữ liệu tạm thời nhỏ trong bộ nhớ phiên làm việc.",
    "exp": "<code>onSaveInstanceState()</code> chỉ dùng cho dữ liệu trạng thái UI nhỏ và tạm thời khi Activity bị tạo lại do đổi cấu hình hoặc hệ thống thu hồi. Để <b>lưu lâu dài trên thẻ nhớ SD / đĩa</b> phải dùng file storage, DataStore hoặc SQLite/Room."
  },
  {
    "id": "it4785_old_038",
    "chapter": 7,
    "topic": "Đề GK 20231 · Kết thúc Activity",
    "source": "Đề GK 20231 · #0d0692 · Đề GK 20211 · Lớp 128730 · Câu 29",
    "type": "mc",
    "q": "Phương thức nào được gọi để đóng/kết thúc (shutdown/finish) một Activity hiện tại?",
    "opts": [
      "destroy()",
      "finish()",
      "dispose()",
      "finishActivity()"
    ],
    "ans": 1,
    "hint": "Không gọi trực tiếp callback vòng đời onDestroy().",
    "exp": "Gọi <b>finish()</b> để yêu cầu hệ thống đóng Activity hiện tại và loại nó khỏi back stack; hệ thống sau đó sẽ tự động gọi <code>onPause()</code> → <code>onStop()</code> → <code>onDestroy()</code>."
  },
  {
    "id": "it4785_old_039",
    "chapter": 1,
    "topic": "Đề GK 20231 · Tính linh hoạt của Android",
    "source": "Đề GK 20231 · #15c61a",
    "type": "mc",
    "q": "Đâu là điểm linh hoạt của thiết bị Android so với thiết bị iOS?",
    "opts": [
      "Dữ liệu người dùng được bảo mật hơn",
      "Có thể kết nối với nhiều thiết bị ngoại vi như chuột hoặc bàn phím",
      "Sao lưu và khôi phục dữ liệu dễ dàng với dịch vụ đám mây",
      "Cho phép cài đặt ứng dụng từ nguồn bên thứ ba"
    ],
    "ans": 3,
    "hint": "Android hỗ trợ sideloading file APK ngoài Google Play Store.",
    "exp": "Điểm linh hoạt nổi bật của Android so với iOS là <b>cho phép cài đặt ứng dụng từ nguồn bên thứ ba</b> (ngoài kho ứng dụng Google Play Store)."
  },
  {
    "id": "it4785_old_040",
    "chapter": 3,
    "topic": "Đề GK 20231 · Biểu tượng ứng dụng & Mật độ màn hình",
    "source": "Đề GK 20231 · #167926",
    "type": "ms",
    "q": "Những phát biểu nào sau đây là ĐÚNG về biểu tượng ứng dụng (app icons) và tài nguyên ảnh trong Android?",
    "opts": [
      "Chỉ cần cung cấp duy nhất một ảnh bitmap là đủ để icon hiển thị sắc nét trên mọi thiết bị Android.",
      "mdpi, hdpi, xhdpi, xxhdpi và xxxhdpi là các qualifier mật độ màn hình cho thư mục tài nguyên.",
      "Adaptive icons gồm hai lớp foreground và background, kèm mặt nạ do OEM áp dụng lên trên.",
      "Vector drawables chỉ hoạt động ở một mật độ màn hình cố định và không nên co giãn."
    ],
    "ans": [
      1,
      2
    ],
    "hint": "Vector drawable co giãn không vỡ nét; ảnh bitmap cần nhiều mật độ.",
    "exp": "Các hậu tố <b>mdpi/hdpi/xhdpi/xxhdpi/xxxhdpi</b> phân loại tài nguyên bitmap theo mật độ điểm ảnh, và <b>Adaptive icons</b> tách lớp foreground/background để OEM áp mặt nạ. Vector drawable có thể co giãn sắc nét trên mọi mật độ."
  },
  {
    "id": "it4785_old_041",
    "chapter": 6,
    "topic": "Đề GK 20231 · Phát biểu sai về Intent",
    "source": "Đề GK 20231 · #1d1720",
    "type": "mc",
    "q": "Phát biểu nào sau đây là SAI về Intent trong Android?",
    "opts": [
      "Intent được thực thi thông qua phương thức startActivity().",
      "Implicit intent luôn khiến hệ thống hỏi người dùng nên mở ứng dụng nào.",
      "Explicit intent yêu cầu chỉ rõ lớp của Activity muốn mở.",
      "Cả implicit và explicit intent đều cho phép ứng dụng mở một Activity khác."
    ],
    "ans": 1,
    "hint": "Điều gì xảy ra nếu chỉ có duy nhất 1 ứng dụng khớp với Implicit Intent?",
    "exp": "Nếu chỉ có một ứng dụng đáp ứng Implicit Intent, hệ thống sẽ mở thẳng ứng dụng đó chứ KHÔNG hiện hộp thoại chọn app (app chooser). Cho nên phát biểu &quot;<b>Implicit intent luôn khiến hệ thống hỏi người dùng nên mở ứng dụng nào</b>&quot; là <b>SAI</b>."
  },
  {
    "id": "it4785_old_043",
    "chapter": 1,
    "topic": "Đề GK 20231 · Thách thức phát triển Android",
    "source": "Đề GK 20231 · #53c0b3 · Đề GK 20241 · 154043 · Câu 2",
    "type": "mc",
    "q": "Ý kiến nào KHÔNG phải là một thách thức khi lập trình ứng dụng Android?",
    "opts": [
      "Lập trình viên phải sử dụng công cụ lập trình trên các hệ điều hành khác nhau.",
      "Ứng dụng cần tương thích với nhiều phiên bản hệ điều hành Android khác nhau.",
      "Ứng dụng cần thiết kế phù hợp với nhiều độ phân giải màn hình khác nhau.",
      "Mã nguồn và dữ liệu người dùng cần được bảo mật."
    ],
    "ans": 0,
    "hint": "Android Studio chạy đồng nhất trên Windows, macOS và Linux.",
    "exp": "Phát biểu &quot;<b>Lập trình viên phải sử dụng công cụ lập trình trên các hệ điều hành khác nhau</b>&quot; là ưu điểm (dùng Android Studio linh hoạt trên Windows, macOS, Linux), KHÔNG phải thách thức. Ba mục còn lại (tương thích phiên bản, đa độ phân giải, bảo mật) đều là thách thức thực tế."
  },
  {
    "id": "it4785_old_044",
    "chapter": 3,
    "topic": "Đề GK 20231 · Hệ thống build Gradle",
    "source": "Đề GK 20231 · #5775e0",
    "type": "ms",
    "q": "Những phát biểu nào sau đây là ĐÚNG về Gradle trong Android Studio?",
    "opts": [
      "Gradle là hệ thống build tự động được Android Studio sử dụng để biên dịch ứng dụng.",
      "Gradle xử lý việc cài đặt ứng dụng của bạn lên thiết bị.",
      "Tập tin build.gradle của ứng dụng được viết bằng XML.",
      "Bạn có thể cấu hình các tùy chọn đặc thù Android cho dự án trong build.gradle của module app.",
      "Cấu hình Gradle không thể thay đổi sau khi tạo dự án."
    ],
    "ans": [
      0,
      1,
      3
    ],
    "hint": "build.gradle dùng Groovy hoặc Kotlin DSL (không phải XML) và có thể chỉnh sửa bất cứ lúc nào.",
    "exp": "Các phát biểu đúng là: <b>Gradle là hệ thống build tự động được Android Studio sử dụng để biên dịch ứng dụng.</b>, <b>Gradle xử lý việc cài đặt ứng dụng của bạn lên thiết bị.</b> (dưới nền Android Gradle Plugin ủy quyền tác vụ cài đặt qua ADB), và <b>Bạn có thể cấu hình các tùy chọn đặc thù Android cho dự án trong build.gradle của module app.</b> File <code>build.gradle</code> viết bằng Groovy/Kotlin DSL chứ không phải XML, và có thể chỉnh sửa sau khi tạo project."
  },
  {
    "id": "it4785_old_045",
    "chapter": 1,
    "topic": "Đề GK 20231 · Ngôn ngữ lập trình Android native",
    "source": "Đề GK 20231 · #59a05d",
    "type": "ms",
    "q": "Những ngôn ngữ nào có thể được dùng để lập trình ứng dụng Android dạng native?",
    "opts": [
      "Java",
      "HTML, CSS, JavaScript",
      "Kotlin",
      "C/C++"
    ],
    "ans": [
      0,
      2,
      3
    ],
    "hint": "Android hỗ trợ JVM (Java/Kotlin) và NDK (C/C++).",
    "exp": "Các ngôn ngữ lập trình Android <b>native</b> gồm <b>Java</b>, <b>Kotlin</b> và <b>C/C++</b> (thông qua Android NDK). HTML/CSS/JavaScript dành cho hướng web/hybrid."
  },
  {
    "id": "it4785_old_048",
    "chapter": 5,
    "topic": "Đề GK 20231 · Material Components for Android",
    "source": "Đề GK 20231 · #729666",
    "type": "ms",
    "q": "Vì sao nên sử dụng thư viện Material Components for Android?",
    "opts": [
      "Cung cấp các widget tuân theo hướng dẫn Material Design như text field và switch.",
      "Giúp mã nguồn biên dịch nhanh hơn.",
      "Cung cấp các Material theme mặc định để dùng trực tiếp hoặc mở rộng, tùy biến.",
      "Tự động đề xuất cách làm giao diện đẹp hơn trong mã nguồn.",
      "Giúp xây dựng trải nghiệm người dùng đẹp nhanh hơn."
    ],
    "ans": [
      0,
      2,
      4
    ],
    "hint": "Thư viện cung cấp component + theme chuẩn Material Design để tăng tốc dựng UI.",
    "exp": "<b>Material Components</b> cung cấp sẵn widget chuẩn Material Design, các theme mặc định dễ mở rộng và giúp lập trình viên xây dựng UI nhất quán, nhanh chóng hơn. Nó không làm tăng tốc biên dịch hay tự đề xuất thiết kế."
  },
  {
    "id": "it4785_old_049",
    "chapter": 6,
    "topic": "Đề GK 20231 · Mở Activity mới",
    "source": "Đề GK 20231 · #7addd1",
    "type": "mc",
    "q": "Phương thức nào được sử dụng để mở một Activity mới từ Activity hiện tại?",
    "opts": [
      "newActivity",
      "beginActivity",
      "startActivity",
      "openActivity"
    ],
    "ans": 2,
    "hint": "Nhận đối tượng Intent làm tham số.",
    "exp": "Sử dụng <b>startActivity(intent)</b> để khởi chạy một Activity mới từ Activity hiện tại."
  },
  {
    "id": "it4785_old_050",
    "chapter": 6,
    "topic": "Đề GK 20231 · Null safety với intent.extras",
    "source": "Đề GK 20231 · #7be67c",
    "type": "mc",
    "q": "Một Activity chạy đoạn mã Kotlin sau trong <code>onCreate()</code>. Chuyện gì sẽ xảy ra nếu thuộc tính <code>intent</code> bị <code>null</code>?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "NullIntent.kt",
      "code": "val message = intent.extras?.getString(\"message\").toString()"
    },
    "opts": [
      "Ứng dụng không bị crash vì extras được truy cập an toàn bằng ?.",
      "Ứng dụng bị crash vì truy cập thuộc tính extras trên một đối tượng intent bị null.",
      "Ứng dụng không bị crash vì extras được truy cập không an toàn bằng ?.",
      "Trình biên dịch tự động đổi thành chuỗi rỗng."
    ],
    "ans": 1,
    "hint": "Toán tử ?. đặt sau extras, KHÔNG phải đặt sau intent.",
    "exp": "Vì biểu thức là <code>intent.extras?.</code> nên nếu chính <code>intent</code> là <code>null</code>, thao tác <code>intent.extras</code> sẽ ném <code>NullPointerException</code> và <b>gây crash ứng dụng</b>."
  },
  {
    "id": "it4785_old_051",
    "chapter": 1,
    "topic": "Đề GK 20231 · Android Native Libraries",
    "source": "Đề GK 20231 · #8401ed",
    "type": "mc",
    "q": "Những thành phần nào sau đây thuộc tầng Native Libraries của Android?<br>1) WebKit &nbsp; 2) OpenGL &nbsp; 3) SQLite &nbsp; 4) Dalvik &nbsp; 5) OpenUI",
    "opts": [
      "1, 3, 4",
      "1, 2, 3",
      "1, 2, 5",
      "3, 4, 5"
    ],
    "ans": 1,
    "hint": "Dalvik thuộc Android Runtime (ART/Dalvik), không thuộc Native Libraries.",
    "exp": "Đáp án đúng là <b>1, 2, 3</b>: WebKit, OpenGL và SQLite là các thư viện C/C++ thuộc tầng Native Libraries. Dalvik là máy ảo thuộc tầng Android Runtime, còn OpenUI không phải thành phần chuẩn."
  },
  {
    "id": "it4785_old_052",
    "chapter": 6,
    "topic": "Đề GK 20231 · Mục đích Implicit Intent",
    "source": "Đề GK 20231 · #869042",
    "type": "mc",
    "q": "Mục đích chính của Implicit Intent trong Android là gì?",
    "opts": [
      "Đóng một Activity trong ứng dụng khác",
      "Mở một Service trong ứng dụng hiện tại",
      "Mở một Activity trong ứng dụng khác",
      "Mở một Activity trong ứng dụng hiện tại"
    ],
    "ans": 2,
    "hint": "Mô tả hành động mong muốn để hệ thống tìm ứng dụng phù hợp xử lý.",
    "exp": "<b>Implicit Intent</b> thường dùng để <b>mở một Activity (hoặc thực hiện tác vụ) ở ứng dụng khác</b> dựa trên action và data, không cần chỉ định class cụ thể."
  },
  {
    "id": "it4785_old_054",
    "chapter": 7,
    "topic": "Đề GK 20231 · Các callback vòng đời Activity",
    "source": "Đề GK 20231 · #9f8f5e",
    "type": "mc",
    "q": "Tập hợp nào sau đây liệt kê ĐÚNG các phương thức callback của vòng đời Activity?",
    "opts": [
      "onCreate(), onInit(), onStart(), onPause(), onStop(), onDestroy(), onResume()",
      "onCreate(), onStart(), onResume(), onPause(), onStop(), onRestart(), onDestroy()",
      "onCreate(), onStart(), onPause(), onResume(), onFinish(), onStop(), onDestroy()",
      "onCreate(), onStart(), onActivityStarted(), onResume(), onPause(), onStop(), onActivityDestroy(), onDestroy()"
    ],
    "ans": 1,
    "hint": "7 callback chuẩn không bao gồm onInit(), onFinish(), onActivityStarted().",
    "exp": "7 phương thức callback chuẩn của Activity lifecycle là: <b>onCreate(), onStart(), onResume(), onPause(), onStop(), onRestart(), onDestroy()</b>."
  },
  {
    "id": "it4785_old_055",
    "chapter": 7,
    "topic": "Đề GK 20231 · Khi nào Activity bị tạo lại",
    "source": "Đề GK 20231 · #a73d85",
    "type": "ms",
    "q": "Khi nào Activity hiện tại bị reset (phương thức <code>onCreate()</code> được gọi lại)?",
    "opts": [
      "Người dùng xoay màn hình điện thoại",
      "Người dùng đổi ngôn ngữ hệ thống",
      "Người dùng nhấn nút Home và mở ứng dụng khác",
      "Điện thoại sắp hết pin"
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Các sự kiện thay đổi cấu hình (configuration changes) khiến Activity bị hủy và tạo lại.",
    "exp": "<b>Xoay màn hình</b> và <b>đổi ngôn ngữ thiết bị</b> đều là configuration changes nên hệ thống mặc định hủy và gọi lại <code>onCreate()</code> để nạp tài nguyên phù hợp."
  },
  {
    "id": "it4785_old_056",
    "chapter": 1,
    "topic": "Đề GK 20231 · Quy ước đặt tên phiên bản Android",
    "source": "Đề GK 20231 · #bd37a0",
    "type": "mc",
    "q": "Bắt đầu từ phiên bản nào thì Android KHÔNG còn lấy tên các loại bánh/đồ ngọt để đặt tên thương mại chính thức?",
    "opts": [
      "Android 11",
      "Android 9",
      "Android 10",
      "Android 8"
    ],
    "ans": 2,
    "hint": "Phiên bản cuối cùng dùng tên bánh công khai là Android 9 Pie.",
    "exp": "Từ <b>Android 10</b> (năm 2019), Google ngừng dùng tên đồ ngọt cho tên phiên bản thương mại và chỉ gọi theo số (Android 10, 11, 12...)."
  },
  {
    "id": "it4785_old_058",
    "chapter": 3,
    "topic": "Đề GK 20231 · Nội dung thư mục res",
    "source": "Đề GK 20231 · #c8998a · Đề GK 20241 · 151903 · Câu 19",
    "type": "mc",
    "q": "Thư mục <code>res</code> KHÔNG chứa loại tệp tài nguyên nào sau đây?",
    "opts": [
      "File khai báo các thư viện phụ thuộc dùng trong dự án",
      "File định nghĩa chuỗi ký tự và màu sắc dùng chung",
      "File định nghĩa kích thước dùng chung",
      "File định nghĩa cấu trúc menu dùng trong dự án"
    ],
    "ans": 0,
    "hint": "Thư viện phụ thuộc được khai báo trong tập tin build.gradle.",
    "exp": "<b>File khai báo các thư viện phụ thuộc dùng trong dự án</b> (dependencies) được cấu hình trong <code>build.gradle</code>, không nằm trong thư mục <code>res/</code>."
  },
  {
    "id": "it4785_old_059",
    "chapter": 1,
    "topic": "Đề GK 20231 · Ưu điểm môi trường phát triển Android",
    "source": "Đề GK 20231 · #da12a7",
    "type": "ms",
    "q": "Những phát biểu nào là ưu điểm của môi trường phát triển ứng dụng Android so với iOS?",
    "opts": [
      "Trải nghiệm UI luôn tốt hơn",
      "Có thể phát triển ứng dụng trên nhiều hệ điều hành khác nhau",
      "Dễ dàng thử nghiệm trên thiết bị thật hơn",
      "Có thể sử dụng nhiều IDE khác nhau để phát triển ứng dụng"
    ],
    "ans": [
      1,
      2,
      3
    ],
    "hint": "iOS yêu cầu máy macOS và Xcode; Android hỗ trợ đa nền tảng.",
    "exp": "Android cho phép lập trình trên <b>Windows/macOS/Linux</b>, dùng nhiều IDE và <b>thử nghiệm trên thiết bị thật dễ dàng</b> (bật USB debugging). Phát biểu &quot;UI luôn tốt hơn&quot; mang tính chủ quan và sai."
  },
  {
    "id": "it4785_old_060",
    "chapter": 3,
    "topic": "Đề GK 20231 · Cấu hình Activity khởi chạy đầu tiên",
    "source": "Đề GK 20231 · #f2e · Đề GK 20201 · Đề 1 · Câu 14",
    "type": "mc",
    "q": "Muốn cấu hình Activity nào chạy đầu tiên (home/launcher activity) khi mở ứng dụng thì thiết lập ở đâu?",
    "opts": [
      "Trong file AndroidManifest.xml",
      "Trong file build.gradle cấp project",
      "Trong file MainActivity.kt",
      "Trong file build.gradle cấp module"
    ],
    "ans": 0,
    "hint": "Khai báo thẻ intent-filter với action MAIN và category LAUNCHER.",
    "exp": "Activity khởi chạy đầu tiên được khai báo trong <b>AndroidManifest.xml</b> thông qua <code>&lt;intent-filter&gt;</code> chứa <code>MAIN</code> và <code>LAUNCHER</code>."
  },
  {
    "id": "it4785_old_061",
    "chapter": 2,
    "topic": "Đề GK 20231 · Định nghĩa Lambda trong Kotlin",
    "source": "Đề GK 20231 · #fde6ea · Đề GK 20241 · Test A · Câu 12 (11/12)",
    "type": "mc",
    "q": "Định nghĩa nào sau đây mô tả ĐÚNG về lambda trong Kotlin?",
    "opts": [
      "Lambda là một biểu thức mô tả một hàm không có tên",
      "Lambda là một kiểu Class trong Kotlin",
      "Lambda là một Interface trong Kotlin",
      "Lambda là một kiểu dữ liệu nguyên thủy trong Kotlin"
    ],
    "ans": 0,
    "hint": "Thay vì dùng từ khóa fun với tên hàm, ta viết trực tiếp { params -&gt; body }.",
    "exp": "<b>Lambda</b> là một biểu thức hàm ẩn danh (function expression không có tên), có thể truyền như một giá trị hoặc tham số cho hàm bậc cao."
  },
  {
    "id": "it4785_old_062",
    "chapter": 6,
    "topic": "Đề GK 20231 · Intent action mở trang web",
    "source": "Đề GK 20231 · #674b3e · Đề GK 20201 · Đề 1 · Câu 29",
    "type": "mc",
    "q": "Bạn sử dụng hằng số Intent action nào để mở một trang web?",
    "opts": [
      "Intent.ACTION_ACCESS_INTERNET",
      "Intent.ACTION_WEB_VIEW",
      "Intent.ACTION_MAIN",
      "Intent.ACTION_GET_CONTENT",
      "Intent.ACTION_VIEW"
    ],
    "ans": 4,
    "hint": "Kết hợp với Uri.parse(\"https://...\").",
    "exp": "Sử dụng <b>Intent.ACTION_VIEW</b> kèm URI có scheme <code>http://</code> hoặc <code>https://</code> để mở trình duyệt xem trang web."
  },
  {
    "id": "it4785_old_063",
    "chapter": 3,
    "topic": "Đề GK 20201 · Thuộc tính maxSdkVersion",
    "source": "Đề GK 20201 · Đề 1 · Câu 1",
    "type": "mc",
    "q": "Tham số <code>android:maxSdkVersion</code> trong file <code>AndroidManifest.xml</code> không được khuyến khích sử dụng?",
    "opts": [
      "Đúng",
      "Sai"
    ],
    "ans": 0,
    "hint": "Tài liệu Android Developers cảnh báo hạn chế khai báo thuộc tính này.",
    "exp": "<b>Đúng</b>. Android không khuyến khích dùng <code>android:maxSdkVersion</code> vì hệ thống không kiểm tra lại nó khi thiết bị nâng cấp OS từ phiên bản cũ hơn, và Google Play cũng có thể ẩn app trên thiết bị mới."
  },
  {
    "id": "it4785_old_064",
    "chapter": 3,
    "topic": "Đề GK 20201 · Breakpoint trong Android",
    "source": "Đề GK 20201 · Đề 1 · Câu 2",
    "type": "mc",
    "q": "Breakpoint trong gỡ lỗi Android là gì?",
    "opts": [
      "Ngắt chương trình",
      "Ngắt chế độ phát triển",
      "Ngắt các lệnh đang thực thi",
      "Không có phương án nào ở trên"
    ],
    "ans": 2,
    "hint": "Debugger tạm dừng tại dòng đặt breakpoint để kiểm tra biến và call stack.",
    "exp": "<b>Breakpoint</b> tạm dừng (<b>ngắt các lệnh đang thực thi</b>) tại vị trí chỉ định để lập trình viên theo dõi trạng thái biến và từng bước chạy lệnh."
  },
  {
    "id": "it4785_old_065",
    "chapter": 7,
    "topic": "Đề GK 20201 · Thứ tự callback khi mở app",
    "source": "Đề GK 20201 · Đề 1 · Câu 3 · Đề GK 20211 · Lớp 128730 · Câu 30",
    "type": "mc",
    "q": "Thứ tự các callback được gọi khi khởi động và hiển thị một Activity lần đầu lên màn hình là?",
    "opts": [
      "onCreate(), onStart(), onResume()",
      "onStart(), onCreate(), onResume()",
      "onResume(), onCreate(), onStart()",
      "onCreate(), onResume(), onStart()"
    ],
    "ans": 0,
    "hint": "Tạo → Hiển thị (visible) → Nhận tương tác (focus).",
    "exp": "Khi Activity khởi tạo và hiển thị lần đầu, hệ thống gọi tuần tự: <b>onCreate() → onStart() → onResume()</b>."
  },
  {
    "id": "it4785_old_067",
    "chapter": 7,
    "topic": "Đề GK 20201 · Thay đổi cấu hình thiết bị",
    "source": "Đề GK 20201 · Đề 1 · Câu 5",
    "type": "mc",
    "q": "Khi nào thì ứng dụng phát hiện có sự thay đổi cấu hình (configuration change)?",
    "opts": [
      "Người dùng thu app xuống và chạy app khác",
      "Người dùng xoay màn hình hoặc đổi ngôn ngữ",
      "Điện thoại sắp hết pin",
      "Điện thoại bị thay đổi cấu hình mạng"
    ],
    "ans": 1,
    "hint": "Các thay đổi làm ảnh hưởng đến tài nguyên giao diện (layout-land, values-vi...).",
    "exp": "<b>Xoay màn hình hoặc đổi ngôn ngữ</b> là các configuration changes chuẩn khiến Android mặc định tái tạo Activity để nạp tài nguyên phù hợp."
  },
  {
    "id": "it4785_old_068",
    "chapter": 6,
    "topic": "Đề GK 20201 · Quan hệ cha - con giữa 2 Activity",
    "source": "Đề GK 20201 · Đề 1 · Câu 6",
    "type": "mc",
    "q": "Để thiết lập quan hệ cha - con giữa 2 Activity (phục vụ nút Up), ta khai báo ở đâu?",
    "opts": [
      "Trong file Java/Kotlin tương ứng với Activity đó",
      "Trong file AndroidManifest.xml",
      "Thiết lập trong file layout chính",
      "Đặt tên Activity cha là MainActivity, Activity con là SubActivity"
    ],
    "ans": 1,
    "hint": "Sử dụng thuộc tính android:parentActivityName.",
    "exp": "Quan hệ cha - con giữa hai Activity được khai báo trong <b>AndroidManifest.xml</b> thông qua thuộc tính <code>android:parentActivityName</code> trên thẻ <code>&lt;activity&gt;</code>."
  },
  {
    "id": "it4785_old_069",
    "chapter": 4,
    "topic": "Đề GK 20201 · Đơn vị kích thước font chữ",
    "source": "Đề GK 20201 · Đề 1 · Câu 7 · Đề GK 20211 · Lớp 128730 · Câu 23",
    "type": "mc",
    "q": "Để đặt kích thước font chữ cho các thành phần giao diện trong Android, ta nên dùng đơn vị nào?",
    "opts": [
      "px",
      "dp",
      "sp",
      "mm"
    ],
    "ans": 2,
    "hint": "Đơn vị tự co giãn theo cả mật độ màn hình và tùy chỉnh cỡ chữ của người dùng.",
    "exp": "<b>sp</b> (scale-independent pixels) là đơn vị chuẩn cho cỡ chữ vì tôn trọng cả mật độ điểm ảnh lẫn thiết lập cỡ chữ trợ năng của người dùng."
  },
  {
    "id": "it4785_old_071",
    "chapter": 6,
    "topic": "Đề GK 20201 · Descendant navigation",
    "source": "Đề GK 20201 · Đề 1 · Câu 9",
    "type": "mc",
    "q": "Khái niệm <i>descendant navigation</i> trong Android là gì?",
    "opts": [
      "Điều hướng từ màn hình con sang màn hình cha",
      "Điều hướng từ màn hình cha sang màn hình con",
      "Điều hướng giữa các màn hình ngang cấp nhau"
    ],
    "ans": 1,
    "hint": "Descendant nghĩa là đi xuống cấp con cháu (phân biệt với ancestral navigation: con → cha).",
    "exp": "<b>Descendant navigation</b> là <b>điều hướng từ màn hình cha sang màn hình con</b>. Ngược lại, đi từ con về cha gọi là <i>ancestral navigation</i>."
  },
  {
    "id": "it4785_old_072",
    "chapter": 3,
    "topic": "Đề GK 20201 · Lớp R trong Android",
    "source": "Đề GK 20201 · Đề 1 · Câu 10",
    "type": "mc",
    "q": "Phát biểu nào sau đây về lớp <code>R</code> trong Android là ĐÚNG?",
    "opts": [
      "Được lập trình viên định nghĩa để truy cập vào các tài nguyên của ứng dụng",
      "R là lớp được Android tự tạo ra để quản lý toàn bộ tài nguyên của ứng dụng; lập trình viên truy cập tài nguyên thông qua lớp R",
      "R là lớp do lập trình viên tự tạo để định nghĩa tất cả tài nguyên của ứng dụng",
      "Có thể xóa lớp R đi nếu không cần dùng đến nó"
    ],
    "ans": 1,
    "hint": "Lớp R được công cụ build tự sinh mỗi khi biên dịch tài nguyên.",
    "exp": "Lớp <b>R</b> được công cụ build của Android (AAPT2) <b>tự động sinh ra</b> chứa các ID số nguyên ánh xạ tới toàn bộ tài nguyên trong thư mục <code>res/</code>."
  },
  {
    "id": "it4785_old_073",
    "chapter": 1,
    "topic": "Đề GK 20201 · Tên phiên bản Android",
    "source": "Đề GK 20201 · Đề 1 · Câu 11 · Đề GK 20211 · Lớp 128730 · Câu 19",
    "type": "mc",
    "q": "Từ nào KHÔNG phải là tên một phiên bản của hệ điều hành Android?",
    "opts": [
      "Muffin",
      "Gingerbread",
      "Cupcake",
      "Honeycomb"
    ],
    "ans": 0,
    "hint": "Cupcake (1.5), Gingerbread (2.3), Honeycomb (3.0) đều là tên phiên bản Android.",
    "exp": "<b>Muffin</b> không phải là tên phiên bản Android. Ba tên còn lại đều là các bản Android chính thức (1.5 Cupcake, 2.3 Gingerbread, 3.0 Honeycomb)."
  },
  {
    "id": "it4785_old_076",
    "chapter": 3,
    "topic": "Đề GK 20201 · Bộ lọc Logcat cho Log.d()",
    "source": "Đề GK 20201 · Đề 1 · Câu 17",
    "type": "mc",
    "q": "Để xem thông điệp Logcat xuất bởi lệnh <code>Log.d()</code>, ta cần chọn mức lọc Log level nào?",
    "opts": [
      "Debug hoặc Verbose",
      "Info",
      "Warning",
      "Error"
    ],
    "ans": 0,
    "hint": "Thứ tự mức độ từ chi tiết nhất đến nghiêm trọng nhất: V &lt; D &lt; I &lt; W &lt; E.",
    "exp": "Mức <b>Debug</b> hiển thị từ <code>Log.d()</code> trở lên; mức <b>Verbose</b> là mức thấp nhất nên cũng hiển thị toàn bộ gồm <code>Log.d()</code>."
  },
  {
    "id": "it4785_old_077",
    "chapter": 7,
    "topic": "Đề GK 20201 · Nút Back và back stack",
    "source": "Đề GK 20201 · Đề 1 · Câu 18",
    "type": "mc",
    "q": "Phát biểu nào sau đây là ĐÚNG về nút Back của thiết bị Android?",
    "opts": [
      "Khi người dùng ấn Back thì chỉ quay lại được các Activity trong cùng ứng dụng",
      "Hệ điều hành Android quản lý các tác vụ/Activity trong back stack và xử lý khi người dùng nhấn nút Back",
      "Không thể ghi đè sự kiện xử lý cho nút Back",
      "Mọi ứng dụng bắt buộc phải ghi đè onBackPressed()"
    ],
    "ans": 1,
    "hint": "Nút Back pop Activity ở đỉnh back stack, có thể quay về ứng dụng trước đó.",
    "exp": "Hệ điều hành Android tự quản lý <b>back stack</b> (cơ chế LIFO) và xử lý điều hướng lùi khi người dùng nhấn Back."
  },
  {
    "id": "it4785_old_079",
    "chapter": 6,
    "topic": "Đề GK 20201 · Navigation Drawer",
    "source": "Đề GK 20201 · Đề 1 · Câu 20",
    "type": "mc",
    "q": "Nếu ứng dụng có nhiều mục chức năng nhưng không quá thường xuyên cần truy cập, kiểu thiết kế điều hướng nào phù hợp nhất?",
    "opts": [
      "Navigation Drawer",
      "Tab layout",
      "Layout có nhiều nút bấm, mỗi nút một chức năng",
      "Layout dạng có Action Bar"
    ],
    "ans": 0,
    "hint": "Menu trượt từ cạnh màn hình giúp tiết kiệm không gian hiển thị chính.",
    "exp": "<b>Navigation Drawer</b> phù hợp cho ứng dụng có nhiều mục điều hướng cấp cao nhưng ít khi truy cập liên tục, tránh làm chật Action Bar hay Tab layout."
  },
  {
    "id": "it4785_old_080",
    "chapter": 9,
    "topic": "Đề GK 20201 · Ngân sách thời gian UI thread",
    "source": "Đề GK 20201 · Đề 1 · Câu 21",
    "type": "mc",
    "q": "UI thread có tối đa khoảng bao nhiêu thời gian để xử lý một khung hình nhằm duy trì độ mượt 60 fps và tránh giật lag giao diện?",
    "opts": [
      "10 ms",
      "12 ms",
      "16 ms",
      "100 ms"
    ],
    "ans": 2,
    "hint": "Tính 1000 ms / 60 fps.",
    "exp": "Ở tần số làm tươi 60 Hz, mỗi khung hình chỉ có 1000 / 60 ≈ <b>16 ms</b> trên UI thread để vẽ và phản hồi mượt mà."
  },
  {
    "id": "it4785_old_081",
    "chapter": 9,
    "topic": "Đề GK 20201 · Luồng xử lý tương tác UI",
    "source": "Đề GK 20201 · Đề 1 · Câu 22",
    "type": "mc",
    "q": "Tác vụ quản lý việc phản hồi các tương tác với người dùng chạy ở thread nào?",
    "opts": [
      "Main thread hay UI thread",
      "Background thread",
      "Worker thread",
      "AsyncTask thread"
    ],
    "ans": 0,
    "hint": "Android dùng mô hình single-threaded UI.",
    "exp": "Mọi thao tác cập nhật giao diện và lắng nghe tương tác người dùng đều chạy trên <b>Main thread (UI thread)</b>."
  },
  {
    "id": "it4785_old_082",
    "chapter": 3,
    "topic": "Đề GK 20201 · Cấu trúc template Empty Activity",
    "source": "Đề GK 20201 · Đề 1 · Câu 23",
    "type": "mc",
    "q": "Cấu trúc mặc định của project template Empty Activity KHÔNG có thành phần nào sau đây?",
    "opts": [
      "Thư mục res",
      "Thư mục java",
      "Thư mục config",
      "File AndroidManifest.xml"
    ],
    "ans": 2,
    "hint": "Ba thành phần còn lại đều là cốt lõi của mọi module app Android.",
    "exp": "Project Android mặc định gồm <code>java/</code> (mã nguồn), <code>res/</code> (tài nguyên) và <code>AndroidManifest.xml</code>; KHÔNG có <b>thư mục config</b>."
  },
  {
    "id": "it4785_old_085",
    "chapter": 3,
    "topic": "Đề GK 20201 · File tài nguyên chuỗi",
    "source": "Đề GK 20201 · Đề 1 · Câu 26 · Đề GK 20211 · Lớp 128730 · Câu 5",
    "type": "mc",
    "q": "File XML nào chứa tất cả các chuỗi văn bản (text) dùng chung trong ứng dụng Android?",
    "opts": [
      "string.xml",
      "texts.xml",
      "strings.xml",
      "array.xml"
    ],
    "ans": 2,
    "hint": "Tên file ở dạng số nhiều trong thư mục res/values/.",
    "exp": "Tài nguyên chuỗi chuẩn của Android được khai báo trong <b>res/values/strings.xml</b>."
  },
  {
    "id": "it4785_old_087",
    "chapter": 3,
    "topic": "Đề GK 20201 · Port mặc định ADB Wi-Fi",
    "source": "Đề GK 20201 · Đề 1 · Câu 28",
    "type": "mc",
    "q": "Giá trị cổng (port) mặc định của thiết bị trong lệnh <code>adb connect 192.168.0.10:port</code> là bao nhiêu?",
    "opts": [
      "80",
      "443",
      "5555",
      "8080"
    ],
    "ans": 2,
    "hint": "Cổng TCP mặc định của daemon adbd khi bật TCP/IP debugging.",
    "exp": "Cổng mặc định khi kết nối ADB qua mạng TCP/IP là <b>5555</b>."
  },
  {
    "id": "it4785_old_088",
    "chapter": 3,
    "topic": "Đề GK 20201 · Phát biểu sai về Toast và Logcat",
    "source": "Đề GK 20201 · Đề 1 · Câu 30",
    "type": "mc",
    "q": "Cả Toast và Logcat đều dùng được để gỡ lỗi chương trình. Phát biểu nào sau đây là SAI?",
    "opts": [
      "Toast hiển thị trên màn hình thiết bị, Logcat hiển thị trên màn hình máy phát triển",
      "Logcat chỉ hiển thị các thông tin debug do lập trình viên chủ động xuất ra",
      "Logcat sẽ không hiển thị được nếu không có kênh kết nối giữa máy PC và thiết bị",
      "Toast có thể được sử dụng để hiển thị một số hướng dẫn ngắn cho người dùng trên thiết bị"
    ],
    "ans": 1,
    "hint": "Ngoài Log.d/v/i/w/e của lập trình viên, Logcat còn ghi những gì khác?",
    "exp": "Phát biểu &quot;Logcat <b>chỉ</b> hiển thị thông tin do lập trình viên chủ động xuất ra&quot; là <b>SAI</b>, vì Logcat còn tự động ghi rất nhiều nhật ký hệ thống, crash stacktrace, GC, vòng đời Activity và thông điệp từ các thư viện."
  },
  {
    "id": "it4785_old_090",
    "chapter": 3,
    "topic": "Đề GK 20211 · Thư mục mã nguồn Java",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 3",
    "type": "mc",
    "q": "Thư mục nào chứa mã nguồn Java của ứng dụng Android?",
    "opts": [
      "res/",
      "bin/",
      "assets/",
      "src/"
    ],
    "ans": 3,
    "hint": "Trong cấu trúc chuẩn Gradle project là app/src/main/java.",
    "exp": "Thư mục <b>src/</b> chứa mã nguồn ứng dụng (cụ thể <code>src/main/java</code> hoặc <code>src/main/kotlin</code>)."
  },
  {
    "id": "it4785_old_093",
    "chapter": 3,
    "topic": "Đề GK 20211 · Nội dung không có trong AndroidManifest.xml",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 7",
    "type": "mc",
    "q": "File <code>AndroidManifest.xml</code> KHÔNG chứa thông tin nào sau đây?",
    "opts": [
      "Tên ứng dụng",
      "Các quyền yêu cầu người dùng cấp phép",
      "Các thư viện được sử dụng",
      "Các màn hình có trong ứng dụng"
    ],
    "ans": 2,
    "hint": "Dependencies thư viện được cấu hình trong Gradle.",
    "exp": "<b>Các thư viện được sử dụng</b> (dependencies) được khai báo trong <code>build.gradle</code>, không nằm trong <code>AndroidManifest.xml</code>."
  },
  {
    "id": "it4785_old_099",
    "chapter": 1,
    "topic": "Đề GK 20211 · Chợ ứng dụng Android",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 14",
    "type": "mc",
    "q": "Ứng dụng Android CHƯA được phân phối trên nền tảng chợ điện tử nào sau đây?",
    "opts": [
      "Amazon Appstore",
      "Windows Store",
      "Samsung Galaxy Store",
      "Google Play Store"
    ],
    "ans": 1,
    "hint": "Ba cửa hàng còn lại đều phân phối gói APK Android.",
    "exp": "<b>Windows Store</b> (Microsoft Store) phân phối ứng dụng Windows, không phải kho phân phối APK Android như Google Play, Samsung Galaxy Store hay Amazon Appstore."
  },
  {
    "id": "it4785_old_100",
    "chapter": 3,
    "topic": "Đề GK 20211 · Phương thức ghi Logcat",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 15",
    "type": "mc",
    "q": "Muốn in thông báo ra cửa sổ Logcat khi chạy ứng dụng, phương thức nào sau đây được dùng?",
    "opts": [
      "Log.c()",
      "Log.p()",
      "Log.o()",
      "Log.v()"
    ],
    "ans": 3,
    "hint": "Các mức chuẩn của android.util.Log: v, d, i, w, e, wtf.",
    "exp": "<b>Log.v()</b> (Verbose) là phương thức hợp lệ của lớp <code>android.util.Log</code> để ghi thông tin ra Logcat."
  },
  {
    "id": "it4785_old_102",
    "chapter": 7,
    "topic": "Đề GK 20211 · Activity bị che bởi Activity khác",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 17",
    "type": "mc",
    "q": "Trong các phương thức sau, hàm callback nào được gọi khi một Activity bị che bởi Activity khác?",
    "opts": [
      "onCreate()",
      "onResume()",
      "onDestroy()",
      "onPause()"
    ],
    "ans": 3,
    "hint": "Activity mất focus sẽ gọi onPause() đầu tiên (sau đó nếu bị che hoàn toàn mới gọi onStop()).",
    "exp": "Khi một Activity khác xuất hiện che lên, Activity hiện tại lập tức mất focus và gọi <b>onPause()</b> (nếu bị che kín hoàn toàn thì hệ thống gọi tiếp <code>onStop()</code>)."
  },
  {
    "id": "it4785_old_104",
    "chapter": 1,
    "topic": "Đề GK 20211 · Thành phần tương đương một màn hình",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 20",
    "type": "mc",
    "q": "Thành phần nào sau đây tương đương với một màn hình giao diện trong ứng dụng Android?",
    "opts": [
      "Service",
      "Broadcast Receiver",
      "Activity",
      "Content Provider"
    ],
    "ans": 2,
    "hint": "Một trong 4 thành phần cốt lõi của Android phụ trách giao diện người dùng.",
    "exp": "<b>Activity</b> đại diện cho một màn hình duy nhất có giao diện để người dùng tương tác."
  },
  {
    "id": "it4785_old_108",
    "chapter": 7,
    "topic": "Đề GK 20211 · Callback khi bấm Back thoát app",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 25",
    "type": "mc",
    "q": "Khi người dùng nhấn nút Back để thoát khỏi Activity duy nhất của ứng dụng, các hàm callback được gọi theo thứ tự nào?",
    "opts": [
      "onStop(), onPause(), onDestroy()",
      "onPause(), onStop(), onDestroy()",
      "onDestroy(), onStop(), onPause()",
      "onPause(), onDestroy(), onStop()"
    ],
    "ans": 1,
    "hint": "Mất focus → Không còn hiển thị → Giải phóng hoàn toàn.",
    "exp": "Trình tự hủy Activity chuẩn là: <b>onPause() → onStop() → onDestroy()</b>."
  },
  {
    "id": "it4785_old_111",
    "chapter": 1,
    "topic": "Đề GK 20211 · Viết tắt AVD",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 28",
    "type": "mc",
    "q": "<code>AVD</code> là viết tắt của cụm từ nào sau đây?",
    "opts": [
      "Active Virtual Device",
      "Application Virtual Device",
      "Android Video Device",
      "Android Virtual Device"
    ],
    "ans": 3,
    "hint": "Cấu hình máy ảo giả lập điện thoại Android trong Android Studio.",
    "exp": "<b>AVD</b> là viết tắt của <b>Android Virtual Device</b>."
  },
  {
    "id": "it4785_old_114",
    "chapter": 2,
    "topic": "Đề GK 20241 · Từ khóa open trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 5",
    "type": "mc",
    "q": "Trong Kotlin, từ khóa nào được sử dụng để mô tả một hàm hoặc một thuộc tính <b>có thể được viết chồng</b> (override) ở lớp con?",
    "opts": [
      "override",
      "open",
      "final",
      "abstract"
    ],
    "ans": 1,
    "hint": "Mặc định trong Kotlin mọi lớp và hàm đều là final (đóng).",
    "exp": "Từ khóa <b>open</b> đánh dấu lớp, hàm hoặc thuộc tính là <b>có thể được kế thừa hoặc viết chồng</b>. Từ khóa <code>override</code> chỉ dùng ở lớp con khi thực hiện việc viết chồng."
  },
  {
    "id": "it4785_old_117",
    "chapter": 1,
    "topic": "Đề GK 20241 · Dấu chấm phẩy trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 8 · Đề GK 20241 · Test A · Câu 16 (11/12) · Đề GK 20241 · 151903 · Câu 10",
    "type": "mc",
    "q": "Trong Kotlin, dấu chấm phẩy (<code>;</code>) được sử dụng trong trường hợp nào?",
    "opts": [
      "Kết thúc mỗi dòng lệnh",
      "Kết thúc mỗi câu lệnh",
      "Ngăn cách các câu lệnh trên cùng một dòng",
      "Kotlin hoàn toàn không sử dụng dấu chấm phẩy"
    ],
    "ans": 2,
    "hint": "Cuối dòng không bắt buộc, nhưng viết nhiều lệnh trên một dòng thì cần phân tách.",
    "exp": "Trong Kotlin dấu chấm phẩy là tùy chọn ở cuối dòng, nhưng <b>bắt buộc để ngăn cách nhiều câu lệnh viết trên cùng một dòng</b>."
  },
  {
    "id": "it4785_old_118",
    "chapter": 2,
    "topic": "Đề GK 20241 · Hàm biểu thức đơn trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 9",
    "type": "mc",
    "q": "Đoạn chương trình Kotlin sau sẽ in ra kết quả gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "CalcMod.kt",
      "code": "fun main() {\n    println(calc(6, 4))\n}\nfun calc(x: Int, y: Int) = x % y"
    },
    "opts": [
      "Đoạn chương trình bị lỗi cú pháp",
      "10",
      "2",
      "1"
    ],
    "ans": 2,
    "hint": "Toán tử % là phép chia lấy dư.",
    "exp": "<code>calc(6, 4)</code> trả về phần dư của phép chia 6 cho 4, tức là <b>2</b>."
  },
  {
    "id": "it4785_old_119",
    "chapter": 3,
    "topic": "Đề GK 20241 · Chế độ xem Android ở cửa sổ Project",
    "source": "Đề GK 20241 · 154043 · Câu 10 · Đề GK 20241 · 151903 · Câu 15",
    "type": "mc",
    "q": "Ở cửa sổ Project trong Android Studio, chế độ hiển thị nào liệt kê gọn 4 thành phần cơ bản (manifests, java/kotlin, res, Gradle Scripts)?",
    "opts": [
      "Production",
      "Android",
      "Project Files",
      "Packages"
    ],
    "ans": 1,
    "hint": "Chế độ mặc định khi mới mở dự án Android trong Android Studio.",
    "exp": "Chế độ xem <b>Android</b> gom nhóm cây dự án theo logic ứng dụng gồm <code>manifests</code>, <code>kotlin+java</code>, <code>res</code> và <code>Gradle Scripts</code>."
  },
  {
    "id": "it4785_old_120",
    "chapter": 1,
    "topic": "Đề GK 20241 · Từ khóa val trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 11 · Đề GK 20241 · Test A · Câu 10 (11/12) · Đề GK 20241 · 151903 · Câu 1",
    "type": "mc",
    "q": "Từ khóa <code>val</code> trong Kotlin được sử dụng với mục đích gì?",
    "opts": [
      "Định nghĩa một biến không thay đổi được giá trị",
      "Định nghĩa một lớp",
      "Định nghĩa một biến có thể thay đổi giá trị",
      "Định nghĩa một hàm"
    ],
    "ans": 0,
    "hint": "Phân biệt val (read-only / immutable) với var (mutable).",
    "exp": "<b>val</b> (value) khai báo biến chỉ đọc (<b>không thể gán lại giá trị</b> sau khi khởi tạo)."
  },
  {
    "id": "it4785_old_123",
    "chapter": 3,
    "topic": "Đề GK 20241 · Tập tin build.gradle",
    "source": "Đề GK 20241 · 154043 · Câu 14",
    "type": "mc",
    "q": "Tập tin cấu hình nào chứa thông tin phiên bản ứng dụng và các dependencies (thư viện phụ thuộc)?",
    "opts": [
      "AndroidManifest.xml",
      "proguard-rules.pro",
      "build.gradle",
      "settings.gradle"
    ],
    "ans": 2,
    "hint": "Nơi khai báo versionCode, versionName, compileSdk và khối dependencies.",
    "exp": "<b>build.gradle</b> (hoặc <code>build.gradle.kts</code>) lưu thông tin SDK, phiên bản ứng dụng và danh sách thư viện phụ thuộc."
  },
  {
    "id": "it4785_old_129",
    "chapter": 1,
    "topic": "Đề GK 20241 · Hàm repeat() trong Kotlin",
    "source": "Đề GK 20241 · Test A · Câu 1 · Đề GK 20241 · Test A · Câu 2 (11/12)",
    "type": "mc",
    "q": "Đoạn chương trình Kotlin sau sẽ in ra kết quả gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "RepeatDemo.kt",
      "code": "var s = 0\nrepeat(5) { s += it }\nprintln(s)"
    },
    "opts": [
      "10",
      "Đoạn chương trình bị lỗi cú pháp",
      "15",
      "6"
    ],
    "ans": 0,
    "hint": "Chỉ số it trong repeat(5) bắt đầu từ 0 và kết thúc ở 4.",
    "exp": "<code>repeat(5)</code> lặp với <code>it = 0, 1, 2, 3, 4</code>, do đó <code>s = 0 + 1 + 2 + 3 + 4 = </code><b>10</b>."
  },
  {
    "id": "it4785_old_130",
    "chapter": 3,
    "topic": "Đề GK 20241 · Vị trí file strings.xml",
    "source": "Đề GK 20241 · Test A · Câu 3 · Đề GK 20241 · 151903 · Câu 11",
    "type": "mc",
    "q": "File <code>strings.xml</code> chứa tài nguyên chuỗi ký tự nằm trong thư mục nào?",
    "opts": [
      "res/strings",
      "res/xml",
      "res/drawable",
      "res/values"
    ],
    "ans": 3,
    "hint": "Thư mục tài nguyên giá trị nằm trong res/values/.",
    "exp": "Tất cả file giá trị tài nguyên (strings, colors, dimens, styles) nằm trong <b>res/values</b>."
  },
  {
    "id": "it4785_old_131",
    "chapter": 1,
    "topic": "Đề GK 20241 · Khai báo mảng trong Kotlin",
    "source": "Đề GK 20241 · Test A · Câu 4 · Đề GK 20241 · 151903 · Câu 17",
    "type": "mc",
    "q": "Phương án nào được sử dụng để tạo và khởi tạo giá trị cho một mảng trong Kotlin?",
    "opts": [
      "val a = {1, 2, 3, 4, 5}",
      "val a = [1, 2, 3, 4, 5]",
      "val a = array(1, 2, 3, 4, 5)",
      "val a = arrayOf(1, 2, 3, 4, 5)"
    ],
    "ans": 3,
    "hint": "Hàm thư viện chuẩn của Kotlin để tạo Array&lt;T&gt;.",
    "exp": "Trong Kotlin, ta tạo mảng bằng hàm thư viện <b>arrayOf(1, 2, 3, 4, 5)</b> (hoặc <code>intArrayOf(...)</code>)."
  },
  {
    "id": "it4785_old_132",
    "chapter": 3,
    "topic": "Đề GK 20241 · Ngôn ngữ của build.gradle",
    "source": "Đề GK 20241 · Test B/C (p.7) · Câu 15",
    "type": "mc",
    "q": "Phát biểu nào KHÔNG đúng về Gradle trong Android Studio?",
    "opts": [
      "Các cấu hình đặc thù Android được thiết lập trong file build.gradle.",
      "File build.gradle được mô tả bằng ngôn ngữ XML.",
      "Gradle là hệ thống tự động build ứng dụng trong Android Studio.",
      "Gradle thực hiện việc cài đặt ứng dụng trên thiết bị."
    ],
    "ans": 1,
    "hint": "So sánh định dạng build.gradle / build.gradle.kts với AndroidManifest.xml.",
    "exp": "Phát biểu &quot;<b>File build.gradle được mô tả bằng ngôn ngữ XML</b>&quot; là <b>SAI</b>; thực tế file Gradle dùng <b>Groovy</b> hoặc <b>Kotlin DSL</b> (<code>.kts</code>)."
  },
  {
    "id": "it4785_old_133",
    "chapter": 1,
    "topic": "Đề GK 20241 · Biến val bất biến với toán tử ++",
    "source": "Đề GK 20241 · Test B/C (p.7) · Câu 16",
    "type": "mc",
    "q": "Trong Kotlin, giá trị nào sẽ được in ra sau khi thực hiện đoạn mã dưới đây?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "ValIncrement.kt",
      "code": "val i = 10\nprintln(\"${i++}\")"
    },
    "opts": [
      "Đoạn chương trình bị lỗi cú pháp",
      "10",
      "11",
      "&#36;11"
    ],
    "ans": 0,
    "hint": "Chú ý từ khóa khai báo biến i là val chứ không phải var.",
    "exp": "Biến <code>i</code> khai báo bằng <b>val</b> (bất biến, read-only) nên không thể gán lại giá trị qua toán tử <code>i++</code> → <b>lỗi biên dịch / lỗi cú pháp</b>."
  },
  {
    "id": "it4785_old_134",
    "chapter": 3,
    "topic": "Đề GK 20241 · Công cụ SDK Manager",
    "source": "Đề GK 20241 · Test B/C (p.7) · Câu 17",
    "type": "mc",
    "q": "Công cụ nào trong Android Studio dùng để tải và quản lý các phiên bản Android SDK?",
    "opts": [
      "SDK Manager",
      "Project Structure",
      "Resource Manager",
      "Device Manager"
    ],
    "ans": 0,
    "hint": "Nơi cài SDK Platforms, Build-Tools và Command-line Tools.",
    "exp": "<b>SDK Manager</b> quản lý các phiên bản Android SDK, build tools và image hệ thống máy ảo."
  },
  {
    "id": "it4785_old_138",
    "chapter": 2,
    "topic": "Đề GK 20241 · Higher-order function & Lambda",
    "source": "Đề GK 20241 · Test A · Câu 4 (11/12) · Đề GK 20241 · 151903 · Câu 7",
    "type": "mc",
    "q": "Đoạn chương trình Kotlin sau sẽ in ra kết quả như thế nào?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "HigherOrder.kt",
      "code": "fun main() {\n    process(\"SoICT\") { it.uppercase() }\n}\nfun process(s: String, method: (String) -> String) {\n    println(method(s).lowercase())\n}"
    },
    "opts": [
      "SoICT",
      "soict",
      "SOICT",
      "Đoạn chương trình bị lỗi cú pháp"
    ],
    "ans": 1,
    "hint": "Đọc kỹ thứ tự gọi method(s) trước rồi mới tới .lowercase() bên ngoài.",
    "exp": "Đầu tiên <code>method(\"SoICT\")</code> thực thi lambda <code>it.uppercase()</code> trả về <code>\"SOICT\"</code>, sau đó hàm <code>process</code> gọi tiếp <code>.lowercase()</code> nên kết quả in ra là <b>soict</b>."
  },
  {
    "id": "it4785_old_139",
    "chapter": 1,
    "topic": "Đề GK 20241 · So sánh Android và iOS",
    "source": "Đề GK 20241 · Test A · Câu 6 (11/12)",
    "type": "mc",
    "q": "Phát biểu nào KHÔNG phải là ưu điểm đặc trưng của việc phát triển ứng dụng Android so với iOS?",
    "opts": [
      "Có thể sử dụng các công cụ IDE khác nhau",
      "Có thể dễ dàng tiếp cận với người dùng",
      "Có thể sử dụng máy tính chạy các hệ điều hành khác nhau",
      "Thử nghiệm trên nhiều thiết bị vật lý dễ dàng"
    ],
    "ans": 1,
    "hint": "Ba mục còn lại nói về sự cởi mở của môi trường phát triển Android.",
    "exp": "<b>Có thể dễ dàng tiếp cận với người dùng</b> không phải ưu điểm riêng của Android so với iOS (cả hai đều có kho ứng dụng lớn). Ba lựa chọn kia đều là lợi thế phát triển riêng của Android."
  },
  {
    "id": "it4785_old_142",
    "chapter": 3,
    "topic": "Đề GK 20241 · Phát biểu sai về Logcat",
    "source": "Đề GK 20241 · Test A · Câu 17 (11/12)",
    "type": "mc",
    "q": "Phát biểu nào sau đây KHÔNG đúng về Logcat trong Android Studio?",
    "opts": [
      "Logcat có chức năng lọc dữ liệu theo thẻ hoặc tên gói ứng dụng",
      "Logcat hiển thị thông tin trên màn hình của ứng dụng trên thiết bị Android",
      "Cần có kết nối giữa máy tính và thiết bị Android để hiển thị dữ liệu",
      "Logcat hiển thị thông tin trên máy tính của lập trình viên"
    ],
    "ans": 1,
    "hint": "Toast mới hiện trên màn hình thiết bị người dùng.",
    "exp": "Phát biểu &quot;<b>Logcat hiển thị thông tin trên màn hình của ứng dụng trên thiết bị Android</b>&quot; là <b>SAI</b>; Logcat chỉ hiển thị trong cửa sổ Logcat trên máy tính phát triển (Android Studio)."
  },
  {
    "id": "it4785_old_143",
    "chapter": 1,
    "topic": "Đề GK 20241 · Ngôn ngữ không native",
    "source": "Đề GK 20241 · Test A · Câu 19 (11/12) · Đề GK 20241 · 151903 · Câu 6",
    "type": "mc",
    "q": "Ngôn ngữ lập trình nào KHÔNG được dùng để lập trình ứng dụng Android dạng native?",
    "opts": [
      "C++",
      "Kotlin",
      "Java",
      "JavaScript"
    ],
    "ans": 3,
    "hint": "Java/Kotlin chạy trên ART, C++ chạy qua NDK.",
    "exp": "<b>JavaScript</b> không phải ngôn ngữ phát triển Android native (thường dùng cho web hoặc framework cross-platform như React Native)."
  },
  {
    "id": "it4785_old_147",
    "chapter": 1,
    "topic": "Đề GK 20241 · Khai báo Float trong Kotlin",
    "source": "Đề GK 20241 · 151903 · Câu 5",
    "type": "mc",
    "q": "Trong Kotlin, câu lệnh nào khai báo biến kiểu số thực <code>Float</code> với giá trị khởi tạo 3.14?",
    "opts": [
      "val x = 3.14",
      "float x = 3.14",
      "double x = 3.14",
      "val x = 3.14f"
    ],
    "ans": 3,
    "hint": "Mặc định hằng số thập phân trong Kotlin có kiểu Double.",
    "exp": "Thêm hậu tố <b>f</b> (hoặc <code>F</code>) để tạo literal kiểu <code>Float</code>: <b>val x = 3.14f</b>. Không có hậu tố thì Kotlin suy luận thành <code>Double</code>."
  },
  {
    "id": "it4785_old_150",
    "chapter": 7,
    "topic": "Đề GK 20241 · Thành phần chạy nền Service",
    "source": "Đề GK 20241 · 151903 · Câu 16",
    "type": "mc",
    "q": "Thành phần nào được sử dụng để xử lý các tác vụ nền không có giao diện người dùng trong Android?",
    "opts": [
      "Service",
      "Activity",
      "Fragment",
      "ViewModel"
    ],
    "ans": 0,
    "hint": "Một trong 4 application components chính của Android.",
    "exp": "<b>Service</b> là thành phần ứng dụng chạy nền không có UI để thực hiện tác vụ dài như phát nhạc hoặc tải dữ liệu."
  }
];
