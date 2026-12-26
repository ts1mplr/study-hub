window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 6,
  title: "Điều hướng các màn hình trong Android",
  slide: "Giáo trình · Ch.6",
  pages: "tr. 96–112",
  shortChapter: 6,
  quizChapter: 6,
  summary: "Điều hướng giữa nhiều Activity bằng Explicit/Implicit Intent, xây dựng App Bar, Navigation Drawer và Menus (res/menu, onCreateOptionsMenu, onOptionsItemSelected), tái sử dụng giao diện với Fragment (androidx.fragment.app.Fragment), điều hướng kiến trúc một Activity nhiều Fragment bằng Navigation Component (NavGraph, NavHostFragment, NavController), truyền dữ liệu an toàn kiểu với Safe Args, và nguyên lý Back Stack (LIFO).",
  sections: [
    {
      heading: "6.1. Ứng dụng với nhiều activities",
      bodyHtml: `<p>Trong các bài học trước chúng ta mới phát triển các ứng dụng Android chỉ có một màn hình (một Activity). Khi bạn thêm nhiều chức năng vào ứng dụng, khi đó sẽ cần có thêm các màn hình khác, ví dụ:</p>
<ul>
  <li>Thông tin chi tiết của một mục như thông tin chi tiết của một sản phẩm trong các ứng dụng bán hàng.</li>
  <li>Tạo ra mục mới, ví dụ như tạo email mới.</li>
  <li>Hiển thị các setting của ứng dụng.</li>
  <li>Truy nhập đến các services của các ứng dụng khác, ví dụ như photo gallery hay tìm kiếm tài liệu.</li>
</ul>
<p>Kỹ thuật thông thường đó là thêm các Activity mới bằng cách sử dụng <b>Intent</b>. Android sử dụng cấu trúc Intent cho phép yêu cầu một hành động từ một component khác. Ví dụ như Intent có thể sử dụng để yêu cầu ứng dụng mở một Activity khác. Intent cũng có thể chứa dữ liệu cần gửi đến Activity đích như thông tin chi tiết của mục dữ liệu cần hiển thị. Dữ liệu cũng có thể gửi trả ngược trở về Activity ban đầu.</p>
<p>Một Intent thường có hai thông tin sau:</p>
<ul>
  <li>Hành động cần thực hiện (ví dụ, <code>ACTION_VIEW</code>, <code>ACTION_EDIT</code>)</li>
  <li>Dữ liệu cần thao tác (ví dụ bản ghi dữ liệu của một người trong danh bạ điện thoại).</li>
</ul>
<p>Có hai loại Intent: <b>explicit</b> và <b>implicit</b> Intents. Với explicit intent thì cần biết tên lớp của Activity. Ta cũng có thể sử dụng để tận dụng các tính năng của app bên thứ ba.</p>
<p>Dưới đây là 2 ví dụ explicit Intent. Trong ví dụ đầu tiên, Activity đích nằm trong ứng dụng, còn với ví dụ thứ hai thì sẽ di chuyển tới ứng dụng khác, khi đó ta cần kiểm tra xem có ứng dụng tương ứng đó hay không.</p>
<p>Di chuyển giữa các acvitity trong cùng ứng dụng:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun viewNoteDetail() {
    val intent = Intent(this, NoteDetailActivity::class.java)
    intent.putExtra(NOTE_ID, note.id)
    startActivity(intent)
}</code></pre></div>
<p>Di chuyển tới ứng dụng bên ngoài:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun openExternalApp() {
    val intent = Intent("com.example.workapp.FILE_OPEN")
    if (intent.resolveActivity(packageManager) != null) {
        startActivity(intent)
    }
}</code></pre></div>
<p>Với <b>implicit intent</b> thì lại không cần xác định chính xác Activity đích, thay vào đó ta chỉ cần cung cấp đủ thông tin cho hệ thống. Với các Activity của các ứng dụng khác, đây là dạng khuyến khích sử dụng. Nếu có nhiều ứng dụng bên ngoài thỏa mãn điều kiện thì hệ thống sẽ cho phép người dùng chọn lựa ứng dụng cần chạy.</p>
<p>Như vậy, implicit intent:</p>
<ul>
  <li>Cung cấp hành động chung mà ứng dụng có thể thực hiện.</li>
  <li>Đã giải quyết bằng cách ánh xạ kiểu dữ liệu và hành động vào các thành phần đã biết.</li>
  <li>Cho phép bất kỳ ứng dụng nào đáp ứng tiêu chí xử lý yêu cầu.</li>
</ul>
<p>Dưới đây là ví dụ sử dụng implicit intent để gửi email. Ta không cần xác định cụ thể ứng dụng nào sẽ xử lý email.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun sendEmail() {
    val intent = Intent(Intent.ACTION_SEND)
    intent.type = "text/plain"
    intent.putExtra(Intent.EXTRA_EMAIL, emailAddresses)
    intent.putExtra(Intent.EXTRA_TEXT, "How are you?")

    if (intent.resolveActivity(packageManager) != null) {
        startActivity(intent)
    }
}</code></pre></div>`
    },
    {
      heading: "6.2. App bar, navigation drawer, và menus",
      bodyHtml: `<p>Trong phần này ta sẽ tìm hiểu các thành phần UI thông thường sử dụng để di chuyển trong ứng dụng.</p>
<p>Phía trên màn hình là <b>App Bar</b>, hiển thị tên của Activity hoặc tên ứng dụng. Ngoài ra App Bar cũng cung cấp khả năng truy cập tới các thành phần khác trong ứng dụng bằng menu. Một mục menu đặc biệt là <b>Overflow Menu</b> (hiển thị bằng 3 dấu chấm ở phía trên bên phải của App Bar), khi người dùng ấn vào thì sẽ hiển thị menu bổ sung.</p>
<p><b>Navigation drawer</b> là giao diện thường gặp. Để mở menu loại này bằng cách ấn vào nút ba gạch ngang (phía trên bên trái App Bar) hoặc là vuốt ở cạnh trái màn hình. Option menu và navigation drawer cũng sử dụng kỹ thuật menu.</p>
<p>Có một số loại menu: <b>options menu</b>, <b>context menu</b>, và <b>popup menu</b>. Menu được khai báo trong file định dạng XML ở trong thư mục <code>res/menu</code> với thẻ <code>&lt;menu&gt;</code>. Mỗi mục menu được khai báo với thẻ <code>&lt;item&gt;</code> bao gồm các thuộc tính: <code>title</code>, <code>id</code>, và một số thuộc tính tùy chọn khác như thứ tự xuất hiện hay icon. Dưới đây là ví dụ:</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"&gt;
    &lt;item
        android:id="@+id/action_settings"
        android:orderInCategory="100"
        android:title="@string/action_settings"
        app:showAsAction="never" /&gt;
&lt;/menu&gt;</code></pre></div>
<p>Dưới đây là file XML cho một navigation drawer, mỗi menu ngoài <code>id</code> còn có hai thuộc tính <code>icon</code> và <code>title</code>.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;menu&gt;
    &lt;group android:checkableBehavior="single"&gt;
        &lt;item
            android:id="@+id/nav_home"
            android:icon="@drawable/ic_menu_camera"
            android:title="@string/menu_home" /&gt;
        &lt;item
            android:id="@+id/nav_gallery"
            android:icon="@drawable/ic_menu_gallery"
            android:title="@string/menu_gallery" /&gt;
        &lt;item
            android:id="@+id/nav_slideshow"
            android:icon="@drawable/ic_menu_slideshow"
            android:title="@string/menu_slideshow" /&gt;
    &lt;/group&gt;
&lt;/menu&gt;</code></pre></div>
<p>Và dưới đây là ví dụ về option menu: thêm một menu mới với <code>id</code> và <code>title</code>.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"&gt;

    &lt;item android:id="@+id/action_intent"
        android:title="@string/action_intent" /&gt;

    &lt;item
        android:id="@+id/action_settings"
        android:orderInCategory="100"
        android:title="@string/action_settings"
        app:showAsAction="never" /&gt;
&lt;/menu&gt;</code></pre></div>
<p>Để hiển thị được menu, ta cần viết chồng hàm <code>onCreateOptionsMenu()</code> trong Activity với thông tin file XML menu vừa tạo ra ở trên.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onCreateOptionsMenu(menu: Menu): Boolean {
    menuInflater.inflate(R.menu.main, menu)
    return true
}</code></pre></div>
<p>Để bắt sự kiện người dùng chọn một mục menu, viết chồng hàm <code>onOptionsItemSelected()</code> trong Activity. Như trong ví dụ dưới đây, khi chọn menu &quot;action_intent&quot; thì ứng dụng sẽ chuyển đến ứng dụng Web tìm kiếm pizza, với các menu khác thì sẽ hiển thị message.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onOptionsItemSelected(item: MenuItem): Boolean {

    when (item.itemId) {
        R.id.action_intent -&gt; {
            val intent = Intent(Intent.ACTION_WEB_SEARCH)
            intent.putExtra(SearchManager.QUERY, "pizza")
            if (intent.resolveActivity(packageManager) != null) {
                startActivity(intent)
            }
        }
        else -&gt; Toast.makeText(this, item.title, Toast.LENGTH_LONG).show()
    ...</code></pre></div>`
    },
    {
      heading: "6.3. Fragment",
      bodyHtml: `<p>Để di chuyển đến phần giao diện khác của ứng dụng chúng ta có thể sử dụng Activity hoặc Fragment.</p>
<p>Fragment sẽ hiệu quả khi ứng dụng cần hỗ trợ chạy trên cả điện thoại và máy tính bảng. Vì máy tính bảng thường có kích thước màn hình lớn hơn điện thoại nên có thể hiển thị được nhiều thông tin hơn, vì vậy trên điện thoại có thể cần 2 Activity để hiển thị hai thông tin (ví dụ một thông tin là danh sách các mục và một thông tin là chi tiết của một mục) nhưng trên máy tính bảng thì chỉ cần một Activity là có thể hiển thị cả hai thông tin này. Để có thể tận dụng lại thiết kế cho từng thông tin thì nên sử dụng Fragment.</p>
<p>Về mặt chính thức, một fragment biểu diễn giao diện và hành vi của &quot;một phần&quot; giao diện trong một Activity. Ta có thể hiển thị nhiều frament trên một Activity, và có thể sử dụng lại Fragment ở nhiều Activity khác nhau. Mỗi Fragment cũng có vòng đời (lifecycle) riêng, nhận sự kiện người dùng riêng và ta cũng có thể thêm hoặc loại bỏ Fragment khỏi Activity trong quá trình chạy ứng dụng.</p>
<p><b>Các đặc điểm cơ bản của Fragment:</b></p>
<ul>
  <li>Phải nằm trong một Activity. Must be hosted in an activity.</li>
  <li>Lifecycle của Fragment được gắn với lifecycle của Activity chủ.</li>
  <li>Có thể thêm vào hoặc loại bỏ khi đang chạy ứng dụng.</li>
</ul>
<div class="th-note"><b>Lưu ý:</b> cần sử dụng lớp Fragment trong gói androidx (<code>androidx.fragment.app.Fragment</code>). Không sử dụng lớp Fragment trong gói android (<code>android.app.Fragment</code>).</div>`
    },
    {
      heading: "6.4. Điều hướng (Navigation) trong ứng dụng Android",
      bodyHtml: `<p>Khi ta có nhiều Fragment trong ứng dụng, ta cần biết phương pháp di chuyển giữa các Fragment này. Điều này được quản lý bởi <b>Navigation component</b>.</p>
<p>Navigation component là một tập hợp các thư viện, công cụ tích hợp trong IDE cho phép tạo ra navigation paths của ứng dụng. Kiến trúc này hoạt động tốt với cơ chế &quot;một Activity, nhiều Fragment&quot;. Gồm có 3 thành phần cơ bản, với cơ chế giống như khi chúng ta xem các chương trình truyền hình trên ti vi.</p>
<ul>
  <li><b>Navigation Graph</b>: bao gồm một tập các Fragment và Activity trong ứng dụng. Điều này tương tự danh mục các chương trình truyền hình.</li>
  <li><b>Navigation Host</b>: là container hiển thị các Fragment được mô tả trong navigation graph, tương tự như ti vi.</li>
  <li><b>Navigation Controller</b>: là phương tiện để di chuyển giữa các Fragment, tương tự như thiết bị điều khiển từ xa của ti vi.</li>
</ul>
<p>Để làm việc với Navigation component đầu tiên cần bổ sung dependencies trong file <code>build.gradle</code>. Hãy tìm phiên bản Navigation library mới nhất và cập nhật vào <code>nav_version</code>.</p>
<div class="code-block"><div class="code-head"><span>Gradle (build.gradle, under dependencies)</span></div><pre><code>implementation "androidx.navigation:navigation-fragment-ktx:$nav_version"
implementation "androidx.navigation:navigation-ui-ktx:$nav_version"</code></pre></div>
<p><b>Navigation host (NavHost)</b> là nơi chứa các Fragment. Một navigation host cần thực hiện <code>NavHost</code> interface. Nên sử dụng <code>NavHostFragment</code> là lớp đã hỗ trợ di chuyển giữa các Fragment.</p>
<p>Sử dụng thẻ <code>&lt;fragment&gt;</code> để khai báo <code>NavHostFragment</code> trong file XML layout của Activity. Một số thuộc tính quan trọng:</p>
<ul>
  <li><code>android:name</code> là tên đầy đủ của <code>NavHostFragment</code>.</li>
  <li><code>app:defaultNavHost</code> được thiết lập &quot;true&quot; để đảm bảo đồng bộ với nút Back của hệ thống.</li>
  <li><code>app:navGraph</code> trỏ đến file navigation graph.</li>
</ul>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;fragment
    android:id="@+id/nav_host"
    android:name="androidx.navigation.fragment.NavHostFragment"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    app:defaultNavHost="true"
    app:navGraph="@navigation/nav_graph_name"/&gt;</code></pre></div>
<p><b>Navigation graph</b> là file ở định dạng XML chứa tất cả các Fragment cũng như các hành động di chuyển giữa chúng. Ví dụ sau mô tả giao diện thiết kế một Navigation graph cụ thể.</p>
<p>Để thiết kế Navigation Graph, ta sử dụng Navigation Editor trong Android Studio. Ta có thể kéo thả liên kết từ Fragment này sang Fragment kia.</p>
<p>Để tạo ra một fragment thì lớp này cần thừa kế từ lớp <code>Fragment</code>. Để cung cấp giao diện cho Fragment thì ta cần viết chồng hàm <code>onCreateView()</code> như sau:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class DetailFragment : Fragment() {

    override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?,
            savedInstanceState: Bundle?): View? {
        return inflater.inflate(R.layout.detail_fragment, container, false)
    }
}</code></pre></div>
<p>Để xác định Fragment đích thì ta có thể sử dụng Navigation Editor bằng cách kéo từ fragment nguồn và thả đến fragment đích. Khi đó action này sẽ được cung cấp tự động một ID có dạng <code>action_&lt;sourceFragment&gt;_to_&lt;destinationFragment&gt;</code>. Ta cũng có thể đặt tên lại ID này.</p>
<p>Đoạn code sau mô tả ví dụ khai báo fragment trong file Navigation Graph.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;fragment
    android:id="@+id/welcomeFragment"
    android:name="com.example.android.navigation.WelcomeFragment"
    android:label="fragment_welcome"
    tools:layout="@layout/fragment_welcome" &gt;

    &lt;action
        android:id="@+id/action_welcomeFragment_to_detailFragment"
        app:destination="@id/detailFragment" /&gt;

&lt;/fragment&gt;</code></pre></div>
<p>Để có thể di chuyển đến Fragment mới, ta sử dụng <b>Navigation Controller (NavController)</b>. Trong Activity, NavController được ràng buộc chặt chẽ với navigation host. Phương thức <code>navigate</code> được gọi để di chuyển đến Fragment mới.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        ...
        val navController = findNavController(R.id.myNavHostFragment)
    }
    fun navigateToDetail() {
        navController.navigate(R.id.action_welcomeFragment_to_detailFragment)
    }
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Đoạn mã giáo trình khai báo <code>val navController</code> cục bộ bên trong <code>onCreate()</code> nên hàm <code>navigateToDetail()</code> không thể truy cập được. Cần khai báo <code>private lateinit var navController: NavController</code> ở cấp lớp (rồi gán <code>navController = findNavController(R.id.myNavHostFragment)</code> trong <code>onCreate()</code>).</div>`
    },
    {
      heading: "6.5. Truyền dữ liệu",
      bodyHtml: `<p>Dữ liệu có thể được Fragment nguồn gửi tới Fragment đích. Trong Navigation component có <b>Safe Args plugin</b> cho phép tạo đối tượng dữ liệu để truyền. Các đặc điểm của Safe Args:</p>
<ul>
  <li>Đảm bảo các tham số có kiểu dữ liệu chính xác.</li>
  <li>Cung cấp giá trị ngầm định cho tham số.</li>
  <li>Tạo lớp <code>&lt;SourceDestination&gt;Directions</code> với phương thức di chuyển cho mỗi action</li>
  <li>Tạo lớp để thiết lập các tham số cho tất cả các action</li>
  <li>Tạo lớp <code>&lt;TargetDestination&gt;Args</code> để cho phép truy nhập đến các tham số của Fragment đích.</li>
</ul>
<p>Để cài đặt thư viện Safe Args thì cần bổ sung vào hai file Gradle. Đầu tiên với file <code>build.grade</code> của project thì thêm classpath dependency cho Safe Args plugin.</p>
<div class="code-block"><div class="code-head"><span>Gradle (project build.gradle)</span></div><pre><code>buildscript {
    repositories {
        google()
    }
    dependencies {
        classpath "androidx.navigation:navigation-safe-args-gradle-plugin:$nav_version"
    }
}</code></pre></div>
<p>Tiếp theo trong file <code>build.gradle</code> của ứng dụng thì bổ sung plugin này.</p>
<div class="code-block"><div class="code-head"><span>Gradle (app build.gradle)</span></div><pre><code>apply plugin: "androidx.navigation.safeargs.kotlin"</code></pre></div>
<p><b>Các bước truyền tham số từ Fragment nguồn đến Fragment đích:</b></p>
<ul>
  <li>Khai báo tham số mà Fragment đích cần nhận.</li>
  <li>Tạo action để liên kết từ Fragment nguồn đến Fragment đích.</li>
  <li>Thiết lập tham số cần gửi đi trong phương thức action của lớp <code>&lt;Source&gt;FragmentDirections</code>.</li>
  <li>Di chuyển đến Fragment mới với action trên sử dụng Navigation Controller.</li>
  <li>Tìm lại tham số trong Fragment đích.</li>
</ul>
<p>Để định nghĩa các tham số trong Fragment đích, ta có thể sử dụng Navigation Editor. Khi đó đoạn code XML trong file Navigation Graph sẽ được bổ sung các tham số tương ứng. Một tham số sẽ cần ba thuộc tính: <code>name</code> (tên tham số), <code>argType</code> (kiểu dữ liệu của tham số) và <code>defaultValue</code> (giá trị ngầm định của tham số). Trong ví dụ này ta thiết lập hai tham số <code>number1</code> và <code>number2</code> đều thuộc kiểu float và có giá trị ngầm định là 1.0.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;fragment
    android:id="@+id/multiplyFragment"
    android:name="com.example.arithmetic.MultiplyFragment"
    android:label="MultiplyFragment" &gt;
    &lt;argument
        android:name="number1"
        app:argType="float"
        android:defaultValue="1.0" /&gt;
    &lt;argument
        android:name="number2"
        app:argType="float"
        android:defaultValue="1.0" /&gt;
&lt;/fragment&gt;</code></pre></div>
<p>Bảng sau mô tả các kiểu dữ liệu cho các tham số được hỗ trợ trong Android bao gồm các kiểu dữ liệu cơ bản như số, kiểu logic boolean, kiểu xâu ký tự string và các kiểu dữ liệu phức tạp hơn như kiểu mảng dữ liệu hay kiểu enum.</p>
<table>
  <thead>
    <tr>
      <th>Type</th>
      <th>Type Syntax (<code>app:argType=&lt;type&gt;</code>)</th>
      <th>Supports Default Values</th>
      <th>Supports Null Values</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Integer</td>
      <td><code>"integer"</code></td>
      <td>Yes</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Float</td>
      <td><code>"float"</code></td>
      <td>Yes</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Long</td>
      <td><code>"long"</code></td>
      <td>Yes</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Boolean</td>
      <td><code>"boolean"</code></td>
      <td>Yes (<code>"true"</code> or <code>"false"</code>)</td>
      <td>No</td>
    </tr>
    <tr>
      <td>String</td>
      <td><code>"string"</code></td>
      <td>Yes</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Array</td>
      <td>above type + <code>"[]"</code><br>(for example, <code>"string[]"</code>, <code>"long[]"</code>)</td>
      <td>Yes (only <code>"@null"</code>)</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Enum</td>
      <td>Fully qualified name of the enum</td>
      <td>Yes</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Resource reference</td>
      <td><code>"reference"</code></td>
      <td>Yes</td>
      <td>No</td>
    </tr>
  </tbody>
</table>
<p>Việc tạo ra action để liên kết từ Fragment nguồn đến Fragment đích đã được mô tả ở trên. Dưới đây là một ví dụ cụ thể với action từ <code>InputFragment</code> tới <code>MultiplyFragment</code>.</p>
<div class="code-block"><div class="code-head"><span>XML (nav_graph.xml)</span></div><pre><code>&lt;fragment
    android:id="@+id/fragment_input"
    android:name="com.example.arithmetic.InputFragment"&gt;

    &lt;action
        android:id="@+id/action_to_multiplyFragment"
        app:destination="@id/multiplyFragment" /&gt;

&lt;/fragment&gt;</code></pre></div>
<p>Để di chuyển sang Fragment mới, ta gọi hàm action trên lớp Direction (lớp này được tự động tạo ra, ví dụ <code>InputFragmentDirections</code>). Vì Fragment đích (<code>MultiplyFragment</code>) yêu cầu 2 tham số, vì vậy ta cũng cần truyền hai tham số vào hàm action. Sau đó gọi <code>navigate()</code> trên đối tượng NavController.</p>
<p>Trong ví dụ này, ta đang sử dụng cơ chế data binding trong fragment.</p>
<div class="code-block"><div class="code-head"><span>Kotlin (InputFragment.kt)</span></div><pre><code>override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
    super.onViewCreated(view, savedInstanceState)
    binding.button.setOnClickListener {
        val n1 = binding.number1.text.toString().toFloatOrNull() ?: 0.0
        val n2 = binding.number2.text.toString().toFloatOrNull() ?: 0.0

        val action = InputFragmentDirections.actionToMultiplyFragment(n1, n2)
        view.findNavController().navigate(action)
    }
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Trong Kotlin, giá trị mặc định <code>?: 0.0</code> có kiểu <code>Double</code> nên <code>n1</code>, <code>n2</code> sẽ được suy luận thành kiểu chung (<code>Any</code>/<code>Number</code>) thay vì <code>Float</code>. Phải sửa thành <code>?: 0.0f</code> để khớp với tham số kiểu <code>float</code> của <code>actionToMultiplyFragment(n1, n2)</code>.</div>
<p>Cuối cùng ta cần tìm lại các tham số trong Fragment đích. <code>MultiplyFragmentArgs</code> cũng là lớp được tạo ra tự động để nhận các tham số này. <code>navArgs</code> đến từ <code>androidx.navigation.fragment.navArgs</code>. Sau khi giao diện Fragment được tạo ra thì ta đã có thể truy cập và sử dụng các tham số này. Trong ví dụ này, ta cập nhật TextView bằng tích của hai số nhận được.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MultiplyFragment : Fragment() {
    val args: MultiplyFragmentArgs by navArgs()
    lateinit var binding: FragmentMultiplyBinding
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        val number1 = args.number1
        val number2 = args.number2
        val result = number1 * number2
        binding.output.text = "\${number1} * \${number2} = \${result}"
    }
}</code></pre></div>`
    },
    {
      heading: "6.6. Back Stack",
      bodyHtml: `<p>Hãy cùng tìm hiểu về một khái niệm khác mà bạn sẽ gặp phải khi xử lý điều hướng ứng dụng: ngăn xếp <b>back stack</b>. Trong ứng dụng của bạn, Android theo dõi các hoạt động bạn đã mở dưới dạng một tập hợp các hoạt động trong một ngăn xếp, được gọi là ngăn xếp back stack.</p>
<p>Khi ứng dụng của bạn chạy lần đầu, Activity đầu tiên sẽ được thêm vào ngăn xếp backstack. Khi bạn duyệt qua các phần trong ứng dụng, Android có phương pháp &quot;vào sau, ra trước&quot; (&quot;last in, first out&quot;) để theo dõi các Activity đã truy cập. Android sẽ thêm Activity được truy cập gần đây nhất lên đầu ngăn xếp.</p>
<ul>
  <li><b>Trạng thái 1:</b> Một Activity mới (Activity 2) được bắt đầu và được thêm vào đầu ngăn xếp. Activity 2 hiện đã lấy focus và người dùng có thể tương tác.</li>
  <li><b>Trạng thái 2:</b> Khi bạn bắt đầu một Activity khác (Activity 3), Activity này sẽ được thêm vào đầu ngăn xếp. Activity 2 bị dừng và Activity 3 bây giờ có focus.</li>
  <li><b>Trạng thái 3:</b> Khi bạn nhấn nút Back, Android sẽ đẩy Activity 3 ra khỏi ngăn xếp và kết thúc. Activity 2 hiện đã ở trên cùng của ngăn xếp và được tiếp tục.</li>
</ul>
<p>Hơn nữa, khi sử dụng fragment với thành phần Navigation, cũng có một back stack các fragment được duy trì khi chúng ta duyệt qua các fragment khác nhau trong ứng dụng. Trong ví dụ này:</p>
<ul>
  <li><b>Trạng thái 1:</b> Chúng ta bắt đầu với Activity 2 hiển thị Fragment 1 (Activity 1 hiện đang dừng và ở chế độ nền - background).</li>
  <li><b>Trạng thái 2:</b> Sau đó, trong Activity 2, chúng ta điều hướng đến một Fragment khác (Fragment 2), Fragment này sẽ được thêm vào đầu ngăn xếp trong Activity của nó.</li>
  <li><b>Trạng thái 3:</b> Khi bạn chạm vào nút Back, Fragment 2 sẽ được đẩy ra khỏi Back Stack và Fragment 1 sẽ trở thành Fragment đang hoạt động một lần nữa.</li>
</ul>
<p>Lưu ý rằng mặc dù Fragment có vòng đời riêng trong Activity chủ, nhưng vòng đời của chúng lại gắn liền trực tiếp với vòng đời của Activity.</p>`
    },
    {
      heading: "6.7. Tổng kết",
      bodyHtml: `<p>Trong chương 6, bạn đã tìm hiểu:</p>
<ul>
  <li>Sử dụng explicit và implicit intent để điều hướng giữa các Activity.</li>
  <li>Cấu trúc lại giao diện ứng dụng sử dụng fragment.</li>
  <li>Điều hướng các Fragment với NavGraph, NavHost, và NavController.</li>
  <li>Sử dụng Safe Args để truyền dữ liệu giữa các Fragment.</li>
  <li>Android lưu trữ một ngăn xếp Back Stack chứa tất cả các đích đến mà bạn đã truy cập, với mỗi đích đến mới sẽ được đẩy vào ngăn xếp.</li>
</ul>`
    }
  ],
  examTraps: [
    "Khi dùng Intent mở ứng dụng bên ngoài (explicit với action string hoặc implicit), luôn kiểm tra intent.resolveActivity(packageManager) != null trước khi gọi startActivity(intent).",
    "Phải dùng androidx.fragment.app.Fragment, không dùng android.app.Fragment.",
    "Trong Navigation Component: Navigation Graph giống danh mục chương trình TV, Navigation Host (NavHostFragment) giống TV, Navigation Controller (NavController) giống điều khiển từ xa. Nhớ đặt app:defaultNavHost=\"true\" để đồng bộ với nút Back.",
    "Hiển thị options menu bằng onCreateOptionsMenu() (dùng menuInflater.inflate) và xử lý chọn mục menu bằng onOptionsItemSelected().",
    "Safe Args tạo lớp &lt;SourceDestination&gt;Directions ở nguồn và &lt;TargetDestination&gt;Args ở đích (dùng by navArgs() từ androidx.navigation.fragment.navArgs). Phải khai báo plugin ở cả 2 file build.gradle (project và app).",
    "Back Stack hoạt động theo cơ chế LIFO (vào sau, ra trước); Fragment có back stack riêng trong Activity chủ nhưng vòng đời gắn trực tiếp với vòng đời của Activity."
  ]
});
