import { useState } from "react";

const inputClass =
  "px-3 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-500";

function AddProductForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    price: "",
    discount: "",
    rating: "",
    image: "",
  });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.title.trim() === "" || form.price === "") {
      setError("Emri dhe çmimi janë të detyrueshëm.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: form.title,
      price: Number(form.price),
      discountPercentage: Number(form.discount) || 0,
      rating: Number(form.rating) || 0,
      thumbnail: form.image || "https://placehold.co/300x300?text=Produkt",
      reviews: [],
    };

    onAdd(newProduct);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
      <h3 className="sm:col-span-2 font-semibold text-lg">Krijo produkt të ri</h3>

      <input name="title" placeholder="Emri i produktit" value={form.title} onChange={handleChange} className={inputClass} />
      <input name="price" type="number" step="0.01" placeholder="Çmimi ($)" value={form.price} onChange={handleChange} className={inputClass} />
      <input name="discount" type="number" placeholder="Zbritja (%)" value={form.discount} onChange={handleChange} className={inputClass} />
      <input name="rating" type="number" step="0.1" min="0" max="5" placeholder="Rating (0-5)" value={form.rating} onChange={handleChange} className={inputClass} />
      <input name="image" placeholder="URL e fotos" value={form.image} onChange={handleChange} className={`${inputClass} sm:col-span-2`} />

      {error && <p className="sm:col-span-2 text-sm text-red-500">{error}</p>}

      <div className="sm:col-span-2 flex gap-3">
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer">
          Ruaj kartën
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer">
          Anulo
        </button>
      </div>
    </form>
  );
}

export default AddProductForm;