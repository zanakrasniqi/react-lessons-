import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart, favorites, onToggleFavorite, onDelete }) {
  if (products.length === 0) {
    return <p className="text-gray-500">Nuk u gjet asnjë produkt.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          isFavorite={favorites.some((item) => item.id === product.id)}
          onToggleFavorite={onToggleFavorite}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProductList;
