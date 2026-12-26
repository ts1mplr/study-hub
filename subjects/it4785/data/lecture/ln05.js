window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 5,
  title: "Bố cục - Layout",
  slide: "Giáo trình · Ch.5",
  pages: "tr. 76–95",
  shortChapter: 4,
  quizChapter: 4,
  summary: "Nguyên lý hiển thị giao diện Android (dp, mật độ màn hình, 3 bước Measure/Layout/Draw, margin vs padding), thiết kế giao diện phẳng và hiệu năng cao với ConstraintLayout (ràng buộc tương đối, bias, match_constraint 0dp, Chains, Guideline, Group), giảm findViewById bằng Data binding, và hiển thị danh sách lớn hiệu quả bằng RecyclerView (Adapter, ViewHolder, LayoutManager).",
  sections: [
    {
      heading: "5.1. Layout trong Android",
      bodyHtml: `<p>Các thiết bị chạy Android rất đa dạng, từ điện thoại, máy tính bảng, đồng hồ, ti vi, ... và vì vậy có kích thước màn hình và độ phân giải cũng rất đa dạng. Do vậy chúng ta cần phải xem xét đến tính ổn định giao diện của ứng dụng khi chạy trên các thiết bị mục tiêu.</p>
<p><b>Density-independent pixels (dp):</b> Không giống như pixel vật lý (px), density-independent pixels sử dụng mật độ màn hình (pixels per inch). Sử dụng <code>dp</code> và các layouts như ConstraintLayout (trình bày ở phần sau), sẽ làm cho giao diện hoạt động tốt trên các thiết bị khác nhau.</p>
<p>Màn hình được phân tách theo độ phân giải bao gồm: độ phân giải thấp (low density - 120 dpi), cho đến độ phân giải rất cao (extra-extra-extra-high density - 640dpi). Hầu hết các thiết bị đều có độ phân giải từ hdpi đến xxxhdpi.</p>
<p>Các bước để Android hiển thị một thành phần giao diện (View) lên màn hình:</p>
<ul>
  <li><b>Measure pass</b> - xác định kích thước của View</li>
  <li><b>Layout pass</b> - xác định vị trí của View dựa vào các luật của layout tương ứng.</li>
  <li><b>Draw</b> - Hiển thị view dựa vào kết quả của hai bước trên.</li>
</ul>
<p>Vùng vẽ của mọi View đều nằm trong một hình chữ nhật.</p>
<p>Có hai loại khoảng trống khi hiển thị View: <b>margins</b> và <b>padding</b>. Padding thêm khoảng trống bên trong hình chữ nhật, còn margin bổ sung khoảng trống giữa View và các view khác xung quanh.</p>`
    },
    {
      heading: "5.2. ConstraintLayout",
      bodyHtml: `<p>ConstraintLayout giống như các layout khác như LinearLayout, sẽ xác định vị trí của các view trên màn hình. Với các giao diện phức tạp, mặc dù với các layout khác hoàn toàn có thể áp dụng các layout lồng nhau, tuy nhiên điều này có thể dẫn đến giao diện được tạo ra sẽ bị chậm vì vị trí của các View cần phải được xác định trước khi vẽ View. Để tránh trường hợp này, ta sẽ sử dụng ConstraintLayout.</p>
<p>ConstraintLayout tích hợp các tính năng của cả LinearLayout và RelativeLayout, trong khi vẫn không cần sử dụng các layout lồng nhau.</p>
<p><b>Các đặc điểm của ConstraintLayout:</b></p>
<ul>
  <li>Đây là layout ngầm định của Android (nghĩa là khi bạn sử dụng các mẫu project sẵn có thì Android sẽ sử dụng layout này).</li>
  <li>Giải quyết được vấn đề phức tạp của các layout lồng nhau, trong khi đó vẫn hỗ trợ các giao diện mạnh mẽ.</li>
  <li>Vị trí và kích thước của các view được xác định thông qua các ràng buộc (constraints).</li>
</ul>
<p>Ràng buộc (constraints) sẽ hạn chế các thuộc tính của View mà layout sẽ cố gắng đáp ứng.</p>
<p>ConstraintLayout sẽ xem xét tất cả các ràng buộc của các View, sau đó sẽ xác định vị trí và kích thước của từng phần tử. Ví dụ trong hình này, B ràng buộc bên phải A và C ràng buộc phía dưới A.</p>
<p>Loại ràng buộc phổ biến nhất là ràng buộc tương đối về vị trí (giống như hai ràng buộc trong ví dụ trên). Hình dưới mô tả ràng buộc với parent (container của view, trong trường hợp này chính là ConstraintLayout). Ràng buộc thứ nhất: TextView liên kết với cạnh trên của màn hình, và ràng buộc thứ hai: TextView liên kết với cạnh trái của màn hình. TextView này sử dụng top và left margin đều là 16dp.</p>
<div class="th-def">
<b>Cú pháp:</b><br>
<code>layout_constraint&lt;SourceConstraint&gt;_to&lt;TargetConstraint&gt;Of</code><br>
Ví dụ với TextView trên:<br>
<code>app:layout_constraintTop_toTopOf="parent"</code><br>
<code>app:layout_constraintLeft_toLeftOf="parent"</code>
</div>
<p>Hình sau mô tả các ràng buộc xét theo chiều dọc: top, bottom và text’s baseline của các View chứa văn bản (đường kẻ chân chữ trong View).</p>
<p>Xét theo hàng ngang có các ràng buộc left (start) và right (end). Ta nên sử dụng <code>start</code> và <code>end</code> vì có những ngôn ngữ lại tuân thủ theo cách viết từ phải qua trái.</p>
<p>Ví dụ sau mô tả các ràng buộc trên màn hình thiết kế, ở đây ta có một TextView với ràng buộc đến 4 cạnh top, bottom, start, và end.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;androidx.constraintlayout.widget.ConstraintLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent"&gt;

    &lt;TextView
        ...
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent" /&gt;

&lt;/androidx.constraintlayout.widget.ConstraintLayout&gt;</code></pre></div>
<p>Bạn có thể tạo ra các ràng buộc bằng cách soạn thảo trực tiếp trong file XML của layout hoặc sử dụng Android Studio’s Layout Editor. Trong Layout Editor, tất cả các View đều hiển thị 4 vòng tròn nhỏ tương ứng với ràng buộc đến start, end, top, và bottom của view. Trong ví dụ trên, ta đã thiết lập layout_constraint Start với Start của parent, và End với End của parent. Ngầm định, hai ràng buộc này đều có vai trò như nhau với View (ta có thể thay đổi điều này bằng cách điều chỉnh thuộc tính constraint bias), do đó View sẽ nằm giữa màn hình.</p>
<p>Có 3 loại ràng buộc về kích cỡ, bạn có thể điều chỉnh trên Constraint Widget trong Layout Editor (như hình dưới). Trong Layout Editor, Constraint Widget trong cửa sổ Attributes Window ở bên phải màn hình.</p>
<p><b>Wrap content:</b> Hình vuông bên phải biểu diễn <code>wrap_content</code> cho chiều rộng và chiều cao của View.</p>
<p>Trong hình dưới, View có chiều cao cố định 48dp, trong đó chiều rộng vẫn là <code>wrap_content</code>.</p>
<p><b>Căn giữa View theo hàng ngang:</b> đặt ràng buộc start và end của View. Vì bias là 50 nên hai ràng buộc này ngang bằng. Vì vậy View đặt căn giữa.</p>
<p><b>Sử dụng match_constraint:</b> trong LinearLayout, chúng ta sử dụng <code>match_parent</code> để mô tả một view chiếm nhiều không gian nhất có thể. Với ConstraintLayout, chúng ta không nên sử dụng <code>match_parent</code> cho view vì sẽ làm view chiếm hết không gian của các view khác, thay vào đó, chúng ta sử dụng <b>match_constraint</b>. Trong file XML, chế độ này sẽ được chọn bằng cách thiết lập giá trị width hoặc height là <code>0dp</code> (match_constraint).</p>
<p><b>Chains:</b> Chúng ta cũng có thể móc xích (Chains) các view với nhau: các view được liên kết với nhau bởi các ràng buộc hai chiều.</p>
<p>Thực hiện trong Layout Editor như sau: chọn các view cần móc xích, chọn Chains, chọn &quot;Create a horizontal or vertical chain&quot;.</p>
<p>Các view có thể móc xích theo một trong 4 loại sau. Ngoài ra các khoảng trống cũng có thể thiết lập giữa các view.</p>
<ul>
  <li><b>Spread Chain</b></li>
  <li><b>Spread Inside Chain</b></li>
  <li><b>Weighted Chain</b></li>
  <li><b>Packed Chain</b></li>
</ul>`
    },
    {
      heading: "5.3. Các chủ đề nâng cao với ConstraintLayout",
      bodyHtml: `<p><b>Guideline:</b> Bạn có thể liên kết nhiều view với một guideline (là đường thẳng ảo, dọc hoặc ngang). Guideline không hiển thị trên thiết bị, chỉ nhằm mục đích thiết kế giao diện.</p>
<p>Hình sau mô tả Guideline trong Android Studio. Bạn có thể chỉnh sửa vị trí trong code XML, hoặc bằng cách chọn và kéo trên cửa sổ thiết kế. Các view đã ràng buộc với Guideline sẽ tự động điều chỉnh khi Guideline thay đổi.</p>
<p>Dưới đây là ví dụ TextView được ràng buộc với Guideline.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;ConstraintLayout&gt;
    &lt;androidx.constraintlayout.widget.Guideline
        android:id="@+id/start_guideline"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        app:layout_constraintGuide_begin="16dp" /&gt;
    &lt;TextView ...
        app:layout_constraintStart_toEndOf="@id/start_guideline" /&gt;
&lt;/ConstraintLayout&gt;</code></pre></div>
<p>Vị trí của Guideline được xác định bằng đơn vị <code>dp</code> từ &quot;begin&quot; hoặc &quot;end&quot; của layout, hoặc bởi một số thực từ 0 đến 1 (ví dụ, 0.05).</p>
<div class="code-block"><div class="code-head"><span>XML attributes</span></div><pre><code>layout_constraintGuide_begin
layout_constraintGuide_end
layout_constraintGuide_percent</code></pre></div>
<p><b>Groups</b> cho phép điều khiển hiển thị cả một nhóm widget thông qua mã nguồn. Trong hình sau, khi ấn nút &quot;Show Contact Details&quot; thì sẽ hiển thị cả các TextView Address và Phone Number, và ẩn cả cụm các View này khi ấn nút &quot;Hide Contact Details&quot;.</p>
<p>Ví dụ sau khai báo Group trong file XML, các view trong Group được khai báo bởi thuộc tính <code>constraint_referenced_ids</code>.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;androidx.constraintlayout.widget.Group
    android:id="@+id/group"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:constraint_referenced_ids="locationLabel,locationDetails"/&gt;</code></pre></div>
<p>Mã nguồn để hiển thị hoặc ẩn một nhóm View trong một Group:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onClick(v: View?) {
    if (group.visibility == View.GONE) {
        group.visibility = View.VISIBLE
        button.setText(R.string.hide_details)
    } else {
        group.visibility = View.GONE
        button.setText(R.string.show_details)
    }
}</code></pre></div>`
    },
    {
      heading: "5.4. Liên kết dữ liệu - Data binding",
      bodyHtml: `<p>Hiện tại trong mã nguồn của một Activity, để tìm một View thì ta sử dụng câu lệnh <code>findViewById()</code>. Khi đó câu lệnh này sẽ thất bại nếu ID không nằm trong Activity này.</p>
<p>Khi sử dụng data binding, ta sẽ đơn giản hóa mã nguồn và có thể bắt lỗi trên tại thời điểm biên dịch. Trong ví dụ này, chúng ta sẽ khởi tạo đối tượng binding và sử dụng đối tượng này để truy cập trực tiếp các View, thay vì phải sử dụng câu lệnh <code>findViewById</code> cho từng View.</p>
<p>Với đối tượng binding, ta có thể truy cập các TextView <code>name</code>, <code>age</code>, và <code>location</code> (ví dụ: <code>binding.name</code>), cập nhật text trong View (Ví dụ: <code>binding.name.text</code>). Điều này là khả thi vì <code>name</code>, <code>age</code>, và <code>loc</code> đều là các ID đã được khai báo cho các TextViews này bên trong file XML layout.</p>
<p><b>Bước 1.</b> Sửa đổi file <code>build.gradle</code> để ứng dụng có thể sử dụng data binding. Khai báo này thông báo cho Gradle biết cần tạo ra một số lớp hỗ trợ cơ chế data binding.</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>android {
    ...
    buildFeatures {
        dataBinding true
    }
}</code></pre></div>
<p>Tiếp theo, trong file XML layout, bổ sung thẻ <code>&lt;layout&gt;</code> bao bọc toàn bộ layout. Điều này nhấn mạnh rằng khi biên dịch sẽ tạo ra lớp binding chứa tham chiếu đến tất cả các View có ID được khai báo trong file layout này.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;layout&gt;
    &lt;androidx.constraintlayout.widget.ConstraintLayout&gt;
        &lt;TextView ... android:id="@+id/username" /&gt;
        &lt;EditText ... android:id="@+id/password" /&gt;
    &lt;/androidx.constraintlayout.widget.ConstraintLayout&gt;
&lt;/layout&gt;</code></pre></div>
<p>Trong mã nguồn Activity, thay vì gọi <code>setContentView()</code>, ta gọi <code>DataBindingUtil.setContentView()</code> và truyền vào Activity (<code>this</code>) và resource ID của layout. Biến binding trả về bởi hàm này sẽ cho phép ta truy cập đến tất cả các view. Lưu ý rằng ta không cần gọi <code>findViewById</code> trước khi truy cập đến các View.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Replace this
setContentView(R.layout.activity_main)
// with this
val binding: ActivityMainBinding = DataBindingUtil.setContentView(
    this, R.layout.activity_main)

binding.username = "Melissa"</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Trong file layout XML ở trên, <code>username</code> là một <code>TextView</code> (không phải biến <code>String</code>), nên phải gán vào thuộc tính văn bản: <code>binding.username.text = "Melissa"</code> (thay vì <code>binding.username = "Melissa"</code>).</div>
<p>Ngoài ra, thay vì sửa đổi các View được binding trong code, ta có thể thiết lập trực tiếp trong layout. Ở phần đầu của file XML layout, ta thêm thẻ <code>&lt;data&gt;</code> để khai biến thêm một biến (trong ví dụ này là <code>name</code>). Sau đó ta sử dụng biến này để hiển thị trong TextView.</p>
<p>Trong mã nguồn Activity, ta thiết lập nội dung của TextView bằng cách thiết lập giá trị của biến <code>name</code> này (trong đối tượng binding).</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;layout&gt;
    &lt;data&gt;
        &lt;variable name="name" type="String"/&gt;
    &lt;/data&gt;
    &lt;androidx.constraintlayout.widget.ConstraintLayout&gt;
        &lt;TextView
            android:id="@+id/textView"
            android:text="@{name}" /&gt;
    &lt;/androidx.constraintlayout.widget.ConstraintLayout&gt;
&lt;/layout&gt;</code></pre></div>
<div class="code-block"><div class="code-head"><span>Kotlin (MainActivity.kt)</span></div><pre><code>binding.name = "John"</code></pre></div>
<p>Cơ chế này cũng hỗ trợ các câu lệnh phức tạp hơn như các biến đổi đơn giản, hiển thị nội dung dựa trên phép so sánh hay truy cập đến nội dung của các View khác. Trong ví dụ này, ta gọi <code>toUpperCase()</code> trên biến <code>name</code>.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;layout&gt;
    &lt;data&gt;
        &lt;variable name="name" type="String"/&gt;
    &lt;/data&gt;

    &lt;androidx.constraintlayout.widget.ConstraintLayout&gt;
        &lt;TextView
            android:id="@+id/textView"
            android:text="@{name.toUpperCase()}" /&gt;
    &lt;/androidx.constraintlayout.widget.ConstraintLayout&gt;
&lt;/layout&gt;</code></pre></div>`
    },
    {
      heading: "5.5. Hiển thị danh sách với RecyclerView",
      bodyHtml: `<p><b>RecyclerView là:</b></p>
<ul>
  <li>Widget để hiển thị danh sách dữ liệu.</li>
  <li>Tái sử dụng lại các view để làm thao tác &quot;cuộn&quot; các mục được hiệu quả hơn.</li>
  <li>Có thể chọn layout cho từng mục.</li>
</ul>
<p><b>Các thành phần của RecyclerView’s:</b></p>
<ul>
  <li><b>item</b> - Một mục dữ liệu để hiển thị. Tương ứng với một đối tượng dữ liệu mà ta đang quản lý.</li>
  <li><b>Adapter</b> - Lấy dữ liệu, chuẩn bị view để hiển thị lên RecyclerView.</li>
  <li><b>ViewHolders</b> - Một tập các View để RecyclerView tái sử dụng lại.</li>
  <li><b>RecyclerView</b> - Views trên màn hình.</li>
</ul>
<p><code>RecyclerView.Adapter</code> là lớp chịu trách nhiệm chính, cung cấp dữ liệu và layout để hiển thị trên RecyclerView. Ta cần viết một lớp override từ lớp này và bổ sung các hàm sau:</p>
<ul>
  <li><code>getItemCount</code> : trả về số mục dữ liệu</li>
  <li><code>onCreateViewHolder</code> : hàm này được gọi khi RecyclerView cần tạo ra một dòng mới.</li>
  <li><code>onBindViewHolder</code> : hàm này được gọi khi tái sử dụng lại view với dữ liệu của đối tượng mới.</li>
</ul>
<p>Tại sao lại cần phải tái sử dụng lại view trong RecyclerView. Vì khi ta có một số lượng rất lớn các đối tượng dữ liệu (lớn hơn nhiều so với khả năng hiển thị trên màn hình), khi đó ta không thể tạo ra tất cả các View cho các đối tượng này. Hàm <code>onCreateViewHolder()</code> được gọi để tạo ra view holders cho các mục có thể hiển thị đồng thời trên màn hình. Sau đó khi người dùng cuộn màn hình, hệ thống sẽ loại bỏ các view đó và gọi <code>onBindViewHolder()</code> để tái sử dụng lại các View khác với việc cập nhật các đối tượng mới tương ứng hiển thị trên màn hình.</p>
<p>Để thực hiện kỹ thuật này, đầu tiên thêm phần tử RecyclerView vào XML layout.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;androidx.recyclerview.widget.RecyclerView
    android:id="@+id/rv"
    android:scrollbars="vertical"
    android:layout_width="match_parent"
    android:layout_height="match_parent"/&gt;</code></pre></div>
<p>Tiếp theo, tạo layout để hiển thị từng mục trên RecyclerView. Trong trường hợp này chỉ sử dụng FrameLayout chứa một TextView.</p>
<div class="code-block"><div class="code-head"><span>XML (res/layout/item_view.xml)</span></div><pre><code>&lt;FrameLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"&gt;
    &lt;TextView
        android:id="@+id/number"
        android:layout_width="match_parent"
        android:layout_height="wrap_content" /&gt;
&lt;/FrameLayout&gt;</code></pre></div>
<p>Sau đó tạo list adapter. Lớp này chịu trách nhiệm tạo từng mục cho RecyclerView.</p>
<ul>
  <li>Tạo lớp Adapter mới (<code>MyAdapter</code>) thừa kế (extends) từ lớp <code>RecyclerView.Adapter</code>.</li>
  <li>Định nghĩa lớp <code>ViewHolder</code> để chứa các view trong layout của một mục.</li>
  <li>Override 3 hàm từ <code>RecyclerView.Adapter</code> class: <code>onCreateViewHolder</code>, <code>onBindViewHolder</code>, <code>getItemCount</code>.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MyAdapter(val data: List&lt;Int&gt;) :
    RecyclerView.Adapter&lt;MyAdapter.MyViewHolder&gt;() {

    class MyViewHolder(val row: View) : RecyclerView.ViewHolder(row) {
        val textView = row.findViewById&lt;TextView&gt;(R.id.number)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int):
            MyViewHolder {
        val layout = LayoutInflater.from(parent.context).
            inflate(R.layout.item_view,parent, false)
        return MyViewHolder(layout)
    }
    override fun onBindViewHolder(holder: MyViewHolder, position: Int) {
        holder.textView.text = data.get(position).toString()
    }
    override fun getItemCount(): Int = data.size</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Đoạn mã <code>class MyAdapter</code> trong giáo trình gốc bị thiếu dấu ngoặc nhọn đóng <code>}</code> ở cuối lớp.</div>
<p>Cuối cùng, thiết lập adapter với RecyclerView trong file mã nguồn của <code>MainActivity</code>.</p>
<ul>
  <li>Tìm tham chiếu đến RecyclerView trong layout.</li>
  <li>Thiết lập Layout Manager cho RecyclerView. <code>LinearLayoutManager</code> hoặc <code>GridLayoutManager</code> thường được sử dụng.</li>
  <li>Khởi tạo đối tượng adapter của lớp adapter ở trên, thiết lập adapter này làm adapter của RecyclerView.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin (MainActivity.kt)</span></div><pre><code>override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    setContentView(R.layout.activity_main)

    val rv: RecyclerView = findViewById(R.id.rv)
    rv.layoutManager = LinearLayoutManager(this)

    rv.adapter = MyAdapter(IntRange(0, 100).toList())
}</code></pre></div>`
    },
    {
      heading: "5.6. Tổng kết",
      bodyHtml: `<p>Trong chương 5, bạn đã học:</p>
<ul>
  <li>Xác định kích thước của các View theo đơn vị <code>dp</code>.</li>
  <li>Làm việc với các mật độ màn hình khác nhau của các thiết bị Android khác nhau.</li>
  <li>Tích hợp layout vào Activity.</li>
  <li>Thêm các view vào ConstraintLayout sử dụng các ràng buộc (constraints).</li>
  <li>Đơn giản hóa việc truy cập đến các thành phần của Activity thông qua cơ chế data binding.</li>
  <li>Hiển thị một danh sách các đối tượng text sử dụng RecyclerView và lớp adapter tùy biến.</li>
</ul>`
    }
  ],
  examTraps: [
    "Thứ tự 3 bước Android hiển thị View lên màn hình: Measure pass -&gt; Layout pass -&gt; Draw.",
    "Padding thêm khoảng trống bên trong hình chữ nhật của View, còn Margin thêm khoảng trống bên ngoài giữa View và các View xung quanh.",
    "Trong ConstraintLayout, không nên dùng match_parent cho View con mà dùng match_constraint (giá trị 0dp). Nên dùng start/end thay cho left/right để hỗ trợ ngôn ngữ viết từ phải qua trái.",
    "Guideline chỉ là đường thẳng ảo phục vụ thiết kế (không hiển thị trên thiết bị); đặt vị trí bằng layout_constraintGuide_begin, layout_constraintGuide_end hoặc layout_constraintGuide_percent (0 đến 1).",
    "Group điều khiển visibility của cả nhóm View qua constraint_referenced_ids.",
    "Data binding bắt lỗi ID ngay tại thời điểm biên dịch (compile time), phải bật buildFeatures { dataBinding true }, bọc XML trong thẻ &lt;layout&gt;, và dùng DataBindingUtil.setContentView().",
    "RecyclerView.Adapter bắt buộc override 3 hàm: getItemCount(), onCreateViewHolder() (tạo ViewHolder mới khi cần dòng mới), và onBindViewHolder() (tái sử dụng ViewHolder với dữ liệu mới khi cuộn). Đừng quên gán cả layoutManager và adapter cho RecyclerView."
  ]
});
