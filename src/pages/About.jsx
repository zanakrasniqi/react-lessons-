import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Zap, Users, Target, Code, ArrowRight } from "lucide-react";

const stats = [
  { value: "2026", label: "Viti i themelimit" },
  { value: "10k+", label: "Klientë të kënaqur" },
  { value: "500+", label: "Produkte" },
  { value: "24/7", label: "Suport" },
];

const values = [
  {
    icon: Heart,
    title: "Klienti në qendër",
    text: "Çdo vendim e marrim duke menduar si ta bëjmë blerjen më të lehtë dhe më të këndshme për ty.",
  },
  {
    icon: Zap,
    title: "Shpejtësi",
    text: "Nga klikimi i parë deri te konfirmimi i porosisë në email, gjithçka ndodh në pak sekonda.",
  },
  {
    icon: Target,
    title: "Cilësi",
    text: "Zgjedhim me kujdes vetëm produkte me vlerësime të larta dhe çmime të drejta.",
  },
];

const technologies = ["React", "React Router", "Tailwind CSS", "DummyJSON API", "EmailJS", "Lucide Icons"];

function About() {
  return (
    <div className="flex flex-col gap-16">
      <section className="text-center max-w-2xl mx-auto pt-6">
        <span className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-sm font-medium mb-5">
          <ShoppingBag size={16} />
          Rreth DummyStore
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          Ne e bëjmë blerjen online{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
            të thjeshtë
          </span>
        </h1>
        <p className="text-gray-500 text-lg">
          DummyStore është një dyqan online modern, i ndërtuar me React, ku mund të shfletosh
          produkte, t'i ruash të preferuarat dhe të porosisësh me pak klikime.
        </p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-6 text-center">
            <p className="text-3xl font-extrabold text-indigo-600">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="relative">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-500 rounded-3xl p-10 text-white">
            <Users size={40} className="mb-6 opacity-90" />
            <p className="text-2xl font-bold leading-snug">
              "Qëllimi ynë është që çdo klient të gjejë atë që kërkon, shpejt dhe pa stres."
            </p>
            <p className="mt-6 text-indigo-100">Ekipi i DummyStore</p>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Historia jonë</h2>
          <p className="text-gray-600 mb-4">
            DummyStore nisi si një projekt në kursin e React, me idenë për të ndërtuar një dyqan
            të plotë: nga lista e produkteve, te shporta, te porosia me konfirmim në email.
          </p>
          <p className="text-gray-600">
            Sot ka kërkim produktesh, krijim të produkteve të reja, të preferuarat, shportë me
            sasi, kyçje në llogari dhe njoftime për çdo veprim.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Vlerat tona</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value) => (
            <div key={value.title} className="bg-white rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition">
              <div className="bg-indigo-50 text-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <value.icon size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">{value.title}</h3>
              <p className="text-gray-500 text-sm">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-3xl p-10 text-center">
        <div className="inline-flex bg-gray-100 p-3 rounded-xl mb-4">
          <Code size={24} />
        </div>
        <h2 className="text-2xl font-bold mb-2">Ndërtuar me</h2>
        <p className="text-gray-500 mb-6">Teknologjitë që përdorëm për këtë projekt</p>
        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <span key={tech} className="bg-indigo-50 text-indigo-700 font-medium px-4 py-2 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section className="text-center pb-6">
        <h2 className="text-2xl font-bold mb-4">Gati për të blerë?</h2>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition"
        >
          Shiko produktet
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default About;
