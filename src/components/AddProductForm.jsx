import { useState } from "react";
import { ImagePlus, X } from "lucide-react";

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

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Zgjidh vetëm foto (jpg, png, webp...).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Fotoja duhet të jetë më e vogël se 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm({ ...form, image: reader.result });
      setError("");
    };
    reader.readAsDataURL(file);
  }

  function removeImage() {
    setForm({ ...form, image: "" });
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

      <div className="sm:col-span-2">
        {form.image ? (
          <div className="relative w-40 h-40 border border-gray-200 rounded-xl p-2">
            <img src={form.image} alt="Parapamje" className="w-full h-full object-contain" />
            <button
              type="button"
              onClick={removeImage}
              className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center gap-2 h-40 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition cursor-pointer">
            <ImagePlus size={32} />
            <span className="text-sm font-medium">Kliko për të ngarkuar foto</span>
            <span className="text-xs text-gray-400">PNG, JPG ose WEBP, deri në 2MB</span>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        )}
      </div>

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
