import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "uz" | "ru";

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: any; // Using any to match the structure flexibility of the prototype
}

const I18nContext = createContext<I18nContextType | null>(null);

const TRANSLATIONS = {
  en: {
    nav: { login: "Sign In", start: "Get Started" },
    hero: { title: "Move to Europe.", sub: "AI-Powered Immigration for Uzbekistan.", cta: "Check Eligibility", trusted: "Trusted by 10k+ people" },
    dash: { welcome: "Welcome,", roadmap: "Roadmap", docs: "AI Docs", lawyer: "Ask Lawyer", chat: "AI Chat", logout: "Log Out" },
    tools: { gen: "Generate", dl: "Download", typing: "AI Writing...", chatP: "Ask about visas..." },
    lawyer: { title: "Partner Portal", active: "Active Cases", rev: "Revenue", status: "Status" }
  },
  uz: {
    nav: { login: "Kirish", start: "Boshlash" },
    hero: { title: "Yevropaga Yo'l.", sub: "O'zbekistonliklar uchun AI immigratsiya.", cta: "Tekshirish", trusted: "10k+ ishonchli mijozlar" },
    dash: { welcome: "Xush kelibsiz,", roadmap: "Reja", docs: "AI Hujjat", lawyer: "Yurist", chat: "AI Chat", logout: "Chiqish" },
    tools: { gen: "Yaratish", dl: "Yuklash", typing: "AI Yozmoqda...", chatP: "Viza haqida so'rang..." },
    lawyer: { title: "Hamkor Kabineti", active: "Faol Arizalar", rev: "Tushum", status: "Holat" }
  },
  ru: {
    nav: { login: "Войти", start: "Начать" },
    hero: { title: "Путь в Европу.", sub: "ИИ Иммиграция для Узбекистана.", cta: "Проверить", trusted: "Доверяют 10к+" },
    dash: { welcome: "Привет,", roadmap: "План", docs: "ИИ Доки", lawyer: "Юрист", chat: "ИИ Чат", logout: "Выйти" },
    tools: { gen: "Создать", dl: "Скачать", typing: "ИИ Пишет...", chatP: "Спросите о визе..." },
    lawyer: { title: "Кабинет Партнера", active: "Активные Дела", rev: "Выручка", status: "Статус" }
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

  const t = TRANSLATIONS[lang];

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