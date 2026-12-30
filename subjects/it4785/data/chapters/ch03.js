window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[3] = [
  {
    "chapter": 3,
    "topic": "APK & Gradle Build",
    "source": "Ngân hàng IT4785 · Câu 1913",
    "type": "mc",
    "q": "APK là viết tắt của?",
    "opts": [
      "Android Package",
      "Android Proprietary Kit",
      "Application Program Kit",
      "Application Package"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"APK & Gradle Build\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Android Package</b>. APK là viết tắt của <b>Android Package</b>, định dạng tệp đóng gói dùng để phân phối và cài đặt ứng dụng trên hệ điều hành Android (chứa mã DEX, tài nguyên, manifest và thư viện native).",
    "id": "it4785_ch03_001"
  },
  {
    "chapter": 3,
    "topic": "Gỡ lỗi & Logcat",
    "source": "Ngân hàng IT4785 · Câu 1914",
    "type": "mc",
    "q": "Breakpoint trong android là gì?",
    "opts": [
      "Ngắt chương trình (Breaks the application)",
      "Ngắt chế độ phát triển (Breaks the development code)",
      "Ngắt các lệnh đang thực thi (Breaks the execution)",
      "Không có phương án ở trên."
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Gỡ lỗi & Logcat\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Ngắt các lệnh đang thực thi (Breaks the execution)</b>. Breakpoint (điểm dừng) cho phép tạm dừng quá trình thực thi tại một dòng mã cụ thể khi gỡ lỗi, giúp lập trình viên kiểm tra giá trị biến và luồng chạy từng bước mà không làm hỏng mã nguồn.",
    "id": "it4785_ch03_002"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 15282",
    "type": "mc",
    "q": "Tập tin nào chịu trách nhiệm thiết lập các quyền, Activity, Service, BroadCast Receiver,…cho ứng dụng?",
    "opts": [
      "AndroidManifest",
      "MainLayout",
      "MainActivity",
      "Resource"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>AndroidManifest</b>. <code>AndroidManifest.xml</code> là tệp khai báo thông tin cốt lõi của ứng dụng với hệ thống Android: tên gói, quyền (permissions), các thành phần <code>Activity</code>, <code>Service</code>, <code>BroadcastReceiver</code>, <code>ContentProvider</code> và intent filter.",
    "id": "it4785_ch03_003"
  },
  {
    "chapter": 3,
    "topic": "AndroidManifest.xml",
    "source": "Ngân hàng IT4785 · Câu 1935",
    "type": "mc",
    "q": "Tham số android:maxSdkVersion trong file AndroidManifest.xml không được khuyến khích sử dụng?",
    "opts": [
      "Đúng",
      "Sai"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"AndroidManifest.xml\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Đúng</b>. Google không khuyến khích đặt <code>android:maxSdkVersion</code> vì khi người dùng nâng cấp lên phiên bản Android cao hơn giá trị này, hệ thống có thể tự động gỡ ứng dụng hoặc ẩn ứng dụng trên Google Play. Ngoại lệ phổ biến chỉ áp dụng cho một số quyền cũ bằng <code>android:maxSdkVersion</code> trên thẻ <code>&lt;uses-permission&gt;</code>.",
    "id": "it4785_ch03_004"
  },
  {
    "chapter": 3,
    "topic": "AndroidManifest.xml",
    "source": "Ngân hàng IT4785 · Câu 1938",
    "type": "mc",
    "q": "Thành phần nào nằm trong file AndroidManifest.xml?",
    "opts": [
      "Source code",
      "List of strings used in the app",
      "Permission that the application requires",
      "List of accounts"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"AndroidManifest.xml\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Permission that the application requires</b>. <code>AndroidManifest.xml</code> khai báo các quyền mà ứng dụng yêu cầu thông qua thẻ <code>&lt;uses-permission&gt;</code>. Mã nguồn nằm trong thư mục <code>java</code>/<code>kotlin</code>, còn chuỗi văn bản được quản lý ở <code>res/values/strings.xml</code>.",
    "id": "it4785_ch03_005"
  },
  {
    "chapter": 3,
    "topic": "APK & Gradle Build",
    "source": "Ngân hàng IT4785 · Câu 1939",
    "type": "mc",
    "q": "Thành phần nào sau đây không phải là một trong 3 thành phần chính của APK?",
    "opts": [
      "Webkit",
      "Native libraries",
      "Resources",
      "Dalvik Executable"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"APK & Gradle Build\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Webkit</b>. Ba thành phần chính của tệp APK gồm mã bytecode thực thi (<code>.dex</code> / Dalvik Executable), tài nguyên đã biên dịch (Resources) và thư viện native (<code>lib/</code>). WebKit là engine trình duyệt của hệ thống, không được đóng gói làm thành phần chính trong mỗi APK.",
    "id": "it4785_ch03_006"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 1946",
    "type": "mc",
    "q": "Cấu trúc mặc định của code template Empty Activity không có thành phần nào sau đây?",
    "opts": [
      "Thư mục res",
      "Thư mục java",
      "Thư mục config",
      "File AndroidManifest.xml"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Thư mục config</b>. Template dự án mặc định chứa <code>AndroidManifest.xml</code>, thư mục mã nguồn (<code>java</code> hoặc <code>kotlin</code>) và thư mục tài nguyên <code>res</code>. Thư mục <code>config</code> không tồn tại trong cấu trúc chuẩn của Empty Activity.",
    "id": "it4785_ch03_007"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 1952",
    "type": "mc",
    "q": "File xml nào chứa tất cả text mà ứng dụng của bạn sử dụng?",
    "opts": [
      "string.xml",
      "texts.xml",
      "strings.xml",
      "array.xml"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>strings.xml</b>. Theo chuẩn Android, mọi chuỗi văn bản hiển thị nên được đặt trong tệp <code>res/values/strings.xml</code> để dễ tái sử dụng và bản địa hóa đa ngôn ngữ. Lưu ý đúng tên tệp ở dạng số nhiều là <code>strings.xml</code>.",
    "id": "it4785_ch03_008"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 1955",
    "type": "mc",
    "q": "Phát biểu nào sau đây về lớp R trong Android là đúng?",
    "opts": [
      "Được người lập trình định nghĩa để truy cập vào các thành phần trong tài nguyên của ứng dụng (resource)",
      "R là lớp được Android tạo ra để quản lý cho tất cả các tài nguyên của một ứng dụng cụ thể. Người lập trình có thể truy cập vào các thành phần trong tài nguyên của ứng dụng thông qua lớp R.",
      "R là lớp được người lập trình tạo ra để định nghĩa cho tất cả các tài nguyên của một ứng dụng cụ thể. Người lập trình có thể truy cập vào các thành phần trong resource của ứng dụng thông qua lớp R.",
      "Có thể xóa lớp R đi nếu không cần dùng đến nó."
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>R là lớp được Android tạo ra để quản lý cho tất cả các tài nguyên của một ứng dụng cụ thể. Người lập trình có thể truy cập vào các thành phần trong tài nguyên của ứng dụng thông qua lớp R.</b>. Lớp <code>R</code> do công cụ build Android tự động sinh ra để ánh xạ toàn bộ tài nguyên trong <code>res/</code> sang các mã ID số nguyên duy nhất (như <code>R.string.app_name</code>, <code>R.drawable.ic_launcher</code>). Lập trình viên không tự viết hay xóa lớp này.",
    "id": "it4785_ch03_009"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 1957 · Đề GK 20201 · Đề 1 · Câu 14 · Đề GK 20231 · #f2e",
    "type": "mc",
    "q": "Muốn thiết lập Activity nào chạy đầu tiên thì thiết lập ở đâu?",
    "opts": [
      "Trong file java tương ứng với Activity đó",
      "Trong file AndroidManifest.xml",
      "Thiết lập trong file layout chính",
      "Đặt tên là MainActivity"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Trong file AndroidManifest.xml</b>. Activity khởi chạy đầu tiên được xác định trong <code>AndroidManifest.xml</code> bằng cách gắn <code>&lt;intent-filter&gt;</code> chứa action <code>MAIN</code> và category <code>LAUNCHER</code>. Tên lớp <code>MainActivity</code> chỉ là quy ước đặt tên, không quyết định màn hình mở đầu.",
    "id": "it4785_ch03_010"
  },
  {
    "chapter": 3,
    "topic": "Gỡ lỗi & Logcat",
    "source": "Ngân hàng IT4785 · Câu 1949",
    "type": "mc",
    "q": "Để xem logcat với lệnh Log.d() ta cần chọn bộ lọc Log levels là gì?",
    "opts": [
      "Debug hoặc Verbose",
      "Info",
      "Warning",
      "Error"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Gỡ lỗi & Logcat\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Debug hoặc Verbose</b>. Lệnh <code>Log.d()</code> ghi log ở mức <b>Debug</b> nên bộ lọc Logcat phải đặt từ mức Debug trở xuống (Debug hoặc Verbose). Các mức Info, Warning và Error có độ ưu tiên cao hơn nên sẽ ẩn log Debug.",
    "id": "it4785_ch03_011"
  },
  {
    "chapter": 3,
    "topic": "Gỡ lỗi & Logcat",
    "source": "Ngân hàng IT4785 · Câu 1974",
    "type": "mc",
    "q": "Giá trị của port là bao nhiêu nếu cấu hình của thiết bị được thiết lập mặc định không thay đổi gì trong câu lệnh sau? adb connect 192.168.0.10:port",
    "opts": [
      "80",
      "443",
      "5555",
      "8080"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"Gỡ lỗi & Logcat\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>5555</b>. Khi kết nối ADB qua mạng TCP/IP với thiết bị Android chưa đổi cấu hình, cổng mặc định luôn là <code>5555</code>. Các cổng 80, 443 và 8080 thường dùng cho dịch vụ HTTP/HTTPS.",
    "id": "it4785_ch03_012"
  },
  {
    "chapter": 3,
    "topic": "Gỡ lỗi & Logcat",
    "source": "Ngân hàng IT4785 · Câu 1975",
    "type": "mc",
    "q": "Kỹ thuật debug chương trình nào sau đây phù hợp nhất với việc debug một chương trình có nhiều tiến trình chạy song song trong Android?",
    "opts": [
      "Đặt breakpoint và chạy từng dòng lệnh",
      "Ghi thông tin cần debug ra cửa sổ logcat và quan sát cửa sổ logcat",
      "Toast thông tin cần debug lên màn hình thiết bị và quan sát",
      "Log thông tin cần debug ra file lưu trên thiết bị"
    ],
    "ans": 1,
    "hint": "Ôn lại mục \"Gỡ lỗi & Logcat\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Ghi thông tin cần debug ra cửa sổ logcat và quan sát cửa sổ logcat</b>. Logcat sử dụng bộ đệm log hệ thống an toàn đa tiến trình/đa luồng, tự động gắn PID, TID và timestamp theo thời gian thực mà không gây xung đột ghi file hay làm sai lệch thời gian thực thi như breakpoint.",
    "id": "it4785_ch03_013"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 15416",
    "type": "mc",
    "q": "Việc thiết lập activity mở đầu khi chạy ứng dụng được thực hiện trong file nào?",
    "opts": [
      "Thiết lập trong file AndroidManifest.xml",
      "Thiết lập trong file MainActivity.java",
      "Thiết lập trong file build.config",
      "Thiết lập trong file strings.xml"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Thiết lập trong file AndroidManifest.xml</b>. Điểm vào (launcher Activity) khi người dùng chạm biểu tượng ứng dụng luôn được cấu hình trong <code>AndroidManifest.xml</code> thông qua <code>intent-filter</code> với <code>android.intent.action.MAIN</code> và <code>android.intent.category.LAUNCHER</code>.",
    "id": "it4785_ch03_015"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 15432",
    "type": "mc",
    "q": "Thư mục res không chứa kiểu file tài nguyên nào của một project Android?",
    "opts": [
      "File cấu hình các thư viện sử dụng trong project.",
      "File định nghĩa cấu trúc menu",
      "File định nghĩa các giá trị dùng chung",
      "File định nghĩa các chuỗi ký tự dùng chung"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>File cấu hình các thư viện sử dụng trong project.</b>. Thư mục <code>res/</code> chỉ chứa tài nguyên giao diện và dữ liệu như layout, drawable, menu (<code>res/menu</code>), chuỗi (<code>strings.xml</code>) và giá trị dùng chung (<code>values/</code>). Khai báo thư viện phụ thuộc nằm trong các tệp Gradle (<code>build.gradle.kts</code> / <code>libs.versions.toml</code>).",
    "id": "it4785_ch03_017"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Ngân hàng IT4785 · Câu 15431",
    "type": "mc",
    "q": "Đâu là công cụ chính thức để phát triển ứng dụng Android hiện nay?",
    "opts": [
      "Android Studio",
      "Eclipse",
      "Visual Studio Code",
      "NetBeans"
    ],
    "ans": 0,
    "hint": "Ôn lại mục \"Cấu trúc Project & Tài nguyên\" ở tab Học lý thuyết (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Android Studio</b>. <b>Android Studio</b> (dựa trên IntelliJ IDEA) là IDE chính thức do Google phát triển và duy trì cho lập trình Android. Eclipse từng dùng trước đây nhưng đã ngừng hỗ trợ chính thức plugin ADT từ lâu.",
    "id": "it4785_ch03_018"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Tạo ứng dụng Android đầu tiên của bạn",
    "type": "mc",
    "q": "IDE nghĩa là gì?",
    "opts": [
      "Integrated Development Environment (Môi trường phát triển tích hợp)",
      "Independent Design Environment (Môi trường thiết kế độc lập)",
      "Ideal Developer Environment (Môi trường lý tưởng cho nhà phát triển)",
      "Intelligent Design Environment (Môi trường thiết kế thông minh)"
    ],
    "ans": 0,
    "hint": "Liên hệ kiến thức mục \"Cấu trúc Project & Tài nguyên\" (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Integrated Development Environment (Môi trường phát triển tích hợp)</b>. IDE (Integrated Development Environment) tích hợp trình soạn thảo mã, trình biên dịch, công cụ gỡ lỗi, quản lý build Gradle và trình mô phỏng thiết bị trong một ứng dụng duy nhất như Android Studio.",
    "id": "it4785_ch03_019"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Tạo ứng dụng Android đầu tiên của bạn",
    "type": "ms",
    "q": "Sử dụng Android Studio có ưu điểm nào? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Có thể giúp bạn tránh lỗi chính tả và các lỗi khác trong mã của mình.",
      "Đi kèm với thiết bị ảo có tên là trình mô phỏng với khả năng chạy ứng dụng của bạn.",
      "Có thể cho bạn xem trước theo thời gian thực giao diện của ứng dụng trong khi bạn lập trình.",
      "Có thể tự động dịch ứng dụng của bạn sang các ngôn ngữ khác."
    ],
    "ans": [
      0,
      1,
      2
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Có thể giúp bạn tránh lỗi chính tả và các lỗi khác trong mã của mình.</b>; <b>Đi kèm với thiết bị ảo có tên là trình mô phỏng với khả năng chạy ứng dụng của bạn.</b>; <b>Có thể cho bạn xem trước theo thời gian thực giao diện của ứng dụng trong khi bạn lập trình.</b>. IDE cung cấp gợi ý mã, kiểm tra lỗi tức thời, trình mô phỏng (Emulator) và cửa sổ xem trước giao diện. Android Studio không tự động dịch ứng dụng sang ngôn ngữ khác mà lập trình viên cần tự bản địa hoá tài nguyên chuỗi.",
    "id": "it4785_ch03_020"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Tạo ứng dụng Android đầu tiên của bạn",
    "type": "mc",
    "q": "\"Minimum SDK\" (SDK tối thiểu) đề cập đến điều gì trong dự án Android Studio?",
    "opts": [
      "Dung lượng lưu trữ tối thiểu mà ứng dụng của bạn cần để tải xuống",
      "Số lượng thiết bị tối thiểu mà ứng dụng của bạn có thể truy cập",
      "Tốc độ tải xuống tối thiểu mà ứng dụng của bạn cần",
      "Phiên bản Android tối thiểu mà ứng dụng của bạn có thể chạy trên đó"
    ],
    "ans": 3,
    "hint": "Liên hệ kiến thức mục \"Cấu trúc Project & Tài nguyên\" (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Phiên bản Android tối thiểu mà ứng dụng của bạn có thể chạy trên đó</b>. <code>minSdk</code> (Minimum SDK) xác định cấp API/phiên bản Android thấp nhất mà ứng dụng hỗ trợ cài đặt và chạy. Thiết bị có phiên bản Android thấp hơn mức này sẽ không thể tải hoặc cài ứng dụng từ Google Play.",
    "id": "it4785_ch03_021"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Tạo ứng dụng Android đầu tiên của bạn",
    "type": "mc",
    "q": "Mục đích của việc sử dụng thiết bị ảo hoặc trình mô phỏng trong Android Studio là gì?",
    "opts": [
      "Hiển thị nhiều thông báo lỗi cho người dùng",
      "Thử nghiệm an toàn với mã ứng dụng",
      "Thử nghiệm ứng dụng của bạn trên một thiết bị mà không cần có thiết bị thực tế đó",
      "Xem ứng dụng của bạn hiển thị như thế nào trong trình duyệt web"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Cấu trúc Project & Tài nguyên\" (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Thử nghiệm ứng dụng của bạn trên một thiết bị mà không cần có thiết bị thực tế đó</b>. Android Emulator (AVD) mô phỏng phần cứng và hệ điều hành của nhiều dòng điện thoại, máy tính bảng ngay trên máy tính, giúp kiểm thử giao diện và hành vi ứng dụng trên nhiều kích thước màn hình và phiên bản API mà không cần thiết bị thật.",
    "id": "it4785_ch03_022"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Tạo ứng dụng Android đầu tiên của bạn",
    "type": "ms",
    "q": "Trong Android Studio, mẫu dự án có ưu điểm gì? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Giúp Android Studio tải tệp xuống nhanh hơn.",
      "Giúp bắt đầu xây dựng một ứng dụng mới nhanh hơn.",
      "Cung cấp cấu trúc tuân theo các phương pháp hay nhất.",
      "Là cách duy nhất để xây dựng ứng dụng xem trước được trong Android Studio.",
      "Giúp ít xảy ra lỗi trong quá trình xây dựng một ứng dụng mới bằng cách điền sẵn một số mã ứng dụng vào dự án."
    ],
    "ans": [
      1,
      2,
      4
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Giúp bắt đầu xây dựng một ứng dụng mới nhanh hơn.</b>; <b>Cung cấp cấu trúc tuân theo các phương pháp hay nhất.</b>; <b>Giúp ít xảy ra lỗi trong quá trình xây dựng một ứng dụng mới bằng cách điền sẵn một số mã ứng dụng vào dự án.</b>. Mẫu dự án tạo sẵn cấu trúc thư mục chuẩn và mã khởi tạo để lập trình viên tập trung vào logic ứng dụng. Nó không làm tăng tốc độ tải tệp và không phải cách duy nhất để xem trước giao diện trong Android Studio.",
    "id": "it4785_ch03_023"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Tạo ứng dụng Android đầu tiên của bạn",
    "type": "mc",
    "q": "Làm cách nào để tạo một dự án mới trong Android Studio?",
    "opts": [
      "A. Đăng xuất khỏi Android Studio, rồi chuyển đến thư mục dự án của bạn để tìm hướng dẫn.",
      "B. Nếu bạn đã có sẵn một dự án đang mở, hãy chọn File (Tệp) &gt; New (Mới) &gt; New Project (Dự án mới) trong trình đơn của Android Studio.",
      "C. Trong cửa sổ \"Welcome to Android Studio\" (Chào mừng bạn đến với Android Studio), hãy nhấp vào \"Start a new Android Studio project\" (Bắt đầu dự án Android Studio mới).",
      "D. Tạo một tệp mới trên máy tính của bạn và đặt tiêu đề là \"New Android Studio Project\" (Dự án Android Studio mới).",
      "Cả B và C đều là cách tạo dự án mới trong Android Studio.",
      "Không lựa chọn nào trong số trên"
    ],
    "ans": 4,
    "hint": "Liên hệ kiến thức mục \"Cấu trúc Project & Tài nguyên\" (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Cả B và C đều là cách tạo dự án mới trong Android Studio.</b>. Android Studio hỗ trợ hai lối tạo dự án chuẩn: từ màn hình Welcome chọn tạo dự án mới (Start a new Android Studio project / New Project), hoặc khi đang mở sẵn dự án thì vào trình đơn <code>File &gt; New &gt; New Project</code>.",
    "id": "it4785_ch03_024"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Bài 4: Xây dựng ứng dụng Android đầu tiên",
    "type": "mc",
    "q": "Từ khoá lateinit trong khai báo biến thể hiện điều gì trong mã Kotlin?",
    "opts": [
      "Biến này không bao giờ được khởi tạo.",
      "Biến này chỉ được khởi tạo trong thời gian chạy ứng dụng.",
      "Biến này được tự động khởi chạy tới null .",
      "Biến này sẽ được khởi tạo sau. Tôi hứa!"
    ],
    "ans": 3,
    "hint": "Liên hệ kiến thức mục \"Cấu trúc Project & Tài nguyên\" (Chương 3).",
    "exp": "Đáp án chính xác là: <b>Biến này sẽ được khởi tạo sau. Tôi hứa!</b>. <code>lateinit</code> (chỉ dùng với <code>var</code> kiểu không null và không nguyên thủy) báo cho trình biên dịch Kotlin biết biến sẽ được gán giá trị sau trước khi sử dụng lần đầu, ví dụ trong hàm khởi tạo vòng đời thay vì ngay lúc khai báo.",
    "id": "it4785_ch03_028"
  },
  {
    "chapter": 3,
    "topic": "APK & Gradle Build",
    "source": "Google Android Quiz · Bài 4: Xây dựng ứng dụng Android đầu tiên",
    "type": "mc",
    "q": "Cấu hình Gradle nào cho biết cấp API gần đây nhất mà ứng dụng của bạn đã được kiểm thử?",
    "opts": [
      "minSdkVersion",
      "compileSdkVersion",
      "targetSdkVersion",
      "testSdkVersion"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"APK & Gradle Build\" (Chương 3).",
    "exp": "Đáp án chính xác là: <b>targetSdkVersion</b>. <code>targetSdkVersion</code> (nay thường viết <code>targetSdk</code>) khai báo cấp API cao nhất mà ứng dụng đã được kiểm thử tương thích để hệ thống áp dụng các thay đổi hành vi phù hợp. Khác với <code>minSdkVersion</code> (tối thiểu để chạy) và <code>compileSdkVersion</code> (phiên bản API dùng lúc biên dịch).",
    "id": "it4785_ch03_029"
  },
  {
    "chapter": 3,
    "topic": "Cấu trúc Project & Tài nguyên",
    "source": "Google Android Quiz · Bài 4: Xây dựng ứng dụng Android đầu tiên",
    "type": "mc",
    "q": "Công cụ hỗ trợ tiếp cận nào sau đây được tích hợp trong hầu hết thiết bị Android?",
    "opts": [
      "Trong Android Studio, Refactor (Tái cấu trúc) &gt; Add RTL support where possible (Thêm tính năng hỗ trợ RTL nếu có)",
      "Accessibility Scanner (Trình quét hỗ trợ tiếp cận)",
      "TalkBack",
      "Lint (Tìm lỗi mã nguồn)"
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"Cấu trúc Project & Tài nguyên\" (Chương 3).",
    "exp": "Đáp án chính xác là: <b>TalkBack</b>. <b>TalkBack</b> là trình đọc màn hình tích hợp sẵn trên hầu hết thiết bị Android, đọc to nội dung và hỗ trợ cử chỉ cho người khiếm thị. Accessibility Scanner và Lint là công cụ kiểm tra khi phát triển, còn RTL là tính năng bố cục từ phải sang trái.",
    "id": "it4785_ch03_030"
  },
  {
    "chapter": 3,
    "topic": "Jetpack Compose cơ bản",
    "source": "Slide Lesson 4 · Compose Unit 1",
    "type": "mc",
    "q": "Trong Jetpack Compose, annotation nào bắt buộc phải gắn trên một hàm Kotlin để hàm đó mô tả một phần giao diện (UI)?",
    "opts": [
      "@Preview",
      "@Composable",
      "@UiElement",
      "@RenderView"
    ],
    "ans": 1,
    "hint": "Mọi Composable function đều bắt đầu bằng annotation này và tên hàm viết kiểu PascalCase.",
    "exp": "<b>@Composable</b> báo cho Compose compiler biết hàm sẽ chuyển đổi dữ liệu thành các phần tử UI.",
    "id": "it4785_ch03_031"
  },
  {
    "chapter": 3,
    "topic": "Jetpack Compose cơ bản",
    "source": "Slide Lesson 4 · Compose Unit 1",
    "type": "mc",
    "q": "Annotation nào cho phép xem trước giao diện Composable trực tiếp trong Android Studio mà không cần chạy lên máy ảo hay thiết bị thật?",
    "opts": [
      "@Preview",
      "@ShowUI",
      "@ComposablePreview",
      "@DesignTime"
    ],
    "ans": 0,
    "hint": "Gắn kèm với @Composable trên hàm không tham số (hoặc có giá trị mặc định).",
    "exp": "<b>@Preview</b> hiển thị bản xem trước UI ngay trong cửa sổ Design/Split của Android Studio.",
    "id": "it4785_ch03_032"
  },
  {
    "chapter": 3,
    "topic": "Jetpack Compose cơ bản",
    "source": "Slide Lesson 4 · Compose Unit 1",
    "type": "ms",
    "q": "Chọn TẤT CẢ các phát biểu ĐÚNG về hàm @Composable trong Jetpack Compose:",
    "opts": [
      "Tên hàm Composable theo quy ước viết kiểu PascalCase (chữ cái đầu mỗi từ viết hoa).",
      "Một hàm Composable có thể gọi các hàm Composable khác bên trong thân hàm.",
      "Mọi hàm Composable bắt buộc phải trả về đối tượng View.",
      "Có thể gọi trực tiếp hàm @Composable từ bên trong hàm main() thông thường."
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Composable không trả về View và chỉ gọi được từ bên trong một Composable khác.",
    "exp": "Hàm <code>@Composable</code> không trả về kiểu <code>View</code> (thường trả về <code>Unit</code>), viết PascalCase, và chỉ có thể gọi từ một ngữ cảnh Composable khác.",
    "id": "it4785_ch03_033"
  },
  {
    "id": "it4785_ch03_gk261_22",
    "chapter": 3,
    "topic": "Jetpack Compose · remember",
    "source": "Đề GK 20261 · Mã đề A · Câu 22",
    "type": "mc",
    "kind": "theory",
    "q": "Trong <code>var result by remember { mutableStateOf(1) }</code>, hàm <code>remember</code> có vai trò gì?",
    "opts": [
      "Tạo state quan sát được",
      "Cho phép đọc/ghi trực tiếp như một biến",
      "Cập nhật cây UI",
      "Lưu object qua các lần recomposition"
    ],
    "ans": 3,
    "hint": "Phân biệt vai trò của remember, mutableStateOf và từ khóa by.",
    "exp": "Đáp án đúng: <b>Lưu object qua các lần recomposition</b>. <code>mutableStateOf(1)</code> tạo state quan sát được, từ khóa <code>by</code> ủy quyền để đọc/ghi trực tiếp như biến, còn <code>remember</code> lưu giữ đối tượng state đó qua các lần recomposition để không bị khởi tạo lại."
  },
  {
    "id": "it4785_ch03_gk261_23",
    "chapter": 3,
    "topic": "Jetpack Compose · Layout cơ bản",
    "source": "Đề GK 20261 · Mã đề A · Câu 23",
    "type": "mc",
    "kind": "theory",
    "q": "Layout composable nào sắp xếp các phần tử con theo chiều ngang?",
    "opts": [
      "Box",
      "Column",
      "Row",
      "Nest"
    ],
    "ans": 2,
    "hint": "Nhớ 3 layout composable cơ bản trong Compose.",
    "exp": "Đáp án đúng: <b>Row</b>. Trong Jetpack Compose: <code>Row</code> xếp con theo chiều ngang, <code>Column</code> xếp con theo chiều dọc, và <code>Box</code> xếp chồng các con lên nhau."
  },
  {
    "id": "it4785_ch03_gk261_24",
    "chapter": 3,
    "topic": "Tài nguyên Android · strings.xml",
    "source": "Đề GK 20261 · Mã đề A · Câu 24",
    "type": "mc",
    "kind": "theory",
    "q": "Tài nguyên chuỗi <code>app_name</code> trong <code>res/values/strings.xml</code> được tham chiếu trong mã như thế nào?",
    "opts": [
      "R.drawable.app_name",
      "res.values.app_name",
      "R.string.app_name",
      "strings.app_name"
    ],
    "ans": 2,
    "hint": "Cú pháp truy cập tài nguyên chuỗi qua lớp R.",
    "exp": "Đáp án đúng: <b>R.string.app_name</b>. Các tài nguyên chuỗi trong <code>res/values/strings.xml</code> được truy cập thông qua lớp <code>R</code> theo cú pháp <code>R.string.&lt;tên_chuỗi&gt;</code>, tức là <code>R.string.app_name</code>."
  },
  {
    "id": "it4785_ch03_gk261_37",
    "chapter": 3,
    "topic": "Jetpack Compose · Annotation",
    "source": "Đề GK 20261 · Mã đề A · Câu 37",
    "type": "mc",
    "kind": "theory",
    "q": "Trong Jetpack Compose, hàm mô tả giao diện người dùng được đánh dấu bằng chú thích nào?",
    "opts": [
      "@Preview",
      "@Composable",
      "@Compose",
      "@UIElement"
    ],
    "ans": 1,
    "hint": "Phân biệt annotation đánh dấu hàm UI và annotation xem trước trong Android Studio.",
    "exp": "Đáp án đúng: <b>@Composable</b>. Annotation <code>@Composable</code> báo cho Compose compiler rằng hàm đó mô tả một phần giao diện người dùng."
  }
];
