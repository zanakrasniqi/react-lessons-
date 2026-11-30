import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import ProductList from "../components/ProductList";

function Favorites({ favorites, onAddToCart, onToggleFavorite }) {
  if (favorites.length === 0) {
    return (
      <section className="text-center py-20">
        <Heart size={48} className="mx-auto text-gray-300 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Nuk ke produkte të preferuara</h1>
        <p className="text-gray-500 mb-6">Kliko zemrën te një produkt për ta ruajtur këtu.</p>
        <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg">
          Shko te produktet
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold mb-1">Të preferuarat</h1>
      <p className="text-sm text-gray-500 mb-6">{favorites.length} produkte të ruajtura</p>
      <ProductList
        products={favorites}
        onAddToCart={onAddToCart}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </section>
  );
}

export default Favorites;
