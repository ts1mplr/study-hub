window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[7] = [
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1918",
    "type": "mc",
    "q": "Các phương thức của Android activity life cycle?",
    "opts": [
      "onCreate(), onStart(), onActivityStarted(), onResume(), onPause(), onStop(), onActivityDestroy(), onDestroy()",
      "onCreate(), onStart(), onResume(), onPause(), onStop(), onRestart(), onDestroy()",
      "onCreate(), onStart(), onPause(), onResume(), onFinish(), onStop(), onDestroy()",
      "onCreate(), onInit(), onStart(), onPause(), onStop(), onDestroy(), onResume()"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>onCreate(), onStart(), onResume(), onPause(), onStop(), onRestart(), onDestroy()</b>. Bộ 7 callback chuẩn của vòng đời <code>Activity</code> gồm <code>onCreate()</code>, <code>onStart()</code>, <code>onResume()</code>, <code>onPause()</code>, <code>onStop()</code>, <code>onRestart()</code> và <code>onDestroy()</code>. Các phương án còn lại chứa tên không tồn tại trong Android SDK như <code>onActivityStarted()</code>, <code>onInit()</code> hay <code>onFinish()</code>.",
    "id": "it4785_ch07_001"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1919",
    "type": "mc",
    "q": "Câu sau là đúng hay sai: Chỉ có thể có 1 activity ở trạng thái đang chạy (running) trong 1 thời điểm?",
    "opts": [
      "True",
      "False",
      "May be",
      "Can't say"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>True</b>. Theo mô hình vòng đời Android truyền thống (một màn hình/task đơn), tại một thời điểm chỉ có duy nhất một Activity ở trạng thái running (resumed) đang nhận tiêu điểm tương tác của người dùng. Các Activity khác trong back stack ở trạng thái paused, stopped hoặc destroyed.",
    "id": "it4785_ch07_002"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1926",
    "type": "mc",
    "q": "Khi nào thì ứng dụng phát hiện có sự thay đổi cấu hình?",
    "opts": [
      "Người dùng thu app xuống và chạy app khác",
      "Người dùng xoay màn hình hoặc đổi ngôn ngữ",
      "Điện thoại sắp hết pin",
      "Điện thoại bị thay đổi cấu hình mạng"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Người dùng xoay màn hình hoặc đổi ngôn ngữ</b>. Thay đổi cấu hình (configuration change) xảy ra khi các thông số môi trường ảnh hưởng tài nguyên và giao diện bị đổi, điển hình là xoay màn hình, đổi ngôn ngữ hoặc cỡ cửa sổ, khiến hệ thống hủy và tạo lại Activity. Thu nhỏ app, pin yếu hay đổi mạng không phải configuration change.",
    "id": "it4785_ch07_003"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1927",
    "type": "mc",
    "q": "Khi ứng dụng đang chạy, người dùng bấm nút Home thì hàm callback sẽ được gọi đầu tiên là?",
    "opts": [
      "onPause",
      "onStop",
      "onDestroy",
      "onRestart"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>onPause</b>. Khi người dùng nhấn nút Home rời khỏi Activity đang chạy, callback đầu tiên luôn là <code>onPause()</code> (báo Activity mất focus), sau đó mới tới <code>onStop()</code> khi Activity không còn hiển thị. <code>onDestroy()</code> không chắc được gọi ngay, còn <code>onRestart()</code> chỉ chạy khi quay lại từ trạng thái stopped.",
    "id": "it4785_ch07_004"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1941",
    "type": "mc",
    "q": "Thứ tự các callback được gọi khi bật 1 app là?",
    "opts": [
      "onCreate, onStart, onResume",
      "onStart, onCreate, onResume",
      "onResume, onCreate, onStart",
      "onCreate, onResume, onStart"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>onCreate, onStart, onResume</b>. Khi khởi chạy Activity từ đầu, hệ thống gọi lần lượt <code>onCreate()</code> (khởi tạo UI và dữ liệu), <code>onStart()</code> (làm Activity hiển thị với người dùng) và <code>onResume()</code> (Activity có focus để tương tác). <code>onStart()</code> hoặc <code>onResume()</code> không thể chạy trước <code>onCreate()</code>.",
    "id": "it4785_ch07_005"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1942",
    "type": "mc",
    "q": "Trạng thái nào của Activity mà activity không được focus nhưng vẫn được nhìn thấy trên màn hình?",
    "opts": [
      "Stopped state",
      "Destroyed state",
      "Paused state",
      "Running state"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Paused state</b>. Ở trạng thái <b>Paused</b>, Activity vẫn còn nhìn thấy trên màn hình nhưng mất tiêu điểm tương tác (ví dụ bị hộp thoại trong suốt che phía trên). Ở trạng thái Stopped, Activity đã bị che kín hoàn toàn; còn Destroyed là Activity đã bị hủy.",
    "id": "it4785_ch07_006"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1959",
    "type": "mc",
    "q": "Phát biểu đúng về onCreate, onStart, và onResume?",
    "opts": [
      "onCreate được gọi khi ứng dụng khởi chạy từ đầu, onStart được gọi khi ứng dụng visible với người dùng, onResume được gọi khi người dùng bắt đầu tương tác được với ứng dụng.",
      "onStart được gọi khi ứng dụng khởi chạy từ đầu, onCreate được gọi khi ứng dụng visible với người dùng, onResume được gọi khi người dùng bắt đầu tương tác được với ứng dụng.",
      "onCreate được gọi khi ứng dụng khởi chạy từ đầu, onResume được gọi khi ứng dụng visible với người dùng, onStart được gọi khi người dùng bắt đầu tương tác được với ứng dụng.",
      "onResume được gọi khi ứng dụng khởi chạy từ đầu, onCreate được gọi khi ứng dụng visible với người dùng, onStart được gọi khi người dùng bắt đầu tương tác được với ứng dụng."
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>onCreate được gọi khi ứng dụng khởi chạy từ đầu, onStart được gọi khi ứng dụng visible với người dùng, onResume được gọi khi người dùng bắt đầu tương tác được với ứng dụng.</b>. Ba callback đảm nhận ba pha nối tiếp nhau: <code>onCreate()</code> chạy khi tạo mới Activity, <code>onStart()</code> chạy khi Activity trở nên visible với người dùng, và <code>onResume()</code> chạy khi Activity lên foreground để người dùng tương tác trực tiếp. Các phương án còn lại tráo đổi vai trò giữa ba hàm này.",
    "id": "it4785_ch07_007"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 1979",
    "type": "mc",
    "q": "Việc viết chồng (override) hàm onSaveInstanceState sẽ không phù hợp với ngữ cảnh nào sau đây?",
    "opts": [
      "Lưu lại trạng thái của Activity khi activity bị hủy và phục hồi trạng thái Activity do người dùng xoay màn hình",
      "Lưu lại trạng thái của Activity khi activity bị hủy và phục hồi trạng thái do người dùng thay đổi ngôn ngữ",
      "Lưu dữ liệu của Activity vào thẻ nhớ trong thiết bị để truy cập lâu dài về sau"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Lưu dữ liệu của Activity vào thẻ nhớ trong thiết bị để truy cập lâu dài về sau</b>. <code>onSaveInstanceState()</code> chỉ dành cho dữ liệu trạng thái UI nhỏ, tạm thời khi hệ thống hủy Activity do thay đổi cấu hình (xoay màn hình, đổi ngôn ngữ) hoặc thu hồi bộ nhớ. Dữ liệu cần lưu bền vững lâu dài phải ghi vào file, DataStore hoặc Room Database.",
    "id": "it4785_ch07_008"
  },
  {
    "chapter": 7,
    "topic": "Service (Dịch vụ nền)",
    "source": "Ngân hàng IT4785 · Câu 15369",
    "type": "mc",
    "q": "Các câu lệnh trong phương thức onCreate() của một lớp service chạy trong luồng nào?",
    "opts": [
      "Main thread hoặc UI thread",
      "Background thread",
      "Worker thread"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Service (Dịch vụ nền)\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Main thread hoặc UI thread</b>. Mặc định, mọi thành phần cơ bản của Android kể cả các callback vòng đời của <code>Service</code> như <code>onCreate()</code> và <code>onStartCommand()</code> đều chạy trên <b>Main thread (UI thread)</b>. Nếu thực hiện tác vụ nặng hoặc I/O trong Service, lập trình viên phải tự chuyển sang luồng nền hoặc coroutine (<code>Dispatchers.IO</code>).",
    "id": "it4785_ch07_009"
  },
  {
    "chapter": 7,
    "topic": "Service (Dịch vụ nền)",
    "source": "Ngân hàng IT4785 · Câu 15373",
    "type": "mc",
    "q": "Khi phương thức startService() được gọi lại với cùng 1 lớp service thì phương thức onCreate() của service đó có được gọi lại hay không?",
    "opts": [
      "Có",
      "Không"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Service (Dịch vụ nền)\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Không</b>. Phương thức <code>onCreate()</code> của <code>Service</code> chỉ được gọi một lần duy nhất khi Service được khởi tạo lần đầu. Nếu Service đã đang chạy mà bạn gọi lại <code>startService()</code>, hệ thống bỏ qua <code>onCreate()</code> và gọi trực tiếp <code>onStartCommand()</code>.",
    "id": "it4785_ch07_010"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Ngân hàng IT4785 · Câu 15407",
    "type": "mc",
    "q": "Activity hiện tại của ứng dụng đang mở sẽ được tạo lại (phương thức onCreate() được gọi lại) khi nào?",
    "opts": [
      "Người dùng nhấn nút home và mở ứng dụng khác.",
      "Người dùng xoay màn hình hoặc đổi ngôn ngữ của hệ thống.",
      "Điện thoại sắp hết pin.",
      "Điện thoại bị thay đổi cấu hình mạng."
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Vòng đời Activity & Lifecycle\" ở tab Học lý thuyết (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Người dùng xoay màn hình hoặc đổi ngôn ngữ của hệ thống.</b>. Khi người dùng xoay màn hình hoặc đổi ngôn ngữ hệ thống, Android xem đó là configuration change nên hủy Activity cũ và gọi lại <code>onCreate()</code> để nạp đúng tài nguyên (layout, chuỗi) mới. Nhấn Home chỉ đưa Activity vào trạng thái stopped chứ không tạo lại.",
    "id": "it4785_ch07_011"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Google Android Quiz · Bài học 7: Vòng đời của hoạt động và mảnh",
    "type": "mc",
    "q": "Ứng dụng của bạn chứa một hoạt động mô phỏng thực tế yêu cầu sử dụng phép tính phức tạp để hiển thị. Sau đó, người dùng sẽ nhận được một cuộc gọi điện thoại. Câu nào sau đây là đúng?",
    "opts": [
      "Trong cuộc gọi điện thoại, bạn nên tiếp tục tính toán vị trí của các vật thể trong hoạt động mô phỏng thực tế.",
      "Trong cuộc gọi điện thoại, bạn nên ngừng tính toán vị trí của các vật thể trong hoạt động mô phỏng thực tế."
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"Vòng đời Activity & Lifecycle\" (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Trong cuộc gọi điện thoại, bạn nên ngừng tính toán vị trí của các vật thể trong hoạt động mô phỏng thực tế.</b>. Khi có cuộc gọi đến, Activity mô phỏng không còn ở foreground để người dùng xem hay tương tác; tiếp tục chạy phép tính nặng sẽ lãng phí CPU và pin không cần thiết. Tạm dừng tính toán giúp nhường tài nguyên hệ thống cho cuộc gọi và giữ hiệu năng ổn định.",
    "id": "it4785_ch07_012"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Google Android Quiz · Bài học 7: Vòng đời của hoạt động và mảnh",
    "type": "mc",
    "q": "Bạn nên ghi đè phương thức vòng đời nào để tạm dừng hoạt động mô phỏng khi ứng dụng không xuất hiện trên màn hình?",
    "opts": [
      "onDestroy()",
      "onStop()",
      "onPause()",
      "onSaveInstanceState()"
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"Vòng đời Activity & Lifecycle\" (Chương 7).",
    "exp": "Đáp án chính xác là: <b>onStop()</b>. <code>onStop()</code> được gọi khi Activity không còn hiển thị trên màn hình, nên đây là vị trí chuẩn để tạm dừng các phép tính mô phỏng, animation hoặc cảm biến nặng. Nếu dừng trong <code>onPause()</code>, mô phỏng sẽ ngưng cả khi Activity vẫn còn hiển thị phía sau một hộp thoại nhỏ.",
    "id": "it4785_ch07_013"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Google Android Quiz · Bài học 7: Vòng đời của hoạt động và mảnh",
    "type": "mc",
    "q": "Để lớp này nhận biết được vòng đời thông qua thư viện vòng đời của Android, lớp nên triển khai giao diện nào?",
    "opts": [
      "Lifecycle",
      "LifecycleOwner",
      "Lifecycle.Event",
      "LifecycleObserver"
    ],
    "ans": 3,
    "hint": "Liên hệ kiến thức mục \"Vòng đời Activity & Lifecycle\" (Chương 7).",
    "exp": "Đáp án chính xác là: <b>LifecycleObserver</b>. Giao diện <code>LifecycleObserver</code> (hoặc <code>DefaultLifecycleObserver</code> trong AndroidX hiện đại) cho phép một lớp độc lập lắng nghe các sự kiện vòng đời từ <code>LifecycleOwner</code>. <code>LifecycleOwner</code> là đối tượng phát sự kiện, còn <code>Lifecycle</code> là lớp giữ trạng thái vòng đời hiện tại.",
    "id": "it4785_ch07_014"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Google Android Quiz · Bài học 7: Vòng đời của hoạt động và mảnh",
    "type": "mc",
    "q": "Phương thức onCreate() trong hoạt động của bạn nhận được Bundle có dữ liệu trong các trường hợp nào (tức là Bundle không phải null )?",
    "opts": [
      "Hoạt động sẽ khởi động lại sau khi xoay thiết bị.",
      "Hoạt động này sẽ bắt đầu từ đầu.",
      "Hoạt động sẽ tiếp tục sau khi người dùng trở lại từ nền.",
      "Thiết bị đã khởi động lại."
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Vòng đời Activity & Lifecycle\" (Chương 7).",
    "exp": "Đáp án chính xác là: <b>Hoạt động sẽ khởi động lại sau khi xoay thiết bị.</b>. Tham số <code>savedInstanceState: Bundle?</code> trong <code>onCreate()</code> chỉ khác <code>null</code> khi Activity được tạo lại từ trạng thái đã lưu trước đó, chẳng hạn sau khi xoay thiết bị hoặc bị hệ thống thu hồi bộ nhớ. Khi ứng dụng khởi chạy mới từ đầu, <code>Bundle</code> này luôn là <code>null</code>.",
    "id": "it4785_ch07_015"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Google Android Quiz · Bài học 7: Vòng đời của hoạt động và mảnh",
    "type": "mc",
    "q": "Phương thức vòng đời nào được gọi để hiển thị hoạt động?",
    "opts": [
      "onPause()",
      "onVisible()",
      "onStart()",
      "onDestroy()"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Vòng đời Activity & Lifecycle\" (Chương 7).",
    "exp": "Đáp án chính xác là: <b>onStart()</b>. Phương thức <code>onStart()</code> đánh dấu thời điểm Activity trở nên hiển thị (visible) với người dùng trên màn hình, dù chưa chắc nhận được tương tác. <code>onResume()</code> mới đưa Activity vào tiêu điểm (focus), còn <code>onVisible()</code> không tồn tại trong Android SDK.",
    "id": "it4785_ch07_016"
  },
  {
    "chapter": 7,
    "topic": "Vòng đời Activity & Lifecycle",
    "source": "Google Android Quiz · Bài học 7: Vòng đời của hoạt động và mảnh",
    "type": "mc",
    "q": "Phương thức vòng đời nào được gọi để đưa ra trọng tâm của hoạt động?",
    "opts": [
      "onResume()",
      "onVisible()",
      "onStart()",
      "onFocus()"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Vòng đời Activity & Lifecycle\" (Chương 7).",
    "exp": "Đáp án chính xác là: <b>onResume()</b>. <code>onResume()</code> được gọi ngay trước khi Activity giữ trọng tâm (focus) trên foreground và sẵn sàng nhận tương tác người dùng. <code>onStart()</code> chỉ mới giúp Activity hiển thị, còn <code>onVisible()</code> và <code>onFocus()</code> không phải callback chuẩn của vòng đời Activity.",
    "id": "it4785_ch07_017"
  }
];
