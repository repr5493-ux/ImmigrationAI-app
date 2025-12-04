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
    nav: { login: "Sign In", start: "Get Started", features: "Features", pricing: "Pricing", partner: "Partner" },
    hero: { title: "Move to Europe.", sub: "AI-Powered Immigration for Uzbekistan.", cta: "Check Eligibility", trusted: "Trusted by 10k+ people" },
    dash: { 
      welcome: "Welcome,", roadmap: "Roadmap", docs: "AI Docs", lawyer: "Ask Lawyer", chat: "AI Chat", 
      logout: "Log Out", upload: "Documents", translate: "Translation", research: "Research"
    },
    tools: { gen: "Generate", dl: "Download", typing: "AI Writing...", chatP: "Ask about visas...", clear: "Clear" },
    lawyer: { 
      title: "Partner Portal", 
      active: "Active Cases", 
      rev: "Revenue", 
      status: "Status", 
      pending: "Pending", 
      approved: "Approved",
      applications: "Applications",
      searchPlaceholder: "Search applicants, names, emails..."
    },
    pricing: {
      title: "Choose Your Plan",
      subtitle: "Start free, upgrade as you grow. All plans include our core AI-powered immigration assistance.",
      starter: "Starter",
      professional: "Professional",
      enterprise: "Enterprise",
      free: "Free",
      forever: "forever",
      perMonth: "per month",
      contactUs: "contact us",
      getStarted: "Get Started Free",
      startTrial: "Start Free Trial",
      contactSales: "Contact Sales",
      mostPopular: "Most Popular",
      faq: "Frequently Asked Questions",
      changePlans: "Can I change plans later?",
      changePlansA: "Yes! You can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately.",
      paymentMethods: "What payment methods do you accept?",
      paymentMethodsA: "We accept all major credit cards, PayPal, and bank transfers for enterprise plans.",
      freeTrial: "Is there a free trial?",
      freeTrialA: "Yes! Professional plan includes a 14-day free trial. No credit card required for Starter plan.",
      refunds: "Do you offer refunds?",
      refundsA: "We offer a 30-day money-back guarantee on all paid plans. Contact support for assistance."
    },
    features: {
      title: "Everything You Need to Succeed",
      subtitle: "Comprehensive AI-powered tools designed specifically for immigration professionals and applicants.",
      ready: "Ready to Get Started?",
      join: "Join thousands of users who trust ImmigrationAI for their immigration needs.",
      startTrial: "Start Free Trial"
    },
    research: {
      title: "Research Library",
      subtitle: "Access curated immigration law resources, case studies, and official documentation",
      search: "Search resources, regulations, case law...",
      allResources: "All Resources",
      visaRequirements: "Visa Requirements",
      caseLaw: "Case Law",
      regulations: "Regulations",
      guides: "Guides & FAQs",
      noResults: "No resources found",
      tryAdjusting: "Try adjusting your search or filters",
      source: "Source",
      download: "Download"
    },
    upload: {
      title: "Document Upload & Analysis",
      dropFiles: "Drop files here or click to upload",
      supports: "Supports PDF, DOC, DOCX, JPG, PNG (Max 10MB per file)",
      chooseFiles: "Choose Files",
      uploading: "Uploading...",
      uploaded: "Uploaded Documents",
      analyzed: "Analyzed",
      view: "View",
      delete: "Delete",
      uploadedSuccess: "Files Uploaded",
      uploadedDesc: "file(s) uploaded and analyzed successfully",
      deleted: "File Deleted",
      deletedDesc: "File removed successfully"
    },
    translate: {
      title: "AI Translation",
      from: "From",
      to: "To",
      textToTranslate: "Text to Translate",
      enterText: "Enter text to translate...",
      certified: "Request certified translation (+$25)",
      translate: "Translate",
      translating: "Translating...",
      result: "Translation Result",
      willAppear: "Translation will appear here...",
      swap: "Swap",
      download: "Download",
      complete: "Translation Complete",
      certifiedReady: "Certified translation ready for download",
      aiComplete: "AI translation completed",
      downloaded: "Downloaded",
      saved: "Translation saved successfully",
      error: "Error",
      enterTextError: "Please enter text to translate"
    },
    auth: {
      lawyerAccess: "Lawyer Access",
      applicantLogin: "Applicant Login",
      enterDetails: "Enter your details to access the portal.",
      email: "Email Address",
      password: "Password",
      minChars: "Min 6 characters",
      signIn: "Sign In",
      noAccount: "Don't have an account?",
      register: "Register",
      back: "Back"
    }
  },
  uz: {
    nav: { login: "Kirish", start: "Boshlash", features: "Xususiyatlar", pricing: "Narxlar", partner: "Hamkor" },
    hero: { title: "Yevropaga Yo'l.", sub: "O'zbekistonliklar uchun AI immigratsiya.", cta: "Tekshirish", trusted: "10k+ ishonchli mijozlar" },
    dash: { 
      welcome: "Xush kelibsiz,", roadmap: "Reja", docs: "AI Hujjat", lawyer: "Yurist", chat: "AI Chat", 
      logout: "Chiqish", upload: "Hujjatlar", translate: "Tarjima", research: "Tadqiqot"
    },
    tools: { gen: "Yaratish", dl: "Yuklash", typing: "AI Yozmoqda...", chatP: "Viza haqida so'rang...", clear: "Tozalash" },
    lawyer: { 
      title: "Hamkor Kabineti", 
      active: "Faol Arizalar", 
      rev: "Tushum", 
      status: "Holat", 
      pending: "Kutilmoqda", 
      approved: "Tasdiqlangan",
      applications: "Arizalar",
      searchPlaceholder: "Arizachilarni, ismlarni, emaillarni qidiring..."
    },
    pricing: {
      title: "Rejangizni Tanlang",
      subtitle: "Bepul boshlang, o'sib borayotganingizda yangilang. Barcha rejalar bizning asosiy AI bilan quvvatlanadigan immigratsiya yordamini o'z ichiga oladi.",
      starter: "Boshlang'ich",
      professional: "Professional",
      enterprise: "Korporativ",
      free: "Bepul",
      forever: "doimiy",
      perMonth: "oyiga",
      contactUs: "biz bilan bog'laning",
      getStarted: "Bepul Boshlash",
      startTrial: "Bepul Sinovni Boshlash",
      contactSales: "Sotuvga Murojaat",
      mostPopular: "Eng Mashhur",
      faq: "Tez-tez So'raladigan Savollar",
      changePlans: "Keyinroq rejalarni o'zgartirish mumkinmi?",
      changePlansA: "Ha! Siz istalgan vaqtda yangilashingiz, pastlashtirishingiz yoki bekor qilishingiz mumkin. O'zgarishlar darhol kuchga kiradi.",
      paymentMethods: "Qanday to'lov usullarini qabul qilasiz?",
      paymentMethodsA: "Biz barcha yirik kredit kartalarini, PayPal va korporativ rejalar uchun bank o'tkazmalarini qabul qilamiz.",
      freeTrial: "Bepul sinov bormi?",
      freeTrialA: "Ha! Professional reja 14 kunlik bepul sinovni o'z ichiga oladi. Boshlang'ich reja uchun kredit karta talab qilinmaydi.",
      refunds: "Pul qaytarish taklif qilasizmi?",
      refundsA: "Biz barcha pullik rejalar uchun 30 kunlik pul qaytarish kafolatini taklif qilamiz. Yordam uchun qo'llab-quvvatlashga murojaat qiling."
    },
    features: {
      title: "Muvaffaqiyatga Erishish Uchun Barcha Narsa",
      subtitle: "Immigratsiya mutaxassislari va arizachilar uchun maxsus yaratilgan keng qamrovli AI vositalari.",
      ready: "Boshlashga Tayyormisiz?",
      join: "O'z immigratsiya ehtiyojlari uchun ImmigrationAI ga ishonadigan minglab foydalanuvchilar qatoriga qo'shiling.",
      startTrial: "Bepul Sinovni Boshlash"
    },
    research: {
      title: "Tadqiqot Kutubxonasi",
      subtitle: "Tanlangan immigratsiya qonunlari resurslari, holatlar tadqiqotlari va rasmiy hujjatlarni kiriting",
      search: "Resurslar, qoidalar, holatlar qonunlarini qidiring...",
      allResources: "Barcha Resurslar",
      visaRequirements: "Viza Talablari",
      caseLaw: "Holatlar Qonuni",
      regulations: "Qoidalar",
      guides: "Qo'llanmalar va Tez-tez So'raladigan Savollar",
      noResults: "Hech qanday resurs topilmadi",
      tryAdjusting: "Qidiruv yoki filtrlarni sozlashni sinab ko'ring",
      source: "Manba",
      download: "Yuklab Olish"
    },
    upload: {
      title: "Hujjat Yuklash va Tahlil",
      dropFiles: "Fayllarni bu yerga tashlang yoki yuklash uchun bosing",
      supports: "PDF, DOC, DOCX, JPG, PNG ni qo'llab-quvvatlaydi (Har bir fayl uchun maksimal 10MB)",
      chooseFiles: "Fayllarni Tanlash",
      uploading: "Yuklanmoqda...",
      uploaded: "Yuklangan Hujjatlar",
      analyzed: "Tahlil Qilindi",
      view: "Ko'rish",
      delete: "O'chirish",
      uploadedSuccess: "Fayllar Yuklandi",
      uploadedDesc: "fayl(lar) muvaffaqiyatli yuklandi va tahlil qilindi",
      deleted: "Fayl O'chirildi",
      deletedDesc: "Fayl muvaffaqiyatli olib tashlandi"
    },
    translate: {
      title: "AI Tarjima",
      from: "Dan",
      to: "Ga",
      textToTranslate: "Tarjima Qilinadigan Matn",
      enterText: "Tarjima qilish uchun matn kiriting...",
      certified: "Sertifikatlangan tarjima so'rang (+$25)",
      translate: "Tarjima Qilish",
      translating: "Tarjima Qilinmoqda...",
      result: "Tarjima Natijasi",
      willAppear: "Tarjima bu yerda paydo bo'ladi...",
      swap: "Almashtirish",
      download: "Yuklab Olish",
      complete: "Tarjima Tugallandi",
      certifiedReady: "Sertifikatlangan tarjima yuklab olishga tayyor",
      aiComplete: "AI tarjimasi tugallandi",
      downloaded: "Yuklab Olindi",
      saved: "Tarjima muvaffaqiyatli saqlandi",
      error: "Xato",
      enterTextError: "Iltimos, tarjima qilish uchun matn kiriting"
    },
    auth: {
      lawyerAccess: "Yurist Kirishi",
      applicantLogin: "Arizachi Kirishi",
      enterDetails: "Portalga kirish uchun ma'lumotlaringizni kiriting.",
      email: "Email Manzili",
      password: "Parol",
      minChars: "Minimal 6 belgi",
      signIn: "Kirish",
      noAccount: "Hisobingiz yo'qmi?",
      register: "Ro'yxatdan O'tish",
      back: "Orqaga"
    }
  },
  ru: {
    nav: { login: "Войти", start: "Начать", features: "Возможности", pricing: "Цены", partner: "Партнер" },
    hero: { title: "Путь в Европу.", sub: "ИИ Иммиграция для Узбекистана.", cta: "Проверить", trusted: "Доверяют 10к+" },
    dash: { 
      welcome: "Привет,", roadmap: "План", docs: "ИИ Доки", lawyer: "Юрист", chat: "ИИ Чат", 
      logout: "Выйти", upload: "Документы", translate: "Перевод", research: "Исследования"
    },
    tools: { gen: "Создать", dl: "Скачать", typing: "ИИ Пишет...", chatP: "Спросите о визе...", clear: "Очистить" },
    lawyer: { 
      title: "Кабинет Партнера", 
      active: "Активные Дела", 
      rev: "Выручка", 
      status: "Статус", 
      pending: "В ожидании", 
      approved: "Одобрено",
      applications: "Заявки",
      searchPlaceholder: "Поиск заявителей, имен, email..."
    },
    pricing: {
      title: "Выберите Ваш План",
      subtitle: "Начните бесплатно, обновляйтесь по мере роста. Все планы включают нашу основную помощь в иммиграции на базе ИИ.",
      starter: "Стартовый",
      professional: "Профессиональный",
      enterprise: "Корпоративный",
      free: "Бесплатно",
      forever: "навсегда",
      perMonth: "в месяц",
      contactUs: "свяжитесь с нами",
      getStarted: "Начать Бесплатно",
      startTrial: "Начать Бесплатную Пробную Версию",
      contactSales: "Связаться с Отделом Продаж",
      mostPopular: "Самый Популярный",
      faq: "Часто Задаваемые Вопросы",
      changePlans: "Могу ли я изменить план позже?",
      changePlansA: "Да! Вы можете обновить, понизить или отменить свой план в любое время. Изменения вступают в силу немедленно.",
      paymentMethods: "Какие способы оплаты вы принимаете?",
      paymentMethodsA: "Мы принимаем все основные кредитные карты, PayPal и банковские переводы для корпоративных планов.",
      freeTrial: "Есть ли бесплатная пробная версия?",
      freeTrialA: "Да! Профессиональный план включает 14-дневную бесплатную пробную версию. Для стартового плана кредитная карта не требуется.",
      refunds: "Предлагаете ли вы возврат средств?",
      refundsA: "Мы предлагаем 30-дневную гарантию возврата денег на все платные планы. Обратитесь в службу поддержки за помощью."
    },
    features: {
      title: "Все, Что Нужно для Успеха",
      subtitle: "Комплексные инструменты на базе ИИ, разработанные специально для иммиграционных специалистов и заявителей.",
      ready: "Готовы Начать?",
      join: "Присоединяйтесь к тысячам пользователей, которые доверяют ImmigrationAI для своих иммиграционных потребностей.",
      startTrial: "Начать Бесплатную Пробную Версию"
    },
    research: {
      title: "Библиотека Исследований",
      subtitle: "Доступ к курируемым ресурсам иммиграционного права, тематическим исследованиям и официальной документации",
      search: "Поиск ресурсов, правил, судебной практики...",
      allResources: "Все Ресурсы",
      visaRequirements: "Требования к Визам",
      caseLaw: "Судебная Практика",
      regulations: "Правила",
      guides: "Руководства и Часто Задаваемые Вопросы",
      noResults: "Ресурсы не найдены",
      tryAdjusting: "Попробуйте изменить поиск или фильтры",
      source: "Источник",
      download: "Скачать"
    },
    upload: {
      title: "Загрузка и Анализ Документов",
      dropFiles: "Перетащите файлы сюда или нажмите для загрузки",
      supports: "Поддерживает PDF, DOC, DOCX, JPG, PNG (Макс. 10MB на файл)",
      chooseFiles: "Выбрать Файлы",
      uploading: "Загрузка...",
      uploaded: "Загруженные Документы",
      analyzed: "Проанализировано",
      view: "Просмотр",
      delete: "Удалить",
      uploadedSuccess: "Файлы Загружены",
      uploadedDesc: "файл(ов) успешно загружено и проанализировано",
      deleted: "Файл Удален",
      deletedDesc: "Файл успешно удален"
    },
    translate: {
      title: "ИИ Перевод",
      from: "С",
      to: "На",
      textToTranslate: "Текст для Перевода",
      enterText: "Введите текст для перевода...",
      certified: "Запросить сертифицированный перевод (+$25)",
      translate: "Перевести",
      translating: "Переводится...",
      result: "Результат Перевода",
      willAppear: "Перевод появится здесь...",
      swap: "Поменять",
      download: "Скачать",
      complete: "Перевод Завершен",
      certifiedReady: "Сертифицированный перевод готов к загрузке",
      aiComplete: "ИИ перевод завершен",
      downloaded: "Загружено",
      saved: "Перевод успешно сохранен",
      error: "Ошибка",
      enterTextError: "Пожалуйста, введите текст для перевода"
    },
    auth: {
      lawyerAccess: "Доступ Юриста",
      applicantLogin: "Вход Заявителя",
      enterDetails: "Введите свои данные для доступа к порталу.",
      email: "Адрес Электронной Почты",
      password: "Пароль",
      minChars: "Мин. 6 символов",
      signIn: "Войти",
      noAccount: "Нет аккаунта?",
      register: "Зарегистрироваться",
      back: "Назад"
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