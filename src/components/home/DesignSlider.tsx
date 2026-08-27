"use client";

import { useState, useRef } from "react";
import Image from "next/image";

export function DesignSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <section className="py-16 bg-charcoal text-background">
      <div className="container mx-auto px-6 md:px-12 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif mb-6 text-background">伝統と革新の融合</h2>
        <p className="tracking-widest text-background/70 max-w-2xl mx-auto">
          スライダーを動かして、外観に隠されたスマートホームテクノロジーを比較してください。
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-12">
        <div 
          ref={containerRef}
          className="relative w-full max-w-5xl mx-auto aspect-[16/9] overflow-hidden rounded-sm select-none cursor-ew-resize touch-none"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={onMouseMove}
          onTouchMove={onTouchMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
        >
          {/* Traditional Image (Base) */}
          <div className="absolute inset-0 pointer-events-none">
            <Image
              src="/traditional_japanese_house.jpg"
              alt="伝統的な日本の建築"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute top-6 left-6 bg-black/40 px-4 py-2 z-10">
              <span className="font-serif tracking-widest text-white text-sm">伝統的意匠</span>
            </div>
          </div>

          {/* Modern Image (Clipped) */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{ 
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
              WebkitClipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
            }}
          >
            <Image
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
              alt="モダンなスマートホーム"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute top-6 right-6 bg-white/80 px-4 py-2 text-charcoal z-10">
              <span className="font-serif tracking-widest text-sm">スマートテクノロジー</span>
            </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)]"
            style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-8 h-12 bg-white rounded flex items-center justify-center shadow-lg pointer-events-none border border-black/10">
              <div className="flex gap-1">
                <div className="w-0.5 h-4 bg-charcoal/30"></div>
                <div className="w-0.5 h-4 bg-charcoal/30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
