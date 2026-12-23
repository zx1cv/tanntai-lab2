"use client";

import { useState } from "react";

export default function QuantityPicker() {
  const [qty, setQty] = useState(0);

  return (
    <div className="mt-2.5 flex items-center gap-3">
      <button
        type="button"
        aria-label="ลดจำนวน"
        disabled={qty === 0}
        onClick={() => setQty(Math.max(0, qty - 1))}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition-colors hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>
      <span className="w-6 text-center text-sm font-semibold tabular-nums text-stone-900">
        {qty}
      </span>
      <button
        type="button"
        aria-label="เพิ่มจำนวน"
        onClick={() => setQty(qty + 1)}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition-colors hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        +
      </button>
    </div>
  );
}
