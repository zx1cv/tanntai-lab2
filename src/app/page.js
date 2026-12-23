import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-8 text-center sm:px-6 sm:py-10">
      <div className="relative w-full overflow-hidden rounded-3xl border border-stone-900/15 bg-neutral-950 shadow-[0_22px_54px_-18px_rgba(24,24,27,0.42)] ring-1 ring-white/10">
        <Image
          src="/images/banner.jpg"
          alt="ozymandias coffee banner"
          width={960}
          height={350}
          preload
          sizes="(max-width: 1280px) 100vw, 1152px"
          className="h-auto w-full object-cover"
        />
        <div className="pointer-events-none absolute right-4 bottom-4 hidden items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-1.5 text-xs font-medium text-stone-100 shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md backdrop-saturate-150 sm:inline-flex">
          <span
            className="h-1.5 w-1.5 rounded-full bg-brand-400"
            aria-hidden="true"
          />
          <span className="tabular-nums">Daily 08:00 – 20:00</span>
        </div>
      </div>

      <section className="mt-8 flex flex-col items-center sm:mt-10">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem]">
          กาแฟคั่วบดสำหรับคนรักรายละเอียด
        </h1>
        <p className="mx-auto mt-3.5 max-w-xl text-base text-stone-600 sm:text-lg">
          Specialty coffee concept : UI/Web practice
        </p>
        <Link
          href="/menu"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-stone-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-stone-900/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 inset-shadow-sm sm:text-base"
        >
          ดูเมนูทั้งหมด
        </Link>
      </section>
    </main>
  );
}
