window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 4,
  title: "Xây dựng ứng dụng Android đầu tiên",
  slide: "Giáo trình · Ch.4",
  pages: "tr. 58–75",
  shortChapter: 3,
  quizChapter: 3,
  summary: "Tạo dự án Android đầu tiên trong Android Studio, nắm cấu trúc project (Activity, Resources, Gradle), thiết kế giao diện với View/ViewGroup và truy cập tài nguyên qua lớp R, hiểu vòng đời khởi tạo Activity (onCreate, setContentView / Layout inflation), xử lý sự kiện người dùng (OnClickListener, SAM, lateinit), và cấu hình build.gradle.",
  sections: [
    {
      heading: "4.1. Ứng dụng đầu tiên của bạn",
      bodyHtml: `<p>Đây là Android Studio - môi trường phát triển tích hợp (IDE) chính thức dành cho phát triển Android. Công cụ này được xây dựng trên IntelliJ IDEA và có nhiều tính năng giúp việc phát triển ứng dụng Android nhanh hơn và dễ dàng hơn. Hướng dẫn cài đặt chi tiết sẽ có trong bài thực hành. Bài giảng này sẽ tập trung nhiều hơn vào các khái niệm tổng quan.</p>
<p>Khi bạn mở Android Studio, hộp thoại &quot;Welcome to Android Studio&quot; sẽ hiển thị.</p>
<p>Tạo ứng dụng Android (Project Android) mới: có rất nhiều mẫu ở đây chứa các dự án khởi động giúp bạn xây dựng nhiều loại ứng dụng khác nhau. Chúng ta sẽ chọn mẫu &quot;Empty Activity&quot; để tạo một ứng dụng đơn giản.</p>
<p><b>Các thông tin Project:</b></p>
<ul>
  <li><b>Name</b> - Tên ứng dụng.</li>
  <li><b>Package name</b> - Package chứa ứng dụng, sử dụng khi đưa lên các kho ứng dụng như Google Play.</li>
  <li><b>Save location</b> - vị trí lưu project trong máy tính của bạn.</li>
  <li><b>Language</b> - Hiện tại cả ngôn ngữ Kotlin và Java đều được hỗ trợ. Trong khóa học này chúng ta sẽ dùng ngôn ngữ Kotlin.</li>
  <li><b>Minimum SDK</b> - Cấu hình thiết bị tối thiểu để chạy ứng dụng. Cho Project đầu tiên này, chọn API 19: Android 4.4 (KitKat).</li>
</ul>
<p>Khi bạn tạo một Project Android mới, bạn cần chọn 3 loại:</p>
<ul>
  <li><b>Minimum SDK</b>: Cấu hình thiết bị tối thiểu để chạy ứng dụng.</li>
  <li><b>Target SDK</b>: Phiên bản cao nhất để thử nghiệm ứng dụng.</li>
  <li><b>Compile SDK</b>: Phiên bản Android sử dụng để biên dịch ứng dụng.</li>
</ul>
<div class="th-def"><code>minSdkVersion &lt;= targetSdkVersion &lt;= compileSdkVersion</code></div>
<p><b>Hướng dẫn sử dụng Android Studio:</b> trong giao diện chính của Android Studio có hai thành phần cơ bản là Project window và Layout Editor. Layout Editor bao gồm Palette, Component Tree, a Design Editor, và cửa sổ Attributes.</p>
<ul>
  <li><b>Project window</b>: hiển thị cấu trúc file và thư mục của project.</li>
  <li><b>Palette</b>: các components và layouts, bạn có thể kéo thả vào giao diện của ứng dụng như TextViews, ImageViews, và Buttons.</li>
  <li><b>Component Tree</b>: cấu trúc phân cấp các thành phần trong giao diện của ứng dụng.</li>
  <li><b>Design Editor</b>: hiển thị khung thiết kế giao diện của ứng dụng.</li>
  <li><b>Attributes window</b>: danh sách các thuộc tính của từng thành phần giao diện.</li>
</ul>
<p><b>Có hai kỹ thuật thử nghiệm ứng dụng:</b></p>
<ul>
  <li>Trên các thiết bị Android như smartphone, tablet.</li>
  <li>Trình mô phỏng trên máy tính.</li>
</ul>
<p><b>Android Virtual Device (AVD) Manager</b>: quản lý các thiết bị ảo.</p>`
    },
    {
      heading: "4.2. Cấu trúc của một ứng dụng Android",
      bodyHtml: `<p>Trong một Project Android, thành phần cơ bản bao gồm Activity, các tài nguyên (resources) và các file gradle.</p>
<ul>
  <li><b>Activity</b>: tạo giao diện hiển thị và tương tác với người dùng.</li>
  <li><b>Resources</b>: các file tài nguyên bao gồm các file layour, ảnh, âm thanh, ...</li>
  <li><b>Các file Gradle</b>: là các file cấu hình mô tả các thành phần cần cài đặt bổ sung vào project.</li>
</ul>
<p>Khi bạn tạo một project Android mới thì cấu trúc project sẽ như sau:</p>
<p><b>Các thư mục cơ bản trong project:</b></p>
<ul>
  <li><code>app</code> - lưu trữ mã nguồn và các file tài nguyên</li>
  <li><code>libs</code> - lưu trữ các thư viện</li>
  <li><code>androidTest</code> - test code</li>
  <li><code>main</code> - các file mã Java, Kotlin</li>
  <li><code>test</code> - local unit tests</li>
  <li><code>AndroidManifest.xml</code> - khai báo các thông tin cần thiết</li>
  <li><code>build.gradle</code> - điều khiển quá trình biên dịch, thử nghiệm và triển khai ứng dụng</li>
  <li><code>gradlew</code> - file thực thi gradle</li>
</ul>`
    },
    {
      heading: "4.3. Layout và resources trong ứng dụng Android",
      bodyHtml: `<p>Bộ công cụ phát triển ứng dụng Android đã cung cấp rất nhiều các thành phần giao diện - view (thường gọi là widget) như TextView, ImageView, Button, ... Có các thuộc tính chung của các view như width, height. Ngoài ra mỗi widget còn có các thuộc tính riêng, ví dụ như với TextView có thêm các thuộc tính như font size, font family, text.</p>
<p>Mỗi view sẽ chiếm một vùng hình chữ nhật trên màn hình, có thể bắt sự kiện người dùng tương tác với ứng dụng (event handling). Ngoài ra có thể nhóm các view trong các nhóm biểu diễn bởi layout.</p>
<p>Bạn có thể bổ sung thêm view vào ứng dụng bằng cách kéo thả view từ Palette (1) vào Design view (2). Sau đó chỉnh sửa các thuộc tính ở Attributes window (3) phía bên phải màn hình.</p>
<p>Ngoài ra bạn thường thao tác trực tiếp các thuộc tính này trong file XML mô tả giao diện, các file này nằm trong thư mục layout.</p>
<p>Đây là đoạn mã XML biểu diễn một TextView trong layout. Có 3 thuộc tính của TextView: width, height, và text.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;TextView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Hello World!"/&gt;</code></pre></div>
<p>Để xác định chiều rộng và chiều cao của một view, sử dụng hai thuộc tính <code>layout_width</code> và <code>layout_height</code>.</p>
<ul>
  <li><code>wrap_content</code>: kích thước view vừa đủ với nội dung của view.
    <div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>android:layout_width="wrap_content"</code></pre></div>
  </li>
  <li><code>match_parent</code>: lấy kích thước của parent chứa view. Ví dụ như nếu bạn muốn ImageView chiếm toàn màn hình thì thiết lập như sau:
    <div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>android:layout_width="match_parent"</code></pre></div>
  </li>
  <li>Muốn thiết lập kích thước cố định cho view thì dùng đơn vị <code>dp</code> (density-independent pixels).
    <div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>android:layout_width="48dp"</code></pre></div>
  </li>
</ul>
<p>Để hiển thị nhiều view trên màn hình, sử dụng <b>ViewGroup</b>. ViewGroup còn hỗ trợ sắp đặt vị trí các view. Các loại ViewGroups phổ biến bao gồm:</p>
<ul>
  <li><b>FrameLayout</b>: nếu chỉ có một view.</li>
  <li><b>LinearLayout</b>: hiển thị các view theo hàng hoặc theo cột.</li>
  <li><b>ConstraintLayout</b>: cho các layout phức tạp hơn.</li>
</ul>
<p>Ví dụ với FrameLayout chỉ chứa một TextView. Nếu có nhiều view thì các view này sẽ bị chồng lên nhau, tuy nhiên đấy có thể là hiệu ứng mà ta mong muốn trong một số trường hợp cụ thể.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;FrameLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent"&gt;
    &lt;TextView
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:text="Hello World!"/&gt;
&lt;/FrameLayout&gt;</code></pre></div>
<p>Đây là ví dụ sử dụng LinearLayout ViewGroup. LinearLayout này chứa 3 views: 2 TextViews và một Button.</p>
<p>LinearLayout đặt các view theo hàng hoặc theo cột, dựa vào thuộc tính <code>orientation</code> được thiết lập và “vertical” hay “horizontal”.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;LinearLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"&gt;
    &lt;TextView ... /&gt;
    &lt;TextView ... /&gt;
    &lt;Button ... /&gt;
&lt;/LinearLayout&gt;</code></pre></div>
<p>Để thiết kế các giao diện phức tạp hơn, sử dụng <b>View hierarchy</b> (phân cấp view). Nghĩa là ViewGroup này lại có thể nằm trong ViewGroups khác.</p>
<p><b>App resources (các tài nguyên của ứng dụng):</b> ngoài layout, ứng dụng còn cần các file tài nguyên khác như ảnh, âm thanh, icon, ... Android cung cấp sự hỗ trợ mạnh mẽ cho phép truy cập các tài nguyên này từ mọi nơi trong ứng dụng. Các thành phần tài nguyên cơ bản mà ứng dụng thường sử dụng: Layout files, Images, Audio files, User interface strings, App icon. Cần đưa các file tài nguyên vào các thư mục cụ thể trong thư mục <code>res</code>.</p>
<ul>
  <li><b>Thư mục drawable</b>: các tài nguyên ảnh.</li>
  <li><b>Thư mục layout</b>: chứa các file layout XML files.</li>
  <li><b>Thư mục mipmap directory</b>: chứa các icon với các độ phân giải màn hình khác nhau.</li>
  <li><b>Thư mục values</b>: chứa các file mô tả các xâu ký tự, các mã màu, styles, ...</li>
</ul>
<p><b>Resource IDs:</b></p>
<ul>
  <li>Mỗi tài nguyên sẽ được gắn một ID cụ thể. ID này sẽ được sử dụng trong mã nguồn để truy cập tới tài nguyên.</li>
  <li>Khi đặt tên các tài nguyên trong file XML thì về quy ước sử dụng các chữ cái thường và dấu gạch dưới giữa các từ.</li>
  <li>Android tự động tạo lớp có tên <code>R.java</code> chứa tham chiếu đến tất cả các tài nguyên trong project.</li>
  <li>Cách truy cập tài nguyên trong mã nguồn: <code>R.&lt;resource_type&gt;.&lt;resource_name&gt;</code></li>
  <li>Ví dụ: <code>R.drawable.ic_launcher</code> (<code>res/drawable/ic_launcher.xml</code>)<br><code>R.layout.activity_main</code> (<code>res/layout/activity_main.xml</code>)</li>
</ul>
<p>Ví dụ: với TextView có resource ID name “helloTextView” thì bạn có thể truy cập như sau: <code>R.id.helloTextView</code>. Khi đặt ID cho view, cần đảm bảo tính duy nhất cho từng view.</p>
<p>Để đặt ID cho view, sử dụng thuộc tính <code>android:id</code> attribute của View trong file XML với cú pháp <code>@+id/name</code>.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;TextView
    android:id="@+id/helloTextView"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Hello World!"/&gt;</code></pre></div>
<p>Khi đó trong ứng dụng, bạn có thể truy cập đến TextView sử dụng <code>R.id.helloTextView</code>.</p>`
    },
    {
      heading: "4.4. Activities",
      bodyHtml: `<p>Activity là màn hình giao diện tương tác với người sử dụng. Một ứng dụng Android có thể có nhiều Activity.</p>
<p>Ví dụ về Activity:</p>
<ul>
  <li>Hiển thị danh sách các email.</li>
  <li>Hiển thị một danh bạ cụ thể.</li>
  <li>Chụp ảnh sử dụng camera.</li>
</ul>
<p>Mã nguồn của Activity được đặt trong các file Kotlin. Ví dụ file <code>MainActivity.kt</code>. File này sẽ được tạo ra tự động khi bạn chọn Empty Activity template khi tạo Project mới.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
    }
}</code></pre></div>
<p>Một Activity cụ thể được thừa kế từ lớp <code>AppCompatActivity</code>. AppCompat đảm bảo tương thích giữa các phiên bản Android. Trong lớp này có viết chồng hàm <code>onCreate</code>. Khi bắt đầu chạy chương trình thì Activity này được nạp lên, khi đó hàm <code>onCreate</code> này sẽ được gọi.</p>
<p>Trong hàm <code>onCreate</code> sẽ gọi đến hàm <code>onCreate</code> của lớp cha để cung cấp các thiết lập cơ bản cho Activity. Sau đó hàm <code>setContentView()</code> được gọi để nạp các thành phần giao diện trong file layout <code>activity_main.xml</code> để hiển thị lên Activity. Quá trình này được gọi là <b>Layout inflation</b>.</p>`
    },
    {
      heading: "4.5. Tạo tính tương tác cho ứng dụng",
      bodyHtml: `<p>Chúng ta vừa mô tả cách thức ứng dụng hiển thị giao diện thiết kế trong file layout. Bây giờ chúng ta sẽ tìm hiểu cách thức ứng dụng tương tác với người dùng.</p>
<p>Ví dụ: khi ấn nút &quot;TAP ME!&quot;, ứng dụng cập nhật nội dung của TextView. Đầu tiên, tìm tham chiếu đến TextView:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val resultTextView: TextView = findViewById(R.id.textView)</code></pre></div>
<p>Thay đổi thuộc tính của TextView:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>resultTextView.text = "Goodbye!"</code></pre></div>
<p>Để bắt một sự kiện người dùng cụ thể như khi người dùng ấn nút Button, cần thiết lập đối tượng listeners để lắng nghe sự kiện. Mỗi đối tượng View có một tập các sự kiện người dùng, khi đó đối tượng listener sẽ khai báo các hàm callbacks. Các hàm này sẽ được gọi khi sự kiện xảy ra.</p>
<p><b>View.OnClickListener:</b> bắt sự kiện OnClickListener trên một View. Trong ví dụ này ta sử dụng lớp <code>MainActivity</code> thực hiện giao diện <code>OnClickListener</code>, và viết chồng hàm <code>onClick()</code> method. Sau đó thiết lập đối tượng listener để lắng nghe sự kiện trên button.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity(), View.OnClickListener {

    override fun onCreate(savedInstanceState: Bundle?) {
        ...
        val button: Button = findViewById(R.id.button)
        button.setOnClickListener(this)
    }

    override fun onClick(v: View?) {
        TODO("not implemented")
    }
}</code></pre></div>
<p>Một cách khác để định nghĩa lớp hỗ trợ <code>OnClickListener</code> là tạo lớp thực hiện giao diện này. Vì interface <code>View.OnClickListener</code> chỉ có một hàm trừu tượng duy nhất, hàm <code>onClick</code> - <b>Single Abstract Method (SAM)</b>, Kotlin có thể tự động chuyển đổi thành dạng thực hiện cho giao diện này:</p>
<div class="th-def">Format: <code>InterfaceName lambda body</code></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val runnable = Runnable { println("Hi there") }</code></pre></div>
<p>tương đương với:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val runnable = (object: Runnable {
    override fun run() {
        println("Hi there")
    }
})</code></pre></div>
<p>Với việc ứng dụng SAM thì <code>View.OnClickListener</code> sẽ được khai báo như sau:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        ...
        val button: Button = findViewById(R.id.button)
        button.setOnClickListener({ view -&gt; /* do something*/ })
    }
}</code></pre></div>
<p><b>Late initialization:</b> Hãy cùng tìm hiểu thêm một khái niệm Kotlin mà chúng ta có thể tận dụng. Trong bài học trước, chúng ta đã biết rằng Kotlin rất chú trọng đến null safety. Một lựa chọn là thiết lập kiểu dữ liệu có thể chấp nhận giá trị null và đặt giá trị ban đầu thành null. Điều này có nghĩa là mỗi lần sử dụng sẽ cần phải kiểm tra null. Bạn có thể tránh phải làm điều này bằng cách sử dụng <code>lateinit</code>, hàm này chỉ báo cho trình biên dịch Kotlin biết rằng bạn chịu trách nhiệm khởi tạo. Nếu bạn cố gắng sử dụng trường hoặc thuộc tính <code>lateinit</code> trước khi khởi tạo, một ngoại lệ sẽ được đưa ra.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class Student(val id: String) {

    lateinit var records: HashSet&lt;Any&gt;

    init {
        // retrieve records given an id
    }
}</code></pre></div>
<p>Ví dụ về sử dụng kỹ thuật <code>lateinit</code> trong Activity: trong lớp <code>MainActivity</code>, chúng ta không thể khởi tạo TextView <code>result</code> cho đến khi layout được inflate. Vì vậy, hãy đợi phương thức <code>onCreate()</code> lấy tham chiếu đến TextView trong layout để khởi tạo TextView <code>result</code>. Sau đó, bạn có thể sử dụng thuộc tính <code>result</code> và chắc chắn rằng nó sẽ không bị null. Nếu bạn sử dụng thuộc tính này trước khi được khởi tạo, một ngoại lệ sẽ được ném ra.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity() {

    lateinit var result: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        ...
        result = findViewById(R.id.result_text_view)
    }
}</code></pre></div>`
    },
    {
      heading: "4.6. Gradle: Xây dựng ứng dụng Android",
      bodyHtml: `<p>Chúng ta hãy chuyển sang phần cuối cùng của chương này. Nếu bạn còn nhớ, cấu trúc cơ bản của một ứng dụng bao gồm Activity, các tài nguyên và layout, cùng các tệp Gradle. Hãy cùng thảo luận về Gradle.</p>
<p>Các phần của tệp build Gradle: Khai báo plugin, Định nghĩa thuộc tính Android, Xử lý các dependency, Kết nối với kho lưu trữ (repositories).</p>
<p>Tệp <code>build.gradle</code> thường bao gồm phần plugin trong đó phần build script sẽ khai báo plugin nào được áp dụng, khai báo các thư viện cần thiết bởi ứng dụng.</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>apply plugin: 'com.android.application'
apply plugin: 'kotlin-android'
apply plugin: 'kotlin-android-extensions'</code></pre></div>
<p><b>Android configuration:</b> trong khối này, bạn cần thiết lập các thông tin cơ bản về ứng dụng như phiên bản SDK, build targets...</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>android {
    compileSdkVersion 30
    buildToolsVersion "30.0.2"

    defaultConfig {
        applicationId "com.example.sample"
        minSdkVersion 19
        targetSdkVersion 30
    }
}</code></pre></div>
<p><b>Dependencies:</b> mô tả các thư viện bạn cần sử dụng.</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>dependencies {
    implementation "org.jetbrains.kotlin:kotlin-stdlib-jdk7:$kotlin_version"
    implementation 'androidx.core:core-ktx:1.3.2'
    implementation 'androidx.appcompat:appcompat:1.2.0'
    implementation 'com.google.android.material:material:1.2.1'
    ...
}</code></pre></div>
<p><b>Repositories:</b> khai báo các kho chứa các thư viện.</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>repositories {
    google()
    mavenCentral()
}</code></pre></div>`
    },
    {
      heading: "4.7. Tổng kết chương",
      bodyHtml: `<p>Trong chương 4, bạn đã học:</p>
<ul>
  <li>Sử dụng Views và ViewGroups để xây dựng giao diện cho ứng dụng</li>
  <li>Truy cập đến các tài nguyên trong ứng dụng: <code>R.&lt;resource_type&gt;.&lt;resource_name&gt;</code></li>
  <li>Xử lý sự kiện người dùng trong Activity (ví dụ, đăng ký OnClickListener với đối tượng giao diện)</li>
  <li>Sử dụng Gradle để biên dịch ứng dụng</li>
</ul>
<div class="th-note"><b>Bài thực hành:</b> Build your first Android app.</div>`
    }
  ],
  examTraps: [
    "Thứ tự bắt buộc của 3 phiên bản SDK: minSdkVersion &lt;= targetSdkVersion &lt;= compileSdkVersion.",
    "Quy ước đặt tên tài nguyên trong thư mục res/ dùng chữ cái thường và dấu gạch dưới; truy cập bằng R.&lt;resource_type&gt;.&lt;resource_name&gt;.",
    "Khai báo ID cho View trong XML dùng cú pháp @+id/name và phải đảm bảo duy nhất cho từng View.",
    "FrameLayout chồng các View con lên nhau nếu có nhiều hơn 1 View; LinearLayout xếp theo hàng/cột dựa trên orientation (vertical hoặc horizontal).",
    "Phải gọi setContentView() trong onCreate() (Layout inflation) trước khi gọi findViewById(); nếu dùng thuộc tính lateinit var trước khi khởi tạo sẽ ném ngoại lệ.",
    "SAM (Single Abstract Method) trong Kotlin chỉ áp dụng cho interface có đúng 1 hàm trừu tượng như View.OnClickListener (hàm onClick)."
  ]
});
