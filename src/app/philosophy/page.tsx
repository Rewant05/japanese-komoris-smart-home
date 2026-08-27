export const metadata = {
  title: "哲学 | コウモリ",
  description: "コウモリのデザイン哲学と理念",
};

export default function PhilosophyPage() {
  return (
    <div className="pt-32 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-8">哲学</h1>
        <div className="space-y-12 text-foreground/80 leading-loose max-w-2xl mx-auto">
          <p className="text-xl font-serif text-wood">
            「静寂を、デザインする。」
          </p>
          <p>
            テクノロジーは、主張するものであってはならないと私たちは考えます。
            本当に優れたテクノロジーは、自然の一部のように振る舞い、住む人の感覚に溶け込みます。
          </p>
          <p>
            日本の伝統的な家屋が持っていた、自然との調和、陰翳の美しさ、そして静寂。
            私たちはそれらの要素を現代の技術で再構築し、次世代の「住まい」のあり方を提案します。
          </p>
        </div>
      </div>
    </div>
  );
}
