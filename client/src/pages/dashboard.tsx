import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Circle, FileText, Map, MessageSquare, Bot, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

type Message = {
  role: 'user' | 'ai';
  text: string;
};

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useI18n();
  const { toast } = useToast();
  const [progress, setProgress] = useState(35);
  
  // Chat State
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Hello! I am your immigration assistant. Ask me anything about the UK Skilled Worker visa or German Opportunity Card." }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Tools State
  const [generating, setGenerating] = useState<string | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (!user) return null;

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let response = "I can help with that. For the Skilled Worker visa, you need a confirmed job offer from a UK employer who's approved by the Home Office.";
      if (userMsg.toLowerCase().includes("germany")) {
        response = "For the German Opportunity Card (Chancenkarte), you need 6 points based on language skills, age, qualification, and professional experience.";
      } else if (userMsg.toLowerCase().includes("cost") || userMsg.toLowerCase().includes("fee")) {
        response = "The standard application fee ranges from £625 to £1,423 depending on your stay duration. You'll also need to pay the healthcare surcharge.";
      }

      setMessages(prev => [...prev, { role: 'ai', text: response }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleGenerate = (tool: string) => {
    setGenerating(tool);
    toast({
      title: "AI Processing",
      description: `Generating your ${tool}... This usually takes about 5-10 seconds.`,
    });

    setTimeout(() => {
      setGenerating(null);
      toast({
        title: "Success",
        description: `Your ${tool} has been generated and saved to your documents.`,
        className: "bg-green-50 border-green-200 text-green-800"
      });
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8 animate-in fade-in duration-500">
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">{t("dash.welcome")} {user.name}</h1>
          <p className="text-muted-foreground">Here is your immigration roadmap.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" onClick={() => {
             toast({ title: "Docs Updated", description: "Your document list has been refreshed from the server." });
           }}>
             Sync Data
           </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Roadmap Card */}
          <Card className="border-primary/20 shadow-md overflow-hidden bg-white dark:bg-slate-900">
            <div className="h-1.5 bg-primary w-full"></div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5 text-primary" />
                  {t("dash.roadmap")}
                </CardTitle>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">On Track</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Application Progress</span>
                  <span className="font-bold text-primary">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="space-y-4">
                {[
                  { title: "Eligibility Check", status: "done", date: "Oct 12" },
                  { title: "Document Collection", status: "current", date: "Due: Nov 01" },
                  { title: "Translation & Verification", status: "pending", date: "Est: Nov 15" },
                  { title: "Visa Application", status: "pending", date: "Est: Dec 01" }
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all">
                    {step.status === 'done' ? (
                      <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                    ) : step.status === 'current' ? (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                         <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className={`font-medium ${step.status === 'pending' ? 'text-muted-foreground' : ''}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{step.date}</p>
                    </div>
                    {step.status === 'current' && (
                      <Button size="sm">Continue</Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Tools Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-500" />
                {t("dash.docs")} & Tools
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div 
                  className="p-5 border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer group relative overflow-hidden"
                  onClick={() => handleGenerate('CV')}
                >
                  <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Badge variant="secondary" className="text-xs">AI Powered</Badge>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                    {generating === 'CV' ? <Loader2 className="w-6 h-6 animate-spin" /> : <FileText className="w-6 h-6" />}
                  </div>
                  <h4 className="font-bold mb-1 text-lg">CV Builder</h4>
                  <p className="text-sm text-muted-foreground mb-4">Auto-format your experience for UK/EU standards.</p>
                  <span className="text-sm font-bold text-primary flex items-center group-hover:translate-x-1 transition-transform">
                    {t("tools.gen")} <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
                
                <div 
                  className="p-5 border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer group relative overflow-hidden"
                  onClick={() => handleGenerate('Motivation Letter')}
                >
                  <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <Badge variant="secondary" className="text-xs">AI Powered</Badge>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-600 mb-4">
                    {generating === 'Motivation Letter' ? <Loader2 className="w-6 h-6 animate-spin" /> : <MessageSquare className="w-6 h-6" />}
                  </div>
                  <h4 className="font-bold mb-1 text-lg">Motivation Letter</h4>
                  <p className="text-sm text-muted-foreground mb-4">Draft a compelling personal statement in seconds.</p>
                  <span className="text-sm font-bold text-primary flex items-center group-hover:translate-x-1 transition-transform">
                    {t("tools.gen")} <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
            <CardHeader>
              <CardTitle className="text-white relative z-10">Need Expert Help?</CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                Get your documents reviewed by a verified immigration lawyer to ensure 100% compliance.
              </p>
              <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold">
                {t("dash.lawyer")}
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col h-[500px]">
            <CardHeader className="border-b pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Bot className="w-4 h-4 text-primary" />
                {t("dash.chat")}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div 
                        className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                          m.role === 'user' 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-slate-100 dark:bg-slate-800 rounded-tl-none text-foreground'
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                     <div className="flex justify-start">
                      <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
              <div className="p-3 border-t bg-slate-50 dark:bg-slate-900/50">
                <div className="flex gap-2">
                  <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    className="flex-1 bg-background border rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder={t("tools.chatP")}
                  />
                  <Button size="icon" className="rounded-full shrink-0" onClick={handleSend} disabled={!input.trim() || isTyping}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}