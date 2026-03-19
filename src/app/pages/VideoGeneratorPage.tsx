import { useState } from "react";
import {
  Video,
  Play,
  RefreshCw,
  Monitor,
  Smartphone,
  Layers,
  Clock,
  Maximize2,
  X,
  Plus,
  Filter,
  ChevronDown,
  Check,
  Clapperboard as Movie,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  motion as Motion,
  AnimatePresence,
} from "motion/react";
import Masonry, {
  ResponsiveMasonry,
} from "react-responsive-masonry";

const SAMPLE_VIDEOS: string[] = [
  "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1484589065579-248adc018443?auto=format&fit=crop&q=80&w=1200",
];

interface GeneratedVideo {
  id: string;
  url: string;
  prompt: string;
  model: string;
  resolution: string;
  aspect: string;
  timestamp: string;
  status?: "completed" | "processing" | "queued";
  progress?: number;
}

export default function VideoGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("veo3.1-fast");
  const [resolution, setResolution] = useState("1080p");
  const [aspect, setAspect] = useState("landscape");
  const [referenceImage, setReferenceImage] = useState<
    string | null
  >(null);
  const [isReferenceModalOpen, setIsReferenceModalOpen] =
    useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [credits, setCredits] = useState(120);
  const [history, setHistory] = useState<GeneratedVideo[]>([
    {
      id: "vid-processing-1",
      url: "",
      prompt:
        "Một chiếc xe cổ điển chạy dọc con đường ven biển lúc hoàng hôn với hiệu ứng cinematic",
      model: "Veo 3.1 Pro",
      resolution: "4K",
      aspect: "landscape",
      timestamp: "Đang xử lý",
      status: "processing",
      progress: 28,
    },
    {
      id: "vid-queued-1",
      url: "",
      prompt:
        "Thác nước hùng vĩ đổ xuống từ trên cao giữa rừng nhiệt đới mờ sương",
      model: "Veo 3.1 Fast",
      resolution: "1080p",
      aspect: "portrait",
      timestamp: "Đang chờ",
      status: "queued",
    },
    ...SAMPLE_VIDEOS.map((url, i) => ({
      id: `vid-${i}`,
      url,
      prompt: "Bối cảnh vũ trụ kỳ ảo với các vì sao lấp lánh",
      model: "Veo 3.1 Fast",
      resolution: "1080p",
      aspect: i % 2 === 0 ? "landscape" : "portrait",
      timestamp: "09:15 AM",
      status: "completed" as const,
    })),
  ]);
  const [selectedVideo, setSelectedVideo] =
    useState<GeneratedVideo | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterModel, setFilterModel] = useState<string>("all");
  const [filterAspect, setFilterAspect] =
    useState<string>("all");

  const filteredHistory = history.filter((vid) => {
    const matchModel =
      filterModel === "all" ||
      vid.model
        .toLowerCase()
        .includes(filterModel.toLowerCase());
    const matchAspect =
      filterAspect === "all" || vid.aspect === filterAspect;
    return matchModel && matchAspect;
  });

  const handleDeleteVideo = (id: string) => {
    const vidToDelete = history.find((vid) => vid.id === id);
    if (vidToDelete && referenceImage === vidToDelete.url) {
      setReferenceImage(null);
    }
    setHistory((prev) => prev.filter((vid) => vid.id !== id));
    if (selectedVideo?.id === id) setSelectedVideo(null);
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || credits < 15) return;
    setIsGenerating(true);
    setCredits((prev) => prev - 15);
    await new Promise((resolve) => setTimeout(resolve, 4000));

    const randomUrl =
      SAMPLE_VIDEOS[
        Math.floor(Math.random() * SAMPLE_VIDEOS.length)
      ];
    const newVideo: GeneratedVideo = {
      id: Date.now().toString(),
      url: `${randomUrl.split("?")[0]}?auto=format&fit=crop&q=80&w=1200&t=${Date.now()}`,
      prompt: prompt,
      model:
        model === "veo3.1-fast"
          ? "Veo 3.1 Fast"
          : model === "veo3.1-pro"
            ? "Veo 3.1 Pro"
            : "Veo 3.1 Experimental",
      resolution: resolution,
      aspect: aspect,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "completed",
    };

    setHistory((prev) => [newVideo, ...prev]);
    setIsGenerating(false);
  };

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-[calc(100vh-64px)] bg-white overflow-auto md:overflow-hidden">
      {/* Control Panel */}
      <aside className="w-full md:w-[380px] border-b md:border-b-0 md:border-r border-slate-100 flex flex-col h-auto md:h-full bg-white z-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] md:shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Video className="size-4 text-slate-900" />
              <h1 className="text-sm font-semibold text-slate-900 uppercase tracking-widest">
                Tạo Video
              </h1>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-full shadow-sm">
              <div className="size-1.5 rounded-full bg-indigo-400" />
              <span className="text-[10px] font-bold text-slate-600">
                {credits} Credits
              </span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-[0.15em]">
            Mô hình Veo 3.1
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 md:space-y-8 custom-scrollbar">
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Layers className="size-3" /> Ý tưởng video
            </label>
            <Textarea
              placeholder="Một bãi biển hoàng hôn với những con sóng vỗ nhẹ vào bờ..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[120px] md:min-h-[160px] text-sm border-slate-200 focus:border-slate-400 focus:ring-0 rounded-lg p-4 bg-slate-50/30 transition-all resize-none leading-relaxed"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                Cấu hình Model
              </label>
              <Select value={model} onValueChange={setModel}>
                <SelectTrigger className="h-11 text-sm rounded-lg border-slate-200 bg-white hover:border-slate-300 transition-colors shadow-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="veo3.1-fast">
                    Veo 3.1 Fast
                  </SelectItem>
                  <SelectItem value="veo3.1-pro">
                    Veo 3.1 Pro
                  </SelectItem>
                  <SelectItem value="veo3.1-experimental">
                    Veo 3.1 Experimental
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                Độ phân giải
              </label>
              <Select
                value={resolution}
                onValueChange={setResolution}
              >
                <SelectTrigger className="h-11 text-sm rounded-lg border-slate-200 bg-white hover:border-slate-300 transition-colors shadow-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="720p">720p HD</SelectItem>
                  <SelectItem value="1080p">
                    1080p Full HD
                  </SelectItem>
                  <SelectItem value="4k">
                    4K Ultra HD
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                Tỉ lệ khung hình
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    id: "landscape",
                    label: "16:9",
                    icon: Monitor,
                  },
                  {
                    id: "portrait",
                    label: "9:16",
                    icon: Smartphone,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setAspect(item.id)}
                    className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                      aspect === item.id
                        ? "bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-200"
                        : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    <item.icon className="size-4" />
                    <span className="text-[10px] font-medium tracking-tight">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center justify-between">
                <span>Hình ảnh nguồn (Reference)</span>
                {referenceImage && (
                  <button
                    onClick={() => setReferenceImage(null)}
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    Xóa
                  </button>
                )}
              </label>
              <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-horizontal scroll-smooth">
                <button className="flex-shrink-0 size-14 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 text-slate-400 hover:border-slate-400 hover:text-slate-600 transition-all bg-slate-50/50">
                  <Plus className="size-4" />
                </button>

                <button
                  onClick={() => setIsReferenceModalOpen(true)}
                  className="flex-shrink-0 size-14 flex flex-col items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-slate-400 hover:text-slate-900 transition-all bg-white shadow-sm"
                >
                  <Clock className="size-4" />
                  <span className="text-[8px] font-bold mt-1 uppercase">
                    Lịch sử
                  </span>
                </button>

                {history
                  .filter((vid) => vid.status === "completed")
                  .slice(0, 5)
                  .map((vid) => (
                    <button
                      key={vid.id}
                      onClick={() => setReferenceImage(vid.url)}
                      className={`flex-shrink-0 size-14 rounded-lg border overflow-hidden relative group transition-all ${
                        referenceImage === vid.url
                          ? "ring-2 ring-slate-900 border-transparent shadow-md"
                          : "border-slate-200"
                      }`}
                    >
                      <img
                        src={vid.url}
                        className="w-full h-full object-cover"
                      />
                      {referenceImage === vid.url ? (
                        <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center">
                          <div className="size-1.5 rounded-full bg-white shadow-sm" />
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Plus className="size-3 text-white" />
                        </div>
                      )}
                      {referenceImage === vid.url && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setReferenceImage(null);
                          }}
                          className="absolute top-0.5 right-0.5 size-4 bg-slate-900 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                        >
                          <X className="size-2.5" />
                        </button>
                      )}
                    </button>
                  ))}
              </div>
              <p className="text-[9px] text-slate-400 leading-tight">
                Biến hình ảnh tĩnh thành video sinh động.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6 border-t border-slate-100 bg-slate-50/30 sticky bottom-0 md:relative">
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Chi phí ước tính
            </span>
            <span className="text-[10px] font-bold text-slate-900">
              15 Credits
            </span>
          </div>
          <Button
            onClick={handleGenerate}
            disabled={
              !prompt.trim() || isGenerating || credits < 15
            }
            className="w-full h-12 text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-all shadow-xl shadow-slate-200 active:scale-[0.98]"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                ĐANG XỬ LÝ...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4 fill-white" />
                TẠO VIDEO
              </>
            )}
          </Button>
        </div>
      </aside>

      {/* History Grid Area */}
      <main className="flex-1 bg-slate-50/30 overflow-y-auto p-4 md:p-8 custom-scrollbar relative">
        <div className="max-w-[1200px] mx-auto space-y-6 md:space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200/60 pb-4 md:pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm">
                <Clock className="size-4 text-slate-400" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900 tracking-tight">
                  Thư viện Video
                </h2>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
                  Dự án gần đây
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 relative">
              <Button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                variant="outline"
                size="sm"
                className={`h-9 rounded-lg border-slate-200 bg-white text-xs font-medium transition-all ${
                  isFilterOpen ||
                  filterModel !== "all" ||
                  filterAspect !== "all"
                    ? "border-slate-900 text-slate-900"
                    : "text-slate-600"
                }`}
              >
                <Filter className="size-3.5 mr-2" />
                <span className="hidden sm:inline">
                  {filterModel !== "all" || filterAspect !== "all"
                    ? "Đang lọc"
                    : "Lọc kết quả"}
                </span>
                <ChevronDown
                  className={`size-3.5 sm:ml-2 transition-transform duration-200 ${isFilterOpen ? "rotate-180" : ""}`}
                />
              </Button>

              <AnimatePresence>
                {isFilterOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-[40]"
                      onClick={() => setIsFilterOpen(false)}
                    />
                    <Motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                        scale: 0.95,
                      }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-slate-100 z-[50] overflow-hidden"
                    >
                      <div className="p-4 space-y-5">
                        <div className="space-y-2.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Mô hình Video
                          </label>
                          <div className="flex flex-col gap-1">
                            {[
                              {
                                id: "all",
                                label: "Tất cả Model",
                              },
                              { id: "fast", label: "Veo 3.1 Fast" },
                              { id: "pro", label: "Veo 3.1 Pro" },
                            ].map((m) => (
                              <button
                                key={m.id}
                                onClick={() =>
                                  setFilterModel(m.id)
                                }
                                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                                  filterModel === m.id
                                    ? "bg-slate-900 text-white"
                                    : "hover:bg-slate-50 text-slate-600"
                                }`}
                              >
                                {m.label}
                                {filterModel === m.id && (
                                  <Check className="size-3" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2.5 pt-4 border-t border-slate-50">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Tỉ lệ video
                          </label>
                          <div className="flex flex-col gap-1">
                            {[
                              {
                                id: "all",
                                label: "Tất cả tỉ lệ",
                              },
                              {
                                id: "landscape",
                                label: "16:9 Hình ngang",
                              },
                              {
                                id: "portrait",
                                label: "9:16 Hình dọc",
                              },
                            ].map((a) => (
                              <button
                                key={a.id}
                                onClick={() =>
                                  setFilterAspect(a.id)
                                }
                                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                                  filterAspect === a.id
                                    ? "bg-slate-900 text-white"
                                    : "hover:bg-slate-50 text-slate-600"
                                }`}
                              >
                                {a.label}
                                {filterAspect === a.id && (
                                  <Check className="size-3" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>

                        {(filterModel !== "all" ||
                          filterAspect !== "all") && (
                          <button
                            onClick={() => {
                              setFilterModel("all");
                              setFilterAspect("all");
                            }}
                            className="w-full pt-4 border-t border-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] hover:text-slate-900 transition-colors"
                          >
                            Xóa tất cả lọc
                          </button>
                        )}
                      </div>
                    </Motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {filteredHistory.length > 0 ? (
            <ResponsiveMasonry
              columnsCountBreakPoints={{ 300: 1, 600: 2, 900: 3 }}
            >
              <Masonry gutter="16px">
                {filteredHistory.map((video) => (
                  <Motion.div
                    key={video.id}
                    layoutId={`container-vid-${video.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={
                      video.status === "completed"
                        ? { y: -4 }
                        : {}
                    }
                    onClick={() =>
                      video.status === "completed" &&
                      setSelectedVideo(video)
                    }
                    className={`group relative ${video.status === "completed" ? "cursor-pointer" : "cursor-default"}`}
                  >
                    <div className="bg-white border border-slate-200/60 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
                      <div className="relative overflow-hidden bg-slate-900 aspect-video">
                        {video.status === "completed" ? (
                          <>
                            <ImageWithFallback
                              src={video.url}
                              alt={video.prompt}
                              className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="h-12 w-12 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                                <Play className="size-5 text-white fill-white" />
                              </div>
                            </div>
                            <div className="absolute top-3 left-3 px-2 py-1 bg-black/40 backdrop-blur rounded text-[9px] font-bold text-white uppercase tracking-widest">
                              {video.resolution}
                            </div>
                          </>
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 space-y-4 bg-slate-900">
                            <div className="relative">
                              <RefreshCw
                                className={`size-10 text-white/30 ${video.status === "processing" ? "animate-spin" : ""}`}
                              />
                              {video.status === "queued" && (
                                <div className="absolute -top-1 -right-1 size-4 bg-indigo-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                                  <Clock className="size-2 text-white" />
                                </div>
                              )}
                            </div>
                            <div className="w-full max-w-[200px] space-y-2">
                              <div className="flex justify-between items-center text-[9px] font-bold text-white/40 uppercase tracking-[0.2em]">
                                <span>
                                  {video.status === "processing"
                                    ? "Đang kết xuất..."
                                    : "Trong hàng chờ"}
                                </span>
                                {video.status ===
                                  "processing" && (
                                  <span>{video.progress}%</span>
                                )}
                              </div>
                              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                                <Motion.div
                                  className={`h-full ${video.status === "processing" ? "bg-white/80" : "bg-white/20"}`}
                                  initial={{ width: 0 }}
                                  animate={{
                                    width:
                                      video.status === "processing"
                                        ? `${video.progress}%`
                                        : "10%",
                                  }}
                                  transition={{
                                    duration: 1.5,
                                    ease: "easeInOut",
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="p-4 bg-white">
                        <p className="text-[13px] text-slate-600 line-clamp-1 mb-2 font-medium">
                          {video.prompt}
                        </p>
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                          <span className="flex items-center gap-1.5">
                            <Movie className="size-2.5" />{" "}
                            {video.model}
                          </span>
                          <span>{video.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  </Motion.div>
                ))}
              </Masonry>
            </ResponsiveMasonry>
          ) : (
            <div className="w-full py-20 md:py-32 flex flex-col items-center justify-center text-center text-slate-400">
              <div className="p-5 bg-white rounded-full border border-slate-100 mb-6 shadow-sm">
                <Filter className="size-10 opacity-20 text-slate-900" />
              </div>
              <p className="text-sm font-medium text-slate-600">
                Không tìm thấy video phù hợp
              </p>
              <p className="text-xs text-slate-400 mt-1 mb-8 max-w-[240px] leading-relaxed">
                Hãy thử thay đổi tiêu chí lọc để xem lại các dự
                án video cũ của bạn.
              </p>
              <Button
                onClick={() => {
                  setFilterModel("all");
                  setFilterAspect("all");
                }}
                className="h-10 px-6 rounded-lg bg-slate-900 text-white text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95"
              >
                Xóa tất cả lọc
              </Button>
            </div>
          )}
        </div>

        {/* Selected Video Overlay */}
        <AnimatePresence>
          {selectedVideo && (
            <>
              <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedVideo(null)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[200]"
              />
              <Motion.div
                layoutId={`container-vid-${selectedVideo.id}`}
                className="fixed inset-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:top-20 md:bottom-20 md:w-full md:max-w-4xl bg-white z-[201] rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-slate-200"
              >
                <div className="flex-1 bg-slate-900 flex items-center justify-center relative group p-4">
                  <ImageWithFallback
                    src={selectedVideo.url}
                    alt={selectedVideo.prompt}
                    className="max-w-full max-h-full object-contain opacity-90"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-16 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 shadow-2xl">
                      <Play className="size-6 text-white fill-white ml-1" />
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-[320px] bg-white flex flex-col h-auto md:h-full border-t md:border-t-0 md:border-l border-slate-100">
                  <div className="p-6 flex-1 overflow-y-auto space-y-6 custom-scrollbar">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-widest">
                        Chi tiết video
                      </h3>
                      <button
                        onClick={() => setSelectedVideo(null)}
                        className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
                      >
                        <X className="size-4" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          Ý tưởng (Prompt)
                        </label>
                        <p className="text-xs text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                          {selectedVideo.prompt}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Model
                          </label>
                          <p className="text-[11px] font-semibold text-slate-900">
                            {selectedVideo.model}
                          </p>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Độ phân giải
                          </label>
                          <p className="text-[11px] font-semibold text-slate-900 uppercase">
                            {selectedVideo.resolution}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 border-t border-slate-100 bg-slate-50/30 space-y-3">
                    <Button className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-all shadow-lg shadow-slate-200 text-xs font-bold uppercase tracking-widest">
                      <RefreshCw className="mr-2 h-3.5 w-3.5" />
                      Tạo lại video này
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        className="h-10 rounded-lg border-slate-200 text-xs font-bold uppercase tracking-widest"
                      >
                        Tải về
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() =>
                          handleDeleteVideo(selectedVideo.id)
                        }
                        className="h-10 rounded-lg border-slate-200 text-red-500 hover:bg-red-50 hover:border-red-100 text-xs font-bold uppercase tracking-widest"
                      >
                        Xóa
                      </Button>
                    </div>
                  </div>
                </div>
              </Motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Reference Library Modal */}
        <AnimatePresence>
          {isReferenceModalOpen && (
            <>
              <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsReferenceModalOpen(false)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[200]"
              />
              <Motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed inset-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:top-20 md:bottom-20 md:w-full md:max-w-4xl bg-white z-[201] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-50 rounded-lg">
                      <Clock className="size-4 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 tracking-tight">
                        Thư viện của bạn
                      </h3>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">
                        Sử dụng dự án cũ làm nguồn
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsReferenceModalOpen(false)}
                    className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar bg-slate-50/30">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {history
                      .filter((vid) => vid.status === "completed")
                      .map((vid) => (
                        <button
                          key={vid.id}
                          onClick={() => {
                            setReferenceImage(vid.url);
                            setIsReferenceModalOpen(false);
                          }}
                          className={`group relative aspect-video rounded-xl overflow-hidden border transition-all ${
                            referenceImage === vid.url
                              ? "ring-2 ring-slate-900 border-transparent shadow-lg"
                              : "border-slate-200 hover:border-slate-400"
                          }`}
                        >
                          <img
                            src={vid.url}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <div className="size-8 bg-white/90 rounded-lg flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                              <Plus className="size-4 text-slate-900" />
                            </div>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              </Motion.div>
            </>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
