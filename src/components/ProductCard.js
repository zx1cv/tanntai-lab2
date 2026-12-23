import Image from "next/image";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";
import Link from "next/link";

export default function ProductCard({
  name,
  description,
  price,
  category,
  emoji,
  image,
  inStock,
}) {
  return (
    <div
      className={`rounded-2xl border-2 border-brand-600/20 bg-brand-50 p-6 shadow-md transition-shadow ${
        inStock ? "hover:shadow-lg" : "opacity-60"
      }`}
    >
      {image && (
        <Image
          src={image}
          alt={name}
          width={400}
          height={300}
          className="mb-4 h-44 w-full rounded-xl object-cover"
        />
      )}
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-semibold">
          {emoji} {name}
        </h3>
        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-700">
          {category}
        </span>
      </div>
      <p className="mt-1 text-sm text-stone-600">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-brand-900">{price} บาท</span>
        {inStock ? (
          <Button>สั่งเลย</Button>
        ) : (
          <span className="text-sm text-stone-500">หมดชั่วคราว</span>
        )}
      </div>
      <LikeButton />
      <QuantityPicker />
    </div>
  );
}
