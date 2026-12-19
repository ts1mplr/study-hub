window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.formulas = {
  1: [
    { name: "Biến bất biến vs khả biến (Kotlin)", expr: "<code>val x = 10</code> &nbsp;|&nbsp; <code>var y = 20</code>", note: "<code>val</code> chỉ gán 1 lần (read-only); <code>var</code> thay đổi được." },
    { name: "4 toán tử Null Safety", expr: "<code>T?</code> · <code>?.</code> · <code>?:</code> · <code>!!</code>", note: "Nullable type · Safe call · Elvis mặc định · Not-null assertion (ném NPE nếu null)." },
    { name: "Kiểu chuỗi mẫu (String template)", expr: "<code>\"Xin chào $name, tuổi ${age + 1}\"</code>", note: "Dùng <code>$bien</code> hoặc <code>${bieuThuc}</code> ngay trong chuỗi." },
    { name: "Biểu thức when & khoảng (Range)", expr: "<code>when (x) { in 1..5 -> \"Ít\"; else -> \"Nhiều\" }</code>", note: "<code>1..5</code> bao gồm cả 1 và 5; <code>1 until 5</code> là 1..4." }
  ],
  2: [
    { name: "Khai báo hàm & kiểu trả về mặc định", expr: "<code>fun add(a: Int, b: Int = 0): Int = a + b</code>", note: "Không ghi kiểu trả về → mặc định trả về <code>Unit</code> (thay cho <code>void</code>)." },
    { name: "Lambda & Hàm bậc cao", expr: "<code>list.filter { it &gt; 3 }.map { it * 2 }</code>", note: "Khi lambda là tham số cuối có thể đặt ngoài ngoặc tròn (trailing lambda)." },
    { name: "Eager vs Lazy Filter", expr: "<code>list.filter { ... }</code> vs <code>list.asSequence().filter { ... }.toList()</code>", note: "<code>filter</code> trả về list mới ngay; <code>asSequence()</code> đánh giá lười (lazy)." },
    { name: "Kế thừa & Data Class", expr: "<code>open class Animal</code> · <code>class Dog : Animal()</code> · <code>data class User(val id: Int)</code>", note: "Lớp/hàm trong Kotlin mặc định là <code>final</code>. <code>data class</code> tự sinh <code>equals/hashCode/toString/copy</code>." }
  ],
  3: [
    { name: "Quy đổi mật độ màn hình dp ↔ px", expr: "<code>px = dp × (dpi ÷ 160)</code>", note: "mdpi=1× (160) · hdpi=1.5× (240) · xhdpi=2× (320) · xxhdpi=3× (480) · xxxhdpi=4× (640)." },
    { name: "Đơn vị kích thước chuẩn", expr: "<code>dp</code> (layout/View) &nbsp;|&nbsp; <code>sp</code> (cỡ chữ Text)", note: "<code>sp</code> tự co giãn theo thiết lập cỡ chữ người dùng." },
    { name: "3 thành phần chính trong APK", expr: "DEX bytecode + Resources (<code>res/</code>) + <code>AndroidManifest.xml</code>", note: "APK viết tắt của Android Package." },
    { name: "Cấu hình SDK trong build.gradle", expr: "<code>minSdk</code> ≤ <code>targetSdk</code> ≤ <code>compileSdk</code>", note: "<code>minSdk</code> là API tối thiểu để cài app; <code>compileSdk</code> là bản dùng để biên dịch." },
    { name: "Compose cơ bản", expr: "<code>@Composable fun Greeting(name: String) { Text(name) }</code>", note: "Gắn thêm <code>@Preview</code> để xem trước ngay trong Android Studio." }
  ],
  4: [
    { name: "Ánh xạ Layout XML → Jetpack Compose", expr: "<code>LinearLayout(v/h)</code> → <code>Column / Row</code> &nbsp;|&nbsp; <code>FrameLayout</code> → <code>Box</code>", note: "Mọi Layout XML kế thừa từ <code>ViewGroup</code>; mọi điều khiển kế thừa từ <code>View</code>." },
    { name: "Thứ tự chuỗi Modifier", expr: "<code>Modifier.padding(16.dp).background(Color.Yellow)</code>", note: "Áp dụng từ ngoài vào trong: <code>padding</code> trước = khoảng trống ngoài nền vàng." },
    { name: "Trạng thái trong Compose", expr: "<code>var c by remember { mutableStateOf(0) }</code><br><code>var s by rememberSaveable { mutableStateOf(\"\") }</code>", note: "<code>rememberSaveable</code> sống sót qua cả xoay màn hình (Configuration Change)." },
    { name: "State Hoisting", expr: "<code>(value: T, onValueChange: (T) -&gt; Unit)</code>", note: "State truyền XUỐNG, sự kiện (event) bắn LÊN → tạo stateless Composable." }
  ],
  5: [
    { name: "3 hàm bắt buộc của RecyclerView.Adapter", expr: "<code>onCreateViewHolder()</code> · <code>onBindViewHolder()</code> · <code>getItemCount()</code>", note: "Kết hợp <code>ViewHolder</code> và <code>LayoutManager</code> (Linear / Grid / Staggered)." },
    { name: "Danh sách cuộn Jetpack Compose", expr: "<code>LazyColumn</code> · <code>LazyRow</code> · <code>LazyVerticalGrid</code>", note: "Chỉ compose &amp; render item đang hiển thị trên màn hình." },
    { name: "3 trụ cột MaterialTheme (M3)", expr: "<code>colorScheme</code> · <code>typography</code> · <code>shapes</code>", note: "Hỗ trợ tự động Light/Dark theme và Dynamic Color (Android 12+)." },
    { name: "Kiểm thử (Testing)", expr: "Unit Test (<code>src/test/</code>) &nbsp;|&nbsp; Instrumented Test (<code>src/androidTest/</code>)", note: "Unit test chạy trên JVM máy phát triển; UI test dùng Compose Test / Espresso trên máy ảo/thiết bị." }
  ],
  6: [
    { name: "Explicit vs Implicit Intent", expr: "<code>Intent(this, SecondActivity::class.java)</code><br><code>Intent(Intent.ACTION_VIEW, Uri.parse(\"https://...\"))</code>", note: "Explicit chỉ rõ class đích; Implicit chỉ nêu action &amp; data URI." },
    { name: "3 loại Menu trong Android", expr: "Options Menu (<code>onCreateOptionsMenu</code>) · Context Menu (nhấn giữ) · Popup Menu", note: "Định nghĩa các thẻ <code>&lt;item&gt;</code> trong <code>res/menu/*.xml</code>." },
    { name: "Compose Navigation", expr: "<code>val nav = rememberNavController()</code><br><code>NavHost(nav, startDestination = \"home\") { composable(\"home\") {...} }</code>", note: "Quay lại: <code>nav.navigateUp()</code> hoặc <code>nav.popBackStack(route, false)</code>." },
    { name: "Hộp thoại AlertDialog", expr: "<code>setPositiveButton</code> · <code>setNegativeButton</code> · <code>setNeutralButton</code> → <code>.create().show()</code>", note: "Nút Back/Up với Fragment: ghi đè <code>onSupportNavigateUp()</code>." }
  ],
  7: [
    { name: "7 callback vòng đời Activity", expr: "<code>onCreate → onStart → onResume → onPause → onStop → onRestart → onDestroy</code>", note: "Chỉ 1 Activity ở trạng thái Running tại một thời điểm." },
    { name: "Xoay màn hình vs Hiện Dialog", expr: "Dialog: <code>onPause()</code><br>Home: <code>onPause → onStop</code><br>Xoay: <code>...onDestroy → onCreate...</code>", note: "Dùng <code>onSaveInstanceState(Bundle)</code> lưu state tạm nhỏ gọn." },
    { name: "Vòng đời Fragment đặc biệt", expr: "<code>onAttach → onCreate → onCreateView → onViewCreated → ... → onDestroyView → onDestroy → onDetach</code>", note: "Inflate XML trong <code>onCreateView</code>; binding View &amp; listener trong <code>onViewCreated</code>." },
    { name: "4 thành phần ứng dụng Android", expr: "Activity · Service · BroadcastReceiver · ContentProvider", note: "Cả 4 đều phải khai báo trong <code>AndroidManifest.xml</code> (trừ dynamic BroadcastReceiver)." }
  ],
  8: [
    { name: "Mẫu Backing Property với StateFlow", expr: "<code>private val _ui = MutableStateFlow(UiState())</code><br><code>val ui: StateFlow&lt;UiState&gt; = _ui.asStateFlow()</code>", note: "Trong Compose đọc bằng <code>val state by vm.ui.collectAsState()</code>." },
    { name: "Luồng dữ liệu một chiều (UDF)", expr: "State chảy XUỐNG (ViewModel → UI) &nbsp;|&nbsp; Event chảy LÊN (UI → ViewModel)", note: "<code>ViewModel</code> sống sót qua xoay màn hình, chỉ hủy ở <code>onCleared()</code>." },
    { name: "Quy tắc đặt tên Binding Class", expr: "<code>activity_sample.xml</code> → <code>ActivitySampleBinding</code>", note: "Chuyển snake_case sang PascalCase + hậu tố <code>Binding</code>." },
    { name: "LiveData vs StateFlow", expr: "<code>LiveData</code>: lifecycle-aware, cần <code>observe()</code><br><code>StateFlow</code>: Kotlin Coroutines, luôn có giá trị khởi tạo", note: "Có thể chuyển đổi LiveData bằng <code>Transformations.map / switchMap</code>." }
  ],
  9: [
    { name: "Ngân sách khung hình UI Thread", expr: "<code>1000 ÷ fps</code> → 60Hz: <b>16.67 ms</b> · 90Hz: <b>11.11 ms</b> · 120Hz: <b>8.33 ms</b>", note: "Chặn Main Thread &gt; 5 giây sẽ gây lỗi ANR (Application Not Responding)." },
    { name: "3 Dispatchers trong Coroutines", expr: "<code>Dispatchers.Main</code> (UI) · <code>Dispatchers.IO</code> (mạng/file/DB) · <code>Dispatchers.Default</code> (CPU)", note: "Dùng <code>viewModelScope.launch { ... }</code> để tự hủy theo ViewModel." },
    { name: "launch vs async", expr: "<code>launch → Job</code> &nbsp;|&nbsp; <code>async → Deferred&lt;T&gt;</code> (<code>.await()</code>)", note: "<code>suspend fun</code> tạm dừng mà không chặn (non-blocking) thread." },
    { name: "Kết nối mạng & Quyền", expr: "<code>&lt;uses-permission android:name=\"android.permission.INTERNET\" /&gt;</code>", note: "HTTP hiện đại: Retrofit + Kotlinx Serialization + Coil (<code>AsyncImage</code>). HTTP gốc: <code>HttpURLConnection</code>. TCP/UDP tùy biến: <code>Socket</code>." }
  ],
  10: [
    { name: "SQLite API cốt lõi", expr: "<code>db.execSQL()</code> (DDL/DML) · <code>db.rawQuery()</code> / <code>db.query()</code> → <code>Cursor</code>", note: "Duyệt Cursor: <code>moveToPosition(-1); while (cs.moveToNext()) { ... }</code>." },
    { name: "3 Annotation bắt buộc của Room", expr: "<code>@Entity</code> (bảng) · <code>@Dao</code> (truy vấn) · <code>@Database</code> (CSDL)", note: "<code>@Query</code> trả về <code>Flow&lt;List&lt;T&gt;&gt;</code> tự chạy background và phát dữ liệu mới tự động." },
    { name: "4 cơ chế lưu trữ bền vững", expr: "SharedPreferences / DataStore · Internal Storage · External Storage · SQLite / Room", note: "Truy cập file bộ nhớ ngoài (dùng chung) yêu cầu quyền Runtime từ Android 6.0 (API 23)." },
    { name: "WorkManager", expr: "<code>CoroutineWorker</code> + <code>Constraints</code> + <code>OneTime/PeriodicWorkRequest</code>", note: "Cho tác vụ nền có thể trì hoãn và đảm bảo chắc chắn thực thi." }
  ]
};
