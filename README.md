# 🌏 Web Học Tập GDCD Toàn Cầu
> Chủ đề: Tôn trọng sự đa dạng của các dân tộc (GDCD Lớp 8) tích hợp Giáo dục Công dân Toàn cầu (GCED).

Dự án này là một nền tảng học tập dạng Single Page Application (SPA), được xây dựng thuần túy bằng HTML, CSS và JavaScript (Vanilla), hoàn toàn không cần cài đặt Backend hay Database phức tạp. Tất cả dữ liệu của học sinh đều được lưu trữ trực tiếp trên trình duyệt (`localStorage`) và các hoạt động AI được xử lý trực tiếp qua API của Google Gemini.

---

## 🚀 Hướng dẫn cài đặt và chạy (Run Locally)

Vì đây là web tĩnh (Static Web), bạn có thể chạy bằng 2 cách:

**Cách 1: Sử dụng VS Code Live Server (Khuyên dùng)**
1. Mở thư mục `Elearning` bằng VS Code.
2. Cài đặt Extension **Live Server**.
3. Bấm chuột phải vào file `index.html` và chọn **"Open with Live Server"**.

**Cách 2: Chạy trực tiếp qua Node.js hoặc Python**
- Nếu dùng Python: Mở Terminal tại thư mục `Elearning`, chạy lệnh: `python -m http.server 8080`
- Sau đó mở trình duyệt và truy cập: `http://localhost:8080`

*(Lưu ý: Không nên nhấp đúp trực tiếp vào file `index.html` bằng trình duyệt để tránh các lỗi `CORS` khi module AI hoặc JS gọi dữ liệu cục bộ).*

---

## 🤖 Hướng dẫn cấu hình AI (Google Gemini API)

Dự án có tích hợp tính năng **Học tập với AI** (Roleplay với các nhân vật quốc tế, AI tự động tạo tình huống, AI tự động chấm điểm bài tự luận). 

**Để tính năng AI hoạt động, bạn bắt buộc phải có Google Gemini API Key:**

1. Truy cập [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Đăng nhập bằng tài khoản Google và bấm **"Create API Key"** (Hoàn toàn miễn phí).
3. Copy đoạn mã API Key vừa tạo.
4. Mở file `js/ai.js`.
5. Tìm đến dòng số 8 và thay chữ `YOUR_GEMINI_API_KEY` bằng mã API của bạn.
   ```javascript
   const API_KEY = 'AIzaSy.............................';
   ```
6. Lưu file lại và tải lại (F5) trang web.

*Lưu ý bảo mật: TUYỆT ĐỐI KHÔNG upload mã API Key thật của bạn lên GitHub. Hãy luôn đổi lại thành `YOUR_GEMINI_API_KEY` trước khi commit/push.*

---

## 📑 Cấu trúc thư mục

- `index.html`: Trang chủ (Landing Page).
- `css/style.css`: Toàn bộ Design System (Dark mode, gradient, animation).
- `js/data.js`: Dữ liệu bài giảng, câu hỏi trắc nghiệm, thông tin 12+ nền văn hóa.
- `js/ai.js`: Xử lý kết nối với Google Gemini API.
- `js/quiz.js`: Engine tạo và chấm bài kiểm tra trắc nghiệm.
- `js/forum.js`: Hệ thống diễn đàn thảo luận (Sử dụng `localStorage`).
- `js/main.js`: Quản lý state (XP, Role), Router, hiệu ứng Navbar.
- `pages/`: Chứa toàn bộ các trang nội dung con.
  - `intro.html`: Giới thiệu môn học & mục tiêu GCED.
  - `objectives.html`: Chuẩn đầu ra (Kiến thức/Kỹ năng/Thái độ).
  - `lesson-plan.html`: Giáo án 4 tiết học (Có hỗ trợ in PDF).
  - `activities.html`: Khu vực tương tác AI (Roleplay & Xử lý tình huống).
  - `assessment.html`: Khu vực làm bài kiểm tra & AI chấm tự luận.
  - `study-guide.html`: Ôn tập bằng Flashcard.
  - `cultures.html`: Bản đồ 12 nền văn hóa nổi bật trên thế giới.
  - `discussion.html`: Diễn đàn thảo luận giữa HS và GV.

---

## 👤 Hướng dẫn sử dụng (Dành cho Học sinh / Giáo viên)

1. **Góc trên bên phải màn hình** có nút chọn Vai trò (👤 Học sinh / 👩‍🏫 Giáo viên). 
   - **Giáo viên:** Mở khóa các công cụ như xem đáp án bài tự luận, duyệt điểm, tự tạo bộ đề bằng AI.
   - **Học sinh:** Tham gia làm bài, tích lũy điểm XP.
2. Hệ thống điểm XP và bài đăng trên Forum sẽ được lưu vĩnh viễn trên máy tính của bạn (cho đến khi bạn xóa lịch sử duyệt web).

---
*Dự án giáo dục phi lợi nhuận.*
