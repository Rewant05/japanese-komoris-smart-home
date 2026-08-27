export const metadata = {
  title: "利用規約 | コウモリ",
  description: "株式会社コウモリの利用規約",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-12">利用規約</h1>
        <div className="space-y-8 text-foreground/80 leading-loose text-sm md:text-base">
          <p>
            この利用規約（以下、「本規約」といいます。）は、株式会社コウモリ（以下、「当社」といいます。）
            がこのウェブサイト上で提供するサービス（以下、「本サービス」といいます。）の利用条件を定めるものです。
            登録ユーザーの皆さま（以下、「ユーザー」といいます。）には、本規約に従って、本サービスをご利用いただきます。
          </p>
          
          <h2 className="text-xl font-serif text-foreground mt-8 mb-4">第1条（適用）</h2>
          <p>
            本規約は、ユーザーと当社との間の本サービスの利用に関わる一切の関係に適用されるものとします。<br />
            当社は本サービスに関し、本規約のほか、ご利用にあたってのルール等、各種の定め（以下、「個別規定」といいます。）
            をすることがあります。これら個別規定はその名称のいかんに関わらず、本規約の一部を構成するものとします。
          </p>

          <h2 className="text-xl font-serif text-foreground mt-8 mb-4">第2条（禁止事項）</h2>
          <p>
            ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません。<br />
            ・ 法令または公序良俗に違反する行為<br />
            ・ 犯罪行為に関連する行為<br />
            ・ 本サービスの内容等、本サービスに含まれる著作権、商標権ほか知的財産権を侵害する行為
          </p>
        </div>
      </div>
    </div>
  );
}
