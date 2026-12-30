window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[6] = [
  {
    "chapter": 6,
    "topic": "Navigation & Back Stack",
    "source": "Ngân hàng IT4785 · Câu 1925",
    "type": "mc",
    "q": "Khái niệm descendant navigation là gì?",
    "opts": [
      "Điều hướng từ màn hình con sang màn hình cha",
      "Điều hướng từ màn hình cha sang màn hình con",
      "Điều hướng giữa các màn hình ngang cấp nhau"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Navigation & Back Stack\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Điều hướng từ màn hình cha sang màn hình con</b>. Descendant navigation là điều hướng đi xuống trong cây phân cấp màn hình (từ màn hình cha sang màn hình con, ví dụ từ danh sách vào trang chi tiết). Ngược lại, đi từ con về cha là ancestral/up navigation, còn giữa các màn hình ngang cấp là lateral navigation.",
    "id": "it4785_ch06_001"
  },
  {
    "chapter": 6,
    "topic": "Điều hướng & Activity",
    "source": "Ngân hàng IT4785 · Câu 1931",
    "type": "mc",
    "q": "Lớp nào sau đây cho phép hiển thị thông tin trong một thời gian ngắn sau đó sẽ biến mất?",
    "opts": [
      "Toast class",
      "Log class",
      "Maketest class",
      "MessageBox class"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Navigation Compose & Adaptive Layout\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Toast class</b>. <code>Toast</code> hiển thị một thông báo ngắn nổi trên màn hình rồi tự biến mất sau <code>LENGTH_SHORT</code> hoặc <code>LENGTH_LONG</code> mà không chặn thao tác người dùng. <code>Log</code> chỉ ghi thông tin gỡ lỗi ra Logcat, còn <code>Maketest</code> và <code>MessageBox</code> không phải lớp chuẩn của Android.",
    "id": "it4785_ch06_003"
  },
  {
    "chapter": 6,
    "topic": "Điều hướng & Activity",
    "source": "Ngân hàng IT4785 · Câu 1922",
    "type": "mc",
    "q": "Để thiết lập quan hệ cha - con giữa 2 Activities ta khai báo ở đâu?",
    "opts": [
      "Trong file java tương ứng với Activity đó",
      "Trong file AndroidManifest.xml",
      "Thiết lập trong file layout chính",
      "Đặt tên activity cha là MainActivity, activity con là SubActivity"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Navigation Compose & Adaptive Layout\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Trong file AndroidManifest.xml</b>. Quan hệ cha - con giữa hai <code>Activity</code> được khai báo trong <code>AndroidManifest.xml</code> bằng thuộc tính <code>android:parentActivityName</code> để hệ thống xác định đích đến khi nhấn nút Up. Việc đặt tên lớp hay sửa file layout không tự thiết lập quan hệ điều hướng này.",
    "id": "it4785_ch06_006"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Ngân hàng IT4785 · Câu 1945",
    "type": "mc",
    "q": "Bạn sử dụng Intent action nào để mở trang web?",
    "opts": [
      "Intent.ACTION_ACCESS_INTERNET",
      "Intent.ACTION_MAIN",
      "Intent.ACTION_VIEW",
      "Intent.ACTION_GET_CONTENT"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Intent (Explicit & Implicit)\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Intent.ACTION_VIEW</b>. <code>Intent.ACTION_VIEW</code> kết hợp với một <code>Uri</code> dạng <code>http://</code> hoặc <code>https://</code> cho phép Android tìm và mở trình duyệt (hoặc ứng dụng phù hợp) để hiển thị trang web. <code>ACTION_MAIN</code> dùng đánh dấu điểm khởi chạy app, còn <code>ACTION_GET_CONTENT</code> dùng để chọn nội dung.",
    "id": "it4785_ch06_007"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Ngân hàng IT4785 · Câu 1956 · Đề GK 20201 · Đề 1 · Câu 15 · Đề GK 20231 · #865fie",
    "type": "mc",
    "q": "Mô tả nào sau đây là sai về implicit intent?",
    "opts": [
      "Android runtime giữ danh sách các app đã đăng ký chạy implicit intent",
      "Android runtime sẽ nhận các yêu cầu và tìm intent khớp với yêu cầu",
      "Để gọi được implicit intent cần biết class name của intent đích",
      "Android runtime sẽ cho phép chọn các ứng dụng phù hợp để thực hiện (nếu có nhiều hơn 1 ứng dụng phù hợp yêu cầu)"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Intent (Explicit & Implicit)\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Để gọi được implicit intent cần biết class name của intent đích</b>. Chỉ <b>explicit intent</b> mới cần chỉ định rõ class name đích; ngược lại, <b>implicit intent</b> chỉ mô tả action và dữ liệu để Android runtime tự tìm ứng dụng khớp với <code>intent-filter</code>. Nếu có nhiều ứng dụng phù hợp, hệ thống sẽ cho người dùng chọn.",
    "id": "it4785_ch06_008"
  },
  {
    "chapter": 6,
    "topic": "Điều hướng & Tương tác UI (Compose)",
    "source": "Ngân hàng IT4785 · Câu 1958",
    "type": "mc",
    "q": "Nếu ứng dụng của bạn có nhiều menu chức năng, tuy nhiên các menu chức năng không quá thường xuyên cần truy cập thì kiểu thiết kế giao diện nào sau đây sẽ phù hợp nhất?",
    "opts": [
      "Navigation Drawer",
      "Tab layout",
      "Layout có nhiều các nút bấm, mỗi nút bấm là một chức năng",
      "Layout dạng có action bar"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Navigation Compose & Adaptive Layout\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Navigation Drawer</b>. <code>Navigation Drawer</code> ẩn gọn nhiều mục chức năng thứ cấp trong ngăn kéo trượt từ cạnh màn hình, giữ cho giao diện chính thoáng khi các mục đó ít được truy cập. Tab layout hoặc dãy nút bấm phù hợp hơn với số ít mục điều hướng chính thường xuyên dùng.",
    "id": "it4785_ch06_009"
  },
  {
    "chapter": 6,
    "topic": "Điều hướng & Activity",
    "source": "Ngân hàng IT4785 · Câu 1960",
    "type": "mc",
    "q": "Phát biểu nào sau đây là đúng về nút Back của thiết bị Android?",
    "opts": [
      "Khi người dùng ấn nút Back thì chỉ có thể quay lại được các activity trong ứng dụng của mình.",
      "Hệ điều hành Android sẽ quản lý các ứng dụng trong back stack và xử lý khi người dùng nhấn vào nút Back.",
      "Không thể viết chồng sự kiện xử lý cho nút Back.",
      "Tất cả các ứng dụng đều phải viết chồng sự kiện cho nút Back, hàm onBackPressed()."
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Navigation Compose & Adaptive Layout\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Hệ điều hành Android sẽ quản lý các ứng dụng trong back stack và xử lý khi người dùng nhấn vào nút Back.</b>. Hệ điều hành Android duy trì <b>back stack</b> để lưu thứ tự các màn hình và mặc định pop màn hình trên cùng khi người dùng nhấn Back (kể cả quay về ứng dụng trước). Lập trình viên vẫn có thể tùy biến sự kiện Back khi cần (ví dụ bằng <code>OnBackPressedDispatcher</code> thay vì <code>onBackPressed()</code> cũ).",
    "id": "it4785_ch06_010"
  },
  {
    "chapter": 6,
    "topic": "Điều hướng & Activity",
    "source": "Ngân hàng IT4785 · Câu 1968",
    "type": "mc",
    "q": "Trong khi viết chồng hàm onRestoreInstanceState (Bundle mySavedState), tại sao tham số mySavedState lại có kiểu dữ liệu là Bundle mà không phải kiểu dữ liệu nguyên thủy như string, hay int?",
    "opts": [
      "Android không hỗ trợ các kiểu dữ liệu nguyên thủy trong các hàm override",
      "Kiểu dữ liệu Bundle cho phép đóng gói nhiều kiểu dữ liệu khác nhau để truyền vào hàm",
      "Các kiểu dữ liệu nguyên thủy không hỗ trợ kiểm tra null nên không được sử dụng"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Navigation Compose & Adaptive Layout\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Kiểu dữ liệu Bundle cho phép đóng gói nhiều kiểu dữ liệu khác nhau để truyền vào hàm</b>. <code>Bundle</code> là cấu trúc đóng gói dạng khóa - giá trị chứa được nhiều kiểu dữ liệu khác nhau (<code>Int</code>, <code>String</code>, <code>Parcelable</code>, mảng...), phù hợp truyền toàn bộ trạng thái Activity vào <code>onRestoreInstanceState()</code>. Một kiểu nguyên thủy đơn lẻ không đủ biểu diễn nhiều trường trạng thái UI.",
    "id": "it4785_ch06_012"
  },
  {
    "chapter": 6,
    "topic": "Dialog, Toast & Notification",
    "source": "Ngân hàng IT4785 · Câu 1972",
    "type": "mc",
    "q": "Cả Toast và Logcat đều có thể sử dụng với mục đích là để gỡ rối chương trình, phát biểu nào sau đây là sai?",
    "opts": [
      "Toast hiển thị trên màn hình thiết bị, Logcat hiển thị trên màn hình máy phát triển",
      "Logcat chỉ hiển thị các thông tin debug do lập trình viên chủ động xuất ra",
      "Logcat sẽ không hiển thị được nếu không có kênh kết nối giữa máy PC và thiết bị",
      "Toast có thể được sử dụng để hiển thị một số hướng dẫn cho người dùng trên thiết bị."
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Dialog, Toast & Notification\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Logcat chỉ hiển thị các thông tin debug do lập trình viên chủ động xuất ra</b>. Logcat không chỉ in thông tin debug do lập trình viên chủ động gọi (như <code>Log.d()</code>) mà còn ghi cả thông báo hệ thống, cảnh báo runtime, ngoại lệ và stack trace khi ứng dụng gặp lỗi. Khác với Toast hiện trên thiết bị, Logcat được xem trên máy phát triển qua kết nối ADB.",
    "id": "it4785_ch06_015"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Ngân hàng IT4785 · Câu 15405",
    "type": "mc",
    "q": "Implicit intent trong Android được sử dụng với mục đích gì?",
    "opts": [
      "Mở một activity của ứng dụng khác",
      "Mở một activity của ứng dụng hiện tại",
      "Mở một service của ứng dụng hiện tại"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Intent (Explicit & Implicit)\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Mở một activity của ứng dụng khác</b>. Implicit intent mô tả một hành động chung (như xem web, gửi SMS, chia sẻ văn bản) để hệ thống tìm và khởi chạy thành phần phù hợp của ứng dụng khác mà không cần biết tên lớp đích. Để mở đích danh Activity hay Service trong cùng ứng dụng hiện tại, ta dùng explicit intent.",
    "id": "it4785_ch06_026"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Ngân hàng IT4785 · Câu 15406",
    "type": "mc",
    "q": "Intent action nào được sử dụng để mở một trang web?",
    "opts": [
      "Intent.ACTION_ACCESS_INTERNET",
      "Intent.ACTION_MAIN",
      "Intent.ACTION_VIEW",
      "Intent.ACTION_GET_CONTENT"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Intent (Explicit & Implicit)\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Intent.ACTION_VIEW</b>. Để mở một URL trang web bằng implicit intent, ta dùng action chuẩn <code>Intent.ACTION_VIEW</code> kèm <code>Uri</code> của trang web. <code>ACTION_ACCESS_INTERNET</code> không tồn tại trong Android SDK, <code>ACTION_MAIN</code> dùng cho launcher, còn <code>ACTION_GET_CONTENT</code> dùng để chọn dữ liệu.",
    "id": "it4785_ch06_027"
  },
  {
    "chapter": 6,
    "topic": "Điều hướng & Activity",
    "source": "Ngân hàng IT4785 · Câu 15413",
    "type": "mc",
    "q": "Phương thức nào được sử dụng để mở một activity mới từ activity hiện tại?",
    "opts": [
      "startActivity()",
      "newActivity()",
      "openActivity()",
      "beginActivity()"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Navigation Compose & Adaptive Layout\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>startActivity()</b>. <code>startActivity(intent)</code> là phương thức của <code>Context</code>/<code>Activity</code> dùng để khởi chạy một Activity mới từ đối tượng <code>Intent</code> (explicit hoặc implicit). Các tên <code>newActivity()</code>, <code>openActivity()</code> và <code>beginActivity()</code> không tồn tại trong Android API.",
    "id": "it4785_ch06_029"
  },
  {
    "chapter": 6,
    "topic": "Điều hướng & Activity",
    "source": "Ngân hàng IT4785 · Câu 17506",
    "type": "mc",
    "q": "Bạn có thể tắt một activity bằng cách gọi phương thức nào sau đây?",
    "opts": [
      "finish()",
      "finishActivity()",
      "Dispose()",
      "Destroy()"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Navigation Compose & Adaptive Layout\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>finish()</b>. Gọi <code>finish()</code> sẽ đóng Activity hiện tại và loại nó khỏi back stack, đưa người dùng quay về màn hình trước đó. <code>finishActivity()</code> dùng để kết thúc Activity con mở theo mã yêu cầu, còn <code>Dispose()</code> và <code>Destroy()</code> không phải phương thức đóng Activity trong Android.",
    "id": "it4785_ch06_031"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Ngân hàng IT4785 · Câu 15403",
    "type": "mc",
    "q": "Đoạn chương trình sau được sử dụng để gửi tin nhắn đến một số điện thoại, hãy điền phần còn thiếu vào ô trống: Intent sendIntent = new Intent([ ], Uri.parse(\"sms:0987654321\")); sendIntent.putExtra(\"sms_body\", \"Hello!\"); startActivity(sendIntent);",
    "opts": [
      "Intent.ACTION_SENDTO",
      "Intent.ACTION_SEND_SMS",
      "Intent.ACTION_SEND",
      "Intent.ACTION_SEND_MULTIPLE"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Intent (Explicit & Implicit)\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Intent.ACTION_SENDTO</b>. Với lược đồ <code>sms:</code> để mở ứng dụng nhắn tin kèm số điện thoại và nội dung <code>sms_body</code>, action chuẩn là <code>Intent.ACTION_SENDTO</code>. <code>ACTION_SEND</code> dùng chia sẻ dữ liệu tổng quát, <code>ACTION_SEND_MULTIPLE</code> cho nhiều tệp, còn <code>ACTION_SEND_SMS</code> không phải hằng số chuẩn của <code>Intent</code>.",
    "id": "it4785_ch06_032"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Ngân hàng IT4785 · Câu 15404",
    "type": "mc",
    "q": "Đoạn chương trình sau được sử dụng để mở một trang web, hãy điền từ còn thiếu vào ô trống: [ ] address = [ ].parse(\"https://www.hust.edu.vn\"); Intent it = new Intent(Intent.ACTION_VIEW, address); startActivity(it);",
    "opts": [
      "Uri",
      "Url",
      "HttpAddress",
      "String"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Intent (Explicit & Implicit)\" ở tab Học lý thuyết (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Uri</b>. Phương thức tĩnh <code>Uri.parse()</code> (thuộc lớp <code>android.net.Uri</code>) chuyển chuỗi URL thành đối tượng <code>Uri</code> để truyền làm dữ liệu cho <code>Intent(Intent.ACTION_VIEW, address)</code>. <code>String</code> không có hàm <code>parse()</code> và <code>HttpAddress</code> không phải lớp chuẩn của Android.",
    "id": "it4785_ch06_033"
  },
  {
    "chapter": 6,
    "topic": "Kotlin Collections & Scope",
    "source": "Google Android Quiz · Di chuyển giữa các màn hình",
    "type": "mc",
    "q": "Câu nào sau đây là sai về tuyển tập (collection) và hàm có thứ tự cao hơn trong Kotlin?",
    "opts": [
      "Danh sách, bản đồ và tập hợp đều có thể sử dụng các hàm có thứ tự cao hơn.",
      "Danh sách không có thứ tự, trong khi bản đồ và tập hợp là loại dữ liệu được sắp xếp theo thứ tự.",
      "Giống như các thành phần trong một tập hợp, các khoá trong bản đồ phải là duy nhất. Tuy nhiên, nhiều khóa có thể ánh xạ tới cùng một giá trị.",
      "Các hàm có thứ tự cao hơn như bản đồ và bộ lọc có thể nhận các hàm lambda làm tham số."
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"Navigation Compose & Adaptive Layout\" (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Danh sách không có thứ tự, trong khi bản đồ và tập hợp là loại dữ liệu được sắp xếp theo thứ tự.</b>. Trong Kotlin, <code>List</code> là tập hợp có thứ tự (truy cập theo chỉ số), trong khi <code>Set</code> và <code>Map</code> không dựa trên thứ tự chỉ số mà tập trung vào tính duy nhất của phần tử hoặc khóa (dù triển khai mặc định có giữ thứ tự chèn). Hai phát biểu còn lại về hàm bậc cao và khóa duy nhất của <code>Map</code> đều đúng.",
    "id": "it4785_ch06_034"
  },
  {
    "chapter": 6,
    "topic": "Kotlin Collections & Scope",
    "source": "Google Android Quiz · Di chuyển giữa các màn hình",
    "type": "mc",
    "q": "Theo đoạn mã sau đây, kết quả của oneWordCities[1] là gì?",
    "opts": [
      "Tripoli",
      "Abu Dhabi",
      "Jeddah",
      "Bengaluru"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Navigation Compose & Adaptive Layout\" (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Jeddah</b>. <code>toSet().toList()</code> loại bỏ phần tử trùng lặp, <code>filter { !it.contains(\" \") }</code> giữ lại các thành phố một từ (loại <code>Abu Dhabi</code> và <code>Mountain View</code>), rồi <code>sorted()</code> sắp theo bảng chữ cái thành <code>[Bengaluru, Jeddah, Lima, Mandalay, Shenzhen, Tripoli]</code>. Do chỉ số bắt đầu từ 0, phần tử tại <code>oneWordCities[1]</code> là <code>Jeddah</code>.",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "val cities = listOf(\"Jeddah\", \"Bengaluru\", \"Shenzhen\", \"Abu Dhabi\", \"Mountain View\", \"Tripoli\", \"Bengaluru\", \"Lima\", \"Mandalay\", \"Tripoli\")\nval oneWordCities = cities.toSet().toList().filter { !it.contains(\" \") }.sorted()"
    },
    "id": "it4785_ch06_035"
  },
  {
    "chapter": 6,
    "topic": "Vòng đời Activity",
    "source": "Google Android Quiz · Di chuyển giữa các màn hình",
    "type": "mc",
    "q": "Nếu bạn mở một ứng dụng rồi thoát khỏi ứng dụng đó bằng nút quay lại, các phương thức vòng đời hoạt động sau đây được gọi theo thứ tự nào?",
    "opts": [
      "onStart(), onCreate(), onDestroy(), onStop()",
      "onDestroy(), onStart(), onCreate(), onStop()",
      "onCreate(), onStart(), onStop(), onDestroy()",
      "onStart(), onCreate(), onStop(), onDestroy()"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Navigation Compose & Adaptive Layout\" (Chương 6).",
    "exp": "Đáp án chính xác là: <b>onCreate(), onStart(), onStop(), onDestroy()</b>. Khi mở Activity, hệ thống lần lượt gọi <code>onCreate()</code> để khởi tạo và <code>onStart()</code> để hiển thị giao diện; khi nhấn Back để thoát hẳn, hệ thống gọi <code>onStop()</code> khi không còn hiển thị rồi <code>onDestroy()</code> để giải phóng Activity. Các trình tự còn lại đảo sai thứ tự tạo/hiển thị hoặc dừng/hủy.",
    "id": "it4785_ch06_036"
  },
  {
    "chapter": 6,
    "topic": "Vòng đời Activity",
    "source": "Google Android Quiz · Di chuyển giữa các màn hình",
    "type": "mc",
    "q": "Phương thức vòng đời hoạt động nào sẽ được gọi nếu một hộp thoại xuất hiện trên màn hình, che khuất một phần của một hoạt động?",
    "opts": [
      "onPause() vì hoạt động vẫn xuất hiện nhưng không có tâm điểm nữa.",
      "onStop() vì hoạt động này không cần phản hồi hoạt động đầu vào của người dùng trong khi hộp thoại hiện trên màn hình.",
      "onResume() vì hoạt động cần phản hồi thông tin đầu vào của người dùng để hiện hộp thoại.",
      "onDestroy() vì hoạt động không nhất thiết phải tồn tại miễn là hoạt động không có tâm điểm."
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Navigation Compose & Adaptive Layout\" (Chương 6).",
    "exp": "Đáp án chính xác là: <b>onPause() vì hoạt động vẫn xuất hiện nhưng không có tâm điểm nữa.</b>. Khi một hộp thoại che khuất một phần Activity, Activity vẫn nhìn thấy ở phía sau nhưng mất tiêu điểm tương tác (focus), nên hệ thống gọi <code>onPause()</code>. <code>onStop()</code> chỉ được gọi khi Activity bị che khuất hoàn toàn và không còn xuất hiện trên màn hình.",
    "id": "it4785_ch06_037"
  },
  {
    "chapter": 6,
    "topic": "Vòng đời Activity",
    "source": "Google Android Quiz · Di chuyển giữa các màn hình",
    "type": "ms",
    "q": "Câu nào sau đây là đúng về vòng đời của một hoạt động? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Bạn có thể gọi onStart() nhiều lần, còn onCreate() chỉ gọi được một lần.",
      "Bạn có thể gọi onStop() nhiều lần, còn onPause() chỉ gọi được một lần.",
      "onDestroy() được gọi khi ứng dụng vào chế độ nền.",
      "onResume() được gọi khi hoạt động nhận được tâm điểm."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Bạn có thể gọi onStart() nhiều lần, còn onCreate() chỉ gọi được một lần.</b>; <b>onResume() được gọi khi hoạt động nhận được tâm điểm.</b>. Trong vòng đời một thể hiện Activity, <code>onCreate()</code> chạy một lần khi khởi tạo, còn <code>onStart()</code>, <code>onResume()</code>, <code>onPause()</code> và <code>onStop()</code> đều có thể lặp lại nhiều lần. Khi ứng dụng vào chế độ nền, hệ thống gọi <code>onPause()</code> và <code>onStop()</code> chứ không mặc định gọi <code>onDestroy()</code>.",
    "id": "it4785_ch06_038"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Google Android Quiz · Di chuyển giữa các màn hình",
    "type": "mc",
    "q": "Câu nào sau đây là sai khi nói về ý định?",
    "opts": [
      "Cả ý định ngầm ẩn và tường minh đều cho phép ứng dụng của bạn khởi chạy một hoạt động khác.",
      "Ý định tường minh yêu cầu bạn phải chỉ định lớp hoạt động bạn muốn hiển thị.",
      "Ý định được thực hiện bằng cách sử dụng phương thức startActivity() .",
      "Ý định ngầm ẩn luôn dẫn đến việc hệ thống hỏi người dùng mở ứng dụng nào."
    ],
    "ans": 3,
    "hint": "Liên hệ kiến thức mục \"Navigation Compose & Adaptive Layout\" (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Ý định ngầm ẩn luôn dẫn đến việc hệ thống hỏi người dùng mở ứng dụng nào.</b>. Implicit intent không phải lúc nào cũng bật hộp thoại chọn ứng dụng; nếu chỉ có một ứng dụng đáp ứng hoặc người dùng đã đặt ứng dụng mặc định, hệ thống sẽ mở thẳng ứng dụng đó. Bộ chọn (chooser) chỉ xuất hiện khi có nhiều ứng dụng phù hợp và chưa có lựa chọn mặc định.",
    "id": "it4785_ch06_039"
  },
  {
    "chapter": 6,
    "topic": "Intent (Explicit & Implicit)",
    "source": "Google Android Quiz · Di chuyển giữa các màn hình",
    "type": "mc",
    "q": "Một hoạt động chứa mã sau đây trong onCreate() . Điều gì sẽ xảy ra khi mã này được thực thi, nếu thuộc tính intent là null ?",
    "opts": [
      "Ứng dụng sẽ gặp sự cố do cố gắng truy cập vào thuộc tính bổ sung trên một đối tượng rỗng.",
      "Ứng dụng sẽ gặp sự cố do cố gắng truy cập vào một đối tượng rỗng.",
      "Ứng dụng sẽ không gặp sự cố do tài sản bổ sung được truy cập một cách không an toàn bằng ? .",
      "Ứng dụng sẽ không gặp sự cố do tài sản bổ sung được truy cập một cách an toàn bằng ?."
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Intent (Explicit & Implicit)\" (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Ứng dụng sẽ gặp sự cố do cố gắng truy cập vào thuộc tính bổ sung trên một đối tượng rỗng.</b>. Trong biểu thức <code>intent.extras?.getString(\"message\").toString()</code>, toán tử an toàn <code>?.</code> chỉ đặt sau <code>extras</code> chứ không đặt sau <code>intent</code>. Do đó nếu bản thân <code>intent</code> là <code>null</code>, việc truy cập thuộc tính <code>extras</code> sẽ gây lỗi <code>NullPointerException</code> ngay lập tức.",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "val message = intent.extras?.getString(\"message\").toString()"
    },
    "id": "it4785_ch06_040"
  },
  {
    "chapter": 6,
    "topic": "Kotlin Collections & Scope",
    "source": "Google Android Quiz · Ví dụ về ứng dụng điều hướng nâng cao",
    "type": "mc",
    "q": "Làm cách nào để sử dụng hàm apply trong Kotlin để định cấu hình một đối tượng?",
    "opts": [
      "Có thể trực tiếp áp dụng đối tượng.",
      "Có thể áp dụng một tập hợp yêu cầu gán vào đối tượng.",
      "Có thể áp dụng các phiên bản mới từ đối tượng.",
      "Không nên sử dụng apply để định cấu hình một đối tượng."
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"Navigation Compose & Adaptive Layout\" (Chương 6).",
    "exp": "Đáp án chính xác là: <b>Có thể áp dụng một tập hợp yêu cầu gán vào đối tượng.</b>. Hàm scope <code>apply</code> trong Kotlin nhận một lambda với receiver là chính đối tượng (<code>this</code>), cho phép gom các câu lệnh gán thuộc tính và cấu hình đối tượng trong một khối rồi trả về chính đối tượng đó. Vì vậy nó rất tiện khi khởi tạo và cấu hình các đối tượng như <code>Intent</code> hoặc <code>Bundle</code>.",
    "id": "it4785_ch06_050"
  },
  {
    "chapter": 6,
    "topic": "Navigation & Back Stack",
    "source": "Slide Lesson 7 · Compose Unit 4",
    "type": "mc",
    "q": "Trong Jetpack Compose Navigation, cặp thành phần nào chịu trách nhiệm quản lý điều hướng và định nghĩa biểu đồ các màn hình (routes)?",
    "opts": [
      "Intent và FragmentManager",
      "NavController và NavHost",
      "RouteAdapter và ViewPager2",
      "ScreenStack và ActivityHost"
    ],
    "ans": 1,
    "hint": "Tạo bằng rememberNavController() và khai báo composable(route) bên trong NavHost.",
    "exp": "<b>NavController</b> giữ trạng thái Back Stack và gọi <code>navigate(route)</code> / <code>navigateUp()</code>; <b>NavHost</b> liên kết NavController với các Composable màn hình theo từng route.",
    "id": "it4785_ch06_060"
  },
  {
    "chapter": 6,
    "topic": "Navigation & Back Stack",
    "source": "Slide Lesson 7 · Compose Unit 4",
    "type": "mc",
    "q": "Khi muốn quay lại một route cụ thể (ví dụ màn hình đầu tiên) và xóa toàn bộ các màn hình trung gian trên Back Stack trong Compose Navigation, ta dùng phương thức nào?",
    "opts": [
      "navController.popBackStack(route, inclusive = false)",
      "navController.finishAll()",
      "navController.clearIntent()",
      "navController.destroyStack()"
    ],
    "ans": 0,
    "hint": "inclusive = false giữ lại đích đến, true xóa luôn đích đến.",
    "exp": "<code>popBackStack(route, inclusive = false)</code> pop các màn hình phía trên khỏi Back Stack nhưng vẫn giữ lại màn hình <code>route</code>.",
    "id": "it4785_ch06_061"
  }
];
