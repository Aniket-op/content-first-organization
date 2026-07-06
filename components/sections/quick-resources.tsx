import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { ArrowRight, BookOpen, FileText } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function QuickResources() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <SectionHeader 
          title="Quick Access Resources" 
          description="Direct links to our most utilized public resources and portals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <Link href="/library" className="group relative rounded-xl overflow-hidden bg-white shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row h-full">
              <div className="p-8 sm:w-1/2 flex flex-col justify-center">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  Digital Library
                </h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  Access thousands of open-source journals, datasets, and policy documents.
                </p>
                <div className="flex items-center text-xs font-bold text-indigo-600 mt-auto uppercase tracking-wide">
                  Browse Library &rarr;
                </div>
              </div>
              <div className="relative sm:w-1/2 min-h-[250px]">
                <Image
                  src="https://picsum.photos/seed/libraryimg/800/800"
                  alt="Library"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </Link>

          {/* Card 2 */}
          <Link href="/publications" className="group relative rounded-xl overflow-hidden bg-white shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row h-full">
              <div className="p-8 sm:w-1/2 flex flex-col justify-center">
                <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center mb-6">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-teal-600 transition-colors">
                  Latest Publications
                </h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  Download our quarterly reports and comprehensive annual reviews.
                </p>
                <div className="flex items-center text-xs font-bold text-teal-600 mt-auto uppercase tracking-wide">
                  View Publications &rarr;
                </div>
              </div>
              <div className="relative sm:w-1/2 min-h-[250px]">
                <Image
                  src="https://picsum.photos/seed/pubimg/800/800"
                  alt="Publications"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
