import { useState } from "react";
import { motion as Motion } from "motion/react";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Filter, 
  Download, 
  ChevronDown,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  title: string;
  description: string;
  date: string;
  status: "completed" | "pending" | "failed";
  category: string;
}

export default function TransactionPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const transactions: Transaction[] = [
    {
      id: "1",
      type: "credit",
      amount: 150,
      title: "Nạp credits",
      description: "Thanh toán qua Stripe",
      date: "10 phút trước",
      status: "completed",
      category: "purchase",
    },
    {
      id: "2",
      type: "debit",
      amount: 25,
      title: "Tạo hình ảnh",
      description: "Nano Banana Pro Model",
      date: "1 giờ trước",
      status: "completed",
      category: "generation",
    },
    {
      id: "3",
      type: "debit",
      amount: 10,
      title: "Tạo video",
      description: "Video 60 giây, 4K",
      date: "2 giờ trước",
      status: "completed",
      category: "generation",
    },
    {
      id: "4",
      type: "credit",
      amount: 50,
      title: "Bonus hàng tháng",
      description: "Chương trình khách hàng trung thành",
      date: "Hôm qua",
      status: "completed",
      category: "bonus",
    },
    {
      id: "5",
      type: "debit",
      amount: 5,
      title: "Tạo hình ảnh",
      description: "Nano Banana v2.0 Model",
      date: "Hôm qua",
      status: "completed",
      category: "generation",
    },
    {
      id: "6",
      type: "credit",
      amount: 200,
      title: "Nâng cấp subscription",
      description: "Gói Pro hàng tháng",
      date: "3 ngày trước",
      status: "pending",
      category: "subscription",
    },
    {
      id: "7",
      type: "debit",
      amount: 15,
      title: "Tạo hình ảnh",
      description: "Nano Banana Lite Model",
      date: "3 ngày trước",
      status: "completed",
      category: "generation",
    },
    {
      id: "8",
      type: "credit",
      amount: 100,
      title: "Nạp credits",
      description: "Thanh toán qua PayPal",
      date: "1 tuần trước",
      status: "completed",
      category: "purchase",
    },
  ];

  const filteredTransactions = transactions.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "all" || t.status === filterStatus;
    const matchType = filterType === "all" || t.type === filterType;
    return matchSearch && matchStatus && matchType;
  });

  const totalCredit = transactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDebit = transactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalCredit - totalDebit;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-50 text-green-700 border-green-100";
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-100";
      case "failed":
        return "bg-red-50 text-red-700 border-red-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Hoàn thành";
      case "pending":
        return "Đang chờ";
      case "failed":
        return "Thất bại";
      default:
        return status;
    }
  };

  return (
    <div className="flex-1 bg-slate-50/30 overflow-y-auto">
      <div className="container mx-auto px-4 md:px-8 py-6 md:py-12 space-y-8">
        {/* Header */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Lịch sử giao dịch
            </h1>
            <p className="text-sm text-slate-500">
              Theo dõi tất cả các giao dịch và quản lý tài khoản của bạn
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: "Số dư hiện tại",
                value: balance,
                icon: DollarSign,
                color: "bg-slate-50 text-slate-900",
                borderColor: "border-slate-200",
              },
              {
                label: "Tổng nạp vào",
                value: totalCredit,
                icon: TrendingUp,
                color: "bg-green-50 text-green-600",
                borderColor: "border-green-100",
              },
              {
                label: "Tổng sử dụng",
                value: totalDebit,
                icon: TrendingDown,
                color: "bg-red-50 text-red-600",
                borderColor: "border-red-100",
              },
            ].map((stat, index) => (
              <Motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 md:p-6 rounded-lg border ${stat.color} ${stat.borderColor}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-600 uppercase tracking-widest mb-1">
                      {stat.label}
                    </p>
                    <p className="text-2xl md:text-3xl font-bold">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <stat.icon className="size-5 md:size-6" />
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 relative">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm giao dịch..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 relative">
            <Button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              variant="outline"
              size="sm"
              className={`h-10 rounded-lg border-slate-200 bg-white text-xs font-medium transition-all ${
                isFilterOpen ||
                filterStatus !== "all" ||
                filterType !== "all"
                  ? "border-slate-900 text-slate-900"
                  : "text-slate-600"
              }`}
            >
              <Filter className="size-3.5 mr-2" />
              <span>Lọc</span>
              <ChevronDown
                className={`size-3.5 ml-2 transition-transform duration-200 ${
                  isFilterOpen ? "rotate-180" : ""
                }`}
              />
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="h-10 rounded-lg border-slate-200 bg-white text-xs font-medium text-slate-600"
            >
              <Download className="size-3.5 mr-2" />
              <span>Xuất</span>
            </Button>

            {isFilterOpen && (
              <>
                <div
                  className="fixed inset-0 z-[40]"
                  onClick={() => setIsFilterOpen(false)}
                />
                <Motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-slate-100 z-[50] overflow-hidden"
                >
                  <div className="p-4 space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Loại giao dịch
                      </label>
                      <Select value={filterType} onValueChange={setFilterType}>
                        <SelectTrigger className="h-9 text-xs rounded-lg border-slate-200 bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tất cả loại</SelectItem>
                          <SelectItem value="credit">Nạp vào</SelectItem>
                          <SelectItem value="debit">Sử dụng</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-50">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Trạng thái
                      </label>
                      <Select value={filterStatus} onValueChange={setFilterStatus}>
                        <SelectTrigger className="h-9 text-xs rounded-lg border-slate-200 bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tất cả trạng thái</SelectItem>
                          <SelectItem value="completed">Hoàn thành</SelectItem>
                          <SelectItem value="pending">Đang chờ</SelectItem>
                          <SelectItem value="failed">Thất bại</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </Motion.div>
              </>
            )}
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction, index) => (
              <Motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                className="flex items-center justify-between p-4 md:p-5 bg-white border border-slate-100 rounded-lg hover:shadow-md hover:shadow-slate-200/50 transition-all group"
              >
                {/* Left Content */}
                <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                  <div
                    className={`p-2.5 rounded-lg flex-shrink-0 ${
                      transaction.type === "credit"
                        ? "bg-green-50 text-green-600"
                        : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    {transaction.type === "credit" ? (
                      <ArrowDownLeft className="size-4 md:size-5" />
                    ) : (
                      <ArrowUpRight className="size-4 md:size-5" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs md:text-sm font-semibold text-slate-900 mb-0.5 truncate">
                      {transaction.title}
                    </h3>
                    <p className="text-[10px] md:text-xs text-slate-500 truncate">
                      {transaction.description}
                    </p>
                  </div>
                </div>

                {/* Middle Content */}
                <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-xs text-slate-400 mb-1">{transaction.date}</p>
                    <span
                      className={`inline-block px-2 py-1 text-[10px] font-medium border rounded-md ${getStatusColor(
                        transaction.status
                      )}`}
                    >
                      {getStatusLabel(transaction.status)}
                    </span>
                  </div>
                </div>

                {/* Amount */}
                <div
                  className={`text-right ml-4 md:ml-6 flex-shrink-0 font-bold text-sm md:text-base ${
                    transaction.type === "credit"
                      ? "text-green-600"
                      : "text-slate-900"
                  }`}
                >
                  {transaction.type === "credit" ? "+" : "-"}
                  {transaction.amount}
                </div>
              </Motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <Calendar className="size-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-500 font-medium">Không tìm thấy giao dịch</p>
              <p className="text-slate-400 text-sm">
                Thử lại với các bộ lọc khác
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
