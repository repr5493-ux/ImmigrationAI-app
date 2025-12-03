import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { db } from "@/lib/db";
import { 
  Users, DollarSign, Briefcase, Search, MoreHorizontal,
  LogOut, TrendingUp, CheckCircle, XCircle, Clock, Eye, X,
  Filter, Calendar, FileText
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { ThemeToggle } from "@/components/ui/theme-toggle";

// --- Components ---

const ActionButton = ({ children, onClick, variant='primary', className='', icon: Icon }: any) => {
  const styles: any = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/20",
    success: "bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/20",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20",
    ghost: "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
  };
  
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }} 
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-colors ${styles[variant]} ${className}`}
    >
      {Icon && <Icon size={14} />}
      {children}
    </motion.button>
  );
};

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 p-20 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity bg-${color}-500`}></div>
    <div className="relative z-10 flex items-center justify-between">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">{value}</h3>
        {trend && (
          <p className="text-xs font-bold text-green-500 flex items-center gap-1 mt-2">
            <TrendingUp size={12} /> {trend} vs last month
          </p>
        )}
      </div>
      <div className={`w-14 h-14 rounded-2xl bg-${color}-50 dark:bg-${color}-900/20 text-${color}-600 dark:text-${color}-400 flex items-center justify-center shadow-inner`}>
        <Icon size={28} />
      </div>
    </div>
  </motion.div>
);

export default function LawyerDashboard() {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const [leads, setLeads] = useState<any[]>([]);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState('All');

  // Mock Chart Data
  const revenueData = [
    { name: 'Jan', value: 4000 }, { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 }, { name: 'Apr', value: 8000 },
    { name: 'May', value: 6000 }, { name: 'Jun', value: 9500 },
  ];

  useEffect(() => {
    // Refresh data periodically to simulate live updates
    const refresh = () => setLeads(db.getLeads());
    refresh();
    const interval = setInterval(refresh, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = (id: number, newStatus: string) => {
    db.setStatus(id, newStatus);
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  if (!user || user.role !== 'staff') return null;

  const totalRevenue = leads.reduce((acc, l) => acc + (l.fee || 0), 0);
  const filteredLeads = filterStatus === 'All' ? leads : leads.filter(l => l.status === filterStatus);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-8 py-4 sticky top-0 z-40 flex justify-between items-center">
        <div className="flex items-center gap-3 font-extrabold text-xl text-brand-600 dark:text-brand-400">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-600 to-blue-400 rounded-xl text-white flex items-center justify-center shadow-lg shadow-brand-500/30">
             L
          </div>
          Partner Portal
        </div>
        <div className="flex items-center gap-6">
           <div className="hidden md:flex flex-col items-end">
             <span className="font-bold text-sm text-slate-900 dark:text-white">{user.name}</span>
             <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Senior Partner</span>
           </div>
           <ThemeToggle />
           <motion.button whileHover={{ scale: 1.1, rotate: 90 }} onClick={logout} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-red-500 transition-colors">
             <LogOut size={20} />
           </motion.button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8 space-y-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title={t.lawyer.active} value={leads.length} icon={Users} color="blue" trend="+12%" />
          <StatCard title={t.lawyer.rev} value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} color="green" trend="+8%" />
          <StatCard title="Pending" value={leads.filter(l => l.status === 'New').length} icon={Clock} color="orange" />
          <StatCard title="Approved" value={leads.filter(l => l.status === 'Approved').length} icon={CheckCircle} color="purple" trend="+5%" />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-80">
           <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
             <h3 className="font-bold mb-6 flex items-center gap-2 text-slate-900 dark:text-white"><TrendingUp size={18} className="text-green-500"/> Revenue Analytics</h3>
             <ResponsiveContainer width="100%" height="85%">
               <AreaChart data={revenueData}>
                 <defs>
                   <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.2} />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
                 <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', backgroundColor: '#fff'}} />
                 <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
               </AreaChart>
             </ResponsiveContainer>
           </motion.div>

           <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="bg-brand-600 dark:bg-brand-700 p-6 rounded-2xl shadow-xl shadow-brand-500/30 text-white relative overflow-hidden flex flex-col justify-center items-center text-center">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4">
                   <Briefcase size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-extrabold mb-2">Top Performer</h3>
                <p className="text-brand-100 mb-6">You are in the top 5% of partners this month.</p>
                <button className="bg-white text-brand-600 px-6 py-3 rounded-xl font-bold hover:bg-brand-50 transition-colors shadow-lg">
                  View Report
                </button>
              </div>
           </motion.div>
        </div>

        {/* Leads Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Applications</h3>
              <div className="flex gap-2">
                {['All', 'New', 'Approved'].map(status => (
                   <button 
                     key={status} 
                     onClick={() => setFilterStatus(status)}
                     className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${filterStatus === status ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                   >
                     {status}
                   </button>
                ))}
              </div>
            </div>
            <div className="relative w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input placeholder="Search applicants..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 transition-all text-slate-900 dark:text-white" />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 uppercase text-xs font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Applicant</th>
                  <th className="px-6 py-4">Visa Details</th>
                  <th className="px-6 py-4">Fee</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">
                          {lead.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{lead.name}</p>
                          <p className="text-xs text-slate-400">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{lead.visa}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span> {lead.country}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold font-mono text-slate-600 dark:text-slate-300">
                      ${lead.fee}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        lead.status === 'Approved' ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-600 dark:text-green-400' : 
                        lead.status === 'New' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400' : 
                        'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ActionButton variant="ghost" icon={Eye} onClick={() => setSelectedLead(lead)}>
                          View
                        </ActionButton>
                        {lead.status !== 'Approved' && (
                          <ActionButton variant="success" icon={CheckCircle} onClick={() => handleStatusChange(lead.id, 'Approved')}>
                            Approve
                          </ActionButton>
                        )}
                        {lead.status === 'New' && (
                          <ActionButton variant="danger" icon={XCircle} onClick={() => handleStatusChange(lead.id, 'Rejected')}>
                            Reject
                          </ActionButton>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Client Detail Modal */}
      <AnimatePresence>
        {selectedLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedLead(null)} />
             <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.9, opacity:0}} className="bg-white dark:bg-slate-900 p-8 rounded-3xl w-full max-w-lg relative z-10 shadow-2xl border border-white/10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Application Details</h3>
                  <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500"><X size={20}/></button>
                </div>
                
                <div className="space-y-6">
                   <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <div className="w-16 h-16 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center text-2xl font-bold">
                        {selectedLead.name[0]}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">{selectedLead.name}</h4>
                        <p className="text-slate-500 dark:text-slate-400">{selectedLead.email}</p>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                        <p className="text-xs font-bold text-slate-400 uppercase">Visa Type</p>
                        <p className="font-bold text-lg text-slate-900 dark:text-white">{selectedLead.visa}</p>
                      </div>
                      <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                        <p className="text-xs font-bold text-slate-400 uppercase">Destination</p>
                        <p className="font-bold text-lg text-slate-900 dark:text-white">{selectedLead.country}</p>
                      </div>
                      <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                        <p className="text-xs font-bold text-slate-400 uppercase">Submitted</p>
                        <p className="font-bold text-lg text-slate-900 dark:text-white">{selectedLead.date}</p>
                      </div>
                      <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                        <p className="text-xs font-bold text-slate-400 uppercase">Fee Paid</p>
                        <p className="font-bold text-lg text-green-600 dark:text-green-400">${selectedLead.fee}</p>
                      </div>
                   </div>
                   
                   <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                      <h5 className="font-bold text-sm mb-2 flex items-center gap-2 text-slate-700 dark:text-slate-300"><FileText size={16}/> AI Summary</h5>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        Applicant shows high eligibility score (85/100). Documents for Proof of Funds and English Proficiency are verified. Recommended for approval based on provided data.
                      </p>
                   </div>

                   <div className="flex gap-3 pt-4">
                      <ActionButton className="flex-1 py-3" variant="success" icon={CheckCircle} onClick={() => { handleStatusChange(selectedLead.id, 'Approved'); setSelectedLead(null); }}>
                        Approve Application
                      </ActionButton>
                      <ActionButton className="flex-1 py-3" variant="danger" icon={XCircle} onClick={() => { handleStatusChange(selectedLead.id, 'Rejected'); setSelectedLead(null); }}>
                        Reject
                      </ActionButton>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}