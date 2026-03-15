"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Flame } from "lucide-react";

const categories = ["All", "Antipasti", "Pasta", "Pizza", "Secondi", "Desserts"];

const menuItems = [
  {
    name: "Bruschetta Classica",
    description: "Grilled bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil",
    price: "12",
    category: "Antipasti",
    popular: false,
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Burrata e Prosciutto",
    description: "Creamy burrata cheese with aged prosciutto di Parma and arugula",
    price: "18",
    category: "Antipasti",
    popular: true,
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Spaghetti Carbonara",
    description: "Classic Roman pasta with guanciale, pecorino romano, eggs, and black pepper",
    price: "22",
    category: "Pasta",
    popular: true,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Pappardelle al Ragù",
    description: "Wide ribbon pasta with slow-cooked Bolognese meat sauce, 8-hour simmer",
    price: "24",
    category: "Pasta",
    popular: false,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Truffle Tagliatelle",
    description: "Fresh egg pasta with black truffle cream sauce and parmigiano reggiano",
    price: "28",
    category: "Pasta",
    popular: true,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Margherita DOC",
    description: "San Marzano tomatoes, fresh mozzarella di bufala, basil, wood-fired",
    price: "18",
    category: "Pizza",
    popular: true,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Quattro Formaggi",
    description: "Four Italian cheeses — mozzarella, gorgonzola, fontina, and parmigiano",
    price: "22",
    category: "Pizza",
    popular: false,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Branzino al Forno",
    description: "Oven-roasted Mediterranean sea bass with lemon, capers, and herbs",
    price: "32",
    category: "Secondi",
    popular: false,
    image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Osso Buco",
    description: "Braised veal shanks in white wine and vegetables with gremolata",
    price: "36",
    category: "Secondi",
    popular: true,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Tiramisu",
    description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
    price: "14",
    category: "Desserts",
    popular: true,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Panna Cotta",
    description: "Silky vanilla bean cream with seasonal berry compote",
    price: "12",
    category: "Desserts",
    popular: false,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Cannoli Siciliani",
    description: "Crispy pastry shells filled with sweet ricotta, pistachios, and chocolate chips",
    price: "10",
    category: "Desserts",
    popular: false,
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=400&auto=format&fit=crop",
  },
];

export default function Menu() {
  const [active, setActive] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filtered =
    active === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <section id="menu" className="section-padding relative">
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-semibold mb-6">
            Our Menu
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-stone-900">
            Taste the <span className="text-gradient">Tradition</span>
          </h2>
          <p className="mt-4 text-lg text-stone-500 max-w-2xl mx-auto">
            Each dish is handcrafted by our chefs using authentic Italian recipes
            and the freshest seasonal ingredients.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? "gradient-brand text-white shadow-md shadow-brand-500/25"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, index) => (
            <motion.div
              key={item.name}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="card overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {item.popular && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500 text-white text-xs font-semibold">
                    <Flame className="w-3 h-3" />
                    Popular
                  </div>
                )}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-sm">
                  <span className="text-lg font-bold text-stone-900">
                    ${item.price}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-stone-900">
                    {item.name}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-stone-500 leading-relaxed">
                  {item.description}
                </p>
                <span className="inline-block mt-3 text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}