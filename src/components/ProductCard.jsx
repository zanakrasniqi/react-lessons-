import { useState } from "react";
import { ShoppingCart, Heart, Star, Trash2 } from "lucide-react";

function ProductCard({ product, onAddToCart, isFavorite, onToggleFavorite, onDelete }) {
  const [userRating, setUserRating] = useState(0);
  const [hover, setHover] = useState(0);
  const { title, price, discountPercentage, rating, thumbnail, reviews } = product;

  const oldPrice = discountPercentage > 0
    ? (price / (1 - discountPercentage / 100)).toFixed(2)
    : null;

  const shownStars = hover || userRating || Math.round(rating);

  function handleDelete() {
    if (window.confirm(`A je e sigurt që do ta fshish "${title}"?`)) {
      onDelete(product);
    }
  }

  return (
    <div className="relative bg-white rounded-2xl p-4 flex flex-col gap-2 hover:shadow-lg transition group">
      {onDelete && (
        <button
          onClick={handleDelete}
          title="Fshije produktin"
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-white text-gray-400 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition cursor-pointer"
        >
          <Trash2 size={18} />
        </button>
      )}

      <img src={thumbnail} alt={title} className="w-full h-40 object-contain" />

      <h3 className="font-semibold text-[15px]">{title}</h3>

      <div className="flex items-center gap-1 text-xs text-gray-500">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={16}
            onClick={() => setUserRating(i)}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            className={`cursor-pointer transition ${
              i <= shownStars ? "fill-amber-400 text-amber-400" : "text-gray-300"
            }`}
          />
        ))}
        <span className="ml-1">
          {userRating
            ? `Vlerësimi yt: ${userRating}`
            : `${rating.toFixed(1)} (${reviews ? reviews.length : 0})`}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="font-bold">${price}</span>
        {oldPrice && (
          <>
            <span className="text-xs text-gray-400 line-through">${oldPrice}</span>
            <span className="text-[11px] bg-red-100 text-red-500 px-1.5 py-0.5 rounded-md">
              -{Math.round(discountPercentage)}%
            </span>
          </>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto pt-2">
        <button
          onClick={() => onAddToCart(product)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
        <button onClick={() => onToggleFavorite(product)} className="cursor-pointer">
          <Heart
            size={20}
            className={isFavorite ? "fill-red-500 text-red-500" : "text-gray-400 hover:text-red-500"}
          />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
