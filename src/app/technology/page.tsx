
export const metadata = {
  title: "テクノロジー | コウモリ",
  description: "コウモリのスマートホーム技術について",
};

export default function TechnologyPage() {
  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-8">テクノロジー</h1>
        <div className="space-y-8 text-foreground/80 leading-loose">
          <p>
            コウモリは、最先端のスマートホームテクノロジーと日本の伝統的な建築美を融合させています。
            壁の裏側に隠された無数のセンサーが、日照時間、気温、湿度、そして住む人の生活パターンを学習し、
            家全体を常に最適な環境に保ちます。
          </p>
          <div className="p-8 bg-charcoal text-white rounded-sm my-12">
            <h2 className="text-2xl font-serif mb-4">AIによる環境制御</h2>
            <p className="text-white/80">
              私たちのシステムは、単に温度を調節するだけでなく、外気の質や自然光の入り方を予測し、
              ブラインドの開閉や空調を自動で制御します。これにより、エネルギー消費を最小限に抑えながら、
              最大限の快適さを実現します。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
