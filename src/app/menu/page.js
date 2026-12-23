import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = { title: "เมนู | Brew Corner" };

export default function MenuPage() {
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
      </div>
    </main>
  );
}
