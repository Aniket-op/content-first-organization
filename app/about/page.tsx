import { Container } from "@/components/ui/container";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="relative bg-slate-900 text-white pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <Image src="https://picsum.photos/seed/about/1920/1080" alt="Office" fill className="object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        <Container className="relative z-10">
          <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] mb-4 block">Our Story</span>
          <h1 className="text-5xl font-serif mb-6 italic max-w-3xl">Dedicated to advancing global cooperation and sustainable development.</h1>
        </Container>
      </div>

      <Container className="py-16">
        <div className="max-w-3xl mx-auto bg-white p-10 md:p-16 rounded-xl shadow-sm border border-slate-200 -mt-24 relative z-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Mission</h2>
          <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-sm">
            <p className="mb-6">
              We are an independent, non-partisan research institute focused on understanding and addressing the most critical challenges facing the global community today.
            </p>
            <p className="mb-6">
              Through rigorous data analysis, on-the-ground research, and high-level convening, we aim to bridge the gap between academic insights and actionable policy implementation. Our work spans climate change mitigation, equitable economic growth, and the ethical integration of emerging technologies.
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-10 mb-6">Leadership</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden relative">
                  <Image src="https://picsum.photos/seed/lead1/200/200" alt="CEO" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Dr. Sarah Jenkins</h4>
                  <p className="text-xs text-slate-500">Executive Director</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden relative">
                  <Image src="https://picsum.photos/seed/lead2/200/200" alt="Director" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Michael Chen</h4>
                  <p className="text-xs text-slate-500">Director of Policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
