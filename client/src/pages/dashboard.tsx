import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { 
  LayoutDashboard, FileText, MessageSquare, LogOut, CheckCircle, Circle, 
  ArrowRight, Download, Send, User, X, Sparkles, Briefcase,
  Loader2, ChevronRight, Globe, Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LiveButton, AnimatedCard } from "@/components/ui/live-elements";

// --- Main Dashboard Component ---

export default function UserDash() {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState('roadmap');
  const [requestModal, setRequestModal] = useState(false);
  
  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 flex flex-col md:flex-row overflow-hidden">
      
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-full md:w-72 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0 z-20"
      >
        <div className="p-8">
          <motion.div 
            className="flex items-center gap-3 font-extrabold text-2xl text-brand-600 tracking-tight cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
             <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
               <Globe size={20} />
             </div>
             ImmigrationAI
          </motion.div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'roadmap', icon: LayoutDashboard, label: t.dash.roadmap },
            { id: 'docs', icon: FileText, label: t.dash.docs },
            { id: 'chat', icon: MessageSquare, label: t.dash.chat }
          ].map(item => (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              whileHover={{ x: 5 }}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all relative overflow-hidden ${activeTab === item.id ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'}`}
            >
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeTabBg"
                  className="absolute inset-0 bg-brand-50 dark:bg-brand-900/20"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-3">
                <item.icon size={20} className={activeTab === item.id ? "text-brand-600 dark:text-brand-400" : ""} /> 
                {item.label}
              </span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className="absolute right-0 w-1 h-8 bg-brand-600 rounded-l-full"
                />
              )}
            </motion.button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-6 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-500 to-purple-500 p-[2px]">
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-full flex items-center justify-center font-bold text-xs">
                {user.name[0]}
              </div>
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          </div>
          <LiveButton variant="ghost" className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600" onClick={logout} icon={LogOut}>
            {t.dash.logout}
          </LiveButton>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto relative">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-brand-50/50 to-transparent dark:from-brand-900/10 pointer-events-none" />
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 relative z-10">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
              {t.dash.welcome} {user.name}
            </h1>
            <p className="text-slate-500 font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Immigration Status: <span className="text-brand-600 font-bold">Active</span>
            </p>
          </motion.div>
          <LiveButton onClick={() => setRequestModal(true)} className="hidden md:flex mt-4 md:mt-0" icon={Briefcase}>
            {t.dash.lawyer}
          </LiveButton>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'roadmap' && <RoadmapView key="roadmap" />}
          {activeTab === 'docs' && <DocsView key="docs" />}
          {activeTab === 'chat' && <ChatView key="chat" />}
        </AnimatePresence>
      </main>

      {/* Lawyer Request Modal */}
      <AnimatePresence>
        {requestModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setRequestModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl w-full max-w-md shadow-2xl relative z-10 border border-white/20"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Request Consultation</h3>
                <button onClick={() => setRequestModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20}/></button>
              </div>
              <p className="text-slate-500 mb-6">Connect with a verified immigration lawyer. Expert review of your documents significantly increases approval chances.</p>
              <div className="space-y-4">
                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Target Visa</label>
                   <div className="relative">
                     <Briefcase className="absolute left-3 top-3.5 text-slate-400" size={18} />
                     <select className="w-full p-3 pl-10 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500 appearance-none">
                       <option>Skilled Worker (UK)</option>
                       <option>Opportunity Card (Germany)</option>
                       <option>Blue Card (EU)</option>
                     </select>
                   </div>
                 </div>
                 <div className="pt-4">
                   <LiveButton className="w-full py-4" onClick={() => { setRequestModal(false); toast({ title: "Request Sent", description: "A partner lawyer will contact you shortly.", className: "bg-green-50 text-green-900 border-green-200" }); }}>
                     Send Request ($150)
                   </LiveButton>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-Views ---

const RoadmapView = () => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="space-y-8"
  >
    <AnimatedCard className="border-l-4 border-brand-500 bg-gradient-to-r from-white to-brand-50/30 dark:from-slate-900 dark:to-brand-900/10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 className="font-bold text-xl flex items-center gap-2">
            Skilled Worker Visa (UK)
            <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">In Progress</span>
          </h3>
          <p className="text-slate-500 mt-1">Application Reference: #UK-SW-2025-8842</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-extrabold text-brand-600">35%</div>
          <div className="text-xs font-bold text-slate-400 uppercase">Completion</div>
        </div>
      </div>
      
      <div className="w-full bg-slate-200/50 dark:bg-slate-700/50 rounded-full h-3 mb-6 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }} animate={{ width: '35%' }} transition={{ duration: 1.5, ease: "easeOut" }}
          className="bg-gradient-to-r from-brand-500 to-purple-500 h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] relative"
        >
           <div className="absolute inset-0 bg-white/30 animate-[shimmer_2s_infinite] skew-x-12"></div>
        </motion.div>
      </div>
      
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 flex items-center gap-2">
        <Zap size={16} className="text-yellow-500 fill-yellow-500" /> 
        Next Step: <span className="font-bold">Upload Proof of Funds</span> (Due in 3 days)
      </p>
    </AnimatedCard>

    <div className="grid gap-4">
      {[
        { title: 'Eligibility Assessment', status: 'done', desc: 'Passed with 85 points' },
        { title: 'Document Collection', status: 'current', desc: 'Passport, Degree, TB Test' },
        { title: 'Official Translation', status: 'pending', desc: 'Notarized translations required' },
        { title: 'Visa Application Submission', status: 'pending', desc: 'Home Office portal' }
      ].map((step, i) => (
        <AnimatedCard key={i} delay={i * 0.1} className={`p-0 overflow-hidden transition-all ${step.status === 'current' ? 'ring-2 ring-brand-500 ring-offset-2 dark:ring-offset-slate-950' : 'opacity-80 hover:opacity-100'}`}>
           <div className={`p-5 flex items-center gap-5 ${step.status === 'current' ? 'bg-white dark:bg-slate-800' : 'bg-slate-50/50 dark:bg-slate-900/50'}`}>
             {step.status === 'done' ? (
               <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shadow-sm">
                 <CheckCircle size={20} />
               </div>
             ) : step.status === 'current' ? (
               <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center shadow-sm relative">
                 <div className="absolute inset-0 bg-brand-500 rounded-full opacity-20 animate-ping"></div>
                 <Loader2 size={20} className="animate-spin" />
               </div>
             ) : (
               <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
                 <Circle size={20} />
               </div>
             )}
             
             <div className="flex-1">
               <h4 className={`font-bold text-lg ${step.status === 'pending' ? 'text-slate-500' : 'text-slate-900 dark:text-white'}`}>{step.title}</h4>
               <p className="text-sm text-slate-500">{step.desc}</p>
             </div>
             
             {step.status === 'current' && (
               <LiveButton size="sm" className="h-10 px-6 text-sm">Continue <ChevronRight size={16}/></LiveButton>
             )}
           </div>
        </AnimatedCard>
      ))}
    </div>
  </motion.div>
);

const DocsView = () => {
  const [docType, setDocType] = useState('Motivation Letter');
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', experience: '', company: '' });

  const templates: any = {
    'Motivation Letter': "Dear Consular Officer,\n\nI am writing to formally apply for the Skilled Worker Visa. With over 5 years of experience in Software Engineering, I have secured a position at TechCorp UK.\n\nI am committed to contributing to the UK's digital economy...",
    'CV Enhancement': "PROFESSIONAL SUMMARY\n\nHighly skilled Software Engineer with a proven track record in full-stack development. Expertise in React, Node.js, and Cloud Architecture.\n\nEXPERIENCE\n- Senior Developer at Uzbekistan Tech (2020-Present)\n- Lead 5 major projects...",
    'Reference Letter': "To Whom It May Concern,\n\nI confirm that [Name] has been employed with us since 2020. During this time, they have demonstrated exceptional technical skills and leadership.\n\nThey are a valuable asset to any team..."
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedContent("");
    const targetText = templates[docType];
    let i = 0;
    
    const interval = setInterval(() => {
      setGeneratedContent(prev => prev + targetText.charAt(i));
      i++;
      if (i >= targetText.length) {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 20);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid md:grid-cols-12 gap-8 h-[calc(100vh-200px)]">
      <div className="md:col-span-4 space-y-6">
        <AnimatedCard className="h-full flex flex-col">
           <h3 className="font-bold text-xl mb-6 flex items-center gap-2"><Sparkles className="text-brand-500" /> AI Generator</h3>
           
           <div className="space-y-2 mb-6">
             <label className="text-xs font-bold uppercase text-slate-500">Document Type</label>
             <div className="grid gap-2">
               {Object.keys(templates).map(t => (
                 <button 
                   key={t}
                   onClick={() => setDocType(t)}
                   className={`p-3 rounded-xl text-left text-sm font-bold transition-all border ${docType === t ? 'bg-brand-50 border-brand-500 text-brand-700' : 'border-slate-200 hover:bg-slate-50'}`}
                 >
                   {t}
                 </button>
               ))}
             </div>
           </div>

           <div className="space-y-4 mb-6 flex-1">
             <div>
               <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Target Role/Company</label>
               <input className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm" placeholder="e.g. Software Engineer at Google" />
             </div>
             <div>
               <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Key Skills</label>
               <textarea className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm h-24 resize-none" placeholder="e.g. React, Leadership, English C1" />
             </div>
           </div>

           <LiveButton onClick={handleGenerate} disabled={isGenerating} loading={isGenerating} icon={Sparkles} className="w-full">
             {isGenerating ? "Writing..." : "Generate Document"}
           </LiveButton>
        </AnimatedCard>
      </div>

      <div className="md:col-span-8">
        <AnimatedCard className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 font-mono relative overflow-hidden border-2 border-dashed border-slate-200">
           <div className="absolute top-0 left-0 w-full bg-slate-100 dark:bg-slate-800 p-2 border-b flex items-center justify-between px-4">
             <div className="flex gap-1.5">
               <div className="w-3 h-3 rounded-full bg-red-400"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
               <div className="w-3 h-3 rounded-full bg-green-400"></div>
             </div>
             <span className="text-xs text-slate-400 font-sans font-bold uppercase">{docType}.txt</span>
           </div>
           
           <div className="mt-8 flex-1 p-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
             {generatedContent ? generatedContent : <span className="text-slate-400 italic opacity-50">AI output will appear here...</span>}
             {isGenerating && <span className="inline-block w-2 h-4 bg-brand-500 ml-1 animate-pulse"></span>}
           </div>

           {generatedContent && !isGenerating && (
             <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute bottom-6 right-6">
               <LiveButton variant="primary" icon={Download}>Download PDF</LiveButton>
             </motion.div>
           )}
        </AnimatedCard>
      </div>
    </motion.div>
  );
};

const ChatView = () => {
  const { t } = useI18n();
  const [messages, setMessages] = useState([{ role: 'ai', text: "Hello! I'm your Immigration AI Assistant. Ask me anything about UK or German visas." }]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: any) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput("");

    setTimeout(() => {
      let reply = "I'm analyzing the latest immigration rules...";
      const q = userMsg.toLowerCase();
      
      if (q.includes('cost') || q.includes('fee')) {
        reply = "The UK Skilled Worker visa fee ranges from £625 to £1,423 depending on the duration. The Immigration Health Surcharge (IHS) is £1,035 per year.";
      } else if (q.includes('time') || q.includes('long')) {
        reply = "Standard processing takes about 3 weeks for outside-UK applications. Priority services (5 days) are available for an extra £500.";
      } else if (q.includes('job') || q.includes('offer')) {
        reply = "Yes, for the Skilled Worker route, you absolutely need a confirmed job offer from a Home Office licensed sponsor. You cannot apply without a Certificate of Sponsorship (CoS).";
      }

      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-[calc(100vh-200px)] flex flex-col">
      <AnimatedCard className="flex-1 flex flex-col p-0 overflow-hidden bg-white dark:bg-slate-900">
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/50">
          {messages.map((m, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-end gap-2 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'ai' ? 'bg-brand-100 text-brand-600' : 'bg-slate-200 text-slate-600'}`}>
                  {m.role === 'ai' ? <Sparkles size={14}/> : <User size={14}/>}
                </div>
                <div className={`p-4 rounded-2xl text-sm shadow-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-brand-600 text-white rounded-br-none' 
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-bl-none border border-slate-100 dark:border-slate-700'
                }`}>
                  {m.text}
                </div>
              </div>
            </motion.div>
          ))}
          <div ref={scrollRef} />
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
             {["Visa Costs", "Processing Time", "Job Offer Requirements", "Family Visa"].map(tag => (
               <button key={tag} onClick={() => setInput(tag)} className="whitespace-nowrap px-3 py-1.5 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-600 text-xs font-bold text-slate-600 transition-colors">
                 {tag}
               </button>
             ))}
          </div>
          <form onSubmit={handleSend} className="flex gap-2">
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-5 py-3 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              placeholder={t.tools.chatP}
            />
            <LiveButton type="submit" size="icon" className="w-12 h-12 rounded-xl p-0" icon={Send} />
          </form>
        </div>
      </AnimatedCard>
    </motion.div>
  );
};
