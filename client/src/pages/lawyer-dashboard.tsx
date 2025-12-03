import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { db } from "@/lib/db";
import { 
  Users, 
  DollarSign, 
  Briefcase, 
  Search, 
  MoreHorizontal,
  LogOut
} from "lucide-react";

const Button = ({ children, onClick, variant='primary', className='', size='md', ...props }: any) => {
  const base = "rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer";
  const sizes: any = { sm: "px-3 py-1.5 text-xs", md: "px-6 py-3 text-sm" };
  const styles: any = {
    primary: "bg-brand-600 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-700",
    secondary: "bg-white text-slate-700 border hover:bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700",
    ghost: "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  };
  return (
    <button onClick={onClick} className={`${base} ${sizes[size]} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default function LawyerDashboard() {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    setLeads(db.getLeads());
  }, []);

  const updateStatus = (id: number, status: string) => {
    const updated = db.setStatus(id, status);
    setLeads(updated);
  };

  if (!user || user.role !== 'staff') return null;

  const revenue = leads.reduce((acc, l) => acc + (l.fee || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-2 font-bold text-xl text-brand-600">
          <div className="w-8 h-8 bg-brand-600 rounded-lg text-white flex items-center justify-center">L</div>
          Partner Portal
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold">{user.name}</p>
            <p className="text-xs text-slate-400">{user.email}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={logout}><LogOut size={16}/></Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8 animate-fade-in">
        <h1 className="text-3xl font-extrabold mb-8">{t.lawyer.title}</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <Briefcase size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-bold uppercase">{t.lawyer.active}</p>
              <p className="text-3xl font-extrabold">{leads.length}</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-bold uppercase">{t.lawyer.rev}</p>
              <p className="text-3xl font-extrabold">${revenue.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-brand-600 text-white p-6 rounded-2xl shadow-lg shadow-brand-500/30 flex items-center justify-between">
             <div>
               <p className="text-brand-100 text-sm font-bold uppercase">New Leads</p>
               <p className="text-3xl font-extrabold">{leads.filter(l => l.status === 'New').length}</p>
             </div>
             <Button variant="secondary" size="sm" className="text-xs">View All</Button>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-lg">Recent Applications</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input placeholder="Search applicants..." className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Visa Type</th>
                  <th className="px-6 py-4">Fee</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-400">#{lead.id}</td>
                    <td className="px-6 py-4 font-bold">
                      {lead.name}
                      <div className="text-xs text-slate-400 font-normal">{lead.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-xs font-bold">{lead.country}</span> {lead.visa}
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-600 dark:text-slate-300">${lead.fee}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold 
                        ${lead.status === 'Approved' ? 'bg-green-100 text-green-600' : 
                          lead.status === 'New' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {lead.status !== 'Approved' && (
                          <Button size="sm" variant="ghost" className="text-green-600 bg-green-50 hover:bg-green-100" onClick={() => updateStatus(lead.id, 'Approved')}>
                            Approve
                          </Button>
                        )}
                        <button className="p-2 text-slate-400 hover:text-slate-600"><MoreHorizontal size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}