window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.chapterQuestions = window.STUDY_HUB_IT4785_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4785_DATA.chapterQuestions[4] = [
  {
    "chapter": 4,
    "topic": "Đơn vị kích thước (dp, sp)",
    "source": "Ngân hàng IT4785 · Câu 1920 · Đề GK 20201 · Đề 1 · Câu 7",
    "type": "mc",
    "q": "Để đặt kích thước font chữ cho các thành phần giao diện trong Android ta nên dùng đơn vị nào sau đây?",
    "opts": [
      "pixel",
      "dp",
      "sp",
      "mm"
    ],
    "ans": 2,
    "hint": "Ôn lại mục \"UI tương tác, State & Testing (Compose)\" ở tab Học lý thuyết (Chương 4).",
    "exp": "Đáp án chính xác là: <b>sp</b>. <code>sp</code> (scale-independent pixels) tự động co giãn theo cả mật độ điểm ảnh lẫn tùy chọn cỡ chữ hệ thống của người dùng, giúp đảm bảo khả năng đọc và tiếp cận cho văn bản. Với kích thước khung/khoảng cách nên dùng <code>dp</code>, không dùng <code>px</code>.",
    "id": "it4785_ch04_006"
  },
  {
    "chapter": 4,
    "topic": "Đơn vị kích thước (dp, sp)",
    "source": "Ngân hàng IT4785 · Câu 1921",
    "type": "mc",
    "q": "Để đặt kích thước hợp lý nhất cho một view nào đó trong Android ta nên dùng đơn vị nào sau đây?",
    "opts": [
      "pixel",
      "inch",
      "mm",
      "dp"
    ],
    "ans": 3,
    "hint": "Ôn lại mục \"UI tương tác, State & Testing (Compose)\" ở tab Học lý thuyết (Chương 4).",
    "exp": "Đáp án chính xác là: <b>dp</b>. <code>dp</code> (density-independent pixels) giữ kích thước vật lý của thành phần giao diện tương đối đồng nhất trên các màn hình có mật độ điểm ảnh (dpi) khác nhau. Trong khi đó <code>sp</code> dành riêng cho cỡ chữ, còn <code>px</code> làm giao diện to/nhỏ thất thường.",
    "id": "it4785_ch04_007"
  },
  {
    "chapter": 4,
    "topic": "Tài nguyên chuỗi (strings.xml)",
    "source": "Google Android Quiz · Tạo bố cục cơ bản",
    "type": "ms",
    "q": "Tại sao bạn nên sử dụng tài nguyên chuỗi thay vì các chuỗi được mã hóa cứng trong ứng dụng? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Cách này giúp việc dịch ứng dụng của bạn trở nên dễ dàng hơn.",
      "Cách này cho phép bạn sử dụng các chuỗi dài hơn trong ứng dụng của mình.",
      "Cách này cho phép bạn áp dụng các thuộc tính màu đặc biệt cho chuỗi của mình.",
      "Cách này cho phép bạn sử dụng lại cùng một chuỗi ở nhiều vị trí trong chương trình."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Cách này giúp việc dịch ứng dụng của bạn trở nên dễ dàng hơn.</b>; <b>Cách này cho phép bạn sử dụng lại cùng một chuỗi ở nhiều vị trí trong chương trình.</b>. Tách văn bản vào <code>strings.xml</code> giúp hỗ trợ đa ngôn ngữ bằng các thư mục tài nguyên riêng và chỉ cần sửa một nơi khi cập nhật nội dung. Nó không nhằm mục đích kéo dài chuỗi hay thêm thuộc tính màu đặc biệt.",
    "id": "it4785_ch04_037"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "ms",
    "q": "Lựa chọn nào sau đây là ví dụ về lớp? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Lớp Ô tô có nhãn hiệu, mẫu xe và có thể lái",
      "Lớp Hoa có mùi hương",
      "Lớp Cún con có giống, cân nặng, tuổi và có thể sủa",
      "Lớp Giỏ hàng có kích thước, giá trị của giỏ hàng và có thể đựng mặt hàng",
      "Lớp Bài hát có lời",
      "Không có ví dụ nào là lớp."
    ],
    "ans": [
      0,
      1,
      2,
      3,
      4
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Lớp Ô tô có nhãn hiệu, mẫu xe và có thể lái</b>; <b>Lớp Hoa có mùi hương</b>; <b>Lớp Cún con có giống, cân nặng, tuổi và có thể sủa</b>; <b>Lớp Giỏ hàng có kích thước, giá trị của giỏ hàng và có thể đựng mặt hàng</b>; <b>Lớp Bài hát có lời</b>. Tất cả năm mô tả đều định nghĩa một loại đối tượng kèm các thuộc tính (dữ liệu) và hành vi (phương thức) đặc trưng, nên đều là ví dụ hợp lệ của lớp (class).",
    "id": "it4785_ch04_038"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "ms",
    "q": "Đâu là điểm khác biệt giữa lớp và bản sao? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Bạn có thể coi lớp là bản vẽ và bản sao là \"sự vật\" thực tế.",
      "Một lớp tương tự như thiết kế kiến trúc của một cây cầu và cây cầu Cổng Vàng là một ví dụ về các thiết kế đó.",
      "Lớp dùng để xác định danh mục \"sự vật\", còn bản sao dùng để xác định các thuộc tính của sự vật.",
      "Bạn có thể tạo nhiều bản sao của một lớp nhưng không thể tạo lớp từ các bản sao."
    ],
    "ans": [
      0,
      1,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Bạn có thể coi lớp là bản vẽ và bản sao là \"sự vật\" thực tế.</b>; <b>Một lớp tương tự như thiết kế kiến trúc của một cây cầu và cây cầu Cổng Vàng là một ví dụ về các thiết kế đó.</b>; <b>Bạn có thể tạo nhiều bản sao của một lớp nhưng không thể tạo lớp từ các bản sao.</b>. Lớp đóng vai trò khuôn mẫu định nghĩa thuộc tính và hành vi, còn mỗi bản sao (instance) là một đối tượng cụ thể được tạo ra từ lớp và mang giá trị riêng cho các thuộc tính đó.",
    "id": "it4785_ch04_039"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "mc",
    "q": "Đúng hay sai? Mỗi lớp MainActivity trong Android phải có một hàm main().",
    "opts": [
      "Đúng",
      "Sai"
    ],
    "ans": 1,
    "hint": "Liên hệ kiến thức mục \"UI tương tác, State & Testing (Compose)\" (Chương 4).",
    "exp": "Đáp án chính xác là: <b>Sai</b>. Ứng dụng Android không khởi chạy từ hàm <code>main()</code> trong <code>MainActivity</code> như chương trình Kotlin console. Hệ thống Android tự tạo thực thể Activity dựa trên khai báo trong <code>AndroidManifest.xml</code> và gọi các hàm vòng đời như <code>onCreate()</code>.",
    "id": "it4785_ch04_040"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "ms",
    "q": "Phương thức nào sau đây KHÔNG phải cách tạo nhận xét trong Kotlin? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Thêm // vào đầu hoặc giữa một dòng, mọi nội dung nằm sau // đều được coi là nhận xét.",
      "Đặt /* hoặc /** để bắt đầu nhận xét khối và kết thúc nhận xét đó bằng */.",
      "Dùng // để chuyển phần còn lại của hàm thành nhận xét.",
      "Dùng /* để bắt đầu một nhận xét dài một dòng."
    ],
    "ans": [
      2,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Dùng // để chuyển phần còn lại của hàm thành nhận xét.</b>; <b>Dùng /* để bắt đầu một nhận xét dài một dòng.</b>. Trong Kotlin, <code>//</code> chỉ biến phần còn lại của <b>một dòng</b> (không phải cả hàm) thành nhận xét, còn nhận xét khối <code>/* ... */</code> hoặc <code>/** ... */</code> phải có cặp đóng mở rõ ràng để ghi chú nhiều dòng.",
    "id": "it4785_ch04_041"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "ms",
    "q": "Câu nào sau đây đúng về câu lệnh có điều kiện? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Câu lệnh có điều kiện là phương thức để bạn thiết lập một điều kiện và đảm bảo mã tuân theo điều kiện chỉ thực thi nếu điều kiện đó được đáp ứng.",
      "Câu lệnh có điều kiện không yêu cầu bất kỳ từ khoá nào.",
      "Chỉ nên sử dụng câu lệnh có điều kiện chứa số nguyên làm đầu vào.",
      "Có thể dùng câu lệnh có điều kiện trong các hàm để trả về dữ liệu đầu ra dựa trên những điều kiện đã xác định trong hàm."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Câu lệnh có điều kiện là phương thức để bạn thiết lập một điều kiện và đảm bảo mã tuân theo điều kiện chỉ thực thi nếu điều kiện đó được đáp ứng.</b>; <b>Có thể dùng câu lệnh có điều kiện trong các hàm để trả về dữ liệu đầu ra dựa trên những điều kiện đã xác định trong hàm.</b>. Các lệnh này luôn cần từ khoá (như <code>if</code>, <code>else</code>, <code>when</code>) và nhận biểu thức điều kiện <code>Boolean</code> hoặc nhiều kiểu dữ liệu khác, không chỉ riêng số nguyên.",
    "id": "it4785_ch04_042"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "mc",
    "q": "Vì sao bạn nên thêm nhận xét vào mã của mình?",
    "opts": [
      "Để tự lý giải hoặc giải thích cho người khác về lý do viết mã đó theo một cách cụ thể.",
      "Mã cấu trúc, tương tự tiêu đề chương trong sách.",
      "Để chỉ ra một số phần rất quan trọng của mã.",
      "Để giải thích cho các nhà phát triển khác về cách dùng mã của bạn trong chương trình của họ.",
      "Tất cả các câu trên",
      "Không lựa chọn nào trong số trên"
    ],
    "ans": 4,
    "hint": "Liên hệ kiến thức mục \"UI tương tác, State & Testing (Compose)\" (Chương 4).",
    "exp": "Đáp án chính xác là: <b>Tất cả các câu trên</b>. Nhận xét (comment) giúp giải thích lý do của đoạn mã phức tạp, đánh dấu cấu trúc/phần quan trọng và hướng dẫn lập trình viên khác cách sử dụng API, từ đó giảm chi phí đọc hiểu và bảo trì về lâu dài.",
    "id": "it4785_ch04_043"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "ms",
    "q": "Mục nào sau đây là loại dữ liệu trong Kotlin? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "IntRange",
      "Num",
      "Int",
      "Boolean (đúng hoặc sai)"
    ],
    "ans": [
      0,
      2,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>IntRange</b>; <b>Int</b>; <b>Boolean (đúng hoặc sai)</b>. Ba kiểu này đều có sẵn trong thư viện chuẩn Kotlin để biểu diễn khoảng số nguyên, số nguyên và giá trị đúng/sai. <code>Num</code> không phải tên kiểu dữ liệu hợp lệ trong Kotlin (lớp cha số học là <code>Number</code>).",
    "id": "it4785_ch04_044"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Thêm một nút vào ứng dụng",
    "type": "ms",
    "q": "Từ khoá nào sau đây là hợp lệ khi dùng trong các câu lệnh có điều kiện trong Kotlin? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "if, else",
      "if, then, stop",
      "when",
      "repeat, finish"
    ],
    "ans": [
      0,
      2
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>if, else</b>; <b>when</b>. Kotlin dùng <code>if</code>/<code>else</code> và <code>when</code> để rẽ nhánh theo điều kiện. Các từ <code>then</code>, <code>stop</code>, <code>finish</code> không phải từ khoá điều kiện của Kotlin, còn <code>repeat</code> dùng để lặp.",
    "id": "it4785_ch04_045"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Nhận hoạt động đầu vào của người dùng trong một ứng dụng: Phần 1",
    "type": "mc",
    "q": "Câu nào sau đây đúng về tính kế thừa của lớp?",
    "opts": [
      "Tính kế thừa của lớp cho phép bạn dùng lại mã và duy trì chương trình dễ dàng hơn.",
      "Thuộc tính và hàm của (các) lớp chính sẽ dành cho lớp con.",
      "Bạn có thể xác định thuộc tính và hàm bổ sung dành riêng cho các lớp con.",
      "Bạn có thể ghi đè các thành phần của lớp mẹ trong các lớp con.",
      "Tất cả các câu trên"
    ],
    "ans": 4,
    "hint": "Liên hệ kiến thức mục \"UI tương tác, State & Testing (Compose)\" (Chương 4).",
    "exp": "Đáp án chính xác là: <b>Tất cả các câu trên</b>. Tính kế thừa cho phép lớp con tái sử dụng thuộc tính và phương thức của lớp cha, bổ sung hành vi riêng cũng như ghi đè (<code>override</code>) các thành phần được phép mở rộng. Nhờ đó mã nguồn gọn gàng, nhất quán và dễ bảo trì hơn.",
    "id": "it4785_ch04_046"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Nhận hoạt động đầu vào của người dùng trong một ứng dụng: Phần 1",
    "type": "ms",
    "q": "Câu nào sau đây đúng về lớp trừu tượng? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Các lớp này có thể được mở rộng nhờ lớp con và cung cấp hoạt động triển khai cho thành phần trừu tượng của lớp.",
      "Các lớp này triển khai toàn bộ thuộc tính và chức năng.",
      "Các lớp này có thể chứa thuộc tính trừu tượng hoặc hàm trừu tượng.",
      "Có thể tạo được bản sao của các lớp này.",
      "Các lớp này không được triển khai đầy đủ nên không thể tạo được bản sao.",
      "Cần đánh dấu bằng từ khoá open để mở rộng."
    ],
    "ans": [
      0,
      2,
      4
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Các lớp này có thể được mở rộng nhờ lớp con và cung cấp hoạt động triển khai cho thành phần trừu tượng của lớp.</b>; <b>Các lớp này có thể chứa thuộc tính trừu tượng hoặc hàm trừu tượng.</b>; <b>Các lớp này không được triển khai đầy đủ nên không thể tạo được bản sao.</b>. Vì lớp trừu tượng (<code>abstract class</code>) sinh ra để làm lớp cha nên mặc định đã kế thừa được mà không cần từ khoá <code>open</code>, đồng thời không bắt buộc triển khai sẵn toàn bộ thành phần.",
    "id": "it4785_ch04_047"
  },
  {
    "chapter": 4,
    "topic": "Kotlin cơ bản & OOP",
    "source": "Google Android Quiz · Nhận hoạt động đầu vào của người dùng trong một ứng dụng: Phần 1",
    "type": "mc",
    "q": "Làm thế nào để bạn đánh dấu một thuộc tính sẽ chỉ dùng trong lớp hiện tại?",
    "opts": [
      "Sử dụng từ khoá override .",
      "Sử dụng từ khoá val .",
      "Sử dụng từ khoá private .",
      "Sử dụng từ khoá closed .",
      "Không thể thực hiện việc này."
    ],
    "ans": 2,
    "hint": "Liên hệ kiến thức mục \"UI tương tác, State & Testing (Compose)\" (Chương 4).",
    "exp": "Đáp án chính xác là: <b>Sử dụng từ khoá private .</b>. Từ khoá phạm vi truy cập <code>private</code> giới hạn thuộc tính chỉ nhìn thấy và sử dụng bên trong chính lớp khai báo nó (tính đóng gói). <code>val</code> chỉ ngăn gán lại, <code>override</code> dùng khi ghi đè lớp cha, còn <code>closed</code> không phải từ khoá Kotlin.",
    "id": "it4785_ch04_048"
  },
  {
    "chapter": 4,
    "topic": "Gradle & Build System",
    "source": "Google Android Quiz · Lấy hoạt động đầu vào của người dùng trong một ứng dụng: Phần 2",
    "type": "ms",
    "q": "Câu nào sau đây là đúng về Gradle? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Gradle là một hệ thống xây dựng tự động mà Android Studio dùng để xây dựng ứng dụng của bạn.",
      "Gradle xử lý việc cài đặt ứng dụng của bạn trên một thiết bị.",
      "Tệp build.gradle của ứng dụng được viết bằng XML.",
      "Bạn có thể định cấu hình các tuỳ chọn dành riêng cho Android cho dự án của mình trong tệp build.gradle .",
      "Không thể thay đổi cấu hình gradle cho dự án sau khi bạn thực hiện bước đầu để tạo dự án."
    ],
    "ans": [
      0,
      1,
      3
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Gradle là một hệ thống xây dựng tự động mà Android Studio dùng để xây dựng ứng dụng của bạn.</b>; <b>Gradle xử lý việc cài đặt ứng dụng của bạn trên một thiết bị.</b>; <b>Bạn có thể định cấu hình các tuỳ chọn dành riêng cho Android cho dự án của mình trong tệp build.gradle .</b>. Tệp <code>build.gradle</code> được viết bằng Groovy hoặc Kotlin DSL (<code>build.gradle.kts</code>) chứ không phải XML, và lập trình viên vẫn có thể chỉnh sửa cấu hình Gradle bất cứ lúc nào sau khi tạo dự án.",
    "id": "it4785_ch04_051"
  },
  {
    "chapter": 4,
    "topic": "Biểu tượng & Mật độ màn hình",
    "source": "Google Android Quiz · Lấy hoạt động đầu vào của người dùng trong một ứng dụng: Phần 2",
    "type": "ms",
    "q": "Câu nào sau đây là đúng về biểu tượng ứng dụng? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Bạn chỉ cần cung cấp một ảnh bitmap duy nhất cho biểu tượng ứng dụng trong dự án để biểu tượng đó có chất lượng cao trên nhiều thiết bị Android.",
      "mdpi, hdpi, xhdpi, xxhdpi và xxxhdpi là các bộ định tính mật độ cho thư mục tài nguyên để cho biết đây là tài nguyên dùng trên thiết bị có mật độ màn hình cụ thể.",
      "Biểu tượng thích ứng bao gồm một lớp nền trước (foreground) và một lớp nền (background). Đồng thời, bạn sẽ áp dụng một mặt nạ OEM ở trên cùng.",
      "Các vectơ có thể vẽ chỉ hoạt động được trên một mật độ màn hình nhất định và không điều chỉnh được theo tỷ lệ."
    ],
    "ans": [
      1,
      2
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>mdpi, hdpi, xhdpi, xxhdpi và xxxhdpi là các bộ định tính mật độ cho thư mục tài nguyên để cho biết đây là tài nguyên dùng trên thiết bị có mật độ màn hình cụ thể.</b>; <b>Biểu tượng thích ứng bao gồm một lớp nền trước (foreground) và một lớp nền (background). Đồng thời, bạn sẽ áp dụng một mặt nạ OEM ở trên cùng.</b>. Dùng một ảnh bitmap duy nhất dễ gây mờ/vỡ trên màn hình mật độ cao, còn ảnh vectơ (vector drawable) có thể co giãn sắc nét trên mọi mật độ màn hình.",
    "id": "it4785_ch04_052"
  },
  {
    "chapter": 4,
    "topic": "Material Design & Theme",
    "source": "Google Android Quiz · Lấy hoạt động đầu vào của người dùng trong một ứng dụng: Phần 2",
    "type": "ms",
    "q": "Tại sao bạn nên sử dụng Thành phần Material (Material Components) cho thư viện Android? Chọn số lượng đáp án tuỳ ý.",
    "opts": [
      "Cung cấp các tiện ích tuân theo các nguyên tắc của Material Design, chẳng hạn như các trường văn bản và nút chuyển.",
      "Giúp mã của bạn biên dịch nhanh hơn.",
      "Cung cấp các giao diện (theme) Material mặc định mà bạn có thể dùng trực tiếp hoặc mở rộng, sau đó tuỳ chỉnh.",
      "Tự động đề xuất các cách để ứng dụng trông đẹp hơn.",
      "Giúp bạn xây dựng những trải nghiệm người dùng tuyệt đẹp nhanh chóng hơn."
    ],
    "ans": [
      0,
      2,
      4
    ],
    "hint": "Chú ý chọn TẤT CẢ các phương án đúng.",
    "exp": "Các đáp án đúng gồm: <b>Cung cấp các tiện ích tuân theo các nguyên tắc của Material Design, chẳng hạn như các trường văn bản và nút chuyển.</b>; <b>Cung cấp các giao diện (theme) Material mặc định mà bạn có thể dùng trực tiếp hoặc mở rộng, sau đó tuỳ chỉnh.</b>; <b>Giúp bạn xây dựng những trải nghiệm người dùng tuyệt đẹp nhanh chóng hơn.</b>. Đây là thư viện giao diện chuẩn giúp tái sử dụng widget và theme nhất quán. Nó không làm tăng tốc độ biên dịch mã và không tự đề xuất cách trang trí giao diện.",
    "id": "it4785_ch04_054"
  },
  {
    "chapter": 4,
    "topic": "Bố cục Jetpack Compose",
    "source": "Slide Lesson 5 · Compose Unit 2",
    "type": "mc",
    "q": "Ba thành phần bố cục cơ bản trong Jetpack Compose tương ứng với xếp dọc, xếp ngang và xếp chồng lên nhau lần lượt là:",
    "opts": [
      "Row, Column, Stack",
      "Column, Row, Box",
      "LinearVertical, LinearHorizontal, Frame",
      "VStack, HStack, ZStack"
    ],
    "ans": 1,
    "hint": "Tương đương LinearLayout(vertical), LinearLayout(horizontal) và FrameLayout.",
    "exp": "Trong Jetpack Compose: <b>Column</b> xếp dọc, <b>Row</b> xếp ngang, và <b>Box</b> xếp chồng các phần tử.",
    "id": "it4785_ch04_067"
  },
  {
    "chapter": 4,
    "topic": "Bố cục Jetpack Compose",
    "source": "Slide Lesson 5 · Compose Unit 2",
    "type": "mc",
    "q": "Thứ tự gọi các hàm trong chuỗi Modifier ở Jetpack Compose có ảnh hưởng tới giao diện không? Xét đoạn mã sau:",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "ModifierOrder.kt",
      "code": "Text(\n    text = \"Hello\",\n    modifier = Modifier\n        .padding(16.dp)\n        .background(Color.Yellow)\n)"
    },
    "opts": [
      "Không ảnh hưởng, mọi Modifier đều được gộp theo thứ tự cố định.",
      "Có ảnh hưởng: padding(16.dp) tạo khoảng trống trong suốt BÊN NGOÀI vùng nền vàng.",
      "Có ảnh hưởng: toàn bộ vùng padding 16dp đều được tô nền vàng.",
      "Lỗi biên dịch vì background() phải gọi trước padding()."
    ],
    "ans": 1,
    "hint": "Modifier được áp dụng tuần tự từ ngoài vào trong.",
    "exp": "Chuỗi <code>Modifier</code> áp dụng tuần tự từ trên xuống dưới (từ ngoài vào trong): <code>padding(16.dp)</code> thu hẹp khung trước rồi mới tô <code>background(Color.Yellow)</code>, nên nền vàng chỉ bọc sát chữ (giống margin ngoài).",
    "id": "it4785_ch04_068"
  },
  {
    "chapter": 4,
    "topic": "Quản lý trạng thái (State)",
    "source": "Slide Lesson 5 · Compose Unit 2",
    "type": "mc",
    "q": "Để giữ lại giá trị state qua các lần Recomposition VÀ vẫn sống sót khi xoay màn hình (Configuration Change) trong Jetpack Compose, ta dùng hàm nào?",
    "opts": [
      "remember { mutableStateOf(0) }",
      "rememberSaveable { mutableStateOf(0) }",
      "var count = 0",
      "mutableStateOf(0) không bọc remember"
    ],
    "ans": 1,
    "hint": "remember chỉ sống sót qua recomposition, không sống sót khi xoay màn hình.",
    "exp": "<b>rememberSaveable</b> lưu trạng thái vào Bundle nên giữ nguyên giá trị qua cả Recomposition lẫn khi Activity tạo lại do xoay màn hình.",
    "id": "it4785_ch04_069"
  },
  {
    "chapter": 4,
    "topic": "Quản lý trạng thái (State)",
    "source": "Slide Lesson 5 · Compose Unit 2",
    "type": "mc",
    "q": "Kỹ thuật State Hoisting trong Jetpack Compose là gì?",
    "opts": [
      "Đặt mọi biến trạng thái vào biến toàn cục (global variable).",
      "Di chuyển state từ Composable con lên Composable cha, truyền giá trị state xuống và callback sự kiện lên.",
      "Dùng findViewById() để đồng bộ giá trị giữa 2 TextView.",
      "Tắt cơ chế Recomposition để tăng tốc độ vẽ màn hình."
    ],
    "ans": 1,
    "hint": "Tạo ra stateless Composable dễ tái sử dụng và kiểm thử.",
    "exp": "<b>State Hoisting</b> đưa state lên tầng gọi (caller) bằng 2 tham số: giá trị hiện tại <code>value: T</code> (chảy xuống) và lambda <code>onValueChange: (T) -&gt; Unit</code> (sự kiện chảy lên).",
    "id": "it4785_ch04_070"
  },
  {
    "id": "it4785_ch04_gk261_07",
    "chapter": 4,
    "topic": "Compose State · Switch",
    "source": "Đề GK 20261 · Mã đề A · Câu 7",
    "type": "mc",
    "kind": "calc",
    "q": "Người dùng chạm vào Switch. Điều gì xảy ra?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "var notifications by remember { mutableStateOf(false) }\nRow(verticalAlignment = Alignment.CenterVertically) {\n    Switch(checked = notifications, onCheckedChange = {})\n    Text(\"Nhận thông báo\")\n}"
    },
    "opts": [
      "Switch chuyển sang bật vì người dùng đã chạm",
      "Lỗi biên dịch vì lambda onCheckedChange rỗng",
      "Switch bật và notifications tự đổi thành true",
      "Switch vẫn tắt"
    ],
    "ans": 3,
    "hint": "Kiểm tra xem callback onCheckedChange có cập nhật state notifications hay không.",
    "exp": "Đáp án đúng: <b>Switch vẫn tắt</b>. <code>Switch</code> trong Compose là thành phần có trạng thái được điều khiển (stateless/controlled) theo <code>checked = notifications</code>. Vì <code>onCheckedChange = {}</code> rỗng nên <code>notifications</code> vẫn là <code>false</code>, Switch vẫn tắt."
  },
  {
    "id": "it4785_ch04_gk261_25",
    "chapter": 4,
    "topic": "Compose UI · TextField",
    "source": "Đề GK 20261 · Mã đề A · Câu 25",
    "type": "mc",
    "kind": "theory",
    "q": "Tham số nào của <code>TextField</code> là hàm callback được gọi khi giá trị thay đổi?",
    "opts": [
      "value",
      "label",
      "onValueChange",
      "keyboardOptions"
    ],
    "ans": 2,
    "hint": "Tìm tham số bắt đầu bằng \"on...\" nhận sự kiện thay đổi giá trị.",
    "exp": "Đáp án đúng: <b>onValueChange</b>. <code>TextField</code> nhận <code>value</code> là chuỗi hiển thị hiện tại và <code>onValueChange: (String) -&gt; Unit</code> là lambda callback được gọi mỗi khi người dùng thay đổi nội dung nhập."
  },
  {
    "id": "it4785_ch04_gk261_26",
    "chapter": 4,
    "topic": "Compose UI · Checkbox",
    "source": "Đề GK 20261 · Mã đề A · Câu 26",
    "type": "mc",
    "kind": "theory",
    "q": "Trạng thái của <code>Checkbox</code> được điều khiển và cập nhật qua cặp tham số nào?",
    "opts": [
      "selected và onClick",
      "value và onValueChange",
      "enabled và onClick",
      "checked và onCheckedChange"
    ],
    "ans": 3,
    "hint": "Tương tự Switch, Checkbox quản lý trạng thái bật/tắt kiểu Boolean.",
    "exp": "Đáp án đúng: <b>checked và onCheckedChange</b>. <code>Checkbox</code> trong Compose nhận trạng thái Boolean qua <code>checked</code> và callback cập nhật trạng thái qua <code>onCheckedChange</code>."
  },
  {
    "id": "it4785_ch04_gk261_28",
    "chapter": 4,
    "topic": "Compose State · Recomposition",
    "source": "Đề GK 20261 · Mã đề A · Câu 28",
    "type": "mc",
    "kind": "calc",
    "q": "Điều gì xảy ra khi người dùng nhấn nút Roll?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "@Composable\nfun DiceResult() {\n    var result = 1\n    Column {\n        Text(\"Kết quả: $result\")\n        Button(onClick = { result = 5 }) { Text(\"Roll\") }\n    }\n}"
    },
    "opts": [
      "Text hiển thị \"Kết quả: 5\"",
      "Lỗi biên dịch",
      "Text vẫn hiển thị \"Kết quả: 1\"",
      "Ứng dụng dừng đột ngột"
    ],
    "ans": 2,
    "hint": "Kiểm tra xem biến result có được Compose theo dõi để vẽ lại UI hay không.",
    "exp": "Đáp án đúng: <b>Text vẫn hiển thị \"Kết quả: 1\"</b>. <code>var result = 1</code> là biến cục bộ thông thường, không phải Compose <code>State</code> (như <code>remember { mutableStateOf(1) }</code>). Do đó thay đổi <code>result = 5</code> không kích hoạt recomposition và UI vẫn hiển thị <code>Kết quả: 1</code>."
  },
  {
    "id": "it4785_ch04_gk261_29",
    "chapter": 4,
    "topic": "Kotlin Null Safety · Elvis operator",
    "source": "Đề GK 20261 · Mã đề A · Câu 29",
    "type": "mc",
    "kind": "calc",
    "q": "Với <code>amountInput = \"12.5x\"</code>, biến <code>amount</code> có giá trị nào?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "val amount = amountInput.toDoubleOrNull() ?: 0.0"
    },
    "opts": [
      "12.5",
      "null",
      "0.0",
      "NumberFormatException"
    ],
    "ans": 2,
    "hint": "Theo dõi kết quả của toDoubleOrNull() khi chuỗi có ký tự chữ và toán tử Elvis ?:.",
    "exp": "Đáp án đúng: <b>0.0</b>. Chuỗi <code>\"12.5x\"</code> không phải số hợp lệ nên <code>toDoubleOrNull()</code> trả về <code>null</code> (không ném ngoại lệ). Toán tử Elvis <code>?: 0.0</code> thay thế <code>null</code> bằng <code>0.0</code>."
  },
  {
    "id": "it4785_ch04_gk261_30",
    "chapter": 4,
    "topic": "Compose UI · KeyboardOptions",
    "source": "Đề GK 20261 · Mã đề A · Câu 30",
    "type": "mc",
    "kind": "theory",
    "q": "Ô nhập email cần bàn phím kiểu số và nút hành động Done. Giá trị nào đúng cho tham số <code>keyboardOptions</code>?",
    "opts": [
      "KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Done)",
      "KeyboardOptions(keyboardType = ImeAction.Done, imeAction = KeyboardType.Email)",
      "KeyboardOptions(visualTransformation = KeyboardType.Number)",
      "KeyboardOptions(imeAction = KeyboardType.Number)"
    ],
    "ans": 0,
    "hint": "Kiểm tra kỹ tên tham số và kiểu enum KeyboardType / ImeAction.",
    "exp": "Đáp án đúng: <b>KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Done)</b>. Phương án A là lựa chọn duy nhất đúng cả tên tham số lẫn kiểu dữ liệu khớp yêu cầu \"bàn phím kiểu số và nút hành động Done\" trong đề bài (<code>keyboardType = KeyboardType.Number</code>, <code>imeAction = ImeAction.Done</code>). Phương án B bị hoán đổi tên tham số và kiểu (<code>ImeAction</code> gán vào <code>keyboardType</code> và ngược lại). (Đề gốc in chữ \"Ô nhập email cần bàn phím kiểu số...\".)"
  },
  {
    "id": "it4785_ch04_gk261_31",
    "chapter": 4,
    "topic": "Compose UI · Slider state",
    "source": "Đề GK 20261 · Mã đề A · Câu 31",
    "type": "mc",
    "kind": "theory",
    "q": "Khai báo state nào phù hợp cho <code>Slider</code> có <code>valueRange = 0f..100f</code> và giá trị ban đầu 50?",
    "opts": [
      "var volume by remember { mutableIntStateOf(50) }",
      "var volume by remember { mutableFloatStateOf(50f) }",
      "var volume by remember { mutableStateOf(\"50\") }",
      "var volume = 50f"
    ],
    "ans": 1,
    "hint": "Chú ý kiểu dữ liệu của valueRange trên Slider.",
    "exp": "Đáp án đúng: <b>var volume by remember { mutableFloatStateOf(50f) }</b>. Composable <code>Slider</code> nhận giá trị kiểu <code>Float</code> (khớp <code>valueRange = 0f..100f</code>) và cần được bọc trong <code>remember</code> để kích hoạt recomposition khi kéo thanh trượt."
  },
  {
    "id": "it4785_ch04_gk261_36",
    "chapter": 4,
    "topic": "Kiểm thử Android · Unit Test",
    "source": "Đề GK 20261 · Mã đề A · Câu 36",
    "type": "mc",
    "kind": "calc",
    "q": "Giả sử <code>calculateTip</code> bị viết nhầm thành <code>return amount * tipPercent / 10</code>. Test <code>assertEquals(20.0, actual, 0.001)</code> với <code>amount = 100.0</code> và <code>tipPercent = 20.0</code> cho kết quả gì?",
    "opts": [
      "Test đạt vì có sai số cho phép 0.001",
      "Test không đạt",
      "Lỗi biên dịch",
      "Test bị bỏ qua"
    ],
    "ans": 1,
    "hint": "Tính giá trị actual từ công thức bị viết nhầm rồi so sánh với 20.0.",
    "exp": "Đáp án đúng: <b>Test không đạt</b>. Với công thức sai, <code>actual = 100.0 * 20.0 / 10 = 200.0</code>. Chênh lệch so với giá trị kỳ vọng <code>20.0</code> là <code>180.0 &gt; 0.001</code> nên assertion thất bại (test không đạt)."
  },
  {
    "id": "it4785_ch04_gk261_38",
    "chapter": 4,
    "topic": "Compose State · Property delegation",
    "source": "Đề GK 20261 · Mã đề A · Câu 38",
    "type": "mc",
    "kind": "theory",
    "q": "Với khai báo <code>var records by remember { mutableStateOf&lt;Set&lt;Any&gt;&gt;(emptySet()) }</code>, biến <code>records</code> được đọc/ghi với kiểu nào?",
    "opts": [
      "MutableState&lt;Set&lt;Any&gt;&gt;",
      "Any",
      "List&lt;Any&gt;",
      "Set&lt;Any&gt;"
    ],
    "ans": 3,
    "hint": "Phân biệt khai báo bằng dấu = và ủy quyền bằng từ khóa by.",
    "exp": "Đáp án đúng: <b>Set&lt;Any&gt;</b>. Toán tử ủy quyền thuộc tính <code>by</code> tự động gọi <code>getValue</code>/<code>setValue</code> trên <code>MutableState&lt;Set&lt;Any&gt;&gt;</code>, nên biến <code>records</code> được đọc/ghi trực tiếp với kiểu <code>Set&lt;Any&gt;</code>."
  },
  {
    "id": "it4785_ch04_gk261_39",
    "chapter": 4,
    "topic": "Compose State · Stateless Composable",
    "source": "Đề GK 20261 · Mã đề A · Câu 39",
    "type": "mc",
    "kind": "calc",
    "q": "Cho <code>Counter</code> stateless (nút hiển thị <code>\"Count: $count\"</code> và gọi <code>onIncrement</code> khi nhấn). Người dùng nhấn mỗi nút 3 lần. Ba nút hiển thị gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "@Composable\nfun CounterApp() {\n    var counter1 by remember { mutableIntStateOf(1) }\n    var counter2 by remember { mutableIntStateOf(1) }\n    var counter3 by remember { mutableIntStateOf(2) }\n    Column {\n        Counter(\"Đếm số tự nhiên\", counter1) {}\n        Counter(\"Đếm số lẻ\", counter2) {}\n        Counter(\"Đếm số chẵn\", counter3) {}\n    }\n}"
    },
    "opts": [
      "Count: 4, Count: 4, Count: 5",
      "Count: 3, Count: 3, Count: 3",
      "Count: 1, Count: 1, Count: 2",
      "Count: 4, Count: 4, Count: 4"
    ],
    "ans": 2,
    "hint": "Kiểm tra nội dung các lambda trailing {} được truyền vào từng Counter.",
    "exp": "Đáp án đúng: <b>Count: 1, Count: 1, Count: 2</b>. Cả ba lời gọi <code>Counter(...)</code> đều truyền lambda <code>onIncrement</code> rỗng <code>{}</code> nên không có state nào thay đổi khi nhấn. Giá trị hiển thị vẫn giữ nguyên ban đầu: <code>1, 1, 2</code>."
  },
  {
    "id": "it4785_ch04_gk261_40",
    "chapter": 4,
    "topic": "Compose UI · PasswordVisualTransformation",
    "source": "Đề GK 20261 · Mã đề A · Câu 40",
    "type": "mc",
    "kind": "calc",
    "q": "Người dùng nhập <code>\"abc123\"</code> vào ô mật khẩu. Lệnh <code>Text(\"Độ dài: ${password.length}, giá trị: $password\")</code> hiển thị nội dung gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "code": "var password by remember { mutableStateOf(\"\") }\nTextField(\n    value = password,\n    onValueChange = { password = it },\n    singleLine = true,\n    visualTransformation = PasswordVisualTransformation()\n)\nText(\"Độ dài: ${password.length}, giá trị: $password\")"
    },
    "opts": [
      "Độ dài: 6, giá trị: ••••••",
      "Độ dài: 0, giá trị: (rỗng)",
      "Không hiển thị gì vì singleLine = true",
      "Độ dài: 6, giá trị: abc123"
    ],
    "ans": 3,
    "hint": "VisualTransformation chỉ tác động lên lớp hiển thị hay thay đổi cả dữ liệu state?",
    "exp": "Đáp án đúng: <b>Độ dài: 6, giá trị: abc123</b>. <code>PasswordVisualTransformation()</code> chỉ thay đổi cách hiển thị ký tự thành dấu chấm bên trong <code>TextField</code>, không mã hóa hay thay đổi chuỗi gốc lưu trong state <code>password</code>. Do đó <code>Text</code> bên dưới vẫn in ra giá trị thật <code>abc123</code> với độ dài 6."
  }
];
