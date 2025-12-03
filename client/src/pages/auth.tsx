import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { ArrowLeft, Loader2 } from "lucide-react";

// Reusing components to match prototype style
const Button = ({ children, onClick, variant='primary', className='', disabled=false, type='button' }: any) => {
  const base = "px-6 py-3 rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer";
  const styles: any = {
    primary: "bg-brand-600 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-700",
    secondary: "bg-white text-slate-700 border hover:bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${styles[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      {children}
    </button>
  );
};

const Input = ({ label, id, error, hint, ...props }: any) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-xs font-bold uppercase text-slate-500 mb-1">{label}</label>
    <input id={id} {...props} className={`w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border focus:ring-2 outline-none transition ${error ? 'border-danger-600 focus:ring-danger-600' : 'border-slate-200 dark:border-slate-700 focus:ring-brand-500'}`} />
    {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    {error && <p className="text-xs text-danger-600 mt-1">{error}</p>}
  </div>
);

export default function AuthPage() {
  const [location, setLocation] = useLocation();
  const { login } = useAuth();
  
  // Get role from query param
  const searchParams = new URLSearchParams(window.location.search);
  const type = searchParams.get("role") === 'staff' ? 'staff' : 'applicant';

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const e: any = {};
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) e.email = "Please enter a valid email.";
    if (!password || password.length < 6) e.password = "Password must be at least 6 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      login(email, type);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-100">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl animate-slide-up border border-slate-100 dark:border-slate-700">
        <button onClick={() => setLocation('/')} className="mb-6 flex gap-2 text-slate-500 font-bold hover:text-brand-600 items-center transition-colors">
          <ArrowLeft size={18} /> Back
        </button>
        
        <h2 className="text-3xl font-extrabold mb-2 text-slate-900 dark:text-white">
          {type === 'staff' ? 'Lawyer Access' : 'Applicant Login'}
        </h2>
        <p className="text-slate-500 mb-8">Enter your details to access the portal.</p>
        
        <form onSubmit={submit} noValidate>
          <Input 
            label="Email Address" 
            id="auth-email" 
            type="email" 
            required 
            value={email} 
            onChange={(e: any) => setEmail(e.target.value)} 
            placeholder="name@email.com" 
            error={errors.email}
          />
          <Input 
            label="Password" 
            id="auth-pass" 
            type="password" 
            required 
            value={password} 
            onChange={(e: any) => setPassword(e.target.value)} 
            placeholder="••••••••" 
            error={errors.password} 
            hint="Min 6 characters"
          />
          <Button type="submit" className="w-full py-4 mt-4 h-14 text-lg shadow-brand-500/40" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : "Sign In"}
          </Button>
        </form>
        
        <div className="mt-6 text-center text-sm text-slate-400">
          <p>Don't have an account? <span className="text-brand-600 font-bold cursor-pointer hover:underline">Register</span></p>
        </div>
      </div>
    </div>
  );
}