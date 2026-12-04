import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Facebook,
  Github,
  ImagePlus,
  Mail,
  MessageSquare,
  Send,
  User,
} from "lucide-react";
import type { LocaleContent } from "../data/portfolio";
import { TAP_SCALE } from "../lib/motion-tokens";
import { TopographyBackdrop } from "./TopographyBackdrop";

const GUESTBOOK_STORAGE_KEY = "vantruong_guestbook_v1";

interface GuestbookEntry {
  id: string;
  author: string;
  role?: string;
  message: string;
  avatarUrl?: string;
  timestamp: string;
}

interface ContactSectionProps {
  content: LocaleContent["contact"];
  guestbook: LocaleContent["guestbook"];
  onCopyEmail?: () => Promise<boolean> | boolean | void;
  onNavigateSection?: (sectionId: string) => void;
}

function loadSavedGuestbook(): GuestbookEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is GuestbookEntry =>
        Boolean(item) &&
        typeof item.id === "string" &&
        typeof item.author === "string" &&
        typeof item.message === "string"
    );
  } catch {
    return [];
  }
}

export function ContactSection({
  content,
  guestbook,
  onCopyEmail,
  onNavigateSection,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderMessage, setSenderMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const [gbName, setGbName] = useState("");
  const [gbMessage, setGbMessage] = useState("");
  const [gbAvatar, setGbAvatar] = useState<string | undefined>(undefined);
  const [gbEntries, setGbEntries] = useState<GuestbookEntry[]>(loadSavedGuestbook);
  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmailClick() {
    if (onCopyEmail) {
      await onCopyEmail();
      setCopied(true);
    } else if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(content.info.email);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  function handleDirectMessageSubmit(event: FormEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Contact from ${senderName.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `${senderMessage.trim()}\n\n---\nFrom: ${senderName.trim()} (${senderEmail.trim()})`
    );
    window.location.href = `mailto:${content.info.email}?subject=${subject}&body=${body}`;
    setSenderName("");
    setSenderEmail("");
    setSenderMessage("");
  }

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || file.size > 2 * 1024 * 1024) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setGbAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleGuestbookSubmit(event: FormEvent) {
    event.preventDefault();
    const author = gbName.trim();
    const message = gbMessage.trim();
    if (!author || !message) return;

    const entry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      author,
      message,
      avatarUrl: gbAvatar,
      timestamp: new Date().toLocaleDateString(),
    };

    const next = [entry, ...gbEntries];
    setGbEntries(next);
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(next.slice(0, 30)));
    } catch {
      // Ignore storage quota errors
    }
    setGbName("");
    setGbMessage("");
    setGbAvatar(undefined);
  }

  const starterEntry: GuestbookEntry = {
    id: "starter-vantruong",
    author: guestbook.starterCommentAuthor,
    role: guestbook.starterCommentRole,
    message: guestbook.starterCommentText,
    avatarUrl: "/images/portrait.webp",
    timestamp: "DUE · 2026",
  };
  const combinedFeed = [...gbEntries, starterEntry];

  const socialRows = [
    {
      id: "github",
      label: "GitHub",
      handle: `@${content.info.githubHandle}`,
      href: content.info.githubUrl,
      icon: Github,
      external: true,
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: content.info.facebookHandle,
      href: content.info.facebookUrl,
      icon: Facebook,
      external: true,
    },
    {
      id: "email",
      label: "Email",
      handle: content.info.email,
      href: `mailto:${content.info.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: "cv",
      label: content.downloadCvCta,
      handle: content.info.cvFileName,
      href: content.info.cvUrl,
      icon: Download,
      external: false,
      download: content.info.cvFileName,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative overflow-x-clip border-t border-slate-200/80 bg-white pt-16 pb-12 text-slate-900 sm:pt-24 sm:pb-16"
    >
      <TopographyBackdrop tone="light" />

      <div className="container-wide relative z-10">
        {/* Centered Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            <span>{content.availabilityLabel}</span>
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
            {guestbook.sectionHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {content.subtitle}
          </p>
        </div>

        {/* 2-Column Asymmetric Layout */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* LEFT COLUMN: Direct Contact Card + Social Card with Event Photo */}
          <div className="space-y-6 lg:col-span-5">
            {/* Card 1: Direct Contact Form */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.12)] sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-[#2563EB]">
                    {guestbook.contactCardTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {guestbook.contactCardSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmailClick}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-[#2563EB]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  )}
                  <span>{copied ? content.copiedLabel : "Email"}</span>
                </button>
              </div>

              <form onSubmit={handleDirectMessageSubmit} className="mt-5 space-y-3.5">
                <div className="relative">
                  <User
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={guestbook.namePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/75 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={guestbook.emailPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/75 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <MessageSquare
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-400"
                  />
                  <textarea
                    rows={3}
                    required
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder={guestbook.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/75 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={
                    prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                  }
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-opacity hover:opacity-95"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{guestbook.sendMessageLabel}</span>
                </motion.button>
              </form>
            </div>

            {/* Card 2: Find Me Social Rows + Event Photo */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.12)] sm:p-7">
              <h3 className="text-lg font-bold text-slate-900">
                {guestbook.findMeTitle}
              </h3>

              <ul className="mt-4 space-y-2.5">
                {socialRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <li key={row.id}>
                      <a
                        href={row.href}
                        target={row.external ? "_blank" : undefined}
                        rel={row.external ? "noopener noreferrer" : undefined}
                        download={row.download}
                        className="group flex min-h-[48px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 transition-all hover:border-blue-400 hover:bg-blue-50/40"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <div className="text-xs font-bold text-slate-900">
                              {row.label}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {row.handle}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <figure className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <img
                  src="/images/techtonic-web.webp"
                  alt={guestbook.activityPhotoCaption}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover object-top"
                />
                <figcaption className="bg-slate-50 px-3.5 py-2 text-[11px] font-medium text-slate-600">
                  {guestbook.activityPhotoCaption}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* RIGHT COLUMN: Guestbook Composer + Comments Feed */}
          <div className="space-y-6 lg:col-span-7">
            {/* Composer Card */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.12)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {guestbook.guestbookTitle}
                </h3>
              </div>

              <form onSubmit={handleGuestbookSubmit} className="mt-4 space-y-3.5">
                <input
                  type="text"
                  required
                  value={gbName}
                  onChange={(e) => setGbName(e.target.value)}
                  placeholder={guestbook.guestbookNamePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/75 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />

                <textarea
                  rows={3}
                  required
                  value={gbMessage}
                  onChange={(e) => setGbMessage(e.target.value)}
                  placeholder={guestbook.guestbookMessagePlaceholder}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/75 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-blue-400 hover:text-[#2563EB]">
                    <ImagePlus className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span>{guestbook.uploadPhotoLabel}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="sr-only"
                    />
                  </label>

                  <span className="text-[11px] text-slate-400">
                    {guestbook.uploadHint}
                  </span>
                </div>

                {gbAvatar ? (
                  <div className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/60 px-3 py-2 text-xs text-slate-700">
                    <img
                      src={gbAvatar}
                      alt=""
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <span className="font-medium">Avatar ready</span>
                  </div>
                ) : null}

                <motion.button
                  type="submit"
                  whileTap={
                    prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                  }
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-opacity hover:opacity-95"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{guestbook.submitCommentLabel}</span>
                </motion.button>
              </form>
            </div>

            {/* Guestbook Feed Card */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.12)] sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <h3 className="text-base font-bold text-slate-900">
                  {guestbook.commentsCountLabel} ({combinedFeed.length})
                </h3>
                <span className="text-xs font-medium text-slate-400">
                  {content.info.location}
                </span>
              </div>

              <div
                data-lenis-prevent="true"
                className="mt-4 max-h-[380px] space-y-3.5 overflow-y-auto pr-1"
              >
                {combinedFeed.map((entry) => (
                  <article
                    key={entry.id}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/75 p-4"
                  >
                    {entry.avatarUrl ? (
                      <img
                        src={entry.avatarUrl}
                        alt={entry.author}
                        className="h-10 w-10 shrink-0 rounded-full border border-slate-200 bg-white object-cover object-top"
                      />
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#2563EB]">
                        {entry.author.slice(0, 2).toUpperCase()}
                      </span>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">
                            {entry.author}
                          </span>
                          {entry.role ? (
                            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#2563EB]">
                              {entry.role}
                            </span>
                          ) : null}
                        </div>
                        <span className="tabular-nums text-[11px] font-medium text-slate-400">
                          {entry.timestamp}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {entry.message}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Centered Bottom Footer Strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>{guestbook.footerCopyright}</p>

          <a
            href="#home"
            onClick={(event) => {
              if (onNavigateSection) {
                event.preventDefault();
                onNavigateSection("home");
              }
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-[#2563EB]"
          >
            <span>{guestbook.backToTopLabel}</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
