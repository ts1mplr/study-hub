window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 9,
  title: "Compose Unit 6: SQL, Room, Flow & DataStore",
  slide: "Slide Lesson 9 · Đầy đủ",
  pages: "41 slides",
  shortChapter: 10,
  quizChapter: 10,
  summary: "Toàn bộ Unit 6 Jetpack Compose (41 slides): ôn tập SQL nền tảng phục vụ @Query (SELECT, WHERE, ORDER BY, LIKE, ||, %, _); Kotlin Flow (cold stream, emit/collect, Producer–Intermediaries–Consumer, map, filter, distinctUntilChanged, combine, zip, flatMapLatest); lưu trữ dữ liệu quan hệ với Room (KSP, @Entity/@PrimaryKey/@ColumnInfo, @Dao/@Insert/@Update/@Delete/@Query, @Database singleton với @Volatile và synchronized, OfflineItemsRepository, InventoryApplication, ánh xạ Flow sang StateFlow bằng stateIn(SharingStarted.WhileSubscribed(5_000)), ViewModelProvider.Factory, Database Inspector); và lưu trữ dữ liệu key-value nhỏ bằng Preferences DataStore (DataStore&lt;Preferences&gt;, booleanPreferencesKey, edit, data.map, preferencesDataStore delegate, cùng footnote ngắn so sánh với SharedPreferences cũ).",
  sections: [
    {
      heading: "9.1. Tổng quan SQL nền tảng cho truy vấn Room",
      bodyHtml: `<div class="th-note">Ghi chú phạm vi slide PDF: Trong bộ slide chính thức <code>Unit 6</code> (41 slides), Phần 1 “Giới thiệu về SQL” chỉ có slide tiêu đề (slide 4). Bảng dưới đây hệ thống hóa ngắn gọn các mệnh đề SQL chuẩn xuất hiện trực tiếp trong các ví dụ <code>@Query</code> của Room (slide 22–23) để bạn dễ đọc hiểu và làm bài thi.</div>
<table>
  <thead>
    <tr>
      <th>Câu lệnh / Toán tử SQL</th>
      <th>Ý nghĩa</th>
      <th>Ví dụ gắn với bảng <code>items</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b><code>SELECT ... FROM</code></b></td>
      <td>Đọc dữ liệu từ bảng</td>
      <td><code>SELECT * FROM items</code></td>
    </tr>
    <tr>
      <td><b><code>WHERE</code></b></td>
      <td>Lọc dòng thỏa điều kiện; Room bind tham số Kotlin qua <code>:tenBien</code></td>
      <td><code>SELECT * FROM items WHERE id = :id</code></td>
    </tr>
    <tr>
      <td><b><code>ORDER BY ... ASC / DESC</code></b></td>
      <td>Sắp xếp tăng dần (<code>ASC</code>) hoặc giảm dần (<code>DESC</code>)</td>
      <td><code>SELECT * FROM items ORDER BY name ASC</code></td>
    </tr>
    <tr>
      <td><b><code>LIKE</code> và ký tự đại diện</b></td>
      <td>Tìm kiếm chuỗi theo mẫu: <code>%</code> thay 0, 1 hoặc nhiều ký tự; <code>_</code> thay đúng 1 ký tự</td>
      <td><code>WHERE name LIKE '%' || :keyword || '%'</code></td>
    </tr>
    <tr>
      <td><b>Toán tử <code>||</code></b></td>
      <td>Ghép xâu (concatenation) trong SQLite</td>
      <td><code>'%' || :keyword || '%'</code></td>
    </tr>
    <tr>
      <td><b><code>INSERT</code> / <code>UPDATE</code> / <code>DELETE</code></b></td>
      <td>Thêm, cập nhật, xóa bản ghi (trong Room thường dùng <code>@Insert</code>, <code>@Update</code>, <code>@Delete</code>)</td>
      <td><code>DELETE FROM items WHERE id = :id</code></td>
    </tr>
  </tbody>
</table>`
    },
    {
      heading: "9.2. Kotlin Flow: Luồng dữ liệu bất đồng bộ",
      bodyHtml: `<p><b>Flow</b> là một API của Kotlin Coroutines dùng để biểu diễn luồng dữ liệu bất đồng bộ theo thời gian. Một <code>Flow&lt;T&gt;</code> có thể phát ra <b>nhiều giá trị kiểu <code>T</code></b> (thay vì chỉ trả về một giá trị như hàm <code>suspend</code> thông thường).</p>
<ul>
  <li>Phát dữ liệu bằng <b><code>emit()</code></b>, nhận dữ liệu bằng <b><code>collect()</code></b>.</li>
  <li><b>Mặc định là cold stream</b>: code bên trong khối <code>flow { }</code> chỉ bắt đầu chạy khi có lời gọi <code>collect()</code>; mỗi collector có thể kích hoạt một luồng thực thi độc lập.</li>
  <li>Mô hình gồm 3 mắt xích: <b>Producer</b> (sinh dữ liệu bất đồng bộ) → <b>Intermediaries</b> (tùy chọn — biến đổi/lọc giá trị) → <b>Consumer</b> (thu nhận qua <code>collect()</code>).</li>
</ul>

<div class="code-block"><div class="code-head"><span>Kotlin (ví dụ Flow cơ bản)</span></div><pre><code>fun numberFlow(): Flow&lt;Int&gt; = flow {
    for (number in 1..10) {
        delay(2000)
        emit(number) // Producer phát dữ liệu
    }
}

fun main() = runBlocking {
    numberFlow().collect { number -&gt;
        println("Nhận được: \$number") // Collector nhận dữ liệu
    }
}</code></pre></div>

<h3>6 toán tử Flow quan trọng nhất</h3>
<table>
  <thead>
    <tr>
      <th>Toán tử</th>
      <th>Hành vi</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b><code>map()</code></b></td>
      <td>Biến đổi từng giá trị phát ra thành giá trị mới.</td>
    </tr>
    <tr>
      <td><b><code>filter()</code></b></td>
      <td>Chỉ giữ lại các giá trị thỏa mãn điều kiện.</td>
    </tr>
    <tr>
      <td><b><code>distinctUntilChanged()</code></b></td>
      <td>Bỏ qua các giá trị <b>trùng lặp liên tiếp</b> (chỉ phát khi giá trị khác với giá trị liền trước).</td>
    </tr>
    <tr>
      <td><b><code>combine()</code></b></td>
      <td>Kết hợp giá trị <b>mới nhất</b> của 2 flow; mỗi khi một trong hai phát giá trị mới (sau khi cả hai đã có ít nhất 1 giá trị) đều phát kết quả mới.</td>
    </tr>
    <tr>
      <td><b><code>zip()</code></b></td>
      <td>Ghép cặp 1–1 theo thứ tự phát của 2 flow; kết thúc ngay khi flow ngắn hơn hết phần tử.</td>
    </tr>
    <tr>
      <td><b><code>flatMapLatest()</code></b></td>
      <td>Tạo flow mới cho mỗi giá trị nguồn mới phát ra, đồng thời <b>hủy/bỏ qua flow cũ</b> (rất hợp cho chức năng tìm kiếm theo từ khóa!).</td>
    </tr>
  </tbody>
</table>

<h3>Ví dụ minh họa đầy đủ 6 toán tử (theo slide 11–14)</h3>
<div class="code-block"><div class="code-head"><span>Kotlin (map, filter, distinctUntilChanged)</span></div><pre><code>flowOf(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).map { it * it }.collect { print("\$it ") }
// -&gt; 1 4 9 16 25 36 49 64 81 100

flowOf(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).filter { it % 2 == 1 }.collect { print("\$it ") }
// -&gt; 1 3 5 7 9

flowOf(1, 1, 2, 2, 2, 3, 3, 4, 5).distinctUntilChanged().collect { print("\$it ") }
// -&gt; 1 2 3 4 5</code></pre></div>

<div class="code-block"><div class="code-head"><span>Kotlin (combine vs zip)</span></div><pre><code>val numberFlow = flow {
    for (number in 1..10) { delay(1000); emit(number) }
}
val alphabetFlow = flow {
    for (character in 'A'..'M') { delay(1500); emit(character) }
}

// combine(): ghép giá trị mới nhất mỗi khi một flow phát mới
numberFlow.combine(alphabetFlow) { a, b -&gt; "\$a\$b" }.collect { print("\$it ") }
// Kết quả slide 12: 1A 2A 3A 3B 4B 4C 5C 6C 6D 7D 7E 8E 9E 9F 10F 10G 10H 10I 10J 10K 10L 10M

// zip(): ghép cặp 1-1 theo thứ tự, dừng ở 10J (vì numberFlow chỉ có 10 phần tử)
numberFlow.zip(alphabetFlow) { a, b -&gt; "\$a\$b" }.collect { print("\$it ") }
// Kết quả slide 13: 1A 2B 3C 4D 5E 6F 7G 8H 9I 10J</code></pre></div>

<div class="code-block"><div class="code-head"><span>Kotlin (flatMapLatest)</span></div><pre><code>fun search(keyword: String): Flow&lt;String&gt; = flow {
    repeat(3) {
        delay(1000)
        emit("Result for \$keyword - \$it")
    }
}

fun main() = runBlocking {
    val queryFlow = flow {
        emit("A")
        delay(1500)
        emit("B")
    }
    queryFlow.flatMapLatest { keyword -&gt; search(keyword) }.collect { println(it) }
}
/* Kết quả slide 14 (tại t=1500ms "B" đến hủy flow "A" sau khi A mới kịp phát index 0):
Result for A - 0
Result for B - 0
Result for B - 1
Result for B - 2
*/</code></pre></div>`
    },
    {
      heading: "9.3. Room Database: Entity, DAO và Database Singleton",
      bodyHtml: `<p><b>Room</b> là thư viện lưu trữ dữ liệu có cấu trúc thuộc Android Jetpack, đóng vai trò lớp trừu tượng phía trên SQLite: đơn giản hóa cấu hình/truy vấn, hỗ trợ Kotlin Coroutines + Flow và <b>kiểm tra cú pháp SQL ngay lúc biên dịch (compile-time)</b>. Trong kiến trúc ứng dụng, Room là một <b>data source</b> gồm 3 thành phần chính:</p>
<ol>
  <li><b>Entities</b>: Biểu diễn các bảng trong CSDL.</li>
  <li><b>DAO (Data Access Object)</b>: Cung cấp phương thức thêm, đọc, sửa, xóa dữ liệu.</li>
  <li><b>Database class</b>: Lớp trừu tượng singleton giữ kết nối CSDL và cấp phát các DAO.</li>
</ol>

<h3>Khai báo phụ thuộc Room với KSP</h3>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts)</span></div><pre><code>// Project level
plugins {
    id("com.google.devtools.ksp") version "2.3.4" apply false
}

// App module level
plugins {
    id("com.google.devtools.ksp")
}

dependencies {
    implementation("androidx.room:room-runtime:2.8.5")
    ksp("androidx.room:room-compiler:2.8.5")
    implementation("androidx.room:room-ktx:2.8.5")
}</code></pre></div>

<h3>1. Tạo thực thể dữ liệu (@Entity)</h3>
<p>Dùng <code>data class</code> gắn <code>@Entity</code> (một object = một dòng, một thuộc tính = một cột):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Entity(tableName = "items")
data class Item(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val price: Double,
    val quantity: Int
)</code></pre></div>
<ul>
  <li><code>tableName</code>: Đặt tên bảng khác tên lớp (nếu không truyền sẽ lấy tên lớp).</li>
  <li><code>@PrimaryKey(autoGenerate = true)</code>: Tự sinh khóa chính — <b>cần đặt giá trị mặc định <code>= 0</code></b>.</li>
  <li><code>@ColumnInfo(name = "...")</code>: Tùy chọn đặt tên cột khác tên thuộc tính Kotlin.</li>
</ul>

<h3>2. Tạo đối tượng truy nhập (@Dao)</h3>
<p>Khai báo dưới dạng <code>interface</code> hoặc <code>abstract class</code>; Room tự sinh mã triển khai và kiểm tra lỗi SQL lúc dịch:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Dao
interface ItemDao {
    @Insert
    suspend fun insert(item: Item): Long          // trả về rowId của dòng mới thêm

    @Update
    suspend fun update(item: Item): Int           // trả về số dòng được cập nhật

    @Delete
    suspend fun delete(item: Item): Int           // trả về số dòng bị xóa

    @Query("select * from items order by name asc")
    fun getItems(): Flow&lt;List&lt;Item&gt;&gt;              // KHÔNG dùng suspend khi trả về Flow!

    @Query("select * from items where id = :id")
    fun getItem(id: Int): Flow&lt;Item&gt;

    @Query("select * from items where name like '%' || :keyword || '%'")
    fun searchItems(keyword: String): Flow&lt;List&lt;Item&gt;&gt;
}</code></pre></div>
<div class="th-note">Errata trên Slide 23: Hàm <code>searchItems(keyword: String)</code> trên slide bị <b>thiếu kiểu trả về</b> — cần bổ sung <code>: Flow&lt;List&lt;Item&gt;&gt;</code> (như ví dụ trên). Ngoài ra, với <code>getItem(id)</code> nếu có khả năng không tìm thấy dòng nào, nên khai báo <code>Flow&lt;Item?&gt;</code> để tránh null-pointer khi collect.</div>

<h3>3. Tạo lớp cơ sở dữ liệu (@Database Singleton)</h3>
<p>Do mỗi ứng dụng chỉ cần một instance CSDL dùng chung, lớp kế thừa <code>RoomDatabase()</code> được thiết kế theo mẫu <b>thread-safe singleton</b>:</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@Database(entities = [Item::class], version = 1, exportSchema = false)
abstract class InventoryDatabase : RoomDatabase() {
    abstract fun itemDao(): ItemDao

    companion object {
        @Volatile
        private var Instance: InventoryDatabase? = null

        fun getDatabase(context: Context): InventoryDatabase {
            return Instance ?: synchronized(this) {
                Room.databaseBuilder(context, InventoryDatabase::class.java, "item_db")
                    .build()
                    .also { Instance = it }
            }
        }
    }
}</code></pre></div>
<ul>
  <li><b><code>entities</code></b>: Liệt kê toàn bộ lớp <code>@Entity</code> thuộc CSDL.</li>
  <li><b><code>version</code></b>: Phải tăng số hiệu phiên bản mỗi khi thay đổi schema/cấu trúc bảng.</li>
  <li><b><code>exportSchema</code></b>: Thiết lập có xuất file lưu lịch sử cấu trúc bảng hay không.</li>
  <li><b><code>@Volatile</code></b>: Biến không được cache trong CPU register mà đọc/ghi trực tiếp vào bộ nhớ chính, đảm bảo mọi luồng luôn thấy giá trị mới nhất.</li>
  <li><b><code>synchronized(this)</code></b>: Đảm bảo tại một thời điểm chỉ có duy nhất một luồng được phép chạy đoạn khởi tạo DB (tránh tạo 2 instance song song).</li>
</ul>

<h3>Kiểm tra dữ liệu lúc chạy với Database Inspector</h3>
<p>Android Studio hỗ trợ xem và kiểm tra nội dung CSDL SQLite/Room trực tiếp khi app đang chạy (yêu cầu <b>API 27 trở lên</b>): mở <b>App Inspection → Database Inspector</b>.</p>`
    },
    {
      heading: "9.4. Tích hợp Room với Repository, Application và ViewModel",
      bodyHtml: `<p>Để giữ đúng kiến trúc sạch (UI Layer ↔ ViewModel ↔ Repository ↔ DAO/Room), ta tách <code>OfflineItemsRepository</code>, khởi tạo ở lớp <code>Application</code> và chuyển <code>Flow</code> sang <code>StateFlow</code> trong <code>ViewModel</code>.</p>

<h3>1. Khai báo Repository</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>interface ItemsRepository {
    suspend fun insertItem(item: Item?): Long
    suspend fun updateItem(item: Item?): Int
    suspend fun deleteItem(item: Item?): Int
    fun getAllItemsStream(): Flow&lt;List&lt;Item&gt;&gt;
}

class OfflineItemsRepository(private val itemDao: ItemDao) : ItemsRepository {
    override suspend fun insertItem(item: Item?): Long =
        item?.let { itemDao.insert(item) } ?: -1

    override suspend fun deleteItem(item: Item?): Int =
        item?.let { itemDao.delete(item) } ?: -1

    override suspend fun updateItem(item: Item?): Int =
        item?.let { itemDao.update(item) } ?: -1

    override fun getAllItemsStream(): Flow&lt;List&lt;Item&gt;&gt; =
        itemDao.getItems()
}</code></pre></div>

<h3>2. Khởi tạo trong lớp Application</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class InventoryApplication : Application() {
    lateinit var itemDao: ItemDao
    val repository: ItemsRepository by lazy {
        OfflineItemsRepository(itemDao)
    }

    override fun onCreate() {
        super.onCreate()
        itemDao = InventoryDatabase.getDatabase(this).itemDao()
    }
}</code></pre></div>
<p>Nhớ đăng ký <code>android:name=".InventoryApplication"</code> trong thẻ <code>&lt;application&gt;</code> của <code>AndroidManifest.xml</code>.</p>

<h3>3. Chuyển Flow sang StateFlow bằng stateIn() và tạo Factory cho ViewModel</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class ItemViewModel(private val repository: ItemsRepository) : ViewModel() {
    val items: StateFlow&lt;List&lt;Item&gt;&gt; = repository.getAllItemsStream().stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = listOf()
    )

    fun addItem() {
        viewModelScope.launch {
            repository.insertItem(_uiState.value.item)
        }
    }

    fun updateItem() {
        viewModelScope.launch {
            repository.updateItem(_uiState.value.item)
        }
    }

    fun deleteItem() {
        viewModelScope.launch {
            repository.deleteItem(_uiState.value.item)
        }
    }

    companion object {
        val Factory: ViewModelProvider.Factory = viewModelFactory {
            initializer {
                val application = (this[APPLICATION_KEY] as InventoryApplication)
                ItemViewModel(application.repository)
            }
        }
    }
}</code></pre></div>
<ul>
  <li><b><code>scope = viewModelScope</code></b>: Gắn vòng đời Flow nóng (<code>StateFlow</code>) với ViewModel.</li>
  <li><b><code>started = SharingStarted.WhileSubscribed(5_000)</code></b>: Chỉ giữ upstream Flow hoạt động khi có subscriber và đợi thêm <b>5 giây</b> sau khi subscriber cuối cùng rời đi (giúp tránh ngắt/kết nối lại DB không cần thiết khi xoay màn hình!).</li>
  <li><b><code>initialValue = listOf()</code></b>: Giá trị khởi đầu trước khi Room kịp phát danh sách đầu tiên.</li>
</ul>
<div class="th-note">Ghi chú slide 29: Đoạn code trích trên slide dùng <code>_uiState.value.item</code> để minh họa lời gọi repository, giả định ViewModel đã khai báo <code>_uiState</code> trước đó (phần <code>…</code>).</div>`
    },
    {
      heading: "9.5. Lưu trữ Key-Value với Preferences DataStore",
      bodyHtml: `<p><b>DataStore</b> là giải pháp lưu trữ dữ liệu nhỏ dạng <b>key-value</b> (Preferences DataStore) hoặc <b>typed objects</b> (Proto DataStore), hoạt động <b>bất đồng bộ</b> dựa trên Kotlin Coroutines và Flow. Phù hợp với: user preferences, app settings, theme/language, login state hoặc các cờ cấu hình nhỏ.</p>

<div class="th-note"><b>Chú thích so sánh với SharedPreferences (slide 33–34):</b> DataStore được thiết kế để thay thế dần <code>SharedPreferences</code> cũ. Khác biệt cốt lõi: DataStore đọc qua <code>Flow</code> và ghi bất đồng bộ bằng hàm <code>suspend</code> (<code>edit {}</code>) trên <code>Dispatchers.IO</code> nên không chặn Main thread và an toàn trước ANR, đồng thời có xử lý lỗi rõ ràng và nhất quán transaction.</div>

<h3>1. Khai báo phụ thuộc và luồng dữ liệu</h3>
<p>Luồng dữ liệu chuẩn: <code>UI (Compose) ↔ ViewModel (StateFlow) ↔ PreferencesRepository ↔ DataStore&lt;Preferences&gt;</code> (đọc bằng <code>data</code> Flow, ghi bằng <code>edit {}</code> suspend).</p>
<div class="code-block"><div class="code-head"><span>Kotlin (build.gradle.kts)</span></div><pre><code>implementation("androidx.datastore:datastore-preferences:1.2.1")</code></pre></div>

<h3>2. Khai báo PreferencesRepository</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class PreferencesRepository(private val dataStore: DataStore&lt;Preferences&gt;) {
    // Khai báo key kèm kiểu dữ liệu
    private companion object {
        val IS_LINEAR_LAYOUT = booleanPreferencesKey("is_linear_layout")
    }

    // Ghi giá trị (bất đồng bộ, transaction-safe)
    suspend fun saveLayoutPreference(isLinearLayout: Boolean) {
        dataStore.edit { preferences -&gt;
            preferences[IS_LINEAR_LAYOUT] = isLinearLayout
        }
    }

    // Đọc giá trị qua Flow kèm giá trị mặc định
    val isLinearLayout: Flow&lt;Boolean&gt; =
        dataStore.data.map { preferences -&gt;
            preferences[IS_LINEAR_LAYOUT] ?: false
        }
}</code></pre></div>

<h3>3. Khởi tạo DataStore delegate trong lớp Application và tiêm vào ViewModel</h3>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>private const val LAYOUT_PREFERENCE_NAME = "layout_preferences"
private val Context.dataStore: DataStore&lt;Preferences&gt; by preferencesDataStore(
    name = LAYOUT_PREFERENCE_NAME
)

class StudentApplication : Application() {
    lateinit var preferencesRepository: PreferencesRepository
    override fun onCreate() {
        super.onCreate()
        preferencesRepository = PreferencesRepository(dataStore)
    }
}

class StudentViewModel(
    private val preferencesRepository: PreferencesRepository
) : ViewModel() {
    companion object {
        val Factory: ViewModelProvider.Factory = viewModelFactory {
            initializer {
                val application = (this[APPLICATION_KEY] as StudentApplication)
                StudentViewModel(application.preferencesRepository)
            }
        }
    }
    // ...
}</code></pre></div>
<p>Tương tự Room và Retrofit, nhớ khai báo <code>android:name=".StudentApplication"</code> trong <code>AndroidManifest.xml</code>. Đặt delegate <code>by preferencesDataStore(name = ...)</code> ở mức top-level file để đảm bảo chỉ tồn tại duy nhất một instance DataStore cho mỗi tệp preferences.</p>
<p><i>Codelab tham khảo (slide 40):</i> <code>basic-android-kotlin-compose-flight-search</code>.</p>`
    }
  ],
  examTraps: [
    "Kotlin Flow mặc định là COLD stream: code bên trong flow { } chỉ thực thi khi có collect(), và mỗi collector mới có thể kích hoạt một luồng thực thi độc lập.",
    "Phân biệt 3 toán tử hay nhầm nhất trên đề thi: combine() ghép giá trị MỚI NHẤT mỗi khi bất kỳ flow nào phát mới (dài hơn); zip() ghép cặp 1–1 theo thứ tự và dừng khi flow NGẮN hơn hết phần tử; flatMapLatest() HỦY flow con cũ ngay khi nguồn phát giá trị mới.",
    "Trong Room @Dao: các phương thức ghi (@Insert, @Update, @Delete) đánh dấu suspend (Insert trả Long rowId, Update/Delete trả Int số dòng bị ảnh hưởng), còn các @Query trả về Flow&lt;T&gt; thì KHÔNG gắn từ khóa suspend.",
    "Trong @Entity, dùng @PrimaryKey(autoGenerate = true) phải đặt giá trị mặc định id: Int = 0. Trong @Database, tăng version mỗi khi thay đổi schema; kết hợp @Volatile + synchronized(this) để đảm bảo thread-safe singleton.",
    "Errata slide 23: @Query(\"select * from items where name like '%' || :keyword || '%'\") nhớ phải khai báo kiểu trả về Flow&lt;List&lt;Item&gt;&gt;, và trong SQLite ghép xâu dùng || chứ không phải +.",
    "Chuyển Flow sang StateFlow trong ViewModel bằng stateIn(scope = viewModelScope, started = SharingStarted.WhileSubscribed(5_000), initialValue = ...): ngưỡng 5_000 ms giữ luồng sống qua các lần xoay màn hình ngắn.",
    "Với Preferences DataStore: khai báo Context.dataStore by preferencesDataStore(name = ...) ở top-level file để tránh tạo nhiều instance cho cùng một tệp; đọc qua dataStore.data.map { it[KEY] ?: default } và ghi trong suspend fun qua dataStore.edit { it[KEY] = value }."
  ]
});
