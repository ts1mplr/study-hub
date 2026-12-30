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
    "exp": "Đáp án chính xác là: <b>Điều hướng từ màn hình cha sang màn hình con</b>.",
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
    "exp": "Đáp án chính xác là: <b>Toast class</b>.",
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
    "exp": "Đáp án chính xác là: <b>Trong file AndroidManifest.xml</b>.",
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
    "exp": "Đáp án chính xác là: <b>Intent.ACTION_VIEW</b>.",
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
    "exp": "Đáp án chính xác là: <b>Để gọi được implicit intent cần biết class name của intent đích</b>.",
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
    "exp": "Đáp án chính xác là: <b>Navigation Drawer</b>.",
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
    "exp": "Đáp án chính xác là: <b>Hệ điều hành Android sẽ quản lý các ứng dụng trong back stack và xử lý khi người dùng nhấn vào nút Back.</b>.",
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
    "exp": "Đáp án chính xác là: <b>Kiểu dữ liệu Bundle cho phép đóng gói nhiều kiểu dữ liệu khác nhau để truyền vào hàm</b>.",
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
    "exp": "Đáp án chính xác là: <b>Logcat chỉ hiển thị các thông tin debug do lập trình viên chủ động xuất ra</b>.",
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
    "exp": "Đáp án chính xác là: <b>Mở một activity của ứng dụng khác</b>.",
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
    "exp": "Đáp án chính xác là: <b>Intent.ACTION_VIEW</b>.",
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
    "exp": "Đáp án chính xác là: <b>startActivity()</b>.",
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
    "exp": "Đáp án chính xác là: <b>finish()</b>.",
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
    "exp": "Đáp án chính xác là: <b>Intent.ACTION_SENDTO</b>.",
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
    "exp": "Đáp án chính xác là: <b>Uri</b>.",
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
    "exp": "Đáp án chính xác là: <b>Danh sách không có thứ tự, trong khi bản đồ và tập hợp là loại dữ liệu được sắp xếp theo thứ tự.</b>.",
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
    "exp": "Đáp án chính xác là: <b>Jeddah</b>.",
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
    "exp": "Đáp án chính xác là: <b>onCreate(), onStart(), onStop(), onDestroy()</b>.",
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
    "exp": "Đáp án chính xác là: <b>onPause() vì hoạt động vẫn xuất hiện nhưng không có tâm điểm nữa.</b>.",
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
    "exp": "Các đáp án đúng gồm: <b>Bạn có thể gọi onStart() nhiều lần, còn onCreate() chỉ gọi được một lần.</b>; <b>onResume() được gọi khi hoạt động nhận được tâm điểm.</b>.",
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
    "exp": "Đáp án chính xác là: <b>Ý định ngầm ẩn luôn dẫn đến việc hệ thống hỏi người dùng mở ứng dụng nào.</b>.",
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
    "exp": "Đáp án chính xác là: <b>Ứng dụng sẽ gặp sự cố do cố gắng truy cập vào thuộc tính bổ sung trên một đối tượng rỗng.</b>.",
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
    "exp": "Đáp án chính xác là: <b>Có thể áp dụng một tập hợp yêu cầu gán vào đối tượng.</b>.",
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
