"use client";

import { useState } from "react";

type Room = "living" | "bedroom" | "kitchen" | "bath";

const roomData = {
  living: {
    name: "リビングルーム",
    features: [
      { icon: "lightbulb", text: "自然光連動型LED照明" },
      { icon: "speaker", text: "壁面内蔵アコースティックシステム" },
    ],
  },
  bedroom: {
    name: "主寝室",
    features: [
      { icon: "thermometer", text: "睡眠サイクル最適化空調" },
      { icon: "lightbulb", text: "サーカディアンリズム照明" },
    ],
  },
  kitchen: {
    name: "キッチン",
    features: [
      { icon: "thermometer", text: "スマート換気システム" },
      { icon: "shield", text: "漏水・火災自動検知" },
    ],
  },
  bath: {
    name: "バスルーム",
    features: [
      { icon: "thermometer", text: "ヒートショック防止暖房" },
      { icon: "lightbulb", text: "リラクゼーション調光" },
    ],
  },
};

function FeatureIcon({ type }: { type: string }) {
  switch (type) {
    case "lightbulb":
      return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>;
    case "thermometer":
      return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/></svg>;
    case "shield":
      return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>;
    case "speaker":
      return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><circle cx="12" cy="14" r="4"/><line x1="12" x2="12.01" y1="6" y2="6"/></svg>;
    default:
      return null;
  }
}

export function InteractiveFloorPlan() {
  const [activeRoom, setActiveRoom] = useState<Room>("living");

  return (
    <section className="py-16 bg-background overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">見えないテクノロジー</h2>
          <p className="text-foreground/70 tracking-widest text-sm md:text-base max-w-2xl mx-auto">
            日本の伝統的な間取りに、最先端のスマートホーム機能を違和感なく溶け込ませました。
            部屋をタップして、隠された機能をご覧ください。
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Floorplan SVG Mockup */}
          <div className="w-full lg:w-1/2 relative aspect-square max-w-lg mx-auto bg-foreground/5 p-8 rounded-sm">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Living Room */}
              <rect
                x="5" y="45" width="50" height="50"
                fill={activeRoom === "living" ? "var(--moss)" : "var(--background)"}
                stroke="var(--foreground)" strokeWidth="0.5"
                className="cursor-pointer transition-colors duration-500"
                onClick={() => setActiveRoom("living")}
              />
              <text x="30" y="70" textAnchor="middle" fontSize="4" fill="var(--foreground)" className="pointer-events-none font-serif">リビング</text>
              
              {/* Bedroom */}
              <rect
                x="5" y="5" width="40" height="40"
                fill={activeRoom === "bedroom" ? "var(--wood)" : "var(--background)"}
                stroke="var(--foreground)" strokeWidth="0.5"
                className="cursor-pointer transition-colors duration-500"
                onClick={() => setActiveRoom("bedroom")}
              />
              <text x="25" y="25" textAnchor="middle" fontSize="4" fill="var(--foreground)" className="pointer-events-none font-serif">寝室</text>
              
              {/* Kitchen */}
              <rect
                x="55" y="45" width="40" height="30"
                fill={activeRoom === "kitchen" ? "var(--copper)" : "var(--background)"}
                stroke="var(--foreground)" strokeWidth="0.5"
                className="cursor-pointer transition-colors duration-500"
                onClick={() => setActiveRoom("kitchen")}
              />
              <text x="75" y="60" textAnchor="middle" fontSize="4" fill="var(--foreground)" className="pointer-events-none font-serif">キッチン</text>

              {/* Bath */}
              <rect
                x="45" y="5" width="50" height="40"
                fill={activeRoom === "bath" ? "#8FA3A8" : "var(--background)"}
                stroke="var(--foreground)" strokeWidth="0.5"
                className="cursor-pointer transition-colors duration-500"
                onClick={() => setActiveRoom("bath")}
              />
              <text x="70" y="25" textAnchor="middle" fontSize="4" fill="var(--foreground)" className="pointer-events-none font-serif">バスルーム</text>
            </svg>
          </div>

          {/* Details Panel */}
          <div className="w-full lg:w-1/2 h-[300px]">
            <div
              key={activeRoom}
              className="bg-background border border-foreground/10 p-8 shadow-sm h-full flex flex-col justify-center animate-fade-in"
            >
              <h3 className="text-2xl font-serif text-foreground mb-8 border-b border-wood/30 pb-4 inline-block">
                {roomData[activeRoom].name}
              </h3>
              <ul className="space-y-6">
                {roomData[activeRoom].features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-foreground/80">
                    <div className="p-2 bg-foreground/5 rounded-full text-wood">
                      <FeatureIcon type={feature.icon} />
                    </div>
                    <span className="font-sans tracking-wider">{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
