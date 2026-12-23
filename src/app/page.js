<<<<<<< HEAD
import Image from "next/image";
=======
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
import Link from "next/link";

export default function Home() {
  return (
<<<<<<< HEAD
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-8 text-center sm:px-6 sm:py-10">
      <div className="w-full overflow-hidden rounded-3xl border border-stone-900/10 bg-neutral-950 shadow-[0_20px_50px_-18px_rgba(24,24,27,0.38)] ring-1 ring-black/5">
        <Image
          src="/images/banner.jpg"
          alt="ozymandias coffee banner"
          width={960}
          height={350}
          preload
          sizes="(max-width: 1280px) 100vw, 1152px"
          className="h-auto w-full object-cover"
        />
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
=======
    <main className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
        กาแฟหอมๆ เริ่มต้นวันดีๆ
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-stone-300">
        ozymandias coffee ร้านกาแฟสมมติสำหรับฝึกทำเว็บ
      </p>
      <Link
        href="/menu"
        className="mt-8 inline-block rounded-xl bg-sky-600 px-6 py-3 font-medium text-white transition-colors hover:bg-sky-950"
      >
        ดูเมนูทั้งหมด
      </Link>
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
    </main>
  );
}
