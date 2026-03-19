import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { motion as Motion } from "motion/react";
import { useNavigate } from "react-router";

export function Hero() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/dashboard/image");
  };

  return (
    <div className="relative overflow-hidden bg-white pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
      <div className="container mx-auto text-center">
        <Motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-slate-50 text-slate-500 px-4 py-1.5 rounded-full mb-8 border border-slate-200">
            <Sparkles className="size-3.5" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">imavid — Sáng tạo không giới hạn</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-slate-900 leading-[1.15]">
            Nền tảng sáng tạo <br />
            <span className="text-slate-400">Hình ảnh & Video AI</span>
          </h1>
        
          <p className="text-sm md:text-base text-slate-500 mx-auto mb-10 leading-relaxed max-w-2xl">
            Biến ý tưởng thành tác phẩm thị giác sống động chỉ trong tích tắc. 
            Công nghệ AI tiên tiến giúp quy trình sáng tạo trở nên đơn giản, 
            hiệu quả và chuyên nghiệp hơn bao giờ hết.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button 
              onClick={handleStart} 
              className="h-11 px-8 text-sm font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-all shadow-sm"
            >
              Bắt đầu sáng tạo
            </Button>
            <Button 
              variant="outline" 
              className="h-11 px-8 text-sm font-medium border-slate-200 rounded-lg hover:bg-slate-50 transition-all text-slate-600"
            >
              Xem các dự án
            </Button>
          </div>
          
          <Motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 grid grid-cols-3 gap-4 border-t border-slate-100 pt-10"
          >
            <div className="space-y-1">
              <div className="text-xl font-medium text-slate-900">10M+</div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Hình ảnh</div>
            </div>
            <div className="space-y-1">
              <div className="text-xl font-medium text-slate-900">500K+</div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Video</div>
            </div>
            <div className="space-y-1">
              <div className="text-xl font-medium text-slate-900">99%</div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Tin dùng</div>
            </div>
          </Motion.div>
        </Motion.div>
      </div>
    </div>
  );
}
