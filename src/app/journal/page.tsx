export const metadata = {
  title: "ジャーナル | コウモリ",
  description: "コウモリからの最新情報と記事",
};

export default function JournalPage() {
  const articles = [
    { title: "「静寂」を数値化する試み", date: "2023.10.15", category: "Research" },
    { title: "京都における伝統家屋とスマート化の境界", date: "2023.09.28", category: "Architecture" },
    { title: "AIが学習する「季節の移ろい」", date: "2023.09.12", category: "Technology" },
  ];

  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-16">ジャーナル</h1>
        
        <div className="space-y-12">
          {articles.map((article, i) => (
            <div key={i} className="group cursor-pointer border-b border-foreground/10 pb-8 transition-colors hover:border-wood">
              <div className="flex items-center gap-4 text-xs font-sans text-wood mb-4 tracking-widest">
                <span>{article.date}</span>
                <span className="w-1 h-1 rounded-full bg-foreground/20"></span>
                <span className="uppercase">{article.category}</span>
              </div>
              <h2 className="text-2xl font-serif text-foreground group-hover:text-wood transition-colors">{article.title}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
