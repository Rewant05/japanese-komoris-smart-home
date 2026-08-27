import Link from "next/link";

const footerLinks = {
  residences: [
    { name: "邸宅一覧", href: "/residences" },
    { name: "京都モデル", href: "/residences/kyoto" },
    { name: "東京モデル", href: "/residences/tokyo" },
  ],
  company: [
    { name: "企業情報", href: "/about" },
    { name: "哲学", href: "/philosophy" },
    { name: "テクノロジー", href: "/technology" },
    { name: "ジャーナル", href: "/journal" },
  ],
  support: [
    { name: "お問い合わせ", href: "/contact" },
    { name: "よくあるご質問", href: "/faq" },
    { name: "プライバシーポリシー", href: "/privacy" },
    { name: "利用規約", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl tracking-widest">コウモリ</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              日本の伝統美と最新のスマートホームテクノロジーが融合した、次世代の住まい。
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-6 text-moss">邸宅</h3>
            <ul className="space-y-4">
              {footerLinks.residences.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-wood transition-colors text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-6 text-moss">企業情報</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-wood transition-colors text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-6 text-moss">サポート</h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-wood transition-colors text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-xs tracking-widest">
            © {new Date().getFullYear()} コウモリ. 無断転載を禁じます。
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-background/50 hover:text-wood transition-colors">
              インスタグラム
            </Link>
            <Link href="#" className="text-background/50 hover:text-wood transition-colors">
              X (ツイッター)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
