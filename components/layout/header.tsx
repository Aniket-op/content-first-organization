"use client";

import { navigation, utilityNav } from "@/data/navigation";
import { Globe, Search, Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "../ui/container";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "motion/react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-300 py-1.5 flex justify-between items-center text-[11px] font-medium tracking-wide uppercase px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 hover:text-white transition-colors">
            <span>Global Presence</span>
            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <span className="opacity-30">|</span>
          <button className="hover:text-white transition-colors">English (EN)</button>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/library" className="hover:text-white transition-colors hidden md:block">Search Library</Link>
          <Link href="/news" className="hover:text-white transition-colors hidden md:block">Newsroom</Link>
          <button className="bg-slate-700 text-white px-3 py-0.5 rounded-full hover:bg-slate-600 transition-colors">Login</button>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="py-5">
        <Container className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-indigo-700 rounded-lg flex items-center justify-center text-white shadow-lg group-hover:bg-indigo-600 transition-all">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-900 leading-none">THE ORG</span>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-[.25em]">Institute</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[13px] font-bold text-slate-600 hover:text-slate-900 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-2 bg-slate-50 rounded-full text-[13px] font-medium border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none w-64 transition-all"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </Container>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-50 flex flex-col p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif font-medium text-xl text-slate-900">
                  Menu
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>
              
              <div className="relative mb-8">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-9 pr-4 py-3 bg-slate-100 rounded-lg text-sm border-none focus:ring-2 focus:ring-slate-900 outline-none"
                />
              </div>

              <nav className="flex flex-col gap-4 flex-1 overflow-y-auto">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3 border-b border-slate-100 text-lg font-medium text-slate-800"
                  >
                    {item.name}
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </Link>
                ))}
                
                <div className="mt-8 pt-8 border-t border-slate-200">
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Utility</h4>
                  <div className="flex flex-col gap-4">
                    {utilityNav.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-slate-600 hover:text-slate-900"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
