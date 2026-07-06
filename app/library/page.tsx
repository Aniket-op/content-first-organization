import { Container } from "@/components/ui/container";

const resources = [
  { id: 1, type: "Report", title: "The Resilience of Mid-Market Trade Corridors", date: "Oct 24, 2024" },
  { id: 2, type: "Whitepaper", title: "Ethics in Automated Decision Support Systems", date: "Sep 12, 2024" },
  { id: 3, type: "Data Set", title: "Global Renewable Energy Capacity 2024", date: "Aug 05, 2024" },
  { id: 4, type: "Policy Brief", title: "Urban Infrastructure Funding Mechanisms", date: "Jul 18, 2024" },
  { id: 5, type: "Case Study", title: "Community-Led Conservation in the Amazon", date: "Jun 30, 2024" },
];

export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-slate-900 text-white pt-20 pb-24">
        <Container>
          <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] mb-4 block">Knowledge Base</span>
          <h1 className="text-5xl font-serif mb-6 italic">Resource Library</h1>
          <p className="text-slate-300 text-lg max-w-2xl font-light">
            Access thousands of open-source journals, datasets, and policy documents from our global network of researchers.
          </p>
        </Container>
      </div>

      <Container className="py-12 flex-grow flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 flex-none">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Filters</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-2">Resource Type</h4>
                <div className="space-y-2 text-sm text-slate-600">
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" /> Reports</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" /> Whitepapers</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" /> Data Sets</label>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-2">Topic</h4>
                <div className="space-y-2 text-sm text-slate-600">
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" /> Climate</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" /> Economy</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" /> Technology</label>
                </div>
              </div>
            </div>
          </div>
        </aside>
        
        <main className="flex-grow">
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {resources.map(res => (
              <div key={res.id} className="p-6 hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{res.type}</span>
                  <span className="text-xs text-slate-400 font-medium">{res.date}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{res.title}</h3>
                <div className="mt-4 flex gap-4">
                  <span className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors">View Details</span>
                  <span className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center">Download PDF</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 flex justify-center">
            <button className="px-6 py-2 border border-slate-200 bg-white rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">Load More</button>
          </div>
        </main>
      </Container>
    </div>
  );
}
