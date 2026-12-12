import { createFileRoute } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers3,
  Menu,
  MoreHorizontal,
  Play,
  Search,
  Sparkles,
  Stethoscope,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PRAXIS | Medical & Dental Learning" },
      {
        name: "description",
        content: "A focused learning workspace for Indian medical and dental students.",
      },
      { property: "og:title", content: "PRAXIS | Medical & Dental Learning" },
      {
        property: "og:description",
        content: "Learn smarter, revise faster, and perform better with PRAXIS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navItems = [
  { label: "Dashboard", icon: Layers3 },
  { label: "My learning", icon: BookOpen },
  { label: "Question bank", icon: CircleHelp },
  { label: "Mock tests", icon: Target },
  { label: "Notes", icon: FileText },
  { label: "Study planner", icon: CalendarDays },
];

const questionOptions = [
  "Cricoid cartilage",
  "Thyroid cartilage",
  "Epiglottis",
  "Arytenoid cartilage",
];

function Index() {
  const [pathway, setPathway] = useState<"university" | "entrance">("university");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPlanDone, setIsPlanDone] = useState(false);

  const isCorrect = selectedAnswer === 1;
  const pathwayCopy =
    pathway === "university"
      ? {
          eyebrow: "University examination",
          title: "Build answers that earn marks.",
          detail: "TNMGRMU • First Professional • Anatomy",
          action: "Continue university prep",
          count: "148 verified question records",
        }
      : {
          eyebrow: "National PG entrance",
          title: "Strengthen high-yield concepts.",
          detail: "NEET PG • Anatomy • Fundamentals",
          action: "Start entrance practice",
          count: "52 original PRAXIS MCQs",
        };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Stethoscope className="size-5" />
            </div>
            <div className="leading-none">
              <p className="font-display text-lg font-bold tracking-[0.12em] text-primary">PRAXIS</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Soul of Medico
              </p>
            </div>
          </div>
          <div className="ml-auto hidden max-w-md flex-1 md:block">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                className="h-9 w-full rounded-md border border-input bg-secondary px-9 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Search topics, questions, notes"
                aria-label="Search learning content"
              />
            </label>
          </div>
          <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
            <Bell />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-status-alert ring-2 ring-background" />
          </Button>
          <button className="flex items-center gap-2 rounded-md px-1 py-1 text-left hover:bg-accent" type="button">
            <span className="grid size-8 place-items-center rounded-full bg-profile text-xs font-bold text-profile-foreground">AM</span>
            <span className="hidden text-sm font-medium lg:inline">Ananya M.</span>
            <ChevronDown className="hidden size-4 text-muted-foreground lg:block" />
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        <aside
          className={cn(
            "fixed inset-x-0 top-16 z-20 border-b border-border bg-background px-4 py-4 lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r lg:px-5 lg:py-7",
            isMenuOpen ? "block" : "hidden",
          )}
        >
          <nav className="space-y-1" aria-label="Main navigation">
            {navItems.map(({ label, icon: Icon }, index) => (
              <Button
                key={label}
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 px-3 font-medium",
                  index === 0 && "bg-nav-active text-nav-active-foreground hover:bg-nav-active",
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                <Icon className="size-[18px]" />
                {label}
              </Button>
            ))}
          </nav>
          <div className="mt-8 border-t border-border pt-6">
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Your course</p>
            <Button variant="ghost" className="mt-3 h-auto w-full justify-start px-3 py-2 text-left">
              <span className="grid size-8 shrink-0 place-items-center rounded-md bg-course text-course-foreground">
                <GraduationCap className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">MBBS</span>
                <span className="block truncate text-xs font-normal text-muted-foreground">First Professional</span>
              </span>
              <ChevronDown className="ml-auto size-4 text-muted-foreground" />
            </Button>
          </div>
          <div className="mt-7 hidden rounded-lg bg-sidebar-accent p-4 lg:block">
            <p className="text-sm font-semibold">Need academic help?</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Ask PRAXIS Assist about your study plan.</p>
            <Button variant="link" size="sm" className="mt-2 h-auto px-0 text-xs">
              Open Assist <ChevronRight />
            </Button>
          </div>
        </aside>

        <section className="min-w-0 flex-1 px-4 py-7 sm:px-6 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-teal">Saturday, 12 December</p>
                <h1 className="mt-1 font-display text-3xl font-bold tracking-normal sm:text-4xl">Good morning, Ananya.</h1>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">A calm, focused session can move your preparation forward.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">Weekly streak</p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-lg font-bold"><Trophy className="size-4 text-achievement" /> 5 days</p>
                </div>
              </div>
            </div>

            <section className="mt-8 grid gap-4 md:grid-cols-[1.25fr_0.75fr]" aria-label="Today's study progress">
              <div className="overflow-hidden rounded-lg border border-border bg-card">
                <div className="flex flex-col gap-6 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">Today’s focus</p>
                      <h2 className="mt-2 font-display text-2xl font-bold">Head & neck anatomy</h2>
                      <p className="mt-1 text-sm text-muted-foreground">Pharynx and larynx • 45 minutes planned</p>
                    </div>
                    <div className="grid size-12 shrink-0 place-items-center rounded-full border-4 border-progress-track text-sm font-bold text-progress">68%</div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-progress-track"><div className="h-full w-[68%] rounded-full bg-progress" /></div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">1 concept left</span>
                    <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">12 questions due</span>
                  </div>
                  <Button className="w-fit" onClick={() => setIsPlanDone(true)}>
                    {isPlanDone ? <Check /> : <Play />} {isPlanDone ? "Session completed" : "Resume session"}
                  </Button>
                </div>
              </div>
              <div className="rounded-lg bg-primary p-5 text-primary-foreground sm:p-6">
                <div className="flex items-center justify-between"><BrainCircuit className="size-6" /><span className="text-xs font-semibold uppercase tracking-[0.12em] opacity-75">PRAXIS Assist</span></div>
                <p className="mt-7 font-display text-xl font-bold">Plan your next revision.</p>
                <p className="mt-2 text-sm leading-6 text-primary-foreground/75">Your recall on laryngeal cartilage is due for a quick review.</p>
                <Button variant="secondary" size="sm" className="mt-5" onClick={() => setIsPlanDone(true)}><Sparkles /> Build my plan</Button>
              </div>
            </section>

            <section className="mt-10" aria-labelledby="pathways-heading">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Learning pathways</p>
                  <h2 id="pathways-heading" className="mt-1 font-display text-2xl font-bold">Study with the right outcome in mind.</h2>
                </div>
                <p className="max-w-sm text-sm leading-6 text-muted-foreground">University preparation and entrance practice stay distinct, so your progress always means something.</p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {(["university", "entrance"] as const).map((type) => {
                  const active = pathway === type;
                  const isUniversity = type === "university";
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPathway(type)}
                      className={cn("rounded-lg border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "border-primary bg-pathway-active" : "border-border bg-card hover:bg-accent")}
                    >
                      <div className="flex items-center justify-between gap-4"><span className={cn("grid size-10 place-items-center rounded-md", isUniversity ? "bg-course text-course-foreground" : "bg-entrance text-entrance-foreground")}><BookOpen className="size-5" /></span>{active && <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary">Current</span>}</div>
                      <h3 className="mt-5 font-display text-lg font-bold">{isUniversity ? "University examinations" : "National PG entrance"}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{isUniversity ? "PYQs, theory answers, diagrams, and oral viva practice." : "MCQs, clinical reasoning, and high-yield revision."}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="mt-10 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
              <div className="rounded-lg border border-border bg-card">
                <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">{pathwayCopy.eyebrow}</p><h2 className="mt-1 font-display text-xl font-bold">{pathwayCopy.title}</h2><p className="mt-1 text-sm text-muted-foreground">{pathwayCopy.detail}</p></div>
                  <span className="w-fit rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">{pathwayCopy.count}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between text-sm"><span className="font-semibold">Featured practice</span><Button variant="link" size="sm" className="h-auto px-0">View all <ChevronRight /></Button></div>
                  <p className="mt-5 font-display text-lg font-bold">Which cartilage forms the laryngeal prominence?</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Anatomy · Larynx · Original PRAXIS question · Faculty review pending</p>
                  <div className="mt-5 grid gap-2">
                    {questionOptions.map((option, index) => (
                      <Button key={option} variant="outline" className={cn("h-auto justify-start whitespace-normal px-4 py-3 text-left", selectedAnswer === index && (isCorrect ? "border-progress bg-pathway-active" : "border-destructive bg-destructive/10"))} onClick={() => setSelectedAnswer(index)}>
                        <span className="grid size-6 shrink-0 place-items-center rounded-full border border-current text-xs font-bold">{String.fromCharCode(65 + index)}</span>{option}
                      </Button>
                    ))}
                  </div>
                  {selectedAnswer !== null && <div className={cn("mt-4 flex gap-3 rounded-md border p-4 text-sm leading-6", isCorrect ? "border-progress/30 bg-pathway-active" : "border-destructive/30 bg-destructive/10")}><Check className="mt-1 size-4 shrink-0" /><p>{isCorrect ? "Correct. The thyroid cartilage creates the laryngeal prominence, commonly called Adam’s apple." : "Not quite. Review the laryngeal cartilages, then try another question."}</p></div>}
                  <Button className="mt-5" onClick={() => setSelectedAnswer(null)}>{selectedAnswer === null ? pathwayCopy.action : "Try another question"} <ChevronRight /></Button>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-lg border border-border bg-card p-5 sm:p-6">
                  <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">Your week</h2><MoreHorizontal className="size-5 text-muted-foreground" /></div>
                  <div className="mt-6 grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <div key={`${day}-${index}`} className="space-y-2"><span>{day}</span><span className={cn("mx-auto block size-7 rounded-full pt-1.5", index < 5 ? "bg-progress text-progress-foreground" : index === 5 ? "bg-primary text-primary-foreground" : "bg-secondary")}>{index + 8}</span></div>)}</div>
                  <div className="mt-6 border-t border-border pt-5"><div className="flex items-center justify-between"><div><p className="text-sm font-semibold">Next revision</p><p className="mt-1 text-xs text-muted-foreground">Brachial plexus · 18 cards</p></div><span className="flex items-center gap-1 text-xs font-medium text-muted-foreground"><Clock3 className="size-3.5" /> 18 min</span></div><Button variant="outline" size="sm" className="mt-4 w-full">Review now</Button></div>
                </div>
                <div className="overflow-hidden rounded-lg border border-border bg-card">
                  <div className="flex items-center justify-between border-b border-border px-5 py-4"><div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Anatomy lab</p><h2 className="mt-1 font-display text-lg font-bold">Dissection viewer</h2></div><FlaskConical className="size-5 text-teal" /></div>
                  <div className="anatomy-preview grid min-h-36 place-items-center px-6 text-center"><div><Layers3 className="mx-auto size-7 text-teal" /><p className="mt-3 text-sm font-semibold">Licensed anatomy integration</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Available once high-resolution clinical assets are licensed and approved.</p></div></div>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}