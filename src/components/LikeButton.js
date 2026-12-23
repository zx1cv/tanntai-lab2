"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setLikes(likes + 1)}
      className="mt-3 -ml-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-medium tabular-nums text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
    >
      ❤️ ถูกใจ {likes}
    </button>
  );
}
