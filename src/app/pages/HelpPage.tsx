import { motion as Motion } from "motion/react";
import { HelpCircle, MessageCircle, FileText, Video, ExternalLink, ChevronRight, PlayCircle, BookOpen, MessageSquare, ArrowRight } from "lucide-react";

export default function HelpPage() {
  const helpArticles = [
    { title: "Cách tạo hình ảnh đầu tiên", category: "Bắt đầu", time: "2 phút đọc", icon: PlayCircle },
    { title: "Tối ưu hóa prompt với Nano Banana", category: "Kỹ thuật", time: "5 phút đọc", icon: BookOpen },
    { title: "Cách nạp Credit qua cổng thanh toán", category: "Bắt đầu", time: "3 phút đọc", icon: HelpCircle },
    { title: "Giải quyết các lỗi thường gặp", category: "Hỗ trợ", time: "4 phút đọc", icon: MessageSquare },
    { title: "Chế độ Video: Những điều cần biết", category: "Bắt đầu", time: "6 phút đọc", icon: Video },
    { title: "Quyền sở hữu hình ảnh tạo ra", category: "Kỹ thuật", time: "3 phút đọc", icon: FileText },
  ];

  return (
    <div className="flex-1 bg-slate-50/30 overflow-y-auto">
      <div className="container mx-auto px-8 py-12 space-y-12">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">Trung tâm trợ giúp</h1>
          <p className="text-slate-500 font-medium">Tìm kiếm hướng dẫn và giải pháp cho mọi thắc mắc của bạn.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {helpArticles.map((article, index) => (
            <Motion.div
              key={article.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group p-8 bg-white border border-slate-100 rounded-xl hover:border-slate-900 hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer flex flex-col items-start gap-4"
            >
              <div className="p-4 bg-slate-50 rounded-xl group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                <article.icon className="size-6" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase">{article.category}</span>
                  <span className="text-slate-200">•</span>
                  <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">{article.time}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-900 leading-snug">{article.title}</h3>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-400 group-hover:text-slate-900 transition-colors">
                Xem chi tiết <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Motion.div>
          ))}
        </div>

        <div className="p-12 bg-slate-900 rounded-2xl space-y-8 text-center relative overflow-hidden shadow-2xl shadow-slate-200">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] pointer-events-none" />
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <h2 className="text-2xl font-semibold text-white tracking-tight">Bạn cần hỗ trợ trực tiếp từ đội ngũ imavid?</h2>
            <p className="text-slate-400 font-medium">Chúng tôi luôn có mặt để giải đáp thắc mắc và lắng nghe góp ý của bạn để hoàn thiện sản phẩm.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <button className="px-10 py-3 bg-white text-slate-900 rounded-lg font-semibold text-xs transition-all hover:bg-slate-50 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
              Tham gia Discord
            </button>
            <button className="px-10 py-3 bg-slate-800 text-white border border-slate-700 rounded-lg font-semibold text-xs transition-all hover:bg-slate-700 hover:scale-[1.02] active:scale-[0.98]">
              Chat trực tiếp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
