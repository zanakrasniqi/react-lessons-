import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Sparkles,
  Laptop,
  Shirt,
  Sofa,
  Watch,
  Star,
} from "lucide-react";

const featuredIds = [101, 106, 78, 8];

const features = [
  { icon: Truck, title: "Transport falas", text: "Për çdo porosi, pa minimum" },
  { icon: ShieldCheck, title: "Pagesë e sigurt", text: "Të dhënat tua janë të mbrojtura" },
  { icon: RotateCcw, title: "Kthim 30 ditë", text: "Nuk të pëlqen? E kthen falas" },
  { icon: Headphones, title: "Suport 24/7", text: "Jemi gjithmonë këtu për ty" },
];

const categories = [
  { icon: Laptop, name: "Elektronikë", color: "bg-indigo-50 text-indigo-600" },
  { icon: Watch, name: "Ora", color: "bg-amber-50 text-amber-600" },
  { icon: Shirt, name: "Veshje", color: "bg-pink-50 text-pink-600" },
  { icon: Sofa, name: "Shtëpi", color: "bg-emerald-50 text-emerald-600" },
];

function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const requests = featuredIds.map((id) =>
      fetch(`https://dummyjson.com/products/${id}`).then((res) => res.json())
    );

    Promise.all(requests)
      .then((data) => setFeatured(data))
      .catch(() => setFeatured([]));
  }, []);

  return (
    <div className="flex flex-col gap-20">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-500 text-white px-10 py-16 md:px-16">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl" />

        <div className="relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-3 py-1 rounded-full text-sm mb-5">
              <Sparkles size={16} />
              Koleksioni i ri 2026
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Gjithçka që të duhet, në një vend.
            </h1>
            <p className="text-indigo-100 text-lg mb-8 max-w-md">
              Zbulo produktet më të mira të teknologjisë, modës dhe shtëpisë me zbritje deri në 25%.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition"
              >
                Bli tani
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-white/40 font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition"
              >
                Më shumë për ne
              </Link>
            </div>

            <div className="flex gap-8 mt-10">
              <div>
                <p className="text-3xl font-bold">10k+</p>
                <p className="text-sm text-indigo-200">Klientë</p>
              </div>
              <div>
                <p className="text-3xl font-bold">500+</p>
                <p className="text-sm text-indigo-200">Produkte</p>
              </div>
              <div>
                <p className="text-3xl font-bold flex items-center gap-1">
                  4.8 <Star size={20} className="fill-amber-300 text-amber-300" />
                </p>
                <p className="text-sm text-indigo-200">Vlerësim</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {featured.map((product, index) => (
              <div
                key={product.id}
                className={`bg-white rounded-2xl p-4 shadow-xl hover:-translate-y-1 transition ${
                  index % 2 === 1 ? "mt-8" : ""
                }`}
              >
                <img src={product.thumbnail} alt={product.title} className="w-full h-28 object-contain" />
                <p className="text-gray-800 text-sm font-semibold mt-2 truncate">{product.title}</p>
                <p className="text-indigo-600 font-bold">${product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature) => (
          <div key={feature.title} className="bg-white rounded-2xl p-5 flex items-center gap-4">
            <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
              <feature.icon size={22} />
            </div>
            <div>
              <p className="font-semibold">{feature.title}</p>
              <p className="text-sm text-gray-500">{feature.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Kategoritë</h2>
            <p className="text-gray-500 text-sm">Gjej shpejt atë që kërkon</p>
          </div>
          <Link to="/products" className="text-indigo-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            Shiko të gjitha <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to="/products"
              className="bg-white rounded-2xl p-6 flex flex-col items-center gap-3 hover:shadow-lg hover:-translate-y-1 transition"
            >
              <div className={`p-4 rounded-2xl ${category.color}`}>
                <category.icon size={28} />
              </div>
              <p className="font-semibold">{category.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-900 text-white rounded-3xl px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Regjistrohu dhe merr 10% zbritje</h2>
          <p className="text-gray-400">Kyçu në llogarinë tënde dhe përfundo porosinë e parë sot.</p>
        </div>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 font-semibold px-6 py-3 rounded-xl transition whitespace-nowrap"
        >
          Kyçu tani
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default Home;
