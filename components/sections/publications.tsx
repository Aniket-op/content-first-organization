import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { publications } from "@/data/publications";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

export function Publications() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <Container>
        <SectionHeader 
          title="Recent Publications" 
          description="Comprehensive research, guides, and reports authored by our experts."
          actionText="Browse all publications"
          actionHref="/publications"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
          {publications.map((pub) => (
            <div key={pub.id} className="group flex flex-col">
              <Link href={pub.href} className="relative aspect-[3/4] w-full rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 mb-6 bg-white border border-slate-100">
                <Image
                  src={pub.cover}
                  alt={pub.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors" />
              </Link>
              
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                <span className="text-indigo-600">{pub.type}</span>
                <span>•</span>
                <span>{pub.date}</span>
              </div>
              
              <Link href={pub.href}>
                <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight mb-4 line-clamp-2">
                  {pub.title}
                </h3>
              </Link>
              
              <div className="mt-auto">
                <button className="flex items-center text-xs font-bold uppercase tracking-wide text-indigo-600 hover:text-indigo-800 transition-colors">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
