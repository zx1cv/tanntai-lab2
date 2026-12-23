<<<<<<< HEAD
import Image from "next/image";
=======
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

// บอก Next.js ว่าตอน build ให้สร้างหน้าของ id ไหนบ้าง (ต้องเป็น string)
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
<<<<<<< HEAD
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/menu"
        className="-ml-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200/70 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
      >
        ← กลับไปหน้าเมนู
      </Link>
      <div className="mt-4 overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-6 text-stone-900 shadow-lg shadow-stone-900/5 ring-1 ring-black/[0.02] sm:p-8">
        {product.image && (
          <div className="mb-6 overflow-hidden rounded-2xl bg-stone-100">
            <Image
              src={product.image}
              alt={product.name}
              width={800}
              height={450}
              preload
              sizes="(max-width: 768px) 100vw, 704px"
              className="h-64 w-full object-cover sm:h-72"
            />
          </div>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">
          {product.name}
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-stone-600">
          {product.description}
        </p>
        <dl className="mt-6 divide-y divide-stone-200/80 border-t border-stone-200/80">
          <div className="flex items-center py-3.5">
            <dt className="w-32 text-sm font-semibold text-stone-500">หมวด</dt>
            <dd>
              <span className="rounded-full border border-brand-100 bg-brand-50 px-3 py-0.5 text-xs font-medium text-brand-700">
                {product.category}
              </span>
            </dd>
          </div>
          <div className="flex items-center py-3.5">
            <dt className="w-32 text-sm font-semibold text-stone-500">ราคา</dt>
            <dd className="text-lg font-bold tabular-nums text-brand-700">
              {product.price} บาท
            </dd>
          </div>
          <div className="flex items-center py-3.5">
            <dt className="w-32 text-sm font-semibold text-stone-500">สถานะ</dt>
            <dd>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  product.inStock
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-stone-100 text-stone-500"
                }`}
              >
                {product.inStock ? "พร้อมขาย" : "หมดชั่วคราว"}
              </span>
            </dd>
=======
  const product = undefined; // TODO D1-1: ใช้ products.find หาเมนูที่ item.id เท่ากับ Number(id)

  // TODO D1-2: ถ้าไม่พบเมนู (product เป็น undefined) ให้เรียก notFound()

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <Link href="/menu" className="text-brand-600 hover:underline">
        ← กลับไปหน้าเมนู
      </Link>
      <div className="mt-6 rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-stone-600">{product.description}</p>
        <dl className="mt-6 space-y-3">
          <div className="flex border-b border-brand-100 pb-2">
            <dt className="w-32 font-semibold">หมวด</dt>
            <dd>{product.category}</dd>
          </div>
          <div className="flex border-b border-brand-100 pb-2">
            <dt className="w-32 font-semibold">ราคา</dt>
            <dd className="font-bold text-brand-700">{product.price} บาท</dd>
          </div>
          <div className="flex border-b border-brand-100 pb-2">
            <dt className="w-32 font-semibold">สถานะ</dt>
            <dd>{product.inStock ? "พร้อมขาย" : "หมดชั่วคราว"}</dd>
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
          </div>
        </dl>
      </div>
    </main>
  );
}
