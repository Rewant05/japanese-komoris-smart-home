"use client";

import { useState } from "react";
import Image from "next/image";

export function DayNightToggle() {
  const [isNight, setIsNight] = useState(false);

  return (
    <section 
      className={`py-16 transition-colors duration-1000 ease-in-out relative overflow-hidden ${
        isNight ? "bg-[#1A1A24] text-white" : "bg-background text-foreground"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif mb-6 transition-colors duration-1000">光のうつろい</h2>
          <p className={`tracking-widest text-sm md:text-base max-w-2xl mx-auto transition-colors duration-1000 ${isNight ? "text-white/70" : "text-foreground/70"}`}>
            時間帯に合わせて、家全体が呼吸するように照明と環境を自動調節します。
          </p>
        </div>

        <button
          onClick={() => setIsNight(!isNight)}
          className={`flex items-center gap-4 px-8 py-4 rounded-full border transition-all duration-500 hover:scale-105 ${
            isNight 
              ? "border-white/20 bg-white/5 hover:bg-white/10" 
              : "border-foreground/20 bg-foreground/5 hover:bg-foreground/10"
          }`}
        >
          <div className="relative w-6 h-6">
            {/* Sun icon */}
            <div className={`absolute inset-0 transition-all duration-500 ${isNight ? "opacity-0 -rotate-90" : "opacity-100 rotate-0"}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500">
                <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
              </svg>
            </div>
            {/* Moon icon */}
            <div className={`absolute inset-0 transition-all duration-500 ${isNight ? "opacity-100 rotate-0" : "opacity-0 rotate-90"}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-300">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
              </svg>
            </div>
          </div>
          <span className="font-serif tracking-widest">{isNight ? "夜のモード" : "昼のモード"}</span>
        </button>

        <div className="mt-16 w-full max-w-4xl aspect-[16/9] relative rounded-sm overflow-hidden shadow-2xl">
          <div className={`absolute inset-0 transition-opacity duration-1000 ${isNight ? "opacity-0" : "opacity-100"}`}>
            <Image
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop"
              alt="昼のインテリア"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div className={`absolute inset-0 transition-opacity duration-1000 ${isNight ? "opacity-100" : "opacity-0"}`}>
            <Image
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop"
              alt="夜のインテリア"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
