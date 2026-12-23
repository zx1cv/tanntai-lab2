import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = { title: "เมนู | Brew Corner" };

export default function MenuPage() {
<<<<<<< HEAD
  const sortedProducts = [...products].sort(
    (a, b) => Number(b.inStock) - Number(a.inStock)
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-stone-900">
        เมนูทั้งหมด
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            category={product.category}
            emoji={product.emoji}
            image={product.image}
            inStock={product.inStock}
          />
        ))}
=======
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">เมนูทั้งหมด</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* TODO C2: ใช้ products.map แสดง ProductCard หนึ่งใบต่อหนึ่งเมนู
            ต้องมี key={product.id} และส่ง props: id, name, description, price, inStock (รวม props ที่เพิ่มเองใน Lab 3 ถ้ามี) */}
>>>>>>> 7ba05bc524f9558a34730f4a0e51b0adf8356c39
      </div>
    </main>
  );
}
