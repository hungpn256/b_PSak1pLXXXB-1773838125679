import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Sparkles, Mail, Lock, Eye, EyeOff, User, ArrowRight, ShieldCheck } from "lucide-react";
import { motion as Motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { toast } from "sonner";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Mock signup delay
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Đăng ký tài khoản thành công!");
      navigate("/dashboard/image");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <Motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="flex justify-center">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-slate-900" />
            <span className="text-xl font-bold tracking-[0.2em] uppercase">imavid</span>
          </Link>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-slate-900">
          Bắt đầu hành trình sáng tạo
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500">
          Đã có tài khoản?{" "}
          <Link to="/login" className="font-semibold text-slate-900 hover:underline">
            Đăng nhập ngay
          </Link>
        </p>
      </Motion.div>

      <Motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 border border-slate-100 sm:rounded-xl sm:px-10">
          <form className="space-y-6" onSubmit={handleSignup}>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
                Tên của bạn
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-400" />
                </div>
                <Input
                  type="text"
                  required
                  placeholder="Nguyễn Văn A"
                  className="pl-10 h-11 rounded-lg border-slate-200 focus:border-slate-900 focus:ring-slate-900 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
                Địa chỉ Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-slate-400" />
                </div>
                <Input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="pl-10 h-11 rounded-lg border-slate-200 focus:border-slate-900 focus:ring-slate-900 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-400" />
                </div>
                <Input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Tối thiểu 8 ký tự"
                  className="pl-10 h-11 rounded-lg border-slate-200 focus:border-slate-900 focus:ring-slate-900 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-900"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 accent-slate-900 border-slate-300 rounded cursor-pointer transition-all hover:border-slate-400 focus:ring-slate-900/20"
                />
              </div>
              <div className="ml-3 text-xs">
                <label htmlFor="terms" className="font-medium text-slate-500 text-[14px]">
                  Tôi đồng ý với{" "}
                  <a href="#" className="font-semibold text-slate-900 hover:underline">Điều khoản dịch vụ</a>{" "}
                  và{" "}
                  <a href="#" className="font-semibold text-slate-900 hover:underline">
                    Chính sách bảo mật
                  </a>
                </label>
              </div>
            </div>

            <div>
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-all shadow-lg shadow-slate-200"
              >
                {isLoading ? (
                  <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Tạo tài khoản <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-50">
            
          </div>
        </div>
      </Motion.div>
    </div>
  );
}
