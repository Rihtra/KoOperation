export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socials = ["Instagram", "GitHub", "LinkedIn"];

  const services = [
    "Web Application Development",
    "E-Commerce System",
    "Mobile App Development",
    "Business System / Internal Tools",
  ];

  const navigation = [
    { label: "Portfolio", href: "#portofolio" },
    { label: "Pricing", href: "#harga" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#kontak" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-6">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="text-2xl font-extrabold text-white">
              Ko<span className="text-blue-400">Operation</span>
            </a>

            <p className="mt-3 text-sm leading-relaxed max-w-sm">
              Solo developer yang fokus membangun website, web app, dan sistem digital
              modern untuk membantu bisnis berkembang di dunia digital.
            </p>

            {/* Socials */}
            <div className="flex gap-3 mt-5">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {services.map((item) => (
                <li key={item}>
                  <a
                    href="#layanan"
                    className="hover:text-blue-400 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">

          <span>
            © {currentYear} KoOperation. All rights reserved.
          </span>

          <span>
            Built & shipped by a solo developer 🇮🇩
          </span>

        </div>

      </div>
    </footer>
  );
}