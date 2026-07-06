import { Container } from "../ui/container";
import { Button } from "../ui/button";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-24 bg-white border-b border-slate-200">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl lg:text-5xl font-serif text-slate-900 tracking-tight leading-tight">
              Empowering communities through actionable policy.
            </h2>
            
            <div className="prose prose-lg text-slate-600">
              <p>
                Founded on the principles of equity and sustainability, we are an international body dedicated to fostering global cooperation. Our work bridges the gap between empirical research and on-the-ground action.
              </p>
              <p>
                By partnering with member states, philanthropic organizations, and local communities, we aim to address the most critical challenges of our time—from climate resilience to educational access.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-slate-100">
              <div>
                <h4 className="font-serif text-xl text-slate-900 mb-2">Our Mission</h4>
                <p className="text-sm text-slate-600">To catalyze systemic change through evidence-based research and targeted interventions.</p>
              </div>
              <div>
                <h4 className="font-serif text-xl text-slate-900 mb-2">Core Values</h4>
                <p className="text-sm text-slate-600">Integrity, Collaboration, Transparency, and Inclusive Innovation.</p>
              </div>
            </div>

            <Button variant="outline" size="lg" className="mt-8 rounded-full h-12 px-8">
              Read our full story
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex-1 w-full relative">
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden relative shadow-2xl">
              <Image
                src="https://picsum.photos/seed/about/1000/1250"
                alt="Our global team in action"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-slate-100 rounded-full -z-10 blur-2xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}
