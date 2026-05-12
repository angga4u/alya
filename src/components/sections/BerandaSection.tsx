"use client";

import { useState, useEffect } from "react";

const bannerSlides = [
  {
    emoji: "🌸",
    title: "Selamat Datang!",
    subtitle: "di Dunia Mini Alya Hana Tamira",
    desc: "Tempat serba pink, serba lucu, dan serba gemas! 💕",
    bg: "from-pink-400 via-pink-300 to-rose-300",
    accent: "#ff6fa3",
    deco: ["🌸", "💕", "✨", "🎀", "🌺"],
  },
  {
    emoji: "🥟",
    title: "Pangsit Lover Alert!",
    subtitle: "Setiap Jumat = Hari Pangsit Yummy",
    desc: "Karena hidup lebih enak dengan semangkuk pangsit panas~ 🥟✨",
    bg: "from-rose-400 via-pink-300 to-pink-200",
    accent: "#eb2f96",
    deco: ["🥟", "😋", "🍜", "💕", "🌟"],
  },
  {
    emoji: "🎧",
    title: "Podcast & Kahitna Mode",
    subtitle: "No Sepi Allowed!",
    desc: "suara, dan lagunya harus Kahitna dong~ 🎵",
    bg: "from-pink-500 via-pink-300 to-bubblegum",
    accent: "#c41d7f",
    deco: ["🎧", "🎵", "🎶", "💗", "🌙"],
  },
  {
    emoji: "🧶",
    title: "Rajut Queen!",
    subtitle: "Liburan Produktif Level Dewa",
    desc: "Belajar ngerajut pas liburan? Hana emang luar biasa! 🧶💪",
    bg: "from-pink-300 via-rose-300 to-pink-400",
    accent: "#f759a4",
    deco: ["🧶", "🎀", "💅", "🌈", "✨"],
  },
  {
    emoji: "🤖",
    title: "LEGO Master!",
    subtitle: "Ngerakit Lego Penuh Semangat",
    desc: "Dari drakor ke lego, Hana is the queen of everything! 👑",
    bg: "from-pink-200 via-pink-300 to-rose-400",
    accent: "#ff85c0",
    deco: ["🤖", "👑", "💕", "🎮", "⭐"],
  },
];

export default function BerandaSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [floatingItems, setFloatingItems] = useState<{id: number; left: number; delay: number; dur: number; emoji: string}[]>([]);

  useEffect(() => {
    // Generate floating items
    const items = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      dur: 3 + Math.random() * 4,
      emoji: ["🌸", "💕", "✨", "🎀", "🌺", "⭐", "💗"][Math.floor(Math.random() * 7)],
    }));
    setFloatingItems(items);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % bannerSlides.length);
        setIsAnimating(false);
      }, 400);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = bannerSlides[current];

  const goTo = (index: number) => {
    if (index === current) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section id="beranda" className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slide.bg} transition-all duration-700`}
      />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingItems.map((item) => (
          <div
            key={item.id}
            className="absolute text-2xl opacity-30"
            style={{
              left: `${item.left}%`,
              bottom: "-20px",
              animationName: "rise",
              animationDuration: `${item.dur}s`,
              animationDelay: `${item.delay}s`,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
            }}
          >
            {item.emoji}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        
        {/* Big emoji sticker */}
        <div
          className={`text-[120px] mb-4 transition-all duration-400 ${isAnimating ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}
          style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.2))" }}
        >
          {slide.emoji}
        </div>

        {/* Text content */}
        <div className={`text-center transition-all duration-400 ${isAnimating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"}`}>
          <div className="inline-block bg-white/30 backdrop-blur-sm px-4 py-1 rounded-full text-white text-sm font-cute font-bold mb-4 border border-white/40">
            ✨ {slide.subtitle} ✨
          </div>

          <h1 className="font-display text-5xl sm:text-7xl text-white text-glow mb-4 leading-tight drop-shadow-lg">
            {slide.title}
          </h1>

          <p className="text-white/90 text-lg sm:text-xl font-cute font-semibold max-w-md mx-auto mb-8 drop-shadow">
            {slide.desc}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white text-pink-500 font-cute font-bold px-8 py-3 rounded-full hover:bg-pink-50 transition-all hover:scale-105 shadow-lg"
            >
              Kenalan Yuk! 💕
            </button>
            <button
              onClick={() => {
                document.getElementById("galeri")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/60 font-cute font-bold px-8 py-3 rounded-full hover:bg-white/30 transition-all hover:scale-105"
            >
              Lihat Foto 📸
            </button>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-12 flex items-center gap-3">
          {bannerSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-3 bg-white shadow-md"
                  : "w-3 h-3 bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm font-cute animate-bounce flex flex-col items-center gap-1">
          <span>Scroll ke bawah</span>
          <span>↓</span>
        </div>

        {/* Decorative deco row */}
        <div className="absolute top-24 right-4 sm:right-12 flex flex-col gap-3 opacity-70">
          {slide.deco.slice(0, 3).map((d, i) => (
            <span
              key={i}
              className="text-3xl"
              style={{
                animation: `float ${2 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {d}
            </span>
          ))}
        </div>
        <div className="absolute top-24 left-4 sm:left-12 flex flex-col gap-3 opacity-70">
          {slide.deco.slice(3).map((d, i) => (
            <span
              key={i}
              className="text-3xl"
              style={{
                animation: `float ${2.5 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.4}s`,
              }}
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Marquee banner at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/20 backdrop-blur-sm py-2 overflow-hidden border-t border-white/30">
        <div className="marquee-track flex gap-8 whitespace-nowrap">
          {Array(4).fill(null).map((_, i) => (
            <span key={i} className="text-white font-cute font-bold text-sm flex gap-6">
              <span>🌸 ALYA HANA TAMIRA</span>
              <span>💕 PANGSIT LOVER</span>
              <span>🎧 KAHITNA FAN</span>
              <span>🧶 RAJUT QUEEN</span>
              <span>🤖 LEGO MASTER</span>
              <span>📸 PHOTOBOOTH COLLECTOR</span>
              <span>🎬 DRAKOR ENTHUSIAST</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
