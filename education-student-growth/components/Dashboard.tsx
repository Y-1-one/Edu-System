import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, 
  Calendar as CalendarIcon, 
  Users, 
  FileText, 
  BarChart3, 
  MessageSquare,
  MapPin,
  Zap,
  CheckCircle2,
  ExternalLink,
  Plus,
  Trash2,
  ListTodo,
  RefreshCw,
  Database,
  Settings,
  X,
  Link as LinkIcon,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Save,
  Cloud,
  CloudOff,
  CloudCog,
  AlertTriangle,
  Loader2,
  AlertCircle
} from 'lucide-react';

interface DashboardProps {
  deptName: string;
  onLogout: () => void;
}

// --- Types ---
interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
  dateStr: string; // YYYY-MM-DD
}

interface AppItem {
  id: string;
  title: string;
  desc: string;
  iconType: string;
  color: string;
  bg: string;
  url: string;
}

interface CloudConfig {
  enabled: boolean;
  endpoint: string;
  apiKey: string;
}

// --- Constants ---
const ICON_MAP: Record<string, any> = {
  calendar: CalendarIcon,
  users: Users,
  file: FileText,
  chart: BarChart3,
  msg: MessageSquare,
  pin: MapPin,
  zap: Zap,
  default: ExternalLink
};

// Preset styles for new apps
const PRESET_STYLES = [
  { color: 'text-blue-500', bg: 'bg-blue-50' },
  { color: 'text-purple-500', bg: 'bg-purple-50' },
  { color: 'text-green-500', bg: 'bg-green-50' },
  { color: 'text-orange-500', bg: 'bg-orange-50' },
  { color: 'text-pink-500', bg: 'bg-pink-50' },
  { color: 'text-indigo-500', bg: 'bg-indigo-50' },
];

const Dashboard: React.FC<DashboardProps> = ({ deptName, onLogout }) => {
  
  // --- Constants for Storage ---
  const LOCAL_APPS_KEY = `dashboard_apps_${deptName}`;
  const LOCAL_TODOS_KEY = `dashboard_todos_${deptName}`;
  const CLOUD_CONFIG_KEY = `dashboard_cloud_config_${deptName}`;

  // --- Default Data (Fallback) ---
  const DEFAULT_APPS: AppItem[] = [
     { id: '1', title: '公共空间管理', desc: '自习室/环境/报修', iconType: 'pin', color: 'text-blue-500', bg: 'bg-blue-50', url: '#' },
     { id: '2', title: '人员档案系统', desc: '考勤/绩效/值班表', iconType: 'users', color: 'text-purple-500', bg: 'bg-purple-50', url: '#' },
     { id: '3', title: '通知分发中心', desc: '全院级消息推送', iconType: 'zap', color: 'text-yellow-500', bg: 'bg-yellow-50', url: '#' },
     { id: '4', title: '活动策划归档', desc: '策划案与复盘库', iconType: 'calendar', color: 'text-pink-500', bg: 'bg-pink-50', url: '#' },
  ];

  const DEFAULT_TODOS: TodoItem[] = [
    { id: 1, text: '整理部门月度会议纪要', completed: false, dateStr: new Date().toISOString().split('T')[0] },
    { id: 2, text: '提交下季度活动预算', completed: false, dateStr: new Date().toISOString().split('T')[0] },
    { id: 3, text: '审核新成员入会申请表', completed: true, dateStr: new Date(Date.now() + 86400000).toISOString().split('T')[0] }, 
  ];

  // --- State: Core Data ---
  const [apps, setApps] = useState<AppItem[]>(DEFAULT_APPS);
  const [todos, setTodos] = useState<TodoItem[]>(DEFAULT_TODOS);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [newTodo, setNewTodo] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  // --- State: Cloud & Sync ---
  const [cloudConfig, setCloudConfig] = useState<CloudConfig>(() => {
    try {
        const saved = localStorage.getItem(CLOUD_CONFIG_KEY);
        return saved ? JSON.parse(saved) : { enabled: false, endpoint: '', apiKey: '' };
    } catch {
        return { enabled: false, endpoint: '', apiKey: '' };
    }
  });
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const [isCloudModalOpen, setIsCloudModalOpen] = useState(false);

  // --- State: UI & Management ---
  const [isManageMode, setIsManageMode] = useState(false);
  const [modalConfig, setModalConfig] = useState<{ isOpen: boolean; type: 'add' | 'edit'; data: Partial<AppItem> }>({
    isOpen: false, type: 'add', data: {}
  });

  // --- Initialization Effect ---
  useEffect(() => {
    // 1. Load from LocalStorage first (Fast load)
    try {
        const localApps = localStorage.getItem(LOCAL_APPS_KEY);
        const localTodos = localStorage.getItem(LOCAL_TODOS_KEY);
        if (localApps) setApps(JSON.parse(localApps));
        if (localTodos) setTodos(JSON.parse(localTodos));
    } catch (e) { console.error("Local load failed", e); }

    // 2. If Cloud enabled, Fetch from Cloud
    if (cloudConfig.enabled && cloudConfig.endpoint) {
        fetchFromCloud();
    }
  }, [deptName]); // Dependency on deptName means switching depts re-loads data

  // --- Effect: Persist Config ---
  useEffect(() => {
    localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cloudConfig));
  }, [cloudConfig, CLOUD_CONFIG_KEY]);

  // --- Effect: Time ---
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);


  // --- Helper: Save Data (Local + Cloud) ---
  const persistData = useCallback(async (newApps: AppItem[], newTodos: TodoItem[]) => {
    // 1. Update State
    setApps(newApps);
    setTodos(newTodos);

    // 2. Save Local
    localStorage.setItem(LOCAL_APPS_KEY, JSON.stringify(newApps));
    localStorage.setItem(LOCAL_TODOS_KEY, JSON.stringify(newTodos));

    // 3. Push to Cloud (if enabled)
    if (cloudConfig.enabled && cloudConfig.endpoint) {
        setSyncStatus('syncing');
        try {
            const response = await fetch(cloudConfig.endpoint, {
                method: 'PUT', // Or POST, depending on the backend
                headers: {
                    'Content-Type': 'application/json',
                    ...(cloudConfig.apiKey ? { 'X-Access-Key': cloudConfig.apiKey } : {}),
                    ...(cloudConfig.apiKey ? { 'Authorization': `Bearer ${cloudConfig.apiKey}` } : {})
                    // Note: Generic support. Some APIs need specific headers.
                },
                body: JSON.stringify({
                    updatedAt: new Date().toISOString(),
                    department: deptName,
                    data: { apps: newApps, todos: newTodos }
                })
            });

            if (response.ok) {
                setSyncStatus('success');
                setLastSyncTime(new Date());
                setTimeout(() => setSyncStatus('idle'), 2000);
            } else {
                throw new Error('Server returned ' + response.status);
            }
        } catch (error) {
            console.error("Cloud sync failed", error);
            setSyncStatus('error');
        }
    }
  }, [cloudConfig, LOCAL_APPS_KEY, LOCAL_TODOS_KEY, deptName]);

  // --- Helper: Fetch from Cloud ---
  const fetchFromCloud = async () => {
    if (!cloudConfig.enabled || !cloudConfig.endpoint) return;
    
    setSyncStatus('syncing');
    try {
        const response = await fetch(cloudConfig.endpoint, {
            method: 'GET',
            headers: {
                ...(cloudConfig.apiKey ? { 'X-Access-Key': cloudConfig.apiKey } : {}),
                ...(cloudConfig.apiKey ? { 'Authorization': `Bearer ${cloudConfig.apiKey}` } : {})
            }
        });
        
        if (response.ok) {
            const json = await response.json();
            // Assuming structure: { data: { apps: [], todos: [] } } or direct root
            // We try to be flexible
            const payload = json.record || json.data || json; 
            
            if (payload && (payload.apps || payload.todos)) {
                 const mergedApps = payload.apps || apps;
                 const mergedTodos = payload.todos || todos;
                 
                 setApps(mergedApps);
                 setTodos(mergedTodos);
                 
                 // Update local cache too
                 localStorage.setItem(LOCAL_APPS_KEY, JSON.stringify(mergedApps));
                 localStorage.setItem(LOCAL_TODOS_KEY, JSON.stringify(mergedTodos));
                 
                 setSyncStatus('success');
                 setLastSyncTime(new Date());
            }
            setTimeout(() => setSyncStatus('idle'), 2000);
        } else {
            setSyncStatus('error');
        }
    } catch (error) {
        console.error("Fetch failed", error);
        setSyncStatus('error');
    }
  };


  // --- Helpers: Date Display ---
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 5) return '夜深了';
    if (hour < 9) return '早上好';
    if (hour < 12) return '上午好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };
  const formatDateKey = (date: Date) => date.toISOString().split('T')[0];
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  // --- Handlers: Todos ---
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const dateKey = formatDateKey(selectedDate);
    const updatedTodos = [...todos, { id: Date.now(), text: newTodo, completed: false, dateStr: dateKey }];
    persistData(apps, updatedTodos);
    setNewTodo('');
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    persistData(apps, updatedTodos);
  };

  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter(t => t.id !== id);
    persistData(apps, updatedTodos);
  };

  const currentTodos = todos.filter(t => t.dateStr === formatDateKey(selectedDate));

  // --- Handlers: Apps ---
  const handleSaveApp = (e: React.FormEvent) => {
    e.preventDefault();
    const { type, data } = modalConfig;
    if (!data.title) return;

    let updatedApps = [...apps];
    if (type === 'add') {
        const style = PRESET_STYLES[Math.floor(Math.random() * PRESET_STYLES.length)];
        const newApp: AppItem = {
            id: Date.now().toString(),
            title: data.title!,
            desc: data.desc || '自定义应用',
            url: data.url || '#',
            iconType: 'default',
            ...style
        };
        updatedApps.push(newApp);
    } else if (type === 'edit' && data.id) {
        updatedApps = apps.map(a => a.id === data.id ? { ...a, ...data } as AppItem : a);
    }
    
    persistData(updatedApps, todos);
    setModalConfig({ isOpen: false, type: 'add', data: {} });
  };

  const handleDeleteApp = (id: string) => {
    if (window.confirm('确定要移除这个应用入口吗？')) {
        const updatedApps = apps.filter(a => a.id !== id);
        persistData(updatedApps, todos);
    }
  };

  const handleAppClick = (app: AppItem) => {
    if (isManageMode) {
        setModalConfig({ isOpen: true, type: 'edit', data: { ...app } });
    } else {
        if (app.url && app.url !== '#' && app.url.startsWith('http')) {
            window.open(app.url, '_blank');
        } else {
            alert(`跳转至: ${app.title}\n(请在管理模式修改 URL)`);
        }
    }
  };

  // --- Render ---
  return (
    <div className="min-h-screen bg-[#F2F4F8] p-4 md:p-8 relative overflow-x-hidden font-sans text-slate-800">
      
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/30 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <motion.div 
        className="max-w-7xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        
        {/* --- Header --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white/60 backdrop-blur-xl p-6 rounded-3xl border border-white/50 shadow-sm">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    {/* Cloud Status Indicator */}
                    <button 
                        onClick={() => setIsCloudModalOpen(true)}
                        className={`px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1.5 transition-all border ${
                            cloudConfig.enabled 
                                ? (syncStatus === 'error' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-green-50 text-green-600 border-green-200')
                                : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}
                    >
                        {cloudConfig.enabled ? <Cloud size={12} /> : <CloudOff size={12} />}
                        <span>
                            {cloudConfig.enabled 
                                ? (syncStatus === 'syncing' ? '同步中...' : syncStatus === 'error' ? '同步失败' : '云端已连接') 
                                : '使用本地存储'
                            }
                        </span>
                        {syncStatus === 'syncing' && <Loader2 size={10} className="animate-spin" />}
                    </button>
                    
                    {/* Manual Sync Button */}
                    {cloudConfig.enabled && (
                        <button 
                            onClick={fetchFromCloud}
                            className="p-1 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-primary"
                            title="立即同步云端数据"
                        >
                            <RefreshCw size={14} className={syncStatus === 'syncing' ? 'animate-spin text-primary' : ''} />
                        </button>
                    )}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
                    {getGreeting()}，<span className="text-primary">{deptName}</span>
                </h1>
            </div>
            
            <div className="flex items-center gap-6">
                <div className="text-right hidden sm:block">
                    <div className="text-4xl font-mono font-bold text-slate-800 leading-none">
                        {currentTime.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="text-xs text-slate-400 mt-1 uppercase tracking-widest">
                        System Time
                    </div>
                </div>
                <button onClick={onLogout} className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl hover:bg-red-50 hover:text-red-600 transition-all font-medium shadow-sm">
                  <LogOut size={18} />
                  <span>退出</span>
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* --- LEFT: Apps (8 cols) --- */}
            <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* Toolbar */}
                <div className="flex items-center justify-between bg-white/40 backdrop-blur-sm p-2 rounded-2xl border border-white/40">
                    <div className="flex items-center gap-3 px-3">
                         <div className="w-1.5 h-5 bg-gradient-to-b from-primary to-purple-600 rounded-full"></div>
                         <h2 className="text-lg font-bold text-slate-800">应用入口</h2>
                         {isManageMode && (
                            <span className="text-xs text-orange-600 bg-orange-100 px-2 py-0.5 rounded-md flex items-center gap-1 animate-pulse">
                                <AlertCircle size={10} /> 编辑模式
                            </span>
                         )}
                    </div>
                    <div className="flex gap-2">
                        <button 
                             onClick={() => setIsCloudModalOpen(true)}
                             className="p-2.5 bg-white text-slate-600 hover:text-primary hover:bg-slate-50 rounded-xl transition-all shadow-sm"
                             title="配置数据源"
                        >
                            <CloudCog size={16} />
                        </button>
                        <button 
                            onClick={() => setIsManageMode(!isManageMode)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm ${isManageMode ? 'bg-slate-800 text-white shadow-slate-300' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                        >
                            {isManageMode ? <CheckCircle2 size={16} /> : <Settings size={16} />}
                            {isManageMode ? '完成' : '管理应用'}
                        </button>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <AnimatePresence>
                        {apps.map((app) => {
                            const Icon = ICON_MAP[app.iconType] || ExternalLink;
                            return (
                                <motion.div 
                                    key={app.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ 
                                        opacity: 1, scale: 1,
                                        borderColor: isManageMode ? '#fbbf24' : 'rgba(255,255,255,0.5)'
                                    }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    onClick={() => handleAppClick(app)}
                                    className={`relative group bg-white p-6 rounded-[2rem] border shadow-sm hover:shadow-xl transition-all text-left overflow-hidden cursor-pointer ${isManageMode ? 'border-dashed border-2' : 'border-solid'}`}
                                >
                                    {isManageMode && (
                                        <button 
                                            onClick={(e) => { e.stopPropagation(); handleDeleteApp(app.id); }}
                                            className="absolute top-3 right-3 p-2 bg-red-100 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all z-20"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    )}
                                    {isManageMode && (
                                        <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center pointer-events-none">
                                            <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 flex items-center gap-2 text-primary font-bold">
                                                <Pencil size={16} /> 编辑
                                            </div>
                                        </div>
                                    )}
                                    <div className="relative z-0 flex justify-between items-start">
                                        <div className={`w-14 h-14 rounded-2xl ${app.bg} ${app.color} flex items-center justify-center shadow-inner mb-4`}>
                                            <Icon size={28} />
                                        </div>
                                        {!isManageMode && (
                                            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-primary group-hover:text-white transition-colors">
                                                <ExternalLink size={14} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="relative z-0">
                                        <h3 className="text-lg font-bold text-slate-800 mb-1">{app.title}</h3>
                                        <p className="text-slate-400 text-sm truncate">{app.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                        <motion.button 
                            layout
                            onClick={() => setModalConfig({ isOpen: true, type: 'add', data: { title: '', desc: '', url: 'https://' } })}
                            className="flex flex-col items-center justify-center p-6 rounded-[2rem] border-2 border-dashed border-slate-300 text-slate-400 hover:border-primary hover:text-primary hover:bg-blue-50/50 transition-all gap-3 min-h-[160px]"
                        >
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center"><Plus size={24} /></div>
                            <span className="font-medium text-sm">添加新应用</span>
                        </motion.button>
                    </AnimatePresence>
                </div>
            </div>

            {/* --- RIGHT: Schedule (4 cols) --- */}
            <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2 text-slate-800 font-bold text-lg">
                            <CalendarIcon className="text-primary" size={20} />
                            <span>{selectedDate.getFullYear()}年 {selectedDate.getMonth() + 1}月</span>
                        </div>
                        <div className="flex gap-1">
                             <button onClick={() => setSelectedDate(new Date(selectedDate.setMonth(selectedDate.getMonth() - 1)))} className="p-1 hover:bg-slate-100 rounded-full text-slate-400"><ChevronLeft size={20} /></button>
                             <button onClick={() => setSelectedDate(new Date(selectedDate.setMonth(selectedDate.getMonth() + 1)))} className="p-1 hover:bg-slate-100 rounded-full text-slate-400"><ChevronRight size={20} /></button>
                        </div>
                    </div>

                    <div className="mb-8 select-none">
                        <div className="grid grid-cols-7 text-center text-xs text-slate-400 mb-2 font-medium">
                            <span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span>
                        </div>
                        <div className="grid grid-cols-7 gap-y-2 place-items-center">
                            {Array.from({ length: getFirstDayOfMonth(selectedDate.getFullYear(), selectedDate.getMonth()) }).map((_, i) => <div key={`empty-${i}`} className="h-9 w-9" />)}
                            {Array.from({ length: getDaysInMonth(selectedDate.getFullYear(), selectedDate.getMonth()) }).map((_, i) => {
                                const d = i + 1;
                                const dateStr = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), d).toISOString().split('T')[0];
                                const isSel = dateStr === formatDateKey(selectedDate);
                                const isTod = dateStr === formatDateKey(new Date());
                                const hasTask = todos.some(t => t.dateStr === dateStr && !t.completed);
                                return (
                                    <button 
                                        key={d}
                                        onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), d))}
                                        className={`h-9 w-9 rounded-full flex flex-col items-center justify-center relative transition-all text-sm font-medium ${isSel ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-110' : 'hover:bg-slate-100 text-slate-700'} ${isTod && !isSel ? 'border-2 border-primary text-primary' : ''}`}
                                    >
                                        <span>{d}</span>
                                        {hasTask && <span className={`absolute bottom-1 w-1 h-1 rounded-full ${isSel ? 'bg-white' : 'bg-red-400'}`}></span>}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="w-full h-px bg-slate-100 mb-6"></div>

                    <div className="flex-1 flex flex-col min-h-[300px]">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                <ListTodo size={18} className="text-primary" />
                                {formatDateKey(selectedDate) === formatDateKey(new Date()) ? '今日' : `${selectedDate.getMonth() + 1}月${selectedDate.getDate()}日`}待办
                            </h3>
                            {currentTodos.length > 0 && <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">{currentTodos.filter(t => !t.completed).length} 待完成</span>}
                        </div>

                        <div className="flex-1 overflow-y-auto max-h-[250px] custom-scrollbar pr-1 space-y-2">
                            {currentTodos.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-3 py-10">
                                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center"><CheckCircle2 size={24} strokeWidth={1.5} /></div>
                                    <span className="text-sm">该日暂无安排</span>
                                </div>
                            ) : (
                                currentTodos.map(todo => (
                                    <motion.div 
                                        key={todo.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="group flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-slate-100"
                                    >
                                        <button onClick={() => toggleTodo(todo.id)} className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0 ${todo.completed ? 'bg-green-500 border-green-500' : 'border-slate-300 hover:border-primary'}`}>
                                            {todo.completed && <CheckCircle2 size={12} className="text-white" />}
                                        </button>
                                        <span className={`text-sm font-medium leading-tight ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{todo.text}</span>
                                        <button onClick={() => deleteTodo(todo.id)} className="ml-auto text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14} /></button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        <form onSubmit={handleAddTodo} className="mt-4 pt-3 border-t border-slate-100 relative">
                            <input 
                                type="text" 
                                value={newTodo}
                                onChange={(e) => setNewTodo(e.target.value)}
                                placeholder="添加新任务..." 
                                className="w-full pl-3 pr-8 py-2.5 bg-slate-50 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                            />
                            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-primary hover:bg-primary/10 rounded-lg"><Plus size={18} /></button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
      </motion.div>

      {/* --- Cloud Config Modal --- */}
      <AnimatePresence>
        {isCloudModalOpen && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCloudModalOpen(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative bg-white w-full max-w-lg rounded-[2rem] p-8 shadow-2xl z-10">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2"><CloudCog className="text-primary" /> 云端同步配置</h3>
                        <button onClick={() => setIsCloudModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><X size={20} /></button>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 bg-blue-50 text-blue-800 rounded-xl text-sm flex items-start gap-3">
                             <Database size={18} className="mt-0.5 flex-shrink-0" />
                             <div>
                                 <p className="font-bold mb-1">多人协同模式</p>
                                 <p className="opacity-80">启用后，数据将存储在配置的服务器中，而非本地浏览器。所有配置相同 URL 的用户将共享同一份数据。</p>
                             </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">API Endpoint (接口地址)</label>
                            <input 
                                type="text" 
                                value={cloudConfig.endpoint}
                                onChange={e => setCloudConfig({ ...cloudConfig, endpoint: e.target.value })}
                                placeholder="https://api.jsonbin.io/v3/b/..." 
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none font-mono text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Secret Key / Token (选填)</label>
                            <input 
                                type="password" 
                                value={cloudConfig.apiKey}
                                onChange={e => setCloudConfig({ ...cloudConfig, apiKey: e.target.value })}
                                placeholder="X-Master-Key / Bearer Token" 
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none font-mono text-sm"
                            />
                        </div>
                        <div className="flex items-center gap-3 pt-2">
                             <button 
                                onClick={() => {
                                    setCloudConfig({ ...cloudConfig, enabled: !cloudConfig.enabled });
                                }}
                                className={`flex-1 py-3 rounded-xl font-bold transition-all border border-transparent ${cloudConfig.enabled ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                             >
                                 {cloudConfig.enabled ? '已启用云端同步' : '点击启用同步'}
                             </button>
                        </div>
                        {lastSyncTime && <p className="text-center text-xs text-slate-400 mt-2">上次同步: {lastSyncTime.toLocaleString()}</p>}
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      {/* --- Add/Edit App Modal --- */}
      <AnimatePresence>
        {modalConfig.isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalConfig({ ...modalConfig, isOpen: false })} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative bg-white w-full max-w-md rounded-[2rem] p-8 shadow-2xl z-10">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-800">{modalConfig.type === 'edit' ? '编辑应用' : '添加应用'}</h3>
                        <button onClick={() => setModalConfig({ ...modalConfig, isOpen: false })} className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><X size={20} /></button>
                    </div>
                    <form onSubmit={handleSaveApp} className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">名称</label>
                            <input type="text" required value={modalConfig.data.title || ''} onChange={e => setModalConfig({ ...modalConfig, data: { ...modalConfig.data, title: e.target.value } })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">描述</label>
                            <input type="text" value={modalConfig.data.desc || ''} onChange={e => setModalConfig({ ...modalConfig, data: { ...modalConfig.data, desc: e.target.value } })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">URL</label>
                            <input type="text" value={modalConfig.data.url || ''} onChange={e => setModalConfig({ ...modalConfig, data: { ...modalConfig.data, url: e.target.value } })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary" />
                        </div>
                        <button type="submit" className="w-full py-3.5 bg-primary text-white rounded-xl font-bold hover:bg-blue-600 transition-colors">保存</button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;