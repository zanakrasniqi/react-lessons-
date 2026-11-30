import { useState, useEffect, useCallback } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Toast from "./components/Toast";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Favorites from "./pages/Favorites";

function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("favorites")) || []);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const closeToast = useCallback(() => setToast(null), []);

  function showToast(message) {
    setToast({ message, id: Date.now() });
  }

  function addToCart(product) {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    showToast(`${product.title} u shtua në shportë`);
  }

  function toggleFavorite(product) {
    const isFavorite = favorites.some((item) => item.id === product.id);

    if (isFavorite) {
      setFavorites(favorites.filter((item) => item.id !== product.id));
      showToast(`${product.title} u hoq nga të preferuarat`);
    } else {
      setFavorites([...favorites, product]);
      showToast(`${product.title} u shtua te të preferuarat`);
    }
  }

  function handleProductDeleted(product) {
    setFavorites(favorites.filter((item) => item.id !== product.id));
    setCart(cart.filter((item) => item.id !== product.id));
    showToast(`${product.title} u fshi`);
  }

  function changeQuantity(id, amount) {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + amount } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800">
      <NavBar cartCount={cartCount} favoritesCount={favorites.length} user={user} />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={
              <Products
                onAddToCart={addToCart}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onProductDeleted={handleProductDeleted}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                user={user}
                onChangeQuantity={changeQuantity}
                onRemove={removeFromCart}
                onClear={clearCart}
              />
            }
          />
          <Route
            path="/login"
            element={<Login user={user} onLogin={setUser} onLogout={() => setUser(null)} />}
          />
        </Routes>
      </main>

      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
    </div>
  );
}

export default App;
