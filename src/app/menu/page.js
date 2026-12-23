import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = { title: "เมนู | Brew Corner" };

export default function MenuPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">เมนูทั้งหมด</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* TODO C2: ใช้ products.map แสดง ProductCard หนึ่งใบต่อหนึ่งเมนู
            ต้องมี key={product.id} และส่ง props: id, name, description, price, inStock (รวม props ที่เพิ่มเองใน Lab 3 ถ้ามี) */}
      </div>
    </main>
  );
}
