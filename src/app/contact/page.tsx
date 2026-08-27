export const metadata = {
  title: "お問い合わせ | コウモリ",
  description: "お問い合わせはこちらから",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">お問い合わせ</h1>
        <p className="text-foreground/70 mb-12 text-sm tracking-widest">
          プロジェクトのご相談やご質問をお受けしております。<br />
          以下のフォームよりお気軽にご連絡ください。
        </p>

        <form className="space-y-8">
          <div>
            <label className="block text-sm font-sans tracking-widest text-foreground/80 mb-2">お名前</label>
            <input type="text" className="w-full bg-transparent border-b border-foreground/20 py-2 focus:outline-none focus:border-wood transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-sans tracking-widest text-foreground/80 mb-2">メールアドレス</label>
            <input type="email" className="w-full bg-transparent border-b border-foreground/20 py-2 focus:outline-none focus:border-wood transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-sans tracking-widest text-foreground/80 mb-2">お問い合わせ内容</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-foreground/20 py-2 focus:outline-none focus:border-wood transition-colors resize-none"></textarea>
          </div>
          <button type="button" className="px-10 py-4 bg-foreground text-background text-sm tracking-widest hover:bg-wood transition-colors mt-8">
            送信する
          </button>
        </form>
      </div>
    </div>
  );
}
