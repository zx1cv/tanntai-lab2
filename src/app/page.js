import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="min-h-screen bg-emerald-100 text-black">
      {/* Navbar */}
<nav className="sticky top-0 z-10 rounded-b-lg border-b border-white/10 bg-slate-900 shadow-lg backdrop-blur-xl">
  <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
    <span className="text-xl font-bold text-white">ozymandias</span>
    <div className="hidden gap-2 text-sm font-medium sm:flex">
      <a href="#menu" className="rounded-full px-3 py-1 text-stone-200 transition-colors hover:bg-white/10 hover:text-white">
        เมนู
      </a>
      <a href="#contact" className="rounded-full px-3 py-1 text-stone-200 transition-colors hover:bg-white/10 hover:text-white">
        ติดต่อ
      </a>
    </div>
  </div>
</nav>

      {/* Hero */}
      <header className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          กาแฟหอม ๆ เริ่มต้นวันดี ๆ
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
          ozymandias ร้านกาแฟสมมติสำหรับฝึกทำเว็บ
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button>ดูเมนู</Button>
          <button className="rounded-full border border-brand-700 px-5 py-2 font-medium text-brand-700 transition-colors hover:bg-brand-100">
            เกี่ยวกับร้าน
          </button>
        </div>
      </header>

      {/* Menu */}
      <main id="menu" className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-bold">เมนูแนะนำ</h2>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className=" rounded-xl border-2 border-solid border-white bg-sky-200 p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Espresso</h3>
            <p className="mt-1 text-sm text-stone-600">เข้มข้น หอมกลิ่นคั่ว</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">60 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          <div className=" rounded-xl border-2 border-solid border-white bg-sky-200 p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Americano</h3>
            <p className="mt-1 text-sm text-stone-600">เข้ม สดชื่น ดื่มง่าย</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">65 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          <div className=" rounded-xl border-2 border-solid border-white bg-sky-200 p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Latte</h3>
            <p className="mt-1 text-sm text-stone-600">นุ่มละมุน หอมกลิ่นนมสด</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">75 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          <div className=" rounded-xl border-2 border-solid border-white bg-sky-200 p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Cappuccino</h3>
            <p className="mt-1 text-sm text-stone-600">เข้มข้น ฟองนมนุ่มฟู</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">75 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          <div className=" rounded-xl border-2 border-solid border-white bg-sky-200 p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Mocha</h3>
            <p className="mt-1 text-sm text-stone-600">หอมกาแฟ ผสานรสช็อกโกแลตเข้มข้น</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">80 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          <div className=" rounded-xl border-2 border-solid border-white bg-sky-200 p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Caramel Macchiato</h3>
            <p className="mt-1 text-sm text-stone-600">หอมหวานคาราเมล นุ่มละมุนกลิ่นวานิลลา</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">85 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>
        </div>
      </main>
            <footer id="contact" className="bg-brand-900 py-6 text-center text-sm text-brand-100">
        © 2026 ozymandias · Suteerapat Kotthen
      </footer>
    </div>
  );
}