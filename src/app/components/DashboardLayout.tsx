import { Outlet, NavLink, Link, useNavigate } from "react-router";
import { Sparkles, Image, Video, Library, ChevronLeft, LogOut, Settings, HelpCircle, CreditCard, Zap, Menu, X, Wallet } from "lucide-react";
import { motion as Motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navItems = [
    { name: "Tạo hình ảnh", path: "/dashboard/image", icon: Image },
    { name: "Tạo video", path: "/dashboard/video", icon: Video },
    { name: "Thư viện", path: "/dashboard/library", icon: Library },
    { name: "Mua Credit", path: "/dashboard/subscription", icon: CreditCard },
    { name: "Giao dịch", path: "/dashboard/transaction", icon: Wallet },
  ];

  const sidebarContent = (
    <>
      <div className="p-6 border-b border-slate-100 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-slate-900" />
          <span className="text-sm font-bold tracking-[0.2em] uppercase">imavid</span>
        </Link>
        <button className="md:hidden p-2 text-slate-400" onClick={() => setIsMobileMenuOpen(false)}>
          <X className="size-5" />
        </button>
      </div>

      <nav className="p-4 flex-1 space-y-1 overflow-y-auto">
        <div className="mb-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-4">Công cụ AI</div>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setIsMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? "bg-slate-900 text-white shadow-md shadow-slate-200/50"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            <span className="font-medium tracking-tight">{item.name}</span>
          </NavLink>
        ))}

        <div className="pt-8 mb-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-4">Cài đặt & Hỗ trợ</div>
        {[
          { name: "Tùy chọn", path: "/dashboard/settings", icon: Settings },
          { name: "Trợ giúp", path: "/dashboard/help", icon: HelpCircle },
        ].map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setIsMobileMenuOpen(false)}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? "bg-slate-900 text-white shadow-md shadow-slate-200/50"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            <span className="font-medium tracking-tight">{item.name}</span>
          </NavLink>
        ))}

        <div className="mx-4 mt-8 p-4 border border-slate-100 rounded-xl bg-slate-50/50">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ví Credit</span>
              <Zap className="size-3 text-emerald-500 fill-emerald-500" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-bold text-slate-900 tracking-tight">1.250 <span className="text-xs font-normal text-slate-400 ml-0.5">pts</span></h4>
              <p className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">Sử dụng vĩnh viễn</p>
            </div>
            <Link 
              to="/dashboard/subscription" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center w-full py-2.5 bg-slate-900 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-sm"
            >
              Nạp thêm
            </Link>
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={() => {
            toast.success("Đã đăng xuất");
            navigate("/login");
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all text-left"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="font-medium tracking-tight">Đăng xuất</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-[#FDFDFD]">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 md:hidden"
            />
            <Motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-[60] flex flex-col border-r border-slate-100 md:hidden shadow-2xl"
            >
              {sidebarContent}
            </Motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-slate-100 flex-col bg-white shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              className="md:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="size-5" />
            </button>
            <Link to="/" className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400 hidden sm:block">
              <ChevronLeft className="h-4 w-4" />
            </Link>
            <h2 className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-[0.2em] sm:tracking-[0.3em] truncate max-w-[100px] sm:max-w-none">
              Studio
            </h2>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest leading-none">Minh Anh</span>
              <span className="text-[9px] font-medium text-emerald-500 uppercase tracking-widest mt-1">Verified User</span>
            </div>
            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-slate-900 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider shadow-lg shadow-slate-200">
              MA
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto relative bg-[#FDFDFD]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
