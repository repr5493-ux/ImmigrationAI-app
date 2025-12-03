import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useI18n } from "@/lib/i18n";
import { Plane, ArrowRight, Check, Menu, X, Play, Shield, Users, Globe, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LiveButton, AnimatedCard } from "@/components/ui/live-elements";
import heroBg from "@assets/generated_images/abstract_futuristic_data_flow_background_with_neon_blue_and_purple_gradients,_glassmorphism_texture.png";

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
    <div className="min-h-screen relative overflow-hidden font-sans text-slate-800 dark:text-slate-100 bg-slate-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} className="w-full h-full object-cover opacity-40 mix-blend-screen" alt="Background" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-slate-900/60 to-slate-900"></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-brand-500/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-float"></div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 px-6 py-4 transition-all duration-300 bg-white/5 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 font-extrabold text-2xl text-white tracking-tight"
          >
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/50">
              <Plane className="text-white transform -rotate-45" fill="currentColor" size={20} />
            </div>
            ImmigrationAI
          </motion.div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-4 items-center">
            <div className="bg-white/10 p-1 rounded-xl flex backdrop-blur-sm border border-white/5">
              {['en','uz','ru'].map(l => (
                <button key={l} onClick={()=>setLang(l as any)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all uppercase ${lang===l ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-300 hover:bg-white/10'}`}>
                  {l}
                </button>
              ))}
            </div>
            <LiveButton variant="ghost" className="text-white hover:bg-white/10" onClick={() => goLogin('staff')}>Partner</LiveButton>
            <LiveButton variant="primary" onClick={() => goLogin('applicant')} icon={ArrowRight}>{t.nav.login}</LiveButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-slate-900 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
               <div className="flex bg-slate-800 p-1 rounded-lg w-fit mb-4">
                  {['en','uz','ru'].map(l => (
                    <button key={l} onClick={()=>setLang(l as any)}
                            className={`px-4 py-2 text-sm font-bold rounded uppercase ${lang===l ? 'bg-brand-600 text-white' : 'text-slate-400'}`}>
                      {l}
                    </button>
                  ))}
                </div>
              <LiveButton variant="secondary" className="w-full justify-start" onClick={() => goLogin('staff')}>Partner Portal</LiveButton>
              <LiveButton className="w-full justify-start" onClick={() => goLogin('applicant')}>{t.nav.login}</LiveButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold mb-6 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            AI-Powered Visa Assistant V2.0
          </div>
          
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-xl">
            {t.hero.title} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400 animate-pulse-glow">
              AI Powered.
            </span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 max-w-lg leading-relaxed font-light">
            {t.hero.sub} We simplify the complex legal journey into a clear, guided path using advanced AI.
          </p>
          
          <div className="flex flex-wrap gap-4 items-center">
            <LiveButton size="lg" onClick={() => goLogin('applicant')} icon={Play}>
              {t.hero.cta}
            </LiveButton>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 overflow-hidden shadow-lg">
                    <img alt={`User ${i}`} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-white flex items-center gap-1">4.9/5 <Star size={12} className="fill-yellow-400 text-yellow-400"/></p>
                <p className="text-slate-400">{t.hero.trusted}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive Card */}
        <div className="relative perspective-1000">
          <motion.div 
            initial={{ rotateY: 10, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="glass-card p-8 rounded-[2rem] border-t border-white/20 shadow-2xl bg-gradient-to-br from-white/10 to-white/5 relative overflow-hidden"
          >
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-8 right-8 bg-green-500/20 backdrop-blur-md border border-green-500/30 text-green-300 px-4 py-2 rounded-xl shadow-lg flex gap-2 items-center"
            >
              <div className="bg-green-500 p-1 rounded-full"><Check size={12} className="text-slate-900" strokeWidth={4} /></div>
              <span className="font-bold text-sm">High Probability</span>
            </motion.div>
            
            <h3 className="font-bold text-2xl mb-8 text-white flex items-center gap-3">
              <Shield className="text-brand-400" /> Eligibility Check
            </h3>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between text-sm font-bold mb-4 text-slate-300">
                  <span>Applicant Age</span> 
                  <span className="text-brand-400 text-lg">{age} years</span>
                </div>
                <input 
                  type="range" 
                  min="18" max="60" 
                  value={age} 
                  onChange={(e: any) => setAge(parseInt(e.target.value))} 
                  className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500 hover:accent-brand-400 transition-all"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                  <span>18</span><span>60</span>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-white/5 flex items-center justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-500/5 animate-pulse"></div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase mb-1 tracking-widest">Approval Chance</p>
                  <div className="flex items-end gap-2">
                    <p className="text-5xl font-extrabold text-white tracking-tighter">{score}%</p>
                    <span className="text-green-400 font-bold mb-2 text-sm">Excellent</span>
                  </div>
                </div>
                <div className="relative h-16 w-16 flex items-center justify-center">
                   <svg className="w-full h-full transform -rotate-90">
                     <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-700" />
                     <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-brand-500" strokeDasharray={175} strokeDashoffset={175 - (175 * score) / 100} strokeLinecap="round" />
                   </svg>
                </div>
              </div>
              
              <LiveButton variant="secondary" className="w-full py-4" onClick={() => goLogin('applicant')}>
                Full Assessment <ArrowRight size={16} />
              </LiveButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-slate-900/50 backdrop-blur-sm relative z-10 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: "Global Access", desc: "Expert guidance for UK, Germany, and Poland visas." },
              { icon: Shield, title: "AI Verified", desc: "Smart eligibility checks reduce refusal risks by 90%." },
              { icon: Users, title: "Community", desc: "Join 10,000+ Uzbek citizens on the same journey." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group cursor-pointer"
              >
                <div className="w-14 h-14 bg-brand-500/10 rounded-2xl flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <f.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}