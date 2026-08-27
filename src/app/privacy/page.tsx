export const metadata = {
  title: "プライバシーポリシー | コウモリ",
  description: "株式会社コウモリのプライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-12">プライバシーポリシー</h1>
        <div className="space-y-8 text-foreground/80 leading-loose text-sm md:text-base">
          <p>
            株式会社コウモリ（以下「当社」）は、お客様の個人情報保護の重要性について認識し、
            個人情報の保護に関する法律（以下「個人情報保護法」）を遵守すると共に、
            以下のプライバシーポリシー（以下「本ポリシー」）に従い、適切な取扱い及び保護に努めます。
          </p>
          
          <h2 className="text-xl font-serif text-foreground mt-8 mb-4">1. 個人情報の定義</h2>
          <p>
            本ポリシーにおいて、個人情報とは、個人情報保護法第2条第1項により定義された個人情報、
            すなわち、生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日その他の記述等により
            特定の個人を識別することができるもの（他の情報と容易に照合することができ、
            それにより特定の個人を識別することができることとなるものを含みます。）を意味するものとします。
          </p>

          <h2 className="text-xl font-serif text-foreground mt-8 mb-4">2. 個人情報の利用目的</h2>
          <p>
            当社は、お客様の個人情報を、以下の目的で利用致します。<br />
            ・ 当社サービスの提供のため<br />
            ・ 当社サービスに関するご案内、お問い合わせ等への対応のため<br />
            ・ 当社サービスに関する当社の規約、ポリシー等（以下「規約等」）に違反する行為に対する対応のため
          </p>
        </div>
      </div>
    </div>
  );
}
