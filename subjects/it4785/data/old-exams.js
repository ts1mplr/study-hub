window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

window.STUDY_HUB_IT4785_DATA.oldExams = [
  {
    "id": "it4785_old_001",
    "chapter": 10,
    "topic": "Code Completion · SQLite execSQL",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15423",
    "type": "sa",
    "saMode": "text",
    "q": "Hoàn thành lệnh xóa bản ghi trong bảng <code>tblUsers</code> theo danh sách <code>listUsernames</code>. Điền tên <b>phương thức</b> của đối tượng <code>db</code> (kiểu <code>SQLiteDatabase</code>) vào chỗ trống <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "DeleteUsers.java",
      "code": "for (String username : listUsernames) {\n    db./*[1]*/(\"delete from tblUsers where username = '\" + username + \"'\");\n}"
    },
    "ans": "execSQL",
    "acceptText": [
      "execsql"
    ],
    "disp": "execSQL",
    "hint": "Phương thức dùng để thực thi câu lệnh SQL không trả về dữ liệu (INSERT, UPDATE, DELETE, CREATE TABLE).",
    "exp": "<b>db.execSQL(sql)</b> thực thi trực tiếp một câu lệnh SQL không trả về tập kết quả (như <code>DELETE</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>CREATE TABLE</code>)."
  },
  {
    "id": "it4785_old_002",
    "chapter": 9,
    "topic": "Code Completion · AsyncTask Generic",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15424",
    "type": "sa",
    "saMode": "text",
    "q": "Khai báo lớp <code>SlowTask</code> kế thừa <code>AsyncTask</code> để tải file với: Tham số là địa chỉ file (<code>String</code>), Tiến trình là số byte đã tải (<code>int</code>), Kết quả trả về (<code>boolean</code>). Điền <b>danh sách 3 kiểu dữ liệu Generic</b> cách nhau bởi dấu phẩy vào chỗ trống <code>/*[?]*/</code> (chú ý phân biệt lớp Wrapper):",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "SlowTask.java",
      "code": "private class SlowTask extends AsyncTask</*[?]*/ > {\n    @Override\n    protected Boolean doInBackground(String... urls) { ... }\n}"
    },
    "ans": "String, Integer, Boolean",
    "acceptText": [
      "string,integer,boolean",
      "string, integer, boolean"
    ],
    "disp": "String, Integer, Boolean",
    "hint": "Generic trong Java KHÔNG chấp nhận kiểu nguyên thủy (int, boolean) mà phải dùng lớp Wrapper.",
    "exp": "3 tham số kiểu của <code>AsyncTask&lt;Params, Progress, Result&gt;</code> phải là lớp đối tượng (Wrapper class): <b>String, Integer, Boolean</b>."
  },
  {
    "id": "it4785_old_003",
    "chapter": 10,
    "topic": "Code Completion · SQLite update",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15425",
    "type": "sa",
    "saMode": "text",
    "q": "Đoạn mã sau cập nhật cột <code>password</code> của user trong bảng <code>tblUsers</code> theo <code>editUsername</code> và <code>editPassword</code>. Điền <b>tên phương thức</b> vào chỗ trống <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "UpdatePassword.java",
      "code": "ContentValues values = new ContentValues();\nvalues.put(\"password\", editPassword.getText().toString());\ndb./*[1]*/(\"tblUsers\", values, \"username = '\" + editUsername.getText().toString() + \"'\", null);"
    },
    "ans": "update",
    "acceptText": [
      "update"
    ],
    "disp": "update",
    "hint": "Phương thức của SQLiteDatabase nhận (table, ContentValues, whereClause, whereArgs).",
    "exp": "<b>db.update(table, values, whereClause, whereArgs)</b> cập nhật bản ghi khớp điều kiện và trả về số dòng bị ảnh hưởng."
  },
  {
    "id": "it4785_old_004",
    "chapter": 10,
    "topic": "Code Completion · SQLite rawQuery",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15426 (1/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Hoàn thành lệnh truy vấn toàn bộ bản ghi trong bảng <code>tblUsers</code> bằng <code>SQLiteDatabase</code>. Điền tên <b>phương thức</b> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "QueryAllUsers.java",
      "code": "Cursor cs = db./*[1]*/(\"select * from tblUsers\", null);\ncs.moveToPosition(-1);\nwhile (cs.moveToNext()) {\n    int userId = cs.getInt(0);\n    String username = cs.getString(1);\n    int idx = cs.getColumnIndex(\"password\");\n    String password = cs.getString(idx);\n    Log.v(\"TAG\", userId + \" \" + username + \" \" + password);\n}"
    },
    "ans": "rawQuery",
    "acceptText": [
      "rawquery"
    ],
    "disp": "rawQuery",
    "hint": "Khác với execSQL(), câu lệnh SELECT phải dùng hàm trả về Cursor.",
    "exp": "<b>db.rawQuery(sql, selectionArgs)</b> thực thi câu truy vấn SELECT SQL và trả về đối tượng <code>Cursor</code> để duyệt từng dòng kết quả."
  },
  {
    "id": "it4785_old_005",
    "chapter": 10,
    "topic": "Code Completion · Cursor Duyệt dữ liệu",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15426 (2/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Trong đoạn mã duyệt <code>Cursor</code> sau, điền phương thức lấy <b>chỉ số (index) của cột</b> có tên <code>\"password\"</code> vào chỗ trống <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "CursorIndex.java",
      "code": "cs.moveToPosition(-1);\nwhile (cs.moveToNext()) {\n    int idx = cs./*[1]*/(\"password\");\n    String password = cs.getString(idx);\n}"
    },
    "ans": "getColumnIndex",
    "acceptText": [
      "getcolumnindex",
      "getcolumnindexorthrow"
    ],
    "disp": "getColumnIndex",
    "hint": "Bắt đầu bằng getColumn...",
    "exp": "<b>cs.getColumnIndex(\"password\")</b> trả về vị trí chỉ số (bắt đầu từ 0) của cột <code>password</code>, hoặc -1 nếu không tìm thấy."
  },
  {
    "id": "it4785_old_006",
    "chapter": 9,
    "topic": "Code Completion · JSONObject",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15427 (1/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Để phân tích chuỗi JSON <code>str</code> thành đối tượng trong Android (package <code>org.json</code>), điền <b>tên lớp</b> cần dùng vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "ParseJson.java",
      "code": "String str = \"{\\\"name\\\":\\\"John\\\", \\\"age\\\":30, \\\"city\\\":\\\"New York\\\"}\";\n/*[1]*/ j = new /*[1]*/(str);\nString name = j.getString(\"name\");\nint age = j.getInt(\"age\");"
    },
    "ans": "JSONObject",
    "acceptText": [
      "jsonobject"
    ],
    "disp": "JSONObject",
    "hint": "Chuỗi bắt đầu bằng dấu ngoặc nhọn { ... } là một đối tượng JSON, không phải mảng JSONArray.",
    "exp": "<b>JSONObject</b> (thuộc <code>org.json.JSONObject</code>) biểu diễn một đối tượng JSON <code>{ key: value }</code>. Sau đó lấy trường bằng <code>getString()</code>, <code>getInt()</code>, v.v."
  },
  {
    "id": "it4785_old_007",
    "chapter": 9,
    "topic": "Code Completion · JSONObject getInt",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15427 (2/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Điền <b>tên phương thức</b> để đọc giá trị số nguyên <code>age</code> từ đối tượng <code>JSONObject j</code> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "ParseJsonAge.java",
      "code": "JSONObject j = new JSONObject(str);\nString name = j.getString(\"name\");\nint age = j./*[1]*/(\"age\");"
    },
    "ans": "getInt",
    "acceptText": [
      "getint"
    ],
    "disp": "getInt",
    "hint": "Tương tự getString() cho kiểu String.",
    "exp": "Để lấy giá trị kiểu <code>int</code> theo khóa từ <code>JSONObject</code>, gọi <b>j.getInt(\"age\")</b>."
  },
  {
    "id": "it4785_old_008",
    "chapter": 10,
    "topic": "Code Completion · SQLite db.query",
    "source": "Ngân hàng IT4785 (điền code) · Câu 15428",
    "type": "sa",
    "saMode": "text",
    "q": "Đoạn mã sau kiểm tra xem bảng <code>tblUsers</code> có chứa bản ghi có <code>username</code> khớp với ô nhập liệu hay không. Điền <b>tên phương thức</b> trả về số bản ghi của <code>Cursor c</code> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "FindUser.java",
      "code": "String[] columns = {\"username\", \"password\"};\nCursor c = db.query(\"tblUsers\", columns, \"username='\" + editUsername.getText().toString() + \"'\", null, null, null, null);\nboolean found = c./*[1]*/() > 0;"
    },
    "ans": "getCount",
    "acceptText": [
      "getcount"
    ],
    "disp": "getCount",
    "hint": "Phương thức của Cursor đếm tổng số dòng kết quả.",
    "exp": "<b>c.getCount()</b> trả về tổng số dòng dữ liệu (records) trong <code>Cursor</code>."
  },
  {
    "id": "it4785_old_009",
    "chapter": 6,
    "topic": "Code Completion · AlertDialog.Builder",
    "source": "Ngân hàng IT4785 (điền code) · Câu 17504 (1/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Trong đoạn mã tạo <code>AlertDialog</code> có 3 nút (<code>Có</code>, <code>Không</code>, <code>Hủy</code>), điền <b>phương thức</b> đặt nút thứ 3 (<code>\"Hủy\"</code>) vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "ConfirmDialog.java",
      "code": "new AlertDialog.Builder(this)\n    .setTitle(\"Thoát khỏi ứng dụng\")\n    .setMessage(\"Bạn có lưu nội dung đang chỉnh sửa không?\")\n    .setPositiveButton(\"Có\", null)\n    .setNegativeButton(\"Không\", null)\n    ./*[1]*/(\"Hủy\", null)\n    .create()\n    .show();"
    },
    "ans": "setNeutralButton",
    "acceptText": [
      "setneutralbutton"
    ],
    "disp": "setNeutralButton",
    "hint": "Có 3 nút chuẩn: Positive (xác nhận), Negative (từ chối) và ... (trung lập / hủy).",
    "exp": "<code>AlertDialog.Builder</code> hỗ trợ tối đa 3 nút hành động: <code>setPositiveButton</code>, <code>setNegativeButton</code>, và <b>setNeutralButton</b>."
  },
  {
    "id": "it4785_old_010",
    "chapter": 6,
    "topic": "Code Completion · AlertDialog show",
    "source": "Ngân hàng IT4785 (điền code) · Câu 17504 (2/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Sau khi gọi <code>.create()</code> trên <code>AlertDialog.Builder</code>, phương thức nào được gọi cuối cùng để hiển thị hộp thoại lên màn hình?",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "ShowDialog.java",
      "code": "new AlertDialog.Builder(this)\n    .setTitle(\"Thông báo\")\n    .setMessage(\"Lưu thành công!\")\n    .setPositiveButton(\"OK\", null)\n    .create()\n    ./*[1]*/();"
    },
    "ans": "show",
    "acceptText": [
      "show"
    ],
    "disp": "show",
    "hint": "Tương tự phương thức hiển thị của Toast.",
    "exp": "<b>.show()</b> hiển thị đối tượng <code>AlertDialog</code> lên màn hình. Nếu quên gọi <code>show()</code>, hộp thoại sẽ không xuất hiện."
  },
  {
    "id": "it4785_old_011",
    "chapter": 9,
    "topic": "Code Completion · HttpURLConnection",
    "source": "Ngân hàng IT4785 (điền code) · Câu 17505 (1/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Đoạn mã sau tải file MP3 từ Internet về Internal Storage. Điền <b>phương thức</b> trả về kích thước file (tính bằng byte) của <code>HttpURLConnection con</code> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "DownloadFile.java",
      "code": "URL url = new URL(\"https://example.com/test.mp3\");\nHttpURLConnection con = (HttpURLConnection) url.openConnection();\ncon.setRequestMethod(\"GET\");\nLog.v(\"TAG\", \"Code: \" + con.getResponseCode());\nLog.v(\"TAG\", \"Size: \" + con./*[1]*/());"
    },
    "ans": "getContentLength",
    "acceptText": [
      "getcontentlength",
      "getcontentlengthlong"
    ],
    "disp": "getContentLength",
    "hint": "Tương ứng với HTTP header Content-Length.",
    "exp": "<b>con.getContentLength()</b> trả về giá trị trường header <code>Content-Length</code> (số byte của file tải về)."
  },
  {
    "id": "it4785_old_012",
    "chapter": 9,
    "topic": "Code Completion · InputStream / FileOutputStream",
    "source": "Ngân hàng IT4785 (điền code) · Câu 17505 (2/2)",
    "type": "sa",
    "saMode": "text",
    "q": "Tiếp nối bài tải file MP3, điền <b>phương thức</b> lấy luồng dữ liệu đầu vào từ kết nối HTTP <code>con</code> vào <code>/*[1]*/</code>:",
    "visual": {
      "kind": "code",
      "lang": "java",
      "title": "DownloadStream.java",
      "code": "InputStream iStream = con./*[1]*/();\nFileOutputStream oStream = openFileOutput(\"test.mp3\", MODE_PRIVATE);\nbyte[] buffer = new byte[1024];\nint len;\nwhile ((len = iStream.read(buffer)) != -1)\n    oStream.write(buffer, 0, len);\noStream.close();\niStream.close();"
    },
    "ans": "getInputStream",
    "acceptText": [
      "getinputstream"
    ],
    "disp": "getInputStream",
    "hint": "Đọc dữ liệu tải về từ server dùng InputStream.",
    "exp": "<b>con.getInputStream()</b> mở luồng byte đọc nội dung phản hồi (body) từ máy chủ HTTP."
  },
  {
    "id": "it4785_old_013",
    "chapter": 1,
    "topic": "Đề GK 20231 · Kotlin Default Return Type",
    "source": "Đề GK 20231 · #ba6075",
    "type": "mc",
    "q": "Kiểu trả về mặc định của một hàm (function) trong Kotlin khi không khai báo kiểu trả về là gì?",
    "opts": [
      "Unit",
      "Double",
      "void",
      "Int"
    ],
    "ans": 0,
    "hint": "Kotlin không dùng từ khóa void như Java/C.",
    "exp": "Mặc định mọi hàm Kotlin không chỉ định kiểu trả về đều trả về <b>Unit</b> (tương đương <code>void</code> trong Java nhưng là một singleton object thực thụ)."
  },
  {
    "id": "it4785_old_014",
    "chapter": 1,
    "topic": "Đề GK 20231 · Kotlin when statement",
    "source": "Đề GK 20231 · #76c978 · Đề GK 20241 · 154043 · Câu 15",
    "type": "mc",
    "q": "Câu lệnh <code>when</code> trong Kotlin tương đương với cấu trúc điều khiển nào trong Java / C / C++?",
    "opts": [
      "continue",
      "break",
      "switch",
      "if"
    ],
    "ans": 2,
    "hint": "So sánh một giá trị với nhiều nhánh điều kiện.",
    "exp": "<code>when</code> trong Kotlin là phiên bản mạnh mẽ và linh hoạt hơn của câu lệnh <b>switch</b> trong Java/C."
  },
  {
    "id": "it4785_old_015",
    "chapter": 4,
    "topic": "Đề GK 20231 · Kế thừa lớp Button",
    "source": "Đề GK 20231 · #2599de · Đề GK 20241 · 154043 · Câu 1",
    "type": "mc",
    "q": "Lớp cha trực tiếp (direct parent class) của lớp <code>Button</code> trong Android là lớp nào?",
    "opts": [
      "android.widget.View",
      "android.view.TextView",
      "android.view.View",
      "android.widget.TextView"
    ],
    "ans": 3,
    "hint": "Button thực chất là một TextView có thể nhấn được; để ý package widget vs view.",
    "exp": "Phân cấp kế thừa chuẩn: <code>java.lang.Object → android.view.View → android.widget.TextView → android.widget.Button</code>. Do đó lớp cha trực tiếp là <b>android.widget.TextView</b>."
  },
  {
    "id": "it4785_old_016",
    "chapter": 4,
    "topic": "Đề GK 20231 · ImageView scaleType",
    "source": "Đề GK 20231 · #39fb6d · Đề GK 20211 · Lớp 128730 · Câu 11",
    "type": "mc",
    "q": "Giá trị nào của thuộc tính <code>scaleType</code> trên <code>ImageView</code> giúp co giãn ảnh vừa khung mà <b>giữ nguyên tỷ lệ khung hình</b> (không bị cắt xén ảnh)?",
    "opts": [
      "centerInside",
      "fitXY",
      "centerCrop",
      "center"
    ],
    "ans": 0,
    "hint": "fitXY làm méo ảnh; centerCrop cắt bớt rìa ảnh; center không co giãn.",
    "exp": "<b>centerInside</b> thu nhỏ ảnh vừa khung (giữ nguyên kích thước nếu ảnh đã nhỏ hơn khung) mà vẫn giữ đúng tỷ lệ gốc (aspect ratio) và không cắt mất nội dung ảnh."
  },
  {
    "id": "it4785_old_017",
    "chapter": 4,
    "topic": "Đề GK 20231 · EditText Password",
    "source": "Đề GK 20231 · #b9bc89 · Đề GK 20201 · Đề 1 · Câu 16",
    "type": "sa",
    "saMode": "text",
    "q": "Để một <code>EditText</code> hiển thị dạng mật khẩu (ẩn ký tự thành dấu <code>•</code> hoặc <code>*</code>), cần gán thuộc tính <code>android:inputType</code> giá trị là gì?",
    "ans": "textPassword",
    "acceptText": [
      "textpassword"
    ],
    "disp": "textPassword",
    "hint": "Ghép từ text + Password (camelCase).",
    "exp": "Đặt <code>android:inputType=\"textPassword\"</code> giúp ẩn ký tự người dùng nhập vào ô mật khẩu."
  },
  {
    "id": "it4785_old_018",
    "chapter": 4,
    "topic": "Đề GK 20231 · Phân biệt nhiều Button",
    "source": "Đề GK 20231 · #6b8296 · Đề GK 20241 · 151903 · Câu 20",
    "type": "mc",
    "q": "Nếu nhiều <code>Button</code> trong cùng 1 Activity đều gọi <code>setOnClickListener(this)</code>, trong hàm callback <code>onClick(v: View)</code> ta phân biệt nút nào vừa được bấm bằng thuộc tính nào?",
    "opts": [
      "Dựa vào thứ tự khai báo trong file XML",
      "Dựa vào tên của nút",
      "Dựa vào vị trí của nút trên màn hình",
      "Dựa vào định danh của nút"
    ],
    "ans": 3,
    "hint": "So sánh trong khối when (v.id) { R.id.btnA -&gt; ... }.",
    "exp": "<b>Dựa vào định danh của nút</b>: sử dụng <code>view.id</code> (Java: <code>view.getId()</code>) để đối chiếu với các định danh <code>R.id.*</code> trong khối <code>when</code> / <code>switch</code>."
  },
  {
    "id": "it4785_old_019",
    "chapter": 4,
    "topic": "Đề GK 20231 · Sự kiện nhấn giữ",
    "source": "Đề GK 20231 · #fd9ca3 · Đề GK 20241 · Test A · Câu 2 · Đề GK 20241 · 151903 · Câu 4",
    "type": "mc",
    "q": "Phương thức nào của <code>View</code> dùng để bắt sự kiện người dùng <b>nhấn và giữ</b> (press and hold) trên nút bấm?",
    "opts": [
      "setLongClickListener",
      "setOnLongClickListener",
      "setOnClickListener",
      "setOnLongTouchListener"
    ],
    "ans": 1,
    "hint": "Tất cả listener sự kiện tương tác trong Android đều bắt đầu bằng setOn...",
    "exp": "<b>setOnLongClickListener</b> đăng ký lắng nghe sự kiện nhấn giữ (callback trả về <code>Boolean</code> — <code>true</code> nếu đã tiêu thụ sự kiện)."
  },
  {
    "id": "it4785_old_020",
    "chapter": 8,
    "topic": "Đề GK 20231 · Tên lớp Data Binding",
    "source": "Đề GK 20231 · #eeb70a",
    "type": "sa",
    "saMode": "text",
    "q": "Nếu layout của Activity tên là <code>activity_sample.xml</code> (của <code>SampleActivity</code>), tên lớp Binding được Android tự động sinh ra khi bật Data Binding / View Binding là gì?",
    "ans": "ActivitySampleBinding",
    "acceptText": [
      "activitysamplebinding"
    ],
    "disp": "ActivitySampleBinding",
    "hint": "Chuyển tên file XML từ snake_case sang PascalCase rồi thêm hậu tố Binding.",
    "exp": "Quy tắc đặt tên Binding class: bỏ dấu <code>_</code>, viết hoa chữ cái đầu mỗi từ và nối hậu tố <code>Binding</code> → <b>ActivitySampleBinding</b>."
  },
  {
    "id": "it4785_old_021",
    "chapter": 7,
    "topic": "Đề GK 20231 · Dialog che một phần Activity",
    "source": "Đề GK 20231 · #311261",
    "type": "mc",
    "q": "Khi một hộp thoại (dialog) xuất hiện và che khuất <b>một phần</b> màn hình của Activity, phương thức vòng đời nào sẽ được gọi?",
    "opts": [
      "onDestroy() vì Activity không còn được tương tác.",
      "onPause() vì Activity mất focus nhưng vẫn còn nhìn thấy một phần.",
      "onStop() vì Activity bị che khuất hoàn toàn.",
      "onPause() và onStop() cùng lúc."
    ],
    "ans": 1,
    "hint": "Phân biệt 'mất focus' và 'không còn nhìn thấy'.",
    "exp": "Vì Activity vẫn nhìn thấy ở phía sau hộp thoại, hệ thống chỉ gọi <b>onPause()</b>, KHÔNG gọi <code>onStop()</code>."
  },
  {
    "id": "it4785_old_022",
    "chapter": 7,
    "topic": "Đề GK 20231 · Fragment onCreateView",
    "source": "Đề GK 20231 · #57a5",
    "type": "mc",
    "q": "Đúng hay Sai: Phương thức <code>onCreateView()</code> chỉ được gọi <b>một lần duy nhất</b> trong toàn bộ vòng đời của một Fragment?",
    "opts": [
      "Đúng (True)",
      "Sai (False)"
    ],
    "ans": 1,
    "hint": "Khi Fragment nằm trong Back Stack và người dùng quay lại, view của Fragment có thể bị hủy và tạo lại.",
    "exp": "<b>Sai (False)</b>. View của Fragment có vòng đời riêng; <code>onCreateView()</code> có thể được gọi nhiều lần (VD: khi người dùng rời Fragment vào Back Stack khiến <code>onDestroyView()</code> chạy rồi quay lại)."
  },
  {
    "id": "it4785_old_023",
    "chapter": 7,
    "topic": "Đề GK 20231 · Fragment onViewCreated",
    "source": "Đề GK 20231 · #698a49",
    "type": "ms",
    "q": "Trong vòng đời Fragment, những công việc nào NÊN được thực hiện trong <code>onViewCreated()</code>?",
    "opts": [
      "Inflate layout XML",
      "Ánh xạ/binding các đối tượng View với thuộc tính trong Fragment",
      "Cấu hình Options Menu",
      "Thiết lập thuộc tính cho từng View riêng lẻ, ví dụ gắn adapter cho RecyclerView"
    ],
    "ans": [
      1,
      3
    ],
    "hint": "Việc inflate layout thuộc về onCreateView(), còn onViewCreated() chạy ngay sau khi View đã tồn tại.",
    "exp": "Các công việc nên làm trong <code>onViewCreated()</code> gồm: <b>Ánh xạ/binding các đối tượng View với thuộc tính trong Fragment</b> và <b>Thiết lập thuộc tính cho từng View riêng lẻ, ví dụ gắn adapter cho RecyclerView</b>. Việc inflate layout XML thuộc về <code>onCreateView()</code>, còn cấu hình Options Menu được xử lý ở các callback menu (ví dụ <code>onCreateOptionsMenu()</code> / <code>MenuProvider</code>)."
  },
  {
    "id": "it4785_old_024",
    "chapter": 6,
    "topic": "Đề GK 20231 · Nút Up với Navigation",
    "source": "Đề GK 20231 · #7dc5ec",
    "type": "sa",
    "saMode": "text",
    "q": "Phương thức nào cần được ghi đè (override) trong Host Activity để nút mũi tên quay lại (Up button) trên App Bar hoạt động đúng với Jetpack Navigation (Fragment)?",
    "ans": "onSupportNavigateUp",
    "acceptText": [
      "onsupportnavigateup",
      "onsupportnavigateup()"
    ],
    "disp": "onSupportNavigateUp()",
    "hint": "Trả về navController.navigateUp() || super.onSupportNavigateUp().",
    "exp": "Ghi đè <b>onSupportNavigateUp()</b> trong Activity chứa <code>NavHostFragment</code> để chuyển tiếp sự kiện nhấn nút Up trên ActionBar/Toolbar cho <code>NavController</code>."
  },
  {
    "id": "it4785_old_025",
    "chapter": 6,
    "topic": "Đề GK 20231 · Implicit Intent sai",
    "source": "Đề GK 20231 · #865fie · Đề GK 20201 · Đề 1 · Câu 15",
    "type": "mc",
    "q": "Phát biểu nào sau đây là <b>SAI</b> về Intent (đặc biệt là Implicit Intent)?",
    "opts": [
      "Intent được kích hoạt bằng phương thức startActivity().",
      "Để gọi Implicit Intent, bạn BẮT BUỘC phải biết tên lớp của Activity đích.",
      "Explicit Intent yêu cầu chỉ rõ class của Activity muốn mở.",
      "Android runtime có thể hiển thị hộp thoại chọn ứng dụng nếu có nhiều app đáp ứng được Implicit Intent."
    ],
    "ans": 1,
    "hint": "Biết rõ tên class đích là đặc trưng của Explicit Intent, KHÔNG phải Implicit Intent.",
    "exp": "<b>Implicit Intent</b> chỉ mô tả hành động (action) và dữ liệu (data/URI), KHÔNG cần biết tên class của Activity đích. Phát biểu khẳng định bắt buộc phải biết tên class đích là <b>SAI</b> (đó là đặc trưng của Explicit Intent)."
  },
  {
    "id": "it4785_old_026",
    "chapter": 6,
    "topic": "Đề GK 20231 · Implicit Intent Code",
    "source": "Đề GK 20231 · #fbb3e2 · #0f1c53",
    "type": "mc",
    "q": "Cho đoạn mã Kotlin gửi tin nhắn SMS sau. Giá trị thích hợp nhất để điền vào chỗ trống <code>[ ]</code> là gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "SmsIntent.kt",
      "code": "val intent = Intent([ ], Uri.parse(\"smsto:123456789\"))\nintent.putExtra(\"sms_body\", \"hello\")\nstartActivity(intent)"
    },
    "opts": [
      "Intent.ACTION_SENDTO",
      "Intent.ACTION_SEND_SMS",
      "Intent.ACTION_SEND",
      "Intent.ACTION_SEND_MULTIPLE"
    ],
    "ans": 0,
    "hint": "Hành động mở ứng dụng nhắn tin kèm URI smsto: để người dùng xác nhận gửi.",
    "exp": "<b>Intent.ACTION_SENDTO</b> (hoặc <code>ACTION_VIEW</code> với scheme <code>sms:</code>/<code>smsto:</code>) dùng để gửi dữ liệu tới một địa chỉ xác định trong URI mà không yêu cầu quyền gọi trực tiếp."
  },
  {
    "id": "it4785_old_027",
    "chapter": 6,
    "topic": "Đề GK 20231 · Intent mở web",
    "source": "Đề GK 20231 · #9450be",
    "type": "mc",
    "q": "Để phân tích chuỗi địa chỉ website thành đối tượng <code>Uri</code> cho Implicit Intent trong Kotlin, đoạn mã chuẩn là:",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "OpenWeb.kt",
      "code": "val address = [1].parse(\"https://soict.hust.edu.vn\")\nval intent = Intent([2], address)\nstartActivity(intent)"
    },
    "opts": [
      "[1] = Uri, [2] = Intent.ACTION_VIEW",
      "[1] = URL, [2] = Intent.ACTION_OPEN",
      "[1] = String, [2] = Intent.ACTION_SEND",
      "[1] = HttpUrl, [2] = Intent.ACTION_BROWSER"
    ],
    "ans": 0,
    "hint": "Intent nhận tham số thứ 2 kiểu android.net.Uri.",
    "exp": "Sử dụng <b>Uri.parse(\"https://...\")</b> kết hợp với hành động chuẩn <b>Intent.ACTION_VIEW</b> để mở trình duyệt."
  },
  {
    "id": "it4785_old_028",
    "chapter": 2,
    "topic": "Đề GK 20231 · Abstract Class Kotlin",
    "source": "Đề GK 20231 · #716dd3",
    "type": "ms",
    "q": "Chọn TẤT CẢ các phát biểu <b>ĐÚNG</b> về lớp trừu tượng (<code>abstract class</code>) trong Kotlin:",
    "opts": [
      "Có thể được lớp con kế thừa và cài đặt các thành viên trừu tượng.",
      "Có thể khai báo cả thuộc tính/phương thức trừu tượng lẫn phương thức đã có phần cài đặt.",
      "Có thể khởi tạo trực tiếp đối tượng bằng từ khóa gọi constructor của lớp abstract.",
      "Lớp abstract mặc định có thể được kế thừa bởi lớp con."
    ],
    "ans": [
      0,
      1,
      3
    ],
    "hint": "Không thể tạo instance trực tiếp từ một abstract class.",
    "exp": "Lớp <code>abstract</code> không thể khởi tạo trực tiếp đối tượng; nó mặc định mở để kế thừa và có thể chứa cả thành viên trừu tượng lẫn cụ thể."
  },
  {
    "id": "it4785_old_029",
    "chapter": 2,
    "topic": "Đề GK 20231 · Khởi tạo đối tượng",
    "source": "Đề GK 20231 · #23f10d",
    "type": "sa",
    "saMode": "text",
    "q": "Điền từ khóa tiếng Anh còn thiếu: <i>\"The [___] is called when you create an instance of a class.\"</i>",
    "ans": "constructor",
    "acceptText": [
      "constructor",
      "hàm tạo",
      "ham tao"
    ],
    "disp": "constructor",
    "hint": "Trong Kotlin có primary constructor và secondary constructor.",
    "exp": "<b>Constructor</b> (hàm khởi tạo) được gọi tự động mỗi khi tạo một thể hiện (instance) mới của lớp."
  },
  {
    "id": "it4785_old_030",
    "chapter": 3,
    "topic": "Đề GK 20231 · Toast vs Logcat",
    "source": "Đề GK 20231 · #5421c",
    "type": "mc",
    "q": "Khi gỡ lỗi (debug) ứng dụng Android, phát biểu nào sau đây là ĐÚNG về sự khác biệt giữa <code>Toast</code> và <code>Logcat</code>?",
    "opts": [
      "Toast hiển thị thông điệp tạm thời trên màn hình thiết bị, còn Logcat ghi log chi tiết trên máy tính phát triển.",
      "Toast chỉ dùng được trên thiết bị thật, không chạy trên máy ảo AVD.",
      "Logcat hiển thị hộp thoại popup chặn thao tác người dùng.",
      "Logcat chỉ ghi được lỗi mức ERROR."
    ],
    "ans": 0,
    "hint": "Logcat hỗ trợ các mức Verbose, Debug, Info, Warn, Error, Assert.",
    "exp": "<b>Toast</b> hiện thông báo ngắn trực tiếp trên thiết bị người dùng, còn <b>Logcat</b> ghi nhật ký theo mức độ (<code>Log.v/d/i/w/e</code>) để lập trình viên theo dõi trong Android Studio."
  },
  {
    "id": "it4785_old_031",
    "chapter": 3,
    "topic": "Đề GK 20231 · ConstraintLayout XML",
    "source": "Đề GK 20231 · #0e8ea2",
    "type": "mc",
    "q": "Xét hai <code>TextView</code> trong <code>ConstraintLayout</code>: <code>tvA</code> có <code>app:layout_constraintStart_toStartOf=\"parent\"</code> và <code>tvB</code> có <code>app:layout_constraintTop_toTopOf=\"@id/tvA\"</code>. Phát biểu nào ĐÚNG?",
    "visual": {
      "kind": "code",
      "lang": "xml",
      "title": "constraint_demo.xml",
      "code": "<TextView\n    android:id=\"@+id/tvA\"\n    app:layout_constraintStart_toStartOf=\"parent\"\n    app:layout_constraintTop_toTopOf=\"parent\" />\n<TextView\n    android:id=\"@+id/tvB\"\n    app:layout_constraintStart_toEndOf=\"@id/tvA\"\n    app:layout_constraintTop_toTopOf=\"@id/tvA\" />"
    },
    "opts": [
      "Cạnh bắt đầu của tvA căn theo cạnh Start của parent, và cạnh trên của tvA thẳng hàng với cạnh Top của tvB.",
      "tvA nằm ngay phía trên tvB theo chiều dọc.",
      "tvB nằm đè hoàn toàn lên tvA.",
      "tvA được căn giữa màn hình theo chiều ngang."
    ],
    "ans": 0,
    "hint": "Đọc từng ràng buộc: constraint&lt;Cạnh của View này&gt;_to&lt;Cạnh của View đích&gt;Of.",
    "exp": "<b>Cạnh bắt đầu của tvA căn theo cạnh Start của parent, và cạnh trên của tvA thẳng hàng với cạnh Top của tvB</b>. Cụ thể, <code>Start_toStartOf=\"parent\"</code> neo mép trái (bắt đầu) của <code>tvA</code> sát parent; <code>Top_toTopOf=\"@id/tvA\"</code> căn đỉnh của <code>tvB</code> ngang bằng đỉnh của <code>tvA</code>."
  },
  {
    "id": "it4785_old_032",
    "chapter": 7,
    "topic": "Đề GK 20231 · onCreate() tasks",
    "source": "Đề GK 20231 · #2ad9e",
    "type": "ms",
    "q": "Những công việc nào sau đây PHÙ HỢP để thực hiện trong phương thức <code>onCreate()</code> của Activity?",
    "opts": [
      "Cấu hình View, ví dụ đặt LayoutManager cho RecyclerView",
      "Xác định các mục hiển thị trong Options Menu",
      "Lấy dữ liệu extras từ Intent đã khởi chạy Activity",
      "Xử lý sự kiện nhấn vào mục trong Options Menu"
    ],
    "ans": [
      0,
      2
    ],
    "hint": "Options Menu được khởi tạo trong onCreateOptionsMenu() và xử lý trong onOptionsItemSelected().",
    "exp": "Trong <code>onCreate()</code> ta thực hiện khởi tạo giao diện (<code>setContentView</code>, cấu hình <code>RecyclerView</code>) và đọc <code>intent.extras</code>. Phần menu thuộc <code>onCreateOptionsMenu()</code> / <code>onOptionsItemSelected()</code>."
  },
  {
    "id": "it4785_old_033",
    "chapter": 4,
    "topic": "Đề GK 20231 · ScrollView",
    "source": "Đề GK 20231 · #000ae4 · Đề GK 20241 · Test A · Câu 5",
    "type": "mc",
    "q": "Khi Activity có quá nhiều điều khiển nhập liệu khiến chiều cao layout vượt quá chiều cao màn hình điện thoại, nên dùng <code>ViewGroup</code> nào?",
    "opts": [
      "ScrollView",
      "LinearLayout",
      "HorizontalScrollView",
      "VerticalScrollView"
    ],
    "ans": 0,
    "hint": "ScrollView chuẩn của Android cuộn theo chiều dọc (không có lớp VerticalScrollView).",
    "exp": "<b>ScrollView</b> cho phép cuộn nội dung theo chiều dọc khi chiều cao layout lớn hơn màn hình. Android không có lớp <code>VerticalScrollView</code>."
  },
  {
    "id": "it4785_old_034",
    "chapter": 4,
    "topic": "Đề GK 20231 · Kế thừa RadioGroup",
    "source": "Đề GK 20231 · #020c37",
    "type": "mc",
    "q": "Lớp <code>RadioGroup</code> kế thừa trực tiếp từ lớp nào trong Android?",
    "opts": [
      "LinearLayout",
      "RelativeLayout",
      "android.widget.view",
      "ConstraintLayout",
      "ViewGroup"
    ],
    "ans": 0,
    "hint": "RadioGroup xếp các RadioButton theo một hàng ngang hoặc một cột dọc.",
    "exp": "<code>RadioGroup</code> kế thừa trực tiếp từ <b>LinearLayout</b> (<code>android.widget.LinearLayout</code>, nên có thuộc tính <code>android:orientation</code> để xếp dọc hoặc ngang)."
  },
  {
    "id": "it4785_old_035",
    "chapter": 1,
    "topic": "Đề GK 20231 · Cách tiếp cận phát triển Android",
    "source": "Đề GK 20231 · #0af446",
    "type": "ms",
    "q": "Những cách tiếp cận hoặc ngôn ngữ nào có thể dùng để phát triển ứng dụng Android?",
    "opts": [
      "Native approach: Java/Kotlin",
      "Web-based approach",
      "Universal Windows Platform (UWP) approach",
      "Objective-C",
      "Flutter"
    ],
    "ans": [
      0,
      1,
      4
    ],
    "hint": "UWP dành cho hệ sinh thái Windows; Objective-C dành cho iOS/macOS.",
    "exp": "Ứng dụng Android có thể được phát triển bằng <b>Native (Java/Kotlin)</b>, <b>Web-based (hybrid/PWA)</b> hoặc đa nền tảng như <b>Flutter</b>. UWP là của Windows và Objective-C là của Apple."
  },
  {
    "id": "it4785_old_036",
    "chapter": 6,
    "topic": "Đề GK 20231 · onCreateOptionsMenu",
    "source": "Đề GK 20231 · #0bcca0",
    "type": "mc",
    "q": "Nếu ghi đè phương thức callback <code>onCreateOptionsMenu()</code> trong Activity, bạn đang tạo loại menu nào?",
    "opts": [
      "Popup Menu",
      "ActionBar Menu",
      "Context Menu",
      "Navigation Drawer Menu"
    ],
    "ans": 1,
    "hint": "Menu nằm trên thanh công cụ ứng dụng (App Bar / Action Bar).",
    "exp": "<code>onCreateOptionsMenu()</code> khởi tạo các mục của <b>ActionBar Menu</b> (Options Menu)."
  },
  {
    "id": "it4785_old_037",
    "chapter": 7,
    "topic": "Đề GK 20231 · onSaveInstanceState",
    "source": "Đề GK 20231 · #0bd251",
    "type": "mc",
    "q": "Việc ghi đè phương thức <code>onSaveInstanceState()</code> KHÔNG phù hợp trong tình huống nào?",
    "opts": [
      "Lưu một số trạng thái của Activity để khôi phục khi thiết bị thay đổi cấu hình",
      "Lưu một số trạng thái của Activity để khôi phục khi người dùng xoay màn hình",
      "Lưu một số trạng thái của Activity để khôi phục khi người dùng đổi ngôn ngữ thiết bị",
      "Lưu dữ liệu vào thẻ nhớ SD để sử dụng lâu dài về sau"
    ],
    "ans": 3,
    "hint": "Bundle của onSaveInstanceState chỉ giữ dữ liệu tạm thời nhỏ trong bộ nhớ phiên làm việc.",
    "exp": "<code>onSaveInstanceState()</code> chỉ dùng cho dữ liệu trạng thái UI nhỏ và tạm thời khi Activity bị tạo lại do đổi cấu hình hoặc hệ thống thu hồi. Để <b>lưu lâu dài trên thẻ nhớ SD / đĩa</b> phải dùng file storage, SharedPreferences hoặc SQLite/Room."
  },
  {
    "id": "it4785_old_038",
    "chapter": 7,
    "topic": "Đề GK 20231 · Kết thúc Activity",
    "source": "Đề GK 20231 · #0d0692 · Đề GK 20211 · Lớp 128730 · Câu 29",
    "type": "mc",
    "q": "Phương thức nào được gọi để đóng/kết thúc (shutdown/finish) một Activity hiện tại?",
    "opts": [
      "destroy()",
      "finish()",
      "dispose()",
      "finishActivity()"
    ],
    "ans": 1,
    "hint": "Không gọi trực tiếp callback vòng đời onDestroy().",
    "exp": "Gọi <b>finish()</b> để yêu cầu hệ thống đóng Activity hiện tại và loại nó khỏi back stack; hệ thống sau đó sẽ tự động gọi <code>onPause()</code> → <code>onStop()</code> → <code>onDestroy()</code>."
  },
  {
    "id": "it4785_old_039",
    "chapter": 1,
    "topic": "Đề GK 20231 · Tính linh hoạt của Android",
    "source": "Đề GK 20231 · #15c61a",
    "type": "mc",
    "q": "Đâu là điểm linh hoạt của thiết bị Android so với thiết bị iOS?",
    "opts": [
      "Dữ liệu người dùng được bảo mật hơn",
      "Có thể kết nối với nhiều thiết bị ngoại vi như chuột hoặc bàn phím",
      "Sao lưu và khôi phục dữ liệu dễ dàng với dịch vụ đám mây",
      "Cho phép cài đặt ứng dụng từ nguồn bên thứ ba"
    ],
    "ans": 3,
    "hint": "Android hỗ trợ sideloading file APK ngoài Google Play Store.",
    "exp": "Điểm linh hoạt nổi bật của Android so với iOS là <b>cho phép cài đặt ứng dụng từ nguồn bên thứ ba</b> (ngoài kho ứng dụng Google Play Store)."
  },
  {
    "id": "it4785_old_040",
    "chapter": 3,
    "topic": "Đề GK 20231 · Biểu tượng ứng dụng & Mật độ màn hình",
    "source": "Đề GK 20231 · #167926",
    "type": "ms",
    "q": "Những phát biểu nào sau đây là ĐÚNG về biểu tượng ứng dụng (app icons) và tài nguyên ảnh trong Android?",
    "opts": [
      "Chỉ cần cung cấp duy nhất một ảnh bitmap là đủ để icon hiển thị sắc nét trên mọi thiết bị Android.",
      "mdpi, hdpi, xhdpi, xxhdpi và xxxhdpi là các qualifier mật độ màn hình cho thư mục tài nguyên.",
      "Adaptive icons gồm hai lớp foreground và background, kèm mặt nạ do OEM áp dụng lên trên.",
      "Vector drawables chỉ hoạt động ở một mật độ màn hình cố định và không nên co giãn."
    ],
    "ans": [
      1,
      2
    ],
    "hint": "Vector drawable co giãn không vỡ nét; ảnh bitmap cần nhiều mật độ.",
    "exp": "Các hậu tố <b>mdpi/hdpi/xhdpi/xxhdpi/xxxhdpi</b> phân loại tài nguyên bitmap theo mật độ điểm ảnh, và <b>Adaptive icons</b> tách lớp foreground/background để OEM áp mặt nạ. Vector drawable có thể co giãn sắc nét trên mọi mật độ."
  },
  {
    "id": "it4785_old_041",
    "chapter": 6,
    "topic": "Đề GK 20231 · Phát biểu sai về Intent",
    "source": "Đề GK 20231 · #1d1720",
    "type": "mc",
    "q": "Phát biểu nào sau đây là SAI về Intent trong Android?",
    "opts": [
      "Intent được thực thi thông qua phương thức startActivity().",
      "Implicit intent luôn khiến hệ thống hỏi người dùng nên mở ứng dụng nào.",
      "Explicit intent yêu cầu chỉ rõ lớp của Activity muốn mở.",
      "Cả implicit và explicit intent đều cho phép ứng dụng mở một Activity khác."
    ],
    "ans": 1,
    "hint": "Điều gì xảy ra nếu chỉ có duy nhất 1 ứng dụng khớp với Implicit Intent?",
    "exp": "Nếu chỉ có một ứng dụng đáp ứng Implicit Intent, hệ thống sẽ mở thẳng ứng dụng đó chứ KHÔNG hiện hộp thoại chọn app (app chooser). Cho nên phát biểu &quot;<b>Implicit intent luôn khiến hệ thống hỏi người dùng nên mở ứng dụng nào</b>&quot; là <b>SAI</b>."
  },
  {
    "id": "it4785_old_042",
    "chapter": 4,
    "topic": "Đề GK 20231 · Mục đích của RadioGroup",
    "source": "Đề GK 20231 · #3dc7d2",
    "type": "ms",
    "q": "Mục đích của việc sử dụng <code>RadioGroup</code> là gì?",
    "opts": [
      "Gom nhóm các đối tượng RadioButton",
      "Sắp xếp các RadioButton theo hàng hoặc theo cột",
      "Thay thế hoàn toàn LinearLayout",
      "Biến RadioButton hoạt động giống CheckBox",
      "Xác định RadioButton nào đang được chọn"
    ],
    "ans": [
      0,
      1,
      4
    ],
    "hint": "RadioGroup đảm bảo chọn loại trừ nhau trong cùng nhóm và cung cấp checkedRadioButtonId.",
    "exp": "<b>RadioGroup</b> dùng để gom nhóm các <code>RadioButton</code> (chọn duy nhất một), sắp xếp theo hàng/cột (vì kế thừa <code>LinearLayout</code>) và xác định nút đang được chọn qua <code>checkedRadioButtonId</code>."
  },
  {
    "id": "it4785_old_043",
    "chapter": 1,
    "topic": "Đề GK 20231 · Thách thức phát triển Android",
    "source": "Đề GK 20231 · #53c0b3 · Đề GK 20241 · 154043 · Câu 2",
    "type": "mc",
    "q": "Ý kiến nào KHÔNG phải là một thách thức khi lập trình ứng dụng Android?",
    "opts": [
      "Lập trình viên phải sử dụng công cụ lập trình trên các hệ điều hành khác nhau.",
      "Ứng dụng cần tương thích với nhiều phiên bản hệ điều hành Android khác nhau.",
      "Ứng dụng cần thiết kế phù hợp với nhiều độ phân giải màn hình khác nhau.",
      "Mã nguồn và dữ liệu người dùng cần được bảo mật."
    ],
    "ans": 0,
    "hint": "Android Studio chạy đồng nhất trên Windows, macOS và Linux.",
    "exp": "Phát biểu &quot;<b>Lập trình viên phải sử dụng công cụ lập trình trên các hệ điều hành khác nhau</b>&quot; là ưu điểm (dùng Android Studio linh hoạt trên Windows, macOS, Linux), KHÔNG phải thách thức. Ba mục còn lại (tương thích phiên bản, đa độ phân giải, bảo mật) đều là thách thức thực tế."
  },
  {
    "id": "it4785_old_044",
    "chapter": 3,
    "topic": "Đề GK 20231 · Hệ thống build Gradle",
    "source": "Đề GK 20231 · #5775e0",
    "type": "ms",
    "q": "Những phát biểu nào sau đây là ĐÚNG về Gradle trong Android Studio?",
    "opts": [
      "Gradle là hệ thống build tự động được Android Studio sử dụng để biên dịch ứng dụng.",
      "Gradle xử lý việc cài đặt ứng dụng của bạn lên thiết bị.",
      "Tập tin build.gradle của ứng dụng được viết bằng XML.",
      "Bạn có thể cấu hình các tùy chọn đặc thù Android cho dự án trong build.gradle của module app.",
      "Cấu hình Gradle không thể thay đổi sau khi tạo dự án."
    ],
    "ans": [
      0,
      1,
      3
    ],
    "hint": "build.gradle dùng Groovy hoặc Kotlin DSL (không phải XML) và có thể chỉnh sửa bất cứ lúc nào.",
    "exp": "Các phát biểu đúng là: <b>Gradle là hệ thống build tự động được Android Studio sử dụng để biên dịch ứng dụng.</b>, <b>Gradle xử lý việc cài đặt ứng dụng của bạn lên thiết bị.</b> (dưới nền Android Gradle Plugin ủy quyền tác vụ cài đặt qua ADB), và <b>Bạn có thể cấu hình các tùy chọn đặc thù Android cho dự án trong build.gradle của module app.</b> File <code>build.gradle</code> viết bằng Groovy/Kotlin DSL chứ không phải XML, và có thể chỉnh sửa sau khi tạo project."
  },
  {
    "id": "it4785_old_045",
    "chapter": 1,
    "topic": "Đề GK 20231 · Ngôn ngữ lập trình Android native",
    "source": "Đề GK 20231 · #59a05d",
    "type": "ms",
    "q": "Những ngôn ngữ nào có thể được dùng để lập trình ứng dụng Android dạng native?",
    "opts": [
      "Java",
      "HTML, CSS, JavaScript",
      "Kotlin",
      "C/C++"
    ],
    "ans": [
      0,
      2,
      3
    ],
    "hint": "Android hỗ trợ JVM (Java/Kotlin) và NDK (C/C++).",
    "exp": "Các ngôn ngữ lập trình Android <b>native</b> gồm <b>Java</b>, <b>Kotlin</b> và <b>C/C++</b> (thông qua Android NDK). HTML/CSS/JavaScript dành cho hướng web/hybrid."
  },
  {
    "id": "it4785_old_046",
    "chapter": 6,
    "topic": "Đề GK 20231 · Context Menu",
    "source": "Đề GK 20231 · #6300",
    "type": "mc",
    "q": "Loại menu nào sẽ mở ra khi người dùng nhấn và giữ một widget trong một khoảng thời gian?",
    "opts": [
      "Instant Menu",
      "Context Menu",
      "Drawer Menu",
      "Option Menu"
    ],
    "ans": 1,
    "hint": "Menu ngữ cảnh gắn với một view cụ thể qua registerForContextMenu().",
    "exp": "Nhấn giữ vào một view đã đăng ký sẽ kích hoạt <b>Context Menu</b> (menu ngữ cảnh)."
  },
  {
    "id": "it4785_old_047",
    "chapter": 3,
    "topic": "Đề GK 20231 · ImageView setImageResource",
    "source": "Đề GK 20231 · #65acb4 · Đề GK 20241 · Test A · Câu 5 (11/12)",
    "type": "mc",
    "q": "Giả sử có ảnh <code>mobile.png</code> trong thư mục <code>res/drawable</code>. Phương thức nào dùng để đặt ảnh đó làm nguồn cho <code>ImageView</code>?",
    "opts": [
      "setImageResource(R.id.mobile)",
      "setImageResource(R.drawable.mobile)",
      "setImageDrawable(R.drawable.mobile)",
      "setImageResource(R.drawable.mobile.png)"
    ],
    "ans": 1,
    "hint": "Tài nguyên trong res/drawable bỏ phần mở rộng .png và dùng setImageResource(Int).",
    "exp": "Dùng <b>setImageResource(R.drawable.mobile)</b>. Lưu ý <code>R.drawable.mobile</code> là số nguyên resource ID (không có đuôi <code>.png</code>), còn <code>setImageDrawable()</code> nhận đối tượng <code>Drawable</code> chứ không nhận <code>Int</code>."
  },
  {
    "id": "it4785_old_048",
    "chapter": 5,
    "topic": "Đề GK 20231 · Material Components for Android",
    "source": "Đề GK 20231 · #729666",
    "type": "ms",
    "q": "Vì sao nên sử dụng thư viện Material Components for Android?",
    "opts": [
      "Cung cấp các widget tuân theo hướng dẫn Material Design như text field và switch.",
      "Giúp mã nguồn biên dịch nhanh hơn.",
      "Cung cấp các Material theme mặc định để dùng trực tiếp hoặc mở rộng, tùy biến.",
      "Tự động đề xuất cách làm giao diện đẹp hơn trong mã nguồn.",
      "Giúp xây dựng trải nghiệm người dùng đẹp nhanh hơn."
    ],
    "ans": [
      0,
      2,
      4
    ],
    "hint": "Thư viện cung cấp component + theme chuẩn Material Design để tăng tốc dựng UI.",
    "exp": "<b>Material Components</b> cung cấp sẵn widget chuẩn Material Design, các theme mặc định dễ mở rộng và giúp lập trình viên xây dựng UI nhất quán, nhanh chóng hơn. Nó không làm tăng tốc biên dịch hay tự đề xuất thiết kế."
  },
  {
    "id": "it4785_old_049",
    "chapter": 6,
    "topic": "Đề GK 20231 · Mở Activity mới",
    "source": "Đề GK 20231 · #7addd1",
    "type": "mc",
    "q": "Phương thức nào được sử dụng để mở một Activity mới từ Activity hiện tại?",
    "opts": [
      "newActivity",
      "beginActivity",
      "startActivity",
      "openActivity"
    ],
    "ans": 2,
    "hint": "Nhận đối tượng Intent làm tham số.",
    "exp": "Sử dụng <b>startActivity(intent)</b> để khởi chạy một Activity mới từ Activity hiện tại."
  },
  {
    "id": "it4785_old_050",
    "chapter": 6,
    "topic": "Đề GK 20231 · Null safety với intent.extras",
    "source": "Đề GK 20231 · #7be67c",
    "type": "mc",
    "q": "Một Activity chạy đoạn mã Kotlin sau trong <code>onCreate()</code>. Chuyện gì sẽ xảy ra nếu thuộc tính <code>intent</code> bị <code>null</code>?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "NullIntent.kt",
      "code": "val message = intent.extras?.getString(\"message\").toString()"
    },
    "opts": [
      "Ứng dụng không bị crash vì extras được truy cập an toàn bằng ?.",
      "Ứng dụng bị crash vì truy cập thuộc tính extras trên một đối tượng intent bị null.",
      "Ứng dụng không bị crash vì extras được truy cập không an toàn bằng ?.",
      "Trình biên dịch tự động đổi thành chuỗi rỗng."
    ],
    "ans": 1,
    "hint": "Toán tử ?. đặt sau extras, KHÔNG phải đặt sau intent.",
    "exp": "Vì biểu thức là <code>intent.extras?.</code> nên nếu chính <code>intent</code> là <code>null</code>, thao tác <code>intent.extras</code> sẽ ném <code>NullPointerException</code> và <b>gây crash ứng dụng</b>."
  },
  {
    "id": "it4785_old_051",
    "chapter": 1,
    "topic": "Đề GK 20231 · Android Native Libraries",
    "source": "Đề GK 20231 · #8401ed",
    "type": "mc",
    "q": "Những thành phần nào sau đây thuộc tầng Native Libraries của Android?<br>1) WebKit &nbsp; 2) OpenGL &nbsp; 3) SQLite &nbsp; 4) Dalvik &nbsp; 5) OpenUI",
    "opts": [
      "1, 3, 4",
      "1, 2, 3",
      "1, 2, 5",
      "3, 4, 5"
    ],
    "ans": 1,
    "hint": "Dalvik thuộc Android Runtime (ART/Dalvik), không thuộc Native Libraries.",
    "exp": "Đáp án đúng là <b>1, 2, 3</b>: WebKit, OpenGL và SQLite là các thư viện C/C++ thuộc tầng Native Libraries. Dalvik là máy ảo thuộc tầng Android Runtime, còn OpenUI không phải thành phần chuẩn."
  },
  {
    "id": "it4785_old_052",
    "chapter": 6,
    "topic": "Đề GK 20231 · Mục đích Implicit Intent",
    "source": "Đề GK 20231 · #869042",
    "type": "mc",
    "q": "Mục đích chính của Implicit Intent trong Android là gì?",
    "opts": [
      "Đóng một Activity trong ứng dụng khác",
      "Mở một Service trong ứng dụng hiện tại",
      "Mở một Activity trong ứng dụng khác",
      "Mở một Activity trong ứng dụng hiện tại"
    ],
    "ans": 2,
    "hint": "Mô tả hành động mong muốn để hệ thống tìm ứng dụng phù hợp xử lý.",
    "exp": "<b>Implicit Intent</b> thường dùng để <b>mở một Activity (hoặc thực hiện tác vụ) ở ứng dụng khác</b> dựa trên action và data, không cần chỉ định class cụ thể."
  },
  {
    "id": "it4785_old_053",
    "chapter": 4,
    "topic": "Đề GK 20231 · Chọn nhiều sở thích",
    "source": "Đề GK 20231 · #9d90db",
    "type": "mc",
    "q": "Giả sử viết ứng dụng khảo sát 5 sở thích của người dùng, mỗi người có thể chọn nhiều sở thích. Control nhập liệu nào phù hợp nhất?",
    "opts": [
      "RadioButton",
      "RecyclerView",
      "DropDownList",
      "ListView",
      "CheckBox"
    ],
    "ans": 4,
    "hint": "RadioButton chỉ chọn một; cần điều khiển cho phép chọn nhiều độc lập.",
    "exp": "<b>CheckBox</b> cho phép người dùng đánh dấu đồng thời nhiều lựa chọn độc lập trong danh sách sở thích."
  },
  {
    "id": "it4785_old_054",
    "chapter": 7,
    "topic": "Đề GK 20231 · Các callback vòng đời Activity",
    "source": "Đề GK 20231 · #9f8f5e",
    "type": "mc",
    "q": "Tập hợp nào sau đây liệt kê ĐÚNG các phương thức callback của vòng đời Activity?",
    "opts": [
      "onCreate(), onInit(), onStart(), onPause(), onStop(), onDestroy(), onResume()",
      "onCreate(), onStart(), onResume(), onPause(), onStop(), onRestart(), onDestroy()",
      "onCreate(), onStart(), onPause(), onResume(), onFinish(), onStop(), onDestroy()",
      "onCreate(), onStart(), onActivityStarted(), onResume(), onPause(), onStop(), onActivityDestroy(), onDestroy()"
    ],
    "ans": 1,
    "hint": "7 callback chuẩn không bao gồm onInit(), onFinish(), onActivityStarted().",
    "exp": "7 phương thức callback chuẩn của Activity lifecycle là: <b>onCreate(), onStart(), onResume(), onPause(), onStop(), onRestart(), onDestroy()</b>."
  },
  {
    "id": "it4785_old_055",
    "chapter": 7,
    "topic": "Đề GK 20231 · Khi nào Activity bị tạo lại",
    "source": "Đề GK 20231 · #a73d85",
    "type": "ms",
    "q": "Khi nào Activity hiện tại bị reset (phương thức <code>onCreate()</code> được gọi lại)?",
    "opts": [
      "Người dùng xoay màn hình điện thoại",
      "Người dùng đổi ngôn ngữ hệ thống",
      "Người dùng nhấn nút Home và mở ứng dụng khác",
      "Điện thoại sắp hết pin"
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Các sự kiện thay đổi cấu hình (configuration changes) khiến Activity bị hủy và tạo lại.",
    "exp": "<b>Xoay màn hình</b> và <b>đổi ngôn ngữ thiết bị</b> đều là configuration changes nên hệ thống mặc định hủy và gọi lại <code>onCreate()</code> để nạp tài nguyên phù hợp."
  },
  {
    "id": "it4785_old_056",
    "chapter": 1,
    "topic": "Đề GK 20231 · Quy ước đặt tên phiên bản Android",
    "source": "Đề GK 20231 · #bd37a0",
    "type": "mc",
    "q": "Bắt đầu từ phiên bản nào thì Android KHÔNG còn lấy tên các loại bánh/đồ ngọt để đặt tên thương mại chính thức?",
    "opts": [
      "Android 11",
      "Android 9",
      "Android 10",
      "Android 8"
    ],
    "ans": 2,
    "hint": "Phiên bản cuối cùng dùng tên bánh công khai là Android 9 Pie.",
    "exp": "Từ <b>Android 10</b> (năm 2019), Google ngừng dùng tên đồ ngọt cho tên phiên bản thương mại và chỉ gọi theo số (Android 10, 11, 12...)."
  },
  {
    "id": "it4785_old_057",
    "chapter": 4,
    "topic": "Đề GK 20231 · Widget bấm được có ảnh",
    "source": "Đề GK 20231 · #be7dd2",
    "type": "ms",
    "q": "Những widget view nào có thể dùng để tạo một đối tượng có thể nhấn (clickable) kèm nội dung hình ảnh?",
    "opts": [
      "Button",
      "ImageButton",
      "ImageView",
      "Image",
      "TextView"
    ],
    "ans": [
      0,
      1,
      2
    ],
    "hint": "Mọi lớp con của View đều hỗ trợ setOnClickListener(); lớp Image không tồn tại trong android.widget.",
    "exp": "<b>Button</b> (kèm <code>drawableLeft</code>/background), <b>ImageButton</b> và <b>ImageView</b> (gắn <code>setOnClickListener</code>) đều dùng được làm nút có nội dung ảnh."
  },
  {
    "id": "it4785_old_058",
    "chapter": 3,
    "topic": "Đề GK 20231 · Nội dung thư mục res",
    "source": "Đề GK 20231 · #c8998a · Đề GK 20241 · 151903 · Câu 19",
    "type": "mc",
    "q": "Thư mục <code>res</code> KHÔNG chứa loại tệp tài nguyên nào sau đây?",
    "opts": [
      "File khai báo các thư viện phụ thuộc dùng trong dự án",
      "File định nghĩa chuỗi ký tự và màu sắc dùng chung",
      "File định nghĩa kích thước dùng chung",
      "File định nghĩa cấu trúc menu dùng trong dự án"
    ],
    "ans": 0,
    "hint": "Thư viện phụ thuộc được khai báo trong tập tin build.gradle.",
    "exp": "<b>File khai báo các thư viện phụ thuộc dùng trong dự án</b> (dependencies) được cấu hình trong <code>build.gradle</code>, không nằm trong thư mục <code>res/</code>."
  },
  {
    "id": "it4785_old_059",
    "chapter": 1,
    "topic": "Đề GK 20231 · Ưu điểm môi trường phát triển Android",
    "source": "Đề GK 20231 · #da12a7",
    "type": "ms",
    "q": "Những phát biểu nào là ưu điểm của môi trường phát triển ứng dụng Android so với iOS?",
    "opts": [
      "Trải nghiệm UI luôn tốt hơn",
      "Có thể phát triển ứng dụng trên nhiều hệ điều hành khác nhau",
      "Dễ dàng thử nghiệm trên thiết bị thật hơn",
      "Có thể sử dụng nhiều IDE khác nhau để phát triển ứng dụng"
    ],
    "ans": [
      1,
      2,
      3
    ],
    "hint": "iOS yêu cầu máy macOS và Xcode; Android hỗ trợ đa nền tảng.",
    "exp": "Android cho phép lập trình trên <b>Windows/macOS/Linux</b>, dùng nhiều IDE và <b>thử nghiệm trên thiết bị thật dễ dàng</b> (bật USB debugging). Phát biểu &quot;UI luôn tốt hơn&quot; mang tính chủ quan và sai."
  },
  {
    "id": "it4785_old_060",
    "chapter": 3,
    "topic": "Đề GK 20231 · Cấu hình Activity khởi chạy đầu tiên",
    "source": "Đề GK 20231 · #f2e · Đề GK 20201 · Đề 1 · Câu 14",
    "type": "mc",
    "q": "Muốn cấu hình Activity nào chạy đầu tiên (home/launcher activity) khi mở ứng dụng thì thiết lập ở đâu?",
    "opts": [
      "Trong file AndroidManifest.xml",
      "Trong file build.gradle cấp project",
      "Trong file MainActivity.kt",
      "Trong file build.gradle cấp module"
    ],
    "ans": 0,
    "hint": "Khai báo thẻ intent-filter với action MAIN và category LAUNCHER.",
    "exp": "Activity khởi chạy đầu tiên được khai báo trong <b>AndroidManifest.xml</b> thông qua <code>&lt;intent-filter&gt;</code> chứa <code>MAIN</code> và <code>LAUNCHER</code>."
  },
  {
    "id": "it4785_old_061",
    "chapter": 2,
    "topic": "Đề GK 20231 · Định nghĩa Lambda trong Kotlin",
    "source": "Đề GK 20231 · #fde6ea · Đề GK 20241 · Test A · Câu 12 (11/12)",
    "type": "mc",
    "q": "Định nghĩa nào sau đây mô tả ĐÚNG về lambda trong Kotlin?",
    "opts": [
      "Lambda là một biểu thức mô tả một hàm không có tên",
      "Lambda là một kiểu Class trong Kotlin",
      "Lambda là một Interface trong Kotlin",
      "Lambda là một kiểu dữ liệu nguyên thủy trong Kotlin"
    ],
    "ans": 0,
    "hint": "Thay vì dùng từ khóa fun với tên hàm, ta viết trực tiếp { params -&gt; body }.",
    "exp": "<b>Lambda</b> là một biểu thức hàm ẩn danh (function expression không có tên), có thể truyền như một giá trị hoặc tham số cho hàm bậc cao."
  },
  {
    "id": "it4785_old_062",
    "chapter": 6,
    "topic": "Đề GK 20231 · Intent action mở trang web",
    "source": "Đề GK 20231 · #674b3e · Đề GK 20201 · Đề 1 · Câu 29",
    "type": "mc",
    "q": "Bạn sử dụng hằng số Intent action nào để mở một trang web?",
    "opts": [
      "Intent.ACTION_ACCESS_INTERNET",
      "Intent.ACTION_WEB_VIEW",
      "Intent.ACTION_MAIN",
      "Intent.ACTION_GET_CONTENT",
      "Intent.ACTION_VIEW"
    ],
    "ans": 4,
    "hint": "Kết hợp với Uri.parse(\"https://...\").",
    "exp": "Sử dụng <b>Intent.ACTION_VIEW</b> kèm URI có scheme <code>http://</code> hoặc <code>https://</code> để mở trình duyệt xem trang web."
  },
  {
    "id": "it4785_old_063",
    "chapter": 3,
    "topic": "Đề GK 20201 · Thuộc tính maxSdkVersion",
    "source": "Đề GK 20201 · Đề 1 · Câu 1",
    "type": "mc",
    "q": "Tham số <code>android:maxSdkVersion</code> trong file <code>AndroidManifest.xml</code> không được khuyến khích sử dụng?",
    "opts": [
      "Đúng",
      "Sai"
    ],
    "ans": 0,
    "hint": "Tài liệu Android Developers cảnh báo hạn chế khai báo thuộc tính này.",
    "exp": "<b>Đúng</b>. Android không khuyến khích dùng <code>android:maxSdkVersion</code> vì hệ thống không kiểm tra lại nó khi thiết bị nâng cấp OS từ phiên bản cũ hơn, và Google Play cũng có thể ẩn app trên thiết bị mới."
  },
  {
    "id": "it4785_old_064",
    "chapter": 3,
    "topic": "Đề GK 20201 · Breakpoint trong Android",
    "source": "Đề GK 20201 · Đề 1 · Câu 2",
    "type": "mc",
    "q": "Breakpoint trong gỡ lỗi Android là gì?",
    "opts": [
      "Ngắt chương trình",
      "Ngắt chế độ phát triển",
      "Ngắt các lệnh đang thực thi",
      "Không có phương án nào ở trên"
    ],
    "ans": 2,
    "hint": "Debugger tạm dừng tại dòng đặt breakpoint để kiểm tra biến và call stack.",
    "exp": "<b>Breakpoint</b> tạm dừng (<b>ngắt các lệnh đang thực thi</b>) tại vị trí chỉ định để lập trình viên theo dõi trạng thái biến và từng bước chạy lệnh."
  },
  {
    "id": "it4785_old_065",
    "chapter": 7,
    "topic": "Đề GK 20201 · Thứ tự callback khi mở app",
    "source": "Đề GK 20201 · Đề 1 · Câu 3 · Đề GK 20211 · Lớp 128730 · Câu 30",
    "type": "mc",
    "q": "Thứ tự các callback được gọi khi khởi động và hiển thị một Activity lần đầu lên màn hình là?",
    "opts": [
      "onCreate(), onStart(), onResume()",
      "onStart(), onCreate(), onResume()",
      "onResume(), onCreate(), onStart()",
      "onCreate(), onResume(), onStart()"
    ],
    "ans": 0,
    "hint": "Tạo → Hiển thị (visible) → Nhận tương tác (focus).",
    "exp": "Khi Activity khởi tạo và hiển thị lần đầu, hệ thống gọi tuần tự: <b>onCreate() → onStart() → onResume()</b>."
  },
  {
    "id": "it4785_old_066",
    "chapter": 4,
    "topic": "Đề GK 20201 · LinearLayout",
    "source": "Đề GK 20201 · Đề 1 · Câu 4 · Đề GK 20211 · Lớp 128730 · Câu 2",
    "type": "mc",
    "q": "Kiểu layout nào sắp xếp các đối tượng con của nó theo một hàng hoặc một cột?",
    "opts": [
      "LinearLayout",
      "FrameLayout",
      "RelativeLayout",
      "ConstraintLayout"
    ],
    "ans": 0,
    "hint": "Điều khiển hướng sắp xếp bằng android:orientation=\"horizontal\" hoặc \"vertical\".",
    "exp": "<b>LinearLayout</b> sắp xếp các view con nối tiếp nhau theo một chiều duy nhất: một hàng (<code>horizontal</code>) hoặc một cột (<code>vertical</code>)."
  },
  {
    "id": "it4785_old_067",
    "chapter": 7,
    "topic": "Đề GK 20201 · Thay đổi cấu hình thiết bị",
    "source": "Đề GK 20201 · Đề 1 · Câu 5",
    "type": "mc",
    "q": "Khi nào thì ứng dụng phát hiện có sự thay đổi cấu hình (configuration change)?",
    "opts": [
      "Người dùng thu app xuống và chạy app khác",
      "Người dùng xoay màn hình hoặc đổi ngôn ngữ",
      "Điện thoại sắp hết pin",
      "Điện thoại bị thay đổi cấu hình mạng"
    ],
    "ans": 1,
    "hint": "Các thay đổi làm ảnh hưởng đến tài nguyên giao diện (layout-land, values-vi...).",
    "exp": "<b>Xoay màn hình hoặc đổi ngôn ngữ</b> là các configuration changes chuẩn khiến Android mặc định tái tạo Activity để nạp tài nguyên phù hợp."
  },
  {
    "id": "it4785_old_068",
    "chapter": 6,
    "topic": "Đề GK 20201 · Quan hệ cha - con giữa 2 Activity",
    "source": "Đề GK 20201 · Đề 1 · Câu 6",
    "type": "mc",
    "q": "Để thiết lập quan hệ cha - con giữa 2 Activity (phục vụ nút Up), ta khai báo ở đâu?",
    "opts": [
      "Trong file Java/Kotlin tương ứng với Activity đó",
      "Trong file AndroidManifest.xml",
      "Thiết lập trong file layout chính",
      "Đặt tên Activity cha là MainActivity, Activity con là SubActivity"
    ],
    "ans": 1,
    "hint": "Sử dụng thuộc tính android:parentActivityName.",
    "exp": "Quan hệ cha - con giữa hai Activity được khai báo trong <b>AndroidManifest.xml</b> thông qua thuộc tính <code>android:parentActivityName</code> trên thẻ <code>&lt;activity&gt;</code>."
  },
  {
    "id": "it4785_old_069",
    "chapter": 4,
    "topic": "Đề GK 20201 · Đơn vị kích thước font chữ",
    "source": "Đề GK 20201 · Đề 1 · Câu 7 · Đề GK 20211 · Lớp 128730 · Câu 23",
    "type": "mc",
    "q": "Để đặt kích thước font chữ cho các thành phần giao diện trong Android, ta nên dùng đơn vị nào?",
    "opts": [
      "px",
      "dp",
      "sp",
      "mm"
    ],
    "ans": 2,
    "hint": "Đơn vị tự co giãn theo cả mật độ màn hình và tùy chỉnh cỡ chữ của người dùng.",
    "exp": "<b>sp</b> (scale-independent pixels) là đơn vị chuẩn cho cỡ chữ vì tôn trọng cả mật độ điểm ảnh lẫn thiết lập cỡ chữ trợ năng của người dùng."
  },
  {
    "id": "it4785_old_070",
    "chapter": 4,
    "topic": "Đề GK 20201 · View xếp chồng nhau",
    "source": "Đề GK 20201 · Đề 1 · Câu 8",
    "type": "mc",
    "q": "Theo ngân hàng câu hỏi IT4785, layout nào dưới đây cho phép view này nằm chồng lên view khác trong Android?",
    "opts": [
      "LinearLayout",
      "RelativeLayout",
      "FrameLayout",
      "GridLayout"
    ],
    "ans": 1,
    "hint": "Đáp án chuẩn trong ngân hàng HUST câu 1954.",
    "exp": "Theo đáp án chuẩn môn học HUST (Ngân hàng câu 1954), đáp án là <b>RelativeLayout</b>. Lưu ý kỹ thuật: trên thực tế cả <code>FrameLayout</code> lẫn <code>ConstraintLayout</code> cũng cho phép xếp chồng view con."
  },
  {
    "id": "it4785_old_071",
    "chapter": 6,
    "topic": "Đề GK 20201 · Descendant navigation",
    "source": "Đề GK 20201 · Đề 1 · Câu 9",
    "type": "mc",
    "q": "Khái niệm <i>descendant navigation</i> trong Android là gì?",
    "opts": [
      "Điều hướng từ màn hình con sang màn hình cha",
      "Điều hướng từ màn hình cha sang màn hình con",
      "Điều hướng giữa các màn hình ngang cấp nhau"
    ],
    "ans": 1,
    "hint": "Descendant nghĩa là đi xuống cấp con cháu (phân biệt với ancestral navigation: con → cha).",
    "exp": "<b>Descendant navigation</b> là <b>điều hướng từ màn hình cha sang màn hình con</b>. Ngược lại, đi từ con về cha gọi là <i>ancestral navigation</i>."
  },
  {
    "id": "it4785_old_072",
    "chapter": 3,
    "topic": "Đề GK 20201 · Lớp R trong Android",
    "source": "Đề GK 20201 · Đề 1 · Câu 10",
    "type": "mc",
    "q": "Phát biểu nào sau đây về lớp <code>R</code> trong Android là ĐÚNG?",
    "opts": [
      "Được lập trình viên định nghĩa để truy cập vào các tài nguyên của ứng dụng",
      "R là lớp được Android tự tạo ra để quản lý toàn bộ tài nguyên của ứng dụng; lập trình viên truy cập tài nguyên thông qua lớp R",
      "R là lớp do lập trình viên tự tạo để định nghĩa tất cả tài nguyên của ứng dụng",
      "Có thể xóa lớp R đi nếu không cần dùng đến nó"
    ],
    "ans": 1,
    "hint": "Lớp R được công cụ build tự sinh mỗi khi biên dịch tài nguyên.",
    "exp": "Lớp <b>R</b> được công cụ build của Android (AAPT2) <b>tự động sinh ra</b> chứa các ID số nguyên ánh xạ tới toàn bộ tài nguyên trong thư mục <code>res/</code>."
  },
  {
    "id": "it4785_old_073",
    "chapter": 1,
    "topic": "Đề GK 20201 · Tên phiên bản Android",
    "source": "Đề GK 20201 · Đề 1 · Câu 11 · Đề GK 20211 · Lớp 128730 · Câu 19",
    "type": "mc",
    "q": "Từ nào KHÔNG phải là tên một phiên bản của hệ điều hành Android?",
    "opts": [
      "Muffin",
      "Gingerbread",
      "Cupcake",
      "Honeycomb"
    ],
    "ans": 0,
    "hint": "Cupcake (1.5), Gingerbread (2.3), Honeycomb (3.0) đều là tên phiên bản Android.",
    "exp": "<b>Muffin</b> không phải là tên phiên bản Android. Ba tên còn lại đều là các bản Android chính thức (1.5 Cupcake, 2.3 Gingerbread, 3.0 Honeycomb)."
  },
  {
    "id": "it4785_old_074",
    "chapter": 4,
    "topic": "Đề GK 20201 · Số view con trực tiếp của ScrollView",
    "source": "Đề GK 20201 · Đề 1 · Câu 12",
    "type": "mc",
    "q": "Đúng hay Sai: Đối tượng <code>ScrollView</code> cho phép khai báo nhiều view con trực tiếp bên trong, và khi cuộn thì tất cả view con sẽ cuộn cùng nhau?",
    "opts": [
      "Đúng",
      "Sai"
    ],
    "ans": 1,
    "hint": "Nếu cần nhiều widget trong ScrollView, ta phải bọc chúng trong một ViewGroup duy nhất.",
    "exp": "<b>Sai</b>. <code>ScrollView</code> chỉ được phép chứa <b>duy nhất 1 view con trực tiếp</b> (thường là <code>LinearLayout</code> hoặc <code>ConstraintLayout</code>) rồi đặt các view khác bên trong view con đó."
  },
  {
    "id": "it4785_old_075",
    "chapter": 4,
    "topic": "Đề GK 20201 · TextView autoLink",
    "source": "Đề GK 20201 · Đề 1 · Câu 13",
    "type": "mc",
    "q": "Trong <code>TextView</code>, cần thiết lập thuộc tính nào để tự động nhận diện và tạo liên kết web trong nội dung text?",
    "opts": [
      "android:autoLink=\"web\"",
      "android:autoLink=\"url\"",
      "android:autoConnect=\"web\"",
      "android:autoLink=\"html\""
    ],
    "ans": 0,
    "hint": "Các giá trị hợp lệ của android:autoLink gồm none, web, email, phone, map, all.",
    "exp": "Đặt <b>android:autoLink=\"web\"</b> để <code>TextView</code> tự biến địa chỉ URL thành liên kết có thể nhấn mở trình duyệt."
  },
  {
    "id": "it4785_old_076",
    "chapter": 3,
    "topic": "Đề GK 20201 · Bộ lọc Logcat cho Log.d()",
    "source": "Đề GK 20201 · Đề 1 · Câu 17",
    "type": "mc",
    "q": "Để xem thông điệp Logcat xuất bởi lệnh <code>Log.d()</code>, ta cần chọn mức lọc Log level nào?",
    "opts": [
      "Debug hoặc Verbose",
      "Info",
      "Warning",
      "Error"
    ],
    "ans": 0,
    "hint": "Thứ tự mức độ từ chi tiết nhất đến nghiêm trọng nhất: V &lt; D &lt; I &lt; W &lt; E.",
    "exp": "Mức <b>Debug</b> hiển thị từ <code>Log.d()</code> trở lên; mức <b>Verbose</b> là mức thấp nhất nên cũng hiển thị toàn bộ gồm <code>Log.d()</code>."
  },
  {
    "id": "it4785_old_077",
    "chapter": 7,
    "topic": "Đề GK 20201 · Nút Back và back stack",
    "source": "Đề GK 20201 · Đề 1 · Câu 18",
    "type": "mc",
    "q": "Phát biểu nào sau đây là ĐÚNG về nút Back của thiết bị Android?",
    "opts": [
      "Khi người dùng ấn Back thì chỉ quay lại được các Activity trong cùng ứng dụng",
      "Hệ điều hành Android quản lý các tác vụ/Activity trong back stack và xử lý khi người dùng nhấn nút Back",
      "Không thể ghi đè sự kiện xử lý cho nút Back",
      "Mọi ứng dụng bắt buộc phải ghi đè onBackPressed()"
    ],
    "ans": 1,
    "hint": "Nút Back pop Activity ở đỉnh back stack, có thể quay về ứng dụng trước đó.",
    "exp": "Hệ điều hành Android tự quản lý <b>back stack</b> (cơ chế LIFO) và xử lý điều hướng lùi khi người dùng nhấn Back."
  },
  {
    "id": "it4785_old_078",
    "chapter": 6,
    "topic": "Đề GK 20201 · Context menu trên danh sách",
    "source": "Đề GK 20201 · Đề 1 · Câu 19",
    "type": "mc",
    "q": "Ta thường dùng Context Menu cho đối tượng view nào sau đây?",
    "opts": [
      "Button",
      "EditText",
      "RecyclerView",
      "CheckBox"
    ],
    "ans": 2,
    "hint": "Context menu rất phổ biến để hiện thao tác Sửa / Xóa trên từng mục danh sách.",
    "exp": "<b>RecyclerView</b> (hoặc ListView) thường gắn Context Menu để cung cấp các thao tác ngữ cảnh trên từng phần tử danh sách."
  },
  {
    "id": "it4785_old_079",
    "chapter": 6,
    "topic": "Đề GK 20201 · Navigation Drawer",
    "source": "Đề GK 20201 · Đề 1 · Câu 20",
    "type": "mc",
    "q": "Nếu ứng dụng có nhiều mục chức năng nhưng không quá thường xuyên cần truy cập, kiểu thiết kế điều hướng nào phù hợp nhất?",
    "opts": [
      "Navigation Drawer",
      "Tab layout",
      "Layout có nhiều nút bấm, mỗi nút một chức năng",
      "Layout dạng có Action Bar"
    ],
    "ans": 0,
    "hint": "Menu trượt từ cạnh màn hình giúp tiết kiệm không gian hiển thị chính.",
    "exp": "<b>Navigation Drawer</b> phù hợp cho ứng dụng có nhiều mục điều hướng cấp cao nhưng ít khi truy cập liên tục, tránh làm chật Action Bar hay Tab layout."
  },
  {
    "id": "it4785_old_080",
    "chapter": 9,
    "topic": "Đề GK 20201 · Ngân sách thời gian UI thread",
    "source": "Đề GK 20201 · Đề 1 · Câu 21",
    "type": "mc",
    "q": "UI thread có tối đa khoảng bao nhiêu thời gian để xử lý một khung hình nhằm duy trì độ mượt 60 fps và tránh giật lag giao diện?",
    "opts": [
      "10 ms",
      "12 ms",
      "16 ms",
      "100 ms"
    ],
    "ans": 2,
    "hint": "Tính 1000 ms / 60 fps.",
    "exp": "Ở tần số làm tươi 60 Hz, mỗi khung hình chỉ có 1000 / 60 ≈ <b>16 ms</b> trên UI thread để vẽ và phản hồi mượt mà."
  },
  {
    "id": "it4785_old_081",
    "chapter": 9,
    "topic": "Đề GK 20201 · Luồng xử lý tương tác UI",
    "source": "Đề GK 20201 · Đề 1 · Câu 22",
    "type": "mc",
    "q": "Tác vụ quản lý việc phản hồi các tương tác với người dùng chạy ở thread nào?",
    "opts": [
      "Main thread hay UI thread",
      "Background thread",
      "Worker thread",
      "AsyncTask thread"
    ],
    "ans": 0,
    "hint": "Android dùng mô hình single-threaded UI.",
    "exp": "Mọi thao tác cập nhật giao diện và lắng nghe tương tác người dùng đều chạy trên <b>Main thread (UI thread)</b>."
  },
  {
    "id": "it4785_old_082",
    "chapter": 3,
    "topic": "Đề GK 20201 · Cấu trúc template Empty Activity",
    "source": "Đề GK 20201 · Đề 1 · Câu 23",
    "type": "mc",
    "q": "Cấu trúc mặc định của project template Empty Activity KHÔNG có thành phần nào sau đây?",
    "opts": [
      "Thư mục res",
      "Thư mục java",
      "Thư mục config",
      "File AndroidManifest.xml"
    ],
    "ans": 2,
    "hint": "Ba thành phần còn lại đều là cốt lõi của mọi module app Android.",
    "exp": "Project Android mặc định gồm <code>java/</code> (mã nguồn), <code>res/</code> (tài nguyên) và <code>AndroidManifest.xml</code>; KHÔNG có <b>thư mục config</b>."
  },
  {
    "id": "it4785_old_083",
    "chapter": 7,
    "topic": "Đề GK 20201 · Đặc điểm của Fragment",
    "source": "Đề GK 20201 · Đề 1 · Câu 24",
    "type": "mc",
    "q": "Phát biểu nào sau đây là ĐÚNG về Fragment trong Android?",
    "opts": [
      "Fragment là một phần giao diện trong Activity và có cùng hệt vòng đời với Activity",
      "Một Activity chỉ có thể chứa một Fragment",
      "Fragment có thể hoạt động độc lập không gắn với Activity nào",
      "Fragment có vòng đời riêng của mình"
    ],
    "ans": 3,
    "hint": "Fragment bắt buộc phải nằm trong Activity host, nhưng có các callback riêng như onCreateView/onViewCreated/onDestroyView.",
    "exp": "<b>Fragment có vòng đời riêng của mình</b> (gắn với và phụ thuộc vào vòng đời Activity chủ quản). Fragment <b>không thể</b> chạy độc lập mà thiếu Activity host."
  },
  {
    "id": "it4785_old_084",
    "chapter": 4,
    "topic": "Đề GK 20201 · Thuộc tính màu chữ TextView",
    "source": "Đề GK 20201 · Đề 1 · Câu 25",
    "type": "mc",
    "q": "Thuộc tính nào cho phép thiết lập màu sắc chữ của <code>TextView</code> trong XML?",
    "opts": [
      "textColor",
      "color",
      "foregroundColor",
      "foreground"
    ],
    "ans": 0,
    "hint": "Dạng android:textColor=\"#RRGGBB\" hoặc \"@color/...\"",
    "exp": "Dùng thuộc tính <b>android:textColor</b> để thay đổi màu chữ hiển thị của <code>TextView</code>."
  },
  {
    "id": "it4785_old_085",
    "chapter": 3,
    "topic": "Đề GK 20201 · File tài nguyên chuỗi",
    "source": "Đề GK 20201 · Đề 1 · Câu 26 · Đề GK 20211 · Lớp 128730 · Câu 5",
    "type": "mc",
    "q": "File XML nào chứa tất cả các chuỗi văn bản (text) dùng chung trong ứng dụng Android?",
    "opts": [
      "string.xml",
      "texts.xml",
      "strings.xml",
      "array.xml"
    ],
    "ans": 2,
    "hint": "Tên file ở dạng số nhiều trong thư mục res/values/.",
    "exp": "Tài nguyên chuỗi chuẩn của Android được khai báo trong <b>res/values/strings.xml</b>."
  },
  {
    "id": "it4785_old_086",
    "chapter": 9,
    "topic": "Đề GK 20201 · Bản chất AsyncTask",
    "source": "Đề GK 20201 · Đề 1 · Câu 27",
    "type": "mc",
    "q": "Bản chất của <code>AsyncTask</code> trong Android là gì?",
    "opts": [
      "Giống thread bình thường của Java được đóng gói lại và lập trình viên tự quản lý lịch chạy thread",
      "Tạo ra một tác vụ chạy ngầm, người lập trình trực tiếp quản lý thời điểm task được chạy",
      "Tạo ra một tác vụ chạy ngầm, hệ điều hành/executor quản lý việc thực thi task",
      "Giống như một process riêng trong Linux"
    ],
    "ans": 2,
    "hint": "Đối chiếu Ngân hàng câu 1971 của môn IT4785.",
    "exp": "Theo giáo trình và ngân hàng IT4785 (câu 1971), <b>AsyncTask tạo ra một task chạy ngầm và hệ điều hành (executor pool) quản lý việc thực thi task</b> thay vì lập trình viên tự điều phối thread thủ công. Lưu ý: API này đã bị deprecated từ API 30 để chuyển sang Kotlin Coroutines."
  },
  {
    "id": "it4785_old_087",
    "chapter": 3,
    "topic": "Đề GK 20201 · Port mặc định ADB Wi-Fi",
    "source": "Đề GK 20201 · Đề 1 · Câu 28",
    "type": "mc",
    "q": "Giá trị cổng (port) mặc định của thiết bị trong lệnh <code>adb connect 192.168.0.10:port</code> là bao nhiêu?",
    "opts": [
      "80",
      "443",
      "5555",
      "8080"
    ],
    "ans": 2,
    "hint": "Cổng TCP mặc định của daemon adbd khi bật TCP/IP debugging.",
    "exp": "Cổng mặc định khi kết nối ADB qua mạng TCP/IP là <b>5555</b>."
  },
  {
    "id": "it4785_old_088",
    "chapter": 3,
    "topic": "Đề GK 20201 · Phát biểu sai về Toast và Logcat",
    "source": "Đề GK 20201 · Đề 1 · Câu 30",
    "type": "mc",
    "q": "Cả Toast và Logcat đều dùng được để gỡ lỗi chương trình. Phát biểu nào sau đây là SAI?",
    "opts": [
      "Toast hiển thị trên màn hình thiết bị, Logcat hiển thị trên màn hình máy phát triển",
      "Logcat chỉ hiển thị các thông tin debug do lập trình viên chủ động xuất ra",
      "Logcat sẽ không hiển thị được nếu không có kênh kết nối giữa máy PC và thiết bị",
      "Toast có thể được sử dụng để hiển thị một số hướng dẫn ngắn cho người dùng trên thiết bị"
    ],
    "ans": 1,
    "hint": "Ngoài Log.d/v/i/w/e của lập trình viên, Logcat còn ghi những gì khác?",
    "exp": "Phát biểu &quot;Logcat <b>chỉ</b> hiển thị thông tin do lập trình viên chủ động xuất ra&quot; là <b>SAI</b>, vì Logcat còn tự động ghi rất nhiều nhật ký hệ thống, crash stacktrace, GC, vòng đời Activity và thông điệp từ các thư viện."
  },
  {
    "id": "it4785_old_089",
    "chapter": 4,
    "topic": "Đề GK 20211 · Lớp cơ sở của giao diện đồ họa",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 1",
    "type": "mc",
    "q": "Lớp nào được kế thừa để tạo thành các đối tượng giao diện đồ họa (widget) trong Android?",
    "opts": [
      "ViewGroup",
      "Activity",
      "View"
    ],
    "ans": 2,
    "hint": "Lớp cha cơ sở của Button, TextView, ImageView và cả ViewGroup.",
    "exp": "<b>View</b> (<code>android.view.View</code>) là lớp cơ sở cho mọi thành phần giao diện đồ họa trong Android."
  },
  {
    "id": "it4785_old_090",
    "chapter": 3,
    "topic": "Đề GK 20211 · Thư mục mã nguồn Java",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 3",
    "type": "mc",
    "q": "Thư mục nào chứa mã nguồn Java của ứng dụng Android?",
    "opts": [
      "res/",
      "bin/",
      "assets/",
      "src/"
    ],
    "ans": 3,
    "hint": "Trong cấu trúc chuẩn Gradle project là app/src/main/java.",
    "exp": "Thư mục <b>src/</b> chứa mã nguồn ứng dụng (cụ thể <code>src/main/java</code> hoặc <code>src/main/kotlin</code>)."
  },
  {
    "id": "it4785_old_091",
    "chapter": 6,
    "topic": "Đề GK 20211 · Đóng AlertDialog",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 4",
    "type": "mc",
    "q": "Phương thức nào được sử dụng để đóng một đối tượng <code>AlertDialog</code> đang hiển thị trên màn hình?",
    "opts": [
      "shutdown()",
      "dismiss()",
      "close()",
      "destroy()"
    ],
    "ans": 1,
    "hint": "Hộp thoại dùng dismiss(), Activity dùng finish().",
    "exp": "Gọi <b>dismiss()</b> để ẩn và đóng hộp thoại <code>AlertDialog</code> đang mở."
  },
  {
    "id": "it4785_old_092",
    "chapter": 4,
    "topic": "Đề GK 20211 · Ánh xạ view bằng findViewById",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 6",
    "type": "mc",
    "q": "Để tìm đối tượng view được định nghĩa trong file layout XML từ mã Java/Kotlin, ta dùng phương thức nào?",
    "opts": [
      "findViewById()",
      "findViewByName()",
      "findViewByTag()",
      "findViewByTitle()"
    ],
    "ans": 0,
    "hint": "Truyền tham số R.id.ten_view.",
    "exp": "<b>findViewById(R.id.*)</b> trả về tham chiếu tới đối tượng View tương ứng trong cây layout đã inflate."
  },
  {
    "id": "it4785_old_093",
    "chapter": 3,
    "topic": "Đề GK 20211 · Nội dung không có trong AndroidManifest.xml",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 7",
    "type": "mc",
    "q": "File <code>AndroidManifest.xml</code> KHÔNG chứa thông tin nào sau đây?",
    "opts": [
      "Tên ứng dụng",
      "Các quyền yêu cầu người dùng cấp phép",
      "Các thư viện được sử dụng",
      "Các màn hình có trong ứng dụng"
    ],
    "ans": 2,
    "hint": "Dependencies thư viện được cấu hình trong Gradle.",
    "exp": "<b>Các thư viện được sử dụng</b> (dependencies) được khai báo trong <code>build.gradle</code>, không nằm trong <code>AndroidManifest.xml</code>."
  },
  {
    "id": "it4785_old_094",
    "chapter": 4,
    "topic": "Đề GK 20211 · Mã màu xanh lá cây ARGB",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 8",
    "type": "mc",
    "q": "Chọn cách thiết lập thuộc tính để đổi màu chữ thành <b>màu xanh lá cây</b> trong file XML?",
    "opts": [
      "textColor=\"#FF00FF00\"",
      "textColor=\"#FFFF0000\"",
      "textColor=\"#FF000000\"",
      "textColor=\"#FF0000FF\""
    ],
    "ans": 0,
    "hint": "Định dạng #AARRGGBB: FF là độ đục tối đa, GG là kênh Green.",
    "exp": "<b>#FF00FF00</b> có Alpha=<code>FF</code>, Red=<code>00</code>, Green=<code>FF</code>, Blue=<code>00</code> nên cho màu xanh lá cây thuần. (<code>#FFFF0000</code> là đỏ, <code>#FF0000FF</code> là xanh dương, <code>#FF000000</code> là đen.)"
  },
  {
    "id": "it4785_old_095",
    "chapter": 5,
    "topic": "Đề GK 20211 · Danh sách cuộn ngang",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 9",
    "type": "mc",
    "q": "Kiểu đối tượng nào có thể dùng để tạo danh sách cuộn theo chiều ngang?",
    "opts": [
      "ListView",
      "GridView",
      "ScrollView",
      "RecyclerView"
    ],
    "ans": 3,
    "hint": "Cấu hình LinearLayoutManager với orientation HORIZONTAL.",
    "exp": "<b>RecyclerView</b> hỗ trợ danh sách cuộn ngang linh hoạt thông qua <code>LinearLayoutManager(this, LinearLayoutManager.HORIZONTAL, false)</code>."
  },
  {
    "id": "it4785_old_096",
    "chapter": 4,
    "topic": "Đề GK 20211 · Margin vs Padding",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 10",
    "type": "mc",
    "q": "Thuộc tính nào quy định khoảng cách bên ngoài (giữa các đối tượng) khi thiết kế giao diện?",
    "opts": [
      "padding",
      "spacing",
      "distance",
      "margin"
    ],
    "ans": 3,
    "hint": "Padding là khoảng cách bên trong giữa viền và nội dung.",
    "exp": "<b>margin</b> (<code>android:layout_margin</code>) xác định khoảng cách giữa view hiện tại với các view xung quanh hoặc cạnh parent."
  },
  {
    "id": "it4785_old_097",
    "chapter": 3,
    "topic": "Đề GK 20211 · Thư mục chứa file layout XML",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 12",
    "type": "mc",
    "q": "Các file XML thiết kế giao diện màn hình nằm trong thư mục nào?",
    "opts": [
      "/res/values",
      "/src",
      "/res/layout",
      "/assets"
    ],
    "ans": 2,
    "hint": "Tên thư mục đúng với vai trò bố cục giao diện.",
    "exp": "Tất cả file XML thiết kế giao diện được đặt trong <b>/res/layout</b>."
  },
  {
    "id": "it4785_old_098",
    "chapter": 4,
    "topic": "Đề GK 20211 · Sự kiện nhấn nút",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 13",
    "type": "mc",
    "q": "Phương thức nào của <code>Button</code> được dùng để đăng ký xử lý sự kiện khi nút được nhấn?",
    "opts": [
      "setOnClickListener()",
      "setOnTapListener()",
      "setOnItemClickListener()",
      "setOnTouchListener()"
    ],
    "ans": 0,
    "hint": "Listener chuẩn cho sự kiện click đơn trên View.",
    "exp": "Dùng <b>setOnClickListener()</b> để bắt sự kiện người dùng nhấn vào <code>Button</code>."
  },
  {
    "id": "it4785_old_099",
    "chapter": 1,
    "topic": "Đề GK 20211 · Chợ ứng dụng Android",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 14",
    "type": "mc",
    "q": "Ứng dụng Android CHƯA được phân phối trên nền tảng chợ điện tử nào sau đây?",
    "opts": [
      "Amazon Appstore",
      "Windows Store",
      "Samsung Galaxy Store",
      "Google Play Store"
    ],
    "ans": 1,
    "hint": "Ba cửa hàng còn lại đều phân phối gói APK Android.",
    "exp": "<b>Windows Store</b> (Microsoft Store) phân phối ứng dụng Windows, không phải kho phân phối APK Android như Google Play, Samsung Galaxy Store hay Amazon Appstore."
  },
  {
    "id": "it4785_old_100",
    "chapter": 3,
    "topic": "Đề GK 20211 · Phương thức ghi Logcat",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 15",
    "type": "mc",
    "q": "Muốn in thông báo ra cửa sổ Logcat khi chạy ứng dụng, phương thức nào sau đây được dùng?",
    "opts": [
      "Log.c()",
      "Log.p()",
      "Log.o()",
      "Log.v()"
    ],
    "ans": 3,
    "hint": "Các mức chuẩn của android.util.Log: v, d, i, w, e, wtf.",
    "exp": "<b>Log.v()</b> (Verbose) là phương thức hợp lệ của lớp <code>android.util.Log</code> để ghi thông tin ra Logcat."
  },
  {
    "id": "it4785_old_101",
    "chapter": 4,
    "topic": "Đề GK 20211 · layout_gravity trong LinearLayout",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 16",
    "type": "mc",
    "q": "Thuộc tính <code>layout_gravity</code> của một view chỉ có thể thiết lập theo một trong hai hướng (trái/phải hoặc trên/dưới) khi đặt trong layout nào?",
    "opts": [
      "RelativeLayout",
      "ConstraintLayout",
      "FrameLayout",
      "LinearLayout"
    ],
    "ans": 3,
    "hint": "Chiều chính đã do android:orientation quyết định vị trí tuần tự.",
    "exp": "Trong <b>LinearLayout</b>, <code>layout_gravity</code> chỉ có tác dụng theo trục vuông góc với hướng sắp xếp (ví dụ <code>LinearLayout</code> dọc thì chỉ căn trái/giữa/phải)."
  },
  {
    "id": "it4785_old_102",
    "chapter": 7,
    "topic": "Đề GK 20211 · Activity bị che bởi Activity khác",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 17",
    "type": "mc",
    "q": "Trong các phương thức sau, hàm callback nào được gọi khi một Activity bị che bởi Activity khác?",
    "opts": [
      "onCreate()",
      "onResume()",
      "onDestroy()",
      "onPause()"
    ],
    "ans": 3,
    "hint": "Activity mất focus sẽ gọi onPause() đầu tiên (sau đó nếu bị che hoàn toàn mới gọi onStop()).",
    "exp": "Khi một Activity khác xuất hiện che lên, Activity hiện tại lập tức mất focus và gọi <b>onPause()</b> (nếu bị che kín hoàn toàn thì hệ thống gọi tiếp <code>onStop()</code>)."
  },
  {
    "id": "it4785_old_103",
    "chapter": 4,
    "topic": "Đề GK 20211 · Ràng buộc trong ConstraintLayout",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 18",
    "type": "mc",
    "q": "Khi sử dụng <code>ConstraintLayout</code>, để thiết lập ràng buộc vị trí hoặc kích thước của đối tượng B so với đối tượng A thì cần biết thông tin gì của A?",
    "opts": [
      "Kích thước của đối tượng A",
      "Vị trí của đối tượng A",
      "Định danh của đối tượng A"
    ],
    "ans": 2,
    "hint": "Ví dụ: app:layout_constraintStart_toEndOf=\"@id/viewA\".",
    "exp": "Mọi ràng buộc tương đối trong <code>ConstraintLayout</code> đều tham chiếu tới đối tượng đích thông qua <b>định danh (<code>android:id</code>)</b> của đối tượng đó."
  },
  {
    "id": "it4785_old_104",
    "chapter": 1,
    "topic": "Đề GK 20211 · Thành phần tương đương một màn hình",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 20",
    "type": "mc",
    "q": "Thành phần nào sau đây tương đương với một màn hình giao diện trong ứng dụng Android?",
    "opts": [
      "Service",
      "Broadcast Receiver",
      "Activity",
      "Content Provider"
    ],
    "ans": 2,
    "hint": "Một trong 4 thành phần cốt lõi của Android phụ trách giao diện người dùng.",
    "exp": "<b>Activity</b> đại diện cho một màn hình duy nhất có giao diện để người dùng tương tác."
  },
  {
    "id": "it4785_old_105",
    "chapter": 4,
    "topic": "Đề GK 20211 · Đổi nội dung văn bản của View",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 21",
    "type": "mc",
    "q": "Phương thức nào được sử dụng để thay đổi nội dung văn bản của các đối tượng <code>TextView</code>, <code>EditText</code> và <code>Button</code>?",
    "opts": [
      "setTitle()",
      "setText()",
      "setContent()",
      "setName()"
    ],
    "ans": 1,
    "hint": "EditText và Button đều kế thừa từ TextView.",
    "exp": "Cả ba lớp đều kế thừa <code>TextView</code> nên dùng chung phương thức <b>setText()</b> (Kotlin: thuộc tính <code>.text</code>)."
  },
  {
    "id": "it4785_old_106",
    "chapter": 5,
    "topic": "Đề GK 20211 · Cập nhật dữ liệu Adapter",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 22",
    "type": "mc",
    "q": "Phương thức nào của Adapter được gọi khi muốn thông báo cập nhật lại danh sách sau khi dữ liệu thay đổi?",
    "opts": [
      "notifyItemChanged()",
      "notifyDatasetChanged()",
      "notifyDatasetUpdated()",
      "notifyDatabaseChanged()"
    ],
    "ans": 1,
    "hint": "Phân biệt cập nhật một phần tử đơn lẻ với cập nhật toàn bộ tập dữ liệu.",
    "exp": "Dùng <b>notifyDataSetChanged()</b> (trong đề ghi <code>notifyDatasetChanged()</code>) để báo Adapter vẽ lại toàn bộ danh sách sau khi dữ liệu thay đổi."
  },
  {
    "id": "it4785_old_107",
    "chapter": 4,
    "topic": "Đề GK 20211 · Lớp layout không tồn tại",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 24",
    "type": "mc",
    "q": "Lớp nào KHÔNG phải là layout được định nghĩa sẵn trong thư viện Android?",
    "opts": [
      "RelativeLayout",
      "FrameLayout",
      "LinearLayout",
      "RectangleLayout"
    ],
    "ans": 3,
    "hint": "Android có LinearLayout, RelativeLayout, FrameLayout, ConstraintLayout, TableLayout...",
    "exp": "<b>RectangleLayout</b> không tồn tại trong thư viện Android."
  },
  {
    "id": "it4785_old_108",
    "chapter": 7,
    "topic": "Đề GK 20211 · Callback khi bấm Back thoát app",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 25",
    "type": "mc",
    "q": "Khi người dùng nhấn nút Back để thoát khỏi Activity duy nhất của ứng dụng, các hàm callback được gọi theo thứ tự nào?",
    "opts": [
      "onStop(), onPause(), onDestroy()",
      "onPause(), onStop(), onDestroy()",
      "onDestroy(), onStop(), onPause()",
      "onPause(), onDestroy(), onStop()"
    ],
    "ans": 1,
    "hint": "Mất focus → Không còn hiển thị → Giải phóng hoàn toàn.",
    "exp": "Trình tự hủy Activity chuẩn là: <b>onPause() → onStop() → onDestroy()</b>."
  },
  {
    "id": "it4785_old_109",
    "chapter": 4,
    "topic": "Đề GK 20211 · Callback khi nhấn view",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 26",
    "type": "mc",
    "q": "Hàm callback nào được gọi khi người dùng nhấn vào nút bấm, ảnh hoặc nhãn văn bản?",
    "opts": [
      "onLongClick()",
      "onClick()",
      "onTap()",
      "onTextClick()"
    ],
    "ans": 1,
    "hint": "Thuộc interface View.OnClickListener.",
    "exp": "Phương thức <b>onClick(v: View)</b> trong <code>View.OnClickListener</code> xử lý sự kiện nhấn đơn."
  },
  {
    "id": "it4785_old_110",
    "chapter": 6,
    "topic": "Đề GK 20211 · Khởi tạo Popup Menu",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 27",
    "type": "mc",
    "q": "Kiểu menu nào có cách khởi tạo khác với các kiểu menu còn lại?",
    "opts": [
      "Option Menu",
      "Context Menu",
      "Popup Menu"
    ],
    "ans": 2,
    "hint": "Option Menu và Context Menu dùng callback onCreate*Menu của Activity.",
    "exp": "<b>Popup Menu</b> được tạo trực tiếp bằng constructor <code>PopupMenu(context, anchorView)</code>, inflate menu và gọi <code>show()</code>; khác với Option Menu và Context Menu vốn được hệ thống khởi tạo qua callback."
  },
  {
    "id": "it4785_old_111",
    "chapter": 1,
    "topic": "Đề GK 20211 · Viết tắt AVD",
    "source": "Đề GK 20211 · Lớp 128730 · Câu 28",
    "type": "mc",
    "q": "<code>AVD</code> là viết tắt của cụm từ nào sau đây?",
    "opts": [
      "Active Virtual Device",
      "Application Virtual Device",
      "Android Video Device",
      "Android Virtual Device"
    ],
    "ans": 3,
    "hint": "Cấu hình máy ảo giả lập điện thoại Android trong Android Studio.",
    "exp": "<b>AVD</b> là viết tắt của <b>Android Virtual Device</b>."
  },
  {
    "id": "it4785_old_112",
    "chapter": 4,
    "topic": "Đề GK 20241 · Layout Editor & ConstraintLayout",
    "source": "Đề GK 20241 · 154043 · Câu 3 · Đề GK 20241 · Test A · Câu 6 · Đề GK 20241 · Test A · Câu 15 (11/12)",
    "type": "mc",
    "q": "Công cụ Layout Editor trong Android Studio phù hợp nhất với kiểu layout nào (đồng thời tối ưu cho màn hình phức tạp)?",
    "opts": [
      "FrameLayout",
      "ConstraintLayout",
      "LinearLayout",
      "RelativeLayout"
    ],
    "ans": 1,
    "hint": "Hỗ trợ kéo thả trực quan bằng các ràng buộc và giữ cây layout phẳng.",
    "exp": "<b>ConstraintLayout</b> được thiết kế tối ưu cho công cụ kéo thả Layout Editor và xây dựng giao diện phức tạp với cấu trúc phẳng (giảm lồng nhau)."
  },
  {
    "id": "it4785_old_113",
    "chapter": 3,
    "topic": "Đề GK 20241 · Ý nghĩa chữ R",
    "source": "Đề GK 20241 · 154043 · Câu 4",
    "type": "mc",
    "q": "Ký tự <code>R</code> trong <code>\"R.layout.activity_main\"</code> tham chiếu đến thành phần nào trong Android?",
    "opts": [
      "Resource",
      "Room",
      "Receiver",
      "Runnable"
    ],
    "ans": 0,
    "hint": "Lớp tự sinh chứa ID của mọi tài nguyên trong thư mục res/.",
    "exp": "<b>R</b> viết tắt của <b>Resource</b> (tài nguyên) của ứng dụng Android."
  },
  {
    "id": "it4785_old_114",
    "chapter": 2,
    "topic": "Đề GK 20241 · Từ khóa open trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 5",
    "type": "mc",
    "q": "Trong Kotlin, từ khóa nào được sử dụng để mô tả một hàm hoặc một thuộc tính <b>có thể được viết chồng</b> (override) ở lớp con?",
    "opts": [
      "override",
      "open",
      "final",
      "abstract"
    ],
    "ans": 1,
    "hint": "Mặc định trong Kotlin mọi lớp và hàm đều là final (đóng).",
    "exp": "Từ khóa <b>open</b> đánh dấu lớp, hàm hoặc thuộc tính là <b>có thể được kế thừa hoặc viết chồng</b>. Từ khóa <code>override</code> chỉ dùng ở lớp con khi thực hiện việc viết chồng."
  },
  {
    "id": "it4785_old_115",
    "chapter": 4,
    "topic": "Đề GK 20241 · Lỗi setText(Int) trong TextView",
    "source": "Đề GK 20241 · 154043 · Câu 6 · Đề GK 20241 · 151903 · Câu 8",
    "type": "mc",
    "q": "Cho đoạn mã Kotlin khởi tạo sau. Lệnh nào dưới đây có thể gây lỗi khi chạy chương trình?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "TextViewSetText.kt",
      "code": "val textView = findViewById<TextView>(R.id.textView)\nval count = 123"
    },
    "opts": [
      "textView.text = \"\" + count",
      "textView.text = \"&#36;count\"",
      "textView.setText(count)",
      "textView.text = count.toString()"
    ],
    "ans": 2,
    "hint": "Hàm setText(resId: Int) hiểu tham số kiểu Int là mã tài nguyên R.string.*",
    "exp": "<b>textView.setText(count)</b> gọi overload nhận <code>resId: Int</code> nên hệ thống đi tìm resource có ID bằng 123 và ném ngoại lệ <code>Resources.NotFoundException</code> lúc chạy."
  },
  {
    "id": "it4785_old_116",
    "chapter": 4,
    "topic": "Đề GK 20241 · Widget hiển thị ảnh",
    "source": "Đề GK 20241 · 154043 · Câu 7",
    "type": "mc",
    "q": "Đối tượng nào sau đây KHÔNG được thiết kế để hiển thị nội dung hình ảnh?",
    "opts": [
      "ImageView",
      "TextView",
      "Button",
      "ImageButton"
    ],
    "ans": 1,
    "hint": "Đối chiếu câu 16488 của ngân hàng IT4785 (Button, ImageButton, ImageView đều dùng được làm nút có ảnh).",
    "exp": "Trong bốn lựa chọn, <b>TextView</b> chủ yếu dùng để hiển thị văn bản. Lưu ý kỹ thuật: cả <code>TextView</code> lẫn <code>Button</code> (kế thừa <code>TextView</code>) đều không có thuộc tính <code>android:src</code> nhưng vẫn gắn được ảnh phụ qua <code>drawableLeft</code>/<code>background</code>."
  },
  {
    "id": "it4785_old_117",
    "chapter": 1,
    "topic": "Đề GK 20241 · Dấu chấm phẩy trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 8 · Đề GK 20241 · Test A · Câu 16 (11/12) · Đề GK 20241 · 151903 · Câu 10",
    "type": "mc",
    "q": "Trong Kotlin, dấu chấm phẩy (<code>;</code>) được sử dụng trong trường hợp nào?",
    "opts": [
      "Kết thúc mỗi dòng lệnh",
      "Kết thúc mỗi câu lệnh",
      "Ngăn cách các câu lệnh trên cùng một dòng",
      "Kotlin hoàn toàn không sử dụng dấu chấm phẩy"
    ],
    "ans": 2,
    "hint": "Cuối dòng không bắt buộc, nhưng viết nhiều lệnh trên một dòng thì cần phân tách.",
    "exp": "Trong Kotlin dấu chấm phẩy là tùy chọn ở cuối dòng, nhưng <b>bắt buộc để ngăn cách nhiều câu lệnh viết trên cùng một dòng</b>."
  },
  {
    "id": "it4785_old_118",
    "chapter": 2,
    "topic": "Đề GK 20241 · Hàm biểu thức đơn trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 9",
    "type": "mc",
    "q": "Đoạn chương trình Kotlin sau sẽ in ra kết quả gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "CalcMod.kt",
      "code": "fun main() {\n    println(calc(6, 4))\n}\nfun calc(x: Int, y: Int) = x % y"
    },
    "opts": [
      "Đoạn chương trình bị lỗi cú pháp",
      "10",
      "2",
      "1"
    ],
    "ans": 2,
    "hint": "Toán tử % là phép chia lấy dư.",
    "exp": "<code>calc(6, 4)</code> trả về phần dư của phép chia 6 cho 4, tức là <b>2</b>."
  },
  {
    "id": "it4785_old_119",
    "chapter": 3,
    "topic": "Đề GK 20241 · Chế độ xem Android ở cửa sổ Project",
    "source": "Đề GK 20241 · 154043 · Câu 10 · Đề GK 20241 · 151903 · Câu 15",
    "type": "mc",
    "q": "Ở cửa sổ Project trong Android Studio, chế độ hiển thị nào liệt kê gọn 4 thành phần cơ bản (manifests, java/kotlin, res, Gradle Scripts)?",
    "opts": [
      "Production",
      "Android",
      "Project Files",
      "Packages"
    ],
    "ans": 1,
    "hint": "Chế độ mặc định khi mới mở dự án Android trong Android Studio.",
    "exp": "Chế độ xem <b>Android</b> gom nhóm cây dự án theo logic ứng dụng gồm <code>manifests</code>, <code>kotlin+java</code>, <code>res</code> và <code>Gradle Scripts</code>."
  },
  {
    "id": "it4785_old_120",
    "chapter": 1,
    "topic": "Đề GK 20241 · Từ khóa val trong Kotlin",
    "source": "Đề GK 20241 · 154043 · Câu 11 · Đề GK 20241 · Test A · Câu 10 (11/12) · Đề GK 20241 · 151903 · Câu 1",
    "type": "mc",
    "q": "Từ khóa <code>val</code> trong Kotlin được sử dụng với mục đích gì?",
    "opts": [
      "Định nghĩa một biến không thay đổi được giá trị",
      "Định nghĩa một lớp",
      "Định nghĩa một biến có thể thay đổi giá trị",
      "Định nghĩa một hàm"
    ],
    "ans": 0,
    "hint": "Phân biệt val (read-only / immutable) với var (mutable).",
    "exp": "<b>val</b> (value) khai báo biến chỉ đọc (<b>không thể gán lại giá trị</b> sau khi khởi tạo)."
  },
  {
    "id": "it4785_old_121",
    "chapter": 4,
    "topic": "Đề GK 20241 · Thuộc tính layout_weight",
    "source": "Đề GK 20241 · 154043 · Câu 12 · Đề GK 20241 · Test A · Câu 13 (11/12) · Đề GK 20241 · 151903 · Câu 14",
    "type": "mc",
    "q": "Thuộc tính <code>layout_weight</code> chỉ được sử dụng cho kiểu layout nào?",
    "opts": [
      "FrameLayout",
      "ConstraintLayout",
      "LinearLayout",
      "RelativeLayout"
    ],
    "ans": 2,
    "hint": "Dùng chia tỷ lệ không gian còn lại giữa các view con theo chiều orientation.",
    "exp": "<code>android:layout_weight</code> là thuộc tính của <b>LinearLayout.LayoutParams</b> để phân bổ không gian dư theo tỷ lệ cho các view con."
  },
  {
    "id": "it4785_old_122",
    "chapter": 3,
    "topic": "Đề GK 20241 · Đặt custom font trong XML",
    "source": "Đề GK 20241 · 154043 · Câu 13 · Đề GK 20241 · Test A · Câu 11 (11/12)",
    "type": "mc",
    "q": "Giả sử file <code>my_font.ttf</code> đã được chép vào thư mục <code>res/font</code>. Thuộc tính nào cần khai báo trên <code>TextView</code> trong XML để dùng font này?",
    "opts": [
      "android:textFont=\"@font/my_font\"",
      "android:fontFamily=\"@font/my_font\"",
      "android:font=\"@font/my_font\"",
      "android:typeface=\"@font/my_font\""
    ],
    "ans": 1,
    "hint": "Trong XML dùng android:fontFamily (khác thuộc tính typeface trong mã Kotlin).",
    "exp": "Sử dụng <b>android:fontFamily=\"@font/my_font\"</b> để áp dụng font tùy chỉnh từ thư mục <code>res/font/</code> cho <code>TextView</code>."
  },
  {
    "id": "it4785_old_123",
    "chapter": 3,
    "topic": "Đề GK 20241 · Tập tin build.gradle",
    "source": "Đề GK 20241 · 154043 · Câu 14",
    "type": "mc",
    "q": "Tập tin cấu hình nào chứa thông tin phiên bản ứng dụng và các dependencies (thư viện phụ thuộc)?",
    "opts": [
      "AndroidManifest.xml",
      "proguard-rules.pro",
      "build.gradle",
      "settings.gradle"
    ],
    "ans": 2,
    "hint": "Nơi khai báo versionCode, versionName, compileSdk và khối dependencies.",
    "exp": "<b>build.gradle</b> (hoặc <code>build.gradle.kts</code>) lưu thông tin SDK, phiên bản ứng dụng và danh sách thư viện phụ thuộc."
  },
  {
    "id": "it4785_old_124",
    "chapter": 3,
    "topic": "Đề GK 20241 · File thiết kế giao diện XML",
    "source": "Đề GK 20241 · 154043 · Câu 16",
    "type": "mc",
    "q": "File nào sau đây được dùng để thiết kế giao diện (XML View) trong Android?",
    "opts": [
      "MainActivity.kt",
      "AndroidManifest.xml",
      "activity_main.xml",
      "build.gradle"
    ],
    "ans": 2,
    "hint": "Nằm trong thư mục res/layout/.",
    "exp": "File bố cục giao diện XML của màn hình chính thường là <b>activity_main.xml</b> (trong <code>res/layout/</code>)."
  },
  {
    "id": "it4785_old_125",
    "chapter": 4,
    "topic": "Đề GK 20241 · TextView append()",
    "source": "Đề GK 20241 · 154043 · Câu 17",
    "type": "mc",
    "q": "Phương thức nào dùng để thêm văn bản vào cuối nội dung hiện có trong <code>TextView</code>?",
    "opts": [
      "append()",
      "insertText()",
      "addText()",
      "appendText()"
    ],
    "ans": 0,
    "hint": "Phương thức nối thêm chuỗi có sẵn trên lớp TextView.",
    "exp": "Gọi <b>append(text)</b> để nối thêm văn bản vào cuối nội dung hiện tại của <code>TextView</code>."
  },
  {
    "id": "it4785_old_126",
    "chapter": 4,
    "topic": "Đề GK 20241 · layout_alignParentLeft",
    "source": "Đề GK 20241 · 154043 · Câu 18",
    "type": "mc",
    "q": "Thuộc tính <code>layout_alignParentLeft</code> chỉ được sử dụng cho kiểu layout nào?",
    "opts": [
      "RelativeLayout",
      "LinearLayout",
      "FrameLayout",
      "ConstraintLayout"
    ],
    "ans": 0,
    "hint": "Thuộc nhóm thuộc tính neo vị trí theo parent của RelativeLayout.",
    "exp": "<code>android:layout_alignParentLeft</code> thuộc về <b>RelativeLayout.LayoutParams</b>."
  },
  {
    "id": "it4785_old_127",
    "chapter": 4,
    "topic": "Đề GK 20241 · Chiều rộng TextView trong RelativeLayout",
    "source": "Đề GK 20241 · 154043 · Câu 19 · Đề GK 20241 · Test A · Câu 7 · Đề GK 20241 · Test A · Câu 18 (11/12)",
    "type": "mc",
    "q": "Giả sử bên trong <code>RelativeLayout</code> có định nghĩa <code>TextView</code> như sau. Chiều rộng thực tế của <code>TextView</code> là bao nhiêu?",
    "visual": {
      "kind": "code",
      "lang": "xml",
      "title": "relative_width.xml",
      "code": "<TextView\n    android:layout_width=\"wrap_content\"\n    android:layout_height=\"wrap_content\"\n    android:layout_alignParentRight=\"true\"\n    android:layout_alignParentLeft=\"true\"\n    android:text=\"Hello\" />"
    },
    "opts": [
      "Bằng với chiều rộng RelativeLayout",
      "Bằng 0dp",
      "Vừa đủ để chứa chuỗi \"Hello\"",
      "Các đáp án đều không đúng"
    ],
    "ans": 0,
    "hint": "View bị neo đồng thời cả cạnh trái lẫn cạnh phải vào mép cha.",
    "exp": "Khi một view trong <code>RelativeLayout</code> vừa có <code>layout_alignParentLeft=\"true\"</code> vừa có <code>layout_alignParentRight=\"true\"</code>, hai ràng buộc này kéo giãn view ngang <b>bằng toàn bộ chiều rộng của RelativeLayout</b> (ghi đè <code>wrap_content</code>)."
  },
  {
    "id": "it4785_old_128",
    "chapter": 4,
    "topic": "Đề GK 20241 · FrameLayout chứa 1 đối tượng",
    "source": "Đề GK 20241 · 154043 · Câu 20 · Đề GK 20241 · Test A · Câu 8 · Đề GK 20241 · 151903 · Câu 18",
    "type": "mc",
    "q": "Kiểu layout nào thường được sử dụng chủ yếu để chứa 1 đối tượng duy nhất (ví dụ container cho Fragment)?",
    "opts": [
      "LinearLayout",
      "FrameLayout",
      "RelativeLayout",
      "ConstraintLayout"
    ],
    "ans": 1,
    "hint": "Layout đơn giản nhất để chặn/bao vùng hiển thị cho một view hoặc Fragment.",
    "exp": "<b>FrameLayout</b> được thiết kế đơn giản, nhẹ nhất để khoanh vùng chứa 1 phần tử con (như container giữ <code>Fragment</code>) hoặc xếp chồng các view lên nhau."
  },
  {
    "id": "it4785_old_129",
    "chapter": 1,
    "topic": "Đề GK 20241 · Hàm repeat() trong Kotlin",
    "source": "Đề GK 20241 · Test A · Câu 1 · Đề GK 20241 · Test A · Câu 2 (11/12)",
    "type": "mc",
    "q": "Đoạn chương trình Kotlin sau sẽ in ra kết quả gì?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "RepeatDemo.kt",
      "code": "var s = 0\nrepeat(5) { s += it }\nprintln(s)"
    },
    "opts": [
      "10",
      "Đoạn chương trình bị lỗi cú pháp",
      "15",
      "6"
    ],
    "ans": 0,
    "hint": "Chỉ số it trong repeat(5) bắt đầu từ 0 và kết thúc ở 4.",
    "exp": "<code>repeat(5)</code> lặp với <code>it = 0, 1, 2, 3, 4</code>, do đó <code>s = 0 + 1 + 2 + 3 + 4 = </code><b>10</b>."
  },
  {
    "id": "it4785_old_130",
    "chapter": 3,
    "topic": "Đề GK 20241 · Vị trí file strings.xml",
    "source": "Đề GK 20241 · Test A · Câu 3 · Đề GK 20241 · 151903 · Câu 11",
    "type": "mc",
    "q": "File <code>strings.xml</code> chứa tài nguyên chuỗi ký tự nằm trong thư mục nào?",
    "opts": [
      "res/strings",
      "res/xml",
      "res/drawable",
      "res/values"
    ],
    "ans": 3,
    "hint": "Cùng thư mục với colors.xml và themes.xml.",
    "exp": "Tất cả file giá trị tài nguyên (strings, colors, dimens, styles) nằm trong <b>res/values</b>."
  },
  {
    "id": "it4785_old_131",
    "chapter": 1,
    "topic": "Đề GK 20241 · Khai báo mảng trong Kotlin",
    "source": "Đề GK 20241 · Test A · Câu 4 · Đề GK 20241 · 151903 · Câu 17",
    "type": "mc",
    "q": "Phương án nào được sử dụng để tạo và khởi tạo giá trị cho một mảng trong Kotlin?",
    "opts": [
      "val a = {1, 2, 3, 4, 5}",
      "val a = [1, 2, 3, 4, 5]",
      "val a = array(1, 2, 3, 4, 5)",
      "val a = arrayOf(1, 2, 3, 4, 5)"
    ],
    "ans": 3,
    "hint": "Hàm thư viện chuẩn của Kotlin để tạo Array&lt;T&gt;.",
    "exp": "Trong Kotlin, ta tạo mảng bằng hàm thư viện <b>arrayOf(1, 2, 3, 4, 5)</b> (hoặc <code>intArrayOf(...)</code>)."
  },
  {
    "id": "it4785_old_132",
    "chapter": 3,
    "topic": "Đề GK 20241 · Ngôn ngữ của build.gradle",
    "source": "Đề GK 20241 · Test B/C (p.7) · Câu 15",
    "type": "mc",
    "q": "Phát biểu nào KHÔNG đúng về Gradle trong Android Studio?",
    "opts": [
      "Các cấu hình đặc thù Android được thiết lập trong file build.gradle.",
      "File build.gradle được mô tả bằng ngôn ngữ XML.",
      "Gradle là hệ thống tự động build ứng dụng trong Android Studio.",
      "Gradle thực hiện việc cài đặt ứng dụng trên thiết bị."
    ],
    "ans": 1,
    "hint": "So sánh định dạng build.gradle / build.gradle.kts với AndroidManifest.xml.",
    "exp": "Phát biểu &quot;<b>File build.gradle được mô tả bằng ngôn ngữ XML</b>&quot; là <b>SAI</b>; thực tế file Gradle dùng <b>Groovy</b> hoặc <b>Kotlin DSL</b> (<code>.kts</code>)."
  },
  {
    "id": "it4785_old_133",
    "chapter": 1,
    "topic": "Đề GK 20241 · Biến val bất biến với toán tử ++",
    "source": "Đề GK 20241 · Test B/C (p.7) · Câu 16",
    "type": "mc",
    "q": "Trong Kotlin, giá trị nào sẽ được in ra sau khi thực hiện đoạn mã dưới đây?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "ValIncrement.kt",
      "code": "val i = 10\nprintln(\"${i++}\")"
    },
    "opts": [
      "Đoạn chương trình bị lỗi cú pháp",
      "10",
      "11",
      "&#36;11"
    ],
    "ans": 0,
    "hint": "Chú ý từ khóa khai báo biến i là val chứ không phải var.",
    "exp": "Biến <code>i</code> khai báo bằng <b>val</b> (bất biến, read-only) nên không thể gán lại giá trị qua toán tử <code>i++</code> → <b>lỗi biên dịch / lỗi cú pháp</b>."
  },
  {
    "id": "it4785_old_134",
    "chapter": 3,
    "topic": "Đề GK 20241 · Công cụ SDK Manager",
    "source": "Đề GK 20241 · Test B/C (p.7) · Câu 17",
    "type": "mc",
    "q": "Công cụ nào trong Android Studio dùng để tải và quản lý các phiên bản Android SDK?",
    "opts": [
      "SDK Manager",
      "Project Structure",
      "Resource Manager",
      "Device Manager"
    ],
    "ans": 0,
    "hint": "Nơi cài SDK Platforms, Build-Tools và Command-line Tools.",
    "exp": "<b>SDK Manager</b> quản lý các phiên bản Android SDK, build tools và image hệ thống máy ảo."
  },
  {
    "id": "it4785_old_135",
    "chapter": 4,
    "topic": "Đề GK 20241 · setText(R.string.app_name)",
    "source": "Đề GK 20241 · Test B/C (p.8) · Câu 19",
    "type": "mc",
    "q": "Cho đoạn mã Kotlin sau. Lệnh nào thiết lập đúng nội dung của <code>textView</code> là chuỗi <code>app_name</code> khai báo trong <code>strings.xml</code>?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "SetStringRes.kt",
      "code": "val textView = findViewById<TextView>(R.id.textView)\nval stringId = R.string.app_name"
    },
    "opts": [
      "textView.text = stringId.toString()",
      "textView.setText(stringId)",
      "textView.setText(stringId.toString())",
      "textView.text = \"&#36;stringId\""
    ],
    "ans": 1,
    "hint": "Cần dùng overload nhận mã tài nguyên kiểu Int, không chuyển ID sang chuỗi số.",
    "exp": "<b>textView.setText(stringId)</b> tra cứu chuỗi trong <code>strings.xml</code> theo resource ID. Ba cách còn lại đều in ra con số nguyên ID (ví dụ <code>2131689500</code>)."
  },
  {
    "id": "it4785_old_136",
    "chapter": 4,
    "topic": "Đề GK 20241 · Kiểu của EditText.text",
    "source": "Đề GK 20241 · Test A · Câu 1 (11/12) · Đề GK 20241 · p.7 · Câu 18",
    "type": "mc",
    "q": "Thuộc tính <code>text</code> trong <code>EditText</code> là đối tượng thuộc lớp/giao diện nào?",
    "opts": [
      "TextView",
      "CharSequence",
      "String",
      "Editable"
    ],
    "ans": 3,
    "hint": "Khác TextView trả về CharSequence, EditText trả về một kiểu cho phép chỉnh sửa trực tiếp.",
    "exp": "<code>editText.text</code> (<code>getText()</code>) trả về đối tượng kiểu <b>Editable</b> (giao diện con của <code>CharSequence</code>), vì thế khi cần kiểu <code>String</code> ta phải gọi <code>.toString()</code>."
  },
  {
    "id": "it4785_old_137",
    "chapter": 3,
    "topic": "Đề GK 20241 · Thuộc tính gán ID trong XML",
    "source": "Đề GK 20241 · Test A · Câu 3 (11/12)",
    "type": "mc",
    "q": "Thuộc tính nào trong file XML được sử dụng để gán ID cho một đối tượng giao diện?",
    "opts": [
      "android:id",
      "android:ID",
      "layout:id",
      "app:id"
    ],
    "ans": 0,
    "hint": "XML phân biệt chữ hoa chữ thường và dùng namespace android.",
    "exp": "Thuộc tính chuẩn là <b>android:id</b> (ví dụ <code>android:id=\"@+id/btnOk\"</code>)."
  },
  {
    "id": "it4785_old_138",
    "chapter": 2,
    "topic": "Đề GK 20241 · Higher-order function & Lambda",
    "source": "Đề GK 20241 · Test A · Câu 4 (11/12) · Đề GK 20241 · 151903 · Câu 7",
    "type": "mc",
    "q": "Đoạn chương trình Kotlin sau sẽ in ra kết quả như thế nào?",
    "visual": {
      "kind": "code",
      "lang": "kotlin",
      "title": "HigherOrder.kt",
      "code": "fun main() {\n    process(\"SoICT\") { it.uppercase() }\n}\nfun process(s: String, method: (String) -> String) {\n    println(method(s).lowercase())\n}"
    },
    "opts": [
      "SoICT",
      "soict",
      "SOICT",
      "Đoạn chương trình bị lỗi cú pháp"
    ],
    "ans": 1,
    "hint": "Đọc kỹ thứ tự gọi method(s) trước rồi mới tới .lowercase() bên ngoài.",
    "exp": "Đầu tiên <code>method(\"SoICT\")</code> thực thi lambda <code>it.uppercase()</code> trả về <code>\"SOICT\"</code>, sau đó hàm <code>process</code> gọi tiếp <code>.lowercase()</code> nên kết quả in ra là <b>soict</b>."
  },
  {
    "id": "it4785_old_139",
    "chapter": 1,
    "topic": "Đề GK 20241 · So sánh Android và iOS",
    "source": "Đề GK 20241 · Test A · Câu 6 (11/12)",
    "type": "mc",
    "q": "Phát biểu nào KHÔNG phải là ưu điểm đặc trưng của việc phát triển ứng dụng Android so với iOS?",
    "opts": [
      "Có thể sử dụng các công cụ IDE khác nhau",
      "Có thể dễ dàng tiếp cận với người dùng",
      "Có thể sử dụng máy tính chạy các hệ điều hành khác nhau",
      "Thử nghiệm trên nhiều thiết bị vật lý dễ dàng"
    ],
    "ans": 1,
    "hint": "Ba mục còn lại nói về sự cởi mở của môi trường phát triển Android.",
    "exp": "<b>Có thể dễ dàng tiếp cận với người dùng</b> không phải ưu điểm riêng của Android so với iOS (cả hai đều có kho ứng dụng lớn). Ba lựa chọn kia đều là lợi thế phát triển riêng của Android."
  },
  {
    "id": "it4785_old_140",
    "chapter": 4,
    "topic": "Đề GK 20241 · layout_gravity trong RelativeLayout",
    "source": "Đề GK 20241 · Test A · Câu 7 (11/12) · Đề GK 20241 · 151903 · Câu 9",
    "type": "mc",
    "q": "Thuộc tính <code>layout_gravity</code> của đối tượng view không có tác dụng căn chỉnh theo cả 2 hướng khi đặt bên trong loại layout nào?",
    "opts": [
      "LinearLayout",
      "GridLayout",
      "RelativeLayout",
      "FrameLayout"
    ],
    "ans": 2,
    "hint": "RelativeLayout căn vị trí bằng layout_alignParent*, layout_centerInParent, không dùng layout_gravity.",
    "exp": "<b>RelativeLayout</b> không hỗ trợ <code>android:layout_gravity</code> cho view con (mà dùng các thuộc tính căn theo cha/view khác như <code>centerInParent</code>, <code>alignParentStart</code>)."
  },
  {
    "id": "it4785_old_141",
    "chapter": 4,
    "topic": "Đề GK 20241 · ConstraintLayout Chain",
    "source": "Đề GK 20241 · Test A · Câu 9 (11/12) · Đề GK 20241 · p.6 · Câu 14",
    "type": "mc",
    "q": "Trong <code>ConstraintLayout</code>, để thiết lập 2 đối tượng <code>Button</code> có chiều rộng đều bằng một nửa chiều rộng của layout thì tính năng nào được dùng?",
    "opts": [
      "vertical chain",
      "horizontal chain",
      "horizontal bias",
      "layout weight"
    ],
    "ans": 1,
    "hint": "Liên kết hai chiều Start/End giữa hai nút theo phương ngang kết hợp width 0dp.",
    "exp": "Tạo một <b>horizontal chain</b> (chuỗi ngang) nối hai <code>Button</code> và đặt <code>layout_width=\"0dp\"</code> (match constraint) để chúng chia đều chiều rộng."
  },
  {
    "id": "it4785_old_142",
    "chapter": 3,
    "topic": "Đề GK 20241 · Phát biểu sai về Logcat",
    "source": "Đề GK 20241 · Test A · Câu 17 (11/12)",
    "type": "mc",
    "q": "Phát biểu nào sau đây KHÔNG đúng về Logcat trong Android Studio?",
    "opts": [
      "Logcat có chức năng lọc dữ liệu theo thẻ hoặc tên gói ứng dụng",
      "Logcat hiển thị thông tin trên màn hình của ứng dụng trên thiết bị Android",
      "Cần có kết nối giữa máy tính và thiết bị Android để hiển thị dữ liệu",
      "Logcat hiển thị thông tin trên máy tính của lập trình viên"
    ],
    "ans": 1,
    "hint": "Toast mới hiện trên màn hình thiết bị người dùng.",
    "exp": "Phát biểu &quot;<b>Logcat hiển thị thông tin trên màn hình của ứng dụng trên thiết bị Android</b>&quot; là <b>SAI</b>; Logcat chỉ hiển thị trong cửa sổ Logcat trên máy tính phát triển (Android Studio)."
  },
  {
    "id": "it4785_old_143",
    "chapter": 1,
    "topic": "Đề GK 20241 · Ngôn ngữ không native",
    "source": "Đề GK 20241 · Test A · Câu 19 (11/12) · Đề GK 20241 · 151903 · Câu 6",
    "type": "mc",
    "q": "Ngôn ngữ lập trình nào KHÔNG được dùng để lập trình ứng dụng Android dạng native?",
    "opts": [
      "C++",
      "Kotlin",
      "Java",
      "JavaScript"
    ],
    "ans": 3,
    "hint": "Java/Kotlin chạy trên ART, C++ chạy qua NDK.",
    "exp": "<b>JavaScript</b> không phải ngôn ngữ phát triển Android native (thường dùng cho web hoặc framework cross-platform như React Native)."
  },
  {
    "id": "it4785_old_144",
    "chapter": 4,
    "topic": "Đề GK 20241 · Thuộc tính typeface trong Kotlin",
    "source": "Đề GK 20241 · Test A · Câu 20 (11/12)",
    "type": "mc",
    "q": "Trong mã nguồn Kotlin, thuộc tính nào của <code>TextView</code> dùng để thay đổi phông chữ của văn bản?",
    "opts": [
      "textStyle",
      "typeface",
      "textFont",
      "fontFamily"
    ],
    "ans": 1,
    "hint": "Nhận đối tượng kiểu android.graphics.Typeface.",
    "exp": "Trong mã Kotlin/Java, dùng thuộc tính <b>typeface</b> (Java: <code>setTypeface()</code>) để thay đổi font chữ của <code>TextView</code>."
  },
  {
    "id": "it4785_old_145",
    "chapter": 4,
    "topic": "Đề GK 20241 · Kế thừa trực tiếp của các Layout",
    "source": "Đề GK 20241 · 151903 · Câu 2",
    "type": "mc",
    "q": "Các lớp layout <code>LinearLayout</code>, <code>RelativeLayout</code>, <code>ConstraintLayout</code> kế thừa trực tiếp từ lớp nào?",
    "opts": [
      "android.widget.FrameLayout",
      "android.view.ViewGroup",
      "android.view.View",
      "android.view.Layout"
    ],
    "ans": 1,
    "hint": "Lớp cơ sở cho mọi container chứa các View con.",
    "exp": "Mọi layout trong Android đều kế thừa từ lớp <b>android.view.ViewGroup</b>."
  },
  {
    "id": "it4785_old_146",
    "chapter": 4,
    "topic": "Đề GK 20241 · So sánh scaleType với ảnh vuông",
    "source": "Đề GK 20241 · 151903 · Câu 3",
    "type": "mc",
    "q": "Giả sử ảnh gốc kích thước 200px × 200px đặt trong <code>ImageView</code> 100px × 100px. Thiết lập <code>scaleType</code> nào cho kết quả hiển thị KHÁC với các cách còn lại?",
    "opts": [
      "scaleType=\"centerCrop\"",
      "scaleType=\"center\"",
      "scaleType=\"centerInside\"",
      "scaleType=\"fitXY\""
    ],
    "ans": 1,
    "hint": "Ảnh và khung đều là hình vuông (cùng tỷ lệ 1:1); chế độ nào KHÔNG co giãn ảnh?",
    "exp": "Vì cả ảnh lẫn khung đều vuông (tỷ lệ 1:1), <code>centerCrop</code>, <code>centerInside</code> và <code>fitXY</code> đều thu nhỏ ảnh khít khung 100×100. Riêng <b>center</b> KHÔNG co giãn ảnh mà giữ nguyên 200×200 và cắt lấy vùng giữa."
  },
  {
    "id": "it4785_old_147",
    "chapter": 1,
    "topic": "Đề GK 20241 · Khai báo Float trong Kotlin",
    "source": "Đề GK 20241 · 151903 · Câu 5",
    "type": "mc",
    "q": "Trong Kotlin, câu lệnh nào khai báo biến kiểu số thực <code>Float</code> với giá trị khởi tạo 3.14?",
    "opts": [
      "val x = 3.14",
      "float x = 3.14",
      "double x = 3.14",
      "val x = 3.14f"
    ],
    "ans": 3,
    "hint": "Mặc định hằng số thập phân trong Kotlin có kiểu Double.",
    "exp": "Thêm hậu tố <b>f</b> (hoặc <code>F</code>) để tạo literal kiểu <code>Float</code>: <b>val x = 3.14f</b>. Không có hậu tố thì Kotlin suy luận thành <code>Double</code>."
  },
  {
    "id": "it4785_old_148",
    "chapter": 4,
    "topic": "Đề GK 20241 · Kế thừa thuộc tính id",
    "source": "Đề GK 20241 · 151903 · Câu 12 · Đề GK 20241 · p.5 · Câu 9",
    "type": "mc",
    "q": "Các lớp widget (<code>Button</code>, <code>TextView</code>, <code>EditText</code>...) kế thừa thuộc tính <code>id</code> từ lớp nào?",
    "opts": [
      "android.widget.TextView",
      "java.lang.Object",
      "android.view.ViewGroup",
      "android.view.View"
    ],
    "ans": 3,
    "hint": "Lớp tổ tiên gốc của mọi widget và layout trong Android.",
    "exp": "Thuộc tính <code>id</code> (và phương thức <code>getId()</code>/<code>setId()</code>) được định nghĩa tại lớp gốc <b>android.view.View</b>."
  },
  {
    "id": "it4785_old_149",
    "chapter": 4,
    "topic": "Đề GK 20241 · Layout dùng start_toStartOf",
    "source": "Đề GK 20241 · 151903 · Câu 13",
    "type": "mc",
    "q": "Đối tượng layout nào sắp xếp view con bằng các ràng buộc như <code>start_toStartOf</code> và <code>end_toEndOf</code>?",
    "opts": [
      "LinearLayout",
      "ConstraintLayout",
      "FrameLayout",
      "RelativeLayout"
    ],
    "ans": 1,
    "hint": "Namespace app:layout_constraint*.",
    "exp": "Các thuộc tính ràng buộc dạng <code>app:layout_constraintStart_toStartOf</code> đặc trưng cho <b>ConstraintLayout</b>."
  },
  {
    "id": "it4785_old_150",
    "chapter": 7,
    "topic": "Đề GK 20241 · Thành phần chạy nền Service",
    "source": "Đề GK 20241 · 151903 · Câu 16",
    "type": "mc",
    "q": "Thành phần nào được sử dụng để xử lý các tác vụ nền không có giao diện người dùng trong Android?",
    "opts": [
      "Service",
      "Activity",
      "Fragment",
      "ViewModel"
    ],
    "ans": 0,
    "hint": "Một trong 4 application components chính của Android.",
    "exp": "<b>Service</b> là thành phần ứng dụng chạy nền không có UI để thực hiện tác vụ dài như phát nhạc hoặc tải dữ liệu."
  }
];
