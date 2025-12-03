import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  LogOut, 
  CheckCircle, 
  Circle, 
  ArrowRight,
  Download,
  Send,
  User,
  X
} from "lucide-react";

// Prototype Components
const Button = ({ children, onClick, variant='primary', className='', disabled=false, ...props }: any) => {
  const base = "px-4 py-2 rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer text-sm";
  const styles: any = {
    primary: "bg-brand-600 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-700",
    secondary: "bg-white text-slate-700 border hover:bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700",
    ghost: "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${styles[variant]} ${className} ${disabled ? 'opacity-50' : ''}`} {...props}>
      {children}
    </button>
  );
};

const Modal = ({ isOpen, onClose, title, children }: any) => {
  useEffect(() => {
    const esc = (e: any) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);
  if (!isOpen) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in p-4">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl w-full max-w-md shadow-2xl relative animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default function UserDash() {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState('roadmap');
  const [aiText, setAiText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatMsgs, setChatMsgs] = useState([{role: 'ai', text: "Hello! I am your visa assistant. How can I help?", ts: new Date().toISOString()}]);
  const [chatIn, setChatIn] = useState("");
  const [requestModal, setRequestModal] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMsgs]);

  const generateDoc = () => {
    setIsTyping(true);
    setAiText("");
    const fullText = `Dear Consular Officer,\n\nI am applying for the Skilled Worker visa for the UK. I have 5+ years of experience in Software Development, strong English proficiency, and a clean immigration history.\n\nI believe I am a strong candidate and meet the core requirements.\n\nSincerely,\n${user?.name}`;
    
    let i = 0;
    const interval = setInterval(() => {
      setAiText(prev => prev + fullText.charAt(i));
      i++;
      if (i >= fullText.length) {
        clearInterval(interval);
        setIsTyping(false);
        toast({ title: "Document Generated", className: "bg-green-50 text-green-800 border-green-200" });
      }
    }, 15);
  };

  const sendChat = (e: any) => {
    e.preventDefault();
    const text = chatIn.trim();
    if(!text) return;
    
    setChatMsgs(prev => [...prev, {role:'user', text, ts: new Date().toISOString()}]);
    setChatIn("");
    
    // Mock Response
    setTimeout(() => {
      let reply = "I can help with that. Please consult a lawyer for specifics.";
      const q = text.toLowerCase();
      if (q.includes('price') || q.includes('cost')) reply = "Our standard consultation fee is $150. Full support starts at $1500.";
      else if (q.includes('uk')) reply = "For the UK, you need a Certificate of Sponsorship and B1 English.";
      else if (q.includes('germany')) reply = "Germany's Opportunity Card requires 6 points based on language, age, and skills.";
      
      setChatMsgs(prev => [...prev, {role: 'ai', text: reply, ts: new Date().toISOString()}]);
    }, 1000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0">
        <div className="p-6">
          <h2 className="font-extrabold text-xl text-brand-600 flex items-center gap-2">
             <div className="w-8 h-8 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600">IA</div>
             ImmigrationAI
          </h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'roadmap', icon: LayoutDashboard, label: t.dash.roadmap },
            { id: 'docs', icon: FileText, label: t.dash.docs },
            { id: 'chat', icon: MessageSquare, label: t.dash.chat }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === item.id ? 'bg-brand-50 text-brand-600 dark:bg-slate-800 dark:text-brand-400' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
              {user.name[0]}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600" onClick={logout}>
            <LogOut size={18} /> {t.dash.logout}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">{t.dash.welcome} {user.name}</h1>
            <p className="text-slate-500">Here is your immigration overview.</p>
          </div>
          <Button onClick={() => setRequestModal(true)} className="hidden md:flex">{t.dash.lawyer}</Button>
        </header>

        {activeTab === 'roadmap' && (
          <div className="animate-fade-in space-y-6">
            <div className="glass-card p-6 rounded-2xl border-l-4 border-brand-500">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Skilled Worker Visa (UK)</h3>
                <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold">In Progress</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5 mb-4 dark:bg-slate-700">
                <div className="bg-brand-600 h-2.5 rounded-full" style={{width: '35%'}}></div>
              </div>
              <p className="text-sm text-slate-500">You have completed 2 of 6 steps.</p>
            </div>

            <div className="grid gap-4">
              {[
                { title: 'Eligibility Check', status: 'done' },
                { title: 'Document Collection', status: 'current' },
                { title: 'Translation', status: 'pending' },
                { title: 'Application Submit', status: 'pending' }
              ].map((step, i) => (
                <div key={i} className={`p-4 rounded-xl border flex items-center gap-4 ${step.status === 'current' ? 'bg-white shadow-md border-brand-200 dark:bg-slate-800 dark:border-slate-700' : 'bg-slate-50 border-transparent dark:bg-slate-900/50'}`}>
                   {step.status === 'done' ? <CheckCircle className="text-success-600" /> : <Circle className={step.status === 'current' ? 'text-brand-600' : 'text-slate-300'} />}
                   <div className="flex-1">
                     <h4 className={`font-bold ${step.status === 'pending' ? 'text-slate-400' : ''}`}>{step.title}</h4>
                   </div>
                   {step.status === 'current' && <Button size="sm" className="py-1 px-3 text-xs h-8">Continue</Button>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="animate-fade-in grid md:grid-cols-2 gap-6 h-full">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
               <h3 className="font-bold text-xl mb-4">AI Document Generator</h3>
               <p className="text-slate-500 mb-6 text-sm">Generate cover letters, CVs, and explanations instantly.</p>
               
               <div className="space-y-3">
                 <button onClick={generateDoc} className="w-full p-4 border border-slate-200 rounded-xl flex items-center justify-between hover:border-brand-500 hover:bg-brand-50 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><FileText size={20} /></div>
                      <span className="font-bold">Motivation Letter</span>
                    </div>
                    <ArrowRight size={18} className="text-slate-300 group-hover:text-brand-500" />
                 </button>
               </div>
            </div>

            <div className="bg-slate-900 text-white p-6 rounded-2xl font-mono text-sm leading-relaxed relative overflow-hidden flex flex-col">
               <div className="absolute top-0 right-0 p-4 text-slate-500 text-xs font-sans font-bold uppercase tracking-wider">Preview</div>
               {aiText ? (
                 <div className="whitespace-pre-wrap animate-fade-in flex-1">{aiText}</div>
               ) : (
                 <div className="flex items-center justify-center h-full text-slate-600 italic">
                   Select a document to generate...
                 </div>
               )}
               {aiText && !isTyping && (
                 <Button variant="secondary" className="mt-4 self-end" onClick={() => toast({ title: "Downloaded" })}>
                   <Download size={16} /> Download
                 </Button>
               )}
            </div>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="animate-fade-in h-[calc(100vh-140px)] flex flex-col bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
             <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
               {chatMsgs.map((m, i) => (
                 <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${m.role === 'user' ? 'bg-brand-600 text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-700'}`}>
                     {m.text}
                   </div>
                 </div>
               ))}
               <div ref={chatEndRef} />
             </div>
             <form onSubmit={sendChat} className="p-4 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 flex gap-2">
               <input 
                 value={chatIn} 
                 onChange={e => setChatIn(e.target.value)}
                 className="flex-1 bg-slate-100 dark:bg-slate-900 border-none rounded-xl px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none"
                 placeholder={t.tools.chatP}
               />
               <Button type="submit" size="icon" className="px-3"><Send size={18}/></Button>
             </form>
          </div>
        )}
      </main>

      {/* Lawyer Request Modal */}
      <Modal isOpen={requestModal} onClose={() => setRequestModal(false)} title="Request Consultation">
        <p className="text-slate-500 mb-4 text-sm">Connect with a verified immigration lawyer for a case review.</p>
        <div className="space-y-4">
           <div>
             <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Visa Type</label>
             <select className="w-full p-3 rounded-xl bg-slate-50 border outline-none">
               <option>Skilled Worker (UK)</option>
               <option>Opportunity Card (Germany)</option>
             </select>
           </div>
           <Button className="w-full" onClick={() => { setRequestModal(false); toast({ title: "Request Sent", className: "bg-green-50 text-green-800" }); }}>
             Send Request ($150)
           </Button>
        </div>
      </Modal>
    </div>
  );
}