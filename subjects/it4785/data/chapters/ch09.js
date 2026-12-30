window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[9] = [
  {
    "chapter": 9,
    "topic": "Đa luồng & UI Thread",
    "source": "Ngân hàng IT4785 · Câu 1966 · Đề GK 20201 · Đề 1 · Câu 22",
    "type": "mc",
    "q": "Tác vụ quản lý việc phản hồi các tương tác với người dùng chạy ở thread nào?",
    "opts": [
      "Main thread hay UI thread",
      "Background Thread",
      "Worker thread",
      "AsyncTask Thread"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Đa luồng & UI Thread\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>Main thread hay UI thread</b>. Mọi tác vụ vẽ giao diện và phản hồi tương tác người dùng (chạm, nhấn nút, cuộn) trong Android đều chạy trên <b>Main thread (UI thread)</b>. Worker/Background thread chỉ dùng để xử lý tác vụ nền rồi trả kết quả về cập nhật trên UI thread.",
    "id": "it4785_ch09_003"
  },
  {
    "chapter": 9,
    "topic": "Đa luồng & UI Thread",
    "source": "Ngân hàng IT4785 · Câu 1970",
    "type": "mc",
    "q": "UI thread có bao nhiêu thời gian để thực hiện tác vụ của mình để không bị treo giao diện?",
    "opts": [
      "10 ms",
      "12 ms",
      "16 ms",
      "100 ms"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Đa luồng & UI Thread\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>16 ms</b>. Để duy trì tốc độ hiển thị mượt mà 60 khung hình/giây (60 fps), UI thread chỉ có khoảng <code>1000 / 60 ≈ 16 ms</code> cho mỗi khung hình. Nếu một tác vụ chiếm vượt ngưỡng này liên tục, giao diện sẽ bị rớt khung hình (jank) hoặc đóng băng.",
    "id": "it4785_ch09_004"
  },
  {
    "chapter": 9,
    "topic": "Kết nối Internet & Quyền",
    "source": "Ngân hàng IT4785 · Câu 1977",
    "type": "mc",
    "q": "Quyền nào sau đây cần xin để truy cập GPS?",
    "opts": [
      "&lt;uses-permission android:name=\"android.permission.ACCESS_MOCK_LOCATION\"/&gt;",
      "&lt;uses-permission android:name=\"android.permission.ACCESS_FINE_LOCATION\" /&gt;",
      "&lt;uses-permission android:name=\"android.permission.ACCESS_NETWORK_STATE\" /&gt;",
      "&lt;uses-permission android:name=\"android.permission.ACCESS_GPS_STATE\" /&gt;"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Kết nối Internet & Quyền\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>&lt;uses-permission android:name=\"android.permission.ACCESS_FINE_LOCATION\" /&gt;</b>. Để truy cập tọa độ GPS chính xác, ứng dụng phải khai báo quyền <code>android.permission.ACCESS_FINE_LOCATION</code> trong <code>AndroidManifest.xml</code> (và xin quyền runtime từ Android 6.0+). <code>ACCESS_NETWORK_STATE</code> chỉ kiểm tra trạng thái mạng, còn <code>ACCESS_GPS_STATE</code> không tồn tại.",
    "id": "it4785_ch09_006"
  },
  {
    "chapter": 9,
    "topic": "Kết nối Internet & Quyền",
    "source": "Ngân hàng IT4785 · Câu 15375",
    "type": "mc",
    "q": "Khi ứng dụng cần kết nối Internet thì quyền truy nhập Internet sẽ được khai báo trong file nào?",
    "opts": [
      "File AndroidManifest.xml",
      "File build.gradle",
      "File MainActivity.java",
      "Không cần khai báo quyền truy nhập Internet"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Kết nối Internet & Quyền\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>File AndroidManifest.xml</b>. Mọi quyền hệ thống mà ứng dụng cần — bao gồm <code>android.permission.INTERNET</code> — đều phải khai báo bằng thẻ <code>&lt;uses-permission&gt;</code> trong <code>AndroidManifest.xml</code>. Quyền <code>INTERNET</code> là quyền thường (normal permission) nên hệ thống tự cấp sau khi khai báo mà không hỏi runtime.",
    "id": "it4785_ch09_008"
  },
  {
    "chapter": 9,
    "topic": "Kết nối Internet & Quyền",
    "source": "Ngân hàng IT4785 · Câu 15376",
    "type": "mc",
    "q": "Lớp nào có thể được sử dụng để thực hiện kết nối Internet không theo các giao thức chuẩn?",
    "opts": [
      "Volley",
      "Socket",
      "HttpURLConnection",
      "URL"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Kết nối Internet & Quyền\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>Socket</b>. Lớp <code>Socket</code> cho phép mở kết nối TCP/IP mức thấp để tự thiết kế giao thức truyền nhận riêng không phụ thuộc HTTP. Ngược lại, <code>HttpURLConnection</code>, <code>URL</code> và <code>Volley</code> đều phục vụ giao tiếp theo giao thức web chuẩn HTTP/HTTPS.",
    "id": "it4785_ch09_009"
  },
  {
    "chapter": 9,
    "topic": "Kết nối Internet & Quyền",
    "source": "Ngân hàng IT4785 · Câu 15379",
    "type": "mc",
    "q": "Trong ứng dụng download file, phương thức nào của đối tượng thuộc lớp HttpURLConnection được sử dụng để xác định kích thước của file được tải về?",
    "opts": [
      "getContentLength()",
      "getContentSize()",
      "getFileLength()",
      "getFileSize()"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Kết nối Internet & Quyền\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>getContentLength()</b>. Trong lớp <code>HttpURLConnection</code>, phương thức <code>getContentLength()</code> đọc header <code>Content-Length</code> từ phản hồi HTTP để xác định kích thước tệp (tính theo byte), thường dùng khi tính tiến độ tải về. Ba tên hàm còn lại không tồn tại trong API của <code>HttpURLConnection</code>.",
    "id": "it4785_ch09_011"
  },
  {
    "chapter": 9,
    "topic": "Đa luồng & UI Thread",
    "source": "Ngân hàng IT4785 · Câu 15380",
    "type": "mc",
    "q": "Việc truyền nhận dữ liệu qua Internet có thể được thực hiện trong luồng giao diện (UI thread) không?",
    "opts": [
      "Có",
      "Không"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Đa luồng & UI Thread\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>Không</b>. Từ Android 3.0 trở lên, thực hiện thao tác mạng trực tiếp trên UI thread sẽ bị chặn và ném ngoại lệ <code>NetworkOnMainThreadException</code> vì độ trễ mạng dễ gây treo giao diện (ANR). Mọi yêu cầu mạng phải chạy ở luồng nền, ví dụ qua Kotlin Coroutines với <code>Dispatchers.IO</code> hoặc Retrofit suspend.",
    "id": "it4785_ch09_012"
  },
  {
    "chapter": 9,
    "topic": "Kết nối Internet & Quyền",
    "source": "Ngân hàng IT4785 · Câu 15372",
    "type": "mc",
    "q": "Đối tượng thuộc lớp nào được sử dụng để đọc dữ liệu tải về từ Internet?",
    "opts": [
      "InputStream",
      "OutputStream",
      "UploadStream",
      "DownloadStream"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Kết nối Internet & Quyền\" ở tab Học lý thuyết (Chương 9).",
    "exp": "Đáp án chính xác là: <b>InputStream</b>. <code>InputStream</code> đại diện cho luồng dữ liệu đầu vào dùng để đọc byte dữ liệu tải về từ kết nối mạng (ví dụ <code>connection.inputStream</code>). Ngược lại, <code>OutputStream</code> dùng để ghi/gửi dữ liệu đi; <code>UploadStream</code> và <code>DownloadStream</code> không phải lớp chuẩn của Java/Android.",
    "id": "it4785_ch09_014"
  },
  {
    "chapter": 9,
    "topic": "Kết nối Internet & Quyền",
    "source": "Google Android Quiz · Bài 11: Kết nối Internet",
    "type": "mc",
    "q": "Đâu là 2 yếu tố chính mà Retrofit cần để xây dựng API dịch vụ web?",
    "opts": [
      "URI cơ sở dành cho dịch vụ web và hoạt động truy vấn GET.",
      "URI cơ sở dành cho dịch vụ web và nhà máy chuyển đổi.",
      "Kết nối mạng với dịch vụ web và mã thông báo uỷ quyền.",
      "Nhà máy chuyển đổi và trình phân tích cú pháp nội dung phản hồi."
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"Kết nối Internet & Quyền\" (Chương 9).",
    "exp": "Đáp án chính xác là: <b>URI cơ sở dành cho dịch vụ web và nhà máy chuyển đổi.</b>. Khi cấu hình <code>Retrofit.Builder()</code>, hai thành phần thiết yếu nhất là <code>baseUrl(...)</code> (URI cơ sở của dịch vụ web) và <code>addConverterFactory(...)</code> (nhà máy chuyển đổi dữ liệu thô như Moshi hoặc Kotlinx Serialization sang đối tượng Kotlin). Token ủy quyền chỉ là tùy chọn tùy từng API.",
    "id": "it4785_ch09_015"
  },
  {
    "chapter": 9,
    "topic": "Retrofit, JSON & Coil",
    "source": "Google Android Quiz · Bài 11: Kết nối Internet",
    "type": "mc",
    "q": "Thư viện Moshi dùng để làm gì?",
    "opts": [
      "Để khôi phục dữ liệu của một dịch vụ web.",
      "Để tương tác với Retrofit nhằm đưa ra yêu cầu dịch vụ web.",
      "Để phân tích cú pháp phản hồi JSON qua một dịch vụ web thành các đối tượng dữ liệu Kotlin.",
      "Để đổi tên các đối tượng Kotlin nhằm khớp với khoá trong phản hồi JSON."
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Retrofit, JSON & Coil\" (Chương 9).",
    "exp": "Đáp án chính xác là: <b>Để phân tích cú pháp phản hồi JSON qua một dịch vụ web thành các đối tượng dữ liệu Kotlin.</b>. Moshi là thư viện phân tích và tuần tự hóa JSON (slide IT4785 2026.1 dùng Moshi kết hợp KSP) giúp chuyển đổi phản hồi JSON từ dịch vụ web thành các data class Kotlin và ngược lại. Nhiệm vụ thực hiện yêu cầu HTTP thuộc về Retrofit/OkHttp chứ không phải của Moshi.",
    "id": "it4785_ch09_016"
  },
  {
    "chapter": 9,
    "topic": "Kết nối Internet & Quyền",
    "source": "Google Android Quiz · Bài 11: Kết nối Internet",
    "type": "mc",
    "q": "Bạn có thể làm cách nào để thêm lựa chọn truy vấn vào lệnh gọi dịch vụ web Kiến trúc chuyển trạng thái đại diện (REST) trong Retrofit?",
    "opts": [
      "Thêm truy vấn vào cuối URL yêu cầu.",
      "Thêm một tham số cho truy vấn vào hàm tạo yêu cầu và chú giải tham số đó bằng @Query .",
      "Sử dụng lớp Truy vấn để tạo yêu cầu.",
      "Sử dụng phương thức addQuery() trong trình tạo Retrofit."
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"Kết nối Internet & Quyền\" (Chương 9).",
    "exp": "Đáp án chính xác là: <b>Thêm một tham số cho truy vấn vào hàm tạo yêu cầu và chú giải tham số đó bằng @Query .</b>. Trong Retrofit, gắn chú giải <code>@Query(\"key\")</code> lên tham số hàm trong API interface sẽ tự động thêm cặp <code>?key=value</code> (kèm mã hóa URL) vào yêu cầu REST. Cách này an toàn và dễ bảo trì hơn ghép chuỗi thủ công, còn phương thức <code>addQuery()</code> không tồn tại trên Retrofit builder.",
    "id": "it4785_ch09_019"
  },
  {
    "chapter": 9,
    "topic": "Kotlin Coroutines",
    "source": "Slide Lesson 8 · Compose Unit 5",
    "type": "mc",
    "q": "Trong Kotlin Coroutines, Dispatcher nào được thiết kế tối ưu riêng cho các tác vụ I/O như gọi REST API, đọc/ghi file hoặc truy vấn cơ sở dữ liệu Room?",
    "opts": [
      "Dispatchers.Main",
      "Dispatchers.IO",
      "Dispatchers.Default",
      "Dispatchers.UI"
    ],
    "ans": 1,
    "hint": "Main cho UI, Default cho tính toán nặng CPU, còn I/O cho mạng và ổ đĩa.",
    "exp": "<b>Dispatchers.IO</b> sử dụng thread pool tối ưu cho các tác vụ chờ mạng/đọc ghi đĩa mà không làm nghẽn Main Thread.",
    "id": "it4785_ch09_020"
  },
  {
    "chapter": 9,
    "topic": "Kotlin Coroutines",
    "source": "Slide Lesson 8 · Compose Unit 5",
    "type": "mc",
    "q": "Sự khác biệt chính giữa coroutine builder launch và async trong Kotlin là gì?",
    "opts": [
      "launch trả về Job (không trả kết quả); async trả về Deferred&lt;T&gt; và lấy kết quả bằng await().",
      "launch luôn chạy trên Dispatchers.IO còn async luôn chạy trên Dispatchers.Main.",
      "async không thể chạy trong viewModelScope.",
      "launch bắt buộc phải có từ khóa suspend ở hàm gọi, còn async thì không."
    ],
    "ans": 0,
    "hint": "Một cái dùng cho tác vụ fire-and-forget, một cái dùng khi cần giá trị trả về.",
    "exp": "<b>launch</b> trả về <code>Job</code> (chạy lệnh không cần giá trị trả về); <b>async</b> trả về <code>Deferred&lt;T&gt;</code> cho phép gọi <code>await()</code> để nhận kết quả.",
    "id": "it4785_ch09_021"
  },
  {
    "chapter": 9,
    "topic": "Kotlin Coroutines",
    "source": "Slide Lesson 8 · Compose Unit 5",
    "type": "mc",
    "q": "Lợi ích lớn nhất khi gọi API mạng bên trong viewModelScope.launch { ... } là gì?",
    "opts": [
      "Coroutine tự động bị hủy khi ViewModel bị dọn dẹp (onCleared()), tránh rò rỉ bộ nhớ.",
      "Tự động cấp quyền INTERNET mà không cần AndroidManifest.xml.",
      "Tự động chuyển đổi JSON sang SQLite table.",
      "Ép mọi đoạn mã bên trong chạy đồng bộ trên Main Thread."
    ],
    "ans": 0,
    "hint": "Đây là nguyên lý Structured Concurrency gắn với vòng đời ViewModel.",
    "exp": "<b>viewModelScope</b> tự động hủy toàn bộ coroutine đang chạy khi <code>ViewModel.onCleared()</code> được gọi, ngăn rò rỉ tài nguyên (memory leak).",
    "id": "it4785_ch09_022"
  },
  {
    "chapter": 9,
    "topic": "Retrofit, JSON & Coil",
    "source": "Slide Lesson 8 · Compose Unit 5",
    "type": "ms",
    "q": "Chọn TẤT CẢ các thư viện chuẩn thường được giảng dạy cùng nhau ở Unit 5 (Compose) để gọi REST API, giải mã JSON và tải ảnh bất đồng bộ:",
    "opts": [
      "Retrofit",
      "Moshi / Kotlinx Serialization",
      "Coil (AsyncImage)",
      "RoomDAO"
    ],
    "ans": [
      0,
      1,
      2
    ],
    "hint": "Room dùng cho cơ sở dữ liệu cục bộ, không phải tải dữ liệu mạng.",
    "exp": "Bộ ba kết nối mạng trong Android hiện đại (Unit 5): <b>Retrofit</b> (HTTP client), <b>Moshi (slide HUST 2026.1 dùng Moshi + KSP; codelab Google dùng Kotlinx Serialization)</b> (parse JSON → Kotlin objects), và <b>Coil</b> (tải &amp; cache ảnh bằng <code>AsyncImage</code>).",
    "id": "it4785_ch09_023"
  }
];
