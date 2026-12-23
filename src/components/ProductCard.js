import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({
  id,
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
      className={`group flex flex-col rounded-3xl border border-stone-200/90 bg-white p-5 text-stone-900  ring-1 ring-black/[0.02] transition-all duration-200 sm:p-6 ${
        inStock
          ? "hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-xl hover:shadow-stone-900/8 "
          : "opacity-65"
      }`}
    >
      {image && (
        <div className="relative mb-4 overflow-hidden rounded-2xl bg-stone-100">
          <Image
            src={image}
            alt={name}
            width={400}
            height={300}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`h-48 w-full object-cover transition-transform duration-300 ${
              inStock ? "group-hover:scale-[1.03]" : ""
            }`}
          />
          <span className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-xs font-medium text-white shadow-[0_4px_14px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md backdrop-saturate-150">
            {category}
          </span>
          {!inStock && (
            <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-neutral-950/70 px-3 py-1 text-xs font-medium text-stone-200 shadow-[0_4px_14px_rgba(0,0,0,0.3)] backdrop-blur-md">
              หมดชั่วคราว
            </span>
          )}
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-stone-900">
          <Link
            href={`/menu/${id}`}
            className="transition-colors hover:text-brand-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            {emoji ? `${emoji} ` : ""}
            {name}
          </Link>
        </h3>
        {!image && (
          <span className="shrink-0 rounded-full border border-brand-100 bg-brand-50 px-3 py-0.5 text-xs font-medium text-brand-700">
            {category}
          </span>
        )}
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
        {description}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
        <span className="text-lg font-bold tabular-nums text-stone-900">
          {price} บาท
        </span>
        {inStock ? (
          <Button>สั่งเลย</Button>
        ) : (
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-500">
            หมดชั่วคราว
          </span>
        )}
      </div>
      <div className="mt-1">
        <LikeButton />
        <QuantityPicker />
      </div>
    </div>
  );
}
