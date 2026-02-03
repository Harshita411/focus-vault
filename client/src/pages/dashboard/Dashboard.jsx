import {
  Brain,
  Clock,
  Database,
  Layers,
  Loader,
  Plus
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../api/axios";

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("medium");
  const [type, setType] = useState("note");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // 🟢 STEP 1 & 6: Fetch Intentional Items
  const fetchDashboard = async () => {
    try {
      const response = await api.get("/items");
      setItems(response.data);
    } catch (error) {
      console.error("Failed to fetch vault data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // 🟢 STEP 2: Capture (Fast Input)
  const handleCapture = async (e) => {
    e.preventDefault();
    if (!task) return;

    setIsSaving(true);
    try {
      await api.post("/items", {
        content: task,
        priority,
        type,
        dueDate: dueDate || null,
      });

      // Reset Form
      setTask("");
      setDueDate("");
      // Refresh list to show the new item (it will be scored)
      fetchDashboard();
    } catch (error) {
      console.error("Capture failed", error);
    } finally {
      setIsSaving(false);
    }
  };

  // 🟢 STEP 7: Review Action
  const handleReview = async (id) => {
    try {
      await api.post(`/items/${id}/review`);
      fetchDashboard(); // Refresh to update Attention Scores
    } catch (error) {
      console.error("Review update failed", error);
    }
  };

  return (
    <div className="h-full w-full p-6 text-white overflow-y-auto">
      {/* Header Area */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
            Vault Command
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Status: System Synchronized
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* --- LEFT: CAPTURE MODULE --- */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400">
                <Database size={22} />
              </div>
              <h2 className="text-xl font-semibold">Initialize Capture</h2>
            </div>

            <form onSubmit={handleCapture} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold ml-1">
                  Input Stream
                </label>
                <textarea
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="w-full bg-slate-950/40 border border-white/5 rounded-2xl p-4 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-slate-200 min-h-[120px] resize-none"
                  placeholder="Paste URL, raw text, or an idea..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold ml-1">
                    Priority Level
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full bg-slate-950/40 border border-white/5 rounded-xl p-3 text-slate-300 outline-none appearance-none cursor-pointer focus:border-blue-500/50"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold ml-1">
                    Target Recall
                  </label>
                  <input
                    type="datetime-local"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-slate-950/40 border border-white/5 rounded-xl p-3 text-slate-300 [color-scheme:dark] outline-none"
                  />
                </div>
              </div>

              <button
                disabled={isSaving}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 py-4 rounded-2xl font-bold flex justify-center items-center gap-2 transition-all shadow-xl shadow-blue-900/20 disabled:opacity-50"
              >
                {isSaving ? (
                  <Loader size={20} className="animate-spin" />
                ) : (
                  <Plus size={20} />
                )}
                Secure to Vault
              </button>
            </form>
          </div>

          {/* 🟢 STEP 4 & 5: Review Surfacing */}
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">
              High Attention Queue
            </h3>
            {items.filter((i) => i.isDue).length === 0 ? (
              <div className="text-center py-10 text-slate-600 italic">
                No items require immediate attention.
              </div>
            ) : (
              <div className="space-y-4">
                {items
                  .filter((i) => i.isDue)
                  .slice(0, 3)
                  .map((item) => (
                    <div
                      key={item._id}
                      className="flex justify-between items-center bg-slate-950/30 p-4 rounded-2xl border border-white/5"
                    >
                      <div>
                        <h4 className="font-medium text-slate-200">
                          {item.title}
                        </h4>
                        <p className="text-xs text-blue-400 mt-1 flex items-center gap-1">
                          <Brain size={12} /> Recall Prompt Ready
                        </p>
                      </div>
                      <button
                        onClick={() => handleReview(item._id)}
                        className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg text-xs font-bold transition-all border border-blue-500/20"
                      >
                        Process Review
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* --- RIGHT: SYSTEM INSIGHTS --- */}
        <div className="lg:col-span-5 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <Layers size={20} className="text-blue-400 mb-3" />
              <p className="text-xs text-slate-500 uppercase font-bold">
                Total Items
              </p>
              <p className="text-3xl font-bold mt-1">{items.length}</p>
            </div>
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <Clock size={20} className="text-purple-400 mb-3" />
              <p className="text-xs text-slate-500 uppercase font-bold">
                Due Today
              </p>
              <p className="text-3xl font-bold mt-1">
                {items.filter((i) => i.isDue).length}
              </p>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex-1">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">
              Attention Heatmap
            </h3>
            <div className="space-y-6">
              {items.slice(0, 5).map((item) => (
                <div key={item._id} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 truncate max-w-[150px]">
                      {item.title}
                    </span>
                    <span className="text-slate-500">
                      {Math.round(item.attentionScore)}% Intensity
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-1000 ${item.priority === "high" ? "bg-blue-500" : "bg-slate-600"}`}
                      style={{
                        width: `${Math.min(item.attentionScore, 100)}%`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
