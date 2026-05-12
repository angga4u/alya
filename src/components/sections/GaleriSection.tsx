"use client";

import { useState } from "react";
import Image from "next/image";

const galleryImages = [
  {
    src: "images/3.jpeg",
    placeholder: "/images/hana-1.jpg",
    caption: "Photo 1 ",
    desc: "ini foto yang pertama lucuu karena senyumnya juga keliatan manis jadi aku kasih rate 10/10 💕",
    tag: "Alya Hana Tamira",
    emoji: "🌸",
    rotate: "-2deg",
    size: "large",
  },
  {
    src: "images/1.jpeg",
    placeholder: "/images/hana-2.jpg",
    caption: "Photo 2",
    desc: "Beuhh ini juga sangat sangat sangat berdamge yaa meskipun gak senyum but you look so beautiful",
    tag: "Alya Hana Tamira",
    emoji: "🩶",
    rotate: "1.5deg",
    size: "small",
  },
  {
    src: "images/2.jpeg",
    placeholder: "/images/hana-3.jpg",
    caption: "Photo 3",
    desc: "SUMPAH INII ADHVDYUWVDY CANTIKK BANGETTT GILAKKKK!!",
    tag: "Alya Hana Tamira",
    emoji: "😤",
    rotate: "-1deg",
    size: "small",
  },
  {
    src: "images/4.jpeg",
    placeholder: "/images/hana-4.jpg",
    caption: "Photo 4",
    desc: "Ini juga pake roll rambut lucuu bangett keliatan nya tapi sayang kepotong hasilnyaa hehehe",
    tag: "Alya Hana Tamira",
    emoji: "😋",
    rotate: "2deg",
    size: "large",
  },
  {
    src: "images/5.jpeg",
    placeholder: "/images/hana-5.jpg",
    caption: "Photo 5",
    desc: "Ini 4 foto kolase setiap posenya tuh keliatan gemes dan pastinya juga cantik bangett sihh inii",
    tag: "Alya Hana Tamira",
    emoji: "👀",
    rotate: "-1.5deg",
    size: "small",
  },
  {
    src: "images/6.jpeg",
    placeholder: "/images/hana-6.jpg",
    caption: "Photo 6",
    desc: "Ini senada semua yaa sama warna kesukaan kamu jadi ini tuh foto yang paling gemess soalnya serba pink",
    tag: "Alya Hana Tamira",
    emoji: "🩷",
    rotate: "1deg",
    size: "small",
  },
  {
    src: "images/7.jpeg",
    placeholder: "/images/hana-7.jpg",
    caption: "Photo 7",
    desc: "Ini jugaa serba pink dan yahhh tetap sama gemesinnn bangetttt",
    tag: "#KahitnaForever",
    emoji: "🩷",
    rotate: "-2.5deg",
    size: "wide",
  },
  {
    src: "images/8.jpeg",
    placeholder: "/images/hana-8.jpg",
    caption: "MPhoto 8",
    desc: "INI FOTO YANG PANGERAN SUKA BANGET DARI SEKIAN FOTO because you wear blue clothes like the sky, I LIKED💙",
    tag: "Alya Hana Tamira",
    emoji: "💙💙💙",
    rotate: "2.5deg",
    size: "small",
  },
];

export default function GaleriSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const tags = ["all", "#HanaCantik", "#JumatPangsit", "#RajutQueen", "#PhotoboothVibes", "#LEGOisLife", "#DrakorAddict", "#KahitnaForever", "#RetiredSwimmer"];

  const filtered = filter === "all" ? galleryImages : galleryImages.filter(img => img.tag === filter);

  return (
    <section id="galeri" className="py-20 bg-gradient-to-b from-pink-50 to-pink-100 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-pink-200 rounded-full opacity-30 translate-x-1/2" />
      <div className="absolute bottom-20 left-0 w-48 h-48 bg-rose-200 rounded-full opacity-30 -translate-x-1/2" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block bg-pink-200 text-pink-600 font-cute font-bold text-sm px-4 py-1 rounded-full mb-4">
            📸 Foto-foto Hana
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-pink-500 mb-4">
            Galeri Hana 🌸
          </h2>
          <p className="text-pink-400 font-cute max-w-xl mx-auto">
            Memories picture Alya Hana Tamira 📸✨
          </p>
        </div>

        {/* Filter tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-2 rounded-full text-xs font-cute font-bold transition-all duration-300 ${
                filter === tag
                  ? "bg-pink-500 text-white shadow-md shadow-pink-300/50 scale-105"
                  : "bg-white text-pink-500 hover:bg-pink-100 border border-pink-200"
              }`}
            >
              {tag === "all" ? "🌸 Semua" : tag}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((img, i) => (
            <div
              key={i}
              className="break-inside-avoid"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className="polaroid cursor-pointer group"
                style={{ transform: `rotate(${img.rotate})` }}
                onClick={() => setSelected(i)}
              >
                <div className={`relative w-full overflow-hidden bg-pink-100 ${
                  img.size === "large" ? "h-72" : img.size === "wide" ? "h-48" : "h-52"
                }`}>
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-pink-500/0 group-hover:bg-pink-500/20 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      🔍
                    </span>
                  </div>
                </div>
                <div className="pt-3 px-1">
                  <p className="text-center text-sm font-cute font-bold text-pink-600">{img.caption}</p>
                  <p className="text-center text-xs text-pink-400 font-cute mt-1">{img.tag}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😅</div>
            <p className="text-pink-400 font-cute">Nggak ada foto dengan tag itu deh~</p>
          </div>
        )}
      </div>

      {/* Lightbox modal */}
      {selected !== null && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80 bg-pink-100">
              <Image
                src={galleryImages[selected].src}
                alt={galleryImages[selected].caption}
                fill
                className="object-cover"
              />
              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center text-pink-500 hover:bg-pink-50 shadow-md"
              >
                ✕
              </button>
              {/* Nav buttons */}
              <button
                onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + galleryImages.length) % galleryImages.length); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-pink-500 hover:bg-white shadow-md"
              >
                ←
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % galleryImages.length); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-pink-500 hover:bg-white shadow-md"
              >
                →
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{galleryImages[selected].emoji}</span>
                <div>
                  <h3 className="font-cute font-bold text-pink-700 text-lg">{galleryImages[selected].caption}</h3>
                  <span className="text-xs text-pink-400 font-cute">{galleryImages[selected].tag}</span>
                </div>
              </div>
              <p className="text-pink-600 font-cute text-sm leading-relaxed">
                {galleryImages[selected].desc}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer / bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full fill-pink-200/50">
          <path d="M0,20 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
