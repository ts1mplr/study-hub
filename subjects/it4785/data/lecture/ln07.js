window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};
window.STUDY_HUB_IT4785_DATA.lectureNotes = window.STUDY_HUB_IT4785_DATA.lectureNotes || [];

window.STUDY_HUB_IT4785_DATA.lectureNotes.push({
  chapter: 7,
  title: "Vòng đời hoạt động của Activity và Fragment",
  slide: "Giáo trình · Ch.7",
  pages: "tr. 113–124",
  shortChapter: 7,
  quizChapter: 7,
  summary: "Trình bày đầy đủ vòng đời của Activity (Created, Started, Resumed, Paused, Stopped, Restarted, Destroyed) và việc lưu trạng thái bằng Bundle, ghi log với Logcat (Log.v/d/i/w/e), vòng đời Fragment với các callback bổ sung (onAttach, onCreateView, onViewCreated, onDestroyView, onDetach), các thành phần nhận biết vòng đời (LifecycleOwner, LifecycleObserver, @OnLifecycleEvent), cũng như Tasks và Back stack cho cả Activity lẫn Fragment (Navigation).",
  sections: [
    {
      heading: "7.1. Vòng đời Activity",
      bodyHtml: `<p>Việc hiểu rõ các trạng thái trong vòng đời Activity là rất quan trọng để bạn có thể triển khai hành vi ứng dụng phù hợp với kỳ vọng của người dùng. Ví dụ, chúng ta cần lưu giữ dữ liệu và trạng thái của người dùng khi họ tạm thời rời ứng dụng và quay lại, khi có cuộc gọi điện thoại làm gián đoạn, hoặc khi xoay màn hình thiết bị.</p>
<p>Đây là trách nhiệm của lập trình viên ứng dụng để xử lý những thay đổi trạng thái này một cách hợp lý, tránh tình trạng ứng dụng bị crash hoặc tiêu tốn tài nguyên hệ thống. Android framework cung cấp các callback methods giúp bạn biết khi nào Activity đang chuyển vào mỗi trạng thái trong Activity lifecycle.</p>
<p>Trong các bài giảng trước, chúng ta đã nhắc sơ qua về Activity lifecycle. Khi một Activity được khởi chạy, phương thức <code>onCreate()</code> sẽ được gọi, và một số thao tác khởi tạo sẽ diễn ra để Activity có thể chạy thành công.</p>
<p>Trong bài học này, chúng ta sẽ đi sâu hơn vào những yếu tố biến sơ đồ đơn giản ở slide trước thành luồng vòng đời (full lifecycle flow) đầy đủ.</p>
<p>Hãy cùng nói về các trạng thái cốt lõi của một Activity: <b>Created</b>, <b>Started</b>, <b>Resumed</b>, <b>Paused</b>, <b>Stopped</b>, và <b>Destroyed</b>.</p>
<p>Trong sơ đồ, ta có thể thấy cách một Activity chuyển đổi giữa các trạng thái khác nhau. Quá trình này chủ yếu diễn ra tuyến tính, tiến dần qua từng trạng thái.</p>
<p>Khi ứng dụng ở foreground, Activity sẽ ở trạng thái Resumed và xử lý tương tác của người dùng. Ngay khi Activity bị che một phần, hoặc khi người dùng rời khỏi Activity, ứng dụng sẽ chuyển qua các trạng thái Paused và Stopped (và đôi khi là Destroyed).</p>
<p>Một số trạng thái có thể chuyển ngược lại. Ví dụ:</p>
<ul>
  <li>Một Activity ở trạng thái Paused có thể quay lại Resumed.</li>
  <li>Một Activity ở trạng thái Stopped có thể được Started lại.</li>
  <li>Một Activity ở trạng thái Destroyed có thể được khởi tạo lại.</li>
</ul>
<p>Lớp <code>Activity</code> cung cấp các callback cho những thay đổi trạng thái này. Ngoài ra còn có một số callback khác không được thể hiện trong sơ đồ, nhưng trong bài này chúng ta sẽ tập trung vào các callback cho những trạng thái chính.</p>

<h3>onCreate()</h3>
<p>Trong các ví dụ trước, chúng ta đã ghi đè (override) phương thức callback này để thực hiện việc thiết lập Activity và inflate layout. Phương thức <code>onCreate()</code> của Activity được gọi khi hệ thống lần đầu tiên tạo ra Activity. Đây là nơi bạn thực hiện logic khởi động cho ứng dụng, chẳng hạn như inflate giao diện người dùng (UI) của Activity và khởi tạo các biến hoặc thành phần của ứng dụng.</p>
<p>Tuy nhiên, Activity instance không dừng lại ở trạng thái Created. Sau khi mã trong <code>onCreate()</code> được thực thi, Activity sẽ chuyển sang trạng thái Started và hệ thống sẽ gọi phương thức <code>onStart()</code>.</p>

<h3>onStart()</h3>
<p>Phương thức <code>onStart()</code> được gọi khi Activity được khởi động và hiển thị với người dùng. Nó có thể được gọi khi Activity được khởi chạy lần đầu tiên (sau <code>onCreate()</code>), hoặc khi Activity được khởi động lại (sau <code>onRestart()</code>).</p>

<h3>onResume()</h3>
<p>Khi Activity bước vào trạng thái Resumed, phương thức <code>onResume()</code> sẽ được gọi. Lúc này, Activity đã hoạt động và sẵn sàng nhận tương tác từ người dùng.</p>
<p>Activity sẽ duy trì ở trạng thái này cho đến khi người dùng (hoặc hệ thống) thực hiện một hành động khiến Activity bị tạm dừng. Khi đó, phương thức <code>onPause()</code> sẽ được gọi.</p>

<h3>onPause()</h3>
<p>Trạng thái Paused được kích hoạt khi Activity mất tiêu điểm, nhưng vẫn còn hiển thị trên màn hình. Activity có thể đang trong quá trình đóng lại. Đây cũng là thời điểm đầu tiên bạn nên cân nhắc giải phóng tài nguyên. Tuy nhiên, bạn nên tránh khởi chạy các tác vụ đồng bộ kéo dài vì thời gian ở trạng thái này thường rất ngắn.</p>
<p>Nếu một Activity khác được khởi chạy đè lên trên, bạn sẽ nhận được lời gọi đến <code>onStop()</code> sau <code>onPause()</code>. Tuy nhiên, nếu Activity này chỉ bị che một phần và sau đó quay trở lại foreground, thì phương thức <code>onResume()</code> có thể sẽ được gọi tiếp theo.</p>

<h3>onStop()</h3>
<p>Một Activity khi ở trạng thái Stopped nên giải phóng nhiều tài nguyên vì lúc này Activity không còn hiển thị với người dùng. Đây là thời điểm thích hợp để dừng việc làm mới giao diện, chạy hoạt ảnh, hoặc các thay đổi trực quan khác.</p>
<p>Tuy nhiên, các Activity trong trạng thái Stopped chưa biến mất hoàn toàn. Nếu người dùng điều hướng quay lại Activity, thì <code>onRestart()</code> sẽ được gọi tiếp theo (sau đó là <code>onStart()</code> và <code>onResume()</code>). Nếu Activity đang kết thúc hoặc bị hệ thống hủy, thì <code>onDestroy()</code> sẽ được gọi tiếp theo.</p>

<h3>onDestroy()</h3>
<p>Activity có thể bước vào trạng thái Destroyed trong các trường hợp sau: người dùng chủ động tắt ứng dụng, Activity đã hoàn tất (ví dụ được khởi chạy để thực hiện một hành động và trả về giá trị), hoặc có sự thay đổi cấu hình (xoay màn hình hoặc thay đổi chế độ — từ chế độ một cửa sổ sang đa cửa sổ).</p>
<p>Phương thức <code>onDestroy()</code> sẽ xử lý việc dọn dẹp tài nguyên cuối cùng.</p>

<h3>Tóm tắt các trạng thái của Activity</h3>
<table>
  <thead>
    <tr>
      <th>State</th>
      <th>Callbacks</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Created</b></td>
      <td><code>onCreate()</code></td>
      <td>Activity được tạo lần đầu, khởi tạo UI và biến, nhưng chưa hiển thị với người dùng.</td>
    </tr>
    <tr>
      <td><b>Started</b></td>
      <td><code>onStart()</code></td>
      <td>Activity trở nên hiển thị với người dùng nhưng chưa có focus để tương tác.</td>
    </tr>
    <tr>
      <td><b>Resumed</b></td>
      <td><code>onResume()</code></td>
      <td>Activity ở foreground, hoạt động và sẵn sàng nhận input từ người dùng.</td>
    </tr>
    <tr>
      <td><b>Paused</b></td>
      <td><code>onPause()</code></td>
      <td>Activity mất focus nhưng vẫn hiển thị; nên giải phóng tài nguyên tạm thời, tránh tác vụ dài.</td>
    </tr>
    <tr>
      <td><b>Stopped</b></td>
      <td><code>onStop()</code></td>
      <td>Activity không còn hiển thị; nên giải phóng nhiều tài nguyên, dừng refresh UI và animations.</td>
    </tr>
    <tr>
      <td><b>Restarted</b></td>
      <td><code>onRestart()</code></td>
      <td>Được gọi khi Activity từ trạng thái Stopped quay lại, trước khi <code>onStart()</code> và <code>onResume()</code>.</td>
    </tr>
    <tr>
      <td><b>Destroyed</b></td>
      <td><code>onDestroy()</code></td>
      <td>Activity bị hủy (do người dùng tắt app, Activity kết thúc, hoặc thay đổi cấu hình). Dọn dẹp tài nguyên cuối cùng.</td>
    </tr>
  </tbody>
</table>

<h3>Lưu trạng thái</h3>
<p>Trong slide về <code>onDestroy()</code>, chúng ta đã nói đến các thay đổi cấu hình, chẳng hạn như việc xoay thiết bị từ chế độ ngang sang dọc, hoặc thay đổi từ chế độ một cửa sổ sang đa cửa sổ. Những thay đổi cấu hình này sẽ khiến một Activity bị hủy và tạo lại.</p>
<div class="th-note">Framework cho phép chúng ta lưu một lượng dữ liệu nhỏ trong một <code>Bundle</code> để tái tạo lại bố cục. Không nên lưu trữ dữ liệu lớn trong saved instance state bundles. Chỉ nên lưu một lượng dữ liệu tối thiểu, chẳng hạn như một ID hoặc văn bản trong các ô nhập liệu, để có thể khôi phục lại trạng thái UI đã hiển thị cho người dùng trước đó. <code>Bundle</code> này sẽ được truyền lại cho Activity như một tham số đầu vào của các phương thức callback như <code>onCreate()</code> để bạn có thể thiết lập lại UI.</div>
<p>Một số phương thức callback của Activity và Fragment cũng cung cấp tham số cho phép khởi tạo lại trạng thái UI bằng <code>Bundle</code>. Trong các bài học sau, chúng ta sẽ tìm hiểu thêm những cách khác để lưu trạng thái.</p>`
    },
    {
      heading: "7.2. Ghi log (Logging)",
      bodyHtml: `<p>Logging có thể là một cách hữu ích để hiểu rõ hơn về các chuyển trạng thái trong vòng đời của Activity và Fragment. Cửa sổ <b>Logcat</b> trong Android Studio hiển thị cả các thông báo hệ thống, cũng như các thông báo log mà bạn đã thêm vào ứng dụng.</p>
<p>Hãy cung cấp một chuỗi <code>String</code> tag duy nhất cho các thông điệp log của bạn để có thể tìm kiếm chúng dễ dàng hơn trong log. Quy ước phổ biến là sử dụng tên lớp đã kích hoạt thông điệp log làm log tag. Trong Logcat, bạn cũng có thể lọc thông điệp log dựa trên mức độ ưu tiên hoặc theo ứng dụng.</p>
<p>Nếu ứng dụng của bạn bị crash, stack trace sẽ hiển thị trong Logcat, và đây là công cụ rất hữu ích cho việc gỡ lỗi.</p>
<p>Bạn có thể gửi thông điệp tới Logcat với các mức độ ưu tiên khác nhau để chỉ ra tầm quan trọng của thông điệp, từ verbose (mức thấp nhất) đến error (mức cao nhất). Ghi log lỗi bằng <code>Log.e()</code>, và ghi log cảnh báo bằng <code>Log.w()</code>. Các log ở mức verbose, debug, và info thường được dùng cho mục đích thông tin.</p>
<div class="th-note">Không nên biên dịch các log verbose vào ứng dụng, trừ khi đang trong giai đoạn phát triển. Log debug được biên dịch nhưng sẽ bị loại bỏ khi chạy thực tế, trong khi log error, warning và info thì luôn được giữ lại.</div>
<table>
  <thead>
    <tr>
      <th>Priority level</th>
      <th>Log method</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Verbose</td>
      <td><code>Log.v()</code></td>
    </tr>
    <tr>
      <td>Debug</td>
      <td><code>Log.d()</code></td>
    </tr>
    <tr>
      <td>Info</td>
      <td><code>Log.i()</code></td>
    </tr>
    <tr>
      <td>Warning</td>
      <td><code>Log.w()</code></td>
    </tr>
    <tr>
      <td>Error</td>
      <td><code>Log.e()</code></td>
    </tr>
  </tbody>
</table>`
    },
    {
      heading: "7.3. Vòng đời Fragment",
      bodyHtml: `<p>Khi bạn tạo các fragment riêng và kế thừa từ lớp <code>Fragment</code>, sẽ có rất nhiều phương thức callback tương tự như trong lớp <code>Activity</code>. Tuy nhiên, cũng có một số callback mới mà bạn sẽ thấy ở slide tiếp theo.</p>
<p>Hình này minh họa một số callback mới của Fragment, chẳng hạn như <code>onAttach()</code>, <code>onCreateView()</code>, <code>onViewCreated()</code>, <code>onDestroyView()</code>, và <code>onDetach()</code>. Chúng ta sẽ tìm hiểu chi tiết hơn về các callback này trong những slide tiếp theo.</p>
<p><code>onAttach()</code> được gọi ngay trước phương thức <code>onCreate()</code> của một Fragment. <code>onAttach()</code> được gọi khi Fragment chưa có quyền truy cập vào layout của nó, vì vậy bạn sẽ không thường xuyên ghi đè phương thức này.</p>
<p>Phương thức <code>onCreateView()</code> được gọi để Fragment khởi tạo giao diện UI của nó. Phương thức này được gọi giữa <code>onCreate()</code> và <code>onViewCreated()</code>. Chúng ta nên chỉ thực hiện việc inflate layout trong phương thức này, và chuyển phần logic dùng để thay đổi View đã trả về sang <code>onViewCreated()</code>.</p>
<p>Hoàn tất việc thiết lập UI trong callback <code>onViewCreated()</code>, bởi vì tại thời điểm này chúng ta có thể chắc chắn rằng các view đã sẵn sàng.</p>
<p><code>onDestroyView()</code> được gọi khi View (trước đó đã được tạo ra từ <code>onCreateView()</code>) bị tách ra khỏi Fragment. <code>onDetach()</code> được gọi khi Fragment không còn gắn với Activity chứa nó nữa.</p>
<table>
  <thead>
    <tr>
      <th>State</th>
      <th>Callbacks</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Attached</b></td>
      <td><code>onAttach()</code></td>
      <td>Fragment gắn với Activity. Được gọi trước <code>onCreate()</code>, thường ít khi override.</td>
    </tr>
    <tr>
      <td><b>Created</b></td>
      <td><code>onCreate()</code></td>
      <td>Fragment được tạo lần đầu, khởi tạo dữ liệu nhưng chưa có UI.</td>
    </tr>
    <tr>
      <td><b>Create View</b></td>
      <td><code>onCreateView()</code></td>
      <td>Fragment khởi tạo UI view, thường chỉ inflate layout.</td>
    </tr>
    <tr>
      <td><b>View Created</b></td>
      <td><code>onViewCreated()</code></td>
      <td>Fragment đã có view, có thể thiết lập UI hoặc bind dữ liệu.</td>
    </tr>
    <tr>
      <td><b>Started/Resumed</b></td>
      <td><code>onStart()</code>, <code>onResume()</code></td>
      <td>Fragment hiển thị và sẵn sàng nhận tương tác từ người dùng.</td>
    </tr>
    <tr>
      <td><b>Destroy View</b></td>
      <td><code>onDestroyView()</code></td>
      <td>View bị gỡ khỏi Fragment, giải phóng tài nguyên liên quan đến view.</td>
    </tr>
    <tr>
      <td><b>Detached</b></td>
      <td><code>onDetach()</code></td>
      <td>Fragment không còn gắn với Activity. Đây là bước cuối trước khi Fragment bị huỷ.</td>
    </tr>
  </tbody>
</table>
<div class="th-def">
  <b>Lưu trạng thái Fragment khi thay đổi cấu hình:</b> Tương tự như trong Activity, bạn có thể giữ lại trạng thái UI của một Fragment khi có thay đổi cấu hình hoặc khi ứng dụng bị hệ điều hành tạm dừng/ngắt bằng cách sử dụng <code>onSaveInstanceState()</code> và đưa dữ liệu của bạn vào trong <code>Bundle</code>. Cùng một <code>Bundle</code> này sẽ được truyền lại thông qua các phương thức callback khi một instance mới của Fragment được tạo lại.
</div>
<p>Chỉ nên lưu một lượng dữ liệu tối thiểu trong <code>Bundle</code>. Các dữ liệu người dùng khác nên được lưu trữ bằng các giải pháp lưu trữ bền vững khác, chẳng hạn như cơ sở dữ liệu.</p>`
    },
    {
      heading: "7.4. Các thành phần nhận biết vòng đời (Lifecycle-aware components)",
      bodyHtml: `<p>Để điều chỉnh hành vi của chúng dựa trên vòng đời của Activity hoặc Fragment.</p>
<ul>
  <li>Sử dụng thư viện <code>androidx.lifecycle</code>.</li>
  <li><code>Lifecycle</code> theo dõi trạng thái vòng đời của một Activity hoặc Fragment.
    <ul>
      <li>Giữ trạng thái vòng đời hiện tại.</li>
      <li>Gửi (dispatch) các sự kiện vòng đời khi có thay đổi trạng thái.</li>
    </ul>
  </li>
</ul>
<p>Một lớp triển khai giao diện <code>LifecycleOwner</code> sẽ có một vòng đời (lifecycle) và cần triển khai phương thức <code>getLifecycle()</code>. Giao diện này trừu tượng hóa việc sở hữu một <code>Lifecycle</code> khỏi từng lớp cụ thể, chẳng hạn như <code>Fragment</code> và <code>AppCompatActivity</code>. Điều này cũng cho phép các lớp khác có thể triển khai giao diện <code>LifecycleOwner</code>.</p>
<p>Với bất kỳ lớp nào muốn lắng nghe các sự kiện vòng đời, hãy triển khai giao diện <code>LifecycleObserver</code>. Lưu ý rằng <code>LifecycleObserver</code> không có phương thức trừu tượng nào, mà thay vào đó sử dụng các phương thức được đánh dấu bằng annotation <code>@OnLifecycleEvent</code>, như trong ví dụ. Sau đó, đăng ký observer này với <code>Lifecycle</code> để nhận thông báo về các sự kiện vòng đời.</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>class MyObserver : LifecycleObserver {
    @OnLifecycleEvent(Lifecycle.Event.ON_RESUME)
    fun connectListener() {
        ...
    }
}</code></pre></div>
<p>Thêm observer vào vòng đời (lifecycle):</p>
<div class="code-block"><div class="code-head"><span>Kotlin</span></div><pre><code>myLifecycleOwner.getLifecycle().addObserver(MyObserver())</code></pre></div>
<p>Việc sử dụng các thành phần nhận biết vòng đời (lifecycle-aware components) sẽ giúp bạn viết code gọn gàng, có tổ chức hơn và dễ bảo trì hơn.</p>`
    },
    {
      heading: "7.5. Nhiệm vụ và ngăn xếp (Tasks & Back stack)",
      bodyHtml: `<p>Bây giờ khi chúng ta đã tìm hiểu nhiều hơn về vòng đời của Fragment và Activity, hãy xem việc điều hướng giữa các Activity hoặc Fragment ảnh hưởng như thế nào đến back stack của ứng dụng.</p>
<div class="th-def">
  Ôn lại kiến thức bạn đã học trong bài trước về task: một <b>task</b> là tập hợp các Activity mà người dùng tương tác khi thực hiện một công việc nào đó. Các Activity được sắp xếp trong một ngăn xếp — gọi là <b>back stack</b> — theo thứ tự chúng được mở ra. Nó được coi là một ngăn xếp vì có cấu trúc “last in, first out”: Activity vào sau cùng sẽ là Activity được loại bỏ đầu tiên.
</div>
<p>Khi người dùng mở một ứng dụng, task của ứng dụng đó sẽ xuất hiện ở foreground. Nếu chưa có task nào tồn tại cho ứng dụng (ví dụ ứng dụng chưa được sử dụng gần đây), thì một task mới sẽ được tạo và Activity “main” của ứng dụng sẽ mở ra như là root activity trong ngăn xếp. Hãy cùng xem một ví dụ.</p>
<p>Giả sử bạn mở ứng dụng email trên điện thoại, và nếu chưa có task nào cho ứng dụng này, một task mới sẽ được tạo. Activity chính của ứng dụng email (giả sử gọi là <code>EmailActivity</code>) sẽ được thêm vào back stack. Nó nằm trên đỉnh back stack, do đó nó đang hoạt động và bạn có thể tương tác với nó.</p>
<p>Sau đó, trong ứng dụng email, bạn quyết định viết một email mới. Việc này được thực hiện bằng cách mở một Activity thứ hai mà chúng ta gọi là <code>ComposeActivity</code>. Lúc này, Activity đầu tiên (<code>EmailActivity</code>) đã chuyển sang trạng thái Paused và Stopped theo vòng đời. Còn <code>ComposeActivity</code> thì đã được tạo (Created), khởi động (Started) và tiếp tục hoạt động (Resumed) vì bạn đang tương tác với nó. Bạn vẫn đang ở trong cùng một task, và <code>ComposeActivity</code> hiện đang nằm trên đỉnh của back stack.</p>
<p>Tiếp theo, bạn quyết định đính kèm một bức ảnh vào email này. Bạn nhấn vào menu "Attach File", và một Activity mới mở ra để duyệt các tệp trên thiết bị của bạn.</p>
<p>Bây giờ <code>AttachFileActivity</code> đã được mở. Lúc này <code>ComposeActivity</code> không còn hiển thị, nên Activity đó đã chuyển sang trạng thái Stopped. <code>AttachFileActivity</code> hiện đang hoạt động và nằm trên đỉnh của back stack.</p>
<p>Nhờ việc duy trì một ngăn xếp các Activity, nếu người dùng nhấn nút Back, họ có thể quay lại Activity trước đó. Trong <code>AttachFileActivity</code>, khi người dùng nhấn Back, thì <code>AttachFileActivity</code> sẽ bị popped khỏi stack (nghĩa là nó được loại bỏ khỏi ngăn xếp).</p>
<p>Vậy bây giờ Activity nào đang ở trên đỉnh của back stack? Đó chính là <code>ComposeActivity</code>. Do đó, <code>ComposeActivity</code> sẽ được Started và Resumed trở lại, và trở thành Activity mà người dùng đang tương tác.</p>
<p>Vậy nếu người dùng nhấn nút Back một lần nữa thì sao?</p>
<p>Khi <code>ComposeActivity</code> bị popped ra khỏi back stack, <code>EmailActivity</code> sẽ còn lại trên đỉnh và trở nên hiển thị cũng như hoạt động trở lại. Điều này cho thấy vì sao việc có một back stack các Activity lại hữu ích.</p>
<p>Bạn cũng có thể duy trì một back stack của các Fragment. Khi sử dụng thư viện Navigation, một back stack của các destination được giữ lại, nhờ vậy nút Back vẫn hoạt động đúng chức năng.</p>
<p>Hãy cùng xem điều này hoạt động như thế nào. Giả sử chúng ta có một ứng dụng đang chạy với một Activity duy nhất có navigation host. <code>FirstFragment</code> được gắn, khởi tạo và sẵn sàng để người dùng tương tác. Fragment này được thêm vào stack of destinations do ứng dụng quản lý.</p>
<p>Sau đó, người dùng nhấn một nút để điều hướng đến một destination mới là <code>SecondFragment</code>. Trong khi fragment mới này đang gọi <code>onCreate()</code>, <code>onCreateView()</code>, v.v., thì <code>FirstFragment</code> không còn hiển thị và chuyển sang trạng thái Paused rồi Stopped. Lúc này, <code>SecondFragment</code> nằm trên đỉnh của stack of destinations.</p>
<p>Trong nhiều trường hợp, hành vi mặc định của back stack là phù hợp: tức là, một lần nhấn nút Back sẽ đưa bạn lùi lại một bước. Tuy nhiên, trong một số tình huống, bạn có thể muốn quay lại một destination sớm hơn trong back stack.</p>
<p>Ví dụ, giả sử bạn có một ứng dụng quiz. Sau khi nhận kết quả và nhấn nút Back, bạn mong đợi điều gì sẽ xảy ra? Quay lại câu hỏi cuối cùng của bài quiz, hay quay lại <code>WelcomeFragment</code> ban đầu để làm lại quiz? Phần lớn người dùng sẽ muốn bắt đầu lại quiz từ đầu.</p>
<p>Trong trường hợp này, bạn có thể ghi đè hành vi mặc định để pop nhiều destination khỏi stack, quay trở lại <code>WelcomeFragment</code> chỉ với một lần nhấn nút Back.</p>`
    },
    {
      heading: "7.6. Tóm tắt",
      bodyHtml: `<p>Trong bài học 7, bạn đã học cách:</p>
<ul>
  <li>Hiểu cách một instance của Activity chuyển qua các trạng thái vòng đời khác nhau khi người dùng tương tác hoặc rời ứng dụng.</li>
  <li>Giữ lại trạng thái UI khi thay đổi cấu hình bằng <code>Bundle</code>.</li>
  <li>Các phương thức callback vòng đời của Fragment tương tự như Activity, nhưng có thêm một số phương thức khác.</li>
  <li>Sử dụng các thành phần nhận biết vòng đời (Lifecycle-aware components) để tổ chức code gọn gàng hơn.</li>
  <li>Sử dụng hành vi mặc định hoặc tuỳ chỉnh của back stack.</li>
  <li>Sử dụng logging để hỗ trợ debug và theo dõi trạng thái của ứng dụng.</li>
</ul>`
    }
  ],
  examTraps: [
    "Khi Activity từ trạng thái Stopped quay trở lại, callback được gọi theo thứ tự: onRestart() → onStart() → onResume() (không gọi lại onCreate()).",
    "Phân biệt onPause() và onStop(): ở onPause(), Activity mất focus nhưng VẪN còn hiển thị (tránh chạy tác vụ đồng bộ kéo dài vì thời gian rất ngắn); ở onStop(), Activity KHÔNG còn hiển thị.",
    "Trong Fragment, onCreateView() chỉ nên inflate layout; logic thiết lập UI và bind dữ liệu nên đặt trong onViewCreated() vì lúc này View chắc chắn đã sẵn sàng.",
    "Chỉ lưu lượng dữ liệu tối thiểu (như ID hoặc văn bản ô nhập liệu) trong Bundle của saved instance state — không lưu dữ liệu lớn.",
    "Mức độ log trong Logcat từ thấp đến cao: Log.v() (Verbose) &lt; Log.d() (Debug) &lt; Log.i() (Info) &lt; Log.w() (Warning) &lt; Log.e() (Error); log debug bị loại bỏ khi chạy thực tế, còn info/warning/error luôn được giữ lại.",
    "Back stack hoạt động theo cơ chế LIFO (last in, first out); với ứng dụng quiz hoặc luồng đặc biệt, có thể ghi đè hành vi mặc định để pop nhiều destination về màn hình ban đầu chỉ với một lần nhấn Back."
  ]
});
