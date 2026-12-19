window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.theoryNotes = [
  {
    chapter: 1,
    slide: "Lec01 · Ch.1",
    title: "Tổng quan Android & Cơ bản Kotlin",
    summary: "Kiến trúc 5 tầng hệ điều hành Android, so sánh Android vs iOS, và cú pháp cốt lõi của ngôn ngữ Kotlin (val/var, Null Safety, when, List/Array).",
    sections: [
      {
        heading: "1. Kiến trúc phần mềm 5 tầng của Android",
        bodyHtml: "<p>Hệ điều hành Android được xây dựng dựa trên nhân <b>Linux Kernel</b>. Phía trên lần lượt là lớp trừu tượng phần cứng (HAL), thư viện gốc C/C++ kết hợp máy ảo <b>ART (Android Runtime)</b>, tầng Java/Kotlin API Framework và trên cùng là System Apps.</p>",
        visual: { kind: "android_stack", caption: "Kiến trúc 5 tầng của Android Stack" }
      },
      {
        heading: "2. Bốn toán tử Null Safety trong Kotlin",
        bodyHtml: "<p>Kotlin hạn chế tối đa lỗi <code>NullPointerException</code> ngay từ thời điểm biên dịch bằng hệ thống kiểu phân biệt rõ non-null (<code>String</code>) và nullable (<code>String?</code>).</p>",
        visual: {
          kind: "table",
          headers: ["Toán tử", "Tên gọi", "Ví dụ & Ý nghĩa"],
          rows: [
            ["<code>T?</code>", "Nullable type", "<code>var name: String? = null</code> (cho phép nhận null)"],
            ["<code>?.</code>", "Safe call", "<code>name?.length</code> → trả về null nếu <code>name</code> null"],
            ["<code>?:</code>", "Elvis operator", "<code>name?.length ?: 0</code> → giá trị mặc định khi vế trái null"],
            ["<code>!!</code>", "Not-null assertion", "<code>name!!.length</code> → ép non-null (ném NPE nếu null)"]
          ],
          caption: "Bảng tổng hợp 4 toán tử an toàn Null trong Kotlin"
        }
      },
      {
        heading: "3. Biến, điều kiện when và Collections",
        bodyHtml: "<ul><li><b>val</b>: Biến chỉ đọc (bất biến). <b>var</b>: Biến có thể gán lại giá trị.</li><li><code>when</code> thay thế linh hoạt cho <code>switch</code>, hỗ trợ kiểm tra khoảng <code>in 1..10</code>, nhiều giá trị và kiểu dữ liệu.</li><li><code>listOf(...)</code> tạo danh sách bất biến; <code>mutableListOf(...)</code> hoặc <code>arrayListOf(...)</code> cho phép thêm/xóa phần tử.</li></ul>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "KotlinBasics.kt",
          code: "val score = 82\nval rank = when (score) {\n    in 85..100 -> \"A\"\n    in 70..84  -> \"B\"\n    else       -> \"C\"\n}\nprintln(\"Xếp loại: $rank\")"
        }
      }
    ],
    examTraps: [
      "Tầng cao nhất của Android Stack là <b>System Apps</b>; tầng thấp nhất là <b>Linux Kernel</b>.",
      "Từ phiên bản <b>Android 10</b>, Google ngừng đặt tên phiên bản công khai theo các loại bánh (dessert names).",
      "Các thư viện gốc (Native C/C++ Libraries) gồm: <b>SQLite, WebKit, OpenGL ES</b> — còn Dalvik/ART thuộc Runtime."
    ]
  },
  {
    chapter: 2,
    slide: "Lec02–03 · Ch.2–3",
    title: "Hàm, Lambda & Lập trình hướng đối tượng Kotlin",
    summary: "Cách định nghĩa hàm, kiểu trả về mặc định Unit, Lambda, hàm bậc cao, bộ lọc Eager/Lazy và OOP trong Kotlin (open, data/enum/sealed class).",
    sections: [
      {
        heading: "1. Hàm, Lambda & Bộ lọc danh sách",
        bodyHtml: "<p>Hàm Kotlin khai báo bằng từ khóa <code>fun</code>. Khi không chỉ định kiểu trả về, kiểu mặc định là <b>Unit</b>. Lambda có thể tách ra ngoài ngoặc tròn (trailing lambda) khi là tham số cuối.</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "FunctionsAndLambda.kt",
          code: "fun greet(name: String = \"HUST\") = \"Hello, $name\"\n\nval nums = listOf(1, 2, 3, 4, 5, 6)\nval eager = nums.filter { it % 2 == 0 }.map { it * 10 }\nval lazy  = nums.asSequence().filter { it % 2 == 0 }.toList()"
        }
      },
      {
        heading: "2. Các loại lớp đặc biệt trong Kotlin",
        bodyHtml: "<p>Mặc định mọi lớp và phương thức trong Kotlin đều là <b>final</b>. Muốn cho phép kế thừa phải thêm từ khóa <code>open</code> hoặc <code>abstract</code>.</p>",
        visual: {
          kind: "table",
          headers: ["Loại lớp", "Đặc điểm chính", "Ứng dụng phổ biến"],
          rows: [
            ["<code>data class</code>", "Tự sinh <code>equals, hashCode, toString, copy</code>", "Model dữ liệu, UiState, Room @Entity"],
            ["<code>enum class</code>", "Tập hữu hạn hằng số cùng kiểu", "Trạng thái cố định, hướng, màu"],
            ["<code>sealed class</code>", "Phân cấp đóng (compiler biết hết lớp con)", "Kết quả API (Loading / Success / Error)"],
            ["<code>object</code>", "Singleton (duy nhất 1 thể hiện)", "Retrofit client, hằng số, Repository"]
          ],
          caption: "So sánh các lớp đặc biệt thường gặp trong đề thi Kotlin"
        }
      }
    ],
    examTraps: [
      "Kiểu trả về mặc định của hàm Kotlin là <b>Unit</b> (KHÔNG phải <code>void</code>).",
      "Không thể khởi tạo đối tượng trực tiếp từ một <code>abstract class</code>.",
      "<code>filter</code> thường là <b>eager</b> (tạo list trung gian ngay); <code>asSequence().filter</code> là <b>lazy</b>."
    ]
  },
  {
    chapter: 3,
    slide: "Lec04 · Ch.4",
    title: "Ứng dụng Android đầu tiên, Tài nguyên & Compose cơ bản",
    summary: "Cấu trúc dự án Android Studio, APK, AndroidManifest.xml, lớp R, thư mục res/, quy tắc dp/sp/px, Gradle SDK và giới thiệu Jetpack Compose.",
    sections: [
      {
        heading: "1. Cấu trúc APK, Manifest & Lớp R",
        bodyHtml: "<ul><li><b>APK (Android Package)</b> gồm 3 thành phần chính: mã thực thi DEX (<code>classes.dex</code>), tài nguyên (<code>res/</code>, <code>resources.arsc</code>) và <code>AndroidManifest.xml</code>.</li><li><code>AndroidManifest.xml</code> khai báo package, các quyền (<code>&lt;uses-permission&gt;</code>), và 4 thành phần ứng dụng (Activity, Service, BroadcastReceiver, ContentProvider). Activity khởi chạy đầu tiên chứa <code>intent-filter</code> gồm <code>ACTION_MAIN</code> + <code>CATEGORY_LAUNCHER</code>.</li><li><b>Lớp R</b> được công cụ build tự động sinh để ánh xạ mọi tài nguyên trong <code>res/</code> thành ID số nguyên (VD: <code>R.string.app_name</code>, <code>R.drawable.logo</code>).</li></ul>"
      },
      {
        heading: "2. Mật độ màn hình (dp, sp, px) & SDK Gradle",
        bodyHtml: "<p>Công thức quy đổi: <b>px = dp × (dpi ÷ 160)</b>. Dùng <b>dp</b> cho kích thước/khoảng cách View và <b>sp</b> cho cỡ chữ (<code>textSize</code>). Quan hệ SDK luôn thỏa: <b>minSdk ≤ targetSdk ≤ compileSdk</b>.</p>",
        visual: {
          kind: "table",
          headers: ["Thư mục mật độ", "DPI", "Hệ số tỷ lệ", "48 dp bằng"],
          rows: [
            ["<code>mdpi</code> (gốc)", "160 dpi", "1.0×", "48 px"],
            ["<code>hdpi</code>", "240 dpi", "1.5×", "72 px"],
            ["<code>xhdpi</code>", "320 dpi", "2.0×", "96 px"],
            ["<code>xxhdpi</code>", "480 dpi", "3.0×", "144 px"],
            ["<code>xxxhdpi</code>", "640 dpi", "4.0×", "192 px"]
          ],
          caption: "Bảng quy đổi mật độ màn hình Android"
        }
      },
      {
        heading: "3. Hàm @Composable và @Preview",
        bodyHtml: "<p>Trong Jetpack Compose, giao diện được mô tả khai báo (declarative) bằng các hàm Kotlin gắn <code>@Composable</code> (viết kiểu PascalCase, không trả về <code>View</code>). Gắn <code>@Preview</code> để xem trước trực tiếp trong Android Studio.</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "MainActivity.kt",
          code: "@Composable\nfun Greeting(name: String, modifier: Modifier = Modifier) {\n    Text(text = \"Xin chào $name!\", modifier = modifier)\n}\n\n@Preview(showBackground = true)\n@Composable\nfun GreetingPreview() { Greeting(\"IT4785\") }"
        }
      }
    ],
    examTraps: [
      "Thư mục <code>res/</code> KHÔNG chứa file cấu hình thư viện phụ thuộc (đó là <code>build.gradle</code>).",
      "<code>Toast</code> hiển thị trên màn hình thiết bị; <code>Logcat</code> ghi log chi tiết trong Android Studio (v/d/i/w/e).",
      "Không thể gọi trực tiếp hàm <code>@Composable</code> từ hàm <code>main()</code> thông thường."
    ]
  },
  {
    chapter: 4,
    slide: "Lec05 · Ch.5",
    title: "Bố cục (Layout), Tương tác & Quản lý trạng thái",
    summary: "So sánh Layout XML (LinearLayout, ConstraintLayout, FrameLayout, TableLayout) và Jetpack Compose (Column, Row, Box, Modifier, remember, State Hoisting).",
    sections: [
      {
        heading: "1. Ánh xạ Layout XML sang Jetpack Compose",
        bodyHtml: "<p>Tất cả lớp Layout XML kế thừa từ <code>ViewGroup</code>; tất cả điều khiển (TextView, Button, CheckBox...) kế thừa từ <code>View</code>. Riêng <code>Button</code> kế thừa trực tiếp từ <code>android.widget.TextView</code>.</p>",
        visual: {
          kind: "table",
          headers: ["XML Views", "Jetpack Compose", "Cách sắp xếp con"],
          rows: [
            ["<code>LinearLayout (vertical)</code>", "<code>Column</code>", "Xếp dọc lần lượt"],
            ["<code>LinearLayout (horizontal)</code>", "<code>Row</code>", "Xếp ngang lần lượt"],
            ["<code>FrameLayout</code>", "<code>Box</code>", "Xếp chồng lên nhau"],
            ["<code>ConstraintLayout</code>", "<code>ConstraintLayout (Compose)</code>", "Ràng buộc tương đối giữa các phần tử"]
          ],
          caption: "Đối chiếu Layout truyền thống (XML) và Jetpack Compose"
        }
      },
      {
        heading: "2. Điều khiển nhập liệu & Tương tác",
        bodyHtml: "<ul><li>Chọn <b>nhiều sở thích</b> → <code>CheckBox</code>. Chọn <b>duy nhất 1</b> → <code>RadioButton</code> trong <code>RadioGroup</code> (kế thừa <code>LinearLayout</code>).</li><li><code>ImageView</code> giữ tỷ lệ không cắt xén → <code>scaleType=\"centerInside\"</code>. Ô mật khẩu → <code>inputType=\"textPassword\"</code>.</li><li>Nhấn giữ → <code>setOnLongClickListener</code>. Dùng chung 1 listener cho nhiều nút → phân biệt qua <code>v.id</code>.</li></ul>"
      },
      {
        heading: "3. State, rememberSaveable & State Hoisting",
        bodyHtml: "<p>Khi state thay đổi, Compose tự động chạy lại các hàm đọc state đó (<b>Recomposition</b>). Dùng <code>remember</code> để giữ state qua Recomposition, và <code>rememberSaveable</code> để sống sót qua cả xoay màn hình. <b>State Hoisting</b> đưa state lên Composable cha (truyền <code>value</code> xuống, callback <code>onValueChange</code> lên).</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "StateHoisting.kt",
          code: "@Composable\nfun CounterScreen() {\n    var count by rememberSaveable { mutableStateOf(0) }\n    CounterButton(count = count, onIncrement = { count++ })\n}\n\n@Composable\nfun CounterButton(count: Int, onIncrement: () -> Unit) {\n    Button(onClick = onIncrement) { Text(\"Đã bấm: $count\") }\n}"
        }
      }
    ],
    examTraps: [
      "Thứ tự chuỗi <code>Modifier</code> rất quan trọng: chạy tuần tự <b>từ ngoài vào trong</b> (<code>padding</code> trước <code>background</code> khác hoàn toàn chiều ngược lại).",
      "Lớp cha trực tiếp của <code>Button</code> là <b>android.widget.TextView</b> (không phải <code>View</code> trực tiếp).",
      "<code>remember</code> KHÔNG giữ được giá trị khi xoay màn hình; phải dùng <code>rememberSaveable</code> hoặc <code>ViewModel</code>."
    ]
  },
  {
    chapter: 5,
    slide: "Lec06 · Ch.5 & 10",
    title: "Danh sách cuộn, Material Design 3 & Kiểm thử",
    summary: "RecyclerView (Adapter, ViewHolder, LayoutManager), ScrollView, Jetpack Compose LazyColumn/LazyVerticalGrid, MaterialTheme 3 và kiểm thử Unit/UI.",
    sections: [
      {
        heading: "1. Kiến trúc RecyclerView",
        bodyHtml: "<p><code>RecyclerView</code> tái sử dụng (recycle) các View vừa cuộn ra khỏi màn hình để hiển thị dữ liệu lớn mượt mà. Adapter bắt buộc ghi đè 3 hàm: <code>onCreateViewHolder()</code>, <code>onBindViewHolder()</code>, và <code>getItemCount()</code>.</p>",
        visual: { kind: "recyclerview", caption: "Luồng dữ liệu & tái sử dụng ViewHolder trong RecyclerView" }
      },
      {
        heading: "2. LazyList & Material Design 3 trong Compose",
        bodyHtml: "<ul><li>Thay vì đặt hàng nghìn item vào <code>Column(Modifier.verticalScroll(...))</code>, dùng <b>LazyColumn</b>, <b>LazyRow</b> hoặc <b>LazyVerticalGrid</b> để chỉ render item đang nằm trong vùng nhìn thấy.</li><li><b>MaterialTheme (M3)</b> gồm 3 trụ cột: <code>colorScheme</code> (vai trò màu Light/Dark), <code>typography</code> (font/cỡ chữ) và <code>shapes</code> (bo góc).</li><li><b>Kiểm thử</b>: Local Unit Test (<code>src/test/</code>, chạy trên JVM) vs Instrumented UI Test (<code>src/androidTest/</code>, chạy trên máy ảo/thiết bị).</li></ul>"
      }
    ],
    examTraps: [
      "<code>ScrollView</code> chỉ chứa <b>duy nhất 1 view con trực tiếp</b> (thường là <code>LinearLayout</code> hoặc <code>ConstraintLayout</code>).",
      "<code>MaterialTheme</code> giúp đồng bộ giao diện nhanh và nhất quán — nhưng KHÔNG tự làm code ngắn hơn hoặc chạy nhanh hơn.",
      "<code>Spinner</code>, <code>ListView</code>, <code>GridView</code>, <code>RecyclerView</code> đều dùng Adapter — còn <code>ScrollView</code> thì KHÔNG."
    ]
  },
  {
    chapter: 6,
    slide: "Lec07 · Ch.6",
    title: "Điều hướng (Navigation), Menu & Intent",
    summary: "Explicit & Implicit Intent, truyền dữ liệu Bundle/Extras, Back Stack & Descendant Navigation, 3 loại Menu, AlertDialog/Toast, Fragment & Compose NavHost.",
    sections: [
      {
        heading: "1. Explicit Intent vs Implicit Intent",
        bodyHtml: "<p><b>Intent</b> là thông điệp truyền tải hành động và dữ liệu giữa các thành phần Android (thường kích hoạt qua <code>startActivity()</code>).</p>",
        visual: {
          kind: "table",
          headers: ["Tiêu chí", "Explicit Intent", "Implicit Intent"],
          rows: [
            ["Chỉ định đích", "Ghi rõ tên class (<code>SecondActivity::class.java</code>)", "KHÔNG cần tên class; chỉ ghi action &amp; data URI"],
            ["Phạm vi", "Thường chuyển màn hình trong cùng ứng dụng", "Mở ứng dụng khác (trình duyệt, SMS, bản đồ, chia sẻ)"],
            ["Ví dụ", "<code>Intent(this, DetailActivity::class.java)</code>", "<code>Intent(Intent.ACTION_VIEW, Uri.parse(\"https://...\"))</code>"]
          ],
          caption: "So sánh Explicit Intent và Implicit Intent"
        }
      },
      {
        heading: "2. 3 loại Menu & Hộp thoại AlertDialog",
        bodyHtml: "<ul><li><b>Options Menu</b>: Hiển thị trên ActionBar/Toolbar, khởi tạo trong <code>onCreateOptionsMenu()</code>, xử lý tại <code>onOptionsItemSelected()</code>.</li><li><b>Context Menu</b>: Hiện khi <b>nhấn giữ</b> một View, khởi tạo bằng <code>onCreateContextMenu()</code>.</li><li><b>Popup Menu</b>: Gắn cạnh 1 View cụ thể, khởi tạo trực tiếp qua <code>PopupMenu(context, view)</code>.</li><li><b>AlertDialog</b>: Tối đa 3 nút (<code>setPositiveButton</code>, <code>setNegativeButton</code>, <code>setNeutralButton</code>), gọi <code>.create().show()</code>.</li></ul>"
      },
      {
        heading: "3. Navigation Component & Compose NavHost",
        bodyHtml: "<p>Trong XML/Fragment dùng <code>NavHostFragment</code> + ghi đè <code>onSupportNavigateUp()</code> để nút Up hoạt động. Trong Compose dùng cặp <b>NavController</b> (<code>rememberNavController()</code>) và <b>NavHost</b> (<code>composable(route)</code>). Dùng <code>popBackStack(route, inclusive = false)</code> để xóa các màn hình trung gian.</p>"
      }
    ],
    examTraps: [
      "<code>Implicit Intent</code> KHÔNG bắt buộc biết tên class đích và không luôn hiện app chooser nếu chỉ có 1 app phù hợp hoặc đã chọn mặc định.",
      "<b>Descendant navigation</b> là điều hướng từ màn hình cha xuống màn hình con.",
      "Mọi file định nghĩa menu (<code>&lt;menu&gt;&lt;item/&gt;&lt;/menu&gt;</code>) phải đặt trong thư mục <b>res/menu/</b>."
    ]
  },
  {
    chapter: 7,
    slide: "Lec07 · Ch.7",
    title: "Vòng đời Activity, Fragment & Thành phần nền",
    summary: "7 phương thức vòng đời Activity, so sánh các tình huống chuyển trạng thái, vòng đời Fragment (onCreateView vs onViewCreated), Service và BroadcastReceiver.",
    sections: [
      {
        heading: "1. Sơ đồ vòng đời Activity",
        bodyHtml: "<p>Tại một thời điểm chỉ có <b>1 Activity duy nhất</b> ở trạng thái đang chạy (<code>RUNNING</code>). Nắm vững thứ tự 7 callback: <code>onCreate() → onStart() → onResume() → onPause() → onStop() → onRestart() → onDestroy()</code>.</p>",
        visual: { kind: "lifecycle", caption: "Sơ đồ chuyển trạng thái 7 callback vòng đời Activity" }
      },
      {
        heading: "2. Vòng đời Fragment & 4 thành phần ứng dụng",
        bodyHtml: "<ul><li>Trong <b>Fragment</b>: <code>onCreateView()</code> chỉ làm nhiệm vụ <b>inflate layout XML</b> (và có thể chạy nhiều lần khi quay lại từ Back Stack!); <code>onViewCreated()</code> là nơi binding View, gán listener và cấu hình adapter.</li><li><b>Service</b> và <b>BroadcastReceiver</b> đều chạy trên <b>Main Thread (UI Thread)</b> theo mặc định! Mọi tác vụ nặng bên trong phải đẩy sang worker thread/coroutine.</li><li><code>onSaveInstanceState(Bundle)</code> chỉ dùng cho dữ liệu nhỏ, tạm thời — không dùng lưu ảnh/dữ liệu lớn hay dữ liệu bền vững lâu dài.</li></ul>"
      }
    ],
    examTraps: [
      "Hiện <code>AlertDialog</code> che một phần màn hình → CHỈ gọi <b>onPause()</b>, KHÔNG gọi <code>onStop()</code>.",
      "Nhấn nút <code>Home</code> → callback đầu tiên gọi là <b>onPause()</b> (sau đó mới đến <code>onStop()</code>).",
      "<code>Service.onCreate()</code> chỉ gọi 1 lần khi service mới tạo; gọi lại <code>startService()</code> khi đang chạy sẽ gọi <code>onStartCommand()</code>."
    ]
  },
  {
    chapter: 8,
    slide: "Lec07 · Ch.8",
    title: "Kiến trúc ứng dụng (MVVM, ViewModel, LiveData & StateFlow)",
    summary: "Luồng dữ liệu một chiều (UDF), ViewModel sống sót qua Configuration Change, Backing Property với StateFlow, LiveData và Data Binding.",
    sections: [
      {
        heading: "1. Luồng dữ liệu một chiều (UDF — Unidirectional Data Flow)",
        bodyHtml: "<p>Kiến trúc khuyến nghị của Google tách biệt tầng UI và tầng dữ liệu. <b>State</b> bất biến chảy xuống từ ViewModel tới UI; <b>Event</b> (click, gõ phím) chảy ngược lên ViewModel để xử lý logic.</p>",
        visual: { kind: "udf", caption: "Luồng dữ liệu một chiều (UDF) giữa ViewModel và UI Layer" }
      },
      {
        heading: "2. Backing Property chuẩn với StateFlow",
        bodyHtml: "<p>Giữ <code>MutableStateFlow</code> ở mức <code>private</code> trong ViewModel để UI không thể tự ý ghi đè state, chỉ expose bản chỉ đọc <code>StateFlow</code>.</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "GameViewModel.kt",
          code: "class GameViewModel : ViewModel() {\n    private val _uiState = MutableStateFlow(GameUiState())\n    val uiState: StateFlow<GameUiState> = _uiState.asStateFlow()\n\n    fun onScoreUp() {\n        _uiState.update { it.copy(score = it.score + 1) }\n    }\n}"
        }
      },
      {
        heading: "3. Data Binding & View Binding",
        bodyHtml: "<p>Khi bật Binding cho file <code>activity_sample.xml</code>, Android tự sinh lớp <b>ActivitySampleBinding</b> (chuyển snake_case sang PascalCase + hậu tố <code>Binding</code>).</p>"
      }
    ],
    examTraps: [
      "<code>ViewModel</code> KHÔNG được giữ tham chiếu trực tiếp tới <code>Activity</code>, <code>Fragment</code> hay <code>View</code> (tránh memory leak!).",
      "<code>ViewModel</code> sống sót qua <b>xoay màn hình</b>, nhưng bị xóa khi người dùng đóng hẳn app hoặc bị OS kill (process death)."
    ]
  },
  {
    chapter: 9,
    slide: "Lec08 · Ch.9 & 11",
    title: "Đa luồng, Coroutines & Kết nối Internet",
    summary: "Quy tắc 16ms trên UI Thread, Kotlin Coroutines (launch/async/Dispatchers/viewModelScope), AsyncTask, Retrofit/JSON/Coil, HttpURLConnection, Socket và Permissions.",
    sections: [
      {
        heading: "1. Quy tắc 16ms & Kotlin Coroutines",
        bodyHtml: "<p>Để đạt 60 fps, Main Thread chỉ có <b>16.67 ms</b> để vẽ 1 khung hình (8.33 ms ở 120 fps). Tác vụ mạng/file/DB trên Main Thread sẽ bị ném <code>NetworkOnMainThreadException</code> hoặc treo ứng dụng (<b>ANR</b>).</p>",
        visual: {
          kind: "table",
          headers: ["Thành phần", "Vai trò / Thread Pool", "Ghi chú thi cử"],
          rows: [
            ["<code>Dispatchers.Main</code>", "UI Thread", "Cập nhật giao diện, đọc/ghi nhẹ"],
            ["<code>Dispatchers.IO</code>", "I/O Thread Pool", "Gọi API mạng, đọc ghi file, truy vấn Room/SQLite"],
            ["<code>Dispatchers.Default</code>", "CPU Thread Pool", "Tính toán nặng, sắp xếp danh sách lớn, parse JSON lớn"],
            ["<code>launch { }</code>", "Trả về <code>Job</code>", "Chạy không cần giá trị trả về"],
            ["<code>async { }</code>", "Trả về <code>Deferred&lt;T&gt;</code>", "Lấy kết quả bằng <code>.await()</code>"],
            ["<code>viewModelScope</code>", "Scope gắn vòng đời ViewModel", "Tự hủy khi <code>onCleared()</code>"]
          ],
          caption: "Dispatchers và Coroutine Builders trọng tâm trong Unit 5"
        }
      },
      {
        heading: "2. Kết nối mạng & Permissions",
        bodyHtml: "<ul><li>Khai báo quyền Internet bắt buộc trong <code>AndroidManifest.xml</code>: <code>&lt;uses-permission android:name=\"android.permission.INTERNET\" /&gt;</code> (quyền <b>Normal</b>).</li><li><b>Modern stack (Compose)</b>: <code>Retrofit</code> + <code>Kotlinx Serialization / Gson</code> + <code>Coil (AsyncImage)</code>.</li><li><b>Classic stack</b>: <code>HttpURLConnection</code> (<code>getResponseCode()</code>, <code>getContentLength()</code>, <code>getInputStream()</code>), <code>JSONObject</code>/<code>JSONArray</code>. Giao thức TCP/UDP tùy chỉnh dùng <code>Socket</code>.</li></ul>"
      }
    ],
    examTraps: [
      "<code>AsyncTask&lt;Params, Progress, Result&gt;</code> bắt buộc dùng lớp Wrapper (<code>String, Integer, Boolean</code>), hàm bắt buộc override là <b>doInBackground()</b> (chạy nền, KHÔNG cập nhật UI).",
      "<code>BroadcastReceiver</code> chạy mặc định trên <b>Main Thread</b>.",
      "Truy cập GPS chính xác cần quyền <code>ACCESS_FINE_LOCATION</code> (Dangerous — xin runtime từ Android 6.0 / API 23)."
    ]
  },
  {
    chapter: 10,
    slide: "Lec09 · Ch.9 & 12",
    title: "Lưu trữ dữ liệu bền vững (SQLite, Room, DataStore & WorkManager)",
    summary: "So sánh 4 cơ chế lưu trữ dữ liệu trên Android, API SQLiteDatabase & Cursor, thư viện Room (@Entity/@Dao/@Database + Flow), DataStore và WorkManager.",
    sections: [
      {
        heading: "1. So sánh 4 cơ chế lưu trữ dữ liệu bền vững",
        bodyHtml: "<p>Chọn đúng cơ chế lưu trữ theo kích thước, cấu trúc và mức độ riêng tư của dữ liệu:</p>",
        visual: {
          kind: "table",
          headers: ["Cơ chế", "Kiểu dữ liệu", "Xóa khi gỡ app?", "Cần quyền runtime?"],
          rows: [
            ["<code>SharedPreferences / DataStore</code>", "Key-value nhỏ (cài đặt, theme)", "Có", "Không"],
            ["<code>Internal Storage</code>", "File riêng tư (<code>openFileInput/Output</code>)", "Có", "Không"],
            ["<code>External Storage</code>", "File dùng chung (ảnh, nhạc, tải về)", "Không (nếu thư mục chung)", "Có (từ Android 6.0+)"],
            ["<code>SQLite / Room</code>", "CSDL quan hệ có cấu trúc lớn", "Có", "Không"]
          ],
          caption: "Bảng so sánh 4 phương pháp lưu trữ dữ liệu bền vững trên Android"
        }
      },
      {
        heading: "2. Room Database & Coroutines Flow",
        bodyHtml: "<p>Room là lớp trừu tượng phía trên SQLite, kiểm tra cú pháp SQL ngay tại thời điểm biên dịch. Gồm 3 annotation cốt lõi: <b>@Entity</b>, <b>@Dao</b>, <b>@Database</b>.</p>",
        visual: {
          kind: "code",
          lang: "kotlin",
          title: "ItemDao.kt",
          code: "@Dao\ninterface ItemDao {\n    @Insert\n    suspend fun insert(item: Item)\n\n    @Query(\"SELECT * FROM items ORDER BY name ASC\")\n    fun getAllItems(): Flow<List<Item>> // tự chạy nền & tự cập nhật!\n}"
        }
      },
      {
        heading: "3. WorkManager cho tác vụ nền bền bỉ",
        bodyHtml: "<p><b>WorkManager</b> quản lý các tác vụ nền có thể trì hoãn (deferrable) nhưng cần <b>đảm bảo chắc chắn thực thi</b> kể cả khi người dùng đóng app hoặc khởi động lại máy, hỗ trợ ràng buộc (Constraints: Wi-Fi, pin sạc).</p>"
      }
    ],
    examTraps: [
      "<code>db.execSQL()</code> KHÔNG trả về giá trị (dùng cho INSERT/UPDATE/DELETE/CREATE); câu SELECT phải dùng <code>rawQuery()</code> hoặc <code>query()</code> trả về <code>Cursor</code>.",
      "Truy cập file bộ nhớ ngoài (dùng chung) bắt đầu yêu cầu xin quyền runtime từ <b>Android 6.0 (API 23)</b>.",
      "Dữ liệu lưu trong biến/đối tượng shared data trên RAM KHÔNG phải dữ liệu bền vững (persistent data)."
    ]
  }
];
