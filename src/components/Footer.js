"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribeNoop = () => () => {};
const getShopOpenSnapshot = () => {
  const hour = new Date().getHours();
  return hour >= 8 && hour < 20;
};
const getServerSnapshot = () => null;

const socialLinks = [
  {
    label: "TikTok",
    handle: "tanntaizzy",
    href: "https://www.tiktok.com/@tanntaizzy",
    icon: (
      <svg
        className="h-4 w-4 text-brand-400"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    handle: "sutheerapat",
    href: "https://www.facebook.com/strp.xxy",
    icon: (
      <svg
        className="h-4 w-4 text-brand-400"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    handle: "strp.xxy",
    href: "https://www.instagram.com/strp.xxy/",
    icon: (
      <svg
        className="h-4 w-4 text-brand-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    handle: "tanntaioneday",
    href: "https://www.instagram.com/tanntaioneday/",
    icon: (
      <svg
        className="h-4 w-4 text-brand-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const isOpen = useSyncExternalStore(
    subscribeNoop,
    getShopOpenSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText("094-915-8216");
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer
      id="contact"
      className="relative mt-16 overflow-hidden border-t border-white/15 bg-neutral-950 text-stone-200"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-brand-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-24 h-64 w-64 rounded-full bg-brand-400/12 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Hours */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
            >
              ozymandias <span className="font-medium text-brand-400">coffee</span>
            </Link>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-stone-400">
              กาแฟคั่วบดสำหรับคนรักรายละเอียด · คัดสรรเมล็ดและชงสดใหม่ทุกแก้ว
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs shadow-[0_8px_24px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:text-sm">
              <svg
                className="h-4 w-4 shrink-0 text-brand-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span className="tabular-nums text-stone-200">
                เปิดทุกวัน 08:00 – 20:00 น.
              </span>
              {isOpen !== null && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    isOpen
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-white/10 text-stone-400"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isOpen ? "bg-emerald-400" : "bg-stone-400"
                    }`}
                    aria-hidden="true"
                  />
                  {isOpen ? "เปิดให้บริการ" : "ปิดทำการแล้ว"}
                </span>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              เมนูลัด
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center text-stone-300 transition-colors hover:text-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                >
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="inline-flex items-center text-stone-300 transition-colors hover:text-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                >
                  เมนูทั้งหมด
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex items-center text-stone-300 transition-colors hover:text-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                >
                  เกี่ยวกับร้าน
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              ช่องทางการติดต่อ
            </h2>

            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-150 hover:border-brand-400/45 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                >
                  {item.icon}
                  <span>
                    <span className="text-stone-400">{item.label}:</span>{" "}
                    <strong className="font-medium text-white">
                      {item.handle}
                    </strong>
                  </span>
                  <svg
                    className="h-3.5 w-3.5 text-stone-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </a>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <a
                href="tel:0949158216"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-150 hover:border-brand-400/45 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
              >
                <svg
                  className="h-4 w-4 text-brand-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>
                  <span className="text-stone-400">Phone:</span>{" "}
                  <strong className="font-medium tabular-nums text-white">
                    094-915-8216
                  </strong>
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="คัดลอกเบอร์โทรศัพท์ 094-915-8216"
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 ${
                  copied
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                    : "border-white/15 bg-white/[0.06] text-stone-300 hover:border-brand-400/45 hover:bg-white/[0.11] hover:text-white"
                }`}
              >
                {copied ? (
                  <>
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span aria-live="polite">คัดลอกแล้ว</span>
                  </>
                ) : (
                  <>
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <rect width="13" height="13" x="9" y="9" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>คัดลอก</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-stone-400">
            © 2026 ozymandias coffee · Sutheerapat Kotthen
          </p>

          <button
            type="button"
            onClick={handleScrollTop}
            aria-label="กลับขึ้นด้านบน"
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-stone-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-150 hover:border-brand-400/45 hover:bg-white/[0.11] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            <svg
              className="h-3.5 w-3.5 text-brand-400 transition-transform duration-150 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
            <span>กลับขึ้นด้านบน</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
