window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 5,
  title: "Compose Unit 2: UI tương tác, State & Testing",
  slide: "Slide Lesson 5 · Đầy đủ",
  pages: "48 slides",
  shortChapter: 4,
  quizChapter: 4,
  summary: "Xây dựng ứng dụng Jetpack Compose tương tác: Button, Spacer, Modifier.clickable, State với remember/mutableStateOf/mutableIntStateOf/mutableFloatStateOf và delegate by, cơ chế Recomposition, gỡ lỗi bằng Debugger và Evaluate Expression, các điều khiển nhập liệu (TextField, KeyboardOptions, ImeAction, PasswordVisualTransformation, Checkbox, Switch, RadioButton, Slider), State Hoisting tách Stateful và Stateless Composable theo luồng dữ liệu một chiều (UDF), Derived state (toDoubleOrNull), Resource annotations (@StringRes, @DrawableRes), và kiểm thử tự động theo mô hình AAA (Local Unit Test với assertEquals và Compose UI Test với createComposeRule).",
  sections: [
    {
      heading: "5.1. Mục tiêu Unit 2 và luồng tương tác Dice Roller",
      bodyHtml: `<p>Unit 2 kết hợp nền tảng Kotlin với các kỹ thuật xây dựng giao diện tương tác, quản lý trạng thái và kiểm thử tự động trong Jetpack Compose:</p>
<ul>
  <li><b>Nền tảng Kotlin (Pathway 1)</b>: câu lệnh điều kiện và null safety, lập trình hướng đối tượng (lớp, đối tượng, kế thừa), hàm lambda và hàm bậc cao.</li>
  <li><b>Ứng dụng Compose (Pathway 2 và 3)</b>: <code>Button</code>, <code>Image</code>, <code>TextField</code>, <code>Checkbox</code>, <code>Switch</code>, <code>RadioButton</code>, <code>Slider</code>; State và Recomposition; State Hoisting; Debugger và Automated Tests.</li>
</ul>
<p><b>Luồng tương tác mẫu của ứng dụng Dice Roller (Pathway 2):</b></p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Bước</th>
      <th>Vai trò</th>
      <th>Ví dụ Dice Roller</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1. Đầu vào</td>
      <td>Hành động người dùng</td>
      <td>Người dùng nhấn nút <b>Roll</b></td>
    </tr>
    <tr>
      <td>2. Xử lý</td>
      <td>Cập nhật dữ liệu/logic</td>
      <td>Sinh số ngẫu nhiên trong khoảng <code>1..6</code></td>
    </tr>
    <tr>
      <td>3. Đầu ra</td>
      <td>Ánh xạ tài nguyên</td>
      <td>Chọn drawable mặt xúc xắc tương ứng qua biểu thức <code>when</code></td>
    </tr>
    <tr>
      <td>4. UI</td>
      <td>Hiển thị lại màn hình</td>
      <td><code>Image</code> cập nhật tự động sau <b>recomposition</b></td>
    </tr>
  </tbody>
</table></div>`
    },
    {
      heading: "5.2. Button, Icon, Spacer và Modifier.clickable",
      bodyHtml: `<p><b><code>Button()</code></b> là composable tạo nút bấm và xử lý hành động khi người dùng nhấn. Các tham số chính:</p>
<ul>
  <li><code>onClick</code>: hàm lambda được gọi khi nhấn nút.</li>
  <li><code>enabled</code>: bật hoặc tắt khả năng tương tác.</li>
  <li><code>colors</code>, <code>shape</code>, <code>border</code>: tùy biến màu sắc, hình dạng và đường viền.</li>
  <li><code>content</code>: nội dung bên trong nút, thường là <code>Text</code> hoặc <code>Icon</code> + <code>Text</code>.</li>
</ul>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Nút cơ bản lấy chuỗi từ tài nguyên strings.xml
Column(
    modifier = modifier,
    horizontalAlignment = Alignment.CenterHorizontally
) {
    Button(onClick = { /* TODO */ }) {
        Text(stringResource(R.string.roll))
    }
}

// Tùy biến giao diện Button với Icon, Spacer, BorderStroke và RoundedCornerShape
Button(
    onClick = { },
    border = BorderStroke(2.dp, Color.Red),
    shape = RoundedCornerShape(CornerSize(2.dp)),
    colors = ButtonDefaults.buttonColors(
        containerColor = Color.Blue,
        contentColor = Color.White,
    )
) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Icon(
            painter = painterResource(R.drawable.android_48dp),
            contentDescription = null
        )
        Spacer(Modifier.width(8.dp))
        Text("Đăng nhập", fontSize = 18.sp)
    }
}</code></pre></div>
<p><b>Tạo khoảng cách với <code>Spacer</code>:</b> dùng <code>Spacer(modifier = Modifier.height(16.dp))</code> hoặc <code>Modifier.width(8.dp)</code>. Quy ước: sử dụng đơn vị <code>dp</code> cho kích thước bố cục (thường là bội số của <code>4.dp</code>), và <b>tránh</b> chèn khoảng trắng vào chuỗi ký tự để căn chỉnh giao diện.</p>
<p><b><code>Modifier.clickable()</code></b> cho phép bắt sự kiện nhấn trên bất kỳ composable nào như <code>Text</code>, <code>Image</code> hay container:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>public fun Modifier.clickable(
    enabled: Boolean = true,
    onClickLabel: String? = null,
    role: Role? = null,
    interactionSource: MutableInteractionSource? = null,
    onClick: () -&gt; Unit
): Modifier

// Ví dụ gắn sự kiện nhấn trực tiếp lên Text
Text(
    text = "Click here",
    modifier = Modifier.clickable {
        // Xử lý sự kiện
    }
)</code></pre></div>`
    },
    {
      heading: "5.3. State, remember và cơ chế Recomposition",
      bodyHtml: `<p>Trong Jetpack Compose, <b>State quyết định UI</b> (ví dụ: nội dung <code>TextField</code>, trạng thái bật/tắt <code>Switch</code>, giá trị tiền tip tính ra, hoặc màn hình hiện tại).</p>
<p><b>Vì sao biến cục bộ thông thường không đủ?</b></p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Không nhớ trạng thái</th>
      <th>Có nhớ trạng thái (Compose State)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>var result = 1</code></td>
      <td><code>var result by remember { mutableStateOf(1) }</code></td>
    </tr>
    <tr>
      <td>Khi recomposition chạy lại hàm, biến được tạo mới và quay về giá trị <code>1</code>; gán giá trị mới cũng không kích hoạt vẽ lại UI.</td>
      <td>Giá trị được lưu giữ qua các lần recomposition; mọi thay đổi lên <code>result</code> sẽ kích hoạt cập nhật phần UI phụ thuộc.</td>
    </tr>
  </tbody>
</table></div>
<p>Ba thành phần trong biểu thức khai báo state:</p>
<ul>
  <li><code>remember { ... }</code>: lưu giữ đối tượng state qua các lần recomposition (chỉ khởi tạo ở lần Composition đầu tiên).</li>
  <li><code>mutableStateOf(1)</code>: tạo đối tượng state quan sát được (observable <code>MutableState&lt;T&gt;</code>). Với kiểu nguyên thủy, Compose cung cấp thêm <code>mutableIntStateOf(0)</code> và <code>mutableFloatStateOf(50f)</code> để tránh boxing hiệu năng.</li>
  <li>Từ khóa ủy quyền <code>by</code>: cho phép đọc và ghi trực tiếp như biến thường thay vì phải gọi <code>.value</code> (cần import <code>getValue</code> và <code>setValue</code>).</li>
</ul>
<div class="th-def">
  <b>Dòng xử lý Recomposition:</b> State thay đổi → recomposition scope bị invalidate → Compose lên lịch → chạy lại Composable liên quan → cập nhật cây UI.
</div>
<ol>
  <li><b>Ghi nhận phụ thuộc</b>: trong quá trình Composition, Compose theo dõi từng Composable đã đọc những đối tượng <code>State</code> nào.</li>
  <li><b>Đánh dấu cập nhật</b>: khi một <code>State</code> đổi giá trị, chỉ các recomposition scope đã đọc nó mới bị đánh dấu chạy lại.</li>
  <li><b>Bỏ qua phần ổn định</b>: các nhánh không phụ thuộc hoặc có tham số đầu vào không đổi có thể được bỏ qua (skip).</li>
  <li><b>Áp dụng thay đổi</b>: Compose cập nhật cây UI; bước layout và draw chỉ chạy lại khi kết quả tương ứng thực sự thay đổi.</li>
</ol>`
    },
    {
      heading: "5.4. Gỡ lỗi (Debugger) trong Android Studio",
      bodyHtml: `<p>Debugger giúp quan sát hành vi thực tế lúc chạy (runtime), đặc biệt hữu ích khi ứng dụng biên dịch thành công nhưng kết quả logic sai.</p>
<ul>
  <li>Xem giá trị state thực tế tại đúng thời điểm dừng (breakpoint).</li>
  <li>Xác định nhánh điều kiện nào (ví dụ nhánh <code>when</code>) đang được thực thi.</li>
  <li>Theo dõi biến thay đổi qua từng dòng lệnh.</li>
</ul>
<p>Ví dụ khi dừng breakpoint trong Dice Roller, ta kiểm tra được <code>result</code> đang bằng bao nhiêu, <code>imageResource</code> trỏ tới drawable nào, và nhánh <code>when</code> nào vừa được chọn. Công cụ <b>Evaluate Expression</b> cho phép thử nghiệm biểu thức mới trực tiếp khi debug mà không cần sửa mã nguồn.</p>`
    },
    {
      heading: "5.5. TextField, KeyboardOptions và VisualTransformation",
      bodyHtml: `<p>Bảng tổng hợp các composable điều khiển nhận tương tác từ người dùng trong Unit 2:</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Composable</th>
      <th>Mục đích tương tác</th>
      <th>Tham số trạng thái chính</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Button</code></td>
      <td>Sự kiện nhấn nút</td>
      <td><code>onClick</code>, <code>enabled</code></td>
    </tr>
    <tr>
      <td><code>TextField</code></td>
      <td>Nhập dữ liệu văn bản</td>
      <td><code>value</code>, <code>onValueChange</code></td>
    </tr>
    <tr>
      <td><code>Checkbox</code>, <code>Switch</code></td>
      <td>Lựa chọn kiểu đúng/sai (<code>Boolean</code>)</td>
      <td><code>checked</code>, <code>onCheckedChange</code></td>
    </tr>
    <tr>
      <td><code>RadioButton</code></td>
      <td>Chọn 1 phương án trong nhóm</td>
      <td><code>selected</code>, <code>onClick</code></td>
    </tr>
    <tr>
      <td><code>Slider</code></td>
      <td>Chọn giá trị số trong một khoảng</td>
      <td><code>value</code>, <code>onValueChange</code></td>
    </tr>
  </tbody>
</table></div>
<p><b><code>TextField</code> cơ bản:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var username by remember { mutableStateOf("admin") }
TextField(
    value = username,
    onValueChange = { username = it },
    label = { Text("Username") },
    modifier = Modifier.fillMaxWidth()
)</code></pre></div>
<p><b><code>KeyboardOptions</code></b> cấu hình cách bàn phím ảo (IME) hiển thị và nút hành động phù hợp với loại dữ liệu:</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Tham số</th>
      <th>Công dụng</th>
      <th>Giá trị thường dùng</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>keyboardType</code></td>
      <td>Chọn bố cục bàn phím ảo</td>
      <td><code>Text</code>, <code>Number</code>, <code>Phone</code>, <code>Email</code>, <code>Password</code></td>
    </tr>
    <tr>
      <td><code>imeAction</code></td>
      <td>Đặt nút hành động góc bàn phím</td>
      <td><code>Next</code>, <code>Done</code>, <code>Search</code>, <code>Send</code></td>
    </tr>
    <tr>
      <td><code>capitalization</code></td>
      <td>Tự động viết hoa ký tự, từ hoặc câu</td>
      <td><code>None</code>, <code>Characters</code>, <code>Words</code>, <code>Sentences</code></td>
    </tr>
    <tr>
      <td><code>autoCorrectEnabled</code></td>
      <td>Bật/tắt gợi ý sửa lỗi chính tả</td>
      <td><code>true</code> / <code>false</code></td>
    </tr>
  </tbody>
</table></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Ví dụ ô nhập Email
var email by remember { mutableStateOf("") }
TextField(
    value = email,
    onValueChange = { email = it },
    label = { Text("Email") },
    keyboardOptions = KeyboardOptions(
        keyboardType = KeyboardType.Email,
        imeAction = ImeAction.Done,
        autoCorrectEnabled = false
    )
)</code></pre></div>
<p><b><code>VisualTransformation</code></b> thay đổi cách chuỗi được <i>hiển thị</i> mà <b>không</b> làm biến đổi giá trị thật lưu trong state. Ví dụ với <code>PasswordVisualTransformation()</code>, giá trị thật <code>"abc123"</code> vẫn được gửi về <code>onValueChange</code>, trong khi giao diện hiển thị <code>••••••</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var password by remember { mutableStateOf("") }
TextField(
    value = password,
    onValueChange = { password = it },
    label = { Text("Mật khẩu") },
    singleLine = true,
    keyboardOptions = KeyboardOptions(
        keyboardType = KeyboardType.Password
    ),
    visualTransformation = PasswordVisualTransformation()
)</code></pre></div>`
    },
    {
      heading: "5.6. Checkbox, Switch, RadioButton và Slider",
      bodyHtml: `<p>Các điều khiển lựa chọn trong Material 3 Compose đều theo mẫu controlled component (nhận giá trị hiện tại và phát callback khi người dùng đổi):</p>
<p><b>1. <code>Checkbox</code></b> — biểu diễn lựa chọn đúng/sai. Lưu ý <code>Checkbox</code> không tự hiển thị nhãn, nên thường đặt cùng <code>Text</code> trong <code>Row</code> (có thể vô hiệu hóa bằng <code>enabled = false</code>):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var accepted by remember { mutableStateOf(true) }
Row(verticalAlignment = Alignment.CenterVertically) {
    Checkbox(
        checked = accepted,
        onCheckedChange = { accepted = it }
    )
    Text("Đồng ý với các điều khoản")
}</code></pre></div>
<p><b>2. <code>Switch</code></b> — bật/tắt một cài đặt có hiệu lực ngay lập tức:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var notifications by remember { mutableStateOf(false) }
Row(verticalAlignment = Alignment.CenterVertically) {
    Switch(
        checked = notifications,
        onCheckedChange = { notifications = it }
    )
    Text("Nhận thông báo")
}</code></pre></div>
<p><b>3. <code>RadioButton</code></b> — chọn duy nhất 1 phương án trong một nhóm. Kiểm soát bằng <code>selected = (selected == option)</code> và <code>onClick = { selected = option }</code>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var selected by remember { mutableStateOf("Sinh viên") }
Column {
    listOf("Sinh viên", "Giảng viên").forEach { option -&gt;
        Row(verticalAlignment = Alignment.CenterVertically) {
            RadioButton(
                selected = selected == option,
                onClick = { selected = option }
            )
            Text(option)
        }
    }
}</code></pre></div>
<p><b>4. <code>Slider</code></b> — chọn một giá trị số trong khoảng liên tục hoặc rời rạc nhờ <code>valueRange</code> và <code>steps</code> (nên hiển thị giá trị hiện tại bên cạnh Slider):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var volume by remember { mutableFloatStateOf(50f) }
Column {
    Slider(
        value = volume,
        onValueChange = { volume = it },
        valueRange = 0f..100f,
        steps = 21
    )
}</code></pre></div>
<div class="th-note"><b>Lưu ý kỹ thuật (slide 29):</b> Tham số <code>steps</code> của <code>Slider</code> là số điểm dừng <i>bên trong</i> (không tính 2 đầu mút 0 và 100). Với <code>steps = 21</code>, khoảng <code>0f..100f</code> được chia thành 22 đoạn (~4.55 mỗi nấc). Nếu muốn bước chẵn 5 đơn vị (0, 5, 10, ..., 100), cần dùng <code>steps = 19</code>.</div>`
    },
    {
      heading: "5.7. State Hoisting, Stateful và Stateless Composable",
      bodyHtml: `<p><b>Vấn đề khi Composable con tự giữ state:</b></p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun Counter() {
    var count by remember { mutableIntStateOf(0) }
    Button(onClick = { count++ }) {
        Text("Count: \${count}")
    }
}</code></pre></div>
<ul>
  <li><code>Counter</code> vừa hiển thị UI vừa quản lý dữ liệu.</li>
  <li>Composable cha không đọc hay thay đổi được <code>count</code>.</li>
  <li>Khó đồng bộ <code>count</code> với các thành phần khác và giảm khả năng tái sử dụng.</li>
</ul>
<p><b>State Hoisting</b> là kỹ thuật chuyển state từ composable con lên composable cha. Composable con nhận tối thiểu 2 tham số theo mẫu <b>luồng dữ liệu một chiều (Unidirectional Data Flow – UDF)</b>:</p>
<ul>
  <li><code>value: T</code> (ví dụ <code>count: Int</code>): trạng thái hiện tại được truyền <i>từ cha xuống con</i>.</li>
  <li><code>onValueChange: (T) -&gt; Unit</code> (hoặc sự kiện như <code>onIncrement: () -&gt; Unit</code>): sự kiện gửi <i>từ con lên cha</i> để cha cập nhật state.</li>
</ul>
<p><b>Lợi ích của State Hoisting:</b> Single source of truth (một nguồn dữ liệu duy nhất), dễ tái sử dụng, dễ kiểm thử (truyền thẳng dữ liệu test), dễ đồng bộ nhiều composable dùng chung state, dễ bảo trì và luồng dữ liệu một chiều rõ ràng.</p>
<p><b>Khi nào không cần hoisting?</b> Khi state chỉ là chi tiết nội bộ của riêng thành phần đó, không ảnh hưởng phần còn lại của màn hình và cha không cần đọc/đổi nó.</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Stateful Composable (cha)</th>
      <th>Stateless Composable (con)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Sở hữu <code>remember</code> state</td>
      <td>Không sở hữu state; nhận <code>value</code> qua tham số</td>
    </tr>
    <tr>
      <td>Điều phối nhiều thành phần và cập nhật state</td>
      <td>Phát sự kiện qua callback (<code>onValueChange</code> / <code>onIncrement</code>)</td>
    </tr>
    <tr>
      <td>Tính toán giá trị suy diễn (derived values)</td>
      <td>Dễ tái sử dụng, dễ <code>@Preview</code> và dễ viết UI test</td>
    </tr>
  </tbody>
</table></div>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Stateless Composable tái sử dụng được nhiều lần
@Composable
fun Counter(title: String, count: Int, onIncrement: () -&gt; Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(
            text = title,
            fontSize = 18.sp,
            modifier = Modifier.weight(1f)
        )
        Button(onClick = onIncrement) {
            Text("Count: \${count}")
        }
    }
}

// Stateful Composable sở hữu và cập nhật state
@Composable
fun CounterApp() {
    var counter1 by remember { mutableIntStateOf(1) }
    var counter2 by remember { mutableIntStateOf(1) }
    var counter3 by remember { mutableIntStateOf(2) }
    Column {
        Counter("Đếm số tự nhiên", counter1) { counter1++ }
        Counter("Đếm số lẻ", counter2) { counter2 += 2 }
        Counter("Đếm số chẵn", counter3) { counter3 += 2 }
    }
}</code></pre></div>
<div class="th-note"><b>Lưu ý slide 37:</b> Mã nguồn trên slide để lambda rỗng <code>{}</code> ở cả 3 lời gọi <code>Counter(...)</code> nên khi chạy thật bấm nút sẽ không tăng số; đoạn mã trên đã bổ sung thao tác cập nhật state tương ứng.</div>`
    },
    {
      heading: "5.8. Derived State và Resource Annotations",
      bodyHtml: `<p><b>Derived state</b> là giá trị được suy diễn trực tiếp từ state hiện có thay vì lưu thêm một biến state thừa (tránh lệch dữ liệu). Ví dụ trong bài toán tính tiền tip:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>var amountInput by remember { mutableStateOf("") }
val amount = amountInput.toDoubleOrNull() ?: 0.0
val tip = calculateTip(amount)</code></pre></div>
<p>Hàm <code>toDoubleOrNull()</code> chuyển đổi chuỗi sang số thực an toàn: nếu chuỗi rỗng hoặc không hợp lệ (chứa chữ cái), hàm trả về <code>null</code> thay vì ném ngoại lệ <code>NumberFormatException</code>, và toán tử Elvis <code>?: 0.0</code> gán giá trị mặc định <code>0.0</code>.</p>
<p><b>Resource Annotations</b> bổ sung thông tin kiểu cho tham số kiểu <code>Int</code> là resource ID, giúp Android Studio/Lint phát hiện ngay ở thời điểm biên dịch nếu truyền nhầm loại tài nguyên (ví dụ truyền <code>R.drawable.x</code> vào tham số cần chuỗi):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun EditNumberField(
    @StringRes label: Int,
    @DrawableRes leadingIcon: Int,
    // ...
)</code></pre></div>`
    },
    {
      heading: "5.9. Kiểm thử tự động: AAA, Local Test và Compose UI Test",
      bodyHtml: `<p><b>Cấu trúc AAA (Arrange–Act–Assert):</b> mỗi bài kiểm thử nên tập trung vào một hành vi quan sát được và chia rõ 3 bước:</p>
<ul>
  <li><b>Arrange</b>: khởi tạo dữ liệu và tiền điều kiện kiểm thử.</li>
  <li><b>Act</b>: gọi hàm hoặc thực hiện hành vi UI cần kiểm thử.</li>
  <li><b>Assert</b>: so sánh kết quả thực tế với kết quả mong đợi.</li>
</ul>
<p><b>So sánh Local Test và Instrumented Test:</b></p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead>
    <tr>
      <th>Tiêu chí</th>
      <th>Local test (Unit test)</th>
      <th>Instrumented test (UI test)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Thư mục</b></td>
      <td><code>src/test/</code></td>
      <td><code>src/androidTest/</code></td>
    </tr>
    <tr>
      <td><b>Nơi chạy</b></td>
      <td>JVM trên máy tính phát triển</td>
      <td>Thiết bị thật hoặc emulator</td>
    </tr>
    <tr>
      <td><b>Tốc độ</b></td>
      <td>Nhanh</td>
      <td>Chậm hơn</td>
    </tr>
    <tr>
      <td><b>Android Framework</b></td>
      <td>Không có đầy đủ</td>
      <td>Có đầy đủ</td>
    </tr>
    <tr>
      <td><b>Phù hợp với</b></td>
      <td>Logic nghiệp vụ, hàm tính toán, ViewModel</td>
      <td>Giao diện Compose, Activity, Navigation, Room</td>
    </tr>
  </tbody>
</table></div>
<p><b>Ví dụ Local Unit Test cho <code>calculateTip</code></b> (chú ý tham số sai số delta <code>0.001</code> khi so sánh <code>Double</code> bằng <code>assertEquals</code>):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>// Mã nguồn cần kiểm thử
fun calculateTip(amount: Double, tipPercent: Double): Double {
    return amount * tipPercent / 100
}

// Mã kiểm thử trong src/test/
@Test
fun calculateTip_20Percent_returns20() {
    // Arrange
    val amount = 100.0
    val tipPercent = 20.0
    // Act
    val actual = calculateTip(amount = amount, tipPercent = tipPercent)
    // Assert (expected, actual, delta)
    assertEquals(20.0, actual, 0.001)
}</code></pre></div>
<p><b>Ví dụ Compose UI Test</b> (kiểm thử tương tác trong <code>src/androidTest/</code>):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Composable
fun Counter(count: Int, onIncrement: () -&gt; Unit) {
    Column {
        Text("Count: \${count}")
        Button(onClick = onIncrement) {
            Text("Increase")
        }
    }
}

class CounterTest {
    @get:Rule
    val composeTestRule = createComposeRule()

    @Test
    fun clickIncrease_updatesCounter() {
        composeTestRule.setContent {
            var count by remember { mutableIntStateOf(0) }
            Counter(count = count, onIncrement = { count++ })
        }
        composeTestRule.onNodeWithText("Count: 0").assertIsDisplayed()
        composeTestRule.onNodeWithText("Increase").performClick()
        composeTestRule.onNodeWithText("Count: 1").assertIsDisplayed()
    }
}</code></pre></div>`
    },
    {
      heading: "5.10. Tổng kết chương",
      bodyHtml: `<p>Unit 2 (48 slides) bao quát toàn bộ chu trình xây dựng giao diện Compose tương tác và đảm bảo chất lượng:</p>
<ul>
  <li>Thiết kế tương tác với <code>Button</code>, <code>Spacer</code> (bội số <code>4.dp</code>), <code>Modifier.clickable</code> và các form control (<code>TextField</code>, <code>Checkbox</code>, <code>Switch</code>, <code>RadioButton</code>, <code>Slider</code>).</li>
  <li>Hiểu cơ chế <code>remember</code>, <code>mutableStateOf</code> / <code>mutableIntStateOf</code> / <code>mutableFloatStateOf</code>, delegate <code>by</code> và 4 bước Recomposition.</li>
  <li>Áp dụng <b>State Hoisting</b> tách Stateful và Stateless Composable theo luồng dữ liệu một chiều (UDF), cùng derived state an toàn bằng <code>toDoubleOrNull()</code>.</li>
  <li>Sử dụng <code>@StringRes</code> / <code>@DrawableRes</code> để kiểm tra kiểu resource ID và Debugger/Evaluate Expression khi gỡ lỗi runtime.</li>
  <li>Viết kiểm thử tự động theo cấu trúc AAA cho cả Local Unit Test (<code>src/test/</code>) và Compose UI Test (<code>src/androidTest/</code>).</li>
</ul>
<div class="th-note"><b>Codelab tham khảo từ slide:</b> Dice Roller, Button Click Practice Problem, Calculate Tip và Art Space trên Android Developers.</div>`
    }
  ],
  examTraps: [
    "Khai báo biến cục bộ thường (var result = 1) bên trong Composable sẽ bị reset về 1 mỗi lần recomposition và không kích hoạt cập nhật UI; phải dùng remember { mutableStateOf(...) }.",
    "Nên dùng mutableIntStateOf / mutableFloatStateOf cho kiểu nguyên thủy Int/Float thay vì mutableStateOf để tránh chi phí boxing.",
    "PasswordVisualTransformation() chỉ thay đổi cách hiển thị trên UI thành dấu che (••••••); chuỗi truyền vào onValueChange vẫn là giá trị văn bản gốc.",
    "Checkbox, Switch và RadioButton trong Compose không tự hiển thị nhãn văn bản đi kèm; phải đặt cùng Text trong Row. Tham số steps của Slider đếm số mốc dừng ở giữa, không tính 2 đầu mút.",
    "Trong State Hoisting, state đi từ cha xuống con (tham số value) và sự kiện đi từ con lên cha (callback lambda). Không tạo state thừa nếu giá trị có thể suy diễn (derived state) từ state sẵn có.",
    "Dùng amountInput.toDoubleOrNull() ?: 0.0 khi parse dữ liệu từ TextField thay vì toDouble() để tránh crash NumberFormatException khi ô nhập rỗng hoặc chứa ký tự không hợp lệ.",
    "Khi gắn @StringRes hoặc @DrawableRes cho tham số Int, Lint/Android Studio sẽ cảnh báo nếu truyền sai loại resource ID.",
    "Local unit test nằm ở src/test/ (chạy nhanh trên JVM, dùng assertEquals với delta cho số thực Double); Compose UI test nằm ở src/androidTest/ (cần thiết bị/emulator và createComposeRule())."
  ]
});
