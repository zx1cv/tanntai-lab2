import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Button from "@/components/Button";

export default function Home() {
  const sortedProducts = [...products].sort(
    (a, b) => Number(b.inStock) - Number(a.inStock)
  );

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            category={product.category}
            emoji={product.emoji}
            image={product.image}
            inStock={product.inStock}
          />
        ))}
      </div>

      <footer id="contact" className="bg-brand-900 py-6 text-center text-sm text-brand-100">
        © 2026 ozymandias · Suteerapat Kotthen
      </footer>
    </div>
  );
}