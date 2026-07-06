import { Container } from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";

const topics = [
  { id: 1, title: "Climate & Energy", desc: "Accelerating the transition to sustainable energy systems.", image: "https://picsum.photos/seed/topic1/600/400" },
  { id: 2, title: "Global Health", desc: "Strengthening health systems and crisis response.", image: "https://picsum.photos/seed/topic2/600/400" },
  { id: 3, title: "Governance", desc: "Building transparent and accountable institutions.", image: "https://picsum.photos/seed/topic3/600/400" },
  { id: 4, title: "Human Rights", desc: "Protecting fundamental freedoms and dignity.", image: "https://picsum.photos/seed/topic4/600/400" },
  { id: 5, title: "Technology & Ethics", desc: "Guiding responsible innovation and AI governance.", image: "https://picsum.photos/seed/topic5/600/400" },
  { id: 6, title: "Economic Growth", desc: "Fostering inclusive and sustainable economic development.", image: "https://picsum.photos/seed/topic6/600/400" },
];

export default function TopicsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white pt-20 pb-24">
        <Container>
          <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] mb-4 block">Explore</span>
          <h1 className="text-5xl font-serif mb-6 italic">Research Topics</h1>
          <p className="text-slate-300 text-lg max-w-2xl font-light">
            Dive into our core areas of focus, where we apply rigorous research and analysis to the world's most critical challenges.
          </p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map(topic => (
            <Link key={topic.id} href={`/topics/${topic.id}`} className="group bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col">
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={topic.image} alt={topic.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{topic.title}</h3>
                <p className="text-sm text-slate-500 flex-grow">{topic.desc}</p>
                <div className="mt-6 text-xs font-bold text-indigo-600 uppercase tracking-widest group-hover:underline">
                  View Insights &rarr;
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
