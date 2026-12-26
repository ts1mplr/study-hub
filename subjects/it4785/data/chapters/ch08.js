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
    "topic": "LiveData & StateFlow",
    "source": "Ngân hàng IT4785 · Câu 1962",
    "type": "mc",
    "q": "Phát biểu nào sau đây về LiveData là đúng?",
    "opts": [
      "Dữ liệu vẫn tồn tại ngay cả khi thiết bị xoay màn hình",
      "Dữ liệu dạng nguyên thủy",
      "Dữ liệu phụ thuộc vào dữ liệu đang nhập trên Activity hiện tại",
      "Dữ liệu luôn luôn cần cập nhật với server"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"LiveData & StateFlow\" ở tab Học lý thuyết (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Dữ liệu vẫn tồn tại ngay cả khi thiết bị xoay màn hình</b>.",
    "id": "it4785_ch08_002"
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
    "topic": "LiveData & StateFlow",
    "source": "Google Android Quiz · Các thành phần cấu trúc",
    "type": "mc",
    "q": "Tại sao bạn nên khởi động và lưu trữ LiveData trong ViewModel thay vì Trình điều khiển giao diện người dùng?",
    "opts": [
      "Cả ViewModel và LiveData đều nhận biết được vòng đời.",
      "Để đảm bảo LiveData không bị huỷ khi Trình điều khiển giao diện người dùng bị huỷ.",
      "Để ẩn hoặc tách biệt các chi tiết triển khai, giúp ứng dụng của bạn linh hoạt hơn.",
      "Tất cả các câu trên"
    ],
    "ans": 3,
    "hint": "Liên hệ kiến thức mục \"LiveData & StateFlow\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Tất cả các câu trên</b>.",
    "id": "it4785_ch08_006"
  },
  {
    "chapter": 8,
    "topic": "Kiến trúc MVVM / App Architecture",
    "source": "Google Android Quiz · Các thành phần cấu trúc",
    "type": "mc",
    "q": "Lựa chọn nào sau đây cho phép bạn sử dụng observe cho các thay đổi?",
    "opts": [
      "đối tượng LiveData",
      "bất kỳ đối tượng nào có thể thay đổi",
      "bất kỳ thuộc tính nào trong ViewModel",
      "bất kỳ thuộc tính nào trong đối tượng của ViewModel hoặc LiveData"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Kiến trúc MVVM / App Architecture\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>đối tượng LiveData</b>.",
    "id": "it4785_ch08_007"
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
    "topic": "ViewModel & UI State",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Khi nào ViewModel bị huỷ bỏ?",
    "opts": [
      "Khi trình điều khiển giao diện người dùng liên kết bị hủy và được tạo lại trong lúc đổi hướng thiết bị.",
      "Trong lúc thay đổi hướng.",
      "Khi trình điều khiển giao diện người dùng liên kết đã hoàn tất (nếu là một hoạt động) hoặc được tách ra (nếu là một mảnh).",
      "Khi người dùng nhấn vào nút Quay lại."
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"ViewModel & UI State\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Khi trình điều khiển giao diện người dùng liên kết đã hoàn tất (nếu là một hoạt động) hoặc được tách ra (nếu là một mảnh).</b>.",
    "id": "it4785_ch08_011"
  },
  {
    "chapter": 8,
    "topic": "ViewModel & UI State",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Giao diện ViewModelFactory dùng để làm gì?",
    "opts": [
      "Tạo bản sao của đối tượng trong ViewModel .",
      "Giữ lại dữ liệu trong khi thay đổi hướng.",
      "Làm mới dữ liệu đang hiển thị trên màn hình.",
      "Nhận thông báo khi dữ liệu ứng dụng thay đổi."
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"ViewModel & UI State\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Tạo bản sao của đối tượng trong ViewModel .</b>.",
    "id": "it4785_ch08_012"
  },
  {
    "chapter": 8,
    "topic": "LiveData & StateFlow",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Bạn đóng gói LiveData lưu trữ trong ViewModel như thế nào để các đối tượng bên ngoài có thể đọc nhưng không thể cập nhật dữ liệu?",
    "opts": [
      "Bên trong đối tượng ViewModel , hãy thay đổi loại của dữ liệu thành LiveData riêng tư. Sử dụng thuộc tính sao lưu để hiển thị dữ liệu chỉ có thể đọc thuộc loại MutableLiveData .",
      "Bên trong đối tượng ViewModel , hãy thay đổi loại của dữ liệu thành MutableLiveData riêng tư. Sử dụng thuộc tính sao lưu để hiển thị dữ liệu chỉ đọc thuộc loại LiveData .",
      "Bên trong trình điều khiển giao diện người dùng, hãy thay đổi loại của dữ liệu thành MutableLiveData riêng tư. Sử dụng thuộc tính sao lưu để hiển thị dữ liệu chỉ có thể đọc thuộc loại LiveData .",
      "Bên trong đối tượng ViewModel , hãy thay đổi loại của dữ liệu thành LiveData . Sử dụng thuộc tính sao lưu để hiển thị dữ liệu chỉ có thể đọc thuộc loại LiveData ."
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"LiveData & StateFlow\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Bên trong đối tượng ViewModel , hãy thay đổi loại của dữ liệu thành MutableLiveData riêng tư. Sử dụng thuộc tính sao lưu để hiển thị dữ liệu chỉ đọc thuộc loại LiveData .</b>.",
    "id": "it4785_ch08_013"
  },
  {
    "chapter": 8,
    "topic": "LiveData & StateFlow",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "LiveData sẽ cập nhật trình điều khiển giao diện người dùng (chẳng hạn như một mảnh) nếu trình này ở một trong các trạng thái sau đây?",
    "opts": [
      "Đã tiếp tục",
      "Trong chế độ nền",
      "Đã tạm dừng",
      "Đã dừng"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"LiveData & StateFlow\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Đã tiếp tục</b>.",
    "id": "it4785_ch08_014"
  },
  {
    "chapter": 8,
    "topic": "LiveData & StateFlow",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Trong mẫu quan sát LiveData , mục quan sát (mục được quan sát) là gì?",
    "opts": [
      "Phương thức quan sát",
      "Dữ liệu trong đối tượng LiveData",
      "Trình điều khiển giao diện người dùng",
      "Đối tượng ViewModel"
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"LiveData & StateFlow\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Dữ liệu trong đối tượng LiveData</b>.",
    "id": "it4785_ch08_015"
  },
  {
    "chapter": 8,
    "topic": "LiveData & StateFlow",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Để chuyển đổi LiveData sang giá trị hoặc định dạng khác, bạn nên thêm logic định dạng dữ liệu bằng phương thức Transformations.map() trong lớp nào?",
    "opts": [
      "ViewModel",
      "Fragment",
      "Activity",
      "MainActivity"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"LiveData & StateFlow\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>ViewModel</b>.",
    "id": "it4785_ch08_016"
  },
  {
    "chapter": 8,
    "topic": "LiveData & StateFlow",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Phương thức Transformations.map() giúp bạn dễ dàng thực hiện các thao tác đối với dữ liệu trên LiveData và trả về ___.",
    "opts": [
      "Một đối tượng ViewModel",
      "Một đối tượng LiveData",
      "Một String đã định dạng",
      "Một đối tượng RoomDatabase"
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"LiveData & StateFlow\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Một đối tượng LiveData</b>.",
    "id": "it4785_ch08_017"
  },
  {
    "chapter": 8,
    "topic": "Kiến trúc MVVM / App Architecture",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Tham số của phương thức Transformations.map() là gì?",
    "opts": [
      "LiveData nguồn và một hàm sẽ được áp dụng cho LiveData",
      "Chỉ một LiveData nguồn",
      "Không có tham số",
      "ViewModel và một hàm sẽ được áp dụng"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Kiến trúc MVVM / App Architecture\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>LiveData nguồn và một hàm sẽ được áp dụng cho LiveData</b>.",
    "id": "it4785_ch08_018"
  },
  {
    "chapter": 8,
    "topic": "Kiến trúc MVVM / App Architecture",
    "source": "Google Android Quiz · Bài học 8: Cấu trúc ứng dụng (lớp giao diện người dùng)",
    "type": "mc",
    "q": "Hàm lambda đã chuyển vào phương thức Transformations.map() được thực thi trong luồng nào?",
    "opts": [
      "Luồng chính (Main / UI thread)",
      "Luồng trong nền",
      "Luồng Worker (Worker thread)",
      "Trong coroutine"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Kiến trúc MVVM / App Architecture\" (Chương 8).",
    "exp": "Đáp án chính xác là: <b>Luồng chính (Main / UI thread)</b>.",
    "id": "it4785_ch08_019"
  },
  {
    "chapter": 8,
    "topic": "LiveData & StateFlow",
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
    "topic": "LiveData & StateFlow",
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
  },
  {
    "chapter": 8,
    "topic": "ViewModel & UI State",
    "source": "Ngân hàng IT4785 · Câu 1976",
    "type": "mc",
    "q": "Phát biểu nào sau đây là đúng về ViewModel?",
    "opts": [
      "ViewModel chỉ được tạo một lần trong lần đầu tiên Activity gọi onCreate, hoặc Fragment gọi onCreateView; các lần gọi lại onCreate hoặc onCreateView do cấu hình thay đổi, ViewModel sẽ không được tạo mới nữa.",
      "ViewModel sẽ được tạo mới mỗi khi ứng dụng gọi onCreate",
      "ViewModel chỉ được tạo mới một lần và không bao giờ tạo lại kể cả khi ứng dụng gọi lại onCreate"
    ],
    "ans": 0,
    "hint": "ViewModel tồn tại xuyên suốt các thay đổi cấu hình (như xoay màn hình) nhưng vẫn bị hủy khi Activity/Fragment kết thúc thực sự.",
    "exp": "<b>ViewModel</b> được lưu giữ bởi <code>ViewModelStore</code> qua các thay đổi cấu hình (xoay màn hình, đổi ngôn ngữ), nên không bị tạo mới khi <code>onCreate()</code> hoặc <code>onCreateView()</code> chạy lại do configuration change; nó chỉ bị gọi <code>onCleared()</code> khi chủ sở hữu kết thúc vĩnh viễn.",
    "id": "it4785_ch08_022"
  }
];
