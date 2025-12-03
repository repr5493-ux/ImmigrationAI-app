import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "uz" | "ru";

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

const TRANSLATIONS: Record<Language, any> = {
  en: {
    nav: { login: "Sign In", start: "Get Started", portal: "Lawyer Portal" },
    hero: { title: "Move to Europe.", sub: "AI-Powered Immigration for Uzbekistan.", cta: "Check Eligibility", trusted: "Trusted by 10k+ people" },
    dash: { welcome: "Welcome,", roadmap: "Roadmap", docs: "AI Docs", lawyer: "Ask Lawyer", chat: "AI Chat", logout: "Log Out" },
    tools: { gen: "Generate", dl: "Download", typing: "AI Writing...", chatP: "Ask about visas..." },
    lawyer: { title: "Partner Portal", active: "Active Cases", rev: "Revenue", status: "Status" },
    auth: {
        loginTitle: "Welcome Back",
        loginSub: "Enter your email to sign in",
        emailLabel: "Email",
        staffLogin: "Login as Staff",
        clientLogin: "Login as Applicant"
    }
  },
  uz: {
    nav: { login: "Kirish", start: "Boshlash", portal: "Hamkor Kabineti" },
    hero: { title: "Yevropaga Yo'l.", sub: "O'zbekistonliklar uchun AI immigratsiya.", cta: "Tekshirish", trusted: "10k+ ishonchli mijozlar" },
    dash: { welcome: "Xush kelibsiz,", roadmap: "Reja", docs: "AI Hujjat", lawyer: "Yurist", chat: "AI Chat", logout: "Chiqish" },
    tools: { gen: "Yaratish", dl: "Yuklash", typing: "AI Yozmoqda...", chatP: "Viza haqida so'rang..." },
    lawyer: { title: "Hamkor Kabineti", active: "Faol Arizalar", rev: "Tushum", status: "Holat" },
    auth: {
        loginTitle: "Xush kelibsiz",
        loginSub: "Kirish uchun emailingizni kiriting",
        emailLabel: "Email",
        staffLogin: "Xodim sifatida kirish",
        clientLogin: "Mijoz sifatida kirish"
    }
  },
  ru: {
    nav: { login: "Войти", start: "Начать", portal: "Портал Партнера" },
    hero: { title: "Путь в Европу.", sub: "ИИ Иммиграция для Узбекистана.", cta: "Проверить", trusted: "Доверяют 10к+" },
    dash: { welcome: "Привет,", roadmap: "План", docs: "ИИ Доки", lawyer: "Юрист", chat: "ИИ Чат", logout: "Выйти" },
    tools: { gen: "Создать", dl: "Скачать", typing: "ИИ Пишет...", chatP: "Спросите о визе..." },
    lawyer: { title: "Кабинет Партнера", active: "Активные Дела", rev: "Выручка", status: "Статус" },
    auth: {
        loginTitle: "Добро пожаловать",
        loginSub: "Введите email для входа",
        emailLabel: "Email",
        staffLogin: "Вход для сотрудников",
        clientLogin: "Вход для клиентов"
    }
  }
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("iai_lang") as Language;
    if (saved && ["en", "uz", "ru"].includes(saved)) {
      setLangState(saved);
    }
  }, []);

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem("iai_lang", l);
  };

  const t = (path: string) => {
    const keys = path.split(".");
    let current = TRANSLATIONS[lang];
    for (const k of keys) {
      if (current[k] === undefined) return path;
      current = current[k];
    }
    return current;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
};