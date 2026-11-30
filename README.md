# Portfolio — Hồ Văn Trường (Web Developer & Business Analyst)

Dự án Portfolio cá nhân xây dựng theo hướng kết hợp **Web Development** & **Business Analysis / System Design**, hỗ trợ:
- **2 chế độ giao diện:** Dark Tech *(mặc định)* và Editorial Light.
- **Song ngữ VI / EN:** mặc định Tiếng Việt, chuyển nhanh tức thì.
- **Hiệu ứng động tối ưu hiệu năng:** dùng `motion` (`motion/react`) với `transform` / `opacity` + hỗ trợ `prefers-reduced-motion`.

## Cấu trúc thư mục

```text
portfolio-vantruong/
├── .agents/rules/
│   └── portfolio-rules.md   # Bất biến kỹ thuật nạp cho workspace
├── docs/
│   ├── CONTEXT.md           # Nguồn sự thật duy nhất (CV, 6 dự án thật, link)
│   ├── DESIGN_AND_MOTION.md # Hệ màu Dark/Light, typography, motion tokens
│   └── CODE_STYLE.md        # Chuẩn TypeScript, React 19, A11y & checklist
├── public/
│   ├── images/              # Chỗ chứa ảnh dự án / ảnh đại diện (tùy chọn bổ sung)
│   └── HoVanTruong-CV.pdf   # CV gốc đính kèm để tải trực tiếp
├── src/
│   ├── components/          # UI từng phần: Navbar, Hero, Projects, CaseStudyModal, Capabilities, Timeline, Contact
│   ├── data/                # Dữ liệu song ngữ vi / en từ CV & các repo GitHub
│   └── lib/                 # Motion tokens, helper lưu theme & ngôn ngữ
├── AGENTS.md                # Ngữ cảnh & quy trình làm việc cấp repo
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── .gitignore
```

## Tài liệu Ngữ cảnh & Quy tắc (Đọc trước khi code)

- [AGENTS.md](AGENTS.md) — Quy tắc làm việc & tech stack chung.
- [.agents/rules/portfolio-rules.md](.agents/rules/portfolio-rules.md) — 5 bất biến kỹ thuật bắt buộc.
- [docs/CONTEXT.md](docs/CONTEXT.md) — Toàn bộ hồ sơ, số liệu thật & 6 dự án Case Study.
- [docs/DESIGN_AND_MOTION.md](docs/DESIGN_AND_MOTION.md) — Đặc tả bố cục 6 phần, Dark/Light theme & chuẩn hiệu ứng `motion/react`.
- [docs/CODE_STYLE.md](docs/CODE_STYLE.md) — Chuẩn TypeScript strict, React 19, WCAG 2.1 AA & checklist nghiệm thu.

## Bố cục 6 phần dự kiến

1. **Navbar nổi:** thương hiệu, liên kết nhảy mục, nút đổi `VI / EN`, nút đổi `Dark / Light`, nút `Tải CV`.
2. **Hero & Bento chỉ số:** giới thiệu ngắn gọn + 4 chỉ số nổi bật (`GPA 3.70 DUE`, `Olympic Tin học & ICPC`, `Trưởng Ban Chuyên Môn TechTonic`, `5+ Sản phẩm Live`).
3. **Dự án & Case Study:** bộ lọc `Tất cả / Web Dev / BA & Hệ thống`, 2 dự án nổi bật (**V5SI**, **Starlight Cinema**) + 4 dự án lưới (**TechTonic Heritage Room 3D**, **Website TechTonic V2.0**, **TASOHA Cafe POS**, **MiniGame LivePuzzle**), mở modal chi tiết 4 bước.
4. **Năng lực cốt lõi:** Web Development · Business Analysis & System Design · Database & Algorithms.
5. **Hành trình & Thành tích:** Học vấn (DUE MIS), CLB TechTonic, giải thưởng & chứng chỉ.
6. **Liên hệ nhanh:** Copy email 1 chạm, GitHub, Facebook, SĐT và tải CV.

## Bước tiếp theo

Khi chốt xong cấu trúc và tài sản trong `public/images/` (nếu muốn thêm ảnh), thực hiện cài thư viện (`npm install`) và triển khai code các thành phần trong `src/`.
