"use client";

import { Container } from "../ui/container";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function Newsletter() {
  return (
    <section className="py-24 bg-indigo-900 text-white relative overflow-hidden">
      {/* Decorative abstract elements */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
          <h4 className="text-xs font-bold uppercase tracking-widest opacity-60 mb-4">Newsletter</h4>
          <h2 className="text-4xl md:text-5xl font-serif mb-10 tracking-tight italic">
            The weekly brief on global intelligence.
          </h2>
          
          <form className="flex flex-col sm:flex-row w-full gap-3 relative" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-white/10 border border-white/20 rounded-lg py-4 px-6 text-sm text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-colors"
              required
            />
            <button type="submit" className="sm:absolute sm:right-3 sm:top-2.5 bg-white text-indigo-900 font-bold uppercase tracking-widest text-xs px-6 py-2.5 rounded hover:bg-slate-100 transition-colors mt-3 sm:mt-0">
              Join Now
            </button>
          </form>
          <p className="text-white/40 text-[10px] mt-6 tracking-wide uppercase">
            By subscribing, you agree to our Privacy Policy.
          </p>
        </div>
      </Container>
    </section>
  );
}
