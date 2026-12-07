"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorite((favorite) => !favorite)}
      aria-pressed={isFavorite}
      className="mt-6 rounded-lg border border-blue-600 px-5 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-600 hover:text-white"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
