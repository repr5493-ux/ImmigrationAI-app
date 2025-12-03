import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useI18n } from "@/lib/i18n";
import { Plane, ArrowRight, Check, Menu, X } from "lucide-react";

// Custom Components for this page to match prototype exactly
const Button = ({ children, onClick, variant='primary', className='', ...props }: any) => {
  const base = "px-6 py-3 rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer";
  const styles: any = {
    primary: "bg-brand-600 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-700",
    secondary: "bg-white text-slate-700 border hover:bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700",
    outline: "border-2 border-brand-600 text-brand-600 hover:bg-brand-50 dark:border-brand-400 dark:text-brand-400 dark:hover:bg-slate-800",
    ghost: "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  };
  return (
    <button onClick={onClick} className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Input = ({ label, id, ...props }: any) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-xs font-bold uppercase text-slate-500 mb-1">{label}</label>
    <input id={id} {...props} className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 outline-none transition" />
  </div>
);

export default function Home() {
  const { t, lang, setLang } = useI18n();
  const [_, setLocation] = useLocation();
  const [age, setAge] = useState(25);
  const [score, setScore] = useState(65);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let s = 40;
    if (age < 35) s += 20;
    if (age >= 18) s += 10;
    setScore(Math.max(5, Math.min(95, s)));
  }, [age]);

  const goLogin = (role: string) => {
    setLocation(`/auth?role=${role}`);
  };

  return (
    <div className="min-h-screen relative overflow-hidden font-sans text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950">
      {/* Background Blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>

      {/* Navigation */}
      <nav className="glass fixed w-full z-40 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-brand-700 dark:text-brand-400 font-bold text-xl">
          <Plane className="text-brand-600" /> ImmigrationAI
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-2 items-center">
          <div role="group" aria-label="Language switcher" className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg mr-2">
            {['en','uz','ru'].map(l => (
              <button key={l} onClick={()=>setLang(l as any)}
                      className={`px-2 py-1 text-xs font-bold rounded transition-all ${lang===l ? 'bg-white shadow dark:bg-slate-600' : 'text-slate-500'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <Button variant="secondary" className="py-2 px-4 text-sm h-10" onClick={() => goLogin('staff')}>Partner</Button>
          <Button className="py-2 px-4 text-sm h-10" onClick={() => goLogin('applicant')}>{t.nav.login}</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-white dark:bg-slate-900 pt-24 px-6 md:hidden animate-fade-in">
          <div className="flex flex-col gap-4">
             <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-fit mb-4">
                {['en','uz','ru'].map(l => (
                  <button key={l} onClick={()=>setLang(l as any)}
                          className={`px-4 py-2 text-sm font-bold rounded ${lang===l ? 'bg-white shadow dark:bg-slate-600' : 'text-slate-500'}`}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            <Button variant="secondary" className="w-full justify-start" onClick={() => goLogin('staff')}>Partner Portal</Button>
            <Button className="w-full justify-start" onClick={() => goLogin('applicant')}>{t.nav.login}</Button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-slide-up">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight text-slate-900 dark:text-white">
            {t.hero.title} <br/><span className="text-brand-500">AI Powered.</span>
          </h1>
          <p className="text-xl text-slate-500 mb-8 max-w-lg leading-relaxed">{t.hero.sub}</p>
          <div className="flex flex-wrap gap-4">
            <Button onClick={() => goLogin('applicant')}>{t.hero.cta} <ArrowRight size={18}/></Button>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500 pl-2">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white dark:border-slate-900 overflow-hidden">
                    <img alt={`User ${i}`} src={`https://i.pravatar.cc/100?img=${i+10}`} />
                  </div>
                ))}
              </div>
              <span className="ml-2">{t.hero.trusted}</span>
            </div>
          </div>
        </div>

        {/* Eligibility Card */}
        <div className="glass-card p-8 rounded-3xl relative animate-slide-up" style={{animationDelay: '0.2s'}}>
          <div className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-xl flex gap-2 items-center animate-bounce border border-slate-100 dark:border-slate-700">
            <div className="bg-success-100 text-success-600 p-1 rounded"><Check size={16} /></div>
            <span className="font-bold text-sm">Visa Approved</span>
          </div>
          
          <h3 className="font-bold text-xl mb-6">Eligibility Check</h3>
          
          <Input 
            label="Age" 
            id="elig-age" 
            type="range" 
            min="18" 
            max="60" 
            value={age} 
            onChange={(e: any) => setAge(parseInt(e.target.value))} 
            className="accent-brand-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer w-full"
          />
          
          <div className="flex justify-between text-sm font-bold mb-8 text-slate-400">
            <span>18 y.o</span> 
            <span className="text-brand-600 bg-brand-50 px-2 py-1 rounded">{age} y.o</span> 
            <span>60 y.o</span>
          </div>
          
          <div className="bg-slate-900 text-white p-6 rounded-2xl flex justify-between items-center shadow-lg shadow-brand-900/20">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase mb-1">Probability</p>
              <p className="text-4xl font-extrabold text-brand-100">{score}%</p>
            </div>
            <div className="relative h-12 w-12">
               <div className="absolute inset-0 border-4 border-brand-500/30 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}