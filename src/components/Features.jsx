import { Truck, ShieldCheck, RotateCcw, Star } from "lucide-react";

export default function Features() {
  const items = [
    {
      icon: Truck,
      title: "Free Shipping",
      desc: "Gratis ongkir produk tertentu",
    },
    {
      icon: ShieldCheck,
      title: "Secure Payment",
      desc: "Pembayaran lebih aman",
    },
    {
      icon: RotateCcw,
      title: "Easy Returns",
      desc: "Retur produk lebih mudah",
    },
    { icon: Star, title: "Best Quality", desc: "Produk pilihan terbaik" },
  ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-slate-100 p-3">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="features"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="grid gap-8 rounded-[2rem] bg-slate-900 px-6 py-10 text-white lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-sm text-slate-300">Why Choose Us</p>
            <h2 className="mt-3 text-3xl font-bold">
              Cocok untuk toko online modern
            </h2>
            <p className="mt-4 max-w-xl text-slate-300">
              Template ini dibuat dengan React dan Tailwind CSS, sehingga mudah
              dikembangkan menjadi website e-commerce lengkap dengan halaman
              produk, keranjang, checkout, dan dashboard admin.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Responsive mobile, tablet, desktop",
              "Desain modern dan clean",
              "Filter kategori produk",
              "Pencarian produk sederhana",
              "Cart counter interaktif",
              "Mudah dikembangkan ke backend",
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-3xl bg-white/10 p-4 backdrop-blur"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
