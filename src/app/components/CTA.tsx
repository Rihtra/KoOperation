export default function CTA() {
  const waNumber = "6281234567890"; // ganti nomor kamu
  const waMessage = encodeURIComponent(
    "Halo KoOperation, saya ingin konsultasi untuk pembuatan website / sistem. Bisa dibantu penjelasannya?"
  );

  const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

  return (
    <section
      id="kontak"
      className="py-24 bg-gradient-to-br from-blue-600 to-blue-800"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Icon */}
        <div className="text-6xl mb-6">🚀</div>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
          Punya Ide System atau Website?
          <br />
          Yuk Diskusi Bareng
        </h2>

        {/* Subtitle */}
        <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Konsultasi langsung dengan developer (tanpa perantara). 
          Ceritakan kebutuhan kamu, nanti aku bantu arahkan solusi yang paling cocok.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-blue-700 font-bold px-8 py-4 rounded-2xl text-lg hover:bg-blue-50 transition-all duration-200 hover:scale-105 hover:shadow-xl"
          >
            💬 Chat WhatsApp
          </a>

          <a
            href="mailto:hello@kooperation.id"
            className="bg-white/10 border border-white/30 text-white font-bold px-8 py-4 rounded-2xl text-lg hover:bg-white/20 transition-all duration-200 hover:scale-105"
          >
            📧 Email Saya
          </a>

        </div>

        {/* Info kontak */}
        <div className="flex flex-col sm:flex-row justify-center gap-8 text-blue-200 text-sm">

          <div className="flex items-center gap-2 justify-center">
            <span>📍</span>
            <span>Bengkalis, Riau</span>
          </div>

          <div className="flex items-center gap-2 justify-center">
            <span>⏰</span>
            <span>Senin – Sabtu, 08.00 – 21.00 WIB</span>
          </div>

          <div className="flex items-center gap-2 justify-center">
            <span>⚡</span>
            <span>Respon cepat (±1 jam)</span>
          </div>

        </div>
      </div>
    </section>
  );
}