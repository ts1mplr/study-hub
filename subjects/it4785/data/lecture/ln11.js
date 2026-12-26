window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 11,
  title: "Kết nối Internet",
  slide: "Giáo trình · Ch.11",
  pages: "tr. 171–182",
  shortChapter: 9,
  quizChapter: 9,
  summary: "Khai báo và phân loại quyền trong Android (normal, signature, dangerous; runtime permissions từ API 23 và one-time permission từ Android 11); kết nối web service bằng Retrofit (xây dựng trên OkHttp) kết hợp Coroutines và annotation @GET/@POST/@Path/@Query/@Body; parse JSON với Moshi và Converter.Factory; tải và hiển thị ảnh với Glide và RequestOptions trong BindingAdapter.",
  sections: [
    {
      heading: "11.1. Android Permision",
      bodyHtml: `<p>Trong Android để bảo vệ quyền riêng tư của người dùng, một số tính năng cần phải được người dùng cho phép mới có thể thực hiện. Ví dụ: Ứng dụng phải yêu cầu quyền truy cập để sử dụng các dữ liệu nhạy cảm của người dùng (chẳng hạn như danh bạ và SMS), cũng như một số tính năng hệ thống nhất định (chẳng hạn như camera và quyền truy cập internet).</p>
<p>Để khai báo các quyền (Permision) sử dụng thẻ <code>&lt;uses-permission&gt;</code> trong file <code>AndroidManifest.xml</code></p>
<h4>Các quyền được cấp cho ứng dụng của bạn</h4>
<ul>
  <li>Quyền có thể được cấp trong quá trình cài đặt hoặc trong khi ứng dụng chạy, tùy thuộc vào cấp độ bảo vệ.</li>
  <li>Mỗi quyền đều có một cấp độ bảo vệ: <code>normal</code>, <code>signature</code> hoặc <code>dangerous</code>.</li>
  <li>Đối với các quyền được cấp trong khi ứng dụng chạy, hệ thống sẽ hiển thị hộp thoại để người dùng quyết định cho phép hoặc từ chối quyền truy cập của ứng dụng.</li>
</ul>
<p>Android sử dụng các cấp độ bảo vệ (protection levels) cho quyền dựa trên mức độ rủi ro mà hệ thống đánh giá đối với người dùng. Cấp độ bảo vệ sẽ ảnh hưởng đến việc có cần yêu cầu quyền lúc runtime hay không.</p>
<div class="th-def">
<ul>
  <li><b>Normal permissions:</b> áp dụng cho những trường hợp ứng dụng cần truy cập dữ liệu hoặc tài nguyên bên ngoài sandbox của nó, nhưng hầu như không gây rủi ro cho quyền riêng tư của người dùng hoặc sự hoạt động của ứng dụng khác. Hệ thống sẽ tự động cấp các quyền này cho ứng dụng trong quá trình cài đặt. Người dùng sẽ không được nhắc để cấp quyền, và họ cũng không thể thu hồi các quyền này.</li>
  <li><b>Signature permissions:</b> là tập hợp quyền đặc biệt, chỉ có thể được sử dụng bởi các ứng dụng được ký bằng cùng một chứng chỉ với ứng dụng đã định nghĩa quyền đó. Ví dụ: một nhóm ứng dụng trong cùng một tài khoản nhà phát triển có thể phối hợp với nhau (và vẫn giữ quyền an toàn trước ứng dụng bên thứ ba) nếu chúng được ký cùng chứng chỉ. Hệ thống sẽ cấp quyền này trong quá trình cài đặt nếu ứng dụng đáp ứng yêu cầu.</li>
  <li><b>Dangerous permissions:</b> áp dụng cho các trường hợp ứng dụng muốn truy cập dữ liệu hoặc tài nguyên có liên quan đến thông tin cá nhân của người dùng, hoặc có khả năng ảnh hưởng đến dữ liệu được lưu trữ của người dùng hay hoạt động của ứng dụng khác.</li>
</ul>
</div>
<p>Ví dụ, trong file <code>AndroidManifest.xml</code> như sau:</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.sampleapp"&gt;
    &lt;uses-permission android:name="android.permission.USE_BIOMETRIC" /&gt;
    &lt;application&gt;
        &lt;activity
            android:name=".MainActivity" ... &gt;
            ...
        &lt;/activity&gt;
    &lt;/application&gt;
&lt;/manifest&gt;</code></pre></div>
<p>Trên đây là một ví dụ về một ứng dụng yêu cầu quyền <code>USE_BIOMETRIC</code>, được chỉ định trong thẻ <code>uses-permission</code>. Quyền này cho phép ứng dụng sử dụng các phương thức sinh trắc học mà thiết bị hỗ trợ, bao gồm cả phần cứng vân tay. Quyền <code>USE_BIOMETRIC</code> có cấp độ bảo vệ <code>normal</code> và sẽ được cấp nếu bạn đồng ý cài đặt ứng dụng. Đối với bất kỳ quyền <code>normal</code> nào, chỉ cần khai báo trong file manifest là đủ, và code của bạn có thể mặc định rằng ứng dụng sẽ được cấp quyền này.</p>
<p>Nếu ứng dụng của bạn cần thực hiện các thao tác mạng (ví dụ: tải nội dung), bạn phải khai báo các quyền này trong file <code>AndroidManifest.xml</code>. Quyền truy cập Internet thuộc nhóm <code>normal</code>, vì vậy chỉ cần thêm các dòng trên vào file manifest là đủ. Ngược lại, với các quyền thuộc nhóm <code>dangerous</code>, bạn sẽ phải thực hiện thêm nhiều bước xử lý khác.</p>
<div class="code-block"><div class="code-head"><span>XML</span></div><pre><code>&lt;uses-permission android:name="android.permission.INTERNET" /&gt;
&lt;uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" /&gt;</code></pre></div>
<h4>Yêu cầu các quyền dangerous</h4>
<p>Các quyền <code>dangerous</code> được yêu cầu và cấp trong khi ứng dụng đang chạy (runtime). Người dùng sẽ được nhắc khi họ lần đầu tiên cố gắng truy cập vào một tính năng cần quyền đó. Nếu người dùng không bao giờ sử dụng tính năng đó, thì họ sẽ không bị nhắc chấp nhận quyền. Việc triển khai runtime permissions là bắt buộc khi thiết bị chạy Android 6.0 (API level 23) trở lên và ứng dụng có <code>targetSdkVersion</code> từ 23 trở lên.</p>
<p>Tuy nhiên, nếu ứng dụng của bạn đặt <code>targetSdkVersion</code> thấp hơn hoặc thiết bị chạy phiên bản Android cũ hơn, bạn có thể gặp hành vi trước đây — tức là các quyền <code>dangerous</code> được cấp ngay trong quá trình cài đặt. Cụ thể, điều này xảy ra nếu thiết bị chạy Android 5.1.1 (API level 22) trở xuống, hoặc ứng dụng có <code>targetSdkVersion</code> bằng 22 hoặc thấp hơn (dù chạy trên bất kỳ phiên bản Android nào). Lúc cài đặt, người dùng sẽ được nhắc chấp nhận hoặc từ chối tất cả các quyền <code>dangerous</code> mà ứng dụng yêu cầu. Nếu người dùng từ chối, hệ thống sẽ hủy việc cài đặt ứng dụng.</p>
<p>Trong phạm vi bài học này, chúng ta sẽ giả định rằng các quyền <code>dangerous</code> được yêu cầu tại runtime, vì đây là hành vi mới nhất của nền tảng.</p>
<p>Trên đây là một ví dụ về việc yêu cầu quyền <code>dangerous</code> trong lúc ứng dụng chạy (runtime), cụ thể là quyền truy cập vào danh bạ của người dùng. Khi quyền này bị từ chối nhiều lần hoặc nếu người dùng chọn <i>don’t ask again</i> (trên các phiên bản Android cũ), điều đó có nghĩa là người dùng không muốn bị nhắc lại về quyền này nữa.</p>
<div class="th-note">
  <p>Lưu ý rằng ngay cả khi người dùng đã cấp quyền mà ứng dụng yêu cầu, bạn cũng không thể luôn tin tưởng rằng quyền đó sẽ tồn tại. Người dùng có thể bật hoặc tắt từng quyền riêng lẻ trong phần cài đặt hệ thống. Vì vậy, bạn luôn cần kiểm tra và yêu cầu quyền ở runtime để tránh lỗi khi chạy (ví dụ: <code>SecurityException</code>).</p>
  <p>Bắt đầu từ Android 11, người dùng có thêm lựa chọn chỉ cấp quyền cho một lần sử dụng duy nhất (one-time permission). Là lập trình viên, bạn không cần phải xử lý quyền này theo cách khác. Bạn chỉ cần tiếp tục tuân theo best practice đã nêu ở trên: kiểm tra và sau đó yêu cầu quyền.</p>
</div>
<h4>Cách sử dụng khai báo permision chuẩn nhất</h4>
<p>Cách tốt nhất khi làm việc với quyền ứng dụng:</p>
<ul>
  <li><b>Chỉ sử dụng những quyền thật sự cần thiết cho ứng dụng để hoạt động.</b> Tuỳ thuộc vào cách bạn sử dụng quyền, có thể có những cách khác để đạt được điều bạn cần (ví dụ: dùng system intents, identifiers, chạy nền cho cuộc gọi) mà không phải truy cập dữ liệu nhạy cảm.</li>
  <li><b>Chú ý đến các quyền mà thư viện (library) yêu cầu.</b> Khi bạn thêm một thư viện, bạn cũng kế thừa các yêu cầu quyền của nó. Bạn cần biết rõ mình đang thêm gì, thư viện đó yêu cầu quyền nào và các quyền đó được dùng cho mục đích gì.</li>
  <li><b>Minh bạch.</b> Khi bạn yêu cầu quyền, hãy nói rõ bạn sẽ truy cập vào cái gì và tại sao, để người dùng có thể đưa ra quyết định sáng suốt. Cung cấp thông tin này cùng với hộp thoại yêu cầu quyền, bao gồm lúc cài đặt, khi chạy ứng dụng, hoặc khi cập nhật quyền.</li>
  <li><b>Thể hiện rõ ràng việc truy cập hệ thống.</b> Cung cấp chỉ báo liên tục khi bạn truy cập các khả năng nhạy cảm (ví dụ: camera hoặc micro). Việc làm rõ ràng cho người dùng biết khi nào bạn thu thập dữ liệu sẽ tránh được cảm giác rằng bạn đang thu thập dữ liệu một cách bí mật.</li>
</ul>`
    },
    {
      heading: "11.2. Kết nối, sử dụng các tài nguyên mạng",
      bodyHtml: `<h4>Retrofit</h4>
<ul>
  <li>Thư viện networking biến HTTP API của bạn thành một interface Kotlin và Java.</li>
  <li>Cho phép xử lý các request và response thành các đối tượng (objects) để ứng dụng của bạn có thể sử dụng.
    <ul>
      <li>Cung cấp hỗ trợ cơ bản để phân tích (parse) các kiểu phản hồi phổ biến, chẳng hạn như XML và JSON.</li>
      <li>Có thể được mở rộng để hỗ trợ các kiểu phản hồi khác.</li>
    </ul>
  </li>
</ul>
<h4>Tại sao lại sử dụng Restrofit</h4>
<ul>
  <li>Được xây dựng dựa trên các thư viện tiêu chuẩn, như OkHttp, cung cấp
    <ul>
      <li>Hỗ trợ HTTP/2</li>
      <li>Tái sử dụng kết nối (connection pooling)</li>
      <li>Bộ nhớ đệm phản hồi (response caching) và bảo mật nâng cao</li>
    </ul>
  </li>
  <li>Giúp lập trình viên không phải viết phần mã khung (scaffolding) cần thiết để chạy một request</li>
</ul>
<h4>Thêm các thư viện phụ thuộc trong gradle</h4>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>implementation "com.squareup.retrofit2:retrofit:2.9.0"
implementation "com.squareup.retrofit2:converter-moshi:2.9.0"
implementation "com.squareup.moshi:moshi:$moshi_version"
implementation "com.squareup.moshi:moshi-kotlin:$moshi_version"
kapt "com.squareup.moshi:moshi-kotlin-codegen:$moshi_version"</code></pre></div>`
    },
    {
      heading: "11.3. Kết nối đến một dịch vụ web",
      bodyHtml: `<h4>Các phương thức trong HTTP</h4>
<p>Một dịch vụ web HTTP sẽ có các phương thức để bạn truy xuất (retrieve) và thay đổi (mutate) dữ liệu. Các phương thức này thường được thể hiện dưới dạng các HTTP verb: <code>GET</code>, <code>POST</code>, <code>PUT</code> và <code>DELETE</code>.</p>
<ul>
  <li><code>GET</code></li>
  <li><code>POST</code></li>
  <li><code>PUT</code></li>
  <li><code>DELETE</code></li>
</ul>
<h4>Định nghĩa một dịch vụ Restrofit</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>interface SimpleService {
    @GET("posts")
    suspend fun listAll(): List&lt;Post&gt;

    @GET("posts/{userId}")
    suspend fun listByUser(@Path("userId") userId:String): List&lt;Post&gt;

    @GET("posts/search")  // becomes post/search?filter=query
    suspend fun search(@Query("filter") search: String): List&lt;Post&gt;

    @POST("posts/new")
    suspend fun create(@Body post : Post): Post
}</code></pre></div>
<p>Trong mã nguồn ứng dụng, dịch vụ (service) Retrofit là nơi bạn khai báo tất cả các endpoint HTTP dự định sử dụng. Dưới đây là ví dụ về giao diện (interface) <code>SimpleService</code>.</p>
<p>Mỗi endpoint của web API mà bạn muốn truy cập cần được biểu diễn bằng một phương thức trong interface, kèm annotation chỉ rõ loại yêu cầu (dựa trên phương thức/động từ HTTP) và đường dẫn URL tương đối. Đồng thời, hãy khai báo các tham số liên quan đến endpoint và kiểu trả về phù hợp ngay trong chữ ký phương thức.</p>
<p>Hàm <code>listPosts()</code> truy xuất danh sách bài viết từ một endpoint của API có đường dẫn kết thúc bằng <code>/posts</code>. URL cơ sở (base URL) sẽ được khai báo ở phần sau.</p>
<div class="th-note"><b>Lưu ý đính chính:</b> Trong đoạn văn giáo trình gốc ghi tên hàm là <code>listPosts()</code>, nhưng trong interface <code>SimpleService</code> phía trên tên hàm thực tế là <code>listAll()</code>.</div>
<p>Bạn có thể đã để ý một số annotation khác được sử dụng:</p>
<ul>
  <li><code>@Path</code>: Cho phép tạo hàm làm việc với URL động. Đối số phương thức <code>userId</code> sẽ được chèn vào endpoint của API có dạng <code>/posts/userId</code>.</li>
  <li><code>@Body</code>: Cho phép gửi nội dung trong phần thân (request body) của HTTP request. Ví dụ, nội dung của một bài viết mới sẽ được gửi kèm trong request body.</li>
  <li><code>@Query</code>: Cho phép gắn thêm các tham số truy vấn (query parameters) vào URL. Ví dụ, dùng cho endpoint <code>/posts/search</code>.</li>
</ul>
<div class="th-note">
  <p><b>Lưu ý:</b> Chúng ta sẽ sử dụng Retrofit cùng với coroutines, vì vậy các hàm này được đánh dấu bằng từ khóa <code>suspend</code>.</p>
</div>
<h4>Tạo một đối tượng Retrofit để truy cập mạng.</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>val retrofit = Retrofit.Builder()
    .baseUrl("https://example.com")
    .addConverterFactory(...)
    .build()

val service = retrofit.create(SimpleService::class.java)</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> URL truyền vào <code>.baseUrl("https://example.com")</code> bị thiếu dấu gạch chéo cuối <code>/</code>; Retrofit bắt buộc base URL kết thúc bằng <code>/</code> (ví dụ <code>"https://example.com/"</code>), nếu không sẽ ném lỗi <code>IllegalArgumentException</code> khi chạy (runtime).</div>
<p>Để tạo được service thực tế, trước hết bạn cần tạo một đối tượng <code>Retrofit</code> bằng <code>Retrofit.Builder()</code> với URL cơ sở (base URL) và các bộ chuyển đổi (converter) tùy chọn dùng để kiểm soát cách yêu cầu được xử lý. Đối tượng <code>Retrofit</code> sau đó sẽ sử dụng interface của service để tạo ra một triển khai cụ thể của service đó.</p>
<h4>Biểu đồ end-to-end</h4>
<p>Sơ đồ end-to-end này minh họa cách ứng dụng gửi một yêu cầu HTTP và nhận lại phản hồi. Tiếp theo, chúng ta sẽ nói về cách phân tích (parse) phản hồi bằng thư viện như Moshi.</p>
<h4>Converter.Factory</h4>
<p><code>Converter.Factory</code> dùng để chuyển từ response type sang các đối tượng lớp (class object):</p>
<ul>
  <li>JSON (Gson or Moshi)</li>
  <li>XML (Jackson, SimpleXML, JAXB)</li>
  <li>Protocol buffers</li>
  <li>Dữ liệu vô hướng (dữ liệu nguyên thủy, dạng đóng hộp, và <code>String</code>)</li>
</ul>
<p><code>Converter.Factory</code> là một lớp của Retrofit giúp chuyển đổi từ kiểu phản hồi (response type) sang đối tượng lớp (class objects). Các mô-đun chuyển đổi (converter modules) này đã sẵn có để bạn sử dụng với Retrofit. Ngoài ra, bạn cũng có thể kế thừa (extend) <code>Converter.Factory</code> để tạo converter của riêng mình.</p>
<h4>Moshi</h4>
<ul>
  <li>Moshi là thư viện cho phép parse JSON sang đối tượng và ngược lại.</li>
  <li>Để dùng, cần thêm thư viện phụ thuộc vào file gradle</li>
  <li>Cấu hình sử dụng Moshi trong Restrofit</li>
</ul>
<p>Trong trường hợp ứng dụng mẫu của chúng ta, sơ đồ này minh họa cách Moshi giúp phân tích (parse) phản hồi JSON thành danh sách các đối tượng <code>Post</code> mà ứng dụng có thể sử dụng.</p>
<h4>Moshi JSON encoding</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@JsonClass(generateAdapter = true)
data class Post (
    val title: String,
    val description: String,
    val url: String,
    val updated: String,
    val thumbnail: String,
    val closedCaptions: String?)</code></pre></div>
<p>Đây là phần hiện thực (implementation) cho lớp <code>Post</code> trong mã nguồn. Việc bổ sung hỗ trợ Moshi cho một lớp đơn giản như tạo một entity trong Room — chỉ cần thêm annotation <code>@JsonClass</code>. Cơ chế này sử dụng reflection để sinh mã phục vụ việc mã hóa/tuần tự hóa đối tượng thành JSON. Chúng ta đặt <code>generateAdapter = true</code> để tự động tạo một adapter đảm nhiệm việc ánh xạ dữ liệu ở phía sau (behind the scenes).</p>
<div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc diễn đạt chưa chính xác khi nói <code>@JsonClass(generateAdapter = true)</code> sử dụng reflection. Thực tế, <code>@JsonClass(generateAdapter = true)</code> sử dụng cơ chế <b>sinh mã tại thời điểm biên dịch (compile-time code generation qua <code>kapt</code>/<code>ksp</code>)</b>, KHÔNG dùng reflection (còn <code>KotlinJsonAdapterFactory()</code> ở đoạn thiết lập Moshi phía dưới mới là cơ chế dùng reflection).</div>
<h4>Ví dụ JSON code</h4>
<div class="code-block"><div class="code-head"><span>JSON</span></div><pre><code>{
    "title":"Android Jetpack: EmojiCompat",
    "description":"Android Jetpack: EmojiCompat",
    "url":"https://www.youtube.com/watch?v=sYGKUtM2ga8",
    "updated":"2018-06-07T17:09:43+00:00",
    "thumbnail":"https://i4.ytimg.com/vi/sYGKUtM2ga8/hqdefault.jpg"
}</code></pre></div>
<p>Trên đây là một đoạn phản hồi JSON do dịch vụ web trả về. Moshi sẽ chuyển (parse) dữ liệu này thành các đối tượng để ứng dụng sử dụng.</p>
<h4>Thiết lập Restrofit và Moshi</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>private val moshi = Moshi.Builder()
    .add(KotlinJsonAdapterFactory())
    .build()

val retrofit = Retrofit.Builder()
    .addConverterFactory(MoshiConverterFactory.create(moshi))
    .baseUrl(BASE_URL)
    .build()

object API {
    val retrofitService : SimpleService by lazy {
        retrofit.create(SimpleService::class.java)
    }
}</code></pre></div>
<p>Quay lại mã cụ thể, đoạn trên minh họa cách khởi tạo một đối tượng service kết nối tới web service của chúng ta, đồng thời truyền <code>MoshiConverterFactory</code> để hỗ trợ phân tích (parse) phản hồi.</p>
<h4>Sử dụng Restrofit với Coroutines</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>viewModelScope.launch {
    Log.d("posts", API.retrofitService.searchPosts("query"))
}</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Trong <code>SimpleService</code> đã định nghĩa phía trên, tên hàm là <code>search("query")</code> (không phải <code>searchPosts("query")</code>). Đồng thời, <code>Log.d(tag, msg)</code> yêu cầu tham số thứ hai kiểu <code>String</code>, trong khi hàm trả về <code>List&lt;Post&gt;</code> nên cần gọi thêm <code>.toString()</code> (tức <code>API.retrofitService.search("query").toString()</code>).</div>
<p>Tại đây, chúng ta sử dụng hàm của Retrofit trong <code>viewModelScope</code> để truy xuất danh sách bài viết dựa trên truy vấn tìm kiếm.</p>`
    },
    {
      heading: "11.4. Hiển thị danh sách ảnh từ máy chủ",
      bodyHtml: `<h4>Glide</h4>
<ul>
  <li>Thư viện để load ảnh của bên thứ 3</li>
  <li>Chú trọng vào hiệu năng để cuộn ảnh mượt mà hơn</li>
  <li>Hỗ trợ ảnh, video, và ảnh động GIF</li>
</ul>
<p>Thêm thư viện hỗ trợ sau trong gradle:</p>
<div class="code-block"><div class="code-head"><span>Gradle</span></div><pre><code>implementation "com.github.bumptech.glide:glide:$glide_version"</code></pre></div>
<p>Đoạn mã trên gắn Glide với vòng đời của đối tượng sở hữu (chẳng hạn như Fragment hoặc Activity), và tải hình ảnh từ URL đã chỉ định vào <code>ImageView</code> tương ứng.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>Glide.with(fragment)
    .load(url)
    .into(imageView);</code></pre></div>
<div class="th-note"><b>Lưu ý đính chính:</b> Đoạn mã Kotlin trong giáo trình gốc còn sót dấu chấm phẩy <code>;</code> kiểu Java ở cuối câu lệnh <code>.into(imageView);</code> (không cần thiết trong Kotlin).</div>
<h4>Tùy chỉnh request với RequestOptions</h4>
<ul>
  <li>Áp dụng để cắt ảnh (crop)</li>
  <li>Áp dụng các phép dịch chuyển</li>
  <li>Thiết lập các tùy chọn cho ảnh hiển thị tạm thời (placeholder) hoặc ảnh khi xảy ra lỗi (error image).</li>
  <li>Thiết lập chính sách caching</li>
</ul>
<p>Bạn có thể tùy chỉnh một request bằng cách sử dụng <code>RequestOptions</code> và áp dụng nhiều tùy chọn cùng nhau theo dạng chuỗi. Ví dụ, bạn có thể vừa áp dụng thao tác cắt ảnh (crop), vừa thiết lập ảnh hiển thị tạm thời (placeholder) cho ảnh.</p>
<h4>Ví dụ RequestOptions</h4>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>@BindingAdapter("imageUrl")
fun bindImage(imgView: ImageView, imgUrl: String?) {
    imgUrl?.let {
        val imgUri = imgUrl.toUri().buildUpon().scheme("https").build()

        Glide.with(imgView)
            .load(imgUri)
            .apply(RequestOptions()
                .placeholder(R.drawable.loading_animation)
                .error(R.drawable.ic_broken_image))
            .into(imgView)
    }
}</code></pre></div>
<p>Trên đây là một ví dụ về <code>RequestOptions</code> trong một request của Glide, được sử dụng trong ngữ cảnh với Binding Adapter.</p>
<p>Giả sử có một thuộc tính tùy chỉnh trên <code>ImageView</code>, gọi là <code>imgUrl</code>, dùng để chỉ định URL của ảnh cần tải từ mạng. Ảnh sau đó sẽ được nạp vào <code>ImageView</code> tương ứng thông qua Glide.</p>
<div class="th-note"><b>Lưu ý đính chính:</b> Phần văn bản ghi nhầm tên thuộc tính là <code>imgUrl</code> (trùng với tên tham số hàm <code>bindImage</code>), trong khi annotation ở đoạn code phía trên khai báo thuộc tính XML là <code>@BindingAdapter("imageUrl")</code> (dùng <code>app:imageUrl</code> trong layout).</div>
<p>Trong request của Glide, chúng ta chỉ định <code>RequestOptions</code>, bao gồm ảnh hiển thị tạm thời (placeholder) cho đến khi ảnh thực được tải từ mạng, hoặc ảnh thay thế được hiển thị khi xảy ra lỗi.</p>
<p>Lưu ý rằng thay vì truyền trực tiếp lifecycle owner vào Glide, chúng ta truyền vào chính <code>imgView</code>. Điều này là hợp lệ vì Glide sẽ tự động lan truyền (propagate) ngược lên cho đến khi tìm thấy lifecycle owner của view.</p>`
    },
    {
      heading: "11.5. Tổng kết chương",
      bodyHtml: `<p>Trong chương này chúng ta đã học các mục sau:</p>
<ul>
  <li>Khai báo các quyền mà ứng dụng của bạn cần trong <code>AndroidManifest.xml</code>.</li>
  <li>Sử dụng ba mức bảo vệ cho quyền (permissions): <code>normal</code>, <code>signature</code> và <code>dangerous</code> (đối với quyền <code>dangerous</code>, hệ thống sẽ yêu cầu người dùng cấp quyền khi ứng dụng chạy).</li>
  <li>Sử dụng thư viện Retrofit để gọi các API dịch vụ web từ ứng dụng.</li>
  <li>Sử dụng thư viện Moshi để phân tích (parse) phản hồi JSON thành các đối tượng lớp (class objects).</li>
  <li>Tải và hiển thị hình ảnh từ Internet bằng thư viện Glide.</li>
</ul>`
    },
    {
      heading: "Tài liệu tham khảo",
      bodyHtml: `<div class="th-note">
  <p>Danh sách tài liệu tham khảo dưới đây được trích nguyên văn từ trang cuối của file giáo trình gốc.</p>
</div>
<ol>
  <li>[1] H. Rademacher, <i>Higher Mathematics from an Elementary point of view</i>, Birkhauser, 1983.</li>
  <li>[2] Martin Aigner and Gunter M. Ziegler, <i>Proofs from the book</i>, Springer, 1999.</li>
  <li>[3] T. Andreescu, R. Gelca, <i>Mathematical olympiad challenges</i>, Birkhauser, 2002.</li>
  <li>[4] Loren C. Larson, <i>Problem-Solving through problems</i>, Springer-Verlag, 1983.</li>
  <li>[5] L. E. Dickson, <i>New first course in the theory of equations</i> John Wiley &amp; Sons, 1946.</li>
  <li>[6] Judita Cofman, <i>What to solve? Problems and Suggestions for Young Mathematicians</i>, Clarendon Press-Oxford, 1989.</li>
  <li>[7] Nguyễn Hữu Điển, <i>Phương pháp Đirichle và ứng dụng</i>, NXBKHKT, 1999.</li>
  <li>[8] Nguyễn Hữu Điển, <i>Phương pháp Quy nạp toán học</i>, NXBGD, 2000.</li>
  <li>[9] Nguyễn Hữu Điển, <i>Những phương pháp điển hình trong giải toán phổ thông</i>, NXBGD, 2001.</li>
  <li>[10] Nguyễn Hữu Điển, <i>Những phương pháp giải bài toán cực trị trong hình học</i>, NXBKHKT, 2001.</li>
  <li>[11] Nguyễn Hữu Điển, <i>Sáng tạo trong giải toán phổ thông</i>, NXBGD, 2002.</li>
  <li>[12] Nguyễn Hữu Điển, <i>Đa thức và ứng dụng</i>, NXBGD, 2003.</li>
  <li>[13] Nguyễn Hữu Điển, <i>Giải phương trình vô định nghiệm nguyên</i>, NXBĐHQG, 2004.</li>
  <li>[14] Nguyễn Hữu Điển, <i>Giải toán bằng phương pháp đại lượng bất biến</i>, NXBGD, 2004.</li>
</ol>`
    }
  ],
  examTraps: [
    "Ba cấp độ bảo vệ quyền trong Android: normal (tự cấp khi cài, không thể thu hồi), signature (chỉ cho app ký cùng chứng chỉ) và dangerous (phải xin tại runtime khi thiết bị chạy Android 6.0 / API 23 trở lên và targetSdkVersion &gt;= 23).",
    "Quyền INTERNET và ACCESS_NETWORK_STATE thuộc nhóm normal — chỉ cần khai báo bằng &lt;uses-permission&gt; trong AndroidManifest.xml, không cần hộp thoại xin quyền lúc runtime.",
    "Ngay cả khi người dùng đã cấp quyền dangerous, họ vẫn có thể tắt lại trong cài đặt hệ thống (hoặc chọn one-time permission từ Android 11) — luôn kiểm tra và yêu cầu quyền trước khi dùng để tránh SecurityException.",
    "Nhầm annotation Retrofit: @Path chèn tham số vào URL động (/posts/{userId}), @Query gắn query parameter (?filter=query), @Body gửi đối tượng trong phần thân HTTP request; kết hợp với Coroutines thì hàm trong interface phải có từ khóa suspend.",
    "Khi dùng Moshi với Kotlin và Retrofit, cần thêm MoshiConverterFactory.create(moshi) vào Retrofit.Builder() và có thể gắn @JsonClass(generateAdapter = true) lên data class để tự động sinh adapter ánh xạ JSON.",
    "Trong Glide, khi dùng bên trong @BindingAdapter có thể truyền chính ImageView vào Glide.with(imgView) — Glide sẽ tự động lan truyền ngược lên tìm lifecycle owner của view; dùng RequestOptions để cấu hình placeholder, error image, crop và caching."
  ]
});
