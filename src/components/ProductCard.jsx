import { Star, Heart } from "lucide-react";

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <button className="absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow-md transition hover:scale-110">
          <Heart className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {product.category}
          </span>

          <div className="flex items-center gap-1 text-sm text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-medium text-slate-700">{product.rating}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>

        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-bold text-slate-900">
            {formatRupiah(product.price)}
          </p>

          <button
            onClick={() => onAddToCart(product)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
