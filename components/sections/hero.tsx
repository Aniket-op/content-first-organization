import { Container } from "../ui/container";
import { Button } from "../ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative bg-slate-900">
      <div className="relative min-h-[600px] flex items-center pt-20 pb-16">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-transparent z-10" />
          <Image
            src="https://picsum.photos/seed/heroimg/1600/900"
            alt="Global initiative meeting"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm mb-6">
              Global Report 2024 Now Available
            </span>
            
            <h1 className="text-5xl lg:text-7xl font-serif text-white leading-tight mb-6 italic">
              Shaping a resilient <br className="hidden lg:block" />
              future together.
            </h1>
            
            <p className="text-slate-300 text-lg lg:text-xl mb-10 leading-relaxed font-light max-w-2xl">
              Explore our latest insights, data-driven research, and targeted initiatives designed to address the world&apos;s most pressing challenges.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-12 px-8 bg-white text-slate-900 font-bold text-sm rounded-sm hover:bg-slate-100 transition-colors shadow-xl">
                Explore the Report
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border border-white/30 text-white font-bold text-sm rounded-sm hover:bg-white/10 transition-colors bg-transparent">
                View Initiatives
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* Highlight Carousel Placeholder */}
      <div className="bg-slate-950 border-t border-slate-800">
        <Container className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { stat: "140+", label: "Member States", desc: "Collaborating across borders for sustainable impact." },
               { stat: "$2.4B", label: "Funded Initiatives", desc: "Invested in community-led development programs." },
               { stat: "1.2M", label: "Lives Impacted", desc: "Through health and education policy interventions." }
             ].map((item, i) => (
               <div key={i} className="flex flex-col gap-2">
                 <span className="text-4xl font-serif text-white">{item.stat}</span>
                 <span className="font-semibold text-slate-200">{item.label}</span>
                 <span className="text-slate-400 text-sm">{item.desc}</span>
               </div>
             ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
