import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, CircleCheck, Lock } from "lucide-react";
import emailjs from "@emailjs/browser";
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from "../emailConfig";

function Cart({ cart, user, onChangeQuantity, onRemove, onClear }) {
  const [sending, setSending] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleCheckout() {
    if (!user) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }

    setSending(true);
    setError("");

    const newOrderId = Date.now().toString().slice(-6);
    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_name: user.name,
          to_email: user.email,
          email: user.email,
          order_id: newOrderId,
          orders: cart.map((item) => ({
            name: item.title,
            units: item.quantity,
            price: (item.price * item.quantity).toFixed(2),
            image_url: item.thumbnail,
          })),
          cost: {
            shipping: "0.00",
            tax: "0.00",
            total: total.toFixed(2),
          },
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      .then(() => {
        setOrderId(newOrderId);
        onClear();
        setSending(false);
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setError(`Porosia nuk u dërgua: ${err.text || err.message || "Provo përsëri."}`);
        setSending(false);
      });
  }

  if (orderId) {
    return (
      <section className="max-w-md mx-auto mt-10 bg-white p-8 rounded-2xl text-center">
        <CircleCheck size={56} className="mx-auto text-green-500 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Porosia u përfundua!</h1>
        <p className="text-gray-500 mb-1">Numri i porosisë: #{orderId}</p>
        <p className="text-gray-500 mb-6">
          Të dërguam konfirmimin në <span className="font-semibold">{user.email}</span>
        </p>
        <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg">
          Vazhdo blerjen
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section>
        <h1 className="text-3xl font-bold mb-2">Shporta</h1>
        <p className="text-gray-500 mb-6">Shporta është bosh.</p>
        <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg">
          Shko te produktet
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Shporta</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-3">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-xl">
              <img src={item.thumbnail} alt={item.title} className="w-16 h-16 object-contain" />

              <div className="flex-1">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-500">${item.price}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onChangeQuantity(item.id, -1)}
                  className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer"
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => onChangeQuantity(item.id, 1)}
                  className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer"
                >
                  <Plus size={14} />
                </button>
              </div>

              <span className="w-20 text-right font-bold">
                ${(item.price * item.quantity).toFixed(2)}
              </span>

              <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500 cursor-pointer">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl h-fit">
          <h2 className="text-lg font-bold mb-4">Përmbledhja</h2>

          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Produkte</span>
            <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-500 mb-4">
            <span>Transporti</span>
            <span>Falas</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-gray-100 pt-4 mb-6">
            <span>Totali</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {!user && (
            <p className="flex items-center gap-2 text-sm bg-amber-50 text-amber-700 p-3 rounded-lg mb-4">
              <Lock size={16} />
              Duhet të kyçesh për të përfunduar porosinë.
            </p>
          )}

          {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

          <button
            onClick={handleCheckout}
            disabled={sending}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold py-3 rounded-lg cursor-pointer"
          >
            {sending ? "Duke dërguar..." : user ? "Përfundo porosinë" : "Kyçu për të porositur"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Cart;