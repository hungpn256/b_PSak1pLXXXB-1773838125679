import { motion as Motion } from "motion/react";
import { Search, Filter, MoreVertical, Download, Trash2, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function LibraryPage() {
  const items = [
    { id: 1, type: "image", title: "Cyberpunk Cityscape", date: "10 phút trước", prompt: "A neon-lit cyberpunk city with rain and flying cars...", url: "https://images.unsplash.com/photo-1605142859862-978be7eba909?auto=format&fit=crop&q=80&w=800" },
    { id: 2, type: "video", title: "Ocean Waves", date: "1 giờ trước", prompt: "Cinematic drone shot of crashing ocean waves at sunset...", url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=800" },
    { id: 3, type: "image", title: "Minimalist Portrait", date: "2 giờ trước", prompt: "A minimalist portrait of a woman in soft morning light...", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800" },
    { id: 4, type: "image", title: "Abstract Shapes", date: "Hôm qua", prompt: "Floating 3D abstract shapes in a void, iridescent colors...", url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="flex-1 bg-slate-50/30 overflow-y-auto">
      <div className="container mx-auto px-4 md:px-8 py-6 md:py-12 space-y-6 md:space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Thư viện của tôi</h1>
            <p className="text-sm text-slate-500">Xem và quản lý tất cả các sản phẩm AI bạn đã tạo.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Tìm kiếm dự án..." 
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5 focus:border-slate-900 transition-all w-64"
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-white transition-colors">
              <Filter className="size-4 text-slate-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <Motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                <ImageWithFallback 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-2 bg-white rounded-lg text-slate-900 hover:scale-110 transition-transform">
                    <Download className="size-4" />
                  </button>
                  <button className="p-2 bg-white rounded-lg text-slate-900 hover:scale-110 transition-transform">
                    <ExternalLink className="size-4" />
                  </button>
                  <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-red-500 transition-colors">
                    <Trash2 className="size-4" />
                  </button>
                </div>
                {item.type === "video" && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-slate-900/80 backdrop-blur-md rounded text-[10px] font-bold text-white uppercase tracking-widest">
                    Video
                  </div>
                )}
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest truncate">{item.title}</h3>
                  <button className="p-1 hover:bg-slate-50 rounded">
                    <MoreVertical className="size-3 text-slate-400" />
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">{item.date}</p>
                <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed italic">"{item.prompt}"</p>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
