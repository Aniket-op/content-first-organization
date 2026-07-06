import { footerLinks, socialLinks } from "@/data/footer";
import { Container } from "../ui/container";
import Link from "next/link";
import { Globe, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16 border-b border-slate-200 pb-12">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex flex-col gap-1 mb-6">
              <span className="font-bold text-xl tracking-tight text-slate-900 leading-none">THE ORG</span>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-[.25em]">Institute</span>
            </Link>
            <p className="text-slate-500 text-xs leading-relaxed mb-6 font-medium">
              Advancing global cooperation, sustainable development, and equitable
              access to resources worldwide.
            </p>
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">
              <Globe className="h-4 w-4" />
              <span>English (US)</span>
            </button>
          </div>

          <div>
            <h4 className="text-indigo-600 font-black mb-6 uppercase text-[10px] tracking-widest">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-indigo-600 font-black mb-6 uppercase text-[10px] tracking-widest">
              Organization
            </h4>
            <ul className="space-y-3">
              {footerLinks.organization.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-indigo-600 font-black mb-6 uppercase text-[10px] tracking-widest">
              Media & Support
            </h4>
            <ul className="space-y-3 mb-8">
              {footerLinks.media.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center flex-wrap gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>© 2025 The Org Institute</span>
            <Link href="/privacy" className="hover:text-indigo-600 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-indigo-600 transition-colors">
              Terms of Service
            </Link>
            <Link href="/accessibility" className="hover:text-indigo-600 transition-colors">
              Accessibility
            </Link>
          </div>
          
          <div className="flex gap-4">
             {/* Social placeholders */}
             <div className="w-8 h-8 rounded bg-slate-200 flex items-center justify-center hover:bg-indigo-100 transition-colors cursor-pointer text-indigo-600">
                <span className="text-[10px] font-bold">TW</span>
             </div>
             <div className="w-8 h-8 rounded bg-slate-200 flex items-center justify-center hover:bg-indigo-100 transition-colors cursor-pointer text-indigo-600">
                <span className="text-[10px] font-bold">IN</span>
             </div>
             <div className="w-8 h-8 rounded bg-slate-200 flex items-center justify-center hover:bg-indigo-100 transition-colors cursor-pointer text-indigo-600">
                <span className="text-[10px] font-bold">YT</span>
             </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
