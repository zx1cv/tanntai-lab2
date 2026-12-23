import Link from "next/link";

export default function MenuNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center  px-4 py-16 text-center">
      <div className="w-full rounded-3xl border border-stone-200/90 bg-white inset-shadow-sm p-8 shadow-sm sm:p-10">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          ไม่พบเมนูนี้
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-base">
          เมนูที่คุณหาอาจถูกนำออกแล้ว หรือพิมพ์ลิงก์ผิด
        </p>
        <Link
          href="/menu"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-stone-900 inset-shadow-sm px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          กลับไปหน้าเมนู
        </Link>
      </div>
    </main>
  );
}
