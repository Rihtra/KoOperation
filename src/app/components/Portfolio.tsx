"use client";

import { useState } from "react";

interface Project {
  title: string;
  category: string;
  desc: string;
  tech: string[];
  color: string;
  emoji: string;
}

type Filter = "Semua" | "Web App" | "E-Commerce" | "System";

const projects: Project[] = [
  {
    title: "Inventory Management System",
    category: "Web App",
    desc: "Real-time inventory system dengan dashboard analytics dan stock automation.",
    tech: ["Next.js", "Tailwind"],
    color: "from-orange-400 to-red-400",
    emoji: "📊",
  },
  {
    title: "E-Commerce Platform",
    category: "E-Commerce",
    desc: "Full e-commerce system dengan payment gateway dan order management.",
    tech: ["Laravel", "MySQL", "Midtrans"],
    color: "from-purple-400 to-violet-500",
    emoji: "🧾",
  },
  {
    title: "Clinic Management System",
    category: "System",
    desc: "Digital system untuk pasien, antrian, dan rekam medis klinik.",
    tech: ["React Native", "Node.js"],
    color: "from-emerald-400 to-teal-500",
    emoji: "🏥",
  },
  {
    title: "Retail POS System",
    category: "System",
    desc: "POS system modern untuk transaksi retail dan laporan penjualan.",
    tech: ["Next.js", "Prisma", "Midtrans"],
    color: "from-blue-400 to-cyan-400",
    emoji: "🛒",
  },
  {
    title: "Workshop Management System",
    category: "System",
    desc: "Sistem operasional bengkel: service, sparepart, dan finance tracking.",
    tech: ["React", "Express", "MySQL"],
    color: "from-slate-500 to-slate-700",
    emoji: "🔧",
  },
  {
    title: "Booking System",
    category: "Web App",
    desc: "Online booking system dengan scheduling dan WhatsApp notification.",
    tech: ["Next.js", "Tailwind"],
    color: "from-pink-400 to-rose-400",
    emoji: "📅",
  },
];

const filters: Filter[] = ["Semua", "Web App", "E-Commerce", "System"];

export default function Portfolio() {
  const [active, setActive] = useState<Filter>("Semua");

  const filtered =
    active === "Semua"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section id="portofolio" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Selected Work
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-4">
            System & Web Projects
          </h2>

          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Beberapa sistem, web app, dan platform yang saya bangun dari nol —
            fokus ke performance, scalability, dan clean architecture.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === f
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filtered.map((project) => (
            <div
              key={project.title}
              className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >

              {/* Thumbnail */}
              <div
                className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center text-6xl`}
              >
                {project.emoji}
              </div>

              {/* Content */}
              <div className="p-5">

                <div className="mb-2">
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  {project.title}
                </h3>

                <p className="text-slate-500 text-sm mb-4 leading-relaxed">
                  {project.desc}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-500 mb-4">
            Punya ide system atau web app yang ingin dibangun?
          </p>

          <a
            href="#kontak"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-2xl transition-all duration-200 hover:scale-105"
          >
            Let’s Build It →
          </a>
        </div>

      </div>
    </section>
  );
}