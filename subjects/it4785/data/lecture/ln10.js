window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 10,
  title: "Sử dụng nâng cao RecyclerView",
  slide: "Giáo trình · Ch.10",
  pages: "tr. 157–170",
  shortChapter: 5,
  quizChapter: 5,
  summary: "Ôn lại RecyclerView, ViewHolder, tái sử dụng view và click listener; chuyển sang ListAdapter với DiffUtil.ItemCallback; triển khai Data Binding nâng cao và @BindingAdapter (executePendingBindings); hỗ trợ nhiều loại item view (Multiple item view types), Headers và hiển thị dạng lưới với GridLayoutManager cùng SpanSizeLookup.",
  sections: [
    {
      heading: "10.1. Nhắc lại về RecyclerView",
      bodyHtml: `<ul>
  <li>Điều khiển để hiển thị dữ liệu dạng danh sách</li>
  <li>&quot;Tái chế&quot; (tái sử dụng) các chế độ xem mục để cuộn hiệu quả hơn</li>
  <li>Có thể chỉ định bố cục mục danh sách cho từng mục trong tập dữ liệu</li>
  <li>Hỗ trợ hoạt ảnh và quá trình chuyển đổi</li>
</ul>
<p>Trong bài học 5, chúng ta đã học rằng một adapter tuỳ chỉnh sẽ kế thừa từ <code>RecyclerView.Adapter</code> và ghi đè ba hàm:</p>
<ul>
  <li><code>getItemCount</code></li>
  <li><code>onCreateViewHolder</code></li>
  <li><code>onBindViewHolder</code></li>
</ul>
<p>Một <code>ViewHolder</code> đại diện cho một phần tử (item) trong danh sách và giữ tham chiếu đến tất cả các view bên trong layout đó.</p>
<p>Như sơ đồ đã minh hoạ, khi bạn có một số lượng lớn item trong danh sách (nhiều hơn số có thể hiển thị trên màn hình cùng lúc), chúng ta không cần tạo view cho những item chưa được cuộn tới.</p>
<p>Phương thức <code>onCreateViewHolder()</code> của adapter được gọi để tạo các view holder tương ứng với số lượng item có thể hiển thị trên màn hình tại một thời điểm. Sau lần tạo ban đầu, khi bạn cuộn, hệ thống sẽ loại bỏ các view item ra khỏi màn hình khỏi hierarchy, và gọi <code>onBindViewHolder()</code> trên adapter để “tái sử dụng” các view item đó. Giá trị bên trong view sẽ được cập nhật để phản ánh dữ liệu của item mới (chuẩn bị xuất hiện trên màn hình). Sau đó, view item được thêm trở lại vào view hierarchy.</p>
<p>Ví dụ để xây dựng danh sách hiển thị các số như ảnh trên. Ta cần xây dựng lớp Adapter như sau:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class NumberListAdapter(var data: List&lt;Int&gt;):
        RecyclerView.Adapter&lt;NumberListAdapter.IntViewHolder&gt;() {
    class IntViewHolder(val row: View): RecyclerView.ViewHolder(row) {
        val textView = row.findViewById&lt;TextView&gt;(R.id.number)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int):
            IntViewHolder {
        val layout = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_view, parent, false)
        return IntViewHolder(layout)
    }

    override fun onBindViewHolder(holder: IntViewHolder, position: Int) {
        holder.textView.text = data.get(position).toString()
    }
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Đoạn mã <code>NumberListAdapter</code> trong giáo trình gốc bỏ sót hàm bắt buộc phải ghi đè của <code>RecyclerView.Adapter</code> là <code>override fun getItemCount(): Int = data.size</code>.</div>
<p>Chúng ta sẽ ghi đè <code>onCreateViewHolder()</code> để inflate layout và gọi <code>ViewHolder</code>, đồng thời ghi đè <code>onBindViewHolder()</code> để gán (bind) dữ liệu.</p>
<p>Trong <code>MainActivity</code>, chúng ta thiết lập <code>RecyclerView</code>. Lưu ý rằng chúng ta khởi tạo <code>NumberListAdapter</code> bằng cách tạo một danh sách các số từ 0 đến 100. Sau đó, chúng ta gán adapter này cho <code>RecyclerView</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    setContentView(R.layout.activity_main)

    val rv: RecyclerView = findViewById(R.id.rv)
    rv.layoutManager = LinearLayoutManager(this)

    rv.adapter = NumberListAdapter(IntRange(0,100).toList())
}</code></pre></div>
<p>Cũng giống như bất kỳ view nào khác, chúng ta có thể thêm click listener cho toàn bộ item view trong danh sách hoặc cho một view con bên trong nó. Bởi vì các view holder được tái sử dụng, chúng ta chỉ cần thiết lập click listener một lần khi <code>ViewHolder</code> được tạo, chứ không phải mỗi lần nó được bind (hoặc re-bind). Khi một item được click, chúng ta có thể thực hiện một hành động, chẳng hạn như hiển thị thông báo Toast với giá trị lấy từ <code>TextView</code>.</p>
<p>Để bắt sự kiện click vào các mục trong danh sách. Ta sẽ không bắt sự kiện ở View, không bắt trong <code>MainActivity</code> mà bắt trong Adapter của <code>RecyclerView</code>. Trong file: <code>NumberListAdapter.kt</code>, cài đặt hàm sau:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onCreateViewHolder(parent: ViewGroup, viewType: Int):
IntViewHolder{
    val layout = LayoutInflater.from(parent.context)
        .inflate(R.layout.item_view, parent, false)
    val holder = IntViewHolder(layout)
    holder.row.setOnClickListener {
        // Do something on click
    }

    return holder
}</code></pre></div>
<h4>ListAdapter</h4>
<ul>
  <li><b>RecyclerView.Adapter</b>
    <ul>
      <li>Hủy bỏ dữ liệu giao diện người dùng trong mỗi lần cập nhật</li>
      <li>Có thể tốn kém và lãng phí tài nguyên</li>
    </ul>
  </li>
  <li><b>ListAdapter</b>
    <ul>
      <li>Tính toán sự khác biệt giữa nội dung đang hiển thị và nội dung cần hiển thị</li>
      <li>Các thay đổi được tính toán trên một luồng background, không ảnh hưởng đến luồng UI</li>
    </ul>
  </li>
</ul>
<p>Đối với Adapter kế thừa trực tiếp từ <code>RecyclerView.Adapter</code>, mỗi khi cần cập nhật dữ liệu nguồn, chúng ta sẽ loại bỏ toàn bộ danh sách dữ liệu và tạo lại danh sách đó. Việc này khá tốn kém và lãng phí. Đặc biệt nếu nguồn dữ liệu cũ và nguồn dữ liệu mới là giống nhau hoặc gần như giống nhau. Thay vào đó, hãy cân nhắc dùng <code>ListAdapter</code>.</p>
<p>Ví dụ về việc sắp xếp danh sách sau đây cho thấy hiệu quả của <code>ListAdapter</code> so với <code>RecyclerView.Adapter</code>.</p>
<p>Nếu sử dụng <code>RecyclerView.Adapter</code>, cần 16 lượt thao tác để tạo ra danh sách mới đã được sắp xếp.</p>
<p>Nếu sử dụng <code>ListAdapter</code> chỉ cần 6 lượt thao tác:</p>
<p>Để chuyển đổi sang <code>ListAdapter</code>, bạn cần sửa lại code đã viết ở phần trước (sử dụng <code>RecyclerView.Adapter</code>). Cụ thể trong lớp <code>NumberListAdapter</code>, chúng ta sẽ kế thừa <code>ListAdapter</code>, thay vì <code>RecyclerView.Adapter</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class NumberListAdapter: ListAdapter&lt;Int,
        NumberListAdapter.IntViewHolder&gt;(RowItemDiffCallback()) {

    class IntViewHolder(val row: View):RecyclerView.ViewHolder(row) {
        val textView = row.findViewById&lt;TextView&gt;(R.id.number)
    }

    ...</code></pre></div>
<p>Giờ ta thấy cần phải truyền vào một đối tượng mới tên là <code>RowItemDiffCallback()</code>; mục đích của hàm này để báo cho <code>ListAdapter</code> rằng các mục trong danh sách mới và cũ có thay đổi không.</p>
<div class="th-def">
  <p><code>DiffUtil.ItemCallback</code> xác định một callback để tính toán sự khác biệt giữa hai phần tử không-null trong danh sách. Nó có hai hàm trừu tượng cần được ghi đè: <code>areContentsTheSame()</code> và <code>areItemsTheSame()</code>. Mặc dù hai phương thức này có vẻ giống nhau, nhưng việc có cả hai mang lại cho bạn nhiều quyền kiểm soát hơn về cách dữ liệu được xử lý. Ví dụ, bạn có thể có một tập dữ liệu trong đó hai item trong danh sách trông giống hệt nhau đối với người dùng, nhưng thực tế lại đại diện cho hai đối tượng khác nhau trong dữ liệu nguồn.</p>
</div>
<p>Lớp <code>RowItemDiffCallback</code> được định nghĩa như sau:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class RowItemDiffCallback : DiffUtil.ItemCallback&lt;Int&gt;() {

    override fun areItemsTheSame(oldItem: Int, newItem: Int): Boolean {
        return oldItem == newItem
    }

    override fun areContentsTheSame(oldItem: Int, newItem: Int): Boolean {
        return oldItem == newItem
    }
}</code></pre></div>
<p>Cụ thể hơn, <code>areItemsTheSame()</code> được gọi để kiểm tra xem <code>oldItem</code> và <code>newItem</code> có đại diện cho cùng một đối tượng hay không. Ví dụ, nếu các item của bạn có ID duy nhất, phương thức này nên kiểm tra sự bằng nhau của các ID đó.</p>
<p><code>areContentsTheSame()</code> được gọi để kiểm tra xem <code>oldItem</code> và <code>newItem</code> có cùng dữ liệu hay không. Khi <code>DiffUtil</code> được sử dụng với <code>RecyclerView.Adapter</code>, bạn nên trả về kết quả cho biết liệu hai item có cùng biểu diễn trực quan (visual representation) hay không.</p>
<p>Trong trường hợp danh sách của chúng ta được xây dựng từ một danh sách số nguyên (integers), cả hai hàm <code>areItemsTheSame()</code> và <code>areContentsTheSame()</code> đều có cùng một đoạn mã.</p>`
    },
    {
      heading: "10.2. Liên kết nâng cao (Advanced binding)",
      bodyHtml: `<p>Trong phần tiếp theo, chúng ta sẽ tìm hiểu cách triển khai Data Binding với RecyclerView Adapter.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class IntViewHolder private constructor(val binding: ItemViewBinding):
        RecyclerView.ViewHolder(binding.root) {
    companion object {
        fun from(parent: ViewGroup): IntViewHolder {
            val layoutInflater = LayoutInflater.from(parent.context)
            val binding = ItemViewBinding.inflate(layoutInflater, parent, false)
            return IntViewHolder(binding)
        }
    }
}</code></pre></div>
<p>Giả sử chúng ta đã thêm Data Binding vào file layout của list item. Bây giờ hãy cùng xem các thay đổi cần thực hiện trong <code>NumberListAdapter</code>.</p>
<p>Trong Kotlin, nếu chúng ta muốn một hàm hoặc thuộc tính gắn liền với lớp thay vì các instance của nó, ta khai báo nó trong <code>companion object</code>. Bên trong <code>companion object</code> của lớp <code>IntViewHolder</code>, định nghĩa một hàm tên là <code>from</code> để tạo <code>ViewHolder</code>. Chúng ta sẽ sử dụng hàm này sau. Hàm này sẽ inflate item view bằng <code>ItemViewBinding</code>, là một lớp binding được tự động sinh ra từ file layout <code>item_view.xml</code> trong ứng dụng của chúng ta.</p>
<p>Tiếp theo, chúng ta chỉnh sửa code của <code>ViewHolder</code> để nhận một đối tượng <code>ItemViewBinding</code> làm tham số đầu vào, rồi truyền <code>binding.root</code> vào constructor của lớp cha <code>RecyclerView.ViewHolder</code>.</p>
<p>Tại sao chúng ta lại truyền <code>binding</code> làm tham số cho <code>ViewHolder</code>? Bởi vì chúng ta sẽ cần nó để thiết lập các binding adapter ở phần sau của bài học. Binding adapter cho phép chúng ta đóng gói các chức năng tuỳ chỉnh và gắn chúng với một attribute.</p>
<h4>Dùng ViewHolder trong ListAdapter</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onCreateViewHolder(parent: ViewGroup, viewType: Int):
        IntViewHolder {
    return IntViewHolder.from(parent)
}

override fun onBindViewHolder(holder: NumberListAdapter.IntViewHolder,
        position: Int) {
    holder.binding.num = getItem(position)
}</code></pre></div>
<p>Bây giờ, trong <code>ListAdapter</code>, khi cần tạo một <code>ViewHolder</code> mới, chúng ta có thể sử dụng hàm trợ giúp <code>from</code> đã tạo trước đó (<code>IntViewHolder.from(parent)</code>).</p>
<p>Khi cần bind một <code>ViewHolder</code> với dữ liệu mới, chúng ta sẽ cập nhật biến <code>num</code> trong binding bằng item hiện tại trong tập dữ liệu. (Biến <code>num</code> đã được khai báo bằng thẻ <code>data</code> trong file <code>item_view.xml</code> thông qua Data Binding.)</p>
<h4>Binding adapters</h4>
<p>Trong các bài giảng trước, chúng ta đã tìm hiểu cách sử dụng <code>Transformations</code> trên <code>LiveData</code> để tính toán dữ liệu mới. Một phần công việc đó có thể được chuyển sang file layout XML, bằng cách tạo ra các attribute (thuộc tính) cụ thể được đánh giá (evaluate) tại thời gian chạy.</p>
<p>Bất kỳ attribute nào trong một thẻ view đều có thể được ghi đè bởi một binding adapter. Đây là cách để đóng gói code nhằm xử lý cách một thuộc tính được diễn giải. Bạn có thể ghi đè các attribute trong namespace <code>android</code> hoặc tạo attribute của riêng mình. Bạn có thể chỉ định phương thức nào sẽ được gọi và cung cấp logic binding tùy chỉnh. Các binding adapter nên thực hiện các lời gọi framework thích hợp để gán giá trị cho View.</p>
<p>Để minh họa, chúng ta thêm một <code>TextView</code> trong layout của item trong danh sách như sau:</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;TextView
    android:id="@+id/base2_number"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:textSize="24sp"
    app:base2Number="@{num}"/&gt;</code></pre></div>
<h4>Thuộc tính tùy chỉnh - custom atrribute</h4>
<p>Để minh hoạ điều này, chúng ta đã thêm một <code>TextView</code> thứ hai (có resource ID là <code>base2_number</code>) vào layout của item, nhằm hiển thị cùng một số nhưng dưới dạng nhị phân (base 2). Để ngắn gọn, toàn bộ file XML layout của item sẽ không được liệt kê ở đây.</p>
<p>Sơ đồ minh họa một item trong danh sách nếu nó đại diện cho số 5. <code>TextView</code> thứ hai sẽ hiển thị giá trị nhị phân của nó (101).</p>
<p>Quay lại với phần thảo luận về binding adapter, chúng ta cần một attribute cho View muốn thay đổi — trong trường hợp này là <code>TextView</code>. Binding tùy chỉnh sẽ nằm trong namespace <code>app</code> để tránh xung đột với các attribute do framework cung cấp. Lưu ý rằng chúng ta không cần chỉ định thêm <code>android:text</code> cho <code>TextView</code> vì hàm binding sẽ tự động thực hiện điều đó khi <code>app:base2number</code> được gán.</p>
<div class="th-note"><b>Lưu ý đính chính:</b> Tên thuộc tính có phân biệt chữ hoa/thường: đoạn văn gốc ghi nhầm <code>app:base2number</code> (chữ <code>n</code> thường), trong khi XML và annotation <code>@BindingAdapter("base2Number")</code> phía dưới đều dùng <code>app:base2Number</code> (chữ <code>N</code> hoa).</div>
<h4>Thêm binding adapter</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@BindingAdapter("base2Number")
fun TextView.setBase2Number(item: Int) {
    text = Integer.toBinaryString(item)
}</code></pre></div>
<p>Trong lớp <code>NumberListAdapter.kt</code> thêm</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onBindViewHolder(holder: NumberListAdapter.IntViewHolder, position: Int) {
    holder.binding.num = getItem(position)
    holder.binding.executePendingBindings()
}</code></pre></div>
<p>Chúng ta khai báo một hàm mở rộng (extension function) trên lớp <code>TextView</code> với từ khóa <code>set</code>, theo sau là tên của attribute (<code>setBase2Number</code>), để Android có thể tận dụng cơ chế tự động lựa chọn phương thức. Hàm này cũng phải nhận tham số phù hợp — trong ví dụ này là <code>Int</code>. Hàm <code>setBase2Number()</code> sẽ trực tiếp chỉnh sửa nội dung text của <code>TextView</code> gọi nó.</p>
<p>Chúng ta hoàn toàn có thể chọn một tên hàm tùy chỉnh khác nếu muốn (xem chi tiết trong hướng dẫn Binding Adapters).</p>
<div class="th-note">
  <p><b>Lưu ý:</b> Hãy nhớ rằng hàm mở rộng (extension function) cho phép chúng ta thêm chức năng mới vào một lớp Kotlin mà không cần kế thừa từ lớp đó.</p>
</div>
<p>Khi bind <code>ViewHolder</code>, một thói quen tốt là gọi <code>executePendingBindings()</code>. Lệnh này đảm bảo framework thực hiện đầy đủ các tính toán cần thiết để xác định không gian hiển thị cho item, vì việc thay đổi một biến binding không phải lúc nào cũng được áp dụng ngay lập tức. Trong đoạn code ví dụ này — nơi chúng ta chỉ tính toán giá trị nhị phân (base 2) — việc gọi không thực sự cần thiết. Tuy nhiên, nếu bạn có một BindingAdapter xử lý việc tải ảnh hoặc các quá trình tốn thời gian khác, thì việc gọi <code>executePendingBindings()</code> sẽ rất quan trọng.</p>
<p>Sau khi áp dụng binding adapter, ứng dụng sẽ hiển thị như sau: Mỗi item trong danh sách chứa một số nguyên và biểu diễn nhị phân tương ứng ở phía bên phải của nó.</p>`
    },
    {
      heading: "10.3. Nhiều loại item view (Multiple item view types)",
      bodyHtml: `<h4>Thêm một loại item view mới</h4>
<p>Dưới đây là các bước cần thiết để hỗ trợ một kiểu (type) khác cho RecyclerView của bạn. Nhiều bước trong số này giống với những gì chúng ta đã làm trước đây, chỉ cần một vài chỉnh sửa nhỏ vào mã hiện có.</p>
<ul>
  <li>Tạo một file XML layout mới cho list item.</li>
  <li>Chỉnh sửa adapter để lưu/nhận biết kiểu item mới.</li>
  <li>Ghi đè <code>getItemViewType</code> trong adapter.</li>
  <li>Tạo một lớp <code>ViewHolder</code> mới cho kiểu item này.</li>
  <li>Bổ sung điều kiện trong <code>onCreateViewHolder</code> và <code>onBindViewHolder</code> để xử lý kiểu mới.</li>
</ul>
<h4>Khai báo layout item màu mới</h4>
<p>Tạo file layout <code>color_item_view.xml</code> cho kiểu list item mới này. Thêm Data Binding vào bên trong file layout để khai báo biến <code>Color</code>, và chúng ta sẽ tham chiếu biến này trong các <code>TextView</code>.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;layout ...&gt;
    &lt;data&gt;
        &lt;variable
            name="color"
            type="android.graphics.Color" /&gt;
    &lt;/data&gt;
    &lt;androidx.constraintlayout.widget.ConstraintLayout ...&gt;
        &lt;TextView
            ...
            android:backgroundColor="@{color.toArgb()}" /&gt;
        &lt;TextView
            ...
            android:text="@{color.toString()}" /&gt;
    &lt;/androidx.constraintlayout.widget.ConstraintLayout&gt;
&lt;/layout&gt;</code></pre></div>
<h4>Kiểu view mới</h4>
<p>Adapter cần biết hai loại item view:</p>
<ul>
  <li>Item hiển thị số</li>
  <li>Item hiển thị màu</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>enum class ITEM_VIEW_TYPE { NUMBER, COLOR }</code></pre></div>
<p>Chỉnh sửa hàm <code>getItemViewType()</code> để trả về kiểu thích hợp (dạng <code>Int</code>).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun getItemViewType(position: Int): Int</code></pre></div>
<p>Adapter cần biết về hai loại item view: một item hiển thị số và một item hiển thị màu. Ở đây chúng ta đã sử dụng một lớp <code>enum</code>, nhưng bạn cũng có thể dùng các hằng số <code>Int</code> bất biến nếu muốn.</p>
<p>Sau đó, chỉnh sửa phương thức <code>getItemViewType()</code> của adapter để trả về kiểu thích hợp (dạng <code>Int</code>) dựa trên item tại vị trí được chỉ định.</p>
<h4>Ghi đè hàm getItemViewType</h4>
<p>Trong lớp: <code>NumberListAdapter.kt</code> sửa lại như sau:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun getItemViewType(position: Int): Int {
    return when(getItem(position)) {
        is Int -&gt; ITEM_VIEW_TYPE.NUMBER.ordinal
        else -&gt; ITEM_VIEW_TYPE.COLOR.ordinal
    }
}</code></pre></div>
<p>Đoạn code này sẽ kiểm tra dữ liệu tại một vị trí nhất định và trả về một số nguyên cho biết kiểu view cần sử dụng.</p>
<h4>Định nghĩa ViewHolder mới</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class ColorViewHolder private constructor(val binding: ColorItemViewBinding): RecyclerView.ViewHolder(binding.root) {

    companion object {
        fun from(parent: ViewGroup): ColorViewHolder {
            val layoutInflater = LayoutInflater.from(parent.context)
            val binding = ColorItemViewBinding.inflate(layoutInflater, parent, false)
            return ColorViewHolder(binding)
        }
    }
}</code></pre></div>
<p>Vì chúng ta đã định nghĩa một file layout mới tên là <code>color_item_view.xml</code> và đã bật Data Binding trong ứng dụng, nên lớp <code>ColorItemViewBinding</code> sẽ được tự động sinh ra. Hãy sử dụng <code>ColorItemViewBinding</code> để inflate view của item màu trong danh sách. Chúng ta cũng nên định nghĩa một <code>ColorViewHolder</code> mới cho kiểu item view này.</p>
<h4>Cập nhật onCreateViewHolder</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onCreateViewHolder(parent: ViewGroup, viewType: Int):
    RecyclerView.ViewHolder {
    return when(viewType) {
        ITEM_VIEW_TYPE.NUMBER.ordinal -&gt; IntViewHolder.from(parent)
        else -&gt; ColorViewHolder.from(parent)
    }
}</code></pre></div>
<p>Trong <code>onCreateViewHolder()</code>, chúng ta sẽ kiểm tra kiểu view (view type) và tạo <code>ViewHolder</code> phù hợp.</p>
<h4>Cập nhật onBindViewHolder()</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
    when (holder) {
        is IntViewHolder -&gt; {
            holder.binding.num = getItem(position) as Int
            holder.binding.executePendingBindings()
        }
        is ColorViewHolder -&gt; {
            holder.binding.color = getItem(position) as Color
            holder.binding.executePendingBindings()
        }
    }
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Đoạn mã trên gọi <code>getItem(position) as Color</code> (và kiểm tra <code>is Int</code> ở <code>getItemViewType</code>), nhưng ở mục 10.1 lớp <code>NumberListAdapter</code> lại khai báo là <code>ListAdapter&lt;Int, IntViewHolder&gt;</code> nên không thể chứa đối tượng <code>Color</code>. Để hỗ trợ nhiều kiểu item view, cần đổi kiểu adapter thành <code>ListAdapter&lt;Any, RecyclerView.ViewHolder&gt;</code> hoặc dùng một <code>sealed class</code> bao bọc các loại dữ liệu (kèm <code>DiffUtil.ItemCallback</code> tương ứng).</div>
<p>Trong <code>onBindViewHolder()</code>, chúng ta sử dụng kiểu lớp của <code>ViewHolder</code> để gán giá trị cho các biến được expose trong binding, sau đó gọi <code>executePendingBindings()</code> để đảm bảo thông tin kích thước được cập nhật chính xác.</p>`
    },
    {
      heading: "10.4. Headers",
      bodyHtml: `<p>Header là một ví dụ điển hình cho lý do tại sao bạn có thể muốn có nhiều loại item view. Đôi khi bạn có thể muốn thêm một header vào danh sách item trong <code>RecyclerView</code>. Hoặc bạn cũng có thể muốn tách các item trong danh sách thành nhiều nhóm khác nhau với nhiều header. Hãy cùng xem một ví dụ.</p>
<p>Trong ví dụ này, <code>RecyclerView</code> đang hiển thị một danh sách các món ăn trong menu, với các header dùng để phân loại từng nhóm món. Có 2 loại item view trong <code>RecyclerView</code> này. Một header view được tạo từ một <code>ImageView</code> và một <code>TextView</code>. Trong khi đó, một item của menu món ăn được tạo từ hai <code>TextView</code> để hiển thị tên món và giá của nó.</p>
<p>Các view vẫn được tái sử dụng, nhưng điều quan trọng là tại mỗi vị trí cần loại <code>ViewHolder</code> nào. Các header chỉ được tái sử dụng ở những vị trí cần header, trong khi các item menu chỉ được tái sử dụng ở những vị trí cần item menu.</p>
<p>Khi triển khai header trong <code>RecyclerView</code>, bạn có thể:</p>
<ul>
  <li>Đại diện cho header trực tiếp trong tập dữ liệu (ví dụ: phần tử thứ 0 trong tập dữ liệu là category Entrees).</li>
  <li>Hoặc triển khai logic trong adapter để trả về một <code>ViewHolder</code> khác ở những chỉ số nhất định (ví dụ: index 0), sau đó hiển thị các item còn lại dựa trên offset đó (tức là món Burger vẫn ở vị trí 0 trong tập dữ liệu, nhưng sẽ được hiển thị ở vị trí 1 trong <code>RecyclerView</code>). Cách thứ hai có thể hơi phức tạp khi phải quản lý offset nếu bạn bắt đầu có nhiều header trong danh sách.</li>
</ul>
<p>Dù theo cách nào, việc có thể hiển thị header trong danh sách là rất hữu ích khi bạn cần xây dựng các danh sách phức tạp hơn.</p>`
    },
    {
      heading: "10.5. Grid Layout",
      bodyHtml: `<p>Trong rất nhiều tình huống, bạn có thể gặp phải là cần hiển thị dữ liệu dưới dạng lưới (grid).</p>
<p>Từ trước đến giờ ta vẫn dùng <code>RecyclerView</code> để hiển thị dữ liệu dạng danh sách dọc, tuy nhiên <code>RecyclerView</code> hoàn toàn có thể dùng để hiển thị dữ liệu dạng lưới.</p>
<p>Để hiển thị dữ liệu dưới dạng lưới trong <code>RecyclerView</code>, chúng ta chỉ cần thay đổi <code>layoutManager</code> trong code. Khi khởi tạo <code>GridLayoutManager</code>, tham số đầu tiên là <code>Context</code>, và tham số thứ hai là số lượng item mà chúng ta muốn hiển thị trong một hàng.</p>
<p>Trong hàm <code>onCreate</code> của <code>MainActivity</code>, sau khi có tham chiếu đến <code>RecyclerView</code>, ta có thể lựa chọn chế độ hiển thị cho nó:</p>
<ul>
  <li>Hiển thị dạng danh sách: <code>recyclerView.layoutManager = LinearLayoutManager(this)</code></li>
  <li>Hiển thị dạng lưới: <code>recyclerView.layoutManager = GridLayoutManager(this, 2)</code></li>
</ul>
<p><code>GridLayoutManager</code> sắp xếp các item trong một lưới giống như một bảng gồm các hàng và cột. Hướng cuộn có thể là dọc hoặc ngang. Mặc định, mỗi item chiếm 1 span, nhưng bạn có thể thay đổi số span mà một item chiếm bằng cách cung cấp một <code>SpanSizeLookup</code> tùy chỉnh.</p>
<p>Giả sử tất cả các phần tử đều cùng một loại item, bạn có thể tính số lượng span khả dụng bằng cách lấy số dp khả dụng trong chiều được chỉ định, rồi chia cho kích thước item cộng với các ràng buộc layout theo chiều đó.</p>
<h4>Thiết lập kích thước span cho một item</h4>
<p>Tạo một instance của <code>SpanSizeLookup</code> và ghi đè hàm <code>getSpanSize(position)</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val manager = GridLayoutManager(this, 2)
manager.spanSizeLookup = object : GridLayoutManager.SpanSizeLookup() {
    override fun getSpanSize(position: Int): Int {
        return when (position) {
            0,1,2 -&gt; 2
            else -&gt; 1
        }
    }
}</code></pre></div>
<p><code>GridLayoutManager</code> cho phép bạn xác định một item chiếm bao nhiêu span bằng cách cung cấp một instance <code>SpanSizeLookup</code> tùy chỉnh và ghi đè <code>getSpanSize(position)</code> để chỉ định số span mà item tại vị trí đó sẽ chiếm. Việc sử dụng <code>getSpanSize()</code> đặc biệt quan trọng khi làm việc với <code>GridLayoutManager</code>.</p>
<p>Lưu ý rằng layout manager chỉ có thể sử dụng vị trí (position) trong dataset để xác định kích thước span (ví dụ: cứ cách một item thì có span size bằng X, hoặc cứ mỗi item thứ n thì có span size bằng Y).</p>
<p>Trong ví dụ, đoạn code thiết lập span size cho 3 phần tử đầu tiên bằng 2, và tất cả các phần tử còn lại bằng 1.</p>`
    }
  ],
  examTraps: [
    "Click listener trên item của RecyclerView nên được gắn một lần trong onCreateViewHolder() (khi ViewHolder được tạo), không gắn lại trong onBindViewHolder() vì ViewHolder được tái sử dụng.",
    "Nhầm vai trò hai hàm của DiffUtil.ItemCallback: areItemsTheSame() kiểm tra xem oldItem và newItem có đại diện cho cùng một đối tượng hay không (thường so sánh ID duy nhất); areContentsTheSame() kiểm tra xem dữ liệu/biểu diễn trực quan của hai item có giống nhau hay không.",
    "ListAdapter tính toán sự khác biệt giữa danh sách cũ và mới trên luồng background để không chặn luồng UI, khác với RecyclerView.Adapter hủy bỏ và dựng lại toàn bộ dữ liệu giao diện.",
    "Quên gọi holder.binding.executePendingBindings() trong onBindViewHolder(): rất quan trọng khi BindingAdapter thực hiện tải ảnh hoặc xử lý tốn thời gian để framework tính toán lại kích thước hiển thị ngay.",
    "Với nhiều loại item view, phải ghi đè getItemViewType(position) trả về Int, dùng kiểu viewType trong onCreateViewHolder() để trả về đúng ViewHolder, và kiểm tra kiểu holder trong onBindViewHolder().",
    "Trong GridLayoutManager, mặc định mỗi item chiếm 1 span; SpanSizeLookup.getSpanSize(position) chỉ dựa vào vị trí (position) trong dataset để quyết định số span mà item chiếm."
  ]
});
