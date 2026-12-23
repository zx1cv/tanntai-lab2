import Link from "next/link";

export default function Navbar() {
  return (
<<<<<<< HEAD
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
=======
    <nav className="sticky top-0 z-10 rounded-b-lg border-b border-white/10 bg-blue-950 shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-white">
          ozymandias coffee
        </Link>
        <div className="flex gap-2 text-sm font-medium">
          <Link
            href="/menu"
            className="rounded-full px-3 py-1 text-stone-200 transition-colors hover:bg-white/10 hover:text-white"
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
          >
            เมนู
          </Link>
          <Link
            href="/about"
<<<<<<< HEAD
            className="rounded-full px-4 py-1.5 text-stone-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
=======
            className="rounded-full px-3 py-1 text-stone-200 transition-colors hover:bg-white/10 hover:text-white"
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
          >
            เกี่ยวกับร้าน
          </Link>
        </div>
      </div>
    </nav>
  );
}
