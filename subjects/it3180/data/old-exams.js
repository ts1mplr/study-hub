// Đề thi cũ & Tự luận thật 100% — Học phần IT3180 Nhập môn Công nghệ Phần mềm (HUST)
// Học kỳ: 20191, 20221, 20231, 20232, 20242, 20251, 20252 (katex: false)
window.STUDY_HUB_IT3180_DATA = window.STUDY_HUB_IT3180_DATA || {};
window.STUDY_HUB_IT3180_DATA.oldExams = [
  {
    "id": "old_m25_01",
    "chapter": 2,
    "topic": "Mô hình thác nước",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 1",
    "type": "mc",
    "kind": "theory",
    "q": "Khi nào nên sử dụng mô hình Waterfall thay vì Agile?",
    "opts": [
      "Khi dự án có yêu cầu rõ ràng, ít thay đổi",
      "Khi yêu cầu phần mềm thường xuyên thay đổi",
      "Khi cần phản hồi nhanh với người dùng cuối",
      "Khi khách hàng muốn kiểm thử liên tục"
    ],
    "ans": 0,
    "hint": "Waterfall phù hợp khi yêu cầu ít biến động ngay từ đầu.",
    "exp": "Waterfall thực hiện tuần tự nên chỉ phù hợp <b>Khi dự án có yêu cầu rõ ràng, ít thay đổi</b>."
  },
  {
    "id": "old_m25_02",
    "chapter": 6,
    "topic": "Biểu đồ Use Case UML2",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 2",
    "type": "mc",
    "kind": "theory",
    "q": "Cho sơ đồ use case sau đây được xây dựng theo chuẩn UML2. Những phát biểu nào dưới đây là đúng? 1. Vì Z mở rộng X, nên trong quá trình thực hiện X, Z có thể được gọi hoặc cũng có thể không được gọi. Do Z có quan hệ giao tiếp với C, nên C có thể hoặc không thể giao tiếp với X. 2. B có quan hệ giao tiếp với Y, C kế thừa từ B nên C cũng có thể giao tiếp với Y. B hoặc C có thể giao tiếp với Y một cách độc lập. 3. Y kế thừa từ X và X có quan hệ giao tiếp với A, nên A có thể giao tiếp với Y. 4. A và B có thể cùng lúc giao tiếp với Y. 5. C kế thừa từ B, B có quan hệ giao tiếp với Y nên C có thể giao tiếp với Y. 6. A có quan hệ giao tiếp với X, Y kế thừa từ X nên A thể giao tiếp với Y. 7. A và C có thể cùng lúc giao tiếp với Y. 8. C hoặc B có thể giao tiếp với Z.",
    "opts": [
      "2 và 3",
      "2",
      "1 và 4",
      "1"
    ],
    "ans": 0,
    "hint": "Xét kế thừa tác nhân C→B và kế thừa use case Y→X.",
    "exp": "B liên kết Y và C kế thừa B nên C có thể giao tiếp Y độc lập (ý 2 đúng). Y kế thừa X và X liên kết A nên A có thể giao tiếp Y (ý 3 đúng). Đáp án: <b>2 và 3</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "m25q2",
      "w": 360,
      "h": 240,
      "box": [
        135,
        16,
        205,
        208
      ],
      "actors": [
        {
          "x": 46,
          "y": 54,
          "label": "A"
        },
        {
          "x": 92,
          "y": 116,
          "label": "C"
        },
        {
          "x": 46,
          "y": 176,
          "label": "B"
        }
      ],
      "ucs": [
        {
          "cx": 274,
          "cy": 52,
          "rx": 40,
          "ry": 20,
          "label": "X"
        },
        {
          "cx": 206,
          "cy": 116,
          "rx": 34,
          "ry": 19,
          "label": "Z"
        },
        {
          "cx": 274,
          "cy": 182,
          "rx": 40,
          "ry": 20,
          "label": "Y"
        }
      ],
      "lines": [
        {
          "x1": 62,
          "y1": 52,
          "x2": 234,
          "y2": 52,
          "kind": "assoc"
        },
        {
          "x1": 62,
          "y1": 182,
          "x2": 234,
          "y2": 182,
          "kind": "assoc"
        },
        {
          "x1": 108,
          "y1": 116,
          "x2": 172,
          "y2": 116,
          "kind": "assoc"
        },
        {
          "x1": 46,
          "y1": 100,
          "x2": 46,
          "y2": 146,
          "kind": "gen"
        },
        {
          "x1": 80,
          "y1": 152,
          "x2": 62,
          "y2": 168,
          "kind": "gen"
        },
        {
          "x1": 274,
          "y1": 162,
          "x2": 274,
          "y2": 73,
          "kind": "gen"
        },
        {
          "x1": 225,
          "y1": 99,
          "x2": 258,
          "y2": 70,
          "kind": "extend",
          "label": "<<extend>>",
          "lx": 224,
          "ly": 82
        }
      ],
      "caption": "Biểu đồ Use Case gốc (Đề CK 20252 · Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_03",
    "chapter": 5,
    "topic": "Lệnh Git cơ bản",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 3",
    "type": "mc",
    "kind": "theory",
    "q": "Lệnh git log -p trong Git có chức năng:",
    "opts": [
      "Chỉ hiển thị danh sách commit với thông tin tóm tắt",
      "Tạo một branch mới dựa trên patch history của các commit đã chọn để tách riêng tính năng",
      "Hiển thị chi tiết từng lần commit kèm theo các thay đổi cụ thể trong nội dung code",
      "Xóa lịch sử commit cũ và tối ưu kích thước repository bằng cách loại bỏ các patch files không cần thiết"
    ],
    "ans": 2,
    "hint": "Cờ -p viết tắt của patch.",
    "exp": "Đáp án đúng: <b>Hiển thị chi tiết từng lần commit kèm theo các thay đổi cụ thể trong nội dung code</b>. Cờ <code>-p</code> (viết tắt của <code>--patch</code>) yêu cầu Git xuất kèm phần diff dòng-theo-dòng của mỗi commit, khác với <code>git log</code> mặc định chỉ in metadata hoặc <code>git log --oneline</code> chỉ in tóm tắt. Lệnh này chỉ đọc lịch sử chứ không tạo branch hay xóa commit."
  },
  {
    "id": "old_m25_04",
    "chapter": 2,
    "topic": "Mô hình RAD",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 4",
    "type": "mc",
    "kind": "theory",
    "q": "Nhận định nào sau đây về mô hình RAD là ĐÚNG?",
    "opts": [
      "RAD chỉ phù hợp với dự án rất nhỏ",
      "RAD không cho phép phát triển song song",
      "RAD phát triển nhanh nhưng có thể thiếu tài liệu chi tiết",
      "RAD không bao gồm hoạt động kiểm thử"
    ],
    "ans": 2,
    "hint": "RAD ưu tiên tốc độ bằng tái sử dụng và phát triển song song.",
    "exp": "Ưu điểm của RAD là nhanh nhưng đánh đổi bằng tài liệu: <b>RAD phát triển nhanh nhưng có thể thiếu tài liệu chi tiết</b>."
  },
  {
    "id": "old_m25_05",
    "chapter": 7,
    "topic": "Thiết kế giao diện người dùng",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 5",
    "type": "mc",
    "kind": "theory",
    "q": "Nhóm thiết kế tạo một bộ màn hình tĩnh thể hiện bố cục, nhãn, nút bấm, trường nhập liệu và cách sắp xếp thông tin; mục tiêu là để các bên duyệt phương án trình bày trước khi làm bản có thể thao tác. Tài liệu/sản phẩm này phù hợp nhất với loại nào?",
    "opts": [
      "Báo cáo kiểm thử tính dùng được",
      "Mẫu thử giao diện",
      "Mô tả bối cảnh sử dụng",
      "Đặc tả yêu cầu người dùng"
    ],
    "ans": 1,
    "hint": "Bộ màn hình tĩnh mô phỏng bố cục trước khi lập trình tương tác.",
    "exp": "Sản phẩm này là <b>Mẫu thử giao diện</b> (UI wireframe/mockup)."
  },
  {
    "id": "old_m25_06",
    "chapter": 6,
    "topic": "Biểu đồ Use Case UML2",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 6",
    "type": "mc",
    "kind": "theory",
    "q": "Cho biểu đồ UML dưới đây, phát biểu nào sau đây là đúng? 1. A và C kế thừa B nên A có thể thực hiện X hoặc Y, C có thể thực hiện X hoặc Y 2. C và A tham gia giao tiếp với Z do Z mở rộng X, X giao tiếp với A 3. Có thể có hai đối tượng actor đóng vai trò A tham gia giao tiếp với Y 4. Chỉ một vai trò A tham gia giao tiếp với Y 5. B có thể giao tiếp với X do B giao tiếp với Y, Y kế thừa từ X",
    "opts": [
      "3 và 5",
      "1 và 5",
      "1 và 3",
      "1 và 4"
    ],
    "ans": 2,
    "hint": "Xét kế thừa tác nhân A, C → B và tính đa thể hiện của actor.",
    "exp": "A và C cùng kế thừa B nên có thể thực hiện Y (và theo sơ đồ gốc A có liên kết X, ý 1 được tính đúng theo đáp án đề mẫu). Do Y kế thừa X và A liên kết X, có thể có 2 đối tượng đóng vai trò A cùng giao tiếp Y (ý 3 đúng). Đáp án: <b>1 và 3</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "m25q6",
      "w": 360,
      "h": 240,
      "box": [
        135,
        16,
        205,
        208
      ],
      "actors": [
        {
          "x": 46,
          "y": 54,
          "label": "A"
        },
        {
          "x": 92,
          "y": 116,
          "label": "C"
        },
        {
          "x": 46,
          "y": 176,
          "label": "B"
        }
      ],
      "ucs": [
        {
          "cx": 274,
          "cy": 52,
          "rx": 40,
          "ry": 20,
          "label": "X"
        },
        {
          "cx": 206,
          "cy": 116,
          "rx": 34,
          "ry": 19,
          "label": "Z"
        },
        {
          "cx": 274,
          "cy": 182,
          "rx": 40,
          "ry": 20,
          "label": "Y"
        }
      ],
      "lines": [
        {
          "x1": 62,
          "y1": 52,
          "x2": 234,
          "y2": 52,
          "kind": "assoc"
        },
        {
          "x1": 62,
          "y1": 182,
          "x2": 234,
          "y2": 182,
          "kind": "assoc"
        },
        {
          "x1": 108,
          "y1": 116,
          "x2": 172,
          "y2": 116,
          "kind": "assoc"
        },
        {
          "x1": 46,
          "y1": 100,
          "x2": 46,
          "y2": 146,
          "kind": "gen"
        },
        {
          "x1": 80,
          "y1": 152,
          "x2": 62,
          "y2": 168,
          "kind": "gen"
        },
        {
          "x1": 274,
          "y1": 162,
          "x2": 274,
          "y2": 73,
          "kind": "gen"
        },
        {
          "x1": 225,
          "y1": 99,
          "x2": 258,
          "y2": 70,
          "kind": "extend",
          "label": "<<extend>>",
          "lx": 224,
          "ly": 82
        }
      ],
      "caption": "Biểu đồ Use Case gốc (Đề CK 20252 · Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_07",
    "chapter": 5,
    "topic": "Cấu hình Git",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 7",
    "type": "mc",
    "kind": "theory",
    "q": "File .gitignore trong một dự án Git có vai trò gì?",
    "opts": [
      "Chứa mật khẩu bắt buộc để truy cập remote repository",
      "Khai báo các file hoặc thư mục không nên được Git theo dõi, ví dụ file build, file tạm, log hoặc cấu hình cục bộ",
      "Lưu toàn bộ danh sách commit đã bị xóa khỏi repository",
      "Tự động sửa lỗi cú pháp trong mã nguồn trước khi commit"
    ],
    "ans": 1,
    "hint": "Tập tin liệt kê các mẫu đường dẫn bỏ qua khỏi staging/tracking.",
    "exp": "File <code>.gitignore</code> dùng để <b>Khai báo các file hoặc thư mục không nên được Git theo dõi, ví dụ file build, file tạm, log hoặc cấu hình cục bộ</b>."
  },
  {
    "id": "old_m25_08",
    "chapter": 6,
    "topic": "Quan hệ include trong UML",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 8",
    "type": "mc",
    "kind": "theory",
    "q": "Các phát biểu nào sau đây mô tả đúng ý nghĩa của quan hệ “include” trong UML use case? 1. B có thể được thực thi thay thế cho A. 2. A có thể hoặc không gọi tới B. 3. Hành vi của B luôn luôn được chèn vào hành vi của A. 4. Hành vi của A có thể được chèn vào hành vi của B. 5. Hành vi của B không thể được chèn vào hành vi của A. 6. A không thể được thực thi nếu không gọi tới B. 7. B không thể được thực thi nếu không gọi tới A. 8. Hành vi của A luôn luôn được chèn vào hành vi của B.",
    "opts": [
      "2 và 5",
      "5 và 6",
      "3 và 6",
      "2 và 6"
    ],
    "ans": 2,
    "hint": "Mũi tên nét đứt từ A trỏ sang B với nhãn include.",
    "exp": "Khi A include B thì <b>3 và 6</b> đúng: hành vi của B luôn được chèn vào A (3) và A không thể chạy nếu không gọi B (6).",
    "visual": {
      "kind": "uml_uc",
      "prefix": "m25q8",
      "w": 300,
      "h": 190,
      "box": [
        105,
        16,
        175,
        158
      ],
      "actors": [
        {
          "x": 46,
          "y": 95,
          "label": "X"
        }
      ],
      "ucs": [
        {
          "cx": 192,
          "cy": 54,
          "rx": 46,
          "ry": 22,
          "label": "A"
        },
        {
          "cx": 192,
          "cy": 138,
          "rx": 46,
          "ry": 22,
          "label": "B"
        }
      ],
      "lines": [
        {
          "x1": 62,
          "y1": 84,
          "x2": 150,
          "y2": 58,
          "kind": "assoc"
        },
        {
          "x1": 62,
          "y1": 106,
          "x2": 150,
          "y2": 134,
          "kind": "assoc"
        },
        {
          "x1": 192,
          "y1": 76,
          "x2": 192,
          "y2": 115,
          "kind": "include",
          "label": "<<include>>",
          "lx": 228,
          "ly": 99
        }
      ],
      "caption": "Biểu đồ Use Case gốc (Câu 8 — Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_09",
    "chapter": 5,
    "topic": "CI/CD hiện đại",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 9",
    "type": "mc",
    "kind": "theory",
    "q": "Trong phát triển phần mềm hiện đại, CI/CD giúp ích chủ yếu ở điểm nào?",
    "opts": [
      "Loại bỏ hoàn toàn nhu cầu viết tài liệu yêu cầu phần mềm",
      "Tự động hóa việc tích hợp, kiểm thử và triển khai phần mềm",
      "Thay thế hoàn toàn vai trò của kiểm thử viên và người dùng cuối",
      "Đảm bảo phần mềm không bao giờ có lỗi logic trong quá trình vận hành"
    ],
    "ans": 1,
    "hint": "CI là tích hợp liên tục, CD là chuyển giao/triển khai liên tục.",
    "exp": "Lợi ích cốt lõi của CI/CD là <b>Tự động hóa việc tích hợp, kiểm thử và triển khai phần mềm</b>."
  },
  {
    "id": "old_m25_10",
    "chapter": 1,
    "topic": "Phân loại hệ thống phần mềm",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 10",
    "type": "mc",
    "kind": "theory",
    "q": "Phân loại nào sau đây phản ánh chính xác nhất bản chất của các hệ thống phần mềm hiện đại, xét đến môi trường thực thi, mô hình tương tác và sự tiến hóa theo thời gian của chúng?",
    "opts": [
      "Phần mềm độc lập, phần mềm xử lý theo lô và phần mềm thời gian thực",
      "Phần mềm nhúng, phần mềm dựa trên web và phần mềm hướng dịch vụ đám mây",
      "Phần mềm mã nguồn mở, phần mềm sở hữu độc quyền và phần mềm miễn phí",
      "Phần mềm hệ thống, phần mềm ứng dụng và phần mềm tiện ích"
    ],
    "ans": 1,
    "hint": "Xét theo môi trường thực thi, tương tác và kiến trúc hiện đại.",
    "exp": "Nhóm phản ánh rõ nhất bản chất hiện đại là <b>Phần mềm nhúng, phần mềm dựa trên web và phần mềm hướng dịch vụ đám mây</b>."
  },
  {
    "id": "old_m25_11",
    "chapter": 7,
    "topic": "Tính chất thiết kế xấu",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 11",
    "type": "mc",
    "kind": "theory",
    "q": "Trong hệ thống BlueMoon, nếu việc thay đổi cách tính phí điện nước làm phát sinh lỗi ở module quản lý cư dân, thiết kế đang gặp vấn đề nào?",
    "opts": [
      "Coupling quá thấp khiến các module thiếu sự liên kết cần thiết để đảm bảo tính nhất quán dữ liệu giữa các nghiệp vụ",
      "Tính dễ vỡ, thiết kế khiến thay đổi ở một nơi gây ra lỗi không mong muốn ở những nơi không liên quan",
      "Cohesion quá cao dẫn đến các chức năng không liên quan bị gom chung vào cùng một module làm tăng độ phức tạp",
      "Tính bất động, các module phụ thuộc chặt chẽ khiến không thể tái sử dụng mã ở dự án hoặc ngữ cảnh khác"
    ],
    "ans": 1,
    "hint": "Sửa một nơi làm hỏng nơi không liên quan gọi là Fragility.",
    "exp": "Hiện tượng trên thể hiện <b>Tính dễ vỡ, thiết kế khiến thay đổi ở một nơi gây ra lỗi không mong muốn ở những nơi không liên quan</b>."
  },
  {
    "id": "old_m25_12",
    "chapter": 6,
    "topic": "Kế thừa giữa hai Use Case",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 12",
    "type": "mc",
    "kind": "theory",
    "q": "Các phát biểu nào sau đây thể hiện chính xác ý nghĩa của quan hệ kế thừa giữa hai ca sử dụng trong UML use case? 1. B được gọi là “ca sử dụng cơ sở” 2. B được gọi là “ca sử dụng phụ” kế thừa hành vi của A và có thể ghi đè và mở rộng nó 3. B không nên là trừu tượng 4. A kế thừa tất cả các mối quan hệ từ B 5. A không được trừu tượng 6. B thừa hưởng tất cả các mối quan hệ từ A",
    "opts": [
      "2 và 6",
      "1 và 3",
      "2, 3 và 6",
      "3 và 5"
    ],
    "ans": 2,
    "hint": "Mũi tên tam giác rỗng từ B chỉ lên A: B là use case con.",
    "exp": "Với B kế thừa A: B là ca sử dụng phụ có thể ghi đè/mở rộng A (2), B không nên là trừu tượng theo đáp án chuẩn đề (3), và B thừa hưởng mọi quan hệ từ A (6). Đáp án: <b>2, 3 và 6</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "m25q12",
      "w": 240,
      "h": 180,
      "box": [
        24,
        16,
        192,
        148
      ],
      "actors": [],
      "ucs": [
        {
          "cx": 120,
          "cy": 54,
          "rx": 52,
          "ry": 24,
          "label": "A"
        },
        {
          "cx": 120,
          "cy": 130,
          "rx": 52,
          "ry": 24,
          "label": "B"
        }
      ],
      "lines": [
        {
          "x1": 120,
          "y1": 106,
          "x2": 120,
          "y2": 79,
          "kind": "gen"
        }
      ],
      "caption": "Biểu đồ Use Case gốc (Câu 12 — Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_13",
    "chapter": 4,
    "topic": "Nhóm quy trình quản lý dự án",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 13",
    "type": "mc",
    "kind": "theory",
    "q": "Trong quản lý dự án, nhóm quy trình nào tập trung vào việc theo dõi hiệu suất, so sánh với baseline và xử lý thay đổi?",
    "opts": [
      "Nhóm quy trình Khởi tạo",
      "Nhóm quy trình Lập kế hoạch",
      "Nhóm quy trình Kết thúc",
      "Nhóm quy trình giám sát &amp; kiểm soát"
    ],
    "ans": 3,
    "hint": "So sánh thực tế với baseline và kiểm soát thay đổi.",
    "exp": "Đáp án đúng: <b>Nhóm quy trình giám sát &amp; kiểm soát</b>. Theo PMBOK, nhóm Giám sát và Kiểm soát (Monitoring &amp; Controlling) liên tục đo lường tiến độ, chi phí thực tế so với baseline để phát hiện sai lệch và phê duyệt thay đổi. Ngược lại, Khởi tạo mở dự án, Lập kế hoạch thiết lập baseline và Kết thúc nghiệm thu đóng dự án."
  },
  {
    "id": "old_m25_14",
    "chapter": 5,
    "topic": "Đánh số phiên bản phần mềm",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 14",
    "type": "mc",
    "kind": "theory",
    "q": "Trong quy ước đánh số phiên bản major.minor.build.revision, thay đổi nào làm tăng số “major”:",
    "opts": [
      "Thay đổi lớn về chức năng hoặc cấu trúc API làm mất tương thích ngược với phiên bản trước",
      "Tối ưu hiệu năng đáng kể cho vận hành nhưng vẫn giữ nguyên API công khai",
      "Sửa lỗi nhỏ ảnh hưởng đến trải nghiệm người dùng",
      "Cập nhật tài liệu hướng dẫn và thêm các ví dụ mã nguồn mới"
    ],
    "ans": 0,
    "hint": "Semantic versioning: thay đổi phá vỡ tương thích ngược.",
    "exp": "Đáp án đúng: <b>Thay đổi lớn về chức năng hoặc cấu trúc API làm mất tương thích ngược với phiên bản trước</b>. Theo quy ước đánh số phiên bản (Semantic Versioning), số <code>major</code> chỉ tăng khi có breaking change làm mã khách hàng cũ không còn chạy được nếu không chỉnh sửa. Tối ưu hiệu năng giữ nguyên API thường tăng số <code>minor</code>, còn sửa lỗi nhỏ tăng số <code>build</code>/<code>revision</code> (hoặc <code>patch</code>)."
  },
  {
    "id": "old_m25_15",
    "chapter": 6,
    "topic": "Quản lý thay đổi yêu cầu",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 15",
    "type": "mc",
    "kind": "theory",
    "q": "Tại sao việc quản lý thay đổi yêu cầu lại quan trọng trong dự án phần mềm?",
    "opts": [
      "Để tối ưu chi phí và thời gian phát triển dự án.",
      "Để hạn chế sự tham gia của khách hàng vào quá trình phát triển.",
      "Vì thay đổi và vấn đề phát sinh là hai lý do phổ biến dẫn đến thất bại dự án.",
      "Vì khách hàng thường không bao giờ thay đổi ý định."
    ],
    "ans": 2,
    "hint": "Thay đổi không kiểm soát dễ gây trượt phạm vi và thất bại.",
    "exp": "Đáp án đúng: <b>Vì thay đổi và vấn đề phát sinh là hai lý do phổ biến dẫn đến thất bại dự án.</b> Khi yêu cầu thay đổi tự phát không được đánh giá tác động và kiểm soát, dự án dễ rơi vào trượt phạm vi (scope creep), đội chi phí và trễ tiến độ. Quản lý thay đổi không nhằm chặn khách hàng góp ý mà để cân bằng lợi ích với rủi ro dự án."
  },
  {
    "id": "old_m25_16",
    "chapter": 2,
    "topic": "Mô hình thác nước",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 16",
    "type": "mc",
    "kind": "theory",
    "q": "Mô hình thác nước thường phù hợp nhất với loại dự án nào?",
    "opts": [
      "Dự án nghiên cứu thử nghiệm",
      "Dự án có yêu cầu thay đổi liên tục",
      "Dự án có yêu cầu rõ ràng và ổn định",
      "Dự án nhỏ, không có kế hoạch rõ ràng"
    ],
    "ans": 2,
    "hint": "Yêu cầu càng ít đổi càng hợp với quy trình tuần tự.",
    "exp": "Mô hình thác nước phù hợp nhất với <b>Dự án có yêu cầu rõ ràng và ổn định</b>."
  },
  {
    "id": "old_m25_17",
    "chapter": 7,
    "topic": "Biểu đồ trình tự UML",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 17",
    "type": "mc",
    "kind": "theory",
    "q": "Trong UML, Sequence Diagram chủ yếu được sử dụng để mô tả điều gì?",
    "opts": [
      "Cấu trúc kế thừa giữa các lớp trong hệ thống",
      "Luồng dữ liệu giữa các tiến trình xử lý và kho dữ liệu",
      "Thứ tự trao đổi thông điệp giữa các đối tượng hoặc thành phần theo thời gian",
      "Cấu trúc bảng, khóa chính và khóa ngoại trong cơ sở dữ liệu"
    ],
    "ans": 2,
    "hint": "Trục dọc biểu diễn dòng thời gian trao đổi thông điệp.",
    "exp": "Sequence Diagram mô tả <b>Thứ tự trao đổi thông điệp giữa các đối tượng hoặc thành phần theo thời gian</b>."
  },
  {
    "id": "old_m25_18",
    "chapter": 6,
    "topic": "Biểu đồ Use Case UML2",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 18",
    "type": "mc",
    "kind": "theory",
    "q": "Cho sơ đồ use case sau đây được xây dựng theo chuẩn UML2. Những phát biểu nào dưới đây là đúng? 1. Vì A có quan hệ giao tiếp với X, và B kế thừa từ A, nên B cũng có thể giao tiếp với X. 2. Vì Y kế thừa từ X, nên Y có thể giao tiếp với A thông qua mối quan hệ giao tiếp của X. Hơn nữa, Y bao gồm Z, do đó A hoặc B có thể giao tiếp với Z. 3. Vì Z kế thừa từ W, nên Z có thể giao tiếp với C thông qua mối quan hệ giao tiếp của W. Hệ quả là Z có thể có sự tham gia của actor C thông qua quan hệ kế thừa từ W. 4. A và B có thể cùng lúc giao tiếp với X hoặc Y.",
    "opts": [
      "1",
      "1 và 2",
      "2",
      "1 và 3"
    ],
    "ans": 3,
    "hint": "Xét kế thừa actor B→A và kế thừa use case Z→W.",
    "exp": "B kế thừa A nên B giao tiếp được với X (ý 1). Z kế thừa W nên Z giao tiếp được với C qua liên kết của W (ý 3). Đáp án: <b>1 và 3</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "m25q18",
      "w": 420,
      "h": 210,
      "box": [
        92,
        20,
        236,
        170
      ],
      "actors": [
        {
          "x": 42,
          "y": 54,
          "label": "A"
        },
        {
          "x": 42,
          "y": 152,
          "label": "B"
        },
        {
          "x": 376,
          "y": 102,
          "label": "C"
        }
      ],
      "ucs": [
        {
          "cx": 152,
          "cy": 60,
          "rx": 36,
          "ry": 20,
          "label": "X"
        },
        {
          "cx": 152,
          "cy": 146,
          "rx": 36,
          "ry": 20,
          "label": "Y"
        },
        {
          "cx": 268,
          "cy": 60,
          "rx": 36,
          "ry": 20,
          "label": "Z"
        },
        {
          "cx": 268,
          "cy": 146,
          "rx": 36,
          "ry": 20,
          "label": "W"
        }
      ],
      "lines": [
        {
          "x1": 58,
          "y1": 54,
          "x2": 116,
          "y2": 58,
          "kind": "assoc"
        },
        {
          "x1": 42,
          "y1": 122,
          "x2": 42,
          "y2": 100,
          "kind": "gen"
        },
        {
          "x1": 152,
          "y1": 126,
          "x2": 152,
          "y2": 81,
          "kind": "gen"
        },
        {
          "x1": 176,
          "y1": 130,
          "x2": 244,
          "y2": 76,
          "kind": "include",
          "label": "<<include>>",
          "lx": 205,
          "ly": 100
        },
        {
          "x1": 268,
          "y1": 80,
          "x2": 268,
          "y2": 125,
          "kind": "gen"
        },
        {
          "x1": 360,
          "y1": 96,
          "x2": 304,
          "y2": 64,
          "kind": "assoc"
        },
        {
          "x1": 360,
          "y1": 110,
          "x2": 304,
          "y2": 144,
          "kind": "assoc"
        }
      ],
      "caption": "Biểu đồ Use Case gốc (Đề CK 20252 · Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_19",
    "chapter": 6,
    "topic": "Mô tả Use Case UML",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 19",
    "type": "mc",
    "kind": "theory",
    "q": "Câu nào sau đây cho phép mô tả chính xác về ca sử dụng UML? 1. Ca sử dụng mô tả chức năng của hệ thống từ quan điểm của các nhà phát triển. 2. Ca sử dụng đại diện cho chức năng của hệ thống giao tiếp với các đối tượng bên ngoài hệ thống. 3. Ca sử dụng chủ yếu mô tả chi tiết cấu trúc dữ liệu và thuật toán xử lý bên trong hệ thống. 4. Chức năng mong muốn của hệ thống được mô tả như một số ca sử dụng, đôi khi có sự hỗ trợ từ sơ đồ hoạt động. 5. Các yêu cầu chức năng của hệ thống được thể hiện bởi các ca sử dụng và hành vi động thông qua biểu đồ trình tự. 6. Các ca sử dụng của hệ thống chỉ cần được xác định độc lập, không cần liên quan đến các góc nhìn khác của hệ thống.",
    "opts": [
      "3 và 5",
      "2 và 3",
      "1 và 4",
      "2 và 4"
    ],
    "ans": 3,
    "hint": "Use Case thể hiện góc nhìn người dùng/tác nhân ngoài.",
    "exp": "Các phát biểu đúng là ý 2 (giao tiếp đối tượng ngoài) và ý 4 (đôi khi có hỗ trợ từ biểu đồ hoạt động). Đáp án: <b>2 và 4</b>."
  },
  {
    "id": "old_m25_20",
    "chapter": 7,
    "topic": "Bội số trong sơ đồ lớp",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 20",
    "type": "mc",
    "kind": "theory",
    "q": "Hãy diễn giải mối quan hệ giữa Author và Computer trong sơ đồ lớp sau đây?",
    "opts": [
      "0..1 Author có thể sử dụng 1..* Computer.",
      "Không hoặc một Author có thể sử dụng một hoặc nhiều Computer.",
      "Tối đa một Author có thể sử dụng ít nhất một Computer",
      "Một Author có thể sử dụng ít nhất một Computer, một Computer có thể được sử dụng bởi nhiều nhất một Author."
    ],
    "ans": 3,
    "hint": "Đọc bội số ở đầu đối diện với từng lớp.",
    "exp": "Đọc từ Author sang Computer: 1..*; đọc từ Computer sang Author: 0..1. Đáp án: <b>Một Author có thể sử dụng ít nhất một Computer, một Computer có thể được sử dụng bởi nhiều nhất một Author.</b>",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 400 110\" width=\"100%\" style=\"max-width:400px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"16\" y=\"18\" width=\"130\" height=\"74\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"81.0\" y=\"34\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Author</text><line x1=\"16\" y1=\"40\" x2=\"146\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"22\" y=\"54\" font-size=\"10\" fill=\"var(--ink)\">name : String</text><text x=\"22\" y=\"67\" font-size=\"10\" fill=\"var(--ink)\">age : Integer</text><rect x=\"248\" y=\"18\" width=\"136\" height=\"74\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"316.0\" y=\"34\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Computer</text><line x1=\"248\" y1=\"40\" x2=\"384\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"254\" y=\"54\" font-size=\"10\" fill=\"var(--ink)\">name : String</text><text x=\"254\" y=\"67\" font-size=\"10\" fill=\"var(--ink)\">memory : integer</text><line x1=\"146\" y1=\"54\" x2=\"248\" y2=\"54\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"197\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--ink)\">Uses &#9654;</text><text x=\"158\" y=\"72\" font-size=\"11\" fill=\"var(--ink)\">0..1</text><text x=\"224\" y=\"72\" font-size=\"11\" fill=\"var(--ink)\">1..*</text></svg>",
      "caption": "Sơ đồ lớp gốc (Câu 20 — Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_21",
    "chapter": 2,
    "topic": "Mô hình xoắn ốc",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 21",
    "type": "mc",
    "kind": "theory",
    "q": "Trong mô hình xoắn ốc, yếu tố nào quyết định số lượng vòng xoắn cần thiết?",
    "opts": [
      "Số lượng yêu cầu",
      "Thời gian dự án",
      "Mức độ rủi ro",
      "Số lượng kiểm thử"
    ],
    "ans": 2,
    "hint": "Mỗi vòng xoắn giải quyết một nhóm rủi ro trọng yếu.",
    "exp": "Số vòng lặp trong mô hình Spiral do <b>Mức độ rủi ro</b> quyết định."
  },
  {
    "id": "old_m25_22",
    "chapter": 6,
    "topic": "Biểu đồ Use Case UML2",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 22",
    "type": "mc",
    "kind": "theory",
    "q": "Cho sơ đồ use case sau đây được xây dựng theo chuẩn UML2. Actor C giao tiếp với những use case nào, bất kể có hay không sự tham gia của các actor khác? 1 - X 2 - Y 3 - Z",
    "opts": [
      "1 và 3",
      "1, 2 và 3",
      "1 và 2",
      "1"
    ],
    "ans": 3,
    "hint": "Xét riêng tác nhân C (không nhầm với tác nhân con D).",
    "exp": "Actor C liên kết trực tiếp với X nên đáp án là <b>1</b> (chỉ X).",
    "visual": {
      "kind": "uml_uc",
      "prefix": "m25q22",
      "w": 440,
      "h": 240,
      "box": [
        90,
        16,
        260,
        208
      ],
      "actors": [
        {
          "x": 42,
          "y": 54,
          "label": "A"
        },
        {
          "x": 42,
          "y": 174,
          "label": "B"
        },
        {
          "x": 398,
          "y": 54,
          "label": "C"
        },
        {
          "x": 398,
          "y": 174,
          "label": "D"
        }
      ],
      "ucs": [
        {
          "cx": 292,
          "cy": 54,
          "rx": 34,
          "ry": 19,
          "label": "X"
        },
        {
          "cx": 292,
          "cy": 174,
          "rx": 34,
          "ry": 19,
          "label": "Y"
        },
        {
          "cx": 142,
          "cy": 174,
          "rx": 34,
          "ry": 19,
          "label": "Z"
        }
      ],
      "lines": [
        {
          "x1": 42,
          "y1": 100,
          "x2": 42,
          "y2": 144,
          "kind": "gen"
        },
        {
          "x1": 58,
          "y1": 174,
          "x2": 108,
          "y2": 174,
          "kind": "assoc"
        },
        {
          "x1": 382,
          "y1": 54,
          "x2": 326,
          "y2": 54,
          "kind": "assoc"
        },
        {
          "x1": 382,
          "y1": 174,
          "x2": 326,
          "y2": 174,
          "kind": "assoc"
        },
        {
          "x1": 384,
          "y1": 162,
          "x2": 318,
          "y2": 66,
          "kind": "assoc"
        },
        {
          "x1": 398,
          "y1": 144,
          "x2": 398,
          "y2": 100,
          "kind": "gen"
        },
        {
          "x1": 292,
          "y1": 155,
          "x2": 292,
          "y2": 74,
          "kind": "include",
          "label": "<<include>>",
          "lx": 254,
          "ly": 117
        },
        {
          "x1": 258,
          "y1": 174,
          "x2": 177,
          "y2": 174,
          "kind": "include",
          "label": "<<include>>",
          "lx": 217,
          "ly": 164
        }
      ],
      "caption": "Biểu đồ Use Case gốc (Câu 22 — Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_23",
    "chapter": 9,
    "topic": "Verification và Validation",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 23",
    "type": "mc",
    "kind": "theory",
    "q": "Trong quá trình rà soát tài liệu thiết kế, người kiểm thử đã phát hiện một lỗi logic mà không cần phải chạy hệ thống. Đây là một ví dụ của",
    "opts": [
      "Dynamic testing",
      "Structural testing",
      "Verification",
      "Validation"
    ],
    "ans": 2,
    "hint": "Kiểm tra tài liệu tĩnh không cần chạy chương trình.",
    "exp": "Phát hiện lỗi qua rà soát tài liệu thiết kế mà không chạy hệ thống là <b>Verification</b>."
  },
  {
    "id": "old_m25_24",
    "chapter": 2,
    "topic": "Mô hình tăng trưởng",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 24",
    "type": "mc",
    "kind": "theory",
    "q": "Một dự án phần mềm được phát triển theo từng chức năng, mỗi phiên bản mới bổ sung thêm tính năng vào hệ thống đã có. Mô hình nào là phù hợp nhất?",
    "opts": [
      "Mô hình mẫu thử",
      "Mô hình tăng trưởng",
      "Mô hình thác nước",
      "RAD"
    ],
    "ans": 1,
    "hint": "Bổ sung từng chức năng qua các phiên bản liên tiếp.",
    "exp": "Mô hình phù hợp nhất là <b>Mô hình tăng trưởng</b> (Incremental)."
  },
  {
    "id": "old_m25_25",
    "chapter": 7,
    "topic": "Nguyên tắc thiết kế giao diện",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 25",
    "type": "mc",
    "kind": "theory",
    "q": "Một ứng dụng học ngôn ngữ trên nền web cung cấp ba chức năng chính: phát âm từ vựng (biểu tượng: loa), giải thích ngữ pháp (biểu tượng: sách) và ghi âm giọng nói (biểu tượng: micro). Lựa chọn nào sau đây vi phạm rõ nhất nguyên tắc ít gây bất ngờ?",
    "opts": [
      "Biểu tượng micro và loa trông giống nhau và được đặt gần nhau, khiến người dùng dễ bấm nhầm",
      "Biểu tượng sách dùng để truy cập phần giải thích ngữ pháp không có nhãn hoặc hiệu ứng khi rê chuột, khiến người dùng không rõ có thể bấm vào hay không",
      "Sau khi hoàn thành bài luyện phát âm, hệ thống không đưa ra phản hồi về kết quả ghi âm và không hiển thị điểm ngay lập tức",
      "Biểu tượng loa được dùng cho chức năng giải thích ngữ pháp thay vì phát âm, trái với kỳ vọng thông thường của người dùng"
    ],
    "ans": 3,
    "hint": "Nguyên tắc ít gây bất ngờ (Least Astonishment).",
    "exp": "Đáp án đúng: <b>Biểu tượng loa được dùng cho chức năng giải thích ngữ pháp thay vì phát âm, trái với kỳ vọng thông thường của người dùng</b>. Nguyên tắc ít gây bất ngờ (Principle of Least Astonishment) đòi hỏi giao diện hành xử đúng theo mô hình tư duy quen thuộc của người dùng để họ không bị bối rối. Các lỗi còn lại lần lượt liên quan đến khoảng cách/dễ bấm nhầm, thiếu dấu hiệu tương tác (affordance) và thiếu phản hồi hệ thống."
  },
  {
    "id": "old_m25_26",
    "chapter": 6,
    "topic": "Biểu đồ Use Case UML2",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 26",
    "type": "mc",
    "kind": "theory",
    "q": "Cho biểu đồ UML dưới đây, phát biểu nào sau đây là đúng? 1. A và B bắt buộc phải cùng tham gia đồng thời để thực hiện Y 2. A hoặc B có thể thực hiện Y, trong quá trình thực hiện Y, A hoặc B sẽ thực hiện Z 3. Để thực hiện Y cần 1 vai trò A hoặc 1 vai trò B 4. Để thực hiện Z cần 2 vai trò C tham gia 5. Để thực hiện W cần 2 vai trò C tham gia 6. Trong quá trình thực hiện Z, 1 vai trò C sẽ tham gia thực hiện các tác vụ liên quan đến W và sau đó sẽ thực hiện các tác vụ của riêng Z",
    "opts": [
      "1 và 6",
      "1 và 4",
      "3 và 4",
      "2 và 6"
    ],
    "ans": 2,
    "hint": "Đếm số thể hiện tác nhân kế thừa từ Y→X và Z→W.",
    "exp": "Y chỉ cần 1 actor A hoặc B (ý 3); Z kế thừa W và C liên kết cả Z lẫn W nên cần 2 vai trò C tham gia (ý 4). Đáp án: <b>3 và 4</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "m25q26",
      "w": 420,
      "h": 210,
      "box": [
        92,
        20,
        236,
        170
      ],
      "actors": [
        {
          "x": 42,
          "y": 54,
          "label": "A"
        },
        {
          "x": 42,
          "y": 152,
          "label": "B"
        },
        {
          "x": 376,
          "y": 102,
          "label": "C"
        }
      ],
      "ucs": [
        {
          "cx": 152,
          "cy": 60,
          "rx": 36,
          "ry": 20,
          "label": "X"
        },
        {
          "cx": 152,
          "cy": 146,
          "rx": 36,
          "ry": 20,
          "label": "Y"
        },
        {
          "cx": 268,
          "cy": 60,
          "rx": 36,
          "ry": 20,
          "label": "Z"
        },
        {
          "cx": 268,
          "cy": 146,
          "rx": 36,
          "ry": 20,
          "label": "W"
        }
      ],
      "lines": [
        {
          "x1": 58,
          "y1": 54,
          "x2": 116,
          "y2": 58,
          "kind": "assoc"
        },
        {
          "x1": 42,
          "y1": 122,
          "x2": 42,
          "y2": 100,
          "kind": "gen"
        },
        {
          "x1": 152,
          "y1": 126,
          "x2": 152,
          "y2": 81,
          "kind": "gen"
        },
        {
          "x1": 176,
          "y1": 130,
          "x2": 244,
          "y2": 76,
          "kind": "include",
          "label": "<<include>>",
          "lx": 205,
          "ly": 100
        },
        {
          "x1": 268,
          "y1": 80,
          "x2": 268,
          "y2": 125,
          "kind": "gen"
        },
        {
          "x1": 360,
          "y1": 96,
          "x2": 304,
          "y2": 64,
          "kind": "assoc"
        },
        {
          "x1": 360,
          "y1": 110,
          "x2": 304,
          "y2": 144,
          "kind": "assoc"
        }
      ],
      "caption": "Biểu đồ Use Case gốc (Đề CK 20252 · Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_27",
    "chapter": 7,
    "topic": "Quy trình thiết kế giao diện",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 27",
    "type": "mc",
    "kind": "theory",
    "q": "Trong một dự án thiết kế giao diện, nhóm thiết kế đến hiện trường quan sát người dùng làm việc, ghi lại thông tin về môi trường sử dụng (thiết bị, không gian, điều kiện ánh sáng/ồn), các ràng buộc và thói quen thao tác; sau đó tổng hợp thành tài liệu mô tả cách sản phẩm sẽ được dùng trong thực tế. Nhóm hoạt động này thuộc phân mục nào trong quy trình thiết kế giao diện?",
    "opts": [
      "Giải pháp thiết kế",
      "Đánh giá",
      "Yêu cầu người dùng",
      "Bối cảnh sử dụng"
    ],
    "ans": 3,
    "hint": "Quan sát môi trường thực tế trước khi chốt yêu cầu.",
    "exp": "Hoạt động khảo sát hiện trường thuộc bước <b>Bối cảnh sử dụng</b> (Context of Use)."
  },
  {
    "id": "old_m25_28",
    "chapter": 7,
    "topic": "Kiến trúc lấy dữ liệu làm trung tâm",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 28",
    "type": "mc",
    "kind": "theory",
    "q": "Một công ty phát triển hệ thống quản lý thư viện với các module độc lập: quản lý sách, quản lý độc giả, quản lý mượn trả và báo cáo thống kê. Các module này đều cần truy cập vào cùng một nguồn dữ liệu. Kiểu kiến trúc nào phù hợp nhất cho hệ thống này?",
    "opts": [
      "Kiến trúc gọi và trả về",
      "Kiến trúc luồng dữ liệu",
      "Kiến trúc lấy dữ liệu làm trung tâm",
      "Kiến trúc phân lớp"
    ],
    "ans": 2,
    "hint": "Tất cả module cùng kết nối về một CSDL dùng chung.",
    "exp": "Đây là <b>Kiến trúc lấy dữ liệu làm trung tâm</b> (Repository architecture).",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 420 162\" width=\"100%\" style=\"max-width:420px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"m28a\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L7,4 L0,8 Z\" fill=\"var(--ink)\"/></marker><marker id=\"m28s\" markerWidth=\"8\" markerHeight=\"8\" refX=\"1\" refY=\"4\" orient=\"auto\"><path d=\"M7,0 L0,4 L7,8 Z\" fill=\"var(--ink)\"/></marker></defs><rect x=\"148\" y=\"24\" width=\"124\" height=\"44\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"210\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--ink)\">CSDL Thư viện</text><rect x=\"16\" y=\"24\" width=\"102\" height=\"44\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"67\" y=\"43\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--ink)\">Module</text><text x=\"67\" y=\"57\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--ink)\">Quản lý sách</text><rect x=\"302\" y=\"24\" width=\"102\" height=\"44\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"353\" y=\"43\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--ink)\">Module</text><text x=\"353\" y=\"57\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--ink)\">Báo cáo thống kê</text><rect x=\"86\" y=\"102\" width=\"108\" height=\"44\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"140\" y=\"121\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--ink)\">Module</text><text x=\"140\" y=\"135\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--ink)\">Quản lý độc giả</text><rect x=\"226\" y=\"102\" width=\"114\" height=\"44\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"283\" y=\"121\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--ink)\">Module</text><text x=\"283\" y=\"135\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--ink)\">Quản lý mượn trả</text><line x1=\"119\" y1=\"46\" x2=\"147\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1.4\" marker-start=\"url(#m28s)\" marker-end=\"url(#m28a)\"/><line x1=\"301\" y1=\"46\" x2=\"273\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1.4\" marker-start=\"url(#m28s)\" marker-end=\"url(#m28a)\"/><line x1=\"141\" y1=\"101\" x2=\"179\" y2=\"69\" stroke=\"var(--ink)\" stroke-width=\"1.4\" marker-start=\"url(#m28s)\" marker-end=\"url(#m28a)\"/><line x1=\"282\" y1=\"101\" x2=\"241\" y2=\"69\" stroke=\"var(--ink)\" stroke-width=\"1.4\" marker-start=\"url(#m28s)\" marker-end=\"url(#m28a)\"/></svg>",
      "caption": "Sơ đồ kiến trúc gốc (Câu 28 — Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_29",
    "chapter": 3,
    "topic": "Khung làm việc Scrum",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 29",
    "type": "mc",
    "kind": "theory",
    "q": "Phương pháp nào trong Agile tổ chức công việc theo các Sprint, có các vai trò như Product Owner, Scrum Master và các sự kiện như Sprint Review, Sprint Retrospective?",
    "opts": [
      "Scrum",
      "Feature-Driven Development (FDD)",
      "Kanban",
      "Extreme Programming (XP)"
    ],
    "ans": 0,
    "hint": "Các vai trò và sự kiện đặc trưng của Scrum.",
    "exp": "Đáp án đúng: <b>Scrum</b>. Scrum là framework Agile dựa trên các chu kỳ cố định (Sprint) với ba vai trò cốt lõi là Product Owner, Scrum Master, Developers cùng các sự kiện Sprint Planning, Daily Scrum, Sprint Review và Sprint Retrospective. Ngược lại, Kanban dùng bảng kéo liên tục không chia Sprint, FDD lập kế hoạch theo tính năng và XP tập trung vào thực hành kỹ thuật như TDD, pair programming."
  },
  {
    "id": "old_m25_30",
    "chapter": 3,
    "topic": "Tinh thần Agile",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 30",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào sau đây phản ánh đúng nhất tinh thần của Agile trong phát triển phần mềm?",
    "opts": [
      "Chỉ tập trung vào viết tài liệu đầy đủ trước khi bắt đầu lập trình",
      "Cố định toàn bộ yêu cầu ngay từ đầu và hạn chế tối đa mọi thay đổi trong quá trình phát triển",
      "Ưu tiên phản hồi thường xuyên, thích ứng với thay đổi và bàn giao phần mềm hoạt động theo từng phần nhỏ",
      "Chỉ phù hợp với các dự án không cần khách hàng tham gia trong quá trình phát triển"
    ],
    "ans": 2,
    "hint": "Nhấn mạnh phản hồi ngắn và thích ứng thay đổi.",
    "exp": "Đáp án đúng: <b>Ưu tiên phản hồi thường xuyên, thích ứng với thay đổi và bàn giao phần mềm hoạt động theo từng phần nhỏ</b>. Theo Tuyên ngôn Agile, sản phẩm chạy được và sự cộng tác chặt chẽ với khách hàng quan trọng hơn việc đóng băng yêu cầu hay viết tài liệu đồ sộ ngay từ đầu. Nhờ các vòng lặp ngắn, nhóm nhận phản hồi sớm để điều chỉnh hướng đi kịp thời."
  },
  {
    "id": "old_m25_31",
    "chapter": 1,
    "topic": "Khủng hoảng phần mềm",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 31",
    "type": "mc",
    "kind": "theory",
    "q": "Trong các hệ thống phần mềm quy mô lớn, phát biểu nào sau đây phản ánh đúng nhất bản chất của “khủng hoảng phần mềm” và lý do vì sao nó vẫn tồn tại dù công nghệ và công cụ phát triển đã tiến bộ đáng kể?",
    "opts": [
      "Khủng hoảng phần mềm chủ yếu do phần cứng không theo kịp yêu cầu của phần mềm",
      "Độ phức tạp gia tăng, yêu cầu thay đổi liên tục và yếu tố con người vượt quá khả năng kiểm soát chỉ bằng công nghệ",
      "Công cụ phát triển hiện đại đã không giải quyết hầu hết các vấn đề về độ phức tạp phần mềm",
      "Khủng hoảng phần mềm chỉ xảy ra trong các dự án không áp dụng Agile hoặc DevOps"
    ],
    "ans": 1,
    "hint": "Nguyên nhân gốc rễ nằm ở độ phức tạp và con người.",
    "exp": "Đáp án đúng: <b>Độ phức tạp gia tăng, yêu cầu thay đổi liên tục và yếu tố con người vượt quá khả năng kiểm soát chỉ bằng công nghệ</b>. Khủng hoảng phần mềm xuất phát từ bản chất vô hình, phức tạp và dễ biến đổi của phần mềm cùng thách thức giao tiếp, quản lý trong đội ngũ phát triển. Vì vậy, công cụ hay phương pháp hiện đại chỉ giảm thiểu chứ không tự động triệt tiêu gốc rễ vấn đề nếu thiếu quy trình và kỷ luật kỹ thuật."
  },
  {
    "id": "old_m25_32",
    "chapter": 5,
    "topic": "Nhánh (branch) trong Git",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 32",
    "type": "mc",
    "kind": "theory",
    "q": "Trong Git, branch thường được sử dụng với mục đích chính nào?",
    "opts": [
      "Nếu như không quan tâm đến nguyên tắc làm việc nhóm, mỗi người dùng của cùng một repo bắt buộc phải tạo một branch riêng để làm việc trên đó",
      "Tách riêng một nhánh phát triển để làm tính năng, sửa lỗi hoặc thử nghiệm mà không ảnh hưởng đến nhánh chính",
      "Quản lý những thay đổi ở các nhánh cục bộ trên các máy tính khác nhau của các thành viên khác nhau trong nhóm",
      "Chia mỗi thư mục trong mã nguồn thành các nhánh khác nhau để dễ quản lý hơn"
    ],
    "ans": 1,
    "hint": "Tách luồng làm việc độc lập với nhánh chính.",
    "exp": "Mục đích chính của branch là <b>Tách riêng một nhánh phát triển để làm tính năng, sửa lỗi hoặc thử nghiệm mà không ảnh hưởng đến nhánh chính</b>."
  },
  {
    "id": "old_m25_33",
    "chapter": 7,
    "topic": "Phân tách mối quan tâm",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 33",
    "type": "mc",
    "kind": "theory",
    "q": "“Separation of Concerns” (Phân tách mối quan tâm) có ý nghĩa gì?",
    "opts": [
      "Tách biệt nhóm phát triển thành nhiều team nhỏ",
      "Chia vấn đề phức tạp thành các phần nhỏ hơn, mỗi phần có thể được giải quyết độc lập",
      "Tách biệt hoàn toàn giữa phân tích và thiết kế",
      "Phân tách giai đoạn thiết kế và giai đoạn lập trình"
    ],
    "ans": 1,
    "hint": "Nguyên lý chia để trị trong thiết kế phần mềm.",
    "exp": "Separation of Concerns nghĩa là <b>Chia vấn đề phức tạp thành các phần nhỏ hơn, mỗi phần có thể được giải quyết độc lập</b>."
  },
  {
    "id": "old_m25_34",
    "chapter": 4,
    "topic": "Đường găng (CPM)",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 34",
    "type": "mc",
    "kind": "theory",
    "q": "Đường găng là:",
    "opts": [
      "Chuỗi công việc có tổng chi phí trực tiếp lớn nhất, thường được ưu tiên kiểm soát vì ảnh hưởng mạnh đến ngân sách",
      "Chuỗi công việc có tổng thời lượng dài nhất trong mạng công việc, quyết định thời gian hoàn thành sớm nhất của dự án",
      "Chuỗi công việc có số lượng nguồn lực tham gia nhiều nhất, thường gây quá tải và cần cân bằng nguồn lực trước",
      "Chuỗi công việc có mức độ rủi ro cao nhất, thường được đưa vào danh sách theo dõi đặc biệt và báo cáo riêng"
    ],
    "ans": 1,
    "hint": "Đường dài nhất quyết định tổng thời gian dự án.",
    "exp": "Đáp án đúng: <b>Chuỗi công việc có tổng thời lượng dài nhất trong mạng công việc, quyết định thời gian hoàn thành sớm nhất của dự án</b>. Mọi công việc trên đường găng đều có thời gian dự trữ (Slack/Float) bằng 0 nên chỉ cần trễ một bước sẽ kéo dài ngày kết thúc dự án. Chi phí, số lượng nhân sự hay mức độ rủi ro không phải tiêu chí định nghĩa đường găng trong phương pháp CPM."
  },
  {
    "id": "old_m25_35",
    "chapter": 7,
    "topic": "Quan hệ trong sơ đồ lớp UML",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 35",
    "type": "mc",
    "kind": "theory",
    "q": "Chúng ta đang phát triển một hệ thống đặt hàng được sử dụng để đặt hàng qua thư và mua sắm qua điện thoại. Quan hệ nào sau đây là mối quan hệ thích hợp nhất nên được chèn vào chỗ trống từ A đến D để hoàn thành sơ đồ lớp dưới đây?",
    "opts": [
      "A-Kết tập B-Khả điều hướng C-Tổng quát hóa D-Thành phần",
      "A-Kết tập B-Tổng quát hóa C-Khả điều hướng D-Khả điều hướng",
      "A-Tổng quát hóa B-Khả điều hướng C-Tổng quát hóa D-Kết tập",
      "A-Khả điều hướng B-Khả điều hướng C-Kết tập D-Thành phần"
    ],
    "ans": 0,
    "hint": "Catalog chứa CatalogItem; Order gồm OrderItem; PhoneOrder/MailOrder là Order.",
    "exp": "Đáp án đúng: <b>A-Kết tập B-Khả điều hướng C-Tổng quát hóa D-Thành phần</b>. Trong sơ đồ lớp UML: A nối <code>Catalog</code> với <code>CatalogItem</code> là quan hệ Kết tập (Aggregation) vì mục hàng tồn tại độc lập với danh mục; B nối <code>CatalogItem</code> với <code>OrderItem</code> thể hiện Khả điều hướng (Navigability) khi chi tiết đơn hàng tham chiếu tới mục hàng. C nối <code>Order</code> với <code>PhoneOrder</code>/<code>MailOrder</code> là Tổng quát hóa (kế thừa), còn D nối <code>Order</code> với <code>OrderItem</code> là Thành phần (Composition) vì vòng đời chi tiết đơn hàng gắn chặt với đơn hàng.",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 426 218\" width=\"100%\" style=\"max-width:426px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"88\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"64.0\" y=\"36\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Catalog</text><line x1=\"20\" y1=\"42\" x2=\"108\" y2=\"42\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"176\" y=\"20\" width=\"88\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"220.0\" y=\"36\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Order</text><line x1=\"176\" y1=\"42\" x2=\"264\" y2=\"42\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"316\" y=\"14\" width=\"92\" height=\"46\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"362.0\" y=\"30\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">PhoneOrder</text><line x1=\"316\" y1=\"36\" x2=\"408\" y2=\"36\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"316\" y=\"86\" width=\"92\" height=\"46\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"362.0\" y=\"102\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">MailOrder</text><line x1=\"316\" y1=\"108\" x2=\"408\" y2=\"108\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"20\" y=\"148\" width=\"88\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"64.0\" y=\"164\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">CatalogItem</text><line x1=\"20\" y1=\"170\" x2=\"108\" y2=\"170\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"176\" y=\"148\" width=\"88\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"220.0\" y=\"164\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">OrderItem</text><line x1=\"176\" y1=\"170\" x2=\"264\" y2=\"170\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"108\" y1=\"46\" x2=\"176\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"115\" y=\"40\" font-size=\"10.5\" fill=\"var(--ink)\">1</text><text x=\"163\" y=\"40\" font-size=\"10.5\" fill=\"var(--ink)\">*</text><line x1=\"64\" y1=\"72\" x2=\"64\" y2=\"148\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"72\" y=\"88\" font-size=\"10.5\" fill=\"var(--ink)\">1</text><text x=\"72\" y=\"141\" font-size=\"10.5\" fill=\"var(--ink)\">*</text><line x1=\"220\" y1=\"72\" x2=\"220\" y2=\"148\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"228\" y=\"88\" font-size=\"10.5\" fill=\"var(--ink)\">1</text><text x=\"228\" y=\"141\" font-size=\"10.5\" fill=\"var(--ink)\">*</text><line x1=\"108\" y1=\"174\" x2=\"176\" y2=\"174\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"115\" y=\"168\" font-size=\"10.5\" fill=\"var(--ink)\">1</text><text x=\"163\" y=\"168\" font-size=\"10.5\" fill=\"var(--ink)\">*</text><polyline points=\"264,52 292,52 292,37 316,37\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><polyline points=\"292,52 292,109 316,109\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><rect x=\"43\" y=\"76\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"52\" y=\"89\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">A</text><rect x=\"113\" y=\"176\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"122\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">B</text><rect x=\"269\" y=\"56\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"278\" y=\"69\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">C</text><rect x=\"199\" y=\"76\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"208\" y=\"89\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text></svg>",
      "caption": "Sơ đồ lớp gốc có chỗ trống A, B, C, D (Câu 35 — Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_36",
    "chapter": 7,
    "topic": "Aggregation và Composition",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 36",
    "type": "mc",
    "kind": "theory",
    "q": "Sự khác biệt giữa hai quan hệ Aggregation và Composition trong sơ đồ lớp là gì?",
    "opts": [
      "Aggregation thể hiện mối quan hệ toàn phần - bộ phận với mức độ sở hữu yếu hơn thành phần.",
      "Aggregation đại diện cho quan hệ “has-a”, trong khi Composition đại diện cho quan hệ “is-a”.",
      "Aggregation sử dụng kế thừa, trong khi Composition sử dụng các lớp giao diện.",
      "Aggregation liên quan đến các lớp trừu tượng, trong khi Composition liên quan đến các lớp cụ thể."
    ],
    "ans": 0,
    "hint": "So sánh mức độ sở hữu và vòng đời bộ phận.",
    "exp": "Điểm khác biệt cốt lõi là <b>Aggregation thể hiện mối quan hệ toàn phần - bộ phận với mức độ sở hữu yếu hơn thành phần.</b>"
  },
  {
    "id": "old_m25_37",
    "chapter": 8,
    "topic": "Phong cách lập trình tốt",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 37",
    "type": "mc",
    "kind": "theory",
    "q": "Tại sao cần có một phong cách lập trình tốt?",
    "opts": [
      "Để compiler không báo lỗi cú pháp.",
      "Để mã nguồn dễ đọc, dễ debug, nâng cấp và bảo trì.",
      "Để làm cho mã nguồn chạy nhanh hơn.",
      "Để máy tính tiêu thụ ít tài nguyên hơn."
    ],
    "ans": 1,
    "hint": "Lợi ích hướng tới con người đọc và bảo trì mã.",
    "exp": "Phong cách lập trình tốt giúp <b>Để mã nguồn dễ đọc, dễ debug, nâng cấp và bảo trì.</b>"
  },
  {
    "id": "old_m25_38",
    "chapter": 7,
    "topic": "Mẫu thiết kế Composite",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 38",
    "type": "mc",
    "kind": "theory",
    "q": "Với tình huống sau: Một bức tranh bao gồm nhiều hình. Các hình có thể là hình tròn, đường thẳng, đa giác hoặc nhóm các hình. Một nhóm bao gồm nhiều hình trong nó. Khi khách hàng yêu cầu canvas tự vẽ, canvas sẽ yêu cầu các thành phần liên quan của nó tự vẽ. Mỗi hình (hình tròn, đường thẳng, đa giác hoặc nhóm) chịu trách nhiệm tự vẽ theo cách thích hợp. Nhóm tự vẽ thông qua việc gọi các phép toán vẽ trong các hình thành phần tạo nên nhóm. Lưu ý rằng canvas không cần phải hỏi mỗi hình đó là loại hình nào; nó chỉ cần gọi thao tác vẽ và mọi thứ khác hoạt động tự động. Làm thế nào để bạn mô hình hóa tình huống này bằng cách sử dụng sơ đồ lớp UML2?",
    "opts": [
      "A-Kết tập B-Thành phần C-Tổng quát hóa D-Tổng quát hóa E-Tổng quát hóa F-Tổng quát hóa",
      "A-Thành phần B-Kết tập C-Kết tập D-Tổng quát hóa E-Tổng quát hóa F-Tổng quát hóa",
      "A-Kết tập B-Thành phần C-Kết tập D-Kết tập E-Kết tập F-Kết tập",
      "A-Kết tập B-Kết tập C-Thành phần D-Thành phần E-Thành phần F-Thành phần"
    ],
    "ans": 0,
    "hint": "Canvas chứa Figure; Group gồm nhiều Figure; các hình cụ thể kế thừa Figure.",
    "exp": "Theo đáp án chuẩn đề mẫu A-32: <b>A-Kết tập B-Thành phần C-Tổng quát hóa D-Tổng quát hóa E-Tổng quát hóa F-Tổng quát hóa</b>.",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 440 200\" width=\"100%\" style=\"max-width:440px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"16\" y=\"24\" width=\"96\" height=\"56\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"64.0\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Canvas</text><line x1=\"16\" y1=\"46\" x2=\"112\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"22\" y=\"60\" font-size=\"10\" fill=\"var(--ink)\">+ draw() : void</text><rect x=\"188\" y=\"12\" width=\"134\" height=\"72\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"255.0\" y=\"25\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--ink)\">{abstract}</text><text x=\"255.0\" y=\"38\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Figure</text><line x1=\"188\" y1=\"44\" x2=\"322\" y2=\"44\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"194\" y=\"58\" font-size=\"10\" fill=\"var(--ink)\">- position : Position</text><text x=\"194\" y=\"71\" font-size=\"10\" fill=\"var(--ink)\">+ draw() : void</text><rect x=\"16\" y=\"134\" width=\"92\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"62.0\" y=\"150\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Group</text><line x1=\"16\" y1=\"156\" x2=\"108\" y2=\"156\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"22\" y=\"170\" font-size=\"10\" fill=\"var(--ink)\">+ draw() : void</text><rect x=\"122\" y=\"134\" width=\"90\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"167.0\" y=\"150\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Line</text><line x1=\"122\" y1=\"156\" x2=\"212\" y2=\"156\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"128\" y=\"170\" font-size=\"10\" fill=\"var(--ink)\">+ draw() : void</text><rect x=\"226\" y=\"134\" width=\"90\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"271.0\" y=\"150\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Circle</text><line x1=\"226\" y1=\"156\" x2=\"316\" y2=\"156\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"232\" y=\"170\" font-size=\"10\" fill=\"var(--ink)\">+ draw() : void</text><rect x=\"330\" y=\"134\" width=\"94\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"377.0\" y=\"150\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Polygon</text><line x1=\"330\" y1=\"156\" x2=\"424\" y2=\"156\" stroke=\"var(--ink)\" stroke-width=\"1\"/><text x=\"336\" y=\"170\" font-size=\"10\" fill=\"var(--ink)\">+ draw() : void</text><line x1=\"112\" y1=\"44\" x2=\"188\" y2=\"44\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"146\" y=\"38\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"var(--ink)\">consists of &#9654;</text><text x=\"182\" y=\"39\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">*</text><polyline points=\"62,134 62,104 188,104 188,72\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"122\" y=\"99\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"var(--ink)\">consists of &#9654;</text><text x=\"181\" y=\"99\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">*</text><line x1=\"108\" y1=\"134\" x2=\"210\" y2=\"84\" stroke=\"var(--ink)\" stroke-width=\"1.3\"/><line x1=\"167\" y1=\"134\" x2=\"236\" y2=\"84\" stroke=\"var(--ink)\" stroke-width=\"1.3\"/><line x1=\"271\" y1=\"134\" x2=\"264\" y2=\"84\" stroke=\"var(--ink)\" stroke-width=\"1.3\"/><line x1=\"377\" y1=\"134\" x2=\"294\" y2=\"84\" stroke=\"var(--ink)\" stroke-width=\"1.3\"/><rect x=\"117\" y=\"46\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"126\" y=\"59\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">A</text><rect x=\"63\" y=\"108\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"72\" y=\"121\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">B</text><rect x=\"143\" y=\"108\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"152\" y=\"121\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">C</text><rect x=\"199\" y=\"108\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"208\" y=\"121\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><rect x=\"261\" y=\"108\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"270\" y=\"121\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">E</text><rect x=\"323\" y=\"98\" width=\"18\" height=\"17\" rx=\"2\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"332\" y=\"111\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">F</text></svg>",
      "caption": "Sơ đồ lớp gốc có chỗ trống A–F (Câu 38 — Đề mẫu A-32)"
    }
  },
  {
    "id": "old_m25_39",
    "chapter": 7,
    "topic": "Phân tích nhiệm vụ",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 39",
    "type": "mc",
    "kind": "theory",
    "q": "Nhóm dự án tổng hợp từ phỏng vấn/quan sát để xác định người dùng cần thực hiện những việc gì, mục tiêu của từng việc, các bước chính và tiêu chí hoàn tất; kết quả dùng để làm cơ sở cho cả thiết kế và đánh giá sau này. Nhóm hoạt động này tương ứng với nội dung nào sau đây?",
    "opts": [
      "Đánh giá sơ kết",
      "Kiểm thử tính dùng được",
      "Trải nghiệm người dùng",
      "Phân tích nhiệm vụ"
    ],
    "ans": 3,
    "hint": "Phân rã công việc, mục tiêu và bước thao tác của người dùng.",
    "exp": "Hoạt động này gọi là <b>Phân tích nhiệm vụ</b> (Task Analysis)."
  },
  {
    "id": "old_m25_40",
    "chapter": 2,
    "topic": "Mô hình thác nước cải tiến",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 40",
    "type": "mc",
    "kind": "theory",
    "q": "Một công ty đã có sẵn hệ thống web thương mại điện tử đang hoạt động ổn định. Công ty muốn phát triển thêm một ứng dụng di động với các chức năng gần giống hệ thống web hiện tại. Các yêu cầu đã được xác định rõ và ít thay đổi trong quá trình phát triển. Mô hình phát triển phần mềm nào là phù hợp nhất cho dự án này?",
    "opts": [
      "RAD",
      "Mô hình tăng trưởng",
      "Mô hình thác nước cải tiến",
      "Mô hình xoắn ốc"
    ],
    "ans": 2,
    "hint": "Hệ thống tương tự đã ổn định, yêu cầu rõ, ít đổi.",
    "exp": "Mô hình phù hợp nhất là <b>Mô hình thác nước cải tiến</b>."
  },
  {
    "id": "old_m25_41",
    "chapter": 5,
    "topic": "Quy trình cơ bản với Git",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 41",
    "type": "mc",
    "kind": "theory",
    "q": "Trong quy trình làm việc cơ bản với Git, thứ tự lệnh nào sau đây là phù hợp để đưa thay đổi từ máy cá nhân lên remote repository?",
    "opts": [
      "git commit → git add → git push",
      "git add → git commit → git push",
      "git push → git add → git commit",
      "git add → git push → git commit"
    ],
    "ans": 1,
    "hint": "Stage → Commit cục bộ → Push lên remote.",
    "exp": "Đáp án đúng: <b>git add → git commit → git push</b>. Đầu tiên <code>git add</code> đưa các thay đổi từ Working Directory vào Staging Area, tiếp theo <code>git commit</code> đóng gói chúng thành một snapshot mới trong kho cục bộ (local repository). Cuối cùng <code>git push</code> đồng bộ các commit cục bộ đó lên kho từ xa (remote repository)."
  },
  {
    "id": "old_m25_42",
    "chapter": 6,
    "topic": "Biểu đồ thực thể liên kết ERD",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 42",
    "type": "mc",
    "kind": "theory",
    "q": "Trong mô hình ERD (Entity-Relationship Diagram), mối quan hệ giữa hai thực thể thường được dùng để mô tả điều gì?",
    "opts": [
      "Cấu trúc kế thừa giữa các lớp trong lập trình hướng đối tượng",
      "Luồng dữ liệu đi qua các tiến trình xử lý trong hệ thống",
      "Thứ tự thực thi các hàm trong chương trình",
      "Sự liên kết nghiệp vụ giữa các thực thể trong miền bài toán, ví dụ Khách hàng đặt Đơn hàng"
    ],
    "ans": 3,
    "hint": "Mô tả mối liên hệ dữ liệu trong miền nghiệp vụ.",
    "exp": "Quan hệ trong ERD biểu diễn <b>Sự liên kết nghiệp vụ giữa các thực thể trong miền bài toán, ví dụ Khách hàng đặt Đơn hàng</b>."
  },
  {
    "id": "old_m25_43",
    "chapter": 9,
    "topic": "Quy trình kiểm thử hộp trắng",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 43",
    "type": "mc",
    "kind": "theory",
    "q": "Thứ tự các bước để giải quyết bài toán kiểm thử hộp trắng với luồng điều khiển là",
    "opts": [
      "Thiết kế các test case. Vẽ đồ thị CFG tương ứng với đoạn chương trình đã cho. Xác định các đường đi (nhánh rẽ/câu lệnh) tương ứng theo yêu cầu. Xác định các giá trị đầu vào tương ứng theo các đường đi (nhánh rẽ/câu lệnh).",
      "Vẽ đồ thị CFG tương ứng với đoạn chương trình đã cho. Xác định các đường đi (nhánh rẽ/câu lệnh) tương ứng theo yêu cầu. Xác định các giá trị đầu vào tương ứng theo các đường đi (nhánh rẽ/câu lệnh). Xác định các test case.",
      "Vẽ đồ thị CFG tương ứng với đoạn chương trình đã cho. Thiết kế các test case. Xác định các đường đi (nhánh rẽ/câu lệnh) tương ứng theo yêu cầu. Xác định các giá trị đầu vào tương ứng theo các đường đi (nhánh rẽ/câu lệnh).",
      "Vẽ đồ thị CFG tương ứng với đoạn chương trình đã cho. Xác định các đường đi (nhánh rẽ/câu lệnh) tương ứng theo yêu cầu. Xác định các giá trị đầu vào tương ứng theo các đường đi (nhánh rẽ/câu lệnh). Thực hiện các test case."
    ],
    "ans": 3,
    "hint": "Vẽ CFG → chọn đường đi → tìm đầu vào → chạy test case.",
    "exp": "Đáp án đúng: <b>Vẽ đồ thị CFG tương ứng với đoạn chương trình đã cho. Xác định các đường đi (nhánh rẽ/câu lệnh) tương ứng theo yêu cầu. Xác định các giá trị đầu vào tương ứng theo các đường đi (nhánh rẽ/câu lệnh). Thực hiện các test case.</b> Kiểm thử hộp trắng theo luồng điều khiển luôn bắt đầu bằng mô hình hóa cấu trúc mã thành đồ thị CFG để chọn tập đường đi đạt độ bao phủ mong muốn (câu lệnh, nhánh hay đường cơ sở). Chỉ sau khi tìm ra dữ liệu đầu vào kích hoạt từng đường đi mới có thể hoàn thiện và thực thi bộ test case."
  },
  {
    "id": "old_m25_44",
    "chapter": 8,
    "topic": "Rà soát mã nguồn (Code Review)",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 44",
    "type": "mc",
    "kind": "theory",
    "q": "Rà soát mã nguồn là quá trình:",
    "opts": [
      "Khách hàng kiểm tra xem phần mềm đã chạy chưa.",
      "Lập trình viên tự đọc lại mã của mình để tìm lỗi.",
      "Máy tính tự động rà soát và xóa các code lỗi.",
      "Mã nguồn được xem xét bởi một người hoặc một nhóm khác thay vì chính tác giả."
    ],
    "ans": 3,
    "hint": "Hoạt động kiểm tra mã bởi đồng nghiệp/nhóm khác.",
    "exp": "Rà soát mã nguồn là quá trình <b>Mã nguồn được xem xét bởi một người hoặc một nhóm khác thay vì chính tác giả.</b>"
  },
  {
    "id": "old_m25_45",
    "chapter": 8,
    "topic": "Tái cấu trúc mã nguồn (Refactoring)",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 45",
    "type": "mc",
    "kind": "theory",
    "q": "Hoạt động nào sau đây KHÔNG phải là mục đích của tái cấu trúc mã nguồn?",
    "opts": [
      "Thay đổi hành vi chức năng bên ngoài của chương trình hoặc bổ sung tính năng mới.",
      "Đơn giản hóa các thiết kế phức tạp và khó hiểu.",
      "Giúp loại bỏ các lỗi tiềm ẩn và phát hiện lỗi dễ dàng hơn.",
      "Làm cho mã nguồn dễ đọc, dễ hiểu và dễ bảo trì hơn."
    ],
    "ans": 0,
    "hint": "Refactoring giữ nguyên hành vi bên ngoài của chương trình.",
    "exp": "Hoạt động KHÔNG phải mục đích của refactoring là <b>Thay đổi hành vi chức năng bên ngoài của chương trình hoặc bổ sung tính năng mới.</b>"
  },
  {
    "id": "old_m25_46",
    "chapter": 7,
    "topic": "Quan hệ giữa các lớp UML",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 46",
    "type": "mc",
    "kind": "theory",
    "q": "Điều gì không phải là mô tả chính xác cho mối quan hệ giữa các lớp?",
    "opts": [
      "Các liên kết phản ánh mối quan hệ vĩnh viễn trong khi các phụ thuộc thể hiện các mối quan hệ tạm thời.",
      "Kết tập là một hình thức liên kết đặc biệt mô hình hóa mối quan hệ toàn phần bộ phận giữa một tập hợp (tổng thể) và các bộ phận của nó với thời gian sống trùng hợp của tổng thể.",
      "Mối quan hệ phụ thuộc biểu thị mối quan hệ ngữ nghĩa giữa các phần tử mô hình, trong đó sự phụ thuộc thể hiện sự tham gia của một thành phần này trong bối cảnh của một thành phần khác",
      "Thành phần là một hình thức liên kết đặc biệt mô hình hóa mối quan hệ toàn phần giữa một tổng thể và các bộ phận của nó. Đối tượng được bao gồm không thể được chia sẻ với các đối tượng khác và bị huỷ cùng với đối tượng chứa nó."
    ],
    "ans": 1,
    "hint": "Phân biệt Aggregation (tồn tại độc lập) với Composition (huỷ cùng nhau).",
    "exp": "Phát biểu SAI là <b>Kết tập là một hình thức liên kết đặc biệt mô hình hóa mối quan hệ toàn phần bộ phận giữa một tập hợp (tổng thể) và các bộ phận của nó với thời gian sống trùng hợp của tổng thể.</b> (đây là đặc trưng của Composition, không phải Aggregation)."
  },
  {
    "id": "old_m25_47",
    "chapter": 6,
    "topic": "Hạn chế của DFD",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 47",
    "type": "mc",
    "kind": "theory",
    "q": "Một hệ thống xử lý đơn hàng được mô hình hóa bằng DFD. Trong vận hành, chức năng A xử lý dữ liệu và chức năng B nhận kết quả từ A để tiếp tục xử lý, nhưng thỉnh thoảng B nhận dữ liệu “trễ/thiếu”, dẫn đến mất dữ liệu và nhóm phải bổ sung cơ chế đệm ở triển khai. Hạn chế nào của DFD đã góp phần trực tiếp dẫn đến vấn đề này?",
    "opts": [
      "DFD không chỉ rõ đầu vào/đầu ra để thực hiện một chức năng (ví dụ chức năng B)",
      "DFD không xác định rõ các hướng thực hiện",
      "DFD bắt buộc phải thể hiện các thủ tục logic nên khó mô hình hóa hệ thống thực tế",
      "DFD không xác định sự đồng bộ giữa các chức năng/mô-đun xử lý và nhận dữ liệu"
    ],
    "ans": 3,
    "hint": "DFD mô tả luồng dữ liệu nhưng không biểu diễn thời gian/đồng bộ.",
    "exp": "Đáp án đúng: <b>DFD không xác định sự đồng bộ giữa các chức năng/mô-đun xử lý và nhận dữ liệu</b>. Biểu đồ luồng dữ liệu (DFD) chỉ mô tả dữ liệu đi qua các tiến trình nào chứ không thể hiện trình tự thời gian, điều kiện kích hoạt hay cơ chế phối hợp tốc độ giữa bên gửi và bên nhận. Vì vậy, khi thiết kế hệ thống thực tế, nhóm phải bổ sung sơ đồ điều khiển, trình tự hoặc cơ chế hàng đợi/bộ đệm."
  },
  {
    "id": "old_m25_48",
    "chapter": 7,
    "topic": "Biểu đồ giao tiếp UML",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 48",
    "type": "mc",
    "kind": "theory",
    "q": "Hoàn chỉnh phát biểu sau: “... là cách biểu diễn tốt để mô tả hành vi của một số đối tượng. Nó rất tốt để mô tả hành vi liên quan đến một số đối tượng hợp tác với nhau không cần biểu diễn rõ trình tự thời gian.”",
    "opts": [
      "Biểu đồ trạng thái",
      "Biểu đồ giao tiếp",
      "Biểu đồ trình tự",
      "Biểu đồ hoạt động"
    ],
    "ans": 1,
    "hint": "Nhấn mạnh liên kết hợp tác giữa đối tượng thay vì trục thời gian.",
    "exp": "Khái niệm tương ứng là <b>Biểu đồ giao tiếp</b> (Communication Diagram)."
  },
  {
    "id": "old_m25_49",
    "chapter": 2,
    "topic": "Các pha trong Waterfall",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 49",
    "type": "mc",
    "kind": "theory",
    "q": "Trong mô hình Waterfall, giai đoạn nào sau đây bắt đầu muộn nhất?",
    "opts": [
      "Phân tích yêu cầu",
      "Kiểm thử phần mềm",
      "Thiết kế chương trình",
      "Lập trình"
    ],
    "ans": 1,
    "hint": "Kiểm thử chỉ bắt đầu sau khi đã lập trình xong.",
    "exp": "Giai đoạn bắt đầu muộn nhất là <b>Kiểm thử phần mềm</b>."
  },
  {
    "id": "old_m25_50",
    "chapter": 5,
    "topic": "Lệnh git status",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 50",
    "type": "mc",
    "kind": "theory",
    "q": "Lệnh git status trong Git thường được dùng để làm gì?",
    "opts": [
      "Kiểm tra trạng thái hiện tại của working directory",
      "Cập nhật trạng thái từ remote repository về local",
      "Hiển thị toàn bộ trạng thái của một commit cụ thể",
      "Gộp hai nhánh cùng trạng thái lại với nhau"
    ],
    "ans": 0,
    "hint": "Xem các tệp đã sửa, đã stage hay chưa theo dõi.",
    "exp": "Lệnh <code>git status</code> dùng để <b>Kiểm tra trạng thái hiện tại của working directory</b>."
  },
  {
    "id": "old_m25_51",
    "chapter": 1,
    "topic": "Ba thành phần chính của CNPM",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 51",
    "type": "mc",
    "kind": "theory",
    "q": "Ba thành phần chính của công nghệ phần mềm là gì?",
    "opts": [
      "Con người, quy trình, công cụ",
      "Phần mềm, phần cứng, cơ sở dữ liệu",
      "Mã nguồn, hệ điều hành, giao diện",
      "Thiết kế, lập trình, kiểm thử"
    ],
    "ans": 0,
    "hint": "People, Process, Tools.",
    "exp": "Ba thành phần chính là <b>Con người, quy trình, công cụ</b>."
  },
  {
    "id": "old_m25_52",
    "chapter": 2,
    "topic": "Mô hình tăng trưởng",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 52",
    "type": "mc",
    "kind": "theory",
    "q": "Mô hình nào trong vòng đời phần mềm chia dự án thành các phần nhỏ hơn và phát triển từng phần một cách tuần tự?",
    "opts": [
      "Mô hình thác nước",
      "Mô hình Agile",
      "Mô hình xoắn ốc",
      "Mô hình tăng trưởng"
    ],
    "ans": 3,
    "hint": "Chia hệ thống thành nhiều phần nhỏ phát triển dần.",
    "exp": "Đáp án đúng: <b>Mô hình tăng trưởng</b>. Mô hình tăng trưởng (Incremental) chia hệ thống thành các phần nhỏ (increments) rồi xây dựng, kiểm thử và bàn giao lần lượt từng phần nối tiếp nhau. Khác với thác nước bàn giao một lần vào cuối dự án hay xoắn ốc nhấn mạnh vòng lặp phân tích rủi ro, mô hình này giúp đưa chức năng lõi vào sử dụng sớm."
  },
  {
    "id": "old_m25_53",
    "chapter": 6,
    "topic": "Yêu cầu phi chức năng hiệu năng",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 53",
    "type": "mc",
    "kind": "theory",
    "q": "Một công ty phát triển một ứng dụng cho tài xế và khách hàng. Hệ thống phải đảm bảo việc phân công tài xế tối ưu dựa trên khoảng cách và thời gian. Tuy nhiên, khi số lượng người dùng tăng lên, việc phân công trở nên không ổn định: một số khách hàng không được ghép chuyến dù có tài xế ở gần. Yêu cầu phi chức năng nào là quan trọng nhất khi kiểm thử hiệu năng và khả năng chịu tải của hệ thống?",
    "opts": [
      "Độ trễ và thông lượng của hệ thống",
      "Sự hài lòng của tài xế",
      "Giao diện người dùng",
      "Tính khả dụng"
    ],
    "ans": 0,
    "hint": "Kiểm thử hiệu năng và tải đo tốc độ phản hồi và số yêu cầu/giây.",
    "exp": "Yêu cầu quan trọng nhất là <b>Độ trễ và thông lượng của hệ thống</b>."
  },
  {
    "id": "old_m25_54",
    "chapter": 8,
    "topic": "Tài liệu nội bộ mã nguồn",
    "source": "Đề CK 20252 · Đề mẫu A-32 · Câu 54",
    "type": "mc",
    "kind": "theory",
    "q": "Tài liệu nội bộ trong mã nguồn bao gồm thành phần nào?",
    "opts": [
      "Các chú thích trực tiếp trong mã nguồn.",
      "Sách hướng dẫn sử dụng vận hành in riêng cho khách hàng.",
      "Hợp đồng pháp lý giữa công ty và lập trình viên.",
      "Báo cáo tiến độ hàng tuần gửi cho quản lý dự án."
    ],
    "ans": 0,
    "hint": "Tài liệu nằm ngay bên trong file source code.",
    "exp": "Đáp án đúng: <b>Các chú thích trực tiếp trong mã nguồn.</b> Tài liệu nội bộ (in-line/internal documentation) nằm ngay bên trong mã nguồn như comment giải thích logic phức tạp, docstring mô tả hàm hoặc quy ước tham số nhằm hỗ trợ lập trình viên bảo trì. Sách hướng dẫn người dùng, hợp đồng hay báo cáo tiến độ đều là tài liệu bên ngoài mã nguồn."
  },
  {
    "id": "old_g24_01",
    "chapter": 6,
    "topic": "Yêu cầu chức năng và phi chức năng",
    "source": "Đề CK 20221 · #3ee9a9 · Đề GK 20242 · IT4082 · Câu 1",
    "type": "mc",
    "kind": "theory",
    "q": "Lựa chọn nào dưới đây để chỉ một yêu cầu chức năng của hệ thống?",
    "opts": [
      "Không lựa chọn nào đúng",
      "Tính khả chuyển của hệ thống",
      "Tính đúng đắn của hệ thống",
      "Khả năng bảo trì được"
    ],
    "ans": 0,
    "hint": "Khả chuyển, đúng đắn, bảo trì đều là yêu cầu phi chức năng.",
    "exp": "Cả ba thuộc tính khả chuyển, đúng đắn và khả trì đều là yêu cầu phi chức năng (chất lượng), do đó đáp án đúng là <b>Không lựa chọn nào đúng</b>."
  },
  {
    "id": "old_g24_02",
    "chapter": 1,
    "topic": "Mục tiêu của CNPM",
    "source": "Đề GK 20242 · IT4082 · Câu 2",
    "type": "mc",
    "kind": "theory",
    "q": "Công nghệ phần mềm giúp giải quyết câu hỏi nào sau đây:",
    "opts": [
      "Làm thế nào để đảm bảo phần mềm có độ tin cậy cao, chất lượng tốt?",
      "Làm thế nào để đảm bảo phần mềm giao diện đẹp, dễ nhìn, dễ dùng?",
      "Làm thế nào để dự án thành công đúng thời hạn và không vượt quá chi phí ban đầu?",
      "Làm thế nào để đảm bảo phần mềm đáp ứng được các yêu cầu của khách hàng mà không vượt quá chi phí đưa ra?"
    ],
    "ans": 3,
    "hint": "Nhấn mạnh đáp ứng yêu cầu trong giới hạn chi phí.",
    "exp": "Theo chuẩn đề IT4082, CNPM trả lời câu hỏi <b>Làm thế nào để đảm bảo phần mềm đáp ứng được các yêu cầu của khách hàng mà không vượt quá chi phí đưa ra?</b>"
  },
  {
    "id": "old_g24_03",
    "chapter": 6,
    "topic": "Các bên liên quan",
    "source": "Đề CK 20221 · #e62904 · Đề GK 20242 · IT4082 · Câu 3",
    "type": "mc",
    "kind": "theory",
    "q": "Nhóm phát triển phần mềm cần phải hiểu .......",
    "opts": [
      "Mong đợi của khách hàng, tổ chức của khách hàng, của người dùng cuối sản phẩm phần mềm về phần mềm",
      "Mong đợi của khách hàng và tổ chức của khách hàng nơi họ làm việc về phần mềm",
      "Mong đợi của người dùng về phần mềm",
      "Mong đợi của khách hàng về phần mềm"
    ],
    "ans": 0,
    "hint": "Hiểu đầy đủ cả khách hàng, tổ chức và người dùng cuối.",
    "exp": "Nhóm phát triển cần hiểu <b>Mong đợi của khách hàng, tổ chức của khách hàng, của người dùng cuối sản phẩm phần mềm về phần mềm</b>."
  },
  {
    "id": "old_g24_04",
    "chapter": 2,
    "topic": "Mô hình thác nước cổ điển",
    "source": "Đề CK 20221 · #d75b98 · Đề GK 20242 · IT4082 · Câu 4",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào sau đây đúng cho mô hình thác nước?",
    "opts": [
      "Vòng đời phát triển liên quan đến khách hàng để cải thiện năng suất và giảm rủi ro thay đổi",
      "Việc phát triển phần mềm được thực hiện tuần tự, kết quả của giai đoạn trước được sử dụng làm đầu vào cho giai đoạn tiếp theo và không thể quay lại các giai đoạn trước",
      "Vòng đời phát triển là một chuỗi các giai đoạn tuyến tính , trong đó đầu ra của giai đoạn trước được sử dụng làm đầu vào của giai đoạn hiện tại và có thể quay lại các giai đoạn trước để sửa đổi hoặc sửa lỗi (nếu có)",
      "Một ứng dụng được chia thành nhiều phần khác nhau, mỗi phần được phát triển độc lập với nhau, các bản phát hành của sản phẩm được taọ ra bởi sự tích hợp dần dần của các bộ phận này"
    ],
    "ans": 1,
    "hint": "Các giai đoạn thực hiện tuần tự và không quay lui.",
    "exp": "Mô tả đúng mô hình thác nước cổ điển là <b>Việc phát triển phần mềm được thực hiện tuần tự, kết quả của giai đoạn trước được sử dụng làm đầu vào cho giai đoạn tiếp theo và không thể quay lại các giai đoạn trước</b>."
  },
  {
    "id": "old_g24_05",
    "chapter": 7,
    "topic": "Quan hệ Aggregation trong UML",
    "source": "Đề GK 20242 · IT4082 · Câu 5",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào sau đây về biểu đồ class sau là đúng?",
    "opts": [
      "A là một phần của B",
      "Cấu trúc các object tạo từ các quan hệ này tạo ra một cấu trúc cây",
      "Nếu một thể hiện của A bị xoá, thể hiện của B liên kết với A qua quan hệ này không bị ảnh hưởng",
      "Nếu một thể hiện của A bị xoá, thể hiện của B liên kết với A qua quan hệ này cũng bị xoá theo",
      "Nếu một thể hiện của B bị xoá, thể hiện của A liên kết với B qua quan hệ này cũng bị xoá theo"
    ],
    "ans": 2,
    "hint": "Hình thoi rỗng ở đầu A: A là tổng thể, B là bộ phận yếu.",
    "exp": "Trong quan hệ kết tập (Aggregation), B tồn tại độc lập với A: <b>Nếu một thể hiện của A bị xoá, thể hiện của B liên kết với A qua quan hệ này không bị ảnh hưởng</b>.",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:320px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"24\" y=\"24\" width=\"96\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"72.0\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">A</text><line x1=\"24\" y1=\"46\" x2=\"120\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"200\" y=\"24\" width=\"96\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"248.0\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">B</text><line x1=\"200\" y1=\"46\" x2=\"296\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1\"/><polygon points=\"120,50 132,42 144,50 132,58\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"144\" y1=\"50\" x2=\"200\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/></svg>",
      "caption": "Biểu đồ lớp gốc (Câu 5 — Đề GK 20242 · IT4082)"
    }
  },
  {
    "id": "old_g24_06",
    "chapter": 4,
    "topic": "Khái niệm rủi ro dự án",
    "source": "Đề GK 20242 · IT4082 · Câu 6",
    "type": "mc",
    "kind": "theory",
    "q": "Một yếu tố không biết trước mà khi nó xảy ra thì có thể ảnh hưởng đến việc hoàn thành các mục tiêu của dự án?",
    "opts": [
      "Chất lượng phần mềm",
      "Trạng thái dự án",
      "Cấu hình hệ thống",
      "Rủi ro dự án"
    ],
    "ans": 3,
    "hint": "Yếu tố không chắc chắn ảnh hưởng mục tiêu dự án.",
    "exp": "Đáp án đúng: <b>Rủi ro dự án</b>. Rủi ro (risk) là sự kiện hoặc điều kiện không chắc chắn nhưng nếu xảy ra sẽ gây tác động tích cực hoặc tiêu cực đến các mục tiêu như tiến độ, chi phí hay chất lượng. Do đó, quản lý dự án cần nhận diện, đánh giá xác suất – mức độ ảnh hưởng và chuẩn bị phương án ứng phó từ sớm."
  },
  {
    "id": "old_g24_07",
    "chapter": 5,
    "topic": "Thành phần cấu hình phần mềm",
    "source": "Đề CK 20221 · #410076 · Đề GK 20242 · IT4082 · Câu 7",
    "type": "mc",
    "kind": "theory",
    "q": "Một cấu hình PM thường gồm:",
    "opts": [
      "Tài liệu (Document)",
      "Chương trình (code)",
      "Tất cả các thành phần trên",
      "Dữ liệu Data"
    ],
    "ans": 2,
    "hint": "Gồm mã nguồn, tài liệu và dữ liệu.",
    "exp": "Một cấu hình phần mềm đầy đủ gồm cả chương trình, tài liệu và dữ liệu: <b>Tất cả các thành phần trên</b>."
  },
  {
    "id": "old_g24_08",
    "chapter": 6,
    "topic": "Quan hệ include trong UML",
    "source": "Đề GK 20242 · IT4082 · Câu 8",
    "type": "mc",
    "kind": "theory",
    "q": "Trong sơ đồ use-case của UML, một usecase A bao gồm (includes) một usecase B có nghĩa là:",
    "opts": [
      "B được thực hiện đầu tiên sau đó A sẽ được thực hiện",
      "B không thể được thực hiện mà không có A",
      "Hành vi của B luôn phải được chèn vào hành vi của A",
      "Hành vi của A luôn phải được chèn vào hành vi của B"
    ],
    "ans": 2,
    "hint": "A include B nghĩa là hành vi B luôn được chèn vào A.",
    "exp": "Theo chuẩn UML 2.x (và đề GK 20231 Q-2, đề mẫu 20252 Câu 8), khi A include B thì <b>Hành vi của B luôn phải được chèn vào hành vi của A</b>. Lưu ý đính chính: đáp án gốc trên Moodle IT4082 GK 20242 bị chấm nhầm sang phương án &quot;B không thể được thực hiện mà không có A&quot; (thực tế phải là A không thể thiếu B)."
  },
  {
    "id": "old_g24_09",
    "chapter": 6,
    "topic": "Tổng quát hóa giữa Use Case",
    "source": "Đề GK 20242 · IT4082 · Câu 9",
    "type": "mc",
    "kind": "theory",
    "q": "Trong sơ đồ use-case của UML, mối quan hệ tổng quát hoá (generalization relationship) giữa usecase A và usecase B (được hiểu là B là một trường hợp đặc biệt của A) có nghĩa là:",
    "opts": [
      "B kế thừa tất cả các mối quan hệ từ A",
      "B có thể được thực thi thay vì A",
      "A kế thừa tất cả các mối quan hệ từ B",
      "A không được trừu tượng"
    ],
    "ans": 0,
    "hint": "B là trường hợp đặc biệt (lớp con) của A.",
    "exp": "B kế thừa đặc tính và liên kết của A: <b>B kế thừa tất cả các mối quan hệ từ A</b>."
  },
  {
    "id": "old_g24_10",
    "chapter": 6,
    "topic": "Yêu cầu phi chức năng",
    "source": "Đề GK 20242 · IT4082 · Câu 10",
    "type": "mc",
    "kind": "theory",
    "q": "Yêu cầu phi chức năng nào phù hợp với quan điểm của đội phát triển về một sản phẩm phần mềm?",
    "opts": [
      "Tính linh hoạt",
      "Tính kiểm thử được",
      "Tính sử dụng được",
      "Tính sẵn có"
    ],
    "ans": 1,
    "hint": "Chọn thuộc tính quan trọng nhất đối với đội lập trình/QA.",
    "exp": "Từ góc nhìn đội phát triển, thuộc tính phù hợp nhất là <b>Tính kiểm thử được</b>."
  },
  {
    "id": "old_g24_11",
    "chapter": 7,
    "topic": "Phân loại quan hệ UML",
    "source": "Đề GK 20242 · IT4082 · Câu 11",
    "type": "mc",
    "kind": "theory",
    "q": "Quan hệ kết tập (aggregation) trong biểu đồ class là một trường hợp đặc biệt của .....",
    "opts": [
      "composition",
      "association",
      "realization",
      "generalization"
    ],
    "ans": 1,
    "hint": "Aggregation là dạng đặc biệt của Association.",
    "exp": "Aggregation (kết tập) là trường hợp đặc biệt của <b>association</b>."
  },
  {
    "id": "old_g24_12",
    "chapter": 7,
    "topic": "Quy trình thiết kế giao diện",
    "source": "Đề CK 20221 · #470016 · Đề GK 20242 · IT4082 · Câu 12",
    "type": "mc",
    "kind": "theory",
    "q": "Mô tả nào sau đây không phải là một hoạt động chính trong quy trình thiết kế giao diện người dùng?",
    "opts": [
      "User analysis (Tìm hiểu người dùng sẽ làm gì với hệ thống)",
      "System prototyping (Phát triển một loạt các bản mẫu để thử nghiệm)",
      "Interface evaluation (Thử nghiệm các bản mẫu cùng với người dùng)",
      "Interface programming (Lập trình giao diện)"
    ],
    "ans": 3,
    "hint": "Phân biệt pha thiết kế UI với pha lập trình.",
    "exp": "Hoạt động không thuộc thiết kế UI là <b>Interface programming (Lập trình giao diện)</b>."
  },
  {
    "id": "old_g24_13",
    "chapter": 7,
    "topic": "Cohesion và Coupling",
    "source": "Đề GK 20242 · IT4082 · Câu 13",
    "type": "mc",
    "kind": "theory",
    "q": "Mối quan hệ thường thấy giữa độ kết dính (cohesion) và tính liên kết (coupling) là gì?",
    "opts": [
      "Khi độ kết dính tăng, độ liên kết sẽ giảm",
      "Khi độ kết dính tăng, độ liên kết cũng tăng",
      "Không có mối liên quan cụ thể nào giữa độ kết dính và tính liên kết"
    ],
    "ans": 0,
    "hint": "Thiết kế tốt hướng tới kết dính cao, liên kết lỏng.",
    "exp": "Xu hướng thường thấy là <b>Khi độ kết dính tăng, độ liên kết sẽ giảm</b>."
  },
  {
    "id": "old_g24_14",
    "chapter": 7,
    "topic": "Thuộc tính của Association",
    "source": "Đề GK 20242 · IT4082 · Câu 14",
    "type": "mc",
    "kind": "theory",
    "q": "Thông tin nào sau đây có thể thêm vào các quan hệ associations trong class diagram",
    "opts": [
      "Tên của quan hệ có thể có thêm các kí hiệu chỉ phạm vi truy cập",
      "Tất cả các đáp án",
      "Mũi tên ở một đầu để chỉ chiều của quan hệ",
      "Multiplicity ở hai đầu của association"
    ],
    "ans": 1,
    "hint": "Tên, chiều điều hướng và bội số đều gắn được trên association.",
    "exp": "Tất cả thông tin trên đều hợp lệ: <b>Tất cả các đáp án</b>."
  },
  {
    "id": "old_g24_15",
    "chapter": 3,
    "topic": "Tuyên ngôn Agile",
    "source": "Đề CK 20221 · #8cc5d3 · Đề GK 20242 · IT4082 · Câu 15",
    "type": "mc",
    "kind": "theory",
    "q": "Lựa chọn nào sau đây đúng là một giá trị trong những Tuyên ngôn về Agile?",
    "opts": [
      "Đáp ứng sự thay đổi dựa trên tài liệu toàn diện",
      "Cộng tác với khách hàng trong quá trình đàm phán hợp",
      "Các cá nhân và tương tác giữa các cá nhân để tuân thủ kế hoạch",
      "Phần mềm làm việc dựa trên các quy trình và công cụ"
    ],
    "ans": 2,
    "hint": "Mục tiêu so sánh cá nhân & tương tác với quy trình/công cụ.",
    "exp": "Theo đáp án gốc trên Moodle IT4082 GK 20242: <b>Các cá nhân và tương tác giữa các cá nhân để tuân thủ kế hoạch</b>. (Lưu ý dịch thuật: bản gốc tiếng Anh là &quot;Individuals and interactions over processes and tools&quot;)."
  },
  {
    "id": "old_g24_16",
    "chapter": 4,
    "topic": "Tam giác ràng buộc dự án",
    "source": "Đề GK 20242 · IT4082 · Câu 16",
    "type": "mc",
    "kind": "theory",
    "q": "Các ràng buộc của quản lý dự án?",
    "opts": [
      "Tinh thần làm việc của các thành viên cao, lợi nhuận cao.",
      "Cân bằng giữa các yếu tố: thời gian, chi phí, chất lượng sản phẩm.",
      "Dự án được triển khai bằng một quy trình công phu với người quản lý quyết đoán, tin cậy.",
      "Tìm nhân lực phù hợp và một nhà đầu tư chính."
    ],
    "ans": 1,
    "hint": "Ba ràng buộc kinh điển của quản lý dự án.",
    "exp": "Đáp án đúng: <b>Cân bằng giữa các yếu tố: thời gian, chi phí, chất lượng sản phẩm.</b> Đây là bộ ba ràng buộc kinh điển (Triple Constraint / tam giác quản lý dự án): thay đổi một yếu tố như rút ngắn thời gian hoặc nâng chuẩn chất lượng thường buộc phải điều chỉnh chi phí hoặc phạm vi tương ứng. Các lựa chọn còn lại chỉ là mong muốn nhân sự hay phong cách quản trị chứ không phải ràng buộc cốt lõi."
  },
  {
    "id": "old_g24_17",
    "chapter": 4,
    "topic": "Đặc điểm giai đoạn đầu dự án",
    "source": "Đề GK 20242 · IT4082 · Câu 17",
    "type": "mc",
    "kind": "theory",
    "q": "Điều nào sau đây không đúng về giai đoạn đầu của dự án?",
    "opts": [
      "Các bên liên quan có ảnh hưởng tối đa trong giai đoạn này",
      "Chi phí liên quan khi bắt đầu dự án là cao nhất",
      "Tất cả các câu trả lời đều đúng",
      "Sự không chắc chắn cao nhất là ở giai đoạn này của dự án"
    ],
    "ans": 1,
    "hint": "Đầu dự án rủi ro/bất định cao nhưng chi phí thực hiện còn thấp.",
    "exp": "Nhận định KHÔNG đúng là <b>Chi phí liên quan khi bắt đầu dự án là cao nhất</b>."
  },
  {
    "id": "old_g24_18",
    "chapter": 7,
    "topic": "Biểu đồ triển khai UML",
    "source": "Đề GK 20242 · IT4082 · Câu 18",
    "type": "mc",
    "kind": "theory",
    "q": "Một node trên biểu đồ deployment có thể là những lựa chọn nào sau đây?",
    "opts": [
      "Tất cả các đáp án",
      "Môi trường thực thi",
      "Máy tính",
      "Các tệp mã máy (binary files)",
      "Thiết bị (device)"
    ],
    "ans": 0,
    "hint": "Node có thể là thiết bị phần cứng, máy tính, môi trường thực thi...",
    "exp": "Theo đáp án chuẩn đề IT4082 GK 20242: <b>Tất cả các đáp án</b>. (Lưu ý học thuật: tệp mã máy thường biểu diễn bằng artifact đặt trong node)."
  },
  {
    "id": "old_g24_19",
    "chapter": 4,
    "topic": "Ràng buộc của dự án",
    "source": "Đề GK 20242 · IT4082 · Câu 19",
    "type": "mc",
    "kind": "theory",
    "q": "Lựa chọn đáp án không phải là ràng buộc của một dự án.",
    "opts": [
      "Phạm vi dự án",
      "Tài nguyên dự án",
      "Đội nhóm phát triển",
      "Ngân sách dự án"
    ],
    "ans": 2,
    "hint": "Phạm vi, tài nguyên, ngân sách là ràng buộc cốt lõi.",
    "exp": "Lựa chọn không thuộc danh sách ràng buộc trong đề là <b>Đội nhóm phát triển</b>."
  },
  {
    "id": "old_g24_20",
    "chapter": 6,
    "topic": "Ký hiệu trong DFD",
    "source": "Đề GK 20242 · IT4082 · Câu 20",
    "type": "mc",
    "kind": "theory",
    "q": "Trong lược đồ DFDs, các tương tác giữa người dùng với hệ thống được biểu thị bằng:",
    "opts": [
      "Khoanh tròn",
      "Mũi tên",
      "Tam giác",
      "Hình chữ nhật"
    ],
    "ans": 0,
    "hint": "Theo đáp án chuẩn đề IT4082 trên LMS.",
    "exp": "Theo đáp án chuẩn trên Moodle IT4082 GK 20242: <b>Khoanh tròn</b>. (Lưu ý đính chính: theo chuẩn DFD cổ điển, hình chữ nhật = tác nhân ngoài, hình tròn/oval = tiến trình, mũi tên = luồng dữ liệu)."
  },
  {
    "id": "old_g24_21",
    "chapter": 7,
    "topic": "Coupling giữa hai lớp",
    "source": "Đề GK 20242 · IT4082 · Câu 21",
    "type": "mc",
    "kind": "theory",
    "q": "Trong thiết kế hướng đối tượng, phát biểu nào sau đây không thể hiện sự liên kết (coupling) giữa hai class A và B?",
    "opts": [
      "A là lớp con của B",
      "Không lựa chọn nào đúng",
      "A có một thuộc tính tham chiếu tới B",
      "Phương thức của A có tham số tham chiếu tới B",
      "A có gọi tới một phương thức của B thông qua một biến cục bộ tham chiếu tới B"
    ],
    "ans": 1,
    "hint": "Kế thừa, thuộc tính, tham số, biến cục bộ đều tạo liên kết.",
    "exp": "Tất cả bốn trường hợp (kế thừa, thuộc tính tham chiếu, tham số phương thức và biến cục bộ gọi phương thức) đều tạo coupling giữa hai lớp A và B, nên đáp án là <b>Không lựa chọn nào đúng</b>."
  },
  {
    "id": "old_g24_22",
    "chapter": 3,
    "topic": "Vai trò Scrum Master",
    "source": "Đề GK 20242 · IT4082 · Câu 22, 29",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào sau đây đúng về Scrum Master trong mô hình Agile Scrum khi phát triển phần mềm",
    "opts": [
      "Là người quản lý dự án (PM)",
      "Là một thành viên của đội dự án, có am hiểu về quy trình Agile Scrum, đóng vai trò điều phối, tương tác với các thành viên khác để hoàn thành kế hoạch",
      "Là QA Leader",
      "Là đại diện từ phía khách hàng"
    ],
    "ans": 1,
    "hint": "Scrum Master điều phối, hỗ trợ nhóm tuân thủ quy trình Scrum.",
    "exp": "Đáp án đúng: <b>Là một thành viên của đội dự án, có am hiểu về quy trình Agile Scrum, đóng vai trò điều phối, tương tác với các thành viên khác để hoàn thành kế hoạch</b>. Scrum Master là người lãnh đạo phục vụ (servant-leader) giúp đội hiểu đúng Scrum, tháo gỡ trở ngại và tạo môi trường làm việc hiệu quả. Vai trò này không phải PM chỉ huy truyền thống, không phải QA Leader và cũng không phải đại diện khách hàng (Product Owner mới đại diện tiếng nói nghiệp vụ)."
  },
  {
    "id": "old_g24_23",
    "chapter": 3,
    "topic": "Thời lượng Sprint",
    "source": "Đề GK 20242 · IT4082 · Câu 23",
    "type": "mc",
    "kind": "theory",
    "q": "Độ dài tối đa của một Sprint trong Scrum nên là bao nhiêu?",
    "opts": [
      "6 tuần",
      "8 tuần",
      "4 tuần",
      "1 tuần"
    ],
    "ans": 2,
    "hint": "Theo Scrum Guide, tối đa 1 tháng.",
    "exp": "Độ dài tối đa của một Sprint là <b>4 tuần</b>."
  },
  {
    "id": "old_g24_24",
    "chapter": 2,
    "topic": "Khái niệm vòng đời phần mềm",
    "source": "Đề GK 20242 · IT4082 · Câu 24",
    "type": "mc",
    "kind": "theory",
    "q": "Định nghĩa nào mô tả đúng nhất về vòng đời phần mềm?",
    "opts": [
      "Là một giai đoạn bắt đầu từ ý tưởng ban đầu về sản phẩm phần mềm đến việc vận hành và bảo trì phần mềm và kết thúc nếu phần mềm không được hỗ trợ",
      "Là khoảng thời gian phần mềm được phát triển",
      "Là khoảng thời gian phần mềm được vận hành và bảo trì",
      "Là một quá trình phân tích và thiết kế phần mềm"
    ],
    "ans": 0,
    "hint": "Từ ý tưởng ban đầu cho tới khi ngừng hỗ trợ.",
    "exp": "Đáp án đúng: <b>Là một giai đoạn bắt đầu từ ý tưởng ban đầu về sản phẩm phần mềm đến việc vận hành và bảo trì phần mềm và kết thúc nếu phần mềm không được hỗ trợ</b>. Vòng đời phần mềm (SDLC) bao trùm toàn bộ hành trình từ lúc hình thành ý tưởng, khảo sát, phân tích, thiết kế, cài đặt, kiểm thử, triển khai vận hành, bảo trì cho tới khi ngừng hỗ trợ (retire). Ba phương án còn lại chỉ đề cập một phần nhỏ của vòng đời."
  },
  {
    "id": "old_g24_25",
    "chapter": 6,
    "topic": "Bước đầu phân tích yêu cầu",
    "source": "Đề GK 20242 · IT4082 · Câu 25",
    "type": "mc",
    "kind": "theory",
    "q": "Đâu là bước đầu tiên trong quá trình phân tích yêu cầu phần mềm?",
    "opts": [
      "Thu thập các yêu cầu",
      "Xác định các bên liên quan trong hệ thống",
      "Tất cả các lựa chọn trên đều đúng",
      "Liệt kê các yêu cầu"
    ],
    "ans": 1,
    "hint": "Phải biết ai liên quan trước khi phỏng vấn/thu thập.",
    "exp": "Đáp án đúng: <b>Xác định các bên liên quan trong hệ thống</b>. Trước khi thu thập hay liệt kê yêu cầu, nhóm phân tích phải biết rõ những ai bị ảnh hưởng hoặc có quyền quyết định đối với hệ thống (stakeholders: người dùng cuối, quản lý, vận hành, khách hàng). Xác định thiếu stakeholder dễ dẫn tới bỏ sót yêu cầu nghiệp vụ quan trọng ngay từ đầu."
  },
  {
    "id": "old_g24_26",
    "chapter": 5,
    "topic": "Thay đổi của phần mềm",
    "source": "Đề GK 20242 · IT4082 · Câu 26",
    "type": "mc",
    "kind": "theory",
    "q": "Phần mềm được phát triển theo thời gian và liên tục có những thay đổi. Thay đổi đó là:",
    "opts": [
      "Thay đổi về yêu cầu nghiệp vụ, về công nghệ sử dụng",
      "Tất cả các thành phần trên",
      "Thay đổi tỏng kế hoạch phát triển PM",
      "Thay đổi về yêu cầu người dùng dẫn tới thay đổi về chương trình, dữ liệu và tài liệu"
    ],
    "ans": 1,
    "hint": "Yêu cầu nghiệp vụ, kế hoạch và tài liệu đều biến đổi theo thời gian.",
    "exp": "Đáp án đúng: <b>Tất cả các thành phần trên</b>. Trong thực tế, tiến hóa phần mềm không chỉ xoay quanh việc sửa mã nguồn mà kéo theo thay đổi đồng bộ ở yêu cầu nghiệp vụ, công nghệ, kế hoạch dự án, dữ liệu và tài liệu liên quan. Vì vậy các kỹ thuật quản lý thay đổi và quản lý cấu hình phải bao quát mọi tạo tác của dự án."
  },
  {
    "id": "old_g24_27",
    "chapter": 7,
    "topic": "Khái niệm mô hình người dùng",
    "source": "Đề GK 20242 · IT4082 · Câu 27",
    "type": "mc",
    "kind": "theory",
    "q": "Mô tả nào sau đây phù hợp với khái niệm ”mô hình người dùng”?",
    "opts": [
      "Một nhận thức thiết kế của các mô hình sử dụng",
      "Hình ảnh nhận thức của người dùng về giao diện",
      "Một hồ sơ của tất cả người dùng cuối của hệ thống",
      "Giao diện ”nhìn và cảm nhận” cùng với thông tin hỗ trợ mô tả cú pháp và ngữ nghĩa giao diện"
    ],
    "ans": 2,
    "hint": "Hồ sơ đặc tả các nhóm người dùng cuối.",
    "exp": "Theo đáp án chuẩn đề IT4082: <b>Một hồ sơ của tất cả người dùng cuối của hệ thống</b>."
  },
  {
    "id": "old_g24_28",
    "chapter": 1,
    "topic": "Định nghĩa CNPM",
    "source": "Đề CK 20221 · #108001 · Đề GK 20242 · IT4082 · Câu 28",
    "type": "mc",
    "kind": "theory",
    "q": "Công nghệ phần mềm được hiểu là một lĩnh vực ...... nhằm phát triển phần mềm.",
    "opts": [
      "Áp dụng các phương pháp luận và các kỹ thuật",
      "Nghiên cứu các quy trình mới, các phương pháp và kỹ thuật liên quan",
      "Tất cả các đáp án",
      "Áp dụng các quy trình một cách có hệ thống"
    ],
    "ans": 2,
    "hint": "Gồm cả nghiên cứu quy trình, phương pháp luận và áp dụng có hệ thống.",
    "exp": "Đáp án đúng: <b>Tất cả các đáp án</b>. Theo IEEE/Pressman, Công nghệ phần mềm vừa nghiên cứu các quy trình, phương pháp, kỹ thuật mới, vừa áp dụng chúng một cách có hệ thống, có kỷ luật để phát triển và bảo trì phần mềm chất lượng cao trong giới hạn thời gian và chi phí. Cả ba ý đều phản ánh một khía cạnh không thể tách rời của lĩnh vực này."
  },
  {
    "id": "old_g24_30",
    "chapter": 5,
    "topic": "Khái niệm SCM",
    "source": "Đề GK 20242 · IT4082 · Câu 30",
    "type": "mc",
    "kind": "theory",
    "q": "Khái niệm Quản lý cấu hình phần mềm (SCM)",
    "opts": [
      "Giúp cho việc kiểm soát tác động của các thây đổi trong xây dựng PM.",
      "Gồm các nguyên tắc và kỹ thuật đánh giá và kiểm soát sự thay đổi đối với các sản phẩm phần mềm trong quá trình kỹ thuật phần mềm.",
      "Gồm các nguyên tắc và kỹ thuật đánh giá và kiểm soát sự thay đổi đối với các sản phẩm phần mềm trong và sau quá trình kỹ thuật phần mềm.",
      "Gồm các nguyên tắc và kỹ thuật đánh giá và kiểm soát sự thay đổi đối với các sản phẩm phần mềm sau quá trình kỹ thuật phần mềm."
    ],
    "ans": 2,
    "hint": "Kiểm soát thay đổi diễn ra cả trong và sau khi xây dựng.",
    "exp": "Đáp án đúng: <b>Gồm các nguyên tắc và kỹ thuật đánh giá và kiểm soát sự thay đổi đối với các sản phẩm phần mềm trong và sau quá trình kỹ thuật phần mềm.</b> Quản lý cấu hình phần mềm (SCM) không kết thúc khi bàn giao sản phẩm mà tiếp tục theo dõi phiên bản, baseline và yêu cầu thay đổi suốt giai đoạn vận hành và bảo trì. Hai phương án chỉ nói riêng “trong” hoặc chỉ “sau” đều bỏ sót một phần vòng đời."
  },
  {
    "id": "old_c19_01",
    "chapter": 2,
    "topic": "Mô hình thác nước",
    "source": "Đề CK 20191 · Đề 1 · Câu 1",
    "type": "mc",
    "kind": "theory",
    "q": "Lựa chọn nào sau đây là giải thích phù hợp nhất với mô hình thác nước “WaterFall Model”?",
    "opts": [
      "Ứng dụng được chia ra thành các đơn vị nhỏ. Sau đó từng đơn vị trong chúng được thiết kế và lập trình tuần tự cái nọ tiếp cái kia.",
      "Việc phát triển hệ thống sẽ được làm theo thứ tự các pha trong tiến trình phần mềm, không quay trở lại công việc ở pha trước của tiến trình.",
      "Một sản phẩm thực nghiệm được sinh ra, và việc kiểm tra các đặc tả yêu cầu và ước lượng được thực hiện trong giai đoạn sớm.",
      "Thời gian phát triển được rút ngắn bởi sự tham gia của người dùng, bằng việc phát triển với ít kĩ sư hơn và bằng việc dùng có hiệu quả các công cụ phát triển."
    ],
    "ans": 1,
    "hint": "Waterfall cổ điển chạy tuyến tính tuần tự giữa các pha.",
    "exp": "Mô hình thác nước cổ điển là <b>Việc phát triển hệ thống sẽ được làm theo thứ tự các pha trong tiến trình phần mềm, không quay trở lại công việc ở pha trước của tiến trình.</b>"
  },
  {
    "id": "old_c19_02",
    "chapter": 9,
    "topic": "Thứ tự các mức kiểm thử",
    "source": "Đề CK 20191 · Đề 1 · Câu 2",
    "type": "mc",
    "kind": "theory",
    "q": "Trong các giai đoạn phát triển phần mềm, thứ tự kiểm thử nào sau đây phù hợp nhất?",
    "opts": [
      "Kiểm thử hệ thống → Kiểm thử tích hợp → Kiểm thử đơn vị",
      "Kiểm thử hệ thống → Kiểm thử đơn vị → Kiểm thử tích hợp",
      "Kiểm thử đơn vị → Kiểm thử tích hợp → Kiểm thử hệ thống",
      "Kiểm thử đơn vị → Kiểm thử hệ thống → Kiểm thử tích hợp"
    ],
    "ans": 2,
    "hint": "Đi từ thành phần nhỏ nhất lên toàn bộ hệ thống.",
    "exp": "Trình tự chuẩn từ dưới lên (bottom-up) là <b>Kiểm thử đơn vị → Kiểm thử tích hợp → Kiểm thử hệ thống</b>."
  },
  {
    "id": "old_c19_03",
    "chapter": 7,
    "topic": "Ý nghĩa giai đoạn thiết kế",
    "source": "Đề CK 20191 · Đề 1 · Câu 3",
    "type": "mc",
    "kind": "theory",
    "q": "Trong quá trình phát triển phần mềm, giai đoạn thiết kế phần mềm có nghĩa là?",
    "opts": [
      "Xây dựng giải pháp cho vấn đề.",
      "Nhận biết vấn đề, bài toán thực tế, các yêu cầu mà người dùng đặt ra.",
      "Xây dựng một hệ thống thực thi được dựa vào thiết kế.",
      "Thẩm định lại tính đúng đắn của giải pháp theo yêu cầu ban đầu đã đặt ra."
    ],
    "ans": 0,
    "hint": "Phân tích xác định cái gì cần làm; Thiết kế xác định làm như thế nào.",
    "exp": "Giai đoạn thiết kế có nhiệm vụ <b>Xây dựng giải pháp cho vấn đề.</b> (Lưu ý đính chính: bản PDF bôi đỏ nhầm phương án &quot;Thẩm định lại...&quot;, thực chất đó là vai trò của kiểm thử/thẩm định)."
  },
  {
    "id": "old_c19_04",
    "chapter": 3,
    "topic": "Đặc trưng mô hình Agile",
    "source": "Đề CK 20191 · Đề 1 · Câu 4",
    "type": "mc",
    "kind": "theory",
    "q": "Mô tả nào phù hợp nhất với mô hình Agile?",
    "opts": [
      "Công việc được thực hiện theo trình tự: lập kế hoạch cơ bản, thiết kế ngoài, thiết kế trong, thiết kế chương trình, lập trình, kiểm thử.",
      "Tập trung vào xây dựng các tài liệu trong tiến trình phát triển.",
      "Nhấn mạnh đặc điểm toán học của yêu cầu.",
      "Dễ dàng thích nghi với các thay đổi xảy ra."
    ],
    "ans": 3,
    "hint": "Giá trị thứ 4 của Tuyên ngôn Agile.",
    "exp": "Đặc trưng nổi bật của Agile là <b>Dễ dàng thích nghi với các thay đổi xảy ra.</b>"
  },
  {
    "id": "old_c19_05",
    "chapter": 2,
    "topic": "Mục đích tạo nguyên mẫu",
    "source": "Đề CK 20191 · Đề 1 · Câu 5",
    "type": "mc",
    "kind": "theory",
    "q": "Lý do khiến nhóm phát triển phần mềm nên tạo nguyên mẫu (prototype)?",
    "opts": [
      "Tạo nguyên mẫu làm sơ sở cho việc viết đặc tả cho sản phẩm.",
      "Tạo nguyên mẫu dùng làm bản kiểm thử cho phần mềm sau này.",
      "Tạo nguyên mẫu giúp hạ thấp chi phí sửa lỗi.",
      "Tất cả các phương án đều đúng."
    ],
    "ans": 3,
    "hint": "Xem xét vai trò nguyên mẫu trong thu thập yêu cầu và phát hiện lỗi sớm.",
    "exp": "Theo đáp án chuẩn đề thi gốc CK 20191: <b>Tất cả các phương án đều đúng.</b> (Lưu ý thêm: với nguyên mẫu loại bỏ, thường không dùng trực tiếp làm sản phẩm kiểm thử cuối cùng)."
  },
  {
    "id": "old_c19_06",
    "chapter": 7,
    "topic": "Đặc trưng thiết kế hướng đối tượng",
    "source": "Đề CK 20191 · Đề 1 · Câu 6",
    "type": "mc",
    "kind": "theory",
    "q": "Trong các tính chất sau, tính chất nào là đặc trưng của thiết kế hướng đối tượng?",
    "opts": [
      "Các đối tượng liên lạc với nhau thông qua các biến dùng chung.",
      "Các đối tượng liên lạc với nhau thông qua trao đổi thông báo.",
      "Các đối tượng độc lập với nhau và không liên lạc.",
      "Các đối tượng chia sẻ với nhau thông qua trạng thái hệ thống tập trung."
    ],
    "ans": 1,
    "hint": "Trong OOP, giao tiếp diễn ra qua message passing (gọi phương thức).",
    "exp": "Đặc trưng cốt lõi của thiết kế hướng đối tượng là <b>Các đối tượng liên lạc với nhau thông qua trao đổi thông báo.</b>"
  },
  {
    "id": "old_c19_07",
    "chapter": 4,
    "topic": "Đặc trưng dự án phần mềm",
    "source": "Đề CK 20191 · Đề 1 · Câu 7",
    "type": "mc",
    "kind": "theory",
    "q": "Các dự án phần mềm có đặc trưng nào cơ bản nhất?",
    "opts": [
      "Người quản lý không cần chuyên môn.",
      "Các thành viên trong đội dự án phải có cùng ý tưởng.",
      "Rất khó tiêu tiền nên thường không giải ngân được.",
      "Phức tạp và sản phẩm ít hữu hình."
    ],
    "ans": 3,
    "hint": "Phần mềm không có hình dạng vật lý dễ đo đếm như xây dựng hay cơ khí.",
    "exp": "Hai đặc trưng cơ bản nhất của dự án phần mềm là <b>Phức tạp và sản phẩm ít hữu hình.</b>"
  },
  {
    "id": "old_c19_08",
    "chapter": 6,
    "topic": "Khái niệm Use Case",
    "source": "Đề CK 20191 · Đề 1 · Câu 8",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào là phù hợp nhất cho usecases?",
    "opts": [
      "Mô tả sự biến đổi trạng thái của hệ thống.",
      "Nguyên mẫu được phát triển để xác định yêu cầu tốt hơn.",
      "Tập hợp các kịch bản mô tả việc sử dụng hệ thống dưới góc nhìn của tác nhân.",
      "Mô tả về môi trường kĩ thuật của hệ thống."
    ],
    "ans": 2,
    "hint": "Use Case gắn liền với tương tác giữa actor và hệ thống.",
    "exp": "Đáp án đúng: <b>Tập hợp các kịch bản mô tả việc sử dụng hệ thống dưới góc nhìn của tác nhân.</b> Use Case tập trung vào yêu cầu chức năng thông qua chuỗi tương tác giữa tác nhân (actor) bên ngoài và hệ thống để đạt được một mục tiêu cụ thể. Biến đổi trạng thái được mô tả bằng State Diagram, còn môi trường kỹ thuật thuộc phần yêu cầu phi chức năng/kiến trúc."
  },
  {
    "id": "old_c19_09",
    "chapter": 2,
    "topic": "Mô hình xoắn ốc (Spiral)",
    "source": "Đề CK 20191 · Đề 1 · Câu 9",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào phù hợp với mô hình phát triển phần mềm xoắn ốc?",
    "opts": [
      "Kết thúc với việc xuất xưởng sản phẩm phần mềm",
      "Nhiều hỗn độn hơn với mô hình gia tăng",
      "Bao gồm việc đánh giá những rủi ro phần mềm trong mỗi vòng lặp",
      "Chỉ phù hợp cho thiết kế phần cứng máy tính"
    ],
    "ans": 2,
    "hint": "Đặc điểm phân biệt Spiral với các mô hình lặp khác.",
    "exp": "Điểm nhấn của mô hình xoắn ốc là <b>Bao gồm việc đánh giá những rủi ro phần mềm trong mỗi vòng lặp</b>."
  },
  {
    "id": "old_c19_10",
    "chapter": 5,
    "topic": "Cấu hình cơ bản (Baseline)",
    "source": "Đề CK 20191 · Đề 1 · Câu 10",
    "type": "mc",
    "kind": "theory",
    "q": "Thành phần của một kế hoạch quản lý cấu hình cho phép thiết lập phạm vi và hướng dẫn cho phiên bản hiện tại của phần mềm?",
    "opts": [
      "Phạm vi (Scope of Software)",
      "Tài liệu tham chiếu (References)",
      "Thành phần cấu hình (Configuration Item)",
      "Cấu hình cơ bản (Baseline)"
    ],
    "ans": 3,
    "hint": "Đường cơ sở làm mốc kiểm soát cho phiên bản hiện tại.",
    "exp": "Theo đáp án chuẩn đề thi gốc CK 20191: <b>Cấu hình cơ bản (Baseline)</b> đóng vai trò mốc chuẩn cho phiên bản hiện hành của phần mềm."
  },
  {
    "id": "old_c19_11",
    "chapter": 7,
    "topic": "Nguyên lý Mở-Đóng (OCP)",
    "source": "Đề CK 20191 · Đề 1 · Câu 11",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào dưới đây mô tả phù hợp nhất cho nguyên lý mở-đóng (OCP) trong các nguyên lý thiết kế cơ bản?",
    "opts": [
      "Các lớp con nên được thiết kế để thay thế được các lớp cha.",
      "Các lớp không được tái sử dụng cùng nhau thì không nên nhóm lại với nhau.",
      "Nhiều giao diện con cụ thể thì tốt hơn một giao diện lớn tổng quát.",
      "Một mô-đun (thành phần) nên được thiết kế thuận tiện cho việc mở rộng nhưng nên đóng cho việc hiệu chỉnh."
    ],
    "ans": 3,
    "hint": "Open-Closed Principle: Open for extension, closed for modification.",
    "exp": "Phát biểu chuẩn của OCP là <b>Một mô-đun (thành phần) nên được thiết kế thuận tiện cho việc mở rộng nhưng nên đóng cho việc hiệu chỉnh.</b>"
  },
  {
    "id": "old_c19_12",
    "chapter": 5,
    "topic": "Quản lý phiên bản (Version Control)",
    "source": "Đề CK 20191 · Đề 1 · Câu 12",
    "type": "mc",
    "kind": "theory",
    "q": "Điều gì kết hợp các thủ tục và công cụ để quản lý các phiên bản khác nhau của các đối tượng cấu hình được tạo ra trong quy trình phát triển phần mềm?",
    "opts": [
      "Quản lý thay đổi (Change Control)",
      "Quản lý phiên bản (Version Control)",
      "SCIs",
      "Không có đáp án nào đúng"
    ],
    "ans": 1,
    "hint": "Từ khóa: quản lý các phiên bản khác nhau.",
    "exp": "Khái niệm tương ứng là <b>Quản lý phiên bản (Version Control)</b>."
  },
  {
    "id": "old_c19_13",
    "chapter": 5,
    "topic": "Nhiệm vụ của SCM",
    "source": "Đề CK 20191 · Đề 1 · Câu 13",
    "type": "mc",
    "kind": "theory",
    "q": "Đáp án nào trong các đáp án sau không phải là một nhiệm vụ của quản lý cấu hình phần mềm?",
    "opts": [
      "Xác định các thành phần cấu hình",
      "Quản lý rủi ro",
      "Quản lý phiên bản bàn giao",
      "Quản lý nhánh phát triển"
    ],
    "ans": 1,
    "hint": "Tác vụ này thuộc phạm vi quản trị dự án, không thuộc SCM.",
    "exp": "Hoạt động không phải nhiệm vụ SCM là <b>Quản lý rủi ro</b>."
  },
  {
    "id": "old_c19_14",
    "chapter": 5,
    "topic": "Xây dựng hệ thống (System Building)",
    "source": "Đề CK 20191 · Đề 1 · Câu 14",
    "type": "mc",
    "kind": "theory",
    "q": "Việc kết hợp các mã nguồn chương trình, thư viện và dữ liệu, biên dịch sau đó liên kết để tạo ra một hệ thống thực thi được là:",
    "opts": [
      "Xây dựng hệ thống",
      "Quản lý phiên bản bàn giao",
      "Quản lý thay đổi",
      "Quản lý cấu hình"
    ],
    "ans": 0,
    "hint": "Compile + link mã nguồn và thư viện thành tệp chạy.",
    "exp": "Quá trình này gọi là <b>Xây dựng hệ thống</b> (System Building)."
  },
  {
    "id": "old_c19_15",
    "chapter": 7,
    "topic": "Thiết kế hướng cấu trúc",
    "source": "Đề CK 20191 · Đề 1 · Câu 15",
    "type": "mc",
    "kind": "theory",
    "q": "Điều gì trong các điều sau là phát biểu không đúng về thiết kế cấu trúc?",
    "opts": [
      "Thiết kế cấu trúc tập trung vào việc phân rã các thủ tục",
      "Ưu điểm là biểu diễn được luồng dữ liệu",
      "Thiết kế cấu trúc tuân theo biểu đồ cấu trúc",
      "Không có đáp án nào sai"
    ],
    "ans": 1,
    "hint": "Biểu diễn luồng dữ liệu là của pha phân tích (DFD), không phải ưu điểm của biểu đồ cấu trúc.",
    "exp": "Theo đáp án gốc đề CK 20191, phát biểu không đúng là <b>Ưu điểm là biểu diễn được luồng dữ liệu</b> (phân tích dùng DFD cho luồng dữ liệu, còn thiết kế cấu trúc tập trung phân cấp gọi thủ tục bằng Structure Chart)."
  },
  {
    "id": "old_c19_16",
    "chapter": 7,
    "topic": "Giải pháp thiết kế cấu trúc",
    "source": "Đề CK 20191 · Đề 1 · Câu 16",
    "type": "mc",
    "kind": "theory",
    "q": "Đâu là giải pháp cho thiết kế cấu trúc?",
    "opts": [
      "Mô hình đặc tả theo sơ đồ luồng dữ liệu",
      "Các thủ tục được thể hiện dưới dạng các bubbles",
      "Mô hình đặc tả là biểu đồ cấu trúc hiển thị phân cấp gọi và phân luồng dữ liệu đến và đi của các thủ tục",
      "Nhấn mạnh vào phân rã các thủ tục"
    ],
    "ans": 2,
    "hint": "Sản phẩm chính của Structured Design là Structure Chart.",
    "exp": "Đáp án đúng: <b>Mô hình đặc tả là biểu đồ cấu trúc hiển thị phân cấp gọi và phân luồng dữ liệu đến và đi của các thủ tục</b>. Trong thiết kế cấu trúc (Structured Design), sản phẩm cốt lõi là biểu đồ cấu trúc (Structure Chart) giúp chuyển hóa đặc tả chức năng thành kiến trúc các mô-đun có quan hệ gọi phân cấp kèm cặp dữ liệu/cờ điều khiển trao đổi. Còn DFD và các “bubbles” là công cụ của giai đoạn phân tích có cấu trúc."
  },
  {
    "id": "old_c19_17",
    "chapter": 7,
    "topic": "Thiết kế hướng đối tượng",
    "source": "Đề CK 20191 · Đề 1 · Câu 17",
    "type": "mc",
    "kind": "theory",
    "q": "Đáp án nào sau đây không đại diện cho thiết kế hướng đối tượng?",
    "opts": [
      "Các thủ tục trong thiết kế cấu trúc được phân rã dưới dạng các lớp và đối tượng",
      "Chương trình được xem như là một tập hợp các đối tượng",
      "Biểu diễn bằng các biểu đồ lớp cho biết một chương trình tạo ra từ những lớp nào và quan hệ giữa chúng",
      "Phương pháp hướng đối tượng kết hợp cả phương pháp hướng cấu trúc"
    ],
    "ans": 0,
    "hint": "OOP không phân rã thủ tục thành lớp mà mô hình hóa đối tượng và hành vi.",
    "exp": "Theo đáp án gốc đề CK 20191: <b>Các thủ tục trong thiết kế cấu trúc được phân rã dưới dạng các lớp và đối tượng</b>."
  },
  {
    "id": "old_c19_18",
    "chapter": 7,
    "topic": "Khái niệm thiết kế phần mềm",
    "source": "Đề CK 20191 · Đề 1 · Câu 18",
    "type": "mc",
    "kind": "theory",
    "q": "Thiết kế phần mềm là:",
    "opts": [
      "Một hoạt động phải chịu các ràng buộc",
      "Chỉ định bản chất và thành phần của sản phẩm phần mềm",
      "Đáp ứng nhu cầu và mong đợi của khách hàng",
      "Tất cả những đáp án trên"
    ],
    "ans": 3,
    "hint": "Cả ba đều đúng về bản chất của pha thiết kế.",
    "exp": "Đáp án đúng: <b>Tất cả những đáp án trên</b>. Thiết kế phần mềm luôn diễn ra trong các ràng buộc kỹ thuật và nguồn lực (ngân sách, hiệu năng, nền tảng), đồng thời đặc tả kiến trúc, thành phần, giao diện của sản phẩm nhằm thỏa mãn nhu cầu khách hàng. Ba phát biểu hợp lại mô tả đầy đủ bản chất của pha thiết kế."
  },
  {
    "id": "old_c19_19",
    "chapter": 6,
    "topic": "Loại yêu cầu phần mềm",
    "source": "Đề CK 20191 · Đề 1 · Câu 19",
    "type": "mc",
    "kind": "theory",
    "q": "Đâu là các loại yêu cầu phần mềm?",
    "opts": [
      "Tính sẵn có",
      "Độ tin cậy",
      "Tính khả dụng",
      "Tất cả các đáp án trên"
    ],
    "ans": 3,
    "hint": "Availability, Reliability, Usability đều là yêu cầu chất lượng phần mềm.",
    "exp": "Cả ba đều là các yêu cầu (phi chức năng) của phần mềm: <b>Tất cả các đáp án trên</b>."
  },
  {
    "id": "old_c19_20",
    "chapter": 6,
    "topic": "Yêu cầu từ góc nhìn nhà phát triển",
    "source": "Đề CK 20191 · Đề 1 · Câu 20",
    "type": "mc",
    "kind": "theory",
    "q": "Các yêu cầu phần mềm nhìn từ quan điểm của người phát triển?",
    "opts": [
      "Tính khả chuyển",
      "Khả năng bảo trì",
      "Tính sẵn có",
      "Cả tính khả chuyển và khả năng bảo trì"
    ],
    "ans": 3,
    "hint": "Tính sẵn có hướng tới người dùng vận hành; nhà phát triển quan tâm bảo trì &amp; chuyển đổi nền tảng.",
    "exp": "Đáp án đúng: <b>Cả tính khả chuyển và khả năng bảo trì</b>. Ở góc nhìn nhà phát triển, chất lượng mã nguồn thể hiện rõ nhất qua khả năng dễ sửa lỗi, nâng cấp (maintainability) và dễ chuyển sang môi trường/nền tảng khác (portability). Ngược lại, tính sẵn có (availability) chủ yếu là thuộc tính chất lượng được quan tâm ở góc nhìn người dùng cuối và vận hành."
  },
  {
    "id": "old_c22_102482",
    "chapter": 5,
    "topic": "Chuyển nhánh trong Git",
    "source": "Đề CK 20221 · #102482",
    "type": "mc",
    "kind": "theory",
    "q": "Câu lệnh cho phép chuyển tới một nhánh tên new-email là gì?",
    "opts": [
      "git branch new-email",
      "git checkout branch new-email",
      "git checkout new-email",
      "git branch -move new-email"
    ],
    "ans": 2,
    "hint": "Dùng lệnh checkout kèm tên nhánh.",
    "exp": "Lệnh chuyển sang nhánh <code>new-email</code> là <b>git checkout new-email</b>."
  },
  {
    "id": "old_c22_116180",
    "chapter": 1,
    "topic": "Phần mềm hệ thống",
    "source": "Đề CK 20221 · #116180",
    "type": "mc",
    "kind": "theory",
    "q": "Trong các liệt kê sau, liệt kê nào chỉ chứa các ứng dụng hệ thống?",
    "opts": [
      "MySQL, Access, Python",
      "Windows, Office, Unikey",
      "Windows, Partition Magic, Antivirus, File Management",
      "Tất cả các lựa chọn trên đều đúng"
    ],
    "ans": 2,
    "hint": "Loại bỏ các ứng dụng văn phòng/CSDL/ngôn ngữ lập trình.",
    "exp": "Nhóm chỉ gồm phần mềm hệ thống/tiện ích hệ thống là <b>Windows, Partition Magic, Antivirus, File Management</b>."
  },
  {
    "id": "old_c22_16c395",
    "chapter": 2,
    "topic": "Nhược điểm mô hình xoắn ốc",
    "source": "Đề CK 20221 · #16c395",
    "type": "mc",
    "kind": "theory",
    "q": "Nhược điểm lớn nhất của mô hình xoắn ốc là gì?",
    "opts": [
      "Làm việc không tốt lắm với các dự án vừa và nhỏ",
      "Tài liệu hoá mỗi giai đoạn và đảm bảo sự đồng thuận giữa các bên liên quan",
      "Các chức năng mới có thể được thêm vào dự án ở các pha muộn",
      "Phân tích rủi ro quá nhiều mà đây là một hoạt động tương đối phức tạp"
    ],
    "ans": 0,
    "hint": "Chi phí quản trị và phân tích rủi ro lớn không hợp dự án nhỏ.",
    "exp": "Nhược điểm kinh điển của Spiral là <b>Làm việc không tốt lắm với các dự án vừa và nhỏ</b> do chi phí và quy trình đánh giá rủi ro phức tạp."
  },
  {
    "id": "old_c22_1aba9a",
    "chapter": 2,
    "topic": "Chọn mô hình khi ít kinh nghiệm",
    "source": "Đề CK 20221 · #1aba9a",
    "type": "mc",
    "kind": "theory",
    "q": "Mô hình phần mềm nào sau đây nên được lựa chọn nếu đội phát triển có ít kinh nghiệm về dự án tương tự?",
    "opts": [
      "Waterfall",
      "RAD",
      "Prototype",
      "Spiral"
    ],
    "ans": 3,
    "hint": "Ít kinh nghiệm đồng nghĩa rủi ro kỹ thuật cao.",
    "exp": "Khi rủi ro cao cần ưu tiên mô hình quản trị rủi ro: <b>Spiral</b>."
  },
  {
    "id": "old_c22_2062fd",
    "chapter": 5,
    "topic": "Khái niệm Baseline",
    "source": "Đề CK 20221 · #2062fd",
    "type": "mc",
    "kind": "theory",
    "q": "Theo định nghĩa về baseline trong quản lý cấu hình phần mềm, phát biểu nào sau đây là đúng?",
    "opts": [
      "Khi có một thay đổi được tạo ra, có thể cập nhật trực tiếp vào baseline và thông báo cho các bên có liên quan về thay đổi này một cách chính thống",
      "Baseline chứa tất cả các yếu tố khác nhau được biết đến với tên chúng là yếu tố cấu hình phần mềm (software configuration items)",
      "Baseline là cơ sở để phát triển hệ thống tại các cột mốc của quá trình phát triển, khi một thay đổi được tạo ra cần phải có sự đồng thuận của tất cả các bên trong dự án mới được cập nhật vào baseline."
    ],
    "ans": 2,
    "hint": "Baseline không được sửa tự do mà cần xét duyệt thay đổi.",
    "exp": "Đáp án đúng: <b>Baseline là cơ sở để phát triển hệ thống tại các cột mốc của quá trình phát triển, khi một thay đổi được tạo ra cần phải có sự đồng thuận của tất cả các bên trong dự án mới được cập nhật vào baseline.</b> Baseline đóng vai trò điểm neo ổn định đã được phê duyệt để nhóm tiếp tục phát triển, tránh việc sửa đổi tùy tiện gây mất nhất quán. Mọi thay đổi sau cột mốc này phải đi qua quy trình kiểm soát thay đổi và xét duyệt chính thức chứ không được cập nhật trực tiếp."
  },
  {
    "id": "old_c22_3cb884",
    "chapter": 7,
    "topic": "Kiến trúc phân lớp",
    "source": "Đề CK 20221 · #3cb884",
    "type": "mc",
    "kind": "theory",
    "q": "Hình ảnh sau đây mô tả kiến trúc đơn giản của một hệ điều hành, hãy cho biết hình ảnh phù hợp với kiểu kiến trúc nào?",
    "opts": [
      "Kiến trúc lấy dữ liệu làm trung tâm",
      "Kiến trúc luồng dữ liệu (đường ống và bộ lọc)",
      "Kiến trúc phân lớp",
      "Kiến trúc gọi và trả về"
    ],
    "ans": 2,
    "hint": "Các vòng đồng tâm bao bọc lớp phần cứng ở lõi.",
    "exp": "Mô hình Application – Shell – Kernel – Hardware là <b>Kiến trúc phân lớp</b>.",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 340 200\" width=\"100%\" style=\"max-width:340px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"c22a\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L6,3.5 L0,7 Z\" fill=\"var(--acc)\"/></marker></defs><circle cx=\"110\" cy=\"100\" r=\"80\" fill=\"none\" stroke=\"var(--acc)\" stroke-width=\"3\"/><circle cx=\"110\" cy=\"100\" r=\"60\" fill=\"none\" stroke=\"var(--acc)\" stroke-width=\"3\"/><circle cx=\"110\" cy=\"100\" r=\"40\" fill=\"none\" stroke=\"var(--acc)\" stroke-width=\"3\"/><circle cx=\"110\" cy=\"100\" r=\"20\" fill=\"none\" stroke=\"var(--acc)\" stroke-width=\"3\"/><line x1=\"230\" y1=\"30\" x2=\"149\" y2=\"30\" stroke=\"var(--acc)\" stroke-width=\"1.6\" marker-end=\"url(#c22a)\"/><line x1=\"230\" y1=\"52\" x2=\"146\" y2=\"52\" stroke=\"var(--acc)\" stroke-width=\"1.6\" marker-end=\"url(#c22a)\"/><line x1=\"230\" y1=\"74\" x2=\"140\" y2=\"74\" stroke=\"var(--acc)\" stroke-width=\"1.6\" marker-end=\"url(#c22a)\"/><line x1=\"230\" y1=\"100\" x2=\"130\" y2=\"100\" stroke=\"var(--acc)\" stroke-width=\"1.6\" marker-end=\"url(#c22a)\"/><text x=\"238\" y=\"34\" font-size=\"13\" font-weight=\"600\" fill=\"var(--ink)\">Application</text><text x=\"238\" y=\"56\" font-size=\"13\" font-weight=\"600\" fill=\"var(--ink)\">Shell</text><text x=\"238\" y=\"78\" font-size=\"13\" font-weight=\"600\" fill=\"var(--ink)\">Kernel</text><text x=\"238\" y=\"104\" font-size=\"13\" font-weight=\"600\" fill=\"var(--ink)\">Hardware</text></svg>",
      "caption": "Hình ảnh gốc mô tả kiến trúc hệ điều hành (#3cb884 — Đề CK 20221)"
    }
  },
  {
    "id": "old_c22_3d1748",
    "chapter": 3,
    "topic": "Burndown Chart",
    "source": "Đề CK 20221 · #3d1748",
    "type": "mc",
    "kind": "theory",
    "q": "Mục đích của lược đồ Burndown Chart là gì?",
    "opts": [
      "Hiển thị tiến độ của dự án",
      "Đánh giá lượng công việc còn lại theo thời gian",
      "Tốc độ hoàn thành công việc của các thành viên trong Sprint",
      "Đánh giá mức độ hoàn thành công việc theo thời gian"
    ],
    "ans": 1,
    "hint": "Trục tung là khối lượng việc còn lại, trục hoành là thời gian.",
    "exp": "Mục đích của Burndown Chart là <b>Đánh giá lượng công việc còn lại theo thời gian</b>."
  },
  {
    "id": "old_c22_474445",
    "chapter": 7,
    "topic": "Thiết kế chi tiết",
    "source": "Đề CK 20221 · #474445",
    "type": "mc",
    "kind": "theory",
    "q": "Nhiệm vụ của thiết kế chi tiết:",
    "opts": [
      "Là thiết kế đi sau thiết kế tổng thể chuẩn bị cho bước cài đặt",
      "Là thiết các lớp/mô đun cùng với giải thuật và cấu trúc dữ liệu; thiết kế giao diện",
      "Là thiết kế cơ sở dữ liệu",
      "Tất cả các mục trên"
    ],
    "ans": 3,
    "hint": "Thiết kế thuật toán, cấu trúc dữ liệu, giao diện và CSDL.",
    "exp": "Thiết kế chi tiết bao gồm tất cả các nhiệm vụ nêu trên: <b>Tất cả các mục trên</b>."
  },
  {
    "id": "old_c22_4903d0",
    "chapter": 5,
    "topic": "Quản lý thay đổi",
    "source": "Đề CK 20221 · #4903d0",
    "type": "mc",
    "kind": "theory",
    "q": "Hoạt động nhằm đảm bảo rằng sự phát triển của hệ thống là một quá trình được quản lý và ưu tiên dành cho những thay đổi cấp bách nhất và tiết kiệm chi phí.",
    "opts": [
      "Nhận dạng mục cấu hình",
      "Quản lý thay đổi",
      "Quản lý phiên bản",
      "Kiểm toán cấu hình"
    ],
    "ans": 1,
    "hint": "Sắp xếp ưu tiên các yêu cầu thay đổi dựa trên chi phí và tác động.",
    "exp": "Hoạt động này gọi là <b>Quản lý thay đổi</b> (Change Control)."
  },
  {
    "id": "old_c22_539a74",
    "chapter": 2,
    "topic": "So sánh Incremental và Spiral",
    "source": "Đề CK 20221 · #539a74",
    "type": "mc",
    "kind": "theory",
    "q": "Mô hình tăng dần (incremental) khác với mô hình xoáy ốc (spiral) ở điểm nào?",
    "opts": [
      "Tiến độ dự án có thể ước tính được với mô hình tăng dần",
      "Tất cả các lựa chọn trên đều đúng",
      "Khách hàng có thể nhìn thấy toàn bộ hệ thống từ các pha sớm trong mô hình tăng dần",
      "Thay đổi yêu cầu phần mềm có thể được thêm vào trong mô hình tăng dần"
    ],
    "ans": 0,
    "hint": "Spiral phụ thuộc rủi ro khó cố định tiến độ hơn Incremental.",
    "exp": "Điểm khác biệt đúng là <b>Tiến độ dự án có thể ước tính được với mô hình tăng dần</b>."
  },
  {
    "id": "old_c22_58c8f8",
    "chapter": 1,
    "topic": "Định nghĩa CNPM theo Pressman",
    "source": "Đề CK 20221 · #58c8f8",
    "type": "mc",
    "kind": "theory",
    "q": "Theo Pressman, công nghệ phần mềm là bộ môn tích hợp … để phát triển phần mềm máy tính.",
    "opts": [
      "các kỹ thuật, phương pháp luận công nghệ học",
      "quy trình, các phương pháp, các công cụ",
      "các nguyên tắc công nghệ",
      "các phương pháp tiếp cận có hệ thống"
    ],
    "ans": 1,
    "hint": "Ba tầng kinh điển của Pressman: Process, Methods, Tools.",
    "exp": "Theo Pressman, CNPM tích hợp <b>quy trình, các phương pháp, các công cụ</b>."
  },
  {
    "id": "old_c22_74e4e2",
    "chapter": 7,
    "topic": "Bội số sơ đồ lớp UML",
    "source": "Đề CK 20221 · #74e4e2",
    "type": "mc",
    "kind": "theory",
    "q": "Phát biểu nào sau đây là đúng với biểu đồ lớp sau đây?",
    "opts": [
      "Một Tenant có thể liên kết với cùng 1 Flat nhiều lần qua các Leasing Contract khác nhau",
      "Một Flat có thể liên kết với nhiều Tenant thông qua cùng 1 Leasing Contract",
      "Nếu 1 Flat bị xoá thì toàn bộ Leasing Contract liên kết với nó cũng bị xoá theo",
      "Nếu 1 Tenant bị xoá thì toàn bộ Leasing Contract liên kết với nó cũng bị xoá theo",
      "Một Flat có thể liên kết với nhiều Tenant thông qua các Leasing Contract khác nhau"
    ],
    "ans": 1,
    "hint": "Chú ý bội số * phía Tenant của Leasing Contract.",
    "exp": "Mỗi Leasing Contract liên kết được với nhiều (*) Tenant, nên <b>Một Flat có thể liên kết với nhiều Tenant thông qua cùng 1 Leasing Contract</b>. (Lưu ý đề gốc MOOC: vì cả hai đầu đều ghi bội số *, các phát biểu về nhiều hợp đồng khác nhau cũng có thể xảy ra trên mô hình).",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 350 206\" width=\"100%\" style=\"max-width:350px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"24\" width=\"96\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"68.0\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Flat</text><line x1=\"20\" y1=\"46\" x2=\"116\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"212\" y=\"24\" width=\"114\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"269.0\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Leasing Contract</text><line x1=\"212\" y1=\"46\" x2=\"326\" y2=\"46\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"212\" y=\"136\" width=\"114\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"269.0\" y=\"152\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">Tenant</text><line x1=\"212\" y1=\"158\" x2=\"326\" y2=\"158\" stroke=\"var(--ink)\" stroke-width=\"1\"/><line x1=\"116\" y1=\"50\" x2=\"212\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"126\" y=\"44\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">1</text><text x=\"198\" y=\"44\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--ink)\">*</text><line x1=\"269\" y1=\"76\" x2=\"269\" y2=\"136\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"278\" y=\"92\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--ink)\">*</text><text x=\"278\" y=\"128\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--ink)\">*</text></svg>",
      "caption": "Biểu đồ lớp gốc (#74e4e2 — Đề CK 20221)"
    }
  },
  {
    "id": "old_c22_756462",
    "chapter": 6,
    "topic": "Kho dữ liệu trong DFD",
    "source": "Đề CK 20221 · #756462",
    "type": "mc",
    "kind": "theory",
    "q": "Chọn phát biểu đúng nhất của Kho dữ liệu trong mô hình hướng luồng dữ liệu DFD",
    "opts": [
      "Là tiền đề để xây dựng các thực thể dữ liệu khi PT Hệ thống về dữ liệu",
      "Là 1 trong 5 thành phần của mô hình DFD",
      "Là nơi lưu trữ dữ liệu cần thiết, lâu dài cho các tiến trình xử lý của hệ thống",
      "Là nơi lưu trữ dữ liệu cho Hệ thống"
    ],
    "ans": 2,
    "hint": "Phân biệt dữ liệu trung gian trên luồng với dữ liệu lưu lâu dài.",
    "exp": "Kho dữ liệu (Data Store) <b>Là nơi lưu trữ dữ liệu cần thiết, lâu dài cho các tiến trình xử lý của hệ thống</b>."
  },
  {
    "id": "old_c22_7874fe",
    "chapter": 2,
    "topic": "Mô hình chế thử tiến hóa",
    "source": "Đề CK 20221 · #7874fe",
    "type": "mc",
    "kind": "theory",
    "q": "Hình vẽ sau đây mô tả loại mô hình chế thử nào?",
    "opts": [
      "Throwaway Prototype",
      "Evolutionary Prototype",
      "Requirement Prototype",
      "Incremental Prototype"
    ],
    "ans": 1,
    "hint": "Nguyên mẫu được tinh chỉnh trực tiếp thành Final Product.",
    "exp": "Vì luồng kết thúc tại Final Product sau khi tinh chỉnh nguyên mẫu nên đây là <b>Evolutionary Prototype</b>.",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 270 278\" width=\"100%\" style=\"max-width:270px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"flArr78\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L6,3.5 L0,7 Z\" fill=\"var(--ok)\"/></marker></defs><rect x=\"30\" y=\"10\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"28\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Initial Requirements</text><line x1=\"130\" y1=\"38\" x2=\"130\" y2=\"55\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArr78)\"/><rect x=\"30\" y=\"56\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"74\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Initial Prototype</text><line x1=\"130\" y1=\"84\" x2=\"130\" y2=\"101\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArr78)\"/><rect x=\"30\" y=\"102\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"120\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Feedback</text><line x1=\"130\" y1=\"130\" x2=\"130\" y2=\"147\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArr78)\"/><rect x=\"30\" y=\"148\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"166\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Refine Requirements</text><line x1=\"130\" y1=\"176\" x2=\"130\" y2=\"193\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArr78)\"/><rect x=\"30\" y=\"194\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"212\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Refine Prototype</text><line x1=\"130\" y1=\"222\" x2=\"130\" y2=\"239\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArr78)\"/><rect x=\"30\" y=\"240\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"258\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Final Product</text><polyline points=\"230,208 252,208 252,116 232,116\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArr78)\"/></svg>",
      "caption": "Hình vẽ mô hình chế thử gốc (#7874fe — Đề CK 20221)"
    }
  },
  {
    "id": "old_c22_79cacd",
    "chapter": 1,
    "topic": "Định nghĩa CNPM",
    "source": "Đề CK 20221 · #79cacd",
    "type": "mc",
    "kind": "theory",
    "q": "Đâu không là định nghĩa của công nghệ phần mềm?",
    "opts": [
      "Là lĩnh vực liên quan đến lý thuyết, phương pháp và công cụ dùng cho phát triển phần mềm",
      "Là việc xây dựng phần mềm nhiều phiên bản bởi nhiều người",
      "Là lĩnh vực khoa học về các phương pháp luận, kỹ thuật và công cụ tích hợp trong quy trình sản xuất và vận hành phần mềm nhằm tạo ra phần mềm với những chất lượng mong muốn",
      "Là lĩnh vực khoa học để tạo ra chương trình máy tính, dữ liệu và các tài liệu liên quan"
    ],
    "ans": 3,
    "hint": "Phân biệt định nghĩa công nghệ phần mềm với định nghĩa sản phẩm phần mềm (chương trình, dữ liệu và tài liệu).",
    "exp": "Phát biểu không đúng là <b>Là lĩnh vực khoa học để tạo ra chương trình máy tính, dữ liệu và các tài liệu liên quan</b> (đây là định nghĩa của <i>phần mềm</i>, còn &quot;xây dựng phần mềm nhiều phiên bản bởi nhiều người&quot; là định nghĩa CNPM của Parnas)."
  },
  {
    "id": "old_c22_7dbd63",
    "chapter": 8,
    "topic": "Tái cấu trúc mã nguồn",
    "source": "Đề CK 20221 · #7dbd63",
    "type": "mc",
    "kind": "theory",
    "q": "Lựa chọn nào là quá trình cải thiện mã nguồn mà không cần viết thêm các chức năng mới, làm cho mã nguồn sạch hơn và chuyển đổi thiết kế phức tạp khó hiểu thành đơn giản.",
    "opts": [
      "Rà soát mã nguồn",
      "Gỡ lỗi mã nguồn",
      "Biên soạn tài liệu đi kèm mã nguồn",
      "Tái cấu trúc mã nguồn"
    ],
    "ans": 3,
    "hint": "Giữ nguyên chức năng, làm sạch thiết kế bên trong.",
    "exp": "Quá trình này là <b>Tái cấu trúc mã nguồn</b> (Refactoring)."
  },
  {
    "id": "old_c22_8acdde",
    "chapter": 5,
    "topic": "Sự cần thiết của SCM",
    "source": "Đề CK 20221 · #8acdde",
    "type": "mc",
    "kind": "theory",
    "q": "Sự cần thiết của QL cấu hình phần mềm:",
    "opts": [
      "Giúp xác định các tác động của thay đổi và kiểm soát trong pha “Xác định yêu cầu, PT Hệ thống và TK Hệ thống”",
      "Giúp xác định các tác động của thay đổi và kiểm soát trong tất cả các pha trong vòng đời phần mềm.",
      "SCM ngăn ngừa các lỗi có thể tránh được phát sinh từ các thay đổi xung đột",
      "Giúp xác định các tác động của thay đổi và kiểm soát trong pha “Xác định yêu cầu và PT Hệ thống”"
    ],
    "ans": 1,
    "hint": "Quản lý cấu hình bao trùm toàn bộ vòng đời phần mềm.",
    "exp": "Đáp án đúng: <b>Giúp xác định các tác động của thay đổi và kiểm soát trong tất cả các pha trong vòng đời phần mềm.</b> Điểm cốt lõi khiến SCM không thể thiếu là khả năng quản lý nhất quán thay đổi xuyên suốt mọi giai đoạn từ yêu cầu, thiết kế, cài đặt, kiểm thử đến bảo trì. Các mô tả chỉ giới hạn ở một vài pha đầu không phản ánh đủ phạm vi của SCM (dù việc tránh xung đột thay đổi cũng là một lợi ích cụ thể đi kèm)."
  },
  {
    "id": "old_c22_8b11d1",
    "chapter": 9,
    "topic": "Phân loại lỗi (Bug Priority)",
    "source": "Đề CK 20221 · #8b11d1",
    "type": "mc",
    "kind": "theory",
    "q": "Thông báo cho kỹ sư phát triển loại bug nào cần được sửa chữa trước được gọi là ......",
    "opts": [
      "thiết lập mức độ nghiêm trọng của bug",
      "thiết lập mức độ ưu tiên của bug",
      "khả năng có thể sửa chữa được của bug",
      "khả năng theo vết bug"
    ],
    "ans": 1,
    "hint": "Severity là độ nghiêm trọng kỹ thuật, Priority là thứ tự cần sửa.",
    "exp": "Quyết định bug nào sửa trước là <b>thiết lập mức độ ưu tiên của bug</b>."
  },
  {
    "id": "old_c22_99ee31",
    "chapter": 9,
    "topic": "Mức độ kiểm thử (Test Levels)",
    "source": "Đề CK 20221 · #99ee31",
    "type": "mc",
    "kind": "theory",
    "q": "Đâu là phát biểu đúng về mức độ kiểm thử?",
    "opts": [
      "Kiểm thử hệ thống và kiểm thử tích hợp",
      "Kiểm thử đơn vị và kiểm thử cấu trúc",
      "Kiểm thử hồi quy",
      "Kiểm thử vận hành"
    ],
    "ans": 0,
    "hint": "Các cấp độ kiểm thử chính: Unit, Integration, System, Acceptance.",
    "exp": "Đáp án đúng: <b>Kiểm thử hệ thống và kiểm thử tích hợp</b>. Theo mô hình chuẩn (như ISTQB và mô hình chữ V), các mức độ kiểm thử (test levels) gồm kiểm thử đơn vị, kiểm thử tích hợp, kiểm thử hệ thống và kiểm thử chấp nhận. Kiểm thử cấu trúc là kỹ thuật hộp trắng, còn kiểm thử hồi quy và kiểm thử vận hành thuộc phân loại mục đích/loại kiểm thử chứ không phải cặp mức độ chuẩn."
  },
  {
    "id": "old_c22_a37ae3",
    "chapter": 3,
    "topic": "Nền tảng của Agile",
    "source": "Đề CK 20221 · #a37ae3",
    "type": "mc",
    "kind": "theory",
    "q": "Mô hình Agile dựa trên các mô hình nào sau đây?",
    "opts": [
      "Tuyến tính - Linear",
      "Incremental &amp; Iterative",
      "Lặp - Iterative",
      "Tăng dần - Incremental"
    ],
    "ans": 1,
    "hint": "Kết hợp phát triển lặp và tăng dần.",
    "exp": "Đáp án đúng: <b>Incremental &amp; Iterative</b>. Agile kết hợp cả tính tăng dần (Incremental — bổ sung dần từng nhóm tính năng hoạt động được) lẫn tính lặp (Iterative — tinh chỉnh, cải tiến sản phẩm qua phản hồi ở mỗi chu kỳ). Nếu chỉ tách riêng một yếu tố hoặc chọn tuyến tính (Linear) sẽ không đúng với cách tiếp cận thích ứng của Agile."
  },
  {
    "id": "old_c22_a6b301",
    "chapter": 9,
    "topic": "Kiểm thử hộp trắng",
    "source": "Đề CK 20221 · #a6b301",
    "type": "mc",
    "kind": "theory",
    "q": "Kiểm thử được thực hiện bằng cách xác thực mã nguồn được gọi là gì?.",
    "opts": [
      "Kiểm thử hộp trắng",
      "Kiểm thử đơn vị",
      "Kiểm thử hộp đen",
      "Kiểm thử hồi quy"
    ],
    "ans": 0,
    "hint": "Xác thực dựa vào cấu trúc bên trong của mã nguồn.",
    "exp": "Kiểm thử kiểm tra trực tiếp mã nguồn là <b>Kiểm thử hộp trắng</b>."
  },
  {
    "id": "old_c22_a9b44d",
    "chapter": 4,
    "topic": "Định nghĩa dự án (PMBOK)",
    "source": "Đề CK 20221 · #a9b44d",
    "type": "mc",
    "kind": "theory",
    "q": "Chọn phát biểu đúng nhất về dự án:",
    "opts": [
      "Một dự án là một tập công việc có thời hạn nhằm tạo ra một sản phẩm, dịch vụ hay kết quả duy nhất.",
      "Dự án là quá trình làm ra sản phẩm là phần mềm.",
      "Một dự án là một tập công việc có thời hạn nhằm tạo ra một sản phẩm, dịch vụ hay kết quả duy nhất và luôn thành công.",
      "Một dự án là một tập công việc nhằm tạo ra một sản phẩm, dịch vụ hay kết quả duy nhất thỏa mãn các ràng buộc về chất lượng, thời hạn và kinh phí"
    ],
    "ans": 0,
    "hint": "Từ khóa cốt lõi của dự án: có thời hạn (temporary) và duy nhất (unique).",
    "exp": "Theo định nghĩa chuẩn PMBOK: <b>Một dự án là một tập công việc có thời hạn nhằm tạo ra một sản phẩm, dịch vụ hay kết quả duy nhất.</b>"
  },
  {
    "id": "old_c22_bc259d",
    "chapter": 3,
    "topic": "Vai trò trong Scrum",
    "source": "Đề CK 20221 · #bc259d, #d47b4b",
    "type": "mc",
    "kind": "theory",
    "q": "Trong mô hình Agile Scrum, đâu là vai trò của kĩ sư kiểm thử phần mềm?",
    "opts": [
      "Tạo kịch bản kiểm thử tự động",
      "Trong Scrum không có vai trò Kĩ sư kiểm thử (Tester)",
      "Gửi báo cáo thực hiện kiểm thử cho các bên liên quan (người phát triển, quản lý dự án, khách hàng, đối tác,...)",
      "Tìm lỗi của thành phần phát triển trong sprint hiện tại"
    ],
    "ans": 1,
    "hint": "Scrum Guide chỉ định nghĩa 3 vai trò: PO, SM và Developers.",
    "exp": "Câu trả lời chính xác theo Scrum Guide là <b>Trong Scrum không có vai trò Kĩ sư kiểm thử (Tester)</b>."
  },
  {
    "id": "old_c22_c7bb04",
    "chapter": 8,
    "topic": "Phong cách lập trình tốt",
    "source": "Đề CK 20221 · #c7bb04",
    "type": "mc",
    "kind": "theory",
    "q": "Lựa chọn nào sau đây không phải là một quy tắc cơ bản của phong cách lập trình tốt?",
    "opts": [
      "Chú thích cho từng dòng lệnh trong mã nguồn",
      "Cấu trúc chương trình rõ ràng, dễ hiểu, khúc triết",
      "Mỗi function/method phải có một nhiệm vụ rõ ràng",
      "Tuân thủ quy tắc đặt tên nhất quán, gợi nhớ, có tính miêu tả"
    ],
    "ans": 0,
    "hint": "Chú thích dư thừa từng dòng làm rối mã nguồn.",
    "exp": "Đáp án đúng: <b>Chú thích cho từng dòng lệnh trong mã nguồn</b>. Comment chỉ nên giải thích “tại sao” (ý đồ, ràng buộc, thuật toán phức tạp) thay vì lặp lại “cái gì” ở từng dòng lệnh hiển nhiên, vì chú thích dư thừa làm rối mã và nhanh lỗi thời khi sửa code. Cấu trúc rõ ràng, hàm đơn nhiệm và đặt tên nhất quán đều là nguyên tắc cốt lõi của clean code."
  },
  {
    "id": "old_c22_ce86db",
    "chapter": 2,
    "topic": "Mô hình chế thử yêu cầu",
    "source": "Đề CK 20221 · #ce86db",
    "type": "mc",
    "kind": "theory",
    "q": "Hình vẽ sau mô tả loại mô hình chế thử nào?",
    "opts": [
      "Incremental Prototype",
      "Throwaway Prototype",
      "Requirement Prototype",
      "Evolutionary Prototype"
    ],
    "ans": 1,
    "hint": "Kết thúc ở Specify Final Requirements (không thành sản phẩm cuối).",
    "exp": "Vì bản mẫu nhanh được bỏ đi sau khi dùng để chốt đặc tả yêu cầu cuối cùng (Specify Final Requirements) nên đây là <b>Throwaway Prototype</b> (theo đáp án LMS <code>quiz LMS.pdf</code> trang 57 Q16).",
    "visual": {
      "kind": "html",
      "html": "<svg viewBox=\"0 0 260 186\" width=\"100%\" style=\"max-width:260px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"flArrCe\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L6,3.5 L0,7 Z\" fill=\"var(--ok)\"/></marker></defs><rect x=\"30\" y=\"10\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"28\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Initial Requirements</text><line x1=\"130\" y1=\"38\" x2=\"130\" y2=\"55\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArrCe)\"/><rect x=\"30\" y=\"56\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"74\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Rapid Prototype</text><line x1=\"130\" y1=\"84\" x2=\"130\" y2=\"101\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArrCe)\"/><rect x=\"30\" y=\"102\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"120\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Client Feedback</text><line x1=\"130\" y1=\"130\" x2=\"130\" y2=\"147\" stroke=\"var(--ok)\" stroke-width=\"2\" marker-end=\"url(#flArrCe)\"/><rect x=\"30\" y=\"148\" width=\"200\" height=\"28\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"130\" y=\"166\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--ink)\">Specify Final Requirements</text></svg>",
      "caption": "Hình vẽ mô hình chế thử gốc (#ce86db — Đề CK 20221)"
    }
  },
  {
    "id": "old_c22_d35307",
    "chapter": 4,
    "topic": "Phạm vi quản trị dự án",
    "source": "Đề CK 20221 · #d35307",
    "type": "mc",
    "kind": "theory",
    "q": "Trong những vấn đề sau, vấn đề nào không thuộc phạm vi quản trị dự án?",
    "opts": [
      "Lập kế hoạch dự án",
      "Tất cả các vấn đề liệt kê ở đây đều thuộc phạm vi quản trị dự án",
      "Đảm bảo chất lượng",
      "Kiểm tra phạm vi"
    ],
    "ans": 1,
    "hint": "Lập kế hoạch, QA và kiểm tra phạm vi đều nằm trong PM.",
    "exp": "Đáp án đúng: <b>Tất cả các vấn đề liệt kê ở đây đều thuộc phạm vi quản trị dự án</b>. Theo các lĩnh vực tri thức của quản lý dự án (PMBOK), quản trị dự án bao gồm cả lập kế hoạch, kiểm tra phạm vi (Scope) lẫn đảm bảo chất lượng (Quality) để sản phẩm đạt đúng mục tiêu đã cam kết. Vì vậy không có hoạt động nào trong số đó nằm ngoài phạm vi này."
  },
  {
    "id": "old_c22_d8f768",
    "chapter": 9,
    "topic": "Kiểm thử hồi quy",
    "source": "Đề CK 20221 · #d8f768",
    "type": "mc",
    "kind": "theory",
    "q": "Thực hiện kiểm thử lại toàn bộ hệ thống phần mềm sau khi một thay đổi được tạo ra được gọi là gì?",
    "opts": [
      "Kiểm thử hệ thống",
      "Kiểm thử tích hợp",
      "Kiểm thử lại (retesting)",
      "Kiểm thử hồi quy"
    ],
    "ans": 3,
    "hint": "Đảm bảo thay đổi mới không phá hỏng chức năng cũ.",
    "exp": "Quá trình này là <b>Kiểm thử hồi quy</b> (Regression Testing)."
  },
  {
    "id": "old_c22_d98a0d",
    "chapter": 9,
    "topic": "Validation và Verification",
    "source": "Đề CK 20221 · #d98a0d",
    "type": "mc",
    "kind": "theory",
    "q": "Một chu trình động (dynamic process) cho phép kiểm tra xem liệu chúng ta đã phát triển một sản phẩm theo các yêu cầu của khách hàng hay không.",
    "opts": [
      "Đảm bảo chất lượng",
      "Quản lý chất lượng",
      "Verification - Xác minh",
      "Validation - Kiểm chứng"
    ],
    "ans": 3,
    "hint": "Kiểm tra xem có xây dựng đúng sản phẩm khách hàng cần không.",
    "exp": "Quy trình động đối chiếu yêu cầu khách hàng là <b>Validation - Kiểm chứng</b>."
  },
  {
    "id": "old_c22_def710",
    "chapter": 6,
    "topic": "Đặc tả hình thức yêu cầu",
    "source": "Đề CK 20221 · #def710",
    "type": "mc",
    "kind": "theory",
    "q": "Công cụ đặc tả hình thức các yêu cầu chức năng của phần mềm theo tiếp cận cấu trúc. Chọn phát biểu đúng nhất.",
    "opts": [
      "Tất cả các mục trên",
      "Biểu đồ luồng dữ liệu DFD, Máy trạng thái hữu hạn FSM, Mạng Petri, ngôn ngữ đặc tả Z",
      "Đặc tả bằng ngôn ngữ tự nhiên có cấu trúc",
      "Biểu đồ luồng dữ liệu DFD, Máy trạng thái hữu hạn FSM, Mạng Petri"
    ],
    "ans": 3,
    "hint": "Loại trừ ngôn ngữ đặc tả hình thức toán học (Z) không thuộc nhóm phân tích có cấu trúc.",
    "exp": "Tập công cụ phân tích theo tiếp cận cấu trúc đúng nhất là <b>Biểu đồ luồng dữ liệu DFD, Máy trạng thái hữu hạn FSM, Mạng Petri</b> (ngôn ngữ đặc tả Z thuộc phương pháp hình thức toán học, không phải phân tích có cấu trúc; xác nhận theo LMS trang 111 Q5)."
  },
  {
    "id": "old_c22_f2b8f5",
    "chapter": 6,
    "topic": "Mục tiêu phân tích yêu cầu",
    "source": "Đề CK 20221 · #f2b8f5",
    "type": "mc",
    "kind": "theory",
    "q": "Mục tiêu của bước phân tích yêu cầu trong quy trình xây dựng phần mềm là:",
    "opts": [
      "Chuyển các yêu cầu của hệ thống thành mã nguồn chương trình",
      "Trực quan hóa các module chương trình",
      "Kiểm tra độ chính xác của chương trình so với yêu cầu",
      "Xác định xem hệ thống hiện tại đã làm được những gì, làm như thế nào, còn tồn tại các vấn đề gì"
    ],
    "ans": 3,
    "hint": "Tìm hiểu nghiệp vụ hiện tại và các vấn đề tồn tại.",
    "exp": "Đáp án đúng: <b>Xác định xem hệ thống hiện tại đã làm được những gì, làm như thế nào, còn tồn tại các vấn đề gì</b>. Giai đoạn phân tích yêu cầu tập trung khảo sát nghiệp vụ hiện trạng để làm rõ phạm vi, quy trình và điểm yếu cần giải quyết trước khi đặc tả hệ thống mới. Việc chuyển thành mã nguồn thuộc pha cài đặt, còn kiểm tra độ đúng của chương trình thuộc pha kiểm thử."
  },
  {
    "id": "old_g23_q1",
    "chapter": 6,
    "topic": "UML Use-Case View",
    "source": "Đề GK 20231 · NMCNPM · Q-1",
    "type": "mc",
    "kind": "theory",
    "q": "Which of the following statements allow to describe exactly the UML use-case view?<br>1) The use-case view describes the functionality of the system from the perspective of developers.<br>2) The use-case view represents the functionality of the system which are perceived by external actors.<br>3) The use-case view provides a brief description about what a user can do with the system.<br>4) The desired functionality of the system is described as a number of use cases, sometimes with support from the activity diagrams.<br>5) The system's functional requirements are captured by use cases and dynamic behaviors through sequence diagrams.<br>6) The designed use cases in use case view should conform to other views such as logical view, deployment view.",
    "opts": [
      "1 and 4",
      "2 and 3",
      "3 and 5",
      "3 and 6",
      "2 and 5",
      "4 and 5",
      "2 and 4",
      "5 and 6"
    ],
    "ans": 6,
    "hint": "Focus on external actors and supporting activity diagrams.",
    "exp": "Statements 2 and 4 accurately define the UML use-case view. Answer: <b>2 and 4</b>. (Note: original PDF also included an extra &quot;None of the above&quot; option, omitted here to fit the 8-choice interface limit)."
  },
  {
    "id": "old_g23_q2",
    "chapter": 6,
    "topic": "UML include relationship",
    "source": "Đề GK 20231 · NMCNPM · Q-2",
    "type": "mc",
    "kind": "theory",
    "q": "The following &lt;&lt;include&gt;&gt; relationship means that ...<br>1) ... B cannot be executed without A.<br>2) ... the behavior of A might or might not be inserted into the behavior of B.<br>3) ... the behavior of B always has to be inserted into the behavior of A.<br>4) ... the behavior of A always has to be inserted into the behavior of B.<br>5) ... A cannot be executed without B.<br>6) ... A might or might not invoke use case B.<br>7) ... B can be executed instead of A.<br>8) ... the behavior of B might or might not be inserted into the behavior of A.",
    "opts": [
      "1 and 4",
      "2 and 6",
      "3 and 5",
      "4 and 5",
      "1 and 6",
      "2 and 7",
      "1 and 8",
      "None of the above"
    ],
    "ans": 2,
    "hint": "Dashed open arrow goes from base use case A to included use case B.",
    "exp": "When A includes B, B's behavior is always inserted into A (3) and A cannot be executed without B (5). Answer: <b>3 and 5</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "g23q2",
      "w": 300,
      "h": 190,
      "box": [
        105,
        16,
        175,
        158
      ],
      "actors": [
        {
          "x": 46,
          "y": 95,
          "label": "X"
        }
      ],
      "ucs": [
        {
          "cx": 192,
          "cy": 54,
          "rx": 46,
          "ry": 22,
          "label": "A"
        },
        {
          "cx": 192,
          "cy": 138,
          "rx": 46,
          "ry": 22,
          "label": "B"
        }
      ],
      "lines": [
        {
          "x1": 62,
          "y1": 84,
          "x2": 150,
          "y2": 58,
          "kind": "assoc"
        },
        {
          "x1": 62,
          "y1": 106,
          "x2": 150,
          "y2": 134,
          "kind": "assoc"
        },
        {
          "x1": 192,
          "y1": 76,
          "x2": 192,
          "y2": 115,
          "kind": "include",
          "label": "<<include>>",
          "lx": 230,
          "ly": 99
        }
      ],
      "caption": "Original UML diagram (Q-2 — Đề GK 20231)"
    }
  },
  {
    "id": "old_g23_q3",
    "chapter": 6,
    "topic": "UML extend relationship",
    "source": "Đề GK 20231 · NMCNPM · Q-3",
    "type": "mc",
    "kind": "theory",
    "q": "The following &lt;&lt;extend&gt;&gt; relationship means that ...<br>1) ... A might or might not invoke B.<br>2) ... B can extend A.<br>3) ... A can extend B.<br>4) ... B always has to invoke A.<br>5) ... A cannot be executed without B.<br>6) ... B might or might not invoke A<br>7) ... B can be executed instead of A.<br>8) ... A can be executed instead of B.",
    "opts": [
      "1 and 2",
      "2 and 6",
      "3 and 5",
      "4 and 7",
      "1 and 6",
      "3 and 6",
      "1 and 8",
      "None of the above"
    ],
    "ans": 5,
    "hint": "Dashed open arrow points from extending use case A to base use case B.",
    "exp": "Here A extends B (3), and during execution B might or might not invoke A depending on the extension point condition (6). Answer: <b>3 and 6</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "g23q3",
      "w": 300,
      "h": 190,
      "box": [
        105,
        16,
        175,
        158
      ],
      "actors": [
        {
          "x": 46,
          "y": 95,
          "label": "X"
        }
      ],
      "ucs": [
        {
          "cx": 192,
          "cy": 54,
          "rx": 46,
          "ry": 22,
          "label": "A"
        },
        {
          "cx": 192,
          "cy": 138,
          "rx": 46,
          "ry": 22,
          "label": "B"
        }
      ],
      "lines": [
        {
          "x1": 62,
          "y1": 84,
          "x2": 150,
          "y2": 58,
          "kind": "assoc"
        },
        {
          "x1": 62,
          "y1": 106,
          "x2": 150,
          "y2": 134,
          "kind": "assoc"
        },
        {
          "x1": 192,
          "y1": 76,
          "x2": 192,
          "y2": 115,
          "kind": "extend",
          "label": "<<extend>>",
          "lx": 230,
          "ly": 99
        }
      ],
      "caption": "Original UML diagram (Q-3 — Đề GK 20231)"
    }
  },
  {
    "id": "old_g23_q4",
    "chapter": 6,
    "topic": "Actor & Use Case Generalization",
    "source": "Đề GK 20231 · NMCNPM · Q-4",
    "type": "mc",
    "kind": "theory",
    "q": "Which of the following statements about the given diagram clipping are correct?<br>1) X and Y can execute B together<br>2) X and Y can execute A together<br>3) X and Y can execute A separately<br>4) X and Y can execute B separately<br>5) Y cannot communicate with B as there is no association between actor Y and use case B<br>6) X cannot communicate with B as there is no association between actor X and use case B<br>7) X can either execute A or B<br>8) Y can either execute A or B",
    "opts": [
      "1 and 2",
      "3 and 4",
      "5 and 6",
      "7 and 8",
      "3, 4, 7 and 8",
      "None of the above"
    ],
    "ans": 4,
    "hint": "Y inherits X's association; B inherits A's association.",
    "exp": "Both X and Y can separately execute A or B via inheritance (3, 4, 7, 8). Answer: <b>3, 4, 7 and 8</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "g23q4",
      "w": 300,
      "h": 210,
      "box": [
        100,
        16,
        180,
        178
      ],
      "actors": [
        {
          "x": 46,
          "y": 54,
          "label": "X"
        },
        {
          "x": 46,
          "y": 154,
          "label": "Y"
        }
      ],
      "ucs": [
        {
          "cx": 192,
          "cy": 56,
          "rx": 46,
          "ry": 22,
          "label": "A"
        },
        {
          "cx": 192,
          "cy": 150,
          "rx": 46,
          "ry": 22,
          "label": "B"
        }
      ],
      "lines": [
        {
          "x1": 62,
          "y1": 54,
          "x2": 146,
          "y2": 54,
          "kind": "assoc"
        },
        {
          "x1": 46,
          "y1": 124,
          "x2": 46,
          "y2": 100,
          "kind": "gen"
        },
        {
          "x1": 192,
          "y1": 128,
          "x2": 192,
          "y2": 79,
          "kind": "gen"
        }
      ],
      "caption": "Original UML diagram (Q-4 — Đề GK 20231)"
    }
  },
  {
    "id": "old_g23_q5",
    "chapter": 6,
    "topic": "Abstract Actor Generalization",
    "source": "Đề GK 20231 · NMCNPM · Q-5",
    "type": "mc",
    "kind": "theory",
    "q": "Which of the following statements about the given diagram clipping are true?<br>1) Y and Z can execute A separately.<br>2) Y or Z can execute B.<br>3) B inherits from A, it is a specialized A and can be executed by sub actors (descendants) of X.<br>4) Y and Z inherit the behavior of X, they are specialized X and can execute A.<br>5) Y and Z can execute A together.<br>6) Y and Z can execute B together.<br>7) X can execute either A or B.",
    "opts": [
      "1 and 2",
      "1,2,3 and 4",
      "3 and 4",
      "5 and 6",
      "3, 4 and 7",
      "4 and 7"
    ],
    "ans": 1,
    "hint": "X is abstract so it cannot be instantiated directly; Y and Z inherit from X.",
    "exp": "Statements 1, 2, 3 and 4 hold because Y and Z are concrete sub-actors of abstract X and B specializes A. Answer: <b>1,2,3 and 4</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "g23q5",
      "w": 340,
      "h": 220,
      "box": [
        132,
        16,
        188,
        188
      ],
      "actors": [
        {
          "x": 68,
          "y": 54,
          "label": "(abstract X)"
        },
        {
          "x": 36,
          "y": 160,
          "label": "Z"
        },
        {
          "x": 98,
          "y": 160,
          "label": "Y"
        }
      ],
      "ucs": [
        {
          "cx": 226,
          "cy": 58,
          "rx": 48,
          "ry": 22,
          "label": "A"
        },
        {
          "cx": 226,
          "cy": 156,
          "rx": 48,
          "ry": 22,
          "label": "B"
        }
      ],
      "lines": [
        {
          "x1": 86,
          "y1": 54,
          "x2": 178,
          "y2": 54,
          "kind": "assoc"
        },
        {
          "x1": 40,
          "y1": 132,
          "x2": 58,
          "y2": 102,
          "kind": "gen"
        },
        {
          "x1": 94,
          "y1": 132,
          "x2": 78,
          "y2": 102,
          "kind": "gen"
        },
        {
          "x1": 226,
          "y1": 134,
          "x2": 226,
          "y2": 81,
          "kind": "gen"
        }
      ],
      "caption": "Original UML diagram (Q-5 — Đề GK 20231)"
    }
  },
  {
    "id": "old_g23_q7",
    "chapter": 6,
    "topic": "Multiple Actor Roles on Use Case",
    "source": "Đề GK 20231 · NMCNPM · Q-7",
    "type": "mc",
    "kind": "theory",
    "q": "Given the following use case diagram using UML2 standard. Which of the following statements are correct about the use-case Y?<br>1) Only one actor of role A and one actor of role B can do Y together.<br>2) Two actors of the same role A can communicate with Y, together.<br>3) One actor of role B and two actors of role A can communicate with Y at the same time.<br>4) Three actors of the same role A can communicate with Y at the same time.<br>5) Y inherits from X the communication with A, therefore there are two actors of role A can communicate with Y at the same time.<br>6) Two actors of role B and one actor of role A can communicate with Y, together.",
    "opts": [
      "1",
      "2",
      "2 and 5",
      "3",
      "4",
      "6"
    ],
    "ans": 3,
    "hint": "Count direct associations on Y plus inherited association from X.",
    "exp": "Y has direct associations with A and B, and also inherits X's association with A — giving 1 role B and 2 role A at the same time. Answer: <b>3</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "g23q7",
      "w": 300,
      "h": 200,
      "box": [
        100,
        16,
        180,
        168
      ],
      "actors": [
        {
          "x": 44,
          "y": 54,
          "label": "A"
        },
        {
          "x": 44,
          "y": 146,
          "label": "B"
        }
      ],
      "ucs": [
        {
          "cx": 196,
          "cy": 56,
          "rx": 46,
          "ry": 22,
          "label": "X"
        },
        {
          "cx": 196,
          "cy": 144,
          "rx": 46,
          "ry": 22,
          "label": "Y"
        }
      ],
      "lines": [
        {
          "x1": 60,
          "y1": 54,
          "x2": 150,
          "y2": 54,
          "kind": "assoc"
        },
        {
          "x1": 60,
          "y1": 64,
          "x2": 158,
          "y2": 130,
          "kind": "assoc"
        },
        {
          "x1": 60,
          "y1": 146,
          "x2": 150,
          "y2": 146,
          "kind": "assoc"
        },
        {
          "x1": 196,
          "y1": 122,
          "x2": 196,
          "y2": 79,
          "kind": "gen"
        }
      ],
      "caption": "Original UML diagram (Q-7 — Đề GK 20231)"
    }
  },
  {
    "id": "old_g23_q8",
    "chapter": 6,
    "topic": "UML2 Use Case Combined Diagram",
    "source": "Đề GK 20231 · NMCNPM · Q-8",
    "type": "mc",
    "kind": "theory",
    "q": "Given the following use case diagram using UML2 standard. Which of the following statements are correct?<br>1) Because A communicates with X, B inherits from A then B can communicate with X too.<br>2) Because Y inherits from X, Y can communicate with A through communication of X. Moreover, Y includes Z therefore A or B can communicate with Z.<br>3) Because Z inherits from W, Z can communicate with C through communication of W. Consequently, there are two actors of the same role C can communicate with Z at the same time.<br>4) A and B can communicate with X or Y together.",
    "opts": [
      "1",
      "1 and 2",
      "2 and 3",
      "1 and 3",
      "3",
      "4"
    ],
    "ans": 3,
    "hint": "Apply actor inheritance (B→A) and use-case inheritance (Z→W).",
    "exp": "Statement 1 holds via actor generalization B→A; Statement 3 holds because Z has both its own association with C and inherits W's association with C. Answer: <b>1 and 3</b>.",
    "visual": {
      "kind": "uml_uc",
      "prefix": "g23q8",
      "w": 420,
      "h": 210,
      "box": [
        92,
        20,
        236,
        170
      ],
      "actors": [
        {
          "x": 42,
          "y": 54,
          "label": "A"
        },
        {
          "x": 42,
          "y": 152,
          "label": "B"
        },
        {
          "x": 376,
          "y": 102,
          "label": "C"
        }
      ],
      "ucs": [
        {
          "cx": 152,
          "cy": 60,
          "rx": 36,
          "ry": 20,
          "label": "X"
        },
        {
          "cx": 152,
          "cy": 146,
          "rx": 36,
          "ry": 20,
          "label": "Y"
        },
        {
          "cx": 268,
          "cy": 60,
          "rx": 36,
          "ry": 20,
          "label": "Z"
        },
        {
          "cx": 268,
          "cy": 146,
          "rx": 36,
          "ry": 20,
          "label": "W"
        }
      ],
      "lines": [
        {
          "x1": 58,
          "y1": 54,
          "x2": 116,
          "y2": 58,
          "kind": "assoc"
        },
        {
          "x1": 42,
          "y1": 122,
          "x2": 42,
          "y2": 100,
          "kind": "gen"
        },
        {
          "x1": 152,
          "y1": 126,
          "x2": 152,
          "y2": 81,
          "kind": "gen"
        },
        {
          "x1": 176,
          "y1": 130,
          "x2": 244,
          "y2": 76,
          "kind": "include",
          "label": "<<include>>",
          "lx": 205,
          "ly": 100
        },
        {
          "x1": 268,
          "y1": 80,
          "x2": 268,
          "y2": 125,
          "kind": "gen"
        },
        {
          "x1": 360,
          "y1": 96,
          "x2": 304,
          "y2": 64,
          "kind": "assoc"
        },
        {
          "x1": 360,
          "y1": 110,
          "x2": 304,
          "y2": 144,
          "kind": "assoc"
        }
      ],
      "caption": "Original UML diagram (Q-8 — Đề GK 20231)"
    }
  },
  {
    "id": "old_g23_q9",
    "chapter": 6,
    "topic": "UML2 Use Case Combined Diagram",
    "source": "Đề GK 20231 · NMCNPM · Q-9",
    "type": "mc",
    "kind": "theory",
    "q": "Given the following use case diagram using UML2 standard. Which of the following statements are correct?<br>1) As Z extends X, during the course of X, Z might or might not be invoked. Since Z communicates with C, therefore C might or might not communicate with X.<br>2) B communicates with Y, C inherits from B therefore C can also communicate with Y. B or C can communicate with Y, separately. Y inherits from X and X communicates with A then A can communicate with Y. A and B can communicate with Y together.<br>3) C inherits from B, B communicates with Y then C can communicate with Y. A communicates with X, Y inherits from X then A can communicate with Y. A and C can communicate with Y together.<br>4) C or B can communicate with Z.",
    "opts": [
      "1",
      "2",
      "1 and 4",
      "1 and 2",
      "2 and 3",
      "3"
    ],
    "ans": 4,
    "hint": "Check both actor inheritance (A→B, C→B) and use-case inheritance (Y→X).",
    "exp": "Both statements 2 and 3 follow correctly from inheritance of associations between A/B/C and X/Y. Answer: <b>2 and 3</b>. (Note: original PDF accidentally listed option &quot;2&quot; twice; kept once here).",
    "visual": {
      "kind": "uml_uc",
      "prefix": "g23q9",
      "w": 360,
      "h": 240,
      "box": [
        135,
        16,
        205,
        208
      ],
      "actors": [
        {
          "x": 46,
          "y": 54,
          "label": "A"
        },
        {
          "x": 92,
          "y": 116,
          "label": "C"
        },
        {
          "x": 46,
          "y": 176,
          "label": "B"
        }
      ],
      "ucs": [
        {
          "cx": 274,
          "cy": 52,
          "rx": 40,
          "ry": 20,
          "label": "X"
        },
        {
          "cx": 206,
          "cy": 116,
          "rx": 34,
          "ry": 19,
          "label": "Z"
        },
        {
          "cx": 274,
          "cy": 182,
          "rx": 40,
          "ry": 20,
          "label": "Y"
        }
      ],
      "lines": [
        {
          "x1": 62,
          "y1": 52,
          "x2": 234,
          "y2": 52,
          "kind": "assoc"
        },
        {
          "x1": 62,
          "y1": 182,
          "x2": 234,
          "y2": 182,
          "kind": "assoc"
        },
        {
          "x1": 108,
          "y1": 116,
          "x2": 172,
          "y2": 116,
          "kind": "assoc"
        },
        {
          "x1": 46,
          "y1": 100,
          "x2": 46,
          "y2": 146,
          "kind": "gen"
        },
        {
          "x1": 80,
          "y1": 152,
          "x2": 62,
          "y2": 168,
          "kind": "gen"
        },
        {
          "x1": 274,
          "y1": 162,
          "x2": 274,
          "y2": 73,
          "kind": "gen"
        },
        {
          "x1": 225,
          "y1": 99,
          "x2": 258,
          "y2": 70,
          "kind": "extend",
          "label": "<<extend>>",
          "lx": 224,
          "ly": 82
        }
      ],
      "caption": "Original UML diagram (Q-9 — Đề GK 20231)"
    }
  },
  {
    "id": "old_e01",
    "chapter": 2,
    "topic": "BKStore Web (Prototype, UI & Kiểm thử)",
    "source": "Đề CK 20191 · Đề 1 · Phần 2 Tự luận",
    "type": "essay",
    "q": "<b>Phần 2 (6 điểm) — Tự luận.</b> Đọc mô tả Casestudy dưới đây và trả lời các câu hỏi kèm theo:<br><br>Cửa hàng BKStore cần xây dựng một hệ thống bán hàng trên nền tảng Web. Hệ thống cho phép<br>khách hàng có thể truy cập xem thông tin các sản phẩm được bày bán và đặt mua hàng trực tuyến vào mọi<br>thời điểm trong ngày 24/7.<br>Với mục tiêu tạo sự tiện lợi cho khách hàng, hệ thống cho phép mọi khách hàng đều có thể xem thông<br>tin sản phẩm. Chỉ khi thanh toán đơn hàng thì mới yêu cầu đăng nhập tài khoản hoặc đăng ký thành viên.<br>Giao diện Web cần được thiết kế để tương thích tốt với các kích thước màn hình hiển thị khác nhau bao<br>gồm cả màn hình điện thoại di động. Các sản phẩm bày bán được sắp xếp theo danh mục và được trình<br>bày bằng hình ảnh kèm theo mô tả chi tiết. Khách hàng đặt mua sản phẩm bằng cách chọn các sản phẩm<br>mong muốn vào giỏ hàng. Khách hàng có thể tìm kiếm sản phẩm theo nhiều tiêu chí khác nhau như: tên<br>sản phẩm, chủng loại, giá thành. Để phục vụ cho các khách hàng là người nước ngoài hệ thống cần cung<br>cấp chức năng chuyển đổi ngôn ngữ hiển thị với hai ngôn ngữ là tiếng Việt và tiếng Anh.<br>Sau khi chọn xong giỏ hàng, khách hàng sẽ thực hiện các bước thanh toán. Khách hàng được yêu cầu<br>cung cấp các thông tin các nhân như: họ tên, số điện thoại liên hệ, địa chỉ, email để dùng cho việc giao<br>hàng. Khách hàng có thể lựa chọn phương thức thanh toán: thanh toán khi giao hàng hoặc thanh toán trực<br>tuyến. Nếu chọn thanh toán trực tuyến, khách hàng cần cung cấp các thông tin: ngân hàng, số tài khoản/số<br>thẻ, họ tên chủ tài khoản. Hệ thống sẽ kết nối với hệ thống thanh toán của ngân hàng để kiểm tra thông tin<br>tài khoản và thực hiện thanh toán. Tất cả những thông tin do khách hàng cung cấp đều được hệ thống mã<br>hoá trước khi lưu trữ hoặc truyền tải nhằm đảm bảo tính bảo mật. Trong trường hợp khách hàng có cung<br>cấp địa chỉ email, hệ thống sẽ gửi thông tin đơn đặt hàng cùng với ngày dự kiến giao hàng cho khách<br>hàng. Hệ thống cũng cung cấp chức năng tích luỹ điểm thưởng cho khách hàng (dựa trên giá trị đơn hàng<br>đặt mua) phục vụ cho các chương trình khuyến mãi hoặc đổi quà.<br>Bộ phận giao hàng sẽ truy cập vào hệ thống để xác nhận các đơn đặt hàng của khách hàng. Mỗi đơn<br>hàng sau khi xác nhận sẽ được xem xét xử lý trong khoảng thời gian từ 1 đến 3 ngày. Hệ thống hỗ trợ kết<br>xuất danh sách đơn hàng theo nhiều tiêu chí khác nhau: ngày đặt hàng, khu vực giao hàng, loại mặt hàng,<br>trạng thái. Dựa vào danh sách kết xuất, bộ phận giao hàng sẽ phân chia lực lượng giao hàng sao cho hiệu<br>quả nhất. Những đơn đặt hàng đã được giao nhận xong sẽ được bộ phận giao hàng cập nhật lại tình trạng<br>là hoàn tất.<br>Vào cuối mỗi ngày, sau khi tiến hành kiểm kê các sản phẩm tồn kho, bộ phận bán hàng chịu trách<br>nhiệm cập nhật lại danh sách các sản phẩm được bày bán. Công việc bao gồm: cập nhật lại số lượng sản<br>phẩm tồn, thêm vào thông tin các sản phẩm mới nhập, ẩn đi các sản phẩm hết hàng. Ngoài ra bộ phận bán<br>hàng cũng tiến hành thống kê doanh thu của từng loại sản phẩm vào cuối mỗi tháng.<br>Các nhân viên sau khi xác thực tài khoản thành công mới được phép truy cập vào hệ thống để thực<br>hiện công việc nghiệp vụ của mình. Thông tin tài khoản và các cấu hình của website được quản lý bởi bộ<br>phận quản trị hệ thống.<br>a) (2 điểm) Yêu cầu của quản lý của hàng cần phải nhanh chóng quảng bá thông tin các sản phẩm<br>đang bày bán. Nhóm phát triển đưa ra đề xuất một phiên bản tạm của hệ thống được xây dựng và cài đặt<br>trên một máy chủ thử nghiệm. Việc phát triển tiếp theo của hệ thống sẽ thông qua các kinh nghiệm thu<br>được từ quá trình hoạt động của phiên bản tạm và phản hồi của khách hàng và các bộ phận. Em hãy phân<br>tích ưu nhược điểm của chiến lược phát triển nói trên trong việc xây dựng hệ thống phần mềm này?<br>b) (2 điểm) Các quy tắc cơ bản trong thiết kế giao diện người dùng? Hãy thiết kế chi tiết giao diện<br>màn hình hỗ trợ bộ phận giao hàng kết xuất danh sách đơn hàng theo các tiêu chí:<br>● Trạng thái đơn hàng<br>● Loại mặt hàng<br>● Ngày đặt hàng: trong một khoảng nào đó<br>● Khu vực giao hàng: các quận huyện trong thành phố<br>c) (2 điểm) Chức năng quy đổi điểm thưởng tích luỹ được xác định như sau:<br>- Nếu đơn hàng có ít hơn 3 loại sản phẩm thì được tích luỹ 1 điểm<br>- Nếu đơn hàng có từ 3 loại sản phẩm trở lên:<br>+ Nếu giá trị đơn hàng &lt; 500.000đ thì được tính 2 điểm<br>+ Nếu giá trị đơn hàng &gt;= 500.000đ đến dưới 1.600.000đ thì được tính 3 điểm<br>+ Nếu giá trị đơn hàng &gt;= 1.600.000đ thì được tính 4 điểm<br>Hãy áp dụng phương pháp phân lớp tương đương trong kỹ thuật kiểm thử hộp đen đưa ra các trường<br>hợp kiểm thử tối thiểu cho mô đun tính điểm tích luỹ. Em thấy phương pháp phân lớp tương đương có<br>nhược điểm gì trong trường hợp này?",
    "visual": null,
    "hint": "a) Nhận diện mô hình Prototyping (tiến hóa hoặc loại bỏ). b) Nêu quy tắc thiết kế UI (nhất quán, phản hồi, ít gây bất ngờ, hỗ trợ phục hồi) và vẽ wireframe bộ lọc. c) Chia các lớp tương đương theo số loại sản phẩm (&lt; 3 và &gt;= 3) cùng giá trị đơn hàng (&lt; 500k, 500k..&lt;1.6M, &gt;= 1.6M).",
    "exp": "<b>Gợi ý giải tham khảo:</b><br><b>a) Chiến lược tạo nguyên mẫu (Prototyping):</b><br>• <i>Ưu điểm:</i> sớm quảng bá sản phẩm theo yêu cầu quản lý; sớm thu thập phản hồi thực tế từ khách hàng và các bộ phận để hoàn thiện yêu cầu; giảm rủi ro hiểu sai nghiệp vụ.<br>• <i>Nhược điểm:</i> dễ phát sinh thay đổi lan rộng (scope creep); bản tạm thường thiếu tối ưu bảo mật/hiệu năng (đặc biệt thanh toán trực tuyến và mã hóa dữ liệu); khó kiểm soát chi phí/tiến độ nếu không giới hạn phạm vi bản mẫu.<br><b>b) Thiết kế giao diện người dùng (UI):</b><br>• Các quy tắc cơ bản: quen thuộc với người dùng (user familiarity), nhất quán (consistency), ít gây bất ngờ (minimal surprise), khả năng phục hồi lỗi (recoverability), hướng dẫn người dùng (user guidance), đa dạng hóa cho nhiều nhóm người dùng.<br>• Màn hình kết xuất đơn hàng cho bộ phận giao hàng cần có: Dropdown <i>Trạng thái đơn hàng</i>, Dropdown/Checkbox <i>Loại mặt hàng</i>, cặp DatePicker <i>Từ ngày – Đến ngày</i>, Dropdown <i>Quận/Huyện</i>, nút <i>Tìm kiếm/Kết xuất</i> (PDF/Excel), bảng kết quả (Mã đơn, Khách hàng, Ngày đặt, Khu vực, Trạng thái, thao tác <i>Xác nhận/Hoàn tất</i>) và phân trang.<br><b>c) Kiểm thử hộp đen — Phân lớp tương đương (Equivalence Partitioning):</b><br>• Miền hợp lệ chính (4 lớp tối thiểu):<br>  1. Số loại SP &lt; 3 (VD: 2 loại SP, giá trị 400.000đ) → 1 điểm.<br>  2. Số loại SP &gt;= 3 và Giá trị &lt; 500.000đ (VD: 3 loại, 300.000đ) → 2 điểm.<br>  3. Số loại SP &gt;= 3 và 500.000đ &lt;= Giá trị &lt; 1.600.000đ (VD: 4 loại, 1.000.000đ) → 3 điểm.<br>  4. Số loại SP &gt;= 3 và Giá trị &gt;= 1.600.000đ (VD: 3 loại, 2.000.000đ) → 4 điểm.<br>• Lớp không hợp lệ (nên bổ sung): số loại SP &lt;= 0 hoặc giá trị đơn hàng &lt;= 0.<br>• <i>Nhược điểm:</i> không phát hiện tốt các lỗi tại giá trị biên (2 vs 3 loại SP; 499.999đ / 500.000đ / 1.599.999đ / 1.600.000đ) — cần kết hợp phân tích giá trị biên (BVA)."
  },
  {
    "id": "old_e02",
    "chapter": 6,
    "topic": "Order Management Process (Use Case Diagram)",
    "source": "Đề GK 20231 · Tự luận · Q-10",
    "type": "essay",
    "q": "<b>II. Tự luận (45p) — Q-10.</b><br>In an e-commerce system of a small store, the order management process is performed by the store administrator. The administrator must log into the system to manage and process orders. When a customer successfully creates an order, it is added to the system. Once the order is recorded, it will have the status &quot;RECEIVED,&quot; and this status applies to orders that have been successfully paid or for which the customer has chosen the &quot;CASH&quot; payment method. Orders that have not been successfully paid (using the &quot;MOMO&quot; and &quot;ZALO&quot; payment methods) will have the status &quot;PENDING,&quot; and this status will be recorded within 24 hours. If the order is paid during this time, the payment provider (ZALO or MOMO) will send information to the system, which will automatically update the status to &quot;RECEIVED.&quot; After 24 hours, if the status is still &quot;PENDING,&quot; the system will automatically cancel the order and change its status to &quot;CANCELED.&quot; Orders with the &quot;RECEIVED&quot; status will be updated by the administrator with the statuses &quot;CONFIRMED&quot; - &quot;PREPARED&quot; - &quot;SHIPPED.&quot; When the order reaches the &quot;SHIPPED&quot; status, the system's delivery partner (VIETTELPOST) will take over and manage the delivery process. The final status will be &quot;DELIVERED,&quot; confirmed by the system through the VIETTELPOST service. At this point, the order management process ends. Customers can cancel their orders that have just been recorded within an hour of a successful order. In this case, the order status will change to &quot;CANCELLED,&quot; and the process will end.<br><br>Please provide the solution in the form of a UC (Use Case) diagram for the order management process.",
    "visual": null,
    "hint": "Chỉ vẽ Use Case cho quy trình xử lý đơn hàng (Process order). Chú ý cẩn thận xem Customer có tương tác trực tiếp với UC Process order hay không.",
    "exp": "<b>Đáp án &amp; ghi chú chấm điểm gốc (bút đỏ của giảng viên trên PDF):</b><br>• Use Case trung tâm: <b>Process order</b>.<br>• Đúng 3 tác nhân (Actors):<br>  – Primary actor: <b>Administrator</b><br>  – Secondary actors: <b>Viettel Post</b> và <b>Momo/Zalo payment system</b><br>• <b>Cảnh báo trừ điểm từ giảng viên:</b><br>  – &quot;Đề chỉ yêu cầu sinh viên vẽ UC cho process order. Nếu sinh viên vẽ đúng 3 tác nhân → đủ điểm.&quot;<br>  – &quot;Nếu vẽ thêm tác nhân <b>Customer</b> → <b>−2.5 điểm</b> vì Customer không tương tác qua UC process order mà tương tác qua chức năng quản lý order của Customer.&quot;<br>  – &quot;Không hình vẽ / vẽ sai ký pháp → 0 điểm.&quot;<br>• <i>Tóm tắt đặc tả UC chi tiết (trang 7 PDF):</i> Tiền điều kiện: Đã đăng nhập (Logged in). Luồng chính: (1) Admin chọn đơn cần xử lý → (2) Hệ thống hiển thị thông tin → (3) Admin cập nhật trạng thái &quot;confirmed&quot; (nếu là &quot;received&quot;) → (4) Hệ thống lưu DB → (5) Admin cập nhật &quot;shipped&quot; → (6) Hệ thống cập nhật trạng thái → (7) Viettel Post thông báo trạng thái giao hàng → (8) Hệ thống cập nhật &quot;Delivered&quot; → (9) Kết thúc. Luồng thay thế: (4a/5a/6a) Nhận thông tin thanh toán Zalo/Momo trong 24h → chuyển &quot;received&quot;; (4b/5b) Quá 24h không thanh toán → chuyển &quot;canceled&quot;."
  },
  {
    "id": "old_e03",
    "chapter": 6,
    "topic": "Phân tích kế thừa Actor & Use Case (Q1)",
    "source": "Đề CK 20231 · In đề 20232 · 18/01/2024 · Tự luận · Q1",
    "type": "essay",
    "q": "<b>Q1</b> — Cho biểu đồ UC dưới đây. Những tác nhân nào sẽ giao tiếp với UC B. Hãy giải thích. (1.5đ)",
    "visual": {
      "kind": "it3180_uc_q1_20231",
      "caption": "Biểu đồ Use Case gốc (Q1 — Đề thi ngày 18/01/2024)"
    },
    "hint": "Kiểm tra cả mối quan hệ trực tiếp vào B lẫn quan hệ kế thừa giữa tác nhân Y→X và giữa use case B→A.",
    "exp": "<b>Đáp án &amp; giải thích:</b><br>Cả hai tác nhân <b>X</b> và <b>Y</b> đều có thể giao tiếp với UC <b>B</b>:<br>• <b>Y giao tiếp với B</b> vì có đường liên kết (association) trực tiếp giữa actor Y và UC B.<br>• <b>X giao tiếp với B</b> vì UC B kế thừa (generalization) từ UC A; mọi liên kết của UC cha (A) đều được kế thừa xuống UC con (B). Do X có liên kết với A nên X cũng có thể thực hiện B.<br>• Lưu ý thêm: theo chuẩn UML2, <b>B</b> vừa có liên kết trực tiếp với <b>Y</b>, vừa kế thừa liên kết với <b>X</b> từ <b>A</b>, nên khi thực hiện <b>B</b> cần đồng thời <b>2 thể hiện actor</b> (1 vai trò Y + 1 vai trò X, hoặc 2 thể hiện cùng đóng vai trò Y vì Y là tác nhân con của X)."
  },
  {
    "id": "old_e04",
    "chapter": 7,
    "topic": "Cửa hàng CD/DVD/Book — UC & Class Diagram (Q2)",
    "source": "Đề CK 20231 · In đề 20232 · 18/01/2024 · Tự luận · Q2",
    "type": "essay",
    "q": "<b>Q2</b> — Cho đặc tả sau đây:<br>Một cửa hàng bán các trang thiết bị nghe nhạc và sách (CD, DVD, Book) cho phép hai hình thức bán hàng: bán hàng trực tiếp tại cửa hàng hoặc đặt hàng online trên web. Khi muốn mua hàng, khách hàng có thể tìm kiếm các sản phẩm mình thích, thêm vào giỏ hàng, có thể thay đổi số lượng các sản phẩm trong giỏ hàng. Khi đã chọn đủ các sản phẩm mình thích khách hàng tiến hành đặt hàng. Khách hàng đặt hàng sẽ phải cung cấp hai loại thông tin: Thông tin giao hàng và chọn hình thức giao hàng / Thông tin thanh toán và chọn hình thức thanh toán tương ứng. Khách hàng có thể thanh toán bằng tiền mặt hoặc bằng thẻ ngân hàng. Khi chọn hình thức thanh toán bằng thẻ ngân hàng, hệ thống sẽ yêu cầu điền thông tin thẻ. Khách hàng cung cấp thông tin trên thẻ và tiến hành thanh toán online. Khi việc thanh toán hoàn tất, đơn hàng sẽ được ghi nhận và thêm vào hệ thống. Người quản lý cửa hàng cần xác nhận đơn hàng và chuyển đơn hàng cho bộ phận giao nhận và thực hiện chuyển hàng tới khách hàng. Cửa hàng dùng ViettelPost làm đơn vị vận chuyển. Nếu khách hàng trực tiếp đến cửa hàng thì đơn hàng được tạo bởi người quản lý tương tự như các bước trên ngoại trừ việc chuyển đơn hàng cho bộ phận giao nhận mà khách sẽ nhận hàng ngay lập tức.<br><br><b>a)</b> Vẽ biểu đồ UC cho chức năng đặt hàng nói trên. (2.0đ)<br><b>b)</b> Giả sử trong cửa hàng có bán các mặt hàng sau: DigitalCompactDisc (DVD), CompactDisc (CD), Book. Trên hệ thống khi xem chi tiết thông tin đơn hàng thì với DVD và CD thì khác hàng có thể xem/nghe thử. Với sách thì khách hàng có thể xem chi tiết và view một số chương mẫu hệ thống đưa ra. Ngoài ra khách hàng cũng có thể đặt hàng CD mình tự tạo từ các bài hát được lưu trữ trong hệ thống. Khách hàng chọn các bài hát (Track) và thêm vào CD (tối đa 10 tracks/CD) và hoàn tất. Từ mô tả này, sinh viên hãy thể hiện các quan hệ giữa các class trong hệ thống và điền vào hình dưới đây (1.5đ)<br><i>Các lớp cho sẵn trên đề:</i> <code>Order</code>, <code>Aims</code>, <code>Media</code>, <code>Disc</code>, <code>DigitalVideoDisc</code>, <code>CompactDisc</code>, <code>Book</code>, <code>Chapter</code>, <code>Track</code>, <code>&lt;&lt;Interface&gt;&gt; Playable</code>.",
    "visual": null,
    "hint": "Câu b: Disc và Book kế thừa Media; DVD và CD kế thừa Disc; CD, DVD (và Track nếu phát được) cài đặt Playable; Book chứa Chapter (composition); CD chứa tối đa 10 Track (aggregation/composition).",
    "exp": "<b>Gợi ý giải tham khảo:</b><br><b>a) Biểu đồ Use Case Đặt hàng:</b><br>• Actors: <i>Khách hàng</i>, <i>Người quản lý cửa hàng</i>, <i>Hệ thống thanh toán ngân hàng</i>, <i>ViettelPost</i>.<br>• UC chính: <i>Đặt hàng</i> (liên kết Khách hàng, Người quản lý, ViettelPost) — có thể tách <code>&lt;&lt;include&gt;&gt;</code> <i>Cung cấp thông tin giao hàng</i>, <i>Thanh toán</i>; <code>&lt;&lt;extend&gt;&gt;</code> <i>Thanh toán bằng thẻ ngân hàng</i> (liên kết cổng ngân hàng), <i>Nhận hàng tại cửa hàng</i>.<br><b>b) Quan hệ giữa các lớp trong sơ đồ (bài toán AIMS):</b><br>• <code>Book</code> ──▷ <code>Media</code> và <code>Disc</code> ──▷ <code>Media</code> (Generalization — kế thừa).<br>• <code>DigitalVideoDisc</code> ──▷ <code>Disc</code> và <code>CompactDisc</code> ──▷ <code>Disc</code> (Generalization).<br>• <code>DigitalVideoDisc</code> - -▷ <code>Playable</code>, <code>CompactDisc</code> - -▷ <code>Playable</code>, <code>Track</code> - -▷ <code>Playable</code> (Realization — nét đứt tam giác rỗng).<br>• <code>Book</code> ◆── <code>Chapter</code> (Composition, 1 — 0..*).<br>• <code>CompactDisc</code> ◇── <code>Track</code> (Aggregation, 0..* — 0..10, tối đa 10 tracks/CD).<br>• <code>Order</code> ◇── <code>Media</code> (hoặc dependency tới Media/MediaCreator qua <code>addItem(MediaCreator mc)</code>).<br>• <code>Aims</code> - - &gt; <code>Order</code> / <code>Media</code> (Dependency khởi tạo từ <code>main</code>)."
  },
  {
    "id": "old_e05",
    "chapter": 7,
    "topic": "Hệ thống trả lương — Payroll System Case Study",
    "source": "Tài liệu Ôn tập · Tự luận 20242 · Case Study",
    "type": "essay",
    "q": "Mô tả chung Một công ty muốn phát triển hệ thống trả lương.<br>Nhân viên phải được trả đúng số tiền, đúng hạn, theo phương pháp<br>mà họ chỉ định.<br>Một số nhân viên làm việc theo giờ. Họ được trả lương theo giờ, là<br>một trong những trường thông tin trong hồ sơ nhân viên của họ. Nếu<br>họ làm việc hơn 8 giờ mỗi ngày, họ sẽ được trả gấp 1,5 lần mức lương<br>bình thường cho những giờ làm thêm đó. Họ được trả lương vào mỗi<br>thứ Sáu.<br>Một số nhân viên được trả lương cố định. Họ được trả lương vào ngày<br>làm việc cuối cùng của tháng. Lương hàng tháng của họ là một trong<br>những trường thông tin trong hồ sơ nhân viên của họ. Một số nhân<br>viên hưởng lương cũng được trả hoa hồng dựa trên doanh số bán hàng<br>của họ. Họ nộp biên lai bán hàng ghi lại ngày và số tiền bán hàng. Tỷ<br>lệ hoa hồng là một trường thông tin trong hồ sơ nhân viên của họ. Họ<br>được trả lương hoa hồng vào mỗi thứ Sáu cách tuần.<br>Nhân viên có thể chọn phương thức thanh toán của mình. Họ có thể<br>yêu cầu gửi séc lương đến địa chỉ bưu chính mà họ lựa chọn, yêu cầu<br>người trả lương giữ séc lương để nhận hoặc yêu cầu gửi séc lương trực<br>tiếp vào tài khoản ngân hàng mà họ lựa chọn. Phòng Nhân sự quản lý<br>nhân viên trong công ty và dữ liệu liên quan của họ. Phòng nhân sự<br>có thể thêm nhân viên mới, cập nhật thông tin chi tiết của nhân viên<br>hoặc xóa nhân viên, có thể tìm kiếm nhân viên và có thể xem thông<br>tin chi tiết của một nhân viên cụ thể. Đối với những nhân viên chọn<br>được trả lương trực tiếp, phải cung cấp tài khoản ngân hàng (tức là số<br>tài khoản và tên ngân hàng). Nếu nhân viên chọn được trả lương qua<br>thư, người này phải cung cấp địa chỉ thư để nhận séc lương. Khi nhận<br>được thẻ chấm công từ máy chấm công, ứng dụng tính lương sẽ tạo<br>bản ghi thẻ chấm công (bao gồm ngày và giờ làm việc vào ngày đó) và<br>liên kết với hồ sơ nhân viên phù hợp. Khi nhận được biên lai bán hàng<br>từ phần mềm CRM, ứng dụng tính lương sẽ tạo bản ghi biên lai bán<br>hàng mới và liên kết với nhân viên được trả lương phù hợp. Ứng dụng<br>tính lương sẽ chạy một lần mỗi ngày làm việc và trả lương cho nhân<br>viên khi đến ngày trả lương tương ứng.<br>Hệ thống sẽ được thông báo ngày từng nhân viên được trả lương. Hệ<br>thống sẽ tạo ra các khoản thanh toán cho các hồ sơ từ lần cuối cùng<br>nhân viên được trả lương cho đến ngày đã chỉ định. Để đơn giản hóa,<br>không cần phải quan tâm đến kết nối và thao tác cơ sở dữ liệu. Dữ<br>liệu được quản lý và thao tác trên bộ nhớ dưới dạng kho dữ liệu.<br>(English version) A company wants to develop a payroll system. Employees must be paid the right amount, on time, and in the manner<br>they specify.<br>Some employees work hourly. They are paid hourly, which is one of the<br>fields in their employee record. If they work more than 8 hours a day,<br>they are paid 1.5 times their regular rate for those extra hours. They<br>are paid every Friday.<br>Some employees are salaried. They are paid on the last working day of<br>the month. Their monthly salary is one of the fields in their employee<br>record. Some salaried employees are also paid commissions based on<br>their sales. They submit sales receipts that record the date and amount<br>of the sale. The commission rate is a field in their employee record.<br>They are paid commissions every other Friday.<br>Employees can choose their payment method. They can request that<br>their paychecks be sent to a postal address of their choice, have their<br>paychecks held for collection, or have their paychecks directly deposited<br>into a bank account of their choice. The HR department manages the<br>employees in the company and their related data. The HR department<br>can add new employees, update employee details, or delete employees,<br>can search for employees, and can view the details of a specific employee. For employees who choose to be paid directly, a bank account<br>(i.e. account number and bank name) must be provided. If an employee chooses to be paid by mail, he or she must provide a mailing<br>address for the paycheck. When a time card is received from the time<br>clock, the payroll application creates a time card record (including the<br>date and time worked on that day) and links it to the appropriate employee record. When a sales receipt is received from the CRM software,<br>the payroll application creates a new sales receipt record and links it to<br>the appropriate paid employee. The payroll application will run once<br>per working day and pay employees when the corresponding payday<br>arrives.<br>The system will be notified of each employee’s pay date. The system<br>will generate payments for records from the last time the employee<br>was paid up to the specified date. For simplicity, there is no need to<br>worry about database connections and operations. Data is managed<br>and operated in memory as a data warehouse.<br>(a) Hãy vẽ sơ đồ Use-case tương ứng với ứng dụng trả lương của công<br>ty (1.5 điểm) (Provide the use-case diagram of the application,<br>1.5 points).<br>(b) Hãy vẽ sơ đồ triển khai (deployment diagram) cho cả hệ thống nói<br>trên (1.0 điểm) (Provide the deployment diagram for the whole<br>system, 1.0 points).<br>(c) Hãy đưa ra sơ đồ lớp cho các class sau đây: Employee, Payment,<br>SaleRecipe (tương ứng với nhân viên, phương thức thanh toán<br>lương, Biên lai bán hàng). Chú ý bổ sung thêm các class sao cho<br>phù hợp với yêu cầu mô tả (1.5 điểm) (Provide the class diagram<br>for the following classes: Employee, Payment, SaleRecipe. Students can add more necessary classes using the above description,<br>1.5 points).",
    "visual": null,
    "hint": "Tách rõ 3 loại nhân viên (Hourly, Salaried, Commissioned), 3 phương thức trả lương (Postal, Hold, Direct Bank) và các tác nhân ngoài (HR Department, Time Clock, CRM Software).",
    "exp": "<b>Gợi ý giải tham khảo:</b><br><b>a) Biểu đồ Use Case (1.5đ):</b><br>• Actors: <i>HR Department</i>, <i>Time Clock (Máy chấm công)</i>, <i>CRM Software</i>, <i>Bank System</i> (tùy chọn khi chuyển khoản).<br>• Các UC của HR: Thêm nhân viên, Cập nhật nhân viên, Xóa nhân viên, Tìm kiếm nhân viên, Xem chi tiết nhân viên.<br>• UC khác: Ghi nhận thẻ chấm công (Time Clock), Ghi nhận biên lai bán hàng (CRM Software), Chạy tính &amp; trả lương hàng ngày.<br><b>b) Biểu đồ triển khai — Deployment Diagram (1.0đ):</b><br>• Các node chính: <i>HR Client PC</i> (giao diện HR), <i>Time Clock Device</i>, <i>CRM Server</i>, <i>Payroll Application Server</i> (chứa module tính lương và kho dữ liệu in-memory), kết nối tới <i>Bank Service / Mail Service</i>.<br><b>c) Biểu đồ lớp — Class Diagram (1.5đ):</b><br>• <code>Employee</code> (cha/abstract) với 3 lớp con theo phân loại trả lương (hoặc chiến lược <code>PaymentClassification</code>): <code>HourlyEmployee</code> (kết nối <code>TimeCard</code>), <code>SalariedEmployee</code>, <code>CommissionedEmployee</code> (kế thừa Salaried, kết nối <code>SaleReceipt</code>).<br>• <code>Payment</code> / <code>PaymentMethod</code> (abstract) với 3 lớp con: <code>DirectDepositPayment</code> (accountNumber, bankName), <code>MailPayment</code> (mailingAddress), <code>HoldPayment</code>.<br>• <code>Employee</code> liên kết 1–1 với <code>Payment</code> và 1–* với <code>TimeCard</code> / <code>SaleReceipt</code>."
  },
  {
    "id": "old_e06",
    "chapter": 7,
    "topic": "Ứng dụng VCB Mobile Banking (Kíp 5)",
    "source": "Đề CK 20242 · IT4082 · Tự luận (Kíp 5)",
    "type": "essay",
    "q": "Mô tả chung Hệ thống ngân hàng VCB muốn xây dựng một ứng<br>dụng mobile Banking cho khách hàng cá nhân. Ứng dụng cho phép<br>quản lý 1 tài khoản thanh toán, và có thể mở nhiều tài khoản tiết kiệm<br>với các loại hình tiết kiệm theo thời gian linh hoạt. Có hai loại tiết<br>kiệm, tiết kiệm linh hoạt cho phép người dùng có thể rút một phần bất<br>cứ thời gian nào và vẫn được duy trì lãi cho khoảng thời gian còn lại.<br>Loại thứ 2 là tài khoản tiết kiệm bền vững, chỉ rút khi đến hạn hoặc<br>tự động quay vòng chu kỳ mới. Ngoài ra người dùng có thể mở các tài<br>khoản vay trên tài khoản của mình.<br>Ứng dụng mobile banking cho phép người dùng: Đăng nhập, Đăng ký<br>tài khoản vay, Mở tài khoản tiết kiệm, Chuyển khoản nội bộ, Chuyển<br>khoản liên ngân hàng, Thanh toán học phí (thông qua cổng Napas có<br>kết nối với các trường đại học hoặc các trường THPT, THCS trong địa<br>bàn Hà Nội), Thanh toán tiền điện thoại (thông qua dịch vụ nạp thẻ<br>của các nhà cung cấp dịch vụ Viettel, MobiFone, VinaFone), Truy vấn<br>giao dịch, Truy vấn số dư.<br>(a) Hãy vẽ sơ đồ Usecase tổng quan cho mô tả trên của ứng dụng (1.5<br>điểm)<br>(b) Giả sử hệ thống được xây dựng thành các thành phần, giao tiếp<br>với nhau thông qua API. Hãy vẽ sơ đồ kiến trúc dưới dạng Component Diagram cho các thành phần sau đây: Login, Authenticaton,<br>CurrentAccountService, BankingService, NapasService. Thể hiện<br>các API cho chức năng chuyển khoản nội bộ và chuyển khoản liên<br>ngân hàng. (1.0 điểm)<br>(c) Hãy vẽ sơ đồ lớp cho các class sau đây: User, CurrentAccount,<br>SavingAccount, LoanAccount. Đây chỉ là các class cơ bản, hãy<br>đưa ra thêm các class khác nếu cần để thể hiện cho nhóm chức<br>năng: Tạo tài khoản vay, tạo tài khoản tiết kiệm (1.5 điểm). Chú<br>ý các quan hệ cần thiết giữa các class. Biết rằng tất cả các tài<br>khoản đều có cơ chế tính lãi theo tháng khác nhau. Riêng tài<br>khoản vay thì không tính lãi mà tính công nợ theo tháng. Khoản<br>công nợ đó sẽ được trừ trực tiếp vào tài khoản thanh toán vào<br>ngày 30 hàng tháng.",
    "visual": null,
    "hint": "a) Actors: Bank User, Napas Service, Telecom Provider (Viettel/MobiFone/VinaFone). b) Component API provided/required. c) BankAccount là abstract class có phương thức interest().",
    "exp": "<b>Barem đáp án chính thức (Đề CK 20242 · IT4082 · Kíp 5):</b><br>Đáp án và barem chấm điểm bài kiểm tra cuối kỳ (Kỳ 20242)<br>Học phần: IT4082 Kỹ thuật phần mềm (Kíp thi 5 - phần tự luận)<br>Câu a) Hãy vẽ sơ đồ Usecase tổng quan cho mô tả của ứng dụng (1.5 điểm)<br>• Trả lời:<br>• Xác định đúng các Actors, tên actor và biểu diễn đúng ký pháp UML: 0.6 điểm<br>o Bank User (0.1 điểm),<br>o Napas Service (0.1 điểm) và<br>o Telecom Provider (0.1 điểm)<br>o với các sub actors tương ứng Viettel/MobiFone/VinaFone (0.1 điểm x 3)<br>• Xác định đúng các Usecases, tên usecase và biểu diễn đúng ký pháp UML: 0.35 điểm<br>o Đăng nhập, Đăng kí tài khoản vay, Mở tài khoản tiết kiệm, Chuyển khoản nội bộ, Chuyển<br>khoản liên ngân hàng, Thanh toán học phí, Thanh toán tiền điện thoại.<br>o Mỗi UC đúng sẽ được 0.05 điểm → 0.05 điểm x 7 = 0.35 điểm cho các UC.<br>• Xác định đúng các Mối quan hệ, và biểu diễn đúng ký pháp UML: 0.55 điểm<br>o Liên kết nối với Bank User từ 7 UC: 0.05 x 7 = 0.35 điểm<br>o Liên kết giữa UC Chuyển khoản liên ngân hàng với Napas Services: 0.05 điểm<br>o Liên kết giữa UC Thanh toán học phí với Napas Service: 0.05 điểm<br>o Liên kết giữa UC Thanh toán tiền điện thoại với Telecom Provider: 0.1 điểm<br>Câu b) Hãy vẽ sơ đồ kiến trúc dưới dạng Component Diagram cho các thành phần sau đây: Login,<br>Authenticaton, CurrentAccountService, BankingService, NapasService (1.0 điểm)<br>• Trả lời:<br>• Xác định đúng các thành phần (Component) và API tương ứng, và thể hiện được các thành phần giao<br>tiếp với nhau sẽ đạt điểm:<br>o Component Login cung cấp API CurrentAccountLogin (0.1 điểm),<br>o Component Authentication cung cấp API Authenticate (0.1 điểm),<br>o Component BankService cung cấp 2 APIs: InternalTransfer và ExternalTransfer (0.1 điểm x<br>2),<br>o Component NapasService cung cấp API InterbankTransfer (0.1 điểm),<br>o Giao tiếp: Component CurrentAccountService sử dụng APIs: CurrentAccountLogin,<br>Internal Transfer, External Transfer (0.1 điểm x 3),<br>o Giao tiếp: Component Login sử dụng API: Authenticate (0.1 điểm),<br>o Giao tiếp: Component BankService sử dụng API: InterbankTransfer (0.1 điểm),<br>Câu c) Hãy vẽ sơ đồ lớp cho các class sau đây: User, CurrentAccount, SavingAccount, LoanAccount<br>(1.5 điểm)<br>• Trả lời:<br>• Xác định đúng các class và mối quan hệ, và biểu diễn đúng ký pháp UML sẽ đạt điểm:<br>o Class User với các thuộc tính và thao tác phù hợp (0.25 điểm),<br>o Class BankAccount là abstract class có phương thức: deposit(), withdraw(), queryBalance(),<br>và interest() (để tính lãi) (0.25 điểm),<br>o Class User có liên kết aggregation tới class BankAccount (0.25 điểm),<br>o CurrentAccount, SavingAccount và LoanAccount là các subclass của BankAccount. Các<br>class con cần implement lại phương thức interest() để tính lãi theo từng loại account, các<br>thuộc tính và phương thức khác chỉ cần khai báo phù hợp (0.25 điểm x 3)."
  },
  {
    "id": "old_e07",
    "chapter": 7,
    "topic": "Ứng dụng đọc tin tức / bài viết (Kíp 3)",
    "source": "Đề CK 20251 · Tự luận (Kíp 3)",
    "type": "essay",
    "q": "<i>(Lưu ý: Tài liệu gốc chỉ lưu Barem đáp án Kíp 3, không kèm đoạn văn mô tả đề đầy đủ.)</i><br><br><b>Câu 1 (1.25đ):</b> Vẽ biểu đồ Use Case của module 1 (các chức năng: Xem danh sách bài viết, Tìm kiếm bài viết, Đọc bài viết, Bình luận bài viết, Chia sẻ bài viết khi bài viết thịnh hành).<br><b>Câu 2 (0.5đ):</b> Đặc tả chi tiết Use Case &quot;Đọc bài viết&quot;.<br><b>Câu 3 (1.25đ):</b> Vẽ biểu đồ triển khai (Deployment Diagram) cho hệ thống gồm: Ứng dụng mobile client, Hệ CSDL chứa bài viết đã xử lý (database server), Ứng dụng crawl data (server), Ứng dụng pre-processing data (server).<br><b>Câu 4 (1.0đ):</b> Vẽ biểu đồ lớp (Class Diagram) cho các class: <code>Article</code>, <code>Topic</code>, <code>Image</code>, <code>Category</code>.",
    "visual": null,
    "hint": "Chú ý chiều mũi tên &lt;&lt;extend&gt;&gt; (từ UC mở rộng chỉ về UC cơ sở Đọc bài viết) và phân biệt association vs aggregation giữa Article, Topic, Image, Category.",
    "exp": "<b>Barem đáp án chính thức (Đề CK 20251 · Kíp 3):</b><br><b>Câu 1 (1.25đ):</b><br>• 1 actor: <i>User / Người dùng</i> (0.25đ).<br>• 5 use cases: Xem danh sách bài viết, Tìm kiếm bài viết, Đọc bài viết, Bình luận bài viết, Chia sẻ bài viết (0.1 × 5 = 0.5đ).<br>• <i>Bình luận bài viết</i> <code>&lt;&lt;extend&gt;&gt;</code> → <i>Đọc bài viết</i>; <i>Chia sẻ bài viết</i> <code>&lt;&lt;extend&gt;&gt;</code> → <i>Đọc bài viết</i> với extension point &quot;Bài viết là bài viết thịnh hành&quot; (0.25 × 2 = 0.5đ).<br><b>Câu 2 — Chi tiết UC Đọc bài viết (0.5đ):</b><br>• Primary Actor: Người dùng. Tiền/hậu điều kiện: không có.<br>• Luồng chính: (1) Người dùng chọn 1 bài viết → (2) Ứng dụng hiển thị bài viết và các bình luận → (3) Đọc hết có thể bình luận dưới bài viết → (4) Nếu bài thịnh hành, có thể chia sẻ bài viết → (5) Kết thúc.<br>• Luồng thay thế: (a) Tại bước 3 gọi UC Bình luận bài viết; (b) Tại bước 4 gọi UC Chia sẻ bài viết; quay về bước 5.<br><b>Câu 3 — Deployment Diagram (1.25đ):</b><br>• 4 thành phần: Mobile Application Client (máy client, 0.25đ); Database Server chứa artifact Article Data (0.25đ); Server chứa Data Crawler (0.25đ) và Data Pre-Processor (0.25đ); kết nối sơ đồ đúng: Mobile ↔ DB, Data Crawler → Data Pre-Processor - - &gt; DB (0.25đ).<br><b>Câu 4 — Class Diagram (1.0đ):</b><br>• Vẽ đủ 4 class <code>Article</code>, <code>Topic</code>, <code>Image</code>, <code>Category</code> (0.25đ).<br>• Đúng 3 quan hệ (0.25 × 3 = 0.75đ): <code>Article</code> ◇──&gt; <code>Image</code> (Aggregation — hình thoi rỗng ở đầu <code>Article</code>, mũi tên mở ở đầu <code>Image</code>); <code>Category</code> —&gt; <code>Article</code> (association có mũi tên, KHÔNG dùng aggregation); <code>Article</code> ◇──&gt; <code>Topic</code> (aggregation — dùng composition hoặc association thường thay cho aggregation đều bị trừ hết điểm quan hệ đó)."
  }
];
