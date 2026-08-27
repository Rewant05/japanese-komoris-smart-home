import Link from "next/link";
import Image from "next/image";

const residences = [
  { id: "kyoto-01", name: "京都モデル 01", location: "京都府", image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2070&auto=format&fit=crop" },
  { id: "tokyo-01", name: "東京モデル 01", location: "東京都", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" },
  { id: "kamakura-01", name: "鎌倉モデル 01", location: "神奈川県鎌倉市", image: "https://images.unsplash.com/photo-1480796927426-f609979314bd?q=80&w=2070&auto=format&fit=crop" },
];

export default function ResidencesPage() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-6 md:px-12 min-h-screen">
      <h1 className="text-4xl md:text-6xl font-serif text-charcoal mb-16 text-center">邸宅一覧</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {residences.map((res) => (
          <Link key={res.id} href={`/residences/${res.id}`} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-6 bg-charcoal">
              <Image
                src={res.image}
                alt={res.name}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <h2 className="text-2xl font-serif text-charcoal mb-2">{res.name}</h2>
            <p className="text-charcoal/60 tracking-widest text-sm uppercase">{res.location}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
