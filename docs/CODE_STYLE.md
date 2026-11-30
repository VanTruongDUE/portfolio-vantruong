# CODE_STYLE.md — Phong cách Code & Quy chuẩn Kỹ thuật

---

## 1. Quy ước File & Thư mục (`src/`)

```text
src/
├── components/
│   ├── Navbar.tsx            # Header nổi + progress bar + switcher VI/EN & Dark/Light
│   ├── Hero.tsx              # Hero + 4 Bento Stats
│   ├── ProjectsSection.tsx   # Bộ lọc + 2 thẻ Featured + 4 thẻ Grid
│   ├── ProjectVisual.tsx     # Preview đồ họa UI/kiến trúc nhẹ cho từng dự án
│   ├── CaseStudyModal.tsx    # Modal chi tiết BA & kỹ thuật (a11y: Esc, aria-modal)
│   ├── CapabilitiesSection.tsx
│   ├── JourneySection.tsx
│   └── ContactSection.tsx
├── data/
│   └── portfolio.ts          # Toàn bộ dữ liệu & bản dịch VI / EN được type-check chặt
├── lib/
│   └── motion-tokens.ts      # Token thời gian, easing, spring preset dùng chung
├── App.tsx                   # Ghép 6 phần + MotionConfig + state theme/lang/selectedProject
├── main.tsx
└── index.css                 # Tailwind v4 + CSS variables Dark/Light + utility spotlight
```

- **Đặt tên:** Component dùng `PascalCase.tsx`; helper/data dùng `kebab-case.ts`; biến/hàm dùng `camelCase`; hằng số cấu hình dùng `UPPER_SNAKE_CASE` hoặc `as const`.
- **Export:** Ưu tiên named export cho component và helper (chỉ `App` nếu cần giữ mặc định cho `main.tsx`).

---

## 2. Chuẩn TypeScript (`strict: true`)

- **Cấm `any`:** Mọi thực thể (`Language`, `ThemeMode`, `ProjectCategory`, `ProjectItem`, `LocaleContent`) phải khai báo `interface` hoặc `type` rõ ràng trong `src/data/portfolio.ts`.
- **An toàn khóa ngôn ngữ:** Record `Record<Language, LocaleContent>` bắt buộc có đủ cả hai khóa `vi` và `en` với cấu trúc giống nhau (TS tự báo lỗi biên dịch nếu thiếu chữ ở một ngôn ngữ).
- **Không dùng biến thừa:** `tsconfig.json` bật `noUnusedLocals` và `noUnusedParameters`, mọi import/biến không dùng đều phải dọn sạch.

---

## 3. Chuẩn React 19 & Tối ưu Hiệu năng

- **Tính dẫn xuất trực tiếp trong render:** không dùng `useEffect` + `useState` để đồng bộ danh sách dự án đã lọc; tính thẳng `const visibleProjects = ...`.
- **Tách dữ liệu tĩnh khỏi component:** không khai báo mảng/object cấu hình lớn lặp lại bên trong thân component render nhiều lần; hoist hằng số tĩnh hoặc đưa vào `src/data/portfolio.ts`.
- **Không subscribe mousemove vào React state:** hiệu ứng spotlight trên card chỉ ghi CSS custom properties qua `event.currentTarget.style.setProperty(...)`.
- **Toán tử 3 ngôi cho render điều kiện:** viết `{items.length > 0 ? <List /> : null}` thay vì `{items.length && ...}` để tránh render số `0` ra DOM.
- **Tác vụ DOM side-effect rõ ràng:**
  - `theme` sync với `document.documentElement.classList.toggle("dark", theme === "dark")` và `localStorage`.
  - `lang` cập nhật `document.documentElement.lang = lang` để hỗ trợ SEO và trình đọc màn hình.
  - `CaseStudyModal` khi mở phải lắng nghe phím `Escape` để đóng, khóa scroll nền sạch sẽ và dọn listener trong cleanup `useEffect`.

---

## 4. Accessibility (WCAG 2.1 AA)

- Sử dụng thẻ HTML ngữ nghĩa: `<header>`, `<nav>`, `<main>`, `<section id="...">`, `<footer>`, `<h1>` duy nhất ở Hero, tiếp theo `<h2>`, `<h3>` đúng cấp bậc.
- Mọi nút chỉ chứa icon (nút đổi theme, nút đóng modal, menu mobile) bắt buộc có `aria-label` thay đổi theo ngôn ngữ `vi`/`en`.
- Modal chi tiết dùng `role="dialog" aria-modal="true" aria-labelledby="..."`.
- Liên kết ngoài dùng `target="_blank" rel="noopener noreferrer"`.

---

## 5. Quy tắc Git & Checklist Nghiệm thu

- **Commit style (Conventional Commits):** `feat(ui): ...`, `fix(a11y): ...`, `docs: ...`, `chore: ...`.
- **Checklist bắt buộc trước khi kết thúc mỗi bước triển khai:**
  1. Không chứa dữ liệu giả hay link hỏng ngoài `docs/CONTEXT.md`.
  2. Chạy `npx tsc --noEmit` → `exit code 0`.
  3. Chạy `npm run build` → `exit code 0`, kiểm tra `dist/index.html` và `dist/HoVanTruong-CV.pdf`.
  4. Nếu có dev server/browser kiểm tra: xác nhận cả Dark & Light, cả VI & EN, desktop & mobile không lỗi console.
