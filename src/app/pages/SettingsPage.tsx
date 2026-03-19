import {
  motion as Motion,
  AnimatePresence,
} from "motion/react";
import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  Smartphone,
  Globe,
  Moon,
  CreditCard,
  Save,
  X,
  Lock,
} from "lucide-react";

export default function SettingsPage() {
  const [isConfirmModalOpen, setIsConfirmModalOpen] =
    useState(false);
  const [password, setPassword] = useState("");

  const sections = [
    {
      id: "profile",
      title: "Hồ sơ cá nhân",
      icon: User,
      fields: [
        {
          label: "Tên hiển thị",
          value: "Minh Anh",
          type: "text",
        },
        {
          label: "Email",
          value: "demo@imavid.ai",
          type: "email",
        },
      ],
    },
    {
      id: "security",
      title: "Bảo mật",
      icon: Shield,
      description:
        "Quản lý mật khẩu và các lớp bảo mật bổ sung cho tài khoản của bạn.",
    },
  ];

  return (
    <div className="flex-1 bg-slate-50/30 overflow-y-auto">
      <div className="container mx-auto px-2 sm:px-8 py-4 sm:py-12 space-y-6 sm:space-y-10">
        <div className="space-y-1 px-1 sm:px-0">
          <h1 className="text-xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Cài đặt
          </h1>
          <p className="text-slate-500 font-medium text-xs sm:text-base opacity-80">
            Quản lý tài khoản và tùy chỉnh imavid.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:gap-6">
          {sections.map((section, idx) => (
            <Motion.div
              key={section.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="w-full bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm"
            >
              <div className="p-3 sm:p-6 border-b border-slate-100 flex items-center gap-3 bg-slate-50/30">
                <div className="p-1.5 sm:p-2 bg-white rounded-lg border border-slate-100 shadow-sm">
                  <section.icon className="size-3.5 sm:size-4 text-slate-900" />
                </div>
                <h2 className="text-xs sm:text-sm font-medium text-slate-900 tracking-tight uppercase sm:normal-case tracking-wider sm:tracking-normal">
                  {section.title}
                </h2>
              </div>

              <div className="p-3 sm:p-8 space-y-5 sm:space-y-8">
                {section.id === "security" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-8">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-medium text-slate-400 px-1 uppercase tracking-wider">
                        Mật khẩu hiện tại
                      </label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-900 transition-colors font-normal"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-medium text-slate-400 px-1 uppercase tracking-wider">
                        Mật khẩu mới
                      </label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-900 transition-colors font-normal"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    {section.fields && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-8">
                        {section.fields.map((field) => (
                          <div
                            key={field.label}
                            className="space-y-1.5"
                          >
                            <label className="text-[10px] font-medium text-slate-400 px-1 uppercase tracking-wider">
                              {field.label}
                            </label>
                            <input
                              type={field.type}
                              defaultValue={field.value}
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-900 transition-colors font-normal"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {section.controls && (
                      <div className="space-y-3 sm:space-y-6">
                        {section.controls.map((control) => (
                          <div
                            key={control.label}
                            className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0 gap-4"
                          >
                            <div className="space-y-0.5">
                              <p className="text-xs sm:text-sm font-medium text-slate-900">
                                {control.label}
                              </p>
                              <p className="text-[10px] sm:text-xs text-slate-400 font-normal">
                                {control.description}
                              </p>
                            </div>
                            {control.action === "toggle" ? (
                              <div className="w-8 h-5 sm:w-10 sm:h-6 bg-slate-200 rounded-full relative cursor-not-allowed shrink-0">
                                <div className="absolute left-0.5 top-0.5 w-4 h-4 sm:w-4 sm:h-4 bg-white rounded-full shadow-sm" />
                              </div>
                            ) : (
                              <button className="text-[10px] sm:text-xs font-medium text-slate-900 hover:text-slate-600 transition-colors shrink-0 whitespace-nowrap">
                                Thay đổi
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                <div className="pt-2 flex flex-col sm:flex-end sm:items-end">
                  <button
                    onClick={() => {
                      if (section.id === "profile") {
                        setIsConfirmModalOpen(true);
                      }
                    }}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-lg text-[10px] sm:text-xs font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-[0.98]"
                  >
                    {section.id === "security" ? (
                      "Cập nhật mật khẩu"
                    ) : (
                      <>
                        <Save className="size-3.5 sm:size-4" />
                        Lưu thay đổi
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isConfirmModalOpen && (
          <>
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsConfirmModalOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
            />
            <div className="fixed inset-0 flex items-end sm:items-center justify-center z-[101] p-0 sm:p-4 pointer-events-none">
              <Motion.div
                initial={{ opacity: 0, scale: 0.95, y: 100 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 100 }}
                className="w-full max-w-md bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border border-slate-100 pointer-events-auto"
              >
                <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-50 rounded-lg">
                      <Lock className="size-4 text-slate-900" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 tracking-tight">
                        Xác nhận bảo mật
                      </h3>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">
                        Nhập mật khẩu để tiếp tục
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsConfirmModalOpen(false)}
                    className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-50 text-slate-400 transition-colors"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <div className="p-8 space-y-6">
                  <div className="bg-amber-50 border border-amber-100/50 rounded-lg p-4">
                    <p className="text-[11px] text-amber-700 leading-relaxed font-medium">
                      Bạn đang thực hiện thay đổi thông tin quan
                      trọng (Email). Vui lòng xác nhận mật khẩu
                      hiện tại để đảm bảo an toàn cho tài khoản.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
                      Mật khẩu của bạn
                    </label>
                    <input
                      type="password"
                      autoFocus
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-900 transition-colors"
                    />
                  </div>
                </div>

                <div className="p-6 border-t border-slate-50 flex items-center justify-end gap-3 bg-slate-50/30">
                  <button
                    onClick={() => setIsConfirmModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    onClick={() => {
                      // Logic lưu thực tế sẽ ở đây
                      setIsConfirmModalOpen(false);
                      setPassword("");
                    }}
                    className="px-8 py-2.5 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95"
                  >
                    Xác nhận & Lưu
                  </button>
                </div>
              </Motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}