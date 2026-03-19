import { Check, Sparkles, Zap, Shield, Crown, Coins, ShoppingCart } from "lucide-react";
import { Button } from "../components/ui/button";
import { motion as Motion } from "motion/react";

const PLANS = [
  {
    name: "Gói Nano",
    price: "49.000",
    description: "Lý tưởng để thử nghiệm các tính năng cơ bản.",
    credits: "100 Credits",
    buttonText: "Chọn gói Nano",
    isCurrent: false,
    highlight: false,
    icon: Zap,
  },
  {
    name: "Gói Starter",
    price: "249.000",
    description: "Khởi đầu hoàn hảo cho dự án cá nhân nhỏ.",
    credits: "500 Credits",
    buttonText: "Chọn gói Starter",
    isCurrent: false,
    highlight: false,
    icon: Zap,
  },
  {
    name: "Gói Creator",
    price: "799.000",
    description: "Dành cho những nhà sáng tạo nội dung chuyên nghiệp.",
    credits: "2000 Credits",
    buttonText: "Chọn gói Creator",
    isCurrent: false,
    highlight: true,
    icon: Crown,
  },
  {
    name: "Gói Studio",
    price: "1.499.000",
    description: "Giải pháp tối ưu cho các studio và team sáng tạo.",
    credits: "5000 Credits",
    buttonText: "Chọn gói Studio",
    isCurrent: false,
    highlight: false,
    icon: Shield,
  },
  {
    name: "Gói Professional",
    price: "2.799.000",
    description: "Sản xuất nội dung quy mô lớn với chi phí tối ưu.",
    credits: "10.000 Credits",
    buttonText: "Chọn gói Professional",
    isCurrent: false,
    highlight: false,
    icon: Crown,
  },
  {
    name: "Gói Agency",
    price: "4.999.000",
    description: "Gói credit cực lớn dành cho các Agency chuyên nghiệp.",
    credits: "20.000 Credits",
    buttonText: "Chọn gói Agency",
    isCurrent: false,
    highlight: false,
    icon: Sparkles,
  },
];

export default function SubscriptionPage() {
  return (
    <div className="flex-1 bg-slate-50/30 overflow-y-auto custom-scrollbar">
      <div className="container mx-auto px-4 md:px-8 py-8 md:py-16 space-y-12 md:space-y-24">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest"
          >
            <Sparkles className="size-3" /> Gói dịch vụ của bạn
          </Motion.div>
          <Motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold text-slate-900 tracking-tight"
          >
            Mua Credit - Sáng tạo không giới hạn
          </Motion.h1>
          <Motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-sm leading-relaxed"
          >
            Chọn gói Credit phù hợp với nhu cầu của bạn. Không phí duy trì hàng tháng, nạp một lần dùng mãi mãi.
          </Motion.p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PLANS.map((plan, index) => (
            <Motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 3) }}
              className={`relative flex flex-col bg-white rounded-xl border transition-all duration-300 ${
                plan.highlight 
                  ? "border-slate-900 shadow-2xl shadow-slate-200 scale-105 z-10" 
                  : "border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                  Phổ biến nhất
                </div>
              )}

              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${plan.highlight ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-400'}`}>
                      <plan.icon className="size-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                  </div>
                  <p className="text-xs text-slate-500 min-h-[32px]">{plan.description}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                    {plan.price !== "Liên hệ" && <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">VNĐ</span>}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-50 w-fit px-2 py-1 rounded">
                    <Zap className="size-2.5 fill-emerald-500" /> {plan.credits} (Tiết kiệm)
                  </div>
                </div>

                <Button
                  variant={plan.highlight ? "default" : "outline"}
                  className={`w-full h-12 rounded-lg font-bold text-xs uppercase tracking-widest transition-all ${
                    plan.highlight 
                      ? "bg-slate-900 hover:bg-slate-800 text-white shadow-xl shadow-slate-200" 
                      : plan.isCurrent 
                        ? "bg-slate-50 border-slate-200 text-slate-400 cursor-default" 
                        : "bg-white border-slate-200 hover:border-slate-900 text-slate-600 hover:text-slate-900"
                  }`}
                  disabled={plan.isCurrent}
                >
                  {plan.buttonText}
                </Button>
              </div>
            </Motion.div>
          ))}
        </div>

        {/* FAQ Preview */}
        <div className="bg-white border border-slate-100 rounded-xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-2 max-w-md">
            <h4 className="text-lg font-bold text-slate-900 tracking-tight">Bạn cần một giải pháp tùy chỉnh?</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Chúng tôi cung cấp các gói dịch vụ linh hoạt cho các studio và doanh nghiệp có nhu cầu sản xuất nội dung AI số lượng lớn.
            </p>
          </div>
          <Button variant="outline" className="h-12 px-8 rounded-lg border-slate-200 font-bold text-xs uppercase tracking-widest text-slate-600 hover:text-slate-900 hover:border-slate-900 transition-all">
            Chat với chuyên gia
          </Button>
        </div>
      </div>
    </div>
  );
}

