"use client";

import { useState, useEffect } from "react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  location: string;
  text: string;
  rating: number;
  emoji: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sari Dewi",
    role: "Owner",
    company: "Food Business System",
    location: "Surabaya",
    text: "Sistem yang dibangun sangat membantu operasional bisnis saya. Sekarang order lebih terorganisir dan semua berjalan otomatis lewat WhatsApp integration.",
    rating: 5,
    emoji: "👩‍🍳",
  },
  {
    name: "Budi Santoso",
    role: "Owner",
    company: "Retail Management System",
    location: "Malang",
    text: "Setelah pakai sistem ini, manajemen stok dan penjualan jadi jauh lebih rapi. Semua laporan sudah otomatis tanpa harus manual lagi.",
    rating: 5,
    emoji: "👨‍💼",
  },
  {
    name: "Rina Kusuma",
    role: "Clinic Manager",
    company: "Healthcare System",
    location: "Bandung",
    text: "Sistem manajemen klinik sangat efisien. Antrian, data pasien, dan rekam medis sekarang jauh lebih terstruktur dan cepat diakses.",
    rating: 5,
    emoji: "👩‍⚕️",
  },
  {
    name: "Agus Prasetyo",
    role: "Workshop Owner",
    company: "Workshop System",
    location: "Yogyakarta",
    text: "Sekarang semua data servis dan stok sparepart tercatat otomatis. Tidak ada lagi data yang tercecer seperti sebelumnya.",
    rating: 5,
    emoji: "👨‍🔧",
  },
  {
    name: "Laras Ayu",
    role: "Business Owner",
    company: "Booking System",
    location: "Semarang",
    text: "Sistem booking online sangat membantu mengurangi no-show. Reminder otomatis membuat jadwal lebih tertata dan efisien.",
    rating: 5,
    emoji: "💇‍♀️",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToNext = () =>
    goTo((current + 1) % testimonials.length);

  const goToPrev = () =>
    goTo((current - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(goToNext, 5000);
    return () => clearInterval(timer);
  }, [current]);

  const t = testimonials[current];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Client Feedback
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4">
            Project Results
          </h2>

          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Beberapa feedback dari sistem dan aplikasi yang telah kami bangun
            untuk berbagai kebutuhan bisnis.
          </p>
        </div>

        {/* Card */}
        <div
          className={`bg-white/10 backdrop-blur border border-white/10 rounded-3xl p-8 md:p-12 text-center transition-all duration-300 ${
            isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          <div className="text-6xl mb-6">{t.emoji}</div>

          {/* Rating */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: t.rating }).map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">★</span>
            ))}
          </div>

          {/* Text */}
          <blockquote className="text-white text-lg md:text-xl leading-relaxed mb-8 italic">
            "{t.text}"
          </blockquote>

          {/* Identity */}
          <div>
            <div className="text-white font-bold text-lg">
              {t.name}
            </div>

            <div className="text-blue-300 text-sm mt-1">
              {t.role} • {t.company} • {t.location}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-8">

          <button
            onClick={goToPrev}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center"
          >
            ←
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all duration-300 ${
                  i === current
                    ? "w-6 h-2.5 bg-blue-400 rounded-full"
                    : "w-2.5 h-2.5 bg-white/30 rounded-full"
                }`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center"
          >
            →
          </button>

        </div>

      </div>
    </section>
  );
}