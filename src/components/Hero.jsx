export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20"
    >
      <div className="space-y-6">
        <span className="inline-flex rounded-full bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700">
          New Collection 2026
        </span>

        <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          Belanja Mudah, Modern, dan Responsive.
        </h1>

        <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
          Website e-commerce React dengan tampilan modern, responsif di mobile
          maupun desktop, dan mudah dikembangkan untuk toko online Anda.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#products"
            className="rounded-2xl bg-slate-900 px-6 py-3 text-center font-medium text-white transition hover:bg-slate-700"
          >
            Shop Now
          </a>
          <a
            href="#features"
            className="rounded-2xl border border-slate-300 px-6 py-3 text-center font-medium transition hover:bg-slate-100"
          >
            View Features
          </a>
        </div>
      </div>

      <div className="relative">
        <div className="overflow-hidden rounded-[2rem] bg-white p-4 shadow-2xl ring-1 ring-slate-200">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
            alt="Fashion banner"
            className="h-[320px] w-full rounded-[1.5rem] object-cover sm:h-[420px]"
          />
        </div>

        <div className="absolute -bottom-6 -left-2 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-slate-200 sm:left-6">
          <p className="text-sm text-slate-500">Special Offer</p>
          <h3 className="text-lg font-bold">Diskon Hingga 50%</h3>
        </div>
      </div>
    </section>
  );
}
