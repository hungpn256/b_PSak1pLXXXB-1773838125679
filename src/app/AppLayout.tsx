import { Outlet, useLocation, Link } from "react-router";
import { Sparkles } from "lucide-react";

export default function AppLayout() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen bg-[#FDFDFD] selection:bg-slate-200 selection:text-slate-900 flex flex-col">
      {/* Navbar for Landing */}
      {!isDashboard && (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 flex items-center px-4 md:px-8">
          <div className="container mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-slate-900" />
              <span className="text-sm font-bold tracking-[0.2em] uppercase">imavid</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">
                Đăng nhập
              </Link>
              <Link to="/signup" className="text-[10px] font-bold text-slate-900 uppercase tracking-widest px-4 py-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                Đăng ký
              </Link>
            </div>
          </div>
        </nav>
      )}

      <main className={`flex-1 ${!isDashboard ? "pt-16" : ""}`}>
        <Outlet />
      </main>

      {!isDashboard && (
        <footer className="bg-white text-slate-900 py-6 md:py-24 px-4 border-t border-slate-100 relative mt-auto">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-6 md:mb-20">
              <div className="space-y-4 md:space-y-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-slate-900" />
                  <span className="text-sm font-bold tracking-[0.2em] uppercase">imavid</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Nền tảng sáng tạo nội dung AI hàng đầu, mang lại giải pháp hình ảnh và video chuyên nghiệp cho mọi nhu cầu.
                </p>
              </div>
              
              <div className="space-y-4 md:space-y-6">
                <h4 className="font-semibold text-slate-900 uppercase tracking-widest text-[10px]">Sản phẩm</h4>
                <ul className="space-y-3 md:space-y-4 text-slate-400 text-xs font-medium">
                  <li><Link to="/dashboard/image" className="hover:text-slate-900 transition-colors">imavid Image</Link></li>
                  <li><Link to="/dashboard/video" className="hover:text-slate-900 transition-colors">imavid Video</Link></li>
                  <li className="hover:text-slate-900 cursor-pointer transition-colors">Mô hình AI</li>
                </ul>
              </div>
              <div className="space-y-4 md:space-y-6">
                <h4 className="font-semibold text-slate-900 uppercase tracking-widest text-[10px]">Pháp lý</h4>
                <ul className="space-y-3 md:space-y-4 text-slate-400 text-xs font-medium">
                  <li className="hover:text-slate-900 cursor-pointer transition-colors">Điều khoản</li>
                  <li className="hover:text-slate-900 cursor-pointer transition-colors">Bảo mật</li>
                  <li className="hover:text-slate-900 cursor-pointer transition-colors">Cookie</li>
                </ul>
              </div>
              <div className="space-y-4 md:space-y-6">
                <h4 className="font-semibold text-slate-900 uppercase tracking-widest text-[10px]">Liên hệ</h4>
                <ul className="space-y-3 md:space-y-4 text-slate-400 text-xs font-medium">
                  <li className="hover:text-slate-900 cursor-pointer transition-colors">Twitter</li>
                  <li className="hover:text-slate-900 cursor-pointer transition-colors">Facebook</li>
                  <li className="hover:text-slate-900 cursor-pointer transition-colors">Email</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 md:pt-12 text-center">
              <p className="text-slate-300 text-[10px] font-medium tracking-wider uppercase">
                © 2026 imavid. Built with Precision.
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
