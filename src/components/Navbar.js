import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      aria-label="เมนูหลัก"
      className="sticky top-0 z-20 border-b border-white/15 bg-neutral-950/78 shadow-[0_8px_30px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl backdrop-saturate-150"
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
            className="rounded-full border border-transparent px-4 py-1.5 text-stone-200 transition-all duration-150 hover:border-white/15 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            เมนู
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-transparent px-4 py-1.5 text-stone-200 transition-all duration-150 hover:border-white/15 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            เกี่ยวกับร้าน
          </Link>
        </div>
      </div>
    </nav>
  );
}
