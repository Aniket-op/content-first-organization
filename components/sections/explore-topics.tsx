import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { topics } from "@/data/topics";
import Link from "next/link";
import Image from "next/image";

export function ExploreTopics() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <SectionHeader 
          title="Explore by Topic" 
          description="Dive into our core focus areas and discover related research and initiatives."
          actionText="View all topics"
          actionHref="/topics"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic) => (
            <Link 
              key={topic.id}
              href={topic.href}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 block"
            >
              <Image
                src={topic.image}
                alt={topic.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent transition-opacity group-hover:opacity-90" />
              
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end">
                <h3 className="text-xl font-bold text-white group-hover:-translate-y-2 transition-transform duration-300">
                  {topic.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
