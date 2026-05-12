export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-pink-600 to-rose-500 text-white py-12 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        {/* Logo */}
        <div className="mb-6">
          <div className="text-5xl mb-3 animate-heartbeat">🌸</div>
          <h3 className="font-display text-3xl mb-2">Alya Hana Tamira</h3>
          <p className="text-pink-100 font-cute text-sm">
            Wanita dengan beribu tingkah lucu yang membuat warna hidupku cukup berwarna 💕
          </p>
        </div>

        {/* Quick nav */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {[
            { label: "Beranda 🏠", href: "#beranda" },
            { label: "About ✨", href: "#about" },
            { label: "Pesan 💌", href: "#pesan" },
            { label: "Galeri 📸", href: "#galeri" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-cute font-semibold text-sm text-pink-100 hover:text-white transition-colors underline underline-offset-2"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Fun facts row */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {[
            "🥟 Pangsit Lover",
            "🎧 Podcast Sleeper",
            "🎵 Kahitna Fan",
            "🧶 Rajut Newbie",
            "📸 Photobooth Collector",
            "🤖 LEGO Builder",
            "📺 Drakor Addict",
            "🏊 Ex-Swimmer",
          ].map((badge) => (
            <span
              key={badge}
              className="bg-white/15 px-3 py-1 rounded-full text-xs font-cute"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-6">
          <p className="text-pink-100 font-cute text-sm">
            Dibuat dengan <span className="animate-heartbeat inline-block">💗</span> untuk{" "}
            <strong>Alya Hana Tamira</strong>
          </p>
          <p className="text-pink-200/70 font-cute text-xs mt-1">
            🌸 Lahir 6 Januari 2009 · 155 cm · Pangsit Jumat · Podcast Malam 🌸
          </p>
        </div>
      </div>
    </footer>
  );
}
