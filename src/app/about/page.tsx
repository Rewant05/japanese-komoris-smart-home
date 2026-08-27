export const metadata = {
  title: "企業情報 | コウモリ",
  description: "株式会社コウモリの会社概要",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-12">企業情報</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-foreground/10 pt-8">
          <div className="font-serif text-foreground/60">会社名</div>
          <div className="md:col-span-2 text-foreground/90">株式会社コウモリ (Koumori Inc.)</div>
          
          <div className="font-serif text-foreground/60">設立</div>
          <div className="md:col-span-2 text-foreground/90">2023年4月</div>
          
          <div className="font-serif text-foreground/60">所在地</div>
          <div className="md:col-span-2 text-foreground/90">
            〒604-8182<br />
            京都府京都市中京区<br />
            コウモリビル 1F
          </div>
          
          <div className="font-serif text-foreground/60">事業内容</div>
          <div className="md:col-span-2 text-foreground/90 leading-loose">
            スマートホームの設計・施工<br />
            IoTインフラストラクチャの開発<br />
            次世代住環境のコンサルティング
          </div>
        </div>
      </div>
    </div>
  );
}
