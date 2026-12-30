window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 6,
  title: "Compose Unit 3: Danh sách, Lưới & Material Design 3",
  slide: "Slide Lesson 6 · Đầy đủ",
  pages: "125 slides",
  shortChapter: 5,
  quizChapter: 5,
  summary: "Tổng hợp Lesson 6 Part 1 (45 slides) và Part 2 (80 slides): nền tảng Kotlin Pathway 1 (Generics, Objects/Extensions, Collections, Higher-order functions), mô hình dữ liệu Affirmations, hiển thị danh sách lớn bằng LazyColumn/items()/Card/ContentScale.Crop (và so sánh Column vs LazyColumn, Modifier.padding vs Arrangement.spacedBy), Adaptive Icon trong mipmap (108×108dp canvas, 66×66dp safe zone) và Vector Drawable, bố cục lưới LazyVerticalGrid (GridCells.Fixed vs GridCells.Adaptive), hệ thống Material Design 3 và MaterialTheme (colorScheme, typography, shapes, Light/Dark theme, paired roles, contrast 4.5:1/3:1), thành phần Card/Surface/Scaffold + innerPadding/contentPadding, thứ tự chuỗi Modifier, Animation (animate*AsState, AnimatedVisibility, animateContentSize, Spring, updateTransition), Accessibility/Semantics Tree và kiểm thử với ứng dụng Superheroes.",
  sections: [
    {
      heading: "6.1. Nền tảng Kotlin cho Unit 3: Generics, Collections và Higher-Order Functions",
      bodyHtml: `<p>Slide 4–5 của Lesson 6 Part 1 nêu các chủ đề Kotlin nền tảng thuộc <b>Pathway 1 (More Kotlin fundamentals)</b> trước khi vào phần danh sách cuộn và Material Design 3. Dưới đây là tóm tắt cô đọng các khái niệm cốt lõi phục vụ trực tiếp cho danh sách và lambda trong Compose:</p>
<ul>
  <li><b>Generics</b>: cho phép lớp, interface hoặc hàm làm việc với kiểu dữ liệu tổng quát <code>&lt;T&gt;</code> mà vẫn an toàn kiểu lúc biên dịch (ví dụ <code>List&lt;Affirmation&gt;</code>, <code>MutableState&lt;T&gt;</code>, <code>data class Question&lt;T&gt;(...)</code>).</li>
  <li><b>Objects, Companion Object và Extensions</b>: <code>object</code> tạo singleton duy nhất; <code>companion object</code> chứa hằng số/hàm gắn với lớp; extension function/property mở rộng API cho kiểu có sẵn mà không cần kế thừa.</li>
  <li><b>Collections (bộ sưu tập)</b>: phân biệt bộ sưu tập chỉ đọc (<code>List&lt;T&gt;</code>, <code>Set&lt;T&gt;</code>, <code>Map&lt;K, V&gt;</code>) và có thể thay đổi (<code>MutableList</code>, <code>MutableSet</code>, <code>MutableMap</code>).</li>
  <li><b>Higher-order functions với Collections</b>: các hàm nhận lambda để biến đổi, lọc, gom nhóm hoặc sắp xếp dữ liệu một cách khai báo:</li>
</ul>
<table>
  <thead>
    <tr>
      <th>Hàm bậc cao</th>
      <th>Công dụng</th>
      <th>Kiểu kết quả</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>forEach { ... }</code></td>
      <td>Duyệt và thực thi hành động cho từng phần tử</td>
      <td><code>Unit</code></td>
    </tr>
    <tr>
      <td><code>map { ... }</code></td>
      <td>Ánh xạ mỗi phần tử sang giá trị/kiểu mới</td>
      <td><code>List&lt;R&gt;</code></td>
    </tr>
    <tr>
      <td><code>filter { ... }</code></td>
      <td>Giữ lại các phần tử thỏa mãn điều kiện boolean</td>
      <td><code>List&lt;T&gt;</code></td>
    </tr>
    <tr>
      <td><code>groupBy { ... }</code></td>
      <td>Gom nhóm phần tử theo khóa trả về từ lambda</td>
      <td><code>Map&lt;K, List&lt;T&gt;&gt;</code></td>
    </tr>
    <tr>
      <td><code>fold(initial) { acc, item -&gt; ... }</code></td>
      <td>Gộp toàn bộ phần tử thành một giá trị tích lũy duy nhất</td>
      <td><code>R</code></td>
    </tr>
    <tr>
      <td><code>sortedBy { ... }</code></td>
      <td>Sắp xếp tăng dần theo tiêu chí trích xuất từ lambda</td>
      <td><code>List&lt;T&gt;</code></td>
    </tr>
  </tbody>
</table>
<div class="th-note"><b>Lưu ý phạm vi slide:</b> Bộ slide PDF Lesson 6 Part 1 liệt kê Pathway 1 ở slide 4–5 rồi đi thẳng vào Pathway 2 (Affirmations); bảng trên tóm tắt nhanh kiến thức chuẩn của Pathway 1 để ôn tập đầy đủ cùng <code>items(list) { ... }</code>.</div>`
    },
    {
      heading: "6.2. Ứng dụng Affirmations: Mô hình dữ liệu và luồng hiển thị",
      bodyHtml: `<p>Ứng dụng <b>Affirmations</b> hiển thị một luồng cuộn (scrollable feed) gồm nhiều thẻ (<code>Card</code>), mỗi thẻ ghép một câu khẳng định tích cực với một hình ảnh minh họa. Thay vì viết tay 50 thẻ, ta tách dữ liệu thành <code>List&lt;Affirmation&gt;</code> rồi render lặp qua dữ liệu.</p>
<p><b>Cấu trúc 3 tệp chính:</b> <code>Affirmation.kt</code> (mô hình dữ liệu) → <code>Datasource.kt</code> (tạo danh sách) → <code>MainActivity.kt</code> (điểm vào giao diện).</p>
<p><b>Luồng dữ liệu (Data Flow):</b> <code>Datasource</code> → <code>List&lt;Affirmation&gt;</code> → <code>LazyColumn (items)</code> → <code>AffirmationCard</code> → <code>Screen</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin (Affirmation.kt &amp; Datasource.kt)</span></div><pre><code>// Mô hình dữ liệu dùng resource annotation để đảm bảo an toàn kiểu ID
data class Affirmation(
    @StringRes val stringResourceId: Int,
    @DrawableRes val imageResourceId: Int
)

// Nguồn dữ liệu trả về danh sách bất biến List&lt;Affirmation&gt;
class Datasource {
    fun loadAffirmations(): List&lt;Affirmation&gt; {
        return listOf(
            Affirmation(R.string.affirmation1, R.drawable.image1),
            Affirmation(R.string.affirmation2, R.drawable.image2),
            // ...
        )
    }
}</code></pre></div>`
    },
    {
      heading: "6.3. Danh sách cuộn: Column so với LazyColumn và Card",
      bodyHtml: `<p><b>Vấn đề của <code>Column</code> khi danh sách lớn:</b> <code>Column</code> compose và đo đạc <b>toàn bộ</b> phần tử con ngay lập tức — kể cả những mục nằm ngoài màn hình (ví dụ 1.000 mục dù viewport chỉ thấy khoảng 6 mục, khiến 994 mục ẩn vẫn tốn tài nguyên).</p>
<p><b><code>LazyColumn</code></b> giải quyết vấn đề bằng cách chỉ compose và layout các mục đang hiển thị trong viewport cộng thêm một vùng đệm nhỏ (buffer). Tương tự, Compose cung cấp <code>LazyRow</code> cho danh sách cuộn ngang.</p>
<table>
  <thead>
    <tr>
      <th>Tiêu chí</th>
      <th><code>Column</code></th>
      <th><code>LazyColumn</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Thời điểm compose</b></td>
      <td>Compose toàn bộ phần tử con ngay lập tức</td>
      <td>Chỉ compose phần tử hiển thị và vùng đệm nhỏ</td>
    </tr>
    <tr>
      <td><b>Phù hợp với</b></td>
      <td>Nội dung nhỏ, số lượng phần tử cố định</td>
      <td>Danh sách dài hoặc không biết trước số lượng</td>
    </tr>
    <tr>
      <td><b>Cú pháp thêm dữ liệu</b></td>
      <td>Đặt trực tiếp các composable con hoặc vòng lặp</td>
      <td>Dùng DSL <code>items(list) { item -&gt; ... }</code></td>
    </tr>
  </tbody>
</table>
<p><b>6 bước xây dựng <code>AffirmationList</code> và <code>AffirmationCard</code>:</b></p>
<ol>
  <li>Khai báo <code>LazyColumn { }</code> rỗng bên trong <code>AffirmationList</code>.</li>
  <li>Thêm <code>items(affirmationList) { affirmation -&gt; ... }</code> để cung cấp danh sách và lambda vẽ từng mục.</li>
  <li>Render thử <code>Text(text = stringResource(affirmation.stringResourceId))</code>.</li>
  <li>Tách giao diện một mục ra composable riêng <code>AffirmationCard(affirmation, modifier)</code> bọc bằng <code>Card</code>.</li>
  <li>Bên trong <code>Card</code>, dùng <code>Column</code> xếp <code>Image</code> (<code>fillMaxWidth()</code>, <code>height(194.dp)</code>, <code>contentScale = ContentScale.Crop</code>) phía trên <code>Text</code> (<code>style = MaterialTheme.typography.headlineSmall</code>, <code>Modifier.padding(16.dp)</code>).</li>
  <li>Gọi <code>AffirmationCard</code> trong khối <code>items(...)</code> và điều chỉnh khoảng cách bằng <code>Modifier.padding(8.dp)</code> hoặc <code>Arrangement.spacedBy(8.dp)</code>.</li>
</ol>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun AffirmationCard(
    affirmation: Affirmation,
    modifier: Modifier = Modifier
) {
    Card(modifier = modifier) {
        Column {
            Image(
                painter = painterResource(affirmation.imageResourceId),
                contentDescription = null,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(194.dp),
                contentScale = ContentScale.Crop
            )
            Text(
                text = stringResource(affirmation.stringResourceId),
                style = MaterialTheme.typography.headlineSmall,
                modifier = Modifier.padding(16.dp)
            )
        }
    }
}

@Composable
private fun AffirmationList(
    affirmationList: List&lt;Affirmation&gt;,
    modifier: Modifier = Modifier
) {
    LazyColumn(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        items(affirmationList) { affirmation -&gt;
            AffirmationCard(
                affirmation = affirmation,
                modifier = Modifier.padding(horizontal = 8.dp)
            )
        }
    }
}</code></pre></div>
<p><b>Phân biệt <code>Modifier.padding(8.dp)</code> trên từng Card và <code>Arrangement.spacedBy(8.dp)</code> trên <code>LazyColumn</code>:</b></p>
<ul>
  <li>Đặt <code>Modifier.padding(8.dp)</code> trên mỗi <code>Card</code> tạo lề cả 4 cạnh → khoảng cách giữa 2 thẻ liền kề bị cộng dồn thành <b>16dp</b> (8dp + 8dp), còn mép ngoài cùng là 8dp.</li>
  <li>Đặt <code>verticalArrangement = Arrangement.spacedBy(8.dp)</code> trên <code>LazyColumn</code> chỉ chèn đúng <b>8dp</b> giữa các mục liền kề và không tự thêm lề thừa ở hai đầu/hai bên.</li>
</ul>
<p><b>Các lỗi thường gặp với danh sách (slide 25):</b></p>
<table>
  <thead>
    <tr>
      <th>Cách viết sai</th>
      <th>Nguyên nhân</th>
      <th>Cách sửa đúng</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>LazyColumn { Card(a) }</code></td>
      <td>Thiếu hàm DSL <code>items()</code></td>
      <td><code>items(list) { Card(it) }</code></td>
    </tr>
    <tr>
      <td><code>Card(list[0])</code></td>
      <td>Bỏ qua phần tử hiện tại của vòng lặp</td>
      <td>Dùng biến item truyền vào lambda</td>
    </tr>
    <tr>
      <td><code>padding</code> đặt sai trên toàn danh sách</td>
      <td>Đệm cả khung danh sách thay vì nội dung/từng thẻ</td>
      <td>Đệm từng Card hoặc dùng <code>contentPadding</code></td>
    </tr>
  </tbody>
</table>`
    },
    {
      heading: "6.4. Adaptive Icon, thư mục mipmap và Vector Drawable",
      bodyHtml: `<p>Trên Android, mỗi hãng điện thoại hoặc launcher có thể cắt biểu tượng ứng dụng theo hình dáng mặt nạ riêng: <b>Circle</b> (tròn), <b>Squircle</b>, <b>Rounded square</b> (vuông bo góc) hoặc <b>Square</b> (vuông).</p>
<p><b>Adaptive Icon</b> giải quyết vấn đề bằng cách tách icon thành hai lớp để Android ghép và cắt mặt nạ lúc chạy (runtime):</p>
<ul>
  <li><b>Foreground layer</b>: logo hoặc biểu tượng chính của ứng dụng.</li>
  <li><b>Background layer</b>: màu nền phẳng hoặc hoa văn đơn giản.</li>
</ul>
<div class="th-def">
  <b>Vùng an toàn (Safe Zone) — slide 30:</b> Adaptive Icon sử dụng canvas kích thước <b>108 × 108dp</b>, trong đó vùng an toàn bên trong là <b>66 × 66dp</b> (giữ mọi chi tiết quan trọng của logo nằm trong vùng này để không bị mặt nạ launcher cắt mất).<br>
  <i>Lưu ý: slide gốc gắn nhãn kiểm chứng lại thông số hiện hành; theo tài liệu Android Developers chuẩn, vùng hiển thị viewport cắt bởi mặt nạ là 72 × 72dp và vùng an toàn đảm bảo không bao giờ bị cắt là hình tròn đường kính 66dp ở giữa canvas 108 × 108dp.</i>
</div>
<p><b>Nơi lưu trữ tài nguyên hình ảnh và icon:</b></p>
<table>
  <thead>
    <tr>
      <th>Thư mục</th>
      <th>Nội dung điển hình</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>res/drawable/</code></td>
      <td>Hình ảnh hiển thị trong ứng dụng, vector icons</td>
    </tr>
    <tr>
      <td><code>res/mipmap/</code></td>
      <td>Biểu tượng launcher / app icon với các thư mục mật độ màn hình: <code>mipmap-mdpi</code>, <code>mipmap-hdpi</code>, <code>mipmap-xhdpi</code>, <code>mipmap-xxhdpi</code>, <code>mipmap-xxxhdpi</code></td>
    </tr>
  </tbody>
</table>
<p><b>Bitmap so với Vector Drawable:</b></p>
<ul>
  <li><b>Bitmap</b> (PNG/JPG/WebP): lưu bằng điểm ảnh (pixels) nên có thể bị vỡ/mờ khi phóng lớn.</li>
  <li><b>Vector Drawable</b>: tệp XML lưu các đường dẫn (<code>&lt;path&gt;</code>) và tọa độ toán học nên phóng to/thu nhỏ sắc nét ở mọi độ phân giải.</li>
</ul>
<div class="code-block"><div class="code-head"><span>XML (Vector Drawable)</span></div><pre><code>&lt;vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24"&gt;
    &lt;path
        android:fillColor="#FFFFFF"
        android:pathData="M12,2L2,7v10l10,5 10,-5V7z" /&gt;
&lt;/vector&gt;</code></pre></div>
<p><b>Quy trình tạo icon bằng Image Asset Studio:</b> Nhấp phải vào thư mục <code>res</code> → chọn <b>Launcher Icons</b> → cấu hình lớp Foreground và Background → xem trước trên các mặt nạ (Preview masks) → <b>Finish</b>. Tránh đặt PNG thủ công, tránh để chi tiết logo tràn ngoài safe zone, và kiểm tra không gắn nhầm ảnh foreground/background.</p>`
    },
    {
      heading: "6.5. Bố cục lưới với LazyVerticalGrid",
      bodyHtml: `<p>Danh sách một cột dễ gây lãng phí không gian chiều ngang khi các phần tử nhỏ hoặc gần vuông. <b><code>LazyVerticalGrid</code></b> hoạt động tương tự <code>LazyColumn</code> nhưng có thêm tham số bắt buộc <code>columns</code> để xếp nhiều cột trên mỗi hàng.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Cố định đúng 2 cột trên mọi màn hình
LazyVerticalGrid(
    columns = GridCells.Fixed(2)
) {
    items(topicList) { topic -&gt;
        TopicCard(topic)
    }
}

// Tự tính số cột dựa trên bề rộng tối thiểu của mỗi ô
LazyVerticalGrid(
    columns = GridCells.Adaptive(minSize = 128.dp)
) {
    items(topicList) { topic -&gt;
        TopicCard(topic)
    }
}

// Composable hiển thị một ô lưới
@Composable
fun TopicCard(topic: Topic, modifier: Modifier = Modifier) {
    Card(modifier = modifier) {
        Box {
            Image(
                painter = painterResource(topic.imageRes),
                contentDescription = null
            )
            Text(text = stringResource(topic.stringRes))
        }
    }
}</code></pre></div>
<p><b>So sánh chiến lược chia cột và lỗi thường gặp:</b></p>
<ul>
  <li><code>GridCells.Fixed(n)</code>: cố định chính xác <code>n</code> cột bất kể độ rộng màn hình.</li>
  <li><code>GridCells.Adaptive(minSize = 128.dp)</code>: tự động đặt nhiều cột nhất có thể sao cho mỗi cột rộng ít nhất <code>128.dp</code> (trên máy tính bảng sẽ tự tăng số cột so với điện thoại; slide 40 minh họa sơ đồ cùng 2 cột mang tính tượng trưng).</li>
  <li><b>Lỗi cần tránh</b>: không tự ghép thủ công <code>Row</code> bên trong <code>LazyColumn</code> (làm mất cơ chế lưới lazy chuẩn), không chọn <code>minSize</code> quá lớn như <code>500.dp</code> (không phù hợp điện thoại), và không quên bọc dữ liệu trong <code>items(...)</code>.</li>
</ul>
<div class="th-note"><b>Lưu ý errata Part 1:</b> Bảng lỗi ở slide 36 và 42 trên slide gốc bị dán lặp nhầm một dòng chéo giữa phần Icon và phần Grid; nội dung trên đã sắp xếp lại đúng từng chủ đề.</div>
<div class="th-def">
  <b>Chọn container theo quy mô và hình dạng nội dung:</b> <code>Column</code> (ít, cố định) → <code>LazyColumn</code> + <code>items()</code> (danh sách dài/không cố định) → <code>LazyVerticalGrid</code> + <code>columns</code> (dữ liệu dạng lưới).
</div>`
    },
    {
      heading: "6.6. Material Design 3 và hệ thống Design System",
      bodyHtml: `<p>Lesson 6 Part 2 (80 slides) đi từ các quyết định thiết kế lặp lại → xây dựng <b>Design System</b> → <b>tokens</b> (giá trị quy ước) → <b>components</b> tái sử dụng để đảm bảo sự nhất quán trên toàn ứng dụng.</p>
<p>Không có design system, mỗi màn hình tự chọn một sắc xanh khác nhau, cỡ chữ trôi dần, góc bo lệch nhau và chi phí tái cấu trúc (hoặc thêm Dark mode) rất đắt.</p>
<p><b>Material Design 3 (M3)</b> là hệ thống thiết kế hiện hành cung cấp hướng dẫn về: Color, Typography, Shape, Components, Layout, Motion và Accessibility.</p>
<table>
  <thead>
    <tr>
      <th>Tiêu chí</th>
      <th>Material 2 (cũ)</th>
      <th>Material 3 (chuẩn hiện tại)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Mô hình màu</b></td>
      <td>Mô hình theme cũ</td>
      <td>Các vai trò màu ngữ nghĩa (semantic color roles)</td>
    </tr>
    <tr>
      <td><b>Gói thư viện Compose</b></td>
      <td><code>androidx.compose.material</code></td>
      <td><code>androidx.compose.material3</code></td>
    </tr>
    <tr>
      <td><b>Khuyến nghị khóa học</b></td>
      <td>Chỉ nhắc để nhận biết</td>
      <td>Sử dụng nhất quán toàn ứng dụng</td>
    </tr>
  </tbody>
</table>
<p><b>Lộ trình triển khai:</b> Material 3 design → M3 Compose library → <code>MaterialTheme</code> → M3 Components → Giao diện ứng dụng.</p>`
    },
    {
      heading: "6.7. Material Theming: Color Roles, Typography và Shapes",
      bodyHtml: `<p><b>Kiến trúc Theme:</b> đặt <code>AppTheme</code> / <code>MaterialTheme</code> ở vị trí cao trong cây Composition để truyền ngữ cảnh dùng chung xuống mọi composable con — các thành phần không cần truyền tay từng mã màu hay cỡ chữ qua tham số.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>MaterialTheme(
    colorScheme = AppColors,
    typography = AppTypography,
    shapes = AppShapes
) {
    AppContent()
}

// Đọc giá trị theme ở bất kỳ composable con nào
val primaryColor = MaterialTheme.colorScheme.primary
val titleStyle = MaterialTheme.typography.headlineSmall
val cardShape = MaterialTheme.shapes.medium</code></pre></div>
<p><b>Tái cấu trúc trước và sau khi dùng Theme (loại bỏ hard-code):</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// TRƯỚC: mã màu và cỡ chữ gán cứng, khó bảo trì và khó hỗ trợ Dark theme
Text(
    text = "Hello",
    color = Color(0xFF123456),
    fontSize = 24.sp
)

// SAU: dùng vai trò ngữ nghĩa từ MaterialTheme
Text(
    text = "Hello",
    color = MaterialTheme.colorScheme.primary,
    style = MaterialTheme.typography.headlineSmall
)</code></pre></div>
<p><b>1. Hệ thống màu ngữ nghĩa (Color Roles) và Light/Dark Theme:</b></p>
<ul>
  <li><b>6 vai trò cốt lõi</b>: <code>primary</code>, <code>secondary</code>, <code>tertiary</code>, <code>surface</code>, <code>background</code>, <code>error</code>.</li>
  <li><b>Nguyên tắc ghép cặp (Paired Roles)</b>: mỗi vai trò nền luôn đi cùng vai trò <code>on*</code> cho nội dung/chữ bên trên để bảo đảm độ dễ đọc khi đổi sang Dark theme (không viết <code>if (isDark)</code> rải rác trong từng component). Ví dụ: <code>primary</code> đi với <code>onPrimary</code>; <code>primaryContainer</code> (nhấn nhẹ hơn) đi với <code>onPrimaryContainer</code>; <code>surface</code> đi với <code>onSurface</code>.</li>
  <li><b>Phân tầng bề mặt (Surface Hierarchy)</b>: <code>Background</code> (nền màn hình tổng) → <code>Surface</code> (lớp container) → <code>Content</code> (chữ/icon dễ đọc).</li>
  <li><b>Không dùng màu <code>error</code> để trang trí</b> và luôn kiểm tra độ tương phản: <b>WCAG AA 4.5:1</b> cho văn bản thường, <b>3:1</b> cho văn bản lớn.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>Button(
    colors = ButtonDefaults.buttonColors(
        containerColor = MaterialTheme.colorScheme.primary,
        contentColor = MaterialTheme.colorScheme.onPrimary
    ),
    onClick = {}
) {
    Text("Continue")
}</code></pre></div>
<p><b>2. Hệ thống kiểu chữ (Typography Scale):</b> mỗi text style quy định vai trò, cỡ chữ, độ đậm (weight), chiều cao dòng (line height) và giãn chữ (letter spacing). Thứ bậc từ lớn đến nhỏ: <code>Display</code> (nhấn rất lớn) → <code>Headline</code> (tiêu đề màn hình/mục) → <code>Title</code> (tiêu đề component) → <code>Body</code> (nội dung đọc chính) → <code>Label</code> (nhãn phụ/nút bấm ngắn gọn). Ví dụ thay <code>29.sp</code>/<code>17.sp</code>/<code>12.sp</code> bằng <code>headlineSmall</code>/<code>bodyLarge</code>/<code>labelMedium</code>.</p>
<p><b>3. Hệ thống hình dạng (Shape Scale):</b> giúp gom nhóm thị giác và tạo ngôn ngữ góc bo nhất quán:</p>
<table>
  <thead>
    <tr>
      <th>Cấp độ Shape</th>
      <th>Bán kính bo tham khảo</th>
      <th>Ứng dụng điển hình</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Small</code></td>
      <td>4–8dp</td>
      <td>Thành phần nhỏ gọn (chip, nút phụ)</td>
    </tr>
    <tr>
      <td><code>Medium</code></td>
      <td>12–16dp</td>
      <td><code>Card</code> và container gom nhóm nội dung</td>
    </tr>
    <tr>
      <td><code>Large</code></td>
      <td>20–28dp</td>
      <td>Bề mặt nổi bật (sheet, dialog, khối lớn)</td>
    </tr>
  </tbody>
</table>`
    },
    {
      heading: "6.8. Thành phần Material 3, Scaffold và thứ tự chuỗi Modifier",
      bodyHtml: `<p><b>Ma trận chọn thành phần M3 theo mục đích:</b></p>
<table>
  <thead>
    <tr>
      <th>Yêu cầu giao diện</th>
      <th>Component M3 phù hợp</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Gom nhóm nội dung liên quan (ảnh, tiêu đề, mô tả)</td>
      <td><code>Card</code></td>
    </tr>
    <tr>
      <td>Khung cấu trúc màn hình (slots: topBar, content, FAB, bottomBar)</td>
      <td><code>Scaffold</code></td>
    </tr>
    <tr>
      <td>Hành động chính trên màn hình</td>
      <td><code>Button</code></td>
    </tr>
    <tr>
      <td>Ngữ cảnh và tiêu đề phía trên cùng</td>
      <td><code>TopAppBar</code></td>
    </tr>
    <tr>
      <td>Vùng chứa tổng quát có áp dụng theme (màu, chữ, elevation)</td>
      <td><code>Surface</code></td>
    </tr>
  </tbody>
</table>
<p><b>Phân biệt <code>Card</code> và <code>Surface</code>:</b> <code>Card</code> mang ngữ nghĩa nhóm các thông tin liên quan thành một mục; <code>Surface</code> là vùng chứa nền themed tổng quát hơn (không lạm dụng <code>Card</code> chỉ để trông đẹp).</p>
<p><b><code>Scaffold</code> và <code>innerPadding</code>:</b> <code>Scaffold</code> quản lý các vùng ngoài (<code>topBar</code>, <code>bottomBar</code>, <code>floatingActionButton</code>) và trả về <code>innerPadding</code> để tránh nội dung bị che khuất. Với danh sách cuộn, có hai cách áp dụng quan trọng:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Cách 1 (slide 45): đệm trực tiếp gốc nội dung — an toàn, không bị chồng lấn
Scaffold(
    topBar = { TopAppBar(title = { Text("Superheroes") }) }
) { innerPadding -&gt;
    LazyColumn(modifier = Modifier.padding(innerPadding)) {
        // ...
    }
}

// Cách 2 (slide 76): truyền contentPadding — danh sách cuộn mượt mà sát mép thanh bar
Scaffold(
    topBar = { TopAppBar(title = { Text("Superheroes") }) }
) { innerPadding -&gt;
    LazyColumn(contentPadding = innerPadding) {
        items(heroes) { hero -&gt;
            Card(shape = MaterialTheme.shapes.medium) {
                // ...
            }
        }
    }
}</code></pre></div>
<p><b>6 nhóm trách nhiệm của <code>Modifier</code>:</b> Layout (<code>padding</code>, <code>fillMaxWidth</code>), Appearance (<code>clip</code>, <code>background</code>), Interaction (<code>clickable</code>), Semantics (<code>semantics</code>), Input và Animation (<code>animateContentSize</code>).</p>
<p><b>Thứ tự nối chuỗi Modifier (Chaining) quyết định kết quả vẽ và vùng bấm:</b></p>
<ul>
  <li><code>Modifier.clip(shape).background(color)</code>: cắt bo góc trước rồi mới tô nền → nền được bo tròn đúng <code>shape</code>.</li>
  <li><code>Modifier.background(color).clip(shape)</code>: tô nền chữ nhật trước rồi mới cắt các phần tử sau → phần nền phía trước <b>không</b> bị bo góc.</li>
  <li><code>Modifier.padding(16.dp).background(color)</code>: khoảng đệm nằm <i>ngoài</i> vùng màu nền (tạo khoảng trống tương tự margin).</li>
  <li><code>Modifier.background(color).padding(16.dp)</code>: màu nền bao phủ toàn bộ, khoảng đệm nằm <i>bên trong</i> vùng nền.</li>
  <li><code>Modifier.clip(shape).background(color).clickable { ... }</code>: vùng nhấn và hiệu ứng gợn sóng (ripple) gọn trong hình bo góc.</li>
</ul>`
    },
    {
      heading: "6.9. Hoạt ảnh (Animation) trong Jetpack Compose",
      bodyHtml: `<p>Hoạt ảnh có ích khi giải thích sự thay đổi: có thứ vừa đổi trạng thái, xuất hiện, biến mất, di chuyển hoặc thay đổi kích thước. Luồng hoạt ảnh trong Compose: <b>State change</b> → <b>Target value</b> → <b>Animation tạo giá trị trung gian</b> → <b>UI update</b>.</p>
<p><b>Cây quyết định chọn API Animation (slide 60):</b></p>
<table>
  <thead>
    <tr>
      <th>Điều gì thay đổi?</th>
      <th>API Compose phù hợp</th>
      <th>Ghi chú sử dụng</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Một thuộc tính đơn lẻ</b> (alpha, dp, color, offset)</td>
      <td><code>animate*AsState</code></td>
      <td>Ví dụ <code>animateFloatAsState</code>, <code>animateDpAsState</code></td>
    </tr>
    <tr>
      <td><b>Ẩn / hiện nội dung</b></td>
      <td><code>AnimatedVisibility</code></td>
      <td>Tự động animate hiệu ứng enter/exit theo biến boolean</td>
    </tr>
    <tr>
      <td><b>Kích thước động của nội dung</b> (Card mở rộng)</td>
      <td><code>Modifier.animateContentSize()</code></td>
      <td>Tự co giãn mượt mà thay vì gán cứng chiều cao; có thể tùy biến với <code>spring(...)</code></td>
    </tr>
    <tr>
      <td><b>Nhiều thuộc tính đồng bộ cùng một state</b></td>
      <td><code>updateTransition</code></td>
      <td>Phối hợp đồng thời color, size, elevation theo trạng thái chung</td>
    </tr>
  </tbody>
</table>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// 1. animate*AsState: đổi một giá trị theo state
val alpha by animateFloatAsState(
    targetValue = if (visible) 1f else 0f,
    label = "alpha"
)
val size by animateDpAsState(
    targetValue = if (selected) 180.dp else 100.dp,
    label = "size"
)

// 2. AnimatedVisibility: hiện/ẩn chi tiết mở rộng
AnimatedVisibility(visible = expanded) {
    Text("More details")
}

// 3. animateContentSize + Spring animationSpec (chuẩn M3 mở rộng Card)
Column(
    modifier = Modifier.animateContentSize(
        animationSpec = spring(
            dampingRatio = Spring.DampingRatioNoBouncy,
            stiffness = Spring.StiffnessMedium
        )
    )
) {
    Text("Summary")
    if (expanded) {
        Text("Additional content appears here")
    }
}</code></pre></div>
<div class="th-note"><b>Lưu ý phạm vi slide:</b> Slide 58 trình bày <code>Modifier.animateContentSize()</code> mặc định; tham số <code>animationSpec = spring(...)</code> được bổ sung để nắm cấu hình vật lý lò xo phổ biến khi làm hiệu ứng mở rộng Card trong Unit 3.</div>`
    },
    {
      heading: "6.10. Accessibility, Semantics Tree và thực hành Superheroes",
      bodyHtml: `<p><b>Giao diện thị giác (Visual UI)</b> truyền đạt hình dáng, còn <b>Semantics layer</b> truyền đạt ý nghĩa. Các dịch vụ trợ năng (như TalkBack) và công cụ kiểm thử tự động đều tương tác với ứng dụng thông qua <b>Semantics Tree</b> (chứa văn bản/nhãn, role, state, content description và actions).</p>
<p><b>Quy tắc chọn <code>contentDescription</code> (slide 65–66):</b></p>
<table>
  <thead>
    <tr>
      <th>Loại hình ảnh / biểu tượng</th>
      <th>Cần <code>contentDescription</code>?</th>
      <th>Hướng xử lý</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Meaningful</b> (mang ý nghĩa hành động)</td>
      <td><b>CÓ</b></td>
      <td>Mô tả rõ chức năng/ý nghĩa (ví dụ: <code>"Superhero logo"</code>)</td>
    </tr>
    <tr>
      <td><b>Informational</b> (chứa thông tin thiết yếu)</td>
      <td><b>CÓ</b></td>
      <td>Mô tả nội dung thông tin mà hình truyền đạt</td>
    </tr>
    <tr>
      <td><b>Decorative</b> (chỉ trang trí)</td>
      <td><b>KHÔNG</b></td>
      <td>Đặt <code>contentDescription = null</code></td>
    </tr>
    <tr>
      <td><b>Redundant</b> (lặp lại nội dung bên cạnh)</td>
      <td><b>TRÁNH LẶP</b></td>
      <td>Tránh để TalkBack đọc trùng hai lần</td>
    </tr>
  </tbody>
</table>
<p>Các công cụ semantics nâng cao cho điều khiển tùy biến: <code>Modifier.semantics { contentDescription = "Add to favorites" }</code>, thiết lập <code>role</code>, <code>stateDescription</code> và <code>clearAndSetSemantics</code>.</p>
<p><b>Kiểm tra khả năng tiếp cận toàn diện:</b></p>
<ul>
  <li><b>Touch targets</b>: vùng tương tác tối thiểu <b>48dp</b>, không thiết kế icon-only chật chội.</li>
  <li><b>Text scaling</b>: tăng cỡ chữ hệ thống và kiểm tra bố cục không bị tràn/cắt chữ.</li>
  <li><b>Contrast + Dark theme</b>: kiểm tra cả hai chế độ Light và Dark.</li>
  <li><b>Quy trình kiểm thử thủ công</b>: Inspect semantics → Run app → bật TalkBack → tăng cỡ chữ → kiểm tra độ tương phản/vùng chạm → Fix → Retest.</li>
</ul>
<p><b>Phân biệt UI Test và Accessibility Test:</b></p>
<ul>
  <li><b>UI test</b> trả lời câu hỏi: <i>“Tính năng/trạng thái có tồn tại và hoạt động đúng không?”</i></li>
  <li><b>Accessibility test</b> trả lời câu hỏi: <i>“Người dùng có thể khám phá và hiểu được giao diện đó không?”</i></li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin (Compose Semantics Test)</span></div><pre><code>composeTestRule
    .onNodeWithText("Hello")
    .assertExists()

// Có thể tìm node theo contentDescription khi phù hợp
composeTestRule
    .onNodeWithContentDescription("Superhero logo")
    .assertExists()</code></pre></div>
<p><b>Tổng hợp trên ứng dụng thực hành Superheroes:</b></p>
<ul>
  <li><b>Quy trình thiết kế</b>: Requirement → Design → Theme → Components → Layout → Accessibility → Testing.</li>
  <li><b>Ánh xạ mã sang giao diện</b>: <code>Scaffold</code> (khung màn hình + <code>TopAppBar</code>) → <code>LazyColumn(contentPadding = innerPadding)</code> (danh sách) → <code>Card</code> (mục anh hùng) → <code>Text</code>/<code>Image</code> (nội dung) → <code>MaterialTheme</code> (hệ thống thị giác) → <code>Modifier</code> (bố cục và tương tác).</li>
  <li><b>Checklist lỗi phổ biến cần tránh (slide 78)</b>: gán cứng màu/cỡ chữ, bỏ qua <code>MaterialTheme</code>, sai thứ tự <code>Modifier</code>, padding/shape tùy tiện, lạm dụng animation, thiếu semantics, độ tương phản kém, không test Dark theme, không test Accessibility, phân cấp chữ mờ nhạt, chọn sai component và viết UI thành một khối nguyên khối (monolithic).</li>
</ul>`
    }
  ],
  examTraps: [
    "Column compose toàn bộ phần tử ngay cả khi nằm ngoài màn hình; LazyColumn chỉ compose các mục đang hiển thị cộng thêm vùng đệm nhỏ, và bắt buộc dùng DSL items(list) { ... } để hiển thị danh sách.",
    "Đặt Modifier.padding(8.dp) trên từng Card tạo khoảng cách giữa hai thẻ là 16dp (cộng dồn 8+8); dùng verticalArrangement = Arrangement.spacedBy(8.dp) trên LazyColumn tạo đúng khoảng cách 8dp giữa các mục.",
    "Adaptive Icon gồm 2 lớp foreground + background; canvas 108×108dp có vùng an toàn 66×66dp ở giữa để không bị cắt bởi mặt nạ launcher. App icon lưu trong res/mipmap/ (không phải res/drawable/).",
    "LazyVerticalGrid dùng GridCells.Fixed(n) để cố định đúng n cột, hoặc GridCells.Adaptive(minSize = ...) để tự tính số cột theo bề rộng màn hình (tránh đặt minSize quá lớn như 500.dp).",
    "Trong Material 3, luôn dùng các cặp vai trò ngữ nghĩa (primary / onPrimary, surface / onSurface, primaryContainer / onPrimaryContainer) thay vì gán cứng RGB/fontSize; dùng MaterialTheme.colorScheme / typography / shapes để hỗ trợ Light/Dark theme tự động.",
    "Thứ tự nối Modifier thay đổi kết quả hiển thị: clip(shape).background(color) sẽ bo góc nền, còn background(color).clip(shape) KHÔNG bo góc nền; padding trước background là lề ngoài, sau background là đệm trong.",
    "Với Scaffold bao quanh LazyColumn, ưu tiên truyền contentPadding = innerPadding thay vì Modifier.padding(innerPadding) để nội dung cuộn mượt mà tới sát mép TopAppBar/BottomBar.",
    "Chọn đúng API Animation: một giá trị đơn dùng animate*AsState, ẩn/hiện dùng AnimatedVisibility, nội dung đổi chiều cao dùng Modifier.animateContentSize(), nhiều thuộc tính đồng bộ dùng updateTransition."
  ]
});
