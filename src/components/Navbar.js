import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      aria-label="เมนูหลัก"
      className="sticky top-0 z-20 border-b border-white/10 bg-black/95 shadow-sm backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 sm:text-xl"
        >
          ozymandias <span className="font-medium text-brand-400">coffee</span>
        </Link>
        <div className="flex items-center gap-1.5 text-sm font-medium sm:gap-2">
          <Link
            href="/menu"
            className="rounded-full px-4 py-1.5 text-stone-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            เมนู
          </Link>
          <Link
            href="/about"
            className="rounded-full px-4 py-1.5 text-stone-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            เกี่ยวกับร้าน
          </Link>
        </div>
      </div>
    </nav>
  );
}
