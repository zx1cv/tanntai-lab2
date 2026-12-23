import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 rounded-b-lg border-b border-white/10 bg-blue-950 shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-white">
          ozymandias coffee
        </Link>
        <div className="flex gap-2 text-sm font-medium">
          <Link
            href="/menu"
            className="rounded-full px-3 py-1 text-stone-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            เมนู
          </Link>
          <Link
            href="/about"
            className="rounded-full px-3 py-1 text-stone-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            เกี่ยวกับร้าน
          </Link>
        </div>
      </div>
    </nav>
  );
}
