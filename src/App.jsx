import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Products from "./components/ProductSection";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar cartCount={cartCount} />
      <Hero />
      <Features />
      <Products onAddToCart={handleAddToCart} />
      <Footer />
    </div>
  );
}
