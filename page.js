<<<<<<< HEAD
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Button from "@/components/Button";

export default function Home() {
  const sortedProducts = [...products].sort(
    (a, b) => Number(b.inStock) - Number(a.inStock)
  );

  return (
    <div className="min-h-screen bg-sky-100 text-black">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 rounded-b-lg border-b border-white/10 bg-blue-950 shadow-lg backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-xl font-bold text-white">ozymandias coffee</span>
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

      <footer
        id="contact" className="mt-16 border-t border-brand-700/40 bg-blue-950 text-brand-100"
      >
        <div className="mx-auto max-w-5xl px-4 py-10 text-center">
          <p className="text-lg font-bold tracking-wide text-brand-50">
            ozymandias coffee
          </p>
          <p className="mt-1 text-sm text-brand-100/75">ช่องทางการติดต่อ</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <a
              href="https://www.tiktok.com/@tanntaizzy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
              </svg>
              <span>
                <span className="text-brand-100/70">TikTok:</span>{" "}
                <strong className="font-medium text-brand-50">tanntaizzy</strong>
              </span>
            </a>

            <a
              href="https://www.facebook.com/strp.xxy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
              </svg>
              <span>
                <span className="text-brand-100/70">Facebook:</span>{" "}
                <strong className="font-medium text-brand-50">sutheerapat</strong>
              </span>
            </a>

            <a
              href="https://www.instagram.com/strp.xxy/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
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
              <span>
                <span className="text-brand-100/70">Instagram:</span>{" "}
                <strong className="font-medium text-brand-50">strp.xxy</strong>
              </span>
            </a>

            <a
              href="https://www.instagram.com/tanntaioneday/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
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
              <span>
                <span className="text-brand-100/70">Instagram:</span>{" "}
                <strong className="font-medium text-brand-50">tanntaioneday</strong>
              </span>
            </a>

            <a
              href="tel:0949158216"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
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
                <span className="text-brand-100/70">Phone:</span>{" "}
                <strong className="font-medium text-brand-50">094-915-8216</strong>
              </span>
            </a>

          </div>

          <div className="mt-8 border-t border-brand-100/15 pt-5 text-xs text-brand-100/70">
            © 2026 ozymandias coffee · Sutheerapat Kotthen
          </div>
        </div>
      </footer>
    </div>
  );
=======
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Button from "@/components/Button";

export default function Home() {
  const sortedProducts = [...products].sort(
    (a, b) => Number(b.inStock) - Number(a.inStock)
  );

  return (
    <div className="min-h-screen bg-sky-100 text-black">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 rounded-b-lg border-b border-white/10 bg-blue-950 shadow-lg backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-xl font-bold text-white">ozymandias coffee</span>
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

      <footer
        id="contact" className="mt-16 border-t border-brand-700/40 bg-blue-950 text-brand-100"
      >
        <div className="mx-auto max-w-5xl px-4 py-10 text-center">
          <p className="text-lg font-bold tracking-wide text-brand-50">
            ozymandias coffee
          </p>
          <p className="mt-1 text-sm text-brand-100/75">ช่องทางการติดต่อ</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <a
              href="https://www.tiktok.com/@tanntaizzy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
              </svg>
              <span>
                <span className="text-brand-100/70">TikTok:</span>{" "}
                <strong className="font-medium text-brand-50">tanntaizzy</strong>
              </span>
            </a>

            <a
              href="https://www.facebook.com/strp.xxy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
              </svg>
              <span>
                <span className="text-brand-100/70">Facebook:</span>{" "}
                <strong className="font-medium text-brand-50">sutheerapat</strong>
              </span>
            </a>

            <a
              href="https://www.instagram.com/strp.xxy/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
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
              <span>
                <span className="text-brand-100/70">Instagram:</span>{" "}
                <strong className="font-medium text-brand-50">strp.xxy</strong>
              </span>
            </a>

            <a
              href="https://www.instagram.com/tanntaioneday/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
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
              <span>
                <span className="text-brand-100/70">Instagram:</span>{" "}
                <strong className="font-medium text-brand-50">tanntaioneday</strong>
              </span>
            </a>

            <a
              href="tel:0949158216"
              className="inline-flex items-center gap-2 rounded-full border border-brand-100/20 bg-white/5 px-4 py-2 transition-colors hover:border-brand-100/40 hover:bg-white/10"
            >
              <svg
                className="h-4 w-4 text-brand-600"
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
                <span className="text-brand-100/70">Phone:</span>{" "}
                <strong className="font-medium text-brand-50">094-915-8216</strong>
              </span>
            </a>

          </div>

          <div className="mt-8 border-t border-brand-100/15 pt-5 text-xs text-brand-100/70">
            © 2026 ozymandias coffee · Sutheerapat Kotthen
          </div>
        </div>
      </footer>
    </div>
  );
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
}