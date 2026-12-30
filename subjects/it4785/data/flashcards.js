window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.flashcards = [
  // Ch 1 (3)
  {
    id: "it4785_fc_01", chapter: 1, category: "Kiến trúc OS",
    frontTitle: "Kiến trúc 5 tầng của Android Stack",
    frontBody: "Kể tên 5 tầng của hệ điều hành Android từ trên xuống dưới.",
    backHtml: "<ol><li><b>System and User Apps</b> (ứng dụng hệ thống &amp; người dùng)</li><li><b>Java/Kotlin API Framework</b> (Activity Manager, Notification, Resource...)</li><li><b>Android Runtime (ART) &amp; Native C/C++ Libraries</b> (mỗi app chạy trong tiến trình &amp; ART riêng)</li><li><b>Hardware Abstraction Layer (HAL)</b> (giao diện chuẩn cho Camera, Bluetooth, Audio)</li><li><b>Linux Kernel</b> (quản lý tiến trình, bộ nhớ, bảo mật, drivers)</li></ol>"
  },
  {
    id: "it4785_fc_02", chapter: 1, category: "Kotlin Cơ bản",
    frontTitle: "val vs var &amp; Chuyển đổi kiểu",
    frontBody: "Phân biệt <code>val</code>/<code>var</code> và vì sao <code>val b: Byte = 6.toInt()</code> bị lỗi?",
    backHtml: "<ul><li><b>val</b>: biến bất biến (chỉ đọc, gán 1 lần duy nhất).</li><li><b>var</b>: biến khả biến (có thể gán lại giá trị cùng kiểu).</li><li>Kotlin không tự ép kiểu ngầm giữa các kiểu số — phải gọi tường minh <code>i.toByte()</code>, <code>x.toDouble()</code>...</li></ul>"
  },
  {
    id: "it4785_fc_03", chapter: 1, category: "Null Safety",
    frontTitle: "4 toán tử Null Safety trong Kotlin",
    frontBody: "Ý nghĩa của <code>T?</code>, <code>?.</code>, <code>?:</code> và <code>!!</code> là gì?",
    backHtml: "<ul><li><b>T?</b>: cho phép biến chứa giá trị <code>null</code>.</li><li><b>?.</b> (Safe call): gọi hàm/thuộc tính nếu khác null, ngược lại trả <code>null</code>.</li><li><b>?:</b> (Elvis): trả giá trị mặc định bên phải nếu vế trái là <code>null</code>.</li><li><b>!!</b>: ép kiểu non-null; ném <code>NullPointerException</code> nếu biến null.</li></ul>"
  },

  // Ch 2 (3)
  {
    id: "it4785_fc_04", chapter: 2, category: "Kotlin Functions",
    frontTitle: "Unit, Lambda &amp; Trailing Lambda",
    frontBody: "Kiểu trả về mặc định của hàm Kotlin là gì? Khi nào dùng trailing lambda?",
    backHtml: "<ul><li>Kiểu trả về mặc định là <b>Unit</b> (singleton chỉ có 1 giá trị <code>Unit</code>).</li><li>Khi tham số cuối cùng là hàm/lambda, có thể tách khối <code>{ ... }</code> ra ngoài dấu ngoặc tròn (VD: <code>repeat(3) { println(\"Hi\") }</code>).</li><li>Toán tử <code>::</code> dùng để truyền tham chiếu hàm có tên.</li></ul>"
  },
  {
    id: "it4785_fc_05", chapter: 2, category: "Collections",
    frontTitle: "Bộ lọc Eager vs Lazy (Sequence)",
    frontBody: "So sánh <code>list.filter { ... }</code> và <code>list.asSequence().filter { ... }</code>.",
    backHtml: "<ul><li><b>Eager</b> (mặc định): tính toán ngay và tạo một danh sách trung gian mới mỗi bước.</li><li><b>Lazy</b> (<code>asSequence()</code>): trì hoãn việc tính toán đến khi gọi hàm kết thúc (như <code>toList()</code>), tiết kiệm bộ nhớ với tập dữ liệu lớn.</li></ul>"
  },
  {
    id: "it4785_fc_06", chapter: 2, category: "Kotlin OOP",
    frontTitle: "open, interface, data class &amp; object",
    frontBody: "Tóm tắt quy tắc kế thừa mặc định và các lớp đặc biệt trong Kotlin.",
    backHtml: "<ul><li>Mọi lớp/hàm mặc định là <b>final</b> → phải thêm <code>open</code> hoặc <code>abstract</code> để kế thừa.</li><li>Một lớp kế thừa tối đa <b>1 lớp cha</b> nhưng triển khai nhiều <code>interface</code>.</li><li><b>data class</b> tự sinh <code>equals, hashCode, toString, copy</code>; <b>object</b> là Singleton; <b>companion object</b> dùng chung cho mọi instance của lớp.</li></ul>"
  },

  // Ch 3 (3)
  {
    id: "it4785_fc_07", chapter: 3, category: "Gradle &amp; SDK",
    frontTitle: "minSdk vs targetSdk vs compileSdk",
    frontBody: "Quan hệ thứ tự giữa 3 chỉ số API Level trong <code>build.gradle.kts</code>?",
    backHtml: "Luôn thỏa <b>minSdk &lt;= targetSdk &lt;= compileSdk</b>:<ul><li><b>minSdk</b>: cấp độ API tối thiểu để thiết bị cài đặt được ứng dụng.</li><li><b>targetSdk</b>: phiên bản Android cao nhất ứng dụng đã được kiểm thử hành vi.</li><li><b>compileSdk</b>: phiên bản thư viện Android SDK dùng để biên dịch mã nguồn.</li></ul>"
  },
  {
    id: "it4785_fc_08", chapter: 3, category: "Compose Basics",
    frontTitle: "@Composable, @Preview &amp; Layout cơ bản",
    frontBody: "Điểm khởi chạy Compose trong <code>MainActivity</code> và 3 Layout Composable nền tảng?",
    backHtml: "<ul><li><code>MainActivity</code> kế thừa <code>ComponentActivity</code>, gọi <code>enableEdgeToEdge()</code> và <code>setContent { ... }</code>.</li><li><b>@Preview</b> giúp xem trước UI trực tiếp trong Android Studio không cần chạy emulator.</li><li><b>Column</b> (xếp dọc) · <b>Row</b> (xếp ngang) · <b>Box</b> (xếp chồng).</li></ul>"
  },
  {
    id: "it4785_fc_09", chapter: 3, category: "Tài nguyên &amp; Trợ năng",
    frontTitle: "Lớp R, dp/sp &amp; Accessibility",
    frontBody: "Quy tắc đặt tên resource, chọn đơn vị dp/sp và tiêu chuẩn trợ năng tối thiểu?",
    backHtml: "<ul><li>Tài nguyên đặt chữ thường + gạch dưới trong <code>res/</code>; truy cập qua <code>R.&lt;type&gt;.&lt;name&gt;</code>.</li><li>Dùng <b>dp</b> cho kích thước/khoảng cách, <b>sp</b> cho cỡ chữ.</li><li>Vùng chạm tối thiểu <b>48dp × 48dp</b>; tương phản <b>4.5:1</b> (chữ nhỏ), <b>3.0:1</b> (chữ lớn); ảnh trang trí đặt <code>contentDescription = null</code>.</li></ul>"
  },

  // Ch 4 (3)
  {
    id: "it4785_fc_10", chapter: 4, category: "Compose State",
    frontTitle: "Recomposition &amp; remember",
    frontBody: "Vì sao biến cục bộ <code>var count = 0</code> không dùng được để giữ trạng thái UI trong Compose?",
    backHtml: "Khi State thay đổi, Compose đánh dấu các recomposition scope đã đọc nó chạy lại (<b>Recomposition</b>). Biến cục bộ sẽ bị khởi tạo lại về giá trị ban đầu.<br>Dùng <code>var count by remember { mutableStateOf(0) }</code> để lưu giá trị qua các lần recomposition và kích hoạt cập nhật UI."
  },
  {
    id: "it4785_fc_11", chapter: 4, category: "State Hoisting",
    frontTitle: "State Hoisting (Stateful vs Stateless)",
    frontBody: "Nguyên tắc thiết kế của kỹ thuật State Hoisting trong Compose là gì?",
    backHtml: "Chuyển state từ composable con lên composable cha để đạt <b>Single Source of Truth</b> và <b>UDF</b>:<ul><li>Truyền trạng thái hiện tại xuống (<code>value: T</code>).</li><li>Phát sự kiện ngược lên (<code>onValueChange: (T) -&gt; Unit</code>).</li><li>Composable con trở thành <b>stateless</b> → dễ tái sử dụng, preview và kiểm thử.</li></ul>"
  },
  {
    id: "it4785_fc_12", chapter: 4, category: "Testing Compose",
    frontTitle: "Local Test vs Instrumented Test (AAA)",
    frontBody: "So sánh thư mục, nơi chạy và mục đích của 2 loại kiểm thử tự động trên Android.",
    backHtml: "<ul><li><b>Local test</b> (<code>src/test/</code>): chạy trên JVM máy tính, rất nhanh, kiểm thử logic thuần / ViewModel.</li><li><b>Instrumented test</b> (<code>src/androidTest/</code>): chạy trên thiết bị thật/emulator, dùng <code>createComposeRule()</code> kiểm thử UI Compose, Navigation, Room.</li><li>Cấu trúc chuẩn: <b>Arrange – Act – Assert (AAA)</b>.</li></ul>"
  },

  // Ch 5 (3)
  {
    id: "it4785_fc_13", chapter: 5, category: "Lazy List &amp; Grid",
    frontTitle: "Column vs LazyColumn vs LazyVerticalGrid",
    frontBody: "Khi nào chọn mỗi container trong Jetpack Compose?",
    backHtml: "<ul><li><b>Column</b>: nội dung nhỏ, cố định (compose toàn bộ con ngay lập tức).</li><li><b>LazyColumn + items()</b>: danh sách dài/chưa biết trước (chỉ compose phần tử trong viewport).</li><li><b>LazyVerticalGrid</b>: dạng lưới với <code>GridCells.Fixed(n)</code> hoặc <code>GridCells.Adaptive(minSize)</code>.</li></ul>"
  },
  {
    id: "it4785_fc_14", chapter: 5, category: "Material 3",
    frontTitle: "3 trụ cột MaterialTheme &amp; Paired Color Roles",
    frontBody: "MaterialTheme trong Material 3 gồm những gì? Vì sao có cặp <code>primary</code> / <code>onPrimary</code>?",
    backHtml: "<ul><li>3 trụ cột: <b>colorScheme</b>, <b>typography</b> (Display/Headline/Title/Body/Label), <b>shapes</b> (Small/Medium/Large).</li><li>Cặp màu ngữ nghĩa đảm bảo độ tương phản đọc được trên cả Light Theme lẫn Dark Theme: <code>primary</code> là màu nền/nút, <code>onPrimary</code> là màu chữ/icon đặt trên nó.</li></ul>"
  },
  {
    id: "it4785_fc_15", chapter: 5, category: "Icon &amp; Animation",
    frontTitle: "Adaptive Icon &amp; 4 Animation API",
    frontBody: "Kích thước vùng an toàn của Adaptive Icon và cách chọn Animation API theo tình huống?",
    backHtml: "<ul><li>Adaptive Icon: canvas <b>108×108dp</b>, vùng an toàn <b>66×66dp</b>, lưu ở <code>res/mipmap/</code>.</li><li>1 thuộc tính → <code>animate*AsState</code> · Ẩn/hiện → <code>AnimatedVisibility</code> · Đổi kích thước nội dung → <code>Modifier.animateContentSize()</code> · Nhiều thuộc tính phối hợp → <code>updateTransition</code>.</li></ul>"
  },

  // Ch 6 (3)
  {
    id: "it4785_fc_16", chapter: 6, category: "Navigation Compose",
    frontTitle: "NavController, NavHost &amp; Callback",
    frontBody: "Vì sao KHÔNG nên truyền trực tiếp <code>navController</code> vào các hàm màn hình con?",
    backHtml: "Giữ logic điều hướng tập trung trong <code>NavHost</code> và truyền lambda callback (<code>onNext</code>, <code>onCancel</code>) xuống màn hình giúp:<ul><li>Màn hình độc lập, dễ tái sử dụng và dễ kiểm thử.</li><li>Tránh phân tán logic điều hướng.</li><li>Dễ thích ứng nhiều kích thước màn hình (adaptive UI).</li></ul>"
  },
  {
    id: "it4785_fc_17", chapter: 6, category: "Navigation Back Stack",
    frontTitle: "popBackStack &amp; Trả kết quả qua savedStateHandle",
    frontBody: "Phân biệt tham số <code>inclusive</code> trong <code>popBackStack</code> và cách gửi kết quả về màn hình trước?",
    backHtml: "<ul><li><code>popBackStack(route, inclusive, saveState)</code>: quay về <code>route</code>; nếu <code>inclusive = true</code> thì xóa luôn cả destination <code>route</code> khỏi stack.</li><li>Gửi kết quả về: <code>navController.previousBackStackEntry?.savedStateHandle?.set(key, value)</code> và đọc bằng <code>getStateFlow(...)</code> ở màn trước.</li></ul>"
  },
  {
    id: "it4785_fc_18", chapter: 6, category: "Adaptive &amp; Intent",
    frontTitle: "WindowSizeClass &amp; Implicit Intent",
    frontBody: "Ánh xạ 3 mức <code>WindowWidthSizeClass</code> sang kiểu điều hướng Material 3?",
    backHtml: "<ul><li><b>Compact</b> (điện thoại dọc): 1 pane + <code>NavigationBar</code> ở dưới.</li><li><b>Medium</b> (điện thoại ngang/tablet nhỏ): <code>NavigationRail</code> bên cạnh.</li><li><b>Expanded</b> (màn hình rộng): Permanent Drawer + bố cục List–Detail.</li><li>Mở app ngoài dùng <b>Implicit Intent</b> qua <code>LocalContext.current</code> (<code>ACTION_DIAL</code>, <code>ACTION_SENDTO</code>, <code>ACTION_VIEW</code>).</li></ul>"
  },

  // Ch 7 (3)
  {
    id: "it4785_fc_19", chapter: 7, category: "Activity Lifecycle",
    frontTitle: "7 callback vòng đời Activity",
    frontBody: "Nêu thứ tự các callback khi: (1) mở app, (2) nhấn Home, (3) quay lại app, (4) hiện Dialog.",
    backHtml: "<ul><li><b>Mở app</b>: <code>onCreate → onStart → onResume</code>.</li><li><b>Hiện Dialog che 1 phần</b>: chỉ <code>onPause()</code> (vẫn nhìn thấy nhưng mất focus).</li><li><b>Nhấn Home</b>: <code>onPause → onStop</code>.</li><li><b>Quay lại từ Home</b>: <code>onRestart → onStart → onResume</code>.</li></ul>"
  },
  {
    id: "it4785_fc_20", chapter: 7, category: "Lifecycle Scenarios",
    frontTitle: "Nhấn Back vs Xoay màn hình",
    frontBody: "So sánh chuỗi callback khi nhấn Back thoát app và khi xoay ngang màn hình.",
    backHtml: "<ul><li><b>Nhấn Back</b>: <code>onPause → onStop → onDestroy</code> (instance bị giải phóng hoàn toàn).</li><li><b>Xoay màn hình</b> (Configuration change): instance cũ <code>Pause → Stop → Destroy</code> rồi hệ thống tạo instance mới <code>Create → Start → Resume</code>.</li><li>Không đặt tác vụ nặng trong <code>onPause()</code> vì làm nghẽn chuyển đổi UI.</li></ul>"
  },
  {
    id: "it4785_fc_21", chapter: 7, category: "Saving State",
    frontTitle: "remember vs rememberSaveable vs ViewModel",
    frontBody: "Phân biệt phạm vi tồn tại của 3 cơ chế giữ trạng thái trong Compose.",
    backHtml: "<ul><li><b>remember</b>: sống qua Recomposition; mất khi xoay màn hình hoặc rời Composition.</li><li><b>rememberSaveable</b>: lưu vào <code>Bundle</code>; sống qua cả xoay màn hình (hợp UI element state nhỏ).</li><li><b>ViewModel</b>: giữ screen UI state/dữ liệu nghiệp vụ lớn trong RAM xuyên suốt configuration change.</li></ul>"
  },

  // Ch 8 (3)
  {
    id: "it4785_fc_22", chapter: 8, category: "App Architecture",
    frontTitle: "5 nguyên tắc kiến trúc khuyến nghị",
    frontBody: "Kể tên các nguyên tắc cốt lõi của kiến trúc ứng dụng Android hiện đại.",
    backHtml: "<ol><li><b>Separation of concerns</b> (tách rõ UI, ViewModel, Repository, Data source)</li><li><b>Adaptive layouts</b> (thích ứng đa kích thước cửa sổ)</li><li><b>Drive UI from data models</b> (UI phản ánh dữ liệu hiện tại)</li><li><b>Single Source of Truth (SSOT)</b> (một nơi duy nhất sở hữu dữ liệu)</li><li><b>Unidirectional Data Flow (UDF)</b> (State ↓, Event ↑)</li></ol>"
  },
  {
    id: "it4785_fc_23", chapter: 8, category: "StateFlow",
    frontTitle: "mutableStateOf() vs StateFlow",
    frontBody: "Khi nào nên dùng <code>StateFlow</code> trong <code>ViewModel</code> thay vì <code>mutableStateOf()</code>?",
    backHtml: "<ul><li><b>mutableStateOf()</b>: gắn trực tiếp với Compose, hợp trạng thái UI đơn giản, khó kết hợp nhiều nguồn bất đồng bộ.</li><li><b>StateFlow</b>: không phụ thuộc Compose, hợp dữ liệu bất đồng bộ (Room/API), luôn có giá trị hiện tại, dễ kết hợp (<code>map/filter/combine</code>). Quan sát qua <code>collectAsState()</code> / <code>collectAsStateWithLifecycle()</code>.</li></ul>"
  },
  {
    id: "it4785_fc_24", chapter: 8, category: "UiState Pattern",
    frontTitle: "Backing Property &amp; _uiState.update { it.copy(...) }",
    frontBody: "Vì sao phải giữ <code>_uiState</code> là <code>private MutableStateFlow</code> và cập nhật qua <code>update { it.copy(...) }</code>?",
    backHtml: "<ul><li>Expose <code>val uiState: StateFlow&lt;UiState&gt; = _uiState.asStateFlow()</code> ngăn tầng UI tự ý sửa đổi trạng thái (đảm bảo UDF).</li><li><code>UiState</code> là <code>data class</code> bất biến; <code>_uiState.update { it.copy(...) }</code> cập nhật nguyên tử (atomic), tránh xung đột đa luồng.</li></ul>"
  },

  // Ch 9 (4)
  {
    id: "it4785_fc_25", chapter: 9, category: "Coroutines",
    frontTitle: "Blocking vs Suspend Function",
    frontBody: "Sự khác biệt cốt lõi giữa hàm blocking thông thường và hàm <code>suspend</code> trong Kotlin?",
    backHtml: "<ul><li><b>Blocking</b>: giữ chặt và khóa luôn luồng (thread) cho tới khi hoàn tất, làm các tác vụ khác phải chờ (nếu là Main Thread sẽ treo UI).</li><li><b>Suspend</b>: tạm dừng coroutine khi chưa có kết quả nhưng <b>giải phóng thread</b> để các coroutine khác tiếp tục chạy; chỉ gọi được trong coroutine hoặc hàm <code>suspend</code> khác.</li></ul>"
  },
  {
    id: "it4785_fc_26", chapter: 9, category: "Coroutines Builders",
    frontTitle: "launch vs async vs runBlocking",
    frontBody: "Phân biệt kiểu trả về và mục đích của 3 coroutine builders.",
    backHtml: "<ul><li><b>launch</b> → trả về <code>Job</code> (quản lý qua <code>join()</code>, <code>cancel()</code>), không trả về giá trị.</li><li><b>async</b> → trả về <code>Deferred&lt;T&gt;</code>, lấy kết quả tương lai bằng <code>await()</code>.</li><li><b>runBlocking</b> → chặn thread hiện tại đến khi xong; chủ yếu dùng trong <code>main()</code> hoặc viết unit test.</li></ul>"
  },
  {
    id: "it4785_fc_27", chapter: 9, category: "Dispatchers &amp; Compose",
    frontTitle: "Dispatchers &amp; Coroutine trong Compose",
    frontBody: "Phân biệt <code>Main/IO/Default</code> và <code>rememberCoroutineScope</code> vs <code>LaunchedEffect</code>?",
    backHtml: "<ul><li><b>Main</b>: cập nhật UI · <b>IO</b>: mạng, file, DB · <b>Default</b>: tính toán nặng CPU. Chuyển ngữ cảnh bằng <code>withContext(...)</code>.</li><li><b>rememberCoroutineScope()</b>: chạy coroutine khi có <b>sự kiện</b> (VD: nhấn nút).</li><li><b>LaunchedEffect(key)</b>: <b>tự chạy</b> khi Composable vào Composition hoặc khi <code>key</code> thay đổi.</li></ul>"
  },
  {
    id: "it4785_fc_28", chapter: 9, category: "Retrofit, DI &amp; Coil",
    frontTitle: "Retrofit + Moshi + Repository DI + Coil",
    frontBody: "Vai trò của 4 thành phần khi tải dữ liệu và ảnh từ REST API?",
    backHtml: "<ul><li><b>Retrofit</b>: biến HTTP REST API (<code>@GET/@POST/@PUT/@DELETE</code>) thành interface Kotlin với hàm <code>suspend</code>.</li><li><b>Moshi / Kotlinx Serialization</b>: ánh xạ JSON sang <code>data class</code> an toàn kiểu.</li><li><b>Repository + AppContainer</b>: che giấu nguồn dữ liệu và truyền phụ thuộc qua constructor (DI + <code>ViewModelProvider.Factory</code>).</li><li><b>Coil (<code>AsyncImage</code>)</b>: tải và hiển thị ảnh từ URL với <code>placeholder</code>, <code>error</code>, <code>crossfade</code>.</li></ul>"
  },

  // Ch 10 (4)
  {
    id: "it4785_fc_29", chapter: 10, category: "Kotlin Flow",
    frontTitle: "Cold Stream &amp; Các toán tử Flow",
    frontBody: "Vì sao nói Kotlin <code>Flow</code> là cold stream? Phân biệt <code>combine</code>, <code>zip</code> và <code>flatMapLatest</code>.",
    backHtml: "Code trong <code>flow { }</code> chỉ bắt đầu chạy khi có lời gọi <code>collect()</code> (mỗi collector một luồng riêng):<ul><li><b>combine</b>: phát mỗi khi bất kỳ flow nào đổi (lấy giá trị mới nhất mỗi bên).</li><li><b>zip</b>: ghép cặp lần lượt 1-1 theo thứ tự phát.</li><li><b>flatMapLatest</b>: nhận giá trị mới sẽ hủy flow cũ đang chạy (hợp tìm kiếm real-time).</li></ul>"
  },
  {
    id: "it4785_fc_30", chapter: 10, category: "Room Database",
    frontTitle: "3 thành phần Room &amp; Singleton @Volatile",
    frontBody: "Vai trò của <code>@Entity</code>, <code>@Dao</code>, <code>@Database</code> và lý do dùng <code>@Volatile</code> + <code>synchronized</code>?",
    backHtml: "<ul><li><b>@Entity</b>: <code>data class</code> biểu diễn bảng (khóa chính <code>@PrimaryKey(autoGenerate = true)</code>).</li><li><b>@Dao</b>: interface định nghĩa <code>@Insert</code>, <code>@Update</code>, <code>@Delete</code>, <code>@Query</code> (kiểm tra SQL lúc biên dịch).</li><li><b>@Database</b>: abstract class kế thừa <code>RoomDatabase</code>; dùng <code>@Volatile</code> và <code>synchronized(this)</code> đảm bảo chỉ tạo duy nhất 1 instance an toàn đa luồng.</li></ul>"
  },
  {
    id: "it4785_fc_31", chapter: 10, category: "Room + ViewModel",
    frontTitle: "Chuyển Flow sang StateFlow với stateIn",
    frontBody: "Ý nghĩa các tham số của <code>flow.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())</code>?",
    backHtml: "<ul><li><b>scope</b> (<code>viewModelScope</code>): vòng đời thu thập Flow từ Room.</li><li><b>started</b> (<code>WhileSubscribed(5_000)</code>): giữ stream sống thêm 5 giây sau khi UI ngừng quan sát (tránh khởi tạo lại khi xoay màn hình).</li><li><b>initialValue</b> (<code>emptyList()</code>): giá trị khởi tạo ban đầu bắt buộc của <code>StateFlow</code>.</li></ul>"
  },
  {
    id: "it4785_fc_32", chapter: 10, category: "DataStore",
    frontTitle: "Preferences DataStore &amp; Quy trình đọc/ghi",
    frontBody: "DataStore phù hợp với dữ liệu nào và đọc/ghi như thế nào? (So sánh nhanh với SharedPreferences)",
    backHtml: "<ul><li>Phù hợp lưu dữ liệu nhỏ dạng key-value (theme, ngôn ngữ, trạng thái đăng nhập).</li><li><b>Ghi</b>: gọi hàm <code>suspend</code> với <code>dataStore.edit { it[KEY] = val }</code>.</li><li><b>Đọc</b>: expose <code>Flow&lt;T&gt;</code> qua <code>dataStore.data.map { it[KEY] ?: default }</code>.</li><li>Được thiết kế thay thế dần SharedPreferences vì hoạt động bất đồng bộ trên Coroutines &amp; Flow.</li></ul>"
  }
];
