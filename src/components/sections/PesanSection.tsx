"use client";

import { useState } from "react";

const messages = [
  {
    emoji: "🌸",
    from: "Dari yang bikin website ini",
    text: "Hana, website ini dibuat karena kamu tuh beneran orang yang worth it banget buat dirayain! Semua keunikan kamu, kelucuan kamu, dan tingkah kamu perlu di abadikan💕",
    color: "from-pink-400 to-rose-400",
  },
  {
    emoji: "👀🫧",
    from: "Awal Bertemu",
    text: "Pangeran nggak pernah nyangka bisa ketemu kamu dengan cara sesederhana itu, bangun tidur, iseng scroll TikTok, lalu tanpa sengaja nemu kamu lagi live bareng teman kamu. Kadang hal paling nggak terduga justru jadi hal yang paling berkesan. 😂🥟",
    color: "from-rose-400 to-pink-500",
  },
  {
    emoji: "🪐✨",
    from: "Kedepannya kita gimana ya",
    text: "“Sekarang, kalimat yang selalu muncul di benakku cuma satu: kedepannya kita bakal gimana ya? Apa kita masih bisa terus sedekat ini, saling menemukan hal-hal baru yang belum pernah kita rasakan sebelumnya… atau justru perlahan jadi asing satu sama lain?",
    color: "from-pink-400 to-rose-400",
  },
  {
    emoji: "🌙💗",
    from: "Jangan pernah takut untuk membuka Lembaran Baru",
    text: "Mungkin aku cuma mau ngingetin, kalau membuka lembaran baru itu nggak semenakutkan yang dibayangin. Apalagi kalau akhirnya dipertemukan sama seseorang yang bisa bikin kita jauh lebih bahagia, itu rasanya seperti hadiah terindah dari Tuhan. 💗",
    color: "from-pink-300 to-rose-500",
  },
  {
    emoji: "🤴🏻",
    from: "Pangeran",
    text: "Jangan lupain aku yaa, Pangeran Rangga Adidarma, pria yang tanpa sengaja masuk ke live kamu cuma karena iseng pengen dirate IG nya dengan harapan sederhana semoga kamu notice keberadaanku. Lucu ya, dari hal sesederhana itu ternyata bisa menghadirkan banyak rasa yang nggak pernah dibayangin sebelumnya. Pria yang gengsinya tinggi dan badannya juga tinggi ini hahaha, yang awalnya hidupnya cuma dipenuhi formalitas dan kesibukan, perlahan mulai mencair karena kehadiran kamu. Terima kasih ya, sudah sempat mewarnai sebagian kecil dari cerita hidup Pangeran, dan semoga ke depannya kamu selalu dikelilingi orang-orang baik, dicintai dengan tulus, dan dipertemukan dengan banyak hal indah yang memang pantas kamu dapetin.✨",
    color: "from-pink-400 to-rose-400",
  },
];

export default function PesanSection() {
  const [revealed, setRevealed] = useState<number[]>([]);
  const [allRevealed, setAllRevealed] = useState(false);

  const revealMessage = (i: number) => {
    if (!revealed.includes(i)) {
      const newRevealed = [...revealed, i];
      setRevealed(newRevealed);
      if (newRevealed.length === messages.length) {
        setAllRevealed(true);
      }
    }
  };

  const revealAll = () => {
    setRevealed(messages.map((_, i) => i));
    setAllRevealed(true);
  };

  return (
    <section id="pesan" className="py-20 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='20'%3E%E2%99%A5%3C/text%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-pink-100 text-pink-600 font-cute font-bold text-sm px-4 py-1 rounded-full mb-4">
            💌 Khusus Buat Hana
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-pink-500 mb-4">
            Pesan dari Pangeran 💌
          </h2>
          <p className="text-pink-400 font-cute max-w-xl mx-auto">
            Klik amplop-amplop di bawah untuk buka pesannya satu per satu ya! 
            Ada <strong>{messages.length} pesan</strong> yang udah disiapkan khusus buat kamu~ 🌸
          </p>

          {!allRevealed && (
            <button
              onClick={revealAll}
              className="mt-4 text-sm text-pink-400 underline font-cute hover:text-pink-600 transition-colors"
            >
              Buka semua sekaligus →
            </button>
          )}
        </div>

        {/* Envelope cards */}
        <div className="space-y-5 mb-16">
          {messages.map((msg, i) => {
            const isOpen = revealed.includes(i);
            return (
              <div
                key={i}
                onClick={() => revealMessage(i)}
                className={`relative cursor-pointer transition-all duration-500 ${
                  isOpen ? "" : "hover:scale-[1.01]"
                }`}
              >
                {!isOpen ? (
                  /* Closed envelope */
                  <div className="bg-gradient-to-br from-pink-100 to-pink-50 border-2 border-dashed border-pink-300 rounded-3xl p-6 flex items-center gap-5">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg flex-shrink-0">
                      💌
                    </div>
                    <div>
                      <p className="font-display text-pink-500 text-xl">Pesan #{i + 1}</p>
                      <p className="text-pink-400 text-sm font-cute">{msg.from}</p>
                      <p className="text-pink-300 text-xs font-cute mt-1">Klik untuk buka! 🎀</p>
                    </div>
                    <div className="ml-auto text-3xl animate-float">
                      {msg.emoji}
                    </div>
                  </div>
                ) : (
                  /* Opened envelope */
                  <div className={`bg-gradient-to-br ${msg.color} rounded-3xl p-6 shadow-xl text-white animate-fade-up`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{msg.emoji}</span>
                      <div>
                        <p className="font-display text-xl">{msg.from}</p>
                        <p className="text-white/70 text-xs font-cute">💌 Dibuka!</p>
                      </div>
                      <div className="ml-auto bg-white/20 px-3 py-1 rounded-full text-sm font-cute">
                        #{i + 1}
                      </div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                      <p className="font-cute leading-relaxed text-sm sm:text-base">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final big message */}
        {allRevealed && (
          <div className="text-center animate-fade-up">
            <div className="bg-gradient-to-br from-pink-500 via-rose-400 to-pink-400 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                <div className="text-6xl mb-6 animate-heartbeat">💗</div>
                <h3 className="font-display text-3xl sm:text-4xl mb-4">
                  Untuk Alya Hana Tamira
                </h3>
                <p className="font-cute text-white/90 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base mb-6">
                  Kamu adalah gadis yang luar biasa. Dari kebiasaan pangsit Jumatmu, podcast sebelum tidur, 
                  rajutan pertamamu, koleksi photobooth, lego yang dirakit dengan sabar, drakor yang ditonton 
                  maraton — semua itu membentuk kamu jadi sosok yang <strong>unik, seru, dan nggak tergantikan</strong>. ✨
                </p>
                <p className="font-cute text-white/90 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base mb-8">
                  Website ini dibuat dengan penuh cinta dan rasa sayang. Semoga setiap kali kamu buka 
                  website ini, kamu ingat betapa berharganya kamu! 🌸💕
                </p>

                {/* Sticker row */}
                <div className="flex flex-wrap items-center justify-center gap-3 text-2xl sm:text-3xl">
                  {["🌸", "💕", "✨", "🎀", "🥟", "🎧", "🧶", "📸", "🤖", "🎬", "💗", "⭐"].map((e, i) => (
                    <span
                      key={i}
                      className="inline-block"
                      style={{
                        animation: `float ${2 + (i % 3) * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Not all revealed hint */}
        {!allRevealed && (
          <div className="text-center mt-8">
            <p className="text-pink-400 font-cute text-sm">
              {revealed.length === 0
                ? "Yuk, mulai buka pesannya! Klik amplop di atas~ 👆"
                : `${revealed.length} dari ${messages.length} pesan sudah dibuka. Lanjut buka yang lain! 💕`}
            </p>
            <div className="flex justify-center gap-2 mt-3">
              {messages.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    revealed.includes(i) ? "bg-pink-500 scale-125" : "bg-pink-200"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
