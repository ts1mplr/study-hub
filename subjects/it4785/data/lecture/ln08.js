window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 8,
  title: "Compose Unit 5: Coroutines, Retrofit, DI & Coil",
  slide: "Slide Lesson 8 · Đầy đủ",
  pages: "66 slides",
  shortChapter: 9,
  quizChapter: 9,
  summary: "Toàn bộ Unit 5 Jetpack Compose (66 slides): lập trình bất đồng bộ với Kotlin Coroutines (suspend, launch/Job, runBlocking, async/Deferred/await, join/cancel/withTimeout/NonCancellable, CoroutineContext, Dispatchers, withContext, CoroutineScope, lifecycleScope, viewModelScope, rememberCoroutineScope và LaunchedEffect); nền tảng HTTP/REST; gọi Web API với Retrofit 3.0.0 + OkHttp + Moshi/KSP (và ghi chú ngắn về Kotlinx Serialization ở codelab Google); quyền INTERNET/ACCESS_NETWORK_STATE; xử lý loading/error/data trong PostViewModel; tầng dữ liệu với Repository pattern, Constructor Dependency Injection, AppContainer, PostApplication và ViewModelProvider.Factory; cùng tải và hiển thị ảnh từ Internet bằng Coil (AsyncImage, ImageRequest).",
  sections: [
    {
      heading: "8.1. Lập trình bất đồng bộ và nền tảng Kotlin Coroutines",
      bodyHtml: `<p>Trong ứng dụng di động, gọi mạng hoặc truy xuất CSDL đồng bộ trên main thread sẽ làm đứng giao diện (UI). Slide hệ thống hóa các hướng tiếp cận bất đồng bộ trong Android:</p>
<ul>
  <li><b>Thread + Handler/Looper</b>: Cấp thấp, phải tự quản lý đồng bộ dữ liệu và vòng đời.</li>
  <li><b>ExecutorService</b>: Chạy song song theo thread pool (thường gặp trong dự án cũ).</li>
  <li><b>Kotlin Coroutines + Flow</b>: Cách tiếp cận hiện đại với <code>suspend</code>, <code>Dispatcher</code>, <code>viewModelScope</code> và <code>lifecycleScope</code>.</li>
  <li><b>WorkManager</b>: Cho công việc nền cần đảm bảo chạy, có ràng buộc mạng/sạc và tồn tại ngay cả sau khi ứng dụng đóng.</li>
</ul>
<p><b>Nguyên tắc triển khai bắt buộc</b>: hủy tác vụ đúng vòng đời, xử lý lỗi/timeout và luôn chuyển về Main thread trước khi cập nhật UI.</p>

<h3>Coroutines và hàm suspend</h3>
<p><b>Coroutines</b> là cơ chế bất đồng bộ nhẹ hơn Thread, tốn ít bộ nhớ hơn, cho phép viết code theo phong cách tuần tự nhưng <b>không chặn luồng UI</b>, và chuyển ngữ cảnh (nền ↔ giao diện) rất linh hoạt. Dùng cho kết nối Internet và CSDL (Room).</p>
<div class="code-block"><div class="code-head"><span>Kotlin (ví dụ đầu tiên với suspend)</span></div><pre><code>import kotlinx.coroutines.*

fun main() = runBlocking {
    launch { doWorld() }
    println("Hello")
}

suspend fun doWorld() {
    delay(5000L)
    println("World")
}
// Kết quả: "Hello" in ngay, "World" xuất hiện sau 5 giây.</code></pre></div>
<table>
  <thead>
    <tr>
      <th>Cơ chế</th>
      <th>Hành vi</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Hàm blocking</b></td>
      <td>Dừng hẳn luồng (thread) cho đến khi hàm kết thúc; các tác vụ khác trên luồng đó phải chờ.</td>
    </tr>
    <tr>
      <td><b>Hàm <code>suspend</code></b></td>
      <td>Chỉ <b>tạm dừng coroutine</b> nếu chưa có kết quả mà <b>không dừng thread</b>, nhường thread cho coroutine khác chạy. Chỉ được gọi bên trong coroutine hoặc hàm <code>suspend</code> khác.</td>
    </tr>
    <tr>
      <td><b><code>delay(ms)</code></b></td>
      <td>Hàm <code>suspend</code> tạm dừng coroutine một khoảng thời gian mà không block thread.</td>
    </tr>
  </tbody>
</table>
<div class="th-note">Ghi chú phiên bản trên slide 8: Slide minh họa Gradle cũ bằng Groovy với <code>kotlinx-coroutines-core-jvm:1.5.0</code>, <code>core:1.2.1</code>, <code>android:1.1.1</code>. Các dự án Android hiện đại dùng Kotlin DSL (<code>build.gradle.kts</code>) và các bản coroutines mới hơn tương thích Kotlin/AGP.</div>`
    },
    {
      heading: "8.2. Coroutine Builders: launch, runBlocking và async",
      bodyHtml: `<p>Kotlin cung cấp 3 hàm khởi tạo (builder) chính:</p>
<table>
  <thead>
    <tr>
      <th>Builder</th>
      <th>Kiểu trả về</th>
      <th>Block thread?</th>
      <th>Mục đích sử dụng</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b><code>launch()</code></b></td>
      <td><code>Job</code></td>
      <td>Không</td>
      <td>Chạy công việc đồng thời mà không cần trả về giá trị kết quả (fire-and-forget có quản lý vòng đời).</td>
    </tr>
    <tr>
      <td><b><code>runBlocking()</code></b></td>
      <td><code>T</code></td>
      <td><b>Có</b></td>
      <td>Cầu nối giữa mã blocking và mã suspending; đợi toàn bộ coroutine bên trong xong mới trả về. Chủ yếu dùng trong <code>main()</code> / unit test, tránh gọi trên UI thread.</td>
    </tr>
    <tr>
      <td><b><code>async()</code></b></td>
      <td><code>Deferred&lt;T&gt;</code> (con của <code>Job</code>)</td>
      <td>Không</td>
      <td>Chạy công việc song song và <b>có trả về kết quả</b> qua <code>await()</code>.</td>
    </tr>
  </tbody>
</table>

<h3>Ví dụ launch() và lifecycleScope</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>launch {
    delay(2000L)
    println("Third message!")
}
launch {
    delay(1000L)
    println("Second message!")
}
println("First message!")
// Thứ tự in: First -&gt; Second (sau 1s) -&gt; Third (sau 2s)

// Trên Android: chỉ định Dispatcher rõ ràng
val job1 = lifecycleScope.launch(Dispatchers.IO) {
    // Thực hiện kết nối Internet / CSDL
}
val job2 = lifecycleScope.launch(Dispatchers.Main) {
    // Cập nhật giao diện
}</code></pre></div>

<h3>Ví dụ runBlocking()</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun main() {
    runBlocking {
        delay(2000L)
        println("First message!")
    }
    println("Second message!")
}
// First message! in sau 2 giây, Second message! in sau cùng (vì thread bị block).</code></pre></div>

<h3>Ví dụ async() và await() chạy song song</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>runBlocking {
    val value1: Deferred&lt;Int&gt; = async {
        println("Compute value 1")
        delay(3000L)
        println("Return value 1")
        return@async Random.nextInt(10, 100)
    }
    val value2: Deferred&lt;Int&gt; = async {
        println("Compute value 2")
        delay(1000L)
        println("Return value 2")
        return@async Random.nextInt(10, 100)
    }
    println("Value 1: \${value1.await()}")
    println("Value 2: \${value2.await()}")
}
/* Kết quả:
Compute value 1
Compute value 2
Return value 2   (xong sau 1s)
Return value 1   (xong sau 3s)
Value 1: 57      (in trước vì gọi value1.await() trước)
Value 2: 84
*/</code></pre></div>

<h3>Chờ, hủy và giới hạn thời gian coroutine</h3>
<ul>
  <li><b><code>job.join()</code></b>: Tạm dừng coroutine hiện tại cho đến khi <code>job</code> hoàn thành.</li>
  <li><b><code>cancel()</code></b>: Gọi trên <code>Job</code>, <code>CoroutineScope</code> hoặc <code>CoroutineContext</code> (có thể truyền <code>CancellationException</code> hoặc message/cause). <b>Lưu ý quan trọng</b>: <code>cancel()</code> <b>không hủy được</b> coroutine đang chạy với ngữ cảnh <code>NonCancellable</code>.</li>
  <li><b><code>withTimeout(timeMillis)</code></b>: Giới hạn thời gian chạy coroutine (tính bằng ms); nếu quá hạn sẽ ném <code>TimeoutCancellationException</code>.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// join()
val job1 = launch { repeat(10) { delay(1000L); println("Job1: \${it + 1}") } }
val job2 = launch {
    println("Waiting for job1 complete...")
    job1.join()
    repeat(10) { delay(1000L); println("Job2: \${it + 1}") }
}

// cancel() sau 5 giây -&gt; job1 chỉ đếm đến 4 rồi dừng
val cancelJob = launch {
    delay(5000L)
    job1.cancel()
}

// withTimeout(5000L) với mỗi bước 800ms -&gt; in đến Counting: 6 rồi ném TimeoutCancellationException
withTimeout(5000L) {
    repeat(10) {
        delay(800L)
        println("Counting: \${it + 1}")
    }
}</code></pre></div>`
    },
    {
      heading: "8.3. CoroutineContext, Dispatchers, CoroutineScope và Compose Effects",
      bodyHtml: `<p>Mọi coroutine chạy trong một <b><code>CoroutineContext</code></b> với 2 thành phần chính: <b><code>Job</code></b> (nắm thông tin lifecycle của coroutine) và <b><code>Dispatcher</code></b> (quyết định thread thực thi).</p>
<table>
  <thead>
    <tr>
      <th>Dispatcher</th>
      <th>Luồng thực thi và mục đích</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b><code>Dispatchers.Main</code></b></td>
      <td>Main / UI thread — cập nhật giao diện Compose.</td>
    </tr>
    <tr>
      <td><b><code>Dispatchers.IO</code></b></td>
      <td>Background thread pool tối ưu cho tác vụ I/O (mạng, HTTP, đọc/ghi file, Room DB).</td>
    </tr>
    <tr>
      <td><b><code>Dispatchers.Default</code></b></td>
      <td>Background thread pool tối ưu cho tính toán nặng CPU (sắp xếp, parse lớn, xử lý ảnh). <i>(Errata slide 28: ghi nhầm <code>Dispatchers.Defaults</code>; đúng phải là <code>Dispatchers.Default</code> như slide 29.)</i></td>
    </tr>
    <tr>
      <td><b><code>newSingleThreadContext("name")</code></b></td>
      <td>Tạo một thread riêng mới có tên chỉ định (tốn tài nguyên, hạn chế lạm dụng).</td>
    </tr>
  </tbody>
</table>

<h3>Chuyển đổi ngữ cảnh bằng withContext()</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>runBlocking {
    println("Started in \${Thread.currentThread().name}")
    withContext(Dispatchers.IO) {
        println("Changed to \${Thread.currentThread().name}")
    }
    println("Back to \${Thread.currentThread().name}")
}
// Output: Started in main -&gt; Changed to DefaultDispatcher-worker-1 -&gt; Back to main</code></pre></div>

<h3>Các loại CoroutineScope</h3>
<p><code>CoroutineScope</code> gắn coroutine vào vòng đời của đối tượng chủ quản: khi chủ quản kết thúc, toàn bộ coroutine bên trong scope tự động bị hủy.</p>
<ul>
  <li><b><code>CoroutineScope(context)</code></b>: Interface cơ bản, tự tạo scope với context tùy chọn (tự gọi <code>scope.cancel()</code> khi xong).</li>
  <li><b><code>GlobalScope</code></b>: Tồn tại suốt vòng đời ứng dụng (dễ rò rỉ tài nguyên nếu không cẩn thận).</li>
  <li><b><code>MainScope</code></b>: Tạo scope với context mặc định là Main thread.</li>
  <li><b><code>lifecycleScope</code></b>: Gắn với vòng đời của <code>LifecycleOwner</code> (ví dụ Activity).</li>
  <li><b><code>viewModelScope</code></b>: Gắn với vòng đời của <code>ViewModel</code> — chuẩn cho gọi API / Room trong MVVM.</li>
</ul>

<h3>Sử dụng Coroutines trong Jetpack Compose</h3>
<p>Có 2 tình huống chính (đều gắn với vòng đời composition/Activity):</p>
<table>
  <thead>
    <tr>
      <th>Tình huống</th>
      <th>API Compose</th>
      <th>Cơ chế hoạt động</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Khi có sự kiện người dùng</b> (bấm nút, cuộn danh sách...)</td>
      <td><code>rememberCoroutineScope()</code></td>
      <td>Lấy <code>CoroutineScope</code> gắn với vị trí Composable trong composition; gọi <code>scope.launch { ... }</code> bên trong callback <code>onClick</code>.</td>
    </tr>
    <tr>
      <td><b>Khi Composable xuất hiện hoặc state/key thay đổi</b></td>
      <td><code>LaunchedEffect(key)</code></td>
      <td>Tự động chạy coroutine khi vào Composition. Dùng <code>Unit</code> để chỉ chạy 1 lần lúc xuất hiện; truyền <code>link</code> để <b>hủy coroutine cũ và chạy lại</b> mỗi khi <code>link</code> đổi.</td>
    </tr>
  </tbody>
</table>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// 1. Chạy khi bấm nút
val scope = rememberCoroutineScope()
var isProcessing by remember { mutableStateOf(false) }
var message by remember { mutableStateOf("Chưa chạy") }
Button(onClick = {
    scope.launch {
        isProcessing = true
        message = "Đang chạy"
        try {
            delay(5000.milliseconds)
            message = "Hoàn thành"
        } finally {
            isProcessing = false
        }
    }
}) { Text("Click here") }

// 2. Tự chạy một lần khi vào màn hình
LaunchedEffect(Unit) {
    message = "Đang khởi tạo. Vui lòng chờ."
    try {
        delay(5000.milliseconds)
        isProcessing = true
    } finally {
        message = "Nhấn nút để bắt đầu."
        isProcessing = false
    }
}

// 3. Tự chạy lại (và hủy job cũ) khi key thay đổi
LaunchedEffect(link) {
    message = "Downloading"
    isProcessing = true
    try {
        // Download file
        message = "Done"
    } catch (ex: Exception) {
        message = "Failed"
    } finally {
        isProcessing = false
    }
}</code></pre></div>
<p><i>Codelab tham khảo (slide 37):</i> <code>basic-android-kotlin-compose-coroutines-android-studio</code>.</p>`
    },
    {
      heading: "8.4. HTTP, REST API và Thư viện Retrofit (với Moshi và KSP)",
      bodyHtml: `<p><b>HTTP</b> trả lời câu hỏi “gửi như thế nào” (request/response gồm headers như <code>Content-Type</code>, body JSON/form và status code <code>2xx</code>, <code>4xx</code>, <code>5xx</code>). <b>REST</b> trả lời câu hỏi “thiết kế API ra sao”: URL đại diện tài nguyên rõ ràng, <b>stateless</b> (mỗi request tự đủ ngữ cảnh), dùng chuẩn HTTP method và thường trả JSON:</p>
<ul>
  <li><b><code>GET</code></b>: Đọc tài nguyên.</li>
  <li><b><code>POST</code></b>: Tạo tài nguyên mới.</li>
  <li><b><code>PUT</code> / <code>PATCH</code></b>: Cập nhật tài nguyên (toàn phần / một phần).</li>
  <li><b><code>DELETE</code></b>: Xóa tài nguyên.</li>
</ul>

<h3>Vị trí của Retrofit và 4 lợi ích</h3>
<p>Luồng xử lý: <b>Android App → Retrofit Interface → OkHttp (kết nối, cache, timeout, interceptor) → HTTP/JSON → REST API Server</b>. Retrofit mang lại 4 lợi ích: (1) ít mã dư thừa nhờ annotation (<code>@GET</code>, <code>@POST</code>, <code>@Body</code>...), (2) kiểu dữ liệu an toàn (map JSON sang data class), (3) dễ mở rộng theo kiến trúc sạch (API service / repository / UI), và (4) dễ kiểm thử (mock interface hoặc đổi <code>baseUrl</code>).</p>

<h3>Bước 1 và 2: Quyền AndroidManifest.xml và Gradle dependencies</h3>
<div class="code-block"><div class="code-head"><span>XML (AndroidManifest.xml)</span></div><pre><code>&lt;uses-permission android:name="android.permission.INTERNET" /&gt;
&lt;uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" /&gt;</code></pre></div>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts — project)</span></div><pre><code>plugins {
    id("com.google.devtools.ksp") version "2.3.4" apply false
}</code></pre></div>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts — module app)</span></div><pre><code>plugins {
    id("com.google.devtools.ksp")
}

dependencies {
    implementation("com.squareup.retrofit2:retrofit:3.0.0")
    implementation("com.squareup.retrofit2:converter-moshi:3.0.0")
    implementation("com.squareup.moshi:moshi:1.15.2")
    implementation("com.squareup.moshi:moshi-kotlin:1.15.2")
    ksp("com.squareup.moshi:moshi-kotlin-codegen:1.15.2")
}</code></pre></div>
<div class="th-note">Lưu ý phân biệt converter JSON: Slide IT4785 HUST 2026.1 dùng <b>Moshi + KSP</b> (<code>converter-moshi</code>, <code>@JsonClass(generateAdapter = true)</code>). Trong khi đó codelab Mars Photos trên developer.android.com thường dùng <code>kotlinx.serialization</code> (<code>@Serializable</code>) — cả hai đều là converter JSON hiện đại tương thích Retrofit + Coroutines.</div>

<h3>Bước 3, 4 và 5: Data Model, API Service Interface và Retrofit Singleton</h3>
<p>Dùng Web API thử nghiệm <b>JSONPlaceholder</b> (<code>https://jsonplaceholder.typicode.com/</code>) với các endpoint <code>GET /posts</code>, <code>GET /posts/1</code>, <code>GET /posts/1/comments</code>, <code>GET /comments?postId=1</code>, <code>POST /posts</code>, <code>PUT /posts/1</code>, <code>PATCH /posts/1</code>, <code>DELETE /posts/1</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin (Model và Service)</span></div><pre><code>@JsonClass(generateAdapter = true)
data class Post(
    val id: Int,
    val userId: Int,
    val title: String,
    val body: String
)

interface PostService {
    @GET("posts")
    suspend fun getPosts(): List&lt;Post&gt;

    @GET("posts/{postId}")
    suspend fun getPost(@Path("postId") postId: Int): Post

    @POST("posts")
    suspend fun createPost(@Body post: Post): Int

    @PUT("posts/{postId}")
    suspend fun updatePost(@Path("postId") postId: Int, @Body post: Post): Int

    // Lưu ý errata slide 46: gốc thiếu dấu } sau postId -&gt; sửa chuẩn là "posts/{postId}"
    @DELETE("posts/{postId}")
    suspend fun deletePost(@Path("postId") postId: Int): Int
}</code></pre></div>
<div class="th-note">Errata quan trọng trên Slide 46: (1) <code>@DELETE("posts/{postId")</code> bị thiếu dấu ngoặc nhọn đóng <code>}</code>, đúng phải là <code>"posts/{postId}"</code>. (2) Các hàm <code>createPost</code>, <code>updatePost</code>, <code>deletePost</code> trên slide khai báo kiểu trả về <code>Int</code>, nhưng trên thực tế JSONPlaceholder trả về JSON object <code>Post</code> cho <code>POST</code>/<code>PUT</code> và object rỗng <code>{}</code> (nên dùng <code>Response&lt;Unit&gt;</code> hoặc <code>Post</code>) cho <code>DELETE</code> — nếu parse sang <code>Int</code> lúc chạy sẽ gặp lỗi JSON parse!</div>
<div class="code-block"><div class="code-head"><span>Kotlin (Retrofit singleton object)</span></div><pre><code>object PostAPI {
    private val moshi = Moshi.Builder()
        .add(KotlinJsonAdapterFactory())
        .build()

    private val retrofit = Retrofit.Builder()
        .addConverterFactory(MoshiConverterFactory.create(moshi))
        .baseUrl("https://jsonplaceholder.typicode.com/")
        .build()

    val service: PostService by lazy {
        retrofit.create(PostService::class.java)
    }
}</code></pre></div>
<p><i>Lưu ý nhỏ slide 47:</i> Khi đã gắn <code>@JsonClass(generateAdapter = true)</code> với KSP codegen, Moshi dùng adapter sinh sẵn tại compile-time; việc thêm <code>KotlinJsonAdapterFactory()</code> đóng vai trò fallback reflection cho các lớp không gắn annotation.</p>

<h3>Gọi API đúng chuẩn trong ViewModel (thay vì gọi thẳng trong Composable)</h3>
<p>Gọi trực tiếp <code>PostAPI.service.getPosts()</code> trong nút bấm Composable (ví dụ <code>Test1</code> slide 48) vừa thiếu <code>try/catch</code> (dễ crash khi mất mạng), vừa vi phạm tách tầng. Cách chuẩn là quản lý trạng thái tải/lỗi/dữ liệu bằng <code>PostUiState</code> và <code>viewModelScope.launch</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>data class PostUiState(
    val posts: List&lt;Post&gt; = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class PostViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(PostUiState())
    val uiState: StateFlow&lt;PostUiState&gt; = _uiState.asStateFlow()

    fun loadPosts() {
        if (_uiState.value.isLoading) return // tránh gọi trùng khi đang tải
        _uiState.update { it.copy(isLoading = true, error = null) }
        viewModelScope.launch {
            try {
                val posts = PostAPI.service.getPosts()
                _uiState.update {
                    it.copy(posts = posts, isLoading = false, error = null)
                }
            } catch (e: Exception) {
                _uiState.update {
                    it.copy(isLoading = false, error = e.message)
                }
            }
        }
    }
}

@Composable
fun Test2(postViewModel: PostViewModel = viewModel(), modifier: Modifier = Modifier) {
    val uiState by postViewModel.uiState.collectAsState()
    Column(modifier = modifier) {
        Button(onClick = { postViewModel.loadPosts() }) {
            Text("Load data")
        }
        if (uiState.isLoading) CircularProgressIndicator()
        uiState.error?.let { message -&gt; Text(text = message) }
        LazyColumn {
            items(items = uiState.posts) { post -&gt;
                Column {
                    Text(text = post.title, fontWeight = FontWeight.Bold)
                    Text(text = post.body)
                }
            }
        }
    }
}</code></pre></div>
<p><i>Codelab tham khảo (slide 52):</i> <code>basic-android-kotlin-compose-getting-data-internet</code>.</p>`
    },
    {
      heading: "8.5. Data Layer, Repository và Manual Dependency Injection",
      bodyHtml: `<p><b>Data Layer</b> cung cấp dữ liệu cho UI/domain layer và giữ vai trò <b>Single Source of Truth (SSOT)</b> ổn định. Các data sources có thể là REST API, Room database, DataStore, file hoặc cache.</p>
<p><b>Repository</b> là lớp trung gian giữa ViewModel và các data sources:</p>
<ul>
  <li>Ẩn chi tiết nơi lấy dữ liệu (REST API, Room, DataStore, cache).</li>
  <li>Quyết định nguồn dữ liệu phù hợp (đọc cache trước, gọi network khi cần, đồng bộ local/remote).</li>
  <li>Chuyển đổi DTO / Entity thành model dùng chung cho phần còn lại của ứng dụng.</li>
  <li>Giúp code dễ kiểm thử vì ViewModel chỉ phụ thuộc <b>interface</b> repository thay vì implementation cụ thể.</li>
</ul>

<h3>Dependency Injection (DI) bằng tay (Manual DI)</h3>
<p>Chuỗi phụ thuộc điển hình: <code>ViewModel → Repository → ApiService</code>. Thay vì khởi tạo cứng đối tượng phụ thuộc bên trong lớp (gây khó thay bằng fake/mock khi test), ta áp dụng <b>Constructor Injection</b>: khai báo phụ thuộc bên ngoài và truyền vào qua hàm khởi tạo:</p>
<div class="code-block"><div class="code-head"><span>Kotlin (Repository và AppContainer)</span></div><pre><code>interface PostRepository {
    suspend fun getPosts(): List&lt;Post&gt;
}

class NetworkPostRepository : PostRepository {
    override suspend fun getPosts(): List&lt;Post&gt; = PostAPI.service.getPosts()
}
// Khuyến nghị khi test: truyền PostService qua constructor:
// class NetworkPostRepository(private val api: PostService) : PostRepository

class AppContainer {
    val postRepository: PostRepository by lazy {
        NetworkPostRepository()
    }
}

class PostApplication : Application() {
    lateinit var container: AppContainer
    override fun onCreate() {
        super.onCreate()
        container = AppContainer()
    }
}</code></pre></div>
<p>Bắt buộc khai báo lớp <code>Application</code> trong <code>AndroidManifest.xml</code> (nếu quên, <code>this[APPLICATION_KEY] as PostApplication</code> sẽ ném <code>ClassCastException</code> lúc chạy!):</p>
<div class="code-block"><div class="code-head"><span>XML (AndroidManifest.xml)</span></div><pre><code>&lt;application
    android:name=".PostApplication"
    android:allowBackup="true" ...&gt;</code></pre></div>

<h3>Khởi tạo ViewModel có tham số bằng ViewModelProvider.Factory</h3>
<p>Vì <code>PostViewModel</code> nhận tham số <code>postRepository</code> trong constructor nên hàm <code>viewModel()</code> mặc định không tự tạo được. Cần khai báo <code>Factory</code> trong <code>companion object</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class PostViewModel(val postRepository: PostRepository) : ViewModel() {
    // ... loadPosts() gọi postRepository.getPosts() thay vì PostAPI.service.getPosts()

    companion object {
        val Factory: ViewModelProvider.Factory = viewModelFactory {
            initializer {
                val application = (this[APPLICATION_KEY] as PostApplication)
                val postRepository = application.container.postRepository
                PostViewModel(postRepository)
            }
        }
    }
}

// Khởi tạo trong Composable
val postViewModel: PostViewModel = viewModel(factory = PostViewModel.Factory)</code></pre></div>
<p><i>Codelab tham khảo (slide 62):</i> <code>basic-android-kotlin-compose-add-repository</code>.</p>`
    },
    {
      heading: "8.6. Tải và hiển thị ảnh từ Internet với Coil",
      bodyHtml: `<p><b>Coil</b> (Coroutine Image Loader) là thư viện tải ảnh hiện đại dành cho Kotlin và Jetpack Compose, tích hợp trực tiếp qua composable <code>AsyncImage</code>.</p>

<h3>Khai báo thư viện</h3>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts)</span></div><pre><code>implementation("io.coil-kt:coil-compose:2.4.0")</code></pre></div>

<h3>Sử dụng AsyncImage cơ bản và nâng cao với ImageRequest</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Ví dụ đơn giản
AsyncImage(
    model = "https://lebavui.id.vn/walls/wall1.jpg",
    contentDescription = ""
)

// Thêm placeholder, error, hiệu ứng crossfade và cắt ảnh tròn
AsyncImage(
    model = ImageRequest.Builder(LocalContext.current)
        .data("https://lebavui.id.vn/walls/wall1.jpg")
        .placeholder(R.drawable.ic_placeholder)
        .error(R.drawable.ic_error)
        .crossfade(true)
        .build(),
    contentDescription = "",
    contentScale = ContentScale.Crop,
    modifier = Modifier.clip(CircleShape)
)</code></pre></div>
<ul>
  <li><b><code>placeholder(...)</code></b>: Ảnh hiển thị tạm trong lúc đang tải.</li>
  <li><b><code>error(...)</code></b>: Ảnh hiển thị khi tải thất bại.</li>
  <li><b><code>crossfade(true)</code></b>: Hiệu ứng mờ dần chuyển tiếp mượt khi ảnh tải xong.</li>
  <li><b><code>contentScale = ContentScale.Crop</code></b>: Phóng vừa khung và cắt phần thừa để giữ tỷ lệ ảnh.</li>
</ul>
<p><i>Codelabs tham khảo (slide 66):</i> <code>basic-android-kotlin-compose-load-images</code>, <code>basic-android-kotlin-compose-practice-amphibians-app</code>, <code>basic-android-kotlin-compose-bookshelf</code>.</p>`
    }
  ],
  examTraps: [
    "Hàm suspend chỉ tạm dừng coroutine chứ KHÔNG block thread hiện tại; ngược lại runBlocking() BLOCK luồng hiện tại cho đến khi mọi coroutine bên trong kết thúc (chỉ nên dùng trong main()/test, không dùng trên Main/UI thread).",
    "Phân biệt launch() (trả về Job, không trả kết quả) vs async() (trả về Deferred&lt;T&gt;, lấy kết quả bằng await()). Khi hai async() chạy song song (3s và 1s), tác vụ 1s xong trước nhưng thứ tự in kết quả vẫn phụ thuộc thứ tự gọi await().",
    "cancel() không hủy được coroutine đang chạy trong ngữ cảnh NonCancellable. withTimeout(ms) ném TimeoutCancellationException nếu tác vụ không hoàn thành kịp thời hạn.",
    "Dispatcher trên slide 28 có typo Dispatchers.Defaults — API chuẩn của Kotlin Coroutines là Dispatchers.Default (dành cho tác vụ nặng CPU); tác vụ mạng/file/DB phải dùng Dispatchers.IO và cập nhật UI trên Dispatchers.Main.",
    "Trong Jetpack Compose: nhớ phân biệt rememberCoroutineScope() (chạy coroutine theo sự kiện như onClick) và LaunchedEffect(key) (tự chạy khi vào composition và tự hủy coroutine cũ để chạy lại mỗi khi key thay đổi).",
    "Gọi Retrofit bắt buộc phải khai báo &lt;uses-permission android:name=\"android.permission.INTERNET\" /&gt; trong AndroidManifest.xml và bọc lời gọi mạng trong try/catch bên trong viewModelScope.launch (có cờ isLoading tránh gọi trùng). Chú ý errata slide 46: @DELETE(\"posts/{postId\") thiếu dấu '}' đóng.",
    "Khi triển khai Manual DI với Application container và ViewModelProvider.Factory, bắt buộc phải khai báo android:name=\".PostApplication\" trong thẻ &lt;application&gt; của AndroidManifest.xml và truyền factory vào viewModel(factory = PostViewModel.Factory), nếu không ứng dụng sẽ crash ngay lúc khởi tạo.",
    "Slide IT4785 2026.1 dùng Moshi + KSP (@JsonClass(generateAdapter = true), converter-moshi), không phải kotlinx.serialization — nhớ đúng annotation và factory tương ứng của từng bộ converter khi làm bài thi."
  ]
});
