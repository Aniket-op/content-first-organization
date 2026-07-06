import { Container } from "@/components/ui/container";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white pt-20 pb-24">
        <Container>
          <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] mb-4 block">Get in touch</span>
          <h1 className="text-5xl font-serif mb-6 italic">Contact Us</h1>
          <p className="text-slate-300 text-lg max-w-2xl font-light">
            We welcome inquiries from media, researchers, policymakers, and partners.
          </p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Send a Message</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">First Name</label>
                    <input type="text" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-slate-50" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Last Name</label>
                    <input type="text" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-slate-50" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</label>
                  <input type="email" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-slate-50" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Subject</label>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-slate-50 text-slate-700">
                    <option>General Inquiry</option>
                    <option>Media Request</option>
                    <option>Partnership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Message</label>
                  <textarea rows={5} className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-slate-50"></textarea>
                </div>
                <button type="button" className="bg-indigo-600 text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-lg hover:bg-indigo-700 transition-colors w-full mt-2">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Global Headquarters</h2>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">Geneva Office</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Avenue de la Paix 14<br />
                  1202 Geneva, Switzerland
                </p>
                <div className="flex flex-col gap-3 text-sm text-slate-600 font-medium">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </div>
                    <span>contact@institute.org</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                    </div>
                    <span>+41 22 123 4567</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Regional Hubs</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2 text-sm">Washington D.C.</h3>
                  <p className="text-[13px] text-slate-600 leading-relaxed">1750 Pennsylvania Ave NW<br />Washington, DC 20006</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2 text-sm">Singapore</h3>
                  <p className="text-[13px] text-slate-600 leading-relaxed">1 Marina Boulevard<br />Singapore 018989</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
