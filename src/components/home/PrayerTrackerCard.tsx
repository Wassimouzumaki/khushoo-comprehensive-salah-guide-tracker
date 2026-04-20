import { useQuery, useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAppContext } from "@/contexts/AppContext";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
const PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
export function PrayerTrackerCard() {
  const { language } = useAppContext();
  const today = new Date().toISOString().split("T")[0];
  const status = useQuery(api.prayers.getDailyStatus, { date: today });
  const toggle = useMutation(api.prayers.togglePrayer);
  const handleToggle = async (prayer: typeof PRAYERS[number], current: boolean) => {
    await toggle({ date: today, prayer, status: !current });
  };
  return (
    <Card className="card-khushoo overflow-hidden border-none bg-white/50 backdrop-blur-md dark:bg-emerald-950/20">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-display font-bold text-primary flex items-center justify-between">
          {t(language, "prayerTracker")}
          <span className="text-sm font-normal text-muted-foreground">{today}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {PRAYERS.map((prayer) => {
          const isDone = status?.[prayer] ?? false;
          return (
            <div
              key={prayer}
              className={cn(
                "flex items-center justify-between p-4 rounded-2xl transition-all duration-300",
                isDone 
                  ? "bg-primary/10 border border-primary/20" 
                  : "bg-background/40 border border-border/40 hover:bg-background/60"
              )}
              onClick={() => handleToggle(prayer, isDone)}
              role="button"
            >
              <span className={cn(
                "text-base font-semibold",
                isDone ? "text-primary" : "text-foreground"
              )}>
                {t(language, prayer)}
              </span>
              <Checkbox
                checked={isDone}
                onCheckedChange={() => handleToggle(prayer, isDone)}
                className="w-6 h-6 rounded-lg border-2 border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
              />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}