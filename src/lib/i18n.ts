export type Language = string;
export const translations: Record<string, Record<string, string>> = {
  ar: {
    home: "الرئيسية",
    read: "الموسوعة",
    search: "البحث",
    favorites: "المحفوظات",
    plans: "المسارات",
    settings: "الإعدادات",
    highlight: "تمحيص",
    bookmark: "إشارة",
    share: "مشاركة",
    note: "ملاحظة",
    explain: "شرح",
    aiChat: "المرشد الذكي",
    aiReflection: "تأمل",
    askQuestion: "اسأل عن أحكام الصلاة...",
    theme: "المظهر",
    fontSize: "حجم الخط",
    language: "اللغة",
    currentStreak: "الالتزام الحالي",
    bestStreak: "أفضل التزام",
    days: "أيام",
    startPlan: "ابدأ المسار",
    continuePlan: "متابعة",
    dayOf: "اليوم {current} من {total}",
    takeQuiz: "اختبار",
    score: "النتيجة",
    correct: "صحيح!",
    incorrect: "غير صحيح",
    weeklySummary: "ملخص الأسبوع",
    prayerTracker: "متابع الصلوات",
    fajr: "الفجر",
    dhuhr: "الظهر",
    asr: "العصر",
    maghrib: "المغرب",
    isha: "العشاء",
    wisdomOfDay: "حكمة اليوم",
    onboardingSkip: "تخطي",
    onboardingNext: "التالي",
    onboardingGetStarted: "ابدأ الآن",
    onboardingSlide1Title: "تعلم أحكام الصلاة",
    onboardingSlide1Desc: "اكتشف أركان، سنن، ومبطلات الصلاة من خلال موسوعة شاملة ومنظمة.",
    onboardingSlide2Title: "المرشد الذكي",
    onboardingSlide2Desc: "احصل على إجابات فورية وتأملات روحانية تساعدك على الخشوع.",
    onboardingSlide3Title: "تابع صلواتك",
    onboardingSlide3Desc: "حافظ على صلواتك الخمس وابنِ عادات روحانية مستدامة.",
  },
  en: {
    home: "Home",
    read: "Encyclopedia",
    search: "Search",
    favorites: "Favorites",
    plans: "Learning Paths",
    settings: "Settings",
    highlight: "Highlight",
    bookmark: "Bookmark",
    share: "Share",
    note: "Add Note",
    explain: "Explain",
    aiChat: "AI Coach",
    aiReflection: "Reflection",
    askQuestion: "Ask a question...",
    theme: "Theme",
    fontSize: "Font Size",
    language: "Language",
    currentStreak: "Current Streak",
    bestStreak: "Best Streak",
    days: "days",
    startPlan: "Start Path",
    continuePlan: "Continue",
    dayOf: "Day {current} of {total}",
    takeQuiz: "Take Quiz",
    score: "Score",
    correct: "Correct!",
    incorrect: "Incorrect",
    weeklySummary: "Weekly Summary",
    prayerTracker: "Prayer Tracker",
    fajr: "Fajr",
    dhuhr: "Dhuhr",
    asr: "Asr",
    maghrib: "Maghrib",
    isha: "Isha",
    wisdomOfDay: "Wisdom of the Day",
  },
};
export function detectLanguage(): string {
  return "ar"; // Hardcoded Arabic as default for Khushoo
}
export function t(lang: string, key: string, params?: Record<string, string | number>): string {
  let text = translations[lang]?.[key] ?? translations.ar?.[key] ?? key;
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(`{${k}}`, String(v));
    });
  }
  return text;
}
export function addLanguage(code: string, strings: Record<string, string>) {
  translations[code] = strings;
}