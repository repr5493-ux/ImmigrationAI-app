import { useState, useEffect } from "react";

// Mock DB logic ported from the prototype
const nowISO = () => new Date().toISOString();

export interface Lead {
  id: number;
  name: string;
  email: string;
  country: string;
  visa: string;
  status: string;
  fee: number;
  date: string;
  createdAt: string;
}

export interface User {
  name: string;
  role: "staff" | "applicant";
  email: string;
}

const INITIAL_LEADS: Lead[] = [
  { id: 1, name: "Sardor K.", email: "sardor@gmail.com", country: "UK", visa: "Skilled Worker", status: "New", fee: 1500, date: new Date().toLocaleDateString(), createdAt: nowISO() },
  { id: 2, name: "Malika A.", email: "malika@mail.ru", country: "Germany", visa: "Opportunity Card", status: "Approved", fee: 850, date: new Date(Date.now()-86400000).toLocaleDateString(), createdAt: nowISO() }
];

export const db = {
  getLeads: (): Lead[] => {
    const stored = localStorage.getItem("iai_leads");
    if (!stored) {
      localStorage.setItem("iai_leads", JSON.stringify(INITIAL_LEADS));
      return INITIAL_LEADS;
    }
    return JSON.parse(stored);
  },
  
  addLead: (lead: Partial<Lead>) => {
    const leads = db.getLeads();
    const newLead: Lead = {
      id: Date.now(),
      name: lead.name || "Unknown",
      email: lead.email || "",
      country: lead.country || "UK",
      visa: lead.visa || "General",
      status: "New",
      fee: typeof lead.fee === 'number' ? lead.fee : 0,
      date: new Date().toLocaleDateString(),
      createdAt: nowISO()
    };
    localStorage.setItem("iai_leads", JSON.stringify([newLead, ...leads]));
    return newLead;
  },

  updateLeadStatus: (id: number, status: string) => {
    const leads = db.getLeads().map(l => l.id === id ? { ...l, status } : l);
    localStorage.setItem("iai_leads", JSON.stringify(leads));
    return leads;
  },

  login: (email: string, type: "staff" | "applicant"): User => {
    const name = email.split('@')[0];
    const user = type === 'staff' 
      ? { name: "Partner Lawyer", role: "staff", email } 
      : { name: name.charAt(0).toUpperCase() + name.slice(1), role: "applicant", email };
    
    localStorage.setItem("iai_user", JSON.stringify(user));
    return user as User;
  },

  getUser: (): User | null => {
    const u = localStorage.getItem("iai_user");
    return u ? JSON.parse(u) : null;
  },

  logout: () => {
    localStorage.removeItem("iai_user");
  }
};