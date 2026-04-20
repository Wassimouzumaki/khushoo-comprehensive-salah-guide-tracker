import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useConvexAuth } from "convex/react";
import { Sparkles } from "lucide-react";
import { api } from "@convex/_generated/api";
import { DailyVerseCard } from "@/components/home/DailyVerseCard";
import { PrayerTrackerCard } from "@/components/home/PrayerTrackerCard";
import { StreakDisplay } from "@/components/progress/StreakDisplay";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/contexts/AppContext";
import { t } from "@/lib/i18n";
export function HomePage() {
  const navigate = useNavigate();
  const { language } = useAppContext();
  const { isAuthenticated } = useConvexAuth();
  const dailyVerse = useQuery(api.content.getDailyVerse);
  const book = useQuery(
    api.content.getBook,
    dailyVerse?.bookId ? { bookId: dailyVerse.bookId } : "skip",
  );
  const streak = useQuery(api.userProgress.getReadingStreak, isAuthenticated ? {} : "skip");
  const verseReference = dailyVerse
    ? `${book?.name ?? dailyVerse.bookId} ${dailyVerse.chapterNumber}:${dailyVerse.verseNumber}`
    : "";
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary leading-tight">
              السلام عليكم ورحمة الله
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              مرحباً بك في خشوع، مساحتك الهادئة لتعلم أحكام الصلاة والحفاظ عليها.
            </p>
          </div>
          <div className="flex gap-3">
            <Button className="btn-khushoo" onClick={() => navigate("/ai-chat")}>
              <Sparkles className="ms-2 h-5 w-5" />
              {t(language, "aiChat")}
            </Button>
          </div>
        </header>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <PrayerTrackerCard />
          </div>
          <div className="lg:col-span-8 space-y-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <StreakDisplay 
                currentStreak={streak?.currentStreak ?? 0} 
                bestStreak={streak?.bestStreak ?? 0} 
              />
              <div className="card-khushoo flex flex-col justify-center items-center text-center p-8 bg-emerald-900 text-white">
                <h3 className="text-xl font-bold mb-2">{t(language, "plans")}</h3>
                <p className="text-sm text-emerald-100 mb-6">تابع مسارات التعلم المنظمة</p>
                <Button variant="secondary" className="w-full rounded-2xl" onClick={() => navigate("/plans")}>
                  استكشاف المسارات
                </Button>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-display font-bold text-primary">{t(language, "wisdomOfDay")}</h2>
              </div>
              <DailyVerseCard
                verse={
                  dailyVerse
                    ? {
                        bookId: book?.name ?? dailyVerse.bookId,
                        chapterNumber: dailyVerse.chapterNumber,
                        verseNumber: dailyVerse.verseNumber,
                        verseText: dailyVerse.verseText,
                      }
                    : null
                }
                onReadContext={() =>
                  dailyVerse
                    ? navigate(`/read/${dailyVerse.bookId}/${dailyVerse.chapterNumber}`)
                    : navigate("/read")
                }
                onShare={async () => {
                  if (!dailyVerse) return;
                  const shareText = `[${verseReference}]\n"${dailyVerse.verseText}"`;
                  if (navigator.share) {
                    await navigator.share({ text: shareText });
                  } else {
                    await navigator.clipboard.writeText(shareText);
                  }
                }}
                onAskAi={() => {
                  if (!dailyVerse) return;
                  navigate("/ai-chat", { state: { seed: verseReference } });
                }}
                onReflection={() => {
                  if (!dailyVerse) return;
                  navigate("/reflection", { state: { verseReference, verseText: dailyVerse.verseText } });
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}