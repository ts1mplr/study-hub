window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.oldExams = [
  // =========================================================================
  // PHẦN A: 8 Bài tập Hoàn thiện Mã nguồn (Code Completion) từ Ngân hàng HUST
  // =========================================================================
  {
    id: "it4785_old_001",
    chapter: 10,
    topic: "Code Completion · SQLite execSQL",
    source: "Ngân hàng IT4785 (điền code) · Câu 15423",
    type: "sa",
    saMode: "text",
    q: "Hoàn thành lệnh xóa bản ghi trong bảng <code>tblUsers</code> theo danh sách <code>listUsernames</code>. Điền tên <b>phương thức</b> của đối tượng <code>db</code> (kiểu <code>SQLiteDatabase</code>) vào chỗ trống <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "DeleteUsers.java",
      code: "for (String username : listUsernames) {\n    db./*[1]*/(\"delete from tblUsers where username = '\" + username + \"'\");\n}"
    },
    ans: "execSQL",
    acceptText: ["execsql"],
    disp: "execSQL",
    hint: "Phương thức dùng để thực thi câu lệnh SQL không trả về dữ liệu (INSERT, UPDATE, DELETE, CREATE TABLE).",
    exp: "<b>db.execSQL(sql)</b> thực thi trực tiếp một câu lệnh SQL không trả về tập kết quả (như <code>DELETE</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>CREATE TABLE</code>)."
  },
  {
    id: "it4785_old_002",
    chapter: 9,
    topic: "Code Completion · AsyncTask Generic",
    source: "Ngân hàng IT4785 (điền code) · Câu 15424",
    type: "sa",
    saMode: "text",
    q: "Khai báo lớp <code>SlowTask</code> kế thừa <code>AsyncTask</code> để tải file với: Tham số là địa chỉ file (<code>String</code>), Tiến trình là số byte đã tải (<code>int</code>), Kết quả trả về (<code>boolean</code>). Điền <b>danh sách 3 kiểu dữ liệu Generic</b> cách nhau bởi dấu phẩy vào chỗ trống <code>/*[?]*/</code> (chú ý phân biệt lớp Wrapper):",
    visual: {
      kind: "code",
      lang: "java",
      title: "SlowTask.java",
      code: "private class SlowTask extends AsyncTask</*[?]*/ > {\n    @Override\n    protected Boolean doInBackground(String... urls) { ... }\n}"
    },
    ans: "String, Integer, Boolean",
    acceptText: ["string,integer,boolean", "string, integer, boolean"],
    disp: "String, Integer, Boolean",
    hint: "Generic trong Java KHÔNG chấp nhận kiểu nguyên thủy (int, boolean) mà phải dùng lớp Wrapper.",
    exp: "3 tham số kiểu của <code>AsyncTask&lt;Params, Progress, Result&gt;</code> phải là lớp đối tượng (Wrapper class): <b>String, Integer, Boolean</b>."
  },
  {
    id: "it4785_old_003",
    chapter: 10,
    topic: "Code Completion · SQLite update",
    source: "Ngân hàng IT4785 (điền code) · Câu 15425",
    type: "sa",
    saMode: "text",
    q: "Đoạn mã sau cập nhật cột <code>password</code> của user trong bảng <code>tblUsers</code> theo <code>editUsername</code> và <code>editPassword</code>. Điền <b>tên phương thức</b> vào chỗ trống <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "UpdatePassword.java",
      code: "ContentValues values = new ContentValues();\nvalues.put(\"password\", editPassword.getText().toString());\ndb./*[1]*/(\"tblUsers\", values, \"username = '\" + editUsername.getText().toString() + \"'\", null);"
    },
    ans: "update",
    acceptText: ["update"],
    disp: "update",
    hint: "Phương thức của SQLiteDatabase nhận (table, ContentValues, whereClause, whereArgs).",
    exp: "<b>db.update(table, values, whereClause, whereArgs)</b> cập nhật bản ghi khớp điều kiện và trả về số dòng bị ảnh hưởng."
  },
  {
    id: "it4785_old_004",
    chapter: 10,
    topic: "Code Completion · SQLite rawQuery",
    source: "Ngân hàng IT4785 (điền code) · Câu 15426 (1/2)",
    type: "sa",
    saMode: "text",
    q: "Hoàn thành lệnh truy vấn toàn bộ bản ghi trong bảng <code>tblUsers</code> bằng <code>SQLiteDatabase</code>. Điền tên <b>phương thức</b> vào <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "QueryAllUsers.java",
      code: "Cursor cs = db./*[1]*/(\"select * from tblUsers\", null);\ncs.moveToPosition(-1);\nwhile (cs.moveToNext()) {\n    int userId = cs.getInt(0);\n    String username = cs.getString(1);\n    int idx = cs.getColumnIndex(\"password\");\n    String password = cs.getString(idx);\n    Log.v(\"TAG\", userId + \" \" + username + \" \" + password);\n}"
    },
    ans: "rawQuery",
    acceptText: ["rawquery"],
    disp: "rawQuery",
    hint: "Khác với execSQL(), câu lệnh SELECT phải dùng hàm trả về Cursor.",
    exp: "<b>db.rawQuery(sql, selectionArgs)</b> thực thi câu truy vấn SELECT SQL và trả về đối tượng <code>Cursor</code> để duyệt từng dòng kết quả."
  },
  {
    id: "it4785_old_005",
    chapter: 10,
    topic: "Code Completion · Cursor Duyệt dữ liệu",
    source: "Ngân hàng IT4785 (điền code) · Câu 15426 (2/2)",
    type: "sa",
    saMode: "text",
    q: "Trong đoạn mã duyệt <code>Cursor</code> sau, điền phương thức lấy <b>chỉ số (index) của cột</b> có tên <code>\"password\"</code> vào chỗ trống <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "CursorIndex.java",
      code: "cs.moveToPosition(-1);\nwhile (cs.moveToNext()) {\n    int idx = cs./*[1]*/(\"password\");\n    String password = cs.getString(idx);\n}"
    },
    ans: "getColumnIndex",
    acceptText: ["getcolumnindex", "getcolumnindexorthrow"],
    disp: "getColumnIndex",
    hint: "Bắt đầu bằng getColumn...",
    exp: "<b>cs.getColumnIndex(\"password\")</b> trả về vị trí chỉ số (bắt đầu từ 0) của cột <code>password</code>, hoặc -1 nếu không tìm thấy."
  },
  {
    id: "it4785_old_006",
    chapter: 9,
    topic: "Code Completion · JSONObject",
    source: "Ngân hàng IT4785 (điền code) · Câu 15427 (1/2)",
    type: "sa",
    saMode: "text",
    q: "Để phân tích chuỗi JSON <code>str</code> thành đối tượng trong Android (package <code>org.json</code>), điền <b>tên lớp</b> cần dùng vào <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "ParseJson.java",
      code: "String str = \"{\\\"name\\\":\\\"John\\\", \\\"age\\\":30, \\\"city\\\":\\\"New York\\\"}\";\n/*[1]*/ j = new /*[1]*/(str);\nString name = j.getString(\"name\");\nint age = j.getInt(\"age\");"
    },
    ans: "JSONObject",
    acceptText: ["jsonobject"],
    disp: "JSONObject",
    hint: "Chuỗi bắt đầu bằng dấu ngoặc nhọn { ... } là một đối tượng JSON, không phải mảng JSONArray.",
    exp: "<b>JSONObject</b> (thuộc <code>org.json.JSONObject</code>) biểu diễn một đối tượng JSON <code>{ key: value }</code>. Sau đó lấy trường bằng <code>getString()</code>, <code>getInt()</code>, v.v."
  },
  {
    id: "it4785_old_007",
    chapter: 9,
    topic: "Code Completion · JSONObject getInt",
    source: "Ngân hàng IT4785 (điền code) · Câu 15427 (2/2)",
    type: "sa",
    saMode: "text",
    q: "Điền <b>tên phương thức</b> để đọc giá trị số nguyên <code>age</code> từ đối tượng <code>JSONObject j</code> vào <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "ParseJsonAge.java",
      code: "JSONObject j = new JSONObject(str);\nString name = j.getString(\"name\");\nint age = j./*[1]*/(\"age\");"
    },
    ans: "getInt",
    acceptText: ["getint"],
    disp: "getInt",
    hint: "Tương tự getString() cho kiểu String.",
    exp: "Để lấy giá trị kiểu <code>int</code> theo khóa từ <code>JSONObject</code>, gọi <b>j.getInt(\"age\")</b>."
  },
  {
    id: "it4785_old_008",
    chapter: 10,
    topic: "Code Completion · SQLite db.query",
    source: "Ngân hàng IT4785 (điền code) · Câu 15428",
    type: "sa",
    saMode: "text",
    q: "Đoạn mã sau kiểm tra xem bảng <code>tblUsers</code> có chứa bản ghi có <code>username</code> khớp với ô nhập liệu hay không. Điền <b>tên phương thức</b> trả về số bản ghi của <code>Cursor c</code> vào <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "FindUser.java",
      code: "String[] columns = {\"username\", \"password\"};\nCursor c = db.query(\"tblUsers\", columns, \"username='\" + editUsername.getText().toString() + \"'\", null, null, null, null);\nboolean found = c./*[1]*/() > 0;"
    },
    ans: "getCount",
    acceptText: ["getcount"],
    disp: "getCount",
    hint: "Phương thức của Cursor đếm tổng số dòng kết quả.",
    exp: "<b>c.getCount()</b> trả về tổng số dòng dữ liệu (records) trong <code>Cursor</code>."
  },
  {
    id: "it4785_old_009",
    chapter: 6,
    topic: "Code Completion · AlertDialog.Builder",
    source: "Ngân hàng IT4785 (điền code) · Câu 17504 (1/2)",
    type: "sa",
    saMode: "text",
    q: "Trong đoạn mã tạo <code>AlertDialog</code> có 3 nút (<code>Có</code>, <code>Không</code>, <code>Hủy</code>), điền <b>phương thức</b> đặt nút thứ 3 (<code>\"Hủy\"</code>) vào <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "ConfirmDialog.java",
      code: "new AlertDialog.Builder(this)\n    .setTitle(\"Thoát khỏi ứng dụng\")\n    .setMessage(\"Bạn có lưu nội dung đang chỉnh sửa không?\")\n    .setPositiveButton(\"Có\", null)\n    .setNegativeButton(\"Không\", null)\n    ./*[1]*/(\"Hủy\", null)\n    .create()\n    .show();"
    },
    ans: "setNeutralButton",
    acceptText: ["setneutralbutton"],
    disp: "setNeutralButton",
    hint: "Có 3 nút chuẩn: Positive (xác nhận), Negative (từ chối) và ... (trung lập / hủy).",
    exp: "<code>AlertDialog.Builder</code> hỗ trợ tối đa 3 nút hành động: <code>setPositiveButton</code>, <code>setNegativeButton</code>, và <b>setNeutralButton</b>."
  },
  {
    id: "it4785_old_010",
    chapter: 6,
    topic: "Code Completion · AlertDialog show",
    source: "Ngân hàng IT4785 (điền code) · Câu 17504 (2/2)",
    type: "sa",
    saMode: "text",
    q: "Sau khi gọi <code>.create()</code> trên <code>AlertDialog.Builder</code>, phương thức nào được gọi cuối cùng để hiển thị hộp thoại lên màn hình?",
    visual: {
      kind: "code",
      lang: "java",
      title: "ShowDialog.java",
      code: "new AlertDialog.Builder(this)\n    .setTitle(\"Thông báo\")\n    .setMessage(\"Lưu thành công!\")\n    .setPositiveButton(\"OK\", null)\n    .create()\n    ./*[1]*/();"
    },
    ans: "show",
    acceptText: ["show"],
    disp: "show",
    hint: "Tương tự phương thức hiển thị của Toast.",
    exp: "<b>.show()</b> hiển thị đối tượng <code>AlertDialog</code> lên màn hình. Nếu quên gọi <code>show()</code>, hộp thoại sẽ không xuất hiện."
  },
  {
    id: "it4785_old_011",
    chapter: 9,
    topic: "Code Completion · HttpURLConnection",
    source: "Ngân hàng IT4785 (điền code) · Câu 17505 (1/2)",
    type: "sa",
    saMode: "text",
    q: "Đoạn mã sau tải file MP3 từ Internet về Internal Storage. Điền <b>phương thức</b> trả về kích thước file (tính bằng byte) của <code>HttpURLConnection con</code> vào <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "DownloadFile.java",
      code: "URL url = new URL(\"https://example.com/test.mp3\");\nHttpURLConnection con = (HttpURLConnection) url.openConnection();\ncon.setRequestMethod(\"GET\");\nLog.v(\"TAG\", \"Code: \" + con.getResponseCode());\nLog.v(\"TAG\", \"Size: \" + con./*[1]*/());"
    },
    ans: "getContentLength",
    acceptText: ["getcontentlength", "getcontentlengthlong"],
    disp: "getContentLength",
    hint: "Tương ứng với HTTP header Content-Length.",
    exp: "<b>con.getContentLength()</b> trả về giá trị trường header <code>Content-Length</code> (số byte của file tải về)."
  },
  {
    id: "it4785_old_012",
    chapter: 9,
    topic: "Code Completion · InputStream / FileOutputStream",
    source: "Ngân hàng IT4785 (điền code) · Câu 17505 (2/2)",
    type: "sa",
    saMode: "text",
    q: "Tiếp nối bài tải file MP3, điền <b>phương thức</b> lấy luồng dữ liệu đầu vào từ kết nối HTTP <code>con</code> vào <code>/*[1]*/</code>:",
    visual: {
      kind: "code",
      lang: "java",
      title: "DownloadStream.java",
      code: "InputStream iStream = con./*[1]*/();\nFileOutputStream oStream = openFileOutput(\"test.mp3\", MODE_PRIVATE);\nbyte[] buffer = new byte[1024];\nint len;\nwhile ((len = iStream.read(buffer)) != -1)\n    oStream.write(buffer, 0, len);\noStream.close();\niStream.close();"
    },
    ans: "getInputStream",
    acceptText: ["getinputstream"],
    disp: "getInputStream",
    hint: "Đọc dữ liệu tải về từ server dùng InputStream.",
    exp: "<b>con.getInputStream()</b> mở luồng byte đọc nội dung phản hồi (body) từ máy chủ HTTP."
  },

  // =========================================================================
  // PHẦN B: Đề thi Giữa kỳ IT4785 2023.1 (HUST — chọn lọc & chuẩn hóa)
  // =========================================================================
  {
    id: "it4785_old_013",
    chapter: 1,
    topic: "Đề GK 2023.1 · Kotlin Default Return Type",
    source: "Đề GK IT4785 · 2023.1 (#ba6075)",
    type: "mc",
    q: "Kiểu trả về mặc định của một hàm (function) trong Kotlin khi không khai báo kiểu trả về là gì?",
    opts: ["Unit", "Double", "void", "Int"],
    ans: 0,
    hint: "Kotlin không dùng từ khóa void như Java/C.",
    exp: "Mặc định mọi hàm Kotlin không chỉ định kiểu trả về đều trả về <b>Unit</b> (tương đương <code>void</code> trong Java nhưng là một singleton object thực thụ)."
  },
  {
    id: "it4785_old_014",
    chapter: 1,
    topic: "Đề GK 2023.1 · Kotlin when statement",
    source: "Đề GK IT4785 · 2023.1 (#76c978)",
    type: "mc",
    q: "Câu lệnh <code>when</code> trong Kotlin tương đương với cấu trúc điều khiển nào trong Java / C / C++?",
    opts: ["continue", "break", "switch", "for"],
    ans: 2,
    hint: "So sánh một giá trị với nhiều nhánh điều kiện.",
    exp: "<code>when</code> trong Kotlin là phiên bản mạnh mẽ và linh hoạt hơn của câu lệnh <b>switch</b> trong Java/C."
  },
  {
    id: "it4785_old_015",
    chapter: 4,
    topic: "Đề GK 2023.1 · Kế thừa lớp Button",
    source: "Đề GK IT4785 · 2023.1 (#2599de)",
    type: "mc",
    q: "Lớp cha trực tiếp (direct parent class) của lớp <code>Button</code> trong Android là lớp nào?",
    opts: [
      "android.widget.View",
      "android.view.TextView",
      "android.view.View",
      "android.widget.TextView"
    ],
    ans: 3,
    hint: "Button thực chất là một TextView có thể nhấn được; để ý package widget vs view.",
    exp: "Phân cấp kế thừa chuẩn: <code>java.lang.Object → android.view.View → android.widget.TextView → android.widget.Button</code>. Do đó lớp cha trực tiếp là <b>android.widget.TextView</b>."
  },
  {
    id: "it4785_old_016",
    chapter: 4,
    topic: "Đề GK 2023.1 · ImageView scaleType",
    source: "Đề GK IT4785 · 2023.1 (#39fb6d)",
    type: "mc",
    q: "Giá trị nào của thuộc tính <code>scaleType</code> trên <code>ImageView</code> giúp co giãn ảnh vừa khung mà <b>giữ nguyên tỷ lệ khung hình</b> (không bị cắt xén ảnh)?",
    opts: ["centerInside", "fitXY", "centerCrop", "center"],
    ans: 0,
    hint: "fitXY làm méo ảnh; centerCrop cắt bớt rìa ảnh; center không co giãn.",
    exp: "<b>centerInside</b> thu nhỏ ảnh vừa khung (giữ nguyên kích thước nếu ảnh đã nhỏ hơn khung) mà vẫn giữ đúng tỷ lệ gốc (aspect ratio) và không cắt mất nội dung ảnh."
  },
  {
    id: "it4785_old_017",
    chapter: 4,
    topic: "Đề GK 2023.1 · EditText Password",
    source: "Đề GK IT4785 · 2023.1 (#b9bc89)",
    type: "sa",
    saMode: "text",
    q: "Để một <code>EditText</code> hiển thị dạng mật khẩu (ẩn ký tự thành dấu <code>•</code> hoặc <code>*</code>), cần gán thuộc tính <code>android:inputType</code> giá trị là gì?",
    ans: "textPassword",
    acceptText: ["textpassword"],
    disp: "textPassword",
    hint: "Ghép từ text + Password (camelCase).",
    exp: "Đặt <code>android:inputType=\"textPassword\"</code> giúp ẩn ký tự người dùng nhập vào ô mật khẩu."
  },
  {
    id: "it4785_old_018",
    chapter: 4,
    topic: "Đề GK 2023.1 · Phân biệt nhiều Button",
    source: "Đề GK IT4785 · 2023.1 (#6b8296)",
    type: "mc",
    q: "Nếu nhiều <code>Button</code> trong cùng 1 Activity đều gọi <code>setOnClickListener(this)</code>, trong hàm callback <code>onClick(v: View)</code> ta phân biệt nút nào vừa được bấm bằng thuộc tính nào?",
    opts: ["v.id (hoặc v.getId())", "v.text", "v.name", "v.index"],
    ans: 0,
    hint: "So sánh trong khối when (v.id) { R.id.btnA -> ... }.",
    exp: "Sử dụng <b>v.id</b> (Java: <code>v.getId()</code>) để đối chiếu với các định danh <code>R.id.*</code> trong khối <code>when</code> / <code>switch</code>."
  },
  {
    id: "it4785_old_019",
    chapter: 4,
    topic: "Đề GK 2023.1 · Sự kiện nhấn giữ",
    source: "Đề GK IT4785 · 2023.1 (#fd9ca3)",
    type: "mc",
    q: "Phương thức nào của <code>View</code> dùng để bắt sự kiện người dùng <b>nhấn và giữ</b> (press and hold) trên nút bấm?",
    opts: [
      "setLongClickListener",
      "setOnLongClickListener",
      "setOnClickListener",
      "setOnLongTouchListener"
    ],
    ans: 1,
    hint: "Tất cả listener sự kiện tương tác trong Android đều bắt đầu bằng setOn...",
    exp: "<b>setOnLongClickListener</b> đăng ký lắng nghe sự kiện nhấn giữ (callback trả về <code>Boolean</code> — <code>true</code> nếu đã tiêu thụ sự kiện)."
  },
  {
    id: "it4785_old_020",
    chapter: 8,
    topic: "Đề GK 2023.1 · Tên lớp Data Binding",
    source: "Đề GK IT4785 · 2023.1 (#eeb70a)",
    type: "sa",
    saMode: "text",
    q: "Nếu layout của Activity tên là <code>activity_sample.xml</code> (của <code>SampleActivity</code>), tên lớp Binding được Android tự động sinh ra khi bật Data Binding / View Binding là gì?",
    ans: "ActivitySampleBinding",
    acceptText: ["activitysamplebinding"],
    disp: "ActivitySampleBinding",
    hint: "Chuyển tên file XML từ snake_case sang PascalCase rồi thêm hậu tố Binding.",
    exp: "Quy tắc đặt tên Binding class: bỏ dấu <code>_</code>, viết hoa chữ cái đầu mỗi từ và nối hậu tố <code>Binding</code> → <b>ActivitySampleBinding</b>."
  },
  {
    id: "it4785_old_021",
    chapter: 7,
    topic: "Đề GK 2023.1 · Dialog che một phần Activity",
    source: "Đề GK IT4785 · 2023.1 (#11261)",
    type: "mc",
    q: "Khi một hộp thoại (<code>AlertDialog</code>) xuất hiện và che khuất <b>một phần</b> màn hình của Activity, phương thức vòng đời nào sẽ được gọi?",
    opts: [
      "onDestroy() vì Activity không còn được tương tác.",
      "onPause() vì Activity mất focus nhưng vẫn còn nhìn thấy một phần.",
      "onStop() vì Activity bị che khuất hoàn toàn.",
      "onPause() và onStop() cùng lúc."
    ],
    ans: 1,
    hint: "Phân biệt 'mất focus' và 'không còn nhìn thấy'.",
    exp: "Vì Activity vẫn nhìn thấy ở phía sau hộp thoại, hệ thống chỉ gọi <b>onPause()</b>, KHÔNG gọi <code>onStop()</code>."
  },
  {
    id: "it4785_old_022",
    chapter: 7,
    topic: "Đề GK 2023.1 · Fragment onCreateView",
    source: "Đề GK IT4785 · 2023.1 (#57a5)",
    type: "mc",
    q: "Đúng hay Sai: Phương thức <code>onCreateView()</code> chỉ được gọi <b>một lần duy nhất</b> trong toàn bộ vòng đời của một Fragment?",
    opts: ["Đúng (True)", "Sai (False)"],
    ans: 1,
    hint: "Khi Fragment nằm trong Back Stack và người dùng quay lại, view của Fragment có thể bị hủy và tạo lại.",
    exp: "<b>Sai (False)</b>. View của Fragment có vòng đời riêng; <code>onCreateView()</code> có thể được gọi nhiều lần (VD: khi người dùng rời Fragment vào Back Stack khiến <code>onDestroyView()</code> chạy rồi quay lại)."
  },
  {
    id: "it4785_old_023",
    chapter: 7,
    topic: "Đề GK 2023.1 · Fragment onViewCreated",
    source: "Đề GK IT4785 · 2023.1 (#698a49)",
    type: "ms",
    q: "Trong vòng đời Fragment, những công việc nào NÊN được thực hiện trong <code>onViewCreated()</code>? (Chọn tất cả đáp án đúng)",
    opts: [
      "Inflate layout XML bằng inflater.inflate()",
      "Ánh xạ/binding các View object với thuộc tính trong Fragment",
      "Cấu hình adapter cho RecyclerView hoặc gắn click listener",
      "Thiết lập các thuộc tính dữ liệu ban đầu cho các View đã tạo"
    ],
    ans: [1, 2, 3],
    hint: "Việc inflate layout thuộc về onCreateView(), còn onViewCreated() chạy ngay sau khi View đã tồn tại.",
    exp: "<code>onCreateView()</code> dùng để <b>inflate layout</b>; ngay sau đó <code>onViewCreated()</code> là nơi an toàn để binding view, gán listener, cấu hình RecyclerView và đổ dữ liệu lên View."
  },
  {
    id: "it4785_old_024",
    chapter: 6,
    topic: "Đề GK 2023.1 · Nút Up với Navigation",
    source: "Đề GK IT4785 · 2023.1 (#7dc5ec)",
    type: "sa",
    saMode: "text",
    q: "Phương thức nào cần được ghi đè (override) trong Host Activity để nút mũi tên quay lại (Up button) trên App Bar hoạt động đúng với Jetpack Navigation (Fragment)?",
    ans: "onSupportNavigateUp",
    acceptText: ["onsupportnavigateup", "onsupportnavigateup()"],
    disp: "onSupportNavigateUp()",
    hint: "Trả về navController.navigateUp() || super.onSupportNavigateUp().",
    exp: "Ghi đè <b>onSupportNavigateUp()</b> trong Activity chứa <code>NavHostFragment</code> để chuyển tiếp sự kiện nhấn nút Up trên ActionBar/Toolbar cho <code>NavController</code>."
  },
  {
    id: "it4785_old_025",
    chapter: 6,
    topic: "Đề GK 2023.1 · Implicit Intent sai",
    source: "Đề GK IT4785 · 2023.1 (#1d1720 / #a)",
    type: "mc",
    q: "Phát biểu nào sau đây là <b>SAI</b> về Intent (đặc biệt là Implicit Intent)?",
    opts: [
      "Intent được kích hoạt bằng phương thức startActivity().",
      "Để gọi Implicit Intent, bạn BẮT BUỘC phải biết tên lớp (class name) của Activity đích.",
      "Explicit Intent yêu cầu chỉ rõ class của Activity muốn mở.",
      "Android runtime có thể hiển thị hộp thoại chọn ứng dụng (app chooser) nếu có nhiều app đáp ứng được Implicit Intent."
    ],
    ans: 1,
    hint: "Biết rõ tên class đích là đặc trưng của Explicit Intent, KHÔNG phải Implicit Intent.",
    exp: "<b>Implicit Intent</b> chỉ mô tả hành động (action) và dữ liệu (data/URI), KHÔNG cần biết tên class của Activity đích. Do đó phương án B là SAI."
  },
  {
    id: "it4785_old_026",
    chapter: 6,
    topic: "Đề GK 2023.1 · Implicit Intent Code",
    source: "Đề GK IT4785 · 2023.1 (#fbb3e2)",
    type: "mc",
    q: "Cho đoạn mã Kotlin gửi tin nhắn SMS sau. Giá trị thích hợp nhất để điền vào chỗ trống <code>[ ]</code> là gì?",
    visual: {
      kind: "code",
      lang: "kotlin",
      title: "SmsIntent.kt",
      code: "val intent = Intent([ ], Uri.parse(\"smsto:123456789\"))\nintent.putExtra(\"sms_body\", \"hello\")\nstartActivity(intent)"
    },
    opts: [
      "Intent.ACTION_SENDTO",
      "Intent.ACTION_CALL",
      "Intent.ACTION_EDIT",
      "Intent.ACTION_DELETE"
    ],
    ans: 0,
    hint: "Hành động mở ứng dụng nhắn tin kèm URI smsto: để người dùng xác nhận gửi.",
    exp: "<b>Intent.ACTION_SENDTO</b> (hoặc <code>ACTION_VIEW</code> với scheme <code>sms:</code>/<code>smsto:</code>) dùng để gửi dữ liệu tới một địa chỉ xác định trong URI mà không yêu cầu quyền gọi trực tiếp."
  },
  {
    id: "it4785_old_027",
    chapter: 6,
    topic: "Đề GK 2023.1 · Intent mở web",
    source: "Đề GK IT4785 · 2023.1 (#9450be)",
    type: "mc",
    q: "Để phân tích chuỗi địa chỉ website thành đối tượng <code>Uri</code> cho Implicit Intent trong Kotlin, đoạn mã chuẩn là:",
    visual: {
      kind: "code",
      lang: "kotlin",
      title: "OpenWeb.kt",
      code: "val address = [1].parse(\"https://soict.hust.edu.vn\")\nval intent = Intent([2], address)\nstartActivity(intent)"
    },
    opts: [
      "[1] = Uri, [2] = Intent.ACTION_VIEW",
      "[1] = URL, [2] = Intent.ACTION_OPEN",
      "[1] = String, [2] = Intent.ACTION_SEND",
      "[1] = HttpUrl, [2] = Intent.ACTION_BROWSER"
    ],
    ans: 0,
    hint: "Intent nhận tham số thứ 2 kiểu android.net.Uri.",
    exp: "Sử dụng <b>Uri.parse(\"https://...\")</b> kết hợp với hành động chuẩn <b>Intent.ACTION_VIEW</b> để mở trình duyệt."
  },
  {
    id: "it4785_old_028",
    chapter: 2,
    topic: "Đề GK 2023.1 · Abstract Class Kotlin",
    source: "Đề GK IT4785 · 2023.1 (#716dd3)",
    type: "ms",
    q: "Chọn TẤT CẢ các phát biểu <b>ĐÚNG</b> về lớp trừu tượng (<code>abstract class</code>) trong Kotlin:",
    opts: [
      "Có thể được lớp con kế thừa và cài đặt (override) các thành viên trừu tượng.",
      "Có thể khai báo cả thuộc tính/phương thức trừu tượng lẫn phương thức đã có phần cài đặt.",
      "Có thể khởi tạo trực tiếp đối tượng bằng từ khóa gọi constructor của lớp abstract.",
      "Lớp abstract mặc định có thể được kế thừa (open) bởi lớp con."
    ],
    ans: [0, 1, 3],
    hint: "Không thể tạo instance trực tiếp từ một abstract class.",
    exp: "Lớp <code>abstract</code> không thể khởi tạo trực tiếp đối tượng; nó mặc định mở để kế thừa và có thể chứa cả thành viên trừu tượng lẫn cụ thể."
  },
  {
    id: "it4785_old_029",
    chapter: 2,
    topic: "Đề GK 2023.1 · Khởi tạo đối tượng",
    source: "Đề GK IT4785 · 2023.1 (#23f10d)",
    type: "sa",
    saMode: "text",
    q: "Điền từ khóa tiếng Anh còn thiếu: <i>\"The [___] is called when you create an instance of a class.\"</i>",
    ans: "constructor",
    acceptText: ["constructor", "hàm tạo", "ham tao"],
    disp: "constructor",
    hint: "Trong Kotlin có primary constructor và secondary constructor.",
    exp: "<b>Constructor</b> (hàm khởi tạo) được gọi tự động mỗi khi tạo một thể hiện (instance) mới của lớp."
  },
  {
    id: "it4785_old_030",
    chapter: 3,
    topic: "Đề GK 2023.1 · Toast vs Logcat",
    source: "Đề GK IT4785 · 2023.1 (#debug)",
    type: "mc",
    q: "Khi gỡ lỗi (debug) ứng dụng Android, phát biểu nào sau đây là ĐÚNG về sự khác biệt giữa <code>Toast</code> và <code>Logcat</code>?",
    opts: [
      "Toast hiển thị thông điệp tạm thời trên màn hình thiết bị, còn Logcat ghi log chi tiết trên máy tính phát triển (Android Studio).",
      "Toast chỉ dùng được trên thiết bị thật, không chạy trên máy ảo AVD.",
      "Logcat hiển thị hộp thoại popup chặn thao tác người dùng.",
      "Logcat chỉ ghi được lỗi mức ERROR (Log.e)."
    ],
    ans: 0,
    hint: "Logcat hỗ trợ các mức Verbose, Debug, Info, Warn, Error, Assert.",
    exp: "<b>Toast</b> hiện thông báo ngắn trực tiếp trên thiết bị người dùng, còn <b>Logcat</b> ghi nhật ký theo mức độ (<code>Log.v/d/i/w/e</code>) để lập trình viên theo dõi trong Android Studio."
  },
  {
    id: "it4785_old_031",
    chapter: 3,
    topic: "Đề GK 2023.1 · ConstraintLayout XML",
    source: "Đề GK IT4785 · 2023.1 (#0e8ea2)",
    type: "mc",
    q: "Xét hai <code>TextView</code> trong <code>ConstraintLayout</code>: <code>tvA</code> có <code>app:layout_constraintStart_toStartOf=\"parent\"</code> và <code>tvB</code> có <code>app:layout_constraintTop_toTopOf=\"@id/tvA\"</code>. Phát biểu nào ĐÚNG?",
    visual: {
      kind: "code",
      lang: "xml",
      title: "constraint_demo.xml",
      code: "<TextView\n    android:id=\"@+id/tvA\"\n    app:layout_constraintStart_toStartOf=\"parent\"\n    app:layout_constraintTop_toTopOf=\"parent\" />\n<TextView\n    android:id=\"@+id/tvB\"\n    app:layout_constraintStart_toEndOf=\"@id/tvA\"\n    app:layout_constraintTop_toTopOf=\"@id/tvA\" />"
    },
    opts: [
      "Cạnh bắt đầu (Start) của tvA căn theo cạnh Start của parent, và cạnh trên (Top) của tvA thẳng hàng với cạnh Top của tvB.",
      "tvA nằm ngay phía trên tvB theo chiều dọc.",
      "tvB nằm đè hoàn toàn lên tvA.",
      "tvA được căn giữa màn hình theo chiều ngang."
    ],
    ans: 0,
    hint: "Đọc từng ràng buộc: constraint&lt;Cạnh của View này&gt;_to&lt;Cạnh của View đích&gt;Of.",
    exp: "<code>Start_toStartOf=\"parent\"</code> neo mép trái (bắt đầu) của <code>tvA</code> sát parent; <code>Top_toTopOf=\"@id/tvA\"</code> căn đỉnh của <code>tvB</code> ngang bằng đỉnh của <code>tvA</code>."
  },
  {
    id: "it4785_old_032",
    chapter: 7,
    topic: "Đề GK 2023.1 · onCreate() tasks",
    source: "Đề GK IT4785 · 2023.1 (#2ade)",
    type: "ms",
    q: "Những công việc nào sau đây PHÙ HỢP để thực hiện trong phương thức <code>onCreate()</code> của Activity? (Chọn tất cả đáp án đúng)",
    opts: [
      "Cấu hình View, ví dụ đặt LayoutManager cho RecyclerView",
      "Xác định các mục (items) hiển thị trong Options Menu",
      "Lấy dữ liệu extras từ Intent đã khởi chạy Activity",
      "Xử lý sự kiện nhấn vào mục trong Options Menu"
    ],
    ans: [0, 2],
    hint: "Options Menu được khởi tạo trong onCreateOptionsMenu() và xử lý trong onOptionsItemSelected().",
    exp: "Trong <code>onCreate()</code> ta thực hiện khởi tạo giao diện (<code>setContentView</code>, cấu hình <code>RecyclerView</code>) và đọc <code>intent.extras</code>. Phần menu thuộc <code>onCreateOptionsMenu()</code> / <code>onOptionsItemSelected()</code>."
  }
];
