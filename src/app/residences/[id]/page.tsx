import Image from "next/image";

export default async function ResidenceDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 md:px-12 mb-16">
        <h1 className="text-4xl md:text-6xl font-serif text-charcoal mb-4 capitalize">{id.replace("-", " ")}</h1>
        <p className="text-charcoal/60 tracking-widest uppercase">プレミアムスマート邸宅</p>
      </div>
      
      <div className="w-full h-[60vh] bg-charcoal relative mb-16">
        <Image
          src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2070&auto=format&fit=crop"
          alt="Residence Exterior"
          fill
          priority
          className="object-cover opacity-80"
          sizes="100vw"
        />
      </div>
      
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="prose prose-lg">
          <h2 className="font-serif text-2xl text-wood mb-6">伝統とテクノロジーの完全なる融合</h2>
          <p className="text-charcoal/80 leading-relaxed mb-8">
            この邸宅は、コウモリの最新のスマートホームテクノロジーをすべて搭載しつつ、
            日本の伝統的な建築美を一切損なうことなくデザインされています。
            目に見えるのは美しい木目と和紙の障子のみ。しかしその裏では、
            AIが常に室温、湿度、照明、そしてセキュリティを最適化しています。
          </p>
          
          <div className="grid grid-cols-2 gap-8 border-t border-charcoal/10 pt-8">
            <div>
              <h3 className="font-serif text-charcoal mb-2">敷地面積</h3>
              <p className="text-charcoal/60">250 ㎡</p>
            </div>
            <div>
              <h3 className="font-serif text-charcoal mb-2">延床面積</h3>
              <p className="text-charcoal/60">180 ㎡</p>
            </div>
            <div>
              <h3 className="font-serif text-charcoal mb-2">スマート機能</h3>
              <p className="text-charcoal/60">AI環境制御, スマートロック, 見えないスピーカー</p>
            </div>
            <div>
              <h3 className="font-serif text-charcoal mb-2">竣工</h3>
              <p className="text-charcoal/60">2026年</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
