window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 9,
  title: "Kiến trúc ứng dụng (Lưu trữ bền vững)",
  slide: "Giáo trình · Ch.9",
  pages: "tr. 138–156",
  shortChapter: 10,
  quizChapter: 10,
  summary: "Tổng quan các phương án lưu trữ bền vững trên Android (App-specific files, Shared files, Preferences, Databases), cơ sở dữ liệu quan hệ SQLite và CRUD; xây dựng tầng lưu trữ với thư viện Room (Entity, DAO, Database, singleton @Volatile + synchronized) qua ứng dụng mẫu ColorValue; lập trình bất đồng bộ với Kotlin Coroutines (suspend/resume, Dispatchers.Main/IO/Default, withContext, CoroutineScope, launch vs async, viewModelScope, AndroidViewModel); và kiểm thử cơ sở dữ liệu với AndroidJUnit4 và Room.inMemoryDatabaseBuilder.",
  sections: [
    {
      heading: "9.1. Lưu trữ dữ liệu",
      bodyHtml: `<p>Cho đến nay, các ứng dụng mà chúng ta đã tạo chủ yếu chỉ hiển thị dữ liệu được lưu trong bộ nhớ của ứng dụng. Tuy nhiên, chúng ta có thể xây dựng một ứng dụng hữu ích hơn nhiều nếu biết cách lưu trữ dữ liệu bền vững (persist data) vào bộ nhớ cục bộ của thiết bị theo cách có thể mở rộng và linh hoạt.</p>
<p>Android sử dụng hệ thống file tương tự như các hệ thống file dựa trên đĩa ở các nền tảng khác. Hệ thống cung cấp nhiều lựa chọn để bạn lưu trữ dữ liệu ứng dụng:</p>
<ul>
  <li><b>App-specific files:</b> Lưu các file chỉ dành riêng cho ứng dụng của bạn. Ví dụ: file dữ liệu có cấu trúc (JSON), file văn bản thuần, file media.</li>
  <li><b>Shared files:</b> Lưu các file mà ứng dụng của bạn dự định chia sẻ với ứng dụng khác, chẳng hạn như file media hoặc tài liệu.</li>
  <li><b>Preferences:</b> Lưu dữ liệu riêng tư, đơn giản dưới dạng cặp key-value. Ví dụ: <code>SharedPreferences</code> dùng để lưu dữ liệu key-value.</li>
  <li><b>Databases:</b> Lưu dữ liệu có cấu trúc trong một cơ sở dữ liệu, chỉ riêng ứng dụng của bạn có quyền truy cập.</li>
</ul>
<p>Trong bài học này, chúng ta sẽ tập trung vào lựa chọn cuối cùng: lưu trữ và truy xuất dữ liệu cục bộ bằng cơ sở dữ liệu.</p>

<h3>9.1.1. Cơ sở dữ liệu</h3>
<p>Một cơ sở dữ liệu (database) là tập hợp dữ liệu có cấu trúc, có thể dễ dàng được truy cập, tìm kiếm và tổ chức. Dữ liệu được lưu trong các bảng (table), và mỗi bảng chứa các trường (field) có liên quan.</p>
<p>Ví dụ: chúng ta có một bảng <code>person</code> chứa thông tin về con người. Chúng ta có thể có thêm một bảng <code>car</code> chứa thông tin về xe trong ứng dụng. Mỗi bảng có thể có nhiều hàng (row), và mỗi hàng đại diện cho một đối tượng cụ thể. Các cột (column) mô tả loại dữ liệu mà mỗi hàng lưu trữ. Một hàng trong bảng <code>person</code> có thể đại diện cho một người, với các thông tin như tên, tuổi và email. Một hàng trong bảng <code>car</code> có thể đại diện cho một chiếc xe, với các thông tin như hãng sản xuất, mẫu xe và năm sản xuất.</p>
<p>Mỗi bảng cũng có một cột <code>_id</code>, cung cấp một định danh duy nhất cho mỗi hàng trong bảng (gọi là <b>primary key</b>).</p>
<p>Đây được gọi là cơ sở dữ liệu quan hệ (relational database), bởi vì cấu trúc của cơ sở dữ liệu (bao gồm bảng, hàng và cột) cho phép chúng ta thiết lập các mối quan hệ và ràng buộc giữa dữ liệu.</p>
<p>Để tương tác với cơ sở dữ liệu quan hệ, chúng ta sử dụng <b>SQL</b> (Structured Query Language), đây là một ngôn ngữ chuyên biệt dành cho cơ sở dữ liệu.</p>
<p>SQL có rất nhiều khả năng, nhưng trong phạm vi này, chúng ta sẽ tập trung vào một số chức năng cốt lõi, chẳng hạn như:</p>
<ul>
  <li>Tạo bảng trong cơ sở dữ liệu.</li>
  <li>Truy vấn (query) dữ liệu.</li>
  <li>Thêm (insert) và cập nhật (update) dữ liệu.</li>
  <li>Xoá (delete) dữ liệu khỏi cơ sở dữ liệu.</li>
</ul>
<p>Do thiết bị di động bị giới hạn về phần cứng và khả năng tính toán, Android sử dụng <b>SQLite</b>, vốn dựa trên chuẩn SQL. SQLite nhẹ, mã nguồn mở, lý tưởng cho các thiết bị nhúng, và cũng chính là công nghệ bạn sẽ dùng để lưu dữ liệu trong cơ sở dữ liệu của ứng dụng Android.</p>
<p>SQLite hỗ trợ hầu hết các tính năng của SQL. (Để biết chi tiết những gì không được hỗ trợ, bạn có thể tham khảo đường link tài liệu bên dưới.)</p>
<p>Bây giờ, hãy cùng xem một số lệnh SQLite phổ biến mà bạn cần nắm.</p>
<p>Dưới đây là các lệnh ví dụ để thao tác trên bảng cơ sở dữ liệu có tên <code>colors</code>, bảng này lưu tên màu và mã màu thập lục phân (hexadecimal color codes). Chúng ta có thể:</p>
<ul>
  <li>Chèn (insert) các hàng mới vào bảng <code>colors</code>,</li>
  <li>Đọc (read) dữ liệu hiện có từ bảng,</li>
  <li>Cập nhật (update) các hàng,</li>
  <li>Và xoá (delete) các hàng khớp với điều kiện cho trước.</li>
</ul>
<p>Các thao tác Create – Read – Update – Delete này còn được gọi là <b>CRUD operations</b>. Như đã đề cập, đây là những tương tác phổ biến nhất mà bạn sẽ làm việc với cơ sở dữ liệu.</p>
<div class="th-note">Lưu ý rằng các từ viết hoa trong câu lệnh là các từ khóa (keywords) của SQLite (ví dụ: <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, <code>VALUES</code>, <code>WHERE</code>, ...), do đó bạn không thể sử dụng chúng làm tên bảng hoặc tên cột. Xem danh sách đầy đủ các từ khóa trong tài liệu đi kèm.</div>
<p>Android cung cấp các API để giúp bạn tạo và quản lý cơ sở dữ liệu SQLite trực tiếp trong ứng dụng. Việc tương tác trực tiếp với cơ sở dữ liệu rất mạnh mẽ, nhưng đòi hỏi nhiều thời gian và sự cẩn thận để sử dụng đúng cách và tránh sai sót. Ví dụ, bạn sẽ không có khả năng kiểm tra lỗi truy vấn SQL ngay tại thời điểm biên dịch (compile-time verification). Bạn cũng phải viết rất nhiều boilerplate code để chuyển đổi giữa truy vấn SQL và các đối tượng dữ liệu.</p>
<p>May mắn thay, Android Jetpack đã giới thiệu thư viện <b>Room persistence</b>, cung cấp một lớp trừu tượng (abstraction layer) cho phép bạn dễ dàng hơn khi làm việc với cơ sở dữ liệu trong ứng dụng.</p>

<h3>9.1.2. Thư viện lưu trữ Room</h3>
<p>Thư viện Room cung cấp một lớp trừu tượng trên SQLite, cho phép truy cập cơ sở dữ liệu một cách mạnh mẽ và đáng tin cậy hơn, đồng thời vẫn tận dụng đầy đủ sức mạnh của SQLite.</p>
<p>Để sử dụng thư viện Room, bạn cần thêm các dependency sau vào file <code>build.gradle</code> của ứng dụng.</p>
<p>Phiên bản ổn định hiện tại tại thời điểm viết là <code>2.2.5</code>. Bạn sẽ định nghĩa giá trị này (hoặc một phiên bản ổn định mới hơn) trong biến <code>room_version</code>. Lưu ý: Đối với các ứng dụng viết bằng Kotlin, hãy sử dụng <code>kapt</code> thay cho <code>annotationProcessor</code>, và thêm plugin <code>kotlin-kapt</code>:</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>dependencies {
  implementation "androidx.room:room-runtime:$room_version"
  kapt "androidx.room:room-compiler:$room_version"

  // Kotlin Extensions and Coroutines support for Room
  implementation "androidx.room:room-ktx:$room_version"

  // Test helpers
  testImplementation "androidx.room:room-testing:$room_version"
}</code></pre></div>
<div class="th-def">
  <b>Room</b> là một thư viện <b>Object Relational Mapping (ORM)</b>, cho phép chuyển đổi dữ liệu từ biểu diễn trong cơ sở dữ liệu thành các đối tượng mà chúng ta có thể thao tác trực tiếp trong code của ứng dụng. Ngược lại, Room cũng có thể thực hiện quá trình đảo ngược, tức là đẩy dữ liệu từ các đối tượng trở lại cơ sở dữ liệu.
</div>
<p>Đây là ứng dụng mẫu <b>ColorValue</b> mà chúng ta sẽ theo dõi trong phần còn lại của bài học. Ứng dụng này hiển thị một danh sách các màu, cho phép bạn thêm màu của riêng mình và xem chi tiết từng màu.</p>
<p>Có ba thành phần chính trong Room:</p>
<ul>
  <li><b>Entity:</b> Đại diện cho một bảng trong cơ sở dữ liệu.</li>
  <li><b>DAO (Data Access Object):</b> Chứa các phương thức dùng để truy cập cơ sở dữ liệu.</li>
  <li><b>Database:</b> Chứa database holder, là điểm truy cập chính đến dữ liệu quan hệ được lưu trữ trong ứng dụng.</li>
</ul>
<p>Không có giới hạn về số lượng lớp Entity hoặc DAO, nhưng chúng phải duy nhất trong cơ sở dữ liệu.</p>
<p>Trong ứng dụng ColorValue, chúng ta sẽ khai báo ba lớp:</p>
<ul>
  <li><code>Color</code></li>
  <li><code>ColorDao</code></li>
  <li><code>ColorDatabase</code></li>
</ul>
<p>Trước tiên, định nghĩa một lớp <code>Color</code> để lưu dữ liệu cho một màu cụ thể, bao gồm tên màu và giá trị mã màu hex. Chúng ta có thể khai báo nó như một data class, nhưng điều này không bắt buộc.</p>
<p>Tuy nhiên, để các lớp Kotlin có ý nghĩa với cơ sở dữ liệu Room, bạn cần phải sử dụng annotation.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>data class Color {
     val hex: String,
     val name: String
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc viết nhầm cặp dấu ngoặc nhọn <code>{ ... }</code> thay cho ngoặc tròn <code>( ... )</code> của constructor chính trong <code>data class</code>; cú pháp đúng là <code>data class Color(val hex: String, val name: String)</code>.</div>
<p>Nói chung, annotation là các ghi chú dùng để giải thích hoặc làm nổi bật những từ hoặc đoạn văn trong một văn bản. Tương tự, trong các ngôn ngữ lập trình, annotation gắn metadata vào code của bạn và có thể cung cấp thêm thông tin cho trình biên dịch. (Ví dụ: trong Java, bạn có thể quen thuộc với <code>@Override</code> khi ghi đè phương thức của lớp cha trong lớp con.)</p>
<p>Room sử dụng thông tin này để tự động sinh code cho bạn. Bạn có thể tìm thấy danh sách đầy đủ các annotation trong phần Room package summary reference.</p>
<p>Hãy cùng xem các annotation được dùng với entity, tức là các lớp ánh xạ tới bảng SQLite. Entity thường được cài đặt dưới dạng data class.</p>
<p>Thêm <code>@Entity</code> vào lớp. Dùng <code>@PrimaryKey</code> để đánh dấu một cột là primary key của bảng (trường trong bản ghi cơ sở dữ liệu xác định tính duy nhất). Trong các cơ sở dữ liệu đơn giản, thường sử dụng số nguyên auto-increment.</p>
<p>Theo mặc định, Room sử dụng tên thuộc tính để tạo cột trong cơ sở dữ liệu. Bạn có thể thay đổi điều này bằng <code>@ColumnInfo</code>.</p>
<p>Hãy thêm <code>@Entity</code> vào lớp <code>Color</code>. Theo mặc định, Room sử dụng tên lớp làm tên bảng trong cơ sở dữ liệu. Nếu bạn muốn bảng có tên khác, hãy thiết lập thuộc tính <code>tableName</code> của <code>@Entity</code>. Trong ví dụ này, tên bảng là <code>"colors"</code>.</p>
<p>Chúng ta cũng thêm một trường <code>_id</code> vì mỗi entity phải có ít nhất một trường được định nghĩa là primary key. Đánh dấu trường này với <code>@PrimaryKey</code>. Nếu bạn muốn Room tự động gán ID cho các entity, hãy đặt thuộc tính <code>autoGenerate</code> của <code>@PrimaryKey</code> thành <code>true</code>.</p>
<p>Chúng ta muốn cột được gọi là <code>"hex_color"</code>, vì vậy ta thêm <code>@ColumnInfo</code> vào trường <code>hex</code> và truyền vào tên cột mong muốn.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Entity(tableName = "colors")
data class Color {
     @PrimaryKey(autoGenerate = true) val _id: Int,
     @ColumnInfo(name = "hex_color") val hex: String,
     val name: String
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Cú pháp đúng phải dùng ngoặc tròn <code>data class Color(...)</code> thay cho <code>{ ... }</code>. Đồng thời, để có thể khởi tạo <code>Color(hex = "#6200EE", name = "purple")</code> mà không cần truyền tham số <code>_id</code> (như ở mục 9.1.3 và 9.3), cần gán giá trị mặc định cho khóa chính: <code>@PrimaryKey(autoGenerate = true) val _id: Int = 0</code>.</div>
<p>Để truy cập dữ liệu của ứng dụng bằng thư viện Room, bạn sẽ làm việc với các <b>data access objects</b> (viết tắt là <b>DAO</b>). Hãy định nghĩa các tương tác với cơ sở dữ liệu mà bạn muốn có ngay trong lớp DAO, thay vì dùng query builder hoặc truy vấn trực tiếp.</p>
<p>Room cũng kiểm tra (xác minh) tất cả các truy vấn trong các lớp Dao khi ứng dụng được biên dịch, vì vậy nếu có vấn đề trong một truy vấn, bạn sẽ được thông báo ngay lập tức. Bên cạnh đó, DAO giúp bạn dễ dàng mock việc truy cập cơ sở dữ liệu khi kiểm thử ứng dụng.</p>
<p><code>@Dao</code> đánh dấu interface của chúng ta là một DAO. Lưu ý rằng nó chứa các phương thức được đánh dấu với <code>@Query</code>, <code>@Insert</code>, <code>@Update</code>, và <code>@Delete</code>, chính là các thao tác mà chúng ta muốn thực hiện trên cơ sở dữ liệu <code>colors</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Dao
interface ColorDao {
     @Query("SELECT * FROM colors")
     fun getAll(): Array&lt;Color&gt;
     @Insert
     fun insert(vararg color: Color)
     @Update
     fun update(color: Color)
     @Delete
     fun delete(color: Color)
}</code></pre></div>
<p>Với mỗi hàm trong DAO thực hiện truy vấn cơ sở dữ liệu, chúng ta cần một <code>@Query</code> để cho cơ sở dữ liệu biết cần lấy gì. Tên bảng (<code>colors</code>) và tên cột (<code>name</code>, <code>hex_color</code>) phải tương ứng với những gì đã khai báo trong lớp <code>Color</code>.</p>
<p>Câu truy vấn sử dụng một domain-specific-language (DSL) rất gần với lệnh SQL. Một điểm khác biệt quan trọng là cách bạn chỉ định tham số trong truy vấn. Bất kỳ tham số nào hàm cần truyền vào truy vấn phải tham chiếu đúng tên tham số của hàm. Ví dụ: trong <code>getColorByHex()</code>, nếu chúng ta truyền tham số <code>hex</code> vào truy vấn, hãy tham chiếu đến tham số này bằng <code>:hex</code>.</p>
<p>Chú ý: Bạn có thể tạo các hằng số (constant) cho tên bảng và tên cột.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Dao
interface ColorDao {
     @Query("SELECT * FROM colors")
     fun getAll(): Array&lt;Color&gt;

     @Query("SELECT * FROM colors WHERE name = :name")
     fun getColorByName(name: String): LiveData&lt;Color&gt;

     @Query("SELECT * FROM colors WHERE hex_color = :hex")
     fun getColorByHex(hex: String): LiveData&lt;Color&gt;
}</code></pre></div>
<p>Khi bạn tạo một phương thức DAO và đánh dấu nó với <code>@Insert</code>, Room sẽ sinh ra một phần cài đặt để chèn tất cả các tham số vào cơ sở dữ liệu trong một transaction duy nhất.</p>
<p>Để cho phép một hàm nhận số lượng đối số thay đổi, hãy đánh dấu tham số (thường là tham số cuối cùng) bằng từ khóa <code>vararg</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Dao
interface ColorDao {
     ...

     @Insert
     fun insert(vararg color: Color)

     ...
}</code></pre></div>
<p><code>@Update</code> đánh dấu một phương thức trong lớp được gắn <code>@Dao</code> là phương thức cập nhật, dùng để cập nhật <code>Color</code> đã chỉ định.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Dao
interface ColorDao {
     ...

     @Update
     fun update(color: Color)

     ...
}</code></pre></div>
<p><code>@Delete</code> đánh dấu một phương thức trong lớp được gắn <code>@Dao</code> là phương thức xoá, dùng để xoá <code>Color</code> đã chỉ định khỏi cơ sở dữ liệu.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Dao
interface ColorDao {
     ...

     @Delete
     fun delete(color: Color)

     ...
}</code></pre></div>
<p>Cuối cùng, sau khi đã khai báo DAO, chúng ta có thể tạo cơ sở dữ liệu Room. Đánh dấu lớp với <code>@Database</code> và đưa vào danh sách các entity. Thuộc tính <code>entities</code> của <code>@Database</code> khai báo các đối tượng sẽ được lưu trong cơ sở dữ liệu này.</p>
<p>Khai báo lớp dưới dạng <code>abstract class</code> (<code>ColorDatabase</code>) kế thừa từ <code>RoomDatabase</code>. Bên trong lớp, bao gồm một phương thức abstract không có tham số và trả về lớp đã được đánh dấu với <code>@Dao</code>.</p>
<p>Bạn sẽ nhận được một cài đặt của lớp <code>ColorDatabase</code> thông qua <code>Room.databaseBuilder</code> hoặc <code>Room.inMemoryDatabaseBuilder</code>.</p>

<h3>9.1.3. Ví dụ Room</h3>
<p>Đây là cách lớp <code>ColorDatabase</code> được định nghĩa. Bên trong nó, chúng ta khai báo một <b>singleton</b> để lấy một instance của cơ sở dữ liệu. Nếu ứng dụng của bạn chạy trong một tiến trình duy nhất, bạn nên tuân theo mẫu thiết kế singleton khi khởi tạo đối tượng Database. Lý do là bởi vì mỗi instance của <code>RoomDatabase</code> khá tốn kém, và hiếm khi bạn cần truy cập nhiều instance trong cùng một tiến trình.</p>
<p><b>@Volatile:</b> Lý do chúng ta khai báo biến <code>INSTANCE</code> là volatile là để giá trị của nó không bao giờ bị cache, và mọi thao tác đọc/ghi đều được thực hiện trực tiếp trong bộ nhớ chính. Điều này đảm bảo tính toàn vẹn dữ liệu (tức là bất kỳ thay đổi nào đối với instance của cơ sở dữ liệu) sẽ hiển thị ngay lập tức cho tất cả các thread khác, và ngăn chặn, ví dụ, hai thread cùng cập nhật một entity trong cache.</p>
<p>Đối với phần cài đặt phương thức <code>getInstance()</code> trả về một <code>ColorDatabase</code>, hãy xem ở slide tiếp theo.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Database(entities = [Color::class], version = 1)
abstract class ColorDatabase : RoomDatabase() {
     abstract fun colorDao(): ColorDao
     companion object {
          @Volatile
          private var INSTANCE: ColorDatabase? = null
          fun getInstance(context: Context): ColorDatabase {
                ...
          }
     }
     ...
}</code></pre></div>
<p>Chúng ta sử dụng <code>Room.databaseBuilder()</code> để tạo một cơ sở dữ liệu, với application context, lớp <code>ColorDatabase</code>, và tên cơ sở dữ liệu.</p>
<p><b>Synchronized:</b> Nhiều thread có thể đồng thời yêu cầu một instance cơ sở dữ liệu, dẫn đến việc có từ hai instance trở lên thay vì chỉ một. Mặc dù điều này khó xảy ra trong ứng dụng mẫu này, nhưng hoàn toàn có thể xảy ra với các ứng dụng phức tạp hơn. Bao bọc đoạn code khởi tạo cơ sở dữ liệu bằng <code>synchronized</code> sẽ đảm bảo rằng chỉ có một thread được thực thi tại một thời điểm trong block này, và cơ sở dữ liệu chỉ được khởi tạo duy nhất một lần.</p>
<p>Nếu việc mất dữ liệu hiện tại là chấp nhận được khi thiếu đường dẫn migration, hãy gọi phương thức <code>fallbackToDestructiveMigration()</code> trong quá trình tạo cơ sở dữ liệu. Phương thức này báo cho Room rằng khi cần thực hiện migration gia tăng (incremental migration) nhưng không có đường dẫn migration được định nghĩa, thì các bảng trong cơ sở dữ liệu của ứng dụng sẽ được tạo lại một cách phá huỷ (destructive recreate).</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun getInstance(context: Context): ColorDatabase {
     return INSTANCE ?: synchronized(this) {
          INSTANCE ?: Room.databaseBuilder(
                context.applicationContext,
                ColorDatabase::class.java, "color_database"
          )
          .fallbackToDestructiveMigration()
          .build()
          .also { INSTANCE = it }
     }
}</code></pre></div>
<p>Bây giờ hãy thêm một ít dữ liệu vào cơ sở dữ liệu.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val colorDao = ColorDatabase.getInstance(application).colorDao()
val newColor = Color(hex = "#6200EE", name = "purple")
colorDao.insert(newColor)</code></pre></div>
<p>Đầu tiên, tạo một instance của DAO tên là <code>colorDao</code> bằng cách sử dụng phương thức <code>getInstance()</code>, đảm bảo rằng nó cung cấp cho chúng ta một instance singleton.</p>
<p>Tiếp theo, tạo một đối tượng <code>Color</code> mới là <code>newColor</code>, và thêm nó vào instance DAO thông qua phương thức <code>insert()</code>. Điều này sẽ thêm <code>newColor</code> vào trong cơ sở dữ liệu của bạn.</p>
<p>Bây giờ bạn có thể sử dụng đối tượng DAO để insert, update, search hoặc query cơ sở dữ liệu.</p>`
    },
    {
      heading: "9.2. Lập trình bất đồng bộ",
      bodyHtml: `<p>Nếu bạn cần thực hiện một số tác vụ chạy lâu, bạn không nên làm điều đó trên main thread, nếu không ứng dụng của bạn có thể trở nên không phản hồi với người dùng. Điều này dẫn đến nhu cầu phải thực hiện công việc một cách không đồng bộ:</p>
<ul>
  <li>Tải thông tin từ mạng</li>
  <li>Đồng bộ với server</li>
  <li>Ghi dữ liệu ra file</li>
  <li>Tính toán cần nhiều thời gian</li>
  <li>Thao tác với CSDL</li>
</ul>
<p>Nhu cầu lập trình async xuất phát từ ba yếu tố chính:</p>
<ul>
  <li><b>Thời gian giới hạn để chạy tác vụ:</b> Các frame UI phải được render trong vòng &lt;16ms để đạt tốc độ làm mới 60 fps. Nếu việc render UI chậm hơn, hệ thống buộc phải bỏ qua frame, gây ra hiện tượng giật được gọi là "jank".</li>
  <li><b>Một số tác vụ cần nhiều thời gian để hoàn tất:</b> Dù có thể tối ưu code, nhưng vẫn có những tác vụ không tránh khỏi việc xử lý lâu.</li>
  <li><b>Cần kiểm soát cả cách thức và nơi mà tác vụ chạy:</b> Ví dụ: chúng ta cần kiểm soát điều kiện mà trong đó một tác vụ lan truyền lỗi hoặc dừng thực thi.</li>
</ul>
<p>Một trong những cách thực hiện công việc asynchronously là dùng thread. Threading tạo ra một đơn vị thực thi để chạy phần code tách khỏi main thread. Tuy nhiên, việc khởi tạo thread có chi phí vì hệ điều hành phải tạo và cấp phát bộ nhớ cho thread đó.</p>
<p>Một vấn đề khác với thread là nhiều công việc cần tính <b>concurrent</b> nhưng không (hoặc không thể) <b>parallel</b>. Ví dụ: khi tải một đơn hàng từ cơ sở dữ liệu, có thể cần 3 yêu cầu để lấy đủ dữ liệu. Dù bạn có thể dùng một thread cho mỗi yêu cầu, nhưng nếu yêu cầu 2 và 3 phụ thuộc yêu cầu 1, thì phần phụ thuộc này phải được bảo toàn — chúng sẽ chặn nhau theo thứ tự.</p>
<p>Chúng ta có thể dùng callback, nhưng các nested callback trở nên khó quản lý và xử lý lỗi cũng phức tạp.</p>
<p>Có nhiều lựa chọn khác, nhưng mỗi cách đều có nhược điểm và thách thức riêng. Vậy cách khuyến nghị để lập trình asynchronous trên Android là gì?</p>

<h3>9.2.1. Coroutines</h3>
<div class="th-def">
  <b>Coroutine</b> là một mẫu thiết kế concurrency mà bạn có thể sử dụng trên Android để đơn giản hóa code thực thi asynchronously. Coroutines được thêm vào Kotlin từ phiên bản 1.3, và dựa trên các khái niệm đã được thiết lập từ các ngôn ngữ khác.
</div>
<p>Trên Android, coroutines giúp quản lý các tác vụ chạy lâu dài mà nếu không, chúng có thể chặn main thread và khiến ứng dụng của bạn không phản hồi.</p>
<p>Có một số lợi ích quan trọng khi sử dụng coroutines:</p>
<ul>
  <li><b>Lightweight:</b> Bạn có thể chạy nhiều coroutine trên một thread nhờ hỗ trợ suspension, giúp không chặn thread nơi coroutine đang chạy.</li>
  <li><b>Fewer memory leaks:</b> Coroutines có thể sử dụng structured concurrency để khởi chạy coroutine trong phạm vi cụ thể của tác vụ mà ta đang thực hiện.</li>
  <li><b>Built-in cancellation support:</b> Việc huỷ bỏ (cancellation) được truyền tự động trong hệ thống phân cấp các coroutine, cho phép dừng các tác vụ không còn cần thiết.</li>
  <li><b>Jetpack integration:</b> Nhiều thư viện Jetpack bao gồm các extension hỗ trợ đầy đủ cho coroutines. Một số thư viện cũng cung cấp coroutine scope riêng mà bạn có thể dùng cho structured concurrency.</li>
</ul>
<p>Dùng từ khóa <code>suspend</code> để khai báo một hàm có thể được sử dụng trong coroutine. Hàm này chỉ có thể được gọi từ bên trong một coroutine hoặc từ một hàm <code>suspend</code> khác.</p>
<p>Các hàm <code>suspend</code> được hiển thị trong Android Studio với một biểu tượng đặc trưng ở lề trái (left gutter).</p>
<p>Khi một coroutine gọi một hàm được đánh dấu với <code>suspend</code>, thay vì chặn (block) cho đến khi hàm đó trả về như một lời gọi hàm bình thường, nó sẽ suspend việc thực thi cho đến khi kết quả sẵn sàng, sau đó tiếp tục (resume) từ vị trí trước đó cùng với kết quả nhận được.</p>
<p>Trong khi đang suspend để chờ kết quả, coroutine sẽ giải phóng thread mà nó đang chạy, để các hàm hoặc coroutine khác có thể được thực thi.</p>
<p>Suspending tiết kiệm bộ nhớ hơn so với blocking, đồng thời hỗ trợ nhiều tác vụ chạy đồng thời.</p>
<p><code>suspend</code> và <code>resume</code> phối hợp với nhau để thay thế cho callback. Trong slide tiếp theo, chúng ta sẽ xem một ví dụ đơn giản về cách <code>suspend</code> và <code>resume</code> hoạt động cùng nhau.</p>
<ul>
  <li><b>suspend:</b> Tạm dừng việc thực thi của coroutine hiện tại và lưu lại các biến cục bộ.</li>
  <li><b>resume:</b> Tự động tải lại trạng thái đã lưu và tiếp tục thực thi từ điểm mà code đã bị suspend.</li>
</ul>
<p>Room hỗ trợ coroutines, vì vậy hãy thêm từ khóa <code>suspend</code> vào các phương thức trong DAO để đảm bảo rằng chúng chỉ có thể được gọi từ bên trong một coroutine hoặc từ một hàm <code>suspend</code> khác.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Dao
interface ColorDao {

     @Query("SELECT * FROM colors")
     suspend fun getAll(): Array&lt;Color&gt;
     @Insert
     suspend fun insert(vararg color: Color)
     @Update
     suspend fun update(color: Color)
     @Delete
     suspend fun delete(color: Color)
}</code></pre></div>
<div class="th-note">Sử dụng <code>suspend</code> không có nghĩa là Kotlin sẽ chạy hàm trên một background thread. Coroutines có thể chạy trên main thread. Ví dụ: bạn có thể khởi chạy một coroutine trên main thread để phản hồi một sự kiện UI, và nếu không thực hiện một tác vụ chạy lâu, thì UI có thể được cập nhật ngay sau đó.</div>
<p>Kotlin có một số <b>dispatcher</b> mà bạn có thể sử dụng để chỉ định nơi coroutine sẽ chạy, tùy thuộc vào loại tác vụ mà bạn đang thực hiện. Chúng bao gồm: <code>Dispatchers.Main</code>, <code>Dispatchers.IO</code>, và <code>Dispatchers.Default</code>.</p>
<table>
  <thead>
    <tr>
      <th>Dispatcher</th>
      <th>Mô tả</th>
      <th>Ví dụ</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Dispatchers.Main</code></td>
      <td>Chạy trên main thread, dành cho các tác vụ liên quan tới UI</td>
      <td>Cập nhật UI, xử lý sự kiện người dùng</td>
    </tr>
    <tr>
      <td><code>Dispatchers.IO</code></td>
      <td>Tối ưu cho các tác vụ nhập/xuất (I/O), chạy trên một nhóm thread được thiết kế cho thao tác chặn (blocking)</td>
      <td>Đọc/ghi cơ sở dữ liệu, truy cập mạng, đọc/ghi file</td>
    </tr>
    <tr>
      <td><code>Dispatchers.Default</code></td>
      <td>Tối ưu cho các tác vụ tính toán nặng (CPU-intensive), chạy trên nhóm thread dùng chung</td>
      <td>Xử lý dữ liệu lớn, tính toán phức tạp, thao tác trên bộ sưu tập</td>
    </tr>
  </tbody>
</table>
<p>Từ khóa <code>withContext</code> cho phép bạn chỉ định dispatcher mà đoạn code bên trong sẽ chạy. Ví dụ, <code>withContext(Dispatchers.IO)</code> sẽ chuyển việc thực thi coroutine sang một I/O thread.</p>
<p>Vì <code>withContext</code> bản thân nó là một hàm <code>suspend</code>, nên hàm gọi nó vẫn main-safe và có thể cập nhật UI khi cần thiết. Coroutine trên main thread sẽ được resume ngay khi khối <code>withContext</code> hoàn tất.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>suspend fun get(url: String) {

     // Start on Dispatchers.Main

     withContext(Dispatchers.IO) {
          // Switches to Dispatchers.IO
          // Perform blocking network IO here
     }

     // Returns to Dispatchers.Main
}</code></pre></div>
<p>Kotlin không cho phép bạn khởi chạy một coroutine mới mà không có <code>CoroutineScope</code>. <code>CoroutineScope</code> theo dõi tất cả các coroutine của bạn, và có thể huỷ toàn bộ các coroutine được khởi chạy trong nó. Nó không trực tiếp thực thi coroutine, mà chỉ đảm bảo bạn không bị mất quyền quản lý chúng.</p>
<p>Theo mặc định, coroutines chạy trong <code>GlobalScope</code>. Các thư viện Jetpack định nghĩa sẵn một số scope mà bạn có thể sử dụng trong ứng dụng của mình, chẳng hạn như <code>viewModelScope</code> và <code>lifecycleScope</code>.</p>
<p>Thêm các dependency được liệt kê trong đường dẫn bên dưới để có thể sử dụng các scope này trong code của bạn.</p>
<p>Hãy cùng xem cách bắt đầu một coroutine mới để có thể gọi các hàm <code>suspend</code>.</p>
<p><code>launch</code> tạo một coroutine job mới trong phạm vi đã cho và không trả về giá trị. <code>async</code> cho phép bạn khởi chạy một coroutine và trả về giá trị với từ khóa <code>await</code>. Trong bài học này, chúng ta sẽ tập trung vào <code>launch</code>.</p>
<p>Ví dụ: khối <code>launch</code> khởi chạy một coroutine mới trong default coroutine scope với default dispatcher. Bên trong nó có thể gọi các hàm <code>suspend</code> như <code>fetchDocs</code>.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>fun loadUI() {
     launch {
          fetchDocs()
     }
}</code></pre></div>
<ul>
  <li><code>launch</code> — không cần kết quả trả về</li>
  <li><code>async</code> — có thể trả về kết quả</li>
</ul>
<p>Một <code>viewModelScope</code> được định nghĩa cho mỗi <code>ViewModel</code> trong ứng dụng. Bạn có thể truy cập <code>CoroutineScope</code> của <code>ViewModel</code> thông qua thuộc tính <code>viewModelScope</code> (miễn là bạn đã thêm dependency KTX phù hợp).</p>
<p>Bất kỳ coroutine nào được khởi chạy trong scope này sẽ tự động bị huỷ nếu <code>ViewModel</code> bị cleared. Coroutines đặc biệt hữu ích trong trường hợp công việc chỉ cần thực hiện khi <code>ViewModel</code> còn hoạt động.</p>
<p>Ví dụ: nếu bạn đang tải dữ liệu cho một layout, bạn nên ràng buộc công việc đó với <code>ViewModel</code>, để khi <code>ViewModel</code> bị xóa, công việc cũng bị huỷ tự động, tránh tiêu tốn tài nguyên không cần thiết.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MyViewModel: ViewModel() {

     init {
          viewModelScope.launch {
                // Coroutine that will be canceled
                // when the ViewModel is cleared
          }
     }
     ...
}</code></pre></div>
<p>Hãy cùng ghép tất cả các khái niệm đã học lại trong ứng dụng ColorValue.</p>
<p>Từ <code>ViewModel</code>, chúng ta có thể tương tác với DAO. Đối với lớp <code>ColorViewModel</code>, chúng ta kế thừa từ <code>AndroidViewModel</code> thay vì <code>ViewModel</code>, bởi vì phiên bản này có thể tham chiếu đến application context để khởi tạo cơ sở dữ liệu theo cách lifecycle-aware.</p>
<p><code>ColorViewModel</code> có một hàm <code>save</code> khởi chạy một coroutine mới bằng <code>viewModelScope</code>, hàm này sẽ chèn màu mới vào cơ sở dữ liệu thông qua DAO.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class ColorViewModel(val dao: ColorDao, application: Application)
     : AndroidViewModel(application) {

fun save(color: Color) {
     viewModelScope.launch {
          colorDao.insert(color)
     }
}

...</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Constructor khai báo tham số là <code>val dao: ColorDao</code> nhưng trong hàm <code>save()</code> giáo trình lại gọi nhầm tên biến <code>colorDao.insert(color)</code>; cần thống nhất sửa thành <code>dao.insert(color)</code>.</div>`
    },
    {
      heading: "9.3. Kiểm thử với CSDL",
      bodyHtml: `<p>Thêm các thành phần phụ thuộc vào Gradle:</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>android {
     defaultConfig {
          ...
          testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
          testInstrumentationRunnerArguments clearPackageData: 'true'
     }
}
dependencies {
     testImplementation 'junit:junit:4.12'
     androidTestImplementation 'androidx.test.ext:junit:1.1.0'
     androidTestImplementation 'androidx.test.espresso:espresso-core:3.1.1'
}</code></pre></div>
<p><code>AndroidJUnit4</code> runner cung cấp cho chúng ta các tham chiếu và context phù hợp để chạy code đặc thù của Android.</p>
<p><code>@Before</code> và <code>@After</code> sẽ chạy code ngay trước và ngay sau mỗi hàm kiểm thử được đánh dấu với <code>@Test</code>.</p>
<p>Điều đầu tiên chúng ta cần làm trong lớp kiểm thử là khai báo các đối tượng DAO và database. Chúng ta cũng đã tạo ba instance của <code>Color</code> để sử dụng về sau.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@RunWith(AndroidJUnit4::class)
class DatabaseTest {

     private lateinit val colorDao: ColorDao
     private lateinit val db: ColorDatabase

     private val red = Color(hex = "#FF0000", name = "red")
     private val green = Color(hex = "#00FF00", name = "green")
     private val blue = Color(hex = "#0000FF", name = "blue")

     ...</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Trong Kotlin, không được phép kết hợp <code>lateinit</code> với <code>val</code> (<code>private lateinit val</code> gây lỗi biên dịch); phải khai báo là <code>private lateinit var colorDao: ColorDao</code> và <code>private lateinit var db: ColorDatabase</code>.</div>
<p>Trong hàm được đánh dấu với <code>@Before</code>, chúng ta tạo database và instance DAO. Hàm này sẽ được chạy trước mỗi test case trong lớp.</p>
<p>Để giữ cho cơ sở dữ liệu production (chứa dữ liệu thực của người dùng) không bị ảnh hưởng, chúng ta khởi tạo một <b>in-memory database</b> cho mục đích kiểm thử, và nó sẽ bị huỷ bỏ khi không còn sử dụng.</p>
<p>Hàm <code>closeDb()</code>, được đánh dấu với <code>@After</code>, thực hiện việc dọn dẹp sau khi mỗi test hoàn tất.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Before
fun createDb() {
     val context: Context = ApplicationProvider.getApplicationContext()
     db = Room.inMemoryDatabaseBuilder(context, ColorDatabase::class.java)
          .allowMainThreadQueries()
          .build()
     colorDao = db.colorDao()
}
@After
@Throws(IOException::class)
fun closeDb() = db.close()</code></pre></div>
<p>Sau khi hoàn tất các bước chuẩn bị, chúng ta có thể bắt đầu kiểm thử cơ sở dữ liệu. Trong đoạn code này, chúng ta chèn ba <code>Color</code> đã tạo vào cơ sở dữ liệu thông qua DAO và thử truy xuất lại chúng.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code> @Test
     @Throws(Exception::class)
     fun insertAndRetrieve() {
          colorDao.insert(red, green, blue)
          val colors = colorDao.getAll()
          assert(colors.size == 3)
     }</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Nếu <code>insert()</code> và <code>getAll()</code> trong <code>ColorDao</code> được đánh dấu là <code>suspend</code> (như ở mục 9.2.1), thì không thể gọi trực tiếp trong hàm kiểm thử thông thường mà phải bọc bên trong coroutine builder như <code>runBlocking { ... }</code>.</div>`
    },
    {
      heading: "9.4. Tóm tắt chương",
      bodyHtml: `<p>Trong chương này, bạn đã học cách:</p>
<ul>
  <li>Thiết lập và cấu hình cơ sở dữ liệu bằng thư viện Room</li>
  <li>Sử dụng coroutines để lập trình bất đồng bộ (asynchronous programming)</li>
  <li>Kết hợp coroutines với Room</li>
  <li>Kiểm thử (test) cơ sở dữ liệu</li>
</ul>`
    }
  ],
  examTraps: [
    "Với dự án Room viết bằng Kotlin, phải dùng kapt (và thêm plugin kotlin-kapt) thay cho annotationProcessor.",
    "Trong @Query của Room, tên bảng/cột phải khớp với khai báo ở @Entity/@ColumnInfo (ví dụ bảng colors, cột hex_color), và tham số hàm được tham chiếu bằng dấu hai chấm (:name, :hex).",
    "Singleton RoomDatabase cần kết hợp @Volatile (đảm bảo đọc/ghi trực tiếp bộ nhớ chính, hiển thị tức thời cho các thread) và synchronized(this) (đảm bảo chỉ khởi tạo duy nhất 1 instance).",
    "Đánh dấu hàm bằng suspend KHÔNG có nghĩa là hàm đó tự động chạy trên background thread — muốn chuyển thread phải dùng dispatcher phù hợp như withContext(Dispatchers.IO).",
    "Phân biệt 3 Dispatcher: Main (cập nhật UI), IO (CSDL, mạng, file — blocking), Default (tính toán nặng CPU-intensive). Frame UI cần render trong &lt;16ms để đạt 60 fps, tránh hiện tượng jank.",
    "launch không trả về kết quả (dùng tạo coroutine job), còn async trả về kết quả thông qua await. Coroutine khởi chạy trong viewModelScope sẽ tự động bị huỷ khi ViewModel bị cleared.",
    "Khi kiểm thử CSDL Room, dùng Room.inMemoryDatabaseBuilder() để không ảnh hưởng dữ liệu production và đóng DB trong hàm @After. (Lưu ý: trong slide gốc giáo trình có ghi private lateinit val và data class Color { ... }, khi code Kotlin thực tế phải dùng lateinit var và data class Color(...))."
  ]
});
