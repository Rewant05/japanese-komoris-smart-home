import Image from "next/image";

export function CinematicHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#111111]">
      {/* Background Image - CSS animation instead of framer-motion */}
      <div className="absolute inset-0 opacity-70 animate-hero-bg">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=60&w=1920&auto=format&fit=crop"
          alt="モダンな日本の建築の外観"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={60}
          className="object-cover"
        />
      </div>
      
      {/* Overlay Gradient - single combined gradient instead of two layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/80"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 max-w-6xl mx-auto">
        <div className="mb-10 relative flex flex-col items-center animate-hero-title">
          <span className="text-wood/80 text-xs tracking-[0.6em] font-sans uppercase mb-6 block">
            京都スマートリビング
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-serif text-background tracking-widest leading-none">
            コウモリ
          </h1>
        </div>
        
        <div className="flex items-center gap-6 mb-20 animate-hero-subtitle">
          <div className="h-[1px] w-12 md:w-32 bg-wood/50"></div>
          <p className="text-xl md:text-3xl text-background/95 font-serif font-light tracking-[0.4em]">
            静寂を、デザインする。
          </p>
          <div className="h-[1px] w-12 md:w-32 bg-wood/50"></div>
        </div>
        
        <div className="animate-hero-cta">
          <button className="group relative px-10 py-5 overflow-hidden border border-background/20 text-background tracking-widest hover:border-wood transition-colors duration-500 flex items-center gap-6 bg-black/20 rounded-sm">
            <span className="relative z-10 font-sans text-sm uppercase font-light">邸宅を見る</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 group-hover:translate-x-2 transition-transform duration-500 text-wood">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
            <div className="absolute inset-0 bg-background/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 animate-hero-scroll">
        <span className="text-background/50 text-[10px] tracking-[0.4em] mb-4 font-sans uppercase">スクロール</span>
        <div className="w-[1px] h-24 bg-background/20 overflow-hidden relative">
          <div className="w-full h-full bg-wood origin-top animate-scroll-line"></div>
        </div>
      </div>
    </section>
  );
}
