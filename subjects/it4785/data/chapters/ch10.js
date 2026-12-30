window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[10] = [
  {
    "chapter": 10,
    "topic": "SQLite & Lưu trữ dữ liệu",
    "source": "Ngân hàng IT4785 · Câu 1916",
    "type": "mc",
    "q": "Built-in database trong Android là?",
    "opts": [
      "Oracle",
      "MySQL",
      "DB2",
      "SQLite"
    ],
    "ans": 3,
    "hint": "Ôn lại mục \"SQLite & Lưu trữ dữ liệu\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>SQLite</b>. <b>SQLite</b> là hệ quản trị cơ sở dữ liệu quan hệ gọn nhẹ dạng nhúng (embedded) được tích hợp sẵn trong Android, không cần máy chủ riêng. Oracle, MySQL và DB2 đều là các hệ quản trị client-server không tích hợp sẵn trong hệ điều hành Android.",
    "id": "it4785_ch10_001"
  },
  {
    "chapter": 10,
    "topic": "SQLite & Lưu trữ dữ liệu",
    "source": "Ngân hàng IT4785 · Câu 1917",
    "type": "mc",
    "q": "Các dữ liệu lâu dài (persistent data) không thể được lưu bằng cách nào trong Android?",
    "opts": [
      "Shared Preferences",
      "Internal/External storage",
      "SQLite",
      "Network servers.",
      "Lưu trữ trong đối tượng shared data"
    ],
    "ans": 4,
    "hint": "Ôn lại mục \"SQLite & Lưu trữ dữ liệu\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Lưu trữ trong đối tượng shared data</b>. Shared Preferences/DataStore, bộ nhớ file (Internal/External), SQLite/Room và máy chủ mạng đều lưu dữ liệu bền vững qua các lần đóng ứng dụng. Ngược lại, một đối tượng dữ liệu dùng chung trong RAM sẽ mất sạch khi tiến trình ứng dụng bị tắt nên không phải persistent data.",
    "id": "it4785_ch10_002"
  },
  {
    "chapter": 10,
    "topic": "Room Database",
    "source": "Ngân hàng IT4785 · Câu 1930",
    "type": "mc",
    "q": "Lợi ích của việc sử dụng Room database?",
    "opts": [
      "Tự động cập nhật UI khi room database thay đổi.",
      "Giúp app của bạn không bị mất dữ liệu khi app bị crash",
      "Giúp quản lý nhiều trình backends",
      "Sử dụng mô hình DAO, cung cấp cơ chế cho phép ánh xạ các phương thức Java với các câu truy vấn database."
    ],
    "ans": 3,
    "hint": "Ôn lại mục \"Room Database\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Sử dụng mô hình DAO, cung cấp cơ chế cho phép ánh xạ các phương thức Java với các câu truy vấn database.</b>. Một lợi ích cốt lõi của <b>Room</b> là mô hình <code>DAO</code> (Data Access Object), cho phép ánh xạ trực tiếp các phương thức Java/Kotlin (có kiểm tra cú pháp SQL lúc biên dịch) sang các câu truy vấn SQLite và giảm đáng kể mã lặp so với Cursor thuần. Room không quản lý nhiều backend mạng hay tự chữa crash.",
    "id": "it4785_ch10_003"
  },
  {
    "chapter": 10,
    "topic": "Room Database",
    "source": "Ngân hàng IT4785 · Câu 1963",
    "type": "mc",
    "q": "Phát biểu nào sau đây về RoomDatabase là đúng?",
    "opts": [
      "RoomDatabase sẽ tự tạo các bảng cơ sở dữ liệu và quản lý cơ sở dữ liệu (người lập trình không cần kết nối, đóng, mở database nữa)",
      "Là phiên bản trước của DatabaseOpenHelper",
      "Trong RoomDatabase cần viết các câu lệnh SQL để tạo các bảng trong cơ sở dữ liệu"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Room Database\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>RoomDatabase sẽ tự tạo các bảng cơ sở dữ liệu và quản lý cơ sở dữ liệu (người lập trình không cần kết nối, đóng, mở database nữa)</b>. Từ các annotation <code>@Entity</code>, <code>@Dao</code> và <code>@Database</code>, <code>RoomDatabase</code> tự động sinh mã tạo bảng và quản lý vòng đời kết nối SQLite, giúp lập trình viên không phải tự mở/đóng kết nối thủ công như với <code>SQLiteOpenHelper</code>. Room là lớp trừu tượng hiện đại thay thế cho <code>SQLiteOpenHelper</code> chứ không phải bản cũ hơn.",
    "id": "it4785_ch10_004"
  },
  {
    "chapter": 10,
    "topic": "SQLite & Lưu trữ dữ liệu",
    "source": "Ngân hàng IT4785 · Câu 15354",
    "type": "mc",
    "q": "Các bảng dữ liệu SQLite của ứng dụng có thể được lưu trữ như thế nào?",
    "opts": [
      "Có thể lưu trữ vào file ở thư mục cài đặt của ứng dụng hoặc thư mục dùng chung",
      "Chỉ có thể lưu trữ vào file ở thư mục cài đặt của ứng dụng",
      "Chỉ có thể lưu trữ vào file ở thư mục dùng chung giữa các ứng dụng",
      "Thư viện SQLite không lưu trữ dữ liệu vào file"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"SQLite & Lưu trữ dữ liệu\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Có thể lưu trữ vào file ở thư mục cài đặt của ứng dụng hoặc thư mục dùng chung</b>. Mặc định, Room và <code>SQLiteOpenHelper</code> lưu file CSDL trong thư mục nội bộ riêng tư của ứng dụng để đảm bảo an toàn. Tuy nhiên ở API thấp hơn (như <code>openOrCreateDatabase</code>), SQLite vẫn hỗ trợ mở file tại thư mục dùng chung khi có đường dẫn và quyền phù hợp (dù bị hạn chế bởi Scoped Storage trên Android mới).",
    "id": "it4785_ch10_006"
  },
  {
    "chapter": 10,
    "topic": "SQLite & Lưu trữ dữ liệu",
    "source": "Ngân hàng IT4785 · Câu 15357",
    "type": "mc",
    "q": "Phát biểu nào sau đây về thư viện SQLite trên Android là sai?",
    "opts": [
      "Cần phải kết nối đến server",
      "Cần phải khai báo file lưu trữ dữ liệu",
      "Dữ liệu có thể truy nhập bởi các ứng dụng khác",
      "Không cần phải khai báo thêm thư viện trong file gradle"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"SQLite & Lưu trữ dữ liệu\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Cần phải kết nối đến server</b>. SQLite là cơ sở dữ liệu nhúng (serverless) lưu trực tiếp trong file cục bộ nên không cần kết nối đến máy chủ database qua mạng. Ngoài ra, vì được tích hợp sẵn trong Android nên sử dụng API SQLite nền không bắt buộc khai báo thêm thư viện trong Gradle.",
    "id": "it4785_ch10_009"
  },
  {
    "chapter": 10,
    "topic": "SQLite & Lưu trữ dữ liệu",
    "source": "Ngân hàng IT4785 · Câu 15358",
    "type": "mc",
    "q": "Thư viện của hệ quản trị cơ sở dữ liệu nào được tích hợp sẵn trong Android?",
    "opts": [
      "Oracle",
      "MySQL",
      "DB2",
      "SQLite",
      "SQL Server"
    ],
    "ans": 3,
    "hint": "Ôn lại mục \"SQLite & Lưu trữ dữ liệu\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>SQLite</b>. Android tích hợp sẵn thư viện <b>SQLite</b> để ứng dụng có thể lưu trữ dữ liệu có cấu trúc cục bộ mà không phải nhúng thêm engine CSDL nặng. Oracle, MySQL, DB2 và SQL Server đều không được tích hợp sẵn trong hệ điều hành Android.",
    "id": "it4785_ch10_010"
  },
  {
    "chapter": 10,
    "topic": "Room Database",
    "source": "Ngân hàng IT4785 · Câu 15359",
    "type": "mc",
    "q": "Thư viện Room của Android cung cấp cách thức truy cập thao tác với dữ liệu từ hệ quản trị cơ sở dữ liệu nào?",
    "opts": [
      "SQLite",
      "SQL Server",
      "MySQL",
      "MariaDB"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Room Database\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>SQLite</b>. <b>Room</b> là thư viện thuộc Android Jetpack đóng vai trò lớp trừu tượng (abstraction layer) xây dựng trực tiếp trên <b>SQLite</b>, mang lại kiểm tra biên dịch, hỗ trợ Coroutines và Flow. Room không dùng để kết nối trực tiếp tới SQL Server, MySQL hay MariaDB.",
    "id": "it4785_ch10_011"
  },
  {
    "chapter": 10,
    "topic": "SQLite & Lưu trữ dữ liệu",
    "source": "Ngân hàng IT4785 · Câu 15360",
    "type": "mc",
    "q": "Các dữ liệu của ứng dụng yêu cầu tính bảo mật, riêng tư thì không nên lưu theo cách nào?",
    "opts": [
      "Shared Preferences",
      "External Storage",
      "Nhúng vào tài nguyên của ứng dụng",
      "Internal Storage"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"SQLite & Lưu trữ dữ liệu\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>External Storage</b>. Dữ liệu lưu trên <b>External Storage</b> (bộ nhớ dùng chung) có thể bị người dùng hoặc các ứng dụng khác có quyền truy cập đọc và chỉnh sửa, nên không phù hợp cho thông tin bảo mật hay riêng tư. Dữ liệu nhạy cảm nên đặt trong Internal Storage (hoặc mã hóa kết hợp Android Keystore/DataStore).",
    "id": "it4785_ch10_012"
  },
  {
    "chapter": 10,
    "topic": "SQLite & Lưu trữ dữ liệu",
    "source": "Ngân hàng IT4785 · Câu 15363",
    "type": "mc",
    "q": "Muốn lưu trữ dữ liệu lâu dài, không bị xóa kể cả khi ứng dụng bị gỡ khỏi thiết bị, thì cần chọn phương án lưu trữ nào?",
    "opts": [
      "External Storage",
      "Shared Preferences",
      "Internal Storage"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"SQLite & Lưu trữ dữ liệu\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>External Storage</b>. Dữ liệu trong Internal Storage và Shared Preferences/DataStore thuộc vùng sandbox riêng của ứng dụng nên sẽ bị xóa sạch khi người dùng gỡ app. Chỉ dữ liệu lưu trong vùng <b>External Storage</b> dùng chung (như MediaStore hoặc thư mục công cộng) mới còn lại sau khi gỡ cài đặt.",
    "id": "it4785_ch10_013"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Ngân hàng IT4785 · Câu 15365",
    "type": "mc",
    "q": "Phương thức openFileInput() được sử dụng với mục đích gì?",
    "opts": [
      "Mở file trong thư mục cài đặt của ứng dụng để đọc",
      "Mở file trong thư mục cài đặt của ứng dụng để ghi",
      "Mở file trong thư mục dùng chung giữa các ứng dụng để đọc",
      "Mở file trong thư mục dùng chung giữa các ứng dụng để ghi"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Lưu trữ File (Internal/External)\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Mở file trong thư mục cài đặt của ứng dụng để đọc</b>. Phương thức <code>openFileInput(name)</code> của <code>Context</code> mở một file riêng tư trong thư mục cài đặt nội bộ (internal storage) của ứng dụng để <b>đọc</b> dữ liệu (trả về <code>FileInputStream</code>). Để ghi file nội bộ ta dùng <code>openFileOutput()</code>, không dùng cho thư mục dùng chung.",
    "id": "it4785_ch10_015"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Ngân hàng IT4785 · Câu 15366",
    "type": "mc",
    "q": "Việc truy nhập file nào cần yêu cầu cấp quyền từ người dùng?",
    "opts": [
      "Truy nhập file từ bộ nhớ dùng chung giữa các ứng dụng",
      "Truy nhập file trong thư mục cài đặt của ứng dụng",
      "Truy nhập file được lưu trong thư mục res của ứng dụng",
      "Truy nhập file được lưu trong thư mục assets của ứng dụng"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Lưu trữ File (Internal/External)\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Truy nhập file từ bộ nhớ dùng chung giữa các ứng dụng</b>. File nằm trong thư mục nội bộ, <code>res</code> và <code>assets</code> đều thuộc riêng sandbox của ứng dụng nên không cần xin quyền người dùng. Riêng truy cập file từ bộ nhớ dùng chung giữa các ứng dụng (shared/external storage) ảnh hưởng quyền riêng tư nên cần cấp quyền từ người dùng.",
    "id": "it4785_ch10_016"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Ngân hàng IT4785 · Câu 15367",
    "type": "mc",
    "q": "Việc truy nhập file ở bộ nhớ ngoài cần cấp quyền từ người dùng bắt đầu từ phiên bản Android nào?",
    "opts": [
      "Android 5.0",
      "Android 6.0",
      "Android 7.0",
      "Android 8.0"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Lưu trữ File (Internal/External)\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Android 6.0</b>. Kể từ <b>Android 6.0 (Marshmallow, API 23)</b>, Google áp dụng cơ chế runtime permissions cho các quyền nguy hiểm như truy cập bộ nhớ ngoài, buộc ứng dụng phải xin phép người dùng lúc chạy thay vì chỉ khai báo và cấp tự động khi cài đặt.",
    "id": "it4785_ch10_017"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Ngân hàng IT4785 · Câu 15362",
    "type": "mc",
    "q": "Đối tượng thuộc lớp nào được sử dụng để ghi dữ liệu vào file?",
    "opts": [
      "InputStream",
      "OutputStream",
      "ReadStream",
      "WriteStream"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Lưu trữ File (Internal/External)\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>OutputStream</b>. <code>OutputStream</code> (như <code>FileOutputStream</code>) là lớp luồng dữ liệu đầu ra dùng để <b>ghi</b> các byte vào file hoặc đích lưu trữ khác. Ngược lại, <code>InputStream</code> dùng để đọc; <code>ReadStream</code> và <code>WriteStream</code> không phải lớp chuẩn trong Java/Android.",
    "id": "it4785_ch10_018"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Ngân hàng IT4785 · Câu 15361",
    "type": "mc",
    "q": "Đối tượng thuộc lớp nào được sử dụng để đọc dữ liệu từ file?",
    "opts": [
      "InputStream",
      "OutputStream",
      "ReadStream",
      "WriteStream"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Lưu trữ File (Internal/External)\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>InputStream</b>. <code>InputStream</code> (như <code>FileInputStream</code>) là lớp luồng dữ liệu đầu vào dùng để <b>đọc</b> các byte từ file. Ngược lại, <code>OutputStream</code> dùng để ghi dữ liệu ra file; <code>ReadStream</code> và <code>WriteStream</code> không tồn tại trong thư viện chuẩn.",
    "id": "it4785_ch10_019"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Google Android Quiz · Bài 12: Mẫu kho lưu trữ và WorkManager",
    "type": "mc",
    "q": "Thành phần nào trong Bộ thành phần cấu trúc Android chịu trách nhiệm duy trì cập nhật dữ liệu trong bộ nhớ đệm khi không có kết nối mạng và nhận dữ liệu qua mạng?",
    "opts": [
      "ViewModel",
      "LiveData",
      "Kho lưu trữ",
      "Hoạt động"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Lưu trữ File (Internal/External)\" (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Kho lưu trữ</b>. Theo kiến trúc Android khuyến nghị, <b>Kho lưu trữ (Repository)</b> làm trung gian kết nối nguồn dữ liệu từ xa (network) và bộ nhớ đệm cục bộ (cache/Room), giúp đồng bộ dữ liệu ngoại tuyến và cung cấp nguồn dữ liệu nhất quán cho <code>ViewModel</code>. Activity và <code>ViewModel</code> không nên trực tiếp quản lý chiến lược cache.",
    "id": "it4785_ch10_020"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Google Android Quiz · Bài 12: Mẫu kho lưu trữ và WorkManager",
    "type": "mc",
    "q": "Nếu cần lưu vào bộ nhớ đệm khi không có kết nối mạng, đâu là cách tốt nhất để lưu dữ liệu có cấu trúc vào hệ thống tệp của thiết bị?",
    "opts": [
      "Room",
      "Tệp",
      "Lựa chọn ưu tiên dùng chung",
      "Lưu vào bộ nhớ đệm trong Retrofit"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Lưu trữ File (Internal/External)\" (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Room</b>. <b>Room</b> được thiết kế tối ưu để lưu trữ dữ liệu có cấu trúc dạng bảng bền vững, hỗ trợ caching ngoại tuyến và tự phát cập nhật qua <code>Flow</code>. Shared Preferences/DataStore chỉ hợp với dữ liệu khóa - giá trị nhỏ, còn Retrofit cache không phù hợp làm CSDL có cấu trúc.",
    "id": "it4785_ch10_021"
  },
  {
    "chapter": 10,
    "topic": "Lưu trữ File (Internal/External)",
    "source": "Google Android Quiz · Bài 12: Mẫu kho lưu trữ và WorkManager",
    "type": "mc",
    "q": "Khi triển khai quá trình lưu vào bộ nhớ đệm nếu không có kết nối mạng, chiến lược nào sau đây là ví dụ phù hợp với khái niệm tách biệt vấn đề?",
    "opts": [
      "Tạo từng lớp riêng để đại diện cho đối tượng mạng, đối tượng miền và đối tượng cơ sở dữ liệu.",
      "Tạo một lớp đại diện cho cả đối tượng mạng, đối tượng miền và đối tượng cơ sở dữ liệu.",
      "Tạo một lớp đại diện cho đối tượng mạng và đối tượng miền, đồng thời tạo một lớp khác để đại diện cho đối tượng cơ sở dữ liệu.",
      "Tạo một lớp đại diện cho đối tượng mạng, đồng thời tạo một lớp khác để đại diện cho đối tượng cơ sở dữ liệu và đối tượng miền."
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Lưu trữ File (Internal/External)\" (Chương 10).",
    "exp": "Đáp án chính xác là: <b>Tạo từng lớp riêng để đại diện cho đối tượng mạng, đối tượng miền và đối tượng cơ sở dữ liệu.</b>. Tách riêng ba lớp đại diện cho network object (giải mã JSON), domain object (nghiệp vụ/UI) và database object (<code>@Entity</code> của Room) thể hiện nguyên tắc tách biệt vấn đề (separation of concerns). Nhờ vậy thay đổi API mạng hay schema CSDL không làm xáo trộn lẫn nhau hoặc ảnh hưởng trực tiếp đến tầng UI.",
    "id": "it4785_ch10_023"
  },
  {
    "chapter": 10,
    "topic": "WorkManager & Tác vụ nền",
    "source": "Google Android Quiz · Bài 12: Mẫu kho lưu trữ và WorkManager",
    "type": "mc",
    "q": "Đâu là cách triển khai cụ thể của lớp WorkRequest ?",
    "opts": [
      "OneTimeWorkPeriodicRequest",
      "OneTimeWorkRequest và PeriodicWorkRequest",
      "OneTimeWorkRequest và RecurringWorkRequest",
      "OneTimeOffWorkRequest và RecurringWorkRequest"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"WorkManager & Tác vụ nền\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>OneTimeWorkRequest và PeriodicWorkRequest</b>. Lớp trừu tượng <code>WorkRequest</code> trong <code>WorkManager</code> có hai lớp con cụ thể là <code>OneTimeWorkRequest</code> (chạy một lần) và <code>PeriodicWorkRequest</code> (chạy định kỳ tối thiểu mỗi 15 phút). <code>RecurringWorkRequest</code> và <code>OneTimeOffWorkRequest</code> không tồn tại trong API WorkManager.",
    "id": "it4785_ch10_024"
  },
  {
    "chapter": 10,
    "topic": "WorkManager & Tác vụ nền",
    "source": "Google Android Quiz · Bài 12: Mẫu kho lưu trữ và WorkManager",
    "type": "mc",
    "q": "Bạn sử dụng API nào để thêm các điều kiện ràng buộc vào WorkRequest ?",
    "opts": [
      "setConstraints()",
      "addConstraints()",
      "setConstraint()",
      "addConstraintsToWorkRequest()"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"WorkManager & Tác vụ nền\" ở tab Học lý thuyết (Chương 10).",
    "exp": "Đáp án chính xác là: <b>setConstraints()</b>. Trên <code>WorkRequest.Builder</code>, phương thức <code>setConstraints(constraints)</code> gắn các điều kiện ràng buộc (như chỉ chạy khi có Wi-Fi, đang sạc pin hoặc đủ dung lượng) trước khi <code>WorkManager</code> thực thi tác vụ nền. Các hàm <code>addConstraints()</code>, <code>setConstraint()</code> và <code>addConstraintsToWorkRequest()</code> không tồn tại.",
    "id": "it4785_ch10_025"
  },
  {
    "chapter": 10,
    "topic": "Room Database",
    "source": "Slide Lesson 9 · Compose Unit 6",
    "type": "ms",
    "q": "Chọn TẤT CẢ 3 annotation thành phần bắt buộc để xây dựng một cơ sở dữ liệu bằng thư viện Room:",
    "opts": [
      "@Entity",
      "@Dao",
      "@Database",
      "@Composable"
    ],
    "ans": [
      0,
      1,
      2
    ],
    "hint": "Lần lượt đại diện cho bảng dữ liệu, giao diện truy vấn và lớp CSDL trừu tượng.",
    "exp": "Room gồm 3 thành phần cốt lõi: <b>@Entity</b> (bảng), <b>@Dao</b> (Data Access Object chứa <code>@Insert/@Query/@Update/@Delete</code>), và <b>@Database</b> (lớp kế thừa <code>RoomDatabase</code>).",
    "id": "it4785_ch10_026"
  },
  {
    "chapter": 10,
    "topic": "Room Database",
    "source": "Slide Lesson 9 · Compose Unit 6",
    "type": "mc",
    "q": "Trong @Dao của Room, vì sao hàm truy vấn trả về Flow&lt;List&lt;Item&gt;&gt; (thay vì List&lt;Item&gt;) thường KHÔNG cần từ khóa suspend?",
    "opts": [
      "Vì Room tự động chạy truy vấn Flow bất đồng bộ và phát (emit) dữ liệu mới mỗi khi bảng thay đổi.",
      "Vì Flow luôn chạy trên Main Thread.",
      "Vì Room không hỗ trợ Coroutines.",
      "Vì Flow chỉ đọc được 1 bản ghi duy nhất."
    ],
    "ans": 0,
    "hint": "Flow là luồng dữ liệu bất đồng bộ (cold asynchronous stream).",
    "exp": "Khi hàm <code>@Query</code> trả về <code>Flow&lt;T&gt;</code>, Room tự thực thi truy vấn ở background thread và tự động cập nhật UI mỗi khi bảng dữ liệu thay đổi.",
    "id": "it4785_ch10_027"
  },
  {
    "chapter": 10,
    "topic": "SharedPreferences & DataStore",
    "source": "Slide Lesson 9 · Compose Unit 6",
    "type": "mc",
    "q": "Trong Android hiện đại (Unit 6), giải pháp nào được Google khuyến nghị thay thế cho SharedPreferences để lưu dữ liệu nhỏ dạng key-value an toàn với Coroutines và Flow?",
    "opts": [
      "Room SQLite",
      "Preferences DataStore",
      "AsyncTask Preferences",
      "Intent Bundle"
    ],
    "ans": 1,
    "hint": "Có 2 phiên bản: Preferences DataStore (key-value) và Proto DataStore (typed objects).",
    "exp": "<b>Jetpack DataStore</b> (Preferences DataStore / Proto DataStore) lưu dữ liệu bất đồng bộ bằng Coroutines &amp; Flow, tránh chặn Main Thread và tránh lỗi nhất quán của <code>SharedPreferences</code>.",
    "id": "it4785_ch10_028"
  },
  {
    "chapter": 10,
    "topic": "WorkManager & Tác vụ nền",
    "source": "Slide Lesson 9 & Google Quiz",
    "type": "mc",
    "q": "WorkManager phù hợp nhất cho loại tác vụ nền nào sau đây?",
    "opts": [
      "Tác vụ có thể trì hoãn (deferrable) và đảm bảo chắc chắn sẽ chạy ngay cả khi thoát app hoặc khởi động lại thiết bị (VD: đồng bộ log, tải dữ liệu định kỳ).",
      "Cập nhật giao diện animation 60fps trên màn hình.",
      "Xử lý sự kiện nhấn nút Button ngay lập tức.",
      "Thay thế hoàn toàn ViewModel để lưu trạng thái UI."
    ],
    "ans": 0,
    "hint": "WorkManager hỗ trợ ràng buộc như chỉ chạy khi có Wi-Fi hoặc đang sạc pin.",
    "exp": "<b>WorkManager</b> là thư viện chuẩn cho các tác vụ nền <b>có thể trì hoãn nhưng cần đảm bảo thực thi</b> (deferrable, guaranteed work), hỗ trợ Constraints (mạng, pin, dung lượng).",
    "id": "it4785_ch10_029"
  }
];
