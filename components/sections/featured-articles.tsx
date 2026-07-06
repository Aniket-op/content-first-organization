import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { articles } from "@/data/articles";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeaturedArticles() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionHeader 
          title="Featured Insights" 
          description="In-depth analysis and perspectives on global issues."
          actionText="View all articles"
          actionHref="/news"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <Link 
              key={article.id} 
              href={article.href}
              className="group flex flex-col h-full bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden mb-4">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-indigo-500 mb-2">
                <span>{article.category}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="text-slate-400">{article.date}</span>
              </div>
              
              <h3 className="text-base font-bold text-slate-800 leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
                {article.title}
              </h3>
              
              <p className="text-xs text-slate-500 line-clamp-3 flex-grow">
                {article.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
