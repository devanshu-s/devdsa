
import React, { useState, useEffect, useMemo, useRef, createContext, useContext } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useParams, 
  useNavigate,
  useLocation
} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Pause, RotateCcw, ChevronRight, ChevronLeft, 
  Info, CheckCircle2, HelpCircle, Lightbulb, ArrowRight,
  Droplets, Maximize2, MoveHorizontal, Beaker,
  LayoutDashboard, BookOpen, MessageSquare, Video,
  Search, Filter, ExternalLink, Code2, Youtube,
  Trophy, Building2, Clock, PlayCircle, Terminal, User,
  LogOut, LogIn
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, 
  Legend, BarChart, Bar, XAxis, YAxis 
} from 'recharts';
import { PROBLEMS, COURSES, INTERVIEWS, TECH_TALKS, Problem } from './data';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Markdown from 'react-markdown';
import { fetchProblemDescription, generateAnimationLogic, verifyCode, AnimationLogic } from './services/gemini';
import DynamicVisualizer from './components/DynamicVisualizer';
import { auth, db, googleProvider, OperationType, handleFirestoreError } from './lib/firebase';
import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  onSnapshot, 
  serverTimestamp, 
  increment, 
  writeBatch,
  orderBy,
  limit
} from 'firebase/firestore';

// --- Auth Context ---
interface AuthContextType {
  user: FirebaseUser | null;
  loading: boolean;
  signIn: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Ensure user document exists
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
          await setDoc(userRef, {
            uid: user.uid,
            displayName: user.displayName,
            email: user.email,
            solvedCount: 0,
            easySolved: 0,
            mediumSolved: 0,
            hardSolved: 0,
            rank: "~5,000,000"
          });
        }
      }
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Sign in error:", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- Utilities ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Sidebar = () => {
  const location = useLocation();
  const { user, signIn, logout, loading } = useAuth();
  const navItems = [
    { path: '/', label: 'Home', icon: Trophy },
    { path: '/problems', label: 'Problems', icon: LayoutDashboard },
    { path: '/courses', label: 'Courses', icon: BookOpen },
    { path: '/interviews', label: 'Interviews', icon: MessageSquare },
    { path: '/talks', label: 'Tech Talks', icon: Video },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 h-screen sticky top-0 hidden lg:flex flex-col p-6">
      <Link to="/" className="flex items-center gap-3 mb-10 px-2 hover:opacity-80 transition-opacity">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
          <Trophy className="text-white" size={20} />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">DSA Master</h1>
      </Link>
      
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm",
              location.pathname === item.path 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        {loading ? (
          <div className="w-full h-10 bg-slate-800 animate-pulse rounded-xl" />
        ) : user ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                {user.displayName?.[0] || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-white truncate">{user.displayName}</div>
                <div className="text-[10px] text-slate-500 truncate">{user.email}</div>
              </div>
            </div>
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all font-medium text-sm"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        ) : (
          <button 
            onClick={signIn}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-900/20 hover:bg-blue-500 transition-all font-medium text-sm"
          >
            <LogIn size={18} />
            Sign In
          </button>
        )}
      </div>
    </aside>
  );
};

const ProblemCard: React.FC<{ problem: Problem }> = ({ problem }) => {
  const levelColors = {
    Easy: "text-green-400 bg-green-400/10 border-green-400/20",
    Medium: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    Hard: "text-red-400 bg-red-400/10 border-red-400/20"
  };

  return (
    <Link 
      to={`/problem/${problem.id}`}
      className="block h-full"
    >
      <motion.div 
        whileHover={{ y: -5, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl hover:border-blue-500/50 transition-all group relative overflow-hidden h-full flex flex-col"
      >
        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowRight className="text-blue-400" size={20} />
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border", levelColors[problem.level])}>
            {problem.level}
          </span>
          <span className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">{problem.topic}</span>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{problem.title}</h3>
        
        <div className="flex items-center gap-4 mt-auto pt-6">
          <div className="flex -space-x-2">
            {problem.companies.slice(0, 3).map((c, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-400" title={c.name}>
                {c.name[0]}
              </div>
            ))}
            {problem.companies.length > 3 && (
              <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-500">
                +{problem.companies.length - 3}
              </div>
            )}
          </div>
          <span className="text-xs text-slate-500 font-medium">Asked by {problem.companies.length} companies</span>
        </div>
      </motion.div>
    </Link>
  );
};

const ProblemListPage = () => {
  const [filter, setFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [search, setSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('All Companies');
  const [topicFilter, setTopicFilter] = useState('All Topics');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const topic = params.get('topic');
    if (topic) {
      setTopicFilter(topic);
    }
  }, [location.search]);

  const allCompanies = useMemo(() => {
    const companies = new Set<string>();
    let hasOthers = false;
    PROBLEMS.forEach(p => {
      if (p.companies.length === 0) hasOthers = true;
      p.companies.forEach(c => companies.add(c.name));
    });
    const sortedCompanies = Array.from(companies).sort();
    return ['All Companies', ...(hasOthers ? ['Others'] : []), ...sortedCompanies];
  }, []);

  const allTopics = useMemo(() => {
    const topics = new Set<string>();
    PROBLEMS.forEach(p => topics.add(p.topic));
    return ['All Topics', ...Array.from(topics).sort()];
  }, []);

  const filteredProblems = useMemo(() => {
    let result = PROBLEMS.filter(p => 
      (filter === 'All' || p.level === filter) &&
      (topicFilter === 'All Topics' || p.topic === topicFilter) &&
      (companyFilter === 'All Companies' || 
       (companyFilter === 'Others' ? p.companies.length === 0 : p.companies.some(c => c.name === companyFilter))) &&
      p.title.toLowerCase().includes(search.toLowerCase())
    );

    if (companyFilter !== 'All Companies') {
      result = [...result].sort((a, b) => {
        const countA = a.companies.find(c => c.name === companyFilter)?.count || 0;
        const countB = b.companies.find(c => c.name === companyFilter)?.count || 0;
        return countB - countA;
      });
    }

    return result;
  }, [filter, search, companyFilter, topicFilter]);

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <Link to="/" className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
            <ChevronLeft size={24} />
          </Link>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">DSA Problems</h2>
        </div>
        <p className="text-slate-400 text-lg">Master the most popular interview questions with interactive visualizations.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input 
            type="text" 
            placeholder="Search problems..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="relative min-w-[180px]">
            <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-10 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer text-sm font-medium"
            >
              {allTopics.map(t => (
                <option key={t} value={t} className="bg-slate-900">{t}</option>
              ))}
            </select>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 rotate-90 pointer-events-none" size={16} />
          </div>

          <div className="relative min-w-[180px]">
            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-10 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer text-sm font-medium"
            >
              {allCompanies.map(c => (
                <option key={c} value={c} className="bg-slate-900">{c}</option>
              ))}
            </select>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 rotate-90 pointer-events-none" size={16} />
          </div>

          <div className="flex gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            {['All', 'Easy', 'Medium', 'Hard'].map((l) => (
              <button
                key={l}
                onClick={() => setFilter(l as any)}
                className={cn(
                  "px-6 py-2.5 rounded-xl transition-all font-medium text-sm whitespace-nowrap",
                  filter === l ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div 
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {filteredProblems.map(p => (
          <motion.div 
            key={p.id} 
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 }
            }}
          >
            <ProblemCard problem={p} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

// --- Problem Detail Components ---

const CompanyStats: React.FC<{ companies: Problem['companies'] }> = ({ companies }) => {
  if (!companies || companies.length === 0) return null;
  
  const data = companies.map(c => ({ name: c.name, value: c.count }));
  const COLORS = ['#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#F43F5E'];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 flex flex-col items-center relative">
      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Company Frequency</h4>
      <div className="w-full h-64 relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl font-bold text-white">{companies.reduce((acc, c) => acc + c.count, 0)}</span>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Total Hits</span>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
              ))}
            </Pie>
            <RechartsTooltip 
              contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px' }}
              itemStyle={{ color: '#F1F5F9' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-4 w-full mt-4">
        {companies.map((c, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
            <span className="text-xs text-slate-300 font-medium">{c.name}</span>
            <span className="text-xs text-slate-500 ml-auto">{c.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CodeCompiler: React.FC<{ problem: Problem }> = ({ problem }) => {
  const [lang, setLang] = useState('Python');
  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<{ time: number; memory: number; result: string; feedback: string } | null>(null);
  const { user } = useAuth();

  const defaultCode = {
    Python: "def solve(height):\n    # Write your code here\n    pass",
    Java: "class Solution {\n    public int maxArea(int[] height) {\n        // Write your code here\n        return 0;\n    }\n}",
    "C++": "class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        // Write your code here\n        return 0;\n    }\n};",
    C: "int maxArea(int* height, int heightSize) {\n    // Write your code here\n    return 0;\n}"
  };

  useEffect(() => {
    setCode(defaultCode[lang as keyof typeof defaultCode]);
  }, [lang]);

  const runCode = async () => {
    setIsRunning(true);
    setOutput(null);
    try {
      const result = await verifyCode(problem.title, code, lang);
      const status = result.success ? "Accepted" : "Failed";
      
      setOutput({
        time: result.runtime,
        memory: result.memory,
        result: result.success ? "Success: All test cases passed." : "Failed: Logic error detected.",
        feedback: result.feedback
      });

      if (user) {
        // Save submission
        const submissionRef = collection(db, 'submissions');
        await addDoc(submissionRef, {
          userId: user.uid,
          problemId: problem.id,
          problemTitle: problem.title,
          language: lang,
          code: code,
          status: status,
          runtime: result.runtime,
          memory: result.memory,
          feedback: result.feedback,
          timestamp: serverTimestamp()
        });

        if (result.success) {
          // Check if already solved
          const solvedId = `${user.uid}_${problem.id}`;
          const solvedRef = doc(db, 'solvedProblems', solvedId);
          const solvedSnap = await getDoc(solvedRef);

          if (!solvedSnap.exists()) {
            const batch = writeBatch(db);
            
            // Record as solved
            batch.set(solvedRef, {
              userId: user.uid,
              problemId: problem.id,
              level: problem.level,
              firstSolvedAt: serverTimestamp()
            });

            // Update user stats
            const userRef = doc(db, 'users', user.uid);
            const levelField = problem.level === 'Easy' ? 'easySolved' : problem.level === 'Medium' ? 'mediumSolved' : 'hardSolved';
            batch.update(userRef, {
              solvedCount: increment(1),
              [levelField]: increment(1)
            });

            await batch.commit();
          }
        }
      }
    } catch (error) {
      console.error("Run code error:", error);
      setOutput({
        time: 0,
        memory: 0,
        result: "Error: AI verification failed.",
        feedback: "Could not connect to Gemini API."
      });
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] overflow-hidden flex flex-col h-[520px]">
      <div className="bg-slate-800/50 p-2.5 border-b border-slate-700 flex items-center justify-between">
        <div className="flex gap-1">
          {['Python', 'Java', 'C++', 'C'].map(l => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-[9px] font-bold transition-all",
                lang === l ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-700"
              )}
            >
              {l}
            </button>
          ))}
        </div>
        <button 
          onClick={runCode}
          disabled={isRunning}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-3.5 py-1.5 rounded-xl text-[9px] font-bold transition-all disabled:opacity-50"
        >
          {isRunning ? <Clock size={10} className="animate-spin" /> : <Play size={10} />}
          Run with AI
        </button>
      </div>
      
      <div className="flex-1 relative overflow-hidden">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-full bg-slate-950 p-4 pl-10 font-mono text-[11px] text-blue-300 focus:outline-none resize-none leading-[1.25rem]"
          spellCheck={false}
        />
        <div className="absolute top-0 left-0 w-8 h-full bg-slate-900/30 border-r border-slate-800 flex flex-col items-center pt-4 text-[8px] font-mono text-slate-600 select-none pointer-events-none">
          {Array.from({ length: 40 }).map((_, i) => <div key={i} className="h-[1.25rem]">{i + 1}</div>)}
        </div>
      </div>

      <div className="bg-slate-900 p-6 border-t border-slate-800 min-h-[160px] overflow-y-auto">
        <h5 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
          <Terminal size={12} /> AI Judge Output
        </h5>
        {output ? (
          <div className="space-y-3">
            <div className={cn(
              "flex items-center gap-2 font-bold text-sm",
              output.result.startsWith("Success") ? "text-green-400" : "text-red-400"
            )}>
              <CheckCircle2 size={16} /> {output.result}
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">{output.feedback}</p>
            <div className="flex gap-4 text-slate-500 font-mono text-[10px]">
              <div>Runtime: <span className="text-blue-400">{output.time}ms</span></div>
              <div>Memory: <span className="text-blue-400">{output.memory}MB</span></div>
            </div>
          </div>
        ) : isRunning ? (
          <div className="text-slate-400 font-mono text-sm animate-pulse">AI is judging your code...</div>
        ) : (
          <div className="text-slate-600 font-mono text-sm">Click "Run with AI" to let Gemini verify your solution.</div>
        )}
      </div>
    </div>
  );
};

// --- Specific Visualizers ---

const ProblemDetailPage = () => {
  const { id } = useParams();
  const problem = PROBLEMS.find(p => p.id === Number(id));
  const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem');
  const [description, setDescription] = useState<string>('');
  const [animationLogic, setAnimationLogic] = useState<AnimationLogic | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (problem) {
      const loadAIData = async () => {
        setIsLoading(true);
        try {
          const desc = await fetchProblemDescription(problem.title, problem.leetcodeUrl);
          setDescription(desc);
          const logic = await generateAnimationLogic(problem.title, desc);
          setAnimationLogic(logic);
        } catch (error) {
          console.error("AI Loading Error:", error);
        } finally {
          setIsLoading(false);
        }
      };
      loadAIData();
    }
  }, [problem]);

  if (!problem) return <div>Problem not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-7xl mx-auto w-full"
    >
      <div className="flex items-center gap-4 mt-8">
        <Link to="/problems" className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="text-3xl font-bold text-white">{problem.title}</h2>
        <a 
          href={problem.leetcodeUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="ml-auto flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-6 py-2.5 rounded-xl text-sm font-bold transition-all"
        >
          LeetCode <ExternalLink size={14} />
        </a>
      </div>

      <nav className="flex gap-2 mb-10 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 w-fit">
        <button 
          onClick={() => setActiveTab('problem')}
          className={cn(
            "px-8 py-3 rounded-xl transition-all font-bold text-sm",
            activeTab === 'problem' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "text-slate-400"
          )}
        >
          Problem
        </button>
        <button 
          onClick={() => setActiveTab('solution')}
          className={cn(
            "px-8 py-3 rounded-xl transition-all font-bold text-sm",
            activeTab === 'solution' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "text-slate-400"
          )}
        >
          Solution
        </button>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {isLoading ? (
            <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-20 flex flex-col items-center justify-center gap-6">
              <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-2">We are designing your experience...</h3>
                <p className="text-slate-400">Generating problem description and custom animation logic.</p>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'problem' ? (
                <motion.div
                  key="problem-tab"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-10"
                >
                  <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10">
                    <h3 className="text-xl font-bold text-white mb-6">Problem Description</h3>
                    <div className="text-slate-400 leading-relaxed text-lg markdown-body">
                      <Markdown>{description}</Markdown>
                    </div>
                  </div>
                  {animationLogic && <DynamicVisualizer title="AI-Generated Visualization" logic={animationLogic} />}
                </motion.div>
              ) : (
                <motion.div
                  key="solution-tab"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-10"
                >
                  <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10">
                    <h3 className="text-xl font-bold text-white mb-6">AI Solution Analysis</h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed">
                      <p>
                        Based on the problem description, Gemini has designed a walkthrough to help you understand the optimal approach.
                      </p>
                    </div>
                  </div>
                  {animationLogic && <DynamicVisualizer title="Solution Walkthrough" logic={animationLogic} />}
                  <CodeCompiler problem={problem} />
                  <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <Youtube className="text-red-500" /> Video Explanation
                    </h3>
                    <div className="aspect-video rounded-3xl overflow-hidden bg-slate-950 border border-slate-800">
                      <iframe 
                        width="100%" 
                        height="100%" 
                        src={problem.videoUrl.replace('watch?v=', 'embed/')} 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>

        <div className="space-y-10">
          <CompanyStats companies={problem.companies} />
          <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Stats</h4>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <Maximize2 className="text-blue-400" size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Difficulty</div>
                  <div className="text-white font-bold">{problem.level}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <LayoutDashboard className="text-indigo-400" size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Topic</div>
                  <div className="text-white font-bold">{problem.topic}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Other Pages ---

const HomePage = () => {
  const navigate = useNavigate();
  
  const options = [
    {
      title: "DSA Questions",
      description: "Master data structures and algorithms with interactive visualizations and real-time compiler.",
      icon: LayoutDashboard,
      path: "/problems",
      color: "blue",
      stats: "150+ Problems"
    },
    {
      title: "Tech Talks",
      description: "Gain insights from industry professionals at Amazon, Google, and more through exclusive interviews.",
      icon: Video,
      path: "/talks",
      color: "indigo",
      stats: "50+ Interviews"
    },
    {
      title: "Interview Experiences",
      description: "Real-world technical interview walkthroughs and stories from top-tier companies.",
      icon: MessageSquare,
      path: "/interviews",
      color: "emerald",
      stats: "10+ Stories"
    }
  ];

  const topics = useMemo(() => {
    const topicCounts: Record<string, number> = {};
    PROBLEMS.forEach(p => {
      topicCounts[p.topic] = (topicCounts[p.topic] || 0) + 1;
    });
    return Object.entries(topicCounts).sort((a, b) => b[1] - a[1]);
  }, []);

  const { user, signIn } = useAuth();

  return (
    <div className="p-8 max-w-7xl mx-auto w-full min-h-[80vh] flex flex-col justify-center">
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <h2 className="text-5xl font-extrabold text-white mb-6 tracking-tight">
          Welcome to <span className="text-blue-500">DSA Master</span>
        </h2>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10">
          Your comprehensive platform for technical interview preparation and industry insights.
        </p>

        {!user && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={signIn}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-3xl bg-blue-600 text-white shadow-2xl shadow-blue-900/40 hover:bg-blue-500 transition-all font-bold text-lg"
          >
            <LogIn size={24} />
            Get Started for Free
          </motion.button>
        )}
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {options.map((opt, idx) => (
          <motion.div
            key={opt.path}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            onClick={() => navigate(opt.path)}
            className="cursor-pointer group"
          >
            <div className={cn(
              "h-full bg-slate-900/50 border border-slate-800 rounded-[3rem] p-10 transition-all",
              opt.color === 'blue' ? "hover:border-blue-500/50 hover:bg-blue-500/5" : 
              opt.color === 'indigo' ? "hover:border-indigo-500/50 hover:bg-indigo-500/5" :
              "hover:border-emerald-500/50 hover:bg-emerald-500/5"
            )}>
              <div className="flex justify-between items-start mb-10">
                <div className={cn(
                  "w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110",
                  opt.color === 'blue' ? "bg-blue-600 shadow-blue-900/40" : 
                  opt.color === 'indigo' ? "bg-indigo-600 shadow-indigo-900/40" :
                  "bg-emerald-600 shadow-emerald-900/40"
                )}>
                  <opt.icon className="text-white" size={40} />
                </div>
                <div className="px-4 py-2 rounded-2xl bg-slate-800/50 border border-slate-700 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {opt.stats}
                </div>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {opt.title}
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed mb-10">
                {opt.description}
              </p>
              
              <div className="flex items-center gap-3 text-sm font-bold text-blue-400 group-hover:translate-x-2 transition-transform">
                Get Started <ArrowRight size={18} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="mt-10">
        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
          <BookOpen className="text-blue-500" /> Browse by Data Structure
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {topics.map(([topic, count], idx) => (
            <motion.div
              key={topic}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/problems?topic=${encodeURIComponent(topic)}`)}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-center group"
            >
              <div className="text-white font-bold mb-1 group-hover:text-blue-400 transition-colors">{topic}</div>
              <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">{count} Problems</div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const CoursePage = () => (
  <div className="p-8 max-w-7xl mx-auto w-full">
    <header className="mb-12">
      <div className="flex items-center gap-4 mb-4">
        <Link to="/" className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Full Courses</h2>
      </div>
      <p className="text-slate-400 text-lg">Comprehensive guides on most important DSA topics.</p>
    </header>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {COURSES.map(c => (
        <div key={c.id} className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 group hover:border-blue-500/50 transition-all">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
              {c.type}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors">{c.title}</h3>
          <a 
            href={c.videoUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all"
          >
            <PlayCircle size={20} /> Watch Full Course
          </a>
        </div>
      ))}
    </div>
  </div>
);

const InterviewPage = () => (
  <div className="p-8 max-w-7xl mx-auto w-full">
    <header className="mb-12">
      <div className="flex items-center gap-4 mb-4">
        <Link to="/" className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Interview Experiences</h2>
      </div>
      <p className="text-slate-400 text-lg">Real stories from top tech companies.</p>
    </header>
    <div className="space-y-6">
      {INTERVIEWS.map(i => (
        <div key={i.id} className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col md:flex-row md:items-center gap-8 group hover:border-blue-500/50 transition-all">
          <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-2xl font-bold text-blue-400 border border-slate-700">
            {i.company[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-2xl font-bold text-white">{i.company}</h3>
              <span className="text-slate-500 font-mono text-xs">• {i.type}</span>
            </div>
            <p className="text-slate-400 text-lg italic font-serif">"{i.experience}"</p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <span className={cn(
              "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border",
              i.result === 'Hired' || i.result === 'Selected' ? "text-green-400 bg-green-400/10 border-green-400/20" : "text-red-400 bg-red-400/10 border-red-400/20"
            )}>
              {i.result}
            </span>
            <a 
              href={i.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 text-sm font-bold flex items-center gap-2"
            >
              Watch Experience <ArrowRight size={16} />
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TalkPage = () => (
  <div className="p-8 max-w-7xl mx-auto w-full">
    <header className="mb-12">
      <div className="flex items-center gap-4 mb-4">
        <Link to="/" className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Tech Talks</h2>
      </div>
      <p className="text-slate-400 text-lg">Insights from industry professionals.</p>
    </header>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {TECH_TALKS.map(t => (
        <div key={t.id} className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 group hover:border-blue-500/50 transition-all">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <Video className="text-indigo-400" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{t.personName}</h3>
              <p className="text-slate-500 text-sm">{t.topic}</p>
            </div>
          </div>
          <a 
            href={t.videoUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all"
          >
            <PlayCircle size={20} /> Watch Talk
          </a>
        </div>
      ))}
    </div>
  </div>
);

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState<'Recent AC' | 'Solutions' | 'Discuss'>('Recent AC');
  const { user, signIn, loading: authLoading } = useAuth();
  const [userStats, setUserStats] = useState<any>(null);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const userRef = doc(db, 'users', user.uid);
    const unsubUser = onSnapshot(userRef, (doc) => {
      setUserStats(doc.data());
    });

    const submissionsQuery = query(
      collection(db, 'submissions'),
      where('userId', '==', user.uid),
      orderBy('timestamp', 'desc'),
      limit(50)
    );

    const unsubSubmissions = onSnapshot(submissionsQuery, (snapshot) => {
      const subs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSubmissions(subs);
      setLoading(false);
    });

    return () => {
      unsubUser();
      unsubSubmissions();
    };
  }, [user]);

  const stats = {
    solved: userStats?.solvedCount || 0,
    total: PROBLEMS.length,
    easy: { solved: userStats?.easySolved || 0, total: PROBLEMS.filter(p => p.level === 'Easy').length },
    medium: { solved: userStats?.mediumSolved || 0, total: PROBLEMS.filter(p => p.level === 'Medium').length },
    hard: { solved: userStats?.hardSolved || 0, total: PROBLEMS.filter(p => p.level === 'Hard').length },
    rank: userStats?.rank || "~5,000,000",
  };

  const filteredSubmissions = useMemo(() => {
    if (activeTab === 'Recent AC') {
      return submissions.filter(s => s.status === 'Accepted');
    }
    if (activeTab === 'Solutions') {
      return submissions;
    }
    return [];
  }, [submissions, activeTab]);

  const languages = useMemo(() => {
    const counts: Record<string, number> = {};
    submissions.filter(s => s.status === 'Accepted').forEach(s => {
      counts[s.language] = (counts[s.language] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [submissions]);

  // Heatmap logic
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  const heatmapData = useMemo(() => {
    const data = Array.from({ length: 12 * 4 }).map(() => ({ active: false, intensity: 0 }));
    submissions.forEach(s => {
      if (!s.timestamp) return;
      const date = s.timestamp.toDate();
      const monthIdx = date.getMonth(); // 0-11
      // Simple mapping for demo: map month to our 12-month array
      // In real app, we'd map to exact day/week
      const mIdx = (monthIdx + 9) % 12; // Offset to start from Apr
      const weekIdx = Math.floor(date.getDate() / 8);
      const idx = mIdx * 4 + weekIdx;
      if (idx < data.length) {
        data[idx].active = true;
        data[idx].intensity = Math.min(data[idx].intensity + 1, 3);
      }
    });
    return data;
  }, [submissions]);

  if (authLoading || (user && loading)) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-slate-900 rounded-[2rem] flex items-center justify-center mb-8 border border-slate-800 shadow-2xl">
          <User size={48} className="text-slate-700" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Sign in to view your profile</h2>
        <p className="text-slate-400 mb-8 max-w-md">Track your progress, save solutions, and see your activity heatmap by signing in with your Google account.</p>
        <button 
          onClick={signIn}
          className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-900/20 hover:bg-blue-500 transition-all font-bold"
        >
          <LogIn size={20} />
          Sign In with Google
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Left Sidebar */}
      <div className="lg:col-span-1 space-y-8">
        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 flex flex-col items-center text-center">
          <div className="w-32 h-32 bg-slate-800 rounded-3xl mb-6 flex items-center justify-center overflow-hidden border-4 border-slate-800 shadow-xl">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-full h-full bg-slate-700 flex items-center justify-center">
                <User size={64} className="text-slate-500" />
              </div>
            )}
          </div>
          <h2 className="text-2xl font-bold text-white">{user.displayName}</h2>
          <p className="text-slate-500 text-sm mb-4">{user.email}</p>
          
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <span className="font-medium">Rank</span>
            <span className="text-white font-bold">{stats.rank}</span>
          </div>

          <button className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-green-500 font-bold text-sm transition-all border border-slate-700">
            Edit Profile
          </button>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Languages</h3>
          <div className="space-y-4">
            {languages.length > 0 ? languages.map(lang => (
              <div key={lang.name} className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium">{lang.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-sm">{lang.count}</span>
                  <span className="text-slate-500 text-[10px]">solved</span>
                </div>
              </div>
            )) : (
              <div className="text-slate-600 text-xs italic">No problems solved yet</div>
            )}
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Skills</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-white font-bold text-sm">Advanced</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Solved Stats */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 flex items-center gap-8">
            <div className="relative w-32 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Solved', value: stats.solved },
                      { name: 'Remaining', value: Math.max(0, stats.total - stats.solved) }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={55}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                  >
                    <Cell fill="#3B82F6" stroke="none" />
                    <Cell fill="#1E293B" stroke="none" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">{stats.solved}</span>
                <span className="text-[8px] text-slate-500 uppercase tracking-widest">/ {stats.total}</span>
                <span className="text-[8px] text-green-500 font-bold mt-1">✓ Solved</span>
              </div>
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-green-400 uppercase tracking-widest">Easy</span>
                <span className="text-white font-bold text-sm">{stats.easy.solved}<span className="text-slate-500 font-normal">/{stats.easy.total}</span></span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-green-400" style={{ width: `${(stats.easy.solved / (stats.easy.total || 1)) * 100}%` }} />
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-yellow-400 uppercase tracking-widest">Med.</span>
                <span className="text-white font-bold text-sm">{stats.medium.solved}<span className="text-slate-500 font-normal">/{stats.medium.total}</span></span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400" style={{ width: `${(stats.medium.solved / (stats.medium.total || 1)) * 100}%` }} />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-red-400 uppercase tracking-widest">Hard</span>
                <span className="text-white font-bold text-sm">{stats.hard.solved}<span className="text-slate-500 font-normal">/{stats.hard.total}</span></span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-400" style={{ width: `${(stats.hard.solved / (stats.hard.total || 1)) * 100}%` }} />
              </div>
            </div>
          </div>

          {/* Activity Summary */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 flex flex-col justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{submissions.length}</div>
              <div className="text-slate-500 text-sm uppercase tracking-widest">Total Submissions</div>
            </div>
          </div>
        </div>

        {/* Heatmap */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-bold text-white">{submissions.length} <span className="text-slate-500 font-normal">submissions in the past year</span></h3>
            <div className="flex items-center gap-4 text-[10px] text-slate-500 uppercase tracking-widest">
              <select className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-white outline-none">
                <option>Current Year</option>
              </select>
            </div>
          </div>
          
          <div className="flex gap-1 overflow-x-auto pb-4">
            {months.map((month, mIdx) => (
              <div key={month} className="flex flex-col gap-1">
                <div className="grid grid-rows-7 grid-flow-col gap-1">
                  {Array.from({ length: 4 }).map((_, wIdx) => {
                    const data = heatmapData[mIdx * 4 + wIdx];
                    return Array.from({ length: 7 }).map((_, dIdx) => (
                      <div 
                        key={`${mIdx}-${wIdx}-${dIdx}`} 
                        className={cn(
                          "w-3 h-3 rounded-sm transition-colors",
                          data?.active 
                            ? data.intensity === 1 ? "bg-green-900" : data.intensity === 2 ? "bg-green-600" : "bg-green-400"
                            : "bg-slate-800"
                        )}
                      />
                    ));
                  })}
                </div>
                <span className="text-[10px] text-slate-500 text-center mt-2">{month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] overflow-hidden">
          <div className="flex border-b border-slate-800">
            {['Recent AC', 'Solutions', 'Discuss'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "px-8 py-4 text-sm font-bold transition-all relative",
                  activeTab === tab ? "text-white" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="profile-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                )}
              </button>
            ))}
          </div>
          
          <div className="p-4 space-y-2">
            {filteredSubmissions.length > 0 ? filteredSubmissions.map(sub => (
              <div key={sub.id} className="flex items-center justify-between p-4 hover:bg-slate-800/50 rounded-2xl transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    sub.status === 'Accepted' ? "bg-green-500" : "bg-red-500"
                  )} />
                  <span className="text-white font-medium group-hover:text-blue-400 transition-colors">{sub.problemTitle}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">{sub.language}</span>
                </div>
                <span className="text-slate-500 text-xs">
                  {sub.timestamp?.toDate().toLocaleDateString()}
                </span>
              </div>
            )) : (
              <div className="p-8 text-center text-slate-600 italic">No submissions found in this category</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#0F172A] text-slate-200 font-sans flex selection:bg-blue-500/30">
          <Sidebar />
          
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/problems" element={<ProblemListPage />} />
              <Route path="/problem/:id" element={<ProblemDetailPage />} />
              <Route path="/courses" element={<CoursePage />} />
              <Route path="/interviews" element={<InterviewPage />} />
              <Route path="/talks" element={<TalkPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
            
            <footer className="py-16 text-[10px] font-mono text-slate-600 uppercase tracking-[0.4em] text-center border-t border-slate-800/50 w-full max-w-4xl mx-auto">
              DSA Master Platform • Built with React & Motion
            </footer>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}
