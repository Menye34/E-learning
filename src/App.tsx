import { useState, useMemo } from "react";
import { 
  ShieldCheck, 
  Wifi, 
  HelpCircle, 
  Zap, 
  Activity, 
  HardDrive, 
  Globe, 
  FileText,
  AlertTriangle,
  CheckCircle2,
  Download,
  Play,
  BookOpen,
  WifiOff,
  Clock,
  ChevronRight,
  Monitor,
  Settings,
  X,
  RefreshCw,
  Layers
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAdaptiveEngine } from "./hooks/useAdaptiveEngine";
import { MOCK_COURSES } from "./mockData";
import { Course } from "./types";

export default function App() {
  const { latency, packetLoss, quality } = useAdaptiveEngine();
  const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeTab, setActiveTab] = useState<'library' | 'downloads'>('library');
  
  // Settings State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [syncFrequency, setSyncFrequency] = useState('15m');
  const [conflictStrategy, setConflictStrategy] = useState('server');

  const filteredCourses = useMemo(() => {
    if (activeTab === 'downloads') {
      return courses.filter(c => c.lessons.some(l => l.isDownloaded));
    }
    return courses;
  }, [courses, activeTab]);

  const toggleDownload = (courseId: string, lessonId: string) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          lessons: c.lessons.map(l => l.id === lessonId ? { ...l, isDownloaded: !l.isDownloaded } : l)
        };
      }
      return c;
    }));
  };

  const getStatusColor = () => {
    switch(quality) {
      case 'excellent': return 'bg-emerald-500';
      case 'good': return 'bg-blue-500';
      case 'fair': return 'bg-amber-500';
      case 'poor': return 'bg-orange-500';
      case 'offline': return 'bg-rose-500';
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-4 md:p-8 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      <div className="max-w-7xl mx-auto h-full">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-200"
            >
              N
            </motion.div>
            <div onClick={() => setSelectedCourse(null)} className="cursor-pointer">
              <h1 className="text-2xl font-bold tracking-tight">Nexus Learn <span className="text-indigo-600">Adaptive</span></h1>
              <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Education without borders</p>
            </div>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <AnimatePresence mode="wait">
              <motion.div 
                 key={quality}
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 exit={{ y: -20, opacity: 0 }}
                 className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border shadow-sm transition-colors
                  ${quality === 'offline' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}
              >
                <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${getStatusColor()}`}></span>
                {quality === 'offline' ? 'Offline Mode Active' : `Connected: ${quality.toUpperCase()}`}
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsSettingsOpen(true)}
                className="w-10 h-10 bg-white rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm active:scale-95"
              >
                <Settings size={20} />
              </button>
              <div className="w-10 h-10 bg-stone-200 rounded-full border border-stone-300 overflow-hidden shadow-inner shrink-0">
                <img src="https://picsum.photos/seed/user/100/100" alt="User Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-6 min-h-[800px] md:h-[calc(100vh-180px)]">
          
          {/* Active Learning / Course Library Card */}
          <motion.div 
            layout
            className="md:col-span-12 lg:col-span-5 md:row-span-4 bg-white rounded-[2.5rem] p-8 shadow-sm border border-stone-200 flex flex-col group overflow-hidden"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-xl text-stone-800">{selectedCourse ? "Course Lessons" : "Available Courses"}</h2>
                  <p className="text-xs text-stone-400">{selectedCourse ? selectedCourse.title : "Pick up where you left off"}</p>
                </div>
              </div>
              <div className="flex bg-stone-100 p-1 rounded-xl">
                 <button 
                  onClick={() => setActiveTab('library')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'library' ? 'bg-white shadow-sm text-indigo-600' : 'text-stone-500'}`}
                 >Library</button>
                 <button 
                  onClick={() => setActiveTab('downloads')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'downloads' ? 'bg-white shadow-sm text-indigo-600' : 'text-stone-500'}`}
                 >Offline</button>
              </div>
            </div>

            <div className="flex-grow overflow-y-auto pr-2 space-y-4 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {selectedCourse ? (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    <button 
                      onClick={() => setSelectedCourse(null)}
                      className="text-indigo-600 text-xs font-bold flex items-center gap-1 mb-4 hover:underline"
                    >Back to Library</button>
                    {selectedCourse.lessons.map((lesson, i) => (
                      <div key={lesson.id} className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100 group/lesson">
                        <div className="flex gap-4 items-center">
                          <div className={`p-2 rounded-lg ${lesson.isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-white text-stone-400'}`}>
                            {lesson.type === 'video' ? <Play size={16} /> : <FileText size={16} />}
                          </div>
                          <div>
                            <h4 className="font-bold text-stone-800 text-sm group-hover/lesson:text-indigo-600 transition-colors uppercase tracking-tight">{lesson.title}</h4>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[10px] text-stone-400 font-mono flex items-center gap-1"><Clock size={10} />{lesson.duration}m</span>
                              {lesson.isDownloaded && <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1"><CheckCircle2 size={10} />Offline Ready</span>}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => toggleDownload(selectedCourse.id, lesson.id)}
                          className={`p-2 rounded-xl transition-all ${lesson.isDownloaded ? 'text-emerald-500 bg-emerald-50' : 'text-stone-300 hover:bg-stone-200'}`}
                        >
                          <Download size={18} />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  filteredCourses.map((course, i) => (
                    <motion.div 
                      key={course.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={() => setSelectedCourse(course)}
                      className="group/course p-4 bg-white border border-stone-200 rounded-3xl cursor-pointer hover:border-indigo-200 hover:shadow-md transition-all flex gap-4"
                    >
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                         <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover/course:scale-110 transition-transform" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between py-1">
                        <div>
                          <h3 className="font-bold text-stone-800 leading-tight group-hover/course:text-indigo-600 transition-colors">{course.title}</h3>
                          <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-0.5">{course.instructor}</p>
                        </div>
                        <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden mt-2">
                           <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${course.progress}%` }}
                            className="bg-indigo-600 h-full rounded-full"
                           />
                        </div>
                      </div>
                      <div className="self-center p-2 text-stone-300 group-hover/course:text-indigo-600 transition-all group-hover/course:translate-x-1">
                        <ChevronRight size={20} />
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Live Network Simulation Widget */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="md:col-span-12 lg:col-span-4 md:row-span-2 bg-stone-900 rounded-[2.5rem] p-8 text-white overflow-hidden relative border border-stone-800"
          >
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-stone-500 text-[10px] font-bold uppercase tracking-[0.2em]">Edge Node Status</h3>
                <Wifi size={16} className={`transition-colors ${quality === 'offline' ? 'text-rose-500' : 'text-indigo-500 animate-pulse'}`} />
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <div className={`text-5xl font-mono font-medium tracking-tighter ${quality === 'offline' ? 'text-rose-500' : ''}`}>
                  {quality === 'offline' ? '---' : latency}
                </div>
                <div className="text-sm text-stone-500 font-mono uppercase tracking-widest">ms Latency</div>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className={`text-[10px] px-2 py-1 rounded-md border flex items-center gap-1.5 font-bold uppercase tracking-wider transition-colors
                  ${quality === 'offline' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                  <AlertTriangle size={10} />
                  {quality === 'offline' ? 'Network Disconnected' : 'Congested: US-EAST-1'}
                </div>
                <div className="text-[10px] bg-stone-800 text-stone-400 px-2 py-1 rounded-md flex items-center gap-1.5 font-bold uppercase tracking-wider">
                  <Globe size={10} />
                  Packet Loss: {quality === 'offline' ? '100' : packetLoss}%
                </div>
              </div>
            </div>
            
            {/* Visual decoration - Animated Bars */}
            <div className="absolute bottom-0 right-0 w-48 h-32 flex items-end gap-1.5 px-6 pb-2 opacity-50">
              {[20, 45, 30, 80, 60, 95, 50, 75, 40, 20].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: quality === 'offline' ? '0%' : `${h}%` }}
                  transition={{ 
                    duration: 1, 
                    delay: i * 0.1, 
                    repeat: quality === 'offline' ? 0 : Infinity, 
                    repeatType: "reverse",
                    ease: "easeInOut"
                  }}
                  className={`w-full rounded-t-sm ${i % 2 === 0 ? 'bg-indigo-500' : 'bg-indigo-400'}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Adaptation Status Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-12 lg:col-span-3 md:row-span-4 bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-200/50 relative overflow-hidden group"
          >
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-md">
                  <Monitor size={24} />
                </div>
                <h3 className="font-bold text-xl leading-tight">Optimization Log</h3>
              </div>
              <div className="space-y-4 flex-grow">
                {[
                  { tag: "Bitrate", val: quality === 'excellent' ? "4K (Native)" : quality === 'poor' ? "360p (Adaptive)" : quality === 'offline' ? "Audio-Only" : "1080p (HQ)" },
                  { tag: "Caching", val: "Predictive Module 4 Prefetch" },
                  { tag: "UI State", val: quality === 'poor' ? "Static Image Fallback" : "Motion Active" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    className="bg-white/10 p-4 rounded-3xl border border-white/10"
                  >
                    <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-1 block">{item.tag}</span>
                    <p className="text-xs leading-relaxed font-bold tracking-tight">{item.val}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                 <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Logic Engine 2.1</div>
                 <div className="flex gap-1">
                    {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: `${i*0.2}s` }}></div>)}
                 </div>
              </div>
            </div>
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          </motion.div>

          {/* Sync & Reliability Status Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-12 lg:col-span-4 md:row-span-4 bg-white rounded-[2.5rem] p-8 shadow-sm border border-stone-200 group flex flex-col"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-50 rounded-2xl text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                  <Zap size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-xl text-stone-800">Background Sync</h2>
                  <p className="text-xs text-stone-400">Offline consistency protocols</p>
                </div>
              </div>
              <button 
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 text-stone-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
              >
                <Settings size={18} />
              </button>
            </div>
            <div className="grid gap-6 flex-grow">
              {[
                { label: "Sync Cycle", val: `Scheduled every ${syncFrequency}.`, status: "active" },
                { label: "Conflict Res", val: `${conflictStrategy === 'server' ? 'Server-Side Wins' : conflictStrategy === 'client' ? 'Client-Side Wins' : 'Manual Resolve'} active.`, status: "configured" },
                { label: "Data Guard", val: "End-to-End Encryption verified.", status: "secure" }
              ].map((item, i) => (
                <div key={i} className="group/item flex gap-4">
                   <div className="w-0.5 h-full bg-stone-100 group-hover/item:bg-amber-500 transition-colors rounded-full shrink-0"></div>
                   <div>
                    <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">{item.label}</h4>
                    <p className="text-[13px] text-stone-600 leading-snug font-medium mb-2">{item.val}</p>
                    <div className="flex gap-1">
                       <span className="px-2 py-0.5 text-[8px] font-bold bg-stone-100 text-stone-500 rounded uppercase">{item.status}</span>
                    </div>
                   </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Progress Mini Cards */}
          <div className="md:col-span-12 lg:col-span-5 md:row-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-emerald-50 rounded-[2rem] p-8 border border-emerald-100 flex flex-col justify-between"
            >
              <div>
                <div className="p-2 bg-white rounded-lg w-fit mb-4 shadow-sm">
                  <Activity size={18} className="text-emerald-600" />
                </div>
                <h4 className="text-emerald-800 text-xs font-bold mb-1 uppercase tracking-widest">Course Progress</h4>
                <div className="text-4xl font-bold text-emerald-950 tracking-tighter">
                  {Math.round(courses.reduce((acc, curr) => acc + curr.progress, 0) / courses.length)}%
                </div>
              </div>
              <div className="mt-6">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase">Avg. Master</span>
                  <span className="text-xs font-mono font-bold text-emerald-800">Done</span>
                </div>
                <div className="w-full bg-emerald-200/50 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="bg-emerald-500 h-full rounded-full"
                  />
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-stone-100 rounded-[2rem] p-8 border border-stone-200 flex flex-col justify-between group"
            >
              <div>
                <div className="p-2 bg-white rounded-lg w-fit mb-4 shadow-sm transition-transform group-hover:rotate-12">
                  <HardDrive size={18} className="text-stone-600" />
                </div>
                <h4 className="text-stone-500 text-xs font-bold mb-1 uppercase tracking-widest">Offline Storage</h4>
                <div className="text-4xl font-bold text-stone-900 tracking-tighter">1.2 <span className="text-lg">GB</span></div>
              </div>
              <div>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Cache limit: 5GB</p>
                <div className="flex gap-1 mt-3">
                  {[2, 4, 3, 5, 2, 1].map((h, i) => (
                    <div key={i} className="flex-1 bg-stone-200 rounded-full h-8 relative overflow-hidden">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h * 15}%` }}
                        className="absolute bottom-0 left-0 right-0 bg-stone-400 rounded-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Action Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-12 lg:col-span-3 md:row-span-2 bg-stone-200 rounded-[2rem] p-8 flex flex-col justify-between border border-stone-300 relative overflow-hidden group"
          >
            <div className="relative z-10">
              <p className="text-base font-bold text-stone-800 leading-tight mb-2">Sync now across all devices?</p>
              <p className="text-xs text-stone-500">Manual push bypasses the optimization delay.</p>
            </div>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Syncing Forcefully...')}
              disabled={quality === 'offline'}
              className={`relative z-10 w-full font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-stone-900/10
                ${quality === 'offline' ? 'bg-stone-400 cursor-not-allowed text-stone-600' : 'bg-stone-900 hover:bg-stone-800 text-white'}`}
            >
              {quality === 'offline' ? <WifiOff size={18} /> : <FileText size={18} />}
              {quality === 'offline' ? 'Waiting for Network' : 'Force Cloud Sync'}
            </motion.button>
            <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.03]"></div>
          </motion.div>

        </div>

        {/* Footer info */}
        <footer className="mt-8 flex flex-col md:flex-row justify-between items-center text-stone-400 text-[10px] font-bold uppercase tracking-[0.2em] px-2 gap-4">
          <div className="flex gap-6">
            <span>Adaptive Engine: v2.4.1</span>
            <span className="flex items-center gap-1"><ShieldCheck size={10} /> ISO-27001 Verified</span>
          </div>
          <div>
            &copy; 2026 Nexus Learn adaptive systems
          </div>
        </footer>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="fixed inset-0 bg-stone-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl z-[101] overflow-hidden border border-stone-200"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                      <Settings size={24} />
                    </div>
                    <div>
                      <h2 className="font-bold text-2xl text-stone-900">Sync Configuration</h2>
                      <p className="text-xs text-stone-400 uppercase tracking-widest font-bold">Resiliency & Data Governance</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsSettingsOpen(false)}
                    className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-8">
                  {/* Sync Frequency */}
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <RefreshCw size={16} className="text-indigo-600" />
                      <h3 className="font-bold text-stone-800 text-sm uppercase tracking-tight">Synchronization Frequency</h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['Manual', '5m', '15m', '30m', '1h'].map((freq) => (
                        <button 
                          key={freq}
                          onClick={() => setSyncFrequency(freq)}
                          className={`py-3 rounded-2xl text-xs font-bold border transition-all ${syncFrequency === freq ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200' : 'bg-white text-stone-500 border-stone-200 hover:border-indigo-200'}`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                    <p className="mt-3 text-[10px] text-stone-400 italic">Recommended: 15m for balanced battery and data health.</p>
                  </section>

                  {/* Conflict Resolution */}
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <Layers size={16} className="text-indigo-600" />
                      <h3 className="font-bold text-stone-800 text-sm uppercase tracking-tight">Conflict Resolution Strategy</h3>
                    </div>
                    <div className="space-y-3">
                      {[
                        { id: 'server', label: 'Server-Side Wins', desc: 'Remote truth overwrites local changes in case of mismatch.', icon: <Globe size={14} /> },
                        { id: 'client', label: 'Client-Side Wins', desc: 'Local device data takes priority over remote server state.', icon: <HardDrive size={14} /> },
                        { id: 'manual', label: 'Manual Resolution', desc: 'Interrupt user and request decision for every data conflict.', icon: <AlertTriangle size={14} /> }
                      ].map((item) => (
                        <button 
                          key={item.id}
                          onClick={() => setConflictStrategy(item.id)}
                          className={`w-full p-4 rounded-[1.5rem] border text-left transition-all flex items-start gap-4 ${conflictStrategy === item.id ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-stone-200 hover:border-stone-300'}`}
                        >
                          <div className={`mt-0.5 p-2 rounded-lg ${conflictStrategy === item.id ? 'bg-indigo-600 text-white' : 'bg-stone-50 text-stone-400'}`}>
                            {item.icon}
                          </div>
                          <div>
                            <p className={`text-sm font-bold ${conflictStrategy === item.id ? 'text-indigo-900' : 'text-stone-800'}`}>{item.label}</p>
                            <p className="text-[11px] text-stone-500 leading-tight mt-0.5">{item.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="mt-10 flex gap-4">
                   <button 
                    onClick={() => setIsSettingsOpen(false)}
                    className="flex-grow bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-[0.98]"
                   >Apply Settings</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
