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

export type AboutMetricIconKey = "gpa" | "icpc" | "club" | "projects";

export interface AboutPillarItem {
  id: string;
  index: string;
  tabLabel: string;
  title: string;
  description: string;
  tags: string[];
}

export interface AboutMetricItem {
  id: string;
  iconKey: AboutMetricIconKey;
  value: string;
  label: string;
  sublabel: string;
}

export interface AboutContent {
  watermark: string;
  eyebrow: string;
  sectionTitle: string;
  headline: string;
  paragraphs: [string, string];
  pillarsTitle: string;
  pillars: AboutPillarItem[];
  metrics: AboutMetricItem[];
  educationCard: {
    title: string;
    institution: string;
    major: string;
    scholarshipsLabel: string;
    scholarships: string[];
  };
  credentialsCard: {
    title: string;
    items: { label: string; meta: string }[];
  };
  readinessCard: {
    title: string;
    location: string;
    statusText: string;
    summary: string;
    projectsCta: string;
    cvCta: string;
  };
}

export type ShowcaseTab = "projects" | "certificates" | "awards";

export interface TimelineEntry {
  id: string;
  index: number;
  organization: string;
  period: string;
  role: string;
  category: string;
  detail: string;
}

export interface TimelineContent {
  educationTitle: string;
  experienceTitle: string;
  showMoreLabel: string;
  showLessLabel: string;
  education: TimelineEntry[];
  experience: TimelineEntry[];
}

export interface FolderSummaryItem {
  id: string;
  title: string;
  count: string;
  openLabel: string;
  closeLabel: string;
  ctaLabel: string;
  targetTab: ShowcaseTab;
  previewImages: [string, string, string, string];
}

export interface PortalContent {
  word: string;
  instruction: string;
  ariaGroupLabel: string;
  letterAriaPrefix: string;
}

export interface ShowcaseCredentialItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  summary: string;
  imageUrl: string;
  badge: string;
}

export interface ShowcaseContent {
  sectionTitle: string;
  subtitle: string;
  tabs: {
    projects: string;
    certificates: string;
    awards: string;
  };
  detailsCta: string;
  viewCertLabel: string;
  prevLabel: string;
  nextLabel: string;
  closeModalLabel: string;
  layerLabel: string;
  slideHint: string;
  liveDemoLabel: string;
  sourceCodeLabel: string;
  certificates: ShowcaseCredentialItem[];
  awards: ShowcaseCredentialItem[];
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  rotateDeg: number;
}

export interface GalleryContent {
  eyebrow: string;
  title: string;
  items: GalleryPhotoItem[];
}

export interface GuestbookContent {
  sectionHeading: string;
  contactCardTitle: string;
  contactCardSubtitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  sendMessageLabel: string;
  copyEmailLabel: string;
  findMeTitle: string;
  activityPhotoCaption: string;
  guestbookTitle: string;
  guestbookNamePlaceholder: string;
  guestbookMessagePlaceholder: string;
  uploadPhotoLabel: string;
  uploadHint: string;
  submitCommentLabel: string;
  commentsCountLabel: string;
  emptyCommentsText: string;
  starterCommentAuthor: string;
  starterCommentRole: string;
  starterCommentText: string;
  footerCopyright: string;
  backToTopLabel: string;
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
    identityBadge: string;
    welcomeKicker: string;
    scrollHint: string;
    role: string;
    pitch: string;
    primaryCta: string;
    secondaryCta: string;
    socials: HeroSocialItem[];
  };
  about: AboutContent;
  timeline: TimelineContent;
  folders: FolderSummaryItem[];
  portal: PortalContent;
  showcase: ShowcaseContent;
  gallery: GalleryContent;
  guestbook: GuestbookContent;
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
    layerPrefix: string;
    specPanelTitle: string;
    scrollLayersHint: string;
    techStackLabel: string;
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
    pauseOrbitLabel: string;
    resumeOrbitLabel: string;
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
  commandPalette: {
    placeholder: string;
    emptyText: string;
    shortcutHint: string;
    openLabel: string;
    groups: {
      navigation: string;
      projects: string;
      actions: string;
    };
    actions: {
      toggleTheme: string;
      toggleLang: string;
      copyEmail: string;
      downloadCv: string;
    };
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
        { id: "home", label: "Trang chủ", href: "#home" },
        { id: "about", label: "Giới thiệu", href: "#about" },
        { id: "portfolio", label: "Hồ sơ", href: "#portfolio", count: "06" },
        { id: "ecosystem", label: "Hệ sinh thái", href: "#ecosystem", count: "12" },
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
      portraitUrl: "/images/portrait.webp",
      portraitAlt: "Chân dung Hồ Văn Trường",
      identityBadge: "DUE · MIS · GPA 3.70 · Đà Nẵng, VN",
      welcomeKicker: "CHÀO MỪNG ĐẾN VỚI PORTFOLIO CỦA",
      scrollHint: "Cuộn xuống để khám phá hành trình",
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
    about: {
      watermark: "/GIỚI THIỆU",
      eyebrow: "HỒ SƠ CÁ NHÂN · WEB DEVELOPER × BUSINESS ANALYST",
      sectionTitle: "Giới thiệu bản thân",
      headline:
        "Kết nối tư duy phân tích bài toán nghiệp vụ với năng lực xây dựng phần mềm thực chiến.",
      paragraphs: [
        "Mình là Hồ Văn Trường, sinh viên năm 3 ngành Hệ thống Thông tin Quản lý tại Trường Đại học Kinh tế – ĐH Đà Nẵng (DUE, GPA 3.70). Điểm mạnh của mình nằm ở vai trò cầu nối giữa nghiệp vụ và kỹ thuật: đọc sâu bài toán từ người dùng, chuẩn hóa quy trình BPMN/UML/SRS và biến đặc tả đó thành sản phẩm Web hoàn chỉnh.",
        "Bên cạnh các đồ án hệ thống thực tế, mình rèn tư duy giải thuật qua đội tuyển Olympic Tin học Sinh viên Việt Nam & ICPC của DUE, đồng thời đảm nhiệm vai trò Trưởng Ban Chuyên Môn CLB TechTonic để điều phối các sản phẩm Web, 3D và cộng đồng.",
      ],
      pillarsTitle: "3 trụ cột tạo nên cách làm việc",
      pillars: [
        {
          id: "ba",
          index: "01",
          tabLabel: "Phân tích BA",
          title: "Đọc hiểu nghiệp vụ & Đặc tả hệ thống",
          description:
            "Khảo sát phỏng vấn khách hàng, vẽ quy trình BPMN As-Is / To-Be, đặc tả Use Case, viết tài liệu SRS / Figma Prototype và thiết kế CSDL chuẩn hóa 3NF kèm định lượng dữ liệu.",
          tags: ["BPMN 2.0", "UML", "SRS / FSD", "3NF Database", "Figma"],
        },
        {
          id: "web",
          index: "02",
          tabLabel: "Kỹ thuật Web",
          title: "Xây dựng ứng dụng Full-stack gọn sạch & mượt",
          description:
            "Phát triển từ giao diện tương tác bằng React, Next.js, TypeScript và Tailwind CSS tới hệ thống Backend API với NestJS, C# / ASP.NET Core, PostgreSQL, SQL Server và Docker.",
          tags: ["React 19", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "C# / .NET"],
        },
        {
          id: "algo",
          index: "03",
          tabLabel: "Thuật toán & Dẫn dắt",
          title: "Giải thuật nền tảng & Điều phối kỹ thuật",
          description:
            "Rèn luyện cấu trúc dữ liệu và giải thuật tại đội tuyển Olympic Tin học Sinh viên & ICPC DUE, kết hợp dẫn dắt chuyên môn các dự án Web và 3D tại CLB TechTonic.",
          tags: ["Olympic Tin học", "ICPC DUE", "TechTonic Lead", "Git / CI"],
        },
      ],
      metrics: [
        {
          id: "gpa",
          iconKey: "gpa",
          value: "3.70",
          label: "GPA · DUE MIS",
          sublabel: "2 năm liền Sinh viên Xuất Sắc (2024–2026)",
        },
        {
          id: "icpc",
          iconKey: "icpc",
          value: "Olympic & ICPC",
          label: "Đội tuyển Tin học DUE",
          sublabel: "Thi đấu sinh viên toàn quốc tại TP.HCM",
        },
        {
          id: "club",
          iconKey: "club",
          value: "TechTonic",
          label: "Trưởng Ban Chuyên Môn",
          sublabel: "Điều phối dự án Web, 3D & MiniGame",
        },
        {
          id: "projects",
          iconKey: "projects",
          value: "5+ Live",
          label: "Sản phẩm triển khai thật",
          sublabel: "Đầy đủ hồ sơ BA đến ứng dụng chạy thực tế",
        },
      ],
      educationCard: {
        title: "Học vấn & Học bổng",
        institution: "Trường Đại học Kinh tế – ĐH Đà Nẵng (DUE)",
        major:
          "Ngành Hệ thống Thông tin Quản lý (2024 – Hiện tại) · Chuyên ngành Quản trị HTTT",
        scholarshipsLabel: "Học bổng Khuyến khích Học tập",
        scholarships: ["HK1 năm 1 (2024)", "HK2 năm 1 (2025)", "HK2 năm 2 (2026)"],
      },
      credentialsCard: {
        title: "Chứng chỉ & Thành tích",
        items: [
          { label: "VSTEP B1", meta: "2025 – 2027" },
          { label: "TOEIC 2 kỹ năng: 550", meta: "2024 – 2026" },
          { label: "STARAWARD", meta: "Chứng nhận tham gia cuộc thi" },
        ],
      },
      readinessCard: {
        title: "Mục tiêu",
        location: "Đà Nẵng, Việt Nam",
        statusText: "Sẵn sàng cho kỳ thực tập & dự án",
        summary:
          "Tìm kiếm cơ hội Intern / Fresher Web Developer hoặc Business Analyst nơi mình có thể đóng góp ngay từ khâu phân tích đến lập trình.",
        projectsCta: "Xem 6 lớp Dự án",
        cvCta: "Tải CV PDF",
      },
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
      layerPrefix: "Lớp",
      specPanelTitle: "Thông tin chuyên môn",
      scrollLayersHint: "Cuộn xuống để đi qua từng lớp dự án",
      techStackLabel: "Công nghệ & Công cụ",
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
          imageUrl: "/images/v5si.webp",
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
          imageUrl: "/images/starlight.webp",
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
          imageUrl: "/images/heritage-room.webp",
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
          imageUrl: "/images/techtonic-web.webp",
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
          imageUrl: "/images/tasoha.webp",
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
          imageUrl: "/images/live-puzzle.webp",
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
      pauseOrbitLabel: "Tạm dừng quỹ đạo",
      resumeOrbitLabel: "Tiếp tục quỹ đạo",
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
          previewImage: "/images/techtonic-web.webp",
          previewTag: "TECHTONIC LEAD",
        },
        {
          id: "olympic-icpc",
          organization: "Đội tuyển Olympic Tin học & ICPC (DUE)",
          role: "Thành viên Đội tuyển Học thuật",
          period: "Thi đấu TP. Hồ Chí Minh",
          detail:
            "Thành viên đội tuyển Olympic Tin học Sinh viên Việt Nam của DUE và đội tuyển ICPC thi đấu tại TP. Hồ Chí Minh.",
          previewImage: "/images/journey-olympic.webp",
          previewTag: "OLYMPIC & ICPC",
        },
        {
          id: "due-mis",
          organization: "ĐH Kinh tế – ĐH Đà Nẵng (DUE) · GPA 3.70 & 3 Học bổng",
          role: "Ngành Hệ thống Thông tin Quản lý (MIS) · SV Xuất Sắc",
          period: "2024 – Hiện tại",
          detail:
            "Danh hiệu Sinh viên Xuất Sắc 2 năm (2024–2025, 2025–2026) và Học bổng Khuyến khích Học tập DUE các kỳ HK1 năm 1 (2024), HK2 năm 1 (2025), HK2 năm 2 (2026).",
          previewImage: "/images/journey-due.webp",
          previewTag: "GPA 3.70 · DUE MIS",
        },
        {
          id: "certs-contest",
          organization: "Chứng nhận STARAWARD · VSTEP B1 · TOEIC 550",
          role: "Cuộc thi & Chứng chỉ Ngoại ngữ",
          period: "2024 – 2027",
          detail:
            "Chứng nhận tham gia cuộc thi STARAWARD; chứng chỉ Tiếng Anh VSTEP B1 (2025–2027) và TOEIC 2 kỹ năng 550 (2024–2026).",
          previewImage: "/images/journey-certs.webp",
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
    commandPalette: {
      placeholder: "Tìm dự án, mục nội dung hoặc thao tác nhanh...",
      emptyText: "Không tìm thấy kết quả phù hợp.",
      shortcutHint: "Ctrl / ⌘ K",
      openLabel: "Mở bảng lệnh nhanh",
      groups: {
        navigation: "Điều hướng",
        projects: "Dự án tiêu biểu",
        actions: "Thao tác nhanh",
      },
      actions: {
        toggleTheme: "Đổi giao diện Sáng / Tối",
        toggleLang: "Chuyển ngôn ngữ VI / EN",
        copyEmail: "Sao chép Email (vantruongdkrqt@gmail.com)",
        downloadCv: "Tải CV PDF (HoVanTruong-CV.pdf)",
      },
    },
    timeline: {
      educationTitle: "Học vấn & Thành tích",
      experienceTitle: "Kinh nghiệm & Dự án",
      showMoreLabel: "Xem thêm cột mốc",
      showLessLabel: "Thu gọn bớt",
      education: [
        {
          id: "edu-due-mis",
          index: 1,
          organization: "Trường ĐH Kinh tế – ĐH Đà Nẵng (DUE)",
          period: "2024 – Hiện tại",
          role: "Ngành Hệ thống Thông tin Quản lý (MIS) · GPA 3.70",
          category: "Cử nhân",
          detail:
            "Chuyên ngành Quản trị Hệ thống Thông tin; đạt danh hiệu Sinh viên Xuất Sắc 2 năm học liên tiếp (2024–2025, 2025–2026) và Học bổng Khuyến khích Học tập các kỳ HK1 năm 1 (2024), HK2 năm 1 (2025), HK2 năm 2 (2026).",
        },
        {
          id: "edu-certs-langs",
          index: 2,
          organization: "Chứng chỉ Ngoại ngữ & Cuộc thi",
          period: "2024 – 2027",
          role: "VSTEP B1 · TOEIC 550 · STARAWARD",
          category: "Chứng chỉ",
          detail:
            "Sở hữu chứng chỉ tiếng Anh VSTEP B1 (2025–2027), TOEIC 2 kỹ năng 550 (2024–2026) và Chứng nhận tham gia cuộc thi học thuật STARAWARD.",
        },
      ],
      experience: [
        {
          id: "exp-techtonic",
          index: 1,
          organization: "CLB Công nghệ TechTonic (DUE)",
          period: "2024 – Hiện nay",
          role: "Trưởng Ban Chuyên Môn",
          category: "Dẫn dắt CLB",
          detail:
            "Điều phối, tham gia thiết kế và quản lý các dự án CNTT của CLB gồm Website TechTonic V2.0, Phòng Truyền Thống 3D, sàn TMĐT TechShop và MiniGame LivePuzzle.",
        },
        {
          id: "exp-olympic",
          index: 2,
          organization: "Đội tuyển Olympic Tin học & ICPC (DUE)",
          period: "TP. Hồ Chí Minh",
          role: "Thành viên Đội tuyển Học thuật",
          category: "Học thuật",
          detail:
            "Đại diện Trường Đại học Kinh tế – ĐH Đà Nẵng rèn luyện cấu trúc dữ liệu, giải thuật và tham dự Olympic Tin học Sinh viên Việt Nam & ICPC tại TP. Hồ Chí Minh.",
        },
        {
          id: "exp-v5si",
          index: 3,
          organization: "V5SI B2B Lead Discovery (MIS3007)",
          period: "Đồ án Chuyên ngành",
          role: "Business Analyst & Full-stack Developer",
          category: "Web & BA",
          detail:
            "Khảo sát quy trình công ty V5 qua 2 vòng phỏng vấn, dựng BPMN As-Is/To-Be, đặc tả 12 Use Cases, chuẩn hóa 3NF (36 -> 27 bảng PostgreSQL) và xây dựng hệ thống React + NestJS chạy thực tế.",
        },
        {
          id: "exp-starlight",
          index: 4,
          organization: "Starlight Cinema Platform (QLQTKD)",
          period: "Dự án Hệ thống",
          role: "Business Analyst & Developer",
          category: "Full-stack",
          detail:
            "Thiết kế đặc tả đa vai trò (Khách hàng, Nhân viên, Quản lý), kiến trúc Next.js 16 + NestJS 11 + PostgreSQL 17 giữ ghế 300s theo thời gian thực và tự động hóa email qua n8n Cloud.",
        },
        {
          id: "exp-tasoha",
          index: 5,
          organization: "TASOHA Coffee System (QTCSDL_R5)",
          period: "Đồ án CSDL",
          role: "Thiết kế CSDL & Lập trình C#",
          category: "Database & App",
          detail:
            "Phát triển mô hình kép kết nối ứng dụng POS WinForms tại quầy với Web Dashboard ASP.NET Core trên nền CSDL SQL Server T-SQL đồng bộ.",
        },
      ],
    },
    folders: [
      {
        id: "folder-projects",
        title: "Dự án",
        count: "06",
        openLabel: "Mở xem trước",
        closeLabel: "Đóng thư mục",
        ctaLabel: "Xem tất cả Dự án",
        targetTab: "projects",
        previewImages: [
          "/images/v5si.webp",
          "/images/starlight.webp",
          "/images/heritage-room.webp",
          "/images/tasoha.webp",
        ],
      },
      {
        id: "folder-certificates",
        title: "Chứng chỉ",
        count: "03",
        openLabel: "Mở xem trước",
        closeLabel: "Đóng thư mục",
        ctaLabel: "Xem Chứng chỉ",
        targetTab: "certificates",
        previewImages: [
          "/images/cert-vstep-b1.jpg",
          "/images/cert-toeic-550.jpg",
          "/images/cert-staraward.jpg",
          "/images/award-svxs-2526.jpg",
        ],
      },
      {
        id: "folder-awards",
        title: "Thành tích",
        count: "05",
        openLabel: "Mở xem trước",
        closeLabel: "Đóng thư mục",
        ctaLabel: "Xem Thành tích",
        targetTab: "awards",
        previewImages: [
          "/images/award-svxs-2526.jpg",
          "/images/award-svxs-2425.jpg",
          "/images/award-scholarships.jpg",
          "/images/journey-olympic.webp",
        ],
      },
    ],
    portal: {
      word: "PORTFOLIO",
      instruction: "Chọn một chữ cái và cuộn xuống để mở Hồ sơ",
      ariaGroupLabel: "Chọn chữ cái trong chữ PORTFOLIO để đi vào",
      letterAriaPrefix: "Chọn chữ",
    },
    showcase: {
      sectionTitle: "Hồ sơ & Sản phẩm",
      subtitle:
        "Khám phá các dự án phân tích – lập trình thực tế, chứng chỉ ngoại ngữ và thành tích nổi bật tại DUE.",
      tabs: {
        projects: "Dự án (06)",
        certificates: "Chứng chỉ (03)",
        awards: "Thành tích (05)",
      },
      detailsCta: "Chi tiết",
      viewCertLabel: "Xem chi tiết",
      prevLabel: "Thẻ trước",
      nextLabel: "Thẻ tiếp theo",
      closeModalLabel: "Đóng cửa sổ xem chi tiết",
      layerLabel: "Lớp",
      slideHint: "Cuộn chuột để lướt qua từng lớp dự án",
      liveDemoLabel: "Xem trực tuyến",
      sourceCodeLabel: "Mã nguồn",
      certificates: [
        {
          id: "cert-vstep",
          title: "Chứng chỉ Tiếng Anh VSTEP B1",
          issuer: "Khung Năng lực Ngoại ngữ 6 bậc (Việt Nam)",
          period: "2025 – 2027",
          summary:
            "Đạt chuẩn năng lực sử dụng tiếng Anh bậc 3/6 (B1) phục vụ đọc hiểu tài liệu kỹ thuật, viết đặc tả SRS và giao tiếp dự án.",
          imageUrl: "/images/cert-vstep-b1.jpg",
          badge: "NGOẠI NGỮ · B1",
        },
        {
          id: "cert-toeic",
          title: "Chứng chỉ TOEIC 2 kỹ năng: 550",
          issuer: "IIG Vietnam · Listening & Reading",
          period: "2024 – 2026",
          summary:
            "Chứng nhận điểm TOEIC 550 hỗ trợ tra cứu tài liệu chuyên ngành Hệ thống Thông tin và kỹ thuật phần mềm quốc tế.",
          imageUrl: "/images/cert-toeic-550.jpg",
          badge: "TOEIC · 550",
        },
        {
          id: "cert-staraward",
          title: "Chứng nhận Cuộc thi STARAWARD",
          issuer: "STARAWARD Academic Competition",
          period: "Hoạt động Sinh viên",
          summary:
            "Chứng nhận tham gia cuộc thi STARAWARD, rèn luyện kỹ năng thuyết trình, tư duy phản biện và xử lý tình huống thực tế.",
          imageUrl: "/images/cert-staraward.jpg",
          badge: "STARAWARD",
        },
      ],
      awards: [
        {
          id: "award-svxs-2526",
          title: "Danh hiệu Sinh viên Xuất Sắc 2025 – 2026",
          issuer: "Trường ĐH Kinh tế – ĐH Đà Nẵng (DUE)",
          period: "Năm học 2025 – 2026",
          summary:
            "Đạt thành tích học tập GPA 3.70 cùng đóng góp nổi bật trong hoạt động nghiên cứu và phong trào chuyên môn CLB.",
          imageUrl: "/images/award-svxs-2526.jpg",
          badge: "SV XUẤT SẮC",
        },
        {
          id: "award-svxs-2425",
          title: "Danh hiệu Sinh viên Xuất Sắc 2024 – 2025",
          issuer: "Trường ĐH Kinh tế – ĐH Đà Nẵng (DUE)",
          period: "Năm học 2024 – 2025",
          summary:
            "Ghi nhận kết quả rèn luyện và điểm học tập xuất sắc ngay từ năm học đầu tiên ngành Hệ thống Thông tin Quản lý.",
          imageUrl: "/images/award-svxs-2425.jpg",
          badge: "SV XUẤT SẮC",
        },
        {
          id: "award-scholarships",
          title: "3 kỳ Học bổng Khuyến khích Học tập DUE",
          issuer: "Trường ĐH Kinh tế – ĐH Đà Nẵng",
          period: "HK1 Y1 · HK2 Y1 · HK2 Y2",
          summary:
            "Liên tiếp nhận Học bổng Khuyến khích Học tập các học kỳ HK1 năm 1 (2024), HK2 năm 1 (2025) và HK2 năm 2 (2026).",
          imageUrl: "/images/award-scholarships.jpg",
          badge: "3× HỌC BỔNG",
        },
        {
          id: "award-olympic-icpc",
          title: "Đội tuyển Olympic Tin học & ICPC DUE",
          issuer: "Thi đấu Sinh viên toàn quốc tại TP. Hồ Chí Minh",
          period: "Đội tuyển Học thuật",
          summary:
            "Thành viên đội tuyển Olympic Tin học Sinh viên Việt Nam và đội ICPC đại diện DUE tham gia tranh tài tại TP.HCM.",
          imageUrl: "/images/journey-olympic.webp",
          badge: "OLYMPIC & ICPC",
        },
        {
          id: "award-techtonic-lead",
          title: "Trưởng Ban Chuyên Môn CLB TechTonic",
          issuer: "CLB Công nghệ Thông tin TechTonic (DUE)",
          period: "2024 – Hiện nay",
          summary:
            "Điều phối kỹ thuật, dẫn dắt triển khai các sản phẩm Web V2.0, Phòng Truyền Thống 3D và trò chơi tương tác cho CLB.",
          imageUrl: "/images/techtonic-web.webp",
          badge: "TECHTONIC LEAD",
        },
      ],
    },
    gallery: {
      eyebrow: "NHẬT KÝ DỰ ÁN & HOẠT ĐỘNG",
      title: "Những dấu ấn thực tế tại DUE & TechTonic",
      items: [
        {
          id: "gal-techtonic",
          src: "/images/techtonic-web.webp",
          alt: "Website chính thức CLB TechTonic V2.0",
          caption: "CLB TechTonic V2.0 · Trưởng Ban Chuyên Môn",
          rotateDeg: -5,
        },
        {
          id: "gal-olympic",
          src: "/images/journey-olympic.webp",
          alt: "Đội tuyển Olympic Tin học & ICPC DUE",
          caption: "Olympic Tin học & ICPC tại TP.HCM",
          rotateDeg: 4,
        },
        {
          id: "gal-v5si",
          src: "/images/v5si.webp",
          alt: "Hệ thống V5SI B2B Lead Discovery",
          caption: "V5SI B2B · Hồ sơ BA & Full-stack",
          rotateDeg: -3,
        },
        {
          id: "gal-heritage",
          src: "/images/heritage-room.webp",
          alt: "Phòng Truyền Thống 3D TechTonic",
          caption: "Phòng Truyền Thống 3D (Three.js + Rapier)",
          rotateDeg: 5,
        },
        {
          id: "gal-due",
          src: "/images/journey-due.webp",
          alt: "Thành tích học tập DUE MIS",
          caption: "DUE MIS · GPA 3.70 & 3× Học bổng",
          rotateDeg: -4,
        },
      ],
    },
    guestbook: {
      sectionHeading: "Liên hệ & Sổ lưu bút",
      contactCardTitle: "Gửi tin nhắn trực tiếp",
      contactCardSubtitle:
        "Trao đổi về cơ hội Thực tập / Junior Web Developer, Business Analyst hoặc hợp tác dự án.",
      namePlaceholder: "Tên của bạn",
      emailPlaceholder: "Email của bạn",
      messagePlaceholder: "Nội dung tin nhắn...",
      sendMessageLabel: "Gửi tin nhắn",
      copyEmailLabel: "Sao chép Email trực tiếp",
      findMeTitle: "Kết nối với mình",
      activityPhotoCaption: "Triển khai dự án & sinh hoạt chuyên môn tại CLB TechTonic (DUE)",
      guestbookTitle: "Viết lưu bút",
      guestbookNamePlaceholder: "Tên của bạn",
      guestbookMessagePlaceholder: "Để lại lời nhắn hoặc nhận xét về portfolio...",
      uploadPhotoLabel: "Chọn ảnh đại diện (tùy chọn)",
      uploadHint: "PNG/JPG tối đa 2MB",
      submitCommentLabel: "Đăng lời nhắn",
      commentsCountLabel: "Lời nhắn",
      emptyCommentsText: "Chưa có lời nhắn nào thêm — hãy là người đầu tiên chia sẻ cảm nhận!",
      starterCommentAuthor: "Hồ Văn Trường",
      starterCommentRole: "Chủ sở hữu · DUE MIS",
      starterCommentText:
        "Cảm ơn bạn đã ghé thăm hành trình từ phân tích nghiệp vụ (BA) đến lập trình sản phẩm Web của mình. Rất vui được kết nối và trao đổi cơ hội mới!",
      footerCopyright: "© 2026 Hồ Văn Trường (VanTruongDUE). All Rights Reserved.",
      backToTopLabel: "Lên đầu trang",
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
        { id: "home", label: "Home", href: "#home" },
        { id: "about", label: "About", href: "#about" },
        { id: "portfolio", label: "Portfolio", href: "#portfolio", count: "06" },
        { id: "ecosystem", label: "Ecosystem", href: "#ecosystem", count: "12" },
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
      portraitUrl: "/images/portrait.webp",
      portraitAlt: "Portrait of Ho Van Truong",
      identityBadge: "DUE · MIS · GPA 3.70 · Da Nang, VN",
      welcomeKicker: "WELCOME TO THE PORTFOLIO OF",
      scrollHint: "Scroll down to explore the journey",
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
    about: {
      watermark: "/ABOUT",
      eyebrow: "PERSONAL DOSSIER · WEB DEVELOPER × BUSINESS ANALYST",
      sectionTitle: "About Me",
      headline:
        "Connecting business problem analysis with hands-on software engineering to ship complete web systems.",
      paragraphs: [
        "I am Ho Van Truong, a junior Management Information Systems (MIS) student at the University of Economics – The University of Danang (DUE, GPA 3.70). My core edge is translating user workflows into BPMN, UML, and SRS specifications—and building the production web software behind them.",
        "Outside academic and client systems, I sharpen algorithmic thinking with DUE's Vietnam Student Informatics Olympiad & ICPC team while leading technical initiatives as Head of Technical at TechTonic IT Club across web, 3D, and interactive builds.",
      ],
      pillarsTitle: "3 core working pillars",
      pillars: [
        {
          id: "ba",
          index: "01",
          tabLabel: "BA & Systems",
          title: "Business Analysis & Structured Specification",
          description:
            "Stakeholder interviews, As-Is / To-Be BPMN workflows, Use Case specifications, numbered SRS / Figma prototypes, and 3NF relational schema design with capacity sizing.",
          tags: ["BPMN 2.0", "UML", "SRS / FSD", "3NF Database", "Figma"],
        },
        {
          id: "web",
          index: "02",
          tabLabel: "Web Engineering",
          title: "Clean Full-Stack Architecture & Motion",
          description:
            "Building responsive frontend interfaces with React, Next.js, TypeScript, and Tailwind CSS backed by NestJS, C# / ASP.NET Core, PostgreSQL, SQL Server, and Docker.",
          tags: ["React 19", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "C# / .NET"],
        },
        {
          id: "algo",
          index: "03",
          tabLabel: "Algorithms & Lead",
          title: "Competitive CS & Technical Leadership",
          description:
            "Training data structures and algorithms with DUE's Olympiad & ICPC team while coordinating club web, 3D museum, and mini-game projects at TechTonic.",
          tags: ["Informatics Olympiad", "ICPC DUE", "TechTonic Lead", "Git / CI"],
        },
      ],
      metrics: [
        {
          id: "gpa",
          iconKey: "gpa",
          value: "3.70",
          label: "GPA · DUE MIS",
          sublabel: "2x Excellent Student Honor (2024–2026)",
        },
        {
          id: "icpc",
          iconKey: "icpc",
          value: "Olympic & ICPC",
          label: "DUE Informatics Team",
          sublabel: "National student contest finalist in HCMC",
        },
        {
          id: "club",
          iconKey: "club",
          value: "TechTonic",
          label: "Head of Technical",
          sublabel: "Leading Web, 3D Archive & MiniGame builds",
        },
        {
          id: "projects",
          iconKey: "projects",
          value: "5+ Live",
          label: "Shipped Products",
          sublabel: "Full lifecycle from BA specs to deployed web",
        },
      ],
      educationCard: {
        title: "Education & Scholarships",
        institution: "University of Economics – The University of Danang (DUE)",
        major:
          "B.S. Management Information Systems (2024 – Present) · IS Management",
        scholarshipsLabel: "Merit Academic Scholarships",
        scholarships: ["Sem 1 · Y1 (2024)", "Sem 2 · Y1 (2025)", "Sem 2 · Y2 (2026)"],
      },
      credentialsCard: {
        title: "Credentials & Languages",
        items: [
          { label: "VSTEP B1", meta: "2025 – 2027" },
          { label: "TOEIC (2 Skills): 550", meta: "2024 – 2026" },
          { label: "STARAWARD", meta: "Competition Certificate" },
        ],
      },
      readinessCard: {
        title: "Status",
        location: "Da Nang, Vietnam",
        statusText: "Open for internships & engineering roles",
        summary:
          "Seeking Web Developer or Business Analyst Intern / Fresher opportunities to bridge product discovery, system architecture, and full-stack delivery.",
        projectsCta: "Explore 6 Project Layers",
        cvCta: "Download CV PDF",
      },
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
      layerPrefix: "Layer",
      specPanelTitle: "Technical & Domain Specs",
      scrollLayersHint: "Scroll down to step through each project layer",
      techStackLabel: "Tech Stack & Tools",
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
          imageUrl: "/images/v5si.webp",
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
          imageUrl: "/images/starlight.webp",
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
          imageUrl: "/images/heritage-room.webp",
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
          imageUrl: "/images/techtonic-web.webp",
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
          imageUrl: "/images/tasoha.webp",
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
          imageUrl: "/images/live-puzzle.webp",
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
      pauseOrbitLabel: "Pause orbit",
      resumeOrbitLabel: "Resume orbit",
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
          previewImage: "/images/techtonic-web.webp",
          previewTag: "TECHTONIC LEAD",
        },
        {
          id: "olympic-icpc",
          organization: "Informatics Olympiad & ICPC Team (DUE)",
          role: "Competitive Programming Team Member",
          period: "Ho Chi Minh City",
          detail:
            "Member of DUE's Vietnam Student Informatics Olympiad and ICPC representative teams competing in Ho Chi Minh City.",
          previewImage: "/images/journey-olympic.webp",
          previewTag: "OLYMPIC & ICPC",
        },
        {
          id: "due-mis",
          organization: "University of Economics – DUE · 3.70 GPA & 3 Scholarships",
          role: "Management Information Systems (MIS) · Excellent Student",
          period: "2024 – Present",
          detail:
            "Excellent Student Award for 2024–2025 and 2025–2026; DUE Academic Encouragement Scholarship in Sem 1 Year 1 (2024), Sem 2 Year 1 (2025), and Sem 2 Year 2 (2026).",
          previewImage: "/images/journey-due.webp",
          previewTag: "3.70 GPA · DUE MIS",
        },
        {
          id: "certs-contest",
          organization: "STARAWARD · VSTEP B1 · TOEIC 550",
          role: "Competition & English Certifications",
          period: "2024 – 2027",
          detail:
            "STARAWARD participation certificate; VSTEP B1 English certificate (2025–2027) and TOEIC Listening & Reading 550 (2024–2026).",
          previewImage: "/images/journey-certs.webp",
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
    commandPalette: {
      placeholder: "Search projects, sections, or quick actions...",
      emptyText: "No matching results found.",
      shortcutHint: "Ctrl / ⌘ K",
      openLabel: "Open command palette",
      groups: {
        navigation: "Navigation",
        projects: "Selected Projects",
        actions: "Quick Actions",
      },
      actions: {
        toggleTheme: "Toggle Light / Dark Theme",
        toggleLang: "Switch Language VI / EN",
        copyEmail: "Copy Email (vantruongdkrqt@gmail.com)",
        downloadCv: "Download CV PDF (HoVanTruong-CV.pdf)",
      },
    },
    timeline: {
      educationTitle: "Education & Honors",
      experienceTitle: "Experience & Projects",
      showMoreLabel: "Show more milestones",
      showLessLabel: "Show fewer",
      education: [
        {
          id: "edu-due-mis",
          index: 1,
          organization: "University of Economics – DUE",
          period: "2024 – Present",
          role: "Management Information Systems (MIS) · GPA 3.70",
          category: "Undergraduate",
          detail:
            "Majoring in Information Systems Management; 2x Excellent Student Award (2024–2025, 2025–2026) and DUE Academic Encouragement Scholarship in Sem 1 Year 1 (2024), Sem 2 Year 1 (2025), and Sem 2 Year 2 (2026).",
        },
        {
          id: "edu-certs-langs",
          index: 2,
          organization: "Language & Competition Credentials",
          period: "2024 – 2027",
          role: "VSTEP B1 · TOEIC 550 · STARAWARD",
          category: "Certified",
          detail:
            "VSTEP B1 English certificate (2025–2027), TOEIC Listening & Reading 550 (2024–2026), and STARAWARD academic competition certificate.",
        },
      ],
      experience: [
        {
          id: "exp-techtonic",
          index: 1,
          organization: "TechTonic IT Club (DUE)",
          period: "2024 – Present",
          role: "Head of Technical Division",
          category: "Leadership",
          detail:
            "Coordinating, architecting, and managing club software builds including TechTonic Website V2.0, Heritage Room 3D, TechShop e-commerce, and MiniGame LivePuzzle.",
        },
        {
          id: "exp-olympic",
          index: 2,
          organization: "Informatics Olympiad & ICPC Team (DUE)",
          period: "Ho Chi Minh City",
          role: "Competitive Programming Team Member",
          category: "Algorithms",
          detail:
            "Representing the University of Economics – DUE in algorithms and data structures at Vietnam Student Informatics Olympiad and ICPC in Ho Chi Minh City.",
        },
        {
          id: "exp-v5si",
          index: 3,
          organization: "V5SI B2B Lead Discovery (MIS3007)",
          period: "Systems Project",
          role: "Business Analyst & Full-stack Developer",
          category: "Web & BA",
          detail:
            "Conducted two client interview rounds, modeled As-Is/To-Be BPMN workflows, authored 12 Use Cases, normalized 3NF schema (36 -> 27 PostgreSQL tables), and shipped React + NestJS.",
        },
        {
          id: "exp-starlight",
          index: 4,
          organization: "Starlight Cinema Platform (QLQTKD)",
          period: "Full-stack Build",
          role: "Business Analyst & Developer",
          category: "Full-stack",
          detail:
            "Standardized RBAC ticketing specifications and built a Next.js 16 + NestJS 11 + PostgreSQL 17 platform with 300s real-time seat locks and n8n Cloud email automation.",
        },
        {
          id: "exp-tasoha",
          index: 5,
          organization: "TASOHA Coffee System (QTCSDL_R5)",
          period: "Database Project",
          role: "Database Designer & C# Developer",
          category: "Database & App",
          detail:
            "Engineered a dual-client solution pairing a WinForms POS counter app with an ASP.NET Core revenue portal on a shared normalized SQL Server T-SQL schema.",
        },
      ],
    },
    folders: [
      {
        id: "folder-projects",
        title: "Projects",
        count: "06",
        openLabel: "Open previews",
        closeLabel: "Close folder",
        ctaLabel: "Open All Projects",
        targetTab: "projects",
        previewImages: [
          "/images/v5si.webp",
          "/images/starlight.webp",
          "/images/heritage-room.webp",
          "/images/tasoha.webp",
        ],
      },
      {
        id: "folder-certificates",
        title: "Certificates",
        count: "03",
        openLabel: "Open previews",
        closeLabel: "Close folder",
        ctaLabel: "View Certificates",
        targetTab: "certificates",
        previewImages: [
          "/images/cert-vstep-b1.jpg",
          "/images/cert-toeic-550.jpg",
          "/images/cert-staraward.jpg",
          "/images/award-svxs-2526.jpg",
        ],
      },
      {
        id: "folder-awards",
        title: "Awards",
        count: "05",
        openLabel: "Open previews",
        closeLabel: "Close folder",
        ctaLabel: "View Awards",
        targetTab: "awards",
        previewImages: [
          "/images/award-svxs-2526.jpg",
          "/images/award-svxs-2425.jpg",
          "/images/award-scholarships.jpg",
          "/images/journey-olympic.webp",
        ],
      },
    ],
    portal: {
      word: "PORTFOLIO",
      instruction: "Select any letter and scroll down to enter",
      ariaGroupLabel: "Choose a letter in PORTFOLIO to zoom through",
      letterAriaPrefix: "Select letter",
    },
    showcase: {
      sectionTitle: "Portfolio",
      subtitle:
        "Browse shipped web applications & BA case studies, verified language certifications, and academic honors at DUE.",
      tabs: {
        projects: "Projects (06)",
        certificates: "Certificates (03)",
        awards: "Awards (05)",
      },
      detailsCta: "Details",
      viewCertLabel: "View Credential",
      prevLabel: "Previous card",
      nextLabel: "Next card",
      closeModalLabel: "Close preview modal",
      layerLabel: "Layer",
      slideHint: "Scroll to glide through each layer",
      liveDemoLabel: "Live Demo",
      sourceCodeLabel: "Source Code",
      certificates: [
        {
          id: "cert-vstep",
          title: "VSTEP B1 English Certificate",
          issuer: "Vietnamese Standardized Test of English Proficiency",
          period: "2025 – 2027",
          summary:
            "Verified B1 English proficiency supporting technical documentation reading, SRS specification writing, and cross-team collaboration.",
          imageUrl: "/images/cert-vstep-b1.jpg",
          badge: "ENGLISH · B1",
        },
        {
          id: "cert-toeic",
          title: "TOEIC 2-Skill Score: 550",
          issuer: "IIG Vietnam · Listening & Reading",
          period: "2024 – 2026",
          summary:
            "Certified TOEIC 550 score supporting international software engineering specs and Information Systems research.",
          imageUrl: "/images/cert-toeic-550.jpg",
          badge: "TOEIC · 550",
        },
        {
          id: "cert-staraward",
          title: "STARAWARD Competition Certificate",
          issuer: "STARAWARD Academic Competition",
          period: "Student Contest",
          summary:
            "Official participation certificate recognizing presentation, analytical thinking, and practical problem-solving skills.",
          imageUrl: "/images/cert-staraward.jpg",
          badge: "STARAWARD",
        },
      ],
      awards: [
        {
          id: "award-svxs-2526",
          title: "Excellent Student Award 2025 – 2026",
          issuer: "University of Economics – DUE",
          period: "2025 – 2026 Academic Year",
          summary:
            "Awarded for 3.70 GPA academic performance alongside active technical leadership across club software initiatives.",
          imageUrl: "/images/award-svxs-2526.jpg",
          badge: "EXCELLENT STUDENT",
        },
        {
          id: "award-svxs-2425",
          title: "Excellent Student Award 2024 – 2025",
          issuer: "University of Economics – DUE",
          period: "2024 – 2025 Academic Year",
          summary:
            "Recognized for outstanding academic discipline and achievement from freshman year in MIS.",
          imageUrl: "/images/award-svxs-2425.jpg",
          badge: "EXCELLENT STUDENT",
        },
        {
          id: "award-scholarships",
          title: "3× DUE Academic Encouragement Scholarships",
          issuer: "University of Economics – DUE",
          period: "Sem 1 Y1 · Sem 2 Y1 · Sem 2 Y2",
          summary:
            "Three-time recipient of DUE merit scholarships covering Sem 1 Year 1 (2024), Sem 2 Year 1 (2025), and Sem 2 Year 2 (2026).",
          imageUrl: "/images/award-scholarships.jpg",
          badge: "3× SCHOLARSHIPS",
        },
        {
          id: "award-olympic-icpc",
          title: "DUE Informatics Olympiad & ICPC Team",
          issuer: "National Student Contests in Ho Chi Minh City",
          period: "Competitive Team",
          summary:
            "Representative member of DUE's Vietnam Student Informatics Olympiad and ICPC algorithmic programming teams in HCMC.",
          imageUrl: "/images/journey-olympic.webp",
          badge: "OLYMPIC & ICPC",
        },
        {
          id: "award-techtonic-lead",
          title: "Head of Technical Division — TechTonic Club",
          issuer: "TechTonic IT Club (DUE)",
          period: "2024 – Present",
          summary:
            "Technical lead coordinating architecture and launches for TechTonic Website V2.0, Heritage Room 3D, and interactive web projects.",
          imageUrl: "/images/techtonic-web.webp",
          badge: "TECHTONIC LEAD",
        },
      ],
    },
    gallery: {
      eyebrow: "PROJECT & ACTIVITY JOURNAL",
      title: "Snapshots from DUE & TechTonic Builds",
      items: [
        {
          id: "gal-techtonic",
          src: "/images/techtonic-web.webp",
          alt: "TechTonic Official Website V2.0",
          caption: "TechTonic V2.0 · Head of Technical",
          rotateDeg: -5,
        },
        {
          id: "gal-olympic",
          src: "/images/journey-olympic.webp",
          alt: "DUE Informatics Olympiad & ICPC Team",
          caption: "Informatics Olympiad & ICPC in HCMC",
          rotateDeg: 4,
        },
        {
          id: "gal-v5si",
          src: "/images/v5si.webp",
          alt: "V5SI B2B Lead Discovery Platform",
          caption: "V5SI B2B · BA Docs & Full-stack",
          rotateDeg: -3,
        },
        {
          id: "gal-heritage",
          src: "/images/heritage-room.webp",
          alt: "TechTonic Heritage Room 3D",
          caption: "Heritage Room 3D (Three.js + Rapier)",
          rotateDeg: 5,
        },
        {
          id: "gal-due",
          src: "/images/journey-due.webp",
          alt: "DUE MIS Honors & Scholarships",
          caption: "DUE MIS · 3.70 GPA & 3× Scholarships",
          rotateDeg: -4,
        },
      ],
    },
    guestbook: {
      sectionHeading: "Contact & Guestbook",
      contactCardTitle: "Send a Direct Message",
      contactCardSubtitle:
        "Reach out regarding Internship / Junior Web Developer, Business Analyst roles, or technical collaborations.",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      messagePlaceholder: "Your Message...",
      sendMessageLabel: "Send Message",
      copyEmailLabel: "Copy Email Directly",
      findMeTitle: "Find Me Online",
      activityPhotoCaption: "Leading architecture & club projects at TechTonic IT Club (DUE)",
      guestbookTitle: "Leave a Comment",
      guestbookNamePlaceholder: "Your Name",
      guestbookMessagePlaceholder: "Share feedback or leave a note on the portfolio...",
      uploadPhotoLabel: "Choose Profile Photo (optional)",
      uploadHint: "PNG/JPG up to 2MB",
      submitCommentLabel: "Post Comment",
      commentsCountLabel: "Comments",
      emptyCommentsText: "No visitor notes yet — be the first to leave one!",
      starterCommentAuthor: "Ho Van Truong",
      starterCommentRole: "Owner · DUE MIS",
      starterCommentText:
        "Thanks for exploring my portfolio journey bridging Business Analysis and Web Engineering. Always happy to connect on new opportunities!",
      footerCopyright: "© 2026 Ho Van Truong (VanTruongDUE). All Rights Reserved.",
      backToTopLabel: "Back to top",
    },
  },
};
