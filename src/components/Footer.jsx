export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-block rounded-2xl bg-slate-900 px-3 py-2 text-sm font-bold text-white">
            Shoply
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Website e-commerce responsive berbasis React yang siap Anda
            kembangkan untuk kebutuhan tugas, portofolio, maupun bisnis.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Menu</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>Home</li>
            <li>Products</li>
            <li>Features</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Support</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>Help Center</li>
            <li>Shipping Info</li>
            <li>Returns</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>Email: shoply@example.com</li>
            <li>Phone: +62 812 3456 7890</li>
            <li>Location: Gorontalo, Indonesia</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        © 2026 Shoply. All rights reserved.
      </div>
    </footer>
  );
}
