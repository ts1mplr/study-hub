window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.flashcards = [
  // Ch 1
  {
    id: "it4785_fc_01", chapter: 1, category: "Kiến trúc OS",
    frontTitle: "Kiến trúc 5 tầng của Android Stack",
    frontBody: "Kể tên từ tầng cao nhất xuống tầng thấp nhất của hệ điều hành Android.",
    backHtml: "<ol><li><b>System Apps</b> (tầng cao nhất)</li><li><b>Java/Kotlin API Framework</b></li><li><b>Android Runtime (ART) &amp; Native C/C++ Libraries</b> (SQLite, WebKit, OpenGL ES)</li><li><b>Hardware Abstraction Layer (HAL)</b></li><li><b>Linux Kernel</b> (nhân hệ điều hành, drivers, bảo mật)</li></ol>"
  },
  {
    id: "it4785_fc_02", chapter: 1, category: "So sánh",
    frontTitle: "Android vs iOS (Đề thi hay hỏi)",
    frontBody: "Ưu điểm nổi bật của phát triển ứng dụng Android so với iOS là gì?",
    backHtml: "<ul><li>Đa nền tảng máy phát triển (Windows, Linux, macOS).</li><li>Nhiều IDE/công cụ hỗ trợ (Android Studio, VS Code...).</li><li>Thử nghiệm dễ dàng trên thiết bị vật lý, dễ kết nối ngoại vi.</li><li><i>Thách thức thực sự:</i> Phân mảnh thiết bị (kích thước màn hình, phiên bản OS).</li></ul>"
  },
  {
    id: "it4785_fc_03", chapter: 1, category: "Kotlin",
    frontTitle: "val vs var",
    frontBody: "Phân biệt từ khóa khai báo biến <code>val</code> và <code>var</code> trong Kotlin.",
    backHtml: "<ul><li><b>val</b> (value): Bất biến / chỉ đọc (read-only), chỉ gán 1 lần duy nhất.</li><li><b>var</b> (variable): Khả biến (mutable), có thể gán lại giá trị mới.</li></ul>"
  },
  {
    id: "it4785_fc_04", chapter: 1, category: "Kotlin Null Safety",
    frontTitle: "4 toán tử Null Safety",
    frontBody: "Giải thích ý nghĩa của <code>?</code>, <code>?.</code>, <code>?:</code>, và <code>!!</code>.",
    backHtml: "<ul><li><b>T?</b>: Cho phép biến nhận giá trị <code>null</code>.</li><li><b>?.</b> (Safe call): Gọi thuộc tính/hàm nếu khác null, ngược lại trả về <code>null</code>.</li><li><b>?:</b> (Elvis): Trả về giá trị mặc định bên phải nếu vế trái là <code>null</code>.</li><li><b>!!</b> (Not-null assertion): Ép non-null; ném <code>NullPointerException</code> nếu null.</li></ul>"
  },
  {
    id: "it4785_fc_05", chapter: 1, category: "Kotlin",
    frontTitle: "Câu lệnh when vs switch",
    frontBody: "Biểu thức <code>when</code> trong Kotlin có thể làm gì hơn <code>switch</code> của Java?",
    backHtml: "Hỗ trợ kiểm tra giá trị đơn, nhiều giá trị <code>1, 2 -></code>, khoảng <code>in 1..10 -></code>, kiểm tra kiểu <code>is String -></code>, và có thể dùng như một biểu thức trả về giá trị."
  },
  // Ch 2
  {
    id: "it4785_fc_06", chapter: 2, category: "Kotlin Functions",
    frontTitle: "Kiểu trả về mặc định trong Kotlin",
    frontBody: "Nếu không khai báo kiểu trả về cho hàm Kotlin, hàm trả về kiểu gì?",
    backHtml: "<b>Unit</b> (tương đương <code>void</code> trong Java/C, nhưng <code>Unit</code> là một kiểu đối tượng singleton thực sự)."
  },
  {
    id: "it4785_fc_07", chapter: 2, category: "Kotlin Collections",
    frontTitle: "Eager vs Lazy Filter",
    frontBody: "So sánh <code>list.filter { ... }</code> và <code>list.asSequence().filter { ... }</code>.",
    backHtml: "<ul><li><b>Eager</b> (<code>filter</code> thường): Đánh giá ngay toàn bộ và tạo List trung gian mới ở mỗi bước.</li><li><b>Lazy</b> (<code>asSequence()</code>): Chỉ tính toán khi có thao tác kết thúc (<code>toList()</code>, <code>first()</code>) — tiết kiệm bộ nhớ với tập dữ liệu lớn.</li></ul>"
  },
  {
    id: "it4785_fc_08", chapter: 2, category: "Kotlin OOP",
    frontTitle: "Lớp đặc biệt trong Kotlin",
    frontBody: "Phân biệt <code>data class</code>, <code>enum class</code>, <code>sealed class</code> và <code>object</code>.",
    backHtml: "<ul><li><b>data class</b>: Chuyên lưu dữ liệu (tự sinh <code>equals, hashCode, toString, copy</code>).</li><li><b>enum class</b>: Tập hữu hạn hằng số cùng kiểu.</li><li><b>sealed class</b>: Phân cấp lớp đóng (biết hết lớp con tại thời điểm biên dịch, hợp với <code>when</code>).</li><li><b>object</b>: Khai báo Singleton duy nhất một thể hiện.</li></ul>"
  },
  {
    id: "it4785_fc_09", chapter: 2, category: "Kotlin OOP",
    frontTitle: "Quy tắc kế thừa mặc định",
    frontBody: "Vì sao không thể kế thừa một lớp Kotlin thông thường bằng <code>class B : A()</code>?",
    backHtml: "Trong Kotlin, mọi lớp và phương thức mặc định đều là <b>final</b> (đóng). Phải thêm từ khóa <b>open</b> (hoặc <code>abstract</code>) trước lớp/hàm mới cho phép kế thừa và <code>override</code>."
  },
  // Ch 3
  {
    id: "it4785_fc_10", chapter: 3, category: "Cấu trúc Project",
    frontTitle: "APK gồm 3 thành phần chính nào?",
    frontBody: "APK viết tắt là gì và bên trong chứa những thành phần cốt lõi nào?",
    backHtml: "<b>APK = Android Package</b>. 3 thành phần chính: (1) Mã thực thi Dalvik/ART (<code>classes.dex</code>), (2) Tài nguyên đã biên dịch (<code>res/</code>, <code>resources.arsc</code>), (3) Tệp cấu hình <code>AndroidManifest.xml</code>."
  },
  {
    id: "it4785_fc_11", chapter: 3, category: "Cấu trúc Project",
    frontTitle: "Vai trò của lớp R &amp; thư mục res/",
    frontBody: "Lớp <code>R</code> do ai sinh ra? Thư mục <code>res/</code> KHÔNG chứa file gì?",
    backHtml: "<ul><li>Lớp <b>R</b> được công cụ build tự động sinh ra để ánh xạ tài nguyên XML/ảnh thành ID số nguyên (VD: <code>R.string.app_name</code>, <code>R.id.btnOk</code>).</li><li>Thư mục <b>res/</b> KHÔNG chứa file khai báo thư viện phụ thuộc (đó là <code>build.gradle</code>) và không chứa mã nguồn Kotlin/Java.</li></ul>"
  },
  {
    id: "it4785_fc_12", chapter: 3, category: "Cấu hình",
    frontTitle: "minSdk vs targetSdk vs compileSdk",
    frontBody: "Phân biệt 3 chỉ số API Level trong tệp Gradle.",
    backHtml: "<ul><li><b>minSdk</b>: Phiên bản Android thấp nhất cho phép cài đặt app.</li><li><b>targetSdk</b>: Phiên bản app được kiểm thử và tối ưu hành vi.</li><li><b>compileSdk</b>: Phiên bản SDK dùng để biên dịch mã nguồn (luôn ≥ targetSdk ≥ minSdk).</li></ul>"
  },
  {
    id: "it4785_fc_13", chapter: 3, category: "Đơn vị & Mật độ",
    frontTitle: "dp vs sp vs px",
    frontBody: "Khi nào dùng <code>dp</code>, khi nào dùng <code>sp</code>?",
    backHtml: "<ul><li><b>dp</b> (density-independent pixel): Dùng cho kích thước View, margin, padding. <code>px = dp × (dpi / 160)</code>.</li><li><b>sp</b> (scale-independent pixel): CHỈ dùng cho kích thước chữ (<code>textSize</code>), tự scale theo cỡ chữ người dùng.</li><li><b>px</b>: Tránh dùng cứng vì kích thước vật lý lệch giữa các màn hình.</li></ul>"
  },
  // Ch 4
  {
    id: "it4785_fc_14", chapter: 4, category: "So sánh Layout",
    frontTitle: "XML Layout ↔ Jetpack Compose",
    frontBody: "Ánh xạ các Layout XML kinh điển sang Composable tương đương.",
    backHtml: "<ul><li><code>LinearLayout (vertical)</code> → <b>Column</b></li><li><code>LinearLayout (horizontal)</code> → <b>Row</b></li><li><code>FrameLayout</code> → <b>Box</b></li><li><code>RecyclerView</code> → <b>LazyColumn / LazyRow / LazyVerticalGrid</b></li><li><code>TextView / EditText</code> → <b>Text / TextField</b></li></ul>"
  },
  {
    id: "it4785_fc_15", chapter: 4, category: "UI Widgets",
    frontTitle: "CheckBox vs RadioButton",
    frontBody: "Khảo sát sở thích (chọn nhiều) vs chọn giới tính (chọn 1) dùng điều khiển nào?",
    backHtml: "<ul><li><b>Chọn nhiều</b> (sở thích): <code>CheckBox</code></li><li><b>Chọn đúng 1</b> (giới tính, đáp án mc): <code>RadioButton</code> đặt bên trong <code>RadioGroup</code> (<code>RadioGroup</code> kế thừa trực tiếp từ <code>LinearLayout</code>).</li></ul>"
  },
  {
    id: "it4785_fc_16", chapter: 4, category: "Compose State",
    frontTitle: "remember vs rememberSaveable",
    frontBody: "Khác biệt giữa <code>remember</code> và <code>rememberSaveable</code> khi xoay màn hình?",
    backHtml: "<ul><li><b>remember</b>: Giữ state qua các lần Recomposition, nhưng BỊ MẤT khi xoay màn hình.</li><li><b>rememberSaveable</b>: Lưu state vào <code>Bundle</code>, sống sót qua cả Recomposition LẪN Configuration Change (xoay màn hình).</li></ul>"
  },
  {
    id: "it4785_fc_17", chapter: 4, category: "Compose Modifier",
    frontTitle: "Thứ tự gọi Modifier",
    frontBody: "So sánh <code>.padding(16.dp).background(Yellow)</code> và <code>.background(Yellow).padding(16.dp)</code>.",
    backHtml: "Modifier chạy tuần tự <b>từ ngoài vào trong</b>:<br>• <code>padding</code> trước → chừa khoảng trống ngoài vùng vàng.<br>• <code>background</code> trước → tô vàng cả vùng padding 16dp bên trong."
  },
  // Ch 5
  {
    id: "it4785_fc_18", chapter: 5, category: "RecyclerView",
    frontTitle: "3 phương thức cốt lõi của Adapter",
    frontBody: "Khi kế thừa <code>RecyclerView.Adapter</code>, phải ghi đè 3 hàm nào?",
    backHtml: "<ol><li><code>onCreateViewHolder()</code>: Tạo mới ViewHolder &amp; inflate layout item.</li><li><code>onBindViewHolder()</code>: Gán dữ liệu tại vị trí <code>position</code> vào ViewHolder.</li><li><code>getItemCount()</code>: Trả về tổng số phần tử trong danh sách.</li></ol>"
  },
  {
    id: "it4785_fc_19", chapter: 5, category: "Material 3",
    frontTitle: "3 trụ cột MaterialTheme",
    frontBody: "MaterialTheme trong Jetpack Compose (Material 3) gồm 3 hệ thống chính nào?",
    backHtml: "1. <b>colorScheme</b> (màu chính/phụ/nền Light &amp; Dark)<br>2. <b>typography</b> (cỡ chữ, weight, line-height)<br>3. <b>shapes</b> (độ bo góc small/medium/large)."
  },
  // Ch 6
  {
    id: "it4785_fc_20", chapter: 6, category: "Intent",
    frontTitle: "Explicit vs Implicit Intent",
    frontBody: "Phân biệt hai loại Intent trong Android.",
    backHtml: "<ul><li><b>Explicit Intent</b>: Chỉ rõ tên class đích (<code>Intent(this, B::class.java)</code>). Dùng chuyển màn hình nội bộ app.</li><li><b>Implicit Intent</b>: Chỉ mô tả action &amp; data (<code>ACTION_VIEW</code>, <code>ACTION_SENDTO</code>). Hệ thống tìm app phù hợp để xử lý.</li></ul>"
  },
  {
    id: "it4785_fc_21", chapter: 6, category: "Menu",
    frontTitle: "Options vs Context vs Popup Menu",
    frontBody: "Phân biệt 3 loại menu truyền thống trong Android.",
    backHtml: "<ul><li><b>Options Menu</b>: Trên ActionBar/Toolbar → <code>onCreateOptionsMenu()</code>.</li><li><b>Context Menu</b>: Hiện khi <b>nhấn giữ</b> View → <code>onCreateContextMenu()</code>.</li><li><b>Popup Menu</b>: Neo cạnh 1 View cụ thể, khởi tạo trực tiếp bằng <code>PopupMenu(context, anchorView)</code>.</li></ul>"
  },
  {
    id: "it4785_fc_22", chapter: 6, category: "Navigation",
    frontTitle: "Nút Back vs Nút Up (Descendant Navigation)",
    frontBody: "Descendant navigation là gì? Ghi đè hàm nào để nút Up hoạt động với Fragment?",
    backHtml: "<b>Descendant navigation</b>: Điều hướng từ màn hình cha xuống màn hình con.<br>Nút Up quay về màn hình cha trong cây ứng dụng (ghi đè <code>onSupportNavigateUp()</code> ở Host Activity). Nút Back quay theo lịch sử Back Stack."
  },
  // Ch 7
  {
    id: "it4785_fc_23", chapter: 7, category: "Lifecycle",
    frontTitle: "Tình huống vàng Vòng đời Activity",
    frontBody: "Callback được gọi khi: (1) Mở app, (2) Hiện Dialog, (3) Nhấn Home, (4) Xoay màn hình?",
    backHtml: "<ul><li><b>Mở app</b>: <code>onCreate → onStart → onResume</code></li><li><b>Dialog che 1 phần</b>: <code>onPause()</code> (KHÔNG gọi onStop)</li><li><b>Nhấn Home</b>: <code>onPause → onStop</code></li><li><b>Quay lại từ Home</b>: <code>onRestart → onStart → onResume</code></li><li><b>Xoay màn hình</b>: <code>onPause → onStop → onDestroy → onCreate → onStart → onResume</code></li></ul>"
  },
  {
    id: "it4785_fc_24", chapter: 7, category: "4 Components",
    frontTitle: "4 thành phần ứng dụng Android",
    frontBody: "Kể tên 4 Application Components cốt lõi của Android.",
    backHtml: "<ol><li><b>Activity</b> (màn hình UI)</li><li><b>Service</b> (tác vụ nền dài hạn, không có UI; chạy trên Main Thread mặc định!)</li><li><b>BroadcastReceiver</b> (nhận thông điệp hệ thống/app; chạy trên Main Thread!)</li><li><b>ContentProvider</b> (chia sẻ dữ liệu chuẩn hóa giữa các app)</li></ol>"
  },
  {
    id: "it4785_fc_25", chapter: 7, category: "Fragment",
    frontTitle: "onCreateView() vs onViewCreated()",
    frontBody: "Trong Fragment, việc nào đặt ở <code>onCreateView()</code> và việc nào đặt ở <code>onViewCreated()</code>?",
    backHtml: "<ul><li><b>onCreateView()</b>: CHỈ inflate layout XML và trả về root View. Có thể bị gọi nhiều lần khi quay lại từ Back Stack!</li><li><b>onViewCreated()</b>: Binding View, gán click listener, cấu hình RecyclerView/Adapter.</li></ul>"
  },
  // Ch 8
  {
    id: "it4785_fc_26", chapter: 8, category: "Architecture",
    frontTitle: "ViewModel vs onSaveInstanceState()",
    frontBody: "So sánh khả năng sống sót dữ liệu của <code>ViewModel</code> và <code>onSaveInstanceState</code>.",
    backHtml: "<ul><li><b>ViewModel</b>: Lưu dữ liệu lớn/phức tạp trong RAM. Sống sót qua <b>xoay màn hình</b>, MẤT khi tiến trình bị hệ điều hành kill (process death).</li><li><b>onSaveInstanceState (Bundle)</b>: Chỉ lưu dữ liệu nhỏ/đơn giản (ID, từ khóa tìm kiếm). Sống sót qua cả <b>xoay màn hình lẫn process death</b>.</li></ul>"
  },
  {
    id: "it4785_fc_27", chapter: 8, category: "State Management",
    frontTitle: "LiveData vs StateFlow",
    frontBody: "So sánh ngắn gọn giữa LiveData và StateFlow.",
    backHtml: "<ul><li><b>LiveData</b>: Thuộc Android Lifecycle, tự biết vòng đời Activity/Fragment (<code>observe</code>), không bắt buộc giá trị khởi tạo.</li><li><b>StateFlow</b>: Thuộc Kotlin Coroutines (dùng tốt cả ngoài Android UI), luôn có giá trị khởi tạo, trong Compose dùng <code>collectAsState()</code>.</li></ul>"
  },
  // Ch 9
  {
    id: "it4785_fc_28", chapter: 9, category: "Đa luồng",
    frontTitle: "Quy tắc 16ms &amp; Lỗi ANR",
    frontBody: "Vì sao không được gọi mạng/DB trên Main Thread (UI Thread)?",
    backHtml: "Ở 60 fps, Main Thread chỉ có <b>16.67 ms</b> để vẽ 1 khung hình (8.33 ms ở 120 fps). Chặn Main Thread quá lâu (thường ~5s khi người dùng tương tác) sẽ gây lỗi <b>ANR (Application Not Responding)</b> và <code>NetworkOnMainThreadException</code>."
  },
  {
    id: "it4785_fc_29", chapter: 9, category: "Coroutines",
    frontTitle: "launch vs async &amp; 3 Dispatchers",
    frontBody: "Phân biệt <code>launch</code> / <code>async</code> và <code>Main</code> / <code>IO</code> / <code>Default</code>.",
    backHtml: "<ul><li><b>launch</b> → trả về <code>Job</code> (không giá trị trả về).</li><li><b>async</b> → trả về <code>Deferred&lt;T&gt;</code>, lấy kết quả qua <code>await()</code>.</li><li><b>Main</b>: cập nhật UI · <b>IO</b>: mạng, file, DB · <b>Default</b>: tính toán nặng CPU.</li></ul>"
  },
  {
    id: "it4785_fc_30", chapter: 9, category: "Permissions",
    frontTitle: "Normal vs Dangerous Permissions",
    frontBody: "Quyền nào phải xin người dùng lúc chạy (Runtime)? Từ phiên bản Android nào?",
    backHtml: "Từ <b>Android 6.0 (API 23)</b>, các quyền <b>Dangerous</b> (vị trí GPS, Camera, Danh bạ, Bộ nhớ ngoài, Thông báo từ Android 13) phải vừa khai báo trong <code>AndroidManifest.xml</code> vừa xin runtime.<br>Quyền <b>Normal</b> (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>) tự cấp khi cài đặt."
  },
  // Ch 10
  {
    id: "it4785_fc_31", chapter: 10, category: "Storage",
    frontTitle: "4 cơ chế lưu trữ bền vững trên Android",
    frontBody: "Phân biệt SharedPreferences/DataStore, Internal, External và SQLite/Room.",
    backHtml: "<ul><li><b>SharedPreferences / DataStore</b>: Cài đặt nhỏ dạng key-value.</li><li><b>Internal Storage</b>: File riêng tư của app, không cần quyền, xóa khi gỡ app (<code>openFileInput/Output</code>).</li><li><b>External Storage</b>: File dùng chung, tồn tại khi gỡ app, cần quyền runtime từ Android 6.0.</li><li><b>SQLite / Room</b>: CSDL quan hệ tích hợp sẵn cho dữ liệu có cấu trúc lớn.</li></ul>"
  },
  {
    id: "it4785_fc_32", chapter: 10, category: "Room",
    frontTitle: "3 Annotation cốt lõi của Room",
    frontBody: "Vai trò của <code>@Entity</code>, <code>@Dao</code>, và <code>@Database</code>?",
    backHtml: "<ul><li><b>@Entity</b>: Ánh xạ Kotlin data class thành một bảng SQLite.</li><li><b>@Dao</b>: Interface định nghĩa <code>@Insert</code>, <code>@Query</code>, <code>@Update</code>, <code>@Delete</code> (trả về <code>Flow</code> tự cập nhật UI).</li><li><b>@Database</b>: Lớp trừu tượng kế thừa <code>RoomDatabase</code>, giữ danh sách entities và cung cấp DAO.</li></ul>"
  }
];
