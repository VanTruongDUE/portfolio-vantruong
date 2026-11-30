# CONTEXT — Nguồn Dữ Liệu Thật (Single Source of Truth)

> Tài liệu này tổng hợp toàn bộ thông tin đã xác minh từ `HoVanTruong-CV_DevWeb.pdf`, các repository GitHub của `VanTruongDUE` và tài liệu dự án trên máy. Mọi nội dung hiển thị trên website Portfolio đều phải đối chiếu từ đây.

---

## 1. Hồ sơ Cá nhân & Định vị

- **Họ và tên:** Hồ Văn Trường
- **Định vị vai trò:**
  - `vi`: **Web Developer & Business Analyst**
  - `en`: **Web Developer & Business Analyst**
- **Tóm tắt định vị (Hero Pitch):**
  - `vi`: Sinh viên năm 3 ngành Hệ thống Thông tin Quản lý (DUE · GPA 3.70). Kết hợp tư duy phân tích nghiệp vụ – thiết kế hệ thống (BPMN, UML, SRS, SQL) với khả năng xây dựng sản phẩm Web hoàn chỉnh.
  - `en`: Junior MIS student at DUE (GPA 3.70) bridging Business Analysis & System Design (BPMN, UML, SRS, SQL) with full-stack Web Development to ship real-world products.
- **Thông tin liên hệ công khai:**
  - **Email:** `vantruongdkrqt@gmail.com`
  - **Điện thoại:** `0363831426`
  - **Khu vực:** Ngũ Hành Sơn, Đà Nẵng *(trên CV ghi `87/10 Ngũ Hành Sơn` — khi public trên web chỉ cần ghi `Đà Nẵng, Việt Nam` để giữ riêng tư số nhà cụ thể)*
  - **GitHub:** `https://github.com/VanTruongDUE`
  - **Facebook:** `https://facebook.com/vanchuong2k6`
  - **CV đính kèm tải trực tiếp:** `/HoVanTruong-CV.pdf` *(đã copy sẵn vào `public/HoVanTruong-CV.pdf`)*

---

## 2. Học vấn, Hoạt động & Thành tích (đã xác minh từ CV & chứng nhận)

### Học vấn
- **2024 – Hiện tại:** Trường Đại học Kinh tế – Đại học Đà Nẵng (**DUE**)
  - Ngành: **Hệ thống Thông tin Quản lý (MIS)** — Chuyên ngành: Quản trị Hệ thống Thông tin
  - **GPA:** **`3.70`**

### Hoạt động CLB & Đội tuyển
- **2024 – Hiện nay · Câu lạc bộ TechTonic — Trưởng Ban Chuyên Môn:**
  - Điều phối, tham gia thiết kế và quản lý các dự án CNTT của CLB (Website CLB TechTonic V2.0, Phòng Truyền Thống 3D, sàn TMĐT TechShop, MiniGame LivePuzzle).
- **Đội tuyển học thuật:** Thành viên đội tuyển **Olympic Tin học Sinh viên Việt Nam** của DUE và **ICPC** thi đấu tại TP. Hồ Chí Minh.

### Danh hiệu, Học bổng & Chứng chỉ
- **Sinh viên Xuất Sắc:** Năm học **2024 – 2025** và **2025 – 2026**
- **Học bổng Khuyến khích Học tập (DUE):** Học kỳ 1 năm 1 (2024), Học kỳ 2 năm 1 (2025), Học kỳ 2 năm 2 (2026)
- **Cuộc thi khác:** Chứng nhận tham gia **STARAWARD** (`GCN thi STARAWARD.png`)
- **Ngoại ngữ:**
  - **VSTEP B1** (`2025 – 2027`)
  - **TOEIC 2 kỹ năng: 550** (`2024 – 2026`)

---

## 3. Chỉ số Bento Hero (4 thẻ ngắn gọn)

1. **`3.70` GPA** — DUE MIS (`2024 – nay`)
2. **`Olympic & ICPC`** — Đội tuyển Tin học DUE tại TP.HCM
3. **`TechTonic`** — Trưởng Ban Chuyên Môn (`2024 – nay`)
4. **`5+` Sản phẩm Live** — Triển khai thực tế kèm tài liệu BA

---

## 4. Danh mục 6 Dự án Tiêu biểu (Case Studies)

> Thứ tự ưu tiên đặt 2 dự án mạnh nhất về cả **BA + Fullstack Web** lên vị trí **Featured** (thẻ lớn), theo sau bởi 4 dự án lưới.

### Dự án 1 [Featured | `both`: BA & Web] — V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B
- **Vai trò:** Business Analyst & Full-stack Developer (Nhóm dự án môn MIS3007 — Phân tích & Thiết kế Hệ thống)
- **Links:**
  - GitHub: `https://github.com/VanTruongDUE/50K212.02.3007`
  - Live Demo: `https://v5-marketing.vercel.app`
- **Tech & BA Stack:** `React`, `TypeScript`, `NestJS`, `PostgreSQL`, `BPMN`, `UML`, `SRS`, `Figma`
- **Nội dung Case Study 4 bước:**
  - *Bài toán:* Phòng Marketing công ty V5 đang tìm email khách hàng B2B qua Apollo (tốn credit, dễ gián đoạn proxy), thiếu quản lý mẫu bộ lọc, dễ trùng lặp dữ liệu và kiểm duyệt thủ công rời rạc.
  - *Phân tích BA & Thiết kế:* Phỏng vấn khách hàng 2 vòng (PV1/PV2 + Form Q&A), dựng quy trình As-Is / To-Be (BPMN), đặc tả 12 Use Cases (`UC1.1–UC4.4`), Sơ đồ lớp 32 thực thể, thiết kế CSDL **36 bảng chuẩn hóa 3NF** kèm định lượng dung lượng 1 năm (~27,23 MB) và tối ưu triển khai xuống **27 bảng PostgreSQL** (`JSONB`, session `HttpOnly`).
  - *Triển khai kỹ thuật:* Bổ sung luồng quét **Google Search/Web** (giới hạn an toàn 20 trang, 120s, lọc email lỗi trước khi lọc trùng), Filter Template CRUD, quy trình kiểm tra → xác nhận → xuất đa định dạng (`CSV UTF-8 BOM / XLSX / JSON / XML` chống CSV injection).
  - *Kết quả:* Hoàn thiện đầy đủ bộ hồ sơ phân tích (SRS, Figma prototype có đánh số FSD, Database) và ứng dụng web chạy thực tế trên Vercel.

### Dự án 2 [Featured | `both`: BA & Web] — Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé
- **Vai trò:** Business Analyst & Developer (Dự án môn QLQTKD)
- **Links:**
  - GitHub: `https://github.com/VanTruongDUE/QLQTKD.02.50K21.2`
  - Live Demo: `https://qlqtkd-02-50-k21-2.vercel.app`
- **Tech & BA Stack:** `Next.js 16 (Turbopack)`, `NestJS 11`, `PostgreSQL 17`, `Docker`, `n8n Cloud`, `Design System`
- **Nội dung Case Study 4 bước:**
  - *Bài toán:* Nghiệp vụ đặt vé rạp chiếu phim đòi hỏi đồng bộ giữ ghế thời gian thực, xử lý đa vai trò (Khách hàng, Nhân viên quầy/soát vé, Quản lý) và quy trình đổi suất / hoàn vé chặt chẽ theo chính sách.
  - *Phân tích BA & Thiết kế:* Chuẩn hóa quy trình đặt vé – đổi trả – check-in, thiết kế kiến trúc hệ thống (`STARLIGHT_IMPLEMENTATION_DESIGN.md`), bảng ánh xạ Use Case và tài liệu Design System.
  - *Triển khai kỹ thuật:* Xây dựng monorepo Next.js 16 + NestJS 11 + PostgreSQL 17, giữ ghế thời gian thực (300 giây), sinh vé QR an toàn và tự động hóa gửi email thông báo qua n8n Cloud.
  - *Kết quả:* Đóng gói chạy được qua Docker Compose và triển khai demo trên Vercel.

### Dự án 3 [`web`] — TechTonic Heritage Room 3D (Phòng Truyền Thống 3D)
- **Vai trò:** Frontend / Interactive Developer
- **Links:**
  - GitHub: `https://github.com/VanTruongDUE/techtonic-heritage-room`
  - Live Demo: `https://phongtruyenthong-techtonic.vercel.app`
- **Tech Stack:** `React`, `TypeScript`, `Three.js`, `@react-three/fiber`, `@react-three/rapier`, `Zustand`, `Tailwind CSS`
- **Điểm nhấn:** Bảo tàng 3D góc nhìn thứ nhất (FPS) lưu giữ dấu ấn CLB TechTonic, hỗ trợ vật lý Rapier (`WASD`, `Shift`, `Space`), xoay góc nhìn `PointerLockControls`, tương tác hiện vật và thanh dịch chuyển nhanh tới 6 khu trưng bày kèm trợ năng.

### Dự án 4 [`web`] — Website Chính Thức CLB TechTonic V2.0
- **Vai trò:** Trưởng Ban Chuyên Môn / Frontend Developer
- **Links:**
  - GitHub: `https://github.com/Doanh-Dinh-7/techtonic-website`
  - Live Demo: `https://techtonic-club.id.vn`
- **Tech Stack:** `Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS`, `React Three Fiber`
- **Điểm nhấn:** Trang thông tin chính thức của CLB Công nghệ Thông tin TechTonic (ĐH Kinh tế Đà Nẵng), nâng cấp kiến trúc V2.0 chú trọng cấu trúc component sạch, hiệu năng và điểm nhấn 3D hiện đại.

### Dự án 5 [`both`: Database & App] — TASOHA Coffee Management System
- **Vai trò:** Thiết kế CSDL & Lập trình ứng dụng (Đồ án Quản trị CSDL)
- **Links:**
  - GitHub: `https://github.com/VanTruongDUE/QTCSDL_R5`
- **Tech Stack:** `C# (OOP)`, `WinForms`, `ASP.NET Core`, `SQL Server (T-SQL)`
- **Điểm nhấn:** Mô hình kép gồm **ứng dụng POS Desktop (WinForms)** phục vụ bán hàng tại quầy và **Web Dashboard (ASP.NET Core)** quản trị doanh thu/vận hành dùng chung CSDL SQL Server thiết kế chuẩn hóa.

### Dự án 6 [`web`] — MiniGame LivePuzzle (Gesture Puzzle)
- **Vai trò:** Frontend Developer
- **Links:**
  - GitHub: `https://github.com/VanTruongDUE/VanTruongDUE-MiniGame-LivePuzzle`
  - Live Demo: `https://van-truong-due-mini-game-live-puzzl.vercel.app`
- **Tech Stack:** `React`, `TypeScript`, `Vite`, `Tailwind CSS`
- **Điểm nhấn:** Mini-game xếp hình tương tác cử chỉ tay chạy trực tiếp trên trình duyệt, đóng vai trò sản phẩm sáng tạo giúp Portfolio cân bằng giữa tính kỹ thuật và trải nghiệm người dùng.

---

## 5. Nhóm Kỹ năng (Skills Matrix — 3 trụ cột)

1. **Web Development (Frontend & Full-stack):** HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Motion, Three.js / R3F, NestJS, C# (WinForms / ASP.NET Core), Python.
2. **Business Analysis & System Design:** Khảo sát & phỏng vấn khách hàng, BPMN (As-Is / To-Be), UML (Use Case, Activity, Class Diagram), viết tài liệu SRS / BRD / FRD, Figma Wireframe & Prototype.
3. **Database, Algorithms & Tooling:** T-SQL (SQL Server), PostgreSQL, Chuẩn hóa CSDL (1NF–3NF) & Ước lượng dung lượng, Tư duy thuật toán (Olympic Tin học / ICPC), Git / GitHub, Docker, Vercel.

---

## 6. Bộ lọc Dự án & Tiêu chí Nghiệm thu

- **3 tab lọc:** `Tất cả` (`all`), `Web Dev` (`web`), `BA & Hệ thống` (`ba`) — lưu ý dự án gắn `both` xuất hiện ở cả 3 tab.
- **Tiêu chí hoàn thành:**
  - Mọi liên kết ngoài mở tab mới với `target="_blank" rel="noopener noreferrer"`.
  - Mọi ảnh/icon đều hiển thị rõ nét trên cả Dark Tech lẫn Editorial Light.
  - Mobile (`375px`) đến Desktop (`1440px`) không tràn ngang (`overflow-x`), chữ tiếng Việt hiển thị đúng font dấu.
