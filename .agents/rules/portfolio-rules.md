# Quy tắc Workspace — Portfolio Hồ Văn Trường

1. **Dữ liệu thật 100% (`docs/CONTEXT.md`):** Mọi thông tin cá nhân, GPA, giải thưởng, kỹ năng, link GitHub và link Live Demo phải lấy chính xác từ `docs/CONTEXT.md`. Cấm tự bịa số liệu thống kê (ví dụ số lượng user ảo, % cải thiện không có thật) hoặc link ngoài.
2. **2 Theme không nháy màn hình (Zero FOUC):** Mặc định `Dark Tech` (`.dark` trên `<html>`), hỗ trợ chuyển sang `Editorial Light`. Bắt buộc có inline `<script>` đồng bộ `localStorage` trong `index.html` trước khi React render.
3. **Song ngữ VI / EN đầy đủ:** Mặc định Tiếng Việt (`vi`), hỗ trợ chuyển tức thì sang Tiếng Anh (`en`). Mọi tiêu đề, nhãn nút, mô tả, Case Study, `aria-label` và alt text đều phải định nghĩa song ngữ trong `src/data/`.
4. **Chuẩn Motion & Hiệu năng:**
   - Chỉ import animation từ `motion/react` (không dùng `framer-motion`).
   - Mọi hằng số thời gian, easing, spring đặt tập trung tại `src/lib/motion-tokens.ts`.
   - Chỉ animate `transform` (`x`, `y`, `scale`) và `opacity`; **cấm** `transition: all` và **cấm** animate `width/height/top/left/margin/padding`.
   - Spotlight theo chuột cập nhật biến CSS (`--mx`, `--my`) trực tiếp qua DOM `ref`, không lưu tọa độ chuột vào `useState`.
   - Bọc ứng dụng trong `<MotionConfig reducedMotion="user">`.
5. **Kiểm chứng bắt buộc:** Không báo hoàn thành khi chưa chạy và pass cả `npx tsc --noEmit` và `npm run build` (kèm kiểm tra `dist/HoVanTruong-CV.pdf` tồn tại).
