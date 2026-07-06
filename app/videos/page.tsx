import { Container } from "@/components/ui/container";
import Image from "next/image";

const videos = [
  { id: 1, title: "Keynote: The Future of Global Governance", duration: "45:20", image: "https://picsum.photos/seed/vid1/640/360" },
  { id: 2, title: "Panel: Financing Sustainable Infrastructure", duration: "1:12:05", image: "https://picsum.photos/seed/vid2/640/360" },
  { id: 3, title: "Interview: Dr. Elena Rossi on Climate Metrics", duration: "22:15", image: "https://picsum.photos/seed/vid3/640/360" },
  { id: 4, title: "Documentary Short: Voices from the Field", duration: "15:30", image: "https://picsum.photos/seed/vid4/640/360" },
];

export default function VideosPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white pt-20 pb-24">
        <Container>
          <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] mb-4 block">Media</span>
          <h1 className="text-5xl font-serif mb-6 italic">Videos & Webinars</h1>
          <p className="text-slate-300 text-lg max-w-2xl font-light">
            Watch our latest keynotes, expert panels, and documentary series on global challenges and solutions.
          </p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map(video => (
            <div key={video.id} className="group cursor-pointer">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-slate-900 border border-slate-200">
                <Image src={video.image} alt={video.title} fill className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform border border-white/30">
                     <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 px-2 py-1 rounded text-white text-[10px] font-bold tracking-widest">
                  {video.duration}
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{video.title}</h3>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
