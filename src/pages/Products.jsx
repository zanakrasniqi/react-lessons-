import { useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import AddProductForm from "../components/AddProductForm";

const productIds = [101, 106, 91, 8, 14, 78, 4, 51];

function Products({ onAddToCart, favorites, onToggleFavorite, onProductDeleted }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const requests = productIds.map((id) =>
      fetch(`https://dummyjson.com/products/${id}`).then((res) => res.json())
    );

    Promise.all(requests)
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Gabim gjatë marrjes së produkteve.");
        setLoading(false);
      });
  }, []);

  function handleAddProduct(newProduct) {
    setProducts([newProduct, ...products]);
    setShowForm(false);
  }

  function handleDeleteProduct(product) {
    setProducts(products.filter((p) => p.id !== product.id));
    onProductDeleted(product);
  }

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-sm text-gray-500">Browse products from DummyJSON API</p>
        </div>
        <div className="flex gap-3">
          <SearchBar value={search} onChange={setSearch} />
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
          >
            {showForm ? <X size={16} /> : <Plus size={16} />}
            {showForm ? "Mbyll" : "Shto produkt"}
          </button>
        </div>
      </div>

      {showForm && (
        <AddProductForm onAdd={handleAddProduct} onCancel={() => setShowForm(false)} />
      )}

      {loading && <p className="text-gray-500">Duke u ngarkuar...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && (
        <ProductList
          products={filteredProducts}
          onAddToCart={onAddToCart}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onDelete={handleDeleteProduct}
        />
      )}
    </section>
  );
}

export default Products;