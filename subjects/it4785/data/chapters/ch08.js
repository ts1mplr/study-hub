window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[8] = [
  {
    "chapter": 8,
    "topic": "ViewModel & UI State",
    "source": "Ngân hàng IT4785 · Câu 1961",
    "type": "mc",
    "q": "Phát biểu nào sau đây là đúng về ViewModel?",
    "opts": [
      "ViewModel có các trạng thái vòng đời giống với trạng thái vòng đời của Activity",
      "ViewModel vẫn được active ngay cả khi Activity đang ở trong Back Stack",
      "ViewModel không thể cập nhật dữ liệu khi dữ liệu trên UI thay đổi",
      "UI không thể cập nhật lại giao diện khi dữ liệu trong ViewModel thay đổi"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"ViewModel & UI State\" ở tab Học lý thuyết (Chương 8).",
    "exp": "Đáp án chính xác là: <b>ViewModel vẫn được active ngay cả khi Activity đang ở trong Back Stack</b>.",
    "id": "it4785_ch08_001"
  },
  {
    "chapter": 8,
    "topic": "ViewModel & UI State",
    "source": "Google Android Quiz · Các thành phần cấu trúc",
    "type": "ms",
    "q": "Cần sử dụng ViewModel vì lý do nào sau đây? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "ViewModel và dữ liệu có thể duy trì thay đổi hướng trong phần Hoạt động/Mảnh.",
      "ViewModel cho phép bạn tách mã cập nhật giao diện người dùng khỏi mã không cần dựa vào giao diện người dùng hoặc vòng đời của mã.",
      "ViewModel ngăn dữ liệu tự động cập nhật giao diện người dùng."
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>ViewModel và dữ liệu có thể duy trì thay đổi hướng trong phần Hoạt động/Mảnh.</b>; <b>ViewModel cho phép bạn tách mã cập nhật giao diện người dùng khỏi mã không cần dựa vào giao diện người dùng hoặc vòng đời của mã.</b>.",
    "id": "it4785_ch08_003"
  },
  {
    "chapter": 8,
    "topic": "ViewModel & UI State",
    "source": "Google Android Quiz · Các thành phần cấu trúc",
    "type": "mc",
    "q": "ViewModel bị huỷ sau thời điểm nào sau đây?",
    "opts": [
      "luôn sau onStop",
      "luôn sau onDestroy",
      "sau onDestroy , nếu đây không phải là sự thay đổi về cấu hình"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"ViewModel & UI State\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>sau onDestroy , nếu đây không phải là sự thay đổi về cấu hình</b>.",
    "id": "it4785_ch08_004"
  },
  {
    "chapter": 8,
    "topic": "Kiến trúc MVVM / App Architecture",
    "source": "Google Android Quiz · Các thành phần cấu trúc",
    "type": "mc",
    "q": "Đúng hay sai: Bạn nên thực thi các tác vụ tốn nhiều thời gian và yêu cầu I/O trong phần Hoạt động/Mảnh.",
    "opts": [
      "Đúng",
      "Sai"
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"Kiến trúc MVVM / App Architecture\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Sai</b>.",
    "id": "it4785_ch08_005"
  },
  {
    "chapter": 8,
    "topic": "ViewModel & UI State",
    "source": "Google Android Quiz · Các thành phần cấu trúc",
    "type": "mc",
    "q": "Đúng hay sai: ViewModel được tham chiếu trực tiếp đến lớp View hoặc LifecycleOwner .",
    "opts": [
      "Đúng",
      "Sai"
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"ViewModel & UI State\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Sai</b>.",
    "id": "it4785_ch08_008"
  },
  {
    "chapter": 8,
    "topic": "Kiến trúc MVVM / App Architecture",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Để tránh bị mất dữ liệu trong quá trình thay đổi cấu hình thiết bị, bạn nên lưu dữ liệu ứng dụng vào lớp nào?",
    "opts": [
      "ViewModel",
      "LiveData",
      "Fragment",
      "Activity"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Kiến trúc MVVM / App Architecture\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>ViewModel</b>.",
    "id": "it4785_ch08_009"
  },
  {
    "chapter": 8,
    "topic": "ViewModel & UI State",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "ViewModel không được chứa nội dung tham chiếu đến mảnh, hoạt động hoặc chế độ xem. Đúng hay sai?",
    "opts": [
      "Đúng, tệp này không nên chứa bất kỳ tệp tham chiếu nào.",
      "Sai, tệp này phải chứa tối thiểu một tệp tham chiếu đến một trong các giá trị nêu trên."
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"ViewModel & UI State\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Đúng, tệp này không nên chứa bất kỳ tệp tham chiếu nào.</b>.",
    "id": "it4785_ch08_010"
  },
  {
    "chapter": 8,
    "topic": "StateFlow & UiState",
    "source": "Slide Lesson 7 · Compose Unit 4",
    "type": "mc",
    "q": "Trong mẫu chuẩn ViewModel + Jetpack Compose, vì sao nên khai báo cặp thuộc tính private val _uiState = MutableStateFlow(...) và val uiState: StateFlow&lt;...&gt; = _uiState.asStateFlow()?",
    "opts": [
      "Để UI chỉ có quyền đọc (read-only) state, đảm bảo dữ liệu chỉ được thay đổi bên trong ViewModel (backing property).",
      "Vì Compose không hỗ trợ đọc từ MutableStateFlow.",
      "Để StateFlow tự động lưu dữ liệu vào SQLite khi tắt máy.",
      "Để tăng tốc độ biên dịch Kotlin lên gấp đôi."
    ],
    "ans": 0,
    "hint": "Đây là nguyên tắc đóng gói (encapsulation) và Unidirectional Data Flow.",
    "exp": "Kỹ thuật <b>backing property</b> giữ <code>_uiState</code> (có thể ghi) là <code>private</code> trong ViewModel, và expose <code>uiState</code> dạng <code>StateFlow</code> chỉ đọc cho UI thu thập bằng <code>collectAsState()</code>.",
    "id": "it4785_ch08_020"
  },
  {
    "chapter": 8,
    "topic": "StateFlow & UiState",
    "source": "Slide Lesson 7 · Compose Unit 4",
    "type": "mc",
    "q": "Trong hàm @Composable, hàm mở rộng nào dùng để thu thập giá trị từ StateFlow của ViewModel và tự động kích hoạt Recomposition khi state thay đổi?",
    "opts": [
      "observeLive()",
      "collectAsState()",
      "subscribeState()",
      "listenFlow()"
    ],
    "ans": 1,
    "hint": "Tên hàm chuyển Flow thành đối tượng State&lt;T&gt; của Compose.",
    "exp": "<b>collectAsState()</b> (hoặc <code>collectAsStateWithLifecycle()</code>) chuyển <code>StateFlow&lt;T&gt;</code> thành Compose <code>State&lt;T&gt;</code>.",
    "id": "it4785_ch08_021"
  }
];
