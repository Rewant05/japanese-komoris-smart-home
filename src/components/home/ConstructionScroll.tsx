"use client";

import Image from "next/image";

export function ConstructionScroll() {
  return (
    <section className="py-16 bg-background relative">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        
        {/* Text Content */}
        <div className="w-full md:w-1/3">
          <h2 className="text-3xl md:text-5xl font-serif mb-8 text-foreground">構築プロセス</h2>
          
          <div className="space-y-12">
            <div className="animate-fade-in-up" style={{ animationDelay: "0s" }}>
              <h3 className="text-xl font-serif text-wood mb-2">01. 伝統的骨組み</h3>
              <p className="text-foreground/70 tracking-widest text-sm leading-relaxed">
                国産ヒノキを使用した強靭な構造体。職人の手による伝統工法が基礎を作ります。
              </p>
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-xl font-serif text-moss mb-2">02. スマートインフラ</h3>
              <p className="text-foreground/70 tracking-widest text-sm leading-relaxed">
                壁の内側に張り巡らされるIoTセンサーとAIネットワーク。見えない技術が家を呼吸させます。
              </p>
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <h3 className="text-xl font-serif text-charcoal mb-2">03. 仕上げの美</h3>
              <p className="text-foreground/70 tracking-widest text-sm leading-relaxed">
                自然素材を用いた外観。テクノロジーの存在を感じさせない、静謐な佇まいが完成します。
              </p>
            </div>
          </div>
        </div>

        {/* Visual Assembly */}
        <div className="w-full md:w-2/3 aspect-square max-h-[600px] relative bg-foreground/5 rounded-sm p-8 flex items-center justify-center overflow-hidden">
          
          {/* Layer 1: Structure */}
          <div className="absolute inset-8 border-4 border-wood/40 flex items-center justify-center flex-col gap-4 animate-fade-in-up">
            <div className="w-full h-1/3 border-b-4 border-wood/40"></div>
            <div className="w-full h-1/3 border-b-4 border-wood/40"></div>
            <div className="absolute top-0 bottom-0 left-1/3 w-1 bg-wood/40"></div>
            <div className="absolute top-0 bottom-0 right-1/3 w-1 bg-wood/40"></div>
          </div>

          {/* Layer 2: Smart Systems */}
          <div className="absolute inset-12 pointer-events-none animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="w-full h-full relative">
              <svg className="w-full h-full text-moss/50" viewBox="0 0 100 100">
                <circle cx="20" cy="20" r="3" fill="currentColor" />
                <circle cx="80" cy="20" r="3" fill="currentColor" />
                <circle cx="50" cy="50" r="4" fill="currentColor" />
                <circle cx="20" cy="80" r="3" fill="currentColor" />
                <circle cx="80" cy="80" r="3" fill="currentColor" />
                <path d="M20 20 L50 50 L80 20 M20 80 L50 50 L80 80" stroke="currentColor" strokeWidth="0.5" fill="none" />
              </svg>
            </div>
          </div>

          {/* Layer 3: Exterior */}
          <div className="absolute inset-4 shadow-2xl animate-fade-in" style={{ animationDelay: "1s" }}>
            <Image
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2000&auto=format&fit=crop"
              alt="完成した外観"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
          
        </div>
      </div>
    </section>
  );
}
