import { Zap, Shield, Palette, Globe } from "lucide-react";
import { motion as Motion } from "motion/react";

const features = [
  {
    icon: Zap,
    title: "Tốc Độ Ánh Sáng",
    description: "Tạo hình ảnh và video chất lượng cao chỉ trong vài giây với các mô hình AI được tối ưu hóa.",
  },
  {
    icon: Shield,
    title: "Bảo Mật & Riêng Tư",
    description: "Sáng tạo của bạn là của bạn. Chúng tôi ưu tiên quyền riêng tư và bảo mật dữ liệu của bạn.",
  },
  {
    icon: Palette,
    title: "Sáng Tạo Không Giới Hạn",
    description: "Từ ảnh thực tế đến nghệ thuật trừu tượng, tạo ra bất cứ điều gì bạn có thể tưởng tượng.",
  },
  {
    icon: Globe,
    title: "Nhiều Định Dạng",
    description: "Xuất ở nhiều định dạng và độ phân giải khác nhau cho mọi nền tảng hoặc trường hợp sử dụng.",
  }
];

export function Features() {
  return (
    <div className="py-16 md:py-24 px-4 bg-white border-b border-slate-100">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-3">
          <Motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-medium text-slate-900 tracking-tight"
          >
            Giải pháp sáng tạo toàn diện
          </Motion.h2>
          <Motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm text-slate-500 mx-auto max-w-xl leading-relaxed"
          >
            Được thiết kế để tối ưu hóa quy trình làm việc của các chuyên gia sáng tạo, 
            mang lại kết quả vượt trội với nỗ lực tối thiểu.
          </Motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 border border-slate-100 rounded-xl overflow-hidden shadow-sm">
          {features.map((feature, index) => (
            <Motion.div 
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white group hover:bg-slate-50/50 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-6 border border-slate-100 bg-slate-50 text-slate-400 group-hover:text-slate-900 transition-colors">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold mb-3 text-slate-900 uppercase tracking-wider">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed text-[13px]">{feature.description}</p>
            </Motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
