window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 7,
  title: "Compose Unit 4: Lifecycle, ViewModel, StateFlow & Navigation",
  slide: "Slide Lesson 7 · Đầy đủ",
  pages: "101 slides",
  shortChapter: 8,
  quizChapter: 8,
  summary: "Toàn bộ Unit 4 Jetpack Compose (101 slides): máy trạng thái vòng đời Activity (onCreate, onStart, onResume, onPause, onStop, onRestart, onDestroy), xử lý Home/Back/Dialog/Configuration Change, phân biệt remember và rememberSaveable; kiến trúc ứng dụng khuyến nghị (Separation of concerns, Adaptive layouts, Drive UI from data models, SSOT, UDF, UI/Data/Domain layer); quản lý Screen UI State với ViewModel, MutableStateFlow/StateFlow&lt;UiState&gt;, asStateFlow(), update { it.copy(...) } và collectAsState()/collectAsStateWithLifecycle(); điều hướng đa màn hình với Navigation Compose (enum routes, NavHost, NavController, navigation callbacks, arguments với NavType và Uri.encode, trả kết quả qua savedStateHandle, popBackStack); Implicit Intent (ACTION_DIAL, ACTION_SENDTO, ACTION_VIEW); và Giao diện thích ứng với WindowSizeClass (Compact, Medium, Expanded) cùng NavigationBar/NavigationRail/PermanentDrawer.",
  sections: [
    {
      heading: "7.1. Vòng đời của Activity (Activity Lifecycle)",
      bodyHtml: `<p>Ứng dụng Android lớn có nhiều màn hình và tương tác phức tạp nên cần kiến trúc rõ ràng: đảm bảo trạng thái nhất quán, tách logic khỏi giao diện và dễ kiểm thử. Nền tảng đầu tiên của quản lý trạng thái là hiểu đúng <b>vòng đời (lifecycle) của Activity</b>.</p>
<p>Lifecycle hoạt động như một <b>máy trạng thái (state machine)</b>: Activity chuyển qua nhiều trạng thái (có thể tiến hoặc lùi), hệ thống tự động gọi các phương thức callback tương ứng và mỗi callback có một trách nhiệm riêng.</p>

<h3>Các trạng thái khi Activity xuất hiện và rời màn hình</h3>
<p>Khi xuất hiện: <code>onCreate() → onStart() → onResume()</code>. Khi rời màn hình: <code>onPause() → onStop() → onDestroy()</code>.</p>
<table>
  <thead>
    <tr>
      <th>Trạng thái</th>
      <th>Callback tương ứng</th>
      <th>Ý nghĩa</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>CREATED</b></td>
      <td><code>onCreate()</code></td>
      <td>Khởi tạo một lần cho mỗi Activity instance (thiết lập dependency, gọi <code>setContent()</code>).</td>
    </tr>
    <tr>
      <td><b>STARTED</b></td>
      <td><code>onStart()</code></td>
      <td>Activity đã hiển thị (nhìn thấy) trên màn hình nhưng chưa có focus tương tác.</td>
    </tr>
    <tr>
      <td><b>RESUMED</b></td>
      <td><code>onResume()</code></td>
      <td>Activity ở foreground, có focus và người dùng có thể tương tác trực tiếp.</td>
    </tr>
    <tr>
      <td><b>PAUSED</b></td>
      <td><code>onPause()</code></td>
      <td>Activity bị che một phần (ví dụ bởi Dialog), mất focus, không tương tác được; UI vẫn có thể cập nhật.</td>
    </tr>
    <tr>
      <td><b>STOPPED</b></td>
      <td><code>onStop()</code></td>
      <td>Activity bị che hoàn toàn (không còn hiển thị với người dùng).</td>
    </tr>
    <tr>
      <td><b>DESTROYED</b></td>
      <td><code>onDestroy()</code></td>
      <td>Giải phóng Activity instance khỏi bộ nhớ.</td>
    </tr>
  </tbody>
</table>
<div class="th-note">Quy tắc sống còn: luôn lưu trạng thái cần giữ trong <code>ViewModel</code> hoặc <code>rememberSaveable</code>, không dựa vào biến thường trong Composable.</div>

<h3>Ví dụ quan sát vòng đời Activity trong Compose</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()
    setContent {
        Greeting("Android")
    }
    Log.v("TAG", "onCreate")
}

override fun onStart() { super.onStart(); Log.d("TAG", "onStart") }
override fun onResume() { super.onResume(); Log.d("TAG", "onResume") }
override fun onPause() { Log.d("TAG", "onPause"); super.onPause() }
override fun onStop() { Log.d("TAG", "onStop"); super.onStop() }
override fun onRestart() { super.onRestart(); Log.d("TAG", "onRestart") }
override fun onDestroy() { Log.d("TAG", "onDestroy"); super.onDestroy() }</code></pre></div>
<p>Chú ý thứ tự gọi <code>super</code>: các hàm khởi tạo/mở lại (<code>onCreate</code>, <code>onStart</code>, <code>onResume</code>, <code>onRestart</code>) gọi <code>super</code> trước; các hàm tạm dừng/hủy (<code>onPause</code>, <code>onStop</code>, <code>onDestroy</code>) thực hiện dọn dẹp/ghi log trước rồi mới gọi <code>super</code>.</p>

<h3>Các tình huống chuyển trạng thái quan trọng</h3>
<table>
  <thead>
    <tr>
      <th>Tình huống</th>
      <th>Chuỗi callback</th>
      <th>Đặc điểm cần nhớ</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Khởi động ứng dụng</b></td>
      <td><code>onCreate() → onStart() → onResume()</code></td>
      <td>Tạo instance mới, hiển thị và sẵn sàng tương tác.</td>
    </tr>
    <tr>
      <td><b>Nhấn Home (về nền)</b></td>
      <td><code>onPause() → onStop()</code></td>
      <td>Instance thường vẫn nằm trong bộ nhớ, nhưng <b>không giả định tiến trình luôn tồn tại</b> (hệ điều hành có thể thu hồi).</td>
    </tr>
    <tr>
      <td><b>Quay lại sau Home</b></td>
      <td><code>onRestart() → onStart() → onResume()</code></td>
      <td>Không gọi lại <code>onCreate()</code> nếu instance chưa bị hủy.</td>
    </tr>
    <tr>
      <td><b>Bị che một phần (Dialog)</b></td>
      <td>Thường chỉ <code>onPause()</code></td>
      <td>Activity mất focus nhưng vẫn còn nhìn thấy, UI vẫn có thể tiếp tục cập nhật.</td>
    </tr>
    <tr>
      <td><b>Nhấn Back (thoát ứng dụng)</b></td>
      <td><code>onPause() → onStop() → onDestroy()</code></td>
      <td>Activity bị giải phóng, không quay lại được instance cũ.</td>
    </tr>
    <tr>
      <td><b>Configuration change</b> (xoay màn hình, đổi ngôn ngữ)</td>
      <td>Cũ: <code>onPause() → onStop() → onDestroy()</code><br>Mới: <code>onCreate() → onStart() → onResume()</code></td>
      <td>Không coi rotation là lỗi; UI phải tự khôi phục trạng thái cần thiết sau khi tái tạo Activity.</td>
    </tr>
  </tbody>
</table>

<h3>Đặt công việc đúng callback</h3>
<ul>
  <li><b><code>onCreate()</code></b>: Khởi tạo UI một lần, thiết lập dependency và gọi <code>setContent()</code>.</li>
  <li><b><code>onStart()</code> / <code>onStop()</code></b>: Bắt đầu / dừng tài nguyên gắn với khả năng hiển thị nhằm bảo toàn pin và CPU.</li>
  <li><b><code>onPause()</code></b>: <b>Không làm việc nặng</b> vì callback này chặn quá trình chuyển tiếp giao diện. Chỉ ghi dữ liệu nhỏ nếu thật sự cần; đẩy tác vụ dài sang tầng phù hợp để ưu tiên phản hồi hệ thống nhanh.</li>
</ul>

<h3>Giới hạn saved instance state và phân loại trạng thái</h3>
<p><code>Bundle</code> của saved instance state có giới hạn kích thước: chỉ lưu dữ liệu tối thiểu để khôi phục giao diện. Dữ liệu nghiệp vụ cần nằm ở data layer và tải lại khi cần.</p>
<table>
  <thead>
    <tr>
      <th>Loại trạng thái</th>
      <th>Ví dụ</th>
      <th>Nơi quản lý phù hợp</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>UI Element State</b></td>
      <td>Nội dung đang nhập, vị trí cuộn, lựa chọn tạm thời</td>
      <td><code>remember</code> / <code>rememberSaveable</code> (dữ liệu nhỏ)</td>
    </tr>
    <tr>
      <td><b>Screen UI State</b></td>
      <td>Dữ liệu hiển thị của màn hình, kết quả nghiệp vụ</td>
      <td><code>ViewModel</code></td>
    </tr>
  </tbody>
</table>

<h3>So sánh biến thường, remember và rememberSaveable</h3>
<ul>
  <li><b>Biến cục bộ thường</b>: Bị đặt lại về giá trị ban đầu sau mỗi lần recomposition.</li>
  <li><b><code>remember</code></b>: Giữ state qua các lần recomposition trong Composition; <b>bị mất</b> khi composable rời Composition hoặc khi Activity bị tái tạo (configuration change).</li>
  <li><b><code>rememberSaveable</code></b>: Lưu các kiểu dữ liệu có thể ghi vào <code>Bundle</code>; <b>khôi phục được sau configuration change</b> (xoay màn hình). Chỉ phù hợp cho UI element state nhỏ, không dùng cho dữ liệu lớn.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun Counting(modifier: Modifier = Modifier) {
    var counter1: Int = 0
    var counter2 by remember { mutableIntStateOf(0) }
    var counter3 by rememberSaveable { mutableIntStateOf(0) }
    Column(Modifier.fillMaxSize().systemBarsPadding()) {
        Text(text = "Counter1: \$counter1", fontSize = 24.sp)
        Text(text = "Counter2: \$counter2", fontSize = 24.sp)
        Text(text = "Counter3: \$counter3", fontSize = 24.sp)
        Button(onClick = {
            counter1++
            counter2++
            counter3++
        }) {
            Text("Click here")
        }
    }
}</code></pre></div>
<p><i>Codelab tham khảo (slide 24):</i> <code>basic-android-kotlin-compose-activity-lifecycle</code>.</p>`
    },
    {
      heading: "7.2. Kiến trúc ứng dụng và Lớp giao diện (UI Layer)",
      bodyHtml: `<p><b>Kiến trúc ứng dụng Android</b> là cách tổ chức các thành phần, dữ liệu và trách nhiệm sao cho phối hợp rõ ràng. Kiến trúc tốt giúp ứng dụng dễ phát triển, bảo trì, kiểm thử, mở rộng và hạn chế lỗi khi xoay màn hình hoặc thay đổi cấu hình.</p>

<h3>5 nguyên tắc kiến trúc quan trọng</h3>
<table>
  <thead>
    <tr>
      <th>Nguyên tắc</th>
      <th>Nội dung cốt lõi</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Separation of concerns</b></td>
      <td>Mỗi thành phần chỉ đảm nhận một nhóm trách nhiệm: <b>Composable</b> (hiển thị UI), <b>ViewModel</b> (quản lý trạng thái UI), <b>Repository</b> (quản lý và cung cấp dữ liệu), <b>Data source</b> (làm việc trực tiếp với nguồn dữ liệu). Không dồn UI, Room, API và nghiệp vụ vào một Activity.</td>
    </tr>
    <tr>
      <td><b>Adaptive layouts</b></td>
      <td>Giao diện tự điều chỉnh theo không gian hiển thị hiện có thay vì giả định luôn là điện thoại dọc (hỗ trợ phone, tablet, foldable, Chromebook, resizable window, ô tô, XR).</td>
    </tr>
    <tr>
      <td><b>Drive UI from data models</b></td>
      <td>UI là kết quả của trạng thái dữ liệu hiện tại. Khi State đổi, UI tự tái tạo; không cập nhật thủ công từng thành phần; dễ khôi phục sau rotation và dễ kiểm thử.</td>
    </tr>
    <tr>
      <td><b>Single Source of Truth (SSOT)</b></td>
      <td>Mỗi loại dữ liệu có <b>một thành phần duy nhất</b> sở hữu và được phép thay đổi nó. Các thành phần khác chỉ quan sát, không giữ bản sao độc lập và phải gửi yêu cầu thay đổi tới SSOT.</td>
    </tr>
    <tr>
      <td><b>Unidirectional Data Flow (UDF)</b></td>
      <td><b>State đi từ trên xuống</b> (nguồn dữ liệu → ViewModel → UI) và <b>Event đi từ dưới lên</b> (UI → ViewModel → nguồn dữ liệu). Tránh vòng lặp cập nhật khó kiểm soát và UI tự ý sửa dữ liệu.</td>
    </tr>
  </tbody>
</table>

<h3>Kiến trúc khuyến nghị gồm 3 tầng</h3>
<ul>
  <li><b>UI layer (Tầng giao diện)</b>: Hiển thị dữ liệu và tiếp nhận thao tác người dùng.</li>
  <li><b>Domain layer (Tầng nghiệp vụ — tùy chọn)</b>: Đơn giản hóa và tái sử dụng các tương tác phức tạp giữa UI layer và Data layer.</li>
  <li><b>Data layer (Tầng dữ liệu)</b>: Cung cấp, lưu trữ và thay đổi dữ liệu của ứng dụng.</li>
</ul>

<h3>Cấu trúc bên trong UI Layer</h3>
<p>Khi dữ liệu đổi (do tương tác người dùng hoặc nguồn dữ liệu ngoài), UI Layer tự động phản ánh trạng thái mới thông qua hai thành phần:</p>
<table>
  <thead>
    <tr>
      <th>Thành phần</th>
      <th>Đại diện</th>
      <th>Vai trò</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>State holders</b></td>
      <td><code>ViewModel</code></td>
      <td>Chứa dữ liệu của màn hình, chuẩn bị và cập nhật UI state, tiếp nhận và xử lý sự kiện nghiệp vụ.</td>
    </tr>
    <tr>
      <td><b>UI elements</b></td>
      <td>Các hàm <code>@Composable</code></td>
      <td>Đọc state để vẽ giao diện lên màn hình và phát callback (event) khi người dùng tương tác.</td>
    </tr>
  </tbody>
</table>
<div class="th-def">Vòng lặp <b>Unidirectional Data Flow</b> trong UI Layer: <b>STATE ↓</b> (ViewModel phát <code>UiState</code> → Composable quan sát và hiển thị) và <b>EVENT ↑</b> (người dùng thao tác → UI gọi event handler → ViewModel cập nhật state mới).</div>`
    },
    {
      heading: "7.3. ViewModel, StateFlow và UiState",
      bodyHtml: `<p><b>ViewModel</b> là lớp quản lý dữ liệu và trạng thái của màn hình, tiếp nhận sự kiện từ UI và xử lý logic. Điểm mạnh then chốt là <b>dữ liệu trong ViewModel được giữ nguyên khi xoay màn hình hoặc thay đổi cấu hình</b>, đồng thời tách logic khỏi Activity và Composable.</p>

<h3>Khai báo thư viện và sử dụng ViewModel cơ bản</h3>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts)</span></div><pre><code>dependencies {
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.11.0")
}</code></pre></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class CounterViewModel : ViewModel() {
    var count by mutableStateOf(0)
        private set

    fun increase() {
        count++
    }
}

@Composable
fun CounterScreen(
    viewModel: CounterViewModel = viewModel()
) {
    Column {
        Text("Giá trị: \${viewModel.count}")
        Button(onClick = viewModel::increase) {
            Text("Tăng")
        }
    }
}</code></pre></div>
<p>Chú ý từ khóa <code>private set</code> giúp đảm bảo chỉ ViewModel mới được sửa giá trị <code>count</code> (giữ đúng SSOT và UDF).</p>

<h3>StateFlow và so sánh với mutableStateOf()</h3>
<p><b><code>StateFlow</code></b> là một luồng dữ liệu (observable state holder flow) <b>luôn chứa một giá trị trạng thái hiện tại</b>. Khi giá trị đổi, mọi collector đang quan sát sẽ nhận được giá trị mới. Phù hợp với ViewModel, Room, API và khi kết hợp nhiều nguồn dữ liệu bất đồng bộ. Trong Compose, ta quan sát bằng <code>collectAsState()</code> hoặc <code>collectAsStateWithLifecycle()</code>.</p>
<table>
  <thead>
    <tr>
      <th>Tiêu chí</th>
      <th><code>mutableStateOf()</code></th>
      <th><code>StateFlow&lt;T&gt;</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Phụ thuộc Compose</b></td>
      <td>Gắn trực tiếp với Compose</td>
      <td>Không phụ thuộc vào Compose (thuần Kotlin Coroutines)</td>
    </tr>
    <tr>
      <td><b>Trường hợp phù hợp</b></td>
      <td>Trạng thái UI đơn giản</td>
      <td>Dữ liệu bất đồng bộ (Room, API, kết hợp nhiều nguồn)</td>
    </tr>
    <tr>
      <td><b>Cách quan sát</b></td>
      <td>Compose tự quan sát trực tiếp</td>
      <td>Cần <code>collectAsState()</code> hoặc <code>collectAsStateWithLifecycle()</code></td>
    </tr>
    <tr>
      <td><b>Biến đổi/kết hợp nguồn</b></td>
      <td>Khó kết hợp nhiều nguồn</td>
      <td>Rất linh hoạt với <code>map</code>, <code>filter</code>, <code>combine</code></td>
    </tr>
  </tbody>
</table>

<h3>Backing property pattern với MutableStateFlow và asStateFlow()</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Trong ViewModel
private val _count = MutableStateFlow(0)
val count = _count.asStateFlow()

fun increase() {
    _count.value++
}

// Trong Composable
val count by viewModel.count.collectAsState()
Column {
    Text("Giá trị: \$count")
    Button(onClick = viewModel::increase) { Text("Tăng") }
}</code></pre></div>
<p>Các toán tử biến đổi dữ liệu trên Flow/StateFlow được nhấn mạnh trên slide:</p>
<ul>
  <li><b><code>map</code></b>: Biến đổi mỗi giá trị thành một giá trị mới.</li>
  <li><b><code>filter</code></b>: Chỉ giữ lại các giá trị thỏa mãn điều kiện.</li>
  <li><b><code>combine</code></b>: Kết hợp giá trị mới nhất của nhiều Flow.</li>
</ul>

<h3>Mô hình hóa toàn màn hình với UiState bất biến</h3>
<p><b><code>UiState</code></b> là một <code>data class</code> bất biến gom toàn bộ trạng thái cần thiết để vẽ một màn hình tại một thời điểm (tránh khai báo nhiều biến rời rạc, dễ cập nhật, dễ kiểm thử).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>data class TodoUiState(
    val todos: List&lt;Todo&gt; = emptyList(),
    val newTitle: String = "",
    val isLoading: Boolean = false,
    val errorMessage: String? = null
)

class TodoViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(TodoUiState())
    val uiState = _uiState.asStateFlow()

    fun updateTitle(title: String) {
        _uiState.update {
            it.copy(newTitle = title)
        }
    }
}

@Composable
fun TodoScreen(viewModel: TodoViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()
    TextField(
        value = uiState.newTitle,
        onValueChange = viewModel::updateTitle
    )
    if (uiState.isLoading) {
        CircularProgressIndicator()
    }
}</code></pre></div>
<div class="th-note">Cập nhật state an toàn bằng <b><code>_uiState.update { it.copy(...) }</code></b>: đọc state hiện tại, tạo bản sao bất biến với trường thay đổi và gán lại một cách nguyên tử (atomically), tránh race condition khi nhiều coroutine cùng cập nhật.</div>
<p><i>Codelabs tham khảo (slide 52):</i> <code>basic-android-kotlin-compose-viewmodel-and-state</code>, <code>basic-android-kotlin-compose-practice-viewmodel</code>.</p>`
    },
    {
      heading: "7.4. Navigation Compose: Routes, NavHost, Arguments và Back Stack",
      bodyHtml: `<p>Kiến trúc hiện đại với Jetpack Compose theo mô hình <b>Single Activity</b>: mỗi màn hình là một hàm <code>@Composable</code>. Thư viện Navigation Compose quản lý nhất quán việc di chuyển, lịch sử màn hình (back stack), truyền tham số, deep link, hiệu ứng chuyển cảnh, chia sẻ ViewModel, Bottom Navigation / Drawer và hai thao tác quay lại:</p>
<ul>
  <li><b>Back</b>: Quay lại màn hình trước đó theo lịch sử di chuyển.</li>
  <li><b>Up</b>: Đi lên màn hình cha trong cấu trúc phân cấp ứng dụng.</li>
</ul>

<h3>Các khái niệm và đối tượng cốt lõi</h3>
<table>
  <thead>
    <tr>
      <th>Đối tượng / Khái niệm</th>
      <th>Vai trò</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b><code>NavController</code></b></td>
      <td>Điều khiển di chuyển giữa các màn hình; khởi tạo bằng <code>rememberNavController()</code>.</td>
    </tr>
    <tr>
      <td><b><code>NavGraph</code></b></td>
      <td>Mô tả tập các màn hình và mối quan hệ điều hướng giữa chúng.</td>
    </tr>
    <tr>
      <td><b><code>NavHost</code></b></td>
      <td>Composable đóng vai trò vùng chứa hiển thị màn hình tương ứng với route hiện tại.</td>
    </tr>
    <tr>
      <td><b><code>Route</code></b></td>
      <td>Chuỗi định danh duy nhất cho một màn hình (tương tự URL web).</td>
    </tr>
    <tr>
      <td><b><code>Destination</code></b></td>
      <td>Màn hình đích — một hàm <code>@Composable</code> được ánh xạ qua <code>composable(route)</code>.</td>
    </tr>
    <tr>
      <td><b><code>NavBackStackEntry</code></b></td>
      <td>Một phần tử trong Back Stack, chứa tham số truyền vào và <code>savedStateHandle</code> của destination đó.</td>
    </tr>
  </tbody>
</table>

<h3>Khai báo thư viện và định nghĩa route bằng Enum</h3>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts)</span></div><pre><code>dependencies {
    val navVersion = "2.9.8"
    implementation("androidx.navigation:navigation-compose:\$navVersion")
}</code></pre></div>
<div class="th-note">Ghi chú slide gốc: Slide 58 có lỗi dấu ngoặc kép cong ở cuối chuỗi phiên bản 2.9.8 — khi dán vào Gradle phải dùng dấu ngoặc kép thẳng <code>"2.9.8"</code>.</div>
<p>Dùng <code>enum class</code> cho tập route cố định và lấy thuộc tính <code>.name</code> để tránh lỗi chính tả chuỗi:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>enum class CupcakeScreen {
    Start,
    Flavor,
    Pickup,
    Summary
}

val navController = rememberNavController()
NavHost(
    navController = navController,
    startDestination = CupcakeScreen.Start.name,
    modifier = Modifier.padding(innerPadding)
) {
    composable(CupcakeScreen.Start.name) { /* StartOrderScreen(...) */ }
    composable(CupcakeScreen.Flavor.name) { /* SelectOptionScreen(...) */ }
    composable(CupcakeScreen.Pickup.name) { /* SelectOptionScreen(...) */ }
    composable(CupcakeScreen.Summary.name) { /* OrderSummaryScreen(...) */ }
}</code></pre></div>

<h3>Hoist navigation callbacks — không truyền NavController xuống screen con</h3>
<p>Dù truyền <code>navController</code> thẳng vào Composable con vẫn chạy được, đó là cách <b>không tối ưu</b> vì làm logic điều hướng phân tán, khó test và khó thích ứng nhiều kích thước màn hình. Cách đúng là giữ toàn bộ lệnh <code>navController</code> bên trong <code>NavHost</code> và truyền lambda callback (ví dụ <code>onNext()</code>, <code>onCancel()</code>, <code>onNextButtonClicked</code>) vào màn hình con:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun StartOrderScreen(
    quantityOptions: List&lt;Pair&lt;Int, Int&gt;&gt;,
    onNextButtonClicked: (Int) -&gt; Unit,
    modifier: Modifier = Modifier
) { /* ... */ }

composable(CupcakeScreen.Start.name) {
    StartOrderScreen(
        DataSource.quantityOptions,
        onNextButtonClicked = {
            viewModel.setQuantity(it)
            navController.navigate(CupcakeScreen.Flavor.name)
        },
        Modifier
            .fillMaxSize()
            .padding(dimensionResource(R.dimen.padding_medium))
    )
}</code></pre></div>
<p>Lưu ý nhỏ: trên slide 66 chữ ký ví dụ ghi <code>onNextButtonClicked: () -&gt; Unit</code>, còn slide 67 dùng tham số <code>it</code> khi gọi <code>viewModel.setQuantity(it)</code> nên thực tế kiểu callback là <code>(Int) -&gt; Unit</code>.</p>

<h3>Truyền tham số đến màn hình sau (Path và Query arguments)</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>composable(
    route = "detail/{productId}?name={name}",
    arguments = listOf(
        navArgument("productId") {
            type = NavType.IntType
        },
        navArgument("name") {
            type = NavType.StringType
            defaultValue = ""
        }
    )
) { backStackEntry -&gt;
    val productId = backStackEntry.arguments?.getInt("productId") ?: 0
    val productName = backStackEntry.arguments?.getString("name").orEmpty()
    // ...
}

// Khi điều hướng (nhớ encode chuỗi có dấu cách / ký tự đặc biệt!)
navController.navigate("detail/\$id?name=\${Uri.encode(name)}")</code></pre></div>

<h3>Trả kết quả về màn hình trước bằng savedStateHandle</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>composable("home") { backStackEntry -&gt;
    val selectedName by backStackEntry
        .savedStateHandle
        .getStateFlow&lt;String?&gt;(
            key = "selected_name",
            initialValue = null
        )
        .collectAsStateWithLifecycle()

    HomeScreen(
        selectedName = selectedName,
        onOpenSelection = { navController.navigate("selection") },
        onResultHandled = {
            backStackEntry.savedStateHandle.remove&lt;String&gt;("selected_name")
        }
    )
}

composable("selection") {
    SelectionScreen(
        onSelect = { name -&gt;
            // Gửi kết quả về màn hình trước
            navController.previousBackStackEntry
                ?.savedStateHandle
                ?.set("selected_name", name)
            // Quay lại màn hình trước
            navController.popBackStack()
        }
    )
}</code></pre></div>
<p>Quan trọng: gọi <code>remove&lt;String&gt;("selected_name")</code> sau khi xử lý kết quả để tránh kích hoạt lại sự kiện cũ khi màn hình recomposition hoặc quay lại.</p>

<h3>Quản lý Back Stack với popBackStack()</h3>
<ul>
  <li><b><code>navController.popBackStack()</code></b>: Pop màn hình hiện tại và quay lại màn hình liền trước trong back stack.</li>
  <li><b><code>navController.popBackStack(route: String, inclusive: Boolean, saveState: Boolean)</code></b>: Quay lại một màn hình bất kỳ đang tồn tại trong back stack:
    <ul>
      <li><code>route</code>: màn hình đích cần quay lại (phải có mặt trong back stack).</li>
      <li><code>inclusive</code>: <code>true</code> thì xóa luôn cả destination <code>route</code> khỏi back stack; <code>false</code> thì giữ lại <code>route</code> làm đỉnh stack.</li>
      <li><code>saveState</code>: có lưu trạng thái của các destination bị pop để khôi phục sau này hay không.</li>
    </ul>
  </li>
</ul>
<p><i>Codelabs tham khảo (slide 73):</i> <code>basic-android-kotlin-compose-navigation</code>, <code>basic-android-kotlin-compose-practice-navigation</code>.</p>`
    },
    {
      heading: "7.5. Di chuyển sang ứng dụng khác với Implicit Intent",
      bodyHtml: `<p><b>Intent</b> là đối tượng thông điệp mô tả hành động mà ứng dụng muốn thực hiện (mở Activity, khởi động Service hoặc gửi Broadcast). Có hai loại Intent:</p>
<ul>
  <li><b>Explicit Intent</b>: Chỉ rõ chính xác lớp Activity/component đích (thường dùng nội bộ trong cùng ứng dụng — ngoài phạm vi khóa học Compose single-activity này).</li>
  <li><b>Implicit Intent</b>: Chỉ mô tả <b>hành động (action)</b> và <b>dữ liệu (data)</b>, không chỉ rõ ứng dụng đích. Hệ thống Android tự đối sánh với <code>intent-filter</code> của các ứng dụng đã cài để mở đích (hoặc hiển thị hộp chọn nếu có nhiều ứng dụng phù hợp).</li>
</ul>

<h3>Quy trình 4 bước của Implicit Intent</h3>
<ol>
  <li><b>Tạo Intent</b> — khai báo action, data và extras (nếu cần).</li>
  <li><b>Gửi yêu cầu</b> — gọi <code>context.startActivity(intent)</code>.</li>
  <li><b>Android đối sánh</b> — so sánh Intent với <code>intent-filter</code> của các ứng dụng đã cài.</li>
  <li><b>Mở đích</b> — mở ứng dụng phù hợp hoặc hiện bộ chọn (chooser).</li>
</ol>

<h3>Các thành phần quan trọng của Intent</h3>
<table>
  <thead>
    <tr>
      <th>Thành phần</th>
      <th>Vai trò / Ví dụ</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Action</b></td>
      <td>Hành động cần thực hiện: <code>ACTION_VIEW</code>, <code>ACTION_DIAL</code>, <code>ACTION_SENDTO</code>.</td>
    </tr>
    <tr>
      <td><b>Data</b></td>
      <td>URI mô tả dữ liệu kèm scheme: <code>tel:</code>, <code>smsto:</code>, <code>https:</code>, <code>geo:</code>.</td>
    </tr>
    <tr>
      <td><b>Category</b></td>
      <td>Thông tin bổ sung về loại component được phép xử lý.</td>
    </tr>
    <tr>
      <td><b>Extras</b></td>
      <td>Dữ liệu đính kèm dạng key-value (ví dụ <code>"sms_body"</code>).</td>
    </tr>
    <tr>
      <td><b>Flags</b></td>
      <td>Điều chỉnh cách Android khởi chạy hoặc quản lý Activity.</td>
    </tr>
  </tbody>
</table>

<h3>4 ví dụ chuẩn trong Jetpack Compose</h3>
<p>Trong Compose, lấy <code>Context</code> hiện tại bằng <code>val context = LocalContext.current</code> và chuyển chuỗi sang <code>Uri</code> bằng <code>.toUri()</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val context = LocalContext.current

// 1. Mở ứng dụng gọi điện (không tự động gọi)
val dialIntent = Intent(Intent.ACTION_DIAL, "tel:0987654321".toUri())
context.startActivity(dialIntent)

// 2. Soạn tin nhắn SMS
val smsIntent = Intent(Intent.ACTION_SENDTO, "smsto:0987654321".toUri())
smsIntent.putExtra("sms_body", "Hello!")
context.startActivity(smsIntent)

// 3. Mở trang web
val webIntent = Intent(Intent.ACTION_VIEW, "https://hust.edu.vn".toUri())
context.startActivity(webIntent)

// 4. Mở bản đồ (luôn Uri.encode tên địa điểm!)
val place = Uri.encode("Hanoi University of Science and Technology")
val geoUri = "geo:0,0?q=\$place".toUri()
val mapIntent = Intent(Intent.ACTION_VIEW, geoUri)
context.startActivity(mapIntent)</code></pre></div>`
    },
    {
      heading: "7.6. Giao diện thích ứng (Adaptive UI) và Window Size Classes",
      bodyHtml: `<p>Hệ sinh thái Android rất đa dạng: điện thoại, máy tính bảng, thiết bị gập (foldable), Chromebook, desktop resizable window, đồng hồ, TV và ô tô. Do đó ứng dụng phải <b>tận dụng không gian thay vì kéo giãn layout điện thoại</b>.</p>

<h3>Phân biệt Responsive và Adaptive, và vì sao đo theo cửa sổ</h3>
<ul>
  <li><b>Responsive</b>: Co giãn kích thước thành phần, reflow theo không gian nhưng giữ nguyên cấu trúc.</li>
  <li><b>Adaptive</b>: Thay đổi cấu trúc/pattern giao diện (thêm pane, đổi kiểu navigation) tối ưu theo window size class.</li>
  <li><b>Đo theo kích thước cửa sổ (Window), không suy từ loại thiết bị</b>: Một tablet có thể đang chạy chia đôi màn hình (split-screen) hẹp như điện thoại, còn thiết bị gập liên tục đổi tư thế mở/gập. Do đó quyết định layout phải dựa trên breakpoint <code>width</code> / <code>height</code> hiện có và phản ứng động khi resize.</li>
</ul>

<h3>3 lớp Window Size Classes (Compact, Medium, Expanded)</h3>
<p>Phân loại dựa trên <b>breakpoint</b> cho cả chiều rộng (<code>widthSizeClass</code>) và chiều cao (<code>heightSizeClass</code>):</p>
<table>
  <thead>
    <tr>
      <th>WindowWidthSizeClass</th>
      <th>Đặc trưng không gian</th>
      <th>Pattern nội dung</th>
      <th>Pattern Navigation thích ứng</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Compact</b> (<code>&lt; 600dp</code>)</td>
      <td>Chiều rộng hạn chế (thường là điện thoại dọc)</td>
      <td>1 pane nội dung; điều hướng tới màn hình detail riêng</td>
      <td><b>Bottom Navigation Bar</b> (<code>NavigationBar</code>) phía dưới — dễ chạm một tay, không chiếm chiều ngang</td>
    </tr>
    <tr>
      <td><b>Medium</b> (<code>600–839dp</code>)</td>
      <td>Không gian trung gian (điện thoại ngang, tablet nhỏ)</td>
      <td>Pane rộng hơn; cân nhắc bố cục list–detail</td>
      <td><b>Navigation Rail</b> (<code>NavigationRail</code>) cạnh dọc — giải phóng chiều cao cho nội dung</td>
    </tr>
    <tr>
      <td><b>Expanded</b> (<code>&ge; 840dp</code>)</td>
      <td>Không gian ngang lớn (tablet/desktop window rộng)</td>
      <td>Hiển thị list và detail <b>đồng thời</b> (giảm chuyển màn hình)</td>
      <td><b>Permanent Drawer</b> (hoặc Rail) — hiển thị thường trực, đủ chỗ cho label rõ ràng, không che nội dung</td>
    </tr>
  </tbody>
</table>

<h3>Cài đặt Window Size Class ở cấp ứng dụng (App Level)</h3>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts)</span></div><pre><code>implementation("androidx.compose.material3:material3-window-size-class")</code></pre></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Trong MainActivity.onCreate() -&gt; setContent { ... }
val windowSize = calculateWindowSizeClass(this)
val windowWidthSize = windowSize.widthSizeClass
ReplyApp(windowSize = windowWidthSize)

// Trong App Composable
@Composable
fun ReplyApp(windowSize: WindowWidthSizeClass) {
    when (windowSize) {
        WindowWidthSizeClass.Compact -&gt; {
            // NavigationBar + single pane
        }
        WindowWidthSizeClass.Medium -&gt; {
            // NavigationRail
        }
        WindowWidthSizeClass.Expanded -&gt; {
            // PermanentNavigationDrawer + list-detail
        }
        else -&gt; {
            // Fallback an toàn
        }
    }
}</code></pre></div>
<p><i>Codelabs tham khảo (slide 100):</i> <code>basic-android-kotlin-compose-adaptive-navigation-for-large-screens</code>, <code>basic-android-kotlin-compose-adaptive-content-for-large-screens</code>, <code>basic-android-kotlin-compose-my-city</code>.</p>`
    }
  ],
  examTraps: [
    "Khi Activity quay lại sau khi nhấn Home (từ STOPPED), chuỗi callback là onRestart() → onStart() → onResume() — KHÔNG gọi lại onCreate() trừ khi hệ điều hành đã hủy tiến trình.",
    "Nhấn Home chỉ gọi onPause() → onStop() (instance thường còn trong bộ nhớ nhưng OS vẫn có thể thu hồi); nhấn Back thoát app gọi onPause() → onStop() → onDestroy() (giải phóng instance). Khi bị Dialog che một phần, thường chỉ onPause() được gọi.",
    "Xoay màn hình (configuration change) hủy và tạo lại Activity theo đúng thứ tự: cũ Pause → Stop → Destroy, mới Create → Start → Resume. Biến cục bộ mất mỗi recomposition, remember mất khi tái tạo Activity, rememberSaveable khôi phục được kiểu dữ liệu ghi vào Bundle nhưng chỉ dùng cho state nhỏ, còn Screen UI State phải đặt trong ViewModel.",
    "Không bao giờ thực hiện tác vụ nặng trong onPause() vì nó chặn chuyển tiếp giao diện. Không lưu dữ liệu lớn trong Bundle saved instance state.",
    "Với StateFlow trong ViewModel, phải đóng gói MutableStateFlow thành private val _uiState và expose val uiState = _uiState.asStateFlow(), cập nhật bất biến nguyên tử qua _uiState.update { it.copy(...) }. Trong Compose cần collectAsState() hoặc collectAsStateWithLifecycle() để quan sát.",
    "Không truyền NavController xuống các screen composable con: hãy hoist navigation callback (onNext, onCancel...) và giữ mọi lời gọi navigate()/popBackStack() bên trong NavHost. Khi truyền chuỗi trong route hoặc geo URI, phải dùng Uri.encode(...).",
    "Trong popBackStack(route, inclusive, saveState): inclusive = true sẽ xóa luôn cả màn hình route khỏi back stack; inclusive = false sẽ dừng lại và giữ route ở đỉnh stack. Khi trả kết quả qua savedStateHandle, phải gọi remove&lt;T&gt;(key) sau khi xử lý xong để tránh dùng lại dữ liệu cũ.",
    "Adaptive UI phải quyết định layout dựa trên WindowWidthSizeClass của CỬA SỔ hiện tại (Compact → NavigationBar, Medium → NavigationRail, Expanded → PermanentDrawer + list-detail), KHÔNG suy đoán từ loại thiết bị (vì tablet có thể chạy split-screen và foldable có thể đổi tư thế)."
  ]
});
