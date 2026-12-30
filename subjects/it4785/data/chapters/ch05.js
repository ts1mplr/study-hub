window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[5] = [
  {
    "chapter": 5,
    "topic": "Kotlin Collections & Package",
    "source": "Google Android Quiz · Trình bày một danh sách có thể cuộn",
    "type": "mc",
    "q": "Trước khi chạy mã dưới đây, bạn nên khởi chạy simpleList dưới dạng một danh sách ___.",
    "opts": [
      "Int",
      "scrollable",
      "sorted",
      "mutable"
    ],
    "ans": 3,
    "hint": "Liên hệ kiến thức mục \"Danh sách cuộn, Lưới & Material Design 3\" (Chương 5).",
    "exp": "Đáp án chính xác là: <b>mutable</b>. Đoạn mã gọi trực tiếp <code>simpleList.add(-5)</code> và <code>simpleList.remove(4)</code> để thêm và xoá phần tử nên <code>simpleList</code> bắt buộc là danh sách có thể thay đổi (<code>MutableList</code>, tạo bằng <code>mutableListOf(...)</code>). Danh sách chỉ đọc (<code>List</code>) không có hai phương thức này.",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "println(simpleList)\nsimpleList.add(-5)\nsimpleList.remove(4)\nprintln(simpleList)"
    },
    "id": "it4785_ch05_014"
  },
  {
    "chapter": 5,
    "topic": "Kotlin Collections & Package",
    "source": "Google Android Quiz · Trình bày một danh sách có thể cuộn",
    "type": "ms",
    "q": "Câu lệnh nào sau đây là hợp lệ? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "val list = listOf(1, 2, 5)",
      "val oddNumbers = mutableListOf(\"1\", \"9\", \"15\")",
      "val listValues: MutableList&lt;Boolean&gt;",
      "val fruits = list(\"apple\", \"banana\", \"pear\")",
      "val words: List&lt;String&gt; = listOf(\"jump\", \"run\", \"skip\")"
    ],
    "ans": [
      0,
      1,
      4
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>val list = listOf(1, 2, 5)</b>; <b>val oddNumbers = mutableListOf(\"1\", \"9\", \"15\")</b>; <b>val words: List&lt;String&gt; = listOf(\"jump\", \"run\", \"skip\")</b>. Trong Kotlin, danh sách bất biến và khả biến được tạo bằng <code>listOf()</code> và <code>mutableListOf()</code>. Lệnh <code>val listValues: MutableList&lt;Boolean&gt;</code> thiếu giá trị khởi tạo, còn <code>list()</code> không phải hàm khởi tạo hợp lệ.",
    "id": "it4785_ch05_015"
  },
  {
    "chapter": 5,
    "topic": "Kotlin Collections & Package",
    "source": "Google Android Quiz · Trình bày một danh sách có thể cuộn",
    "type": "ms",
    "q": "Câu nào sau đây là đúng về gói (package)? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Bạn có thể sử dụng gói để sắp xếp mã.",
      "Để sử dụng lớp (class) qua một gói khác, bạn phải nhập rõ ràng lớp đó vào mã.",
      "Tên gói thường được cấu trúc từ riêng đến chung.",
      "Bạn nên sử dụng các gói để nhóm các lớp (class) theo chức năng."
    ],
    "ans": [
      0,
      1,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Bạn có thể sử dụng gói để sắp xếp mã.</b>; <b>Để sử dụng lớp (class) qua một gói khác, bạn phải nhập rõ ràng lớp đó vào mã.</b>; <b>Bạn nên sử dụng các gói để nhóm các lớp (class) theo chức năng.</b>. Gói (package) giúp tổ chức mã rõ ràng và tránh xung đột tên lớp bằng cách dùng lệnh <code>import</code> khi tham chiếu chéo. Theo quy ước tên miền đảo ngược (như <code>com.example.app</code>), tên gói đi từ <b>chung đến riêng</b> chứ không phải riêng đến chung.",
    "id": "it4785_ch05_018"
  },
  {
    "chapter": 5,
    "topic": "Resource Annotations",
    "source": "Google Android Quiz · Trình bày một danh sách có thể cuộn",
    "type": "mc",
    "q": "Bạn nên làm gì để đảm bảo truyền đúng loại mã nhận dạng tài nguyên cho một hàm khởi tạo?",
    "opts": [
      "Sử dụng Trình điều hợp để buộc dùng kiểu này.",
      "Chỉ sử dụng stringResourceId hoặc imageResourceId .",
      "Sử dụng chú giải về tài nguyên.",
      "Áp dụng quy ước đặt tên để truyền mã nhận dạng ở dạng R.&lt;type&gt; .",
      "Không phương án nào ở trên"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Danh sách cuộn, Lưới & Material Design 3\" (Chương 5).",
    "exp": "Đáp án chính xác là: <b>Sử dụng chú giải về tài nguyên.</b>. Các chú giải tài nguyên (như <code>@StringRes</code>, <code>@DrawableRes</code>) giúp công cụ kiểm tra tĩnh (Android Lint) phát hiện ngay khi truyền nhầm loại ID tài nguyên (vì mọi ID <code>R.*</code> đều có kiểu <code>Int</code>), tránh lỗi logic khi chạy ứng dụng.",
    "id": "it4785_ch05_019"
  },
  {
    "chapter": 5,
    "topic": "Danh sách cuộn Compose",
    "source": "Slide Lesson 6 · Compose Unit 3",
    "type": "mc",
    "q": "Thành phần Jetpack Compose nào tương đương trực tiếp với RecyclerView (dọc) — chỉ compose và render các phần tử đang hiển thị trên màn hình?",
    "opts": [
      "Column kết hợp verticalScroll",
      "LazyColumn",
      "ScrollBox",
      "ListContainer"
    ],
    "ans": 1,
    "hint": "Từ khóa Lazy biểu thị việc render theo nhu cầu khi cuộn.",
    "exp": "<b>LazyColumn</b> chỉ tạo và bố trí các item nằm trong vùng nhìn thấy, tối ưu hiệu năng tương tự <code>RecyclerView</code>. Với danh sách lớn cần <code>verticalScroll</code> trên <code>Column</code> sẽ gây tốn bộ nhớ.",
    "id": "it4785_ch05_030"
  },
  {
    "chapter": 5,
    "topic": "Danh sách cuộn Compose",
    "source": "Slide Lesson 6 · Compose Unit 3",
    "type": "mc",
    "q": "Để hiển thị danh sách dạng lưới có thể cuộn theo chiều dọc trong Jetpack Compose, ta sử dụng composable nào?",
    "opts": [
      "LazyGrid",
      "LazyVerticalGrid",
      "GridColumn",
      "RecyclerGrid"
    ],
    "ans": 1,
    "hint": "Kết hợp với GridCells.Fixed(count) hoặc GridCells.Adaptive(minSize).",
    "exp": "<b>LazyVerticalGrid</b> (với tham số <code>columns = GridCells.Fixed(2)</code> hoặc <code>Adaptive</code>) hiển thị lưới cuộn dọc hiệu quả trong Compose.",
    "id": "it4785_ch05_031"
  },
  {
    "chapter": 5,
    "topic": "Material Design 3",
    "source": "Slide Lesson 6 · Compose Unit 3",
    "type": "ms",
    "q": "Chọn TẤT CẢ các trụ cột (thuộc tính) cốt lõi của MaterialTheme trong Material Design 3 (Jetpack Compose):",
    "opts": [
      "colorScheme",
      "typography",
      "shapes",
      "layoutManager"
    ],
    "ans": [
      0,
      1,
      2
    ],
    "hint": "MaterialTheme định nghĩa hệ thống màu sắc, kiểu chữ và hình dáng bo góc.",
    "exp": "<code>MaterialTheme</code> gồm 3 trụ cột chính: <b>colorScheme</b> (màu sắc Light/Dark), <b>typography</b> (kiểu chữ), và <b>shapes</b> (độ bo góc các thành phần).",
    "id": "it4785_ch05_032"
  },
  {
    "id": "it4785_ch05_gk261_27",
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
    "id": "it4785_ch05_gk261_32",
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
    "id": "it4785_ch05_gk261_33",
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
    "id": "it4785_ch05_gk261_34",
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
    "id": "it4785_ch05_gk261_35",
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
  }
];
