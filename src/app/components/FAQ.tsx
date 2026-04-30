"use client";

import { useState } from "react";

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Berapa lama proses pembuatan website?",
    a: "Tergantung paket yang dipilih. Website company profile (Starter) biasanya selesai dalam 5-7 hari kerja. Toko online (Business) 10-14 hari kerja. Untuk aplikasi mobile atau sistem custom, kami akan estimasi setelah konsultasi.",
  },
  {
    q: "Apakah saya bisa request desain sesuai keinginan?",
    a: "Tentu! Kami akan minta referensi desain atau warna brand Anda sebelum mulai. Setiap paket sudah termasuk revisi — Starter 2x, Business 5x, Enterprise unlimited.",
  },
  {
    q: "Bagaimana sistem pembayarannya?",
    a: "Pembayaran dibagi 2 tahap: 50% di awal sebagai tanda jadi, 50% setelah website selesai dan Anda puas. Kami tidak minta pelunasan sebelum hasil jadi.",
  },
  {
    q: "Apakah website saya bisa dikelola sendiri setelah jadi?",
    a: "Ya! Kami akan training Anda cara update konten, tambah produk, dan kelola website sendiri. Kami juga sediakan dokumentasi dan video panduan.",
  },
  {
    q: "Bagaimana kalau website bermasalah setelah selesai?",
    a: "Semua paket sudah termasuk garansi bug fix 30 hari setelah serah terima. Paket Business dapat support 3 bulan, Enterprise 6 bulan. Di luar garansi, kami tetap siap bantu dengan biaya maintenance.",
  },
  {
    q: "Apakah bisa cicil atau bayar bertahap?",
    a: "Untuk proyek di atas 5 juta, kami bisa diskusikan skema cicilan 3 tahap. Hubungi kami untuk negosiasi lebih lanjut.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Ada Pertanyaan?
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-4">
            FAQ
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Pertanyaan yang sering ditanyakan oleh calon klien kami.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                open === i ? "border-blue-200 shadow-md" : "border-slate-100"
              }`}
            >
              {/* Question */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-semibold text-base pr-4 ${open === i ? "text-blue-600" : "text-slate-800"}`}>
                  {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    open === i
                      ? "bg-blue-600 text-white rotate-45"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  +
                </span>
              </button>

              {/* Answer */}
              {open === i && (
                <div className="px-6 pb-6">
                  <p className="text-slate-500 leading-relaxed text-sm">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}