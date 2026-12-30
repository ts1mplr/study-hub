window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 4,
  title: "Ứng dụng Jetpack Compose đầu tiên",
  slide: "Slide Lesson 4 · Đầy đủ",
  pages: "64 slides",
  shortChapter: 3,
  quizChapter: 3,
  summary: "Xây dựng ứng dụng Android đầu tiên bằng Jetpack Compose trong Android Studio: yêu cầu hệ thống, chọn cấp độ API (minSdkVersion &lt;= targetSdkVersion &lt;= compileSdkVersion), cấu trúc dự án Compose, hàm @Composable và @Preview, bố cục Box/Column/Row và kích thước Modifier, tài nguyên res/ và lớp R, MainActivity (ComponentActivity, onCreate, enableEdgeToEdge, setContent, Scaffold), tương tác người dùng với remember/mutableStateOf và onClick lambda, cấu hình Gradle (plugin kotlin-compose, Compose BOM), và khả năng tiếp cận (Accessibility: độ tương phản 4.5:1 / 3.0:1, vùng chạm 48dp × 48dp, contentDescription, TalkBack, Switch Access).",
  sections: [
    {
      heading: "4.1. Tổng quan và yêu cầu hệ thống Android Studio",
      bodyHtml: `<p><b>Android Studio</b> là môi trường phát triển tích hợp (IDE) chính thức để xây dựng ứng dụng Android. Bài học đầu tiên của khóa Lập trình di động (IT4785) trình bày quy trình từ thiết lập dự án, tổ chức mã nguồn Compose, quản lý tài nguyên, cấu hình Gradle cho đến khả năng tiếp cận (Accessibility).</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Thành phần</th>
      <th>Windows</th>
      <th>macOS</th>
      <th>Linux</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Hệ điều hành</b></td>
      <td>Windows 8/10/11 64-bit</td>
      <td>macOS 10.14 trở lên</td>
      <td>Bản phân phối Linux 64-bit bất kỳ</td>
    </tr>
    <tr>
      <td><b>CPU</b></td>
      <td>Intel Core thế hệ 2+ hoặc AMD hỗ trợ Windows Hypervisor</td>
      <td>Chip kiến trúc ARM hoặc Intel Core thế hệ 2+ hỗ trợ Hypervisor Framework</td>
      <td>Intel Core thế hệ 2+ hoặc AMD hỗ trợ ảo hóa AMD và SSSE3</td>
    </tr>
    <tr>
      <td><b>RAM</b></td>
      <td>8 GB trở lên</td>
      <td>8 GB trở lên</td>
      <td>8 GB trở lên</td>
    </tr>
    <tr>
      <td><b>Ổ đĩa trống</b></td>
      <td>Tối thiểu 8 GB (IDE + Android SDK + Emulator)</td>
      <td>Tối thiểu 8 GB (IDE + Android SDK + Emulator)</td>
      <td>Tối thiểu 8 GB (IDE + Android SDK + Emulator)</td>
    </tr>
    <tr>
      <td><b>Độ phân giải</b></td>
      <td>1280 × 800 trở lên</td>
      <td>1280 × 800 trở lên</td>
      <td>1280 × 800 trở lên</td>
    </tr>
  </tbody>
</table></div>`
    },
    {
      heading: "4.2. Tạo dự án đầu tiên và chọn cấp độ API (SDK)",
      bodyHtml: `<p>Quy trình tạo dự án Compose đầu tiên trong Android Studio: mở Android Studio → chọn tạo dự án mới (mẫu <b>Empty Activity</b> cho Jetpack Compose) → nhập thông tin chi tiết dự án (tên ứng dụng, package name, đường dẫn lưu, ngôn ngữ Kotlin và cấp độ SDK tối thiểu).</p>
<p>Cấp độ API (API level) xác định phiên bản API của khung phần mềm Android SDK mà ứng dụng tương tác. Khi cấu hình dự án, cần phân biệt rõ 3 thông số SDK:</p>
<ul>
  <li><b>Minimum SDK (<code>minSdkVersion</code> / <code>minSdk</code>)</b>: cấp độ API tối thiểu thiết bị cần có để cài đặt và chạy ứng dụng.</li>
  <li><b>Target SDK (<code>targetSdkVersion</code> / <code>targetSdk</code>)</b>: phiên bản API và Android cao nhất đã được kiểm thử hành vi ứng dụng.</li>
  <li><b>Compile SDK (<code>compileSdkVersion</code> / <code>compileSdk</code>)</b>: phiên bản thư viện hệ điều hành Android được dùng để biên dịch mã nguồn.</li>
</ul>
<div class="th-def"><b>Ràng buộc bắt buộc:</b> <code>minSdkVersion &lt;= targetSdkVersion &lt;= compileSdkVersion</code></div>
<p><b>Chạy và kiểm thử ứng dụng</b> có hai cách chính:</p>
<ul>
  <li><b>Thiết bị Android thật</b>: điện thoại hoặc máy tính bảng kết nối với máy phát triển.</li>
  <li><b>Trình giả lập (Emulator)</b>: quản lý thiết bị ảo bằng <b>Android Virtual Device (AVD) Manager</b> ngay trong Android Studio.</li>
</ul>`
    },
    {
      heading: "4.3. Cấu trúc dự án Android Compose",
      bodyHtml: `<p>Một dự án Android Jetpack Compose cơ bản gồm 4 nhóm thành phần chính:</p>
<ul>
  <li><b>Activity</b>: điểm vào hiển thị màn hình và tương tác với người dùng (ví dụ <code>MainActivity.kt</code> kế thừa <code>ComponentActivity</code>).</li>
  <li><b>Compose UI</b>: các hàm <code>@Composable</code> mô tả giao diện người dùng bằng mã Kotlin.</li>
  <li><b>Resources</b>: hình ảnh, âm thanh, chuỗi văn bản, biểu tượng, theme và màu sắc trong thư mục <code>res/</code>.</li>
  <li><b>Gradle files</b>: các tệp cấu hình quá trình biên dịch, plugin, dependency và repository.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Cấu trúc thư mục</span></div><pre><code>app/
└── src/
    ├── main/
    │   ├── java/              // Mã nguồn Kotlin (Activity, Composable, Theme)
    │   ├── res/
    │   │   ├── drawable/      // Hình ảnh, vector icon dùng trong ứng dụng
    │   │   ├── mipmap/        // Biểu tượng ứng dụng (launcher icon) theo mật độ
    │   │   └── values/        // Chuỗi (strings.xml), màu sắc, style/theme
    │   └── AndroidManifest.xml
    ├── test/                  // Local unit tests (chạy trên JVM)
    └── androidTest/           // Instrumented / Compose UI tests</code></pre></div>`
    },
    {
      heading: "4.4. Giao diện Jetpack Compose: Composable, Preview và Layout",
      bodyHtml: `<p>Trong <b>Jetpack Compose</b>, giao diện người dùng được xây dựng theo hướng khai báo bằng các <b>hàm Composable</b> thay vì các tệp bố cục tĩnh tách rời.</p>
<ul>
  <li>Được đánh dấu bằng chú thích <code>@Composable</code>.</li>
  <li>Mô tả giao diện tại thời điểm hiện tại, ví dụ: <code>Text()</code>, <code>Image()</code>, <code>Button()</code>.</li>
  <li>Có thể lồng ghép và kết hợp (compose) nhiều hàm nhỏ để tạo giao diện phức tạp.</li>
</ul>
<p><b>Chú thích <code>@Preview</code></b> cho phép xem trước một hàm Composable trực tiếp trong bảng Design/Preview của Android Studio mà không cần chạy ứng dụng trên thiết bị thật hay trình giả lập. Thông thường, ta viết hàm UI có chú thích <code>@Composable</code>, sau đó tạo một hàm riêng có cả <code>@Composable</code> và <code>@Preview</code> để gọi hàm đó.</p>
<p><b>Hàm <code>Text</code> composable</b> hiển thị văn bản trên màn hình và cho phép tùy chỉnh qua các tham số như <code>fontSize</code> (đơn vị <code>sp</code>), <code>color</code>, <code>fontWeight</code> và <code>modifier</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun Greeting(name: String, modifier: Modifier = Modifier) {
    Text(
        text = "Hello \${name}!",
        fontSize = 20.sp,
        color = Color.Red,
        fontWeight = FontWeight.Bold,
        modifier = modifier
    )
}</code></pre></div>
<p><b>Kích thước thành phần giao diện với <code>Modifier</code>:</b></p>
<ul>
  <li><code>Modifier.wrapContentSize()</code>: co giãn vừa đủ theo nội dung bên trong.</li>
  <li><code>Modifier.fillMaxSize()</code>: chiếm toàn bộ không gian khả dụng do phần tử cha cấp.</li>
  <li><code>Modifier.size(80.dp)</code>: kích thước cố định, sử dụng đơn vị <code>dp</code> (density-independent pixels).</li>
</ul>
<p><b>Các Layout Composable cơ bản:</b> Layout Composable là phần tử cha xác định cách sắp xếp các composable con bên trong nó:</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Layout Composable</th>
      <th>Cách sắp xếp phần tử con</th>
      <th>Tình huống điển hình</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Box</code></td>
      <td>Xếp chồng các phần tử con lên nhau (có thể căn vị trí bằng <code>Modifier.align(...)</code>)</td>
      <td>Chèn chữ lên trên ảnh, huy hiệu đè góc icon</td>
    </tr>
    <tr>
      <td><code>Column</code></td>
      <td>Sắp xếp các phần tử con theo chiều dọc (từ trên xuống)</td>
      <td>Danh sách dọc ngắn, biểu mẫu nhập liệu, nội dung Card</td>
    </tr>
    <tr>
      <td><code>Row</code></td>
      <td>Sắp xếp các phần tử con theo chiều ngang (từ trái sang phải)</td>
      <td>Hàng nút bấm, icon đi kèm nhãn văn bản</td>
    </tr>
  </tbody>
</table></div>
<div class="th-note"><b>Lưu ý slide 25:</b> Slide có nhắc tên “Nest” cho bố cục phức tạp; trong Jetpack Compose chuẩn không có composable tích hợp sẵn tên <code>Nest</code>, mà ta <b>lồng ghép</b> (nest) các <code>Column</code>, <code>Row</code>, <code>Box</code> lại với nhau.</div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Box: xếp chồng Text lên góc dưới trái của Image
Box {
    Image(...)
    Text(..., modifier = Modifier.align(Alignment.BottomStart))
}

// Column và Row kết hợp lồng nhau
Column(modifier = Modifier.fillMaxSize()) {
    Image(...)
    Text(...)
    Row {
        Button(...)
        Button(...)
    }
}</code></pre></div>`
    },
    {
      heading: "4.5. Tài nguyên ứng dụng và Resource ID",
      bodyHtml: `<p><b>App resources</b> là các nội dung tĩnh hoặc tệp bổ sung được ứng dụng sử dụng: hình ảnh, tệp âm thanh, chuỗi giao diện người dùng (UI strings) và biểu tượng ứng dụng.</p>
<p>Các tài nguyên được đặt trong thư mục con thích hợp bên trong <code>app/src/main/res/</code>:</p>
<ul>
  <li><code>res/drawable/</code>: hình ảnh và vector drawable sử dụng trong giao diện.</li>
  <li><code>res/mipmap/</code>: biểu tượng ứng dụng (launcher icon) ở các mật độ màn hình khác nhau.</li>
  <li><code>res/values/</code>: các giá trị định nghĩa bằng XML như <code>strings.xml</code>, màu sắc và theme.</li>
</ul>
<p><b>Resource ID và lớp <code>R</code>:</b></p>
<ul>
  <li>Mỗi tài nguyên có một mã định danh (Resource ID) duy nhất để truy cập trong mã nguồn.</li>
  <li><b>Quy ước đặt tên</b>: chỉ dùng chữ cái viết thường và dấu gạch dưới (ví dụ: <code>ic_launcher.xml</code>).</li>
  <li>Công cụ build tự động sinh tham chiếu cho mọi tài nguyên trong ứng dụng dưới lớp <code>R</code> (slide gốc gọi là <code>R.java</code>; trong dự án Gradle/Kotlin hiện đại, <code>R</code> được biên dịch trực tiếp thành lớp bytecode trong gói ứng dụng).</li>
  <li>Cú pháp truy cập: <code>R.&lt;resource_type&gt;.&lt;resource_name&gt;</code></li>
</ul>
<div class="th-def">
  <b>Ví dụ truy cập tài nguyên:</b><br>
  <code>R.drawable.ic_launcher</code> → <code>res/drawable/ic_launcher.xml</code><br>
  <code>R.string.app_name</code> → <code>res/values/strings.xml</code>
</div>`
    },
    {
      heading: "4.6. Activity và vòng đời khởi tạo với Compose",
      bodyHtml: `<p><b>Activity</b> là màn hình/phương tiện để người dùng hoàn thành một mục tiêu chính. Một ứng dụng Android bao gồm một hoặc nhiều Activity.</p>
<p>Luồng thực thi cơ bản của Activity: <b>Activity launched</b> → gọi <code>onCreate()</code> → <b>App is running</b> → <b>Activity shut down</b>.</p>
<p>Trong dự án Jetpack Compose, <code>MainActivity</code> kế thừa từ <code>ComponentActivity</code>. Hàm <code>onCreate()</code> được hệ thống gọi khi tạo Activity:</p>
<ul>
  <li><code>super.onCreate(savedInstanceState)</code>: thực hiện các thiết lập nền tảng của lớp cha.</li>
  <li><code>enableEdgeToEdge()</code>: bật hiển thị tràn viền (edge-to-edge) tới sát thanh trạng thái và thanh điều hướng.</li>
  <li><code>setContent { ... }</code>: thiết lập gốc cây giao diện Jetpack Compose cho Activity.</li>
  <li><code>Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding -&gt; ... }</code>: cung cấp khung màn hình Material 3 và truyền <code>innerPadding</code> để nội dung không bị che bởi thanh hệ thống.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyApplicationEmptyViewTheme {
                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding -&gt;
                    Greeting(
                        name = "Android",
                        modifier = Modifier.padding(innerPadding)
                    )
                }
            }
        }
    }
}</code></pre></div>`
    },
    {
      heading: "4.7. Biến ứng dụng thành ứng dụng tương tác và khởi tạo State",
      bodyHtml: `<p>Để giao diện Compose phản hồi lại thao tác người dùng (ví dụ chạm vào nút), ta cần hai cơ chế phối hợp: <b>State quan sát được</b> và <b>callback sự kiện</b> (như lambda <code>onClick</code>).</p>
<p><b>Cập nhật trạng thái UI linh hoạt:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// 1. Khai báo và khởi tạo state được nhớ qua các lần recomposition
var text by remember { mutableStateOf("Hello") }

// 2. Hiển thị giá trị state trong Composable
Text(text = text)

// 3. Khi cập nhật state, Compose tự động chạy lại UI phụ thuộc
text = "Goodbye!"</code></pre></div>
<p><b>Luồng xử lý sự kiện người dùng:</b> Người dùng tương tác với Composable → sự kiện được phát sinh → Compose kiểm tra nhà phát triển có cung cấp <code>onClick</code> lambda hay không → nếu <b>Có</b> thì thực thi callback, nếu <b>Không</b> thì bỏ qua sự kiện.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun Greeting(name: String, modifier: Modifier = Modifier) {
    Column(modifier = modifier.wrapContentSize()) {
        Text(text = "Hello World!")
        Button(onClick = {
            // Xử lý sự kiện khi người dùng nhấn nút
        }) {
            Text("Click me")
        }
    }
}</code></pre></div>
<div class="th-note"><b>Lưu ý slide 42:</b> Trong slide gốc, hàm <code>Greeting</code> được viết lồng bên trong <code>MainActivity</code>, thiếu một dấu <code>}</code> đóng lớp và chưa truyền tham số <code>modifier</code> vào <code>Column</code>. Thực hành chuẩn là đặt <code>@Composable</code> ở cấp top-level và nối <code>modifier.wrapContentSize()</code> để không làm mất modifier từ phần tử cha.</div>
<p><b>Khởi tạo state kiểu tập hợp (Collection):</b> Trong Kotlin, biến cần có giá trị khởi tạo rõ ràng. Thay vì để thuộc tính chờ khởi tạo sau, trong Compose ta khai báo và khởi tạo đồng thời bằng <code>remember</code> kết hợp <code>mutableStateOf&lt;T&gt;(...)</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun RecordsScreen(id: String) {
    var records by remember {
        mutableStateOf&lt;Set&lt;Any&gt;&gt;(emptySet())
    }
    // Tải dữ liệu cho id, sau đó cập nhật state records
}</code></pre></div>`
    },
    {
      heading: "4.8. Gradle: Cấu hình và xây dựng ứng dụng Compose",
      bodyHtml: `<p><b>Gradle</b> là hệ thống tự động hóa quá trình build cho Android: quản lý chu trình qua chuỗi tác vụ (biên dịch Kotlin, chạy kiểm thử, cài đặt APK lên thiết bị), xác định đúng thứ tự thực thi tác vụ, và quản lý quan hệ phụ thuộc (dependencies) giữa module và thư viện bên thứ ba.</p>
<p>Một tệp build Gradle gồm 4 phần chính: <b>Plugins</b>, <b>Cấu hình Android</b>, <b>Dependencies</b> và <b>Repositories</b>.</p>
<ul>
  <li><b>Plugins</b>: cung cấp công cụ và cơ sở hạ tầng cần thiết: <code>com.android.application</code>, <code>kotlin-android</code> và <code>kotlin-compose</code> (slide 47 minh họa cú pháp Groovy <code>apply plugin</code>; với dự án mới dùng Kotlin DSL <code>build.gradle.kts</code> nên viết trong khối <code>plugins { ... }</code>).</li>
  <li><b>Cấu hình Android</b> (<code>android { ... }</code>): thiết lập <code>namespace</code>, <code>compileSdk</code>, <code>defaultConfig</code> (<code>applicationId</code>, <code>minSdk</code>, <code>targetSdk</code>, <code>versionCode</code>, <code>versionName</code>, <code>testInstrumentationRunner</code>) và bật Compose qua <code>buildFeatures { compose = true }</code>.</li>
  <li><b>Dependencies</b>: khai báo các thư viện Compose qua <b>BOM</b> (<code>platform(libs.androidx.compose.bom)</code>) để đồng bộ phiên bản tự động giữa <code>ui</code>, <code>ui-graphics</code>, <code>ui-tooling-preview</code> và <code>material3</code>.</li>
  <li><b>Repositories</b>: nơi tải thư viện, thường gồm <code>google()</code> (giới hạn group <code>com.android.*</code>, <code>com.google.*</code>, <code>androidx.*</code>), <code>mavenCentral()</code> và <code>gradlePluginPortal()</code>.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin DSL (build.gradle.kts)</span></div><pre><code>android {
    namespace = "com.example.myapplication"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.example.myapplication"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0"
        testInstrumentationRunner =
            "androidx.test.runner.AndroidJUnitRunner"
    }

    buildFeatures {
        compose = true
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.ui)
    implementation(libs.androidx.ui.graphics)
    implementation(libs.androidx.ui.tooling.preview)
    implementation(libs.androidx.material3)
}

repositories {
    google {
        content {
            includeGroupByRegex("com\\\\.android.*")
            includeGroupByRegex("com\\\\.google.*")
            includeGroupByRegex("androidx.*")
        }
    }
    mavenCentral()
    gradlePluginPortal()
}</code></pre></div>
<p><b>Các tác vụ Gradle phổ biến</b> (trình bày ở slide 51): Clean (dọn dẹp sản phẩm build cũ), Tasks (quản lý/chạy các tác vụ Gradle) và Install Debug (cài đặt bản gỡ lỗi lên thiết bị/emulator).</p>`
    },
    {
      heading: "4.9. Khả năng tiếp cận (Accessibility)",
      bodyHtml: `<p><b>Accessibility</b> (hỗ trợ tiếp cận) là việc cải thiện thiết kế và chức năng ứng dụng để nhiều người dùng hơn — bao gồm người khuyết tật — đều sử dụng dễ dàng, đồng thời nâng cao trải nghiệm chung cho mọi người.</p>
<p><b>Ba nguyên tắc cốt lõi để ứng dụng dễ tiếp cận hơn:</b></p>
<ul>
  <li><b>Tăng độ tương phản màu chữ và nền</b> (slide 54 bị dịch nhầm thành “tỷ lệ khung hình” — đúng phải là <b>tỷ lệ tương phản / contrast ratio</b>):
    <ul>
      <li>Tối thiểu <b>4.5:1</b> đối với văn bản nhỏ.</li>
      <li>Tối thiểu <b>3.0:1</b> đối với văn bản lớn.</li>
    </ul>
  </li>
  <li><b>Kích thước vùng chạm (touch target)</b>: các nút điều khiển cần lớn và đơn giản, tối thiểu <b>48dp × 48dp</b>.</li>
  <li><b>Mô tả thành phần giao diện</b>: đặt nhãn nội dung (<code>contentDescription</code>) cho hình ảnh và điều khiển có ý nghĩa.</li>
</ul>
<p><b>Công cụ Accessibility Scanner</b> quét màn hình và đề xuất cải tiến theo 4 tiêu chí: nhãn nội dung (content labels), kích thước mục tiêu cảm ứng (touch target size), phần tử có thể nhấn (clickable items) và độ tương phản văn bản/hình ảnh.</p>
<p><b>Sử dụng <code>contentDescription</code> trong Compose:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Hình ảnh mang ý nghĩa thông tin: đặt mô tả để trình đọc màn hình đọc to
Image(
    painter = painterResource(R.drawable.stop_sign),
    contentDescription = "Stop sign"
)

// Hình ảnh chỉ mang tính trang trí phụ trợ: đặt null để tránh đọc thừa
Image(
    painter = painterResource(R.drawable.decorative_bg),
    contentDescription = null
)

// Hoặc loại bỏ ngữ nghĩa mặc định và tùy chỉnh lại nếu cần
Modifier.clearAndSetSemantics { }</code></pre></div>
<p>Lưu ý: nội dung của composable <code>Text</code> (slide 57 ghi nhầm thuật ngữ cũ) đã tự động được cung cấp cho dịch vụ trợ năng nên không cần gắn thêm nhãn mô tả.</p>
<p><b>Bộ công cụ trợ năng Android (Android Accessibility Suite):</b></p>
<ul>
  <li><b>TalkBack</b> (slide 59 ghi tiêu đề “Phản hồi”): trình đọc màn hình tích hợp sẵn của Google, đọc to nội dung, điều hướng bằng cử chỉ và hỗ trợ bàn phím chữ nổi (Braille).</li>
  <li><b>Switch Access</b> (slide 61 dịch sát chữ thành “Chuyển đổi quyền truy cập”): cho phép điều khiển thiết bị bằng công tắc ngoài, bàn phím ngoài hoặc phím cứng (như nút âm lượng), lần lượt quét và làm nổi bật các mục trên màn hình.</li>
  <li><b>Menu Trợ năng</b> và <b>Chọn để nói (Select to Speak)</b>.</li>
</ul>`
    },
    {
      heading: "4.10. Tổng kết chương",
      bodyHtml: `<p>Trong Chương 4 (Bài 1 Jetpack Compose), các kiến thức trọng tâm gồm:</p>
<ul>
  <li>Chọn đúng cấp độ SDK: <code>minSdkVersion &lt;= targetSdkVersion &lt;= compileSdkVersion</code> và chạy ứng dụng trên thiết bị thật hoặc AVD emulator.</li>
  <li>Xây dựng UI khai báo bằng <code>@Composable</code>, xem trước nhanh bằng <code>@Preview</code>, bố cục với <code>Box</code>, <code>Column</code>, <code>Row</code> và điều chỉnh kích thước bằng <code>Modifier</code>.</li>
  <li>Quản lý tài nguyên trong <code>res/drawable</code>, <code>res/mipmap</code>, <code>res/values</code> và truy cập qua <code>R.&lt;resource_type&gt;.&lt;resource_name&gt;</code>.</li>
  <li>Khởi tạo giao diện trong <code>MainActivity : ComponentActivity()</code> với <code>enableEdgeToEdge()</code>, <code>setContent { ... }</code> và <code>Scaffold</code> áp dụng <code>innerPadding</code>.</li>
  <li>Phản hồi tương tác qua lambda <code>onClick</code> và giữ trạng thái bằng <code>remember { mutableStateOf(...) }</code>.</li>
  <li>Cấu hình Gradle (<code>kotlin-compose</code>, <code>compose = true</code>, Compose BOM) và đảm bảo Accessibility (tương phản 4.5:1 / 3.0:1, vùng chạm 48dp × 48dp, <code>contentDescription</code>, TalkBack, Switch Access).</li>
</ul>`
    }
  ],
  examTraps: [
    "Thứ tự bắt buộc của 3 cấp độ API trong cấu hình Android Gradle: minSdkVersion &lt;= targetSdkVersion &lt;= compileSdkVersion.",
    "Hàm @Preview phải đi kèm @Composable và chỉ xem trước được trực tiếp trong Android Studio khi không yêu cầu tham số bắt buộc chưa có giá trị mặc định.",
    "Phân biệt 3 layout cơ bản trong Compose: Box xếp chồng phần tử con, Column xếp theo chiều dọc, Row xếp theo chiều ngang (không có composable tích hợp tên Nest).",
    "Đơn vị kích thước bố cục (padding, size, width/height) dùng dp; đơn vị cỡ chữ (fontSize) dùng sp để tôn trọng thiết lập cỡ chữ hệ thống.",
    "Tên tệp tài nguyên trong res/ bắt buộc viết thường và ngăn cách bằng dấu gạch dưới; truy cập qua R.&lt;resource_type&gt;.&lt;resource_name&gt;.",
    "Trong Activity Compose, dùng ComponentActivity + setContent { ... } (kèm enableEdgeToEdge() và Scaffold truyền innerPadding); bật Compose trong build.gradle.kts bằng buildFeatures { compose = true } và plugin kotlin-compose.",
    "Tiêu chuẩn Accessibility tối thiểu: tỷ lệ tương phản 4.5:1 cho chữ nhỏ, 3.0:1 cho chữ lớn (không phải tỷ lệ khung hình), và vùng chạm tối thiểu 48dp × 48dp.",
    "Đặt contentDescription mô tả rõ cho ảnh/điều khiển có ý nghĩa; đặt contentDescription = null cho ảnh trang trí thuần túy để TalkBack không đọc thông báo thừa. Text composable tự động cung cấp ngữ nghĩa nên không cần thêm nhãn."
  ]
});
