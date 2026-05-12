"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const funFacts = [
  {
    emoji: "🎂",
    label: "Ulang Tahun",
    value: "6 Januari 2009",
    fun: "Scorpio? Capricorn? Sama-sama anak bulan Januari~",
    color: "from-pink-500 to-rose-300",
  },
  {
    emoji: "📏",
    label: "Tinggi Badan",
    value: "155 cm",
    fun: "155 cm = kayaknya kalau kita jalan bareng kamu harus ngelihat keatas terus ya 😂",
    color: "from-pink-300 to-pink-500",
  },
  {
    emoji: "🥟",
    label: "Makanan Favorit",
    value: "Pangsit Yummy 🤤",
    fun: "Setiap Jumat is Pangsit Day. Hari lain? Nunggu Jumat. 😂",
    color: "from-pink-300 to-pink-500",
  },
  {
    emoji: "🎧",
    label: "Teman Tidur",
    value: "Podcast 🎙️",
    fun: "Tidur tanpa podcast = TIDAK BISA. or maybe call with pangeran ",
    color: "from-pink-500 to-rose-300",
  },
];

const hobbies = [
  {
    emoji: "🎵",
    title: "Kahitna Fan",
    desc: "Lagu-lagu Kahitna menemani hari-hari Hana. Cocok banget sama kepribadiannya yang lemah lembut tapi dalam rasanya 💗",
    tag: "#KahitnaForever",
  },
  {
    emoji: "🧶",
    title: "Rajut Newbie",
    desc: "Liburan diisi dengan belajar ngerajut! Produktif banget nih. Mungkin nanti bisa bikinin sesuatu buat pangeran nih? 🐰",
    tag: "#RajutGang",
  },
  {
    emoji: "📸",
    title: "Photobooth Collector",
    desc: "Ngoleksi hasil photobooth adalah seni tersendiri. Setiap strip foto menyimpan kenangan yang tak ternilai! 💕",
    tag: "#PhotoboothVibes",
  },
  {
    emoji: "🤖",
    title: "LEGO Builder",
    desc: "Ngerakit lego itu kayak puzzle tapi lebih gaya. Hana punya kesabaran dan ketelitian yang luar biasa! 🏆",
    tag: "#LEGOisLife",
  },
  {
    emoji: "🎬",
    title: "Drakor Enthusiast",
    desc: "Kita sama sama suka K-Drama yaa hehehe, siap marathon K-Drama berdua! 🇰🇷",
    tag: "#DrakorAddict",
  },
  {
    emoji: "🏊",
    title: "Mantan Swimmer",
    desc: "Dulu suka banget renang, tapi sekarang makin gak suka. Mungkin airnya terlalu dingin? Atau air nya yang semakin tinggi? 😂🏊",
    tag: "#RetiredSwimmer",
  },
];

const photos = [
  {
    src: "/images/3.jpeg",
    caption: "Hana yang cantik 💕",
    rotate: "-3deg",
  },
  {
    src: "images/5.jpeg",
    caption: "Senyum manis~ 🌸",
    rotate: "2deg",
  },
  {
    src: "images/6.jpeg",
    caption: "So cute! ✨",
    rotate: "-2deg",
  },
  {
    src: "images/7.jpeg",
    caption: "Queen! 👑",
    rotate: "3deg",
  },
];

export default function AboutSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeHobby, setActiveHobby] = useState<number | null>(null);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
      setCurrentTime(formatTime(audio.currentTime));
    };
    const onLoadedMetadata = () => {
      setDuration(formatTime(audio.duration));
    };
    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-pink-50 to-white relative overflow-hidden">
      {/* Background deco */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-100 rounded-full opacity-40 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-100 rounded-full opacity-40 translate-x-1/2 translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-pink-100 text-pink-600 font-cute font-bold text-sm px-4 py-1 rounded-full mb-4">
            ✨ About Her ✨
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-pink-500 mb-4">
            Siapa Sih Hana? 🤭
          </h2>
          <p className="text-pink-400 font-cute max-w-xl mx-auto">
            Seorang gadis penuh warna yang hidupnya seseru drama Korea favoritnya!
          </p>
        </div>

        {/* Profile + Fun Facts */}
        <div className="flex flex-col lg:flex-row gap-10 items-start mb-16">
          {/* Profile Card */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-3xl shadow-xl shadow-pink-200/50 overflow-hidden border-4 border-pink-200">
              {/* Profile photo */}
              <div className="relative h-64 bg-gradient-to-br from-pink-300 to-rose-300 overflow-hidden">
                {/* Placeholder - ganti dengan foto Hana */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-2">👧</div>
                    <Image
                      src="/images/8.jpeg"
                      alt="Alya Hana"
                      width={200}
                      height={200}
                    />
                    <p className="text-white/60 text-xs font-cute">(Ganti dengan foto asli)</p>
                  </div>
                </div>
                {/* Sticker decos on photo */}
                <div className="absolute top-3 right-3 text-2xl animate-float">🌸</div>
                <div className="absolute bottom-3 left-3 text-2xl animate-float" style={{ animationDelay: "1s" }}>💕</div>
              </div>

              {/* Profile info */}
              <div className="p-6">
                <div className="text-center mb-4">
                  <h3 className="font-display text-2xl text-pink-600">Alya Hana Tamira</h3>
                  <p className="text-pink-400 font-cute text-sm">🎀 Wanita yang aku kenal dengan kelucuannya 🎀</p>
                </div>

                <div className="space-y-2">
                  {[
                    { icon: "📅", label: "Lahir", val: "6 Jan 2009" },
                    { icon: "📏", label: "Tinggi", val: "155 cm 😂" },
                    { icon: "🎵", label: "Musik", val: "Kahitna 💗" },
                    { icon: "🥟", label: "Food", val: "Pangsit Yummy!" },
                    { icon: "📍", label: "Status", val: "Pernah dicelingkuhin huhuu.." },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-cute">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-pink-400">{item.label}:</span>
                      <span className="text-pink-700 font-semibold">{item.val}</span>
                    </div>
                  ))}
                </div>

                {/* Badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {["🥟 Pangsit Queen", "🎧 Podcast Addict", "📸 Photobooter", "🤖 LEGO Builder"].map((badge) => (
                    <span key={badge} className="text-xs bg-pink-100 text-pink-600 px-2 py-1 rounded-full font-cute font-semibold">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Photo grid small */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {photos.map((photo, i) => (
                <div
                  key={i}
                  className="polaroid cursor-pointer hover:z-10"
                  style={{ transform: `rotate(${photo.rotate})` }}
                >
                  <div className="relative w-full h-24 bg-pink-100 overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.caption}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="text-center text-xs text-pink-500 font-cute mt-1 leading-tight">
                    {photo.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Fun facts + Audio */}
          <div className="flex-1 space-y-6">
            {/* Fun Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {funFacts.map((fact, i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-br ${fact.color} rounded-3xl p-5 text-white cute-card shadow-lg`}
                >
                  <div className="text-4xl mb-2">{fact.emoji}</div>
                  <p className="font-cute text-sm opacity-90 mb-1">{fact.label}</p>
                  <p className="font-cute font-bold text-lg mb-2">{fact.value}</p>
                  <div className="bg-white/20 rounded-2xl px-3 py-2">
                    <p className="text-xs font-cute italic">{fact.fun}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* About description */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h3 className="font-display text-2xl text-pink-500 mb-3">Tentang Hana 🌸</h3>
              <div className="space-y-3 font-cute text-pink-700 text-sm leading-relaxed">
                <p>
                  Hana adalah gadis yang super seru dan penuh semangat! Lahir pada <strong>6 Januari 2009</strong>, 
                  dia adalah salah satu orang yang paling asik yang aku temui saat ini 🌟
                </p>
                <p>
                  Kalau mau tidur, Hana <em>tidak bisa</em> kalau suasana sepi. Solusinya? 
                  Putar podcast sampai ketiduran! 🎧 atau mungkin call dengan pangeran?
                </p>
                <p>
                  Setiap <strong>hari Jumat adalah hari spesial</strong> buat Hana karena itu adalah hari pangsit! 
                  Pangsit Yummy selalu jadi pilihan tetap. Kayaknya kalender Hana isinya cuma "Jumat = Pangsit" 😂🥟
                </p>
                <p>
                  Dulu Hana suka banget renang, tapi makin lama <em>makin nggak suka</em>. 
                  Mungkin karena air kolamnya semakin tinggi hahahaha! 😂
                </p>
              </div>
            </div>

            {/* Audio Player - Kahitna Recommendation */}
            <div className="bg-gradient-to-br from-pink-600 to-rose-500 rounded-3xl p-6 text-white shadow-xl">
              <div className="flex items-start gap-4 mb-5">
                <div className="text-5xl animate-heartbeat">🎵</div>
                <div>
                  <p className="font-cute text-pink-100 text-xs mb-1">🌸 Spesial untuk Hana</p>
                  <h3 className="font-display text-xl">Lyla — Kamu Cantik Kamu Baik</h3>
                  <p className="text-pink-100 text-sm font-cute mt-1">
                    Lagu ini cocok banget sama kamu, Hana! 
                    Jangan di tanya kenapa bisa cocok sama kamu, baca aja judul lagunya 💗
                  </p>
                </div>
              </div>

              {/* Hidden audio element */}
              <audio ref={audioRef} src="/audio/audio.mpeg" preload="metadata" />

              {/* Progress bar */}
              <div className="mb-3">
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-pink-200 mt-1 font-cute">
                  <span>{currentTime}</span>
                  <span>{duration || "0:00"}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.currentTime = 0;
                    setProgress(0);
                  }}
                  className="text-white/70 hover:text-white transition-colors text-xl"
                >
                  ⏮
                </button>

                <button
                  onClick={togglePlay}
                  className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-pink-500 text-2xl hover:scale-105 transition-transform shadow-lg active:scale-95"
                >
                  {isPlaying ? "⏸" : "▶"}
                </button>

                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = Math.min(
                        audioRef.current.duration,
                        audioRef.current.currentTime + 10
                      );
                    }
                  }}
                  className="text-white/70 hover:text-white transition-colors text-xl"
                >
                  ⏭
                </button>
              </div>

              {/* Animated bars when playing */}
              {isPlaying && (
                <div className="flex items-end justify-center gap-1 mt-4 h-8">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-white/60 rounded-full audio-bar"
                      style={{
                        height: `${20 + Math.random() * 80}%`,
                        animation: `wave ${0.4 + Math.random() * 0.6}s ease-in-out infinite alternate`,
                        animationDelay: `${i * 0.05}s`,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Hobbies Grid */}
        <div>
          <div className="text-center mb-8">
            <h3 className="font-display text-3xl text-pink-500 mb-2">Hobi & Kesukaan 🎀</h3>
            <p className="text-pink-400 font-cute text-sm">Hana adalah wanita multi-talented! Klik untuk tau lebih lanjut~</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hobbies.map((hobby, i) => (
              <div
                key={i}
                onClick={() => setActiveHobby(activeHobby === i ? null : i)}
                className={`bg-white rounded-3xl p-6 shadow-lg border-2 cursor-pointer transition-all duration-300 cute-card ${
                  activeHobby === i
                    ? "border-pink-400 shadow-pink-200/50 bg-pink-50"
                    : "border-pink-100 hover:border-pink-300"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">{hobby.emoji}</div>
                  <div>
                    <h4 className="font-cute font-bold text-pink-700 text-lg mb-1">{hobby.title}</h4>
                    <span className="text-xs text-pink-400 font-cute">{hobby.tag}</span>
                  </div>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    activeHobby === i ? "max-h-40 mt-4" : "max-h-0"
                  }`}
                >
                  <p className="text-pink-600 text-sm font-cute leading-relaxed">
                    {hobby.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full fill-white">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes wave {
          from { transform: scaleY(0.3); }
          to { transform: scaleY(1); }
        }
      `}</style>
    </section>
  );
}
