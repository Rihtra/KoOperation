"use client";

interface Plan {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  notIncluded: string[];
  color: string;
  popular?: boolean;
  cta: string;
}

const plans: Plan[] = [
  {
    name: "Starter System",
    price: "1.500.000",
    period: "one-time project",
    desc: "Cocok untuk kamu yang butuh website profesional untuk mulai digital presence.",
    features: [
      "Company profile website",
      "Responsive modern UI",
      "Up to 5 pages",
      "WhatsApp integration",
      "Google Maps integration",
      "Basic SEO setup",
      "2x revision",
      "Free .com domain (1 year)",
    ],
    notIncluded: [
      "E-commerce system",
      "Custom backend logic",
      "Mobile app",
    ],
    color: "from-blue-500 to-cyan-500",
    cta: "Start Project",
  },
  {
    name: "Business System",
    price: "3.500.000",
    period: "one-time project",
    desc: "Sistem lengkap untuk jualan online + manajemen operasional bisnis kamu.",
    features: [
      "Everything in Starter",
      "E-commerce system",
      "Payment gateway integration",
      "Product management system",
      "Order & sales dashboard",
      "WhatsApp notification system",
      "Basic CMS / blog",
      "5x revision",
      "Free hosting + domain (1 year)",
      "3 months support",
    ],
    notIncluded: ["Mobile application"],
    color: "from-violet-500 to-purple-600",
    popular: true,
    cta: "Choose Plan",
  },
  {
    name: "Enterprise Solution",
    price: "Custom",
    period: "consultation required",
    desc: "Untuk sistem kompleks, aplikasi custom, dan integrasi bisnis skala lebih besar.",
    features: [
      "Everything in Business",
      "Custom web application",
      "Mobile app (Android & iOS)",
      "Internal business system",
      "API integration",
      "Role-based access control",
      "Analytics dashboard",
      "Unlimited revisions",
      "Dedicated support",
      "Project consultation",
    ],
    notIncluded: [],
    color: "from-orange-500 to-pink-500",
    cta: "Talk to Me",
  },
];

export default function Pricing() {
  return (
    <section id="harga" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Simple Pricing
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-4">
            Project Packages
          </h2>

          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Pilih paket sesuai kebutuhan. Semua dikerjakan langsung oleh developer (no perantara / no ribet).
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-3xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                plan.popular
                  ? "border-violet-200 shadow-xl scale-105"
                  : "border-slate-100 shadow-md"
              }`}
            >

              {/* Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs font-bold px-5 py-1.5 rounded-full">
                  ⭐ Most Requested
                </div>
              )}

              {/* Header */}
              <div
                className={`bg-gradient-to-br ${plan.color} rounded-t-3xl p-6 text-white`}
              >
                <div className="text-lg font-bold mb-1">{plan.name}</div>

                <div className="flex items-end gap-1 mb-1">
                  {plan.price === "Custom" ? (
                    <span className="text-4xl font-extrabold">Custom</span>
                  ) : (
                    <>
                      <span className="text-sm font-medium">Rp</span>
                      <span className="text-4xl font-extrabold">
                        {plan.price}
                      </span>
                    </>
                  )}
                </div>

                <div className="text-white/70 text-sm">{plan.period}</div>

                <p className="text-white/80 text-sm mt-3 leading-relaxed">
                  {plan.desc}
                </p>
              </div>

              {/* Body */}
              <div className="p-6">

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="text-emerald-500 font-bold mt-0.5">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}

                  {plan.notIncluded.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-slate-300 line-through"
                    >
                      <span className="text-slate-300 font-bold mt-0.5">
                        ✕
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#kontak"
                  className={`block text-center font-bold py-3 rounded-2xl transition-all duration-200 hover:scale-105 bg-gradient-to-r ${plan.color} text-white hover:opacity-90`}
                >
                  {plan.cta}
                </a>

              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="text-center mt-12 text-slate-400 text-sm">
          * Semua project dikerjakan langsung oleh saya (solo developer) dengan proses diskusi terlebih dahulu.
          <br />
          Butuh sesuatu yang custom?{" "}
          <a
            href="#kontak"
            className="text-blue-600 hover:underline font-medium"
          >
            Hubungi saya
          </a>{" "}
          aja.
        </div>

      </div>
    </section>
  );
}