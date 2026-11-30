export type Language = "vi" | "en";

export type ThemeMode = "dark" | "light";

export type ProjectCategory = "all" | "web" | "ba";

export type ProjectDomain = "web" | "ba" | "both";

export type ProjectId =
  | "v5si"
  | "starlight"
  | "heritage-room"
  | "techtonic-web"
  | "tasoha"
  | "live-puzzle";

export type EcosystemCategory = "all" | "web-lang" | "ba-design" | "data-ops";

export type EcosystemRing = "inner" | "outer";

export type EcosystemIconKey =
  | "react"
  | "bpmn"
  | "postgresql"
  | "srs"
  | "tsql"
  | "typescript"
  | "nestjs"
  | "threejs"
  | "csharp"
  | "tailwind"
  | "python"
  | "docker";

export interface EcosystemNodeItem {
  id: string;
  name: string;
  category: Exclude<EcosystemCategory, "all">;
  ring: EcosystemRing;
  iconKey: EcosystemIconKey;
  leftPercent: number;
  topPercent: number;
  roleTag: string;
  description: string;
  relatedProjects: { id: ProjectId; title: string }[];
}

export const THEME_STORAGE_KEY = "vantruong_theme_v4" as const;

export const LANG_STORAGE_KEY = "vantruong_lang_v1" as const;

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  count?: string;
}

export interface HeroSocialItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  download?: string;
}

export interface CaseStudy {
  problem: string;
  architecture: string;
  engineering: string;
  outcome: string;
  highlights: string[];
}

export interface ProjectItem {
  id: ProjectId;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  domain: ProjectDomain;
  featured: boolean;
  badge: string;
  tags: [string, string];
  services: string;
  summary: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  caseStudy: CaseStudy;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  techList: string[];
  previewImages: string[];
}

export interface JourneyRowItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  detail: string;
  previewImage?: string;
  previewTag: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  githubHandle: string;
  facebookUrl: string;
  facebookHandle: string;
  cvUrl: string;
  cvFileName: string;
}

export interface LocaleContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    availabilityLabel: string;
    links: NavLinkItem[];
    talkCta: string;
    downloadCv: string;
    langToggleLabel: string;
    themeDarkLabel: string;
    themeLightLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    skipToContent: string;
  };
  hero: {
    outlineName: string;
    solidName: string;
    portraitUrl: string;
    portraitAlt: string;
    role: string;
    pitch: string;
    primaryCta: string;
    secondaryCta: string;
    socials: HeroSocialItem[];
  };
  projects: {
    watermark: string;
    sectionTitle: string;
    viewAllLabel: string;
    filters: { id: ProjectCategory; label: string }[];
    openCaseStudyLabel: string;
    backLabel: string;
    detailSubtitle: string;
    roleLabel: string;
    durationLabel: string;
    serviceLabel: string;
    liveCtaLabel: string;
    githubCtaLabel: string;
    moreProjectsTitle: string;
    emptyState: string;
    caseStudyLabels: {
      problem: string;
      architecture: string;
      engineering: string;
      outcome: string;
      highlights: string;
    };
    items: ProjectItem[];
  };
  ecosystem: {
    watermark: string;
    eyebrow: string;
    sectionTitle: string;
    subtitle: string;
    coreLabel: string;
    pauseHint: string;
    relatedLabel: string;
    filters: { id: EcosystemCategory; label: string }[];
    nodes: EcosystemNodeItem[];
  };
  capabilities: {
    watermark: string;
    sectionTitle: string;
    items: CapabilityItem[];
  };
  journey: {
    watermark: string;
    sectionTitle: string;
    summaryStat: string;
    rows: JourneyRowItem[];
  };
  contact: {
    availabilityLabel: string;
    heading: string;
    subtitle: string;
    primaryCta: string;
    downloadCvCta: string;
    copiedLabel: string;
    footerText: string;
    backToTopLabel: string;
    info: ContactInfo;
  };
}

const SHARED_CONTACT_LINKS = {
  email: "vantruongdkrqt@gmail.com",
  phone: "0363831426",
  githubUrl: "https://github.com/VanTruongDUE",
  githubHandle: "VanTruongDUE",
  facebookUrl: "https://facebook.com/vanchuong2k6",
  facebookHandle: "vanchuong2k6",
  cvUrl: "/HoVanTruong-CV.pdf",
  cvFileName: "HoVanTruong-CV.pdf",
} as const;

export const PORTFOLIO_DATA: Record<Language, LocaleContent> = {
  vi: {
    meta: {
      title: "Hồ Văn Trường | Web Developer & Business Analyst",
      description:
        "Portfolio của Hồ Văn Trường (VanTruongDUE), sinh viên năm 3 ngành Hệ thống Thông tin Quản lý tại DUE (GPA 3.70), định hướng Web Developer & Business Analyst.",
    },
    nav: {
      brand: "VanTruong.",
      availabilityLabel: "Sẵn sàng cho dự án mới",
      links: [
        { id: "projects", label: "Dự án", href: "#projects", count: "06" },
        { id: "ecosystem", label: "Hệ sinh thái", href: "#ecosystem", count: "12" },
        { id: "capabilities", label: "Năng lực", href: "#capabilities", count: "04" },
        { id: "journey", label: "Hành trình", href: "#journey", count: "04" },
        { id: "contact", label: "Liên hệ", href: "#contact" },
      ],
      talkCta: "Liên hệ",
      downloadCv: "Tải CV",
      langToggleLabel: "Chuyển ngôn ngữ sang Tiếng Anh",
      themeDarkLabel: "Chuyển sang giao diện tối",
      themeLightLabel: "Chuyển sang giao diện sáng",
      menuOpenLabel: "Mở menu điều hướng",
      menuCloseLabel: "Đóng menu điều hướng",
      skipToContent: "Bỏ qua đến nội dung chính",
    },
    hero: {
      outlineName: "HỒ VĂN",
      solidName: "TRƯỜNG",
      portraitUrl: "/images/portrait.png",
      portraitAlt: "Chân dung Hồ Văn Trường",
      role: "Web Developer & Business Analyst",
      pitch:
        "Sinh viên năm 3 ngành Hệ thống Thông tin Quản lý (DUE, GPA 3.70). Kết hợp tư duy phân tích nghiệp vụ và thiết kế hệ thống (BPMN, UML, SRS, SQL) với năng lực xây dựng sản phẩm Web hoàn chỉnh.",
      primaryCta: "Xem dự án",
      secondaryCta: "Tải CV PDF",
      socials: [
        {
          id: "github",
          label: "GitHub",
          href: SHARED_CONTACT_LINKS.githubUrl,
          external: true,
        },
        {
          id: "facebook",
          label: "Facebook",
          href: SHARED_CONTACT_LINKS.facebookUrl,
          external: true,
        },
        {
          id: "email",
          label: "Email",
          href: `mailto:${SHARED_CONTACT_LINKS.email}`,
        },
        {
          id: "cv",
          label: "CV PDF",
          href: SHARED_CONTACT_LINKS.cvUrl,
          download: SHARED_CONTACT_LINKS.cvFileName,
        },
      ],
    },
    projects: {
      watermark: "/DỰ ÁN",
      sectionTitle: "Dự án tiêu biểu",
      viewAllLabel: "Xem tất cả",
      filters: [
        { id: "all", label: "Tất cả" },
        { id: "web", label: "Web Dev" },
        { id: "ba", label: "BA & Hệ thống" },
      ],
      openCaseStudyLabel: "Xem hồ sơ",
      backLabel: "Quay lại",
      detailSubtitle: "Hồ sơ chi tiết dự án",
      roleLabel: "Vai trò",
      durationLabel: "Giai đoạn",
      serviceLabel: "Phạm vi",
      liveCtaLabel: "Mở Live Demo",
      githubCtaLabel: "Mã nguồn GitHub",
      moreProjectsTitle: "Dự án khác",
      emptyState: "Chưa có dự án nào trong nhóm lọc này.",
      caseStudyLabels: {
        problem: "Bài toán thực tế",
        architecture: "Phân tích BA & Thiết kế",
        engineering: "Triển khai kỹ thuật",
        outcome: "Kết quả & Bàn giao",
        highlights: "Thông số xác minh",
      },
      items: [
        {
          id: "v5si",
          title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B",
          subtitle: "MIS3007 · Phân tích & Thiết kế Hệ thống",
          role: "Business Analyst & Full-stack Developer",
          period: "Học phần MIS3007",
          domain: "both",
          featured: true,
          badge: "WEB & BA",
          tags: ["BA & SRS", "Full-stack"],
          services: "Business Analysis, System Design, Full-stack Web",
          summary:
            "Số hóa quy trình tìm kiếm email B2B, lọc trùng, kiểm duyệt danh sách và xuất dữ liệu cho phòng Marketing công ty V5.",
          techStack: [
            "React",
            "TypeScript",
            "NestJS",
            "PostgreSQL",
            "BPMN",
            "UML",
            "SRS",
            "Figma",
          ],
          githubUrl: "https://github.com/VanTruongDUE/50K212.02.3007",
          liveUrl: "https://v5-marketing.vercel.app",
          imageUrl: "/images/v5si.png",
          imageAlt: "Giao diện web V5SI quản lý tìm kiếm và tiếp cận khách hàng B2B",
          caseStudy: {
            problem:
              "Phòng Marketing công ty V5 tìm email khách hàng B2B qua Apollo nên tốn credit, dễ gián đoạn proxy, thiếu quản lý mẫu bộ lọc, dễ trùng lặp dữ liệu và kiểm duyệt thủ công rời rạc.",
            architecture:
              "Phỏng vấn khách hàng 2 vòng (PV1/PV2 + Form Q&A), dựng quy trình As-Is / To-Be (BPMN), đặc tả 12 Use Cases (UC1.1 đến UC4.4), Sơ đồ lớp 32 thực thể, thiết kế CSDL 36 bảng chuẩn hóa 3NF kèm định lượng dung lượng 1 năm (~27,23 MB) và tối ưu triển khai xuống 27 bảng PostgreSQL (JSONB, session HttpOnly).",
            engineering:
              "Bổ sung luồng quét Google Search/Web với giới hạn an toàn 20 trang, 120s, lọc email lỗi trước khi lọc trùng toàn cục. Xây dựng Filter Template CRUD, quy trình kiểm tra, xác nhận danh sách và xuất đa định dạng (CSV UTF-8 BOM, XLSX, JSON, XML) chống CSV injection.",
            outcome:
              "Hoàn thiện đầy đủ bộ hồ sơ phân tích (SRS, Figma prototype có đánh số FSD, Database 36 bảng) và ứng dụng web chạy thực tế trên Vercel.",
            highlights: [
              "12 Use Cases (UC1.1 - UC4.4)",
              "32 thực thể lớp · 36 bảng 3NF (~27,23 MB/năm)",
              "27 bảng PostgreSQL triển khai thực tế",
              "Giới hạn quét an toàn 20 trang / 120s",
            ],
          },
        },
        {
          id: "starlight",
          title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé",
          subtitle: "QLQTKD · Hệ thống Đặt vé & Vận hành Cụm rạp",
          role: "Business Analyst & Developer",
          period: "Dự án môn QLQTKD",
          domain: "both",
          featured: true,
          badge: "WEB & BA",
          tags: ["Monorepo", "System Design"],
          services: "Business Analysis, Full-stack Monorepo, n8n Automation",
          summary:
            "Monorepo quản lý cụm rạp hỗ trợ 3 vai trò (Khách hàng, Nhân viên, Quản lý) với cơ chế giữ ghế 300 giây, vé QR và tự động hóa email qua n8n Cloud.",
          techStack: [
            "Next.js 16 (Turbopack)",
            "NestJS 11",
            "PostgreSQL 17",
            "Docker",
            "n8n Cloud",
            "Design System",
          ],
          githubUrl: "https://github.com/VanTruongDUE/QLQTKD.02.50K21.2",
          liveUrl: "https://qlqtkd-02-50-k21-2.vercel.app",
          imageUrl: "/images/starlight.png",
          imageAlt: "Giao diện web Starlight Cinema đặt vé và chọn suất chiếu",
          caseStudy: {
            problem:
              "Nghiệp vụ đặt vé rạp chiếu phim đòi hỏi đồng bộ giữ ghế thời gian thực, xử lý đa vai trò (Khách hàng, Nhân viên quầy/soát vé, Quản lý) và quy trình đổi suất hoặc hoàn vé chặt chẽ theo chính sách.",
            architecture:
              "Chuẩn hóa quy trình đặt vé, đổi trả và check-in theo RBAC. Thiết kế kiến trúc hệ thống (STARLIGHT_IMPLEMENTATION_DESIGN.md), bảng ánh xạ Use Case và tài liệu Design System.",
            engineering:
              "Xây dựng monorepo Next.js 16 + NestJS 11 + PostgreSQL 17. Giữ ghế thời gian thực 300 giây bằng PostgreSQL Advisory Lock, sinh vé QR ký bảo mật với check-in nguyên tử và tự động hóa gửi email thông báo qua Transactional Outbox kết nối n8n Cloud.",
            outcome:
              "Đóng gói chạy được qua Docker Compose (PostgreSQL 17, Mailpit) và triển khai demo trên Vercel.",
            highlights: [
              "Giữ ghế thời gian thực 300 giây",
              "Phân quyền 3 vai trò: Customer, Staff, Manager",
              "Vé QR an toàn + Check-in nguyên tử",
              "Docker Compose + n8n Cloud Email",
            ],
          },
        },
        {
          id: "heritage-room",
          title: "TechTonic Heritage Room 3D",
          subtitle: "Phòng Truyền Thống 3D · CLB TechTonic",
          role: "Frontend / Interactive Developer",
          period: "Dự án CLB TechTonic",
          domain: "web",
          featured: false,
          badge: "3D WEB",
          tags: ["Three.js", "Rapier FPS"],
          services: "3D Web Experience, Frontend Engineering",
          summary:
            "Bảo tàng 3D góc nhìn thứ nhất (FPS) lưu giữ dấu ấn CLB TechTonic, hỗ trợ vật lý Rapier, xoay góc nhìn 360° và thanh dịch chuyển nhanh 6 khu trưng bày.",
          techStack: [
            "React",
            "TypeScript",
            "Three.js",
            "@react-three/fiber",
            "@react-three/rapier",
            "Zustand",
            "Tailwind CSS",
          ],
          githubUrl: "https://github.com/VanTruongDUE/techtonic-heritage-room",
          liveUrl: "https://phongtruyenthong-techtonic.vercel.app",
          imageUrl: "/images/heritage-room.png",
          imageAlt: "Không gian 3D của Phòng Truyền Thống CLB TechTonic",
          caseStudy: {
            problem:
              "Cần một không gian trực tuyến lưu giữ hình ảnh, bằng khen, danh sách Ban Chủ Nhiệm qua các nhiệm kỳ và sổ lưu bút của CLB TechTonic trực quan hơn trang kỷ yếu tĩnh.",
            architecture:
              "Tổ chức 6 khu vực trưng bày tương tác, kết nối API đọc dữ liệu hiện vật (/api/heritage) và sổ lưu bút (/api/guestbook) có fallback localStorage khi offline.",
            engineering:
              "Xây dựng bằng React Three Fiber và vật lý Rapier hỗ trợ di chuyển WASD, Shift, Space, xoay góc nhìn PointerLockControls, tương tác hiện vật và thanh dịch chuyển nhanh kèm bảng trợ năng (phím H).",
            outcome:
              "Triển khai trực tuyến trên Vercel cho thành viên và cựu thành viên CLB TechTonic tham quan.",
            highlights: [
              "Vật lý Rapier (WASD, Shift, Space)",
              "PointerLockControls góc nhìn thứ nhất",
              "6 khu trưng bày + dịch chuyển nhanh",
              "Sổ lưu bút API kèm fallback offline",
            ],
          },
        },
        {
          id: "techtonic-web",
          title: "Website Chính Thức CLB TechTonic V2.0",
          subtitle: "Cổng thông tin CLB CNTT · ĐH Kinh tế Đà Nẵng",
          role: "Trưởng Ban Chuyên Môn / Frontend Developer",
          period: "2024 – Hiện nay",
          domain: "web",
          featured: false,
          badge: "REAL PROJECT",
          tags: ["Next.js 15", "React 19"],
          services: "Technical Leadership, Frontend Architecture",
          summary:
            "Trang thông tin chính thức của CLB Công nghệ Thông tin TechTonic (ĐH Kinh tế Đà Nẵng), nâng cấp kiến trúc V2.0 chú trọng cấu trúc component sạch, hiệu năng và 3D tải lười.",
          techStack: [
            "Next.js 15",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "React Three Fiber",
          ],
          githubUrl: "https://github.com/Doanh-Dinh-7/techtonic-website",
          liveUrl: "https://techtonic-club.id.vn",
          imageUrl: "/images/techtonic-web.png",
          imageAlt: "Trang chủ Website Chính Thức CLB TechTonic V2.0",
          caseStudy: {
            problem:
              "Website CLB cần kiến trúc rõ ràng để nhiều thành viên cùng phát triển nội dung sự kiện, dự án và tuyển thành viên mà vẫn giữ hiệu năng tải trang tốt.",
            architecture:
              "Phân tách cấu trúc theo lớp (app routes, widgets, features, shared UI, SEO metadata/JSON-LD) và cô lập lớp 3D React Three Fiber.",
            engineering:
              "Phát triển trên Next.js 15, React 19 và TypeScript, tải lười các thành phần 3D để không cản trở lần hiển thị đầu tiên.",
            outcome:
              "Vận hành chính thức tại techtonic-club.id.vn phục vụ truyền thông và tuyển thành viên CLB TechTonic.",
            highlights: [
              "Kiến trúc V2.0 phân lớp rõ ràng",
              "Next.js 15 + React 19 + TypeScript",
              "React Three Fiber tải lười",
            ],
          },
        },
        {
          id: "tasoha",
          title: "TASOHA Coffee Management System",
          subtitle: "QTCSDL · Mô hình Kép Desktop POS & Web Dashboard",
          role: "Thiết kế CSDL & Lập trình ứng dụng",
          period: "Đồ án Quản trị CSDL",
          domain: "both",
          featured: false,
          badge: "DESKTOP & WEB",
          tags: ["C# WinForms", "SQL Server"],
          services: "Database Design (T-SQL), Desktop POS, Web Dashboard",
          summary:
            "Mô hình kép gồm ứng dụng POS Desktop (WinForms) phục vụ bán hàng tại quầy và Web Dashboard (ASP.NET Core) quản trị doanh thu, vận hành dùng chung CSDL SQL Server chuẩn hóa.",
          techStack: [
            "C# (OOP)",
            "WinForms",
            "ASP.NET Core",
            "SQL Server (T-SQL)",
          ],
          githubUrl: "https://github.com/VanTruongDUE/QTCSDL_R5",
          imageUrl: "/images/tasoha.png",
          imageAlt: "Hệ thống quản lý quán cà phê TASOHA POS và Web Dashboard",
          caseStudy: {
            problem:
              "Vận hành quán cà phê cần ứng dụng tại quầy ổn định cho thu ngân, đồng thời quản lý cần theo dõi doanh thu và số liệu qua trình duyệt.",
            architecture:
              "Thiết kế cơ sở dữ liệu quan hệ chuẩn hóa trên SQL Server (T-SQL) dùng chung cho cả ứng dụng Desktop và Web Dashboard.",
            engineering:
              "Lập trình C# hướng đối tượng cho ứng dụng POS WinForms tại quầy và xây dựng trang quản trị doanh thu bằng ASP.NET Core.",
            outcome:
              "Hoàn thiện đồ án môn Quản trị CSDL với hai đầu ứng dụng đồng bộ trên một CSDL SQL Server duy nhất.",
            highlights: [
              "CSDL SQL Server (T-SQL) chuẩn hóa",
              "WinForms Desktop POS tại quầy",
              "ASP.NET Core Web Dashboard quản trị",
            ],
          },
        },
        {
          id: "live-puzzle",
          title: "MiniGame LivePuzzle (Gesture Puzzle)",
          subtitle: "Sản phẩm Sáng tạo Tương tác Trình duyệt",
          role: "Frontend Developer",
          period: "Dự án cá nhân",
          domain: "web",
          featured: false,
          badge: "BROWSER GAME",
          tags: ["React", "TypeScript"],
          services: "Interactive Frontend, Vite Build",
          summary:
            "Mini-game xếp hình tương tác cử chỉ tay chạy trực tiếp trên trình duyệt bằng React, TypeScript và Vite.",
          techStack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
          githubUrl:
            "https://github.com/VanTruongDUE/VanTruongDUE-MiniGame-LivePuzzle",
          liveUrl: "https://van-truong-due-mini-game-live-puzzl.vercel.app",
          imageUrl: "/images/live-puzzle.png",
          imageAlt: "Giao diện MiniGame LivePuzzle chạy trên trình duyệt",
          caseStudy: {
            problem:
              "Xây dựng trải nghiệm mini-game xếp hình chạy trực tiếp trên trình duyệt theo hướng tương tác cử chỉ tay.",
            architecture:
              "Tổ chức ứng dụng React + TypeScript gọn nhẹ trên nền Vite, tách riêng logic bàn cờ ghép hình và luồng nhận cử chỉ.",
            engineering:
              "Xử lý cập nhật trạng thái ô ghép hình mượt trên trình duyệt với Tailwind CSS và triển khai tĩnh.",
            outcome:
              "Phát hành bản chơi trực tuyến trên Vercel kèm mã nguồn mở trên GitHub.",
            highlights: [
              "Tương tác cử chỉ tay trên trình duyệt",
              "React + TypeScript + Vite gọn nhẹ",
              "Live Demo trên Vercel",
            ],
          },
        },
      ],
    },
    ecosystem: {
      watermark: "/HỆ SINH THÁI",
      eyebrow: "Hệ sinh thái kỹ thuật",
      sectionTitle: "Quỹ đạo công nghệ & nghiệp vụ",
      subtitle:
        "12 ngôn ngữ, framework, chuẩn phân tích và công cụ triển khai quay quanh trục kết nối Business Analysis và Full-stack Web.",
      coreLabel: "VT · CORE",
      pauseHint: "Di chuột hoặc chạm vào biểu tượng để tạm dừng và xem chi tiết",
      relatedLabel: "Dự án đã áp dụng",
      filters: [
        { id: "all", label: "Tất cả (12)" },
        { id: "web-lang", label: "Web & Ngôn ngữ" },
        { id: "ba-design", label: "BA & Thiết kế" },
        { id: "data-ops", label: "CSDL, Backend & Ops" },
      ],
      nodes: [
        {
          id: "react-next",
          name: "React & Next.js",
          category: "web-lang",
          ring: "inner",
          iconKey: "react",
          leftPercent: 50,
          topPercent: 0,
          roleTag: "Quỹ đạo trong · Frontend Core",
          description:
            "Xây dựng ứng dụng web với React 19 và Next.js 15/16 (App Router, Turbopack), tách lớp rõ ràng và tối ưu hiển thị.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
            { id: "starlight", title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé" },
            { id: "techtonic-web", title: "Website Chính Thức CLB TechTonic V2.0" },
          ],
        },
        {
          id: "bpmn-uml",
          name: "BPMN & UML",
          category: "ba-design",
          ring: "inner",
          iconKey: "bpmn",
          leftPercent: 97.55,
          topPercent: 34.55,
          roleTag: "Quỹ đạo trong · Mô hình hóa BA",
          description:
            "Dựng quy trình As-Is / To-Be bằng BPMN, đặc tả 12 Use Cases (UC1.1–UC4.4), Activity và Sơ đồ lớp 32 thực thể.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
            { id: "starlight", title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé" },
          ],
        },
        {
          id: "postgresql",
          name: "PostgreSQL",
          category: "data-ops",
          ring: "inner",
          iconKey: "postgresql",
          leftPercent: 79.39,
          topPercent: 90.45,
          roleTag: "Quỹ đạo trong · RDBMS Production",
          description:
            "Triển khai 27 bảng PostgreSQL từ thiết kế 36 bảng chuẩn hóa 3NF (JSONB) và dùng Advisory Lock giữ ghế 300 giây.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
            { id: "starlight", title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé" },
          ],
        },
        {
          id: "srs-figma",
          name: "SRS & Figma",
          category: "ba-design",
          ring: "inner",
          iconKey: "srs",
          leftPercent: 20.61,
          topPercent: 90.45,
          roleTag: "Quỹ đạo trong · Đặc tả & Prototype",
          description:
            "Viết tài liệu SRS / BRD / FRD, dựng Figma Prototype có đánh số FSD nối Use Case và tài liệu Design System.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
            { id: "starlight", title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé" },
          ],
        },
        {
          id: "tsql",
          name: "T-SQL Server",
          category: "data-ops",
          ring: "inner",
          iconKey: "tsql",
          leftPercent: 2.45,
          topPercent: 34.55,
          roleTag: "Quỹ đạo trong · Quản trị CSDL",
          description:
            "Thiết kế CSDL quan hệ 1NF–3NF trên SQL Server (T-SQL), ước lượng dung lượng lưu trữ 1 năm (~27,23 MB ở V5SI) và đồng bộ POS–Web.",
          relatedProjects: [
            { id: "tasoha", title: "TASOHA Coffee Management System" },
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
          ],
        },
        {
          id: "typescript",
          name: "TypeScript / JS",
          category: "web-lang",
          ring: "outer",
          iconKey: "typescript",
          leftPercent: 50,
          topPercent: 0,
          roleTag: "Quỹ đạo ngoài · Ngôn ngữ chủ lực",
          description:
            "Giữ type-safe xuyên suốt từ hợp đồng dữ liệu Backend đến giao diện Frontend trên React, Next.js và Three.js.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
            { id: "starlight", title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé" },
            { id: "heritage-room", title: "TechTonic Heritage Room 3D" },
          ],
        },
        {
          id: "nestjs",
          name: "NestJS",
          category: "data-ops",
          ring: "outer",
          iconKey: "nestjs",
          leftPercent: 89.09,
          topPercent: 18.83,
          roleTag: "Quỹ đạo ngoài · Backend API",
          description:
            "Phát triển REST API module hóa với NestJS 11, phân quyền RBAC 3 vai trò, phiên HttpOnly và Transactional Outbox.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
            { id: "starlight", title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé" },
          ],
        },
        {
          id: "threejs",
          name: "Three.js / R3F",
          category: "web-lang",
          ring: "outer",
          iconKey: "threejs",
          leftPercent: 98.75,
          topPercent: 61.13,
          roleTag: "Quỹ đạo ngoài · 3D Web",
          description:
            "Dựng bảo tàng 3D góc nhìn thứ nhất (FPS) bằng React Three Fiber, vật lý Rapier và PointerLockControls.",
          relatedProjects: [
            { id: "heritage-room", title: "TechTonic Heritage Room 3D" },
            { id: "techtonic-web", title: "Website Chính Thức CLB TechTonic V2.0" },
          ],
        },
        {
          id: "csharp",
          name: "C# & .NET",
          category: "data-ops",
          ring: "outer",
          iconKey: "csharp",
          leftPercent: 71.69,
          topPercent: 95.05,
          roleTag: "Quỹ đạo ngoài · Desktop & Web",
          description:
            "Lập trình hướng đối tượng C# cho ứng dụng POS WinForms tại quầy kết hợp Web Dashboard ASP.NET Core.",
          relatedProjects: [
            { id: "tasoha", title: "TASOHA Coffee Management System" },
          ],
        },
        {
          id: "tailwind-motion",
          name: "Tailwind & Motion",
          category: "web-lang",
          ring: "outer",
          iconKey: "tailwind",
          leftPercent: 28.31,
          topPercent: 95.05,
          roleTag: "Quỹ đạo ngoài · UI & Chuyển động",
          description:
            "Thiết kế giao diện đáp ứng đa màn hình bằng Tailwind CSS kết hợp Motion (transform/opacity GPU-only) hỗ trợ giảm chuyển động.",
          relatedProjects: [
            { id: "techtonic-web", title: "Website Chính Thức CLB TechTonic V2.0" },
            { id: "live-puzzle", title: "MiniGame LivePuzzle (Gesture Puzzle)" },
          ],
        },
        {
          id: "python-icpc",
          name: "Python (ICPC)",
          category: "web-lang",
          ring: "outer",
          iconKey: "python",
          leftPercent: 1.25,
          topPercent: 61.13,
          roleTag: "Quỹ đạo ngoài · Giải thuật",
          description:
            "Nền tảng Python và tư duy cấu trúc dữ liệu, giải thuật từ đội tuyển Olympic Tin học Sinh viên Việt Nam & ICPC DUE.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
            { id: "live-puzzle", title: "MiniGame LivePuzzle (Gesture Puzzle)" },
          ],
        },
        {
          id: "docker-git",
          name: "Docker, Git & n8n",
          category: "data-ops",
          ring: "outer",
          iconKey: "docker",
          leftPercent: 10.91,
          topPercent: 18.83,
          roleTag: "Quỹ đạo ngoài · Hạ tầng & Tự động hóa",
          description:
            "Đóng gói PostgreSQL 17 / Mailpit bằng Docker Compose, quản lý mã nguồn Git/GitHub, deploy Vercel và tự động hóa email qua n8n Cloud.",
          relatedProjects: [
            { id: "starlight", title: "Starlight Cinema: Nền tảng Quản lý Rạp & Đặt Vé" },
            { id: "v5si", title: "V5SI: Hệ thống Tìm kiếm & Tiếp cận Khách hàng B2B" },
          ],
        },
      ],
    },
    capabilities: {
      watermark: "/NĂNG LỰC",
      sectionTitle: "Năng lực chuyên môn",
      items: [
        {
          id: "ba",
          title: "BUSINESS ANALYSIS & HỆ THỐNG",
          description:
            "Khảo sát, phỏng vấn người dùng cuối, mô hình hóa quy trình nghiệp vụ As-Is / To-Be và đặc tả yêu cầu hệ thống trước khi bước vào lập trình.",
          techList: [
            "Phỏng vấn khách hàng",
            "BPMN (As-Is / To-Be)",
            "UML (Use Case, Activity, Class)",
            "SRS / BRD / FRD",
            "Figma Wireframe & Prototype",
          ],
          previewImages: ["/images/cap-ba.png"],
        },
        {
          id: "frontend",
          title: "FRONTEND & GIAO DIỆN WEB",
          description:
            "Xây dựng giao diện web rõ ràng, đáp ứng đa màn hình từ trang sản phẩm, dashboard quản trị đến không gian tương tác 3D trên trình duyệt.",
          techList: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "Motion",
            "Three.js / R3F",
          ],
          previewImages: ["/images/cap-frontend.png"],
        },
        {
          id: "backend-db",
          title: "BACKEND & CƠ SỞ DỮ LIỆU",
          description:
            "Thiết kế lược đồ quan hệ chuẩn hóa 1NF–3NF, ước lượng dung lượng lưu trữ và triển khai API nghiệp vụ ổn định cho ứng dụng Web và Desktop.",
          techList: [
            "NestJS",
            "PostgreSQL",
            "T-SQL (SQL Server)",
            "C# (WinForms / ASP.NET Core)",
            "Python",
            "Chuẩn hóa 1NF–3NF",
            "Ước lượng dung lượng CSDL",
          ],
          previewImages: ["/images/cap-backend.png"],
        },
        {
          id: "delivery",
          title: "TRIỂN KHAI & DẪN DẮT CHUYÊN MÔN",
          description:
            "Nền tảng giải thuật từ đội tuyển Tin học kết hợp kinh nghiệm điều phối sản phẩm tại CLB TechTonic, đóng gói Docker và phát hành trên Vercel.",
          techList: [
            "Thuật toán (Olympic / ICPC)",
            "Git / GitHub",
            "Docker",
            "Vercel",
            "Điều phối dự án CLB TechTonic",
          ],
          previewImages: ["/images/cap-delivery.png"],
        },
      ],
    },
    journey: {
      watermark: "/HÀNH TRÌNH & THÀNH TÍCH",
      sectionTitle: "Học vấn, Hoạt động & Thành tích",
      summaryStat: "GPA 3.70 · 3 Học bổng DUE · Olympic & ICPC",
      rows: [
        {
          id: "techtonic-club",
          organization: "CLB Công nghệ TechTonic (DUE)",
          role: "Trưởng Ban Chuyên Môn",
          period: "2024 – Hiện nay",
          detail:
            "Điều phối, thiết kế và quản lý các dự án CNTT của CLB: Website TechTonic V2.0, Phòng Truyền Thống 3D, sàn TMĐT TechShop và MiniGame LivePuzzle.",
          previewImage: "/images/techtonic-web.png",
          previewTag: "TECHTONIC LEAD",
        },
        {
          id: "olympic-icpc",
          organization: "Đội tuyển Olympic Tin học & ICPC (DUE)",
          role: "Thành viên Đội tuyển Học thuật",
          period: "Thi đấu TP. Hồ Chí Minh",
          detail:
            "Thành viên đội tuyển Olympic Tin học Sinh viên Việt Nam của DUE và đội tuyển ICPC thi đấu tại TP. Hồ Chí Minh.",
          previewImage: "/images/journey-olympic.png",
          previewTag: "OLYMPIC & ICPC",
        },
        {
          id: "due-mis",
          organization: "ĐH Kinh tế – ĐH Đà Nẵng (DUE) · GPA 3.70 & 3 Học bổng",
          role: "Ngành Hệ thống Thông tin Quản lý (MIS) · SV Xuất Sắc",
          period: "2024 – Hiện tại",
          detail:
            "Danh hiệu Sinh viên Xuất Sắc 2 năm (2024–2025, 2025–2026) và Học bổng Khuyến khích Học tập DUE các kỳ HK1 năm 1 (2024), HK2 năm 1 (2025), HK2 năm 2 (2026).",
          previewImage: "/images/journey-due.png",
          previewTag: "GPA 3.70 · DUE MIS",
        },
        {
          id: "certs-contest",
          organization: "Chứng nhận STARAWARD · VSTEP B1 · TOEIC 550",
          role: "Cuộc thi & Chứng chỉ Ngoại ngữ",
          period: "2024 – 2027",
          detail:
            "Chứng nhận tham gia cuộc thi STARAWARD; chứng chỉ Tiếng Anh VSTEP B1 (2025–2027) và TOEIC 2 kỹ năng 550 (2024–2026).",
          previewImage: "/images/journey-certs.png",
          previewTag: "VSTEP B1 · TOEIC 550",
        },
      ],
    },
    contact: {
      availabilityLabel: "Sẵn sàng cho cơ hội Thực tập / Junior Web Dev & BA",
      heading: "Cùng biến yêu cầu nghiệp vụ thành sản phẩm chạy thật.",
      subtitle:
        "Bạn có thể sao chép email, gọi trực tiếp hoặc tải CV bản PDF mới nhất. Mã nguồn các dự án đều mở công khai trên GitHub.",
      primaryCta: "Sao chép Email",
      downloadCvCta: "Tải CV PDF",
      copiedLabel: "Đã sao chép!",
      footerText: "© 2026 Hồ Văn Trường (VanTruongDUE) · Đà Nẵng, Việt Nam.",
      backToTopLabel: "Lên đầu trang",
      info: {
        ...SHARED_CONTACT_LINKS,
        location: "Đà Nẵng, Việt Nam",
      },
    },
  },
  en: {
    meta: {
      title: "Ho Van Truong | Web Developer & Business Analyst",
      description:
        "Portfolio of Ho Van Truong (VanTruongDUE), Junior MIS student at DUE (GPA 3.70) bridging Business Analysis and full-stack Web Development.",
    },
    nav: {
      brand: "VanTruong.",
      availabilityLabel: "Available for New Project",
      links: [
        { id: "projects", label: "Projects", href: "#projects", count: "06" },
        { id: "ecosystem", label: "Ecosystem", href: "#ecosystem", count: "12" },
        { id: "capabilities", label: "Service", href: "#capabilities", count: "04" },
        { id: "journey", label: "Experience", href: "#journey", count: "04" },
        { id: "contact", label: "Contact", href: "#contact" },
      ],
      talkCta: "Let's Talk",
      downloadCv: "Download CV",
      langToggleLabel: "Switch language to Vietnamese",
      themeDarkLabel: "Switch to dark theme",
      themeLightLabel: "Switch to light theme",
      menuOpenLabel: "Open navigation menu",
      menuCloseLabel: "Close navigation menu",
      skipToContent: "Skip to main content",
    },
    hero: {
      outlineName: "HỒ VĂN",
      solidName: "TRƯỜNG",
      portraitUrl: "/images/portrait.png",
      portraitAlt: "Portrait of Ho Van Truong",
      role: "Web Developer & Business Analyst",
      pitch:
        "Junior MIS student at DUE (GPA 3.70) bridging Business Analysis and System Design (BPMN, UML, SRS, SQL) with full-stack Web Development to ship real-world products.",
      primaryCta: "View Projects",
      secondaryCta: "Download CV",
      socials: [
        {
          id: "github",
          label: "GitHub",
          href: SHARED_CONTACT_LINKS.githubUrl,
          external: true,
        },
        {
          id: "facebook",
          label: "Facebook",
          href: SHARED_CONTACT_LINKS.facebookUrl,
          external: true,
        },
        {
          id: "email",
          label: "Email",
          href: `mailto:${SHARED_CONTACT_LINKS.email}`,
        },
        {
          id: "cv",
          label: "CV PDF",
          href: SHARED_CONTACT_LINKS.cvUrl,
          download: SHARED_CONTACT_LINKS.cvFileName,
        },
      ],
    },
    projects: {
      watermark: "/PROJECTS",
      sectionTitle: "Selected Projects",
      viewAllLabel: "View All",
      filters: [
        { id: "all", label: "All" },
        { id: "web", label: "Web Dev" },
        { id: "ba", label: "BA & Systems" },
      ],
      openCaseStudyLabel: "Open Case Study",
      backLabel: "Back",
      detailSubtitle: "Project Case Study",
      roleLabel: "Role",
      durationLabel: "Timeline",
      serviceLabel: "Scope",
      liveCtaLabel: "Open Live Demo",
      githubCtaLabel: "GitHub Repository",
      moreProjectsTitle: "More Projects",
      emptyState: "No projects match this filter yet.",
      caseStudyLabels: {
        problem: "Problem Statement",
        architecture: "BA & System Design",
        engineering: "Engineering Implementation",
        outcome: "Outcome & Deliverables",
        highlights: "Verified Metrics",
      },
      items: [
        {
          id: "v5si",
          title: "V5SI: B2B Lead Discovery & Outreach System",
          subtitle: "MIS3007 · Systems Analysis & Design",
          role: "Business Analyst & Full-stack Developer",
          period: "MIS3007 Course Project",
          domain: "both",
          featured: true,
          badge: "WEB & BA",
          tags: ["BA & SRS", "Full-stack"],
          services: "Business Analysis, System Design, Full-stack Web",
          summary:
            "End-to-end B2B lead discovery, deduplication, approval workflow, and multi-format export built for V5 Marketing.",
          techStack: [
            "React",
            "TypeScript",
            "NestJS",
            "PostgreSQL",
            "BPMN",
            "UML",
            "SRS",
            "Figma",
          ],
          githubUrl: "https://github.com/VanTruongDUE/50K212.02.3007",
          liveUrl: "https://v5-marketing.vercel.app",
          imageUrl: "/images/v5si.png",
          imageAlt: "V5SI web application for B2B lead search and outreach",
          caseStudy: {
            problem:
              "V5's marketing team relied on Apollo credits for B2B email sourcing, hitting proxy interruptions, lacking reusable filter templates, creating duplicate records, and manually reviewing spreadsheets.",
            architecture:
              "Conducted two customer interview rounds (PV1/PV2 plus Q&A form), mapped As-Is / To-Be BPMN workflows, specified 12 Use Cases (UC1.1 to UC4.4), and modeled a 32-entity Class Diagram. Designed 36 3NF tables with a 1-year storage projection (~27.23 MB), then streamlined implementation into 27 PostgreSQL tables with JSONB and HttpOnly sessions.",
            engineering:
              "Added a Google Search/Web crawling flow capped safely at 20 pages and 120 seconds, filtering malformed addresses before global deduplication. Implemented Filter Template CRUD, a verify-and-confirm list workflow, and multi-format export (CSV UTF-8 BOM, XLSX, JSON, XML) with CSV injection protection.",
            outcome:
              "Delivered the complete BA package (SRS, FSD-indexed Figma prototype, 36-table database spec) alongside a live web application deployed on Vercel.",
            highlights: [
              "12 Use Cases (UC1.1 - UC4.4)",
              "32 domain classes · 36 3NF tables (~27.23 MB/yr)",
              "27 production PostgreSQL tables",
              "Safe crawl cap: 20 pages / 120s",
            ],
          },
        },
        {
          id: "starlight",
          title: "Starlight Cinema: Cinema Management & Ticketing",
          subtitle: "QLQTKD · Real-time Booking & Operations Platform",
          role: "Business Analyst & Developer",
          period: "QLQTKD Course Project",
          domain: "both",
          featured: true,
          badge: "WEB & BA",
          tags: ["Monorepo", "System Design"],
          services: "Business Analysis, Full-stack Monorepo, n8n Automation",
          summary:
            "Full-stack monorepo supporting Customer, Staff, and Manager workflows with 300-second seat locks, QR tickets, and n8n Cloud email automation.",
          techStack: [
            "Next.js 16 (Turbopack)",
            "NestJS 11",
            "PostgreSQL 17",
            "Docker",
            "n8n Cloud",
            "Design System",
          ],
          githubUrl: "https://github.com/VanTruongDUE/QLQTKD.02.50K21.2",
          liveUrl: "https://qlqtkd-02-50-k21-2.vercel.app",
          imageUrl: "/images/starlight.png",
          imageAlt: "Starlight Cinema web interface for showtimes and seat booking",
          caseStudy: {
            problem:
              "Cinema ticketing requires synchronized seat holds under concurrent bookings, strict cinema-scoped permissions across Customers, Counter Staff, and Managers, and policy-bound showtime exchanges or refunds.",
            architecture:
              "Standardized booking, exchange/refund, and QR check-in flows across RBAC roles. Authored the implementation architecture specification (STARLIGHT_IMPLEMENTATION_DESIGN.md), Use Case mapping table, and UI Design System.",
            engineering:
              "Built a Next.js 16 + NestJS 11 + PostgreSQL 17 monorepo. Used PostgreSQL transaction advisory locks for 300-second seat holds, HMAC-signed QR tickets with atomic check-in updates, and a Transactional Outbox worker triggering n8n Cloud email webhooks.",
            outcome:
              "Packaged with Docker Compose (PostgreSQL 17 and Mailpit) and deployed as a live demo on Vercel.",
            highlights: [
              "300s real-time seat lock",
              "3 RBAC roles: Customer, Staff, Manager",
              "HMAC-signed QR + atomic check-in",
              "Docker Compose + n8n Cloud Email",
            ],
          },
        },
        {
          id: "heritage-room",
          title: "TechTonic Heritage Room 3D",
          subtitle: "Interactive 3D Club Museum",
          role: "Frontend / Interactive Developer",
          period: "TechTonic Club Project",
          domain: "web",
          featured: false,
          badge: "3D WEB",
          tags: ["Three.js", "Rapier FPS"],
          services: "3D Web Experience, Frontend Engineering",
          summary:
            "Browser-based first-person 3D museum preserving TechTonic Club milestones, Rapier physics movement, PointerLockControls, and quick teleport across 6 zones.",
          techStack: [
            "React",
            "TypeScript",
            "Three.js",
            "@react-three/fiber",
            "@react-three/rapier",
            "Zustand",
            "Tailwind CSS",
          ],
          githubUrl: "https://github.com/VanTruongDUE/techtonic-heritage-room",
          liveUrl: "https://phongtruyenthong-techtonic.vercel.app",
          imageUrl: "/images/heritage-room.png",
          imageAlt: "3D gallery inside TechTonic Heritage Room",
          caseStudy: {
            problem:
              "TechTonic Club needed an online space to preserve club photos, awards, leadership terms, and alumni notes in a format more interactive than a static yearbook.",
            architecture:
              "Structured 6 interactive exhibition zones backed by /api/heritage data and /api/guestbook persistence with automatic localStorage fallback.",
            engineering:
              "Built with React Three Fiber and Rapier physics supporting WASD, Shift, and Space movement, 360-degree PointerLockControls, artifact inspection, quick teleport bar, and an H shortcut overlay.",
            outcome:
              "Deployed on Vercel for students and club alumni to visit and sign the digital guestbook.",
            highlights: [
              "Rapier physics (WASD, Shift, Space)",
              "PointerLockControls first-person view",
              "6 exhibition zones + quick teleport",
              "Guestbook API with offline fallback",
            ],
          },
        },
        {
          id: "techtonic-web",
          title: "TechTonic Club Official Website V2.0",
          subtitle: "DUE IT Student Community Portal",
          role: "Head of Technical / Frontend Developer",
          period: "2024 – Present",
          domain: "web",
          featured: false,
          badge: "REAL PROJECT",
          tags: ["Next.js 15", "React 19"],
          services: "Technical Leadership, Frontend Architecture",
          summary:
            "V2.0 architectural upgrade of TechTonic Club's official website with layered component structure, SEO helpers, and lazy-loaded 3D scenes.",
          techStack: [
            "Next.js 15",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "React Three Fiber",
          ],
          githubUrl: "https://github.com/Doanh-Dinh-7/techtonic-website",
          liveUrl: "https://techtonic-club.id.vn",
          imageUrl: "/images/techtonic-web.png",
          imageAlt: "TechTonic Club V2.0 official website homepage",
          caseStudy: {
            problem:
              "The club site needed a cleaner layered architecture so multiple contributors could maintain events, projects, and recruitment pages without slowing initial page loads.",
            architecture:
              "Separated routes, widgets, feature modules, shared UI components, SEO metadata/JSON-LD, and isolated 3D scenes.",
            engineering:
              "Built with Next.js 15, React 19, and TypeScript, keeping React Three Fiber scenes lazy-loaded.",
            outcome:
              "Running live at techtonic-club.id.vn for club outreach and member recruitment.",
            highlights: [
              "Layered V2.0 architecture",
              "Next.js 15 + React 19 + TypeScript",
              "Lazy-loaded React Three Fiber scenes",
            ],
          },
        },
        {
          id: "tasoha",
          title: "TASOHA Coffee Management System",
          subtitle: "Database Admin · Dual Desktop POS & Web Dashboard",
          role: "Database Designer & Application Developer",
          period: "Database Management Project",
          domain: "both",
          featured: false,
          badge: "DESKTOP & WEB",
          tags: ["C# WinForms", "SQL Server"],
          services: "Database Design (T-SQL), Desktop POS, Web Dashboard",
          summary:
            "Dual-platform coffee shop system pairing a WinForms counter POS desktop app and an ASP.NET Core management dashboard over one normalized SQL Server database.",
          techStack: [
            "C# (OOP)",
            "WinForms",
            "ASP.NET Core",
            "SQL Server (T-SQL)",
          ],
          githubUrl: "https://github.com/VanTruongDUE/QTCSDL_R5",
          imageUrl: "/images/tasoha.png",
          imageAlt: "TASOHA Coffee POS Desktop and ASP.NET Core Web Dashboard",
          caseStudy: {
            problem:
              "Coffee shop cashiers need a responsive desktop POS at the counter while managers need browser access to revenue and operations data.",
            architecture:
              "Designed a shared normalized SQL Server (T-SQL) schema serving both the desktop client and the web dashboard.",
            engineering:
              "Built an object-oriented C# WinForms POS app for counter orders alongside an ASP.NET Core Web Dashboard for management reporting.",
            outcome:
              "Completed the Database Management course project with live data consistency across both applications.",
            highlights: [
              "Normalized SQL Server (T-SQL) schema",
              "WinForms Desktop POS client",
              "ASP.NET Core management dashboard",
            ],
          },
        },
        {
          id: "live-puzzle",
          title: "MiniGame LivePuzzle (Gesture Puzzle)",
          subtitle: "Interactive Browser Puzzle Game",
          role: "Frontend Developer",
          period: "Personal Project",
          domain: "web",
          featured: false,
          badge: "BROWSER GAME",
          tags: ["React", "TypeScript"],
          services: "Interactive Frontend, Vite Build",
          summary:
            "Browser-based hand-gesture puzzle mini-game built with React, TypeScript, and Vite.",
          techStack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
          githubUrl:
            "https://github.com/VanTruongDUE/VanTruongDUE-MiniGame-LivePuzzle",
          liveUrl: "https://van-truong-due-mini-game-live-puzzl.vercel.app",
          imageUrl: "/images/live-puzzle.png",
          imageAlt: "LivePuzzle browser mini-game interface",
          caseStudy: {
            problem:
              "Create a browser-playable puzzle game driven by hand gestures rather than standard drag-and-drop controls.",
            architecture:
              "Built as a lightweight Vite + React + TypeScript client app separating puzzle board state from gesture handling.",
            engineering:
              "Kept tile transitions responsive in the browser with Tailwind CSS and static Vercel deployment.",
            outcome:
              "Hosted live on Vercel with open source code on GitHub.",
            highlights: [
              "Hand-gesture interaction in browser",
              "Lightweight React + TypeScript + Vite",
              "Live Demo on Vercel",
            ],
          },
        },
      ],
    },
    ecosystem: {
      watermark: "/ECOSYSTEM",
      eyebrow: "Technical Ecosystem",
      sectionTitle: "Orbit of Skills & Standards",
      subtitle:
        "Twelve languages, frameworks, BA modeling standards, and delivery tools orbiting a unified Business Analysis and Web Engineering core.",
      coreLabel: "VT · CORE",
      pauseHint: "Hover or select any node to pause the orbit and inspect details",
      relatedLabel: "Applied in projects",
      filters: [
        { id: "all", label: "All (12)" },
        { id: "web-lang", label: "Web & Languages" },
        { id: "ba-design", label: "BA & Design" },
        { id: "data-ops", label: "Data & Ops" },
      ],
      nodes: [
        {
          id: "react-next",
          name: "React & Next.js",
          category: "web-lang",
          ring: "inner",
          iconKey: "react",
          leftPercent: 50,
          topPercent: 0,
          roleTag: "Inner Orbit · Web Frontend",
          description:
            "Building web applications with React 19 and Next.js 15/16 (App Router, Turbopack), clean layers, and fast initial loads.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
            { id: "starlight", title: "Starlight Cinema: Cinema Management & Ticketing" },
            { id: "techtonic-web", title: "TechTonic Club Official Website V2.0" },
          ],
        },
        {
          id: "bpmn-uml",
          name: "BPMN & UML",
          category: "ba-design",
          ring: "inner",
          iconKey: "bpmn",
          leftPercent: 97.55,
          topPercent: 34.55,
          roleTag: "Inner Orbit · BA Modeling",
          description:
            "Mapping As-Is / To-Be workflows in BPMN, specifying 12 Use Cases (UC1.1–UC4.4), and modeling 32-entity Class diagrams.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
            { id: "starlight", title: "Starlight Cinema: Cinema Management & Ticketing" },
          ],
        },
        {
          id: "postgresql",
          name: "PostgreSQL",
          category: "data-ops",
          ring: "inner",
          iconKey: "postgresql",
          leftPercent: 79.39,
          topPercent: 90.45,
          roleTag: "Inner Orbit · Relational DB",
          description:
            "Designing 27–36 normalized 3NF tables with JSONB, HttpOnly sessions, and PostgreSQL Advisory Locks for 300-second seat holds.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
            { id: "starlight", title: "Starlight Cinema: Cinema Management & Ticketing" },
          ],
        },
        {
          id: "srs-figma",
          name: "SRS & Figma",
          category: "ba-design",
          ring: "inner",
          iconKey: "srs",
          leftPercent: 20.61,
          topPercent: 90.45,
          roleTag: "Inner Orbit · Specs & Prototype",
          description:
            "Authoring SRS / BRD / FRD specifications, FSD-indexed Figma prototypes mapped to Use Cases, and UI Design Systems.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
            { id: "starlight", title: "Starlight Cinema: Cinema Management & Ticketing" },
          ],
        },
        {
          id: "tsql",
          name: "T-SQL Server",
          category: "data-ops",
          ring: "inner",
          iconKey: "tsql",
          leftPercent: 2.45,
          topPercent: 34.55,
          roleTag: "Inner Orbit · Database Admin",
          description:
            "Relational database management on SQL Server (T-SQL), 1NF–3NF normalization, and 1-year capacity sizing (~27.23 MB).",
          relatedProjects: [
            { id: "tasoha", title: "TASOHA Coffee Management System" },
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
          ],
        },
        {
          id: "typescript",
          name: "TypeScript / JS",
          category: "web-lang",
          ring: "outer",
          iconKey: "typescript",
          leftPercent: 50,
          topPercent: 0,
          roleTag: "Outer Orbit · Primary Language",
          description:
            "Enforcing strict end-to-end types from backend API contracts through React, Next.js, and Three.js frontends.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
            { id: "starlight", title: "Starlight Cinema: Cinema Management & Ticketing" },
            { id: "heritage-room", title: "TechTonic Heritage Room 3D" },
          ],
        },
        {
          id: "nestjs",
          name: "NestJS",
          category: "data-ops",
          ring: "outer",
          iconKey: "nestjs",
          leftPercent: 89.09,
          topPercent: 18.83,
          roleTag: "Outer Orbit · Backend API",
          description:
            "Modular NestJS 11 backend services with 3-role RBAC guards, HMAC-signed QR tickets, and Transactional Outbox workers.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
            { id: "starlight", title: "Starlight Cinema: Cinema Management & Ticketing" },
          ],
        },
        {
          id: "threejs",
          name: "Three.js / R3F",
          category: "web-lang",
          ring: "outer",
          iconKey: "threejs",
          leftPercent: 98.75,
          topPercent: 61.13,
          roleTag: "Outer Orbit · 3D Web",
          description:
            "Interactive first-person 3D web museum built with React Three Fiber, Rapier physics, and PointerLockControls.",
          relatedProjects: [
            { id: "heritage-room", title: "TechTonic Heritage Room 3D" },
            { id: "techtonic-web", title: "TechTonic Club Official Website V2.0" },
          ],
        },
        {
          id: "csharp",
          name: "C# & .NET",
          category: "data-ops",
          ring: "outer",
          iconKey: "csharp",
          leftPercent: 71.69,
          topPercent: 95.05,
          roleTag: "Outer Orbit · Desktop & Web",
          description:
            "Object-oriented C# powering a counter WinForms POS desktop app paired with an ASP.NET Core management dashboard.",
          relatedProjects: [
            { id: "tasoha", title: "TASOHA Coffee Management System" },
          ],
        },
        {
          id: "tailwind-motion",
          name: "Tailwind & Motion",
          category: "web-lang",
          ring: "outer",
          iconKey: "tailwind",
          leftPercent: 28.31,
          topPercent: 95.05,
          roleTag: "Outer Orbit · UI & Motion",
          description:
            "Responsive Tailwind CSS styling paired with GPU-only Motion transitions honoring prefers-reduced-motion.",
          relatedProjects: [
            { id: "techtonic-web", title: "TechTonic Club Official Website V2.0" },
            { id: "live-puzzle", title: "MiniGame LivePuzzle (Gesture Puzzle)" },
          ],
        },
        {
          id: "python-icpc",
          name: "Python (ICPC)",
          category: "web-lang",
          ring: "outer",
          iconKey: "python",
          leftPercent: 1.25,
          topPercent: 61.13,
          roleTag: "Outer Orbit · Algorithms",
          description:
            "Python backed by data structures and algorithms training from DUE's Olympiad & ICPC team in Ho Chi Minh City.",
          relatedProjects: [
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
            { id: "live-puzzle", title: "MiniGame LivePuzzle (Gesture Puzzle)" },
          ],
        },
        {
          id: "docker-git",
          name: "Docker, Git & n8n",
          category: "data-ops",
          ring: "outer",
          iconKey: "docker",
          leftPercent: 10.91,
          topPercent: 18.83,
          roleTag: "Outer Orbit · Delivery & Automation",
          description:
            "Git/GitHub workflows, Docker Compose environments (PostgreSQL/Mailpit), n8n Cloud webhooks, and Vercel deployments.",
          relatedProjects: [
            { id: "starlight", title: "Starlight Cinema: Cinema Management & Ticketing" },
            { id: "v5si", title: "V5SI: B2B Lead Discovery & Outreach System" },
          ],
        },
      ],
    },
    capabilities: {
      watermark: "/SERVICE",
      sectionTitle: "Capabilities",
      items: [
        {
          id: "ba",
          title: "BUSINESS ANALYSIS & SYSTEMS",
          description:
            "Interviewing stakeholders, mapping As-Is / To-Be processes, and specifying system requirements and relational schemas before coding.",
          techList: [
            "Stakeholder Interviews",
            "BPMN (As-Is / To-Be)",
            "UML (Use Case, Activity, Class)",
            "SRS / BRD / FRD",
            "Figma Wireframe & Prototype",
          ],
          previewImages: ["/images/cap-ba.png"],
        },
        {
          id: "frontend",
          title: "FRONTEND & WEB INTERFACES",
          description:
            "Building responsive web interfaces from product portals and operations dashboards to browser-based 3D experiences.",
          techList: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "Motion",
            "Three.js / R3F",
          ],
          previewImages: ["/images/cap-frontend.png"],
        },
        {
          id: "backend-db",
          title: "BACKEND & DATABASES",
          description:
            "Designing 1NF–3NF relational schemas, estimating storage growth, and implementing APIs for Web and Desktop applications.",
          techList: [
            "NestJS",
            "PostgreSQL",
            "T-SQL (SQL Server)",
            "C# (WinForms / ASP.NET Core)",
            "Python",
            "Normalization (1NF–3NF)",
            "DB Capacity Estimation",
          ],
          previewImages: ["/images/cap-backend.png"],
        },
        {
          id: "delivery",
          title: "DELIVERY & TECHNICAL LEADERSHIP",
          description:
            "Combining competitive algorithmic problem solving with technical coordination at TechTonic Club, Docker packaging, and Vercel delivery.",
          techList: [
            "Algorithms (Olympiad / ICPC)",
            "Git / GitHub",
            "Docker",
            "Vercel",
            "TechTonic Club Coordination",
          ],
          previewImages: ["/images/cap-delivery.png"],
        },
      ],
    },
    journey: {
      watermark: "/EXPERIENCE",
      sectionTitle: "Education, Teams & Honors",
      summaryStat: "3.70 GPA · 3 DUE Scholarships · Olympiad & ICPC",
      rows: [
        {
          id: "techtonic-club",
          organization: "TechTonic IT Club (DUE)",
          role: "Head of Technical Division",
          period: "2024 – Present",
          detail:
            "Coordinating, designing, and managing club IT projects including TechTonic Website V2.0, Heritage Room 3D, TechShop e-commerce, and MiniGame LivePuzzle.",
          previewImage: "/images/techtonic-web.png",
          previewTag: "TECHTONIC LEAD",
        },
        {
          id: "olympic-icpc",
          organization: "Informatics Olympiad & ICPC Team (DUE)",
          role: "Competitive Programming Team Member",
          period: "Ho Chi Minh City",
          detail:
            "Member of DUE's Vietnam Student Informatics Olympiad and ICPC representative teams competing in Ho Chi Minh City.",
          previewImage: "/images/journey-olympic.png",
          previewTag: "OLYMPIC & ICPC",
        },
        {
          id: "due-mis",
          organization: "University of Economics – DUE · 3.70 GPA & 3 Scholarships",
          role: "Management Information Systems (MIS) · Excellent Student",
          period: "2024 – Present",
          detail:
            "Excellent Student Award for 2024–2025 and 2025–2026; DUE Academic Encouragement Scholarship in Sem 1 Year 1 (2024), Sem 2 Year 1 (2025), and Sem 2 Year 2 (2026).",
          previewImage: "/images/journey-due.png",
          previewTag: "3.70 GPA · DUE MIS",
        },
        {
          id: "certs-contest",
          organization: "STARAWARD · VSTEP B1 · TOEIC 550",
          role: "Competition & English Certifications",
          period: "2024 – 2027",
          detail:
            "STARAWARD participation certificate; VSTEP B1 English certificate (2025–2027) and TOEIC Listening & Reading 550 (2024–2026).",
          previewImage: "/images/journey-certs.png",
          previewTag: "VSTEP B1 · TOEIC 550",
        },
      ],
    },
    contact: {
      availabilityLabel: "Open to Internship / Junior Web Dev & BA Roles",
      heading: "Let's turn business requirements into working software.",
      subtitle:
        "Copy my email, call directly, or download my latest PDF resume. All project repositories are public on GitHub.",
      primaryCta: "Copy Email",
      downloadCvCta: "Download CV (PDF)",
      copiedLabel: "Copied!",
      footerText: "© 2026 Ho Van Truong (VanTruongDUE) · Da Nang, Vietnam.",
      backToTopLabel: "Back to top",
      info: {
        ...SHARED_CONTACT_LINKS,
        location: "Da Nang, Vietnam",
      },
    },
  },
};
