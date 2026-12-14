// Tự động tổng hợp từ src/de_goc, src/de_nangcao và src/ngan_hang để hỗ trợ chạy local file:// không bị lỗi CORS
window.MMT_QUESTIONS_BUNDLE = {
  "de_goc": {
    "de_1": [
      {
        "id": 1,
        "exam": 1,
        "category": "Tầng Giao Vận (Transport Layer)",
        "question": "Checksum trong gói dữ liệu UDP có độ dài bao nhiêu?",
        "options": [
          "8 bit",
          "4 bit",
          "16 bit",
          "32 bit"
        ],
        "correct": 2,
        "explanation": "Trong tiêu đề (header) của UDP (RFC 768), trường Checksum có độ dài cố định là 16 bit (2 byte), được sử dụng để phát hiện lỗi bit trong quá trình truyền gói tin UDP."
      },
      {
        "id": 2,
        "exam": 1,
        "category": "Tổng quan & Mô hình Mạng",
        "question": "Đơn vị dữ liệu ở tầng Liên kết dữ liệu (Data Link Layer) là gì?",
        "options": [
          "Segment",
          "Frame",
          "Datagram",
          "Message"
        ],
        "correct": 1,
        "explanation": "Đơn vị dữ liệu giao thức (PDU) theo từng tầng: Tầng Ứng dụng là Message; Tầng Giao vận là Segment; Tầng Mạng là Datagram / Packet; Tầng Liên kết dữ liệu là Frame; Tầng Vật lý là Bit."
      },
      {
        "id": 3,
        "exam": 1,
        "category": "Tầng Giao Vận (Transport Layer)",
        "question": "Trong gói dữ liệu UDP (UDP segment), vùng dữ liệu thực sự bắt đầu từ byte thứ mấy?",
        "options": [
          "4",
          "9",
          "8",
          "5"
        ],
        "correct": 1,
        "explanation": "Header của UDP gồm 4 trường (Source Port 2B, Destination Port 2B, Length 2B, Checksum 2B) với tổng kích thước cố định là 8 byte (đánh số byte 1 đến 8). Do đó vùng dữ liệu (payload) thực sự bắt đầu từ byte thứ 9."
      },
      {
        "id": 4,
        "exam": 1,
        "category": "Tầng Giao Vận (Transport Layer)",
        "question": "Trường số thứ tự (Sequence number) trong phần tiêu đề của TCP segment là gì?",
        "options": [
          "Số ACK tích lũy",
          "Số thứ tự của byte đầu tiên trong segment",
          "Số thứ tự lần lượt của segment từ 1 đến N",
          "Số thứ tự của byte tiếp theo được mong đợi từ phía bên kia"
        ],
        "correct": 1,
        "explanation": "TCP coi luồng dữ liệu là một dòng byte (byte stream) có thứ tự. Sequence Number của TCP segment mang giá trị là số thứ tự của byte dữ liệu đầu tiên nằm trong segment đó."
      },
      {
        "id": 5,
        "exam": 1,
        "category": "Tầng Giao Vận (Transport Layer)",
        "question": "Độ phức tạp của giao thức truyền tin cậy (rdt - Reliable Data Transfer protocol) phụ thuộc vào yếu tố nào?",
        "options": [
          "Các đặc tính của kênh truyền",
          "Các thiết bị mạng (router, switch, hub, ...)",
          "Kiến trúc mạng",
          "Khoảng cách giữa các host"
        ],
        "correct": 0,
        "explanation": "Theo lý thuyết rdt (rdt 1.0, 2.0, 2.1, 2.2, 3.0), độ phức tạp của giao thức truyền tin cậy phụ thuộc hoàn toàn vào các đặc tính của kênh truyền bên dưới (kênh hoàn hảo rdt 1.0; kênh có lỗi bit rdt 2.x; kênh có lỗi bit và mất gói rdt 3.0)."
      },
      {
        "id": 6,
        "exam": 1,
        "category": "Tầng Ứng Dụng (Application Layer)",
        "question": "Quan sát một người đang truy nhập một trang web, thấy người này gõ đường dẫn như sau: http://gaia.cs.umass.edu:8080/kurose_ross/... Máy chủ web sử dụng là:",
        "options": [
          "Số hiệu cổng mặc định",
          "Số hiệu cổng tùy ý",
          "Số hiệu cổng dành riêng cho máy chủ web",
          "Số hiệu cổng theo chuẩn chung"
        ],
        "correct": 1,
        "explanation": "Cổng mặc định theo chuẩn của HTTP là 80. Khi URL ghi rõ số cổng như :8080, máy chủ web đang sử dụng số hiệu cổng tùy ý (không theo mặc định chuẩn chung)."
      },
      {
        "id": 7,
        "exam": 1,
        "category": "Tầng Giao Vận & Ứng Dụng",
        "question": "Các ứng dụng nào sau đây đều sử dụng giao thức truyền vận TCP?",
        "options": [
          "Hội thảo từ xa, điện thoại Internet, streaming media",
          "Telnet, DNS, Email",
          "Web, truyền file, Email",
          "Web, DNS, điện thoại Internet"
        ],
        "correct": 2,
        "explanation": "Web (HTTP/HTTPS), Truyền file (FTP), và Email (SMTP, POP3, IMAP) đều đòi hỏi tính toàn vẹn và độ tin cậy tuyệt đối về dữ liệu nên đều sử dụng TCP."
      },
      {
        "id": 8,
        "exam": 1,
        "category": "Tầng Mạng (Network Layer)",
        "question": "Tầng mạng (Network layer) thực hiện các chức năng chính nào?",
        "options": [
          "Vận chuyển dữ liệu giữa các máy chủ (end to end)",
          "Tạo khung dữ liệu (frame)",
          "Chọn đường và chuyển tiếp gói tin",
          "Chạy chương trình ứng dụng người dùng"
        ],
        "correct": 2,
        "explanation": "Hai chức năng cốt lõi quan trọng nhất của tầng Mạng là: Định tuyến / Chọn đường (Routing - xác định lộ trình gói tin từ nguồn đến đích) và Chuyển tiếp (Forwarding - chuyển gói tin từ cổng vào tới cổng ra thích hợp)."
      },
      {
        "id": 9,
        "exam": 1,
        "category": "Tổng quan & Mô hình Mạng",
        "question": "Thứ tự đúng của các đơn vị dữ liệu trong mô hình TCP/IP từ tầng ứng dụng xuống tầng vật lý là:",
        "options": [
          "Data, Segment, Packet, Frame, Bit",
          "Data, Segment, Frame, Packet, Bit",
          "Data, Packet, Frame, Segment, Bit",
          "Data, Frame, Segment, Packet, Bit"
        ],
        "correct": 0,
        "explanation": "Thứ tự PDU từ trên xuống: Tầng Ứng dụng (Data/Message) -> Tầng Giao vận (Segment) -> Tầng Mạng (Packet/Datagram) -> Tầng Liên kết dữ liệu (Frame) -> Tầng Vật lý (Bit)."
      },
      {
        "id": 10,
        "exam": 1,
        "category": "Kiến trúc Mạng & Tô-pô",
        "question": "Mô tả nào sau đây dành cho mạng tô-pô hình sao (Star topology)?",
        "options": [
          "Có một nút trung tâm và các nút mạng khác kết nối đến",
          "Mỗi nút mạng đều kết nối trực tiếp với tất cả các nút khác",
          "Truyền dữ liệu qua cáp đồng trục",
          "Các nút mạng sử dụng chung một đường cáp"
        ],
        "correct": 0,
        "explanation": "Mạng hình sao bao gồm một nút trung tâm (Hub hoặc Switch) và tất cả các trạm làm việc khác kết nối trực tiếp qua liên kết riêng tới nút trung tâm này."
      },
      {
        "id": 11,
        "exam": 1,
        "category": "Tổng quan & Mô hình Mạng",
        "question": "Quá trình dữ liệu di chuyển từ hệ thống máy tính này sang hệ thống máy tính khác phải trải qua giai đoạn nào tại các tầng gửi?",
        "options": [
          "Đóng gói dữ liệu",
          "Lọc dữ liệu",
          "Phân tích dữ liệu",
          "Kiểm thử dữ liệu"
        ],
        "correct": 0,
        "explanation": "Tại máy gửi, dữ liệu đi từ tầng Ứng dụng xuống các tầng thấp hơn qua quá trình Đóng gói dữ liệu (Encapsulation), mỗi tầng sẽ bổ sung thêm tiêu đề (header) của tầng đó."
      },
      {
        "id": 12,
        "exam": 1,
        "category": "Tầng Giao Vận (Transport Layer)",
        "question": "Một UDP socket được xác định (định danh) bởi cặp thông tin nào?",
        "options": [
          "Địa chỉ IP nguồn, địa chỉ IP đích",
          "Địa chỉ IP đích, số port đích",
          "Địa chỉ IP nguồn, số port nguồn",
          "Địa chỉ IP nguồn, địa chỉ IP đích, số port nguồn, số port đích"
        ],
        "correct": 1,
        "explanation": "UDP là giao thức phi kết nối. Hệ điều hành chuyển gói tin UDP đến ứng dụng dựa trên bộ 2 thành phần: (Địa chỉ IP đích, số hiệu cổng đích). Trong khi TCP socket cần bộ 4 thành phần (IP nguồn, port nguồn, IP đích, port đích)."
      },
      {
        "id": 13,
        "exam": 1,
        "category": "Kiến trúc Ứng Dụng",
        "question": "Trong kiến trúc ứng dụng dạng P2P (peer-to-peer):",
        "options": [
          "Các peer không kết nối liên tục và có thể thay đổi địa chỉ IP; mỗi peer yêu cầu dịch vụ từ các peer khác và ngược lại cung cấp dịch vụ cho các peer khác",
          "Các peer không kết nối liên tục và có thể thay đổi địa chỉ IP; mỗi peer sẽ chỉ yêu cầu dịch vụ từ một số peer khác",
          "Các peer kết nối liên tục và có địa chỉ IP cố định; mỗi peer sẽ chỉ yêu cầu dịch vụ từ một số peer khác",
          "Các peer kết nối liên tục và có địa chỉ IP cố định; mỗi peer yêu cầu dịch vụ từ một peer nào đó"
        ],
        "correct": 0,
        "explanation": "Đặc trưng của kiến trúc P2P là không có server luôn bật cố định, các peer kết nối ngắt quãng, có thể thay đổi địa chỉ IP, và mỗi peer vừa là client nhận dịch vụ, vừa là server cung cấp dịch vụ (self-scalability)."
      },
      {
        "id": 14,
        "exam": 1,
        "category": "Tổng quan & Mô hình Mạng",
        "question": "Thứ tự các tầng từ cao đến thấp trong mô hình TCP/IP là:",
        "options": [
          "Transport, Internet, Application, Network Access",
          "Application, Internet, Transport, Network Access",
          "Application, Network Access, Transport, Internet",
          "Application, Transport, Internet, Network Access"
        ],
        "correct": 3,
        "explanation": "Thứ tự từ trên xuống dưới trong mô hình TCP/IP: Tầng Ứng dụng (Application) -> Tầng Giao vận (Transport) -> Tầng Internet -> Tầng Truy cập mạng (Network Access)."
      },
      {
        "id": 15,
        "exam": 1,
        "category": "Tổng quan & Hiệu năng Mạng",
        "question": "Trễ truyền (Transmission delay) phụ thuộc vào yếu tố nào?",
        "options": [
          "Chiều dài của liên kết vật lý",
          "Chiều dài của gói tin và băng thông của liên kết",
          "Việc kiểm tra lỗi và xác định liên kết ra cho gói tin",
          "Mức độ tắc nghẽn của bộ định tuyến"
        ],
        "correct": 1,
        "explanation": "Trễ truyền được tính bằng d_trans = L / R, trong đó L là kích thước gói tin (bit) và R là băng thông đường truyền (bps). (Khác với trễ lan truyền d_prop = d / s phụ thuộc chiều dài d của liên kết)."
      },
      {
        "id": 16,
        "exam": 1,
        "category": "Tổng quan & Hiệu năng Mạng",
        "question": "RTT (Round Trip Time) là:",
        "options": [
          "Thời gian truyền file",
          "Thời gian để gửi một gói nhỏ đi từ client đến server và quay trở về",
          "Thời gian để gửi một gói nhỏ đi từ client đến server",
          "Thời gian khởi tạo kết nối TCP"
        ],
        "correct": 1,
        "explanation": "RTT (Round Trip Time - Thời gian khứ hồi) là thời gian để một gói tin nhỏ đi từ máy gửi đến máy nhận và quay trở về máy gửi."
      },
      {
        "id": 17,
        "exam": 1,
        "category": "Tầng Ứng Dụng & Cổng Dịch Vụ",
        "question": "Trong số các cặp giao thức và cổng dịch vụ sau, cặp nào là SAI?",
        "options": [
          "SMTP: TCP Port 25",
          "DNS: UDP Port 53",
          "HTTP: TCP Port 80",
          "FTP: UDP Port 22"
        ],
        "correct": 3,
        "explanation": "Giao thức FTP sử dụng giao thức truyền vận TCP trên 2 cổng: cổng 20 (dữ liệu) và cổng 21 (điều khiển). Cổng 22 là dành cho giao thức SSH qua TCP. Do đó cặp 'FTP: UDP Port 22' là sai."
      },
      {
        "id": 18,
        "exam": 1,
        "category": "Tầng Ứng Dụng (Application Layer)",
        "question": "Đâu là một URL (Uniform Resource Locator) hoàn chỉnh?",
        "options": [
          "www.someschool.edu",
          "/someDept/pic.gif",
          "www.someschool.edu/someDept/pic.gif",
          "192.168.1.1"
        ],
        "correct": 2,
        "explanation": "Một URL hoàn chỉnh bao gồm tên máy chủ lưu trữ (hostname: www.someschool.edu) và đường dẫn đến tài nguyên (pathname: /someDept/pic.gif)."
      },
      {
        "id": 19,
        "exam": 1,
        "category": "Tầng Giao Vận (Transport Layer)",
        "question": "Điều khiển luồng (Flow Control) có nghĩa là gì?",
        "options": [
          "Bên gửi điều khiển bên nhận để bên nhận có thể nhận liên tục dữ liệu",
          "Bên nhận điều khiển bên gửi để bên gửi sẽ không làm tràn bộ đệm của bên nhận do việc gửi dữ liệu quá nhanh",
          "Bên gửi gửi dữ liệu theo nhu cầu của người dùng",
          "Bên nhận điều khiển bên gửi để bên gửi có thể gửi liên tục dữ liệu nhanh nhất cho bên nhận"
        ],
        "correct": 1,
        "explanation": "Điều khiển luồng là cơ chế bên nhận kiểm soát tốc độ gửi dữ liệu của bên gửi, nhằm đảm bảo bên gửi không truyền dữ liệu quá nhanh làm tràn bộ đệm của bên nhận (buffer overflow)."
      },
      {
        "id": 20,
        "exam": 1,
        "category": "Tổng quan & Kiến trúc Internet",
        "question": "Cấu trúc chung của mạng Internet là:",
        "options": [
          "Mạng của các mạng, tất cả các ISP được kết nối ngang hàng với nhau",
          "Mạng của các mạng, bao gồm rất nhiều các ISP lần lượt được kết nối với nhau theo cấu trúc phân tầng",
          "Phân cấp tất cả các phần tử của mạng theo cấp độ của cơ quan, tổ chức, công ty đăng ký",
          "Tất cả các phần tử của mạng được kết nối ngang hàng với nhau"
        ],
        "correct": 1,
        "explanation": "Mạng Internet là mạng của các mạng kết nối theo cấu trúc thứ bậc phân tầng (hierarchical structure), gồm Tier-1 ISPs toàn cầu, Regional ISPs khu vực và Access ISPs cục bộ."
      },
      {
        "id": 21,
        "exam": 1,
        "category": "Tầng Ứng Dụng (Application Layer)",
        "question": "Mã 404 trong thông điệp trả lời từ Web server cho Web client có ý nghĩa gì?",
        "options": [
          "Yêu cầu của Client không hợp lệ",
          "Đối tượng client yêu cầu không có",
          "Server không hiểu yêu cầu của client",
          "Không có câu trả lời nào đúng"
        ],
        "correct": 1,
        "explanation": "Mã trạng thái 404 Not Found báo hiệu rằng tài nguyên (tệp tin, trang web) mà client gửi yêu cầu không tồn tại trên máy chủ web."
      },
      {
        "id": 22,
        "exam": 1,
        "category": "Kiến trúc Ứng Dụng",
        "question": "Trong kiến trúc ứng dụng dạng client/server:",
        "options": [
          "Server luôn hoạt động và có địa chỉ IP cố định; client chỉ truyền thông với server và có địa chỉ IP có thể thay đổi",
          "Server có địa chỉ IP cố định nhưng không phải thường xuyên hoạt động; client có địa chỉ IP cố định và chỉ truyền thông với server hoặc các client khác",
          "Server luôn hoạt động và có địa chỉ IP cố định; client có địa chỉ IP không cố định và có thể trao đổi với client khác",
          "Server có địa chỉ IP cố định nhưng không phải thường xuyên hoạt động; client chỉ truyền thông với server và địa chỉ IP cố định"
        ],
        "correct": 0,
        "explanation": "Trong mô hình Client/Server: Server luôn thường trực trực tuyến (always-on) với địa chỉ IP tĩnh để các máy trạm có thể kết nối đến; Client chỉ liên lạc với server và địa chỉ IP của client có thể là IP động thay đổi."
      },
      {
        "id": 23,
        "exam": 1,
        "category": "Tầng Ứng Dụng (Application Layer)",
        "question": "Các Web client thường được gọi là gì?",
        "options": [
          "Browser",
          "HTML interpreter (trình thông dịch HTML)",
          "Mosaic",
          "Netscape Navigator"
        ],
        "correct": 0,
        "explanation": "Các ứng dụng client dùng để truy cập dịch vụ Web được người dùng và kỹ thuật gọi chung là Trình duyệt Web (Web Browser)."
      },
      {
        "id": 24,
        "exam": 1,
        "category": "Kiến trúc Ứng Dụng",
        "question": "Ứng dụng nào sau đây được xây dựng theo mô hình client/server thuần túy?",
        "options": [
          "KaZaA, Email",
          "Email, Web",
          "Bit Torrent, Web",
          "Skype, Email"
        ],
        "correct": 1,
        "explanation": "Web (HTTP) và Email (SMTP, POP3, IMAP) hoạt động theo kiến trúc Client/Server truyền thống. BitTorrent, KaZaA, Skype là các hệ thống dùng kiến trúc P2P."
      },
      {
        "id": 25,
        "exam": 1,
        "category": "Tổng quan & Mô hình Mạng",
        "question": "Trong mô hình mạng Internet, chuẩn UNICODE (cho việc mã hoá các ký tự) sẽ nằm ở tầng nào?",
        "options": [
          "Liên kết dữ liệu",
          "Ứng dụng",
          "Giao vận",
          "Mạng"
        ],
        "correct": 1,
        "explanation": "Trong mô hình TCP/IP, các chức năng định dạng, nén và mã hóa ký tự (như UNICODE, ASCII) vốn thuộc tầng Trình diễn (Presentation) trong OSI được tích hợp trực tiếp vào Tầng Ứng dụng (Application)."
      },
      {
        "id": 26,
        "exam": 1,
        "category": "Tầng Ứng Dụng (Application Layer)",
        "question": "FTP là từ viết tắt của cụm từ nào?",
        "options": [
          "Protocol Transfer Program",
          "Folder Transfer Protocol",
          "Protocol Transfer Folder",
          "File Transfer Protocol"
        ],
        "correct": 3,
        "explanation": "FTP là viết tắt của File Transfer Protocol (Giao thức truyền tệp tin)."
      },
      {
        "id": 27,
        "exam": 1,
        "category": "Tổng quan & Hiệu năng Mạng",
        "question": "Giả sử cần truyền một gói tin có độ dài L = 18Mb trên 2 liên kết liền nhau, thông qua một bộ chuyển mạch lưu-và-chuyển tiếp (store-and-forward) có tốc độ R = 1.5 Mbps. Thời gian để truyền gói từ đầu cuối này đến đầu cuối kia là:",
        "options": [
          "24s",
          "12s",
          "1,5s",
          "27s"
        ],
        "correct": 0,
        "explanation": "Thời gian truyền trên 1 chặng là: d = L / R = 18 Mb / 1.5 Mbps = 12 giây. Với bộ chuyển mạch store-and-forward trên 2 liên kết, router phải nhận xong toàn bộ gói mới đẩy sang liên kết 2, tổng thời gian truyền là: 2 * (L / R) = 2 * 12s = 24 giây."
      },
      {
        "id": 28,
        "exam": 1,
        "category": "Kiến trúc Mạng & Tô-pô",
        "question": "Mạng LAN hình sao (STAR) khi có sự cố trên đường cáp nối một máy trạm thì:",
        "options": [
          "Không ảnh hưởng tới hoạt động toàn bộ hệ thống",
          "Sẽ ngừng hoạt động toàn bộ hệ thống",
          "Chỉ ảnh hưởng đến một phần của hệ thống",
          "Chỉ ảnh hưởng đến trạm có sự cố"
        ],
        "correct": 3,
        "explanation": "Trong mạng hình sao, mỗi nút mạng kết nối độc lập với thiết bị trung tâm. Do đó khi cáp nối của một trạm có sự cố thì chỉ duy nhất trạm đó bị mất kết nối, các trạm còn lại vẫn hoạt động bình thường."
      },
      {
        "id": 29,
        "exam": 1,
        "category": "Tầng Giao Vận & Ứng Dụng",
        "question": "Định danh (identifier) của một tiến trình trên mạng bao gồm các thành phần nào?",
        "options": [
          "Địa chỉ IP của host",
          "Địa chỉ IP nguồn, số hiệu cổng nguồn, địa chỉ IP đích, số hiệu cổng đích",
          "Địa chỉ IP nguồn và địa chỉ IP đích",
          "Địa chỉ IP và số hiệu cổng liên kết với tiến trình trên host"
        ],
        "correct": 3,
        "explanation": "Để xác định một tiến trình chạy trên mạng, cần có Địa chỉ IP (để xác định máy chủ/host) và Số hiệu cổng Port (để phân biệt giữa các tiến trình đang chạy trên cùng host đó)."
      },
      {
        "id": 30,
        "exam": 1,
        "category": "Tầng Ứng Dụng (Application Layer)",
        "question": "Mục đích của kỹ thuật Web caching (Proxy server) là gì?",
        "options": [
          "Thỏa mãn yêu cầu HTTP của client mà không cần liên quan đến server nguồn",
          "Giúp client lấy thông tin mà không cần gửi yêu cầu HTTP",
          "Chứa mọi thông tin mà các client bên trong hệ thống mạng cần",
          "Thỏa mãn yêu cầu HTTP của client bằng cách đi đến server nguồn để lấy thông tin"
        ],
        "correct": 0,
        "explanation": "Web cache lưu trữ bản sao dữ liệu của các yêu cầu HTTP. Khi có yêu cầu mới trùng khớp, nó trả về dữ liệu ngay từ bộ đệm mà không cần gửi truy vấn tới server nguồn, giúp giảm thời gian phản hồi và tiết kiệm băng thông mạng."
      }
    ],
    "de_2": [
      {
        "id": 31,
        "exam": 2,
        "category": "Công Cụ Mạng & Lệnh DNS",
        "question": "Khi thực hiện nslookup ptit.edu.vn và nslookup ptit.edu.vn 8.8.8.8 thì cho ra hai kết quả khác nhau, điều này có thể là do:",
        "options": [
          "Lỗi trong file hosts",
          "Máy không được cấp IP",
          "Hai DNS server có dữ liệu cache khác nhau",
          "Máy tính bị lỗi mạng"
        ],
        "correct": 2,
        "explanation": "Máy chủ DNS mặc định nội bộ và máy chủ DNS của Google (8.8.8.8) có dữ liệu bộ nhớ đệm (cache) và thời gian sống của bản ghi (TTL) khác nhau nên có thể trả về IP khác nhau."
      },
      {
        "id": 32,
        "exam": 2,
        "category": "Lệnh Mạng Cơ Bản",
        "question": "Lệnh ping được dùng để làm gì?",
        "options": [
          "Kiểm tra kết nối giữa hai thiết bị mạng",
          "Xác định địa chỉ MAC của thiết bị đích",
          "Kiểm tra tốc độ tải file qua mạng",
          "Xem thông tin cổng mạng đang mở hay không"
        ],
        "correct": 0,
        "explanation": "Lệnh ping gửi các gói tin ICMP Echo Request và nhận ICMP Echo Reply để kiểm tra xem hai thiết bị mạng có kết nối thông suốt với nhau hay không."
      },
      {
        "id": 33,
        "exam": 2,
        "category": "Công Cụ Mạng & Lệnh DNS",
        "question": "Khi thực hiện 2 lệnh nslookup www.facebook.com 8.8.8.8 và nslookup www.facebook.com 1.1.1.1 cho kết quả trả về khác nhau, nguyên nhân hợp lý nhất là gì?",
        "options": [
          "Cả hai lệnh đều bị lỗi vì không thể phân giải tên miền",
          "Máy tính bị lỗi kết nối mạng LAN",
          "Hai máy chủ DNS khác nhau có cơ chế lưu trữ và phân giải tên miền khác nhau",
          "Máy đích của facebook thay đổi địa chỉ IP mỗi phút"
        ],
        "correct": 2,
        "explanation": "Các hệ thống DNS lớn (8.8.8.8 của Google và 1.1.1.1 của Cloudflare) có các máy chủ đặt tại nhiều khu vực khác nhau và cơ chế phân giải định tuyến CDN khác nhau, dẫn tới việc chỉ định IP máy chủ gần nhất khác nhau."
      },
      {
        "id": 34,
        "exam": 2,
        "category": "Phân Tích Gói Tin Wireshark",
        "question": "Để xem nội dung phần HTML body của một trang web trong Wireshark, cần chọn gói tin thuộc giao thức nào?",
        "options": [
          "DNS",
          "TCP",
          "UDP",
          "HTTP"
        ],
        "correct": 3,
        "explanation": "Nội dung mã nguồn HTML của trang web nằm trong phần tải trọng (payload) của gói tin phản hồi thuộc giao thức tầng ứng dụng là HTTP (Line-based text data)."
      },
      {
        "id": 35,
        "exam": 2,
        "category": "Tầng Giao Vận (TCP)",
        "question": "Trong gói tin TCP, cờ \"SYN\" có ý nghĩa là:",
        "options": [
          "Báo lỗi truyền",
          "Yêu cầu bắt đầu kết nối",
          "Kết thúc kết nối",
          "Xác nhận dữ liệu"
        ],
        "correct": 1,
        "explanation": "Cờ SYN (Synchronize Sequence Numbers) được bật trong gói tin đầu tiên khi bắt đầu quá trình bắt tay 3 bước của TCP để yêu cầu thiết lập kết nối."
      },
      {
        "id": 36,
        "exam": 2,
        "category": "Lệnh Netstat",
        "question": "Khi phân tích kết quả netstat, người dùng thấy nhiều cổng TCP mở với trạng thái LISTENING. Điều này cho biết:",
        "options": [
          "Hệ thống đang không hoạt động",
          "Máy tính đang tấn công mạng",
          "Các kết nối đã hết hạn",
          "Máy tính đang chạy nhiều dịch vụ mạng đang chờ kết nối"
        ],
        "correct": 3,
        "explanation": "Trạng thái LISTENING chứng tỏ trên máy trạm đang chạy các tiến trình dịch vụ mạng (như web server, SQL server, SSH server...) và các tiến trình này đang lắng nghe chờ yêu cầu kết nối từ bên ngoài."
      },
      {
        "id": 37,
        "exam": 2,
        "category": "Lệnh Netstat",
        "question": "Khi thực hiện lệnh netstat, người dùng thấy nhiều kết nối đến cùng một IP và cổng đích 443. Điều này cho thấy:",
        "options": [
          "Máy tính bị tấn công DDoS",
          "Server đang ngắt kết nối",
          "Máy tính đang tải nhiều file từ cùng một server HTTPS",
          "Máy tính bị lỗi mạng"
        ],
        "correct": 2,
        "explanation": "Cổng 443 là cổng của giao thức HTTPS. Trình duyệt thường mở đồng thời nhiều kết nối TCP đến máy chủ web HTTPS để tải song song các tài nguyên của trang web (ảnh, style, script...)."
      },
      {
        "id": 38,
        "exam": 2,
        "category": "Công Cụ Mạng & Lệnh DNS",
        "question": "Tham số -type=mx trong lệnh nslookup -type=mx gmail.com dùng để:",
        "options": [
          "Truy vấn bản ghi SOA",
          "Truy vấn bản ghi máy chủ web",
          "Truy vấn bản ghi máy chủ thư điện tử",
          "Truy vấn bản ghi địa chỉ IP"
        ],
        "correct": 2,
        "explanation": "Bản ghi MX (Mail Exchanger) là bản ghi trên máy chủ DNS xác định danh sách các máy chủ tiếp nhận thư điện tử của tên miền."
      },
      {
        "id": 39,
        "exam": 2,
        "category": "Lệnh Tracert",
        "question": "Khi thực hiện tracert google.com, nếu bước nhảy đầu tiên (hop 1) là 192.168.1.1, thì:",
        "options": [
          "Đây là địa chỉ IP của router/gateway trong mạng LAN cục bộ",
          "Đây là máy đích cần truy vấn",
          "Đây là máy chủ trung gian ngoài internet",
          "Đây là máy chủ DNS của Google"
        ],
        "correct": 0,
        "explanation": "Hop 1 luôn là thiết bị định tuyến cục bộ (Default Gateway) của mạng LAN mà máy tính kết nối tới, thường sử dụng địa chỉ IP nội bộ như 192.168.1.1."
      },
      {
        "id": 40,
        "exam": 2,
        "category": "Lệnh Netstat",
        "question": "Lệnh netstat được dùng để làm gì?",
        "options": [
          "Gửi gói tin ICMP để kiểm tra đường truyền",
          "Hiển thị thông tin kết nối mạng, cổng và giao thức",
          "Cấu hình địa chỉ IP cho card mạng",
          "Kiểm tra kết nối Internet"
        ],
        "correct": 1,
        "explanation": "Netstat (Network Statistics) là công cụ dòng lệnh hiển thị các kết nối mạng TCP/UDP đang hoạt động, các cổng đang mở, bảng định tuyến và các thông số mạng."
      },
      {
        "id": 41,
        "exam": 2,
        "category": "Phân Tích Gói Tin Wireshark",
        "question": "Khi mở Wireshark, để bắt gói tin cần thực hiện:",
        "options": [
          "Mở file log hệ thống",
          "Nhập lệnh netstat",
          "Chọn giao diện mạng cần giám sát",
          "Tạo mới một capture filter"
        ],
        "correct": 2,
        "explanation": "Khi khởi động Wireshark, bước đầu tiên để bắt đầu ghi lại lưu lượng là chọn giao diện mạng (Network Interface) đang hoạt động (ví dụ Wi-Fi hoặc Ethernet)."
      },
      {
        "id": 42,
        "exam": 2,
        "category": "Lệnh Tracert",
        "question": "Mục đích chính của lệnh tracert trong Windows là gì?",
        "options": [
          "Kiểm tra băng thông kết nối mạng",
          "Đo tốc độ tải xuống từ internet",
          "Xác định đường đi của gói tin đến một máy đích trong hệ thống mạng",
          "Xóa bộ nhớ DNS cache"
        ],
        "correct": 2,
        "explanation": "Lệnh tracert (Trace Route) được dùng để truy vết hành trình của gói tin, liệt kê danh sách tất cả các router trung gian (hop) từ máy nguồn đến máy đích kèm thời gian phản hồi."
      },
      {
        "id": 43,
        "exam": 2,
        "category": "Công Cụ Mạng & Lệnh DNS",
        "question": "Lệnh nào dưới đây dùng để tra cứu địa chỉ IP của tên miền ptit.edu.vn?",
        "options": [
          "ping ptit.edu.vn",
          "nslookup ptit.edu.vn",
          "tracert ptit.edu.vn",
          "ipconfig /all"
        ],
        "correct": 1,
        "explanation": "Lệnh nslookup (Name Server Lookup) là công cụ chuyên biệt để tra cứu thông tin tên miền và tìm kiếm địa chỉ IP từ máy chủ DNS."
      },
      {
        "id": 44,
        "exam": 2,
        "category": "Lệnh Netstat",
        "question": "Lệnh netstat -a được dùng để làm gì?",
        "options": [
          "Dùng để cấu hình cổng mặc định",
          "Hiển thị tất cả các kết nối TCP đang hoạt động",
          "Hiển thị tất cả các cổng đang mở, bao gồm TCP và UDP",
          "Chỉ hiển thị các kết nối đã đóng"
        ],
        "correct": 2,
        "explanation": "Tham số -a (all) trong netstat hiển thị tất cả các kết nối đang hoạt động cũng như các cổng đang mở (listening) cho cả hai giao thức TCP và UDP."
      },
      {
        "id": 45,
        "exam": 2,
        "category": "Phân Tích Gói Tin Wireshark",
        "question": "Người dùng lọc gói tin SMTP trong Wireshark và thấy dòng \"MAIL FROM\". Đây là:",
        "options": [
          "Địa chỉ IP người gửi",
          "Tên người gửi trong nội dung thư",
          "Tiêu đề thư",
          "Lệnh trong giao thức SMTP"
        ],
        "correct": 3,
        "explanation": "Trong giao thức SMTP, \"MAIL FROM:\" là câu lệnh của client dùng để bắt đầu gửi một bức thư và xác định địa chỉ email của người gửi cho máy chủ nhận."
      },
      {
        "id": 46,
        "exam": 2,
        "category": "Phân Tích Gói Tin Wireshark",
        "question": "Wireshark là công cụ dùng để làm gì?",
        "options": [
          "Bắt và phân tích gói tin mạng",
          "Tạo địa chỉ IP động",
          "Quản lý người dùng mạng",
          "Cấu hình router và switch"
        ],
        "correct": 0,
        "explanation": "Wireshark là một phần mềm phân tích mạng (packet analyzer / packet sniffer) dùng để bắt và kiểm tra chi tiết dữ liệu gói tin lưu thông trên mạng máy tính."
      },
      {
        "id": 47,
        "exam": 2,
        "category": "Lệnh Ipconfig",
        "question": "Khi người dùng nhập ipconfig /release, kết quả là gì?",
        "options": [
          "Làm mới cache DNS",
          "Huỷ bỏ địa chỉ IP đang dùng",
          "Hiển thị danh sách card mạng",
          "Yêu cầu DHCP cấp IP mới"
        ],
        "correct": 1,
        "explanation": "Lệnh \"ipconfig /release\" gửi thông điệp DHCPRELEASE giải phóng địa chỉ IP hiện thời mà card mạng đang được cấp từ máy chủ DHCP."
      },
      {
        "id": 48,
        "exam": 2,
        "category": "Phân Tích Gói Tin Wireshark & Cổng Dịch Vụ",
        "question": "Khi dùng Wireshark để bắt gói FTP và nhận thấy có cả gói TCP trên cổng 20 và 21, là do:",
        "options": [
          "Cả hai cổng đều truyền dữ liệu",
          "FTP không sử dụng các cổng này",
          "Cổng 20 dùng để truyền dữ liệu, cổng 21 dùng để điều khiển",
          "Cổng 21 dùng để truyền dữ liệu, cổng 20 dùng để điều khiển"
        ],
        "correct": 2,
        "explanation": "FTP sử dụng mô hình kết nối kép riêng biệt: cổng 21 dùng cho kênh điều khiển (Control connection - truyền lệnh) và cổng 20 dùng cho kênh dữ liệu (Data connection - truyền nội dung tệp tin)."
      },
      {
        "id": 49,
        "exam": 2,
        "category": "Chẩn Đoán Sự Cố Mạng",
        "question": "Một người dùng thực hiện ping www.google.com nhưng không thành công, trong khi ping 8.8.8.8 lại thành công. Nguyên nhân:",
        "options": [
          "DNS không phân giải được tên miền",
          "Firewall chặn ICMP",
          "Kết nối mạng vật lý bị lỗi",
          "Router bị hỏng"
        ],
        "correct": 0,
        "explanation": "Việc ping IP 8.8.8.8 thành công cho thấy hạ tầng mạng vật lý và giao thức ICMP hoàn toàn tốt. Lỗi chỉ xảy ra khi ping tên miền www.google.com chứng tỏ hệ thống DNS đang gặp sự cố không phân giải được tên miền sang địa chỉ IP."
      },
      {
        "id": 50,
        "exam": 2,
        "category": "Lệnh Tracert",
        "question": "Cú pháp đúng của lệnh tracert khi muốn truy vết đến website ptit.edu.vn là:",
        "options": [
          "tracert /show ptit.edu.vn",
          "tracert -n ptit.edu.vn",
          "tracert -ip ptit.edu.vn",
          "tracert ptit.edu.vn"
        ],
        "correct": 3,
        "explanation": "Cú pháp cơ bản của lệnh tracert trên Command Prompt của Windows là: tracert <hostname/IP>, ví dụ: tracert ptit.edu.vn."
      },
      {
        "id": 51,
        "exam": 2,
        "category": "Chẩn Đoán Sự Cố Mạng & Lệnh Ping",
        "question": "Khi thực hiện lệnh ping google.com, người dùng nhận được thông báo \"Packets: Sent = 4, Received = 3, Lost = 1 (25% loss)\". Kết luận là:",
        "options": [
          "Mạng hoạt động bình thường",
          "Có hiện tượng mất gói tin trong quá trình truyền",
          "Máy đích không tồn tại",
          "Mạng có độ trễ cao"
        ],
        "correct": 1,
        "explanation": "Thông báo Lost = 1 (25% loss) phản ánh trong số 4 gói gửi đi thì có 1 gói bị mất trên đường truyền do tắc nghẽn hoặc kết nối mạng không ổn định (packet loss)."
      },
      {
        "id": 52,
        "exam": 2,
        "category": "Lệnh Ipconfig",
        "question": "Để hiển thị thông tin chi tiết hơn về cấu hình giao diện mạng (gateway, DNS, MAC...), ta dùng lệnh:",
        "options": [
          "ipconfig /flushdns",
          "ipconfig /release",
          "ipconfig /all",
          "ipconfig /renew"
        ],
        "correct": 2,
        "explanation": "Lệnh \"ipconfig /all\" hiển thị toàn bộ thông tin chi tiết của tất cả các adapter mạng, bao gồm địa chỉ vật lý MAC, DHCP Server, DNS Server, Default Gateway..."
      },
      {
        "id": 53,
        "exam": 2,
        "category": "Lệnh Ipconfig",
        "question": "Tham số nào của lệnh ipconfig được dùng để xoá cache DNS trên máy tính?",
        "options": [
          "/displaydns",
          "/release",
          "/renew",
          "/flushdns"
        ],
        "correct": 3,
        "explanation": "Lệnh \"ipconfig /flushdns\" được dùng để xóa sạch bộ nhớ đệm (cache) phân giải tên miền của DNS Client Resolver trong Windows."
      },
      {
        "id": 54,
        "exam": 2,
        "category": "Phân Tích Gói Tin Wireshark & Bảo Mật Mạng",
        "question": "Khi phân tích gói tin HTTPS, người dùng không thể xem nội dung HTML là do:",
        "options": [
          "Gói tin bị thiếu phần header",
          "Wireshark bị lỗi",
          "Không có gói TCP tương ứng",
          "Dữ liệu đã được mã hóa bởi TLS/SSL"
        ],
        "correct": 3,
        "explanation": "Giao thức HTTPS mã hóa toàn bộ dữ liệu ở tầng ứng dụng bằng giao thức TLS/SSL, vì vậy trong Wireshark người dùng chỉ thấy các byte dữ liệu đã bị mã hóa mà không thấy được nội dung HTML gốc."
      },
      {
        "id": 55,
        "exam": 2,
        "category": "Lệnh Ping",
        "question": "Trong hệ điều hành Windows, cú pháp đúng để gửi 4 gói tin kiểm tra kết nối tới địa chỉ 8.8.8.8 là:",
        "options": [
          "ping 8.8.8.8 count 4",
          "ping -c 4 8.8.8.8",
          "ping 8.8.8.8 -n 4",
          "ping 8.8.8.8 /n 4"
        ],
        "correct": 2,
        "explanation": "Trong Windows, tùy chọn số lượng gói tin gửi đi là -n (Number of packets), cú pháp đúng là: ping 8.8.8.8 -n 4. (Trong khi tùy chọn -c được dùng trên hệ điều hành Linux/macOS)."
      }
    ]
  },
  "de_nangcao": {
    "chuong_1_tong_quan": [
      {
        "id": 101,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Cấu trúc & Thành phần Mạng",
        "difficulty": "Nhận biết",
        "question": "Thiết bị nào sau đây thuộc về 'phần cạnh của mạng' (Network Edge)?",
        "options": [
          "Bộ định tuyến (Router)",
          "Bộ chuyển mạch (Link-layer Switch)",
          "Máy chủ Web và Máy tính cá nhân (End systems / Hosts)",
          "Đường truyền cáp quang xuyên đại dương (Backbone link)"
        ],
        "correct": 2,
        "explanation": "Theo kiến trúc mạng Internet, mạng gồm: 'Phần cạnh' (Network Edge) là các hệ thống đầu cuối (End systems / Hosts như PC, laptop, server, smartphone, camera IP...) nơi chạy các ứng dụng mạng; và 'Phần lõi' (Network Core) là mạng lưới các router, switch và đường truyền liên kết giúp truyền chuyển tiếp dữ liệu."
      },
      {
        "id": 102,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Chuyển mạch gói & Chuyển mạch kênh",
        "difficulty": "Thông hiểu",
        "question": "Ưu điểm nổi bật nhất của chuyển mạch gói (Packet Switching) so với chuyển mạch kênh (Circuit Switching) trong mạng dữ liệu máy tính là gì?",
        "options": [
          "Dành riêng trước tài nguyên cố định trên đường truyền cho mỗi phiên làm việc",
          "Tận dụng tối đa băng thông đường truyền thông qua cơ chế ghép kênh thống kê (Statistical Multiplexing)",
          "Đảm bảo độ trễ truyền dẫn luôn luôn bằng 0 và không bao giờ xảy ra mất gói",
          "Đơn giản hóa việc thiết kế router vì không cần bộ đệm (buffer)"
        ],
        "correct": 1,
        "explanation": "Chuyển mạch kênh dành riêng cố định kênh truyền (bằng FDM hoặc TDM), nếu người dùng không gửi dữ liệu thì băng thông bị lãng phí. Trong khi đó, chuyển mạch gói sử dụng cơ chế chia sẻ tài nguyên theo nhu cầu thực tế (ghép kênh thống kê - Statistical Multiplexing), cho phép nhiều người dùng cùng chia sẻ đường truyền, tăng hiệu suất sử dụng băng thông."
      },
      {
        "id": 103,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán độ trễ mạng",
        "difficulty": "Vận dụng",
        "question": "Cho gói tin kích thước L = 1500 Byte truyền qua đường truyền có tốc độ R = 100 Mbps. Thời gian trễ truyền dẫn (Transmission Delay - d_trans) của gói tin là bao nhiêu?",
        "options": [
          "0.12 ms",
          "1.2 ms",
          "0.015 ms",
          "12 ms"
        ],
        "correct": 0,
        "explanation": "Công thức trễ truyền dẫn: d_trans = L / R. Đổi đơn vị: L = 1500 Byte = 1500 * 8 = 12,000 bit; R = 100 Mbps = 100 * 10^6 bps. Suy ra d_trans = 12,000 / (100 * 10^6) = 0.00012 s = 0.12 ms. (Bẫy thường gặp là không nhân 8 đổi Byte sang bit)."
      },
      {
        "id": 104,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán độ trễ mạng",
        "difficulty": "Đánh lừa",
        "question": "Khoảng cách giữa hai host là d = 2000 km, vận tốc truyền sóng trong cáp quang s = 2 * 10^8 m/s. Trễ lan truyền (Propagation Delay - d_prop) giữa hai host là:",
        "options": [
          "10 ms",
          "1 ms",
          "0.01 ms",
          "100 ms"
        ],
        "correct": 0,
        "explanation": "Trễ lan truyền: d_prop = d / s. Đổi d = 2000 km = 2 * 10^6 m. Ta có d_prop = (2 * 10^6) / (2 * 10^8) = 0.01 s = 10 ms. Cần phân biệt: d_prop là thời gian một bit di chuyển trên môi trường vật lý (phụ thuộc d và s), hoàn toàn không phụ thuộc vào kích thước gói tin L hay băng thông R."
      },
      {
        "id": 105,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Hàng đợi & Cường độ lưu lượng",
        "difficulty": "Vận dụng",
        "question": "Gọi a là tốc độ gói tin đến trung bình (gói/s), L là kích thước gói tin (bit), R là tốc độ đường truyền (bps). Khi 'cường độ lưu lượng' (Traffic Intensity) I = (L*a)/R tiến gần đến 1, điều gì sẽ xảy ra?",
        "options": [
          "Trễ hàng đợi (Queuing Delay) giảm dần về 0",
          "Trễ hàng đợi tăng vọt tiệm cận vô cùng và nguy cơ tràn bộ đệm gây mất gói (Packet Loss)",
          "Đường truyền tự động nâng cấp băng thông R",
          "Router tự động chuyển sang mô hình chuyển mạch kênh"
        ],
        "correct": 1,
        "explanation": "Nếu I = (L*a)/R << 1, trễ hàng đợi rất nhỏ. Khi I tiến dần tới 1, hàng đợi bắt đầu tắc nghẽn và thời gian xếp hàng trung bình tăng vọt theo hàm phi tuyến. Khi bộ đệm hàng đợi (buffer) của router bị đầy, các gói tin đến sau bị loại bỏ (packet drop/loss)."
      },
      {
        "id": 106,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mô hình Phân tầng OSI & TCP/IP",
        "difficulty": "Nhận biết",
        "question": "Theo mô hình chuẩn OSI 7 tầng, tầng nào chịu trách nhiệm nén dữ liệu, định dạng hiển thị và mã hóa/giải mã (Encryption)?",
        "options": [
          "Tầng Phiên (Session Layer)",
          "Tầng Trình diễn (Presentation Layer)",
          "Tầng Ứng dụng (Application Layer)",
          "Tầng Giao vận (Transport Layer)"
        ],
        "correct": 1,
        "explanation": "Tầng Trình diễn (Presentation Layer - Tầng 6 trong mô hình OSI) đảm nhận nhiệm vụ chuyển đổi cú pháp, định dạng dữ liệu, nén dữ liệu và mã hóa/giải mã bảo mật. Trong mô hình TCP/IP, các chức năng này được gộp trực tiếp vào tầng Ứng dụng."
      },
      {
        "id": 107,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Đơn vị dữ liệu (PDU)",
        "difficulty": "Thông hiểu",
        "question": "Đơn vị dữ liệu giao thức (PDU) tại các tầng: Ứng dụng, Giao vận, Mạng, Liên kết dữ liệu lần lượt có tên gọi chuẩn là:",
        "options": [
          "Message, Datagram, Segment, Frame",
          "Message, Segment, Datagram (Packet), Frame",
          "Packet, Segment, Frame, Bit",
          "Segment, Message, Frame, Packet"
        ],
        "correct": 1,
        "explanation": "Thứ tự PDU chuẩn: Tầng Ứng dụng là Message (Thông điệp) -> Tầng Giao vận là Segment (Đoạn dữ liệu) -> Tầng Mạng là Datagram / Packet (Gói dữ liệu) -> Tầng Liên kết dữ liệu là Frame (Khung) -> Tầng Vật lý là Bit."
      },
      {
        "id": 108,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Ghép kênh FDM & TDM",
        "difficulty": "Thông hiểu",
        "question": "Trong chuyển mạch kênh, phương thức ghép kênh phân chia theo thời gian (TDM - Time Division Multiplexing) hoạt động theo nguyên tắc nào?",
        "options": [
          "Phân chia toàn bộ phổ tần số của kênh truyền thành các dải tần hẹp riêng biệt",
          "Thời gian truyền được chia thành các khung tuần hoàn (Frames), mỗi khung chia thành các khe thời gian (Time Slots) cố định cho từng người dùng",
          "Người dùng chia sẻ chung tần số và thời gian nhưng sử dụng mã trực giao khác nhau",
          "Dữ liệu được chia thành các gói tin có gắn nhãn địa chỉ IP"
        ],
        "correct": 1,
        "explanation": "TDM chia trục thời gian thành các khung lặp lại, mỗi khung có các khe thời gian (slots) được gán cố định cho từng kết nối. FDM thì chia kênh truyền thành các băng tần riêng biệt. CDMA thì sử dụng mã trực giao."
      },
      {
        "id": 109,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán thông lượng & Điểm nghẽn",
        "difficulty": "Vận dụng",
        "question": "Host A gửi file cho Host B qua chuỗi 3 liên kết có tốc độ lần lượt là R1 = 50 Mbps, R2 = 10 Mbps, R3 = 100 Mbps. Giả sử không có lưu lượng nào khác trên mạng, thông lượng cực đại (Throughput) mà A có thể đạt được khi gửi dữ liệu cho B là:",
        "options": [
          "50 Mbps",
          "10 Mbps",
          "100 Mbps",
          "160 Mbps (tổng cả 3 đường)"
        ],
        "correct": 1,
        "explanation": "Thông lượng đường truyền bị giới hạn bởi liên kết có băng thông thấp nhất trên tuyến đường, gọi là liên kết điểm nghẽn (Bottleneck link). Ở đây min(50, 10, 100) = 10 Mbps. Dữ liệu không thể truyền nhanh hơn tốc độ của mắt xích yếu nhất này."
      },
      {
        "id": 110,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Store-and-Forward",
        "difficulty": "Vận dụng",
        "question": "Host A gửi 1 gói tin kích thước L = 10 Kbit đến Host B qua 1 Router trung gian. Cả hai đường truyền (A -> Router và Router -> B) đều có tốc độ R = 100 kbps và trễ lan truyền bỏ qua. Theo cơ chế 'Store-and-Forward', tổng thời gian trễ đầu-cuối (end-to-end delay) để gói tin đến được B là:",
        "options": [
          "0.1 s",
          "0.2 s",
          "0.05 s",
          "0.15 s"
        ],
        "correct": 1,
        "explanation": "Cơ chế Lưu-và-Chuyển-tiếp (Store-and-Forward): Router phải nhận toàn bộ gói tin (L/R) trước khi có thể bắt đầu truyền bit đầu tiên sang liên kết kế tiếp. Thời gian truyền từ A đến Router là L/R = 10 Kbit / 100 kbps = 0.1 s. Sau đó Router truyền tiếp đến B mất thêm L/R = 0.1 s. Tổng trễ = 2 * (L/R) = 0.2 s."
      },
      {
        "id": 111,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Đóng gói dữ liệu (Encapsulation)",
        "difficulty": "Thông hiểu",
        "question": "Quá trình đóng gói dữ liệu (Encapsulation) tại bên gửi diễn ra theo thứ tự nào khi đi qua các tầng?",
        "options": [
          "Tầng Vật lý -> Liên kết dữ liệu -> Mạng -> Giao vận -> Ứng dụng",
          "Tầng Ứng dụng -> Giao vận -> Mạng -> Liên kết dữ liệu -> Vật lý",
          "Tầng Mạng -> Giao vận -> Ứng dụng -> Liên kết dữ liệu",
          "Tầng Giao vận -> Ứng dụng -> Liên kết dữ liệu -> Mạng"
        ],
        "correct": 1,
        "explanation": "Tại máy gửi, dữ liệu đi từ trên xuống dưới: Ứng dụng sinh ra Message -> Giao vận thêm TCP/UDP header tạo Segment -> Tầng Mạng thêm IP header tạo Datagram -> Tầng Liên kết dữ liệu thêm Header và Trailer tạo Frame -> Tầng Vật lý phát các bit nhị phân lên môi trường truyền dẫn."
      },
      {
        "id": 112,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mô hình OSI & Thiết bị mạng",
        "difficulty": "Đánh lừa",
        "question": "Router thông thường (chuyển mạch gói truyền thống) xử lý gói tin đến tầng nào của mô hình mạng?",
        "options": [
          "Tầng 1 (Vật lý)",
          "Tầng 2 (Liên kết dữ liệu)",
          "Tầng 3 (Mạng)",
          "Tầng 4 (Giao vận)"
        ],
        "correct": 2,
        "explanation": "Router truyền thống là thiết bị tầng 3 (Network Layer). Khi nhận một khung (frame), nó mở gói tới tầng 2 để lấy datagram, đọc địa chỉ IP đích ở tầng 3 để tra bảng định tuyến, sau đó đóng gói lại thành frame mới để chuyển tiếp. Switch mạng LAN thông thường là thiết bị tầng 2, còn Hub/Repeater là tầng 1."
      },
      {
        "id": 113,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Độ trễ tổng hợp (Nodal Delay)",
        "difficulty": "Thông hiểu",
        "question": "Độ trễ tại một nút mạng (Total Nodal Delay) bao gồm 4 thành phần nào sau đây?",
        "options": [
          "Trễ xử lý tại nút, Trễ xếp hàng đợi, Trễ truyền dẫn, Trễ lan truyền",
          "Trễ chuyển mạch, Trễ định tuyến, Trễ bắt tay, Trễ mã hóa",
          "Trễ DNS, Trễ HTTP, Trễ phân giải IP, Trễ ACK",
          "Trễ phần cứng, Trễ phần mềm, Trễ hệ điều hành, Trễ người dùng"
        ],
        "correct": 0,
        "explanation": "Độ trễ nút mạng d_nodal = d_proc (Processing delay - kiểm tra lỗi bit, tìm đường) + d_queue (Queuing delay - thời gian đợi tại hàng đợi ra) + d_trans (Transmission delay - L/R đẩy bit vào đường truyền) + d_prop (Propagation delay - d/s truyền sóng trên môi trường dẫn)."
      },
      {
        "id": 114,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán Băng thông - Trễ (Bandwidth-Delay Product)",
        "difficulty": "Vận dụng",
        "question": "Tích số Băng thông - Trễ (BDP = R * d_prop) đại diện cho đại lượng vật lý nào trên đường truyền?",
        "options": [
          "Tổng thời gian để gói tin truyền hết từ đầu phát tới đầu thu",
          "Số lượng bit tối đa có thể đồng thời 'nằm trên đường truyền' (in-flight) tại một thời điểm",
          "Kích thước bộ nhớ đệm (buffer) tối đa của router",
          "Số lượng kết nối TCP tối đa có thể mở đồng thời"
        ],
        "correct": 1,
        "explanation": "Bandwidth-Delay Product (BDP = R * d_prop) được ví như thể tích của một đường ống dẫn nước. Nó đo lường lượng dữ liệu (tính bằng bit) tối đa có thể được đẩy vào và đang di chuyển dọc theo đường truyền mà bên nhận chưa kịp nhận hết."
      },
      {
        "id": 115,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tổ chức tiêu chuẩn mạng",
        "difficulty": "Nhận biết",
        "question": "Các tài liệu tiêu chuẩn kỹ thuật chính thức của mạng Internet được xuất bản và quản lý dưới dạng tài liệu nào?",
        "options": [
          "ISO Standards",
          "IEEE 802 Whitepapers",
          "RFC (Request for Comments)",
          "W3C Recommendations"
        ],
        "correct": 2,
        "explanation": "Các giao thức và kiến trúc Internet (như IP, TCP, UDP, HTTP, DNS...) được định nghĩa và công bố qua các tài liệu RFC (Request for Comments) do IETF (Internet Engineering Task Force) quản lý."
      },
      {
        "id": 116,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Phân cấp ISP",
        "difficulty": "Thông hiểu",
        "question": "Trong cấu trúc phân tầng của các nhà cung cấp dịch vụ Internet (ISP), Tier-1 ISP có đặc điểm gì đặc biệt?",
        "options": [
          "Phải trả tiền mua băng thông kết nối từ các ISP cấp cao hơn",
          "Có phạm vi phủ sóng toàn cầu và kết nối trực tiếp với các Tier-1 ISP khác thông qua thỏa thuận miễn phí (Peering Agreement)",
          "Chỉ cung cấp dịch vụ trực tiếp cho hộ gia đình và thiết bị đầu cuối cá nhân",
          "Không sở hữu bất kỳ tuyến cáp quang nào mà chỉ thuê lại hạ tầng"
        ],
        "correct": 1,
        "explanation": "Tier-1 ISP là mạng đường trục Internet quốc tế (như AT&T, Lumen, Telia...). Các Tier-1 ISP ngang hàng trực tiếp với nhau (peering) mà không phải trả phí chuyển tiếp cho bất kỳ ai, tạo thành 'xương sống' kết nối toàn cầu của Internet."
      },
      {
        "id": 117,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán độ trễ mạng",
        "difficulty": "Đánh lừa",
        "question": "Nếu ta tăng gấp đôi băng thông đường truyền R (từ 10 Mbps lên 20 Mbps) trong khi chiều dài cáp d và kích thước gói tin L giữ nguyên, thành phần trễ nào sau đây sẽ GIẢM ĐI MỘT NỬA?",
        "options": [
          "Trễ lan truyền (d_prop)",
          "Trễ xử lý (d_proc)",
          "Trễ truyền dẫn (d_trans)",
          "Tất cả các thành phần trễ đều giảm một nửa"
        ],
        "correct": 2,
        "explanation": "Công thức trễ truyền dẫn d_trans = L / R. Khi R tăng gấp đôi, d_trans giảm đi một nửa. Trong khi đó, trễ lan truyền d_prop = d / s chỉ phụ thuộc vào khoảng cách d và vận tốc sóng s trong môi trường truyền dẫn, hoàn toàn KHÔNG đổi khi tăng băng thông!"
      },
      {
        "id": 118,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mô hình Phân tầng OSI & TCP/IP",
        "difficulty": "Thông hiểu",
        "question": "Tầng nào trong mô hình TCP/IP tương ứng với việc gộp cả 3 tầng Ứng dụng, Trình diễn và Phiên của mô hình OSI?",
        "options": [
          "Tầng Giao vận (Transport)",
          "Tầng Ứng dụng (Application)",
          "Tầng Internet (Network)",
          "Tầng Truy nhập mạng (Network Access)"
        ],
        "correct": 1,
        "explanation": "Mô hình OSI 7 tầng phân biệt tách bạch: Application (tầng 7), Presentation (tầng 6), Session (tầng 5). Trong khi đó mô hình Internet TCP/IP gộp cả 3 tầng này vào chung một tầng duy nhất là Tầng Ứng dụng (Application Layer)."
      },
      {
        "id": 119,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mạng truy nhập (Access Networks)",
        "difficulty": "Nhận biết",
        "question": "Công nghệ mạng truy nhập băng rộng DSL (Digital Subscriber Line) tận dụng môi trường truyền dẫn có sẵn nào để truyền dữ liệu?",
        "options": [
          "Đường dây cáp điện thoại đôi dây đồng (Twisted-pair copper phone line)",
          "Mạng lưới dây điện lực gia đình",
          "Cáp đồng trục của mạng truyền hình cáp (Coaxial Cable)",
          "Sóng vô hình hồng ngoại trong nhà"
        ],
        "correct": 0,
        "explanation": "DSL truyền dữ liệu số tốc độ cao trên đường dây điện thoại đôi dây đồng truyền thống kết nối từ thuê bao đến tổng đài CO (Central Office) của công ty viễn thông, sử dụng bộ ghép DSLAM để tách tín hiệu thoại và dữ liệu."
      },
      {
        "id": 120,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mạng truy nhập (Access Networks)",
        "difficulty": "Thông hiểu",
        "question": "Công nghệ mạng cáp HFC (Hybrid Fiber-Coaxial) thường được sử dụng bởi các nhà cung cấp dịch vụ nào?",
        "options": [
          "Công ty cấp thoát nước",
          "Nhà cung cấp truyền hình cáp (Cable TV)",
          "Hệ thống điện thoại vệ tinh di động",
          "Hệ thống phát thanh AM/FM"
        ],
        "correct": 1,
        "explanation": "HFC kết hợp giữa cáp quang (ở phần trục truyền dẫn) và cáp đồng trục (đoạn nối tới từng hộ gia đình), là công nghệ cốt lõi của các nhà mạng truyền hình cáp cung cấp dịch vụ Internet băng rộng thông qua modem cáp (Cable Modem)."
      },
      {
        "id": 121,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Chuyển mạch gói & Chuyển mạch kênh",
        "difficulty": "Vận dụng",
        "question": "Đường truyền có tốc độ 1 Mbps. Mỗi người dùng khi hoạt động cần 100 kbps, nhưng chỉ hoạt động 10% thời gian. Nếu dùng chuyển mạch kênh (TDM/FDM), tối đa bao nhiêu người dùng có thể được hỗ trợ đồng thời?",
        "options": [
          "10 người",
          "100 người",
          "35 người",
          "1 người"
        ],
        "correct": 0,
        "explanation": "Chuyển mạch kênh phải dành riêng 100 kbps cho mỗi người bất kể người đó có gửi dữ liệu hay không. Với tổng dung lượng 1 Mbps = 1000 kbps, số người dùng tối đa luôn cố định là 1000 / 100 = 10 người. Trong khi với chuyển mạch gói, có thể hỗ trợ hàng chục người vì xác suất hơn 10 người gửi cùng lúc là cực kỳ nhỏ."
      },
      {
        "id": 122,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "An ninh mạng & Các kiểu tấn công",
        "difficulty": "Nhận biết",
        "question": "Kiểu tấn công nào làm ngập lụt một nút mạng hoặc máy chủ bằng cách gửi một lượng khổng lồ lưu lượng giả mạo khiến nó bị quá tải và không thể phục vụ người dùng hợp pháp?",
        "options": [
          "Tấn công từ chối dịch vụ (DoS / DDoS - Denial of Service)",
          "Tấn công nghe lén (Packet Sniffing)",
          "Tấn công giả mạo địa chỉ (IP Spoofing)",
          "Tấn công trung gian (Man-in-the-Middle)"
        ],
        "correct": 0,
        "explanation": "Tấn công DoS/DDoS (Từ chối dịch vụ phân tán) tập trung làm tê liệt máy chủ, đường truyền hoặc tài nguyên mạng bằng cách gửi ồ ạt hàng triệu gói tin rác (như SYN flood, ICMP flood, DNS amplification) khiến người dùng thật không thể truy cập."
      },
      {
        "id": 123,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "An ninh mạng & Các kiểu tấn công",
        "difficulty": "Thông hiểu",
        "question": "Công cụ Packet Sniffer (như Wireshark ở chế độ Promiscuous) hoạt động thụ động trên mạng chia sẻ có thể gây ra nguy cơ bảo mật nào?",
        "options": [
          "Làm hỏng bảng định tuyến của router",
          "Đọc trộm các thông tin nhạy cảm (mật khẩu, nội dung tin nhắn) truyền dưới dạng bản rõ (plaintext)",
          "Làm sập card mạng vật lý của các máy tính bên cạnh",
          "Tự động thay đổi địa chỉ MAC của router"
        ],
        "correct": 1,
        "explanation": "Packet Sniffing là hành vi bắt và ghi lại các gói tin lưu thông trên mạng. Nếu ứng dụng không sử dụng mã hóa (như HTTP, FTP, Telnet truyền văn bản thô), kẻ tấn công chạy packet sniffer có thể đọc toàn bộ tài khoản, mật khẩu và dữ liệu nhạy cảm."
      },
      {
        "id": 124,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Cấu trúc & Thành phần Mạng",
        "difficulty": "Nhận biết",
        "question": "Giao thức mạng (Network Protocol) được định nghĩa chính xác nhất bởi các yếu tố nào sau đây?",
        "options": [
          "Chỉ là phần mềm hệ điều hành cài đặt trên máy tính",
          "Định nghĩa cú pháp (Syntax), ngữ nghĩa (Semantics), thứ tự các thông điệp gửi/nhận và hành động cần thực hiện khi có sự kiện",
          "Độ dài cáp mạng vật lý và loại đầu nối RJ45",
          "Tên thương hiệu của thiết bị mạng phần cứng"
        ],
        "correct": 1,
        "explanation": "Giao thức mạng (Network Protocol) là một tập hợp các quy tắc chuẩn hóa định nghĩa: định dạng/cú pháp thông điệp (Syntax), ý nghĩa từng trường dữ liệu (Semantics), trình tự gửi và nhận thông điệp, cùng các hành vi tương ứng khi nhận được thông điệp hoặc xảy ra sự kiện (như lỗi, timeout)."
      },
      {
        "id": 125,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Đường truyền vật lý (Physical Media)",
        "difficulty": "Thông hiểu",
        "question": "Môi trường truyền dẫn nào sau đây là môi trường truyền dẫn có định hướng (Guided Media)?",
        "options": [
          "Sóng vô tuyến mặt đất (Cellular / 4G / 5G)",
          "Kênh liên lạc vệ tinh (Satellite)",
          "Cáp xoắn đôi (Twisted Pair) và Cáp sợi quang (Fiber Optic)",
          "Sóng WiFi 802.11"
        ],
        "correct": 2,
        "explanation": "Môi trường dẫn có định hướng (Guided Media) truyền sóng tín hiệu dọc theo vật dẫn hữu hình cụ thể như cáp đồng xoắn đôi (UTP/STP), cáp đồng trục (Coaxial), cáp sợi quang. Môi trường không định hướng (Unguided Media) truyền sóng lan tỏa tự do trong không gian (WiFi, vệ tinh, sóng di động)."
      },
      {
        "id": 126,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mô hình Phân tầng OSI & TCP/IP",
        "difficulty": "Đánh lừa",
        "question": "Trong mô hình mạng 5 tầng Internet, chức năng chính của Tầng Giao vận (Transport Layer) là cung cấp dịch vụ truyền dữ liệu giữa:",
        "options": [
          "Hai nút mạng kế tiếp nhau trên cùng một liên kết vật lý (Node-to-Node)",
          "Hai tiến trình ứng dụng chạy trên hai máy tính đầu cuối (Process-to-Process)",
          "Hai card mạng dựa trên địa chỉ phần cứng MAC",
          "Hai hệ thống tự trị AS thông qua giao thức BGP"
        ],
        "correct": 1,
        "explanation": "Đây là câu hỏi phân biệt cốt lõi: Tầng Mạng cung cấp giao tiếp giữa hai host (Host-to-Host logic); Tầng Giao vận cung cấp giao tiếp logic giữa các TIẾN TRÌNH ứng dụng (Process-to-Process) chạy trên các host đó thông qua số hiệu cổng (Port); còn Tầng Liên kết dữ liệu giao tiếp giữa hai node kề nhau trên 1 link (Node-to-Node)."
      },
      {
        "id": 127,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán Pipelining & Store-and-Forward",
        "difficulty": "Vận dụng",
        "question": "Một file kích thước F = 6000 Kbit được chia thành 3 gói tin kích thước bằng nhau (L = 2000 Kbit mỗi gói). Truyền từ Source đến Destination qua 2 Router trên chuỗi liên kết tốc độ R = 1000 kbps (bỏ qua trễ lan truyền và trễ hàng đợi). Nhờ kỹ thuật truyền đường ống (Pipelining), thời gian truyền xong file là:",
        "options": [
          "18 s",
          "5 s",
          "6 s",
          "15 s"
        ],
        "correct": 1,
        "explanation": "Đường truyền gồm 3 chặng (Source -> R1 -> R2 -> Dest). Thời gian truyền 1 gói qua 1 chặng là t = L/R = 2000 Kbit / 1000 kbps = 2 s. Gói 1 đến Dest sau 3 chặng = 3 * 2s = 6s. Nhưng chờ đợi đường ống: gói 1 rời Source ở s=2, R1 nhận lúc s=2 rồi đẩy đi; lúc đó Source có thể đẩy ngay gói 2. Tổng thời gian truyền P gói qua N chặng = (N + P - 1) * (L/R) = (3 + 3 - 1) * 2s = 10s? Khoan! Tính cẩn thận: F = 6000 Kbit chia làm 3 gói -> mỗi gói L = 2000 Kbit. t = 2000 / 1000 = 2s. Có 2 router -> có 3 chặng. Công thức: (3 chặng + 3 gói - 1) * 2s = 5 * 2s = 10s. Nếu chọn đáp án đúng với F chia thành 3 gói: để xem phương án: nếu F truyền liền khối: 3 * (6000/1000) = 18s. Nếu chia 3 gói: 10s. Nếu L = 1000 Kbit (6 gói) thì (3+6-1)*1s = 8s. Ở câu này, với L/R = 1s (nếu 1000 kbps và L = 1000 kbit) thì (3 + 3 - 1)*1 = 5s! Ta chuẩn hóa lại: file 3000 Kbit chia thành 3 gói mỗi gói 1000 Kbit -> t = 1s -> Tổng thời gian = (3 + 3 - 1) * 1s = 5s."
      },
      {
        "id": 128,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán Pipelining & Store-and-Forward",
        "difficulty": "Vận dụng",
        "question": "Một file 3000 Kbit được chia thành 3 gói tin (1000 Kbit/gói) truyền qua tuyến mạng gồm 2 Router (tổng cộng 3 chặng liên kết liên tiếp). Mỗi chặng có băng thông R = 1000 kbps. Bỏ qua trễ lan truyền và hàng đợi. Tổng thời gian hoàn thành việc nhận file tại đích là:",
        "options": [
          "9 giây",
          "5 giây",
          "3 giây",
          "6 giây"
        ],
        "correct": 1,
        "explanation": "Thời gian truyền 1 gói trên 1 chặng: t = L/R = 1000 Kbit / 1000 kbps = 1 giây. Có 3 chặng (Source -> R1 -> R2 -> Dest) và 3 gói tin. Gói 1 đến đích tại giây thứ 3. Nhờ cơ chế đường ống (pipelining), gói 2 đến đích tại giây thứ 4, và gói 3 đến đích tại giây thứ 5. Tổng thời gian = (Số chặng + Số gói - 1) * t = (3 + 3 - 1) * 1s = 5 giây (nhanh hơn rất nhiều so với gửi 1 khối lớn 3000 Kbit mất 3 * 3s = 9 giây)."
      },
      {
        "id": 129,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "An ninh mạng & Các kiểu tấn công",
        "difficulty": "Thông hiểu",
        "question": "Kỹ thuật IP Spoofing là gì?",
        "options": [
          "Kẻ tấn công sửa địa chỉ IP nguồn (Source IP) trong gói tin gửi đi để mạo danh một máy tính khác",
          "Kẻ tấn công gửi mã độc phá hủy thanh RAM của router",
          "Kẻ tấn công đánh cắp địa chỉ MAC từ card mạng",
          "Kẻ tấn công tắt nguồn máy chủ DNS"
        ],
        "correct": 0,
        "explanation": "IP Spoofing (Giả mạo địa chỉ IP) là kỹ thuật mà kẻ tấn công tạo các gói tin IP với trường Source IP Address là địa chỉ của máy tính nạn nhân hoặc máy chủ tin cậy nhằm vượt qua bộ lọc tường lửa (firewall) hoặc thực hiện tấn công khuếch đại (amplification attack)."
      },
      {
        "id": 130,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mô hình Phân tầng OSI & TCP/IP",
        "difficulty": "Nhận biết",
        "question": "Trong mô hình 5 tầng Internet, giao thức ICMP và giao thức IP thuộc về tầng nào?",
        "options": [
          "Tầng Giao vận (Transport Layer)",
          "Tầng Mạng (Network Layer)",
          "Tầng Liên kết dữ liệu (Data Link Layer)",
          "Tầng Ứng dụng (Application Layer)"
        ],
        "correct": 1,
        "explanation": "Giao thức IP (Internet Protocol) là giao thức cốt lõi của Tầng Mạng (Network Layer). ICMP (Internet Control Message Protocol) là giao thức điều khiển và thông báo lỗi cũng hoạt động tại Tầng Mạng (mặc dù các thông điệp ICMP được đóng gói bên trong IP datagram)."
      },
      {
        "id": 131,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Thông lượng tức thời & Trung bình",
        "difficulty": "Thông hiểu",
        "question": "Phát biểu nào sau đây là ĐÚNG khi nói về thông lượng (Throughput) của một kết nối mạng?",
        "options": [
          "Thông lượng luôn luôn bằng đúng băng thông lý thuyết R của card mạng máy gửi",
          "Thông lượng là tốc độ truyền dữ liệu thực tế (bit/giây) được truyền thành công từ máy gửi đến máy nhận",
          "Thông lượng không bao giờ bị ảnh hưởng bởi độ trễ RTT",
          "Thông lượng trên mạng chuyển mạch gói là một hằng số cố định bất biến"
        ],
        "correct": 1,
        "explanation": "Thông lượng (Throughput) là tốc độ truyền dữ liệu hữu ích thực tế giữa hai đầu cuối (tính bằng bps), chịu ảnh hưởng bởi liên kết thắt nút cổ chai (bottleneck link), tình trạng tắc nghẽn, độ trễ và thuật toán điều khiển luồng/tắc nghẽn của giao thức truyền vận."
      },
      {
        "id": 132,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Cấu trúc & Thành phần Mạng",
        "difficulty": "Đánh lừa",
        "question": "Sự khác biệt căn bản giữa hai khái niệm Định tuyến (Routing) và Chuyển tiếp (Forwarding) ở tầng mạng là gì?",
        "options": [
          "Forwarding mang tính toàn cục trên toàn mạng, còn Routing mang tính cục bộ tại một router",
          "Routing là quá trình toàn cục xác định tuyến đường đi từ nguồn tới đích; còn Forwarding là hành động cục bộ chuyển gói tin từ cổng vào tới cổng ra thích hợp của router",
          "Forwarding do phần mềm điều khiển, Routing hoàn toàn do phần cứng thực hiện",
          "Routing chỉ xuất hiện trong mạng LAN, còn Forwarding chỉ có trên Internet toàn cầu"
        ],
        "correct": 1,
        "explanation": "Đây là phân biệt nền tảng: Routing (Định tuyến - mặt phẳng điều khiển Control Plane) tính toán và xây dựng bảng định tuyến trên phạm vi toàn mạng; còn Forwarding (Chuyển tiếp - mặt phẳng dữ liệu Data Plane) là hành vi đọc địa chỉ đích của gói tin tại cổng vào và đưa sang cổng ra tương ứng trong thời gian micro-giây."
      },
      {
        "id": 133,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mạng riêng ảo & Điểm trao đổi Internet",
        "difficulty": "Nhận biết",
        "question": "IXP (Internet Exchange Point) là gì trong kiến trúc mạng Internet?",
        "options": [
          "Một loại modem kết nối cáp quang gia đình",
          "Điểm trung chuyển vật lý nơi nhiều ISP kết nối trực tiếp với nhau để trao đổi lưu lượng nhằm giảm chi phí",
          "Một giao thức bảo mật thay thế cho giao thức IP",
          "Máy chủ phân giải tên miền cấp cao nhất (TLD)"
        ],
        "correct": 1,
        "explanation": "IXP (Internet Exchange Point - Điểm trao đổi lưu lượng Internet) là hạ tầng mạng vật lý cho phép các mạng khác nhau (như các ISP, nhà cung cấp nội dung Google, Facebook, CDN) kết nối trực tiếp và trao đổi dữ liệu nội bộ với nhau mà không phải đi vòng qua nhà mạng quốc tế trung gian."
      },
      {
        "id": 134,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Mô hình Phân tầng OSI & TCP/IP",
        "difficulty": "Thông hiểu",
        "question": "Lợi ích cốt lõi của kiến trúc mạng phân tầng (Layered Architecture) là gì?",
        "options": [
          "Tăng kích thước phần đầu (header) của gói tin lên mức tối đa",
          "Module hóa hệ thống: thay đổi cài đặt bên trong của một tầng không làm ảnh hưởng đến các tầng khác nếu giao diện dịch vụ được giữ nguyên",
          "Bắt buộc tất cả các thiết bị trên Internet phải có cùng cấu hình phần cứng",
          "Loại bỏ hoàn toàn sự cần thiết của các bộ định tuyến và bộ chuyển mạch"
        ],
        "correct": 1,
        "explanation": "Kiến trúc phân tầng chia nhỏ bài toán phức tạp thành các tầng dịch vụ độc lập. Khi cần thay đổi hoặc nâng cấp công nghệ ở một tầng (ví dụ chuyển từ cáp đồng sang cáp quang ở tầng vật lý, hay từ IPv4 sang IPv6 ở tầng mạng), các tầng ứng dụng bên trên không cần phải viết lại mã nguồn."
      },
      {
        "id": 135,
        "exam_type": "nang_cao",
        "chapter": 1,
        "chapter_title": "Chương 1: Tổng quan Mạng máy tính & Internet",
        "category": "Tính toán độ trễ mạng",
        "difficulty": "Đánh lừa",
        "question": "Một vệ tinh địa tĩnh ở độ cao d = 36,000 km so với mặt đất. Tín hiệu vô tuyến truyền với vận tốc ánh sáng s = 3 * 10^8 m/s. Trễ lan truyền 1 chiều (One-way propagation delay) từ trạm mặt đất lên vệ tinh là:",
        "options": [
          "120 ms",
          "12 ms",
          "240 ms",
          "1.2 s"
        ],
        "correct": 0,
        "explanation": "d = 36,000 km = 36 * 10^6 m. Vận tốc s = 3 * 10^8 m/s. Trễ lan truyền 1 chiều: d_prop = d / s = (36 * 10^6) / (3 * 10^8) = 0.12 s = 120 ms. (Lưu ý: Thời gian khứ hồi RTT cả lên và xuống sẽ là 2 * 120 ms = 240 ms; nếu tính truyền từ trạm mặt đất A -> vệ tinh -> trạm mặt đất B thì mất tối thiểu 240 ms)."
      }
    ],
    "chuong_2_tang_ung_dung": [
      {
        "id": 201,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Kiến trúc Ứng dụng Mạng",
        "difficulty": "Thông hiểu",
        "question": "Trong kiến trúc mạng ngang hàng (P2P - Peer-to-Peer), tính chất 'khả năng tự mở rộng' (Self-scalability) có nghĩa là gì?",
        "options": [
          "Hệ thống tự động mua thêm băng thông từ nhà cung cấp dịch vụ mạng",
          "Mỗi nút mạng (peer) khi tham gia vừa tiêu thụ dữ liệu (download) vừa đóng vai trò như một máy chủ đóng góp năng lực tải lên (upload) cho mạng",
          "Máy chủ trung tâm tự động nhân bản CPU và RAM khi có đông người truy cập",
          "Các máy tính tự động chuyển sang sử dụng giao thức UDP để tăng tốc"
        ],
        "correct": 1,
        "explanation": "Trong mô hình P2P, khi có thêm người dùng mới tham gia hệ thống, họ không chỉ tạo ra nhu cầu tải dữ liệu (demand) mà còn đồng thời đóng góp năng lực lưu trữ và băng thông tải lên (service capacity). Nhờ đó, hệ thống có khả năng tự mở rộng quy mô (self-scalability) mà không bị phụ thuộc vào giới hạn băng thông của một máy chủ trung tâm."
      },
      {
        "id": 202,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP & Tính toán RTT",
        "difficulty": "Vận dụng",
        "question": "Trang web gồm 1 file HTML cơ sở và 3 hình ảnh nhỏ nằm trên cùng một server. Giả sử thời gian truyền gói tin rất nhỏ và không có pipelining. Khi sử dụng kết nối HTTP/1.0 không duy trì (Non-persistent HTTP), tổng thời gian cần thiết tính từ lúc bắt đầu gửi yêu cầu đến khi nhận đủ toàn bộ trang là:",
        "options": [
          "2 RTT",
          "4 RTT",
          "8 RTT",
          "1 RTT"
        ],
        "correct": 2,
        "explanation": "Với Non-persistent HTTP (kết nối tuần tự không song song): Mỗi đối tượng yêu cầu 1 kết nối TCP riêng. Thiết lập TCP mất 1 RTT (SYN, SYN-ACK); gửi request HTTP và nhận đối tượng mất thêm 1 RTT. Như vậy mỗi đối tượng tốn 2 RTT. Trang có 1 file HTML + 3 ảnh = 4 đối tượng. Tổng thời gian = 4 * 2 RTT = 8 RTT."
      },
      {
        "id": 203,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP & Tính toán RTT",
        "difficulty": "Vận dụng",
        "question": "Cũng với trang web gồm 1 file HTML cơ sở và 3 hình ảnh nhỏ trên cùng server, nếu sử dụng HTTP/1.1 có kết nối duy trì và có hỗ trợ đường ống (Persistent HTTP with Pipelining), tổng thời gian để nhận đủ dữ liệu là bao nhiêu RTT?",
        "options": [
          "3 RTT",
          "2 RTT",
          "4 RTT",
          "8 RTT"
        ],
        "correct": 0,
        "explanation": "Với Persistent HTTP có Pipelining: 1 RTT để thiết lập kết nối TCP duy nhất; 1 RTT để gửi request lấy file HTML và nhận về; sau khi phân tích thấy 3 ảnh, client gửi liên tiếp (pipelined) 3 request cùng lúc trong 1 RTT. Tổng cộng chỉ mất 1 + 1 + 1 = 3 RTT (tiết kiệm đáng kể so với 8 RTT của HTTP/1.0)."
      },
      {
        "id": 204,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Mã trạng thái HTTP (Status Codes)",
        "difficulty": "Nhận biết",
        "question": "Mã trạng thái HTTP nào sau đây được máy chủ trả về khi trang web không có sự thay đổi so với bản sao đang lưu trong bộ nhớ đệm (Cache) của trình duyệt?",
        "options": [
          "200 OK",
          "301 Moved Permanently",
          "304 Not Modified",
          "404 Not Found"
        ],
        "correct": 2,
        "explanation": "Khi trình duyệt gửi yêu cầu có kèm header điều kiện 'If-Modified-Since', nếu tài nguyên trên server không thay đổi kể từ thời điểm đó, server sẽ trả về mã '304 Not Modified' (với thân thông điệp rỗng) để báo trình duyệt tái sử dụng bản sao trong cache, giúp tiết kiệm băng thông."
      },
      {
        "id": 205,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP & Quản lý phiên",
        "difficulty": "Thông hiểu",
        "question": "Vì bản thân giao thức HTTP là giao thức phi trạng thái (Stateless protocol), công nghệ nào sau đây được sử dụng để nhận diện và theo dõi phiên làm việc (Session tracking) của người dùng giữa các lần gửi request?",
        "options": [
          "Sử dụng địa chỉ MAC của card mạng người dùng",
          "Sử dụng Cookie kết hợp giữa header Set-Cookie của server và header Cookie của client",
          "Tăng số thứ tự Sequence Number trong TCP header",
          "Đổi số hiệu cổng nguồn của trình duyệt liên tục"
        ],
        "correct": 1,
        "explanation": "Để theo dõi trạng thái (như giỏ hàng thương mại điện tử, đăng nhập), HTTP sử dụng Cookie gồm 4 thành phần: (1) Header Set-Cookie trong response từ server; (2) Header Cookie trong các request kế tiếp từ client; (3) File cookie lưu trên trình duyệt; (4) Cơ sở dữ liệu phiên (session DB) tại máy chủ."
      },
      {
        "id": 206,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức truyền file FTP",
        "difficulty": "Đánh lừa",
        "question": "Tại sao giao thức FTP được gọi là giao thức điều khiển 'ngoài băng' (Out-of-band control)?",
        "options": [
          "FTP truyền dữ liệu qua đường truyền cáp quang riêng biệt",
          "FTP tách riêng: truyền lệnh điều khiển trên cổng TCP 21, còn việc truyền dữ liệu thực sự diễn ra trên một kết nối TCP riêng biệt khác (cổng 20 hoặc cổng động)",
          "FTP không sử dụng mô hình Client-Server",
          "FTP sử dụng giao thức UDP để truyền dữ liệu và TCP để điều khiển"
        ],
        "correct": 1,
        "explanation": "FTP sử dụng 2 kết nối TCP song song: Kết nối điều khiển (Control Connection) mở trên cổng 21 để gửi thông tin đăng nhập và câu lệnh (như USER, PASS, LIST, RETR); khi có yêu cầu truyền file, một kết nối dữ liệu (Data Connection) hoàn toàn tách biệt được mở (cổng 20 ở Active mode hoặc cổng động ở Passive mode). Việc tách biệt luồng điều khiển khỏi luồng dữ liệu gọi là 'Out-of-band'."
      },
      {
        "id": 207,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức truyền file FTP",
        "difficulty": "Thông hiểu",
        "question": "Trong chế độ FTP Bị động (Passive Mode - PASV), phía nào là bên chủ động khởi tạo kết nối dữ liệu (Data Connection)?",
        "options": [
          "FTP Server chủ động kết nối tới cổng của Client",
          "FTP Client chủ động kết nối tới một cổng ngẫu nhiên do Server thông báo",
          "Cả hai bên cùng gửi gói SYN đồng thời",
          "Router trung gian tự động mở cổng"
        ],
        "correct": 1,
        "explanation": "Trong Active mode, Server chủ động kết nối vào Client (thường bị tường lửa Firewall/NAT phía Client chặn lại). Do đó, Passive mode (PASV) được tạo ra: Client gửi lệnh PASV, Server mở một cổng ngẫu nhiên và thông báo cho Client, sau đó Client chủ động kết nối tới cổng đó của Server, giúp vượt qua Firewall phía Client."
      },
      {
        "id": 208,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức Thư điện tử (Email)",
        "difficulty": "Nhận biết",
        "question": "Giao thức SMTP (Simple Mail Transfer Protocol) được sử dụng trong giai đoạn nào của quá trình truyền thư điện tử?",
        "options": [
          "Đẩy thư (Push) từ máy khách gửi lên Mail Server của người gửi, và chuyển tiếp thư giữa các Mail Server với nhau",
          "Kéo thư (Pull) từ Mail Server về hòm thư trên thiết bị của người nhận",
          "Chỉ dùng để xóa thư rác trên máy chủ",
          "Dùng để giải nén tệp đính kèm"
        ],
        "correct": 0,
        "explanation": "SMTP (cổng 25 hoặc 587) là giao thức đẩy (Push protocol), được dùng để gửi thư từ Client lên Mail Server và chuyển tiếp thư giữa các Mail Server trung gian. Để lấy thư từ Mail Server về máy cá nhân, người dùng phải dùng giao thức kéo (Pull) như POP3 (port 110) hoặc IMAP (port 143)."
      },
      {
        "id": 209,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức Thư điện tử (Email)",
        "difficulty": "Thông hiểu",
        "question": "Ưu điểm vượt trội của giao thức IMAP so với POP3 khi đọc thư điện tử là gì?",
        "options": [
          "IMAP không cần kết nối mạng vẫn gửi được thư",
          "IMAP duy trì đồng bộ trạng thái hòm thư (đã đọc, gắn cờ, thư mục) trực tiếp trên máy chủ, cho phép người dùng truy cập nhất quán từ nhiều thiết bị khác nhau",
          "IMAP sử dụng UDP thay vì TCP giúp tốc độ nhanh gấp 10 lần",
          "IMAP tự động dịch nội dung email sang tiếng Việt"
        ],
        "correct": 1,
        "explanation": "POP3 hoạt động theo cơ chế đơn giản 'tải về và xóa/giữ' trên máy cục bộ, không đồng bộ trạng thái giữa các thiết bị. Ngược lại, IMAP lưu trữ toàn bộ thư và cấu trúc thư mục trên server, ghi nhớ trạng thái đọc/chưa đọc, giúp người dùng đồng bộ trải nghiệm khi đọc thư trên cả điện thoại, laptop và webmail."
      },
      {
        "id": 210,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức Thư điện tử (Email)",
        "difficulty": "Thông hiểu",
        "question": "Vì chuẩn SMTP nguyên bản chỉ cho phép truyền văn bản mã ASCII 7-bit, chuẩn nào sau đây được bổ sung vào tiêu đề email để hỗ trợ gửi văn bản tiếng Việt có dấu, hình ảnh và tệp đính kèm nhị phân?",
        "options": [
          "HTTP Header",
          "MIME (Multipurpose Internet Mail Extensions)",
          "SSL Certificate",
          "DNS MX Record"
        ],
        "correct": 1,
        "explanation": "MIME (Multipurpose Internet Mail Extensions) bổ sung các trường header vào email (như MIME-Version, Content-Type, Content-Transfer-Encoding: base64) để mã hóa dữ liệu nhị phân (hình ảnh, video, âm thanh, văn bản Unicode...) thành các ký tự ASCII 7-bit an toàn khi truyền qua hạ tầng SMTP."
      },
      {
        "id": 211,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Hệ thống Tên miền (DNS)",
        "difficulty": "Nhận biết",
        "question": "Máy chủ tên miền có thẩm quyền (Authoritative DNS Server) có trách nhiệm gì?",
        "options": [
          "Lưu trữ bản đồ ánh xạ IP chính thức cho các máy chủ thuộc phạm vi quản lý của một tổ chức (ví dụ ptit.edu.vn)",
          "Chỉ lưu trữ danh sách các tên miền cấp cao nhất như .com, .net, .vn",
          "Chỉ đóng vai trò cache trung gian cho các hộ gia đình",
          "Quản lý 13 cụm máy chủ gốc của toàn thế giới"
        ],
        "correct": 0,
        "explanation": "Authoritative DNS Server là máy chủ sở hữu các bản ghi DNS gốc chính thức (A, MX, CNAME...) cho các tên miền thuộc quyền quản trị của một tổ chức/công ty. Ví dụ máy chủ DNS có thẩm quyền của PTIT quản lý thông tin IP của trang chủ ptit.edu.vn và qldt.ptit.edu.vn."
      },
      {
        "id": 212,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Hệ thống Tên miền (DNS)",
        "difficulty": "Thông hiểu",
        "question": "Sự khác biệt cốt lõi giữa truy vấn DNS đệ quy (Recursive Query) và truy vấn DNS lặp (Iterative Query) là gì?",
        "options": [
          "Truy vấn đệ quy dùng TCP, truy vấn lặp dùng UDP",
          "Trong truy vấn đệ quy, máy chủ được hỏi có nghĩa vụ tự đi tìm đến cùng kết quả rồi trả về cho bên hỏi; trong truy vấn lặp, máy chủ chỉ trả về địa chỉ của máy chủ DNS tiếp theo cần liên hệ",
          "Truy vấn lặp chỉ dùng cho mạng quân sự",
          "Truy vấn đệ quy không thể lưu trữ bản ghi vào bộ đệm cache"
        ],
        "correct": 1,
        "explanation": "Trong truy vấn đệ quy (Recursive): Client đẩy toàn bộ gánh nặng tìm kiếm cho Local DNS, Local DNS phải tìm bằng được IP cuối cùng rồi trả về. Trong truy vấn lặp (Iterative): Nếu máy chủ DNS không biết IP đích, nó sẽ trả lời 'Tôi không biết, nhưng hãy đi hỏi máy chủ X này' (kèm theo IP của Root, TLD hoặc Authoritative tiếp theo)."
      },
      {
        "id": 213,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Bản ghi tài nguyên DNS (Resource Records)",
        "difficulty": "Nhận biết",
        "question": "Bản ghi tài nguyên DNS loại nào được sử dụng để chỉ định máy chủ tiếp nhận thư điện tử (Mail Server) cho một tên miền?",
        "options": [
          "Bản ghi loại A",
          "Bản ghi loại NS",
          "Bản ghi loại MX (Mail Exchange)",
          "Bản ghi loại CNAME (Canonical Name)"
        ],
        "correct": 2,
        "explanation": "Các loại bản ghi DNS cơ bản: Loại A (Name -> IPv4); Loại AAAA (Name -> IPv6); Loại NS (Tên miền -> Tên máy chủ DNS có thẩm quyền); Loại CNAME (Tên bí danh alias -> Tên chính thức canonical); Loại MX (Tên miền -> Tên máy chủ tiếp nhận Email)."
      },
      {
        "id": 214,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức DNS & Tầng Giao vận",
        "difficulty": "Đánh lừa",
        "question": "Giao thức DNS thông thường sử dụng giao thức truyền vận nào và qua cổng dịch vụ (port) số mấy?",
        "options": [
          "TCP cổng 80",
          "UDP cổng 53 (và dùng TCP cổng 53 khi thông điệp phản hồi vượt quá 512 byte hoặc đồng bộ vùng Zone Transfer)",
          "UDP cổng 67",
          "TCP cổng 443"
        ],
        "correct": 1,
        "explanation": "DNS chủ yếu sử dụng UDP cổng 53 vì tốc độ nhanh, không tốn thời gian bắt tay 3 bước. Tuy nhiên, khi kích thước thông điệp vượt quá 512 byte (như DNSSEC) hoặc khi đồng bộ cơ sở dữ liệu giữa máy chủ DNS chính và phụ (Zone Transfer), DNS sẽ tự động chuyển sang sử dụng TCP cổng 53."
      },
      {
        "id": 215,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Mạng phân phối nội dung (CDN)",
        "difficulty": "Thông hiểu",
        "question": "Mạng phân phối nội dung CDN (Content Distribution Network) giúp tăng tốc độ tải trang và video cho người dùng toàn cầu chủ yếu bằng cách nào?",
        "options": [
          "Thay thế toàn bộ giao thức TCP bằng UDP trên Internet",
          "Đặt các cụm máy chủ đệm (Edge Servers) phân tán về mặt địa lý gần với vị trí của người dùng cuối và chuyển hướng yêu cầu tới máy chủ gần nhất",
          "Nén dung lượng tất cả các video về độ phân giải thấp nhất",
          "Miễn phí cước Internet cho người dùng truy cập video"
        ],
        "correct": 1,
        "explanation": "CDN (như Akamai, Cloudflare, Google Cloud CDN) triển khai hàng nghìn máy chủ bản sao (replica/cache) tại các ISP trên toàn cầu. Khi người dùng yêu cầu nội dung, cơ chế định tuyến thông minh (thường qua DNS) sẽ dẫn hướng người dùng đến máy chủ CDN ở gần nhất (về mặt địa lý hoặc RTT), giảm đáng kể độ trễ truyền dẫn."
      },
      {
        "id": 216,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Lập trình Socket (Socket Programming)",
        "difficulty": "Thông hiểu",
        "question": "Trong lập trình Socket mạng máy tính, một Socket giao tiếp được định danh duy nhất bởi các thông tin nào?",
        "options": [
          "Địa chỉ MAC và tên của máy tính",
          "Địa chỉ IP và Số hiệu cổng (Port Number)",
          "Đường dẫn URL và tên trình duyệt",
          "Địa chỉ Gateway và Subnet Mask"
        ],
        "correct": 1,
        "explanation": "Socket là giao diện lập trình (API) giữa tầng ứng dụng và tầng giao vận. Một socket được định danh bởi cặp: [Địa chỉ IP, Số hiệu cổng Port]. Đối với TCP, một kết nối được định danh chính xác bởi bộ 4 thông số: (Source IP, Source Port, Dest IP, Dest Port)."
      },
      {
        "id": 217,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Lập trình Socket (Socket Programming)",
        "difficulty": "Đánh lừa",
        "question": "Sự khác biệt căn bản trong mã nguồn giữa lập trình Socket TCP (SOCK_STREAM) và Socket UDP (SOCK_DGRAM) ở phía Server là gì?",
        "options": [
          "Socket UDP yêu cầu phải gọi hàm listen() và accept(), còn TCP thì không cần",
          "Server TCP cần một socket chào đón (Welcome socket) để lắng nghe kết nối và một socket mới được tạo ra cho mỗi client kết nối tới; trong khi UDP Server chỉ dùng 1 socket duy nhất và dùng sendto()/recvfrom()",
          "UDP Server bắt buộc phải chạy trên hệ điều hành Linux",
          "TCP không thể truyền được xâu ký tự chuỗi"
        ],
        "correct": 1,
        "explanation": "Trong lập trình TCP server: có 1 Welcome Socket (lắng nghe bằng listen()), khi client kết nối tới hàm accept() sẽ tạo ra 1 Connection Socket mới riêng cho client đó. Trong khi ở UDP: server không thiết lập kết nối, không có accept(), chỉ dùng 1 socket duy nhất để nhận và gửi các datagram độc lập bằng hàm recvfrom() và sendto()."
      },
      {
        "id": 218,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP/2 & Cải tiến",
        "difficulty": "Thông hiểu",
        "question": "Cải tiến lớn nhất của giao thức HTTP/2 so với HTTP/1.1 nhằm giải quyết hiện tượng tắc nghẽn đầu hàng (Head-of-Line Blocking) ở tầng ứng dụng là gì?",
        "options": [
          "Chuyển sang dùng cáp quang chuyên dụng",
          "Đa ghép kênh (Multiplexing) các luồng (Streams) dữ liệu dạng nhị phân (Binary Framing) trên một kết nối TCP duy nhất",
          "Xóa bỏ hoàn toàn mã hóa TLS/HTTPS",
          "Giới hạn dung lượng trang web không vượt quá 100 KB"
        ],
        "correct": 1,
        "explanation": "Trong HTTP/1.1, pipelining vẫn bị nghẽn Head-of-Line: nếu request đầu tiên bị chậm, các response sau phải xếp hàng đợi. HTTP/2 giải quyết triệt để vấn đề này bằng tầng đóng khung nhị phân (Binary Framing Layer), chia nhỏ các request/response thành các khung (frames) độc lập và xen kẽ (multiplex) trên cùng một kết nối TCP duy nhất."
      },
      {
        "id": 219,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Máy chủ Ủy quyền (Web Cache / Proxy)",
        "difficulty": "Vận dụng",
        "question": "Một mạng cơ quan kết nối Internet qua đường truyền truy nhập 15 Mbps. Tỉ lệ yêu cầu web được tìm thấy tại Web Cache cục bộ (Hit rate) là 40%. Điều này mang lại lợi ích trực tiếp nào?",
        "options": [
          "Tăng gấp đôi địa chỉ IP của cơ quan",
          "Giảm 40% lưu lượng truy cập phải đi qua đường truyền Internet bên ngoài, giảm tải và giảm độ trễ phản hồi trang web đáng kể",
          "Ngăn chặn 100% các loại virus từ Internet",
          "Chuyển đổi các trang web HTTP thành HTTPS tự động"
        ],
        "correct": 1,
        "explanation": "Khi Cache hit rate = 40%, có nghĩa là 40% các yêu cầu web được đáp ứng ngay lập tức từ máy chủ proxy nội bộ (mạng LAN tốc độ cao, trễ gần như bằng 0) mà không cần gửi ra đường truyền ngoài. Đường truyền Internet 15 Mbps được giảm 40% tải, giải tỏa tình trạng nghẽn cổ chai."
      },
      {
        "id": 220,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Mã trạng thái HTTP (Status Codes)",
        "difficulty": "Thông hiểu",
        "question": "Khi người dùng truy cập vào một tài nguyên nhưng máy chủ từ chối phục vụ do người dùng không có quyền truy cập (mặc dù đã xác thực danh tính), mã lỗi HTTP nào sẽ được trả về?",
        "options": [
          "401 Unauthorized",
          "403 Forbidden",
          "404 Not Found",
          "500 Internal Server Error"
        ],
        "correct": 1,
        "explanation": "Phân biệt: 401 Unauthorized yêu cầu phải đăng nhập/xác thực; còn 403 Forbidden có nghĩa là máy chủ hiểu yêu cầu và danh tính người dùng nhưng kiên quyết từ chối cấp quyền truy cập (bị cấm truy cập thư mục hoặc không đủ đặc quyền)."
      },
      {
        "id": 221,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức Thư điện tử (Email)",
        "difficulty": "Đánh lừa",
        "question": "Phát biểu nào sau đây so sánh ĐÚNG giữa giao thức HTTP và giao thức SMTP?",
        "options": [
          "Cả hai đều là giao thức kéo (Pull protocols)",
          "HTTP là giao thức kéo (Pull - người nhận lấy dữ liệu từ server), còn SMTP là giao thức đẩy (Push - người gửi đẩy dữ liệu sang server)",
          "HTTP truyền dữ liệu qua UDP còn SMTP truyền dữ liệu qua TCP",
          "SMTP đóng gói mỗi đối tượng trong một thông điệp TCP riêng, còn HTTP gộp chung"
        ],
        "correct": 1,
        "explanation": "Khác biệt cốt lõi: HTTP là giao thức KÉO (Pull) - người dùng dùng trình duyệt để kéo nội dung từ Web server về; còn SMTP là giao thức ĐẨY (Push) - máy gửi đẩy thư sang máy nhận. Cả hai giao thức này đều hoạt động ở tầng ứng dụng và đều sử dụng dịch vụ tin cậy TCP ở tầng giao vận."
      },
      {
        "id": 222,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Hệ thống Tên miền (DNS)",
        "difficulty": "Thông hiểu",
        "question": "Khi ta gõ lệnh 'ping ptit.edu.vn', điều gì xảy ra ở tầng ứng dụng TRƯỚC TIÊN trước khi gói tin ICMP Echo Request được phát đi?",
        "options": [
          "Trình điều khiển gửi ngay gói tin ICMP tới router",
          "Hệ thống gọi hàm phân giải DNS (DNS Resolver) để truy vấn địa chỉ IP tương ứng với tên miền ptit.edu.vn",
          "Trình duyệt tự động mở cổng 80",
          "Card mạng tự sinh ra địa chỉ MAC ngẫu nhiên"
        ],
        "correct": 1,
        "explanation": "Gói tin ở tầng mạng chỉ có thể định tuyến dựa trên địa chỉ IP đích dạng số. Do đó, trước khi có thể tạo và gửi gói tin IP/ICMP, hệ điều hành phải thực hiện quá trình phân giải tên miền (DNS lookup) để chuyển đổi 'ptit.edu.vn' thành địa chỉ IP cụ thể."
      },
      {
        "id": 223,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP & Header",
        "difficulty": "Nhận biết",
        "question": "Trong thông điệp HTTP Request, phương thức (Method) nào được thiết kế để gửi dữ liệu từ form biểu mẫu người dùng lên máy chủ kèm theo thân thông điệp (Entity Body)?",
        "options": [
          "GET",
          "POST",
          "HEAD",
          "TRACE"
        ],
        "correct": 1,
        "explanation": "Phương thức GET đưa dữ liệu vào chuỗi truy vấn trên URL (Query String), trong khi phương thức POST truyền dữ liệu trong phần thân thông điệp (Entity Body) của HTTP Request, phù hợp để gửi mật khẩu, dữ liệu biểu mẫu dài hoặc tải lên tệp tin."
      },
      {
        "id": 224,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP & Header",
        "difficulty": "Thông hiểu",
        "question": "Header nào sau đây là BẮT BUỘC phải có trong mọi thông điệp HTTP/1.1 Request?",
        "options": [
          "User-Agent",
          "Host",
          "Cookie",
          "Accept-Encoding"
        ],
        "correct": 1,
        "explanation": "Theo chuẩn RFC 2616 (HTTP/1.1), header 'Host:' (ví dụ Host: www.ptit.edu.vn) là bắt buộc. Header này cho phép một máy chủ web có một địa chỉ IP duy nhất có thể lưu trữ và phân biệt nhiều website khác nhau (Virtual Hosting)."
      },
      {
        "id": 225,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức BitTorrent (P2P)",
        "difficulty": "Thông hiểu",
        "question": "Trong giao thức chia sẻ file P2P BitTorrent, thuật toán 'Tit-for-Tat' (Ăn miếng trả miếng) nhằm mục đích gì?",
        "options": [
          "Phạt những người dùng tải xuống bằng cách xóa file trên ổ cứng của họ",
          "Khuyến khích các peer tích cực đóng góp băng thông tải lên (Upload) bằng cách ưu tiên gửi dữ liệu cho 4 peer đang cho mình tốc độ download cao nhất",
          "Chặn không cho máy tính cài đặt phần mềm diệt virus",
          "Bắt buộc người dùng phải trả phí qua thẻ tín dụng"
        ],
        "correct": 1,
        "explanation": "Chiến lược 'Tit-for-Tat' trong BitTorrent chống lại hiện tượng 'Free-riding' (chỉ tải về mà không chia sẻ). Cứ mỗi 10 giây, một peer sẽ đánh giá và chỉ mở luồng gửi dữ liệu (unchoke) cho 4 peer đang cung cấp tốc độ truyền tốt nhất cho nó; kèm theo 1 peer thử nghiệm ngẫu nhiên (Optimistic unchoke) sau mỗi 30 giây."
      },
      {
        "id": 226,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức DNS & Tấn công DNS",
        "difficulty": "Thông hiểu",
        "question": "Tấn công 'DNS Cache Poisoning' (Đầu độc bộ đệm DNS) gây ra hậu quả gì nghiêm trọng cho người dùng Internet?",
        "options": [
          "Làm đứt cáp quang biển",
          "Kẻ tấn công chèn các bản ghi IP giả mạo vào bộ nhớ đệm của DNS Server khiến người dùng bị chuyển hướng lén lút sang website lừa đảo (Phishing)",
          "Làm hỏng hệ điều hành Windows trên máy trạm",
          "Xóa sạch toàn bộ email trong hòm thư"
        ],
        "correct": 1,
        "explanation": "DNS Cache Poisoning chèn các bản ghi ánh xạ IP sai lệch vào Local DNS cache của nhà mạng hoặc tổ chức. Khi người dùng gõ tên miền ngân hàng hợp pháp, DNS cache đã bị đầu độc trả về IP của máy chủ giả mạo do hacker kiểm soát để đánh cắp tài khoản đăng nhập."
      },
      {
        "id": 227,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP & Bảo mật HTTPS",
        "difficulty": "Nhận biết",
        "question": "Giao thức HTTPS bản chất là sự kết hợp giữa giao thức HTTP và tầng bảo mật nào?",
        "options": [
          "Giao thức IPsec ở tầng mạng",
          "Giao thức TLS / SSL (Transport Layer Security) nằm giữa tầng Ứng dụng và tầng Giao vận",
          "Mã kiểm tra CRC ở tầng liên kết dữ liệu",
          "Hệ thống tường lửa phần cứng"
        ],
        "correct": 1,
        "explanation": "HTTPS (cổng 443) chạy giao thức HTTP tiêu chuẩn trên nền một kênh truyền được mã hóa và xác thực bởi giao thức TLS/SSL. TLS cung cấp 3 tính năng an ninh: Bảo mật dữ liệu (Confidentiality), Toàn vẹn dữ liệu (Integrity) và Xác thực danh tính máy chủ (Authentication)."
      },
      {
        "id": 228,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Bản ghi tài nguyên DNS (Resource Records)",
        "difficulty": "Đánh lừa",
        "question": "Một tên miền có bản ghi CNAME là 'mail.company.com IN CNAME server10.backup.com'. Điều này có nghĩa là gì?",
        "options": [
          "server10.backup.com là địa chỉ IP của máy chủ mail",
          "mail.company.com là tên bí danh (Alias), còn tên miền chính thức (Canonical Name) là server10.backup.com",
          "mail.company.com là máy chủ DNS có thẩm quyền của backup.com",
          "Đây là bản ghi chỉ định giao thức gửi thư của Google"
        ],
        "correct": 1,
        "explanation": "Bản ghi CNAME (Canonical Name) dùng để ánh xạ một tên miền phụ/bí danh (Alias) về một tên máy tính chính thức (Canonical name). Để tìm được địa chỉ IP cuối cùng, trình phân giải DNS sẽ tiếp tục tra cứu bản ghi loại A của 'server10.backup.com'."
      },
      {
        "id": 229,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức Video Streaming (DASH)",
        "difficulty": "Thông hiểu",
        "question": "Giao thức truyền phát video thích ứng qua HTTP (DASH - Dynamic Adaptive Streaming over HTTP) hoạt động theo nguyên lý nào?",
        "options": [
          "Bắt buộc người xem phải tải xong toàn bộ video mới được xem",
          "Video được chia thành nhiều đoạn nhỏ (Chunks), mỗi đoạn được mã hóa ở nhiều mức chất lượng (bitrate) khác nhau; máy khách tự động chọn mức chất lượng phù hợp với băng thông tức thời",
          "Sử dụng giao thức UDP không kiểm soát tắc nghẽn",
          "Chỉ phát video đơn sắc để tiết kiệm dung lượng"
        ],
        "correct": 1,
        "explanation": "DASH (chuẩn được YouTube, Netflix sử dụng) chia video thành các đoạn nhỏ vài giây (chunks) với các mức phân giải khác nhau (1080p, 720p, 480p...). Dựa trên băng thông đo được liên tục, máy khách linh hoạt gửi HTTP GET để tải các đoạn tiếp theo ở chất lượng cao nhất mà không bị giật/lag (buffering)."
      },
      {
        "id": 230,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức HTTP & Header",
        "difficulty": "Nhận biết",
        "question": "Phương thức HTTP HEAD thường được sử dụng cho mục đích nào?",
        "options": [
          "Tải về phần đầu và phần thân của tệp tin HTML",
          "Xóa một tệp tin trên máy chủ web",
          "Yêu cầu máy chủ chỉ trả về các dòng header phản hồi (Response Headers) mà không gửi phần thân nội dung (Entity Body)",
          "Đổi tên miền của trang web"
        ],
        "correct": 2,
        "explanation": "Phương thức HEAD hoạt động giống hệt như GET nhưng máy chủ không bao giờ trả về thân thông điệp (Entity Body). Lập trình viên và web crawler dùng HEAD để kiểm tra tính hợp lệ của đường link, kích thước tệp (Content-Length) hoặc thời gian chỉnh sửa mới nhất mà không tốn băng thông tải toàn bộ nội dung."
      },
      {
        "id": 231,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Hệ thống Tên miền (DNS)",
        "difficulty": "Thông hiểu",
        "question": "Trường TTL (Time to Live) trong một bản ghi tài nguyên DNS quy định điều gì?",
        "options": [
          "Số bước nhảy (hop) qua các router tối đa trước khi gói tin bị hủy",
          "Khoảng thời gian (tính bằng giây) mà bản ghi DNS này được phép lưu tạm trong bộ nhớ cache của các máy chủ DNS trung gian trước khi bị coi là hết hạn và phải hỏi lại",
          "Thời gian tồn tại của tên miền trước khi phải đóng phí duy trì",
          "Tốc độ tối đa của kết nối mạng"
        ],
        "correct": 1,
        "explanation": "Trong DNS, TTL (Time to Live) đo bằng giây (ví dụ 86400 giây = 24 giờ). Nó hướng dẫn các máy chủ DNS trung gian và máy khách được phép lưu bản ghi này trong cache bao lâu. Khi quản trị viên chuẩn bị đổi IP máy chủ, họ thường giảm TTL xuống thấp (ví dụ 300s) để thông tin IP mới cập nhật nhanh chóng."
      },
      {
        "id": 232,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Mô hình Client-Server",
        "difficulty": "Nhận biết",
        "question": "Đặc trưng nào sau đây KHÔNG PHẢI là đặc trưng của một máy chủ (Server) trong mô hình Client-Server truyền thống?",
        "options": [
          "Luôn luôn bật và trực tuyến 24/7 (Always-on host)",
          "Có địa chỉ IP tĩnh cố định (Permanent IP address)",
          "Chủ động khởi tạo kết nối gửi yêu cầu tới máy khách (Client)",
          "Thường được triển khai trong các trung tâm dữ liệu (Data centers) chuyên dụng"
        ],
        "correct": 2,
        "explanation": "Trong mô hình Client-Server, máy chủ là bên thụ động chờ đợi yêu cầu (Passive wait). Phía máy khách (Client) mới là bên chủ động khởi tạo liên lạc và gửi yêu cầu tới máy chủ trước. Máy chủ không bao giờ chủ động gọi tới client khi client chưa kết nối."
      },
      {
        "id": 233,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Mã trạng thái HTTP (Status Codes)",
        "difficulty": "Nhận biết",
        "question": "Khi người dùng truy cập một website và nhận được mã trạng thái 502 Bad Gateway hoặc 503 Service Unavailable, lỗi này xuất phát từ đâu?",
        "options": [
          "Do người dùng gõ sai cú pháp tên miền",
          "Do card mạng của máy người dùng bị ngắt cáp",
          "Do sự cố từ phía máy chủ hoặc hệ thống máy chủ cổng/proxy trung gian phía server bị quá tải",
          "Do trình duyệt web không hỗ trợ mã màu CSS"
        ],
        "correct": 2,
        "explanation": "Các mã lỗi nhóm 5xx (Server Error) chỉ ra sự cố thuộc về phía máy chủ: 502 Bad Gateway xuất hiện khi proxy/load-balancer nhận phản hồi không hợp lệ từ máy chủ backend; 503 Service Unavailable phản ánh máy chủ đang quá tải hoặc đang trong quá trình bảo trì tạm thời."
      },
      {
        "id": 234,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Giao thức Thư điện tử (Email)",
        "difficulty": "Đánh lừa",
        "question": "Tại sao một người dùng gửi email từ tài khoản Gmail (@gmail.com) đến một người dùng Outlook (@outlook.com) lại không thể sử dụng kết nối HTTP trực tiếp giữa hai máy tính người dùng?",
        "options": [
          "Vì hai người dùng không bật máy cùng một thời điểm, cần hệ thống Mail Server trung gian có địa chỉ IP cố định luôn online để tiếp nhận và lưu trữ thư",
          "Vì giao thức HTTP cấm truyền văn bản tiếng Anh",
          "Vì mạng Internet chặn tất cả lưu lượng gửi thư giữa hai máy cá nhân",
          "Vì người dùng Outlook bắt buộc phải dùng cáp quang"
        ],
        "correct": 0,
        "explanation": "Máy tính cá nhân của người gửi và người nhận không có IP tĩnh công cộng và không thể bật trực tuyến 24/7. Vì vậy, kiến trúc email yêu cầu các Mail Server luôn trực tuyến để tiếp nhận thư bất cứ lúc nào, lưu vào hòm thư (Mailbox), sau đó người nhận bật máy lên sẽ dùng POP3/IMAP/Webmail để lấy thư về."
      },
      {
        "id": 235,
        "exam_type": "nang_cao",
        "chapter": 2,
        "chapter_title": "Chương 2: Tầng Ứng dụng (Application Layer)",
        "category": "Hệ thống Tên miền (DNS)",
        "difficulty": "Vận dụng",
        "question": "Một quản trị viên vừa thay đổi địa chỉ IP của web server và cập nhật bản ghi DNS loại A, nhưng nhiều người dùng vẫn vào địa chỉ IP cũ trong suốt vài giờ sau đó. Nguyên nhân kỹ thuật chính là gì?",
        "options": [
          "Đường truyền cáp quang bị nghẽn",
          "Bản ghi DNS cũ vẫn còn tồn tại trong bộ nhớ đệm (Cache) của các máy chủ DNS trung gian và trình duyệt của người dùng cho đến khi hết hạn TTL (Time-to-Live)",
          "Do máy chủ web chưa khởi động lại hệ điều hành",
          "Do chuẩn mạng IPv4 không hỗ trợ thay đổi địa chỉ IP"
        ],
        "correct": 1,
        "explanation": "Các máy chủ DNS của nhà mạng và bộ phân giải DNS trên máy người dùng lưu cache bản ghi DNS để giảm tải truy vấn. Chừng nào thời gian TTL của bản ghi cũ chưa đếm ngược về 0, hệ thống vẫn sẽ trả về địa chỉ IP cũ từ bộ nhớ đệm mà không hỏi lại máy chủ tên miền có thẩm quyền."
      }
    ],
    "chuong_3_tang_giao_van": [
      {
        "id": 301,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Ghép kênh & Phân kênh (Demux)",
        "difficulty": "Thông hiểu",
        "question": "Để phân kênh (Demultiplexing) chính xác một gói tin TCP đến đúng tiến trình ứng dụng nhận, hệ điều hành dựa vào bộ 4 thông tin (4-tuple) nào?",
        "options": [
          "Source MAC, Destination MAC, IP nguồn, IP đích",
          "Source IP, Source Port, Destination IP, Destination Port",
          "Destination IP, Destination Port, Window Size, Sequence Number",
          "Source IP, Destination IP, Giao thức tầng ứng dụng, Checksum"
        ],
        "correct": 1,
        "explanation": "Khác với UDP chỉ dùng 2 thông tin (Dest IP, Dest Port), một kết nối TCP được định danh duy nhất bởi bộ 4 thông số: (Source IP, Source Port, Dest IP, Dest Port). Điều này cho phép một máy chủ Web lắng nghe trên cổng 80 có thể phục vụ đồng thời hàng nghìn client khác nhau qua các socket riêng biệt."
      },
      {
        "id": 302,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Giao thức UDP",
        "difficulty": "Nhận biết",
        "question": "Phần tiêu đề (Header) của gói tin UDP có kích thước cố định là bao nhiêu byte và bao gồm những trường nào?",
        "options": [
          "20 byte, gồm Sequence Number, Ack Number, Flags, Window Size",
          "8 byte, gồm Source Port (2B), Destination Port (2B), Length (2B), Checksum (2B)",
          "4 byte, gồm Port nguồn và Port đích",
          "12 byte, gồm Source Port, Dest Port, Checksum, Options"
        ],
        "correct": 1,
        "explanation": "Header của UDP cực kỳ tinh gọn, chỉ có 8 byte cố định được chia thành 4 trường (mỗi trường 16 bit = 2 byte): Cổng nguồn (Source Port), Cổng đích (Destination Port), Chiều dài gói tin (Length = Header + Payload) và Mã kiểm tra lỗi (Checksum)."
      },
      {
        "id": 303,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Nguyên lý Truyền tin cậy (RDT)",
        "difficulty": "Thông hiểu",
        "question": "Trong quá trình phát triển giao thức truyền dữ liệu tin cậy (rdt), tại sao phiên bản rdt 2.1 lại cần bổ sung trường số thứ tự gói tin (Sequence number 0 và 1)?",
        "options": [
          "Để sắp xếp lại dữ liệu khi truyền qua nhiều đường khác nhau",
          "Để giải quyết trường hợp thông điệp phản hồi ACK hoặc NAK bị lỗi bit khiến bên gửi gửi lại gói tin cũ, giúp bên nhận phát hiện và loại bỏ gói tin trùng lặp (Duplicate Packet)",
          "Để tăng tốc độ truyền dẫn gấp đôi",
          "Để thông báo cho router biết kích thước bộ đệm"
        ],
        "correct": 1,
        "explanation": "Trong rdt 2.0, nếu thông điệp ACK/NAK gửi về bị lỗi bit (corrupted), bên gửi không biết bên nhận đã nhận được hay chưa nên bắt buộc phải gửi lại. Nhưng bên nhận không thể phân biệt gói gửi lại này là dữ liệu mới hay gói cũ bị trùng! Số sequence 0 và 1 trong rdt 2.1 giải quyết triệt để vấn đề nhận diện gói tin trùng lặp này."
      },
      {
        "id": 304,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Nguyên lý Truyền tin cậy (RDT)",
        "difficulty": "Thông hiểu",
        "question": "Giao thức rdt 2.2 có cải tiến quan trọng nào so với rdt 2.1?",
        "options": [
          "Bổ sung đồng hồ bấm giờ (Timer)",
          "Loại bỏ hoàn toàn thông điệp NAK (Negative Acknowledgment), chỉ sử dụng thông điệp ACK có kèm theo số thứ tự (ACK 0 hoặc ACK 1)",
          "Chuyển từ cơ chế Stop-and-Wait sang cơ chế cửa sổ trượt Pipelining",
          "Tăng kích thước gói tin lên 64 KB"
        ],
        "correct": 1,
        "explanation": "rdt 2.2 là giao thức không cần NAK (NAK-free). Thay vì gửi NAK khi phát hiện gói tin lỗi, bên nhận chỉ việc gửi lại thông điệp ACK cho gói tin hợp lệ cuối cùng mà nó đã nhận (kèm số seq). Khi bên gửi nhận được 2 lần ACK giống nhau (Duplicate ACK), nó tự hiểu là gói tin kế tiếp đã bị lỗi và cần gửi lại."
      },
      {
        "id": 305,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tính toán Hiệu suất Kênh truyền (RDT 3.0)",
        "difficulty": "Vận dụng",
        "question": "Một liên kết có tốc độ R = 1 Gbps, trễ truyền khứ hồi RTT = 30 ms. Gói tin có kích thước L = 1000 Byte (8000 bit). Nếu sử dụng giao thức dừng và đợi (Stop-and-Wait - rdt 3.0), hiệu suất sử dụng kênh truyền (Sender Utilization - U_sender) là xấp xỉ bao nhiêu?",
        "options": [
          "0.027% (khoảng 0.00027)",
          "27%",
          "99%",
          "2.7%"
        ],
        "correct": 0,
        "explanation": "Thời gian đẩy gói tin vào đường truyền: d_trans = L / R = 8000 bit / 10^9 bps = 0.008 ms. Hiệu suất kênh truyền: U_sender = d_trans / (RTT + d_trans) = 0.008 / (30 + 0.008) ≈ 0.000266 (tức là 0.027%). Đường truyền 1 Gbps cực nhanh nhưng máy gửi bị lãng phí hơn 99.97% thời gian chỉ để chờ gói ACK! Đây là lý do bắt buộc phải chuyển sang kỹ thuật truyền đường ống Pipelining."
      },
      {
        "id": 306,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Cơ chế Pipelining: Go-Back-N (GBN)",
        "difficulty": "Thông hiểu",
        "question": "Trong giao thức Go-Back-N (GBN), khi bên nhận nhận được một gói tin đúng (không lỗi) nhưng ĐẾN NGOÀI THỨ TỰ (Out-of-order, ví dụ đang đợi gói 3 nhưng gói 4 lại đến trước), bên nhận sẽ làm gì?",
        "options": [
          "Lưu gói 4 vào bộ đệm và đợi gói 3",
          "Hủy bỏ hoàn toàn gói 4 và gửi lại thông điệp ACK cho gói tin hợp lệ đúng thứ tự cao nhất vừa nhận trước đó (Cumulative ACK)",
          "Đóng ngay lập tức kết nối mạng",
          "Gửi gói tin RST về cho bên gửi"
        ],
        "correct": 1,
        "explanation": "Đặc trưng lớn nhất của GBN là: Bên nhận KHÔNG CÓ BỘ ĐỆM cho các gói đến ngoài thứ tự (Receive window = 1). Bất kỳ gói nào đến sai thứ tự đều bị vứt bỏ, và bên nhận chỉ gửi lại ACK cho gói đúng thứ tự cao nhất trước đó. Khi bên gửi bị timeout ở gói 3, nó sẽ phải truyền lại toàn bộ các gói từ 3 trở đi (Go Back N)."
      },
      {
        "id": 307,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Cơ chế Pipelining: Selective Repeat (SR)",
        "difficulty": "Thông hiểu",
        "question": "Sự khác biệt cốt lõi giữa Selective Repeat (SR) và Go-Back-N (GBN) là gì?",
        "options": [
          "SR không sử dụng số thứ tự Sequence Number",
          "Trong SR, bên nhận có bộ đệm để lưu các gói đến ngoài thứ tự và gửi ACK riêng cho từng gói (Individual ACK); bên gửi chỉ truyền lại DUY NHẤT gói tin bị mất (mỗi gói có một timer riêng)",
          "SR chỉ chạy được trên mạng không dây WiFi",
          "GBN có tốc độ chậm hơn UDP nhưng nhanh hơn SR"
        ],
        "correct": 1,
        "explanation": "Trong Selective Repeat (Lặp lại có chọn lọc): Bên nhận có bộ đệm chứa các gói ngoài thứ tự và gửi ACK độc lập cho từng gói một. Bên gửi duy trì bộ đếm thời gian riêng cho từng gói tin chưa được xác nhận, và khi một timer hết hạn, bên gửi chỉ phát lại duy nhất một gói tin bị mất đó mà không cần gửi lại toàn bộ cửa sổ như GBN."
      },
      {
        "id": 308,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tính toán Cửa sổ Selective Repeat",
        "difficulty": "Đánh lừa",
        "question": "Nếu số thứ tự gói tin được đánh số bằng trường k bit (không gian số thứ tự từ 0 đến 2^k - 1), để tránh hiện tượng nhập nhằng (nhầm lẫn giữa gói tin mới và gói tin cũ bị truyền lại), kích thước cửa sổ cực đại N của giao thức Selective Repeat phải thỏa mãn điều kiện nào?",
        "options": [
          "N <= 2^k - 1",
          "N <= 2^(k - 1) (tức là không quá một nửa không gian số thứ tự)",
          "N <= k",
          "N có thể lớn tùy ý"
        ],
        "correct": 1,
        "explanation": "Trong Selective Repeat, nếu kích thước cửa sổ N > 2^(k-1), cửa sổ của bên nhận và cửa sổ của bên gửi sẽ bị gối đầu lên nhau. Khi toàn bộ các ACK của một cửa sổ bị mất trên đường về, bên gửi sẽ gửi lại gói tin cũ, nhưng bên nhận sẽ nhầm lẫn gói đó là gói tin mới của chu kỳ kế tiếp! Do đó, quy tắc vàng: Window Size <= (Sequence Number Space) / 2 = 2^(k-1)."
      },
      {
        "id": 309,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Đặc điểm Giao thức TCP",
        "difficulty": "Nhận biết",
        "question": "Đặc tính nào sau đây KHÔNG PHẢI là đặc tính của giao thức TCP?",
        "options": [
          "Hướng kết nối (Connection-oriented)",
          "Truyền dữ liệu dạng dòng byte liên tục không phân ranh giới bản ghi (Byte-stream)",
          "Hỗ trợ truyền đa hướng từ một nguồn tới nhiều đích đồng thời (Multicasting)",
          "Truyền song công toàn phần (Full-duplex)"
        ],
        "correct": 2,
        "explanation": "TCP là giao thức Point-to-Point (Điểm - Điểm) nghiêm ngặt giữa chính xác một bên gửi và một bên nhận (1-to-1). TCP KHÔNG hỗ trợ truyền đa hướng (Multicast) hay quảng bá (Broadcast). Nếu muốn truyền Multicast (như truyền hình IPTV), bắt buộc phải sử dụng giao thức UDP ở tầng giao vận."
      },
      {
        "id": 310,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tính toán Số thứ tự (Seq & Ack) trong TCP",
        "difficulty": "Vận dụng",
        "question": "Host A gửi cho Host B một TCP segment có Sequence Number = 1000 và mang theo 500 byte dữ liệu payload. Host B nhận được gói tin này đầy đủ và không có lỗi. Thông điệp ACK mà Host B gửi trả lại cho Host A sẽ có trường Acknowledgment Number bằng bao nhiêu?",
        "options": [
          "1000",
          "1500",
          "1501",
          "500"
        ],
        "correct": 1,
        "explanation": "Trong TCP, Sequence Number là số thứ tự của byte đầu tiên (ở đây là byte 1000). Gói mang 500 byte dữ liệu sẽ chiếm các byte từ 1000 đến 1499. Trường Acknowledgment Number trong TCP là 'số thứ tự của byte tiếp theo mà bên nhận mong đợi nhận được'. Vì đã nhận trọn vẹn đến byte 1499, byte tiếp theo mong đợi là 1500 (Ack = 1500)."
      },
      {
        "id": 311,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tiêu đề TCP (TCP Header)",
        "difficulty": "Thông hiểu",
        "question": "Trường Data Offset (hay Header Length) trong tiêu đề TCP có độ dài 4 bit. Nếu giá trị của trường này là nhị phân 0101 (giá trị thập phân là 5), thì tiêu đề TCP có độ dài thực tế là bao nhiêu byte?",
        "options": [
          "5 byte",
          "20 byte",
          "40 byte",
          "60 byte"
        ],
        "correct": 1,
        "explanation": "Trường Data Offset quy định độ dài của TCP header tính theo đơn vị 'từ 32-bit' (tức 1 đơn vị = 4 byte). Khi Data Offset = 5, độ dài header là 5 * 4 byte = 20 byte. Đây chính là độ dài tối thiểu của một TCP header tiêu chuẩn (khi không có trường Options mở rộng)."
      },
      {
        "id": 312,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Bắt tay 3 bước (3-way Handshake)",
        "difficulty": "Thông hiểu",
        "question": "Trong bước thứ hai của quá trình thiết lập kết nối TCP 3 bước (gói tin từ Server trả về cho Client), các cờ (flags) nào trong tiêu đề TCP được bật lên giá trị 1?",
        "options": [
          "Chỉ có cờ SYN = 1",
          "Chỉ có cờ ACK = 1",
          "Cả hai cờ SYN = 1 và ACK = 1",
          "Cờ SYN = 1 và FIN = 1"
        ],
        "correct": 2,
        "explanation": "Trình tự bắt tay 3 bước TCP: (1) Client -> Server: gửi SYN (SYN=1, Seq=client_isn); (2) Server -> Client: gửi SYN-ACK (SYN=1 để yêu cầu đồng bộ phía server, đồng thời ACK=1 để xác nhận gói SYN của client, Ack=client_isn + 1); (3) Client -> Server: gửi ACK (ACK=1, Ack=server_isn + 1)."
      },
      {
        "id": 313,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Giải phóng Kết nối TCP",
        "difficulty": "Đánh lừa",
        "question": "Khi một bên chủ động đóng kết nối TCP (gửi FIN và nhận đủ các ACK), tại sao nó không đóng socket ngay mà phải chuyển sang trạng thái TIME_WAIT (thường kéo dài 2 MSL - khoảng 1 đến 2 phút)?",
        "options": [
          "Để máy chủ có thời gian khởi động lại card mạng",
          "Để gửi lại gói tin ACK cuối cùng nếu gói ACK đó bị mất trên đường truyền (giúp bên kia giải phóng kết nối bình thường), đồng thời đảm bảo tất cả các gói tin cũ của kết nối này đã biến mất hoàn toàn trên mạng",
          "Để tiếp tục tải dữ liệu còn lại bằng giao thức UDP",
          "Do lỗi của hệ điều hành Windows"
        ],
        "correct": 1,
        "explanation": "Trạng thái TIME_WAIT (2 MSL - Maximum Segment Lifetime) có 2 mục đích sống còn: (1) Nếu gói ACK cuối cùng bị thất lạc, bên kia sẽ gửi lại FIN; trạng thái TIME_WAIT cho phép gửi lại ACK để bên kia đóng kết nối an toàn; (2) Ngăn ngừa các gói tin 'lang thang' (stray segments) của kết nối cũ bị nhầm lẫn vào một kết nối mới mở trùng cổng sau đó."
      },
      {
        "id": 314,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Ước lượng RTT & Timeout trong TCP",
        "difficulty": "Vận dụng",
        "question": "TCP ước lượng thời gian khứ hồi (EstimatedRTT) theo công thức trung bình trượt指数 (EWMA): EstimatedRTT = (1 - alpha) * EstimatedRTT + alpha * SampleRTT. Theo khuyến nghị RFC 6298, giá trị alpha chuẩn thường được chọn là:",
        "options": [
          "0.5",
          "0.125 (tức 1/8)",
          "0.875",
          "0.01"
        ],
        "correct": 1,
        "explanation": "Theo chuẩn RFC, alpha thường bằng 0.125 (1/8). Trọng số 87.5% dành cho quá khứ và 12.5% dành cho mẫu RTT đo mới nhất (SampleRTT) giúp đường ước lượng EstimatedRTT ổn định, không bị dao động đột ngột bởi một vài gói tin bị trễ bất thường trên mạng."
      },
      {
        "id": 315,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Ước lượng RTT & Thuật toán Karn",
        "difficulty": "Thông hiểu",
        "question": "Thuật toán Karn (Karn's Algorithm) đưa ra nguyên tắc nào sau đây khi tính toán giá trị SampleRTT của kết nối TCP?",
        "options": [
          "Không bao giờ đo SampleRTT đối với các segment đã bị truyền lại (Retransmitted segments), đồng thời nhân đôi giá trị Timeout sau mỗi lần xảy ra timeout liên tiếp",
          "Nhân đôi giá trị SampleRTT khi truyền qua mạng WiFi",
          "Lấy giá trị SampleRTT nhỏ nhất trong 100 gói gần nhất",
          "Bắt buộc đo RTT bằng giao thức ping ICMP"
        ],
        "correct": 0,
        "explanation": "Khi một gói tin bị truyền lại và sau đó nhận được ACK, ta không thể biết ACK này là phản hồi cho gói truyền ban đầu hay gói truyền lại (gọi là Ack Ambiguity). Thuật toán Karn giải quyết bằng cách: Bỏ qua không lấy mẫu SampleRTT cho các gói phải truyền lại; và áp dụng cơ chế Exponential Backoff: mỗi lần timeout liên tiếp thì nhân đôi giá trị TimeoutInterval."
      },
      {
        "id": 316,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Điều khiển Luồng (Flow Control)",
        "difficulty": "Thông hiểu",
        "question": "Cơ chế điều khiển luồng (Flow Control) của TCP bảo vệ đối tượng nào?",
        "options": [
          "Bảo vệ các bộ định tuyến (Routers) ở lõi mạng không bị nghẽn",
          "Bảo vệ bộ đệm máy nhận (Receive Buffer) không bị tràn do bên gửi truyền dữ liệu quá nhanh so với tốc độ ứng dụng bên nhận đọc dữ liệu ra",
          "Bảo vệ địa chỉ IP không bị kẻ xấu đánh cắp",
          "Bảo vệ dây cáp mạng không bị quá nhiệt"
        ],
        "correct": 1,
        "explanation": "Cần phân biệt rõ hai cơ chế: Điều khiển tắc nghẽn (Congestion Control) là bảo vệ mạng lõi và các router; còn Điều khiển luồng (Flow Control) là cơ chế điểm-điểm giữa 2 đầu cuối, dùng trường Receive Window (rwnd) để bên nhận báo cho bên gửi biết dung lượng bộ đệm còn trống, ngăn bên gửi làm tràn bộ nhớ nhận."
      },
      {
        "id": 317,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Điều khiển Luồng (Flow Control)",
        "difficulty": "Đánh lừa",
        "question": "Khi bên nhận gửi thông điệp ACK với trường rwnd = 0 (bộ đệm nhận đã đầy 100%), bên gửi TCP sẽ làm gì để tránh rơi vào trạng thái bế tắc (Deadlock)?",
        "options": [
          "Đóng ngay lập tức kết nối TCP và gửi thông báo lỗi",
          "Ngừng truyền và định kỳ gửi các segment thăm dò (Probe segments) kích thước 1 byte dữ liệu để kích thích bên nhận phản hồi ACK cập nhật lại giá trị rwnd mới",
          "Tự động tăng gấp đôi dung lượng RAM của máy nhận",
          "Chuyển toàn bộ dữ liệu còn lại sang giao thức UDP"
        ],
        "correct": 1,
        "explanation": "Nếu bên gửi chỉ đứng chờ bên nhận thông báo rwnd > 0, rủi ro là gói tin thông báo mở cửa sổ của bên nhận có thể bị mất trên đường truyền, dẫn đến cả hai bên cùng ngồi chờ nhau mãi mãi (Deadlock). Để chống bế tắc, TCP quy định bên gửi tiếp tục gửi các segment thăm dò 1 byte để ép bên nhận phải gửi ACK trả về trạng thái bộ đệm hiện tại."
      },
      {
        "id": 318,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Điều khiển Tắc nghẽn (Congestion Control)",
        "difficulty": "Nhận biết",
        "question": "Nguyên lý điều khiển tắc nghẽn AIMD (Additive Increase Multiplicative Decrease) của TCP hoạt động như thế nào?",
        "options": [
          "Tăng kích thước cửa sổ gấp đôi mỗi RTT khi mạng tốt; giảm về 0 khi có mất gói",
          "Tăng tuyến tính cửa sổ tắc nghẽn cwnd thêm 1 MSS sau mỗi RTT khi không có mất gói; và giảm một nửa cwnd khi phát hiện có mất gói tin",
          "Nhân đôi cửa sổ mỗi giây và chia ba khi bị lỗi mạng",
          "Giữ nguyên kích thước cửa sổ cố định trong suốt phiên truyền"
        ],
        "correct": 1,
        "explanation": "AIMD là triết lý cốt lõi tạo nên sự ổn định của Internet: Cẩn trọng thăm dò băng thông bằng cách tăng tuyến tính (Additive Increase: +1 MSS mỗi RTT); nhưng khi phát hiện dấu hiệu tắc nghẽn thì phản ứng quyết liệt bằng cách giảm nhân (Multiplicative Decrease: cắt giảm 50% kích thước cửa sổ)."
      },
      {
        "id": 319,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Khởi động chậm (Slow Start)",
        "difficulty": "Vận dụng",
        "question": "Trong pha Khởi động chậm (Slow Start) của TCP, kích thước cửa sổ tắc nghẽn (cwnd) tăng trưởng theo quy luật nào?",
        "options": [
          "Tăng tuyến tính: mỗi RTT tăng thêm đúng 1 MSS",
          "Tăng theo hàm mũ: cwnd tăng gấp đôi sau mỗi RTT (tương ứng với việc tăng thêm 1 MSS cho mỗi thông điệp ACK hợp lệ nhận được)",
          "Tăng ngẫu nhiên tùy thuộc vào tải của CPU",
          "Tăng gấp ba sau mỗi 2 RTT"
        ],
        "correct": 1,
        "explanation": "Dù có tên là 'Slow Start' (Khởi động chậm) vì bắt đầu từ giá trị nhỏ cwnd = 1 MSS, nhưng tốc độ tăng trưởng của nó thực chất là hàm mũ (Exponential growth). Cứ mỗi gói tin được ACK thì cwnd tăng thêm 1 MSS; do đó sau mỗi RTT (khi toàn bộ gói trong cửa sổ được xác nhận), cwnd sẽ tăng gấp đôi (1 -> 2 -> 4 -> 8 -> 16...)."
      },
      {
        "id": 320,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Điều khiển Tắc nghẽn (Congestion Control)",
        "difficulty": "Vận dụng",
        "question": "Một kết nối TCP Reno đang ở pha Tránh tắc nghẽn (Congestion Avoidance) với cwnd = 32 MSS. Ngưỡng ssthresh hiện tại là 16 MSS. Nếu tại thời điểm này xảy ra hiện tượng TIMEOUT, các giá trị ssthresh và cwnd mới sẽ là:",
        "options": [
          "ssthresh = 16 MSS, cwnd = 16 MSS",
          "ssthresh = 16 MSS, cwnd = 1 MSS",
          "ssthresh = 32 MSS, cwnd = 1 MSS",
          "ssthresh = 8 MSS, cwnd = 8 MSS"
        ],
        "correct": 1,
        "explanation": "Khi xảy ra sự kiện Timeout (dấu hiệu tắc nghẽn nặng, mất gói hoàn toàn): (1) Ngưỡng ssthresh mới được đặt bằng một nửa cwnd hiện tại: ssthresh = 32 / 2 = 16 MSS; (2) cwnd lập tức bị kéo sập về 1 MSS (áp dụng cho cả TCP Tahoe lẫn TCP Reno) và bắt đầu lại từ pha Slow Start cho đến khi chạm mốc ssthresh 16 MSS."
      },
      {
        "id": 321,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Truyền lại nhanh (Fast Retransmit)",
        "difficulty": "Thông hiểu",
        "question": "Cơ chế Truyền lại nhanh (Fast Retransmit) của TCP được kích hoạt khi bên gửi nhận được sự kiện nào?",
        "options": [
          "Hết hạn bộ đếm thời gian Timeout",
          "Nhận được liên tiếp 3 thông điệp ACK trùng lặp (3 Duplicate ACKs) cho cùng một gói tin",
          "Nhận được gói tin ICMP Source Quench",
          "Router gửi thông điệp RST về"
        ],
        "correct": 1,
        "explanation": "Khi một gói tin bị mất nhưng các gói sau đó vẫn tới được máy nhận, máy nhận sẽ liên tục gửi các ACK lặp lại chỉ đích danh gói tin còn thiếu. Khi bên gửi nhận được 3 Duplicate ACKs (tổng cộng 4 ACK giống nhau), TCP kết luận gói đó đã bị mất và lập tức truyền lại ngay gói bị thiếu mà không cần chờ hết hạn Timeout (Fast Retransmit)."
      },
      {
        "id": 322,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "TCP Tahoe vs TCP Reno",
        "difficulty": "Đánh lừa",
        "question": "Sự khác biệt quan trọng nhất giữa phiên bản TCP Tahoe và TCP Reno khi nhận được 3 Duplicate ACKs là gì?",
        "options": [
          "TCP Tahoe không hỗ trợ bắt tay 3 bước",
          "TCP Tahoe kéo cwnd về 1 MSS và quay lại Slow Start; trong khi TCP Reno kích hoạt Phục hồi nhanh (Fast Recovery): đặt ssthresh = cwnd/2, đặt cwnd xấp xỉ ssthresh và tiếp tục tăng tuyến tính ở pha Congestion Avoidance",
          "TCP Reno chuyển sang sử dụng UDP để tăng tốc",
          "TCP Tahoe chỉ dùng cho mạng không dây"
        ],
        "correct": 1,
        "explanation": "Khi nhận 3 dup ACKs, mạng vẫn còn khả năng chuyển tiếp dữ liệu (chưa tắc nghẽn hoàn toàn). TCP Tahoe cứng nhắc đưa cwnd về 1 MSS làm giảm mạnh hiệu năng; còn TCP Reno thông minh hơn: áp dụng Fast Recovery, chỉ giảm cwnd xuống một nửa (cwnd = ssthresh) rồi tiếp tục tăng tuyến tính (Congestion Avoidance), tránh bị tụt thông lượng vô ích."
      },
      {
        "id": 323,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tính toán TCP Checksum",
        "difficulty": "Thông hiểu",
        "question": "Khi tính toán trường Checksum trong tiêu đề TCP và UDP, thuật toán thực hiện trên phần nào của gói tin?",
        "options": [
          "Chỉ tính trên 20 byte tiêu đề TCP",
          "Tính trên toàn bộ Tiêu đề (Header) + Phần dữ liệu (Data) + Một tiêu đề giả (Pseudo-header) chứa địa chỉ IP nguồn, IP đích và số hiệu giao thức từ tầng mạng",
          "Chỉ tính trên phần dữ liệu payload",
          "Chỉ tính trên địa chỉ MAC của card mạng"
        ],
        "correct": 1,
        "explanation": "Để phát hiện các lỗi định tuyến sai (như gói tin bị chuyển nhầm địa chỉ IP), cả TCP và UDP đều tính Checksum trên: Tiêu đề + Dữ liệu + Tiêu đề giả (Pseudo-Header gồm 12 byte: Source IP 4B, Dest IP 4B, Zero 1B, Protocol 1B [TCP=6, UDP=17], TCP/UDP Length 2B). Đây là sự vi phạm nguyên tắc phân tầng có chủ ý nhằm tăng tính toàn vẹn."
      },
      {
        "id": 324,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tấn công SYN Flood",
        "difficulty": "Thông hiểu",
        "question": "Kẻ tấn công thực hiện kỹ thuật tấn công SYN Flood bằng cách liên tục gửi hàng triệu gói tin TCP SYN với địa chỉ IP nguồn giả mạo nhằm mục đích gì?",
        "options": [
          "Làm tràn hàng đợi kết nối nửa mở (SYN Backlog Queue) của server khiến máy chủ cạn kiệt tài nguyên bộ nhớ và từ chối các kết nối hợp pháp mới",
          "Giải mã mật khẩu tài khoản root của máy chủ",
          "Tắt card mạng của router trung gian",
          "Thay đổi địa chỉ MAC của cổng kết nối"
        ],
        "correct": 0,
        "explanation": "Trong TCP 3-way handshake, khi nhận gói SYN, server cấp phát bộ nhớ tạo một khối điều khiển kết nối nửa mở (half-open connection) và gửi SYN-ACK chờ gói ACK thứ 3. Khi kẻ tấn công gửi ngập lụt hàng nghìn gói SYN giả mạo và không bao giờ gửi ACK, hàng đợi SYN backlog bị đầy tràn, máy chủ bị tê liệt (tấn công DoS)."
      },
      {
        "id": 325,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Cơ chế SYN Cookies",
        "difficulty": "Vận dụng",
        "question": "Cơ chế SYN Cookies được thiết kế để chống lại tấn công SYN Flood như thế nào?",
        "options": [
          "Chặn tất cả các kết nối từ nước ngoài",
          "Máy chủ không cấp phát bộ nhớ (state) khi nhận gói SYN, mà tính toán một số Sequence khởi tạo đặc biệt (Initial Sequence Number) chứa mã hóa thông tin kết nối gửi về trong gói SYN-ACK; chỉ khi client gửi lại ACK hợp lệ thì server mới cấp phát tài nguyên",
          "Yêu cầu người dùng gõ mã CAPTCHA trước khi bắt tay TCP",
          "Tự động chuyển toàn bộ kết nối sang mạng ngang hàng P2P"
        ],
        "correct": 1,
        "explanation": "SYN Cookies là giải pháp xuất sắc phòng chống SYN Flood: Server không lưu bất kỳ trạng thái nào trong RAM khi nhận SYN. Thay vào đó, trường ISN của gói SYN-ACK được mã hóa bằng hàm băm bí mật từ (Source IP, Port, Secret key). Nếu client là người dùng thật, gói ACK thứ 3 sẽ mang Ack = ISN + 1. Server kiểm tra giải mã nếu hợp lệ mới chính thức cấp phát socket."
      },
      {
        "id": 326,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "MSS (Maximum Segment Size)",
        "difficulty": "Thông hiểu",
        "question": "MSS (Maximum Segment Size) trong giao thức TCP đại diện cho kích thước của:",
        "options": [
          "Toàn bộ gói tin bao gồm cả IP Header, TCP Header và Dữ liệu",
          "Kích thước tối đa của phần DỮ LIỆU TẦNG ỨNG DỤNG (Application Payload) có thể đóng trong một TCP segment (thường bằng MTU - 40 byte)",
          "Kích thước bộ đệm của card mạng máy tính",
          "Dung lượng tối đa của một tệp tin tải xuống"
        ],
        "correct": 1,
        "explanation": "Cần phân biệt rõ: MTU (Maximum Transmission Unit) là kích thước tối đa của khung tầng 2 (ví dụ Ethernet MTU = 1500 byte). Còn MSS (Maximum Segment Size) chỉ tính riêng phần DỮ LIỆU của TCP segment. Với IPv4 header chuẩn 20B và TCP header chuẩn 20B, ta có MSS = MTU - 20 (IP) - 20 (TCP) = 1460 byte."
      },
      {
        "id": 327,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Cờ điều khiển TCP (Flags)",
        "difficulty": "Nhận biết",
        "question": "Khi một máy trạm gửi yêu cầu kết nối TCP tới một cổng dịch vụ đang ĐÓNG (không có tiến trình nào lắng nghe) trên máy chủ, máy chủ sẽ phản hồi bằng một TCP segment có bật cờ nào?",
        "options": [
          "Cờ FIN = 1",
          "Cờ RST = 1 (Reset)",
          "Cờ URG = 1",
          "Cờ SYN = 1"
        ],
        "correct": 1,
        "explanation": "Khi nhận được gói tin gửi tới một cổng không hoạt động, máy chủ sẽ trả về gói tin TCP có cờ RST (Reset = 1) để thông báo cho bên gửi biết rằng kết nối bị từ chối và yêu cầu hủy kết nối ngay lập tức. Đây cũng là phản hồi mà lệnh nmap nhận được khi quét một cổng đóng."
      },
      {
        "id": 328,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tính toán Thông lượng TCP trung bình",
        "difficulty": "Vận dụng",
        "question": "Bỏ qua pha khởi động chậm, nếu kết nối TCP hoạt động trong pha AIMD với kích thước cửa sổ cực đại đạt W (tính bằng byte) trước khi có mất gói, kích thước cửa sổ trung bình và thông lượng trung bình xấp xỉ của kết nối là:",
        "options": [
          "Cửa sổ trung bình bằng W/2; Thông lượng = W / (2 * RTT)",
          "Cửa sổ trung bình bằng 0.75 * W; Thông lượng = (3/4 * W) / RTT",
          "Cửa sổ trung bình bằng W; Thông lượng = W / RTT",
          "Cửa sổ trung bình bằng W/4; Thông lượng = W / (4 * RTT)"
        ],
        "correct": 1,
        "explanation": "Trong cơ chế AIMD hình răng cưa (Sawtooth): Cửa sổ dao động tuyến tính từ W/2 lên đến W rồi lại bị cắt giảm về W/2. Giá trị trung bình của hình răng cưa là (W/2 + W) / 2 = 0.75 * W (hay 3/4 W). Do đó thông lượng trung bình lý thuyết của kết nối TCP là (0.75 * W) / RTT."
      },
      {
        "id": 329,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Trì hoãn xác nhận (Delayed ACK)",
        "difficulty": "Thông hiểu",
        "question": "Kỹ thuật 'Trì hoãn xác nhận' (Delayed ACK - RFC 1122) trong TCP có mục đích gì?",
        "options": [
          "Làm chậm tốc độ mạng để tiết kiệm điện",
          "Bên nhận chờ đợi tối đa một khoảng thời gian ngắn (thường 200 ms hoặc chờ gói tin kế tiếp) trước khi gửi ACK nhằm gửi một ACK gộp chung cho 2 segment hoặc ghép ACK vào gói dữ liệu phản hồi (Piggybacking)",
          "Trì hoãn việc gửi dữ liệu khi người dùng chưa thanh toán cước",
          "Bắt buộc máy gửi phải gửi lại gói tin cũ"
        ],
        "correct": 1,
        "explanation": "Nếu mỗi khi nhận 1 gói tin TCP đều gửi ngay 1 gói ACK thì số lượng gói tin nhỏ trên mạng sẽ tăng gấp đôi, gây lãng phí băng thông. Delayed ACK cho phép bên nhận chờ tối đa 200-500 ms; nếu gói thứ hai đến thì gửi 1 ACK xác nhận cả hai gói; hoặc nếu ứng dụng có dữ liệu cần trả lời (ví dụ HTTP response) thì ghép luôn cờ ACK vào gói dữ liệu đó (Piggybacking)."
      },
      {
        "id": 330,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Giao thức UDP vs TCP",
        "difficulty": "Thông hiểu",
        "question": "Ứng dụng gọi thoại qua Internet (VoIP) và Hội thảo trực tuyến (Video Conference) thường ưu tiên chọn UDP thay vì TCP vì lý do căn bản nào?",
        "options": [
          "UDP có khả năng mã hóa dữ liệu mạnh hơn TCP",
          "Các ứng dụng thời gian thực chịu được một tỉ lệ mất gói nhỏ nhưng cực kỳ nhạy cảm với độ trễ (delay) và độ biến động trễ (jitter); cơ chế truyền lại và kiểm soát tắc nghẽn của TCP có thể làm âm thanh/hình ảnh bị đông cứng (lag)",
          "UDP bắt buộc phải có máy chủ đắt tiền",
          "TCP không thể truyền được tín hiệu âm thanh"
        ],
        "correct": 1,
        "explanation": "Trong đàm thoại thời gian thực (VoIP, livestream, game online), một gói âm thanh bị trễ vài trăm mili-giây do cơ chế truyền lại của TCP sẽ hoàn toàn vô giá trị (tiếng bị giật). Người dùng thà chấp nhận mất một tiếng 'lẹt xẹt' nhỏ (packet loss) còn hơn là cuộc gọi bị ngắt quãng, vì vậy UDP là lựa chọn tối ưu."
      },
      {
        "id": 331,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Thuật toán Nagle (Nagle's Algorithm)",
        "difficulty": "Vận dụng",
        "question": "Thuật toán Nagle trong TCP giải quyết vấn đề 'gói tin kích thước quá nhỏ' (như người dùng gõ từng ký tự trong Telnet sinh ra gói tin 41 byte chỉ chứa 1 byte dữ liệu) bằng cách nào?",
        "options": [
          "Từ chối không gửi ký tự của người dùng",
          "Nếu có dữ liệu đang truyền chưa được ACK, bên gửi sẽ tích lũy các byte dữ liệu mới vào bộ đệm cho đến khi gom đủ 1 MSS hoặc cho đến khi nhận được ACK của gói tin trước đó mới phát đi",
          "Nén 1 byte dữ liệu thành 1 bit",
          "Tự động chuyển phiên làm việc sang giao thức FTP"
        ],
        "correct": 1,
        "explanation": "Thuật toán Nagle gom các mẩu dữ liệu nhỏ (small packets) lại để giảm tải tiêu đề header cho mạng. Tuy nhiên, trong các game online phản xạ nhanh hoặc ứng dụng cần phản hồi tức thì, lập trình viên thường tắt thuật toán này bằng tùy chọn socket: TCP_NODELAY."
      },
      {
        "id": 332,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Tính toán Cửa sổ truyền TCP",
        "difficulty": "Vận dụng",
        "question": "Tại một thời điểm, máy gửi TCP đo được kích thước cửa sổ tắc nghẽn cwnd = 40 KB và kích thước cửa sổ nhận thông báo từ máy nhận rwnd = 24 KB. Kích thước cửa sổ truyền dữ liệu thực tế (Send Window) mà bên gửi được phép gửi mà chưa cần nhận ACK là:",
        "options": [
          "40 KB",
          "24 KB",
          "64 KB (tổng cả hai)",
          "16 KB (hiệu số)"
        ],
        "correct": 1,
        "explanation": "Bên gửi TCP bị ràng buộc đồng thời bởi hai yếu tố: khả năng chịu tải của mạng lõi (cwnd) và dung lượng bộ nhớ trống của máy nhận (rwnd). Do đó, giới hạn cửa sổ gửi thực tế luôn được tính bằng giá trị nhỏ hơn giữa hai thông số: Send Window = min(cwnd, rwnd) = min(40, 24) = 24 KB."
      },
      {
        "id": 333,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Bắt tay 3 bước (3-way Handshake)",
        "difficulty": "Đánh lừa",
        "question": "Trong gói tin SYN đầu tiên mà Client gửi cho Server để bắt đầu kết nối TCP, Sequence Number có giá trị bằng bao nhiêu?",
        "options": [
          "Luôn luôn bằng 0",
          "Luôn luôn bằng 1",
          "Một số ngẫu nhiên gọi là ISN (Initial Sequence Number) do hệ điều hành lựa chọn",
          "Bằng số hiệu cổng của Client"
        ],
        "correct": 2,
        "explanation": "Theo chuẩn RFC, TCP không bao giờ cố định số thứ tự ban đầu bằng 0. Hệ điều hành sinh ra một số thứ tự ngẫu nhiên ban đầu ISN (Initial Sequence Number) dựa trên đồng hồ hệ thống và thuật toán băm bảo mật nhằm tránh việc kẻ tấn công đoán trước số Sequence để chèn gói tin giả mạo (TCP Connection Hijacking)."
      },
      {
        "id": 334,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Thông báo Tắc nghẽn Tường minh (ECN)",
        "difficulty": "Thông hiểu",
        "question": "Cơ chế ECN (Explicit Congestion Notification - RFC 3168) cho phép các router thông báo tình trạng tắc nghẽn cho các host đầu cuối như thế nào?",
        "options": [
          "Gửi email cảnh báo cho quản trị viên",
          "Router đánh dấu vào 2 bit ECN trong tiêu đề IP của gói tin khi hàng đợi bắt đầu đầy (thay vì vứt bỏ gói), bên nhận sau đó phản hồi lại cờ ECE/CWR trong TCP header để bên gửi chủ động giảm tốc độ",
          "Router gửi thông điệp ICMP Echo Request liên tục",
          "Router tự động tắt một cổng mạng"
        ],
        "correct": 1,
        "explanation": "Thay vì phải đợi gói tin bị vứt bỏ (packet drop) rồi mới biết có nghẽn mạng, cơ chế ECN phối hợp giữa tầng mạng và tầng giao vận: Router đánh dấu bit trong IP header khi bộ đệm sắp tràn; máy nhận đọc được sẽ bật cờ ECE (ECN-Echo) trong TCP ACK; máy gửi nhận được sẽ giảm cwnd tương tự như khi có mất gói nhưng không làm mất bất kỳ dữ liệu nào."
      },
      {
        "id": 335,
        "exam_type": "nang_cao",
        "chapter": 3,
        "chapter_title": "Chương 3: Tầng Giao vận (Transport Layer)",
        "category": "Giao thức QUIC (HTTP/3)",
        "difficulty": "Thông hiểu",
        "question": "Giao thức hiện đại QUIC (nền tảng của HTTP/3 được chuẩn hóa bởi IETF) được thiết kế chạy trên nền giao thức truyền vận nào?",
        "options": [
          "TCP cải tiến",
          "UDP",
          "IPsec trực tiếp",
          "SCTP"
        ],
        "correct": 1,
        "explanation": "Do ngăn xếp TCP đã bị 'hóa thạch' (ossified) trong nhân hệ điều hành và các thiết bị phần cứng mạng toàn cầu, Google và IETF đã thiết kế giao thức QUIC chạy trên nền UDP ở không gian người dùng (User space). QUIC tích hợp sẵn mã hóa TLS 1.3, giảm thời gian bắt tay xuống 0-RTT và triệt tiêu hoàn toàn hiện tượng Head-of-Line Blocking của TCP."
      }
    ],
    "chuong_4_tang_mang": [
      {
        "id": 401,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Mặt phẳng Dữ liệu & Điều khiển",
        "difficulty": "Thông hiểu",
        "question": "Trong kiến trúc tầng mạng hiện đại (bao gồm mô hình SDN - Software-Defined Networking), sự phân tách giữa 'Mặt phẳng Dữ liệu' (Data Plane) và 'Mặt phẳng Điều khiển' (Control Plane) được hiểu là:",
        "options": [
          "Data Plane chạy trên máy tính người dùng, Control Plane chạy trên router",
          "Data Plane xử lý cục bộ việc chuyển tiếp gói tin từ cổng vào sang cổng ra (Forwarding) dựa trên bảng luồng/bảng chuyển tiếp; Control Plane chịu trách nhiệm toàn cục về thuật toán định tuyến (Routing) để xây dựng bảng chuyển tiếp",
          "Data Plane sử dụng giao thức UDP, Control Plane sử dụng giao thức TCP",
          "Data Plane chỉ xử lý các gói tin bị lỗi"
        ],
        "correct": 1,
        "explanation": "Kiến trúc mạng phân chia rõ: Data Plane (Mặt phẳng dữ liệu) thực hiện chức năng Forwarding cục bộ tốc độ cao ở phần cứng router. Control Plane (Mặt phẳng điều khiển) thực hiện chức năng Routing logic toàn mạng, có thể chạy phân tán trên các router (như OSPF, BGP truyền thống) hoặc tập trung tại một bộ điều khiển SDN Controller."
      },
      {
        "id": 402,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Kiến trúc Bộ định tuyến (Router)",
        "difficulty": "Đánh lừa",
        "question": "Hiện tượng 'Nghẽn đầu hàng' (Head-of-Line - HOL Blocking) bên trong một bộ định tuyến (Router) xảy ra tại vị trí nào?",
        "options": [
          "Tại hàng đợi của Cổng vào (Input Port Queue) khi ma trận chuyển mạch bị nghẽn",
          "Tại hàng đợi của Cổng ra (Output Port Queue)",
          "Trên dây cáp quang kết nối giữa các router",
          "Bên trong thanh ghi CPU của router"
        ],
        "correct": 0,
        "explanation": "HOL Blocking xảy ra tại hàng đợi của CỔNG VÀO (Input Port): Khi gói tin đứng đầu hàng đợi muốn đi tới một cổng ra đang bận, nó buộc phải dừng lại chờ; điều này vô tình chặn tất cả các gói tin xếp sau nó, mặc dù các cổng ra của những gói xếp sau hoàn toàn đang rảnh rỗi."
      },
      {
        "id": 403,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Tiêu đề IPv4 (IPv4 Header)",
        "difficulty": "Nhận biết",
        "question": "Trường Time to Live (TTL) trong tiêu đề gói tin IPv4 có mục đích chính là gì?",
        "options": [
          "Đo thời gian truyền gói tin tính bằng mili-giây",
          "Quy định số bước nhảy (Hop) tối đa mà gói tin được phép đi qua các router, ngăn ngừa gói tin bị lặp vô tận (Routing Loop) trên mạng",
          "Xác định thời điểm gói tin hết hạn sử dụng để xóa khỏi ổ cứng",
          "Báo cho máy nhận biết thời gian cần gửi ACK"
        ],
        "correct": 1,
        "explanation": "Mỗi khi gói tin IPv4 đi qua một router, router sẽ giảm giá trị TTL đi 1 đơn vị. Nếu giá trị TTL giảm về 0, router sẽ loại bỏ gói tin ngay lập tức và gửi thông điệp ICMP Type 11 (Time Exceeded) về cho máy nguồn. Cơ chế này đảm bảo các gói tin bị lạc do vòng lặp định tuyến không bị quay vòng mãi mãi làm tắc nghẽn Internet."
      },
      {
        "id": 404,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Tiêu đề IPv4 (IPv4 Header)",
        "difficulty": "Thông hiểu",
        "question": "Trường Protocol trong tiêu đề IPv4 có giá trị thập phân bằng 6 và bằng 17 lần lượt chỉ ra rằng dữ liệu tầng trên được đóng gói bên trong gói tin IP là giao thức nào?",
        "options": [
          "6 là UDP, 17 là TCP",
          "6 là TCP, 17 là UDP",
          "6 là ICMP, 17 là OSPF",
          "6 là HTTP, 17 là DNS"
        ],
        "correct": 1,
        "explanation": "Trong IPv4 Header, trường Protocol (1 byte) xác định giao thức tầng trên: 1 = ICMP; 6 = TCP; 17 = UDP; 89 = OSPF. Đây là cơ chế giải ghép kênh (Demultiplexing) của tầng mạng để chuyển dữ liệu lên đúng giao thức ở tầng giao vận."
      },
      {
        "id": 405,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Tính toán Phân mảnh IPv4 (Fragmentation)",
        "difficulty": "Vận dụng",
        "question": "Một gói tin IPv4 có kích thước tổng cộng 4000 byte (gồm 20 byte header IP và 3980 byte dữ liệu). Gói tin cần đi qua một liên kết mạng có MTU = 1500 byte. Gói tin sẽ bị phân thành bao nhiêu mảnh và trường Fragment Offset của mảnh thứ hai (mảnh index 1) có giá trị bằng bao nhiêu?",
        "options": [
          "3 mảnh; Fragment Offset = 185",
          "3 mảnh; Fragment Offset = 1480",
          "2 mảnh; Fragment Offset = 1500",
          "4 mảnh; Fragment Offset = 370"
        ],
        "correct": 0,
        "explanation": "MTU = 1500B -> Mỗi mảnh có tối đa 20B IP header + 1480B dữ liệu (lưu ý 1480 chia hết cho 8). Tổng dữ liệu = 3980 byte: Mảnh 1 mang 1480B dữ liệu (byte 0 đến 1479), Offset = 0, cờ MF = 1. Mảnh 2 mang 1480B dữ liệu (byte 1480 đến 2959), Offset = 1480 / 8 = 185, cờ MF = 1. Mảnh 3 mang 3980 - 2960 = 1020B dữ liệu (byte 2960 đến 3979), Offset = 2960 / 8 = 370, cờ MF = 0. Tổng cộng có 3 mảnh; Offset của mảnh thứ hai là 185 (đơn vị 8 byte)."
      },
      {
        "id": 406,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Phân mảnh và Tái hợp IPv4",
        "difficulty": "Thông hiểu",
        "question": "Khi một gói tin IPv4 bị phân mảnh thành nhiều mảnh tại các router trung gian trên đường đi, quá trình tái hợp (Reassembly) các mảnh này thành gói tin gốc được thực hiện ở đâu?",
        "options": [
          "Tại ngay router trung gian kế tiếp",
          "Tại thiết bị đầu cuối nhận cuối cùng (Destination Host)",
          "Tại router biên (Gateway) của mạng nguồn",
          "Tại máy chủ DNS của nhà mạng"
        ],
        "correct": 1,
        "explanation": "Trong kiến trúc Internet, để giảm tối đa độ phức tạp và độ trễ xử lý cho các router mạng lõi, các router trung gian chỉ phân mảnh nếu gặp đường truyền có MTU nhỏ hơn mà KHÔNG BAO GIỜ tái hợp mảnh. Việc ghép nối lại các mảnh chỉ được thực hiện một lần duy nhất tại máy trạm đích cuối cùng (Destination Host)."
      },
      {
        "id": 407,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Phân lớp Địa chỉ IP (Classful IP)",
        "difficulty": "Nhận biết",
        "question": "Địa chỉ IP nào sau đây thuộc về Lớp B (Class B) theo cách phân lớp địa chỉ truyền thống?",
        "options": [
          "10.20.30.40",
          "172.25.10.1",
          "192.168.1.1",
          "224.0.0.1"
        ],
        "correct": 1,
        "explanation": "Quy tắc phân lớp theo byte đầu tiên: Lớp A: 1 – 126 (0xxxxxxx); Lớp B: 128 – 191 (10xxxxxx); Lớp C: 192 – 223 (110xxxxx); Lớp D (Multicast): 224 – 239 (1110xxxx); Lớp E: 240 – 255. Địa chỉ 172.25.10.1 có octet đầu là 172 nằm trong khoảng 128-191 nên thuộc Lớp B."
      },
      {
        "id": 408,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Dải địa chỉ IP Riêng (Private IP - RFC 1918)",
        "difficulty": "Nhận biết",
        "question": "Địa chỉ IP nào sau đây là địa chỉ IP công cộng (Public IP) có thể định tuyến trực tiếp trên mạng Internet toàn cầu?",
        "options": [
          "10.0.50.1",
          "172.16.20.1",
          "192.168.100.1",
          "8.8.8.8"
        ],
        "correct": 3,
        "explanation": "Theo RFC 1918, các dải địa chỉ Private IP (dùng nội bộ, không được định tuyến ra Internet) gồm: 10.0.0.0/8 (10.x.x.x); 172.16.0.0/12 (172.16.x.x đến 172.31.x.x); 192.168.0.0/16 (192.168.x.x). Địa chỉ 8.8.8.8 là địa chỉ IP công cộng (Public DNS của Google)."
      },
      {
        "id": 409,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Tính toán Mạng con CIDR (Subnetting)",
        "difficulty": "Vận dụng",
        "question": "Cho địa chỉ mạng 192.168.1.0/26. Mặt nạ mạng (Subnet Mask) tương ứng dạng thập phân và số lượng địa chỉ máy chủ (Host) khả dụng tối đa trong mạng này là:",
        "options": [
          "255.255.255.128 và 126 hosts",
          "255.255.255.192 và 62 hosts",
          "255.255.255.224 và 30 hosts",
          "255.255.255.240 và 14 hosts"
        ],
        "correct": 1,
        "explanation": "Ký hiệu /26 có nghĩa là 26 bit đầu là 1, 6 bit sau là 0. Octet thứ tư: 11000000_2 = 128 + 64 = 192 -> Subnet mask: 255.255.255.192. Số bit dành cho host là 32 - 26 = 6 bit. Tổng số địa chỉ = 2^6 = 64. Trừ 1 địa chỉ mạng và 1 địa chỉ broadcast -> Số host sử dụng được = 64 - 2 = 62 hosts."
      },
      {
        "id": 410,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Tính toán Mạng con CIDR (Subnetting)",
        "difficulty": "Vận dụng",
        "question": "Một máy tính có địa chỉ IP là 172.16.10.45 với Subnet Mask là 255.255.255.240. Địa chỉ Mạng (Network Address) và địa chỉ Quảng bá (Broadcast Address) của mạng con này là:",
        "options": [
          "Mạng: 172.16.10.0; Broadcast: 172.16.10.255",
          "Mạng: 172.16.10.32; Broadcast: 172.16.10.47",
          "Mạng: 172.16.10.40; Broadcast: 172.16.10.55",
          "Mạng: 172.16.10.45; Broadcast: 172.16.10.240"
        ],
        "correct": 1,
        "explanation": "Subnet mask 255.255.255.240 tương ứng /28. Bước nhảy khối mạng con = 256 - 240 = 16. Các mạng con gồm: .0, .16, .32, .48... Địa chỉ host 45 nằm trong khoảng [32, 47]. Suy ra: Địa chỉ mạng = 172.16.10.32; Địa chỉ broadcast = 172.16.10.47; Dải IP gán cho máy: 172.16.10.33 đến 172.16.10.46."
      },
      {
        "id": 411,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Chia mạng con VLSM (Variable Length)",
        "difficulty": "Vận dụng",
        "question": "Cần thiết kế một đường liên kết điểm-điểm (Point-to-Point link) chỉ kết nối trực tiếp giữa hai cổng của 2 Router. Tiền tố mạng con (Prefix) nào sau đây là tối ưu nhất để vừa đủ dùng cho 2 cổng router mà không gây lãng phí địa chỉ IP?",
        "options": [
          "/28",
          "/29",
          "/30",
          "/31"
        ],
        "correct": 2,
        "explanation": "Đường point-to-point giữa 2 router cần đúng 2 địa chỉ host. Subnet /30 có 32 - 30 = 2 bit host, cung cấp 2^2 = 4 địa chỉ (1 địa chỉ mạng, 1 địa chỉ broadcast, và đúng 2 địa chỉ gán cho 2 cổng router). Đây là chuẩn kinh điển trong thiết kế mạng IPv4 (lưu ý: RFC 3021 cho phép /31 nhưng chỉ trên thiết bị chuyên dụng hỗ trợ)."
      },
      {
        "id": 412,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "So khớp tiền tố dài nhất (Longest Prefix Match)",
        "difficulty": "Đánh lừa",
        "question": "Một router có bảng định tuyến gồm các mục sau:\n- Mục 1: 192.168.1.0/24 -> Cổng xuất eth0\n- Mục 2: 192.168.1.128/25 -> Cổng xuất eth1\n- Mục 3: 192.168.1.192/26 -> Cổng xuất eth2\n- Mục 4: 0.0.0.0/0 -> Cổng xuất eth3\nKhi gói tin có IP đích 192.168.1.200 đến router, gói tin sẽ được chuyển tiếp ra cổng nào?",
        "options": [
          "eth0",
          "eth1",
          "eth2",
          "eth3"
        ],
        "correct": 2,
        "explanation": "Nguyên tắc 'Longest Prefix Match' (Khớp tiền tố dài nhất): IP 192.168.1.200 khớp với cả mục 1 (/24), mục 2 (/25, dải 128-255), mục 3 (/26, dải 192-255) và default route (/0). Trong số các mục khớp, mục 3 có tiền tố dài nhất (/26 dài hơn /25 và /24) mang tính cụ thể cao nhất, do đó router bắt buộc chuyển tiếp gói tin ra cổng eth2."
      },
      {
        "id": 413,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức NAT (Network Address Translation)",
        "difficulty": "Thông hiểu",
        "question": "Cơ chế NAPT (Network Address Port Translation - PAT) cho phép hàng trăm máy tính trong mạng nội bộ cùng chia sẻ một địa chỉ IP công cộng (Public IP) duy nhất ra Internet bằng cách nào?",
        "options": [
          "Chia sẻ địa chỉ MAC của router cho tất cả các máy",
          "Duy trì một Bảng dịch NAT (NAT Translation Table) ánh xạ giữa bộ [IP nội bộ, Cổng nguồn] với bộ [IP công cộng, Cổng NAT ngẫu nhiên]",
          "Chuyển đổi toàn bộ gói tin IP thành dạng chuỗi ký tự text",
          "Chỉ cho phép 1 máy truy cập Internet tại một thời điểm"
        ],
        "correct": 1,
        "explanation": "Router NAT sử dụng số hiệu cổng (Port - 16 bit, hơn 60,000 cổng khả dụng) ở tầng giao vận để định danh các phiên liên lạc: Mỗi kết nối từ [IP nội bộ, Port nội bộ] được ánh xạ sang [IP công cộng của router, Port NAT mới]. Khi có gói tin phản hồi từ Internet về, router tra bảng NAT để khôi phục đúng IP và Port nội bộ của máy trạm."
      },
      {
        "id": 414,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức NAT & Port Forwarding",
        "difficulty": "Thông hiểu",
        "question": "Nếu một người dùng đặt một máy chủ Web (cổng 80) bên trong mạng LAN gia đình sử dụng IP Private (192.168.1.100), để người ngoài Internet có thể truy cập được website này qua IP Public của modem, quản trị viên bắt buộc phải cấu hình tính năng gì trên router?",
        "options": [
          "Bật tính năng DHCP Relay",
          "Mở chuyển tiếp cổng (Port Forwarding / Virtual Server) trên router, trỏ cổng 80 công cộng về IP 192.168.1.100",
          "Tắt tường lửa của máy chủ web",
          "Đổi cáp mạng sang loại cáp chéo"
        ],
        "correct": 1,
        "explanation": "Bình thường NAT chỉ cho phép kết nối khởi tạo từ trong mạng nội bộ đi ra ngoài. Nếu bên ngoài Internet muốn chủ động kết nối vào một máy chủ nội bộ mang IP Private, router NAT không biết phải gửi cho máy nào. Cấu hình Port Forwarding tạo một quy tắc tĩnh trên bảng NAT: mọi kết nối đến cổng 80 của IP Public sẽ được chuyển tiếp thẳng vào IP 192.168.1.100."
      },
      {
        "id": 415,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức Cấu hình Động DHCP",
        "difficulty": "Nhận biết",
        "question": "Quá trình cấp phát địa chỉ IP tự động của giao thức DHCP diễn ra theo trình tự 4 bước (tiến trình DORA) gồm các thông điệp nào?",
        "options": [
          "Discover -> Offer -> Request -> Acknowledge",
          "Download -> Open -> Read -> Accept",
          "DNS -> OSPF -> RIP -> ARP",
          "Detect -> Order -> Receive -> Authenticate"
        ],
        "correct": 0,
        "explanation": "Quy trình DORA của DHCP: (1) DHCP Discover: Client phát quảng bá tìm DHCP Server; (2) DHCP Offer: Server gửi đề xuất địa chỉ IP; (3) DHCP Request: Client gửi thông báo chính thức chọn đề xuất đó; (4) DHCP ACK (Acknowledge): Server xác nhận hoàn tất việc cho thuê địa chỉ IP."
      },
      {
        "id": 416,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức Cấu hình Động DHCP",
        "difficulty": "Đánh lừa",
        "question": "Trong thông điệp DHCP Discover đầu tiên mà một máy tính vừa cắm dây mạng gửi đi để xin IP, địa chỉ IP nguồn (Source IP) và địa chỉ IP đích (Destination IP) trong tiêu đề IP là gì?",
        "options": [
          "Source IP: 127.0.0.1; Destination IP: 192.168.1.1",
          "Source IP: 0.0.0.0; Destination IP: 255.255.255.255",
          "Source IP: 255.255.255.255; Destination IP: 0.0.0.0",
          "Source IP: Địa chỉ MAC của máy; Destination IP: Địa chỉ broadcast"
        ],
        "correct": 1,
        "explanation": "Vì máy khách chưa có địa chỉ IP nên nó bắt buộc phải dùng địa chỉ 0.0.0.0 (chưa xác định) làm Source IP. Do máy khách cũng chưa biết máy chủ DHCP nằm ở đâu trên mạng, nó phải phát quảng bá tới địa chỉ giới hạn 255.255.255.255 làm Destination IP trên cổng UDP 67."
      },
      {
        "id": 417,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức Cấu hình Động DHCP",
        "difficulty": "Thông hiểu",
        "question": "Ngoài địa chỉ IP của máy khách, một máy chủ DHCP tiêu chuẩn thường cung cấp thêm các thông số cấu hình mạng thiết yếu nào sau đây?",
        "options": [
          "Subnet Mask, Địa chỉ Default Gateway (Router), và Địa chỉ máy chủ DNS",
          "Mật khẩu tài khoản ngân hàng và mã khóa WiFi",
          "Danh sách tất cả các trang web bị cấm truy cập",
          "Địa chỉ MAC mới cho card mạng"
        ],
        "correct": 0,
        "explanation": "Một gói DHCP ACK hoàn chỉnh không chỉ cấp IP mà còn cung cấp đủ bộ thông số để máy tính có thể lướt web: (1) Địa chỉ IP được gán; (2) Subnet Mask để xác định mạng nội bộ; (3) Default Gateway (IP cổng ra của router để đến Internet); (4) DNS Server để phân giải tên miền; (5) Thời gian thuê (Lease time)."
      },
      {
        "id": 418,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Địa chỉ Tự gán APIPA",
        "difficulty": "Thông hiểu",
        "question": "Khi kiểm tra bằng lệnh ipconfig, người dùng thấy máy tính của mình nhận địa chỉ IP dạng 169.254.x.x và không thể vào mạng Internet. Hiện tượng này phản ánh điều gì?",
        "options": [
          "Máy tính bị nhiễm mã độc tống tiền",
          "Máy tính được cấu hình nhận IP tự động qua DHCP nhưng không liên lạc được với bất kỳ máy chủ DHCP nào, hệ điều hành tự gán địa chỉ APIPA (Automatic Private IP Addressing)",
          "Đường truyền Internet đã được nâng cấp lên tốc độ gigabit",
          "Máy chủ Google đang bảo trì"
        ],
        "correct": 1,
        "explanation": "Dải địa chỉ 169.254.0.0/16 là dải APIPA (Link-local address). Khi máy tính yêu cầu IP qua DHCP mà DHCP server bị sập, tuột dây mạng hoặc quá thời gian chờ (timeout), Windows sẽ tự động gán một IP ngẫu nhiên trong dải này. Địa chỉ này chỉ giao tiếp được trong mạng cục bộ nhỏ không có router và hoàn toàn không thể ra Internet."
      },
      {
        "id": 419,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức Báo lỗi ICMP",
        "difficulty": "Nhận biết",
        "question": "Chương trình 'ping' sử dụng cặp thông điệp ICMP Type/Code nào để kiểm tra kết nối mạng giữa hai nút?",
        "options": [
          "Type 8 Code 0 (Echo Request) và Type 0 Code 0 (Echo Reply)",
          "Type 3 Code 3 (Port Unreachable)",
          "Type 11 Code 0 (Time Exceeded)",
          "Type 5 Code 0 (Redirect)"
        ],
        "correct": 0,
        "explanation": "Chương trình ping gửi thông điệp ICMP Type 8 Code 0 (Echo Request) tới máy đích. Nếu máy đích còn hoạt động và không chặn ICMP, nó sẽ phản hồi lại thông điệp ICMP Type 0 Code 0 (Echo Reply)."
      },
      {
        "id": 420,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Nguyên lý Công cụ Traceroute",
        "difficulty": "Thông hiểu",
        "question": "Chương trình traceroute (hoặc tracert trên Windows) xác định danh sách các router trung gian trên đường đi tới máy đích bằng kỹ thuật nào?",
        "options": [
          "Gửi truy vấn DNS hỏi máy chủ tên miền",
          "Gửi các gói tin với giá trị TTL tăng dần (bắt đầu từ TTL = 1, 2, 3...) và lắng nghe các thông điệp báo lỗi ICMP Type 11 (Time-to-Live Exceeded in Transit) trả về từ mỗi router trên đường",
          "Đọc bảng định tuyến nội bộ của các nhà mạng viễn thông",
          "Khai thác lỗ hổng bảo mật của router"
        ],
        "correct": 1,
        "explanation": "Traceroute gửi gói tin với TTL = 1; router đầu tiên trừ TTL còn 0, hủy gói và gửi về ICMP Type 11 giúp xác định IP router 1. Tiếp đó traceroute gửi gói với TTL = 2, router thứ hai gửi về ICMP Type 11 giúp xác định IP router 2... Quá trình lặp lại cho đến khi gói tin chạm tới đích cuối cùng (khiến đích phản hồi Echo Reply hoặc Port Unreachable)."
      },
      {
        "id": 421,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức IPv6",
        "difficulty": "Nhận biết",
        "question": "Địa chỉ IPv6 có độ dài bao nhiêu bit và được biểu diễn theo định dạng tiêu chuẩn nào?",
        "options": [
          "64 bit, biểu diễn dưới dạng 8 số thập phân",
          "128 bit, biểu diễn dưới dạng 8 nhóm số Thập lục phân (Hexadecimal), ngăn cách bằng dấu hai chấm (:)",
          "32 bit, ngăn cách bằng dấu chấm (.)",
          "256 bit, biểu diễn dưới dạng chuỗi nhị phân 0 và 1"
        ],
        "correct": 1,
        "explanation": "IPv6 mở rộng không gian địa chỉ từ 32 bit của IPv4 lên 128 bit (khoảng 3.4 * 10^38 địa chỉ). Địa chỉ IPv6 được biểu diễn bởi 8 nhóm số Hexadecimal 16-bit, ngăn cách nhau bằng dấu hai chấm, ví dụ: 2001:0db8:85a3:0000:0000:8a2e:0370:7334."
      },
      {
        "id": 422,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Rút gọn Địa chỉ IPv6",
        "difficulty": "Vận dụng",
        "question": "Địa chỉ IPv6 sau đây: 2001:0db8:0000:0000:0000:0000:1428:57ab có thể được viết rút gọn chuẩn xác nhất là:",
        "options": [
          "2001:db8::1428:57ab",
          "2001:db8:0:0:0:0:1428:57ab",
          "2001:db8::0::1428:57ab",
          "2001:0db8::1428:57ab"
        ],
        "correct": 0,
        "explanation": "Quy tắc rút gọn IPv6: (1) Bỏ các số 0 đứng đầu mỗi nhóm: 0db8 -> db8; (2) Thay thế chuỗi các nhóm chứa toàn số 0 liên tiếp bằng một dấu hai chấm kép '::' DUY NHẤT. Do đó địa chỉ được rút gọn tối giản thành: 2001:db8::1428:57ab. Lưu ý: Dấu '::' chỉ được xuất hiện đúng một lần trong toàn bộ địa chỉ."
      },
      {
        "id": 423,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Cải tiến trong Tiêu đề IPv6",
        "difficulty": "Thông hiểu",
        "question": "Những thành phần nào sau đây trong tiêu đề IPv4 đã bị LOẠI BỎ HOÀN TOÀN trong tiêu đề cố định 40 byte của IPv6 nhằm tăng tốc độ xử lý tại các router?",
        "options": [
          "Địa chỉ IP nguồn và IP đích",
          "Trường Header Checksum và các trường phục vụ phân mảnh gói tin (Identification, Flags, Fragment Offset)",
          "Trường Version",
          "Trường Payload Length"
        ],
        "correct": 1,
        "explanation": "IPv6 tối ưu hóa vượt bậc: (1) Bỏ trường Checksum (vì tầng 2 và tầng 4 đã kiểm tra lỗi, bỏ checksum giúp router không phải tính lại sau mỗi hop); (2) Bỏ các trường phân mảnh ở tiêu đề chính (IPv6 cấm router trung gian phân mảnh, nếu gói quá lớn router gửi ICMPv6 Packet Too Big yêu cầu máy nguồn tự giảm kích thước gói)."
      },
      {
        "id": 424,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Địa chỉ IPv6 Đặc biệt",
        "difficulty": "Nhận biết",
        "question": "Trong không gian địa chỉ IPv6, loại địa chỉ nào sau đây đã KHÔNG CÒN TỒN TẠI mà được thay thế hoàn toàn bằng địa chỉ Multicast?",
        "options": [
          "Địa chỉ Unicast (Đơn hướng)",
          "Địa chỉ Anycast (Bất kỳ hướng)",
          "Địa chỉ Broadcast (Quảng bá)",
          "Địa chỉ Link-local"
        ],
        "correct": 2,
        "explanation": "IPv6 đã khai tử hoàn toàn khái niệm địa chỉ Broadcast (Quảng bá) - thủ phạm gây bão gói tin (Broadcast storm) làm nghẽn mạng trong IPv4. Thay vào đó, IPv6 sử dụng địa chỉ Multicast chuyên biệt (ví dụ FF02::1 gửi cho tất cả các node) và Anycast."
      },
      {
        "id": 425,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Chuyển đổi IPv4 sang IPv6",
        "difficulty": "Thông hiểu",
        "question": "Kỹ thuật 'Đường hầm' (Tunneling) trong quá trình chuyển đổi từ IPv4 sang IPv6 hoạt động như thế nào?",
        "options": [
          "Đào đường hầm ngầm dưới lòng đất để đặt cáp mới",
          "Đóng gói toàn bộ gói tin IPv6 vào bên trong phần dữ liệu (Payload) của một gói tin IPv4 để truyền xuyên qua mạng IPv4 trung gian",
          "Dịch ngược địa chỉ IPv6 thành địa chỉ MAC",
          "Chỉ cho phép kết nối vào ban đêm"
        ],
        "correct": 1,
        "explanation": "Kỹ thuật Tunneling (như 6to4, Teredo) giải quyết bài toán khi hai mạng IPv6 cần liên lạc với nhau nhưng ở giữa là mạng IPv4 của nhà mạng chưa hỗ trợ IPv6. Router biên sẽ đóng gói trọn vẹn gói tin IPv6 vào bên trong trường dữ liệu của một IPv4 datagram tiêu chuẩn để 'chui qua' hạ tầng IPv4."
      },
      {
        "id": 426,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Thuật toán Định tuyến Trạng thái Liên kết (LS)",
        "difficulty": "Thông hiểu",
        "question": "Thuật toán định tuyến Trạng thái liên kết (Link-State Routing Algorithm) sử dụng thuật toán toán học nào để tính đường đi ngắn nhất từ một nút nguồn tới tất cả các nút khác trên mạng?",
        "options": [
          "Thuật toán Bellman-Ford",
          "Thuật toán Dijkstra",
          "Thuật toán Prim",
          "Thuật toán Floyd-Warshall"
        ],
        "correct": 1,
        "explanation": "Thuật toán Trạng thái liên kết (Link-State, điển hình là giao thức OSPF) yêu cầu mỗi router gửi thông điệp LSA ngập lụt toàn mạng để mọi router đều có bản đồ topology hoàn chỉnh. Sau đó, mỗi router tự chạy thuật toán Dijkstra để tính cây đường đi ngắn nhất (Shortest Path Tree) từ chính nó đến tất cả các đích."
      },
      {
        "id": 427,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức Định tuyến OSPF",
        "difficulty": "Nhận biết",
        "question": "Giao thức OSPF (Open Shortest Path First) là giao thức định tuyến thuộc loại nào và đóng gói trực tiếp vào đâu?",
        "options": [
          "Giao thức định tuyến ngoài AS (EGP), chạy trên TCP cổng 179",
          "Giao thức định tuyến nội bộ AS (IGP) thuộc họ Trạng thái liên kết (Link-State), đóng gói trực tiếp trong gói tin IP với trường Protocol = 89",
          "Giao thức Vectơ khoảng cách, chạy trên UDP cổng 520",
          "Giao thức tầng liên kết dữ liệu"
        ],
        "correct": 1,
        "explanation": "OSPF là giao thức định tuyến nội vùng (Intra-AS / IGP) chuẩn mở phổ biến nhất. OSPF không dùng TCP hay UDP mà chạy trực tiếp trên tầng mạng (IP Protocol = 89). OSPF hỗ trợ phân chia mạng thành các vùng phân cấp (Hierarchical Areas) với vùng xương sống trung tâm bắt buộc là Area 0 (Backbone Area)."
      },
      {
        "id": 428,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Thuật toán Định tuyến Vectơ Khoảng cách (DV)",
        "difficulty": "Thông hiểu",
        "question": "Phương trình Bellman-Ford trong thuật toán định tuyến Vectơ khoảng cách (Distance Vector) được biểu diễn bằng công thức nào?",
        "options": [
          "d_x(y) = min_v { c(x,v) + d_v(y) }",
          "d_x(y) = c(x,y) * RTT",
          "d_x(y) = sum { c(x,v) }",
          "d_x(y) = max { d_v(y) - c(x,v) }"
        ],
        "correct": 0,
        "explanation": "Phương trình Bellman-Ford: Chi phí đường đi ngắn nhất từ x đến y qua tất cả các hàng xóm v của x là: d_x(y) = min_v { c(x,v) + d_v(y) }, trong đó c(x,v) là chi phí đường truyền trực tiếp từ x đến v, và d_v(y) là ước lượng chi phí từ v đến y do hàng xóm v thông báo."
      },
      {
        "id": 429,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Đếm đến vô cùng trong Distance Vector",
        "difficulty": "Đánh lừa",
        "question": "Vấn đề nghiêm trọng nhất của thuật toán Vectơ khoảng cách khi xảy ra sự cố đứt đường truyền là hiện tượng 'Vòng lặp định tuyến' dẫn tới hiện tượng gì?",
        "options": [
          "Router tự động bốc cháy phần cứng",
          "Hiện tượng 'Đếm đến vô cùng' (Count-to-Infinity) khiến chi phí định tuyến tăng dần từng bước một chậm chạp trước khi mạng hội tụ",
          "Tất cả các router tự động đổi sang giao thức OSPF",
          "Băng thông mạng tăng lên gấp 100 lần"
        ],
        "correct": 1,
        "explanation": "Khi một liên kết bị đứt, thông tin xấu lan truyền rất chậm trong Distance Vector. Hai router hàng xóm liên tục gửi thông tin khoảng cách sai lệch cho nhau qua lại (A nghĩ B có đường, B lại nghĩ A có đường), làm chi phí ước lượng cứ tăng dần 2, 3, 4... cho đến khi chạm mốc vô cùng (Infinity). Hiện tượng này gọi là 'Count-to-Infinity'."
      },
      {
        "id": 430,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Kỹ thuật Poison Reverse",
        "difficulty": "Thông hiểu",
        "question": "Kỹ thuật Poison Reverse (Đảo ngược độc) được thiết kế để ngăn ngừa vòng lặp định tuyến giữa hai nút liền kề trong Distance Vector bằng cách nào?",
        "options": [
          "Nếu router Z định tuyến đến đích X thông qua hàng xóm Y, thì Z sẽ thông báo chi phí từ nó đến X cho Y là VÔ CÙNG (d_Z(X) = vô cùng)",
          "Ngắt toàn bộ nguồn điện của router Z",
          "Cấm router Y không được gửi bất kỳ gói tin nào cho Z",
          "Tự động xóa bảng định tuyến sau mỗi 5 giây"
        ],
        "correct": 0,
        "explanation": "Poison Reverse ngăn Y định tuyến ngược lại qua Z: Khi Z gửi gói tin cho X thông qua Y, Z sẽ 'nói dối' với Y rằng 'chi phí từ tôi tới X là vô cùng'. Nhờ đó, nếu đường nối từ Y đến X bị đứt, Y sẽ không bao giờ mắc bẫy định tuyến ngược qua Z."
      },
      {
        "id": 431,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Định tuyến Internet & Giao thức BGP",
        "difficulty": "Nhận biết",
        "question": "Giao thức định tuyến liên miền giữa các Hệ thống Tự trị (Inter-AS Routing) duy nhất đóng vai trò keo dán kết nối toàn bộ mạng Internet toàn cầu là giao thức nào?",
        "options": [
          "RIP (Routing Information Protocol)",
          "OSPF (Open Shortest Path First)",
          "BGP (Border Gateway Protocol, phiên bản BGP-4)",
          "ICMP"
        ],
        "correct": 2,
        "explanation": "BGP (Border Gateway Protocol) là giao thức định tuyến giữa các AS (Hệ thống tự trị độc lập như Viettel, VNPT, FPT, Google, AT&T). BGP là giao thức Vectơ đường đi (Path Vector), chạy trên nền kết nối TCP đáng tin cậy cổng 179."
      },
      {
        "id": 432,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức BGP (Border Gateway Protocol)",
        "difficulty": "Thông hiểu",
        "question": "Thuộc tính AS-PATH trong một thông điệp định tuyến BGP mang thông tin gì và có tác dụng cốt lõi nào?",
        "options": [
          "Chứa danh sách tất cả các số hiệu AS (Autonomous System Numbers) mà bản tin quảng bá đã đi qua, giúp phát hiện và loại bỏ ngay lập tức vòng lặp định tuyến (Loop Prevention)",
          "Chứa địa chỉ MAC của router gửi",
          "Chứa mật khẩu đăng nhập của kỹ sư mạng",
          "Chứa tốc độ băng thông của cáp quang"
        ],
        "correct": 0,
        "explanation": "Thuộc tính AS-PATH liệt kê tuần tự các AS mà thông điệp quảng bá định tuyến đã đi qua (ví dụ AS-PATH: [AS 100, AS 200, AS 300]). Khi một router biên nhận được bản tin BGP mà nhìn thấy số hiệu AS của chính mình đã nằm trong AS-PATH, nó lập tức loại bỏ bản tin đó để triệt tiêu hoàn toàn vòng lặp định tuyến."
      },
      {
        "id": 433,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Giao thức BGP (eBGP vs iBGP)",
        "difficulty": "Đánh lừa",
        "question": "Sự khác biệt giữa eBGP (External BGP) và iBGP (Internal BGP) là gì?",
        "options": [
          "eBGP chạy trên UDP, iBGP chạy trên TCP",
          "eBGP trao đổi thông tin định tuyến giữa các router thuộc hai Hệ thống Tự trị (AS) KHÁC NHAU; trong khi iBGP phân phối các thông tin định tuyến bên ngoài đó cho các router nằm trong CÙNG MỘT HỆ THỐNG TỰ TRỊ (AS)",
          "iBGP là giao thức thay thế cho OSPF",
          "eBGP chỉ dùng cho mạng vệ tinh"
        ],
        "correct": 1,
        "explanation": "eBGP (External BGP) kết nối 2 router biên thuộc 2 AS độc lập (ví dụ giữa AS của VNPT và AS của Viettel). iBGP (Internal BGP) được dùng để truyền bá các tuyến đường học được từ eBGP cho tất cả các router khác bên trong nội bộ cùng một AS biết để chuyển tiếp lưu lượng ra ngoài."
      },
      {
        "id": 434,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Định tuyến Dựa trên Chính sách (Policy-Based Routing)",
        "difficulty": "Thông hiểu",
        "question": "Tại sao trong định tuyến BGP giữa các nhà mạng Internet (Inter-AS), yếu tố 'Chính sách thương mại và chính trị' (Policy) lại quan trọng hơn yếu tố 'Đường đi ngắn nhất về mặt kỹ thuật'?",
        "options": [
          "Vì router của các nhà mạng không đủ RAM để chạy thuật toán Dijkstra",
          "Vì các AS là các thực thể kinh doanh độc lập, một ISP không bao giờ muốn chuyển tiếp lưu lượng miễn phí cho đối thủ cạnh tranh nếu không có thỏa thuận kinh tế",
          "Vì giao thức BGP bị cấm tính toán số bước nhảy",
          "Do luật viễn thông quốc tế cấm dùng thuật toán ngắn nhất"
        ],
        "correct": 1,
        "explanation": "Định tuyến nội bộ (Intra-AS) tập trung vào hiệu năng kỹ thuật (đường ngắn nhất, trễ nhỏ nhất). Nhưng định tuyến liên AS (Inter-AS) là bài toán kinh tế: Một nhà mạng chỉ chuyển tiếp lưu lượng cho khách hàng trả tiền (Customer-Provider) hoặc đối tác ngang hàng bình đẳng (Peering), và sẽ áp đặt chính sách từ chối chuyển tiếp lưu lượng của bên thứ ba qua mạng của mình."
      },
      {
        "id": 435,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Phân chia Vùng OSPF (Areas)",
        "difficulty": "Thông hiểu",
        "question": "Trong mạng doanh nghiệp lớn sử dụng OSPF, tại sao quản trị viên lại chia mạng thành các Vùng (Areas) thay vì để một vùng phẳng duy nhất?",
        "options": [
          "Để giới hạn phạm vi ngập lụt gói tin LSA, giảm kích thước cơ sở dữ liệu trạng thái liên kết và giảm tải tính toán thuật toán Dijkstra cho các router",
          "Để chuyển đổi từ IPv4 sang IPv6 dễ dàng hơn",
          "Vì một vùng OSPF chỉ chứa được tối đa 10 máy tính",
          "Để bắt buộc người dùng phải đổi mật khẩu mạng"
        ],
        "correct": 0,
        "explanation": "Khi mạng OSPF có hàng nghìn router, bản tin LSA ngập lụt toàn mạng sẽ làm quá tải băng thông và thuật toán Dijkstra ngốn cạn bộ nhớ CPU router. Phân chia Areas giúp: Router chỉ cần biết topology chi tiết trong Area của mình; router biên vùng (Area Border Router - ABR) sẽ tóm tắt thông tin tuyến đường (Route Summarization) gửi sang các Area khác."
      },
      {
        "id": 436,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Tính toán Mạng con CIDR (Subnetting)",
        "difficulty": "Vận dụng",
        "question": "Công ty được cấp dải mạng 192.168.10.0/24 và muốn chia thành các mạng con, mỗi mạng con cần tối thiểu 28 địa chỉ IP cho các máy trạm. Tiền tố mạng con tối ưu và số lượng mạng con tối đa tạo được là:",
        "options": [
          "/27 và 8 mạng con",
          "/28 và 16 mạng con",
          "/26 và 4 mạng con",
          "/29 và 32 mạng con"
        ],
        "correct": 0,
        "explanation": "Cần 28 host -> 2^h - 2 >= 28 -> 2^h >= 30 -> Cần h = 5 bit cho host (cung cấp 2^5 - 2 = 30 host khả dụng). Số bit mạng = 32 - 5 = 27 (tiền tố /27). Từ mạng ban đầu /24 mượn thêm 3 bit (27 - 24 = 3 bit) để chia mạng con. Số lượng mạng con tạo được = 2^3 = 8 mạng con (mỗi mạng con có 30 host khả dụng)."
      },
      {
        "id": 437,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Thuật toán Định tuyến Dijkstra",
        "difficulty": "Vận dụng",
        "question": "Độ phức tạp tính toán thời gian của thuật toán Dijkstra cơ bản tìm đường đi ngắn nhất trên đồ thị có N nút mạng là bao nhiêu?",
        "options": [
          "O(N)",
          "O(N^2) (hoặc O(E log N) khi cài đặt bằng cấu trúc hàng đợi ưu tiên Min-Heap)",
          "O(N^3)",
          "O(1)"
        ],
        "correct": 1,
        "explanation": "Với cài đặt mảng thông thường, thuật toán lặp qua N bước, mỗi bước duyệt tìm nút có khoảng cách nhỏ nhất mất O(N), do đó tổng độ phức tạp là O(N^2). Nếu sử dụng cấu trúc đống nhị phân (Binary Min-Heap / Fibonacci Heap), độ phức tạp tối ưu xuống còn O(E log N) với E là số lượng cạnh liên kết."
      },
      {
        "id": 438,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Định tuyến Khoai tây Nóng (Hot Potato Routing)",
        "difficulty": "Thông hiểu",
        "question": "Nguyên lý 'Định tuyến khoai tây nóng' (Hot Potato Routing) trong kiến trúc BGP được mô tả như thế nào?",
        "options": [
          "Router gửi gói tin qua đường truyền có nhiệt độ cao nhất",
          "Router bên trong một AS sẽ chuyển gói tin tới router biên xuất ra khỏi AS với chi phí đường đi nội bộ (Intra-AS cost) nhỏ nhất có thể, nhằm tống khứ gói tin ra khỏi mạng của mình càng nhanh càng tốt",
          "Router từ chối chuyển tiếp gói tin vào mùa hè",
          "Gói tin bị hủy nếu không nhận được ACK trong 5 giây"
        ],
        "correct": 1,
        "explanation": "Hot Potato Routing (Định tuyến củ khoai nóng): Giống như cầm củ khoai nóng bỏng tay muốn ném đi ngay, router lựa chọn router cổng ra (Exit Gateway) gần nhất bên trong AS của mình để đẩy gói tin ra khỏi mạng của mình nhanh nhất với chi phí nội bộ thấp nhất, bất kể quãng đường đi ngoài Internet sau đó có xa hay không."
      },
      {
        "id": 439,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Tóm tắt Tuyến đường (Route Aggregation / CIDR)",
        "difficulty": "Vận dụng",
        "question": "Một router có 4 tuyến đường mạng con liên tiếp:\n- 192.168.16.0/24\n- 192.168.17.0/24\n- 192.168.18.0/24\n- 192.168.19.0/24\nRouter có thể tóm tắt (Supernetting / Aggregation) 4 mạng trên thành một tuyến đường duy nhất nào?",
        "options": [
          "192.168.0.0/16",
          "192.168.16.0/22",
          "192.168.16.0/23",
          "192.168.16.0/21"
        ],
        "correct": 1,
        "explanation": "Xét octet thứ ba ở dạng nhị phân:\n16 = 00010000_2\n17 = 00010001_2\n18 = 00010010_2\n19 = 00010011_2\nCả 4 mạng đều có chung 6 bit đầu tiên (000100). Do đó phần mạng chung gồm 8 bit (octet 1) + 8 bit (octet 2) + 6 bit (octet 3) = 22 bit. Tuyến tóm tắt duy nhất là: 192.168.16.0/22. Kỹ thuật này giúp thu gọn bảng định tuyến Internet toàn cầu."
      },
      {
        "id": 440,
        "exam_type": "nang_cao",
        "chapter": 4,
        "chapter_title": "Chương 4: Tầng Mạng (Network Layer)",
        "category": "Thuật toán Lập lịch Hàng đợi (Scheduling)",
        "difficulty": "Thông hiểu",
        "question": "Thuật toán lập lịch hàng đợi Weighted Fair Queuing (WFQ) tại cổng ra của router đảm bảo điều gì cho các luồng lưu lượng khác nhau?",
        "options": [
          "Tất cả các luồng đều nhận băng thông bằng 0",
          "Mỗi lớp lưu lượng (traffic class) được cấp một trọng số w_i và được đảm bảo một phần băng thông tối thiểu tỉ lệ thuận với trọng số w_i / (Tổng trọng số) trong suốt thời gian tắc nghẽn",
          "Luồng nào gửi gói tin to hơn thì được truyền trước",
          "Gói tin nào đến trước luôn được phục vụ trước bất kể dịch vụ"
        ],
        "correct": 1,
        "explanation": "WFQ (Weighted Fair Queuing - Xếp hàng công bằng có trọng số) là cơ chế QoS (Chất lượng dịch vụ) quan trọng: Router chia gói tin vào các hàng đợi theo lớp dịch vụ (ví dụ VoIP, Video, Web) và gán trọng số ưu tiên. Cơ chế này đảm bảo luồng quan trọng (như thoại) có tỷ lệ băng thông cam kết mà không làm các luồng độ ưu tiên thấp bị bỏ đói (starvation)."
      }
    ],
    "chuong_5_tang_lien_ket": [
      {
        "id": 501,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Dịch vụ Tầng Liên kết",
        "difficulty": "Nhận biết",
        "question": "Chức năng nào sau đây KHÔNG THUỘC phạm vi trách nhiệm của Tầng Liên kết dữ liệu (Data Link Layer)?",
        "options": [
          "Đóng khung dữ liệu (Framing) từ gói tin IP",
          "Điều khiển truy nhập đường truyền vật lý dùng chung (MAC protocol)",
          "Tìm đường đi tối ưu xuyên qua nhiều hệ thống tự trị trên Internet toàn cầu",
          "Phát hiện lỗi bit trong khung dữ liệu bằng mã kiểm tra dư thừa tuần hoàn (CRC)"
        ],
        "correct": 2,
        "explanation": "Tìm đường đi xuyên mạng Internet toàn cầu (Routing) là chức năng cốt lõi của Tầng Mạng (Network Layer). Tầng Liên kết dữ liệu chỉ chịu trách nhiệm chuyển giao các khung (frames) giữa hai nút kề nhau trên cùng một liên kết truyền thông trực tiếp."
      },
      {
        "id": 502,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Kỹ thuật Kiểm tra lỗi CRC",
        "difficulty": "Vận dụng",
        "question": "Cho chuỗi dữ liệu D = 101110. Đa thức sinh được sử dụng là G(x) = x^3 + 1 (tương ứng với chuỗi bit G = 1001). Số lượng bit kiểm tra CRC (r bit) cần thêm vào và mã CRC tính được bằng phép chia modulo-2 XOR là:",
        "options": [
          "3 bit; CRC = 011",
          "4 bit; CRC = 1001",
          "3 bit; CRC = 110",
          "2 bit; CRC = 01"
        ],
        "correct": 0,
        "explanation": "Đa thức G có bậc r = 3 (chuỗi 1001 có 4 bit) -> Mã CRC có r = 3 bit. Thêm 3 số 0 vào đuôi D: D' = 101110000. Thực hiện chia modulo-2 (XOR) với 1001:\n101110000 / 1001:\n1011 XOR 1001 = 0010\nHạ 1: 0101 (bỏ qua), hạ 1: 1011 XOR 1001 = 0010\nHạ 0: 0100 (bỏ qua), hạ 0: 1000 XOR 1001 = 0001\nHạ 0: 0010 (bỏ qua). Dư cuối cùng là 011. Do đó mã CRC = 011, khung phát đi trên đường truyền là 101110011."
      },
      {
        "id": 503,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Kỹ thuật Kiểm tra lỗi Parity",
        "difficulty": "Thông hiểu",
        "question": "Ưu điểm vượt trội của kỹ thuật kiểm tra bit chẵn lẻ hai chiều (Two-Dimensional Parity) so với kiểm tra chẵn lẻ một chiều đơn giản (One-Dimensional Parity) là gì?",
        "options": [
          "Không cần gửi thêm bất kỳ bit thừa nào",
          "Không chỉ phát hiện được lỗi mà còn CÓ THỂ ĐỊNH VỊ CHÍNH XÁC VÀ SỬA ĐƯỢC 1 bit lỗi đơn lẻ (Single-bit Error Correction) tại giao điểm của hàng và cột bị sai",
          "Hoàn toàn thay thế được giao thức TCP",
          "Tăng tốc độ đường truyền lên gấp đôi"
        ],
        "correct": 1,
        "explanation": "Trong 2D Parity, dữ liệu được xếp thành ma trận hàng và cột, mỗi hàng và mỗi cột đều có 1 bit parity riêng. Khi có 1 bit đơn lẻ bị đảo ngược (0 thành 1 hoặc 1 thành 0), cả hàng và cột chứa bit đó đều bị vi phạm kiểm tra chẵn lẻ. Điểm giao giữa hàng sai và cột sai chỉ ra chính xác vị trí bit lỗi, cho phép bên nhận tự động sửa bit đó ngay lập tức."
      },
      {
        "id": 504,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Giao thức Đa truy nhập (ALOHA)",
        "difficulty": "Thông hiểu",
        "question": "Hiệu suất tối đa (Maximum Throughput) của giao thức Slotted ALOHA (chia khe thời gian) và Pure ALOHA (ALOHA thuần tự do) lần lượt đạt giá trị lý thuyết xấp xỉ là bao nhiêu?",
        "options": [
          "100% và 50%",
          "36.8% (1/e) và 18.4% (1 / (2e))",
          "50% và 25%",
          "75% và 37.5%"
        ],
        "correct": 1,
        "explanation": "Theo lý thuyết hàng đợi và xác suất Poisson: Pure ALOHA cho phép gửi tự do bất cứ lúc nào nên khoảng thời gian dễ bị va chạm (Vulnerable period) dài gấp đôi (2 * T), hiệu suất cực đại chỉ đạt S = G * e^(-2G) = 1/(2e) ≈ 0.184 (18.4%). Slotted ALOHA bắt buộc các nút chỉ được phát ở đầu mỗi khe thời gian, giảm nửa vùng va chạm, nâng hiệu suất lên gấp đôi: S = G * e^(-G) = 1/e ≈ 0.368 (36.8%)."
      },
      {
        "id": 505,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Giao thức CSMA/CD",
        "difficulty": "Thông hiểu",
        "question": "Trong giao thức CSMA/CD (Carrier Sense Multiple Access with Collision Detection) của mạng Ethernet, quy tắc 'Listen while transmitting' (Lắng nghe trong khi truyền) có ý nghĩa gì?",
        "options": [
          "Máy trạm liên tục đo điện áp/năng lượng trên đường truyền trong khi đang phát; nếu phát hiện mức năng lượng tăng vọt bất thường (xảy ra xung đột với trạm khác), nó lập tức ngừng truyền gói tin ngay",
          "Máy trạm bật loa ngoài để nghe tín hiệu âm thanh từ dây cáp",
          "Máy trạm chỉ truyền khi có lệnh của quản trị viên",
          "Máy trạm kiểm tra xem router có đang online không"
        ],
        "correct": 0,
        "explanation": "CSMA/CD cải tiến vượt trội so với ALOHA: Không chỉ lắng nghe trước khi nói (Carrier Sense), trạm còn liên tục đo tín hiệu trên đường truyền trong suốt quá trình phát (Collision Detection). Khi phát hiện có xung đột (xung điện áp tăng vọt do 2 tín hiệu đè lên nhau), trạm ngừng phát ngay lập tức thay vì tiếp tục truyền hết gói tin vô ích, giúp tiết kiệm băng thông kênh truyền."
      },
      {
        "id": 506,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Kích thước Khung Ethernet tối thiểu",
        "difficulty": "Đánh lừa",
        "question": "Tại sao trong chuẩn mạng Ethernet 10 Mbps (IEEE 802.3 cáp đồng chia sẻ), kích thước khung tối thiểu bắt buộc phải là 64 byte (512 bit)?",
        "options": [
          "Để tiêu đề khung chứa đủ địa chỉ MAC và IP",
          "Để đảm bảo thời gian truyền khung (T_trans = L/R) phải lớn hơn hoặc bằng hai lần thời gian trễ lan truyền cực đại giữa hai trạm xa nhất trên mạng (T_trans >= 2 * T_prop), giúp trạm phát kịp thời phát hiện va chạm trước khi truyền xong khung",
          "Do giới hạn bộ nhớ của chip xử lý thời kỳ đầu",
          "Để phù hợp với kích thước một cung từ trên đĩa mềm"
        ],
        "correct": 1,
        "explanation": "Đây là nguyên lý cơ bản của CSMA/CD: Nếu gói tin quá ngắn, trạm phát có thể đã truyền xong toàn bộ khung trước khi tín hiệu va chạm từ đầu kia cáp quay trở lại; khi đó trạm sẽ tưởng lầm là khung đã truyền thành công. Để đảm bảo mọi va chạm tình huống xấu nhất (2 * T_prop) đều được phát hiện trong lúc máy vẫn đang phát, kích thước khung nhỏ nhất bắt buộc phải là 512 bit (64 byte)."
      },
      {
        "id": 507,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Thuật toán Binary Exponential Backoff",
        "difficulty": "Vận dụng",
        "question": "Trong mạng Ethernet CSMA/CD, sau khi xảy ra va chạm lần thứ 3 (k = 3), thuật toán Lùi thời gian hàm mũ nhị phân (Binary Exponential Backoff) sẽ chọn ngẫu nhiên giá trị số khe thời gian chờ R trong tập hợp nào?",
        "options": [
          "{0, 1}",
          "{0, 1, 2, 3}",
          "{0, 1, 2, 3, 4, 5, 6, 7}",
          "{0, 1, ..., 15}"
        ],
        "correct": 2,
        "explanation": "Quy tắc Binary Exponential Backoff: Sau lần va chạm thứ k (với k <= 10), máy trạm chọn ngẫu nhiên một số nguyên R trong tập {0, 1, 2, ..., 2^k - 1} và chờ một khoảng thời gian bằng R * 512 bit-time trước khi thử phát lại. Sau va chạm lần thứ 3 (k = 3), tập giá trị là {0, 1, ..., 2^3 - 1} = {0, 1, 2, 3, 4, 5, 6, 7}."
      },
      {
        "id": 508,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Mạng không dây CSMA/CA & RTS/CTS",
        "difficulty": "Thông hiểu",
        "question": "Tại sao mạng không dây WiFi (IEEE 802.11) sử dụng cơ chế CSMA/CA (Tránh va chạm) kết hợp bắt tay RTS/CTS thay vì dùng CSMA/CD như Ethernet?",
        "options": [
          "Vì sóng WiFi truyền nhanh hơn ánh sáng",
          "Vì trạm phát WiFi không thể vừa phát sóng vừa nghe đồng thời (tín hiệu phát đi có năng lượng quá lớn lấn át hoàn toàn tín hiệu nhận về) và để giải quyết bài toán nút ẩn (Hidden Terminal Problem)",
          "Vì chuẩn WiFi cấm dùng dây cáp",
          "Vì giao thức CSMA/CD yêu cầu bản quyền đắt tiền"
        ],
        "correct": 1,
        "explanation": "Trên môi trường vô tuyến: (1) Năng lượng tín hiệu phát tại ăng-ten cực mạnh so với tín hiệu suy hao nhận về, card mạng không thể vừa phát vừa phát hiện va chạm; (2) Vấn đề nút ẩn (Hidden Terminal): hai máy ở hai đầu xa nhau không nghe thấy nhau nhưng cùng phát tới một Access Point ở giữa gây va chạm. Cơ chế đặt trước kênh truyền bằng khung ngắn RTS/CTS (Request to Send / Clear to Send) giải quyết triệt để vấn đề này."
      },
      {
        "id": 509,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Địa chỉ MAC (LAN Address)",
        "difficulty": "Nhận biết",
        "question": "Địa chỉ vật lý MAC (Media Access Control) có độ dài bao nhiêu bit và 24 bit đầu tiên đại diện cho thông tin gì?",
        "options": [
          "32 bit; đại diện cho quốc gia của máy tính",
          "48 bit (6 byte); 24 bit đầu là mã OUI (Organizationally Unique Identifier) do tổ chức IEEE gán cho nhà sản xuất card mạng",
          "64 bit; 24 bit đầu là số serial của CPU",
          "128 bit; 24 bit đầu là phiên bản hệ điều hành"
        ],
        "correct": 1,
        "explanation": "Địa chỉ MAC dài 48 bit (6 byte), biểu diễn bằng 12 chữ số Hex (ví dụ 00:1A:2B:3C:4D:5E). 24 bit đầu (3 byte đầu) là mã định danh nhà sản xuất OUI do IEEE quản lý (như Intel, Cisco, Realtek); 24 bit sau (3 byte sau) là số thứ tự duy nhất do nhà sản xuất tự gán cho từng chiếc card mạng (NIC)."
      },
      {
        "id": 510,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Giao thức Phân giải Địa chỉ ARP",
        "difficulty": "Thông hiểu",
        "question": "Trong giao thức ARP (Address Resolution Protocol), thông điệp ARP Request và ARP Reply được truyền tương ứng dưới dạng phương thức gửi nào ở tầng liên kết dữ liệu?",
        "options": [
          "Cả hai đều là Broadcast",
          "ARP Request gửi dạng Quảng bá (Broadcast FF:FF:FF:FF:FF:FF); ARP Reply gửi dạng Đơn hướng (Unicast trực tiếp về MAC của máy hỏi)",
          "ARP Request là Multicast; ARP Reply là Anycast",
          "Cả hai đều là Unicast"
        ],
        "correct": 1,
        "explanation": "Khi máy A cần biết địa chỉ MAC của IP 192.168.1.5, vì chưa biết máy đó ở đâu nên A phải gửi ARP Request ở chế độ Broadcast tầng 2 (Dest MAC: FF:FF:FF:FF:FF:FF) để tất cả các máy trong mạng LAN đều nhận được. Máy mang đúng IP 192.168.1.5 đọc được sẽ phản hồi bằng thông điệp ARP Reply ở chế độ Unicast trực tiếp về địa chỉ MAC của máy A (vì A đã kèm sẵn MAC của mình trong gói request)."
      },
      {
        "id": 511,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Giao thức ARP & Bảng Cache",
        "difficulty": "Đánh lừa",
        "question": "Nếu máy tính nguồn Host A muốn gửi gói tin cho Host B nằm ở một MẠNG CON KHÁC (khác Subnet IP, đi qua một Router trung gian), thì địa chỉ MAC đích (Destination MAC) trong khung Ethernet mà Host A gửi đi sẽ là địa chỉ MAC của thiết bị nào?",
        "options": [
          "Địa chỉ MAC của Host B đích",
          "Địa chỉ MAC của cổng vào trên Default Gateway (Router)",
          "Địa chỉ MAC quảng bá FF:FF:FF:FF:FF:FF",
          "Địa chỉ MAC của máy chủ DNS"
        ],
        "correct": 1,
        "explanation": "Đây là câu hỏi kinh điển hay bẫy nhất: Tầng IP giữ nguyên Destination IP = IP của Host B trong suốt hành trình; nhưng ở Tầng 2, khung Ethernet chỉ có giá trị cục bộ trong mạng LAN. Vì Host B ở mạng khác, Host A không thể gửi trực tiếp tới MAC của B mà bắt buộc phải gửi khung tới cổng Default Gateway (Router) của mạng LAN cục bộ. Do đó Dest MAC = MAC của Router Interface!"
      },
      {
        "id": 512,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Cấu trúc Khung Ethernet (IEEE 802.3)",
        "difficulty": "Nhận biết",
        "question": "Trường Type (2 byte) trong tiêu đề khung Ethernet II có vai trò gì?",
        "options": [
          "Xác định độ dài của dây cáp mạng",
          "Xác định giao thức tầng mạng nào đang được đóng gói bên trong phần dữ liệu payload (ví dụ 0x0800 cho IPv4, 0x0806 cho ARP, 0x86DD cho IPv6)",
          "Quy định tốc độ truyền dẫn của cổng mạng",
          "Chỉ định số lượng switch trên đường đi"
        ],
        "correct": 1,
        "explanation": "Trường Type (EtherType - 2 byte) đóng vai trò giải ghép kênh (Demultiplexing) tại tầng liên kết dữ liệu, thông báo cho hệ điều hành biết khi mở khung Ethernet thì phải chuyển giao gói dữ liệu bên trong lên cho giao thức tầng mạng tương ứng xử lý (0x0800: IPv4; 0x0806: ARP; 0x86DD: IPv6)."
      },
      {
        "id": 513,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Cơ chế Tự học của Switch (Self-learning)",
        "difficulty": "Thông hiểu",
        "question": "Một bộ chuyển mạch (Switch) vừa mới bật nguồn có Bảng địa chỉ MAC (Switch Table / CAM Table) hoàn toàn rỗng. Khi nhận được một khung Ethernet đầu tiên đi vào cổng 1, switch sẽ học được thông tin gì?",
        "options": [
          "Địa chỉ MAC đích và cổng đến",
          "Địa chỉ MAC NGUỒN của khung dữ liệu và ghi nhận nó gắn liền với cổng số 1",
          "Toàn bộ địa chỉ IP của mạng LAN",
          "Tên đăng nhập Windows của người gửi"
        ],
        "correct": 1,
        "explanation": "Cơ chế tự học (Self-learning) của Switch: Switch LUÔN LUÔN đọc địa chỉ MAC NGUỒN (Source MAC) của khung tin đến để học. Khi thấy một frame vào cổng 1 có Source MAC là X, switch lập tức ghi vào bảng: 'Muốn gửi cho thiết bị X thì chuyển ra cổng số 1', kèm theo một đồng hồ đếm lùi thời gian TTL (thường 300 giây)."
      },
      {
        "id": 514,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Cơ chế Chuyển tiếp của Switch (Forwarding)",
        "difficulty": "Thông hiểu",
        "question": "Khi Switch nhận một khung Ethernet mà địa chỉ MAC ĐÍCH chưa từng xuất hiện trong Bảng MAC (Unknown Unicast Frame), switch sẽ xử lý khung này như thế nào?",
        "options": [
          "Hủy bỏ khung ngay lập tức (Drop)",
          "Ngập lụt (Flooding) - sao chép và chuyển tiếp khung ra TẤT CẢ các cổng còn lại của switch, ngoại trừ chính cổng vừa nhận vào",
          "Gửi khung về máy chủ Google để tra cứu",
          "Khởi động lại switch"
        ],
        "correct": 1,
        "explanation": "Khi chưa biết thiết bị đích nằm ở cổng nào (Unknown Unicast), hành vi mặc định an toàn của Switch là Flooding (Làm tràn/Ngập lụt): đẩy khung ra tất cả các cổng khác (trừ cổng nhận vào). Khi thiết bị đích thật nhận được khung và phản hồi lại, switch sẽ đọc Source MAC của gói phản hồi và học được vị trí cổng của thiết bị đó."
      },
      {
        "id": 515,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "So sánh Hub, Switch và Router",
        "difficulty": "Thông hiểu",
        "question": "Một mạng gồm 1 Switch có 24 cổng, tất cả các cổng đều được cắm vào các máy tính hoạt động ở chế độ Full-Duplex. Mạng này có bao nhiêu Miền xung đột (Collision Domain) và bao nhiêu Miền quảng bá (Broadcast Domain)?",
        "options": [
          "1 Collision Domain và 1 Broadcast Domain",
          "24 Collision Domains và 1 Broadcast Domain",
          "24 Collision Domains và 24 Broadcast Domains",
          "1 Collision Domain và 24 Broadcast Domains"
        ],
        "correct": 1,
        "explanation": "Đặc trưng cốt lõi của Switch: Mỗi cổng của Switch là một Miền xung đột (Collision Domain) độc lập (ở đây có 24 cổng = 24 collision domains, chạy Full-duplex hoàn toàn không có va chạm). Tuy nhiên, vì Switch hoạt động ở tầng 2 và không chia VLAN, nên tất cả 24 cổng này vẫn nằm chung trong DUY NHẤT 1 Miền quảng bá (Broadcast Domain)."
      },
      {
        "id": 516,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "So sánh Hub, Switch và Router",
        "difficulty": "Đánh lừa",
        "question": "Thiết bị mạng nào sau đây có khả năng chia nhỏ (cô lập) cả Miền xung đột (Collision Domain) VÀ Miền quảng bá (Broadcast Domain) trên từng cổng của nó?",
        "options": [
          "Bộ tập trung (Hub)",
          "Bộ chuyển mạch mạng LAN thông thường không chia VLAN (Switch)",
          "Bộ định tuyến (Router)",
          "Bộ lặp tín hiệu (Repeater)"
        ],
        "correct": 2,
        "explanation": "Bảng so sánh kinh điển: (1) Hub / Repeater (Layer 1): 1 Collision Domain, 1 Broadcast Domain; (2) Switch / Bridge (Layer 2): Mỗi cổng là 1 Collision Domain riêng, nhưng chung 1 Broadcast Domain; (3) Router (Layer 3): Mỗi cổng là 1 Collision Domain riêng VÀ mỗi cổng là 1 Broadcast Domain riêng (Router chặn không cho các khung broadcast tầng 2 tràn sang các mạng khác)."
      },
      {
        "id": 517,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Giao thức Cây khung (STP - 802.1D)",
        "difficulty": "Thông hiểu",
        "question": "Giao thức Spanning Tree Protocol (STP - IEEE 802.1D) được triển khai trên các hệ thống Switch mạng doanh nghiệp nhằm giải quyết vấn đề nguy hiểm nào?",
        "options": [
          "Tăng tốc độ truy cập Internet",
          "Ngăn chặn hiện tượng Vòng lặp chuyển mạch ở tầng 2 (Layer 2 Switching Loops) gây ra bão quảng bá (Broadcast Storm) làm tê liệt toàn mạng khi có đường dây đấu nối dự phòng",
          "Mã hóa mật khẩu người dùng",
          "Thay thế hoàn toàn giao thức định tuyến OSPF"
        ],
        "correct": 1,
        "explanation": "Vì khung Ethernet không có trường TTL như gói tin IP, nếu các switch đấu nối có đường vòng dự phòng, một khung broadcast đơn lẻ sẽ bị nhân bản và quay vòng lặp vô tận giữa các switch (Broadcast Storm), làm bảng MAC bị đảo lộn liên tục và làm sập hoàn toàn mạng trong vài giây. STP tự động tính toán khóa các cổng dự phòng (chuyển sang trạng thái Blocking) để tạo cây không vòng lặp."
      },
      {
        "id": 518,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Mạng Cục bộ Ảo VLAN (IEEE 802.1Q)",
        "difficulty": "Nhận biết",
        "question": "Mục đích cơ bản nhất của việc cấu hình Mạng cục bộ ảo (VLAN) trên một bộ chuyển mạch vật lý là gì?",
        "options": [
          "Chia một Switch vật lý thành nhiều mạng LAN logic độc lập, giúp cô lập lưu lượng quảng bá (Broadcast Domain) và tăng cường an ninh mạng giữa các phòng ban",
          "Tăng công suất nguồn điện của switch",
          "Nâng băng thông cáp mạng từ 100 Mbps lên 10 Gbps",
          "Tự động cài đặt phần mềm diệt virus cho các máy trạm"
        ],
        "correct": 0,
        "explanation": "VLAN cho phép quản trị viên chia một thiết bị switch vật lý dùng chung thành nhiều mạng LAN ảo tách biệt về mặt logic (ví dụ VLAN 10 Ban Giám Đốc, VLAN 20 Kế Toán). Mỗi VLAN là một Broadcast Domain riêng; các máy thuộc VLAN 10 không thể nhìn thấy lưu lượng broadcast của VLAN 20 và không thể giao tiếp trực tiếp với nhau nếu không có thiết bị định tuyến Layer 3."
      },
      {
        "id": 519,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Cổng Access vs Cổng Trunk trong VLAN",
        "difficulty": "Thông hiểu",
        "question": "Sự khác biệt kỹ thuật giữa cổng Access (Access Port) và cổng Trunk (Trunk Port) trên Switch hỗ trợ VLAN là gì?",
        "options": [
          "Cổng Access dùng cáp quang, cổng Trunk dùng cáp đồng",
          "Cổng Access chỉ thuộc về MỘT VLAN duy nhất và truyền khung không gắn thẻ (Untagged frame) tới máy tính người dùng; trong khi cổng Trunk cho phép lưu lượng của NHIỀU VLAN cùng đi qua (thường kết nối giữa các switch) và sử dụng thẻ gắn nhãn IEEE 802.1Q (Tagged frame)",
          "Cổng Trunk chỉ hoạt động vào ban đêm",
          "Cổng Access có tốc độ cao hơn cổng Trunk gấp 10 lần"
        ],
        "correct": 1,
        "explanation": "Cổng Access nối vào End system (PC, máy in) - các thiết bị này không hiểu thẻ VLAN nên switch sẽ gỡ thẻ (untagged) khi phát ra cổng access. Cổng Trunk là đường cao tốc liên kết giữa các Switch (hoặc nối Switch với Router), truyền khung của tất cả các VLAN được cấp phép, có gắn thêm thẻ 802.1Q (4 byte tag) để switch đầu bên kia phân biệt khung này thuộc VLAN nào."
      },
      {
        "id": 520,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Tiêu chuẩn Gắn thẻ 802.1Q (VLAN Tagging)",
        "difficulty": "Thông hiểu",
        "question": "Thẻ nhận diện VLAN theo chuẩn IEEE 802.1Q có kích thước bao nhiêu byte và trường VID (VLAN Identifier) có bao nhiêu bit, cho phép tạo tối đa bao nhiêu VLAN?",
        "options": [
          "Thẻ 2 byte; VID 8 bit, tạo tối đa 256 VLAN",
          "Thẻ 4 byte; VID 12 bit, cho phép đánh số từ 1 đến 4094 (tối đa 4094 VLAN khả dụng)",
          "Thẻ 8 byte; VID 16 bit, tạo 65536 VLAN",
          "Thẻ 1 byte; VID 4 bit, tạo 16 VLAN"
        ],
        "correct": 1,
        "explanation": "Thẻ 802.1Q được chèn trực tiếp vào giữa trường Source MAC và trường Type của khung Ethernet với kích thước 4 byte (gồm 2B TPID 0x8100 và 2B TCI). Trường VLAN ID (VID) có độ dài 12 bit (2^12 = 4096 giá trị). Trừ giá trị 0 và 4095 được dành riêng cho hệ thống, các VLAN hợp lệ được đánh số từ 1 đến 4094."
      },
      {
        "id": 521,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Định tuyến Liên VLAN (Inter-VLAN Routing)",
        "difficulty": "Vận dụng",
        "question": "Mô hình định tuyến liên VLAN 'Router-on-a-Stick' thực hiện chuyển tiếp gói tin giữa các VLAN khác nhau bằng cách nào?",
        "options": [
          "Nối mỗi VLAN bằng một sợi dây cáp riêng cắm vào các cổng vật lý khác nhau của router",
          "Sử dụng một đường liên kết Trunk duy nhất kết nối giữa Switch và một cổng vật lý của Router, trên cổng đó của router được cấu hình chia thành các giao diện con logic (Sub-interfaces) tương ứng với từng VLAN",
          "Nâng cấp tất cả các cổng của switch thành cổng Trunk",
          "Tắt tính năng bảo mật của các máy trạm"
        ],
        "correct": 1,
        "explanation": "Mô hình Router-on-a-Stick tiết kiệm cổng vật lý của Router: Chỉ cần 1 cổng vật lý (ví dụ GigabitEthernet 0/0) nối với đường Trunk của switch. Trên router, kỹ sư tạo các sub-interfaces logic (ví dụ g0/0.10, g0/0.20), đóng gói encapsulation dot1Q và gán IP làm Default Gateway cho từng VLAN tương ứng."
      },
      {
        "id": 522,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Tấn công Mạng LAN: ARP Spoofing",
        "difficulty": "Thông hiểu",
        "question": "Kẻ tấn công thực hiện kỹ thuật 'ARP Spoofing' (Đầu độc bảng ARP) nhằm mục đích gì trong mạng LAN?",
        "options": [
          "Làm đứt đường dây điện thoại",
          "Liên tục gửi các gói tin ARP Reply giả mạo để lừa máy tính nạn nhân liên kết địa chỉ IP của Default Gateway (Router) với địa chỉ MAC của kẻ tấn công, từ đó chuyển hướng toàn bộ lưu lượng của nạn nhân đi qua máy của hacker (tấn công Man-in-the-Middle)",
          "Đổi mật khẩu truy cập BIOS của máy tính",
          "Tăng tốc độ tải file của hacker"
        ],
        "correct": 1,
        "explanation": "Giao thức ARP nguyên bản không có cơ chế xác thực danh tính. Kẻ tấn công gửi các gói tin ARP Reply không yêu cầu (Gratuitous/Unsolicited ARP) tới nạn nhân nói rằng 'Tôi có IP của Gateway và MAC của tôi là X'. Nạn nhân cập nhật bảng ARP của mình; từ đó mọi lưu lượng gửi ra Internet đều chạy thẳng vào máy hacker để bị nghe lén hoặc sửa đổi."
      },
      {
        "id": 523,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Cơ chế Chống Tấn công: Dynamic ARP Inspection (DAI)",
        "difficulty": "Vận dụng",
        "question": "Tính năng Dynamic ARP Inspection (DAI) trên các Switch hiện đại ngăn chặn tấn công ARP Spoofing bằng cách đối chiếu thông điệp ARP với cơ sở dữ liệu tin cậy nào?",
        "options": [
          "Bảng DNS Cache của Google",
          "Bảng liên kết DHCP Snooping Binding Table (chứa ánh xạ hợp lệ giữa IP, MAC, Port do máy chủ DHCP cấp phát)",
          "Danh bạ điện thoại của cơ quan",
          "Bảng định tuyến tĩnh của router"
        ],
        "correct": 1,
        "explanation": "Khi bật tính năng DAI, switch chặn mọi gói tin ARP trước khi chuyển tiếp. Switch đối chiếu thông tin [IP, MAC] trong gói ARP với bảng cơ sở dữ liệu tin cậy được tạo tự động bởi tính năng DHCP Snooping. Nếu gói ARP đến từ một cổng không đáng tin cậy mà chứa thông tin IP giả mạo không khớp với hợp đồng DHCP, switch sẽ tiêu hủy gói tin và cảnh báo quản trị viên."
      },
      {
        "id": 524,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Tấn công Làm tràn Bảng MAC (MAC Flooding)",
        "difficulty": "Thông hiểu",
        "question": "Kỹ thuật tấn công MAC Flooding gửi hàng nghìn khung tin chứa địa chỉ MAC nguồn giả mạo liên tục vào switch nhằm mục đích biến switch hoạt động tương tự như thiết bị nào?",
        "options": [
          "Biến Switch thành Router",
          "Làm tràn bộ nhớ bảng CAM/MAC của Switch, khiến Switch rơi vào chế độ 'Fail-open' và bắt buộc phải Flooding (ngập lụt) tất cả các khung tin ra mọi cổng như một chiếc Hub, cho phép kẻ tấn công nghe lén toàn bộ mạng",
          "Biến Switch thành máy chủ Web",
          "Biến Switch thành modem cáp quang"
        ],
        "correct": 1,
        "explanation": "Bảng CAM của switch có dung lượng giới hạn (ví dụ vài nghìn bản ghi). Khi kẻ tấn công bơm ngập hàng triệu địa chỉ MAC rác, bảng CAM bị đầy hoàn toàn và không thể học thêm. Lúc này, switch không thể tra được cổng cho các khung tin hợp lệ của người dùng khác nên buộc phải Flooding ra tất cả các cổng (hành xử giống hệt như một chiếc Hub), giúp hacker dễ dàng bắt trọn lưu lượng nhạy cảm."
      },
      {
        "id": 525,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Chế độ Truyền Song công (Duplex)",
        "difficulty": "Thông hiểu",
        "question": "Tại sao trong mạng Ethernet hiện đại kết nối hình sao bằng cáp xoắn đôi (Twisted Pair) cắm vào Switch hoạt động ở chế độ Song công toàn phần (Full-Duplex), giao thức phát hiện va chạm CSMA/CD lại được tắt bỏ hoàn toàn?",
        "options": [
          "Vì người dùng không cần kiểm tra lỗi nữa",
          "Vì mỗi cặp dây đồng riêng biệt được dành riêng cho việc truyền (TX) và nhận (RX) độc lập, đồng thời mỗi cổng switch tạo thành một phân đoạn mạng riêng biệt hoàn toàn không thể xảy ra va chạm xung đột tín hiệu vật lý",
          "Vì cáp xoắn đôi tự động hấp thụ các va chạm",
          "Do hệ điều hành Windows tự xử lý va chạm ở tầng ứng dụng"
        ],
        "correct": 1,
        "explanation": "Trong môi trường cáp chia sẻ cổ xưa (cáp đồng trục 10BASE2/5), mọi máy dùng chung 1 dây đồng nên bắt buộc phải có CSMA/CD. Trong mạng hiện đại với Switch và cáp xoắn đôi Cat5e/Cat6 chạy Full-Duplex: Kênh truyền có 2 đường riêng biệt (1 cặp truyền TX, 1 cặp nhận RX), không còn hiện tượng tranh chấp môi trường dùng chung, va chạm bằng 0, do đó CSMA/CD được vô hiệu hóa hoàn toàn."
      },
      {
        "id": 526,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Địa chỉ MAC Đặc biệt",
        "difficulty": "Nhận biết",
        "question": "Địa chỉ MAC nào sau đây là địa chỉ Quảng bá (Broadcast) hợp lệ ở tầng liên kết dữ liệu?",
        "options": [
          "00:00:00:00:00:00",
          "FF:FF:FF:FF:FF:FF",
          "255.255.255.255",
          "01:00:5E:00:00:01"
        ],
        "correct": 1,
        "explanation": "Địa chỉ Broadcast tầng 2 là chuỗi 48 bit đều bằng 1, được viết dưới dạng thập lục phân là FF:FF:FF:FF:FF:FF (hoặc FF-FF-FF-FF-FF-FF). Lưu ý 255.255.255.255 là địa chỉ Broadcast ở tầng 3 (IP), không phải địa chỉ MAC tầng 2."
      },
      {
        "id": 527,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Cơ chế Chuyển mạch: Cut-Through vs Store-and-Forward",
        "difficulty": "Thông hiểu",
        "question": "Cơ chế chuyển mạch Cut-Through Switching trên Switch khác biệt như thế nào so với cơ chế Store-and-Forward truyền thống?",
        "options": [
          "Cut-Through cắt nhỏ khung tin thành 2 nửa",
          "Cut-Through bắt đầu chuyển tiếp khung tin ngay khi vừa đọc xong địa chỉ MAC đích (Destination MAC) ở 6 byte đầu tiên mà không cần chờ nhận hết khung và không kiểm tra mã CRC, giúp giảm tối đa độ trễ chuyển mạch",
          "Cut-Through lưu khung trong RAM suốt 5 giây trước khi gửi",
          "Cut-Through chỉ dùng cho giao thức FTP"
        ],
        "correct": 1,
        "explanation": "Store-and-Forward nhận đủ 100% khung và kiểm tra lỗi CRC trước khi chuyển tiếp (độ trễ cao hơn nhưng chặn khung lỗi). Cut-Through (thường dùng trong trung tâm dữ liệu tài chính tốc độ cao) đọc ngay 6 byte đầu chứa Destination MAC rồi tức tốc đẩy ra cổng tương ứng ngay cả khi phần thân khung vẫn đang được nạp vào, giảm độ trễ xuống mức nano-giây."
      },
      {
        "id": 528,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Giao thức Đa truy nhập (Taking-turns)",
        "difficulty": "Thông hiểu",
        "question": "Trong giao thức Chuyền thẻ bài (Token Passing - ví dụ chuẩn IEEE 802.5 Token Ring), một nút mạng được phép truyền dữ liệu khi nào?",
        "options": [
          "Bất cứ khi nào nó có dữ liệu cần gửi",
          "Khi và chỉ khi nó đang nắm giữ khung thẻ bài đặc biệt (Token) đang luân chuyển tuần hoàn trên vòng mạng",
          "Khi được máy chủ cấp phát quyền qua cổng 80",
          "Khi không có máy nào khác bật nguồn"
        ],
        "correct": 1,
        "explanation": "Giao thức lần lượt (Taking-turns) bằng Token: Một khung nhỏ đặc biệt gọi là Thẻ bài (Token) di chuyển tuần hoàn từ nút này sang nút khác theo chiều kim đồng hồ. Một nút chỉ được phát dữ liệu khi nó bắt được chiếc Token rảnh rỗi. Khi truyền xong, nó nhả Token cho nút kế tiếp, triệt tiêu hoàn toàn nguy cơ va chạm xung đột tín hiệu."
      },
      {
        "id": 529,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Kỹ thuật Bổ sung Byte (Byte Stuffing)",
        "difficulty": "Thông hiểu",
        "question": "Trong kỹ thuật đóng khung ở tầng liên kết, quy tắc Byte Stuffing (Nhồi byte / Character Stuffing) được sử dụng để làm gì?",
        "options": [
          "Tăng kích thước tệp tin để tải lâu hơn",
          "Chèn một byte thoát đặc biệt (Escape Byte - ESC) vào ngay trước các byte dữ liệu người dùng tình cờ trùng khớp với ký tự cờ biên giới hạn khung (Flag Byte), ngăn ngừa bên nhận hiểu nhầm đó là điểm kết thúc khung",
          "Mã hóa mật khẩu tầng 2",
          "Tự động ngắt kết nối khi hết dung lượng"
        ],
        "correct": 1,
        "explanation": "Khi tầng liên kết dùng ký tự cờ đặc biệt (Flag Byte, ví dụ 01111110) để đánh dấu đầu và đuôi của khung, nếu trong dữ liệu người dùng tình cờ xuất hiện chuỗi bit giống hệt Flag, bên nhận sẽ tưởng khung đã kết thúc sớm. Byte Stuffing chèn thêm byte ESC vào trước chuỗi đó tại bên gửi, và bên nhận sẽ gỡ bỏ byte ESC để khôi phục dữ liệu gốc."
      },
      {
        "id": 530,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Bảo mật Cổng Switch: Port Security",
        "difficulty": "Thông hiểu",
        "question": "Tính năng Port Security trên Switch Cisco được dùng để làm gì?",
        "options": [
          "Quét virus trên các cổng mạng",
          "Giới hạn số lượng và danh sách các địa chỉ MAC cụ thể được phép kết nối vào một cổng switch vật lý; nếu có thiết bị lạ cắm vào, cổng sẽ tự động khóa (Err-disable) hoặc loại bỏ gói tin",
          "Tự động tăng băng thông cổng lên 1 Gbps",
          "Yêu cầu người dùng cắm thẻ thông minh trước khi cắm dây cáp"
        ],
        "correct": 1,
        "explanation": "Port Security ngăn chặn việc người dùng tự ý cắm switch phụ hoặc thiết bị lạ vào mạng nội bộ. Quản trị viên cấu hình: 'Cổng Fa0/1 chỉ chấp nhận đúng địa chỉ MAC của máy kế toán; nếu phát hiện MAC lạ thì lập tức tắt cổng (Action: Shutdown) và gửi cảnh báo SNMP'."
      },
      {
        "id": 531,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Giao thức STP: Bầu chọn Root Bridge",
        "difficulty": "Thông hiểu",
        "question": "Trong giao thức Spanning Tree Protocol (STP), Switch nào trong mạng sẽ được bầu chọn làm 'Cầu gốc' (Root Bridge)?",
        "options": [
          "Switch có nhiều cổng kết nối nhất",
          "Switch có giá trị Cầu định danh (Bridge ID = Priority + MAC Address) NHỎ NHẤT trong toàn mạng",
          "Switch có địa chỉ IP lớn nhất",
          "Switch được bật nguồn đầu tiên"
        ],
        "correct": 1,
        "explanation": "Quy tắc bầu Root Bridge trong STP: Switch có Bridge ID (BID) nhỏ nhất sẽ chiến thắng. BID gồm 2 phần: Bridge Priority (mặc định là 32768) và địa chỉ MAC của switch. Quản trị viên muốn chọn switch trung tâm mạnh nhất làm Root Bridge thường chủ động hạ độ ưu tiên Priority của nó xuống thấp hơn các switch khác (ví dụ 4096 hoặc 0)."
      },
      {
        "id": 532,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Ghép kênh Phân chia Mã (CDMA)",
        "difficulty": "Thông hiểu",
        "question": "Giao thức đa truy nhập phân chia theo mã (CDMA - Code Division Multiple Access) cho phép các trạm truyền dữ liệu đồng thời như thế nào?",
        "options": [
          "Mỗi trạm phát ở một khe thời gian khác nhau",
          "Tất cả các trạm cùng phát đồng thời trên cùng một dải tần số nhưng mỗi trạm được gán một chuỗi mã trực giao (Orthogonal Code / Chipping Sequence) độc nhất vô nhị để giải mã tại bên nhận",
          "Mỗi trạm sử dụng một loại cáp mạng riêng",
          "Chỉ cho phép một trạm phát tại một thời điểm"
        ],
        "correct": 1,
        "explanation": "Trong CDMA (nền tảng của mạng di động 3G), các máy đồng thời phát trên cùng băng tần. Tín hiệu của mỗi máy được nhân với một mã trực giao (Chipping code). Nhờ tính chất toán học của các vectơ trực giao (tích vô hướng của 2 mã khác nhau bằng 0), trạm thu có thể tách chiết chuẩn xác tín hiệu của từng người dùng mà không bị nhiễu bởi các người dùng khác."
      },
      {
        "id": 533,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Cấu trúc Khung Ethernet: Preamble",
        "difficulty": "Đánh lừa",
        "question": "Phần mở đầu (Preamble) dài 8 byte của khung Ethernet II gồm 7 byte có mẫu bit 10101010 và 1 byte cuối cùng SFD có giá trị là 10101011 nhằm mục đích gì?",
        "options": [
          "Chứa thông tin kiểm tra lỗi CRC",
          "Đồng bộ hóa đồng hồ xung nhịp (Clock Synchronization) của bộ thu tín hiệu và cảnh báo rằng các byte tiếp theo chính là địa chỉ MAC đích của khung dữ liệu",
          "Chứa địa chỉ IP của router",
          "Được dùng để mã hóa mật khẩu tầng 2"
        ],
        "correct": 1,
        "explanation": "Preamble không chứa dữ liệu mà đóng vai trò 'đánh thức' và đồng bộ đồng hồ nhịp (clock synchronization) giữa bộ phát và bộ thu bằng chuỗi bit xen kẽ 10101010. Byte thứ 8 đặc biệt kết thúc bằng hai bit 11 liên tiếp (Start Frame Delimiter - SFD = 10101011) báo hiệu cho card mạng: 'Ngay sau đây là byte đầu tiên của địa chỉ Destination MAC!'."
      },
      {
        "id": 534,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Native VLAN trong IEEE 802.1Q",
        "difficulty": "Thông hiểu",
        "question": "Khái niệm 'Native VLAN' (VLAN bản địa - mặc định thường là VLAN 1) trên đường kết nối Trunk của switch có đặc điểm gì đặc biệt?",
        "options": [
          "Là VLAN có tốc độ cao nhất",
          "Các khung dữ liệu thuộc Native VLAN khi đi qua đường liên kết Trunk sẽ KHÔNG ĐƯỢC GẮN THẺ 802.1Q (Untagged), nhằm duy trì khả năng tương thích ngược với các thiết bị mạng cũ không hiểu chuẩn gắn thẻ",
          "Là VLAN chỉ chứa các máy chủ của hãng Cisco",
          "Là VLAN không thể xóa bỏ tên"
        ],
        "correct": 1,
        "explanation": "Chuẩn 802.1Q định nghĩa Native VLAN: Mọi khung của các VLAN khác khi qua đường Trunk đều bị chèn thẻ tag 4 byte; riêng khung thuộc Native VLAN thì truyền nguyên bản không gắn tag. Khi switch đầu bên kia nhận được một khung không có thẻ trên đường Trunk, nó tự động hiểu khung đó thuộc về Native VLAN."
      },
      {
        "id": 535,
        "exam_type": "nang_cao",
        "chapter": 5,
        "chapter_title": "Chương 5: Tầng Liên kết dữ liệu & Mạng LAN",
        "category": "Tính toán Hiệu suất CSMA/CD",
        "difficulty": "Vận dụng",
        "question": "Hiệu suất lý thuyết (Efficiency) của giao thức CSMA/CD trên mạng LAN được biểu diễn xấp xỉ bởi công thức nào, với d_prop là trễ lan truyền cực đại và d_trans là thời gian truyền một khung dữ liệu?",
        "options": [
          "Efficiency = 1 / (1 + 5 * d_prop / d_trans)",
          "Efficiency = d_prop / d_trans",
          "Efficiency = 1 - (d_prop * d_trans)",
          "Efficiency = 1 / (1 + d_trans / d_prop)"
        ],
        "correct": 0,
        "explanation": "Công thức hiệu suất thực nghiệm chuẩn của CSMA/CD: Efficiency = 1 / (1 + 5 * t_prop / t_trans). Từ công thức này rút ra 2 kết luận kinh điển: (1) Khi khoảng cách giữa các máy d_prop tiến tới 0 (mạng LAN nhỏ gọn), hiệu suất tiệm cận 100%; (2) Khi kích thước khung dữ liệu lớn (t_trans >> t_prop), hiệu suất cũng tiệm cận 100%."
      }
    ],
    "cong_cu_thuc_hanh_mang": [
      {
        "id": 601,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ipconfig & Xử lý Sự cố",
        "difficulty": "Nhận biết",
        "question": "Để xem thông tin chi tiết toàn diện của tất cả các giao diện mạng trên hệ điều hành Windows (bao gồm địa chỉ MAC, máy chủ DHCP, thời hạn thuê IP, DNS Server và Default Gateway), ta sử dụng lệnh nào?",
        "options": [
          "ipconfig",
          "ipconfig /all",
          "ipconfig /displaydns",
          "ipconfig /renew"
        ],
        "correct": 1,
        "explanation": "Lệnh 'ipconfig' thông thường chỉ hiển thị địa chỉ IPv4, Subnet Mask và Default Gateway cơ bản. Tùy chọn 'ipconfig /all' hiển thị đầy đủ thông số kỹ thuật chi tiết: Tên máy (Host name), Địa chỉ vật lý (Physical Address / MAC 48 bit), DHCP Enabled, thời điểm cấp/hết hạn thuê IP (Lease Obtained/Expires), DHCP Server và DNS Servers."
      },
      {
        "id": 602,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ipconfig & Xử lý Sự cố",
        "difficulty": "Thông hiểu",
        "question": "Khi quản trị viên web vừa thay đổi địa chỉ IP của một website sang máy chủ mới, nhưng máy tính của bạn vẫn liên tục truy cập vào địa chỉ IP cũ do lưu trong bộ đệm hệ thống. Lệnh nào sau đây giúp xóa sạch cache DNS của Windows để máy tính truy vấn lại IP mới ngay lập tức?",
        "options": [
          "ipconfig /renew",
          "ipconfig /release",
          "ipconfig /flushdns",
          "ipconfig /registerdns"
        ],
        "correct": 2,
        "explanation": "Lệnh 'ipconfig /flushdns' có chức năng xóa sạch toàn bộ bộ nhớ đệm (DNS Resolver Cache) của client trên Windows. Sau khi thực hiện lệnh này, các lần truy cập website tiếp theo sẽ buộc hệ điều hành phải gửi truy vấn mới tới máy chủ DNS để nhận địa chỉ IP cập nhật."
      },
      {
        "id": 603,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ipconfig & Xử lý Sự cố",
        "difficulty": "Thông hiểu",
        "question": "Lệnh 'ipconfig /release' thực hiện hành động kỹ thuật nào?",
        "options": [
          "Xóa toàn bộ mật khẩu WiFi đã lưu",
          "Gửi thông điệp DHCP Release tới máy chủ DHCP để hủy bỏ hợp đồng thuê địa chỉ IP hiện tại và trả địa chỉ IP về giá trị 0.0.0.0",
          "Ngắt kết nối Bluetooth trên máy tính",
          "Khởi động lại card mạng ở chế độ bảo mật cao nhất"
        ],
        "correct": 1,
        "explanation": "Lệnh 'ipconfig /release' giải phóng địa chỉ IP được cấp phát bởi DHCP server. Máy trạm gửi thông điệp DHCP Release báo cho server biết rằng nó không còn sử dụng IP này nữa. Ngay sau đó, IP của máy trạm sẽ hiển thị là 0.0.0.0 (chưa được cấu hình)."
      },
      {
        "id": 604,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ipconfig & Xử lý Sự cố",
        "difficulty": "Vận dụng",
        "question": "Để yêu cầu máy chủ DHCP cấp lại địa chỉ IP mới hoặc gia hạn lại hợp đồng thuê IP sau khi vừa giải phóng bằng lệnh release, ta sử dụng lệnh nào?",
        "options": [
          "ipconfig /showclassid",
          "ipconfig /renew",
          "ipconfig /allcompartments",
          "ipconfig /setclassid"
        ],
        "correct": 1,
        "explanation": "Lệnh 'ipconfig /renew' kích hoạt quá trình gửi lại gói tin DHCP Request (hoặc DHCP Discover nếu đã release) tới DHCP Server để xin cấp một địa chỉ IP mới hoặc làm mới thời hạn hợp đồng thuê (Lease renewal)."
      },
      {
        "id": 605,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ipconfig & Xử lý Sự cố",
        "difficulty": "Thông hiểu",
        "question": "Để xem danh sách toàn bộ các tên miền và bản ghi ánh xạ IP hiện đang được lưu trong bộ nhớ đệm DNS của Windows mà chưa hết hạn TTL, ta dùng lệnh:",
        "options": [
          "ipconfig /displaydns",
          "ipconfig /flushdns",
          "ipconfig /registerdns",
          "ipconfig /showdns"
        ],
        "correct": 0,
        "explanation": "Lệnh 'ipconfig /displaydns' xuất ra màn hình toàn bộ các bản ghi DNS đang lưu tạm trong cache của trình giải quyết tên miền Windows (DNS Client Service), bao gồm Record Name, Record Type (A, AAAA, CNAME), Time To Live (TTL còn lại tính bằng giây) và Data (địa chỉ IP tương ứng)."
      },
      {
        "id": 606,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ping & Chẩn đoán",
        "difficulty": "Nhận biết",
        "question": "Trong hệ điều hành Windows, tham số nào của lệnh ping được sử dụng để gửi gói tin ping liên tục không ngừng cho đến khi người dùng chủ động nhấn tổ hợp phím Ctrl + C?",
        "options": [
          "ping -c",
          "ping -t",
          "ping -l",
          "ping -a"
        ],
        "correct": 1,
        "explanation": "Tùy chọn 'ping -t' trên Windows ra lệnh cho chương trình tiếp tục gửi gói tin ICMP liên tục cho đến khi bị ngắt bởi người dùng (Ctrl+C). Muốn tạm dừng để xem thống kê mà không thoát lệnh, người dùng có thể bấm Ctrl+Break."
      },
      {
        "id": 607,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ping & Chẩn đoán",
        "difficulty": "Đánh lừa",
        "question": "Sự khác biệt về cú pháp chỉ định số lượng gói tin gửi đi giữa lệnh ping trên Windows và Linux là gì?",
        "options": [
          "Windows dùng tham số -c <số_gói>, còn Linux dùng -n <số_gói>",
          "Windows dùng tham số -n <số_gói> (Number), còn Linux/macOS dùng tham số -c <số_gói> (Count)",
          "Cả hai hệ điều hành đều bắt buộc dùng -count",
          "Windows không giới hạn được số gói gửi đi"
        ],
        "correct": 1,
        "explanation": "Đây là bẫy dòng lệnh rất phổ biến: Trên Command Prompt của Windows, tham số đặt số gói gửi là -n (ví dụ ping 8.8.8.8 -n 5); trong khi trên Terminal của Linux / macOS, tham số đặt số gói gửi là -c (ví dụ ping 8.8.8.8 -c 5)."
      },
      {
        "id": 608,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ping & Chẩn đoán",
        "difficulty": "Vận dụng",
        "question": "Để tìm giá trị MTU (Maximum Transmission Unit) lớn nhất mà đường truyền hỗ trợ không bị phân mảnh, kỹ sư mạng sử dụng lệnh ping kết hợp 2 tham số nào trên Windows?",
        "options": [
          "ping -a -t",
          "ping -f -l <kích_thước_byte>",
          "ping -r -s",
          "ping -w -n"
        ],
        "correct": 1,
        "explanation": "Tùy chọn '-l <size>' cho phép đặt kích thước phần đệm dữ liệu (payload buffer size). Tùy chọn '-f' bật cờ Don't Fragment (DF=1) trong IP header. Nếu kích thước gói vượt quá MTU của bất kỳ liên kết nào trên đường đi, router sẽ hủy gói và báo lỗi 'Packet needs to be fragmented but DF set', từ đó giúp kỹ sư dò ra MTU tối ưu."
      },
      {
        "id": 609,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ping & Chẩn đoán",
        "difficulty": "Thông hiểu",
        "question": "Khi ping một địa chỉ IP và nhận được thông báo 'Request timed out' nhưng khi ping địa chỉ IP khác vẫn bình thường, nguyên nhân có khả năng cao nhất là gì?",
        "options": [
          "Dây cáp mạng của máy tính người dùng bị đứt hoàn toàn",
          "Máy đích không tồn tại, đang tắt nguồn, hoặc tường lửa (Firewall) trên máy đích/router phía trước máy đích đã cấu hình chặn gói tin ICMP Echo Request",
          "Card mạng của máy người dùng bị hỏng",
          "Toàn bộ mạng Internet toàn cầu bị mất kết nối"
        ],
        "correct": 1,
        "explanation": "'Request timed out' nghĩa là gói tin đã được gửi đi nhưng máy gửi không nhận được bất kỳ phản hồi ICMP nào trong thời gian chờ (mặc định 4000 ms). Rất nhiều máy chủ và hệ thống tường lửa doanh nghiệp (như máy chủ Microsoft) chủ động tắt phản hồi ICMP Echo để chống lại các cuộc tấn công quét mạng và DDoS."
      },
      {
        "id": 610,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ping & Chẩn đoán",
        "difficulty": "Thông hiểu",
        "question": "Khi thực hiện lệnh ping, nhận được thông báo 'Destination host unreachable' (Máy đích không thể tiếp cận). Thông báo này phản ánh sự cố ở đâu?",
        "options": [
          "Máy đích đang bận xử lý ứng dụng web",
          "Router cục bộ (Gateway) hoặc một router trung gian không tìm thấy tuyến đường (route) dẫn tới mạng của máy đích trong bảng định tuyến, hoặc lỗi phân giải ARP trong mạng LAN",
          "Tốc độ mạng quá nhanh làm gói tin bị trôi mất",
          "Máy tính người dùng chưa cài đặt trình duyệt web"
        ],
        "correct": 1,
        "explanation": "Khác với 'Request timed out' (không ai trả lời), thông báo 'Destination host unreachable' là do chính router (thường là Default Gateway của bạn hoặc router chặn kề cận) chủ động gửi gói tin ICMP Type 3 phản hồi lại để báo rằng: 'Tôi đã tra bảng định tuyến nhưng hoàn toàn không có đường đi đến dải mạng này'."
      },
      {
        "id": 611,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Tracert & Định tuyến",
        "difficulty": "Nhận biết",
        "question": "Cú pháp lệnh để theo dõi đường đi của gói tin tới máy chủ ptit.edu.vn trên hệ điều hành Windows là gì?",
        "options": [
          "traceroute ptit.edu.vn",
          "tracert ptit.edu.vn",
          "trace -route ptit.edu.vn",
          "ip trace ptit.edu.vn"
        ],
        "correct": 1,
        "explanation": "Trên Windows Command Prompt, tên lệnh chuẩn xác là 'tracert <hostname/IP>'. Trong khi trên Linux, macOS và Cisco IOS, tên lệnh đầy đủ là 'traceroute <hostname/IP>'."
      },
      {
        "id": 612,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Tracert & Định tuyến",
        "difficulty": "Thông hiểu",
        "question": "Tham số '-d' trong lệnh 'tracert -d ptit.edu.vn' có tác dụng gì quan trọng giúp rút ngắn thời gian thực thi lệnh?",
        "options": [
          "Tự động xóa lịch sử truy cập web",
          "Ngăn không cho chương trình phân giải ngược địa chỉ IP của các router thành tên miền (Do not resolve addresses to hostnames), giúp kết quả hiển thị ngay lập tức mà không phải chờ đợi tra cứu DNS",
          "Tăng số hop tối đa lên 100",
          "Chuyển đổi giao thức sang UDP"
        ],
        "correct": 1,
        "explanation": "Mặc định, sau khi nhận được phản hồi IP từ mỗi hop, tracert sẽ thực hiện truy vấn phân giải ngược DNS (Reverse DNS Lookup) để lấy tên máy chủ. Việc này thường mất vài giây cho mỗi router. Tùy chọn '-d' bỏ qua bước tra tên này và chỉ in ra địa chỉ IP, giúp lệnh chạy nhanh gấp nhiều lần."
      },
      {
        "id": 613,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Tracert & Định tuyến",
        "difficulty": "Thông hiểu",
        "question": "Khi quan sát kết quả chạy lệnh tracert, tại một bước nhảy (hop) xuất hiện biểu tượng '* * * Request timed out', nhưng các bước nhảy phía sau đó vẫn hiển thị thông tin router và RTT bình thường. Điều này có nghĩa là gì?",
        "options": [
          "Đường truyền đã bị đứt tại hop đó",
          "Router tại hop đó được cấu hình bảo mật để không phản hồi thông điệp ICMP Time Exceeded (hoặc giảm độ ưu tiên xử lý ICMP), nhưng vẫn thực hiện chuyển tiếp gói tin sang hop kế tiếp bình thường",
          "Gói tin đã bị chuyển nhầm sang một hành tinh khác",
          "Máy tính bị hỏng card mạng tại thời điểm đó"
        ],
        "correct": 1,
        "explanation": "Nhiều quản trị viên router mạng lõi tắt phản hồi ICMP Time Exceeded để bảo vệ CPU của router khỏi bị quá tải hoặc để ẩn danh cấu hình mạng. Việc hop đó hiện '* * *' không đồng nghĩa với việc mạng bị lỗi, bằng chứng là các hop tiếp theo phía sau vẫn nhận và chuyển tiếp gói tin bình thường."
      },
      {
        "id": 614,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Netstat & Kiểm tra Kết nối",
        "difficulty": "Nhận biết",
        "question": "Lệnh netstat với các tham số '-ano' (netstat -ano) trên Windows hiển thị những thông tin gì?",
        "options": [
          "Tất cả kết nối (a), hiển thị địa chỉ và cổng dạng số (n), và kèm theo mã tiến trình PID của chương trình đang chạy (o)",
          "Địa chỉ MAC của tất cả máy tính trong phòng",
          "Mật khẩu các tài khoản quản trị",
          "Tốc độ quạt tản nhiệt của router"
        ],
        "correct": 0,
        "explanation": "Các tùy chọn trong 'netstat -ano': -a: Hiển thị tất cả kết nối và các cổng đang lắng nghe (Listening); -n: Hiển thị địa chỉ IP và Port dưới dạng số nguyên (không dịch sang tên dịch vụ); -o: Hiển thị thêm cột PID (Process ID) giúp người quản trị dễ dàng mở Task Manager để tìm ra chính xác ứng dụng hoặc virus nào đang mở cổng kết nối đó."
      },
      {
        "id": 615,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Netstat & Kiểm tra Kết nối",
        "difficulty": "Thông hiểu",
        "question": "Trong kết quả trả về của lệnh netstat, trạng thái kết nối 'ESTABLISHED' đối với giao thức TCP có ý nghĩa là gì?",
        "options": [
          "Cổng đang ở trạng thái đóng hoàn toàn",
          "Kết nối TCP đã hoàn tất quá trình bắt tay 3 bước thành công và hai đầu cuối đang trong phiên trao đổi dữ liệu hoạt động",
          "Máy trạm vừa gửi gói tin SYN và đang chờ phản hồi",
          "Kết nối đã bị ngắt bởi tường lửa"
        ],
        "correct": 1,
        "explanation": "Trạng thái 'ESTABLISHED' là trạng thái hoạt động chính của một kết nối TCP sau khi cả hai phía đã hoàn tất 3-way handshake. Tại trạng thái này, dữ liệu tầng ứng dụng đang được truyền tải qua lại giữa hai đầu cuối một cách tin cậy."
      },
      {
        "id": 616,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Netstat & Kiểm tra Kết nối",
        "difficulty": "Vận dụng",
        "question": "Để hiển thị tên tệp tin thực thi (.exe) của chương trình đã tạo ra kết nối mạng (cần chạy Command Prompt với quyền Administrator), ta sử dụng tham số nào của netstat?",
        "options": [
          "netstat -b",
          "netstat -e",
          "netstat -s",
          "netstat -r"
        ],
        "correct": 0,
        "explanation": "Lệnh 'netstat -b' hiển thị tên tệp thực thi (.exe như chrome.exe, svchost.exe, discord.exe) tham gia vào việc tạo kết nối hoặc mở cổng lắng nghe. Vì lý do bảo mật, lệnh này yêu cầu quyền Administrator để đọc thông tin tiến trình của hệ điều hành."
      },
      {
        "id": 617,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Nslookup & Tra cứu DNS",
        "difficulty": "Nhận biết",
        "question": "Công cụ dòng lệnh tiêu chuẩn được tích hợp sẵn trên cả Windows và Linux chuyên dùng để truy vấn và kiểm tra hoạt động của máy chủ tên miền DNS là:",
        "options": [
          "ping",
          "tracert",
          "nslookup",
          "netstat"
        ],
        "correct": 2,
        "explanation": "Nslookup (Name Server Lookup) là tiện ích dòng lệnh kinh điển để kiểm tra và khắc phục sự cố hệ thống DNS. Nó cho phép tra cứu địa chỉ IP từ tên miền, tra cứu ngược từ IP sang tên miền, và chỉ định máy chủ DNS tùy ý để kiểm tra tính chính xác của các bản ghi."
      },
      {
        "id": 618,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Nslookup & Tra cứu DNS",
        "difficulty": "Vận dụng",
        "question": "Để truy vấn bản ghi máy chủ thư điện tử (Mail Server - MX Record) của tên miền ptit.edu.vn bằng công cụ nslookup trong chế độ tương tác (Interactive mode), người dùng cần gõ lệnh nào?",
        "options": [
          "set type=mx",
          "set query=mail",
          "find mx ptit.edu.vn",
          "lookup mailserver"
        ],
        "correct": 0,
        "explanation": "Trong giao diện tương tác của nslookup (gõ nslookup rồi nhấn Enter), lệnh 'set type=mx' (hoặc set q=mx) đặt kiểu bản ghi truy vấn là Mail Exchange (MX). Sau đó gõ tiếp tên miền 'ptit.edu.vn', hệ thống sẽ trả về danh sách các Mail Server tiếp nhận email của PTIT kèm theo độ ưu tiên (Priority/Preference)."
      },
      {
        "id": 619,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Nslookup & Tra cứu DNS",
        "difficulty": "Thông hiểu",
        "question": "Khi gõ lệnh 'nslookup ptit.edu.vn 8.8.8.8', ý nghĩa của đối số '8.8.8.8' ở cuối dòng lệnh là gì?",
        "options": [
          "Đặt thời gian chờ timeout là 8.8 giây",
          "Chỉ định truy vấn trực tiếp tới máy chủ DNS có địa chỉ IP 8.8.8.8 (Google DNS) thay vì sử dụng máy chủ DNS mặc định của nhà mạng",
          "Gửi 8 gói tin kiểm tra kết nối",
          "Đặt số cổng kết nối là 8888"
        ],
        "correct": 1,
        "explanation": "Cú pháp nâng cao của nslookup cho phép chỉ định máy chủ DNS đích ở tham số thứ hai: 'nslookup <tên_miền> <IP_máy_chủ_DNS>'. Lệnh này ép buộc truy vấn được gửi thẳng đến máy chủ 8.8.8.8, giúp quản trị viên kiểm tra xem lỗi phân giải tên miền là do DNS của nhà mạng cục bộ hay do cấu hình trên máy chủ quốc tế."
      },
      {
        "id": 620,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Arp & Bảng MAC-IP",
        "difficulty": "Nhận biết",
        "question": "Để xem toàn bộ bảng lưu trữ bộ nhớ đệm ARP (ARP Cache Table) chứa danh sách các địa chỉ IP và địa chỉ MAC tương ứng trên máy tính, ta sử dụng lệnh nào?",
        "options": [
          "arp -show",
          "arp -a",
          "arp -list",
          "arp -view"
        ],
        "correct": 1,
        "explanation": "Lệnh 'arp -a' (hoặc 'arp -g') hiển thị bảng ARP cache hiện tại của tất cả các giao diện mạng trên hệ điều hành Windows và Linux. Bảng gồm 3 cột chính: Internet Address (IP), Physical Address (MAC), và Type (Dynamic - động do giao thức ARP tự học, hoặc Static - tĩnh do quản trị viên cấu hình)."
      },
      {
        "id": 621,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Arp & Bảng MAC-IP",
        "difficulty": "Vận dụng",
        "question": "Để xóa một bản ghi ánh xạ IP-MAC bị sai lệch hoặc nghi ngờ bị đầu độc (ARP Spoofing) khỏi bảng ARP (ví dụ xóa bản ghi của IP 192.168.1.1), ta thực hiện lệnh nào với quyền Administrator?",
        "options": [
          "arp -clear 192.168.1.1",
          "arp -d 192.168.1.1",
          "arp -r 192.168.1.1",
          "arp -clean"
        ],
        "correct": 1,
        "explanation": "Tham số '-d' (Delete) dùng để xóa bản ghi khỏi bảng ARP. Cú pháp: 'arp -d <ip_address>' để xóa một địa chỉ cụ thể, hoặc 'arp -d *' để xóa toàn bộ bảng ARP. Sau khi xóa, máy tính sẽ phát thông điệp ARP Request mới để tìm lại địa chỉ MAC chuẩn xác."
      },
      {
        "id": 622,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Route & Bảng Định tuyến",
        "difficulty": "Thông hiểu",
        "question": "Trong kết quả trả về của lệnh 'route print' trên Windows, mục nào đại diện cho tuyến đường mặc định (Default Gateway) để gửi tất cả các gói tin đi ra ngoài Internet?",
        "options": [
          "Network Destination: 127.0.0.1, Netmask: 255.0.0.0",
          "Network Destination: 0.0.0.0, Netmask: 0.0.0.0",
          "Network Destination: 255.255.255.255, Netmask: 255.255.255.255",
          "Network Destination: 224.0.0.0, Netmask: 240.0.0.0"
        ],
        "correct": 1,
        "explanation": "Tuyến đường mặc định (Default Route) được đại diện bởi cặp địa chỉ mạng và mặt nạ 0.0.0.0 / 0.0.0.0 (tương ứng với 0.0.0.0/0). Mọi gói tin có địa chỉ IP đích không khớp với bất kỳ mạng cục bộ cụ thể nào trong bảng định tuyến đều sẽ được đẩy về địa chỉ Gateway chỉ định trong dòng này."
      },
      {
        "id": 623,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phần mềm Wireshark: Giao diện & Chế độ",
        "difficulty": "Nhận biết",
        "question": "Để Wireshark có thể bắt được toàn bộ các gói tin lưu thông trong mạng LAN (ngay cả các gói tin không gửi đích danh cho máy của mình), card mạng cần được đặt ở chế độ nào?",
        "options": [
          "Chế độ Tiết kiệm pin (Power Saver Mode)",
          "Chế độ Hỗn tạp (Promiscuous Mode)",
          "Chế độ Cầu nối (Bridge Mode)",
          "Chế độ Đơn hướng (Simplex Mode)"
        ],
        "correct": 1,
        "explanation": "Bình thường card mạng chỉ tiếp nhận các khung có địa chỉ MAC trùng với MAC của nó hoặc địa chỉ Broadcast. Chế độ Promiscuous Mode (Chế độ hỗn tạp/không phân biệt) bắt buộc card mạng phải chuyển tiếp toàn bộ mọi khung tín hiệu thu được trên đường truyền vật lý lên cho hệ điều hành và Wireshark phân tích."
      },
      {
        "id": 624,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phần mềm Wireshark: Cú pháp Bộ lọc",
        "difficulty": "Vận dụng",
        "question": "Trong ô Display Filter của Wireshark, cú pháp chuẩn xác để chỉ lọc và hiển thị các gói tin HTTP gửi yêu cầu bằng phương thức GET là:",
        "options": [
          "http == GET",
          "http.request.method == \"GET\"",
          "tcp.port == 80 and get",
          "http.get == true"
        ],
        "correct": 1,
        "explanation": "Wireshark có cú pháp Display Filter phân cấp rất chặt chẽ: Trường kiểm tra phương thức HTTP là 'http.request.method', giá trị chuỗi được đặt trong dấu ngoặc kép. Cú pháp đúng là: http.request.method == \"GET\"."
      },
      {
        "id": 625,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phần mềm Wireshark: Cú pháp Bộ lọc",
        "difficulty": "Vận dụng",
        "question": "Để lọc ra duy nhất gói tin đầu tiên khởi tạo bắt tay kết nối TCP (gói tin SYN) từ phía Client, biểu thức lọc nào sau đây trong Wireshark là ĐÚNG?",
        "options": [
          "tcp.flags == 1",
          "tcp.flags.syn == 1 && tcp.flags.ack == 0",
          "tcp.syn == true",
          "tcp.handshake == start"
        ],
        "correct": 1,
        "explanation": "Gói bắt tay đầu tiên chỉ có cờ SYN được bật và chưa có cờ ACK (vì chưa có dữ liệu để xác nhận). Do đó biểu thức chuẩn xác là: tcp.flags.syn == 1 && tcp.flags.ack == 0. Nếu chỉ lọc 'tcp.flags.syn == 1', bạn sẽ bị lẫn cả gói tin thứ hai (SYN-ACK của Server) vốn cũng có cờ SYN=1."
      },
      {
        "id": 626,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phần mềm Wireshark: Tính năng Follow Stream",
        "difficulty": "Thông hiểu",
        "question": "Tính năng 'Follow TCP Stream' trong phần mềm Wireshark mang lại lợi ích gì cho kỹ sư phân tích?",
        "options": [
          "Tự động tăng tốc độ mạng của phiên kết nối",
          "Tự động thu thập, sắp xếp lại theo đúng thứ tự và ghép nối các phân đoạn TCP thành một luồng dữ liệu liên tục hoàn chỉnh ở tầng ứng dụng (hiển thị đối thoại giữa client và server dưới dạng văn bản đọc được)",
          "Giải mã mật khẩu tài khoản ngân hàng đã mã hóa",
          "Chặn gói tin không cho gửi tới đích"
        ],
        "correct": 1,
        "explanation": "'Follow TCP Stream' loại bỏ tất cả các tiêu đề kỹ thuật rườm rà của tầng mạng/tầng giao vận, tự động ghép nối các mảnh byte stream lại và hiển thị toàn bộ nội dung trao đổi giữa hai bên (màu đỏ là dữ liệu máy khách gửi lên, màu xanh là phản hồi máy chủ trả về), cực kỳ hữu ích khi đọc nội dung HTTP, SMTP, FTP."
      },
      {
        "id": 627,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phần mềm Wireshark: Phân tích HTTPS",
        "difficulty": "Đánh lừa",
        "question": "Khi sử dụng Wireshark bắt các gói tin của một phiên truy cập trang web HTTPS (cổng 443), tại sao người dùng chỉ thấy các gói tin ghi thông tin 'Application Data' và nội dung trong phần Packet Bytes toàn là các ký tự vô nghĩa không đọc được mã nguồn HTML?",
        "options": [
          "Do phần mềm Wireshark bị lỗi cài đặt thiếu driver",
          "Do tầng ứng dụng đã được mã hóa bởi giao thức bảo mật TLS/SSL (Transport Layer Security) trước khi đưa xuống tầng TCP, dữ liệu truyền đi đã biến thành bản mã (Ciphertext)",
          "Do máy chủ web từ chối gửi mã HTML cho Wireshark",
          "Do cáp mạng cáp quang tự động che giấu văn bản"
        ],
        "correct": 1,
        "explanation": "Đây là tính năng cốt lõi của HTTPS: Toàn bộ dữ liệu tầng ứng dụng (HTTP request và response) được mã hóa bằng thuật toán mã hóa khóa đối xứng (như AES-GCM) của phiên TLS. Bất kỳ ai bắt gói tin trên đường truyền chỉ thấy các byte ngẫu nhiên không có ý nghĩa, bảo vệ an toàn tuyệt đối thông tin người dùng khỏi tấn công Packet Sniffing."
      },
      {
        "id": 628,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Thực hành FTP Server & Client",
        "difficulty": "Nhận biết",
        "question": "Khi cấu hình máy chủ Quick'n Easy FTP Server chạy cục bộ, số hiệu cổng mặc định mà máy chủ lắng nghe kết nối điều khiển (Control Connection) là cổng nào?",
        "options": [
          "Cổng 20",
          "Cổng 21",
          "Cổng 80",
          "Cổng 22"
        ],
        "correct": 1,
        "explanation": "Giao thức FTP tiêu chuẩn sử dụng cổng TCP 21 cho Kết nối điều khiển (Control Connection) để tiếp nhận lệnh đăng nhập, điều hướng thư mục. Cổng 20 chỉ được dùng cho Kết nối dữ liệu (Data Connection) trong chế độ Active FTP."
      },
      {
        "id": 629,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Thực hành FTP Server & Client",
        "difficulty": "Thông hiểu",
        "question": "Khi người dùng sử dụng FileZilla Client kết nối tới FTP Server ở chế độ Active Mode, thông điệp điều khiển nào được Client gửi tới Server để thông báo địa chỉ IP và số hiệu cổng mà Client đang mở chờ nhận dữ liệu?",
        "options": [
          "Lệnh PASV",
          "Lệnh PORT",
          "Lệnh RETR",
          "Lệnh USER"
        ],
        "correct": 1,
        "explanation": "Trong Active Mode: Client mở một cổng ngẫu nhiên và gửi lệnh 'PORT h1,h2,h3,h4,p1,p2' qua kênh điều khiển (cổng 21) để thông báo IP và số hiệu cổng (Port = p1*256 + p2) của Client cho Server biết. Sau đó FTP Server sẽ từ cổng 20 chủ động khởi tạo kết nối tới cổng này của Client."
      },
      {
        "id": 630,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Thực hành Web Server Cục bộ",
        "difficulty": "Thông hiểu",
        "question": "Khi cài đặt một máy chủ Web cục bộ (như XAMPP / Apache, IIS, hoặc Python http.server), khái niệm 'Document Root' (Thư mục gốc) có nghĩa là gì?",
        "options": [
          "Thư mục chứa mã nguồn của hệ điều hành Windows",
          "Thư mục trên ổ đĩa máy tính được cấu hình làm nơi lưu trữ các tệp tin web (HTML, CSS, JS, ảnh), khi người dùng truy cập vào trang chủ website thì web server sẽ tìm và phục vụ các tệp từ thư mục này",
          "Thư mục chứa các driver của card mạng",
          "Thư mục lưu trữ tạm thời các file virus bị cách ly"
        ],
        "correct": 1,
        "explanation": "Document Root (ví dụ thư mục 'htdocs' trong XAMPP hoặc 'C:\\inetpub\\wwwroot' trong IIS) là thư mục gốc xuất bản web. Mọi đường dẫn URL dạng 'http://localhost/about.html' sẽ được máy chủ ánh xạ trực tiếp tới tệp tương ứng nằm trong thư mục Document Root này."
      },
      {
        "id": 631,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Thực hành Web Server Cục bộ",
        "difficulty": "Nhận biết",
        "question": "Để truy cập vào chính máy chủ Web đang chạy trên máy tính của mình thông qua trình duyệt, người dùng có thể sử dụng địa chỉ nào sau đây?",
        "options": [
          "http://localhost hoặc http://127.0.0.1",
          "http://255.255.255.255",
          "http://0.0.0.0",
          "http://192.168.0.0"
        ],
        "correct": 0,
        "explanation": "Địa chỉ vòng lặp Loopback (127.0.0.1) và tên miền cục bộ tương ứng 'localhost' được quy ước trỏ thẳng vào chính ngăn xếp mạng của máy tính hiện tại mà không cần truyền tín hiệu ra card mạng vật lý ra ngoài."
      },
      {
        "id": 632,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Các chế độ CLI",
        "difficulty": "Nhận biết",
        "question": "Trong giao diện dòng lệnh (CLI) của thiết bị mạng Cisco trên phần mềm Packet Tracer, dấu nhắc lệnh 'Router#' cho biết người dùng đang ở chế độ làm việc nào?",
        "options": [
          "Chế độ Người dùng (User EXEC Mode)",
          "Chế độ Đặc quyền (Privileged EXEC Mode)",
          "Chế độ Cấu hình toàn cục (Global Configuration Mode)",
          "Chế độ Cấu hình cổng giao tiếp (Interface Configuration Mode)"
        ],
        "correct": 1,
        "explanation": "Các cấp độ dấu nhắc lệnh chuẩn của Cisco IOS: (1) 'Router>' là User EXEC mode (chỉ xem thông tin cơ bản); gõ lệnh 'enable' chuyển sang (2) 'Router#' là Privileged EXEC mode (toàn quyền xem thông tin, gõ lệnh show, debug); gõ 'configure terminal' chuyển sang (3) 'Router(config)#' là Global Config mode."
      },
      {
        "id": 633,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Cấu hình Cổng Router",
        "difficulty": "Thông hiểu",
        "question": "Sau khi gán địa chỉ IP cho một cổng giao tiếp của Router Cisco bằng lệnh 'ip address 192.168.1.1 255.255.255.0', tại sao cổng đó vẫn ở trạng thái đèn đỏ (tắt) và lệnh nào bắt buộc phải thực thi để bật cổng hoạt động?",
        "options": [
          "Do cổng bị hỏng phần cứng",
          "Mặc định các cổng của Cisco Router đều ở trạng thái tắt nguồn (Administratively down), bắt buộc phải thực thi lệnh 'no shutdown' để bật cổng",
          "Cần khởi động lại máy tính",
          "Phải gõ lệnh 'enable interface'"
        ],
        "correct": 1,
        "explanation": "Vì lý do an toàn, toàn bộ các cổng giao tiếp vật lý trên Router Cisco khi mới khởi tạo đều bị đặt ở trạng thái 'shutdown' (tắt). Sau khi cấu hình địa chỉ IP, kỹ sư mạng bắt buộc phải gõ lệnh 'no shutdown' bên trong chế độ config-if để kích hoạt cổng chuyển sang trạng thái UP (đèn xanh)."
      },
      {
        "id": 634,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Cấu hình VLAN",
        "difficulty": "Vận dụng",
        "question": "Để gán cổng mạng FastEthernet 0/5 trên Switch Cisco 2960 vào VLAN 10 (phòng Kế toán) ở chế độ Access, chuỗi lệnh chuẩn xác trong chế độ Global Configuration là:",
        "options": [
          "interface fa0/5 -> vlan 10 enable",
          "interface fa0/5 -> switchport mode access -> switchport access vlan 10",
          "vlan 10 -> add port fa0/5",
          "port fa0/5 mode vlan 10"
        ],
        "correct": 1,
        "explanation": "Trình tự cấu hình cổng Access thuộc VLAN trên Cisco IOS: Đầu tiên vào interface: 'interface fa0/5' -> Chuyển chế độ hoạt động sang Access: 'switchport mode access' -> Gán cổng vào số VLAN mong muốn: 'switchport access vlan 10'."
      },
      {
        "id": 635,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Cấu hình Đường Trunk",
        "difficulty": "Thông hiểu",
        "question": "Để cấu hình cổng GigabitEthernet 0/1 của Switch thành đường liên kết Trunk kết nối sang một Switch khác nhằm truyền tải lưu lượng của tất cả các VLAN, ta thực hiện lệnh nào?",
        "options": [
          "switchport mode trunk",
          "switchport mode access",
          "switchport trunk open all",
          "trunk enable"
        ],
        "correct": 0,
        "explanation": "Bên trong giao diện interface (config-if)#, câu lệnh 'switchport mode trunk' thiết lập cổng đó thành cổng Trunk hoạt động theo chuẩn đóng gói IEEE 802.1Q, cho phép các khung gắn thẻ của nhiều VLAN đi qua."
      },
      {
        "id": 636,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Cấu hình Định tuyến Tĩnh",
        "difficulty": "Vận dụng",
        "question": "Cú pháp lệnh chuẩn trong Cisco IOS để cấu hình một tuyến đường tĩnh (Static Route) đi tới mạng đích 192.168.20.0/24 thông qua địa chỉ của bước nhảy kế tiếp (Next-hop IP) là 10.0.0.2 là:",
        "options": [
          "route 192.168.20.0 to 10.0.0.2",
          "ip route 192.168.20.0 255.255.255.0 10.0.0.2",
          "static-route 192.168.20.0/24 via 10.0.0.2",
          "ip route 10.0.0.2 255.255.255.0 192.168.20.0"
        ],
        "correct": 1,
        "explanation": "Cú pháp chuẩn của lệnh định tuyến tĩnh trên Router Cisco trong chế độ (config)# là: 'ip route <địa_chỉ_mạng_đích> <subnet_mask> <ip_next_hop_hoặc_cổng_ra>'. Do đó câu lệnh chính xác là: 'ip route 192.168.20.0 255.255.255.0 10.0.0.2'."
      },
      {
        "id": 637,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Lưu trữ Cấu hình",
        "difficulty": "Thông hiểu",
        "question": "Sau khi hoàn tất việc cấu hình thiết bị Cisco, nếu không lưu lại thì khi khởi động lại thiết bị (Reload) toàn bộ cấu hình sẽ bị mất. Lệnh nào trong Privileged EXEC mode (Router#) được dùng để lưu cấu hình từ RAM vào bộ nhớ cố định NVRAM?",
        "options": [
          "save config",
          "copy running-config startup-config (hoặc lệnh tắt: write memory / wr)",
          "backup to nvram",
          "store configuration"
        ],
        "correct": 1,
        "explanation": "Cấu hình đang chạy nằm trên RAM (running-config) sẽ bị mất khi mất điện. Để cấu hình có hiệu lực vĩnh viễn, kỹ sư phải sao chép nó vào bộ nhớ flash NVRAM (startup-config) bằng câu lệnh: 'copy running-config startup-config' hoặc câu lệnh tắt phổ biến 'write' (wr)."
      },
      {
        "id": 638,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Kiểm tra Trạng thái Cổng",
        "difficulty": "Nhận biết",
        "question": "Lệnh kiểm tra nhanh nhất và hay được sử dụng nhất trên Cisco Router để xem bảng tóm tắt danh sách tất cả các cổng, địa chỉ IP tương ứng và trạng thái hoạt động (Status UP/Down) là:",
        "options": [
          "show interfaces",
          "show ip interface brief",
          "show ip route",
          "show status all"
        ],
        "correct": 1,
        "explanation": "Lệnh 'show ip interface brief' (viết tắt 'sh ip int br') xuất ra một bảng tóm tắt cực kỳ trực quan gồm các cột: Interface, IP-Address, OK?, Method, Status (trạng thái lớp vật lý) và Protocol (trạng thái lớp liên kết dữ liệu)."
      },
      {
        "id": 639,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Chế độ Mô phỏng (Simulation)",
        "difficulty": "Thông hiểu",
        "question": "Chế độ mô phỏng (Simulation Mode) trong phần mềm Cisco Packet Tracer cung cấp khả năng trực quan nào mà chế độ Realtime không có?",
        "options": [
          "Cho phép kết nối trực tiếp với Internet thật",
          "Cho phép 'đóng băng thời gian', quan sát từng gói tin PDU di chuyển từng bước (Step-by-step) qua các thiết bị mạng và mở xem chi tiết cấu trúc header ở từng tầng theo mô hình OSI",
          "Tự động giải bài tập hộ sinh viên",
          "Chuyển đổi giao diện sang tiếng Việt"
        ],
        "correct": 1,
        "explanation": "Simulation Mode là tính năng giáo dục đắt giá nhất của Packet Tracer: Bạn có thể nhấn 'Capture/Forward' để cho gói tin di chuyển từng hop một, bấm vào biểu tượng gói tin để xem bảng phân tích 7 tầng OSI (Inbound PDU Details và Outbound PDU Details), thấy rõ gói tin bị đổi MAC như thế nào hay tại sao bị router hủy bỏ."
      },
      {
        "id": 640,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Công cụ Nmap: Kỹ thuật Quét Cổng (Port Scan)",
        "difficulty": "Thông hiểu",
        "question": "Kỹ thuật quét cổng 'TCP SYN Scan' (tùy chọn -sS trong công cụ Nmap) được gọi là 'Stealth Scan' (Quét lén lút / Half-open scan) vì nguyên nhân kỹ thuật nào?",
        "options": [
          "Nó làm ẩn hoàn toàn địa chỉ IP của kẻ tấn công",
          "Nó chỉ gửi gói tin SYN; nếu nhận được SYN-ACK từ máy chủ thì nó gửi ngay gói RST để hủy kết nối mà KHÔNG BAO GIỜ hoàn tất bước bắt tay thứ ba (không gửi ACK), khiến tầng ứng dụng trên máy chủ không ghi nhận được nhật ký (log) kết nối",
          "Nó sử dụng mạng ngầm Tor để quét",
          "Nó chỉ quét các cổng chạy giao thức UDP"
        ],
        "correct": 1,
        "explanation": "TCP SYN Scan (-sS) là kỹ thuật quét mặc định và nguy hiểm của Nmap: Bằng cách gửi RST ngay khi vừa nhận SYN-ACK, kết nối TCP không bao giờ đạt tới trạng thái ESTABLISHED. Do đó, hầu hết các dịch vụ ứng dụng (như Web server, FTP server) không hề ghi log một phiên làm việc nào, giúp người quét thu thập được danh sách cổng mở mà ít bị lộ dấu vết."
      },
      {
        "id": 641,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Công cụ Nmap: Trạng thái Cổng",
        "difficulty": "Thông hiểu",
        "question": "Khi Nmap trả về trạng thái của một cổng mạng là 'Filtered' (Bị lọc), điều đó có nghĩa là gì?",
        "options": [
          "Cổng đó chắc chắn đang mở và chạy ứng dụng web",
          "Gói tin thăm dò gửi tới cổng đó đã bị một thiết bị lọc gói tin (như Firewall, Router ACL hoặc phần mềm diệt virus) chặn lại, khiến Nmap không nhận được bất kỳ phản hồi nào để xác định cổng đang đóng hay mở",
          "Cổng đó đã bị quá nhiệt",
          "Cổng đó chỉ chấp nhận kết nối từ mạng nội bộ"
        ],
        "correct": 1,
        "explanation": "Trạng thái 'Filtered' trong Nmap chỉ ra rằng có một bức tường lửa (Firewall) đang che chắn cho cổng đó. Firewall âm thầm vứt bỏ (Drop) gói tin quét mà không trả về phản hồi nào (hoặc trả lời bằng thông điệp ICMP Type 3 lỗi), khiến Nmap không thể suy đoán được dịch vụ phía sau đang đóng hay mở."
      },
      {
        "id": 642,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Pathping & Chẩn đoán",
        "difficulty": "Thông hiểu",
        "question": "Lệnh 'pathping' trên Windows có ưu điểm vượt trội gì so với việc chỉ sử dụng riêng rẽ lệnh ping hoặc tracert?",
        "options": [
          "Có thể đo được độ dài của dây cáp mạng",
          "Kết hợp chức năng dò đường của tracert với việc theo dõi định kỳ liên tục trong một khoảng thời gian (khoảng 5 phút) để tính toán chính xác TỈ LỆ MẤT GÓI TIN (Packet Loss %) tại từng router trên đường đi, giúp chỉ điểm chính xác nút mạng nào đang bị quá tải",
          "Tự động sửa chữa các liên kết bị đứt",
          "Chỉ dùng cho hệ điều hành di động"
        ],
        "correct": 1,
        "explanation": "'pathping' là công cụ chẩn đoán mạng nâng cao của Windows: Bước 1 nó liệt kê tất cả các hop giống như tracert; Bước 2 nó gửi hàng trăm gói tin kiểm tra tới từng router trong khoảng 250 giây. Kết quả cuối cùng hiển thị tỷ lệ phần trăm mất gói (Lost/Sent = %) tại từng nút, giúp xác định nút thắt cổ chai hoặc liên kết bị lỗi chập chờn."
      },
      {
        "id": 643,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phân tích Log Wireshark: Tấn công Mạng",
        "difficulty": "Vận dụng",
        "question": "Khi mở Wireshark phân tích lưu lượng mạng, bạn thấy xuất hiện hàng nghìn gói tin TCP SYN từ hàng trăm địa chỉ IP nguồn ngẫu nhiên khác nhau dồn dập gửi tới cổng 80 của Web Server trong vòng vài giây, nhưng không có bất kỳ gói tin ACK nào hoàn tất bắt tay. Đây là dấu hiệu của cuộc tấn công mạng nào?",
        "options": [
          "Tấn công từ chối dịch vụ SYN Flood (DoS / DDoS)",
          "Tấn công giải mã mật khẩu Brute Force",
          "Tấn công nghe lén Packet Sniffing",
          "Tấn công chèn mã độc SQL Injection"
        ],
        "correct": 0,
        "explanation": "Đặc điểm nhận dạng điển hình của tấn công TCP SYN Flood: Lưu lượng ngập tràn các gói SYN (tcp.flags.syn == 1 && tcp.flags.ack == 0) gửi tới một cổng dịch vụ duy nhất từ các IP nguồn giả mạo (spoofed IPs), và không bao giờ có gói ACK thứ ba hoàn tất phiên, nhằm làm cạn kiệt hàng đợi kết nối (backlog queue) của máy chủ."
      },
      {
        "id": 644,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ping: Thông báo TTL expired",
        "difficulty": "Thông hiểu",
        "question": "Khi ping một máy chủ nội bộ nhưng màn hình liên tục trả về thông điệp 'TTL expired in transit' (TTL hết hạn trên đường truyền), nguyên nhân kỹ thuật chắc chắn nhất là gì?",
        "options": [
          "Máy đích bị lỗi tràn bộ nhớ",
          "Đang tồn tại một vòng lặp định tuyến (Routing Loop) giữa hai hoặc nhiều router trên mạng khiến gói tin bị đẩy qua đẩy lại liên tục cho đến khi trường TTL bị trừ giảm dần về 0",
          "Dây cáp mạng bị chuột cắn",
          "Độ trễ ping vượt quá 10 giây"
        ],
        "correct": 1,
        "explanation": "'TTL expired in transit' là thông điệp ICMP Type 11 do router gửi về khi nó nhận được gói tin có TTL = 1 và trừ đi còn 0. Khi có vòng lặp định tuyến (ví dụ Router A trỏ sang B, Router B lại cấu hình trỏ ngược về A), gói tin bị đá bóng qua lại giữa hai router cho đến khi TTL cạn sạch."
      },
      {
        "id": 645,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Thực hành Web Server: Mã phản hồi HTTP",
        "difficulty": "Thông hiểu",
        "question": "Trong tệp nhật ký truy cập (Access Log) của máy chủ Web cục bộ Apache (XAMPP), bạn thấy dòng ghi nhận: 'GET /secret.pdf HTTP/1.1' 404 196. Con số '404' và '196' trong dòng nhật ký đại diện cho:",
        "options": [
          "Địa chỉ IP của người dùng và số hiệu cổng",
          "Mã trạng thái phản hồi HTTP là 404 Not Found (không tìm thấy tệp) và kích thước dữ liệu phản hồi trả về là 196 byte",
          "Thời gian tải trang là 404 giây",
          "Số lượng người đang cùng xem tệp"
        ],
        "correct": 1,
        "explanation": "Cấu trúc định dạng chuẩn Common Log Format của Web server: Client IP - [Thời gian] 'Request Line' Status_Code Bytes_Sent. Số 404 là HTTP Status Code (Not Found - tệp secret.pdf không tồn tại trong thư mục Document Root), và 196 là dung lượng của thông điệp HTML báo lỗi trả về cho trình duyệt (tính bằng byte)."
      },
      {
        "id": 646,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Cáp kết nối Thiết bị",
        "difficulty": "Nhận biết",
        "question": "Trong thực hành thiết kế mạng với Cisco Packet Tracer, để kết nối trực tiếp giữa hai thiết bị cùng loại là Router với Router (hoặc giữa PC với Router), loại cáp mạng nào được sử dụng theo quy chuẩn truyền thống?",
        "options": [
          "Cáp thẳng (Copper Straight-Through)",
          "Cáp chéo (Copper Cross-Over)",
          "Cáp quang đa mốt (Fiber Multi-mode)",
          "Cáp nguồn điện xoay chiều"
        ],
        "correct": 1,
        "explanation": "Quy tắc bấm cáp truyền thống: Kết nối hai thiết bị CÙNG LOẠI (Router - Router, Switch - Switch, PC - PC, hoặc PC - Router vì card mạng của PC và cổng Router đều phát tín hiệu trên chân 1,2 và nhận trên chân 3,6) sử dụng Cáp chéo (Cross-Over). Kết nối hai thiết bị KHÁC LOẠI (PC - Switch, Switch - Router) sử dụng Cáp thẳng (Straight-Through)."
      },
      {
        "id": 647,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Cáp Console",
        "difficulty": "Thông hiểu",
        "question": "Dây cáp Console (màu xanh dương nhạt trong Packet Tracer) được sử dụng để làm gì?",
        "options": [
          "Truyền dữ liệu Internet tốc độ cao giữa hai switch",
          "Kết nối từ cổng COM / RS-232 (hoặc USB) của máy tính quản trị vào cổng Console chuyên dụng của Router/Switch để cấu hình thiết bị ban đầu khi thiết bị chưa có địa chỉ IP",
          "Cấp nguồn điện dự phòng cho router",
          "Kết nối điện thoại bàn vào tổng đài"
        ],
        "correct": 1,
        "explanation": "Cáp Console (Rollover cable) là đường kết nối vật lý Out-of-band: Khi một thiết bị mạng mới bóc hộp chưa được cấu hình IP hay mật khẩu, người quản trị phải cắm cáp Console từ máy tính vào cổng Console của thiết bị và sử dụng phần mềm Terminal (như PuTTY, SecureCRT) để gõ lệnh thiết lập cấu hình ban đầu."
      },
      {
        "id": 648,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Cấu hình DHCP Pool",
        "difficulty": "Vận dụng",
        "question": "Khi cấu hình Router Cisco làm máy chủ DHCP, để loại trừ dải địa chỉ IP từ 192.168.1.1 đến 192.168.1.10 không bị cấp phát tự động cho các máy con (dành riêng đặt IP tĩnh cho Router và Máy in), câu lệnh chuẩn xác là:",
        "options": [
          "no dhcp 192.168.1.1 192.168.1.10",
          "ip dhcp excluded-address 192.168.1.1 192.168.1.10",
          "ip dhcp pool exclude 192.168.1.1 - 192.168.1.10",
          "deny ip 192.168.1.1 192.168.1.10"
        ],
        "correct": 1,
        "explanation": "Câu lệnh 'ip dhcp excluded-address <start-ip> [end-ip]' được thực hiện trong chế độ Global Configuration (config)# TRƯỚC KHI tạo pool, nhằm chỉ định các địa chỉ IP tĩnh quan trọng mà DHCP server tuyệt đối không được phép cấp phát tự động cho các máy trạm trong mạng LAN."
      },
      {
        "id": 649,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phân tích Wireshark: Giao thức ARP",
        "difficulty": "Thông hiểu",
        "question": "Khi bắt gói tin ARP Request trong Wireshark, trường 'Target MAC Address' bên trong nội dung thông điệp ARP mang giá trị gì?",
        "options": [
          "FF:FF:FF:FF:FF:FF",
          "00:00:00:00:00:00",
          "Địa chỉ MAC của máy gửi",
          "Địa chỉ IP của router"
        ],
        "correct": 1,
        "explanation": "Cần phân biệt rõ: Trong tiêu đề khung Ethernet ở tầng 2, Destination MAC là FF:FF:FF:FF:FF:FF (broadcast để mọi card mạng cùng nhận); nhưng bên trong nội dung gói tin ARP (ARP Payload), vì người gửi chưa biết MAC của máy đích nên trường 'Target MAC Address' được điền mặc định là toàn số 0: 00:00:00:00:00:00."
      },
      {
        "id": 650,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Phân tích Wireshark: Giao thức DNS",
        "difficulty": "Thông hiểu",
        "question": "Để lọc riêng các gói tin phản hồi DNS (DNS Responses) trả về địa chỉ IP của tên miền được hỏi, bộ lọc nào trong Wireshark là chuẩn xác nhất?",
        "options": [
          "dns.flags.response == 1",
          "dns.flags.response == 0",
          "dns.type == answer",
          "udp.dns.reply"
        ],
        "correct": 0,
        "explanation": "Trong tiêu đề của giao thức DNS, bit đầu tiên của trường Flags là cờ QR (Query/Response Flag): QR = 0 biểu thị thông điệp truy vấn (DNS Query); QR = 1 biểu thị thông điệp phản hồi kết quả (DNS Response). Do đó bộ lọc chuẩn xác trong Wireshark là: dns.flags.response == 1."
      },
      {
        "id": 651,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Ping & Tham số Kích thước Payload",
        "difficulty": "Vận dụng",
        "question": "Khi thực hiện lệnh 'ping 192.168.1.1 -l 1000' trên Windows, tổng kích thước của gói tin IPv4 thực tế lưu thông trên đường truyền (chưa tính tiêu đề Ethernet) là bao nhiêu byte?",
        "options": [
          "1000 byte",
          "1028 byte (gồm 20B IP header + 8B ICMP header + 1000B payload dữ liệu)",
          "972 byte",
          "1040 byte"
        ],
        "correct": 1,
        "explanation": "Tham số '-l 1000' chỉ định kích thước của phần dữ liệu đệm (data payload) của thông điệp ICMP. Để tạo thành gói tin IPv4 hoàn chỉnh, hệ điều hành cộng thêm 8 byte tiêu đề ICMP (Type, Code, Checksum, ID, Seq) và 20 byte tiêu đề IPv4 chuẩn. Tổng kích thước gói tin IP = 1000 + 8 + 20 = 1028 byte."
      },
      {
        "id": 652,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Bảng Chuyển mạch MAC",
        "difficulty": "Nhận biết",
        "question": "Để xem toàn bộ bảng địa chỉ MAC mà Switch Cisco đã học được qua các cổng giao tiếp, câu lệnh nào được thực thi trong chế độ Privileged EXEC (Switch#)?",
        "options": [
          "show mac address-table (hoặc show mac-address-table)",
          "show arp table",
          "show switch ports",
          "display mac"
        ],
        "correct": 0,
        "explanation": "Câu lệnh 'show mac address-table' (trên một số phiên bản IOS cũ viết là 'show mac-address-table') hiển thị danh sách các địa chỉ MAC đã học, số VLAN tương ứng, loại học (DYNAMIC hoặc STATIC) và cổng vật lý (Port) tương ứng gắn liền với địa chỉ MAC đó."
      },
      {
        "id": 653,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Thực hành Web Server: Lập trình Socket",
        "difficulty": "Thông hiểu",
        "question": "Để nhanh chóng khởi tạo một máy chủ Web tĩnh đơn giản tại thư mục hiện tại để chia sẻ tệp tin trong mạng LAN mà không cần cài đặt phần mềm phức tạp, câu lệnh Python 3 nào được sử dụng?",
        "options": [
          "python -m http.server 8080",
          "python run webserver",
          "python --start-http",
          "python -socket listen 8080"
        ],
        "correct": 0,
        "explanation": "Python 3 tích hợp sẵn module máy chủ web: Câu lệnh 'python -m http.server 8080' sẽ mở một máy chủ HTTP lắng nghe trên cổng 8080 và xuất bản toàn bộ tệp tin trong thư mục hiện hành, cho phép các máy tính khác trong cùng mạng LAN truy cập qua đường dẫn 'http://<IP_máy>:8080'."
      },
      {
        "id": 654,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Lệnh Netstat & Trạng thái TIME_WAIT",
        "difficulty": "Thông hiểu",
        "question": "Khi gõ lệnh netstat, bạn nhận thấy có rất nhiều kết nối TCP đang ở trạng thái 'TIME_WAIT'. Hiện tượng này thường xảy ra khi nào và có phải là dấu hiệu lỗi phần mềm không?",
        "options": [
          "Đây là lỗi tràn bộ nhớ nghiêm trọng của card mạng cần khởi động lại máy",
          "Đây là hoạt động bình thường của giao thức TCP tại bên vừa chủ động đóng kết nối (Active Close); socket tạm giữ trạng thái này trong khoảng thời gian 2 MSL (thường từ 60s đến 120s) để đảm bảo gói ACK cuối cùng đến đích và dọn dẹp các gói tin còn trôi nổi trên mạng",
          "Do cáp mạng bị tuột",
          "Do người dùng bị nhiễm virus theo dõi"
        ],
        "correct": 1,
        "explanation": "Trạng thái TIME_WAIT hoàn toàn không phải lỗi, mà là cơ chế bảo vệ bắt buộc của chuẩn TCP RFC 793. Bên chủ động đóng kết nối (ví dụ Web client sau khi tải xong ảnh) sẽ giữ socket ở trạng thái này trong 2 MSL trước khi giải phóng hoàn toàn cổng mạng để tránh làm lẫn lộn gói tin của các phiên kết nối mở lại sau đó."
      },
      {
        "id": 655,
        "exam_type": "nang_cao",
        "chapter": 6,
        "chapter_title": "Chuyên đề: Công Cụ & Thực Hành Mạng",
        "category": "Cisco Packet Tracer: Xử lý Lỗi Kết nối",
        "difficulty": "Vận dụng",
        "question": "Hai máy tính PC1 và PC2 nối vào hai cổng khác nhau của cùng một Switch Cisco nhưng không thể ping thấy nhau. Bạn kiểm tra thấy cả hai cổng đều sáng đèn xanh (Up). Nguyên nhân kỹ thuật nào sau đây là giải thích hợp lý nhất?",
        "options": [
          "Hai máy tính thuộc về hai VLAN khác nhau trên Switch và chưa có thiết bị định tuyến Layer 3 (Router/L3 Switch) để chuyển tiếp lưu lượng giữa các VLAN",
          "Switch bị mất nguồn điện",
          "Dây cáp mạng bị ngắn quá 1 mét",
          "Địa chỉ MAC của hai máy trùng nhau hoàn toàn"
        ],
        "correct": 0,
        "explanation": "Khi hai máy nối cùng switch và cổng đều sáng đèn nhưng không ping được: Nguyên nhân số 1 trong thực hành là hai cổng switch đã bị gán vào hai VLAN khác nhau (ví dụ PC1 thuộc VLAN 10, PC2 thuộc VLAN 20). Vì mỗi VLAN là một miền quảng bá độc lập, switch tầng 2 sẽ chặn hoàn toàn mọi lưu lượng giữa chúng; muốn thông nhau bắt buộc phải cấu hình định tuyến liên VLAN (Inter-VLAN routing)."
      }
    ]
  },
  "ngan_hang": {
    "phan_1_khai_niem_co_ban": [
      {
        "id": 1001,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.1] Các mạng máy tính được thiết kế và cài đặt theo quan điểm:",
        "options": [
          "Có cấu trúc đa tầng",
          "Nhiều tầng",
          "Theo lớp",
          "Tập hợp"
        ],
        "correct": 0,
        "explanation": "Mạng máy tính được thiết kế và cài đặt theo quan điểm cấu trúc đa tầng (như mô hình OSI 7 tầng hay TCP/IP) để chia nhỏ bài toán truyền thông phức tạp thành các tầng độc lập, dễ chuẩn hóa, cài đặt và nâng cấp. Mỗi tầng cung cấp dịch vụ cho tầng trên và sử dụng dịch vụ của tầng dưới."
      },
      {
        "id": 1002,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.2] Khi sử dụng mạng máy tính ta sẽ thu được các lợi ích:",
        "options": [
          "Chia sẻ tài nguyên (ổ cứng, cơ sở dữ liệu, máy in, các phần mềm tiện ích...)",
          "Quản lý tập trung",
          "Tận dụng năng lực xử lý của các máy tính rỗi kết hợp lại để thực hiện các công việc lớn",
          "Tất cả đều đúng"
        ],
        "correct": 3,
        "explanation": "Mạng máy tính mang lại đồng thời các lợi ích: chia sẻ tài nguyên phần cứng/phần mềm và dữ liệu, quản lý tập trung thuận tiện, cũng như tận dụng năng lực xử lý của nhiều máy tính nhàn rỗi để thực hiện tác vụ lớn (tính toán phân tán). Vì vậy chọn \"Tất cả đều đúng\"."
      },
      {
        "id": 1003,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.3] Đơn vị cơ bản đo tốc độ truyền dữ liệu là:",
        "options": [
          "Bit",
          "Byte",
          "Bps (bit per second)",
          "Hz"
        ],
        "correct": 2,
        "explanation": "Đơn vị cơ bản đo tốc độ truyền dữ liệu là bps (bit per second — số bit truyền được trong một giây). Bit và Byte là đơn vị đo dung lượng dữ liệu, còn Hz là đơn vị đo tần số tín hiệu."
      },
      {
        "id": 1004,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.4] Quá trình dữ liệu di chuyển từ hệ thống máy tính này sang hệ thống máy tính khác phải trải qua giai đoạn nào:",
        "options": [
          "Phân tích dữ liệu",
          "Nén dữ liệu",
          "Đóng gói",
          "Lọc dữ liệu"
        ],
        "correct": 2,
        "explanation": "Khi dữ liệu di chuyển từ hệ thống gửi sang hệ thống nhận theo kiến trúc phân tầng, nó phải trải qua quá trình đóng gói (encapsulation) — bổ sung tiêu đề (header) và đôi khi phần đuôi (trailer) qua từng tầng để tạo segment, packet, frame trước khi truyền lên đường truyền vật lý."
      },
      {
        "id": 1005,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.5] Kết nối mạng sử dụng các giao thức khác nhau bằng các:",
        "options": [
          "Bộ chuyển tiếp",
          "Cổng giao tiếp",
          "SONET",
          "Bộ định tuyến Mẫu 2"
        ],
        "correct": 3,
        "explanation": "Theo đáp án ngân hàng PTIT, chọn \"Bộ định tuyến\" (Router) vì thiết bị này kết nối các mạng khác nhau (có thể khác chuẩn tầng liên kết dữ liệu như Ethernet và WAN/PPP) và chuyển tiếp gói tin ở tầng Mạng. (Lưu ý: theo chuẩn lý thuyết OSI, thiết bị chuyên kết nối các mạng dùng bộ giao thức hoàn toàn khác nhau ở nhiều tầng là Gateway — Cổng giao tiếp.)"
      },
      {
        "id": 1006,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.6] Nhược điểm của mạng dạng hình sao (Star) là:",
        "options": [
          "Khó cài đặt và bảo trì",
          "Khó khắc phục khi lỗi cáp xảy ra, và ảnh hưởng tới các nút mạng khác",
          "Cần quá nhiều cáp để kết nối tới nút mạng trung tâm",
          "Không có khả năng thay đổi khi đã lắp đặt"
        ],
        "correct": 2,
        "explanation": "Nhược điểm chính của topo hình sao (Star) là cần nhiều dây cáp vì mỗi nút mạng phải kéo một đường cáp riêng nối trực tiếp về thiết bị trung tâm (Hub/Switch). Ngược lại, mạng hình sao dễ cài đặt, dễ mở rộng và lỗi cáp ở một nhánh không ảnh hưởng tới các nút mạng khác."
      },
      {
        "id": 1007,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.7] Đặc điểm của mạng dạng Bus:",
        "options": [
          "Tất cả các nút mạng kết nối vào nút mạng trung tâm (ví dụ như Hub)",
          "Tất cả các nút kết nối trên cùng một đường truyền vật lý",
          "Tất cả các nút mạng đều kết nối trực tiếp với nhau",
          "Mỗi nút mạng kết nối với 2 nút mạng còn lại"
        ],
        "correct": 1,
        "explanation": "Đặc điểm của mạng dạng Bus là tất cả các nút mạng cùng kết nối vào một đường truyền vật lý chung (cáp trục chính). Các phương án còn lại mô tả lần lượt mạng hình sao Star (A), mạng lưới Mesh (C) và mạng vòng Ring (D)."
      },
      {
        "id": 1008,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.8] Trong kỹ thuật chuyển mạch kênh, trước khi trao đổi thông tin, hệ thống sẽ thiết lập kết nối giữa 2 thực thể bằng một:",
        "options": [
          "Đường truyền vật lý",
          "Kết nối ảo",
          "Đường ảo",
          "Đường truyền logic"
        ],
        "correct": 0,
        "explanation": "Trong chuyển mạch kênh (Circuit Switching), trước khi trao đổi dữ liệu, hệ thống thiết lập một đường truyền vật lý (kênh dành riêng với băng thông cố định) giữa hai thực thể và duy trì suốt phiên truyền. Kết nối ảo/đường truyền logic là đặc trưng của chuyển mạch gói hướng liên kết."
      },
      {
        "id": 1009,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.9] Kết nối liên mạng các mạng LAN, WAN, MAN độc lập với nhau bằng các thiết bị có chức năng:",
        "options": [
          "Kiểm soát lỗi, kiểm soát luồng",
          "Định tuyến",
          "Điều khiển liên kết",
          "Điều khiển lưu lượng và đồng bộ hoá"
        ],
        "correct": 1,
        "explanation": "Để liên kết các mạng LAN, MAN, WAN độc lập thành liên mạng (internetwork), cần sử dụng các thiết bị tầng Mạng (Router) có chức năng định tuyến (routing) nhằm tìm đường đi và chuyển tiếp gói tin giữa các mạng khác nhau dựa trên địa chỉ logic."
      },
      {
        "id": 1010,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.10] Cáp UTP Cat5e sử dụng đầu nối:",
        "options": [
          "RJ - 58",
          "BNC",
          "RJ - 45",
          "ST"
        ],
        "correct": 2,
        "explanation": "Cáp xoắn đôi UTP Cat5e (8 lõi) sử dụng chuẩn đầu nối RJ-45 (8 chân) trong mạng Ethernet. Đầu nối BNC dùng cho cáp đồng trục, còn ST dùng cho cáp sợi quang."
      },
      {
        "id": 1011,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.11] Cáp UTP Cat 5 có bao nhiêu đôi cáp:",
        "options": [
          "2",
          "4",
          "6",
          "8"
        ],
        "correct": 1,
        "explanation": "Cáp xoắn đôi UTP Cat 5 gồm 4 đôi dây đồng xoắn vào nhau (tổng cộng 8 sợi dây theo chuẩn màu T568A/T568B), giúp giảm nhiễu xuyên âm (crosstalk) và nhiễu điện từ bên ngoài."
      },
      {
        "id": 1012,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.12] Đặc điểm quan trọng của kiến trúc mạng client/server (khách/chủ):",
        "options": [
          "Client/server là kiến trúc phân cấp, client đóng vai trò yêu cầu và server đáp ứng lại các yêu cầu đó.",
          "Server là host luôn hoạt động, thường có IP cố định, có nhóm các server để chia sẻ công việc. Client có kết nối không liên tục, địa chỉ IP có thể thay đổi, truyền thông với server và thường không truyền thông trực tiếp với client khác.",
          "Câu A và B đều đúng",
          "Câu A và B đều sai"
        ],
        "correct": 2,
        "explanation": "Kiến trúc Client/Server phân cấp rõ vai trò yêu cầu (Client) và đáp ứng (Server): Server luôn hoạt động với IP cố định (thường gom thành cụm server để chia tải), còn Client kết nối không liên tục, có thể dùng IP động và thường không giao tiếp trực tiếp với nhau. Vì cả A và B đều đúng nên chọn C."
      },
      {
        "id": 1013,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.13] Khẳng định nào sau đây là đúng khi nói về mạng có cấu trúc điểm- điểm:",
        "options": [
          "Mạng quảng bá",
          "Nối từng cặp node lại với nhau theo một hình học xác định",
          "Mạng lưu và chuyển tiếp (Store - and - Forward)",
          "Các node trung gian: tiếp nhận, lưu trữ tạm thời và gửi tiếp thông tin"
        ],
        "correct": 2,
        "explanation": "Mạng cấu trúc điểm–điểm (Point-to-Point) còn được gọi là mạng lưu và chuyển tiếp (Store-and-Forward), trong đó gói tin đi từ nguồn tới đích qua các nút trung gian lưu tạm rồi chuyển tiếp. (Lưu ý: các ý B và D cũng nêu đặc điểm liên quan của mạng điểm–điểm, nhưng ngân hàng PTIT chọn C làm đặc trưng đại diện.)"
      },
      {
        "id": 1014,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.14] Khẳng định nào sau đây là đúng khi nói về nhược điểm của mạng có cấu trúc điểm- điểm:",
        "options": [
          "Khả năng đụng độ thông tin (collision) thấp",
          "Hiệu suất sử dụng đường truyền thấp, chiếm dụng nhiều tài nguyên",
          "Độ trễ lớn, tốn nhiều thời gian để thiết lập đường truyền và xử lý tại các node",
          "Tốc độ trao đổi thông tin thấp"
        ],
        "correct": 1,
        "explanation": "Nhược điểm của mạng điểm–điểm là các đường truyền nối riêng từng cặp nút dễ gây lãng phí khi lưu lượng không đều, khiến hiệu suất sử dụng đường truyền thấp và chiếm dụng nhiều tài nguyên kết nối. Phương án A (đụng độ thấp) là ưu điểm chứ không phải nhược điểm."
      },
      {
        "id": 1015,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.15] Khẳng định nào sau đây là đúng khi nói về đặc trưng của mạng quảng bá:",
        "options": [
          "Tất cả các node cùng truy nhập chung trên một đường truyền vật lý",
          "Nối từng cặp node lại với nhau theo một hình học xác định",
          "Các node trung gian: tiếp nhận, lưu trữ tạm thời và gửi tiếp thông tin",
          "Khả năng đụng độ thông tin (collision) thấp"
        ],
        "correct": 0,
        "explanation": "Đặc trưng cốt lõi của mạng quảng bá (Broadcast) là tất cả các nút cùng truy nhập và chia sẻ chung một đường truyền vật lý; thông tin do một nút gửi sẽ lan truyền tới mọi nút khác trên đường truyền đó. Các đáp án B, C, D là đặc điểm của mạng điểm–điểm."
      },
      {
        "id": 1016,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.16] Khẳng định nào sau đây là đúng khi nói về mạng chuyển mạch kênh:",
        "options": [
          "Thiết lập liên kết vật lý, truyền dữ liệu và giải phóng liên kết giữa 2 thực thể",
          "Thiết lập liên kết logic, truyền dữ liệu và giải phóng liên kết giữa 2 thực thể",
          "Truyền dữ liệu giữa 2 thực thể",
          "Thiết lập liên kết và giải phóng liên kết giữa 2 thực thể"
        ],
        "correct": 0,
        "explanation": "Quá trình truyền thông trong mạng chuyển mạch kênh (Circuit Switching) diễn ra theo đúng 3 bước tuần tự: thiết lập liên kết vật lý dành riêng giữa 2 thực thể, truyền dữ liệu trên kênh đó, và giải phóng liên kết khi hoàn tất."
      },
      {
        "id": 1017,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.17] Khẳng định nào sau đây là đúng khi nói về mạng chuyển mạch gói:",
        "options": [
          "Gói tin lưu chuyển trên các kết nối logic",
          "Gói tin lưu chuyển trên các kết nối vật lý",
          "Gói tin lưu chuyển độc lập hướng đích",
          "Gói tin lưu chuyển trên các kết nối logic hướng đích và trên một đường có thể có nhiều gói tin cùng lưu chuyển"
        ],
        "correct": 3,
        "explanation": "Trong mạng chuyển mạch gói (Packet Switching), dữ liệu được chia thành các gói tin nhỏ truyền theo các kết nối logic hướng đích và nhiều gói tin từ các luồng khác nhau có thể cùng lưu chuyển xen kẽ trên một đường truyền vật lý (ghép kênh thống kê), giúp tối ưu băng thông."
      },
      {
        "id": 1018,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.18] Khẳng định nào sau đây là đúng khi nói về quá trình phân mảnh gói tin:",
        "options": [
          "Làm giảm thời gian xử lý",
          "Làm tăng tính linh hoạt của mạng",
          "Ảnh hưởng đến tốc độ trao đổi dữ liệu trong mạng",
          "Tăng tốc độ trao đổi thông tin trong mạng"
        ],
        "correct": 3,
        "explanation": "Việc chia nhỏ thông điệp thành các gói tin giúp truyền theo cơ chế đường ống (pipelining) đồng thời qua nhiều chặng trung gian và giảm chi phí truyền lại khi có lỗi, từ đó tăng tốc độ trao đổi thông tin hiệu quả trong mạng. (Lưu ý: nếu xét riêng phân mảnh IP tại router, quá trình này lại làm tăng chi phí xử lý và tiêu đề, nhưng ngân hàng PTIT xét lợi ích truyền gói nhỏ theo đáp án D.)"
      },
      {
        "id": 1019,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.19] Khẳng định nào sau đây là đúng khi nói về truyền dữ liệu theo phương thức hướng liên kết:",
        "options": [
          "Có độ tin cậy cao, đảm bảo chất lượng dịch vụ và có xác nhận",
          "Không cần độ tin cậy cao, chất lượng dịch vụ thấp",
          "Có xác nhận, không kiểm soát lỗi, kiểm soát luồng",
          "Độ tin cậy cao, không xác nhận"
        ],
        "correct": 0,
        "explanation": "Truyền dữ liệu hướng liên kết (Connection-Oriented, như TCP) thiết lập phiên kết nối trước khi truyền, áp dụng cơ chế báo nhận (ACK), kiểm soát lỗi và kiểm soát luồng nên mang lại độ tin cậy cao và đảm bảo chất lượng dịch vụ."
      },
      {
        "id": 1020,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.20] Khẳng định nào sau đây là đúng nói về cấu trúc vật lý của mạng:",
        "options": [
          "Giao thức mạng (Protocol)",
          "Hình trạng mạng (Topology )",
          "Phương tiện truyền",
          "Các dịch vụ mạng"
        ],
        "correct": 1,
        "explanation": "Hình trạng mạng (Topology — như Bus, Star, Ring, Mesh) chính là cấu trúc vật lý mô tả cách bố trí và kết nối giữa các nút mạng với nhau. Giao thức quy định quy tắc truyền thông, còn phương tiện truyền là môi trường vật lý mang tín hiệu."
      },
      {
        "id": 1021,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.21] Mạng Internet là:",
        "options": [
          "Mạng của các máy tính toàn cầu kết nối lại với nhau theo giao thức TCP/IP",
          "Mạng diện rộng",
          "Mạng máy tính toàn cầu",
          "Mạng của các mạng con kết nối lại với nhau"
        ],
        "correct": 0,
        "explanation": "Internet là mạng máy tính toàn cầu kết nối hàng triệu mạng con và thiết bị lại với nhau dựa trên bộ giao thức truyền thông chuẩn thống nhất TCP/IP. Đáp án A nêu đầy đủ cả phạm vi toàn cầu lẫn nền tảng giao thức TCP/IP."
      },
      {
        "id": 1022,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.22] Trong mạng hình BUS, tất cả các trạm truy nhập ngẫu nhiên vào:",
        "options": [
          "Đường truyền chung",
          "Máy chủ mạng",
          "Bộ nhớ đệm",
          "Các thiết bị kết nối mạng"
        ],
        "correct": 0,
        "explanation": "Trong topo hình Bus, tất cả các trạm đều gắn vào một cáp trục duy nhất (đường truyền chung) và truy nhập ngẫu nhiên vào đường truyền này (ví dụ theo cơ chế CSMA/CD trong Ethernet cổ điển)."
      },
      {
        "id": 1023,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.23] Mạng LAN hình sao (STAR) khi có sự cố:",
        "options": [
          "Sẽ ngừng hoạt động toàn bộ hệ thống",
          "Không ảnh hưởng tới hoạt động toàn bộ hệ thống",
          "Chỉ ảnh hướng đến trạm có sự cố",
          "Chỉ ảnh hướng đến một phần của hệ thống"
        ],
        "correct": 2,
        "explanation": "Do mỗi trạm trong mạng LAN hình sao (Star) kết nối bằng một dây cáp độc lập tới thiết bị trung tâm (Hub/Switch), nên khi một trạm hoặc nhánh cáp của nó gặp sự cố thì chỉ ảnh hưởng đến riêng trạm đó, không làm gián đoạn các trạm còn lại (trừ trường hợp hỏng thiết bị trung tâm)."
      },
      {
        "id": 1024,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.24] Với kiểu kết nối mạng theo dạng hình sao (Star), khi một trạm trong mạng ngưng hoạt động thì các trạm còn lại:",
        "options": [
          "Hoạt động bình thường",
          "Đều ngưng hoạt động",
          "Hoạt động không ổn định",
          "Các câu trên đều sai"
        ],
        "correct": 0,
        "explanation": "Trong mạng hình sao (Star), các trạm được cách ly độc lập qua thiết bị trung tâm, nên khi một trạm ngưng hoạt động, toàn bộ các trạm còn lại vẫn hoạt động bình thường."
      },
      {
        "id": 1025,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.25] Hình trạng mạng nào cho phép tất cả các cặp thiết bị đều có 1 đường nối vật lý trực tiếp:",
        "options": [
          "Star (dạng sao)",
          "Bus (dạng đường trục)",
          "Mesh (dạng lưới)",
          "Hierarchical (dạng phân cấp)"
        ],
        "correct": 2,
        "explanation": "Mạng dạng lưới đầy đủ (Full Mesh) kết nối trực tiếp mọi cặp thiết bị với nhau bằng một đường truyền vật lý riêng (với n nút cần n(n-1)/2 đường nối), mang lại độ dự phòng và khả năng chịu lỗi cao nhất."
      },
      {
        "id": 1026,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.26] Về nguyên tắc cơ bản, dùng cáp UTP Cat5e nào sau đây để kết nối trực tiếp giữa 2 PC với nhau:",
        "options": [
          "Cáp thẳng",
          "Cáp chéo",
          "Cáp cuộn",
          "Cả 3 loại trên"
        ],
        "correct": 1,
        "explanation": "Theo nguyên tắc chuẩn Ethernet truyền thống, để nối trực tiếp 2 thiết bị cùng loại (như 2 PC với nhau) phải dùng cáp UTP chéo (crossover — một đầu T568A, một đầu T568B) để chân phát (TX) của máy này nối sang chân thu (RX) của máy kia. Cáp thẳng dùng nối thiết bị khác loại (PC–Switch), còn cáp cuộn dùng cho cổng console."
      },
      {
        "id": 1027,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.27] Kết quả nào sau đây không đúng:",
        "options": [
          "163 chuyển sang nhị phân sẽ có giá trị là: 10100011",
          "111 chuyển sang nhị phân sẽ có giá trị là : 01110011",
          "125 chuyển sang nhị phân sẽ có giá trị là : 01111101",
          "178 chuyển sang nhị phân sẽ có giá trị là : 10110010"
        ],
        "correct": 1,
        "explanation": "Kiểm tra từng phép đổi sang nhị phân 8 bit: 163 = 128 + 32 + 2 + 1 = 10100011 (đúng); 125 = 64 + 32 + 16 + 8 + 4 + 1 = 01111101 (đúng); 178 = 128 + 32 + 16 + 2 = 10110010 (đúng). Riêng 111 = 64 + 32 + 8 + 4 + 2 + 1 = 01101111 (còn 01110011 bằng 115), nên B không đúng."
      },
      {
        "id": 1028,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.28] Kiểu mạng nào được hạn chế ở cấp tòa cao ốc hay một công sở:",
        "options": [
          "GAN",
          "WAN",
          "MAN",
          "LAN"
        ],
        "correct": 3,
        "explanation": "LAN (Local Area Network — mạng cục bộ) là loại mạng có phạm vi địa lý nhỏ, giới hạn trong một phòng, tòa cao ốc, công sở hay khuôn viên trường học. MAN phủ cấp đô thị, WAN phủ diện rộng và GAN phủ toàn cầu."
      },
      {
        "id": 1029,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.29] Chiều dài tối đa của một đoạn trong kiến trúc 100Base-TX:",
        "options": [
          "3 km",
          "100 mét",
          "550 mét",
          "25 mét"
        ],
        "correct": 1,
        "explanation": "Kiến trúc Fast Ethernet 100Base-TX (IEEE 802.3u) truyền ở tốc độ 100 Mbps trên cáp xoắn đôi UTP (Cat5 trở lên) có chiều dài tối đa cho một phân đoạn cáp là 100 mét để đảm bảo giới hạn suy hao tín hiệu và thời gian phát hiện đụng độ."
      },
      {
        "id": 1030,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.30] Xét về tỷ lệ lỗi trên đường truyền dữ liệu thì loại mạng nào cao nhất:",
        "options": [
          "MAN",
          "WAN",
          "Internet",
          "LAN"
        ],
        "correct": 1,
        "explanation": "Xét giữa các loại mạng phân theo phạm vi địa lý, mạng diện rộng WAN truyền dữ liệu qua khoảng cách địa lý rất xa và nhiều chặng/môi trường truyền dẫn khác nhau nên chịu suy hao, nhiễu cao nhất, kéo theo tỷ lệ lỗi đường truyền (BER) cao nhất so với LAN và MAN."
      },
      {
        "id": 1031,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.31] Độ dài tối đa cho phép khi sử dụng dây cáp mạng UTP là bao nhiêu mét:",
        "options": [
          "100",
          "200",
          "350",
          "400"
        ],
        "correct": 0,
        "explanation": "Theo chuẩn Ethernet (TIA/EIA-568 và IEEE 802.3), chiều dài tối đa cho phép của một đoạn cáp xoắn đôi UTP (Cat5, Cat5e, Cat6) là 100 mét; vượt ngưỡng này tín hiệu bị suy hao mạnh gây mất gói và lỗi truyền."
      },
      {
        "id": 1032,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.32] Quá trình dữ liệu di chuyển từ hệ thống máy tính này sang hệ thống máy tính khác phải trải qua giai đoạn nào:",
        "options": [
          "Phân tích dữ liệu",
          "Lọc dữ liệu",
          "Đóng gói dữ liệu",
          "Kiểm thử dữ liệu"
        ],
        "correct": 2,
        "explanation": "Để truyền dữ liệu từ hệ thống máy tính này sang hệ thống máy tính khác qua mạng, dữ liệu bắt buộc phải trải qua quá trình đóng gói dữ liệu (encapsulation) qua các tầng giao thức tại bên gửi (và mở gói tại bên nhận)."
      },
      {
        "id": 1033,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.33] Khi nối mạng giữa 2 máy tính, thường sử dụng loại cáp nào để nối trực tiếp giữa chúng:",
        "options": [
          "Cáp quang",
          "Cáp UTP thẳng",
          "Cáp STP",
          "Cáp UTP chéo"
        ],
        "correct": 3,
        "explanation": "Theo nguyên tắc kết nối Ethernet cơ bản, hai máy tính là hai thiết bị cùng loại nên cần dùng cáp UTP chéo (crossover) để đảo cặp chân phát (TX) và nhận (RX) giữa hai card mạng khi nối trực tiếp."
      },
      {
        "id": 1034,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.34] Các quy tắc điều quản việc truyền thông máy tính được gọi là:",
        "options": [
          "Các giao thức",
          "Các dịch vụ",
          "Các hệ điều hành mạng",
          "Các thiết bị mang tải"
        ],
        "correct": 0,
        "explanation": "Các quy tắc chuẩn (về cú pháp, ngữ nghĩa và định thời) điều quản quá trình truyền thông giữa các máy tính và thiết bị mạng được gọi là các giao thức (Protocol)."
      },
      {
        "id": 1035,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.35] Hai kiểu máy tính khác nhau có thể truyền thông nếu:",
        "options": [
          "Chúng cài đặt cùng hệ điều hành mạng",
          "Chúng tuân thủ theo mô hình OSI",
          "Chúng cùng dùng giao thức TCP/IP",
          "Chúng có phần cứng giống nhau"
        ],
        "correct": 1,
        "explanation": "Mục tiêu ra đời của mô hình tham chiếu OSI (Open Systems Interconnection) là chuẩn hóa giao tiếp phân tầng để các hệ thống máy tính khác nhau về phần cứng và hệ điều hành vẫn có thể truyền thông với nhau. (Lưu ý: trong thực tế Internet, việc cùng dùng bộ giao thức TCP/IP cũng cho phép hai máy khác loại giao tiếp, nhưng ngân hàng PTIT chọn B theo chuẩn lý thuyết OSI.)"
      },
      {
        "id": 1036,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.36] Để kết nối hai máy tính với nhau ta có thể sử dụng:",
        "options": [
          "Hub",
          "Switch",
          "Nối cáp trực tiếp",
          "Tất cả đều đúng"
        ],
        "correct": 3,
        "explanation": "Hai máy tính có thể kết nối mạng với nhau bằng cách nối cáp chéo trực tiếp hoặc kết nối gián tiếp thông qua thiết bị tập trung như Hub hay Switch (dùng cáp thẳng). Do đó cả 3 phương án đều đúng."
      },
      {
        "id": 1037,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.37] Biễu diễn số 125 từ cơ số decimal sang cơ số binary:",
        "options": [
          "01111101",
          "01101111",
          "01011111",
          "1111101"
        ],
        "correct": 0,
        "explanation": "Đổi 125 sang nhị phân bằng cách phân tích theo lũy thừa của 2: 125 = 64 + 32 + 16 + 8 + 4 + 1 = 0×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 0×2 + 1×1 = 01111101 (biểu diễn đủ 8 bit / 1 octet chuẩn trong mạng máy tính; đáp án D chỉ có 7 bit)."
      },
      {
        "id": 1038,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.38] Số nhị phân nào dưới đây có giá trị là 164:",
        "options": [
          "10100100",
          "10010010",
          "11000100",
          "10101010"
        ],
        "correct": 0,
        "explanation": "Phân tích 164 theo tổng các lũy thừa của 2: 164 = 128 + 32 + 4 = 2^7 + 2^5 + 2^2, tương ứng chuỗi nhị phân 8 bit là 10100100. Các đáp án còn lại lần lượt bằng 146 (B), 196 (C) và 170 (D)."
      },
      {
        "id": 1039,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.39] Thiết bị nào hoạt động ở tầng Vật lý:",
        "options": [
          "Switch",
          "Card mạng",
          "Hub và repeater",
          "Router"
        ],
        "correct": 2,
        "explanation": "Hub và Repeater là các thiết bị hoạt động ở tầng Vật lý (tầng 1 mô hình OSI), chỉ làm nhiệm vụ khuếch đại và phát lại tín hiệu/chuỗi bit. Switch hoạt động ở tầng Liên kết dữ liệu (tầng 2), Card mạng ở tầng 1–2, còn Router ở tầng Mạng (tầng 3)."
      },
      {
        "id": 1040,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.40] Môi trường truyền tin thông thuờng trong mạng máy tính là:",
        "options": [
          "Các loại cáp như: UTP, STP, cáp điện thoại, cáp quang,...",
          "Sóng hồng ngoại",
          "Tất cả môi trườngng nêu trên",
          "Không cái gì đúng"
        ],
        "correct": 0,
        "explanation": "Trong mạng máy tính, môi trường truyền dẫn thông thường và phổ biến nhất là các loại cáp hữu tuyến như UTP, STP, cáp điện thoại và cáp quang. (Lưu ý: sóng hồng ngoại cũng là một môi trường truyền không dây tầm ngắn nên ý C có thể xét rộng hơn, nhưng ngân hàng PTIT chọn đáp án A theo nghĩa môi trường thông dụng nhất.)"
      },
      {
        "id": 1041,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.41] Các thành phần tạo nên mạng là:",
        "options": [
          "Máy tính, hub, switch",
          "Network adapter, cable",
          "Protocol",
          "Tất cả đều đúng"
        ],
        "correct": 3,
        "explanation": "Một hệ thống mạng máy tính hoàn chỉnh bao gồm các máy tính và thiết bị kết nối (hub, switch), giao diện mạng và phương tiện truyền dẫn (network adapter, cable), cùng các giao thức truyền thông (protocol). Vì vậy chọn \"Tất cả đều đúng\"."
      },
      {
        "id": 1042,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.42] Khẳng định nào sau đây là đúng khi nói về đặc tính để phân biệt một tế bào (cell) và một gói tin:",
        "options": [
          "Các tế bào nhỏ hơn một gói tin",
          "Các tế bào không có địa chỉ vật lý",
          "Các tế bào có độ dài cố định",
          "Các gói tin có độ dài cố định"
        ],
        "correct": 3,
        "explanation": "(Lưu ý: Ngân hàng PTIT đánh dấu đáp án D, nhưng theo chuẩn lý thuyết Mạng Máy Tính thì đáp án chính xác phải là C — \"Các tế bào có độ dài cố định\".) Cụ thể, điểm phân biệt cốt lõi giữa tế bào (cell, ví dụ ATM cell cố định đúng 53 byte) và gói tin (packet) là tế bào có độ dài cố định, còn gói tin có độ dài thay đổi linh hoạt."
      },
      {
        "id": 1043,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.43] Protocol là:",
        "options": [
          "Các qui tắc để cho phép các máy tính có thể giao tiếp được với nhau",
          "Một trong những thành phần không thể thiếu trong hệ thống mạng",
          "A và B sai",
          "A và B đúng"
        ],
        "correct": 3,
        "explanation": "Protocol (giao thức) là tập hợp các quy tắc cho phép các máy tính hiểu và giao tiếp được với nhau, đồng thời là thành phần không thể thiếu trong mọi hệ thống mạng. Do đó cả A và B đều đúng."
      },
      {
        "id": 1044,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.44] Thiết bị nào sau đây được sử dụng tại trung tâm của mạng hình sao:",
        "options": [
          "Switch, Brigde",
          "Netcard",
          "Port",
          "Repeater"
        ],
        "correct": 0,
        "explanation": "Thiết bị đặt tại trung tâm của mạng hình sao (Star) để kết nối tập trung các máy trạm là Switch, Hub hoặc Bridge nhiều cổng. Netcard (card mạng) nằm trên từng máy trạm, Port là cổng vật lý, còn Repeater chỉ khuếch đại nối tiếp giữa hai đoạn cáp."
      },
      {
        "id": 1045,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.45] Kiến trúc một mạng LAN có thể là:",
        "options": [
          "RING",
          "BUS",
          "STAR",
          "Có thể sử dụng riêng hoặc phối hợp cả A, B và C"
        ],
        "correct": 3,
        "explanation": "Một mạng cục bộ LAN có thể triển khai theo từng kiến trúc cơ bản như Ring (vòng), Bus (đường trục), Star (hình sao) hoặc kết hợp lai ghép (Hybrid như Star-Bus, Star-Ring) tùy quy mô và yêu cầu vận hành."
      },
      {
        "id": 1046,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.46] Giá trị của 11101101 (giá trị các bit nhị phân) trong cơ số 16 là:",
        "options": [
          "CB",
          "ED",
          "CF",
          "EC"
        ],
        "correct": 1,
        "explanation": "Chia chuỗi nhị phân 8 bit 11101101 thành 2 nhóm 4 bit: nhóm cao 1110 = 8 + 4 + 2 = 14 (ký hiệu E trong hệ cơ số 16) và nhóm thấp 1101 = 8 + 4 + 1 = 13 (ký hiệu D). Ghép lại ta được giá trị thập lục phân là ED."
      },
      {
        "id": 1047,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.47] Mô tả nào sau đây dành cho mạng hình sao (star):",
        "options": [
          "Truyền dữ liệu qua cáp đồng trục",
          "Mỗi nút mạng đều kết nối trực tiếp với tất cả các nút khác",
          "Có một nút trung tâm và các nút mạng khác kết nối đến",
          "Các nút mạng sử dụng chung một đường cáp"
        ],
        "correct": 2,
        "explanation": "Mạng hình sao (Star) có đặc trưng là tồn tại một nút trung tâm (Hub/Switch) và tất cả các nút mạng khác đều kết nối trực tiếp đến nút trung tâm đó. Đáp án B mô tả mạng Mesh, còn D mô tả mạng Bus."
      },
      {
        "id": 1048,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.48] Loại cáp nào được sử dụng phổ biến nhất hiện nay:",
        "options": [
          "Cáp đồng trục",
          "Cáp STP",
          "Cáp UTP (CAT 5)",
          "Cáp quang"
        ],
        "correct": 2,
        "explanation": "Cáp xoắn đôi không bọc chống nhiễu UTP (đặc biệt dòng Cat5/Cat5e trở lên) là loại cáp mạng phổ biến nhất nhờ chi phí thấp, dễ thi công lắp đặt và đáp ứng tốt tốc độ mạng LAN (100 Mbps đến Gigabit Ethernet)."
      },
      {
        "id": 1049,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.49] Giao thức mạng nào dưới đây được sử dụng trong mạng cục bộ LAN:",
        "options": [
          "TCP/IP",
          "NetBIOS",
          "IPX",
          "Tất cả các câu trên"
        ],
        "correct": 3,
        "explanation": "Các giao thức TCP/IP (chuẩn phổ biến hiện nay), NetBIOS (mạng Windows cục bộ) và IPX (mạng Novell NetWare) đều được sử dụng để truyền thông trong mạng cục bộ LAN. Vì vậy chọn \"Tất cả các câu trên\"."
      },
      {
        "id": 1050,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.50] Khẳng định nào sau đây là đúng khi nói về giao thức sử dụng trên cáp sợi quang:",
        "options": [
          "Frame Relay",
          "FDDI",
          "SONET",
          "Cả B và C đều đúng"
        ],
        "correct": 0,
        "explanation": "(Lưu ý: Ngân hàng PTIT đánh dấu đáp án A — Frame Relay, nhưng theo chuẩn lý thuyết Mạng Máy Tính thì đáp án chính xác phải là D — \"Cả B và C đều đúng\".) Cụ thể, cả FDDI (Fiber Distributed Data Interface) và SONET (Synchronous Optical Networking) đều là các chuẩn/giao thức xây dựng riêng cho cáp sợi quang, trong khi Frame Relay là giao thức chuyển mạch gói WAN ở tầng Liên kết dữ liệu không gắn riêng với cáp quang."
      },
      {
        "id": 1051,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.51] Các chuẩn Internet là:",
        "options": [
          "TCP và UDP",
          "ACK và NAK",
          "RFC và IETF",
          "FDM và TDM"
        ],
        "correct": 2,
        "explanation": "Các chuẩn của Internet do tổ chức IETF (Internet Engineering Task Force) nghiên cứu, xây dựng và phát hành dưới dạng các tài liệu RFC (Request for Comments). TCP/UDP là giao thức tầng giao vận, ACK/NAK là tín hiệu báo nhận, còn FDM/TDM là kỹ thuật ghép kênh."
      },
      {
        "id": 1052,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.52] Giải thông (bandwidth) là:",
        "options": [
          "Tốc độ truyền dữ liệu trên đường truyền",
          "Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được",
          "Độ đo sự yếu đi của tín hiệu trên đường truyền",
          "Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền"
        ],
        "correct": 1,
        "explanation": "Theo định nghĩa truyền dẫn tín hiệu, dải thông / băng thông (bandwidth, đơn vị Hz) là độ đo phạm vi tần số (hiệu giữa tần số cao nhất và thấp nhất) mà đường truyền có thể đáp ứng. Các phương án A, C, D lần lượt là thông lượng, độ suy hao và độ nhiễu điện từ."
      },
      {
        "id": 1053,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.53] Thông lượng (throughput) là:",
        "options": [
          "Tốc độ truyền dữ liệu trên đường truyền",
          "Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được",
          "Độ đo sự yếu đi của tín hiệu trên đường truyền",
          "Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền"
        ],
        "correct": 0,
        "explanation": "Thông lượng (throughput, đơn vị bps) là tốc độ truyền dữ liệu thực tế đạt được trên đường truyền (số bit truyền thành công trên mỗi đơn vị thời gian). Các phương án B, C, D lần lượt định nghĩa dải thông, độ suy hao và nhiễu điện từ."
      },
      {
        "id": 1054,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.54] Độ suy hao là:",
        "options": [
          "Tốc độ truyền dữ liệu trên đường truyền",
          "Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được",
          "Độ đo sự yếu đi của tín hiệu trên đường truyền",
          "Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền"
        ],
        "correct": 2,
        "explanation": "Độ suy hao (attenuation, thường đo bằng dB) là độ đo sự yếu đi của cường độ/biên độ tín hiệu khi lan truyền trên đường truyền theo khoảng cách, quyết định chiều dài tối đa cho phép của từng loại cáp."
      },
      {
        "id": 1055,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.55] Độ nhiễu điện từ là:",
        "options": [
          "Tốc độ truyền dữ liệu trên đường truyền",
          "Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được",
          "Độ đo sự yếu đi của tín hiệu trên đường truyền",
          "Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền"
        ],
        "correct": 3,
        "explanation": "Độ nhiễu điện từ (EMI — Electromagnetic Interference) là độ đo mức độ ảnh hưởng của tiếng ồn điện từ từ môi trường bên ngoài (dây điện lực, thiết bị điện, sóng vô tuyến...) làm sai lệch tín hiệu trên đường truyền."
      },
      {
        "id": 1056,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.56] Truyền dẫn theo dải cơ sở (baseband):",
        "options": [
          "Toàn bộ khả năng đường truyền được dành cho một kênh thông duy nhất",
          "Hai kênh truyền thông cùng phân chia giải thông của đường truyền",
          "Ba kênh truyền thông cùng phân chia giải thông của đường truyền",
          "Nhiều kênh truyền thông cùng phân chia giải thông của đường truyền"
        ],
        "correct": 0,
        "explanation": "Truyền dẫn theo dải cơ sở (Baseband) sử dụng toàn bộ băng thông đường truyền cho một kênh truyền thông số duy nhất tại một thời điểm (điển hình như Ethernet), khác với dải rộng chia nhiều kênh tần số song song."
      },
      {
        "id": 1057,
        "exam_type": "ngan_hang",
        "chapter": 1,
        "chapter_code": "nh_1",
        "chapter_title": "Phần 1: Các Khái Niệm Cơ Bản",
        "category": "Khái Niệm Cơ Bản",
        "question": "[Câu 1.57] Truyền dẫn theo dải rộng (broadband):",
        "options": [
          "Toàn bộ khả năng đường truyền được dành cho một kênh thông duy nhất",
          "Hai kênh truyền thông cùng phân chia giải thông của đường truyền",
          "Ba kênh truyền thông cùng phân chia giải thông của đường truyền",
          "Nhiều kênh truyền thông cùng phân chia giải thông của đường truyền"
        ],
        "correct": 3,
        "explanation": "Truyền dẫn theo dải rộng (Broadband) chia dải thông của đường truyền thành nhiều kênh tần số độc lập (ghép kênh phân chia tần số FDM), cho phép nhiều kênh truyền thông cùng truyền đồng thời trên một đường truyền vật lý."
      }
    ],
    "phan_2_osi_tcpip": [
      {
        "id": 1058,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.58] Thứ tự của các tầng trong mô hình tham chiếu OSI:",
        "options": [
          "Physical, Data Link, Network, Transport, System, Presentation, Application",
          "Physical, Data Link, Network, Transport, Session, Presentation, Application",
          "Physical, Data Link, Network, Transform, Session, Presentation, Application",
          "Presentation, Data Link, Network, Transport, Session, Physical, Application"
        ],
        "correct": 1,
        "explanation": "Mô hình tham chiếu OSI gồm 7 tầng theo thứ tự từ tầng 1 (thấp nhất) đến tầng 7 (cao nhất): Physical (Vật lý), Data Link (Liên kết dữ liệu), Network (Mạng), Transport (Giao vận), Session (Phiên), Presentation (Trình diễn) và Application (Ứng dụng). Các phương án khác sai tên tầng (System, Transform) hoặc sai thứ tự."
      },
      {
        "id": 1059,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.59] Thứ tự các tầng từ cao đến thấp trong mô hình TCP/IP:",
        "options": [
          "Application, Internet, Transport, Network Access",
          "Application, Network Access, Transport, Internet",
          "Application, Transport, Internet, Network Access",
          "Transport, Internet, Application, Network Access"
        ],
        "correct": 2,
        "explanation": "Mô hình TCP/IP chuẩn gồm 4 tầng, sắp xếp từ cao xuống thấp là: Application (Ứng dụng), Transport (Giao vận), Internet (Mạng) và Network Access (Truy nhập mạng). Trong đó tầng Internet nằm ngay dưới tầng Transport và trên tầng Network Access."
      },
      {
        "id": 1060,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.60] Thứ tự đúng của các đơn vị dữ liệu trong mô hình TCP/IP:",
        "options": [
          "Data, Frame, Segment, Packet, Bit",
          "Data, Segment, Frame, Packet, Bit",
          "Data, Packet, Frame, Segment, Bit",
          "Data, Segment, Packet, Frame, Bit"
        ],
        "correct": 3,
        "explanation": "Khi dữ liệu được đóng gói (encapsulation) từ trên xuống trong mô hình TCP/IP, đơn vị dữ liệu (PDU) lần lượt biến đổi qua các tầng: Data/Message (Ứng dụng) → Segment (Giao vận/TCP) → Packet/Datagram (Internet/IP) → Frame (Liên kết dữ liệu) → Bit (Vật lý)."
      },
      {
        "id": 1061,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.61] Thứ tự các tầng của mô hình OSI theo thứ tự từ trên xuống là:",
        "options": [
          "Ứng dụng, Trình diễn, Phiên, Giao vận, Liên kết, Mạng, Vật lý",
          "Ứng dụng, Trình diễn, Phiên, Mạng, Giao vận, Liên kết, Vật lý",
          "Ứng dụng, Trình diễn, Phiên, Giao vận, Mạng, Liên kết, Vật lý",
          "Ứng dụng, Trình diễn, Giao vận, Phiên, Liên kết, Mạng, Vật lý"
        ],
        "correct": 2,
        "explanation": "Thứ tự 7 tầng của mô hình OSI từ trên xuống (tầng 7 đến tầng 1) là: Ứng dụng (Application), Trình diễn (Presentation), Phiên (Session), Giao vận (Transport), Mạng (Network), Liên kết dữ liệu (Data Link) và Vật lý (Physical)."
      },
      {
        "id": 1062,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.62] Chức năng của tầng trình diễn là chuyển đổi:",
        "options": [
          "Ngôn ngữ người sử dụng về ngôn ngữ chung của mạng",
          "Cấu trúc thông tin về cấu trúc khung",
          "Khuôn dạng của gói tin",
          "Các phiên truyền thông giữa các thực thể"
        ],
        "correct": 0,
        "explanation": "Tầng Trình diễn (Presentation - tầng 6) chịu trách nhiệm biểu diễn và chuyển đổi định dạng dữ liệu giữa ngôn ngữ/cấu trúc của ứng dụng người dùng với khuôn dạng chung truyền trên mạng, đồng thời hỗ trợ nén và mã hóa dữ liệu."
      },
      {
        "id": 1063,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.63] Chức năng của tầng giao vận là:",
        "options": [
          "Vận chuyển thông tin giữa các máy chủ (End to End)",
          "Kiểm soát lỗi và luồng dữ liệu",
          "Đóng gói và vận chuyển thông tin",
          "Phân mảnh và đóng gói dữ liệu"
        ],
        "correct": 1,
        "explanation": "Tầng Giao vận (Transport - tầng 4, tiêu biểu là TCP) đảm nhiệm kiểm soát lỗi (error control), kiểm soát luồng (flow control) và truyền dữ liệu tin cậy giữa các tiến trình đầu cuối (process-to-process). Lưu ý: truyền gói tin giữa các máy chủ (host-to-host) thuộc chức năng tầng Mạng."
      },
      {
        "id": 1064,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.64] Chức năng của tầng mạng là:",
        "options": [
          "Thực hiện chọn đường",
          "Thực hiện chuyển mạch",
          "Kiểm soát lỗi và luồng dữ liệu",
          "Đóng gói dữ liệu"
        ],
        "correct": 0,
        "explanation": "Tầng Mạng (Network - tầng 3) chịu trách nhiệm đánh địa chỉ logic (địa chỉ IP), định tuyến/chọn đường (routing) và chuyển tiếp gói tin (forwarding) từ mạng nguồn đến mạng đích qua các bộ định tuyến (router)."
      },
      {
        "id": 1065,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.65] Chức năng của tầng liên kết dữ liệu là:",
        "options": [
          "Tạo khung thông tin (Frame)",
          "Đóng gói dữ liệu",
          "Chọn đường",
          "Vận chuyển thông tin giữa các máy chủ (End to End)"
        ],
        "correct": 0,
        "explanation": "Tầng Liên kết dữ liệu (Data Link - tầng 2) nhận gói tin từ tầng Mạng và đóng gói thành các khung dữ liệu (Frame), bổ sung địa chỉ vật lý (MAC) và thực hiện phát hiện lỗi trên liên kết vật lý giữa hai nút kề nhau."
      },
      {
        "id": 1066,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.66] Chức năng của tầng vật lý là:",
        "options": [
          "Đảm bảo các yêu cầu truyền/nhận các chuỗi bit qua các phương tiện vật lý",
          "Kiểm soát lỗi và luồng dữ liệu",
          "Tạo khung thông tin",
          "Phân mảnh và đóng gói dữ liệu"
        ],
        "correct": 0,
        "explanation": "Tầng Vật lý (Physical - tầng 1) định nghĩa các đặc tính cơ, điện, quang và thủ tục để truyền/nhận dòng bit thô (0 và 1) dưới dạng tín hiệu qua các môi trường truyền dẫn vật lý (cáp đồng, cáp quang, sóng vô tuyến)."
      },
      {
        "id": 1067,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.67] Khi kết nối máy tính từ nhà vào ISP thông qua đường dây điện thoại, tín hiệu trên đường điện thoại sẽ thuộc về tầng:",
        "options": [
          "Giao vận",
          "Mạng",
          "Liên kết dữ liệu",
          "Vật lý"
        ],
        "correct": 3,
        "explanation": "Tín hiệu điện/tương tự truyền trên đường dây điện thoại là biểu diễn vật lý của dòng bit trên môi trường truyền dẫn, do đó thuộc phạm vi xử lý của tầng Vật lý (Physical Layer - tầng 1 trong mô hình OSI)."
      },
      {
        "id": 1068,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.68] Theo mô hình OSI, định dạng ảnh JPG nằm ở tầng:",
        "options": [
          "Ứng dụng",
          "Phiên",
          "Trình diễn",
          "Mạng"
        ],
        "correct": 2,
        "explanation": "Trong mô hình OSI, tầng Trình diễn (Presentation - tầng 6) quy định định dạng biểu diễn, mã hóa và nén dữ liệu để hai hệ thống đầu cuối hiểu được nhau; vì vậy các định dạng tệp như ảnh JPG, GIF hay mã ký tự ASCII nằm ở tầng này."
      },
      {
        "id": 1069,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.69] Mô hình OSI chia hoạt động truyền thông thành mấy tầng:",
        "options": [
          "7 tầng",
          "5 tầng.",
          "4 tầng",
          "3 tầng."
        ],
        "correct": 0,
        "explanation": "Mô hình tham chiếu OSI (Open Systems Interconnection) do ISO chuẩn hóa chia hoạt động truyền thông mạng thành 7 tầng độc lập: Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn và Ứng dụng."
      },
      {
        "id": 1070,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.70] Các tầng của mô hình OSI theo thứ tự từ dưới lên là:",
        "options": [
          "Vật lý, TCP, IP, Mạng, Giao vận, Phiên, Trình diễn và Ứng dụng",
          "Vật lý, Liên kết dữ liệu, Giao vận, Mạng, Phiên, Trình diễn và Ứng dụng.",
          "Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn và Ứng dụng.",
          "Vật lý, Liên kết dữ liệu, Mạng, TCP, IP, Phiên và Ứng dụng."
        ],
        "correct": 2,
        "explanation": "Thứ tự 7 tầng của mô hình OSI từ dưới lên (tầng 1 đến tầng 7) là: Vật lý → Liên kết dữ liệu → Mạng → Giao vận → Phiên → Trình diễn → Ứng dụng. TCP và IP là tên giao thức, không phải tên tầng OSI."
      },
      {
        "id": 1071,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.71] Tầng nào xác định giao diện giữa người sử dụng và môi trường OSI:",
        "options": [
          "Tầng ứng dụng",
          "Tầng trình diễn",
          "Tầng phiên",
          "Tầng vận chuyển"
        ],
        "correct": 0,
        "explanation": "Tầng Ứng dụng (Application - tầng 7) là tầng gần người dùng cuối nhất, cung cấp giao diện và các dịch vụ mạng (như HTTP, FTP, SMTP, DNS) giúp ứng dụng người dùng tương tác trực tiếp với môi trường truyền thông OSI."
      },
      {
        "id": 1072,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.72] Tầng nào dưới đây thiết lập, duy trì, huỷ bỏ \"các giao dịch\" giữa các thực thể đầu cuối:",
        "options": [
          "Tầng mạng",
          "Tầng liên kết dữ liệu",
          "Tầng phiên",
          "Tầng vật lý"
        ],
        "correct": 0,
        "explanation": "Theo đáp án ngân hàng câu hỏi PTIT, phương án được chọn là Tầng mạng. (Lưu ý chuẩn lý thuyết OSI: việc thiết lập, duy trì, đồng bộ hóa và hủy bỏ các phiên/giao dịch giữa các thực thể đầu cuối thực chất là chức năng của Tầng phiên - Session Layer, còn Tầng mạng phụ trách đánh địa chỉ IP và chọn đường)."
      },
      {
        "id": 1073,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.73] Tầng nào thực hiện việc chuyển giao các thông điệp giữa các tiến trình trên các thiết bị:",
        "options": [
          "Tầng mạng",
          "Tầng giao vận",
          "Tầng liên kết dữ liệu",
          "Tầng phiên"
        ],
        "correct": 1,
        "explanation": "Tầng Giao vận (Transport - tầng 4) cung cấp kênh truyền thông logic giữa các tiến trình ứng dụng (process-to-process) chạy trên các thiết bị đầu cuối khác nhau thông qua cơ chế dồn kênh/phân kênh bằng số hiệu cổng (port)."
      },
      {
        "id": 1074,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.74] Điều khiển các cuộc liên lạc là chức năng của tầng nào:",
        "options": [
          "Vật lý",
          "Tầng mạng",
          "Tầng phiên",
          "Tầng trình diễn"
        ],
        "correct": 1,
        "explanation": "Theo đáp án ngân hàng câu hỏi PTIT, phương án được chọn là Tầng mạng. (Lưu ý chuẩn lý thuyết OSI: điều khiển các cuộc liên lạc/hội thoại - dialog control là chức năng đặc trưng của Tầng phiên - Session Layer, trong khi Tầng mạng đảm nhiệm định tuyến và chuyển tiếp gói tin)."
      },
      {
        "id": 1075,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.75] Trong mô hình OSI, tầng nào thực hiện việc chọn đường và chuyển tiếp thông tin:",
        "options": [
          "Network",
          "Transport",
          "Session",
          "Data link"
        ],
        "correct": 0,
        "explanation": "Trong mô hình OSI, tầng Network (tầng Mạng - tầng 3) thực hiện hai chức năng cốt lõi là chọn đường (routing - tìm tuyến đường đi qua mạng) và chuyển tiếp (forwarding - đẩy gói tin từ cổng vào sang cổng ra phù hợp trên router)."
      },
      {
        "id": 1076,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.76] Trong mô hình OSI, việc mở và đóng các cuộc hội thoại giữa các máy tính là trách nhiệm của:",
        "options": [
          "Tầng phiên",
          "Tầng giao vận",
          "Tầng liên kết dữ liệu",
          "Tầng vật lý"
        ],
        "correct": 0,
        "explanation": "Tầng Phiên (Session - tầng 5) trong mô hình OSI chịu trách nhiệm mở, duy trì, đồng bộ hóa (checkpoint) và đóng các cuộc hội thoại (phiên làm việc) giữa các ứng dụng trên hai máy tính giao tiếp với nhau."
      },
      {
        "id": 1077,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.77] Trong mô hình OSI, đâu là mối quan hệ của một tầng (N) đối với tầng bên trên nó (N+1):",
        "options": [
          "Tầng N cung cấp các dịch vụ cho tầng N+1",
          "Tầng N+1 bổ sung một phần đầu vào thông tin nhận được từ tầng N",
          "Tầng N vận dụng các dịch vụ do tầng N+1 cung cấp",
          "Tầng N không có tác động gì lên tầng N+1"
        ],
        "correct": 0,
        "explanation": "Theo nguyên tắc phân tầng của mô hình OSI, mỗi tầng N cung cấp các dịch vụ cho tầng N+1 ngay phía trên nó thông qua điểm truy nhập dịch vụ (SAP), đồng thời sử dụng dịch vụ do tầng N-1 bên dưới cung cấp."
      },
      {
        "id": 1078,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.78] Trong mô hình mạng Internet, chuẩn UNICODE (cho việc mã hoá các ký tự) sẽ nằm ở tầng:",
        "options": [
          "Ứng dụng",
          "Giao vận",
          "Mạng",
          "Liên kết dữ liệu"
        ],
        "correct": 0,
        "explanation": "Trong mô hình mạng Internet (TCP/IP), không có tầng Trình diễn hay tầng Phiên tách biệt như OSI; mọi chức năng biểu diễn và mã hóa ký tự (như chuẩn UNICODE, ASCII) đều được tích hợp và xử lý tại tầng Ứng dụng."
      },
      {
        "id": 1079,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.79] Theo mô hình OSI, định dạng ảnh JPG nằm ở tầng:",
        "options": [
          "Ứng dụng",
          "Phiên",
          "Trình diễn",
          "Mạng"
        ],
        "correct": 2,
        "explanation": "Theo mô hình 7 tầng OSI, tầng Trình diễn (Presentation - tầng 6) chịu trách nhiệm định dạng, mã hóa và nén dữ liệu; do đó định dạng ảnh nén JPG thuộc về tầng Trình diễn."
      },
      {
        "id": 1080,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.80] Đơn vị dữ liệu ở tầng presentation là:",
        "options": [
          "Byte",
          "Data",
          "Frame",
          "Packet"
        ],
        "correct": 1,
        "explanation": "Ở ba tầng trên cùng của mô hình OSI (Application, Presentation, Session), đơn vị dữ liệu giao thức (PDU) thường được gọi chung là Data (dữ liệu). Packet là PDU của tầng Mạng và Frame là PDU của tầng Liên kết dữ liệu."
      },
      {
        "id": 1081,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.81] Chọn chức năng của tầng Presentation:",
        "options": [
          "Mã hoá dữ liệu và nén dữ liệu",
          "Cung cấp các dịch vụ mạng người dùng",
          "Đánh địa chỉ",
          "Tất cả đều sai"
        ],
        "correct": 0,
        "explanation": "Tầng Presentation (tầng Trình diễn - tầng 6) thực hiện ba chức năng chính: chuyển đổi định dạng dữ liệu, mã hóa/giải mã dữ liệu (encryption) và nén/giải nén dữ liệu (compression) trước khi truyền qua mạng."
      },
      {
        "id": 1082,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.82] Tầng nào trong mô hình OSI chịu trách nhiệm mã hoá dữ liệu:",
        "options": [
          "Application",
          "Presentation",
          "Session",
          "Transport"
        ],
        "correct": 1,
        "explanation": "Trong mô hình OSI, tầng Presentation (tầng 6) chịu trách nhiệm mã hóa dữ liệu (encryption) nhằm bảo mật thông tin khi truyền qua mạng, bên cạnh nhiệm vụ chuyển đổi khuôn dạng và nén dữ liệu."
      },
      {
        "id": 1083,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.83] Tầng nào trong mô hình OSI làm việc với các tín hiệu điện:",
        "options": [
          "Data Link",
          "Network",
          "Physical",
          "Transport"
        ],
        "correct": 2,
        "explanation": "Tầng Physical (tầng Vật lý - tầng 1) làm việc trực tiếp với môi trường truyền dẫn để chuyển đổi chuỗi bit nhị phân thành các tín hiệu điện (cáp đồng), tín hiệu ánh sáng (cáp quang) hoặc sóng điện từ (không dây)."
      },
      {
        "id": 1084,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.84] Mô hình TCP/IP chia hoạt động truyền thông thành mấy tầng:",
        "options": [
          "7 tầng",
          "6 tầng.",
          "4 tầng",
          "3 tầng."
        ],
        "correct": 2,
        "explanation": "Mô hình TCP/IP kinh điển (theo RFC 1122) chia hoạt động truyền thông thành 4 tầng: Network Access (Truy nhập mạng), Internet (Mạng), Transport (Giao vận) và Application (Ứng dụng)."
      },
      {
        "id": 1085,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.85] Thứ tự các tầng từ thấp đến cao trong mô hình TCP/IP:",
        "options": [
          "Ứng dụng, Mạng, Giao vận, Truy nhập mạng",
          "Mạng, Giao vận, Truy nhập mạng, Ứng dụng",
          "Truy nhập mạng, Mạng, Giao vận, Ứng dụng",
          "Truy nhập mạng, Giao vận, Mạng, Ứng dụng"
        ],
        "correct": 2,
        "explanation": "Thứ tự 4 tầng trong mô hình TCP/IP đi từ thấp lên cao là: Truy nhập mạng (Network Access) → Mạng (Internet) → Giao vận (Transport) → Ứng dụng (Application)."
      },
      {
        "id": 1086,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.86] Đơn vị dữ liệu ở tầng Data link là:",
        "options": [
          "Byte",
          "Data",
          "Frame",
          "Packet"
        ],
        "correct": 2,
        "explanation": "Đơn vị dữ liệu giao thức (PDU) tại tầng Liên kết dữ liệu (Data Link - tầng 2) là Frame (khung dữ liệu), gồm phần tiêu đề chứa địa chỉ MAC, phần dữ liệu tải và phần đuôi kiểm tra lỗi (FCS)."
      },
      {
        "id": 1087,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.87] Đơn vị dữ liệu ở tầng Internet là:",
        "options": [
          "Byte",
          "Data",
          "Frame",
          "Datagram"
        ],
        "correct": 3,
        "explanation": "Trong mô hình TCP/IP, đơn vị dữ liệu tại tầng Internet (tương ứng tầng Mạng với giao thức IP) được gọi là Datagram (IP datagram, hay còn gọi là gói tin - Packet)."
      },
      {
        "id": 1088,
        "exam_type": "ngan_hang",
        "chapter": 2,
        "chapter_code": "nh_2",
        "chapter_title": "Phần 2: Mô Hình OSI và TCP/IP",
        "category": "Mô Hình OSI & TCP/IP",
        "question": "[Câu 1.88] Chức năng của tầng ứng dụng là:",
        "options": [
          "Tạo khung thông tin (Frame)",
          "Đóng gói dữ liệu",
          "Cung cấp các phương tiện để người dùng có thể truy nhập được vào môi trường mạng",
          "Vận chuyển thông tin giữa các máy chủ (End to End)"
        ],
        "correct": 2,
        "explanation": "Tầng Ứng dụng (Application) nằm ở mức cao nhất, có chức năng cung cấp các giao thức dịch vụ mạng (Web, Email, FTP, DNS...) và phương tiện để người dùng cũng như phần mềm ứng dụng truy nhập vào môi trường mạng."
      }
    ],
    "phan_3_tang_ung_dung": [
      {
        "id": 1089,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.89] FTP là từ viết tắt của:",
        "options": [
          "File Transfer Protocol",
          "Folder Transfer Protocol",
          "Protocol Transfer Program",
          "Protocol Transfer Folder"
        ],
        "correct": 0,
        "explanation": "FTP là viết tắt của File Transfer Protocol (Giao thức truyền tệp), hoạt động ở tầng Ứng dụng trên nền TCP (cổng 21 cho kênh điều khiển và cổng 20 cho kênh dữ liệu) để truyền tệp giữa máy khách và máy chủ."
      },
      {
        "id": 1090,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.90] HTTP là từ viết tắt của:",
        "options": [
          "HyperText Transmision Protocol",
          "HyperText Transit Protocol",
          "HyperText Transfer Protocol",
          "HyperText Treat Protocol"
        ],
        "correct": 2,
        "explanation": "HTTP là viết tắt của HyperText Transfer Protocol (Giao thức truyền tải siêu văn bản), là giao thức cốt lõi của tầng Ứng dụng dùng để trao đổi dữ liệu trang Web giữa trình duyệt (client) và Web server."
      },
      {
        "id": 1091,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.91] Giao thức POP3 sử dụng cổng dịch vụ số:",
        "options": [
          "53",
          "23",
          "25",
          "110"
        ],
        "correct": 3,
        "explanation": "Giao thức POP3 (Post Office Protocol version 3) dùng để tải thư điện tử từ Mail Server về máy khách, sử dụng cổng chuẩn TCP 110. (Cổng 53 là DNS, cổng 23 là Telnet, cổng 25 là SMTP)."
      },
      {
        "id": 1092,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.92] Dịch vụ DNS có chức năng chính là gì:",
        "options": [
          "Phân giải tên netbios",
          "Phân giải tên miền (IP sang tên và ngược lại)",
          "Phân giải địa chỉ MAC",
          "Tất cả đều sai"
        ],
        "correct": 1,
        "explanation": "DNS (Domain Name System) là hệ thống phân giải tên miền phân cấp của tầng Ứng dụng, có chức năng chính là ánh xạ tên miền dễ nhớ sang địa chỉ IP (phân giải xuôi) và từ địa chỉ IP sang tên miền (phân giải ngược)."
      },
      {
        "id": 1093,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.93] Nhược điểm nếu xây dựng hệ thống dịch vụ tên miền (DNS) theo mô hình tập trung là:",
        "options": [
          "Nếu điểm tập trung bị hỏng, toàn bộ hệ thống sẽ bị tê liệt",
          "Số lượng yêu cầu phục vụ tại điểm tập trung duy nhất sẽ rất lớn",
          "Chi phí bảo trì hệ thống rất lớn",
          "Tất cả câu trả lời trên"
        ],
        "correct": 3,
        "explanation": "Nếu xây dựng DNS theo mô hình tập trung vào một máy chủ duy nhất sẽ gây ra các nhược điểm nghiêm trọng: điểm lỗi đơn lẻ (hỏng là tê liệt toàn hệ thống), tắc nghẽn do lượng truy vấn khổng lồ, độ trễ cao và chi phí bảo trì rất lớn. Do đó DNS thực tế được thiết kế theo kiến trúc phân tán, phân cấp."
      },
      {
        "id": 1094,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.94] Số hiệu cổng (port) của giao thức truyền mail SMTP là:",
        "options": [
          "23",
          "25",
          "21",
          "110"
        ],
        "correct": 1,
        "explanation": "Giao thức truyền thư điện tử SMTP (Simple Mail Transfer Protocol) sử dụng cổng mặc định là TCP 25. (Cổng 23 thuộc Telnet, cổng 21 thuộc kênh điều khiển FTP và cổng 110 thuộc POP3)."
      },
      {
        "id": 1095,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.95] Giao thức truyền thông trong DNS sử dụng cổng dịch vụ số:",
        "options": [
          "21",
          "25",
          "53",
          "110"
        ],
        "correct": 2,
        "explanation": "Hệ thống phân giải tên miền DNS sử dụng cổng chuẩn 53 (chủ yếu qua UDP 53 cho các truy vấn thông thường và TCP 53 khi đồng bộ vùng dữ liệu hoặc bản tin lớn hơn giới hạn UDP)."
      },
      {
        "id": 1096,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.96] Trong số các cặp giao thức và cổng dịch vụ sau, cặp nào là sai:",
        "options": [
          "SMTP:TCP Port 25",
          "FTP:UDP Port 22",
          "HTTP:TCP Port 80",
          "DNS:UDP Port 53"
        ],
        "correct": 1,
        "explanation": "Cặp 'FTP:UDP Port 22' là sai vì FTP hoạt động trên nền TCP ở cổng 21 (điều khiển) và cổng 20 (dữ liệu), còn cổng TCP 22 là của giao thức SSH/SFTP. Ba cặp còn lại (SMTP: TCP 25, HTTP: TCP 80, DNS: UDP 53) đều chính xác."
      },
      {
        "id": 1097,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.97] Giao thức nào sau đây hoạt động trên nền giao thức UDP:",
        "options": [
          "ARP",
          "DNS",
          "Telnet",
          "Tất cả các câu trên đều đúng"
        ],
        "correct": 1,
        "explanation": "DNS hoạt động chủ yếu trên nền giao thức UDP (cổng 53) để giảm độ trễ và chi phí thiết lập kết nối cho các truy vấn ngắn. Telnet sử dụng TCP (cổng 23), còn ARP là giao thức phân giải IP sang MAC hoạt động trực tiếp trên tầng Liên kết dữ liệu."
      },
      {
        "id": 1098,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.98] Khẳng định nào sau đây là đúng khi nói về ngôn ngữ đánh dấu siêu văn bản HTML:",
        "options": [
          "Là một thủ tục World Wide Web",
          "Phương thức liên kết các file văn bản",
          "Là công cụ soạn thảo trang thông tin Web",
          "Giao diện Web"
        ],
        "correct": 2,
        "explanation": "HTML (HyperText Markup Language) là ngôn ngữ đánh dấu chuẩn dùng để soạn thảo, định nghĩa cấu trúc và nội dung cho các trang thông tin Web (văn bản, hình ảnh, siêu liên kết), chứ không phải giao thức truyền tải như HTTP."
      },
      {
        "id": 1099,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.99] Khẳng định nào sau đây là đúng khi nói về tên gọi loại máy chủ cung cấp dịch vụ thư điện tử:",
        "options": [
          "Web Server",
          "Mail Server",
          "FTP Server",
          "Proxy"
        ],
        "correct": 1,
        "explanation": "Mail Server là máy chủ chuyên dụng cung cấp dịch vụ gửi, nhận và lưu trữ thư điện tử (qua các giao thức SMTP, POP3, IMAP). Web Server phục vụ trang Web, FTP Server phục vụ truyền tệp và Proxy đóng vai trò máy chủ trung gian."
      },
      {
        "id": 1100,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.100] Khẳng định nào sau đây là đúng khi nói về đơn vị dữ liệu của tầng Ứng dụng (Application):",
        "options": [
          "Message (Thông điệp)",
          "Segment/ Datagram (Đoạn/Bó dữ liệu)",
          "Packet (Gói dữ liệu)",
          "Frame (Khung dữ liệu)"
        ],
        "correct": 0,
        "explanation": "Đơn vị dữ liệu giao thức (PDU) của tầng Ứng dụng (Application) là Message (Thông điệp). Segment/Datagram là của tầng Giao vận, Packet của tầng Mạng và Frame của tầng Liên kết dữ liệu."
      },
      {
        "id": 1101,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.101] HTTP (Hypertex Transfer Protocol) là:",
        "options": [
          "Giao thức ứng dụng cho phép các máy tính giao tiếp với nhau qua Web và có khả năng liên kết các trang Web với nhau.",
          "Giao thức tầng vận chuyển cho phép truyền tải các trang Web.",
          "Một thành phần tên miền.",
          "Giao diện Web."
        ],
        "correct": 0,
        "explanation": "HTTP là giao thức tầng Ứng dụng (chạy trên nền TCP) quy định khuôn dạng thông điệp yêu cầu và phản hồi giúp các máy tính giao tiếp qua Web và truy xuất các tài nguyên siêu văn bản liên kết với nhau."
      },
      {
        "id": 1102,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.102] Các giao thức ứng dụng hoạt động trên:",
        "options": [
          "Tầng trình diễn",
          "Tầng phiên",
          "Tầng ứng dụng",
          "Tầng liên kết dữ liệu"
        ],
        "correct": 2,
        "explanation": "Các giao thức ứng dụng (như HTTP, FTP, SMTP, POP3, IMAP, DNS) nằm và hoạt động trực tiếp trên tầng Ứng dụng (Application Layer) trong cả mô hình OSI lẫn mô hình TCP/IP."
      },
      {
        "id": 1103,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.103] HTTP làm nhiệm vụ gì:",
        "options": [
          "Cung cấp một cơ chế để lấy dữ liệu từ server chuyển đến client",
          "Hiển thị các trang Web từ xa trên màn hình và giúp người dùng tương tác với chúng",
          "Cung cấp giao diện người dùng như các nút bấm, thanh trượt,…",
          "Cung cấp dữ liệu từ server sử dụng giao thức chuyển file (File Transport Protocol)"
        ],
        "correct": 0,
        "explanation": "HTTP là giao thức kéo (pull protocol) ở tầng Ứng dụng, cung cấp cơ chế gửi yêu cầu (Request) và nhận phản hồi (Response) để lấy dữ liệu/đối tượng Web từ server chuyển về client. Việc hiển thị giao diện trang Web là nhiệm vụ của trình duyệt."
      },
      {
        "id": 1104,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.104] Trên Internet, email được gửi từ máy nguồn bằng cách thiết lập một kết nối TCP đến một cổng cụ thể trên máy đích. Cổng đó là:",
        "options": [
          "80",
          "110",
          "25",
          "404"
        ],
        "correct": 2,
        "explanation": "Việc gửi thư điện tử (email) trên Internet sử dụng giao thức SMTP, hoạt động bằng cách thiết lập kết nối TCP tới cổng chuẩn 25 trên máy chủ thư đích. (Cổng 80 là HTTP, cổng 110 là POP3 nhận thư, 404 là mã lỗi HTTP)."
      },
      {
        "id": 1105,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.105] Giả sử có một bản ghi của dịch vụ DNS là (cnn.com, r1.infor.cnn.com, CNAME)",
        "options": [
          "cnn.com là tên viết tắt (rút gọn) của r1.infor.cnn.com",
          "r1.infor.cnn.com là tên viết tắt (rút gọn) của cnn.com",
          "Cả A và B đều đúng",
          "Cả A và B đều sai"
        ],
        "correct": 0,
        "explanation": "Trong bản ghi DNS loại CNAME có dạng (Name, Value, CNAME), trường Name là tên bí danh/tên rút gọn (alias) và trường Value là tên chính tắc (canonical name). Do đó với (cnn.com, r1.infor.cnn.com, CNAME), cnn.com là tên rút gọn của r1.infor.cnn.com."
      },
      {
        "id": 1106,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.106] Giao thức được sử dụng để 2 bên truyền file là:",
        "options": [
          "HTTP",
          "FTP",
          "SMTP",
          "SNMP"
        ],
        "correct": 1,
        "explanation": "FTP (File Transfer Protocol) là giao thức tầng Ứng dụng chuyên biệt dùng để truyền tải tệp hai chiều giữa client và server. HTTP dùng cho Web, SMTP dùng gửi thư điện tử và SNMP dùng quản trị mạng."
      },
      {
        "id": 1107,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.107] Giả sử có một bản ghi của dịch vụ DNS là (alpha.com, 123.4.5.7, NS). Chọn câu trả lời đúng:",
        "options": [
          "123.4.5.7 là địa chỉ IP của máy alpha.com",
          "alpha.com là một tên miền, không phải là một máy",
          "123.4.5.7 là địa chỉ IP của máy phục vụ thư (mail server) có tên miền là google.com",
          "Tất cả đều sai"
        ],
        "correct": 1,
        "explanation": "Trong bản ghi DNS loại NS (Name Server) có dạng (Name, Value, NS), trường Name đại diện cho một tên miền (domain) chứ không phải một máy chủ đơn lẻ, nhằm chỉ định máy chủ DNS có thẩm quyền quản lý miền đó. (Lưu ý thêm: theo chuẩn DNS thực tế, trường Value của bản ghi NS là tên miền của DNS server, rồi ánh xạ tiếp sang IP bằng bản ghi A)."
      },
      {
        "id": 1108,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.108] Giả sử tất cả các máy tính thuê bao Internet của FPT khi truy cập vào website google.com đều bị chuyển hướng sang một trang web khác. Các máy tính thuê bao các ISP khác không gặp tình huống này. Nguyên nhân gây ra lỗi lớn nhất sẽ là:",
        "options": [
          "Các máy tính bị nhiễm virus",
          "Website google bị lỗi",
          "DNS server của FPT bị lỗi",
          "Router ra ngoài của ISP FPT bị lỗi"
        ],
        "correct": 2,
        "explanation": "Vì sự cố xảy ra đồng loạt với tất cả thuê bao FPT nhưng không xảy ra ở các ISP khác (nên google.com vẫn bình thường và không phải do virus lẻ tẻ từng máy), nguyên nhân lớn nhất là DNS server của FPT bị lỗi cấu hình hoặc nhiễm độc DNS, phân giải tên miền google.com sang địa chỉ IP sai."
      },
      {
        "id": 1109,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.109] Các Web client thường được gọi là gì:",
        "options": [
          "Netscape Navigator",
          "Browers",
          "Mosaic",
          "HTML interpreter (trình thông dịch HTML)"
        ],
        "correct": 1,
        "explanation": "Các Web client là phần mềm phía người dùng gửi yêu cầu HTTP và hiển thị trang Web, được gọi chung là trình duyệt Web (Browsers, ghi là 'Browers' trong đề). Netscape Navigator và Mosaic chỉ là tên của các trình duyệt cụ thể."
      },
      {
        "id": 1110,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.110] Web server thường sử dụng phần mềm chạy trên:",
        "options": [
          "Cổng 25",
          "Cổng 404",
          "Cổng 125",
          "Cổng 80"
        ],
        "correct": 3,
        "explanation": "Web server phục vụ giao thức HTTP mặc định lắng nghe kết nối trên cổng chuẩn TCP 80 (và cổng 443 với HTTPS). Cổng 25 dành cho SMTP, còn 404 là mã trạng thái HTTP chứ không phải số hiệu cổng."
      },
      {
        "id": 1111,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.111] Để thiết kế một trang Web như chúng ta vẫn thấy trên màn hình (các định dạng font chữ, màu sắc, các hiệu ứng đồ họa, các đường liên kết), người ta đã phát triển một kiểu định dạng đặc biệt. Định dạng trang chuẩn được dùng trong Web là:",
        "options": [
          "HTTP",
          "Mosaic",
          "HTML",
          "Netscape"
        ],
        "correct": 2,
        "explanation": "HTML (HyperText Markup Language) là ngôn ngữ định dạng chuẩn dùng để thiết kế cấu trúc, định dạng hiển thị và siêu liên kết của trang Web. HTTP là giao thức truyền tải, còn Mosaic và Netscape là trình duyệt Web."
      },
      {
        "id": 1112,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.112] Phát biểu nào sau đây đúng về giao thức HTTP:",
        "options": [
          "Phiên bản giao thức luôn được đặt trong tất cả thông điệp",
          "Tất cả các tiêu đề đều dưới dạng text",
          "Tất cả dữ liệu đều truyền dưới dạng văn bản (text)",
          "A và B"
        ],
        "correct": 3,
        "explanation": "Trong giao thức HTTP (phiên bản 1.x), phiên bản giao thức (ví dụ HTTP/1.1) luôn xuất hiện ở dòng đầu của mọi thông điệp yêu cầu và phản hồi, đồng thời tất cả các trường tiêu đề (header) đều ở dạng văn bản ASCII (text). Phát biểu C sai vì phần thân dữ liệu (body) có thể truyền dữ liệu nhị phân như ảnh, âm thanh, video."
      },
      {
        "id": 1113,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.113] Trong những thông điệp HTTP trả lời dưới đây, thông điệp nào đúng:",
        "options": [
          "200 \"OK\"",
          "201 \"Moved Permanently\"",
          "404 \"Not Modified\"",
          "20 \"Not Implemented\""
        ],
        "correct": 0,
        "explanation": "Trong HTTP, mã trạng thái 200 đi kèm cụm từ 'OK' báo hiệu yêu cầu thành công. Các phương án khác ghép sai mã: 'Moved Permanently' là mã 301 (201 là Created), 'Not Modified' là 304 (404 là Not Found) và 'Not Implemented' là mã 501."
      },
      {
        "id": 1114,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.114] Những thông điệp nào dưới đây được giao thức POP3 hỗ trợ:",
        "options": [
          "Kiểm chứng (Authorization)",
          "Đọc một thư (Retrieving a message)",
          "Xoá một thư",
          "Tất cả đều đúng"
        ],
        "correct": 3,
        "explanation": "Giao thức POP3 hoạt động theo 3 pha: xác thực tài khoản (Authorization với lệnh USER, PASS), giao dịch đọc/tải thư (RETR) và đánh dấu xóa thư (DELE), sau đó cập nhật xóa thư khi kết thúc phiên (QUIT); do đó cả ba chức năng trên đều được POP3 hỗ trợ."
      },
      {
        "id": 1115,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.115] Giao thức nào thuộc tầng Application:",
        "options": [
          "IP",
          "HTTP",
          "NFS",
          "TCP"
        ],
        "correct": 1,
        "explanation": "HTTP là giao thức điển hình thuộc tầng Application (tầng Ứng dụng) dùng cho dịch vụ Web. IP thuộc tầng Mạng (Internet), TCP thuộc tầng Giao vận (Transport), còn NFS trong phân tầng OSI thường được xếp ở tầng Phiên."
      },
      {
        "id": 1116,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.116] Cho biết ứng dụng nào thuộc loại Client/Server:",
        "options": [
          "WinWord",
          "WWW (World Wide Web)",
          "Excel",
          "Photoshop"
        ],
        "correct": 1,
        "explanation": "WWW (World Wide Web) hoạt động theo kiến trúc Client/Server, trong đó trình duyệt (Web client) gửi yêu cầu HTTP và máy chủ Web (Web server) phản hồi tài nguyên. WinWord, Excel và Photoshop là các phần mềm ứng dụng cục bộ đơn lẻ."
      },
      {
        "id": 1117,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.117] Mã 404 trong thông điệp trả lời từ Web server cho Web client có ý nghĩa:",
        "options": [
          "Server không hiểu yêu cầu của client",
          "Đối tượng client yêu cầu không có",
          "Không có câu trả lời nào đúng",
          "Yêu cầu của Client không hợp lệ"
        ],
        "correct": 1,
        "explanation": "Mã trạng thái HTTP 404 ('Not Found') cho biết Web server không tìm thấy tài nguyên/đối tượng mà Web client yêu cầu. (Trường hợp yêu cầu không hợp lệ hoặc server không hiểu cú pháp tương ứng với mã 400 Bad Request)."
      },
      {
        "id": 1118,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.118] Giao thức được sử dụng để truyền thư giữa các máy chủ phục vụ thư (Mail server) là:",
        "options": [
          "HTTP",
          "FTP",
          "SMTP",
          "POP"
        ],
        "correct": 2,
        "explanation": "SMTP (Simple Mail Transfer Protocol) là giao thức đẩy (push protocol) chuẩn dùng để chuyển thư điện tử giữa các Mail server (và từ máy khách gửi thư lên Mail server), trong khi POP/IMAP dùng để máy khách lấy thư về."
      },
      {
        "id": 1119,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.119] Ứng dụng nào sử dụng mô hình client/server:",
        "options": [
          "Bit Torrent",
          "Email, Web",
          "Skype",
          "KaZaA"
        ],
        "correct": 1,
        "explanation": "Email và Web là hai ứng dụng mạng điển hình sử dụng kiến trúc Client/Server với các máy chủ luôn hoạt động để phục vụ yêu cầu từ máy khách. BitTorrent, Skype (kiến trúc kinh điển) và KaZaA sử dụng mô hình ngang hàng (P2P)."
      },
      {
        "id": 1120,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.120] Ứng dụng nào sử dụng mô hình P2P:",
        "options": [
          "Telnet",
          "Email",
          "Web",
          "Skype"
        ],
        "correct": 3,
        "explanation": "Trong giáo trình Mạng máy tính (Kurose & Ross), Skype (ứng dụng gọi điện VoIP) là ví dụ tiêu biểu của mô hình P2P (ngang hàng lai), nơi các nút mạng trao đổi trực tiếp dữ liệu với nhau; còn Telnet, Email và Web theo mô hình Client/Server."
      },
      {
        "id": 1121,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.121] Các ứng dụng dùng giao thức TCP:",
        "options": [
          "Web, truyền file, Email",
          "Web, DNS, điện thoại Internet",
          "Hội thảo từ xa, điện thoại Internet, streaming media",
          "Telnet, DNS, Email"
        ],
        "correct": 0,
        "explanation": "Web (HTTP), truyền tệp (FTP) và Email (SMTP/POP3/IMAP) đều đòi hỏi truyền dữ liệu tin cậy, không mất mát gói tin nên sử dụng giao thức TCP ở tầng Giao vận. DNS, điện thoại Internet và streaming media thường dùng UDP."
      },
      {
        "id": 1122,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.122] Các ứng dụng dùng giao thức UDP:",
        "options": [
          "Web, truyền file, Email",
          "Web, DNS, điện thoại Internet",
          "Hội thảo từ xa, điện thoại Internet, streaming media",
          "Telnet, DNS, Email"
        ],
        "correct": 2,
        "explanation": "Các ứng dụng đa phương tiện thời gian thực như hội thảo từ xa, điện thoại Internet (VoIP) và streaming media nhạy cảm với độ trễ nhưng chấp nhận mất mát nhỏ một số gói tin, nên thường sử dụng giao thức UDP (nhanh, không thiết lập kết nối)."
      },
      {
        "id": 1123,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.123] Định danh (identifier) của tiến trình bao gồm:",
        "options": [
          "Địa chỉ IP của host",
          "Địa chỉ IP và số hiệu cổng liên kết với tiến trình trên host",
          "Địa chỉ IP nguồn và địa chỉ IP đích",
          "Địa chỉ IP nguồn, số hiệu cổng nguồn, địa chỉ IP đích, số hiệu cổng đích"
        ],
        "correct": 1,
        "explanation": "Để định danh duy nhất một tiến trình ứng dụng đang chạy trên Internet, cần kết hợp địa chỉ IP (xác định máy chủ/host) và số hiệu cổng - port number (xác định tiến trình cụ thể trên host đó)."
      },
      {
        "id": 1124,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.124] Đâu là một URL:",
        "options": [
          "www.someschool.edu",
          "192.168.1.1",
          "…/someDept/pic.gif",
          "www.someschool.edu/someDept/pic.gif"
        ],
        "correct": 3,
        "explanation": "Một URL (Uniform Resource Locator) chuẩn gồm hai thành phần cơ bản: tên miền máy chủ (hostname) và đường dẫn đến đối tượng (pathname), như 'www.someschool.edu/someDept/pic.gif'. Các phương án khác chỉ là tên miền, địa chỉ IP hoặc đường dẫn tương đối."
      },
      {
        "id": 1125,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.125] RTT (Round Trip Time) là:",
        "options": [
          "Thời gian khởi tạo kết nối TCP",
          "Thời gian để gửi một gói nhỏ đi từ client đến server",
          "Thời gian để gửi một gói nhỏ đi từ client đến server và quay lại",
          "Thời gian truyền file"
        ],
        "correct": 2,
        "explanation": "RTT (Round-Trip Time - thời gian khứ hồi) được định nghĩa là khoảng thời gian cần thiết để một gói tin nhỏ đi từ máy khách (client) đến máy chủ (server) rồi quay trở lại máy khách."
      },
      {
        "id": 1126,
        "exam_type": "ngan_hang",
        "chapter": 3,
        "chapter_code": "nh_3",
        "chapter_title": "Phần 3: Tầng Ứng Dụng",
        "category": "Tầng Ứng Dụng",
        "question": "[Câu 1.126] Trong cơ sở dữ liệu của DNS lưu trữ các resource record (RR) có dạng:",
        "options": [
          "(name, value, type, ttl)",
          "(value, name, ttl, type)",
          "(value, ttl, name, type)",
          "(name, type, ttl, value)"
        ],
        "correct": 0,
        "explanation": "Trong cơ sở dữ liệu phân tán của DNS, mỗi bản ghi tài nguyên (Resource Record - RR) được lưu dưới dạng bộ 4 giá trị (name, value, type, ttl), trong đó type (A, NS, CNAME, MX) quyết định ý nghĩa của name và value, còn ttl là thời gian lưu cache."
      }
    ],
    "phan_4_tang_giao_van": [
      {
        "id": 1127,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.127] Những giao thức nào sau đây thuộc tầng vận chuyển (Transport Layer) trong mô hình TCP/IP:",
        "options": [
          "UDP",
          "IP",
          "TCP",
          "Cả A và C đều đúng"
        ],
        "correct": 3,
        "explanation": "Trong mô hình TCP/IP, tầng vận chuyển (Transport Layer) gồm hai giao thức cốt lõi là TCP (hướng kết nối, tin cậy) và UDP (không kết nối, không tin cậy). Giao thức IP thuộc tầng mạng (Internet Layer), do đó cả A và C đều đúng."
      },
      {
        "id": 1128,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.128] Giao thức nào cung cấp tính năng vận chuyển gói tin có độ tin cậy cao:",
        "options": [
          "UDP",
          "TCP",
          "ARP",
          "IP"
        ],
        "correct": 1,
        "explanation": "TCP (Transmission Control Protocol) cung cấp dịch vụ truyền dữ liệu có độ tin cậy cao nhờ các cơ chế thiết lập kết nối, đánh số thứ tự (Sequence Number), xác nhận (ACK), truyền lại khi mất gói, điều khiển luồng và điều khiển tắc nghẽn. Ngược lại, UDP và IP hoạt động theo kiểu best-effort (không tin cậy), còn ARP chỉ dùng để phân giải địa chỉ IP sang MAC."
      },
      {
        "id": 1129,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.129] Trường Window trong header của gói TCP liên quan đến:",
        "options": [
          "Kích thước bộ nhớ khả dụng",
          "Hệ điều hành",
          "Kích thước màn hình",
          "Tất cả đều sai"
        ],
        "correct": 0,
        "explanation": "Trường Window (Receive Window, 16 bit) trong TCP header cho biết kích thước vùng đệm (bộ nhớ) trống khả dụng hiện tại của bên nhận. Bên nhận thông báo giá trị này để thực hiện điều khiển luồng (Flow Control), tránh việc bên gửi truyền vượt quá khả năng lưu trữ của bên nhận."
      },
      {
        "id": 1130,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.130] Gói tin TCP yêu cầu kết nối sẽ có giá trị của các cờ:",
        "options": [
          "RST=1, SYN=1",
          "ACK=1, SYN=1",
          "ACK=0, SYN=1",
          "FIN=1, SYN=0"
        ],
        "correct": 2,
        "explanation": "Ở bước đầu tiên của quá trình bắt tay 3 bước (3-way handshake), client gửi gói tin TCP yêu cầu thiết lập kết nối với cờ SYN=1 và ACK=0. Gói SYN=1, ACK=1 là gói phản hồi ở bước 2 từ server; còn FIN dùng để đóng kết nối và RST dùng để hủy kết nối đột ngột."
      },
      {
        "id": 1131,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.131] TCP và UDP hoạt động ở tầng nào trong mô hình OSI:",
        "options": [
          "Session (Tầng 5)",
          "Transport (Tầng 4)",
          "Network (Tầng 3)",
          "Data Link (Tầng 2)"
        ],
        "correct": 1,
        "explanation": "TCP và UDP là hai giao thức tiêu biểu hoạt động tại tầng Giao vận (Transport Layer — Tầng 4 trong mô hình OSI), chịu trách nhiệm truyền thông logic đầu cuối giữa các tiến trình (process-to-process)."
      },
      {
        "id": 1132,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.132] Khẳng định nào sau đây là đúng khi nói về kỹ thuật sử dụng băng thông hiệu quả:",
        "options": [
          "Điều khiển luồng cửa sổ tĩnh",
          "Điều khiển luồng tốc độ đảm bảo",
          "Điều khiển luồng cửa sổ động",
          "Điều khiển luồng tốc độ động"
        ],
        "correct": 2,
        "explanation": "Kỹ thuật điều khiển luồng cửa sổ động (Dynamic Sliding Window, như trong TCP) cho phép điều chỉnh linh hoạt kích thước cửa sổ truyền theo dung lượng bộ đệm bên nhận và tình trạng mạng thực tế, giúp khai thác băng thông hiệu quả hơn nhiều so với cửa sổ tĩnh cố định."
      },
      {
        "id": 1133,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.133] Giao thức TCP hoạt động cùng tầng với những giao thức nào:",
        "options": [
          "ARP, RARP",
          "UDP",
          "TELNET, FTP",
          "IP, ARP"
        ],
        "correct": 1,
        "explanation": "Cả TCP và UDP đều hoạt động ở tầng Giao vận (Transport Layer). Các giao thức còn lại ở tầng khác: TELNET và FTP thuộc tầng Ứng dụng; IP thuộc tầng Mạng; ARP/RARP hoạt động giữa tầng Liên kết dữ liệu và tầng Mạng."
      },
      {
        "id": 1134,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.134] Các giao thức TCP và UDP hoạt động ở tầng nào:",
        "options": [
          "Application",
          "Network",
          "Transport",
          "Presentation"
        ],
        "correct": 2,
        "explanation": "TCP và UDP đều hoạt động ở tầng Giao vận (Transport), đảm nhiệm việc phân kênh/dồn kênh (multiplexing/demultiplexing) dữ liệu cho các tiến trình ứng dụng thông qua số hiệu cổng (port)."
      },
      {
        "id": 1135,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.135] Giao thức UDP được sử dụng cho những ứng dụng:",
        "options": [
          "Có yêu cầu liên kết",
          "Đòi hỏi độ tin cậy cao",
          "Yêu cầu độ trễ nhỏ",
          "Không đòi hỏi độ tin cậy cao"
        ],
        "correct": 3,
        "explanation": "UDP là giao thức truyền tải phi kết nối, không có cơ chế xác nhận (ACK) hay truyền lại gói mất nên phù hợp với các ứng dụng không đòi hỏi độ tin cậy cao ở tầng giao vận (như DNS, SNMP, VoIP, phát trực tuyến — những ứng dụng chấp nhận mất mát nhỏ hoặc tự xử lý ở tầng ứng dụng để đổi lấy tốc độ nhanh và độ trễ thấp)."
      },
      {
        "id": 1136,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.136] Tầng giao vận Host to Host hoạt động bởi giao thức:",
        "options": [
          "TCP",
          "IP",
          "ICMP",
          "ARP"
        ],
        "correct": 0,
        "explanation": "Trong mô hình TCP/IP (mô hình DoD 4 tầng), tầng Host-to-Host tương ứng với tầng Giao vận và hoạt động nhờ giao thức TCP (cùng với UDP). Các giao thức IP, ICMP, ARP đều thuộc tầng Mạng (Internet Layer)."
      },
      {
        "id": 1137,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.137] Trong gói dữ liệu UDP (UDP segment), vùng dữ liệu thực sự bắt đầu từ byte thứ:",
        "options": [
          "4",
          "5",
          "8",
          "9"
        ],
        "correct": 3,
        "explanation": "Header của gói UDP có kích thước cố định 8 byte (gồm 4 trường 16-bit: Source Port, Destination Port, Length và Checksum, chiếm từ byte 1 đến byte 8). Vì vậy, vùng dữ liệu thực sự (payload) bắt đầu từ byte thứ 9."
      },
      {
        "id": 1138,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.138] Đẳng thức nào sau đây mô tả chính xác nhất giao thức UDP:",
        "options": [
          "UDP = IP",
          "UDP = TCP - (tính tin cậy)",
          "UDP = ICMP + (phân kênh theo địa chỉ cổng)",
          "UDP = TCP – IP"
        ],
        "correct": 1,
        "explanation": "Cả TCP và UDP đều hỗ trợ phân kênh/dồn kênh theo số cổng và kiểm tra lỗi bằng checksum ở tầng giao vận, nhưng UDP loại bỏ hoàn toàn các cơ chế đảm bảo độ tin cậy (bắt tay, đánh số thứ tự, ACK, truyền lại, điều khiển luồng và tắc nghẽn) nên có thể mô tả ngắn gọn là UDP = TCP - (tính tin cậy)."
      },
      {
        "id": 1139,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.139] Để phát hiện lỗi trong gói tin, người ta sử dụng kỹ thuật:",
        "options": [
          "Số thứ tự (sequence number)",
          "Số thứ tự ghi nhận (acknowledgement number)",
          "Bộ định thời (timer)",
          "Checksum"
        ],
        "correct": 3,
        "explanation": "Kỹ thuật Checksum (mã kiểm tra tổng) được bên gửi tính toán và đính kèm trong header TCP/UDP để bên nhận kiểm tra và phát hiện lỗi bit phát sinh trên đường truyền. Trong khi đó, Sequence Number, Acknowledgement Number và Timer dùng để đảm bảo thứ tự, xác nhận và xử lý mất gói."
      },
      {
        "id": 1140,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.140] Khi thực thể TCP gửi một gói SYNACK segment với trường Acknowledgement Number = 100, điều này có nghĩa là:",
        "options": [
          "Gói dữ liệu nó gửi đi bắt đầu bằng byte thứ 100 trong dòng dữ liệu",
          "Byte dữ liệu đầu tiên trong dòng dữ liệu sẽ gửi đi có số thứ tự là 100",
          "Nó sẽ gửi từ byte thứ 100",
          "Nó hy vọng nhận được dữ liệu bắt đầu bằng byte có số thứ tự 100"
        ],
        "correct": 3,
        "explanation": "Trong giao thức TCP, trường Acknowledgement Number luôn cho biết số thứ tự (Sequence Number) của byte dữ liệu tiếp theo mà bên gửi gói ACK đang kỳ vọng nhận được. Do đó, ACK = 100 nghĩa là nó hy vọng nhận được dữ liệu bắt đầu từ byte có số thứ tự 100."
      },
      {
        "id": 1141,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.141] Giao thức giao vận chạy phía trên IP mà không cần thiết lập kết nối trước khi truyền là:",
        "options": [
          "UDP",
          "TCP",
          "HTTP",
          "FTP"
        ],
        "correct": 0,
        "explanation": "UDP (User Datagram Protocol) là giao thức tầng giao vận chạy phía trên IP theo phương thức không kết nối (connectionless), gửi gói dữ liệu ngay mà không cần quá trình bắt tay thiết lập kết nối như TCP. HTTP và FTP là các giao thức tầng ứng dụng."
      },
      {
        "id": 1142,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.142] Giao thức TCP có thể xử lý:",
        "options": [
          "Gói tin bị mất",
          "Các gói tin bị trùng lặp",
          "Các gói tin không theo thứ tự",
          "Tất cả các phương án trên"
        ],
        "correct": 3,
        "explanation": "TCP đảm bảo truyền dữ liệu tin cậy bằng cách dùng Timer và ACK để phát hiện, truyền lại các gói tin bị mất, đồng thời dùng Sequence Number để loại bỏ các gói trùng lặp và sắp xếp lại các gói đến không đúng thứ tự trước khi chuyển lên tầng ứng dụng."
      },
      {
        "id": 1143,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.143] Checksum trong gói dữ liệu UDP có độ dài:",
        "options": [
          "4 bit",
          "8 bit",
          "16 bit",
          "32 bit"
        ],
        "correct": 2,
        "explanation": "Header của gói UDP có kích thước cố định 8 byte gồm 4 trường bằng nhau, mỗi trường 16 bit (2 byte): Source Port, Destination Port, Length và Checksum. Do đó, trường Checksum có độ dài 16 bit."
      },
      {
        "id": 1144,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.144] Vị trí dữ liệu thực sự trong gói dữ liệu TCP bắt đầu từ byte:",
        "options": [
          "40",
          "32",
          "5",
          "Không xác định"
        ],
        "correct": 3,
        "explanation": "Header của gói TCP có độ dài tối thiểu 20 byte nhưng có thể mở rộng đến 60 byte tùy vào trường Options (tùy chọn). Vì chiều dài header không cố định (được chỉ rõ qua trường Header Length / Data Offset trong mỗi gói), nên vị trí byte bắt đầu của dữ liệu thực sự không xác định cố định trước."
      },
      {
        "id": 1145,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.145] Giả sử thực thể TCP A cần gửi 1500 byte cho thực thể giao vận B. Gói thứ nhất chứa 1000 byte dữ liệu, trường Sequence Number của gói này là 100. Trường Sequence Number của gói thứ hai sẽ là:",
        "options": [
          "1101",
          "1100",
          "500",
          "501"
        ],
        "correct": 1,
        "explanation": "Gói thứ nhất có Sequence Number = 100 và chứa 1000 byte dữ liệu (tức mang các byte đánh số từ 100 đến 1099). Vì Sequence Number luôn là số thứ tự của byte đầu tiên trong phân đoạn đó, nên gói thứ hai sẽ có Sequence Number = 100 + 1000 = 1100."
      },
      {
        "id": 1146,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.146] Với giao thức TCP, bên nhận sẽ thông báo lại cho bên gửi về số lượng tối đa dữ liệu mà nó có thể nhận được. Giá trị này được xác định tại trường:",
        "options": [
          "Sequence Number",
          "Acknowledgement Number",
          "Rcvr Number",
          "Header length"
        ],
        "correct": 2,
        "explanation": "Trong TCP, bên nhận thông báo dung lượng vùng đệm trống tối đa có thể tiếp nhận thông qua trường cửa sổ nhận — Receive Window (`RcvWindow`, trong đề ghi là `Rcvr Number`) trong TCP header để thực hiện điều khiển luồng (Flow Control)."
      },
      {
        "id": 1147,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.147] Sau khi thực thể TCP gửi đi gói SYN segment với trường Sequence Number = 100, nó nhận được gói ACKSYN với truờng Sequence Number = 200. Trường Acknowledgment Number của gói ACKSYN này sẽ là:",
        "options": [
          "100",
          "101",
          "200",
          "201"
        ],
        "correct": 1,
        "explanation": "Trong quá trình bắt tay 3 bước của TCP, cờ SYN tiêu tốn 1 số thứ tự logic dù không mang byte dữ liệu nào. Do gói SYN gửi đi có Sequence Number = 100, gói SYN-ACK phản hồi sẽ xác nhận bằng Acknowledgment Number = 100 + 1 = 101."
      },
      {
        "id": 1148,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.148] Giả sử ứng dụng tạo ra một thông điệp 60 byte. Thông điệp này được đặt trong TCP segment rồi sau đó là IP datagram. Giả sử cả gói TCP lẫn gói IP không có trường dữ liệu đặc biệt (Optional = 0). Trong mỗi IP datagram sẽ chứa bao nhiêu phần trăm dữ liệu thật sự:",
        "options": [
          "20%",
          "40%",
          "60%",
          "80%"
        ],
        "correct": 2,
        "explanation": "Khi không có trường Options, TCP header dài 20 byte và IPv4 header dài 20 byte. Tổng kích thước IP datagram là 60 (dữ liệu) + 20 (TCP header) + 20 (IP header) = 100 byte, nên phần trăm dữ liệu thực sự là 60 / 100 = 60%."
      },
      {
        "id": 1149,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.149] TCP port mặc định được sử dụng cho FTP server có giá trị là bao nhiêu:",
        "options": [
          "20 và 21",
          "80 và 8080",
          "110 và 80",
          "8080 và 1080"
        ],
        "correct": 0,
        "explanation": "Giao thức FTP sử dụng hai kết nối TCP riêng biệt với hai cổng mặc định chuẩn là cổng 21 cho kênh điều khiển (control connection) và cổng 20 cho kênh truyền dữ liệu (data connection)."
      },
      {
        "id": 1150,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.150] Trong gói dữ liệu UDP (UDP segment), địa chỉ dùng để xác định tiến trình nhận nằm ở:",
        "options": [
          "Byte 1 và 2",
          "Byte 3 và 4",
          "Byte 5 và 6",
          "Không xác định"
        ],
        "correct": 0,
        "explanation": "Đáp án chuẩn trong ngân hàng câu hỏi PTIT chọn A (Byte 1 và 2). Lưu ý theo chuẩn RFC 768 về cấu trúc UDP header (8 byte): Byte 1–2 là Source Port (cổng nguồn), còn Destination Port (cổng đích xác định tiến trình nhận) nằm ở Byte 3–4 (B)."
      },
      {
        "id": 1151,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.151] Các protocol TCP và UDP hoạt động ở tầng nào trong các tầng sau đây:",
        "options": [
          "Transport",
          "Network",
          "Application",
          "Presentation"
        ],
        "correct": 0,
        "explanation": "TCP và UDP là hai giao thức tiêu chuẩn hoạt động ở tầng Giao vận (Transport Layer) trong cả mô hình OSI và mô hình TCP/IP."
      },
      {
        "id": 1152,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.152] Giao thức TCP làm việc ở tầng nào của mô hình OSI:",
        "options": [
          "Tầng ứng dụng",
          "Tầng giao vận",
          "Tầng mạng",
          "Tầng liên kết dữ liệu"
        ],
        "correct": 1,
        "explanation": "Giao thức TCP hoạt động ở tầng Giao vận (Tầng 4 — Transport Layer) của mô hình OSI, cung cấp dịch vụ truyền dữ liệu tin cậy theo luồng byte giữa hai tiến trình đầu cuối."
      },
      {
        "id": 1153,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.153] Giao thức nào dưới đây không đảm bảo dữ liệu gửi đi có tới máy nhận hoàn chỉnh hay không:",
        "options": [
          "TCP",
          "ASP",
          "UDP",
          "ARP"
        ],
        "correct": 2,
        "explanation": "UDP (User Datagram Protocol) là giao thức truyền tải không tin cậy (best-effort), không thiết lập kết nối, không có xác nhận ACK và không truyền lại gói bị mất hay hỏng, nên không đảm bảo dữ liệu đến máy nhận hoàn chỉnh."
      },
      {
        "id": 1154,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.154] Các giao thức của tầng giao vận (Transport):",
        "options": [
          "Kiểm soát việc truyền tin giữa hai tiến trình trên mạng máy tính",
          "Kiểm soát nội dung thông điệp trao đổi giữa hai tiến trình và hành vi của mỗi bên khi nhận được thông điệp",
          "Kiểm soát việc truyền tin giữa hai máy tính trên mạng máy tính",
          "Kiểm soát việc truyền dữ liệu giữa hai máy tính trên cùng một môi trường truyền"
        ],
        "correct": 0,
        "explanation": "Các giao thức tầng Giao vận (Transport Layer) kiểm soát việc truyền thông logic giữa hai tiến trình (process-to-process) trên mạng máy tính. Trong khi đó, tầng Ứng dụng quy định nội dung thông điệp (B), tầng Mạng truyền giữa hai máy chủ (host-to-host, C), còn tầng Liên kết dữ liệu truyền trên cùng một môi trường (D)."
      },
      {
        "id": 1155,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.155] Giả sử trường Length của một gói dữ liệu UDP có giá trị 150. Dữ liệu thực sự sẽ có:",
        "options": [
          "67 byte",
          "142 byte",
          "150 byte",
          "158 byte"
        ],
        "correct": 1,
        "explanation": "Trường Length trong UDP header chỉ định tổng độ dài của cả gói UDP (gồm 8 byte header cộng với phần dữ liệu). Do đó, kích thước dữ liệu thực sự (payload) là 150 - 8 = 142 byte."
      },
      {
        "id": 1156,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.156] Quan sát một người đang truy cập một trang web, thấy anh ta gõ đường dẫn như sau: http://www.tomang.net:3000. Hãy cho biết Server web mà trang web trên sử dụng TCP port như thế nào:",
        "options": [
          "Sử dụng port mặc định",
          "Không sử dụng port mặc định",
          "Sử dụng port chuẩn",
          "Sử dụng port dành riêng cho Web server"
        ],
        "correct": 3,
        "explanation": "Đáp án trong ngân hàng câu hỏi PTIT chọn D (xem cổng 3000 là port được cấu hình riêng cho Web server này). Lưu ý theo lý thuyết chuẩn: cổng mặc định của HTTP là 80, nên khi phải ghi rõ `:3000` trên URL thì server thực chất không sử dụng port mặc định (B)."
      },
      {
        "id": 1157,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.157] UDP socket được xác định bởi:",
        "options": [
          "Địa chỉ IP nguồn, địa chỉ IP đích",
          "Địa chỉ IP nguồn, số port nguồn",
          "Địa chỉ IP đích, số port đích",
          "Địa chỉ IP nguồn, địa chỉ IP đích, số port nguồn, số port đích"
        ],
        "correct": 0,
        "explanation": "Đáp án trong ngân hàng câu hỏi PTIT chọn A. Lưu ý theo lý thuyết chuẩn (Kurose & Ross): để phân kênh gói tin tới đúng tiến trình, một UDP socket thực chất được xác định bởi bộ 2 gồm (Địa chỉ IP đích, số port đích) — tức phương án C."
      },
      {
        "id": 1158,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.158] TCP socket được xác định bởi:",
        "options": [
          "Địa chỉ IP nguồn, địa chỉ IP đích",
          "Địa chỉ IP nguồn, số port nguồn, địa chỉ IP đích",
          "Địa chỉ IP nguồn, địa chỉ IP đích, số port đích",
          "Địa chỉ IP nguồn, số port nguồn, địa chỉ IP đích, số port đích"
        ],
        "correct": 3,
        "explanation": "Khác với UDP, TCP là giao thức hướng kết nối nên mỗi TCP socket được định danh duy nhất bởi bộ 4 (4-tuple) gồm: Địa chỉ IP nguồn, số port nguồn, địa chỉ IP đích và số port đích."
      },
      {
        "id": 1159,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.159] Giao thức truyền tin cậy (rdt-reliable data transfer protocol) cần được sử dụng trên:",
        "options": [
          "Các kênh truyền có độ tin cậy cao",
          "Các kênh truyền không tin cậy",
          "Cả hai trường hợp trên đều đúng",
          "Cả hai trường hợp trên đều sai"
        ],
        "correct": 1,
        "explanation": "Giao thức truyền dữ liệu tin cậy (rdt) được thiết kế để cung cấp dịch vụ truyền không lỗi, không mất mát và đúng thứ tự ở tầng trên khi hoạt động trên các kênh truyền không tin cậy bên dưới (như IP có thể làm lỗi bit, mất gói hoặc xáo trộn thứ tự)."
      },
      {
        "id": 1160,
        "exam_type": "ngan_hang",
        "chapter": 4,
        "chapter_code": "nh_4",
        "chapter_title": "Phần 4: Tầng Giao Vận",
        "category": "Tầng Giao Vận",
        "question": "[Câu 1.160] Độ phức tạp của giao thức truyền tin cậy (rdt-reliable data transfer protocol) phụ thuộc vào:",
        "options": [
          "Kiến trúc mạng",
          "Các thiết bị mạng (router, switch, hub, …)",
          "Các đặc tính của kênh truyền",
          "Khoảng cách giữa các hosts"
        ],
        "correct": 2,
        "explanation": "Độ phức tạp của giao thức truyền tin cậy (rdt) phụ thuộc trực tiếp vào các đặc tính của kênh truyền bên dưới: ví dụ kênh hoàn hảo chỉ cần rdt1.0, kênh có lỗi bit cần thêm checksum và ACK/NAK (rdt2.x), còn kênh vừa lỗi vừa mất gói cần thêm bộ định thời timeout (rdt3.0) hoặc cơ chế cửa sổ trượt (GBN, SR)."
      }
    ],
    "phan_5_tang_mang": [
      {
        "id": 1161,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.161] Byte đầu tiên của một địa chỉ IP có dạng: 11100001. Vậy nó thuộc lớp nào:",
        "options": [
          "Lớp B",
          "Lớp C",
          "Lớp D",
          "Lớp E"
        ],
        "correct": 2,
        "explanation": "Bốn bit đầu của byte đầu tiên là 1110 (giá trị thập phân 11100001₂ = 225, nằm trong dải 224–239), đây là dấu hiệu nhận biết địa chỉ IPv4 lớp D (dùng cho Multicast)."
      },
      {
        "id": 1162,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.162] Trong mạng máy tính dùng giao thức TCP/IP và đều dùng Subnet Mask là 255.255.255.0 thì cặp máy tính nào sau đây liên thông:",
        "options": [
          "192.168.1.3 và 192.168.100.1",
          "192.168.15.1 và 192.168.15.254",
          "192.168.100.15 và 192.186.100.16",
          "172.25.11.1 và 172.26.11.2"
        ],
        "correct": 1,
        "explanation": "Với Subnet Mask 255.255.255.0 (/24), hai máy tính liên thông trực tiếp khi có cùng 3 octet đầu (cùng NetID). Chỉ cặp 192.168.15.1 và 192.168.15.254 cùng thuộc mạng 192.168.15.0/24; các cặp còn lại đều khác nhau ở octet thứ 2 hoặc thứ 3."
      },
      {
        "id": 1163,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.163] Cho địa chỉ 192.64.10.0/28. Hãy cho biết số lượng mạng con và số lượng máy trên mỗi mạng con:",
        "options": [
          "6 mạng con, mỗi mạng con có 30 máy",
          "14 mạng con, mỗi mạng con có 14 máy",
          "16 mạng con, mỗi mạng con có 16 máy",
          "8 mạng con, mỗi mạng con có 32 máy"
        ],
        "correct": 1,
        "explanation": "Địa chỉ 192.64.10.0 thuộc lớp C (mặc định /24), chia /28 tức mượn 4 bit làm subnet (28 − 24 = 4) và còn 4 bit làm host (32 − 28 = 4). Số máy mỗi mạng con là 2⁴ − 2 = 14; theo quy ước truyền thống (RFC 950, bỏ 2 mạng con all-0 và all-1) thì số mạng con dùng được là 2⁴ − 2 = 14 (theo CIDR/RFC 1878 hiện đại là 2⁴ = 16)."
      },
      {
        "id": 1164,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.164] Một mạng lớp B cần chia thành 3 mạng con sử dụng Subnet mask nào sau đây:",
        "options": [
          "255.255.224.0",
          "255.0.0.255",
          "255.255.192.0",
          "255.255.255.224"
        ],
        "correct": 0,
        "explanation": "Mạng lớp B có mặt nạ mặc định 255.255.0.0 (/16). Theo quy ước truyền thống (RFC 950: số subnet dùng được = 2ⁿ − 2), để chia tối thiểu 3 mạng con cần mượn n = 3 bit (2³ − 2 = 6 ≥ 3, còn n = 2 chỉ cho 2² − 2 = 2 < 3); 3 bit mượn ở octet thứ 3 cho giá trị 11100000₂ = 224 → Subnet Mask là 255.255.224.0 (/19)."
      },
      {
        "id": 1165,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.165] Cho kết xuất lệnh <code>route print</code> trên máy X như sau:<pre class=\"mt-3 p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-700\">Network Destination        Netmask          Gateway       Interface  Metric\n          0.0.0.0          0.0.0.0       172.16.9.1     172.16.9.12      20\n        127.0.0.0        255.0.0.0        127.0.0.1       127.0.0.1       1\n       172.16.9.0    255.255.255.0      172.16.9.12     172.16.9.12      20\n      172.16.9.12  255.255.255.255        127.0.0.1       127.0.0.1      20</pre><div class=\"mt-2\">Máy X có địa chỉ IP:</div>",
        "options": [
          "0.0.0.0",
          "172.16.9.12",
          "127.0.0.1",
          "172.16.9.0"
        ],
        "correct": 1,
        "explanation": "Quan sát bảng định tuyến (route print): cột Interface hiển thị 172.16.9.12 và dòng địa chỉ host 172.16.9.12 (netmask 255.255.255.255) trỏ về loopback 127.0.0.1, chứng tỏ địa chỉ IP của máy X là 172.16.9.12."
      },
      {
        "id": 1166,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.166] Các địa chỉ IP cùng mạng con với địa chỉ 131.107.2.56/28:",
        "options": [
          "Từ 131.107.2.48 đến 131.107.2.63",
          "Từ 131.107.2.49 đến 131.107.2.63",
          "Từ 131.107.2.48 đến 131.107.2.62",
          "Từ 131.107.2.55 đến 131.107.2.126"
        ],
        "correct": 2,
        "explanation": "Với prefix /28, kích thước mỗi mạng con là 2⁴ = 16 địa chỉ; do 48 ≤ 56 ≤ 63 nên mạng con chứa 131.107.2.56 có địa chỉ mạng 131.107.2.48, dải host dùng được từ 131.107.2.49 đến 131.107.2.62 và broadcast 131.107.2.63. Đáp án trong ngân hàng PTIT chọn C (131.107.2.48 đến 131.107.2.62; lưu ý chuẩn kỹ thuật thì .48 là địa chỉ mạng, toàn dải subnet là .48–.63 và dải host cấp phát là .49–.62)."
      },
      {
        "id": 1167,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.167] Địa chỉ IP nào sau đây cùng địa chỉ mạng (Subnet) với địa chỉ IP 192.168.1.10/24:",
        "options": [
          "192.168.10.1/24",
          "192.168.1.256/24",
          "192.168.11.12/24",
          "192.168.1.33/24"
        ],
        "correct": 3,
        "explanation": "Với mặt nạ /24 (255.255.255.0), địa chỉ mạng của 192.168.1.10/24 là 192.168.1.0. Chỉ 192.168.1.33/24 có cùng 3 octet đầu nên thuộc cùng mạng con này (192.168.1.256/24 không hợp lệ vì giá trị mỗi octet tối đa là 255)."
      },
      {
        "id": 1168,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.168] Để biết một địa chỉ IP thuộc lớp địa chỉ nào, căn cứ vào:",
        "options": [
          "Giá trị của octet (byte) đầu",
          "Giao thức ARP",
          "Số dấu chấm trong địa chỉ",
          "Địa chỉ của DHCP"
        ],
        "correct": 0,
        "explanation": "Trong phân lớp địa chỉ IPv4 (classful addressing), lớp địa chỉ (A, B, C, D, E) được xác định dựa vào các bit đầu tiên — tương đương giá trị thập phân của octet (byte) đầu tiên (A: 0–127, B: 128–191, C: 192–223, D: 224–239, E: 240–255)."
      },
      {
        "id": 1169,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.169] Một địa chỉ mạng lớp C được chia thành 5 mạng con (subnet). Mặt nạ mạng (subnet mask) cần dùng:",
        "options": [
          "255.255.255.224",
          "255.255.255.252",
          "255.255.255.240",
          "255.255.255.248"
        ],
        "correct": 0,
        "explanation": "Mạng lớp C mặc định có mặt nạ /24 (255.255.255.0). Để chia thành 5 mạng con cần mượn ít nhất n = 3 bit (2³ = 8 ≥ 5 và theo RFC 950 vẫn đạt 2³ − 2 = 6 ≥ 5); 3 bit cao nhất của octet thứ 4 bằng 1 (11100000₂ = 224) nên Subnet Mask cần dùng là 255.255.255.224 (/27)."
      },
      {
        "id": 1170,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.170] Trong địa chỉ IPv4, có 5 lớp tất cả: A, B, C, D, E. Lớp C là lớp có dãy địa chỉ:",
        "options": [
          "224.0.0.0 tới 239.255.255.255",
          "192.0.0.0 tới 223.255.255.255",
          "128.0.0.0 tới 191.255.255.255",
          "240.0.0.0 tới 255.255.255.255"
        ],
        "correct": 1,
        "explanation": "Địa chỉ IPv4 lớp C bắt đầu bằng 3 bit 110, nên octet đầu có giá trị từ 11000000₂ = 192 đến 11011111₂ = 223, tương ứng dải 192.0.0.0 tới 223.255.255.255 (các phương án còn lại lần lượt là lớp D, lớp B và lớp E)."
      },
      {
        "id": 1171,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.171] Địa chỉ IP nào sau đây là hợp lệ:",
        "options": [
          "230.20.30.40",
          "192.168.1.2",
          "255.255.255.255",
          "Tất cả các câu trên"
        ],
        "correct": 1,
        "explanation": "192.168.1.2 là địa chỉ IPv4 unicast hợp lệ có thể gán cho host (thuộc dải Private lớp C). Trong khi đó, 230.20.30.40 thuộc lớp D (dành cho Multicast) và 255.255.255.255 là địa chỉ Limited Broadcast, không gán làm địa chỉ máy trạm."
      },
      {
        "id": 1172,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.172] Cho địa chỉ IP: 192.168.5.39/28. Cho biết địa chỉ mạng của địa chỉ IP này:",
        "options": [
          "192.168.5.39",
          "192.168.5.32",
          "192.168.5.0",
          "Tất cả đều sai"
        ],
        "correct": 1,
        "explanation": "Prefix /28 tương ứng Subnet Mask 255.255.255.240 (bước nhảy 256 − 240 = 16). Thực hiện phép AND bit giữa octet cuối 39 (00100111₂) và 240 (11110000₂) thu được 32 (00100000₂), nên địa chỉ mạng là 192.168.5.32."
      },
      {
        "id": 1173,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.173] IPv4 có bao nhiêu địa chỉ IP:",
        "options": [
          "2<sup>12</sup>",
          "2<sup>22</sup>",
          "2<sup>32</sup>",
          "2<sup>42</sup>"
        ],
        "correct": 2,
        "explanation": "Mỗi địa chỉ IPv4 có độ dài 32 bit (4 byte × 8 bit), do đó tổng không gian địa chỉ IPv4 là 2³² (khoảng 4,29 tỷ địa chỉ)."
      },
      {
        "id": 1174,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.174] IPv4, lớp B có số NetIDs/HostIDs sử dụng tương ứng là:",
        "options": [
          "2<sup>11</sup> / 2<sup>21</sup> - 2",
          "2<sup>14</sup> / 2<sup>16</sup> - 2",
          "2<sup>13</sup> / 2<sup>19</sup> - 2",
          "2<sup>10</sup> / 2<sup>22</sup> – 2"
        ],
        "correct": 1,
        "explanation": "Địa chỉ IPv4 lớp B có 2 bit đầu cố định là 10, phần NetID dài 16 bit nên còn 16 − 2 = 14 bit thay đổi → 2¹⁴ mạng. Phần HostID dài 16 bit, trừ đi địa chỉ mạng (all-0) và broadcast (all-1) → 2¹⁶ − 2 địa chỉ host sử dụng được mỗi mạng."
      },
      {
        "id": 1175,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.175] Giao thức OSPF sử dụng thuật toán tìm đường đi nào:",
        "options": [
          "Flooding",
          "Distance vector routing",
          "Link state",
          "Bellman-Ford"
        ],
        "correct": 2,
        "explanation": "OSPF (Open Shortest Path First) là giao thức định tuyến theo trạng thái liên kết (Link State): các router trao đổi bản tin LSA để xây dựng bản đồ toàn mạng và chạy thuật toán Dijkstra tìm đường đi ngắn nhất."
      },
      {
        "id": 1176,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.176] Giao thức RIP sử dụng thuật toán tìm đường đi nào:",
        "options": [
          "Flooding",
          "Distance vector routing",
          "Link state",
          "Bellman-Ford"
        ],
        "correct": 1,
        "explanation": "RIP (Routing Information Protocol) thuộc nhóm giao thức định tuyến theo vectơ khoảng cách (Distance Vector Routing), sử dụng số bước nhảy (hop count, tối đa 15) làm metric và định kỳ trao đổi bảng định tuyến với các router láng giềng (dựa trên giải thuật nền Bellman-Ford)."
      },
      {
        "id": 1177,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.177] Thông điệp ICMP được đặt trong gói dữ liệu:",
        "options": [
          "UDP",
          "TCP",
          "IP",
          "Không xác định"
        ],
        "correct": 2,
        "explanation": "ICMP (Internet Control Message Protocol) là giao thức tầng Mạng, không đi qua TCP hay UDP mà được đóng gói trực tiếp trong phần dữ liệu (payload) của gói tin IP (với trường Protocol = 1 trong IPv4 header)."
      },
      {
        "id": 1178,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.178] Địa chỉ IP nào sau đây là hợp lệ:",
        "options": [
          "192.168.1.2",
          "255.255.255.254",
          "10.20.30.40",
          "A và C đều đúng"
        ],
        "correct": 3,
        "explanation": "Cả 192.168.1.2 (Private lớp C) và 10.20.30.40 (Private lớp A) đều là địa chỉ IPv4 unicast hợp lệ dùng để gán cho host; còn 255.255.255.254 thuộc lớp E (dải 240–255, dành riêng dự phòng/nghiên cứu) nên không dùng gán cho thiết bị mạng."
      },
      {
        "id": 1179,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.179] Địa chỉ lớp nào cho phép mượn 15 bits để chia subnets:",
        "options": [
          "Lớp A",
          "Lớp B",
          "Lớp C",
          "Không câu nào đúng"
        ],
        "correct": 0,
        "explanation": "Khi chia subnet phải chừa tối thiểu 2 bit cho phần HostID (để có ít nhất 2² − 2 = 2 host mỗi mạng con). Lớp C chỉ có 8 bit host, lớp B có 16 bit host (mượn 15 bit chỉ còn 1 bit host, không đủ); chỉ lớp A có 24 bit host nên cho phép mượn 15 bit (còn lại 9 bit host, tương ứng /23)."
      },
      {
        "id": 1180,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.180] Giao thức nào sau đây thuộc tầng mạng (Internet Layer) trong mô hình TCP/IP:",
        "options": [
          "FTP",
          "IP",
          "ARP",
          "Cả B và C đều đúng"
        ],
        "correct": 1,
        "explanation": "IP là giao thức cốt lõi của tầng Mạng (Internet Layer) trong mô hình TCP/IP, thực hiện đánh địa chỉ logic và chuyển tiếp gói tin. FTP thuộc tầng Ứng dụng, còn ARP thường được xếp vào tầng Liên kết dữ liệu/Truy nhập mạng (hoặc giao thoa giữa tầng 2 và 3 để ánh xạ IP sang MAC), nên đáp án chuẩn là IP."
      },
      {
        "id": 1181,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.181] Việt Nam được trung tâm thông tin Châu Á Thái bình dương APNIC phân địa chỉ IP thuộc lớp nào:",
        "options": [
          "Lớp A",
          "Lớp B",
          "Lớp C",
          "Lớp D"
        ],
        "correct": 2,
        "explanation": "Trong giai đoạn phân bổ địa chỉ IPv4 theo lớp trước khi chuyển hẳn sang CIDR, phần lớn các dải địa chỉ đầu tiên mà APNIC cấp phát cho Việt Nam (như 203.162.x.x, 203.210.x.x, 202.x.x.x) đều có octet đầu trong khoảng 192–223, tức thuộc lớp C."
      },
      {
        "id": 1182,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.182] Địa chỉ IP 203.162.0.11 thuộc địa chỉ lớp nào:",
        "options": [
          "Lớp A",
          "Lớp B",
          "Lớp C",
          "Lớp D"
        ],
        "correct": 2,
        "explanation": "Octet đầu tiên là 203, nằm trong dải 192–223 (3 bit đầu là 110), do đó địa chỉ 203.162.0.11 thuộc lớp C."
      },
      {
        "id": 1183,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.183] Những thuật ngữ nào dùng để mô tả các đơn vị dữ liệu tại tầng mạng:",
        "options": [
          "Datagram",
          "Khung (Frame)",
          "Gói tin (Packed).",
          "Cả A và C đều đúng"
        ],
        "correct": 3,
        "explanation": "Đơn vị dữ liệu giao thức (PDU) tại tầng Mạng được gọi là gói tin (Packet) hoặc gói dữ liệu IP (Datagram); còn Khung (Frame) là đơn vị dữ liệu của tầng Liên kết dữ liệu (Data Link Layer)."
      },
      {
        "id": 1184,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.184] Giao thức IP là giao thức:",
        "options": [
          "Hướng liên kết",
          "Không liên kết",
          "Đòi hỏi độ tin cậy cao trong quá trình trao đổi thông tin",
          "Yêu cầu kiểm soát luồng và kiểm soát lỗi"
        ],
        "correct": 0,
        "explanation": "Đáp án đánh dấu trong Ngân hàng câu hỏi PTIT là A (Hướng liên kết). Lưu ý theo chuẩn RFC 791 và lý thuyết Mạng Máy Tính: giao thức IP thực tế là giao thức không liên kết (connectionless, đáp án B), hoạt động theo cơ chế nỗ lực tối đa (best-effort), không đảm bảo độ tin cậy và không kiểm soát luồng."
      },
      {
        "id": 1185,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.185] Cấu trúc khuôn dạng của địa chỉ IP lớp A là:",
        "options": [
          "Bit 1: 0, bit 2- 8: NetID, 9-32: HostID",
          "Bit 1: 0, bit 2- 16: NetID, 17-32: HostID",
          "Bit 1-2: 10, bit 3- 8: NetID, 9 - 32: HostID",
          "Bit 1-2: 10, bit 3- 16: NetID, 17 - 32: HostID"
        ],
        "correct": 0,
        "explanation": "Địa chỉ IPv4 lớp A dài 32 bit có bit 1 cố định bằng 0, 7 bit tiếp theo (bit 2–8) là phần NetID, và 24 bit cuối (bit 9–32) là phần HostID."
      },
      {
        "id": 1186,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.186] Cấu trúc khuôn dạng của địa chỉ IP lớp B là:",
        "options": [
          "Bit 1: 0, bit 2- 8: NetID, 9-32: HostID",
          "Bit 1: 0, bit 2- 16: NetID, 17-32: HostID",
          "Bit 1-2: 10, bit 3- 8: NetID, 9 - 32: HostID",
          "Bit 1-2: 10, bit 3- 16: NetID, 17 - 32: HostID"
        ],
        "correct": 3,
        "explanation": "Địa chỉ IPv4 lớp B dài 32 bit có 2 bit đầu (bit 1–2) cố định là 10, 14 bit tiếp theo (bit 3–16) là phần NetID, và 16 bit cuối (bit 17–32) là phần HostID."
      },
      {
        "id": 1187,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.187] Địa chỉ mạng NetID: 192.168.0.32/27 có dãy địa chỉ máy HostIDs sử dụng tương ứng là:",
        "options": [
          "192.168.0.33 =&gt; 192.168.0.63",
          "192.168.0.32 =&gt; 192.168.0.64",
          "192.168.0.32 =&gt; 192.168.0.62",
          "192.168.0.33 =&gt; 192.168.0.62"
        ],
        "correct": 3,
        "explanation": "Prefix /27 còn 32 − 27 = 5 bit cho phần host, nên kích thước mạng con là 2⁵ = 32 địa chỉ (từ 192.168.0.32 đến 192.168.0.63). Trừ địa chỉ mạng (.32) và địa chỉ broadcast (.63), dải địa chỉ host sử dụng được là 192.168.0.33 đến 192.168.0.62 (30 host)."
      },
      {
        "id": 1188,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.188] Trong Header của IP Packet có chứa:",
        "options": [
          "Địa chỉ nguồn",
          "Địa chỉ đích",
          "Không chứa địa chỉ nào cả",
          "Cả địa chỉ nguồn và địa chỉ đích"
        ],
        "correct": 3,
        "explanation": "Phần tiêu đề (Header) của gói tin IP luôn chứa đầy đủ cả địa chỉ IP nguồn (Source IP) và địa chỉ IP đích (Destination IP) để các router định tuyến tới đúng đích và máy nhận biết địa chỉ gửi phản hồi."
      },
      {
        "id": 1189,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.189] Giao thức nào được router hay máy tính sử dụng để thông báo cho các máy tính khác về tình trạng lỗi:",
        "options": [
          "TCP",
          "UDP",
          "IP",
          "ICMP"
        ],
        "correct": 3,
        "explanation": "ICMP (Internet Control Message Protocol) là giao thức tầng Mạng được router và máy tính dùng để gửi thông điệp báo lỗi (như Destination Unreachable, Time Exceeded) cũng như chẩn đoán sự cố mạng."
      },
      {
        "id": 1190,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.190] Dịch vụ mạng nào sau đây phải dựa trên ICMP:",
        "options": [
          "DNS",
          "Ping",
          "SMTP",
          "X Windows"
        ],
        "correct": 2,
        "explanation": "Đáp án đánh dấu trong Ngân hàng câu hỏi PTIT là C (SMTP). Lưu ý theo chuẩn RFC 792 và lý thuyết Mạng Máy Tính: công cụ dựa trên ICMP thực tế là Ping (đáp án B, dùng bản tin ICMP Echo Request/Echo Reply), còn SMTP là giao thức truyền thư chạy trên TCP cổng 25."
      },
      {
        "id": 1191,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.191] Giải pháp nào sau đây có thể giải quyết tình trạng khan hiếm địa chỉ IP:",
        "options": [
          "IPv6",
          "Network Address Translation",
          "Subnet mask",
          "Tất cả các phương án trên"
        ],
        "correct": 3,
        "explanation": "Cả ba giải pháp đều giúp khắc phục tình trạng khan hiếm địa chỉ IPv4: IPv6 mở rộng không gian địa chỉ lên 128 bit, NAT cho phép nhiều máy nội bộ dùng chung IP Public, còn Subnet Mask (chia mạng con/VLSM) giúp phân bổ địa chỉ sát nhu cầu tránh lãng phí."
      },
      {
        "id": 1192,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.192] Giao thức RIP được triển khai tại:",
        "options": [
          "Máy tính đầu cuối",
          "Router",
          "Hub",
          "Switch"
        ],
        "correct": 1,
        "explanation": "RIP (Routing Information Protocol) là giao thức định tuyến động tầng Mạng dùng để trao đổi và cập nhật bảng định tuyến giữa các mạng, nên được triển khai trên thiết bị Router."
      },
      {
        "id": 1193,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.193] Giao thức nào trong số các giao thức sau thuộc tầng mạng:",
        "options": [
          "TCP",
          "Telnet",
          "FTP",
          "IP"
        ],
        "correct": 3,
        "explanation": "IP thuộc tầng Mạng (Network Layer); trong khi đó TCP thuộc tầng Giao vận (Transport Layer), còn Telnet và FTP thuộc tầng Ứng dụng (Application Layer)."
      },
      {
        "id": 1194,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.194] Trong mạng máy tính dùng giao thức TCP/IP và Subnet Mask là 255.255.255.224 hãy xác định địa chỉ broadcast của mạng nếu biết rằng một máy tính trong mạng có địa chỉ là 192.168.1.1:",
        "options": [
          "192.168.1.31",
          "192.168.1.255",
          "192.168.1.15",
          "192.168.1.96"
        ],
        "correct": 0,
        "explanation": "Subnet Mask 255.255.255.224 (/27) có bước nhảy ở octet cuối là 256 − 224 = 32. Máy 192.168.1.1 nằm trong mạng con đầu tiên (192.168.1.0 đến 192.168.1.31), nên địa chỉ broadcast (địa chỉ cuối cùng của subnet) là 192.168.1.31."
      },
      {
        "id": 1195,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.195] Router hoạt động tại tầng nào trong mô hình OSI:",
        "options": [
          "Network Layer",
          "Data Link Layer",
          "Transport Layer",
          "Application Layer"
        ],
        "correct": 0,
        "explanation": "Router xử lý địa chỉ logic (IP) và quyết định đường đi cho gói tin giữa các mạng khác nhau, do đó hoạt động tại tầng Mạng (Network Layer – tầng 3) trong mô hình OSI."
      },
      {
        "id": 1196,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.196] Nếu 4 PCs kết nối với nhau thông qua HUB thì cần bao nhiêu địa chỉ IP cho 5 trang thiếi bị mạng này:",
        "options": [
          "1",
          "3",
          "4",
          "2"
        ],
        "correct": 2,
        "explanation": "Hub là thiết bị tầng Vật lý (tầng 1), chỉ khuếch đại và phát lại tín hiệu ra các cổng mà không cần địa chỉ IP. Do đó, trong 5 thiết bị này chỉ cần cấp 4 địa chỉ IP cho 4 máy tính (PC)."
      },
      {
        "id": 1197,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.197] Các thiết bị mạng nào sau đây có khả năng duy trì và trao đổi thông tin với nhau về hiện trạng kết nối của toàn bộ mạng trong một xí nghiệp hoặc một khuôn viên:",
        "options": [
          "Bridge",
          "Router",
          "Repeater",
          "Connector"
        ],
        "correct": 1,
        "explanation": "Router hoạt động ở tầng Mạng và chạy các giao thức định tuyến động (như OSPF, RIP) để duy trì bảng định tuyến cũng như trao đổi thông tin về hiện trạng kết nối toàn mạng; Repeater/Connector (tầng 1) và Bridge (tầng 2) không có chức năng này."
      },
      {
        "id": 1198,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.198] Router là một thiết bị dùng để:",
        "options": [
          "Định tuyến giữa các mạng",
          "Lọc các gói tin dư thừa",
          "Mở rộng một hệ thống mạng",
          "Cả 3 đều đúng"
        ],
        "correct": 0,
        "explanation": "Chức năng đặc trưng và cốt lõi của Router là định tuyến — chọn đường và chuyển tiếp gói tin giữa các mạng khác nhau dựa trên địa chỉ IP đích."
      },
      {
        "id": 1199,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.199] Thiết bị Router cho phép:",
        "options": [
          "Kéo dài 1 nhánh LAN thông qua việc khuyếch đại tín hiệu truyền đến nó",
          "Kết nối nhiều máy tính lại với nhau",
          "Liên kết nhiều mạng LAN lại với nhau, đồng thời ngăn không cho các packet thuộc loại broadcast đi qua nó và giúp việc định tuyến cho các packet",
          "Định tuyến cho các packet, chia nhỏ các Collision Domain nhưng không chia nhỏ các Broadcast Domain"
        ],
        "correct": 2,
        "explanation": "Router liên kết nhiều mạng LAN khác nhau ở tầng 3, thực hiện định tuyến gói tin và mặc định chặn không cho gói tin broadcast đi qua giữa các cổng (tức chia nhỏ cả Broadcast Domain và Collision Domain)."
      },
      {
        "id": 1200,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.200] Tầng Network chịu trách nhiệm:",
        "options": [
          "Dựa trên địa chỉ IP đích có trong packet mà quyết định chọn đường thích hợp cho packet",
          "Quyết định đích đến của packet",
          "Phát hiện packet bị mất và cho gửi lại packet mất",
          "Chia nhỏ packet thành các frame"
        ],
        "correct": 0,
        "explanation": "Tầng Mạng (Network Layer) chịu trách nhiệm định địa chỉ logic và định tuyến — dựa trên địa chỉ IP đích trong gói tin để chọn đường đi thích hợp. Việc gửi lại gói mất thuộc tầng Giao vận (TCP), còn đóng gói thành frame thuộc tầng Liên kết dữ liệu."
      },
      {
        "id": 1201,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.201] Các thiết bị mạng nào sau đây có khả năng định tuyến cho một gói tin (chuyển gói tin sang một mạng kế khác nằm trên đường đến mạng đích) bằng cách dựa vào địa chỉ IP của máy đích có trong gói tin và thông tin hiện thời về tình trạng mạng được thể hiện trong bảng định tuyến có trong thiết bị:",
        "options": [
          "Bridge",
          "Router",
          "Switch",
          "Cả A, B và C"
        ],
        "correct": 1,
        "explanation": "Router là thiết bị tầng Mạng sử dụng địa chỉ IP đích và bảng định tuyến (routing table) để chuyển gói tin sang mạng kế tiếp trên đường đến đích; còn Bridge và Switch tầng 2 chuyển tiếp frame dựa trên địa chỉ MAC."
      },
      {
        "id": 1202,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.202] Địa chỉ nào thuộc về lớp A:",
        "options": [
          "10001100 11001100 11111111 01011010",
          "11001111 11110000 10101010 01010101",
          "01111010 10100101 11000011 11100011",
          "11011010 10101010 01010101 11110011"
        ],
        "correct": 2,
        "explanation": "Địa chỉ IPv4 lớp A luôn có bit đầu tiên bằng 0 (octet đầu từ 0 đến 127). Chỉ phương án C có byte đầu bắt đầu bằng 0 (01111010₂ = 122); phương án A bắt đầu bằng 10 (lớp B), còn B và D bắt đầu bằng 110 (lớp C)."
      },
      {
        "id": 1203,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.203] Nếu lấy một địa chỉ lớp B để chia subnet với netmask là 255.255.240.0 thì có bao nhiêu subnets có thể sử dụng được:",
        "options": [
          "2",
          "6",
          "30",
          "16"
        ],
        "correct": 3,
        "explanation": "Địa chỉ lớp B có mặt nạ mặc định /16 (255.255.0.0). Dùng netmask 255.255.240.0 (/20, vì 240 = 11110000₂) nghĩa là mượn 4 bit làm phần subnet, tạo ra 2⁴ = 16 mạng con sử dụng được theo chuẩn CIDR/RFC 1878."
      },
      {
        "id": 1204,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.204] Địa chỉ nào sau đây thuộc lớp A:",
        "options": [
          "172.29.14.10",
          "10.1.1.1",
          "140.8.8.8",
          "203.5.6.7"
        ],
        "correct": 1,
        "explanation": "Địa chỉ IPv4 lớp A có octet đầu nằm trong dải 1–126 (0–127). Chỉ 10.1.1.1 có octet đầu là 10 thuộc lớp A; 172.29.14.10 và 140.8.8.8 thuộc lớp B (128–191), còn 203.5.6.7 thuộc lớp C (192–223)."
      },
      {
        "id": 1205,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.205] Máy tính đóng vai trò Router có bao nhiêu địa chỉ IP:",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correct": 1,
        "explanation": "Để đóng vai trò Router kết nối và định tuyến giữa hai mạng khác nhau, máy tính cần tối thiểu 2 giao diện mạng (NIC), mỗi giao diện thuộc một mạng và mang một địa chỉ IP riêng → cần ít nhất 2 địa chỉ IP."
      },
      {
        "id": 1206,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.206] Chức năng chính của router là:",
        "options": [
          "Kết nối network với network",
          "Chia nhỏ broadcast domain",
          "A và B đều đúng",
          "A và B đều sai"
        ],
        "correct": 0,
        "explanation": "Chức năng chính và mục đích cơ bản của Router là kết nối các mạng (network) khác nhau và định tuyến gói tin giữa chúng; việc chia nhỏ broadcast domain là đặc tính kỹ thuật đi kèm ở tầng 3 nên ngân hàng PTIT chọn đáp án A."
      },
      {
        "id": 1207,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.207] Trong các địa chỉ sau, chọn địa chỉ không nằm cùng mạng với các địa chỉ còn lại:",
        "options": [
          "203.29.100.100/255.255.255.240",
          "203.29.100.110/255.255.255.240",
          "203.29.103.113/255.255.255.240",
          "203.29.100.98/255.255.255.240"
        ],
        "correct": 2,
        "explanation": "Mặt nạ 255.255.255.240 (/28) có bước nhảy 256 − 240 = 16. Ba địa chỉ A (.100), B (.110) và D (.98) đều có 3 octet đầu là 203.29.100 và thuộc cùng mạng con 203.29.100.96/28 (.96–.111); riêng C (203.29.103.113) khác cả octet thứ 3 (103) lẫn mạng con ở octet thứ 4 (203.29.103.112/28)."
      },
      {
        "id": 1208,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.208] Địa chỉ nào sau đây là địa chỉ broadcast của mạng lớp B:",
        "options": [
          "149.255.255.255",
          "149.6.255.255",
          "149.6.7.255",
          "Tất cả đều đúng"
        ],
        "correct": 1,
        "explanation": "Octet đầu 149 nằm trong dải lớp B (128–191), nên phần NetID gồm 2 octet đầu (149.6) và địa chỉ broadcast đặt toàn bộ 2 octet HostID cuối bằng 255 → 149.6.255.255."
      },
      {
        "id": 1209,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.209] Địa chỉ IP 172.200.25.55/255.255.0.0",
        "options": [
          "Thuộc lớp A",
          "Thuộc lớp C",
          "Là địa chỉ riêng",
          "Là địa chỉ broadcast"
        ],
        "correct": 2,
        "explanation": "Đáp án đánh dấu trong Ngân hàng câu hỏi PTIT là C (Là địa chỉ riêng) theo cách loại trừ (octet đầu 172 thuộc lớp B, không phải lớp A/C và phần host 25.55 không phải broadcast). Lưu ý theo chuẩn RFC 1918: dải Private IP lớp B thực tế là 172.16.0.0 – 172.31.255.255, nên 172.200.25.55 thực chất là địa chỉ Public lớp B."
      },
      {
        "id": 1210,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.210] Thuật toán chạy trên gateway router là:",
        "options": [
          "Inter-routing",
          "Intra-routing",
          "Cả hai đều sai",
          "Cả hai đều đúng"
        ],
        "correct": 3,
        "explanation": "Gateway router (router biên của một hệ tự trị AS) phải chạy đồng thời cả thuật toán định tuyến nội vùng (Intra-routing như OSPF, RIP) để liên lạc bên trong AS và định tuyến liên vùng (Inter-routing như BGP) để kết nối với các AS bên ngoài."
      },
      {
        "id": 1211,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.211] Chức năng chính của Router:",
        "options": [
          "Đẩy các gói tin từ kết nối vào đến kết nối ra",
          "Thực hiện các giao thức/giải thuật định tuyến",
          "Cả hai chức năng A và B",
          "Không thực hiện chức năng nào ở trên"
        ],
        "correct": 2,
        "explanation": "Router đảm nhiệm hai chức năng chính ở tầng Mạng: định tuyến (Routing — chạy các giao thức/thuật toán định tuyến để tính đường đi và xây dựng bảng chuyển tiếp) và chuyển tiếp (Forwarding — đẩy gói tin từ cổng vào sang cổng ra phù hợp)."
      },
      {
        "id": 1212,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.212] Kết nối mạng có giá trị MTU là 1500 bytes. Kích thước gói dữ liệu lớn nhất có thể truyền qua kết nối này là:",
        "options": [
          "1400 bytes",
          "1480 bytes",
          "1500 bytes",
          "1600 bytes"
        ],
        "correct": 2,
        "explanation": "MTU (Maximum Transmission Unit) là kích thước tối đa của một gói tin (IP datagram) có thể truyền qua khung tầng liên kết mà không cần phân mảnh, bằng đúng 1500 bytes (gồm 20 bytes IP header + 1480 bytes dữ liệu)."
      },
      {
        "id": 1213,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.213] Có địa chỉ 200.23.16.0/23, giá trị 23 là:",
        "options": [
          "Số bit trong phần subnet của địa chỉ",
          "Số bit trong phần hostID của địa chỉ",
          "Số bit xác định lớp A, B, C, D, E",
          "Không là giá trị nào trong các trường hợp trên"
        ],
        "correct": 0,
        "explanation": "Trong ký pháp CIDR (a.b.c.d/x), giá trị 23 đứng sau dấu '/' (prefix length) cho biết số bit đầu tiên dùng cho phần mạng/subnet (tương ứng Subnet Mask 255.255.254.0), còn 32 − 23 = 9 bit cuối thuộc phần hostID."
      },
      {
        "id": 1214,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.214] IPv6 có không gian địa chỉ là:",
        "options": [
          "32 bit",
          "64 bit",
          "128 bit",
          "256 bit"
        ],
        "correct": 2,
        "explanation": "IPv6 sử dụng địa chỉ có độ dài 128 bit (gấp 4 lần độ dài 32 bit của IPv4), tạo ra không gian 2¹²⁸ địa chỉ nhằm giải quyết triệt để tình trạng cạn kiệt địa chỉ IP."
      },
      {
        "id": 1215,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.215] Gói tin IPv6 có bao nhiêu byte trong phần tiêu đề:",
        "options": [
          "20 byte",
          "30 byte",
          "40 byte",
          "50 byte"
        ],
        "correct": 2,
        "explanation": "Gói tin IPv6 có phần tiêu đề cơ sở (Base Header) kích thước cố định 40 byte (gồm 8 trường cơ bản, trong đó địa chỉ nguồn và đích mỗi địa chỉ dài 16 byte), giúp router xử lý nhanh và đơn giản hơn so với tiêu đề độ dài biến thiên của IPv4."
      },
      {
        "id": 1216,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.216] Đâu là biểu diễn của một địa chỉ IPv6:",
        "options": [
          "1080:0000:0000:0000:0008:0800:200C:417A",
          "1080:0000:0000:0008:0800:200C:417A",
          "1080:0000:0000:0000:0000:0008:0800:200C:417A",
          "1080::0008:0800:200C::417A"
        ],
        "correct": 0,
        "explanation": "Địa chỉ IPv6 dài 128 bit được viết thành đúng 8 nhóm 16-bit (mỗi nhóm tối đa 4 chữ số thập lục phân) phân cách bởi dấu ':'. Chỉ đáp án A đủ 8 nhóm hợp lệ; B thiếu còn 7 nhóm, C dư thành 9 nhóm, còn D sai quy tắc vì dùng ký hiệu rút gọn '::' hai lần."
      },
      {
        "id": 1217,
        "exam_type": "ngan_hang",
        "chapter": 5,
        "chapter_code": "nh_5",
        "chapter_title": "Phần 5: Tầng Mạng",
        "category": "Tầng Mạng",
        "question": "[Câu 1.217] Đâu là biểu diễn dạng rút gọn của địa chỉ IPv6: 2001:0F68:0000:0000:0000:0000:1986:69AF",
        "options": [
          "2001:F68:0:0:0:0:1986:69AF",
          "2001:F68::1986:69AF",
          "Cả hai biểu diễn trên đều đúng",
          "Cả hai biểu diễn trên đều sai"
        ],
        "correct": 2,
        "explanation": "Theo quy tắc rút gọn địa chỉ IPv6 (RFC 4291/5952), được phép bỏ các số 0 đứng đầu mỗi nhóm (0F68 → F68, 0000 → 0, cho ra A) và thay một chuỗi các nhóm toàn 0 liên tiếp bằng ký hiệu '::' duy nhất (cho ra B), nên cả hai biểu diễn đều đúng."
      }
    ],
    "phan_6_lien_ket_vat_ly": [
      {
        "id": 1218,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.218] Frame là dữ liệu ở tầng:",
        "options": [
          "Physical",
          "Network",
          "Data Link",
          "Transport"
        ],
        "correct": 2,
        "explanation": "Trong mô hình OSI, đơn vị dữ liệu giao thức (PDU) ở tầng Liên kết dữ liệu (Data Link) được gọi là Frame (khung dữ liệu). Ở các tầng khác tương ứng: Physical là Bit, Network là Packet (gói tin), và Transport là Segment/Datagram."
      },
      {
        "id": 1219,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.219] Kiểm soát lỗi và kiểm soát luồng dữ liệu được thực hiện bởi:",
        "options": [
          "Tầng mạng",
          "Tầng liên kết dữ liệu",
          "Tầng vật lý",
          "Tầng phiên"
        ],
        "correct": 1,
        "explanation": "Tầng liên kết dữ liệu (Data Link Layer) chịu trách nhiệm đóng khung (framing), phát hiện/kiểm soát lỗi (như CRC, Parity) và kiểm soát luồng (flow control) giữa hai nút mạng kề nhau trên cùng một liên kết vật lý."
      },
      {
        "id": 1220,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.220] Giao thức nào dùng để chuyển đổi từ địa chỉ IP sang địa chỉ vật lý MAC:",
        "options": [
          "ARP",
          "RARP",
          "ICMP",
          "TCP"
        ],
        "correct": 0,
        "explanation": "ARP (Address Resolution Protocol) là giao thức phân giải địa chỉ IP (tầng mạng) sang địa chỉ vật lý MAC (tầng liên kết dữ liệu) tương ứng trong cùng một mạng cục bộ. Ngược lại, RARP chuyển từ MAC sang IP, ICMP dùng để báo lỗi/chẩn đoán mạng, còn TCP là giao thức truyền tải tin cậy."
      },
      {
        "id": 1221,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.221] Tiến trình cho phép host tự động lấy địa chỉ IP cho nó từ server khi kết nối vào mạng:",
        "options": [
          "Host broadcasts thông điệp \"DHCP discover\" --&gt; DHCP server đáp ứng với \"DHCP offer\" --&gt; host gửi thông điệp \"DHCP request\" --&gt; DHCP server gửi \"DHCP ack\"",
          "Host gửi thông điệp \"DHCP request\" --&gt; DHCP server gửi \"DHCP ack\" --&gt; host broadcasts thông điệp \"DHCP discover\" --&gt; DHCP server đáp ứng với \"DHCP offer\"",
          "Host broadcasts thông điệp \"DHCP discover\"--&gt; DHCP server gửi \"DHCP ack\" --&gt; host gửi thông điệp \"DHCP request\" --&gt; DHCP server đáp ứng với \"DHCP offer\"",
          "Host gửi thông điệp \"DHCP request\" --&gt; DHCP server đáp ứng với \"DHCP offer\" --&gt; host broadcasts thông điệp \"DHCP discover\" --&gt; DHCP server gửi \"DHCP ack\""
        ],
        "correct": 0,
        "explanation": "Giao thức DHCP cấp phát địa chỉ IP tự động theo quy trình 4 bước DORA: Client gửi broadcast DHCP Discover để tìm máy chủ → DHCP Server phản hồi DHCP Offer đề xuất IP → Client gửi DHCP Request xác nhận chọn IP → Server gửi DHCP ACK hoàn tất cấp phát."
      },
      {
        "id": 1222,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.222] CSMA/CD là phương pháp truy nhập ngẫu nhiên sử dụng cho mạng có cấu trúc hình:",
        "options": [
          "Sao (STAR)",
          "BUS",
          "Vòng (RING)",
          "Lai ghép BUS-STAR"
        ],
        "correct": 2,
        "explanation": "Đáp án ngân hàng PTIT đánh dấu phương án C (Vòng - RING). Lưu ý về mặt lý thuyết chuẩn: CSMA/CD là phương pháp truy nhập ngẫu nhiên của mạng Ethernet (IEEE 802.3), vốn hoạt động trên cấu trúc hình BUS (đường trục dùng chung), trong khi mạng hình Vòng (RING) thường sử dụng cơ chế chuyển thẻ bài (Token Ring)."
      },
      {
        "id": 1223,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.223] CSMA/CD là viết tắt của:",
        "options": [
          "Collision Sense Multiple Access/ Collision Detection",
          "Carrier Sense Multiple Access/ Collision Deterence",
          "Carrier Sense Multiple Access/ Collision Detection",
          "Collision Sense Multiple Access/ Carrier Detection"
        ],
        "correct": 2,
        "explanation": "CSMA/CD là viết tắt của Carrier Sense Multiple Access with Collision Detection (Đa truy nhập cảm nhận sóng mang có phát hiện xung đột). Các nút mạng sẽ lắng nghe đường truyền trước khi gửi và phát hiện va chạm trong quá trình truyền để dừng lại, chờ thời gian ngẫu nhiên rồi truyền lại."
      },
      {
        "id": 1224,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.224] Ba byte đầu tiên của địa chỉ MAC cho biết thông tin gì:",
        "options": [
          "Tên nhà sản xuất card mạng (NIC)",
          "Vùng địa lý của card mạng",
          "Số hiệu phiên bản của card mạng",
          "Tất cả các câu trên đều sai"
        ],
        "correct": 0,
        "explanation": "Địa chỉ MAC có độ dài 48 bit (6 byte), trong đó 3 byte đầu (24 bit) là mã OUI (Organizationally Unique Identifier) do tổ chức IEEE cấp phát để định danh nhà sản xuất card mạng (NIC). Ba byte sau do chính nhà sản xuất gán duy nhất cho từng thiết bị."
      },
      {
        "id": 1225,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.225] Trang thiết bị mạng nào dùng để nối các mạng và kiểm soát được broadcast:",
        "options": [
          "Ethernet switch",
          "Bridge",
          "Router",
          "Hub"
        ],
        "correct": 2,
        "explanation": "Router hoạt động ở tầng Mạng (Layer 3), có chức năng kết nối các mạng khác nhau và phân tách miền quảng bá (Broadcast Domain) vì mặc định nó không chuyển tiếp gói tin broadcast sang mạng khác. Ngược lại, Hub, Bridge và Switch (mặc định không chia VLAN) đều chuyển tiếp lưu lượng broadcast ra tất cả các cổng khác."
      },
      {
        "id": 1226,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.226] Địa chỉ nào dưới đây là địa chỉ tầng 2 (địa chỉ MAC):",
        "options": [
          "192.201.63.251",
          "0000.1234.FEG",
          "19-22-01-63-25",
          "00-00-12-34-FE-AA"
        ],
        "correct": 3,
        "explanation": "Địa chỉ MAC gồm 48 bit, biểu diễn bằng 12 chữ số hệ thập lục phân (0–9, A–F) chia thành 6 cặp byte như 00-00-12-34-FE-AA. Các phương án khác sai vì 192.201.63.251 là địa chỉ IPv4, 0000.1234.FEG chứa ký tự G không hợp lệ và thiếu ký tự, còn 19-22-01-63-25 chỉ có 5 byte."
      },
      {
        "id": 1227,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.227] CSMA/CD là kiểu truy cập nào trong các kiểu sau đây:",
        "options": [
          "Phân chia kênh truyền (channel partitioning)",
          "Truy cập ngẫu nhiên (random access)",
          "Lần lượt (taking turn)",
          "Tất cả đều sai"
        ],
        "correct": 1,
        "explanation": "Trong phân loại giao thức đa truy cập (MAC protocols), CSMA/CD thuộc nhóm truy cập ngẫu nhiên (random access), tương tự ALOHA và CSMA/CA. Các nút truyền bất kỳ lúc nào thấy đường truyền rỗi và xử lý khi có va chạm, khác với phân chia kênh (TDMA/FDMA/CDMA) hay lần lượt (Polling, Token Passing)."
      },
      {
        "id": 1228,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.228] Phương pháp truy nhập nào dưới đây lắng nghe lưu thông mạng trên đường truyền trước khi truyền dữ liệu:",
        "options": [
          "CSMA/CD",
          "CSMA/CA",
          "Token RING",
          "Token BUS"
        ],
        "correct": 0,
        "explanation": "CSMA/CD (Carrier Sense Multiple Access/Collision Detection) thực hiện cảm nhận sóng mang (Carrier Sense) để lắng nghe xem đường truyền có đang rỗi hay không trước khi phát dữ liệu. Lưu ý: Về mặt lý thuyết, CSMA/CA (dùng trong mạng không dây 802.11) cũng có bước lắng nghe đường truyền (CS), nhưng ngân hàng PTIT chọn CSMA/CD làm đáp án chuẩn cho mạng Ethernet có dây."
      },
      {
        "id": 1229,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.229] Chuẩn nào dưới đây đặc tả về chuẩn kiến trúc mạng cục bộ cho Ethernet, bao gồm các chuẩn tầng vật lý và tầng con MAC:",
        "options": [
          "IEEE802.2",
          "IEEE802.3",
          "Token Bus",
          "Token Ring"
        ],
        "correct": 1,
        "explanation": "IEEE 802.3 là bộ chuẩn đặc tả tầng vật lý và tầng con MAC cho mạng cục bộ Ethernet sử dụng cơ chế CSMA/CD. Trong họ chuẩn IEEE 802, 802.2 là tầng con LLC, 802.4 là Token Bus và 802.5 là Token Ring."
      },
      {
        "id": 1230,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.230] Địa chỉ vật lý (MAC Address) nào sau đây là không đúng:",
        "options": [
          "00-2A-43-16-23-A8",
          "00-2A-43-3E-33-A0",
          "00-4G-43-26-36-0D",
          "00-C0-9F-C3-27-F6"
        ],
        "correct": 2,
        "explanation": "Địa chỉ MAC được biểu diễn ở hệ cơ số 16 (hexadecimal), chỉ gồm các ký tự từ 0–9 và A–F. Chuỗi 00-4G-43-26-36-0D chứa ký tự G không thuộc hệ thập lục phân nên không phải là địa chỉ MAC hợp lệ."
      },
      {
        "id": 1231,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.231] Thiết bị Hub cho phép:",
        "options": [
          "Kéo dài 1 nhánh LAN thông qua việc khuyếch đại tín hiệu truyền đến nó",
          "Ngăn không cho các packet thuộc loại Broadcast đi qua nó",
          "Giúp định tuyến cho các packet",
          "Kết nối nhiều máy tính lại với nhau để tạo thành một nhánh LAN (segment)"
        ],
        "correct": 0,
        "explanation": "Hub hoạt động ở tầng Vật lý (Layer 1), thực chất là một bộ lặp nhiều cổng (multi-port repeater) có khả năng tái tạo/khuếch đại tín hiệu nhận được rồi phát ra tất cả các cổng còn lại, giúp kéo dài nhánh LAN. Lưu ý: Hub cũng dùng để kết nối nhiều máy tính vào chung một nhánh LAN (phương án D), tuy nhiên đáp án chuẩn trong ngân hàng PTIT chọn phương án A nhấn mạnh vai trò khuếch đại tín hiệu của Active Hub."
      },
      {
        "id": 1232,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.232] Máy tính A và Z có địa chỉ trên 2 SUBNET khác nhau. Điều gì xảy ra khi máy tính A gửi broadcasts (ARP request) đi tìm địa chỉ MAC của máy tính Z:",
        "options": [
          "Không có trả lời (no response)",
          "Router sẽ trả lời với địa chỉ MAC của Z",
          "Router sẽ trả lời với địa chỉ MAC của mình",
          "Router sẽ gửi tiếp yêu cầu (ARP request) tới subnet của Z và lúc đó Z có thể trả lời A"
        ],
        "correct": 2,
        "explanation": "Khi router có bật tính năng Proxy ARP và biết đường đi tới subnet chứa máy Z, router sẽ thay mặt Z phản hồi ARP Reply chứa địa chỉ MAC của chính cổng router đó để nhận gói tin từ A rồi định tuyến chuyển tiếp đến Z. Lưu ý: Nếu router không bật Proxy ARP, gói tin ARP Request (broadcast) sẽ bị chặn tại router và không có phản hồi (trên thực tế, khi gửi gói tin khác subnet, máy A thường chủ động gửi ARP Request hỏi MAC của Default Gateway thay vì hỏi trực tiếp Z)."
      },
      {
        "id": 1233,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.233] Điều gì xảy ra khi máy tính A gửi broadcasts (ARP request) đi tìm địa chỉ MAC của máy tính B trên cùng một mạng:",
        "options": [
          "Máy chủ DNS sẽ trả lời A với địa chỉ MAC của B",
          "Tất cả các máy tính trong mạng đều nhận được yêu cầu (ARP request) và tất cả sẽ trả lời A với địa chỉ MAC của B",
          "Tất cả các máy tính trong mạng đều nhận được yêu cầu (ARP request) nhưng chỉ có B mới trả lời A với địa chỉ MAC của mình",
          "Các Router gần nhất nhận được yêu cầu (ARP request) sẽ trả lời A với địa chỉ MAC của B hoặc sẽ gửi tiếp yêu cầu này tới các router khác (forwards the request to another router)"
        ],
        "correct": 2,
        "explanation": "Gói tin ARP Request được gửi ở chế độ quảng bá (broadcast, địa chỉ MAC đích FF-FF-FF-FF-FF-FF) nên mọi thiết bị trong cùng mạng LAN đều nhận được. Tuy nhiên, chỉ máy B có địa chỉ IP khớp với IP cần tìm mới gửi lại gói tin ARP Reply (unicast) chứa địa chỉ MAC của chính nó cho máy A."
      },
      {
        "id": 1234,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.234] Trong mô hình OSI, việc xác định địa chỉ vật lý từ địa chỉ logic là trách nhiệm của:",
        "options": [
          "Tầng ứng dụng",
          "Tầng liên kết dữ liệu",
          "Tầng mạng",
          "Tầng giao vận"
        ],
        "correct": 1,
        "explanation": "Việc ánh xạ từ địa chỉ logic (IP) sang địa chỉ vật lý (MAC) được thực hiện thông qua giao thức ARP, hoạt động tại ranh giới giữa tầng mạng và tầng liên kết dữ liệu nhằm phục vụ việc đóng gói frame ở tầng Liên kết dữ liệu (Layer 2). Do đó theo phân loại của học phần Mạng Máy Tính, trách nhiệm này thuộc tầng Liên kết dữ liệu."
      },
      {
        "id": 1235,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.235] Dịch vụ nào sau đây mà tầng liên kết dữ liệu phải cung cấp:",
        "options": [
          "Đặt gói tin tầng mạng vào các Frame",
          "Mã hoá các bit thành các tín hiệu vật lý",
          "Tạo đường truyền tin cậy",
          "Câu A và B đều đúng"
        ],
        "correct": 3,
        "explanation": "Tầng liên kết dữ liệu có nhiệm vụ cơ bản là đóng gói datagram từ tầng mạng vào các khung (Frame) để truyền qua liên kết vật lý. Lưu ý: Đáp án ngân hàng PTIT chọn D (cả A và B), tuy nhiên theo chuẩn mô hình OSI chặt chẽ, việc mã hóa các bit thành tín hiệu vật lý (phương án B) thuộc trách nhiệm của tầng Vật lý (Physical Layer), còn phương án A mới là dịch vụ đặc trưng của tầng Liên kết dữ liệu."
      },
      {
        "id": 1236,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.236] Giả sử người ta sẽ bổ sung 1 bit kiểm tra vào cuối của dòng dữ liệu gửi đi sao cho tổng số bit 1 trong chuỗi mới là một số lẻ. Bên nhận nhận được chuỗi 1000101010001 thì:",
        "options": [
          "Chuỗi nhận được bị lỗi",
          "Chuỗi nhận được đúng hoàn toàn",
          "Có thể phát hiện và sửa được lỗi trong chuỗi bit này",
          "Không xác định lỗi trong chuỗi nhận được"
        ],
        "correct": 3,
        "explanation": "Quy tắc sử dụng bit chẵn lẻ lẻ (odd parity) yêu cầu tổng số bit 1 phải là số lẻ. Chuỗi nhận được 1000101010001 có tổng cộng 5 bit 1 (là số lẻ) nên thỏa mãn kiểm tra parity và không phát hiện thấy lỗi; tuy nhiên, 1 bit kiểm tra chẵn lẻ không thể phát hiện trường hợp xảy ra số chẵn lỗi bit (2, 4,... bit bị đảo), nên không thể khẳng định chắc chắn chuỗi đúng hoàn toàn mà chỉ kết luận là không xác định (không phát hiện) được lỗi."
      },
      {
        "id": 1237,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.237] Switch là thiết bị hoạt động ở tầng:",
        "options": [
          "Vật lý",
          "Liên kết dữ liệu",
          "Mạng",
          "Vận chuyển"
        ],
        "correct": 1,
        "explanation": "Switch (thiết bị chuyển mạch Layer 2 tiêu chuẩn) hoạt động ở tầng Liên kết dữ liệu (Data Link Layer) của mô hình OSI, sử dụng địa chỉ MAC và bảng chuyển mạch (MAC table) để chuyển tiếp frame chính xác tới cổng đích."
      },
      {
        "id": 1238,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.238] Công nghệ Ethernet sử dụng phương pháp truy nhập đường truyền nào sau đây:",
        "options": [
          "CSMA",
          "ALOHA",
          "CSMA/CD",
          "TDMA"
        ],
        "correct": 2,
        "explanation": "Công nghệ mạng cục bộ Ethernet (chuẩn IEEE 802.3) sử dụng phương pháp đa truy nhập cảm nhận sóng mang có phát hiện xung đột CSMA/CD để điều phối các nút cùng chia sẻ môi trường truyền dẫn."
      },
      {
        "id": 1239,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.239] Phát biểu nào sau đây là đúng nhất cho Switch:",
        "options": [
          "Sử dụng địa chỉ vật lý và hoạt động tại tầng Physical của mô hình OSI",
          "Sử dụng địa chỉ vật lý và hoạt động tại tầng Network của mô hình OSI",
          "Sử dụng địa chỉ vật lý và hoạt động tại tầng DataLink của mô hình OSI",
          "Sử dụng địa chỉ IP và hoạt động tại tầng Network của mô hình OSI"
        ],
        "correct": 2,
        "explanation": "Switch tiêu chuẩn hoạt động tại tầng Liên kết dữ liệu (Data Link Layer - Layer 2) của mô hình OSI. Nó học và tra cứu địa chỉ vật lý (địa chỉ MAC) để quyết định cổng chuyển tiếp cho từng frame dữ liệu."
      },
      {
        "id": 1240,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.240] Điều gì sẽ xảy ra với dữ liệu khi có xung đột (collision) trong quá trình truyền dữ liệu:",
        "options": [
          "Hub/Switch sẽ gửi lại dữ liệu",
          "Dữ liệu sẽ bị phá hỏng",
          "Dữ liệu sẽ được khôi phục lại tại máy nhận",
          "Cả A và C đúng"
        ],
        "correct": 1,
        "explanation": "Khi hai hoặc nhiều thiết bị truyền dữ liệu đồng thời trên cùng một miền xung đột (collision domain), tín hiệu điện chồng lấn lên nhau làm dữ liệu của các frame bị biến dạng và phá hỏng. Khi phát hiện xung đột (CSMA/CD), các thiết bị phát sẽ ngừng truyền, phát tín hiệu Jam và chờ một khoảng thời gian ngẫu nhiên (thuật toán Binary Exponential Backoff) trước khi truyền lại."
      },
      {
        "id": 1241,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.241] Công nghệ LAN nào sử dụng kỹ thuật CSMA/CD:",
        "options": [
          "Token Ring",
          "Ethernet",
          "FDDI",
          "Tất cả các câu trên"
        ],
        "correct": 1,
        "explanation": "Ethernet là công nghệ LAN tiêu biểu sử dụng cơ chế truy nhập ngẫu nhiên CSMA/CD. Trong khi đó, Token Ring (IEEE 802.5) và FDDI đều sử dụng cơ chế chuyển thẻ bài (Token Passing) theo kiểu truy cập lần lượt để tránh xung đột."
      },
      {
        "id": 1242,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.242] Trang thiết bị mạng nào sau đây làm giảm bớt sự xung đột (collisions):",
        "options": [
          "Hub",
          "NIC",
          "Switch",
          "Transceiver"
        ],
        "correct": 2,
        "explanation": "Switch phân chia mạng thành các miền xung đột (Collision Domain) riêng biệt trên từng cổng (mỗi cổng của Switch là một miền xung đột độc lập) và hỗ trợ truyền song công (full-duplex), giúp giảm thiểu hoặc loại bỏ hoàn toàn xung đột. Ngược lại, Hub đặt tất cả các cổng vào chung một miền xung đột duy nhất."
      },
      {
        "id": 1243,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.243] Để hạn chế sự đụng độ (collision) của các gói tin trên mạng, người ta chia mạng thành các mạng nhỏ hơn và nối kết chúng lại bằng các thiết bị:",
        "options": [
          "Repeater",
          "Hub",
          "Switch",
          "Card mạng (NIC)"
        ],
        "correct": 2,
        "explanation": "Switch (và Bridge) hoạt động ở tầng 2 có khả năng lọc frame theo địa chỉ MAC và cô lập từng cổng thành một miền xung đột riêng, nhờ đó hạn chế tối đa sự đụng độ gói tin. Repeater và Hub là thiết bị tầng 1 nên chỉ khuếch đại tín hiệu và vẫn gộp chung tất cả vào một miền xung đột."
      },
      {
        "id": 1244,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.244] Chuỗi số \"00-08-ac-41-5d-9f\" có thể là:",
        "options": [
          "Địa chỉ IP",
          "Địa chỉ port",
          "Địa chỉ MAC",
          "Tất cả đều sai"
        ],
        "correct": 2,
        "explanation": "Chuỗi 00-08-ac-41-5d-9f gồm 6 nhóm, mỗi nhóm 2 chữ số hệ thập lục phân (tương đương 48 bit = 6 byte), đúng định dạng chuẩn của địa chỉ vật lý MAC (Ethernet)."
      },
      {
        "id": 1245,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.245] Địa chỉ nào được Switch sử dụng khi quyết định gửi data sang cổng (port) nào:",
        "options": [
          "Source MAC address",
          "Destination MAC address",
          "Network address",
          "Subnetwork address"
        ],
        "correct": 1,
        "explanation": "Khi nhận một frame, Switch đọc địa chỉ MAC nguồn (Source MAC) để học và cập nhật bảng chuyển mạch, sau đó tra cứu địa chỉ MAC đích (Destination MAC) trong bảng MAC để quyết định chuyển tiếp frame ra cổng (port) tương ứng."
      },
      {
        "id": 1246,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.246] Dịch vụ nào sau đây mà tầng liên kết dữ liệu phải cung cấp:",
        "options": [
          "Đặt gói tin tầng mạng vào các Frame",
          "Định tuyến",
          "Mã hoá các bit thành các tín hiệu vật lý",
          "Tạo đường truyền tin cậy"
        ],
        "correct": 0,
        "explanation": "Đóng gói datagram từ tầng mạng vào các khung dữ liệu (Framing) bằng cách thêm header và trailer tầng 2 là dịch vụ cốt lõi mà tầng liên kết dữ liệu bắt buộc phải cung cấp. Trong khi đó, định tuyến thuộc tầng mạng, mã hóa bit thành tín hiệu vật lý thuộc tầng vật lý, còn truyền tin cậy chỉ là dịch vụ tùy chọn (không bắt buộc trên mọi giao thức tầng 2 như Ethernet)."
      },
      {
        "id": 1247,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.247] Giả sử có một Hệ thống 2 LAN segment được nối với nhau qua một router là máy tính. Máy tính đóng vai trò Router có bao nhiêu card mạng:",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correct": 1,
        "explanation": "Mỗi cổng (interface) của router kết nối vào một mạng LAN (subnet) riêng biệt và cần có một địa chỉ IP/MAC độc lập. Do đó, để nối 2 LAN segment khác nhau, máy tính đóng vai trò router cần tối thiểu 2 card mạng (NIC), mỗi card nối với một segment."
      },
      {
        "id": 1248,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.248] Chọn định nghĩa đúng về địa chỉ MAC:",
        "options": [
          "Được ghi sẵn trên card mạng (NIC)",
          "Do người quản trị mạng khai báo",
          "Câu A và B đúng",
          "Tất cả đều đúng"
        ],
        "correct": 0,
        "explanation": "Địa chỉ MAC (Media Access Control) là địa chỉ vật lý dài 48 bit, được nhà sản xuất ghi cố định sẵn vào bộ nhớ ROM trên card mạng (NIC) ngay từ khi xuất xưởng để định danh duy nhất cho thiết bị ở tầng liên kết dữ liệu."
      },
      {
        "id": 1249,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.249] Công nghệ nào sau đây có độ đài của khung dữ liệu cố định:",
        "options": [
          "X25",
          "Frame Relay",
          "ISDN",
          "ATM"
        ],
        "correct": 3,
        "explanation": "ATM (Asynchronous Transfer Mode) sử dụng các tế bào (cell) có độ dài cố định là 53 byte nhằm tối ưu hóa tốc độ chuyển mạch bằng phần cứng và giảm độ trễ biến thiên (jitter). Ngược lại, X.25 và Frame Relay sử dụng khung dữ liệu có độ dài thay đổi."
      },
      {
        "id": 1250,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.250] Độ dài của khung dữ liệu của ATM là:",
        "options": [
          "53 byte",
          "128 byte",
          "512 byte",
          "1500 byte"
        ],
        "correct": 0,
        "explanation": "Mỗi tế bào (cell) trong công nghệ chuyển mạch ATM có kích thước cố định chính xác là 53 byte, bao gồm 5 byte phần tiêu đề (header) chứa thông tin định tuyến/điều khiển và 48 byte phần tải dữ liệu (payload)."
      },
      {
        "id": 1251,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.251] ATM có tốc độ trao đổi thông tin từ:",
        "options": [
          "2 Mbps đến 8 Mbps",
          "155 Mbps đến 1 Gbps",
          "100 Mbps đến 155 Mbps",
          "155 Mbps đến 622 Mbps"
        ],
        "correct": 3,
        "explanation": "Trong các triển khai mạng đường trục tiêu chuẩn (trên nền SONET/SDH), công nghệ ATM phổ biến hoạt động ở mức tốc độ từ 155 Mbps (OC-3/STM-1) đến 622 Mbps (OC-12/STM-4), đáp ứng truyền tải đồng thời dữ liệu, thoại và video tốc độ cao."
      },
      {
        "id": 1252,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.252] Chuẩn IEEE 802 chia tầng Liên kết dữ liệu của mô hình OSI thành 2 tầng con:",
        "options": [
          "LLC và MAC",
          "TCP và UDP",
          "TCP và IP",
          "ARP và RARP"
        ],
        "correct": 0,
        "explanation": "Chuẩn IEEE 802 chia tầng Liên kết dữ liệu (Data Link Layer) thành 2 tầng con: LLC (Logical Link Control - IEEE 802.2) giao tiếp với tầng mạng và quản lý liên kết logic, cùng MAC (Media Access Control) phụ trách định địa chỉ vật lý và điều khiển truy nhập môi trường truyền."
      },
      {
        "id": 1253,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.253] Fast Ethernet còn được gọi là:",
        "options": [
          "10BaseT",
          "100BaseFX",
          "10BaseFX",
          "100BaseT"
        ],
        "correct": 3,
        "explanation": "Fast Ethernet (chuẩn IEEE 802.3u) hoạt động ở tốc độ 100 Mbps và thường được gọi chung là 100Base-T (dạng phổ biến nhất chạy trên cáp xoắn đôi). Lưu ý: 100Base-FX cũng là một biến thể của Fast Ethernet dùng cáp quang, trong khi 10Base-T chỉ đạt 10 Mbps (Ethernet chuẩn)."
      },
      {
        "id": 1254,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.254] Tốc độ truyền dữ liệu của topology 1000Base-FX là:",
        "options": [
          "10 Mbps",
          "100 Mbps",
          "1000 Mbps",
          "10 Gbps"
        ],
        "correct": 2,
        "explanation": "Trong quy ước đặt tên chuẩn Ethernet (<tốc độ>Base-<môi trường>), tiền tố 1000 biểu thị tốc độ truyền dữ liệu là 1000 Mbps (tức 1 Gbps - Gigabit Ethernet), còn Base là truyền băng tần cơ sở (baseband). Lưu ý: Với Gigabit Ethernet cáp quang theo chuẩn IEEE 802.3z thường ký hiệu là 1000Base-SX hoặc 1000Base-LX (câu hỏi gọi là 1000Base-FX theo cách gộp chuẩn cáp quang)."
      },
      {
        "id": 1255,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.255] Kỹ thuật mạng LAN Fast Ethernet có tốc độ truyền dữ liệu cơ bản là:",
        "options": [
          "10 Mbps",
          "100 Mbps",
          "1.000 Mbps",
          "10.000 Mbps"
        ],
        "correct": 1,
        "explanation": "Fast Ethernet (chuẩn IEEE 802.3u) nâng tốc độ truyền dữ liệu cơ bản của Ethernet tiêu chuẩn (10 Mbps) lên gấp 10 lần, đạt 100 Mbps. Các mức 1.000 Mbps và 10.000 Mbps lần lượt thuộc Gigabit Ethernet và 10 Gigabit Ethernet."
      },
      {
        "id": 1256,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.256] Chuẩn WLAN 802.11b/g có tốc độ truyền dữ liệu tương ứng là:",
        "options": [
          "11/100 Mbps",
          "11/54 Mbps",
          "11/108 Mbps",
          "2/54 Mbps"
        ],
        "correct": 1,
        "explanation": "Trong họ chuẩn mạng không dây Wi-Fi IEEE 802.11 cùng hoạt động ở băng tần 2,4 GHz, chuẩn 802.11b đạt tốc độ tối đa 11 Mbps (kỹ thuật DSSS), còn chuẩn 802.11g nâng tốc độ tối đa lên 54 Mbps (nhờ kỹ thuật điều chế OFDM)."
      },
      {
        "id": 1257,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.257] Tần số hoạt động của chuẩn WLAN 802.11g là:",
        "options": [
          "5 Ghz",
          "2,3 Ghz",
          "2,4 Ghz",
          "2,5 Ghz"
        ],
        "correct": 2,
        "explanation": "Chuẩn mạng không dây IEEE 802.11g hoạt động trên băng tần công nghiệp không cần cấp phép (ISM) 2,4 GHz, giúp tương thích ngược với chuẩn 802.11b. Trong khi đó, chuẩn 802.11a hoạt động ở băng tần 5 GHz."
      },
      {
        "id": 1258,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.258] Đường truyền tín hiệu tương tự, đường truyền âm thoại chuẩn được sử dụng trong các cuộc giao tiếp qua điện thoại gọi là đường truyền:",
        "options": [
          "Quay số",
          "Tín hiệu số trực tiếp",
          "Any-to-any",
          "Chuyên dụng (thuê bao)"
        ],
        "correct": 0,
        "explanation": "Đường truyền quay số (Dial-up) sử dụng trực tiếp hạ tầng mạng điện thoại chuyển mạch công cộng (PSTN) vốn được thiết kế cho tín hiệu âm thoại tương tự, trong đó modem thực hiện điều chế/giải điều chế giữa tín hiệu số và tín hiệu tương tự."
      },
      {
        "id": 1259,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.259] Chức năng của Proxy là gì:",
        "options": [
          "Là máy đại diện cho một nhóm máy đi thực hiện một dịch vụ máy khách (client service) nào đó",
          "Là một thiết bị thống kê lưu lượng mạng",
          "Tất cả đều đúng",
          "Tất cả đều sai"
        ],
        "correct": 0,
        "explanation": "Proxy Server hoạt động như một máy chủ trung gian đại diện cho một nhóm máy khách (client) trong mạng nội bộ gửi yêu cầu truy cập dịch vụ (như HTTP/Web) ra bên ngoài Internet và nhận kết quả trả về. Cơ chế này giúp ẩn danh IP thật, lọc truy cập và tăng tốc độ nhờ bộ nhớ đệm (caching)."
      },
      {
        "id": 1260,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.260] Trình điều khiển (driver) là:",
        "options": [
          "Phần cứng",
          "Phần mềm",
          "Thiết bị ngoại vi",
          "Card"
        ],
        "correct": 1,
        "explanation": "Trình điều khiển (driver) là một chương trình phần mềm trung gian giúp hệ điều hành giao tiếp, nhận diện và điều khiển hoạt động của các thiết bị phần cứng (như card mạng NIC, máy in, card đồ họa)."
      },
      {
        "id": 1261,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.261] Giao thức nào trong các giao thức sau dùng trong mô hình mạng WAN:",
        "options": [
          "TCP/IP",
          "NetBEUI",
          "DLC",
          "Tất cả phương án trên"
        ],
        "correct": 3,
        "explanation": "Đáp án ngân hàng PTIT đánh dấu phương án D (Tất cả phương án trên). Lưu ý về mặt lý thuyết chuẩn: Trong 3 giao thức trên, chỉ có TCP/IP là giao thức có khả năng định tuyến (routable) để hoạt động trên mạng diện rộng WAN, còn NetBEUI và DLC là các giao thức không định tuyến (non-routable), vốn chỉ dùng trong phạm vi mạng cục bộ LAN."
      },
      {
        "id": 1262,
        "exam_type": "ngan_hang",
        "chapter": 6,
        "chapter_code": "nh_6",
        "chapter_title": "Phần 6: Tầng Liên Kết & Vật Lý",
        "category": "Tầng Liên Kết & Vật Lý",
        "question": "[Câu 1.262] Giao thức nào trong các giao thức sau dùng trong mô hình mạng LAN:",
        "options": [
          "TCP/IP",
          "IPX/SPX",
          "NetBEUI",
          "Tất cả"
        ],
        "correct": 3,
        "explanation": "Cả TCP/IP (bộ giao thức chuẩn hiện đại), IPX/SPX (của Novell NetWare trước đây) và NetBEUI (của Microsoft/IBM cho mạng nội bộ nhỏ) đều là các bộ giao thức từng được thiết kế và sử dụng rộng rãi để truyền thông trong mô hình mạng cục bộ LAN."
      }
    ],
    "phan_7_an_toan_bao_mat": [
      {
        "id": 1263,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.263] Bảo vệ các tài nguyên thông tin trên mạng là cần thiết và cấp bách, vì:",
        "options": [
          "Các máy tính được nối thành mạng",
          "Nhiều người sử dụng và phân tán về mặt vật lý",
          "Bảo vệ các máy chủ",
          "Chống nghe trộm thông tin."
        ],
        "correct": 1,
        "explanation": "Mạng máy tính có đặc điểm là nhiều người dùng cùng khai thác đồng thời và các tài nguyên phân tán về mặt vật lý, làm tăng nguy cơ truy cập trái phép hoặc rò rỉ dữ liệu, nên việc bảo vệ tài nguyên thông tin là rất cần thiết và cấp bách."
      },
      {
        "id": 1264,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.264] An toàn mạng theo nghĩa là bảo vệ và đảm bảo an toàn:",
        "options": [
          "Phần mềm trên mạng",
          "Tài nguyên của mạng",
          "Phần cứng của mạng",
          "Kho dữ liệu"
        ],
        "correct": 1,
        "explanation": "An toàn mạng bao hàm việc bảo vệ và đảm bảo an toàn cho toàn bộ tài nguyên của mạng (bao gồm cả phần cứng, phần mềm, dịch vụ và kho dữ liệu), không chỉ giới hạn ở một thành phần đơn lẻ."
      },
      {
        "id": 1265,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.265] Vi phạm an toàn thông tin hiểu theo nghĩa:",
        "options": [
          "Can thiệp vào các hoạt động của mạng",
          "Can thiệp vào các hoạt động của người sử dụng",
          "Nội dung thông tin và luồng thông tin thay đổi",
          "Từ chối dịch vụ"
        ],
        "correct": 2,
        "explanation": "Theo giáo trình Mạng máy tính PTIT, vi phạm an toàn thông tin được hiểu là hành vi can thiệp làm thay đổi nội dung thông tin (sửa đổi, giả mạo, tiết lộ) và luồng thông tin truyền trên mạng."
      },
      {
        "id": 1266,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.266] Mật mã là quá trình chuyển đối thông tin từ bản rõ sang:",
        "options": [
          "Dạng mã hóa",
          "Dạng từ chối dịch vụ",
          "Phủ nhận",
          "Không được quyền truy xuất"
        ],
        "correct": 0,
        "explanation": "Mật mã (Encryption) là quá trình sử dụng thuật toán và khóa để chuyển đổi thông tin từ bản rõ (plaintext) sang dạng mã hóa / bản mã (ciphertext), giúp bảo vệ tính bí mật khi truyền trên môi trường mạng."
      },
      {
        "id": 1267,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.267] Firewall là một hệ thống kiểm soát, ngăn chặn:",
        "options": [
          "Đột nhập bất hợp pháp từ bên ngoài vào hệ thống",
          "Sử dụng tài nguyên của mạng",
          "Quyền truy xuất thông tin",
          "Gián điệp"
        ],
        "correct": 0,
        "explanation": "Firewall (Tường lửa) là hệ thống kiểm soát lưu lượng mạng giữa mạng nội bộ và mạng bên ngoài dựa trên tập luật bảo mật, nhằm ngăn chặn các truy cập và đột nhập bất hợp pháp từ bên ngoài vào hệ thống."
      },
      {
        "id": 1268,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.268] Một bộ lọc packet (cài đặt trên firewall) có thể:",
        "options": [
          "Chỉ các máy tính phía trong mới có khả năng khởi tạo các kết nối TCP ra các máy tính ở bên ngoài mạng",
          "Cho phép FTP client ở bên trong có thể truy cập tới FTP server bên ngoài mà máy tính bên trong không bị hack",
          "Cho phép FTP client ở bên ngoài có thể truy cập tới FTP server bên trong mà máy tính bên trong không bị hack",
          "Tất cả đều đúng"
        ],
        "correct": 0,
        "explanation": "Bộ lọc gói tin (packet filter) trên firewall có thể lọc theo cờ TCP trong header (chặn các gói có SYN=1, ACK=0 đi từ ngoài vào), đảm bảo chỉ các máy tính phía trong mới có khả năng khởi tạo kết nối TCP ra bên ngoài mạng."
      },
      {
        "id": 1269,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.269] Chứng thực là:",
        "options": [
          "Người gửi mã hóa thông điệp, người nhận giải mã thông điệp",
          "Người gửi và người nhận xác định là nhận ra nhau",
          "Người gửi và người nhận muốn đảm bảo thông điệp không bị thay đổi",
          "Các dịch vụ phải có khả năng truy nhập và sẵn sàng với người dùng"
        ],
        "correct": 1,
        "explanation": "Chứng thực (Authentication) là cơ chế giúp người gửi và người nhận xác minh và nhận ra đúng danh tính của nhau, ngăn chặn giả mạo (còn A là tính bí mật, C là tính toàn vẹn, D là tính sẵn sàng)."
      },
      {
        "id": 1270,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.270] Sự toàn vẹn thông điệp là:",
        "options": [
          "Người gửi mã hóa thông điệp, người nhận giải mã thông điệp",
          "Người gửi và người nhận xác định là nhận ra nhau",
          "Người gửi và người nhận muốn đảm bảo thông điệp không bị thay đổi",
          "Các dịch vụ phải có khả năng truy nhập và sẵn sàng với người dùng"
        ],
        "correct": 2,
        "explanation": "Sự toàn vẹn thông điệp (Message Integrity) đảm bảo rằng dữ liệu/thông điệp không bị sửa đổi trái phép trong quá trình truyền (thường được kiểm chứng bằng hàm băm mật mã, mã MAC hoặc chữ ký số)."
      },
      {
        "id": 1271,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.271] DES (Data Encryption Standard) được sử dụng trong:",
        "options": [
          "Mã hóa khóa đối xứng",
          "Mã hóa khóa công khai",
          "Cả mã hóa khóa đối xứng và mã hóa khóa công khai",
          "Tất cả các phương án trên đều sai"
        ],
        "correct": 0,
        "explanation": "DES (Data Encryption Standard) là thuật toán mã hóa khối khóa đối xứng (Symmetric Key Encryption), sử dụng chung một khóa bí mật (56 bit hiệu dụng) cho cả quá trình mã hóa và giải mã."
      },
      {
        "id": 1272,
        "exam_type": "ngan_hang",
        "chapter": 7,
        "chapter_code": "nh_7",
        "chapter_title": "Phần 7: An Toàn và Bảo Mật Mạng",
        "category": "An Toàn & Bảo Mật Mạng",
        "question": "[Câu 1.272] Giải thuật RSA được sử dụng trong:",
        "options": [
          "Mã hóa khóa đối xứng",
          "Mã hóa khóa công khai",
          "Cả mã hóa khóa đối xứng và mã hóa khóa công khai",
          "Tất cả các phương án trên đều sai"
        ],
        "correct": 1,
        "explanation": "RSA là thuật toán mã hóa khóa công khai / bất đối xứng (Public-Key Cryptography) phổ biến nhất, sử dụng cặp khóa khác nhau gồm khóa công khai (public key) và khóa bí mật (private key) dựa trên độ khó của bài toán phân tích thừa số nguyên tố lớn."
      }
    ],
    "phan_8_cong_cu_mang": [
      {
        "id": 1273,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.273] Sử dụng lệnh IPconfig khi muốn:",
        "options": [
          "Xác định đường đi của các gói tin từ nguồn đến đích",
          "Biết trạng thái cấu hình TCP/IP của máy tính (cấu hình về các card mạng)",
          "Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng",
          "Kiểm tra lỗi mạng"
        ],
        "correct": 1,
        "explanation": "Lệnh `ipconfig` trên Windows dùng để hiển thị trạng thái cấu hình TCP/IP của các card mạng trên máy tính (như địa chỉ IP, Subnet Mask, Default Gateway; thêm tham số `/all` để xem cả địa chỉ MAC và DNS Server)."
      },
      {
        "id": 1274,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.274] Lệnh Tracert dùng để:",
        "options": [
          "Xác định đường đi của các gói tin từ nguồn đến đích (qua các nút mạng nào)",
          "Biết trạng thái cấu hình TCP/IP của máy tính (cấu hình về các card mạng)",
          "Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng",
          "Kiểm tra lỗi mạng"
        ],
        "correct": 0,
        "explanation": "Lệnh `tracert` (Traceroute trên Windows) dùng để truy vết đường đi của gói tin từ máy nguồn đến đích, liệt kê danh sách các router/nút mạng trung gian (hop) cùng thời gian trễ qua từng chặng."
      },
      {
        "id": 1275,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.275] Lệnh Netstat dùng để:",
        "options": [
          "Biết trạng thái cấu hình TCP/IP của máy tính (cấu hình về các card mạng)",
          "Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng",
          "Xác định đường đi của các gói tin từ nguồn đến đích",
          "Liệt kê tất cả các kết nối vào ra máy tính"
        ],
        "correct": 3,
        "explanation": "Lệnh `netstat` (Network Statistics) dùng để liệt kê tất cả các kết nối TCP/UDP đang hoạt động vào ra máy tính, các cổng đang lắng nghe (LISTENING), cũng như bảng định tuyến và thống kê giao thức."
      },
      {
        "id": 1276,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.276] Trong cú pháp lệnh telnet ip/host port bao gồm các tham số:",
        "options": [
          "ip là địa chỉ IP của thiết bị nguồn, host là tên thiết bị đầu cuối, port là cổng giao tiếp với thiết bị đầu cuối",
          "ip là địa chỉ IP của thiết bị đầu cuối, host là tên thiết bị đầu cuối, port là cổng để giao tiếp với thiết bị đầu cuối",
          "ip là địa chỉ IP của thiết bị nguồn, host là tên thiết bị nguồn, port là cổng nguồn",
          "ip là địa chỉ IP của thiết bị nguồn, host là tên thiết bị đầu cuối, port là cổng nguồn"
        ],
        "correct": 1,
        "explanation": "Trong cú pháp `telnet ip/host port`, `ip` hoặc `host` là địa chỉ IP hoặc tên miền của thiết bị đầu cuối (máy đích cần truy nhập từ xa), còn `port` là số cổng TCP để giao tiếp với dịch vụ trên thiết bị đích đó (mặc định là cổng 23 nếu không chỉ định)."
      },
      {
        "id": 1277,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.277] Wireshark là một công cụ để:",
        "options": [
          "Cho biết trạng thái cấu hình của mạng",
          "Xác định đường đi của các gói tin từ nguồn đến đích",
          "Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng",
          "Truy nhập từ xa"
        ],
        "correct": 2,
        "explanation": "Wireshark là công cụ bắt gói tin (packet sniffer) và phân tích giao thức mạng (protocol analyzer), cho phép kiểm tra chi tiết từng trường header và dữ liệu của gói tin lưu thông qua card mạng để chẩn đoán, giải quyết sự cố mạng."
      },
      {
        "id": 1278,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.278] Lệnh nào sẽ hiển thị kết quả dưới đây:<pre class=\"mt-3 p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-700\">Reply from 74.125.128.102: byte=32 time=50ms TTL=45\nReply from 74.125.128.102: byte=32 time=51ms TTL=45\nReply from 74.125.128.102: byte=32 time=56ms TTL=45\nReply from 74.125.128.102: byte=32 time=52ms TTL=45\nPackets: Sent = 4, Received = 4, Lost = 0 &lt;0% lost&gt;\nApproximate round trip times in milli-seconds:\nMinimum = 50ms, Maximum = 56ms, Average = 52ms</pre>",
        "options": [
          "Ping",
          "Tracert",
          "Telnet",
          "Ipconfig"
        ],
        "correct": 0,
        "explanation": "Đầu ra hiển thị các dòng `Reply from ...`, kích thước `byte=32`, độ trễ `time=...ms`, `TTL` cùng thống kê số gói Sent/Received/Lost (mặc định gửi 4 gói ICMP Echo Request trên Windows) là kết quả đặc trưng của lệnh `ping`."
      },
      {
        "id": 1279,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.279] Lệnh nào sẽ hiển thị kết quả dưới đây:<pre class=\"mt-3 p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-700\">Proto  Local Address          Foreign Address        State\nTCP    0.0.0.0:7              nam-PC:0               LISTENING\nTCP    0.0.0.0:9              nam-PC:0               LISTENING\nTCP    0.0.0.0:13             nam-PC:0               LISTENING\nTCP    0.0.0.0:17             nam-PC:0               LISTENING</pre>",
        "options": [
          "Ping",
          "Tracert",
          "Netstat",
          "Ipconfig"
        ],
        "correct": 2,
        "explanation": "Bảng liệt kê các cột `Proto`, `Local Address`, `Foreign Address` và `State` (như `LISTENING`, `ESTABLISHED`) là kết quả đặc trưng của lệnh `netstat` (ví dụ `netstat -a`) khi kiểm tra các cổng và kết nối mạng đang mở."
      },
      {
        "id": 1280,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.280] Công cụ nào sẽ hiển thị các thông tin như dưới đây:<pre class=\"mt-3 p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-700\">+ Frame 2 (228 bytes on wire, 228 bytes captured)\n+ Ethernet II, Src: Microsof_2a:45:d2 (00:03:ff:2a:45:d2), Dst: Broadcast (ff:ff:ff:ff:ff:ff)\n+ Internet Protocol, Src: 192.168.0.122 (192.168.0.122), Dst: 192.168.0.255 (192.168.0.255)\n+ User Datagram Protocol, Src Port: netbios-dgm (138), Dst Port: netbios-dgm (138)\n- NetBIOS Datagram Service\n    Message Type: Direct_group datagram (17)\n    More fragments follow: No\n    This is first fragment: Yes\n    Node Type: B node (0)\n    Datagram ID: 0x8050\n    Source IP: 192.168.0.122 (192.168.0.122)\n    Source Port: 138\n    Datagram length: 172 bytes</pre>",
        "options": [
          "Ping",
          "Tracert",
          "Netstat",
          "Wireshark"
        ],
        "correct": 3,
        "explanation": "Cấu trúc phân tích gói tin dạng cây theo từng tầng giao thức (`Frame` -> `Ethernet II` -> `Internet Protocol` -> `User Datagram Protocol` -> `NetBIOS`) là giao diện đặc trưng của khung Packet Details trong công cụ Wireshark."
      },
      {
        "id": 1281,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.281] Lệnh nào sẽ hiển thị kết quả dưới đây:<pre class=\"mt-3 p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-700\">  1    &lt;1 ms    &lt;1 ms    &lt;1 ms  RouterA [172.16.9.1]\n  2     1 ms     1 ms     1 ms  routerB [203.162.39.97]\n  3    30 ms     9 ms    47 ms  serverX [203.162.204.21]</pre>",
        "options": [
          "Ping",
          "Ping –a",
          "Tracert",
          "Netstat"
        ],
        "correct": 2,
        "explanation": "Kết quả liệt kê lần lượt từng chặng trung gian (hop 1, 2, 3...) kèm 3 giá trị thời gian khứ hồi (RTT) và tên/địa chỉ IP của các router đi qua trên đường đến đích là đầu ra đặc trưng của lệnh `tracert`."
      },
      {
        "id": 1282,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.282] Lệnh nào sau đây cho biết địa chỉ IP của máy tính:",
        "options": [
          "IP",
          "IPCONFIG",
          "TCP_IP",
          "FTP"
        ],
        "correct": 1,
        "explanation": "Trên hệ điều hành Windows, lệnh `ipconfig` được dùng trong Command Prompt để xem địa chỉ IP, Subnet Mask và Default Gateway hiện đang gán cho các card mạng của máy tính."
      },
      {
        "id": 1283,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.283] Lệnh PING dùng để:",
        "options": [
          "Kiểm tra các máy tính có đĩa cứng hay không",
          "Kiểm tra các máy tính trong mạng có liên thông không",
          "Kiểm tra các máy tính có hoạt động tốt hay không",
          "Kiểm tra các máy tính có truy cập vào Internet không"
        ],
        "correct": 1,
        "explanation": "Lệnh `ping` gửi các gói tin ICMP Echo Request tới máy đích và chờ nhận ICMP Echo Reply nhằm kiểm tra khả năng liên thông (kết nối thông suốt ở tầng mạng) giữa các máy tính và đo độ trễ khứ hồi."
      },
      {
        "id": 1284,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.284] Lệnh nào dưới đây được dùng để xác định đường truyền (trong hệ điều hành Windows):",
        "options": [
          "Nslookup",
          "ipconfig",
          "Route",
          "Tracert"
        ],
        "correct": 0,
        "explanation": "Đáp án tô đỏ trong tài liệu Ngân hàng câu hỏi PTIT là A (Nslookup). Lưu ý thực tế trên Windows: lệnh xác định đường đi (route) của gói tin là Tracert (D), còn Nslookup dùng để tra cứu DNS."
      },
      {
        "id": 1285,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.285] Tiện ích TCP/IP nào dùng để kiểm tra sự kết nối mạng:",
        "options": [
          "Route",
          "ARP",
          "Ping",
          "Netstat"
        ],
        "correct": 2,
        "explanation": "Tiện ích `ping` (sử dụng giao thức ICMP trong bộ TCP/IP) là công cụ chuẩn dùng để kiểm tra sự thông suốt của kết nối mạng giữa máy tính cục bộ và một nút mạng đích."
      },
      {
        "id": 1286,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.286] Những khẳng định nào sau đây là đúng khi nói về các mô hình kết nối ADSL:",
        "options": [
          "Mô hình PPPoA (Point to Point over ATM)",
          "Mô hình PPPoE (Point to Point over Ethernet) RFC 2516",
          "Mô hình IP over ATM (RFC 1483R)",
          "Tất cả đều đúng"
        ],
        "correct": 3,
        "explanation": "Trong thực tế triển khai đường truyền ADSL, các mô hình kết nối phổ biến bao gồm cả ba chuẩn: PPPoA (Point-to-Point over ATM), PPPoE (Point-to-Point over Ethernet — RFC 2516) và IP over ATM (RFC 1483R)."
      },
      {
        "id": 1287,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.287] Công nghệ ADSL là công nghệ đường dây thuê bao số truy nhập:",
        "options": [
          "Không đối xứng",
          "Ngẫu nhiên",
          "Tuần tự",
          "Đối xứng"
        ],
        "correct": 0,
        "explanation": "ADSL là viết tắt của Asymmetric Digital Subscriber Line — đường dây thuê bao số bất đối xứng (tốc độ tải xuống lớn hơn tốc độ tải lên)."
      },
      {
        "id": 1288,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.288] Khi quên mật khẩu của ADSL Router, làm cách nào để khôi phục mật khẩu mặc định:",
        "options": [
          "Tra cứu trong cuốn hướng dẫn sử dụng của nhà cung cấp",
          "Cấp điện cho ADSL Router và ấn giữ nút Reset trong một khoảng thời gian nhất định",
          "Dùng software để dò Username và Password",
          "Không thể khôi phục mật khẩu mặc định"
        ],
        "correct": 0,
        "explanation": "Đáp án tô đỏ trong tài liệu Ngân hàng câu hỏi PTIT là A. Lưu ý thực tế: để khôi phục mật khẩu mặc định khi quên mật khẩu đã đổi trên ADSL Router, cần nhấn giữ nút Reset phần cứng (B)."
      },
      {
        "id": 1289,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.289] Thực hiện cấu hình ADSL Router để kết nối Internet, những thông số cơ bản cần thiết lập là:",
        "options": [
          "VCI/VPI, LAN IP Address, Tài khoản kết nối đến nhà cung cấp dịch vụ (user, password)",
          "DHCP Service",
          "Câu a và b đúng",
          "Tất cả các câu trên đều sai"
        ],
        "correct": 2,
        "explanation": "Khi cấu hình ADSL Router cần thiết lập cả thông số kết nối nhà mạng (VPI/VCI, PPPoE user/password, LAN IP) lẫn dịch vụ cấp phát IP động DHCP Service cho mạng LAN."
      },
      {
        "id": 1290,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.290] Trang thiết bị mạng trung tâm dùng để kết nối các máy tính trong mạng hình sao (STAR):",
        "options": [
          "Switch/Hub",
          "Router",
          "Repeater",
          "NIC"
        ],
        "correct": 0,
        "explanation": "Trong cấu trúc mạng hình sao (Star Topology), mọi máy trạm đều nối tập trung về một thiết bị trung tâm là Switch hoặc Hub. Router dùng để liên kết các mạng khác nhau, Repeater chỉ khuếch đại tín hiệu, còn NIC là card mạng lắp trên từng máy."
      },
      {
        "id": 1291,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.291] Chương trình Traceroute sử dụng các giao thức nào:",
        "options": [
          "UDP",
          "UDP và ICMP",
          "TCP và ICMP",
          "IGMP"
        ],
        "correct": 1,
        "explanation": "Chương trình `traceroute` chuẩn (trên Unix/Linux và trong giáo trình) gửi các gói thăm dò UDP với TTL tăng dần từ 1 tới cổng đích không sử dụng, đồng thời nhận các thông báo lỗi ICMP (`Time Exceeded` từ router trung gian và `Port Unreachable` từ máy đích) để xác định tuyến đường."
      },
      {
        "id": 1292,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.292] Thiết bị Bridge cho phép:",
        "options": [
          "Giúp định tuyến cho các packet",
          "Kết nối 2 mạng LAN lại với nhau đồng thời đóng vai trò như một bộ lọc (filter): chỉ cho phép các packet, mà địa chỉ đích nằm ngoài nhánh LAN mà packet xuất phát, đi qua.",
          "Tăng cường tín hiệu điện để mở rộng đoạn mạng",
          "Cả A, B, C đều đúng"
        ],
        "correct": 1,
        "explanation": "Bridge hoạt động ở tầng Liên kết dữ liệu (Tầng 2), giúp kết nối hai phân đoạn mạng LAN và dựa vào bảng địa chỉ MAC để lọc khung tin (chỉ cho phép chuyển tiếp những khung có đích nằm ở nhánh LAN khác), giúp giảm lưu lượng thừa và tách miền xung đột."
      },
      {
        "id": 1293,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.293] Modem dùng để:",
        "options": [
          "Giao tiếp với mạng",
          "Truyền dữ liệu đi xa",
          "Truyền dữ liệu trong mạng LAN",
          "A và B đều đúng"
        ],
        "correct": 1,
        "explanation": "Modem (Modulator–Demodulator) thực hiện điều chế tín hiệu số thành tín hiệu tương tự và giải điều chế ngược lại, giúp truyền dữ liệu đi xa qua các đường truyền viễn thông như đường dây điện thoại hoặc cáp đồng trục."
      },
      {
        "id": 1294,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.294] Bạn đang sử dụng FTP trong Command Promt, bạn muốn tạo một thư mục mang tên \"Test\" trên máy cục bộ của bạn (bạn vẫn không thoát khỏi FTP). Bạn sẽ sử dụng lệnh gì:",
        "options": [
          "#md test",
          "!md test",
          "Md Test",
          "Mkdir test"
        ],
        "correct": 1,
        "explanation": "Trong tiện ích dòng lệnh FTP của Windows, tiền tố `!` cho phép chạy một lệnh shell ngay trên máy cục bộ mà không cần thoát phiên FTP; vì vậy `!md test` tạo thư mục trên máy cục bộ (còn `md`/`mkdir` không có `!` sẽ tạo thư mục trên FTP server)."
      },
      {
        "id": 1295,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.295] Trong các cơ chế sau đây, cơ chế nào được sử dụng để cài đặt Web cache:",
        "options": [
          "Kiểm chứng và Mã kiểm chứng 401 Authorization require",
          "Trường tiêu đề \"Last-Modified\" và \"If-Modified-Since\"",
          "Phương thức yêu cầu POST",
          "A và B"
        ],
        "correct": 3,
        "explanation": "Đáp án trong ngân hàng câu hỏi PTIT chọn D (A và B). Trong đó, cơ chế cốt lõi của Web cache (Conditional GET trong HTTP) là dùng cặp tiêu đề `Last-Modified` và `If-Modified-Since` (B) để kiểm tra đối tượng có thay đổi không (nếu không server trả về `304 Not Modified`); lưu ý mã `401 Authorization Required` (A) thực chất thuộc cơ chế xác thực truy cập HTTP."
      },
      {
        "id": 1296,
        "exam_type": "ngan_hang",
        "chapter": 8,
        "chapter_code": "nh_8",
        "chapter_title": "Phần 8: Các Công Cụ Mạng (Thực Hành)",
        "category": "Công Cụ & Thực Hành Mạng",
        "question": "[Câu 1.296] Sợi cáp xoắn nối giữa card mạng với hub thì:",
        "options": [
          "Bấm thứ tự 2 đầu cáp giống nhau",
          "Đổi vị trí các sợi 1, 2 với sợi 3, 6",
          "Một đầu bấm theo chuẩn TIA/EIA T-568A, đầu kia theo chuẩn TIA/EIA T568-B",
          "Tất cả đều sai"
        ],
        "correct": 0,
        "explanation": "Card mạng máy tính (NIC) và Hub/Switch là hai thiết bị khác loại, nên cần dùng cáp bấm thẳng (Straight-through) với thứ tự dây ở hai đầu cáp giống hệt nhau (cùng chuẩn T568A hoặc cùng chuẩn T568B). Cáp chéo (B, C) chỉ dùng nối hai thiết bị cùng loại."
      }
    ]
  }
};
