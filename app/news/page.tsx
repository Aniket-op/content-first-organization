import { Container } from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";

const newsItems = [
  { id: 1, title: "Global Summit 2025 Announced for Geneva", date: "Nov 12, 2024", category: "Events", image: "https://picsum.photos/seed/news1/600/400" },
  { id: 2, title: "New Framework for AI Governance Released", date: "Oct 28, 2024", category: "Press Release", image: "https://picsum.photos/seed/news2/600/400" },
  { id: 3, title: "Institute Partners with WHO on Pandemic Preparedness", date: "Oct 15, 2024", category: "Partnership", image: "https://picsum.photos/seed/news3/600/400" },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white pt-20 pb-24">
        <Container>
          <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] mb-4 block">Updates</span>
          <h1 className="text-5xl font-serif mb-6 italic">Newsroom</h1>
          <p className="text-slate-300 text-lg max-w-2xl font-light">
            Stay informed with the latest announcements, press releases, and media coverage from our organization.
          </p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map(news => (
            <Link key={news.id} href={`/news/${news.id}`} className="group bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col">
              <div className="relative h-48 w-full rounded-lg overflow-hidden mb-4">
                <Image src={news.image} alt={news.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                <span className="text-teal-600">{news.category}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span>{news.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-teal-600 transition-colors">
                {news.title}
              </h3>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
