"use client";

interface Service {
  icon: string;
  title: string;
  desc: string;
  price: string;
  features: string[];
  accent: string;
  popular?: boolean;
}

const services: Service[] = [
  {
    icon: "🌐",
    title: "Web App Development",
    desc: "Pembuatan website modern & aplikasi web untuk kebutuhan bisnis dan sistem internal.",
    price: "Start 1.5M IDR",
    features: [
      "Modern UI & responsive design",
      "REST API integration",
      "Admin dashboard system",
      "Authentication & role system",
      "SEO optimized structure",
    ],
    accent: "from-blue-500 to-cyan-500",
  },
  {
    icon: "🛒",
    title: "E-Commerce System",
    desc: "Sistem toko online lengkap dengan payment, order management, dan automation.",
    price: "Start 3.5M IDR",
    features: [
      "Shopping cart & checkout system",
      "Payment gateway integration",
      "Order & inventory management",
      "Admin analytics dashboard",
      "WhatsApp automation",
    ],
    accent: "from-violet-500 to-purple-500",
    popular: true,
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    desc: "Aplikasi Android & iOS untuk memperluas ekosistem digital bisnis Anda.",
    price: "Start 8M IDR",
    features: [
      "Cross-platform development",
      "Clean UI/UX implementation",
      "Push notification system",
      "API integration backend",
      "Performance optimization",
    ],
    accent: "from-orange-500 to-pink-500",
  },
  {
    icon: "⚙️",
    title: "Business System",
    desc: "Sistem internal untuk operasional seperti kasir, HR, inventory, dan workflow.",
    price: "Start 5M IDR",
    features: [
      "Role-based access control",
      "Financial & inventory system",
      "Data reporting & analytics",
      "Export Excel / PDF",
      "Custom business workflow",
    ],
    accent: "from-emerald-500 to-teal-500",
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            What I Build
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-4">
            Development Services
          </h2>

          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Saya membangun sistem digital modern — dari web app, mobile app,
            hingga business automation system yang scalable.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service) => (
            <div
              key={service.title}
              className="relative bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Popular badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-500 to-purple-500 text-white text-[10px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  ⭐ Most Used
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center text-2xl mb-4`}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {service.title}
              </h3>

              {/* Desc */}
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                {service.desc}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <span
                      className={`w-4 h-4 rounded-full bg-gradient-to-br ${service.accent} flex items-center justify-center text-white text-xs flex-shrink-0`}
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Price + CTA */}
              <div className="border-t border-slate-100 pt-4">
                <div className="text-slate-400 text-xs mb-1">Starting Price</div>
                <div className="text-lg font-extrabold text-slate-900 mb-3">
                  {service.price}
                </div>

                <a
                  href="#kontak"
                  className={`block text-center text-sm font-semibold py-2.5 rounded-xl bg-gradient-to-r ${service.accent} text-white transition hover:opacity-90`}
                >
                  Discuss Project
                </a>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}