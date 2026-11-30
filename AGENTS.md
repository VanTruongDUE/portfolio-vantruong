# AGENTS.md — Quy tắc & Ngữ cảnh Dự án `portfolio-vantruong`

Tệp này định nghĩa ngữ cảnh, phong cách code, nguyên tắc thiết kế và quy trình làm việc chuẩn cho mọi phiên làm việc (Antigravity, Codex, Claude Code) trong dự án **Portfolio — Hồ Văn Trường**.

---

## 1. Tổng quan Dự án

- **Chủ sở hữu:** Hồ Văn Trường (`VanTruongDUE`) — Sinh viên năm 3 ngành Hệ thống Thông tin Quản lý (MIS), ĐH Kinh tế – ĐH Đà Nẵng (DUE).
- **Định vị sản phẩm:** Portfolio cá nhân định hướng **Web Developer & Business Analyst**, thể hiện cân bằng giữa tư duy phân tích hệ thống (BPMN, UML, SRS, Database 3NF) và năng lực triển khai sản phẩm thực tế (TypeScript, React, Next.js, Node/NestJS, SQL).
- **Chế độ hiển thị & Ngôn ngữ:**
  - **2 theme:** Dark Tech *(mặc định)* và Editorial Light *(nút chuyển nhanh trên Navbar, lưu trạng thái vào `localStorage`)*.
  - **Song ngữ:** Tiếng Việt *(mặc định)* và Tiếng Anh *(nút chuyển nhanh VI / EN)*.

---

## 2. Tech Stack & Lệnh chuẩn

- **Core:** React 19, TypeScript 5 (`strict: true`), Vite, Tailwind CSS v4 (`@tailwindcss/vite`).
- **Animation & Icons:** `motion` (`motion/react`) + `lucide-react`.
- **Deploy target:** Vercel (`dist/`).

```powershell
npm install            # Cài dependencies (khi bắt đầu code)
npm run dev            # Chạy local dev server
npx tsc --noEmit       # Kiểm tra kiểu TypeScript toàn dự án
npm run build          # Type-check + build production vào dist/
npm run preview        # Xem trước bản build production
```

---

## 3. Bản đồ Tài liệu Ngữ cảnh (Đọc trước khi code)

Đọc đúng file cần thiết trước khi sửa đổi để tránh đoán mò:

1. [docs/CONTEXT.md](docs/CONTEXT.md) — **Nguồn sự thật duy nhất (Single Source of Truth)** cho toàn bộ dữ liệu cá nhân, CV, link GitHub/Live Demo, mô tả dự án & Case Study. **Cấm tự bịa số liệu hoặc link.**
2. [docs/DESIGN_AND_MOTION.md](docs/DESIGN_AND_MOTION.md) — Đặc tả bố cục 6 phần, hệ thống màu Dark/Light, typography và quy chuẩn hiệu ứng động (`motion/react`, `prefers-reduced-motion`, GPU-only).
3. [docs/CODE_STYLE.md](docs/CODE_STYLE.md) — Quy ước TypeScript, React 19, CSS/Tailwind v4, Accessibility (WCAG 2.1 AA), tối ưu hiệu năng và checklist nghiệm thu.
4. [.agents/rules/portfolio-rules.md](.agents/rules/portfolio-rules.md) — Bộ 5 bất biến kỹ thuật luôn được Antigravity nạp tự động trong workspace này.

---

## 4. Phong cách Làm việc (Workflow Principles)

- **Đơn giản, đúng phạm vi (Ponytail + Vertical Slice):** Làm xong gọn từng lát cắt dọc (dữ liệu → component → kiểm chứng build), không tạo abstraction thừa, không cài thêm thư viện ngoài danh sách đã chốt trong `package.json` khi chưa có lý do rõ ràng.
- **Đọc trước khi sửa:** Luôn đọc file hiện có và `docs/CONTEXT.md` trước khi viết hoặc chỉnh component.
- **Không giả định dữ liệu:** Nếu thiếu ảnh dự án, link demo hoặc chi tiết mới chưa có trong `docs/CONTEXT.md`, hỏi người dùng hoặc đánh dấu rõ chỗ trống thay vì tự tạo số liệu giả.
- **Tách dữ liệu khỏi giao diện:** Toàn bộ chữ viết (`vi` / `en`), danh sách dự án, kỹ năng và thành tích nằm trong `src/data/portfolio.ts`; các component trong `src/components/` chỉ nhận dữ liệu đã type-safe để render.
- **Kiểm chứng bắt buộc trước khi báo xong:** Sau lần chỉnh sửa cuối cùng, luôn chạy `npx tsc --noEmit` và `npm run build` để chắc chắn pass `exit code 0`, không còn lỗi TypeScript hay CSS.
