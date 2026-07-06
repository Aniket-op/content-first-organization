import { Container } from "../ui/container";
import { Button } from "../ui/button";
import Image from "next/image";

export function FeaturedBanner() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="relative rounded-[2.5rem] overflow-hidden bg-slate-950 flex flex-col md:flex-row">
          <div className="relative w-full md:w-1/2 aspect-[4/3] md:aspect-auto">
            <Image
              src="https://picsum.photos/seed/banner/1200/1600"
              alt="Climate action summit"
              fill
              className="object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            {/* Gradient overlay to blend with content side */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-950/20 to-slate-950 hidden md:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent md:hidden" />
          </div>
          
          <div className="w-full md:w-1/2 p-10 md:p-16 lg:p-24 flex flex-col justify-center relative z-10">
            <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800/50 backdrop-blur-sm px-3 py-1 text-sm font-medium text-slate-300 w-max mb-8">
              Upcoming Event
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-6 tracking-tight">
              Global Climate Action Summit 2024
            </h2>
            
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
              Join world leaders, scientists, and activists as we formulate actionable strategies to accelerate the transition to a sustainable economy.
            </p>
            
            <div className="flex gap-4">
              <Button size="lg" className="bg-white text-slate-950 hover:bg-slate-200 rounded-full h-12 px-8">
                Register Now
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
