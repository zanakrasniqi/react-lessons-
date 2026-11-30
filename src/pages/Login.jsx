import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LogOut } from "lucide-react";

const inputClass =
  "px-3 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-500";

function Login({ user, onLogin, onLogout }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/products";

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "" || email === "" || password === "") {
      setError("Plotëso të gjitha fushat.");
      return;
    }

    if (password.length < 6) {
      setError("Password-i duhet të ketë së paku 6 karaktere.");
      return;
    }

    onLogin({ name, email });
    navigate(redirectTo);
  }

  if (user) {
    return (
      <section className="max-w-sm mx-auto mt-10 bg-white p-7 rounded-2xl">
        <h1 className="text-xl font-bold mb-1">Përshëndetje, {user.name}</h1>
        <p className="text-sm text-gray-500 mb-6">{user.email}</p>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-4 py-2 rounded-lg cursor-pointer"
        >
          <LogOut size={16} />
          Dil
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-sm mx-auto mt-10 bg-white p-7 rounded-2xl">
      <h1 className="text-2xl font-bold mb-1">Kyçu</h1>
      {location.state?.from === "/cart" && (
        <p className="text-sm text-gray-500 mb-4">Kyçu që të përfundosh porosinë.</p>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-3">
        <input type="text" placeholder="Emri" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg cursor-pointer">
          Kyçu
        </button>
      </form>
    </section>
  );
}

export default Login;