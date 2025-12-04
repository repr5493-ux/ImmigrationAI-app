import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { Search, Book, FileText, Globe, Calendar, Filter, Download, ExternalLink, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { LiveButton, AnimatedCard } from "@/components/ui/live-elements";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Plane } from "lucide-react";

export default function Research() {
  const { user } = useAuth();
  const [_, setLocation] = useLocation();
  const { t, lang, setLang } = useI18n();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: t.research.allResources, count: 150 },
    { id: "visa", name: t.research.visaRequirements, count: 45 },
    { id: "cases", name: t.research.caseLaw, count: 60 },
    { id: "regulations", name: t.research.regulations, count: 30 },
    { id: "guides", name: t.research.guides, count: 15 }
  ];

  const resources = [
    {
      id: 1,
      title: "UK Skilled Worker Visa Requirements 2025",
      category: "visa",
      type: "Guide",
      description: "Comprehensive guide covering all requirements, points system, and application process for UK Skilled Worker visas.",
      date: "2025-01-15",
      source: "UK Home Office",
      tags: ["UK", "Skilled Worker", "Requirements"]
    },
    {
      id: 2,
      title: "Germany Opportunity Card (Chancenkarte) - Complete Guide",
      category: "visa",
      type: "Guide",
      description: "Detailed information about the new Opportunity Card program, eligibility criteria, and application steps.",
      date: "2025-01-10",
      source: "German Federal Office",
      tags: ["Germany", "Opportunity Card", "Work Visa"]
    },
    {
      id: 3,
      title: "Recent Changes to UK Immigration Rules",
      category: "regulations",
      type: "Regulation",
      description: "Latest updates to UK immigration rules effective January 2025, including salary thresholds and occupation lists.",
      date: "2025-01-05",
      source: "UK Home Office",
      tags: ["UK", "Regulations", "2025"]
    },
    {
      id: 4,
      title: "Case Study: Successful Skilled Worker Visa Application",
      category: "cases",
      type: "Case Study",
      description: "Analysis of a successful application including document checklist, timeline, and key success factors.",
      date: "2024-12-20",
      source: "ImmigrationAI Database",
      tags: ["Case Study", "Success", "UK"]
    },
    {
      id: 5,
      title: "English Language Requirements for UK Visas",
      category: "guides",
      type: "FAQ",
      description: "Complete guide to English language requirements, accepted tests, and exemptions for various UK visa categories.",
      date: "2024-12-15",
      source: "UKVI",
      tags: ["English", "Language", "Requirements"]
    },
    {
      id: 6,
      title: "EU Blue Card Requirements and Process",
      category: "visa",
      type: "Guide",
      description: "Everything you need to know about the EU Blue Card for highly qualified workers, including eligibility and benefits.",
      date: "2024-12-10",
      source: "EU Commission",
      tags: ["EU", "Blue Card", "Work Visa"]
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = !searchQuery || 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    if (!user) {
      setLocation("/auth");
    }
  }, [user, setLocation]);
  
  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Navigation */}
      <nav className="fixed w-full z-50 px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            className="flex items-center gap-3 font-extrabold text-2xl tracking-tight cursor-pointer"
            onClick={() => setLocation('/dashboard')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-brand-600 to-brand-400 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 text-white">
              <Plane className="transform -rotate-45" size={20} strokeWidth={2.5} />
            </div>
            <span className="text-slate-900 dark:text-white">Immigration<span className="text-brand-600 dark:text-brand-400">AI</span></span>
          </motion.div>
          <div className="flex items-center gap-4">
            <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex border border-slate-200 dark:border-slate-700">
              {['en','uz','ru'].map(l => (
                <button key={l} onClick={()=>setLang(l as any)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all uppercase ${lang===l ? 'bg-white dark:bg-slate-700 shadow-sm text-brand-600 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
                  {l}
                </button>
              ))}
            </div>
            <ThemeToggle />
            <LiveButton variant="ghost" onClick={() => setLocation('/dashboard')} icon={ArrowLeft}>
              {t.dash.roadmap}
            </LiveButton>
          </div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold mb-4 text-slate-900 dark:text-white">{t.research.title}</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {t.research.subtitle}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.research.search}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-brand-500'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredResources.map((resource, index) => (
            <AnimatedCard key={resource.id} delay={index * 0.1} className="hover:shadow-xl transition-all cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                    {resource.type === "Guide" ? <Book className="text-brand-600 dark:text-brand-400" size={24} /> :
                     resource.type === "Case Study" ? <FileText className="text-brand-600 dark:text-brand-400" size={24} /> :
                     <Globe className="text-brand-600 dark:text-brand-400" size={24} />}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase">{resource.type}</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
                      <Calendar size={12} />
                      {new Date(resource.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <ExternalLink className="text-slate-400 group-hover:text-brand-500 transition-colors" size={18} />
              </div>

              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {resource.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                {resource.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {resource.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>
                <LiveButton variant="ghost" size="sm" icon={Download} onClick={() => {
                  toast({ 
                    title: t.research.download, 
                    description: `Downloading ${resource.title}...`,
                    className: "bg-green-50 text-green-900 border-green-200"
                  });
                }}>
                  {t.research.download}
                </LiveButton>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                {t.research.source}: {resource.source}
              </p>
            </AnimatedCard>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-16 h-16 mx-auto mb-4 text-slate-400" />
            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{t.research.noResults}</h3>
            <p className="text-slate-500 dark:text-slate-400">{t.research.tryAdjusting}</p>
          </div>
        )}
      </div>
    </div>
  );
}

