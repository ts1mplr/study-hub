window.STUDY_HUB_IT4785_DATA = window.STUDY_HUB_IT4785_DATA || {};

(function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function randInt(a, b) {
    return a + Math.floor(Math.random() * (b - a + 1));
  }
  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  var DENSITIES = [
    { name: "ldpi", dpi: 120, scale: 0.75 },
    { name: "mdpi", dpi: 160, scale: 1.0 },
    { name: "hdpi", dpi: 240, scale: 1.5 },
    { name: "xhdpi", dpi: 320, scale: 2.0 },
    { name: "xxhdpi", dpi: 480, scale: 3.0 },
    { name: "xxxhdpi", dpi: 640, scale: 4.0 }
  ];

  window.STUDY_HUB_IT4785_DATA.generators = [
    // 1. dp -> px conversion
    {
      id: "it4785_gen_01",
      chapter: 3,
      topic: "Quy đổi mật độ màn hình dp → px",
      generate: function () {
        var d = pick(DENSITIES);
        var dp = randInt(3, 40) * 4;
        var px = Math.round(dp * d.scale * 100) / 100;
        return {
          id: "it4785_gen_01",
          chapter: 3,
          topic: "Quy đổi mật độ màn hình dp → px",
          source: "Thực hành động · Tài nguyên Android",
          type: "gen",
          inputType: "sa",
          q: "Một nút bấm (Button) có chiều rộng <b>" + dp + " dp</b>. Khi hiển thị trên thiết bị có mật độ màn hình <b>" + d.name + " (" + d.dpi + " dpi)</b>, chiều rộng thực tế theo pixel (px) là bao nhiêu?",
          ans: px,
          tol: 0.005,
          unit: "px",
          disp: px + " px",
          hint: "Dùng công thức: px = dp × (dpi ÷ 160).",
          exp: "Hệ số tỷ lệ của <code>" + d.name + "</code> là <code>" + d.dpi + " ÷ 160 = " + d.scale + "</code>.<br>Do đó: <b>" + dp + " × " + d.scale + " = " + px + " px</b>."
        };
      }
    },

    // 2. Drawable resource size scaling between density buckets
    {
      id: "it4785_gen_02",
      chapter: 3,
      topic: "Kích thước ảnh theo thư mục drawable",
      generate: function () {
        var src = pick(DENSITIES.slice(1, 5)); // mdpi..xxhdpi
        var dstChoices = DENSITIES.slice(1).filter(function (x) { return x.dpi !== src.dpi; });
        var dst = pick(dstChoices);
        var baseDp = pick([24, 32, 48, 64, 72, 96]);
        var srcPx = Math.round(baseDp * src.scale);
        var dstPx = Math.round(baseDp * dst.scale);
        return {
          id: "it4785_gen_02",
          chapter: 3,
          topic: "Kích thước ảnh theo thư mục drawable",
          source: "Thực hành động · Mật độ ảnh (drawable-*)",
          type: "gen",
          inputType: "sa",
          q: "Một biểu tượng vuông đặt trong thư mục <code>drawable-" + src.name + "</code> có kích thước <b>" + srcPx + "×" + srcPx + " px</b>. Để giữ nguyên kích thước vật lý trên màn hình, biểu tượng tương ứng trong <code>drawable-" + dst.name + "</code> cần có cạnh bao nhiêu pixel?",
          ans: dstPx,
          tol: 0.005,
          unit: "px",
          disp: dstPx + " px",
          hint: "Quy về kích thước gốc ở mdpi (160 dpi): base = srcPx ÷ (srcDpi/160), rồi nhân hệ số của " + dst.name + ".",
          exp: "Kích thước chuẩn ở <code>mdpi</code> (1×): <b>" + srcPx + " ÷ " + src.scale + " = " + baseDp + " dp</b>.<br>Kích thước ở <code>drawable-" + dst.name + "</code> (" + dst.scale + "×): <b>" + baseDp + " × " + dst.scale + " = " + dstPx + " px</b>."
        };
      }
    },

    // 3. Kotlin Null Safety (?. and ?:)
    {
      id: "it4785_gen_03",
      chapter: 1,
      topic: "Kotlin Null Safety (?. và ?:)",
      generate: function () {
        var words = ["Kotlin", "Android", "Compose", "Activity", "Room", "Gradle", "HUST", "Intent"];
        var isNull = Math.random() < 0.45;
        var w = pick(words);
        var fallback = randInt(2, 12);
        var valLiteral = isNull ? "null" : "\"" + w + "\"";
        var ans = isNull ? fallback : w.length;
        return {
          id: "it4785_gen_03",
          chapter: 1,
          topic: "Kotlin Null Safety (?. và ?:)",
          source: "Thực hành động · Kotlin Cơ bản",
          type: "gen",
          inputType: "sa",
          q: "Đoạn mã Kotlin sau in ra màn hình số nguyên nào?",
          visual: {
            kind: "code",
            lang: "kotlin",
            title: "NullSafety.kt",
            code: "val title: String? = " + valLiteral + "\nval result = title?.length ?: " + fallback + "\nprintln(result)"
          },
          ans: ans,
          tol: 0.001,
          unit: "",
          disp: String(ans),
          hint: "Toán tử ?. trả về null nếu vế trái null; toán tử Elvis ?: lấy vế phải khi vế trái null.",
          exp: isNull
            ? "Vì <code>title</code> là <code>null</code>, biểu thức <code>title?.length</code> trả về <code>null</code>. Toán tử Elvis <code>?:</code> chọn giá trị dự phòng <b>" + fallback + "</b>."
            : "Vì <code>title</code> là chuỗi <code>\"" + w + "\"</code> (khác null, có " + w.length + " ký tự), <code>title?.length</code> trả về <b>" + w.length + "</b>."
        };
      }
    },

    // 4. Kotlin for range with step
    {
      id: "it4785_gen_04",
      chapter: 1,
      topic: "Vòng lặp for (a..b step s) trong Kotlin",
      generate: function () {
        var start = randInt(1, 5);
        var step = randInt(2, 4);
        var count = randInt(3, 5);
        var extra = randInt(0, step - 1);
        var end = start + (count - 1) * step + extra;
        var nums = [];
        var sum = 0;
        for (var i = start; i <= end; i += step) {
          nums.push(i);
          sum += i;
        }
        return {
          id: "it4785_gen_04",
          chapter: 1,
          topic: "Vòng lặp for (a..b step s) trong Kotlin",
          source: "Thực hành động · Vòng lặp Kotlin",
          type: "gen",
          inputType: "sa",
          q: "Đoạn mã Kotlin sau in ra giá trị biến <code>sum</code> bằng bao nhiêu?",
          visual: {
            kind: "code",
            lang: "kotlin",
            title: "RangeLoop.kt",
            code: "var sum = 0\nfor (i in " + start + ".." + end + " step " + step + ") {\n    sum += i\n}\nprintln(sum)"
          },
          ans: sum,
          tol: 0.001,
          unit: "",
          disp: String(sum),
          hint: "Toán tử .. bao gồm cả đầu mút cuối (" + end + ") nếu bước nhảy chạm đến nó.",
          exp: "Dãy giá trị của <code>i</code> là: <b>" + nums.join(" + ") + " = " + sum + "</b>."
        };
      }
    },

    // 5. Kotlin Lambda & Collection filter / map / sum
    {
      id: "it4785_gen_05",
      chapter: 2,
      topic: "Kotlin Lambda: filter, map & sum",
      generate: function () {
        var nums = [];
        var pool = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        pool = shuffle(pool).slice(0, 6).sort(function (a, b) { return a - b; });
        var threshold = randInt(3, 6);
        var mult = pick([2, 3]);
        var filtered = pool.filter(function (x) { return x > threshold; });
        var mapped = filtered.map(function (x) { return x * mult; });
        var ans = mapped.reduce(function (a, b) { return a + b; }, 0);
        return {
          id: "it4785_gen_05",
          chapter: 2,
          topic: "Kotlin Lambda: filter, map & sum",
          source: "Thực hành động · Hàm bậc cao & Bộ lọc",
          type: "gen",
          inputType: "sa",
          q: "Đoạn mã Kotlin sau in ra kết quả nào?",
          visual: {
            kind: "code",
            lang: "kotlin",
            title: "LambdaFilter.kt",
            code: "val nums = listOf(" + pool.join(", ") + ")\nval out = nums.filter { it > " + threshold + " }.map { it * " + mult + " }.sum()\nprintln(out)"
          },
          ans: ans,
          tol: 0.001,
          unit: "",
          disp: String(ans),
          hint: "Thực hiện lần lượt: lọc các phần tử lớn hơn " + threshold + ", nhân mỗi phần tử với " + mult + ", rồi cộng tổng.",
          exp: "Sau <code>filter { it &gt; " + threshold + " }</code>: <code>[" + filtered.join(", ") + "]</code>.<br>Sau <code>map { it * " + mult + " }</code>: <code>[" + mapped.join(", ") + "]</code>.<br>Tổng <code>.sum()</code> = <b>" + ans + "</b>."
        };
      }
    },

    // 6. Kotlin when expression with ranges
    {
      id: "it4785_gen_06",
      chapter: 2,
      topic: "Biểu thức when với khoảng (in a..b)",
      generate: function () {
        var score = randInt(35, 98);
        var label = score >= 85 ? "A" : score >= 70 ? "B" : score >= 55 ? "C" : "D";
        var opts = ["\"A\"", "\"B\"", "\"C\"", "\"D\""];
        var ansIdx = ["A", "B", "C", "D"].indexOf(label);
        return {
          id: "it4785_gen_06",
          chapter: 2,
          topic: "Biểu thức when với khoảng (in a..b)",
          source: "Thực hành động · Điều kiện Kotlin",
          type: "gen",
          inputType: "mc",
          q: "Giá trị của biến <code>grade</code> được in ra là gì?",
          visual: {
            kind: "code",
            lang: "kotlin",
            title: "WhenRange.kt",
            code: "val score = " + score + "\nval grade = when (score) {\n    in 85..100 -> \"A\"\n    in 70..84  -> \"B\"\n    in 55..69  -> \"C\"\n    else       -> \"D\"\n}\nprintln(grade)"
          },
          opts: opts,
          ans: ansIdx,
          hint: "Kotlin kiểm tra các nhánh when theo thứ tự từ trên xuống; in a..b bao gồm cả a và b.",
          exp: "Với <code>score = " + score + "</code>, điều kiện khớp là nhánh trả về <b>\"" + label + "\"</b>."
        };
      }
    },

    // 7. Activity Lifecycle Callback Sequence
    {
      id: "it4785_gen_07",
      chapter: 7,
      topic: "Chuỗi Callback Vòng đời Activity",
      generate: function () {
        var cases = [
          {
            prompt: "Người dùng vừa nhấn biểu tượng ứng dụng để mở MainActivity lần đầu tiên.",
            correct: "onCreate() → onStart() → onResume()",
            wrong: [
              "onStart() → onCreate() → onResume()",
              "onCreate() → onResume() → onStart()",
              "onRestart() → onStart() → onResume()"
            ],
            hl: ["onCreate", "onStart", "onResume"],
            exp: "Khi khởi tạo mới Activity, Android gọi tuần tự: <code>onCreate() → onStart() → onResume()</code>."
          },
          {
            prompt: "Một hộp thoại (AlertDialog / Activity bán trong suốt) hiện lên che MỘT PHẦN Activity hiện tại (vẫn nhìn thấy Activity nền).",
            correct: "onPause()",
            wrong: [
              "onPause() → onStop()",
              "onStop() → onDestroy()",
              "onPause() → onSaveInstanceState() → onDestroy()"
            ],
            hl: ["onPause"],
            exp: "Vì Activity vẫn còn nhìn thấy một phần nên hệ thống chỉ gọi <code>onPause()</code>, KHÔNG gọi <code>onStop()</code>."
          },
          {
            prompt: "Người dùng nhấn nút Home để đưa ứng dụng ra nền (không hủy Activity).",
            correct: "onPause() → onStop()",
            wrong: [
              "onPause() → onDestroy()",
              "onStop() → onPause()",
              "onPause() → onRestart()"
            ],
            hl: ["onPause", "onStop"],
            exp: "Khi Activity bị che kín hoàn toàn (nhấn Home), Android gọi <code>onPause() → onStop()</code>."
          },
          {
            prompt: "Người dùng mở lại ứng dụng từ màn hình Home khi tiến trình Activity chưa bị hệ thống thu hồi.",
            correct: "onRestart() → onStart() → onResume()",
            wrong: [
              "onCreate() → onStart() → onResume()",
              "onResume() → onStart()",
              "onStart() → onRestart() → onResume()"
            ],
            hl: ["onRestart", "onStart", "onResume"],
            exp: "Từ trạng thái Stopped quay lại, Android gọi <code>onRestart() → onStart() → onResume()</code> (không gọi lại <code>onCreate()</code>)."
          },
          {
            prompt: "Người dùng xoay ngang điện thoại khi đang dùng Activity (Configuration Change mặc định).",
            correct: "onPause() → onStop() → onDestroy() → onCreate() → onStart() → onResume()",
            wrong: [
              "onPause() → onResume()",
              "onStop() → onRestart() → onStart() → onResume()",
              "onPause() → onStart() → onResume()"
            ],
            hl: ["onDestroy", "onCreate"],
            exp: "Xoay màn hình là Configuration Change: Activity bị hủy hoàn toàn và tạo lại, nên gọi cả <code>onDestroy()</code> lẫn <code>onCreate()</code>."
          }
        ];
        var c = pick(cases);
        var opts = shuffle([c.correct].concat(c.wrong));
        var ansIdx = opts.indexOf(c.correct);
        return {
          id: "it4785_gen_07",
          chapter: 7,
          topic: "Chuỗi Callback Vòng đời Activity",
          source: "Thực hành động · Activity Lifecycle",
          type: "gen",
          inputType: "mc",
          q: "<b>Tình huống:</b> " + c.prompt + "<br>Chuỗi phương thức callback nào được hệ thống gọi đúng thứ tự?",
          visual: {
            kind: "lifecycle",
            highlight: c.hl,
            caption: "Sơ đồ tham chiếu vòng đời Activity"
          },
          opts: opts,
          ans: ansIdx,
          hint: "Phân biệt rõ: mất focus (onPause), bị che khuất hoàn toàn (onStop), hủy hẳn (onDestroy).",
          exp: c.exp
        };
      }
    },

    // 8. UI Thread Frame Budget
    {
      id: "it4785_gen_08",
      chapter: 9,
      topic: "Ngân sách khung hình UI Thread (Frame Budget)",
      generate: function () {
        var hz = pick([60, 90, 120, 144]);
        var budget = Math.round((1000 / hz) * 100) / 100;
        return {
          id: "it4785_gen_08",
          chapter: 9,
          topic: "Ngân sách khung hình UI Thread (Frame Budget)",
          source: "Thực hành động · Đa luồng & Hiệu năng",
          type: "gen",
          inputType: "sa",
          q: "Để giao diện Android mượt mà không bị rớt khung hình (dropped frame) trên màn hình tần số quét <b>" + hz + " Hz</b> (" + hz + " fps), Main Thread (UI Thread) cần hoàn tất vẽ mỗi khung hình trong tối đa khoảng bao nhiêu mili-giây (ms)? (Làm tròn 2 chữ số thập phân)",
          ans: budget,
          tol: 0.02,
          unit: "ms",
          disp: budget + " ms",
          hint: "Lấy 1000 ms chia cho số khung hình mỗi giây (fps).",
          exp: "Thời gian cho mỗi khung hình ở " + hz + " fps là: <b>1000 ÷ " + hz + " ≈ " + budget + " ms</b>. Mọi tác vụ mạng/CSDL/tính toán nặng vượt quá ngưỡng này phải chuyển sang luồng nền (Coroutines <code>Dispatchers.IO</code> / <code>Dispatchers.Default</code>)."
        };
      }
    }
  ];
})();
