import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, ShoppingCart, User, Heart } from "lucide-react";

function NavBar({ cartCount, favoritesCount, user }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? "px-3 py-1.5 rounded-lg text-sm font-semibold bg-indigo-50 text-indigo-600"
      : "px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:text-indigo-600";

  return (
    <nav className="flex items-center bg-white border-b border-gray-100 px-12 py-4">
      <Link to="/" className="flex items-center gap-2 font-bold text-lg">
        <span className="bg-indigo-600 text-white p-1.5 rounded-lg">
          <ShoppingBag size={18} />
        </span>
        DummyStore
      </Link>

      <div className="flex gap-2 ml-10 mr-auto">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/products" className={linkClass}>Products</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
      </div>

      <div className="flex items-center gap-6 text-gray-700">
        <Link to="/favorites" className="relative hover:text-red-500">
          <Heart size={22} />
          {favoritesCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {favoritesCount}
            </span>
          )}
        </Link>
        <Link to="/cart" className="relative hover:text-indigo-600">
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>
        <Link to="/login" className="flex items-center gap-2 text-sm hover:text-indigo-600">
          <User size={22} />
          {user && <span>{user.name}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
