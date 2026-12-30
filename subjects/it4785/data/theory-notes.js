window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.theoryNotes = [
  {
    chapter: 1,
    slide: "Lesson 1.1–1 · Unit 1",
    title: "Tổng quan Android & Cơ bản Kotlin",
    summary: "Hệ sinh thái Android, kiến trúc ngăn xếp 5 tầng (Android Stack), các khối xây dựng ứng dụng và cú pháp nền tảng của Kotlin (toán tử, kiểu dữ liệu, val/var, when, danh sách/mảng, Null Safety).",
    sections: [
      {
        heading: "1. Kiến trúc ngăn xếp 5 tầng của Android",
        bodyHtml: "<p>Android là hệ điều hành di động mã nguồn mở (giấy phép Apache) dựa trên nhân <b>Linux Kernel</b>. Mỗi ứng dụng chạy trong tiến trình riêng với một phiên bản <b>Android Runtime (ART)</b> riêng biệt.</p>",
        visual: { kind: "android_stack", caption: "Kiến trúc 5 tầng của hệ điều hành Android (Lesson 1.2)" }
      },
      {
        heading: "2. Toán tử, kiểu dữ liệu và biến trong Kotlin",
        bodyHtml: "<ul><li>Kotlin là ngôn ngữ <b>kiểu tĩnh (statically typed)</b>: kiểu được xác định tại thời điểm biên dịch và không tự ép kiểu ngầm giữa các kiểu số (phải gọi <code>toByte()</code>, <code>toInt()</code>, <code>toDouble()</code>...).</li><li><b>val</b>: biến bất biến (chỉ đọc, gán một lần); <b>var</b>: biến khả biến (có thể gán lại). Tệp mã nguồn Kotlin có đuôi <code>.kt</code> hoặc <code>.kts</code> và tương tác hoàn toàn với Java.</li><li>Khối điều khiển <code>when</code> thay thế linh hoạt cho <code>switch</code>, hỗ trợ kiểm tra khoảng <code>in 1..39</code>, nhiều giá trị và trả về giá trị như một biểu thức.</li><li><code>listOf()</code> tạo danh sách bất biến; <code>mutableListOf()</code> / <code>arrayListOf()</code> cho phép thêm/xóa phần tử; <code>arrayOf()</code> có kích thước cố định nhưng sửa được phần tử.</li></ul>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "KotlinBasics.kt",
          code: "val results = 42\nwhen (results) {\n    0 -> println(\"No results\")\n    in 1..39 -> println(\"Got results!\")\n    else -> println(\"That's a lot of results!\")\n}\nval list = arrayListOf(1, 2, 3)"
        }
      },
      {
        heading: "3. Bốn toán tử Null Safety trong Kotlin",
        bodyHtml: "<p>Theo mặc định, biến trong Kotlin <b>không được nhận giá trị null</b> nhằm tránh lỗi <code>NullPointerException</code> ngay từ lúc biên dịch.</p>",
        visual: {
          kind: "table",
          headers: ["Toán tử", "Tên gọi", "Ví dụ &amp; Ý nghĩa"],
          rows: [
            ["<code>T?</code>", "Nullable type", "<code>var books: Int? = null</code> (cho phép nhận null)"],
            ["<code>?.</code>", "Safe call", "<code>books?.dec()</code> → trả về <code>null</code> nếu <code>books</code> null"],
            ["<code>?:</code>", "Elvis operator", "<code>books?.dec() ?: 0</code> → giá trị mặc định khi vế trái null"],
            ["<code>!!</code>", "Not-null assertion", "<code>s!!.length</code> → ép non-null (ném NPE nếu null)"]
          ],
          caption: "Bảng tổng hợp 4 toán tử kiểm tra null an toàn trong Kotlin"
        }
      }
    ],
    examTraps: [
      "Tầng thấp nhất là <b>Linux Kernel</b> (quản lý driver, bộ nhớ, bảo mật); tầng cao nhất là <b>System and User Apps</b>.",
      "Đuôi tệp mã nguồn Kotlin là <b>.kt</b> hoặc <b>.kts</b> (KHÔNG phải <code>.kot</code>).",
      "Dùng <code>val</code> cho <code>mutableListOf()</code> hay <code>arrayOf()</code> không cho gán lại tham chiếu biến, nhưng <b>vẫn sửa được nội dung phần tử bên trong</b>.",
      "Phép chia hai số nguyên <code>1 / 2</code> trả về <code>kotlin.Int = 0</code>; muốn số thực phải dùng <code>1.0 / 2.0</code>."
    ]
  },
  {
    chapter: 2,
    slide: "Lesson 2–3 · Unit 1–2",
    title: "Hàm, Lambda & OOP trong Kotlin",
    summary: "Hàm một biểu thức, kiểu trả về mặc định Unit, tham số mặc định/đặt tên, lambda và hàm bậc cao, bộ lọc eager vs lazy, kế thừa với open/interface, hàm mở rộng và các lớp đặc biệt.",
    sections: [
      {
        heading: "1. Hàm, Lambda và hàm bậc cao",
        bodyHtml: "<ul><li>Điểm bắt đầu chương trình là <code>fun main()</code> (tham số <code>args: Array&lt;String&gt;</code> là tùy chọn). Mọi hàm Kotlin khai báo bằng từ khóa <code>fun</code>; nếu không ghi kiểu trả về thì mặc định là <b>Unit</b>.</li><li>Hỗ trợ <b>tham số mặc định</b> (<code>speed: String = \"fast\"</code>), <b>đối số đặt tên</b> và <b>hàm một biểu thức</b> (<code>fun double(x: Int): Int = x * 2</code>).</li><li><b>Lambda</b> là biểu thức hàm không tên. Khi lambda là tham số cuối cùng của hàm bậc cao, có thể viết ngoài ngoặc tròn (<b>trailing lambda</b>). Dùng toán tử <code>::</code> để truyền tham chiếu hàm có tên.</li></ul>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "FunctionsAndFilters.kt",
          code: "fun encodeMsg(msg: String, encode: (String) -> String) = encode(msg)\nval upper = encodeMsg(\"abc\") { it.uppercase() }\n\nval instruments = listOf(\"viola\", \"cello\", \"violin\")\nval eager = instruments.filter { it[0] == 'v' }\nval lazy  = instruments.asSequence().filter { it[0] == 'v' }.toList()"
        }
      },
      {
        heading: "2. Kế thừa, Interface và Hàm mở rộng",
        bodyHtml: "<ul><li>Mọi lớp và phương thức trong Kotlin mặc định là <b>final</b>. Muốn cho phép kế thừa phải thêm từ khóa <code>open</code> (hoặc <code>abstract</code>), và lớp con dùng <code>override</code> khi ghi đè.</li><li>Mỗi lớp chỉ kế thừa trực tiếp từ <b>1 lớp cha</b>, nhưng có thể triển khai <b>nhiều interface</b>.</li><li><b>Extension function</b> (<code>fun Int.isOdd(): Boolean = this % 2 == 1</code>) bổ sung hàm mới cho lớp có sẵn mà không cần kế thừa hay sửa mã nguồn lớp gốc (không truy cập được thuộc tính <code>private</code>).</li><li>Hàm dựng chính nằm ở tiêu đề lớp; tham số không có <code>val/var</code> chỉ tồn tại trong phạm vi hàm dựng và khối <code>init</code>. Hàm dựng phụ phải ủy quyền về hàm dựng chính qua <code>this(...)</code>.</li></ul>"
      },
      {
        heading: "3. Các lớp đặc biệt trong Kotlin",
        bodyHtml: "<p>Kotlin cung cấp các khai báo lớp rút gọn cho những mẫu thiết kế phổ biến trong ứng dụng Android/Compose:</p>",
        visual: {
          kind: "table",
          headers: ["Cú pháp", "Đặc điểm cốt lõi", "Ứng dụng điển hình"],
          rows: [
            ["<code>data class</code>", "Tự sinh <code>toString, equals, hashCode, copy</code> &amp; toán tử phá hủy", "<code>UiState</code>, model API, Room <code>@Entity</code>"],
            ["<code>enum class</code>", "Tập hữu hạn hằng số có tên (có thể kèm thuộc tính)", "Danh sách route màn hình cố định, trạng thái"],
            ["<code>object</code>", "Singleton — duy nhất 1 thể hiện tồn tại", "Retrofit API client, Repository tiện ích"],
            ["<code>companion object</code>", "Thành phần dùng chung cho mọi instance của lớp", "<code>ViewModelProvider.Factory</code>, hằng số"],
            ["<code>Pair / Triple</code>", "Cặp 2 hoặc 3 giá trị (<code>to</code> infix tạo <code>Pair</code>)", "Dữ liệu tạm, khởi tạo <code>mapOf(k to v)</code>"]
          ],
          caption: "Các lớp đặc biệt trọng tâm từ Lesson 3"
        }
      }
    ],
    examTraps: [
      "Kiểu trả về mặc định của hàm Kotlin là <b>Unit</b> (KHÔNG phải <code>void</code>).",
      "Trong <code>class B(x: Int)</code>, <code>x</code> KHÔNG phải thuộc tính của đối tượng nên gọi <code>bb.x</code> sẽ lỗi biên dịch — phải viết <code>class C(val y: Int)</code>.",
      "Bộ lọc <code>filter()</code> thông thường là <b>eager</b> (tạo list trung gian ngay); muốn <b>lazy</b> phải gọi <code>asSequence()</code> trước rồi kết thúc bằng <code>toList()</code>.",
      "Mức độ hiển thị mặc định trong Kotlin là <b>public</b>."
    ]
  },
  {
    chapter: 3,
    slide: "Lesson 4 · Unit 1",
    title: "Ứng dụng Compose đầu tiên & Tài nguyên",
    summary: "Cấu trúc dự án Android Compose, Gradle và API Level, vòng khởi chạy MainActivity với enableEdgeToEdge/setContent, @Composable/@Preview, Layout cơ bản, tài nguyên res/ + lớp R và Accessibility.",
    sections: [
      {
        heading: "1. Cấu hình Gradle và API Level",
        bodyHtml: "<ul><li><b>Gradle</b> là hệ thống tự động hóa build: quản lý plugin (<code>com.android.application</code>, <code>kotlin-android</code>, <code>kotlin-compose</code>), thuộc tính SDK, dependencies (dùng <code>compose-bom</code>) và repositories (<code>google()</code>, <code>mavenCentral()</code>).</li><li>Bật Compose trong module app bằng <code>buildFeatures { compose = true }</code>.</li><li>Quan hệ 3 chỉ số SDK luôn thỏa: <b>minSdk &lt;= targetSdk &lt;= compileSdk</b>.</li></ul>",
        visual: {
          kind: "table",
          headers: ["Thuộc tính SDK", "Ý nghĩa"],
          rows: [
            ["<code>minSdk</code>", "Cấp độ API tối thiểu thiết bị cần có để cài đặt ứng dụng"],
            ["<code>targetSdk</code>", "Phiên bản Android cao nhất mà ứng dụng đã được kiểm thử hành vi"],
            ["<code>compileSdk</code>", "Phiên bản thư viện Android SDK dùng để biên dịch mã nguồn"]
          ],
          caption: "Phân biệt minSdk, targetSdk và compileSdk trong build.gradle.kts"
        }
      },
      {
        heading: "2. MainActivity, @Composable và Layout cơ bản",
        bodyHtml: "<p>Ứng dụng Compose sử dụng <code>ComponentActivity</code>, kích hoạt hiển thị tràn viền bằng <code>enableEdgeToEdge()</code> và vẽ cây UI bên trong khối <code>setContent { ... }</code>. Ba layout composable nền tảng là <b>Column</b> (dọc), <b>Row</b> (ngang) và <b>Box</b> (xếp chồng).</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "MainActivity.kt",
          code: "class MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        enableEdgeToEdge()\n        setContent {\n            MyAppTheme {\n                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->\n                    Greeting(\"Android\", Modifier.padding(innerPadding))\n                }\n            }\n        }\n    }\n}\n\n@Preview(showBackground = true)\n@Composable\nfun GreetingPreview() { Greeting(\"IT4785\") }"
        }
      },
      {
        heading: "3. Tài nguyên (res/), Lớp R và Accessibility",
        bodyHtml: "<ul><li>Các tệp tĩnh đặt trong <code>res/drawable/</code>, <code>res/mipmap/</code> (biểu tượng app) và <code>res/values/</code> (chuỗi, màu, theme). Quy ước đặt tên: chữ thường kèm dấu gạch dưới (VD: <code>ic_launcher.xml</code>).</li><li>Android tự sinh lớp <b>R</b> để truy cập tài nguyên qua <code>R.&lt;resource_type&gt;.&lt;resource_name&gt;</code> (VD: <code>R.string.app_name</code>, <code>R.drawable.ic_launcher</code>).</li><li><b>Kích thước</b>: dùng <code>dp</code> cho layout/khoảng cách (<code>Modifier.size(80.dp)</code>) và <code>sp</code> cho cỡ chữ (<code>fontSize = 20.sp</code>).</li><li><b>Accessibility (Trợ năng)</b>: vùng chạm tối thiểu <b>48dp × 48dp</b>; tỷ lệ tương phản tối thiểu <b>4.5:1</b> (văn bản nhỏ) và <b>3.0:1</b> (văn bản lớn); thêm <code>contentDescription</code> cho ảnh mang thông tin và đặt <code>contentDescription = null</code> cho ảnh trang trí (TalkBack &amp; Switch Access).</li></ul>"
      }
    ],
    examTraps: [
      "<code>@Preview</code> chỉ xem trước được khi gắn trên hàm <code>@Composable</code> không có tham số bắt buộc (hoặc có giá trị mặc định).",
      "Ảnh thuần trang trí KHÔNG nên gán chuỗi mô tả vô nghĩa — đặt <b>contentDescription = null</b> để trình đọc màn hình TalkBack bỏ qua.",
      "Đừng quên truyền <code>innerPadding</code> từ <code>Scaffold</code> vào composable nội dung để tránh bị thanh hệ thống hoặc TopAppBar che khuất."
    ]
  },
  {
    chapter: 4,
    slide: "Lesson 5 · Unit 2",
    title: "UI tương tác, State & Testing (Compose)",
    summary: "Các điều khiển tương tác (Button, TextField, Checkbox, Switch, RadioButton, Slider), cơ chế Recomposition với remember/mutableStateOf, State Hoisting (Stateful vs Stateless), Resource Annotations và kiểm thử tự động AAA (Local & Compose UI Test).",
    sections: [
      {
        heading: "1. Điều khiển tương tác Compose cơ bản",
        bodyHtml: "<p>Dùng <code>Spacer(Modifier.height(16.dp))</code> (bội số của 4.dp) để tạo khoảng cách thay vì nhét khoảng trắng vào chuỗi. Mọi composable đều có thể bắt sự kiện chạm qua <code>Modifier.clickable { ... }</code>.</p>",
        visual: {
          kind: "table",
          headers: ["Composable", "Tham số State chính", "Mục đích sử dụng"],
          rows: [
            ["<code>Button</code>", "<code>onClick</code>, <code>enabled</code>, <code>colors</code>, <code>shape</code>", "Thực hiện hành động khi người dùng nhấn"],
            ["<code>TextField</code>", "<code>value</code>, <code>onValueChange</code>, <code>keyboardOptions</code>, <code>visualTransformation</code>", "Nhập văn bản; che mật khẩu bằng <code>PasswordVisualTransformation()</code>"],
            ["<code>Checkbox</code>", "<code>checked</code>, <code>onCheckedChange</code>", "Bật/tắt tùy chọn đúng/sai (có thể chọn nhiều)"],
            ["<code>Switch</code>", "<code>checked</code>, <code>onCheckedChange</code>", "Bật/tắt cài đặt có hiệu lực ngay"],
            ["<code>RadioButton</code>", "<code>selected</code>, <code>onClick</code>", "Chọn duy nhất 1 phương án trong nhóm"],
            ["<code>Slider</code>", "<code>value</code>, <code>onValueChange</code>, <code>valueRange</code>, <code>steps</code>", "Chọn giá trị số trong khoảng liên tục"]
          ],
          caption: "Các form control cốt lõi trong Jetpack Compose (Lesson 5)"
        }
      },
      {
        heading: "2. Recomposition, remember và State Hoisting",
        bodyHtml: "<p>Khi một đối tượng <code>State</code> thay đổi, Compose đánh dấu các <b>recomposition scope</b> đã đọc state đó để chạy lại và cập nhật UI (các nhánh không phụ thuộc có thể được skip). Biến cục bộ thông thường sẽ bị reset về giá trị đầu khi recomposition xảy ra.</p><p><b>State Hoisting</b> chuyển state từ composable con lên composable cha để tách biệt dữ liệu và hiển thị, tạo <b>Single Source of Truth</b> và luồng dữ liệu một chiều (UDF).</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "StateHoisting.kt",
          code: "@Composable\nfun CounterScreen() {\n    var count by remember { mutableIntStateOf(0) }\n    Counter(count = count, onIncrement = { count++ })\n}\n\n@Composable\nfun Counter(count: Int, onIncrement: () -> Unit) {\n    Button(onClick = onIncrement) {\n        Text(\"Count: $count\")\n    }\n}"
        }
      },
      {
        heading: "3. Resource Annotations và Kiểm thử tự động (AAA)",
        bodyHtml: "<ul><li><b>Resource annotations</b> (<code>@StringRes</code>, <code>@DrawableRes</code>) gắn trên tham số <code>Int</code> giúp Android Studio/Lint cảnh báo khi truyền nhầm loại ID tài nguyên.</li><li>Cấu trúc kiểm thử chuẩn <b>AAA</b>: <b>Arrange</b> (chuẩn bị dữ liệu) → <b>Act</b> (thực hiện hành vi) → <b>Assert</b> (kiểm tra kết quả).</li></ul>",
        visual: {
          kind: "table",
          headers: ["Tiêu chí", "Local Test", "Instrumented / Compose UI Test"],
          rows: [
            ["Thư mục", "<code>src/test/</code>", "<code>src/androidTest/</code>"],
            ["Nơi chạy", "JVM trên máy tính phát triển", "Thiết bị thật hoặc emulator"],
            ["Tốc độ", "Nhanh", "Chậm hơn"],
            ["Phạm vi", "Logic thuần, hàm tính toán, ViewModel", "UI Compose (<code>createComposeRule()</code>), Navigation, Room"]
          ],
          caption: "So sánh Local Test và Instrumented Test trên Android"
        }
      }
    ],
    examTraps: [
      "<code>PasswordVisualTransformation()</code> CHỈ thay đổi cách hiển thị (thành dấu chấm che) — chuỗi thật truyền vào <code>onValueChange</code> vẫn giữ nguyên giá trị gốc.",
      "<code>Checkbox</code>, <code>Switch</code> và <code>RadioButton</code> trong Compose <b>không tự hiển thị nhãn</b> — cần đặt cùng <code>Text</code> bên trong một <code>Row</code>.",
      "Trong UI test Compose, dùng <code>composeTestRule.onNodeWithText(\"...\")</code>, <code>performClick()</code> và <code>assertIsDisplayed()</code>."
    ]
  },
  {
    chapter: 5,
    slide: "Lesson 6 · Unit 3",
    title: "Danh sách cuộn, Lưới & Material Design 3",
    summary: "LazyColumn/items(), LazyVerticalGrid (Fixed vs Adaptive), Adaptive Icon và Vector Drawable, hệ thống thiết kế Material 3 (colorScheme, typography, shapes, Scaffold/Card), thứ tự Modifier, Animation API và Semantics.",
    sections: [
      {
        heading: "1. LazyColumn và LazyVerticalGrid",
        bodyHtml: "<p><code>Column</code> compose toàn bộ phần tử con ngay lập tức — nếu có 1.000 item sẽ rất lãng phí bộ nhớ dù chỉ thấy khoảng 6 item. <b>LazyColumn</b> chỉ compose và layout các phần tử đang nằm trong vùng nhìn thấy (viewport) cộng một vùng đệm nhỏ.</p>",
        visual: {
          kind: "table",
          headers: ["Container", "Khi nào sử dụng", "Lưu ý cú pháp"],
          rows: [
            ["<code>Column</code>", "Nội dung ít, số lượng cố định", "Dùng <code>Spacer</code> hoặc <code>Arrangement.spacedBy()</code>"],
            ["<code>LazyColumn</code>", "Danh sách dài / độ dài chưa biết", "Bắt buộc dùng DSL <code>items(list) { item -&gt; ... }</code>"],
            ["<code>LazyVerticalGrid</code>", "Nội dung dạng lưới / ô vuông", "<code>GridCells.Fixed(2)</code> hoặc <code>GridCells.Adaptive(128.dp)</code>"]
          ],
          caption: "Chọn container phù hợp theo quy mô và hình dạng nội dung (Lesson 6)"
        }
      },
      {
        heading: "2. Adaptive Icon và Vector Drawable",
        bodyHtml: "<ul><li><b>Adaptive Icon</b> gồm 2 lớp tách biệt: <b>foreground</b> (logo/biểu tượng) và <b>background</b> (nền phẳng/họa tiết đơn giản). Android launcher tự cắt mặt nạ (tròn, vuông bo góc, squircle).</li><li>Canvas chuẩn là <b>108×108dp</b>, trong đó chi tiết quan trọng phải nằm gọn trong vùng an toàn <b>66×66dp</b> ở giữa. Lưu icon launcher trong <code>res/mipmap/</code> (theo các mật độ mdpi→xxxhdpi), tạo bằng <b>Image Asset Studio</b>.</li><li><b>Vector Drawable</b> là file XML (<code>&lt;vector&gt;</code>, <code>&lt;path&gt;</code>) lưu tọa độ toán học nên phóng to không bị vỡ nét như ảnh bitmap.</li></ul>"
      },
      {
        heading: "3. Material 3 Theming, Modifier và Animation",
        bodyHtml: "<ul><li><b>MaterialTheme</b> (<code>androidx.compose.material3</code>) gồm 3 hệ thống: <code>colorScheme</code> (cặp vai trò ngữ nghĩa <code>primary/onPrimary</code>, <code>primaryContainer/onPrimaryContainer</code>, <code>surface/onSurface</code>, <code>error</code>), <code>typography</code> (Display, Headline, Title, Body, Label) và <code>shapes</code> (Small, Medium, Large).</li><li><b>Chọn component đúng mục đích</b>: <code>Scaffold</code> (khung màn hình TopAppBar/FAB/BottomBar + <code>innerPadding</code>), <code>Card</code> (nhóm nội dung liên quan), <code>Surface</code> (container theo theme chung).</li><li><b>Thứ tự Modifier</b> quyết định vùng được vẽ, cắt và nhận sự kiện: <code>clip().background()</code> khác hoàn toàn <code>background().clip()</code>.</li><li><b>4 Animation API</b>: một thuộc tính → <code>animate*AsState</code>; ẩn/hiện → <code>AnimatedVisibility</code>; kích thước thay đổi theo nội dung → <code>Modifier.animateContentSize()</code>; nhiều thuộc tính phối hợp cùng lúc → <code>updateTransition</code>.</li></ul>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "MaterialListScreen.kt",
          code: "Scaffold(topBar = { TopAppBar(title = { Text(\"Superheroes\") }) }) { innerPadding ->\n    LazyColumn(\n        contentPadding = innerPadding,\n        verticalArrangement = Arrangement.spacedBy(8.dp)\n    ) {\n        items(heroes) { hero ->\n            Card(shape = MaterialTheme.shapes.medium) {\n                Text(hero.name, style = MaterialTheme.typography.headlineSmall)\n            }\n        }\n    }\n}"
        }
      }
    ],
    examTraps: [
      "Lỗi phổ biến với <code>LazyColumn</code>: quên gọi <code>items(list)</code> hoặc dùng <code>padding</code> lên toàn danh sách thay vì <code>contentPadding</code> / padding từng Card.",
      "Đừng hard-code mã màu RGB và cỡ chữ <code>sp</code> lặp đi lặp lại — luôn dùng <code>MaterialTheme.colorScheme</code> và <code>MaterialTheme.typography</code> để Dark Theme hoạt động tự động.",
      "Vùng an toàn của Adaptive Icon là <b>66×66dp</b> trên canvas <b>108×108dp</b>; thư mục lưu launcher icon là <b>res/mipmap/</b> (không phải <code>res/drawable/</code>)."
    ]
  },
  {
    chapter: 6,
    slide: "Lesson 7 · Unit 4",
    title: "Điều hướng Jetpack Compose & Adaptive Layout",
    summary: "Navigation Compose (NavController, NavHost, NavGraph, route bằng enum, callback pattern, navArgument, savedStateHandle, popBackStack), Implicit Intent từ Compose và Adaptive Layout với WindowSizeClass.",
    sections: [
      {
        heading: "1. Navigation Compose cốt lõi",
        bodyHtml: "<p>Trong Jetpack Compose, ứng dụng thường theo mô hình <b>một Activity</b> và mỗi màn hình là một hàm <code>@Composable</code>. Các thành phần chính của thư viện <code>navigation-compose</code>:</p><ul><li><b>NavController</b> (khởi tạo bằng <code>rememberNavController()</code>): điều phối di chuyển, gọi <code>navigate(route)</code> và <code>popBackStack()</code>.</li><li><b>NavGraph</b>: mô tả tập destination và quan hệ điều hướng.</li><li><b>NavHost</b>: composable hiển thị destination ứng với route hiện tại, nhận <code>navController</code> và <code>startDestination</code>.</li><li><b>NavBackStackEntry</b>: một phần tử trong Back Stack, lưu tham số (<code>arguments</code>) và <code>savedStateHandle</code>.</li><li>Nên định nghĩa route bằng <code>enum class</code> (dùng <code>.name</code>) để tránh sai chính tả chuỗi.</li></ul>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "AppNavigation.kt",
          code: "enum class CupcakeScreen { Start, Flavor, Pickup, Summary }\n\nval navController = rememberNavController()\nNavHost(navController, startDestination = CupcakeScreen.Start.name) {\n    composable(CupcakeScreen.Start.name) {\n        StartOrderScreen(\n            onNextButtonClicked = {\n                navController.navigate(CupcakeScreen.Flavor.name)\n            }\n        )\n    }\n    composable(\n        route = \"detail/{productId}?name={name}\",\n        arguments = listOf(\n            navArgument(\"productId\") { type = NavType.IntType },\n            navArgument(\"name\") { type = NavType.StringType; defaultValue = \"\" }\n        )\n    ) { entry ->\n        val id = entry.arguments?.getInt(\"productId\") ?: 0\n    }\n}"
        }
      },
      {
        heading: "2. Callback Pattern, Trả kết quả và Back Stack",
        bodyHtml: "<ul><li><b>Tách biệt logic điều hướng</b>: KHÔNG truyền trực tiếp <code>navController</code> vào các màn hình con; hãy truyền lambda callback (<code>onNext()</code>, <code>onCancel()</code>) để màn hình độc lập, dễ test và dễ thích ứng đa thiết bị.</li><li><b>Back vs Up</b>: <i>Back</i> quay lại màn hình liền trước theo lịch sử Back Stack; <i>Up</i> đi lên màn hình cha trong cấu trúc ứng dụng.</li><li><b>popBackStack(route, inclusive, saveState)</b>: quay về một màn hình bất kỳ; nếu <code>inclusive = true</code> thì xóa luôn cả destination <code>route</code> đó khỏi stack.</li><li><b>Trả kết quả về màn hình trước</b>: màn hình sau gọi <code>navController.previousBackStackEntry?.savedStateHandle?.set(\"key\", value)</code> rồi <code>popBackStack()</code>; màn hình trước đọc bằng <code>savedStateHandle.getStateFlow(\"key\", null).collectAsStateWithLifecycle()</code>.</li></ul>"
      },
      {
        heading: "3. Implicit Intent và Adaptive Layout (WindowSizeClass)",
        bodyHtml: "<p>Để mở ứng dụng khác (điện thoại, SMS, trình duyệt, bản đồ) từ Compose, dùng <b>Implicit Intent</b> kết hợp <code>LocalContext.current</code> và <code>context.startActivity(intent)</code>. Với giao diện thích ứng đa màn hình, dùng <code>calculateWindowSizeClass(this)</code> đo kích thước <b>cửa sổ hiện có</b> thay vì đoán model thiết bị:</p>",
        visual: {
          kind: "table",
          headers: ["WindowWidthSizeClass", "Thiết bị / Cửa sổ điển hình", "Kiểu điều hướng Material 3 &amp; Bố cục"],
          rows: [
            ["<code>Compact</code>", "Điện thoại dọc", "<code>NavigationBar</code> (bottom bar), 1 pane nội dung"],
            ["<code>Medium</code>", "Điện thoại ngang, tablet nhỏ", "<code>NavigationRail</code> (cạnh dọc), cân nhắc list–detail"],
            ["<code>Expanded</code>", "Tablet ngang, foldable mở, desktop", "Permanent Drawer, hiển thị List &amp; Detail đồng thời"]
          ],
          caption: "Ánh xạ WindowWidthSizeClass sang mẫu điều hướng thích ứng (Lesson 7)"
        }
      }
    ],
    examTraps: [
      "Truyền <code>navController</code> sâu vào các composable màn hình con là <b>anti-pattern</b> — luôn hoist các callback sự kiện về phạm vi <code>NavHost</code>.",
      "Trong Implicit Intent: <code>ACTION_DIAL</code> đi với URI <code>tel:</code>; <code>ACTION_SENDTO</code> đi với <code>smsto:</code>; <code>ACTION_VIEW</code> đi với <code>https:</code> hoặc <code>geo:0,0?q=...</code> (luôn <code>Uri.encode()</code> chuỗi địa chỉ/tham số).",
      "Không suy ra bố cục chỉ từ loại thiết bị (tablet vẫn có thể chạy ở chế độ split-screen hẹp) — luôn dựa vào <b>WindowSizeClass</b>."
    ]
  },
  {
    chapter: 7,
    slide: "Lesson 7 · Unit 4",
    title: "Vòng đời Activity & Cấu hình (Lifecycle)",
    summary: "Máy trạng thái 7 callback của Activity, so sánh các kịch bản (mở app, Dialog, Home, Back, xoay màn hình), đặt công việc đúng callback và phân biệt remember vs rememberSaveable vs ViewModel.",
    sections: [
      {
        heading: "1. Sơ đồ 7 callback vòng đời Activity",
        bodyHtml: "<p>Vòng đời Activity là một máy trạng thái do hệ điều hành điều phối thông qua 7 phương thức callback: <code>onCreate()</code>, <code>onStart()</code>, <code>onResume()</code>, <code>onPause()</code>, <code>onStop()</code>, <code>onRestart()</code>, và <code>onDestroy()</code>.</p>",
        visual: { kind: "lifecycle", caption: "Sơ đồ chuyển trạng thái 7 callback vòng đời Activity (Lesson 7)" }
      },
      {
        heading: "2. Bảng các kịch bản chuyển trạng thái trọng tâm",
        bodyHtml: "<p>Khi viết logic vòng đời, đặt khởi tạo UI (<code>setContent()</code>) trong <code>onCreate()</code>; bắt đầu/dừng tài nguyên theo khả năng hiển thị trong <code>onStart()/onStop()</code>; tuyệt đối <b>không làm việc nặng trong onPause()</b> vì chặn chuyển tiếp giao diện.</p>",
        visual: {
          kind: "table",
          headers: ["Kịch bản người dùng / hệ thống", "Chuỗi callback được gọi", "Trạng thái instance"],
          rows: [
            ["Mở ứng dụng lần đầu", "<code>onCreate → onStart → onResume</code>", "Tạo mới, có focus &amp; tương tác"],
            ["Hiện Dialog che một phần màn hình", "<code>onPause()</code>", "Vẫn nhìn thấy, mất focus"],
            ["Nhấn nút <b>Home</b>", "<code>onPause → onStop</code>", "Ẩn về nền (có thể còn trong RAM)"],
            ["Quay lại app từ nền (sau Home)", "<code>onRestart → onStart → onResume</code>", "Khôi phục instance cũ"],
            ["Nhấn nút <b>Back</b> thoát app", "<code>onPause → onStop → onDestroy</code>", "Giải phóng hoàn toàn"],
            ["Xoay màn hình (Configuration change)", "Cũ: <code>Pause → Stop → Destroy</code><br>Mới: <code>Create → Start → Resume</code>", "Hủy &amp; tái tạo với cấu hình mới"]
          ],
          caption: "Tổng hợp đầy đủ 6 kịch bản vòng đời Activity thường gặp trong đề thi"
        }
      },
      {
        heading: "3. Phân loại trạng thái: remember vs rememberSaveable",
        bodyHtml: "<ul><li><b>remember</b>: giữ giá trị trong Composition qua các lần recomposition, nhưng <b>bị mất</b> khi composable rời Composition hoặc khi Activity bị tái tạo do xoay màn hình.</li><li><b>rememberSaveable</b>: lưu các kiểu ghi được vào <code>Bundle</code>, tự động khôi phục sau configuration change (xoay màn hình, đổi ngôn ngữ).</li><li><b>Giới hạn của Bundle</b>: <code>savedInstanceState</code> có giới hạn dung lượng nhỏ — chỉ nên lưu <b>UI element state</b> nhỏ (chuỗi đang nhập, vị trí cuộn, lựa chọn tạm); còn <b>screen UI state</b> và dữ liệu nghiệp vụ phải đặt trong <code>ViewModel</code> / Data Layer.</li></ul>"
      }
    ],
    examTraps: [
      "Nhấn <b>Home</b> gọi <code>onPause → onStop</code> (KHÔNG gọi <code>onDestroy</code>); nhấn <b>Back</b> thoát Activity gọi <code>onPause → onStop → onDestroy</code>.",
      "Xoay màn hình (Configuration Change) <b>KHÔNG phải lỗi</b> — hệ thống chủ động hủy Activity cũ và tạo mới Activity khác.",
      "Với 3 biến trong ví dụ bài giảng (biến thường <code>var c1 = 0</code>, <code>remember</code> <code>c2</code>, <code>rememberSaveable</code> <code>c3</code>): sau khi nhấn tăng rồi <b>xoay màn hình</b>, cả <code>c1</code> và <code>c2</code> đều về 0, chỉ <b>c3</b> giữ được giá trị."
    ]
  },
  {
    chapter: 8,
    slide: "Lesson 7 · Unit 4",
    title: "Kiến trúc UDF, ViewModel & StateFlow",
    summary: "5 nguyên tắc kiến trúc Android hiện đại, mô hình UI/Domain/Data Layer, Unidirectional Data Flow (UDF), ViewModel giữ trạng thái qua xoay màn hình, mẫu UiState bất biến với StateFlow và update { it.copy(...) }.",
    sections: [
      {
        heading: "1. Kiến trúc khuyến nghị và Luồng dữ liệu một chiều (UDF)",
        bodyHtml: "<p>Kiến trúc ứng dụng chuẩn gồm <b>UI Layer</b> (Composables + State holders như <code>ViewModel</code>), <b>Data Layer</b> (Repositories + Data sources) và tùy chọn <b>Domain Layer</b>. Năm nguyên tắc cốt lõi: <i>Separation of concerns</i>, <i>Adaptive layouts</i>, <i>Drive UI from data models</i>, <i>Single Source of Truth (SSOT)</i> và <i>Unidirectional Data Flow (UDF)</i>.</p>",
        visual: { kind: "udf", caption: "Luồng dữ liệu một chiều (UDF): State chảy xuống, Event chảy lên" }
      },
      {
        heading: "2. UiState bất biến, Backing Property và StateFlow",
        bodyHtml: "<p>Gom toàn bộ trạng thái cần vẽ một màn hình (danh sách dữ liệu, <code>isLoading</code>, <code>errorMessage</code>, nội dung ô nhập) vào một <code>data class UiState</code> bất biến. Trong <code>ViewModel</code>, giữ <code>MutableStateFlow</code> ở mức <code>private</code> và expose bản chỉ đọc qua <code>asStateFlow()</code>. Cập nhật nguyên tử bằng <code>_uiState.update { it.copy(...) }</code>.</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "TodoViewModel.kt",
          code: "data class TodoUiState(\n    val todos: List<String> = emptyList(),\n    val newTitle: String = \"\",\n    val isLoading: Boolean = false,\n    val errorMessage: String? = null\n)\n\nclass TodoViewModel : ViewModel() {\n    private val _uiState = MutableStateFlow(TodoUiState())\n    val uiState: StateFlow<TodoUiState> = _uiState.asStateFlow()\n\n    fun updateTitle(title: String) {\n        _uiState.update { it.copy(newTitle = title) }\n    }\n}"
        }
      },
      {
        heading: "3. So sánh mutableStateOf() và StateFlow",
        bodyHtml: "<p>Trong Compose, thu thập <code>StateFlow</code> bằng <code>collectAsState()</code> hoặc ưu tiên <code>collectAsStateWithLifecycle()</code> (ngừng thu thập khi app xuống nền). Có thể biến đổi luồng bằng <code>map</code>, <code>filter</code>, <code>combine</code>.</p>",
        visual: {
          kind: "table",
          headers: ["Tiêu chí", "mutableStateOf()", "StateFlow"],
          rows: [
            ["Phụ thuộc Compose", "Gắn trực tiếp với Compose runtime", "Độc lập, thuộc Kotlin Coroutines"],
            ["Trường hợp phù hợp", "Trạng thái UI đơn giản, cục bộ", "Dữ liệu bất đồng bộ từ Room, API, nhiều nguồn"],
            ["Cách quan sát trong Compose", "Compose tự động theo dõi khi đọc", "Cần <code>collectAsState()</code> / <code>collectAsStateWithLifecycle()</code>"],
            ["Kết hợp nhiều nguồn", "Khó kết hợp trực tiếp", "Rất linh hoạt với <code>map</code>, <code>filter</code>, <code>combine</code>"]
          ],
          caption: "So sánh mutableStateOf() và StateFlow trong ViewModel (Lesson 7)"
        }
      }
    ],
    examTraps: [
      "<code>ViewModel</code> bảo toàn dữ liệu khi <b>xoay màn hình / thay đổi cấu hình</b>, nhưng KHÔNG tự lưu xuống ổ đĩa khi người dùng đóng hẳn app.",
      "Không bao giờ để Composable trực tiếp thay đổi <code>MutableStateFlow</code> của ViewModel — luôn dùng backing property <code>private _uiState</code> + public <code>asStateFlow()</code>.",
      "Khi <code>ViewModel</code> có tham số trong hàm khởi tạo (như <code>repository</code>), phải cung cấp <b>ViewModelProvider.Factory</b> (<code>viewModelFactory { initializer { ... } }</code>)."
    ]
  },
  {
    chapter: 9,
    slide: "Lesson 8 · Unit 5",
    title: "Coroutines, Retrofit, Serialization & Coil",
    summary: "Lập trình bất đồng bộ với Kotlin Coroutines (suspend, launch/async/runBlocking, Job/Deferred, withTimeout, Dispatchers, withContext, scope trong Compose), HTTP/REST, Retrofit + Moshi/JSON Serialization, Repository DI và tải ảnh với Coil (AsyncImage).",
    sections: [
      {
        heading: "1. Coroutines, Builders và Dispatchers",
        bodyHtml: "<p>Coroutine nhẹ hơn Thread, cho phép viết mã bất đồng bộ theo phong cách tuần tự mà <b>không khóa UI Thread</b>. Hàm <code>suspend</code> tạm dừng coroutine khi chờ kết quả nhưng giải phóng thread cho tác vụ khác (chỉ gọi được từ coroutine hoặc hàm <code>suspend</code> khác).</p>",
        visual: {
          kind: "table",
          headers: ["API / Khái niệm", "Kiểu trả về / Thread", "Vai trò &amp; Lưu ý"],
          rows: [
            ["<code>launch { }</code>", "<code>Job</code>", "Chạy công việc không trả kết quả; quản lý qua <code>join()</code>, <code>cancel()</code>"],
            ["<code>async { }</code>", "<code>Deferred&lt;T&gt;</code>", "Chạy có trả về kết quả trong tương lai; đợi bằng <code>await()</code>"],
            ["<code>runBlocking { }</code>", "<code>T</code> (blocking)", "Chặn thread hiện tại đến khi xong; chỉ dùng trong <code>main()</code> / test"],
            ["<code>withTimeout(ms)</code>", "<code>T</code>", "Giới hạn thời gian; quá hạn ném <code>TimeoutCancellationException</code>"],
            ["<code>Dispatchers.Main</code>", "UI Thread", "Cập nhật giao diện Compose/UI"],
            ["<code>Dispatchers.IO</code>", "Background IO pool", "Gọi mạng REST API, đọc/ghi file, truy vấn Room"],
            ["<code>Dispatchers.Default</code>", "CPU pool", "Tính toán nặng CPU, sắp xếp/parse lớn"]
          ],
          caption: "Các coroutine builder và dispatcher cốt lõi trong Lesson 8"
        }
      },
      {
        heading: "2. Scope gắn vòng đời và Coroutine trong Compose",
        bodyHtml: "<ul><li><code>viewModelScope</code> tự động hủy khi ViewModel bị dọn dẹp; <code>lifecycleScope</code> gắn với vòng đời Activity. Dùng <code>withContext(Dispatchers.IO)</code> để chuyển ngữ cảnh thực thi.</li><li>Trong Compose có 2 cách kích hoạt coroutine phổ biến: <b>rememberCoroutineScope()</b> (chạy khi xảy ra <i>sự kiện</i> như nhấn nút) và <b>LaunchedEffect(key)</b> (<i>tự chạy</i> khi Composable vào Composition hoặc khi <code>key</code> thay đổi).</li></ul>"
      },
      {
        heading: "3. HTTP/REST, Retrofit, Serialization, DI và Coil",
        bodyHtml: "<ul><li>Khai báo quyền mạng trong <code>AndroidManifest.xml</code>: <code>&lt;uses-permission android:name=\"android.permission.INTERNET\" /&gt;</code> và <code>ACCESS_NETWORK_STATE</code>.</li><li><b>HTTP/REST</b>: <code>GET</code> (đọc), <code>POST</code> (tạo), <code>PUT/PATCH</code> (cập nhật), <code>DELETE</code> (xóa); mã phản hồi <code>2xx</code> (thành công), <code>4xx</code> (lỗi client), <code>5xx</code> (lỗi server).</li><li><b>Retrofit + Serialization</b>: khai báo interface dịch vụ với <code>@GET/@POST/@PUT/@DELETE/@Path/@Body</code> và hàm <code>suspend</code>. Bài giảng dùng <b>Moshi</b> (<code>@JsonClass(generateAdapter = true)</code>, <code>MoshiConverterFactory</code>, KSP); các dự án Compose hiện đại cũng thường dùng Kotlinx Serialization để ánh xạ JSON an toàn kiểu vào <code>data class</code>.</li><li><b>Repository &amp; Manual DI</b>: tách <code>interface PostRepository</code> và lớp <code>NetworkPostRepository</code>, đặt trong <code>AppContainer</code> của lớp <code>Application</code> (khai báo <code>android:name</code> trong Manifest), truyền vào ViewModel qua constructor và <code>ViewModelProvider.Factory</code>.</li><li><b>Coil (<code>AsyncImage</code>)</b>: tải ảnh bất đồng bộ từ URL với <code>ImageRequest.Builder</code> hỗ trợ <code>placeholder(...)</code>, <code>error(...)</code> và <code>crossfade(true)</code>.</li></ul>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "PostServiceAndCoil.kt",
          code: "interface PostService {\n    @GET(\"posts\")\n    suspend fun getPosts(): List<Post>\n\n    @GET(\"posts/{postId}\")\n    suspend fun getPost(@Path(\"postId\") postId: Int): Post\n}\n\nAsyncImage(\n    model = ImageRequest.Builder(LocalContext.current)\n        .data(imageUrl)\n        .placeholder(R.drawable.ic_placeholder)\n        .error(R.drawable.ic_error)\n        .crossfade(true)\n        .build(),\n    contentDescription = null\n)"
        }
      }
    ],
    examTraps: [
      "<code>cancel()</code> không thể hủy một coroutine đang chạy trong ngữ cảnh <code>NonCancellable</code>.",
      "Đừng quên xử lý <code>try / catch</code> khi gọi Retrofit API trong <code>viewModelScope.launch</code> và cập nhật <code>isLoading</code>, <code>error</code> trong <code>UiState</code>.",
      "<code>LaunchedEffect(key)</code> tự động hủy coroutine cũ và chạy lại khi <code>key</code> thay đổi; truyền <code>Unit</code> nếu chỉ muốn chạy một lần khi Composable xuất hiện."
    ]
  },
  {
    chapter: 10,
    slide: "Lesson 9 · Unit 6",
    title: "SQL, Room, Flow & Preferences DataStore",
    summary: "Kotlin Flow (cold stream và 6 toán tử), Room Database (@Entity, @Dao, @Database, singleton @Volatile + synchronized, stateIn, Database Inspector) và Preferences DataStore lưu key-value bất đồng bộ.",
    sections: [
      {
        heading: "1. Kotlin Flow (Cold Stream) và các toán tử thường dùng",
        bodyHtml: "<p><code>Flow&lt;T&gt;</code> là API của Kotlin Coroutines biểu diễn luồng dữ liệu bất đồng bộ phát ra nhiều giá trị theo thời gian: producer gửi dữ liệu bằng <code>emit()</code>, consumer nhận bằng <code>collect()</code>. <b>Flow mặc định là cold stream</b>: mã bên trong <code>flow { }</code> chỉ bắt đầu chạy khi có collector.</p>",
        visual: {
          kind: "table",
          headers: ["Toán tử Flow", "Hành vi chính"],
          rows: [
            ["<code>map()</code>", "Biến đổi từng giá trị phát ra thành giá trị mới"],
            ["<code>filter()</code>", "Chỉ giữ lại các giá trị thỏa mãn điều kiện"],
            ["<code>distinctUntilChanged()</code>", "Bỏ qua các giá trị trùng lặp liên tiếp"],
            ["<code>combine()</code>", "Kết hợp giá trị mới nhất của hai flow mỗi khi có một bên thay đổi"],
            ["<code>zip()</code>", "Ghép cặp 1–1 theo thứ tự phát giữa hai flow (dừng khi 1 bên hết)"],
            ["<code>flatMapLatest()</code>", "Hủy flow con cũ ngay khi có giá trị mới phát ra (rất hợp tìm kiếm)"]
          ],
          caption: "6 toán tử biến đổi Kotlin Flow trọng tâm (Lesson 9)"
        }
      },
      {
        heading: "2. Room Database (SQLite Abstraction)",
        bodyHtml: "<p><b>Room</b> (Android Jetpack) là lớp trừu tượng trên SQLite giúp đơn giản hóa thao tác CSDL và <b>kiểm tra cú pháp SQL ngay lúc biên dịch</b> (dùng KSP với <code>room-compiler</code>). Ba thành phần chính:</p><ul><li><b>@Entity</b>: đánh dấu <code>data class</code> là một bảng (<code>tableName</code>), khóa chính <code>@PrimaryKey(autoGenerate = true)</code> (mặc định <code>= 0</code>), đổi tên cột với <code>@ColumnInfo</code>.</li><li><b>@Dao</b>: interface/abstract class định nghĩa <code>@Insert</code>, <code>@Update</code>, <code>@Delete</code> và <code>@Query</code>. Dùng <code>:keyword</code> truyền tham số SQL và <code>||</code> để nối chuỗi trong SQLite.</li><li><b>@Database</b>: lớp trừu tượng kế thừa <code>RoomDatabase</code>, khai báo <code>entities</code> và <code>version</code> (tăng lên khi sửa cấu trúc bảng), thiết kế theo mẫu <b>Singleton</b> an toàn đa luồng với <code>@Volatile</code> và <code>synchronized(this)</code>.</li></ul><p>Có thể xem trực tiếp dữ liệu lúc chạy (API 27+) bằng <b>App Inspection → Database Inspector</b>.</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "RoomAndStateIn.kt",
          code: "@Entity(tableName = \"items\")\ndata class Item(@PrimaryKey(autoGenerate = true) val id: Int = 0, val name: String)\n\n@Dao\ninterface ItemDao {\n    @Insert suspend fun insert(item: Item): Long\n    @Query(\"select * from items where name like '%' || :kw || '%'\")\n    fun search(kw: String): Flow<List<Item>>\n}\n\n// Chuyển Flow từ Repository sang StateFlow trong ViewModel:\nval items: StateFlow<List<Item>> = repository.getAllItemsStream().stateIn(\n    scope = viewModelScope,\n    started = SharingStarted.WhileSubscribed(5_000),\n    initialValue = emptyList()\n)"
        }
      },
      {
        heading: "3. Preferences DataStore (key-value bất đồng bộ)",
        bodyHtml: "<p><b>DataStore</b> lưu dữ liệu nhỏ dạng key-value (hoặc typed objects) như theme, ngôn ngữ, chế độ hiển thị, trạng thái đăng nhập. Được thiết kế để <b>thay thế dần SharedPreferences</b> nhờ chạy hoàn toàn bất đồng bộ trên nền Kotlin Coroutines và Flow.</p><ul><li>Khởi tạo singleton qua delegate: <code>private val Context.dataStore: DataStore&lt;Preferences&gt; by preferencesDataStore(name = \"layout_preferences\")</code>.</li><li>Khai báo khóa kiểu an toàn: <code>booleanPreferencesKey(\"is_linear_layout\")</code>.</li><li><b>Ghi</b> trong hàm <code>suspend</code> với <code>dataStore.edit { prefs -&gt; prefs[KEY] = value }</code>; <b>Đọc</b> dưới dạng <code>Flow&lt;T&gt;</code> qua <code>dataStore.data.map { prefs -&gt; prefs[KEY] ?: false }</code>.</li></ul>"
      }
    ],
    examTraps: [
      "Trong Room, khi bật <code>@PrimaryKey(autoGenerate = true)</code> nhớ đặt giá trị mặc định cho khóa chính là <b>0</b> (VD: <code>val id: Int = 0</code>).",
      "Phân biệt <code>combine()</code> (ghép giá trị mới nhất mỗi khi một trong hai flow phát) vs <code>zip()</code> (đợi cả hai cùng phát phần tử tương ứng để ghép cặp 1–1).",
      "<code>@Volatile</code> đảm bảo biến singleton DB không bị cache cục bộ trên thread mà đọc/ghi trực tiếp từ bộ nhớ chính; kết hợp <code>synchronized(this)</code> để chỉ 1 thread được phép khởi tạo."
    ]
  }
];
