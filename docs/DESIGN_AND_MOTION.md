# DESIGN_AND_MOTION.md — Đặc tả Thiết kế & Hiệu ứng Động

> Tài liệu quy định hệ thống giao diện 2 theme (Dark mặc định / Light), bố cục 6 phần và chuẩn chuyển động mượt 60fps dựa trên `motion-foundations` và `make-interfaces-feel-better`.

---

## 1. Triết lý Thẩm mỹ & 2 Chế độ Theme

Portfolio phục vụ đồng thời 2 nhóm người xem: **Tech Lead / Dev** (ưa Dark Tech sắc nét) và **HR / BA Lead** (ưa Editorial Light dễ đọc, tương phản cao).

### Bảng màu Semantic (CSS Custom Properties trong `src/index.css`)

| Token | Dark Tech *(Mặc định)* | Editorial Light | Mục đích sử dụng |
|---|---|---|---|
| `--bg-canvas` | `#090D16` | `#F8FAFC` | Nền trang chính |
| `--bg-surface` | `#101726` | `#FFFFFF` | Nền thẻ, modal, navbar |
| `--bg-elevated` | `#162033` | `#F1F5F9` | Nền chip, badge, code pill |
| `--text-primary` | `#F1F5F9` | `#0F172A` | Tiêu đề, nội dung chính |
| `--text-secondary` | `#94A3B8` | `#475569` | Mô tả, metadata |
| `--text-muted` | `#64748B` | `#64748B` | Nhãn phụ, năm, chú thích |
| `--accent` | `#3B82F6` | `#1D4ED8` | Nút CTA chính, viền active |
| `--accent-soft` | `rgba(59, 130, 246, 0.14)` | `rgba(29, 78, 216, 0.10)` | Nền tag nổi bật, spotlight |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | `rgba(15, 23, 42, 0.10)` | Viền thẻ 1px tinh tế |
| `--border-hover` | `rgba(59, 130, 246, 0.45)` | `rgba(29, 78, 216, 0.35)` | Viền khi hover/focus |

### Quy tắc Anti-FOUC (Chống nháy theme khi tải trang)
- Lưu lựa chọn theme vào `localStorage` dưới key `vantruong_theme_v1` (`"dark"` | `"light"`, mặc định `"dark"`).
- Trong `index.html`, đặt `<script>` inline ở `<head>` đọc `localStorage` và gắn/gỡ class `dark` trên `document.documentElement` **trước khi bundle React chạy**.

---

## 2. Typography & Chi tiết Giao diện (`make-interfaces-feel-better`)

- **Fonts (Google Fonts hỗ trợ đầy đủ tiếng Việt):**
  - Sans chính: **`Plus Jakarta Sans`** (weights `400, 500, 600, 700, 800`).
  - Mono (mã công nghệ, số GPA, năm, phím tắt): **`JetBrains Mono`** (weights `400, 500, 600`).
- **Quy tắc chữ & số:**
  - `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;` ở `html`.
  - Tiêu đề ngắn dùng `text-wrap: balance`; đoạn mô tả dùng `text-wrap: pretty`.
  - Chỉ số thống kê (`3.70`, `36`, `27`, `2024–2026`) dùng `font-variant-numeric: tabular-nums`.
- **Bo góc đồng tâm (Concentric Radius):** nếu khung ngoài bo `rounded-2xl` (`16px`) với `p-3` (`12px`), khung con bên trong bo `rounded-lg` (`8px`) hoặc `rounded-xl` cho padding lớn hơn để cảm giác đồng tâm hài hòa.
- **Vùng bấm & tương phản:** nút tương tác trên navbar/filter cao tối thiểu `36–44px`, có `focus-visible` ring rõ ràng, đạt chuẩn tương phản WCAG AA trên cả Dark và Light.

---

## 3. Bố cục 6 Phần (Layout Architecture)

| # | Phần | Mục tiêu UX | Thành phần chính |
|---|---|---|---|
| **1** | **Floating Navbar** | Điều hướng nhanh + đổi ngôn ngữ/theme tức thì | Thanh tiến độ cuộn 2px ở đỉnh, brand `VanTruong.`, 4 link (`Dự án`, `Năng lực`, `Hành trình`, `Liên hệ`), nút `VI / EN`, nút `Sun/Moon`, nút `Tải CV`. |
| **2** | **Hero + Bento Stats** | Trả lời *"Bạn là ai, làm được gì?"* trong 5 giây đầu | Trạng thái *"Sẵn sàng cho cơ hội Thực tập / Junior"*, tiêu đề lớn, pitch ngắn 2 câu, 2 CTA chính + GitHub/Email, dải **4 thẻ Bento chỉ số**. |
| **3** | **Projects & Case Studies** | Minh chứng thực lực BA + Code thật | 3 tab lọc trượt mượt (`Tất cả`, `Web Dev`, `BA & Hệ thống`), **2 thẻ Featured lớn** (`V5SI`, `Starlight Cinema`) + **4 thẻ lưới 2 cột**, mỗi thẻ có nút `Live Demo`, `GitHub` và `Xem Case Study`. |
| **4** | **Core Capabilities** | Tóm tắt kỹ năng thực chất (bỏ thanh `%` ảo) | Bento **3 cột** (`Web Development`, `BA & System Design`, `Database & Algorithms`) kèm tag công nghệ/công cụ thực tế. |
| **5** | **Journey & Achievements** | Chứng minh nền tảng học thuật & lãnh đạo | Bố cục 2 cột: Trái là **Học vấn (DUE MIS) & CLB TechTonic**; Phải là **Giải thưởng, Olympic/ICPC & Chứng chỉ**. |
| **6** | **Contact & Footer** | Chốt hành động liên hệ không ma sát | Nút **Copy Email 1-click** (hiển thị trạng thái *Đã sao chép*), link GitHub, Facebook, SĐT và tải CV PDF. |

---

## 4. Quy chuẩn Hiệu ứng Động (`motion/react`)

Mọi thông số chuyển động bắt buộc khai báo tập trung tại `src/lib/motion-tokens.ts` — không viết rải rác trong component:

```ts
export const motionTokens = {
  duration: { instant: 0.08, fast: 0.18, normal: 0.35, slow: 0.55 },
  easing: {
    smooth: [0.22, 1, 0.36, 1] as const,
    sharp: [0.4, 0, 0.2, 1] as const,
  },
  distance: { sm: 8, md: 16, lg: 24 },
  scale: { subtle: 0.985, press: 0.96 },
};

export const springs = {
  snappy: { type: "spring" as const, stiffness: 420, damping: 32 },
  gentle: { type: "spring" as const, stiffness: 260, damping: 26 },
};
```

### Danh mục 6 hiệu ứng chính được phép dùng
1. **Scroll Progress Indicator:** `useScroll` + `useSpring` gắn `scaleX` (GPU) trên thanh 2px đầu trang.
2. **Hero Staggered Entrance:** tiêu đề, mô tả, CTA và 4 thẻ Bento xuất hiện lần lượt cách nhau `60ms`, trượt `y: 16 → 0`. *(Ghi chú: không giấu nội dung ở SSR/first paint quá lâu; duration ≤ `0.5s`.)*
3. **Scroll Reveal 1 lần (`viewport={{ once: true, amount: 0.15 }}`):** các section chỉ animate vào đúng 1 lần khi cuộn tới, không lặp lại gây mỏi mắt.
4. **Filter Tabs với `layoutId="project-filter-pill"`:** thanh nền active trượt mượt giữa 3 tab bộ lọc dự án.
5. **Subtle Spotlight Hover (Zero Re-render):** khi di chuột lên Project Card, `onMouseMove` cập nhật trực tiếp `el.style.setProperty('--mx', ...)` và `'--my'` để tô lớp radial-gradient nhẹ trên viền/nền — tuyệt đối không gọi `setState`.
6. **Case Study Modal (`AnimatePresence`) + Theme Icon Swap:** modal trượt nhẹ + backdrop fade (`180–280ms`), nút bấm phản hồi `whileTap={{ scale: 0.97 }}`.

### Quy tắc Cấm (Performance & A11y Guardrails)
- **Cấm** `import ... from "framer-motion"` → chỉ dùng `"motion/react"`.
- **Cấm** `transition: all` trong CSS → chỉ định rõ `transition-property: transform, opacity, background-color, border-color;`.
- **Cấm** animate thuộc tính layout (`width`, `height`, `margin`, `padding`, `top`, `left`).
- Luôn bọc root App trong `<MotionConfig reducedMotion="user">` để tự tắt trượt/zoom nếu máy người dùng bật *Reduce Motion*.
