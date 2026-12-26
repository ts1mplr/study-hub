window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 8,
  title: "Kiến trúc ứng dụng (Tầng giao diện)",
  slide: "Giáo trình · Ch.8",
  pages: "tr. 125–137",
  shortChapter: 8,
  quizChapter: 8,
  summary: "Giới thiệu technical debt, Android Jetpack và nguyên tắc separation of concerns trong kiến trúc ứng dụng (MVVM, MVI); cách sử dụng ViewModel (abstract class, onCleared(), delegate by viewModels()) với ứng dụng mẫu KabaddiKounter; tích hợp Data Binding với layout XML; quan sát dữ liệu tự động qua LiveData/MutableLiveData (Observer, lifecycleOwner) và biến đổi dữ liệu với Transformations.map().",
  sections: [
    {
      heading: "8.1. Kiến trúc ứng dụng Android",
      bodyHtml: `<p>Khi bạn đưa các giải pháp vá lỗi ngắn hạn vào ứng dụng (thay vì làm việc theo kế hoạch và áp dụng best practices), ứng dụng của bạn có thể bắt đầu tích lũy <b>technical debt</b>. Technical debt là chi phí cho việc phải làm lại trong tương lai, do đã bỏ qua những công việc lẽ ra nên được thực hiện ngay từ đầu.</p>
<p>Technical debt có thể phát sinh từ các yếu tố bên ngoài như hạn chót cho một tính năng, một bài tập ở trường, hoặc một lỗi khẩn cấp cần được sửa gấp. Một chuỗi các bản vá nhanh có thể trông như một giải pháp dễ dàng, và trong một số trường hợp hiếm hoi thì việc chọn cách sửa tạm có thể chấp nhận được. Tuy nhiên, với những dự án có nhiều mốc (milestone), việc không cân nhắc kỹ các quyết định thiết kế khi phạm vi dự án mở rộng có thể gây hại về lâu dài.</p>
<p>Mặc dù một số technical debt là không thể tránh khỏi, chiến lược tốt nhất là nhận thức được nó và cố gắng giảm thiểu bằng cách tuân thủ best practices.</p>
<p>Các ví dụ về quyết định ngắn hạn trong Android có thể dẫn đến technical debt, và làm cho việc mở rộng ứng dụng trở nên khó khăn, thiếu linh hoạt và kém khả năng mở rộng:</p>
<ul>
  <li>Tuỳ biến ứng dụng cho một thiết bị cụ thể thay vì tính đến nhiều thiết bị khác nhau → giới hạn phạm vi người dùng mà ứng dụng có thể tiếp cận.</li>
  <li>Sao chép và dán code của bên thứ ba vào file mà không thực sự hiểu nó → dễ gây xung đột và lỗi không mong muốn.</li>
  <li>Đặt toàn bộ business logic vào file Activity → khiến file trở nên quá lớn và khó quản lý.</li>
  <li>Hardcode các chuỗi hiển thị với người dùng trong code → gây khó khăn cho việc localization sang các ngôn ngữ khác.</li>
</ul>
<p>Trong các nội dung tiếp theo, chúng ta sẽ tập trung vào app architecture. Một app architecture tốt sẽ đảm bảo rằng ứng dụng của bạn có thể mở rộng, đáng tin cậy và dễ quản lý. Khi có một cấu trúc rõ ràng quy định nơi mà business logic thuộc về trong ứng dụng, code sẽ dễ hiểu hơn và các lập trình viên có thể dễ dàng cộng tác cũng như duy trì tính nhất quán giữa các module.</p>
<p>Để giúp bạn xây dựng ứng dụng với app architecture tốt, chúng ta sẽ sử dụng <b>Android Jetpack</b>. Thực tế, bạn đã từng dùng các thư viện Jetpack khi làm việc với <code>ConstraintLayout</code>, <code>RecyclerView</code>, và các thư viện trong gói <code>androidx.*</code>.</p>
<div class="th-def">
  <b>Android Jetpack</b> là một tập hợp các thư viện, công cụ, và tài liệu hướng dẫn giúp bạn viết các ứng dụng chất lượng cao một cách dễ dàng hơn. Các thành phần này giúp bạn tuân thủ best practices, giảm bớt việc viết boilerplate code, và đơn giản hóa các tác vụ phức tạp. Hướng dẫn về kiến trúc app trong Jetpack (Jetpack guide) được liên kết bên dưới là một tài liệu rất hữu ích.
</div>
<p>Hướng dẫn “Guide to app architecture” trong Jetpack nói về các nguyên tắc kiến trúc phổ biến cần tuân thủ. Một trong số đó là <b>phân tách mối quan tâm</b> (separation of concerns). Hình minh họa này không chỉ ra một mẫu thiết kế cụ thể nào cần tuân theo, nhưng nó cho thấy một cách cơ bản để tách biệt và cô lập các phần xử lý công việc.</p>
<p>Activity hoặc Fragment chịu trách nhiệm hiển thị dữ liệu, ghi nhận input từ người dùng và các sự kiện từ hệ thống Android. Nó đóng vai trò như một <b>controller cho UI</b>.</p>
<p><code>ViewModel</code> chứa toàn bộ dữ liệu cần thiết để vẽ UI, cũng như các hàm để giữ cho UI luôn được cập nhật. Sau này trong bài học, chúng ta sẽ nói kỹ hơn về cách <code>LiveData</code> có thể giúp bạn giữ cho UI luôn cập nhật.</p>
<p>Trong các bài giảng tiếp theo, chúng ta sẽ thảo luận về những thành phần cụ thể kiểm soát cách chúng ta cung cấp dữ liệu cho ViewModel.</p>
<p>Có thể bạn đã từng nghe đến các mẫu thiết kế kiến trúc như <b>MVVM</b> (Model–View–ViewModel), <b>MVI</b> (Model–View–Interactor), và nhiều mẫu khác. Những mẫu thiết kế này đưa ra định hướng tổng quát về cách ứng dụng của bạn nên được tổ chức.</p>
<p>Các thành phần kiến trúc trong thư viện Jetpack cung cấp cho bạn những công cụ cụ thể để triển khai các mẫu thiết kế đó. Trong bài học này, chúng ta sẽ tập trung vào các thành phần kiến trúc đó.</p>`
    },
    {
      heading: "8.2. ViewModel",
      bodyHtml: `<p>Trong sơ đồ trước, bạn có thể đã chú ý đến lớp <code>ViewModel</code>, vốn là một phần của các thành phần kiến trúc Android. Hãy cùng thảo luận tại sao chúng ta cần lớp này.</p>
<p>Framework Android quản lý vòng đời của các UI controller như Activity và Fragment. Framework có thể quyết định huỷ hoặc tạo lại một UI controller để phản ứng với các hành động của người dùng hoặc các sự kiện hệ thống nằm ngoài tầm kiểm soát của bạn. Nếu hệ thống huỷ hoặc tạo lại UI controller, mọi dữ liệu tạm thời lưu trong đó sẽ bị mất.</p>
<p>Bởi vì các UI controller chủ yếu chịu trách nhiệm hiển thị thông tin cho người dùng và xử lý các sự kiện nhập liệu, chúng ta không muốn chất thêm trách nhiệm quản lý dữ liệu cho chúng. Do đó, chúng ta cần một thực thể riêng để quản lý dữ liệu, và đó chính là <code>ViewModel</code>.</p>
<p>Thêm dependency sau vào <code>build.gradle (Module: app)</code>:</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>dependencies {
     def lifecycle_version = "2.8.0"
     implementation "androidx.lifecycle:lifecycle-viewmodel-ktx:$lifecycle_version"
     implementation "androidx.lifecycle:lifecycle-livedata-ktx:$lifecycle_version"
     implementation "androidx.lifecycle:lifecycle-runtime-ktx:$lifecycle_version"
}</code></pre></div>
<p><code>ViewModel</code> là lớp chịu trách nhiệm chuẩn bị và quản lý dữ liệu cho UI, còn Activity hoặc Fragment sẽ hiển thị dữ liệu từ <code>ViewModel</code>. Tuy nhiên, <code>ViewModel</code> không nên giữ tham chiếu trực tiếp tới các view trong cây view, hoặc tham chiếu tới chính Activity hay Fragment. Điều này giúp tách biệt việc quản lý dữ liệu ra khỏi logic của UI controller.</p>
<p>Các đối tượng <code>ViewModel</code> được gắn với một <code>Lifecycle</code> (mỗi Activity và Fragment đều có <code>Lifecycle</code>). Các <code>ViewModel</code> sẽ tự động được giữ lại khi có thay đổi cấu hình, nhờ vậy dữ liệu mà chúng lưu giữ vẫn sẵn sàng cho instance tiếp theo của Activity hoặc Fragment. <code>ViewModel</code> sẽ ở trong bộ nhớ cho đến khi <code>Lifecycle</code> mà nó gắn với bị huỷ hoàn toàn.</p>
<p>Sơ đồ này minh họa vòng đời của một <code>ViewModel</code> song song với Activity liên kết của nó, khi Activity trải qua các thay đổi vòng đời khác nhau. <code>ViewModel</code> vẫn được giữ lại ngay cả khi có thay đổi cấu hình (khi Activity bị huỷ và tạo lại).</p>
<div class="th-note">Lưu ý rằng chúng ta không còn cần phải thủ công lưu và khôi phục trạng thái từ <code>Bundle</code> nữa, bởi vì ta có thể lấy lại cùng một instance của <code>ViewModel</code> sau khi thay đổi cấu hình và thiết lập lại UI. <code>ViewModel</code> sẽ tồn tại trong bộ nhớ cho đến khi Activity kết thúc, và sau đó phương thức <code>onCleared()</code> của <code>ViewModel</code> sẽ được gọi để dọn dẹp tài nguyên.</div>
<p>Để thấy cách <code>ViewModel</code> được sử dụng trong một ứng dụng, hãy cùng xem một số bước cần thiết để tạo một ứng dụng ghi điểm cho môn <b>Kabaddi</b> — một môn thể thao đối kháng phổ biến ở Nam Á. Trong Kabaddi, có hai đội, mỗi đội gồm bảy người chơi, và điểm số được cộng theo bội số +1 hoặc +2 cho một trong hai đội.</p>
<p>Trước khi chúng ta xem code để tạo một <code>ViewModel</code>, cần lưu ý rằng <code>ViewModel</code> là một <b>abstract class</b> trong Kotlin. Nếu bạn còn nhớ từ các bài học Kotlin trước, một abstract class thì không thể được khởi tạo trực tiếp, mà phải được kế thừa. Nó có phương thức protected <code>onCleared()</code>, được gọi khi <code>ViewModel</code> không còn được sử dụng và sẽ bị huỷ.</p>
<p>Để tạo một <code>ViewModel</code> cho ứng dụng <b>KabaddiKounter</b>, trước tiên hãy tạo lớp <code>ScoreViewModel</code> kế thừa từ <code>ViewModel</code> trừu tượng. <code>ScoreViewModel</code> sẽ lưu trữ hai điểm số kiểu <code>Int</code>, một cho đội A và một cho đội B.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class ScoreViewModel : ViewModel() {
     var scoreA : Int = 0
     var scoreB : Int = 0
     fun incrementScore(isTeamA: Boolean) {
          if (isTeamA) {
               scoreA++
          }
          else {
               scoreB++
          }
     }
}</code></pre></div>
<p>Trong <code>MainActivity</code>, hãy sử dụng Kotlin property delegate <code>by viewModels()</code> (từ thư viện <code>activity-ktx</code>) để lấy <code>ScoreViewModel</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity() {
     // Delegate provided by androidx.activity.viewModels
     val viewModel: ScoreViewModel by viewModels()

     override fun onCreate(savedInstanceState: Bundle?) {
          ...
          val scoreViewA: TextView = findViewById(R.id.scoreA)
          scoreViewA.text = viewModel.scoreA.toString()
     }
}</code></pre></div>
<p>Chúng ta thêm một click listener cho nút +1 của đội A, thao tác này sẽ tăng điểm bằng cách gọi đến <code>ViewModel</code>. Sau đó, ta cập nhật <code>TextView</code> với điểm số mới. Chúng ta sẽ cải tiến sau để không phải tự cập nhật <code>TextView</code> thủ công nữa.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val scoreViewA: TextView = findViewById(R.id.scoreA)
val plusOneButtonA: Button = findViewById(R.id.plusOne_teamA)

plusOneButtonA.setOnClickListener {
     viewModel.incrementScore(true)
     scoreViewA.text = viewModel.scoreA.toString()
}</code></pre></div>`
    },
    {
      heading: "8.3. Data Binding",
      bodyHtml: `<p>Các đối tượng <code>ViewModel</code> lưu giữ dữ liệu trong ứng dụng của bạn. Trong layout, sẽ đơn giản hơn nếu instance của <code>ViewModel</code> có thể giao tiếp trực tiếp với các View, mà không cần phụ thuộc vào UI controller như một tầng trung gian.</p>
<p>Bằng cách truyền các đối tượng <code>ViewModel</code> vào data binding, bạn có thể tự động hoá một phần việc giao tiếp giữa các View và <code>ViewModel</code>.</p>
<p>Kiến trúc không sử dụng data binding / Sử dụng data binding (xem sơ đồ trong giáo trình).</p>
<p>Chúng ta có thể sử dụng một <code>ViewModel</code> trong layout XML giống như bất kỳ đối tượng nào khác. Lưu ý rằng việc khai báo này không tự động bind một <code>ViewModel</code>. Nó chỉ khai báo rằng sẽ có một <code>ScoreViewModel</code> được expose cho binding này.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;layout&gt;
   &lt;data&gt;
         &lt;variable
              name="viewModel"
              type="com.example.kabaddikounter.ScoreViewModel" /&gt;
   &lt;/data&gt;
   &lt;ConstraintLayout .. /&gt;
&lt;/layout&gt;</code></pre></div>
<p>Đây là nơi chúng ta thực sự gắn một <code>ViewModel</code> vào binding.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity() {
     val viewModel: ScoreViewModel by viewModels()
     override fun onCreate(savedInstanceState: Bundle?) {
          super.onCreate(savedInstanceState)
          val binding: ActivityMainBinding = DataBindingUtil.setContentView(this,
               R.layout.activity_main)
          binding.viewModel = viewModel
          ...</code></pre></div>
<p>Sau khi hoàn tất bước binding, chúng ta có thể sử dụng <code>ViewModel</code> đó trong một biểu thức data binding trong layout XML. Khi view được inflate lần đầu, <code>TextView</code> này sẽ phản ánh đúng điểm số của Team A.</p>
<p>Trong file <code>activity_main.xml</code>:</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;TextView
     android:id="@+id/scoreViewA"
     android:text="@{viewModel.scoreA.toString()}" /&gt;
          ...</code></pre></div>
<p>Khi nút được bấm, chúng ta vẫn cần cập nhật <code>TextView</code> vì thuộc tính <code>android:text</code> của <code>TextView</code> chỉ được thiết lập khi view được khởi tạo. Nó không tự cập nhật khi <code>ViewModel</code> thay đổi. Chúng ta sẽ xử lý vấn đề đó ở phần tiếp theo.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onCreate(savedInstanceState: Bundle?) {
     ...
   val binding: ActivityMainBinding = DataBindingUtil.setContentView(this,
           R.layout.activity_main)

    binding.plusOneButtonA.setOnClickListener {
         viewModel.incrementScore(true)
         binding.scoreViewA.text = viewModel.scoreA.toString()
    }
}</code></pre></div>`
    },
    {
      heading: "8.4. LiveData",
      bodyHtml: `<p>Mẫu thiết kế observer mô tả việc một đối tượng (subject hoặc observable) duy trì danh sách các đối tượng phụ thuộc (observers) để thông báo khi trạng thái của subject thay đổi.</p>
<p>Data binding đã giúp giảm bớt một số phép gán và lời gọi hàm trong UI của chúng ta. Tuy vậy, chúng ta vẫn phải chủ động cập nhật các View khi giá trị trong <code>ViewModel</code> thay đổi. Có một cách tốt hơn.</p>
<p>Mẫu thiết kế observer quy định cách giao tiếp giữa một đối tượng observable (hay còn gọi là subject của việc quan sát) và các observer. Một observable sẽ thông báo cho các observer khi có sự thay đổi trong trạng thái của nó.</p>
<div class="th-def">
  Trong ứng dụng của chúng ta, chúng ta sẽ sử dụng <b>LiveData</b>, một data holder có khả năng quan sát (observable) và nhận biết vòng đời (lifecycle-aware). Về cơ bản, <code>LiveData</code> là một lớp bao bọc quanh bất kỳ kiểu dữ liệu nào. Ví dụ: <code>LiveData&lt;Int&gt;</code> có thể chứa một giá trị kiểu <code>Int</code>. Vì dữ liệu đã được bao bọc bởi <code>LiveData</code>, chúng ta có thể quan sát các thay đổi của dữ liệu đó.
</div>
<p>Theo mẫu thiết kế observer mà chúng ta vừa nhắc đến, <code>LiveData</code> đóng vai trò là observable, và ta có thể thêm các observer để lắng nghe sự thay đổi dữ liệu. Các observer này sẽ là các UI Controller như Activity hoặc Fragment, những thành phần muốn biết khi dữ liệu thay đổi để cập nhật UI. Các lớp <code>LiveData</code> đóng vai trò quan trọng trong việc truyền dữ liệu từ <code>ViewModel</code> tới Fragment hoặc Activity.</p>
<p>Khi nhìn vào phương thức, hãy lưu ý rằng một <code>Observer</code> được thêm cùng với một <code>LifecycleOwner</code>, và <code>Observer</code> chỉ nhận cập nhật khi <code>LifecycleOwner</code> đang ở trạng thái active.</p>
<p><code>LiveData</code> không có các phương thức public để cập nhật dữ liệu bên trong, bạn có thể xem nó như dạng “chỉ đọc”. Ngược lại, lớp <code>MutableLiveData</code> cung cấp các phương thức public là <code>setValue(T)</code> và <code>postValue(T)</code>.</p>
<p>Trong thực tế, <code>MutableLiveData</code> thường được khai báo như một biến private trong <code>ViewModel</code>, và sau đó <code>ViewModel</code> chỉ expose một đối tượng <code>LiveData</code> bất biến ra ngoài cho các observer. Điều này đảm bảo nguyên tắc separation of concerns: <code>ViewModel</code> chịu trách nhiệm triển khai logic và cập nhật <code>MutableLiveData</code>, trong khi vai trò của UI chỉ đơn thuần là phản ứng lại với những thay đổi giá trị trong <code>LiveData</code>.</p>
<table>
  <thead>
    <tr>
      <th><code>LiveData&lt;T&gt;</code></th>
      <th><code>MutableLiveData&lt;T&gt;</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <ul>
          <li>Dùng để quan sát dữ liệu.</li>
          <li>Chỉ có thể đọc dữ liệu, không thể thay đổi giá trị bên trong.</li>
          <li>Thường được expose ra ngoài từ ViewModel để UI quan sát.</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Kế thừa từ <code>LiveData&lt;T&gt;</code>.</li>
          <li>Có thể ghi dữ liệu thông qua <code>setValue(T)</code> hoặc <code>postValue(T)</code>.</li>
          <li>Thường được khai báo private trong ViewModel để giữ quyền cập nhật dữ liệu.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>
<p>Ở đây, chúng ta đã cập nhật code của <code>ViewModel</code> để sử dụng <code>LiveData</code>. Chúng ta không muốn bất kỳ đối tượng hoặc observer bên ngoài nào có thể thay đổi điểm số, vì vậy ta dùng một <code>MutableLiveData</code> dạng private và một <code>LiveData</code> dạng public (không thể bị gán lại). Lưu ý rằng biến <code>_scoreA</code> được khởi tạo thành 1 <code>MutableLiveData</code> chứa giá trị <code>Int</code> bằng 0. Khi cần tăng điểm, ta chỉ thay đổi <code>_scoreA</code>. Nếu bất kỳ bên ngoài nào truy cập thuộc tính <code>scoreA</code> công khai, lớp sẽ trả về <code>_scoreA</code> dưới dạng một <code>LiveData</code> bất biến.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class ScoreViewModel : ViewModel() {

     private val _scoreA = MutableLiveData&lt;Int&gt;(0)
     val scoreA: LiveData&lt;Int&gt;
          get() = _scoreA

     fun incrementScore(isTeamA: Boolean) {
          if (isTeamA) {
                _scoreA.value = _scoreA.value!! + 1
          }
          ...</code></pre></div>
<p>Bây giờ khi đã thiết lập xong, chúng ta có thể tạo một observer để theo dõi <code>scoreA</code> và cập nhật <code>TextView</code> tương ứng trên màn hình mỗi khi người dùng nhấn nút +1. Lưu ý rằng chúng ta có thể sử dụng phiên bản SAM của interface <code>Observer</code> (<code>onChanged(t: T)</code> được chuyển đổi thành SAM).</p>
<p>Thiết lập sự kiện click để tăng điểm trong <code>ViewModel</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>binding.plusOneButtonA.setOnClickListener {
     viewModel.incrementScore(true)
}</code></pre></div>
<p>Tạo observer để cập nhật điểm số của đội A trên màn hình:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val scoreA_Observer = Observer&lt;Int&gt; { newValue -&gt;
     binding.scoreViewA.text = newValue.toString()
}</code></pre></div>
<p>Thêm observer vào <code>scoreA</code> LiveData trong <code>ViewModel</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>viewModel.scoreA.observe(this, scoreA_Observer)</code></pre></div>
<p>Trong các mục tiếp theo, chúng ta sẽ xem trạng thái cuối cùng của code khi đã tích hợp <code>LiveData</code>. Với cách này, chúng ta đã giảm đáng kể lượng code cần viết để giữ cho UI luôn đồng bộ với dữ liệu.</p>
<p>Chúng ta gán thuộc tính <code>text</code> của <code>TextView</code> trực tiếp bằng biến <code>ViewModel</code>. Cách này sẽ loại bỏ nhu cầu phải viết observer cho <code>LiveData</code>.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;layout&gt;
    &lt;data&gt;
         &lt;variable
              name="viewModel"
              type="com.example.kabaddikounter.ScoreViewModel" /&gt;
    &lt;/data&gt;
    &lt;ConstraintLayout ..&gt;
         &lt;TextView ...
              android:id="@+id/scoreViewA"
              android:text="@{viewModel.scoreA.toString()}" /&gt;
         ...
   &lt;/ConstraintLayout&gt;
&lt;/layout&gt;</code></pre></div>
<p>Chúng ta gán <code>viewModel</code> cho đối tượng <code>binding</code>, đồng thời chỉ định activity hiện tại làm <code>lifecycleOwner</code>.</p>
<div class="th-note">Lưu ý rằng lúc này chúng ta không còn cần đối tượng observer. Chúng ta cũng không cần cập nhật <code>TextView</code> điểm số thủ công khi nút +1 được nhấn.</div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MainActivity : AppCompatActivity() {
     val viewModel: ScoreViewModel by viewModels()
     override fun onCreate(savedInstanceState: Bundle?) {
          super.onCreate(savedInstanceState)
          val binding: ActivityMainBinding = DataBindingUtil
          .setContentView(this, R.layout.activity_main)
          binding.viewModel = viewModel
          binding.lifecycleOwner = this
          binding.plusOneButtonA.setOnClickListener {
               viewModel.incrementScore(true)
          }</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Đoạn mã <code>MainActivity</code> trong giáo trình gốc bị cắt thiếu hai dấu ngoặc nhọn đóng <code>}</code> ở cuối (cho phương thức <code>onCreate()</code> và lớp <code>MainActivity</code>).</div>
<p>Giờ đây, mọi thay đổi đối với điểm số của đội A hoặc đội B sẽ tự động cập nhật các <code>TextView</code> trong layout. Mỗi khi phương thức <code>incrementScore()</code> được gọi, thay đổi sẽ được phản ánh ngay lập tức trên UI.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class ScoreViewModel : ViewModel() {
     private val _scoreA = MutableLiveData&lt;Int&gt;(0)
     val scoreA : LiveData&lt;Int&gt;
          get() = _scoreA
     private val _scoreB = MutableLiveData&lt;Int&gt;(0)
     val scoreB : LiveData&lt;Int&gt;
          get() = _scoreB
     fun incrementScore(isTeamA: Boolean) {
          if (isTeamA) {
               _scoreA.value = _scoreA.value!! + 1
          } else {
               _scoreB.value = _scoreB.value!! + 1
          }
     }
}</code></pre></div>`
    },
    {
      heading: "8.5. Transform LiveData",
      bodyHtml: `<p>Chúng ta có thể sử dụng các phương thức <b>Transformation</b> để thao tác dữ liệu trên <code>LiveData</code> gốc và trả về một đối tượng <code>LiveData</code>. Những phép biến đổi này sẽ không được tính toán trừ khi có một observer đang quan sát <code>LiveData</code> được trả về.</p>
<p>Các phương thức này nhận vào hai tham số:</p>
<ul>
  <li><code>source LiveData</code> (nguồn dữ liệu gốc).</li>
  <li>Một <code>function</code> dùng để thao tác dữ liệu từ source <code>LiveData</code>.</li>
</ul>
<p>Trong đoạn code này, giả sử một trận đấu kết thúc khi một đội đạt 10 điểm. Hàm <code>map</code> sẽ quan sát <code>scoreA</code> trong <code>ViewModel</code> và tạo ra một <code>LiveData</code> mới chứa một chuỗi <code>String</code>. Đối tượng <code>LiveData</code> này có thể được quan sát để kích hoạt thay đổi trong UI.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val result: LiveData&lt;String&gt; = Transformations.map(viewModel.scoreA) {
     x -&gt; if (x &gt; 10) "A Wins" else ""
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Có hai điểm cần lưu ý ở đoạn mã giáo trình gốc: (1) Phần văn bản ghi <i>"đạt 10 điểm"</i> nhưng điều kiện trong code viết <code>x &gt; 10</code> (chỉ đúng từ 11 điểm trở lên — muốn tính cả mốc 10 điểm phải dùng <code>x &gt;= 10</code>). (2) Lớp <code>Transformations.map(...)</code> đã bị gỡ bỏ từ <code>lifecycle-livedata-ktx</code> 2.6.0 trở lên; với <code>lifecycle_version = "2.8.0"</code> ở mục 8.2, cần dùng extension function <code>viewModel.scoreA.map { x -&gt; ... }</code> (import từ <code>androidx.lifecycle.map</code>).</div>`
    },
    {
      heading: "8.6. Tóm tắt chương",
      bodyHtml: `<p>Trong bài học 8, bạn đã học cách:</p>
<ul>
  <li>Tuân theo thiết kế kiến trúc ứng dụng tốt và nguyên tắc separation of concerns để giúp ứng dụng dễ bảo trì hơn và giảm technical debt.</li>
  <li>Tạo một <code>ViewModel</code> để lưu dữ liệu tách biệt khỏi UI controller.</li>
  <li>Sử dụng <code>ViewModel</code> cùng với data binding để tạo UI phản hồi nhanh hơn với ít code hơn.</li>
  <li>Sử dụng observer để tự động nhận cập nhật từ <code>LiveData</code>.</li>
</ul>`
    }
  ],
  examTraps: [
    "ViewModel KHÔNG được giữ tham chiếu trực tiếp tới các View, Activity hoặc Fragment để tránh vi phạm phân tách mối quan tâm và rò rỉ bộ nhớ.",
    "ViewModel là abstract class nên không khởi tạo trực tiếp mà phải kế thừa; phương thức protected onCleared() được gọi khi Lifecycle gắn với ViewModel bị huỷ hoàn toàn (không bị gọi khi chỉ xoay màn hình).",
    "Khi kết hợp Data Binding với LiveData, BẮT BUỘC phải gán binding.lifecycleOwner = this (trong Activity) nếu không UI sẽ không tự cập nhật khi LiveData thay đổi.",
    "Phân biệt LiveData&lt;T&gt; (chỉ đọc, expose public ra UI) và MutableLiveData&lt;T&gt; (ghi qua setValue(T)/postValue(T), khai báo private bên trong ViewModel).",
    "Transformations.map() mang tính lazy: phép biến đổi sẽ KHÔNG được tính toán trừ khi có ít nhất một observer đang quan sát LiveData kết quả."
  ]
});
