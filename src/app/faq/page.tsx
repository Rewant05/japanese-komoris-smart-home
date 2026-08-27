export const metadata = {
  title: "よくあるご質問 | コウモリ",
  description: "スマートホームに関するよくあるご質問",
};

export default function FAQPage() {
  const faqs = [
    {
      q: "スマートホームの導入にはどのくらいの期間がかかりますか？",
      a: "新築の場合、設計から施工完了まで約6ヶ月〜10ヶ月程度を要します。リノベーションの場合は、規模によりますが約3ヶ月〜半年程度となります。"
    },
    {
      q: "停電時のシステムはどうなりますか？",
      a: "標準で大型バッテリーシステムを搭載しており、停電時でも主要な機能（照明、セキュリティ、基本空調）は最大3日間維持されます。"
    },
    {
      q: "システムのアップデートは自動で行われますか？",
      a: "はい、OTA（Over-The-Air）テクノロジーにより、最新のAIモデルや機能拡張は自動かつ安全にバックグラウンドで行われます。"
    }
  ];

  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-12">よくあるご質問</h1>
        <div className="space-y-12">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-foreground/10 pb-8">
              <h2 className="text-xl font-serif text-foreground mb-4">Q. {faq.q}</h2>
              <p className="text-foreground/70 leading-loose">
                <span className="font-serif text-wood mr-2">A.</span>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
