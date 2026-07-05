import { useState } from "react";
import { ShoppingCart, Menu, X, Search } from "lucide-react";

export default function Navbar({ cartCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-bold text-white">
            Shoply
          </div>
          <span className="hidden text-sm text-slate-500 sm:block">
            Modern E-Commerce
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#home" className="text-sm font-medium hover:text-slate-600">
            Home
          </a>
          <a
            href="#products"
            className="text-sm font-medium hover:text-slate-600"
          >
            Products
          </a>
          <a
            href="#features"
            className="text-sm font-medium hover:text-slate-600"
          >
            Features
          </a>
          <a
            href="#contact"
            className="text-sm font-medium hover:text-slate-600"
          >
            Contact
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-xl border border-slate-200 p-2 hover:bg-slate-100">
            <Search className="h-5 w-5" />
          </button>
          <button className="relative rounded-xl border border-slate-200 p-2 hover:bg-slate-100">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] text-white">
              {cartCount}
            </span>
          </button>
        </div>

        <button
          className="rounded-xl border border-slate-200 p-2 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="space-y-4 px-4 py-4 sm:px-6">
            <a href="#home" className="block text-sm font-medium">
              Home
            </a>
            <a href="#products" className="block text-sm font-medium">
              Products
            </a>
            <a href="#features" className="block text-sm font-medium">
              Features
            </a>
            <a href="#contact" className="block text-sm font-medium">
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
