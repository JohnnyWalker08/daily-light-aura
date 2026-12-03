import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VerseOfTheDay } from "@/components/VerseOfTheDay";
import { QuickActions } from "@/components/QuickActions";
import { ReadingProgressCard } from "@/components/ReadingProgress";
import { TodaysReadingCard } from "@/components/ReadingPlans";
import { DailyDevotional } from "@/components/DailyDevotional";
import { DailyReflectionWidget } from "@/components/DailyReflectionWidget";
import { DidYouKnow } from "@/components/DidYouKnow";
import { DailyRecap } from "@/components/DailyRecap";
import { getActivePlans } from "@/lib/plansStorage";
import { getLastRead } from "@/lib/progressStorage";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const Index = () => {
  const [hasActivePlans, setHasActivePlans] = useState(false);
  const [lastRead, setLastRead] = useState<{ book: string; chapter: number; date: string } | null>(null);

  useEffect(() => {
    setHasActivePlans(getActivePlans().length > 0);
    setLastRead(getLastRead());
  }, []);

  const continuePath = lastRead
    ? `/bible?book=${encodeURIComponent(lastRead.book)}&chapter=${lastRead.chapter}`
    : "/bible";
  const todayLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="min-h-screen pb-28 pt-24 md:pb-10 md:pt-28">
      <div className="container mx-auto max-w-6xl px-4">
        <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-accent">{todayLabel}</p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
              {getGreeting()}
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Make a little room for the Word today.
            </p>
          </div>
          <Link to={continuePath} className="shrink-0">
            <Button variant="outline" className="w-full gap-2 md:w-auto">
              <BookOpen className="h-4 w-4" />
              {lastRead ? `Continue ${lastRead.book} ${lastRead.chapter}` : "Begin reading"}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </header>

        <section className="mb-8" aria-label="Verse of the day">
          <VerseOfTheDay />
        </section>

        <div className="mb-8">
          <DailyRecap />
        </div>

        <section className="mb-8" aria-labelledby="daily-practice-title">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Daily practice</p>
            <h2 id="daily-practice-title" className="mt-1 font-serif text-2xl font-semibold text-foreground">
              Pause with the Word
            </h2>
          </div>
          <div className="grid items-stretch gap-4 lg:grid-cols-2">
            <DailyDevotional />
            <div id="daily-reflection">
              <DailyReflectionWidget />
            </div>
          </div>
        </section>

        <div className="mb-8 grid gap-5 md:grid-cols-2">
          <ReadingProgressCard />
          {hasActivePlans && <TodaysReadingCard />}
        </div>

        <section className="mb-8" aria-labelledby="journey-title">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Your next step</p>
            <h2 id="journey-title" className="mt-1 font-serif text-2xl font-semibold text-foreground">
              Continue your journey
            </h2>
          </div>
          <QuickActions />
        </section>

        <DidYouKnow />
      </div>
    </div>
  );
};

export default Index;