import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import Image from "next/image";
import Link from "next/link";

const newsItems = [
  {
    id: "n1",
    headline: "Organization announces new $500M fund for renewable energy projects",
    date: "Oct 28, 2024",
    category: "Press Release",
    image: "https://picsum.photos/seed/news1/600/400"
  },
  {
    id: "n2",
    headline: "Secretary-General calls for urgent action on global supply chain resilience",
    date: "Oct 25, 2024",
    category: "Statement",
    image: "https://picsum.photos/seed/news2/600/400"
  },
  {
    id: "n3",
    headline: "New partnership formed to combat technological disparities in education",
    date: "Oct 20, 2024",
    category: "Partnerships",
    image: "https://picsum.photos/seed/news3/600/400"
  },
  {
    id: "n4",
    headline: "Quarterly impact report highlights significant strides in public health",
    date: "Oct 15, 2024",
    category: "Update",
    image: "https://picsum.photos/seed/news4/600/400"
  }
];

export function LatestNews() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionHeader 
          title="Latest News & Updates" 
          description="Stay informed with our most recent announcements and press releases."
          actionText="Visit newsroom"
          actionHref="/news"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((news) => (
            <Link key={news.id} href={`/news/${news.id}`} className="group flex flex-col bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="relative aspect-[3/2] w-full rounded-lg overflow-hidden mb-4">
                <Image
                  src={news.image}
                  alt={news.headline}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                <span className="text-teal-600">{news.category}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span>{news.date}</span>
              </div>
              <h3 className="text-base font-bold text-slate-800 leading-tight group-hover:text-teal-600 transition-colors">
                {news.headline}
              </h3>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
