"use client";

import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { videos } from "@/data/videos";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { useState } from "react";

export function FeaturedVideo() {
  const [featured, ...restVideos] = videos;
  const [activeVideo, setActiveVideo] = useState(featured);

  return (
    <section className="py-24 bg-slate-950 text-white">
      <Container>
        <SectionHeader 
          title="Featured Media" 
          description="Watch insights and reports from the field."
          actionText="View video library"
          actionHref="/videos"
          className="text-white"
        />
        {/* Force description color in this section */}
        <style jsx global>{`
          .bg-slate-950 p.text-slate-600 {
             color: #a3a3a3; /* slate-400 equivalent */
          }
          .bg-slate-950 h2.text-slate-900 {
             color: #ffffff;
          }
          .bg-slate-950 .text-slate-900 {
             color: #ffffff;
          }
        `}</style>

        {/* Main Featured Video */}
        <div className="relative rounded-3xl overflow-hidden aspect-video bg-slate-900 mb-8 group cursor-pointer border border-slate-800">
          <Image
            src={activeVideo.thumbnail}
            alt={activeVideo.title}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
          
          <div className="absolute inset-0 flex items-center justify-center">
             <PlayCircle className="h-20 w-20 text-white/90 group-hover:scale-110 transition-transform" strokeWidth={1} />
          </div>

          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-black/90 to-transparent">
            <div className="inline-flex items-center rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-medium text-white mb-4">
              {activeVideo.category} • {activeVideo.duration}
            </div>
            <h3 className="text-3xl md:text-5xl font-serif text-white max-w-3xl leading-tight mb-4 drop-shadow-md">
              {activeVideo.title}
            </h3>
            <p className="text-slate-200 text-lg max-w-2xl hidden md:block">
              {activeVideo.description}
            </p>
          </div>
        </div>

        {/* Video Carousel/Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {restVideos.map((video) => (
            <div 
              key={video.id} 
              className="group cursor-pointer"
              onClick={() => setActiveVideo(video)}
            >
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4 border border-slate-800">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md">
                  {video.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <PlayCircle className="h-10 w-10 text-white" />
                </div>
              </div>
              <h4 className="font-medium text-white group-hover:text-indigo-400 transition-colors line-clamp-2 mb-1">
                {video.title}
              </h4>
              <p className="text-slate-400 text-sm">{video.category}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
