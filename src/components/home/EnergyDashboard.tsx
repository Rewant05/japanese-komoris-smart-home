export function EnergyDashboard() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">環境との調和</h2>
          <p className="text-foreground/70 tracking-widest text-sm md:text-base max-w-2xl mx-auto">
            コウモリは、自然エネルギーを最大限に活用し、環境負荷を最小限に抑えます。
            AIが家全体のエネルギーフローを常に最適化しています。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {/* Solar Energy Card */}
          <div className="bg-charcoal text-white p-6 rounded-sm shadow-lg flex flex-col hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-center mb-8">
              <span className="font-serif tracking-widest">太陽光発電</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>
            </div>
            <div className="flex-grow flex items-end justify-between">
              <div>
                <div className="text-4xl font-light mb-1">4.2</div>
                <div className="text-xs tracking-widest text-white/60">kW/h 現在の発電量</div>
              </div>
              <div className="w-1 h-8 bg-yellow-400"></div>
            </div>
          </div>

          {/* Water Conservation */}
          <div className="bg-white border border-foreground/10 text-foreground p-6 rounded-sm shadow-sm flex flex-col hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-center mb-8">
              <span className="font-serif tracking-widest">水資源リサイクル</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>
            </div>
            <div className="flex-grow flex items-end justify-between">
              <div>
                <div className="text-4xl font-light mb-1">68</div>
                <div className="text-xs tracking-widest text-foreground/50">% 再利用率</div>
              </div>
              <div className="relative w-8 h-8 rounded-full border-2 border-blue-100 overflow-hidden">
                <div className="absolute inset-0 bg-blue-500" style={{ top: '32%' }}></div>
              </div>
            </div>
          </div>

          {/* Air Quality */}
          <div className="bg-moss/10 border border-moss/20 text-foreground p-6 rounded-sm shadow-sm flex flex-col hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-center mb-8">
              <span className="font-serif tracking-widest text-moss-dark">空気品質</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-moss"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 17 3.5s2.5 3.5-1 8c-1.5 1.9-2.7 3.5-3 5.5-.3 2-1 3-2 3Z"/><path d="M15 20a4.6 4.6 0 0 0-.7-3.6c-2-3-3-5.5-1.5-9.4"/></svg>
            </div>
            <div className="flex-grow flex items-end justify-between">
              <div>
                <div className="text-4xl font-light text-moss-dark mb-1">99</div>
                <div className="text-xs tracking-widest text-moss/70">AQI スコア</div>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-1.5 h-6 bg-moss rounded-full" style={{ opacity: i <= 4 ? 1 : 0.5 }}></div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Optimization */}
          <div className="bg-copper/10 border border-copper/20 text-foreground p-6 rounded-sm shadow-sm flex flex-col hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-center mb-8">
              <span className="font-serif tracking-widest text-copper">AI 効率化</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-copper"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>
            </div>
            <div className="flex-grow flex items-end justify-between">
              <div>
                <div className="text-4xl font-light text-copper mb-1">32</div>
                <div className="text-xs tracking-widest text-copper/70">% 消費電力削減</div>
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-copper border-t-transparent animate-spin" style={{ animationDuration: "8s" }}></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
