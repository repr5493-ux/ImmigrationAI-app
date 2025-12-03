import React from "react";
import { Navbar } from "./Navbar";
import { useLocation } from "wouter";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const isDashboard = location.startsWith("/dashboard") || location.startsWith("/lawyer");

  // If it's a dashboard, we might want a different layout wrapper, 
  // but for now we'll stick to a simple one.
  // The Navbar handles its own transparency on the home page.

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />
      <main className={`flex-1 ${isDashboard ? "pt-16" : ""}`}>
        {children}
      </main>
      
      {!isDashboard && (
        <footer className="py-12 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
          <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
            <div className="flex items-center justify-center gap-2 mb-4 font-heading font-bold text-foreground">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-xs">IA</div>
              ImmigrationAI
            </div>
            <p>© {new Date().getFullYear()} ImmigrationAI. Empowered mobility.</p>
          </div>
        </footer>
      )}
    </div>
  );
}