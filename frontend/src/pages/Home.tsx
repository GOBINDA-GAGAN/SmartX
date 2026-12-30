
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Code2,
  FileText,
  Flame,
  GraduationCap,
  ListTodo,
  NotebookPen,
  Play,
  Plus,
  Target,
  Trophy,
  Brain,
  ChevronRight,
  Coffee,
  BookMarked,
} from "lucide-react";

type StudyTask = {
  id: number;
  title: string;
  category: string;
  chapter: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  progress: number;
  completed: boolean;
  path: string;
};

const initialTasks: StudyTask[] = [
  {
    id: 1,
    title: "Consistent Hashing & Ring Partitions",
    category: "System Design",
    chapter: "Chapter 04",
    difficulty: "Intermediate",
    duration: "18 min",
    progress: 65,
    completed: false,
    path: "/roadmaps/system-design",
  },
  {
    id: 2,
    title: "Streaming SSR & Suspense Boundaries",
    category: "React & Next.js",
    chapter: "Chapter 08",
    difficulty: "Advanced",
    duration: "24 min",
    progress: 28,
    completed: false,
    path: "/roadmaps/fullstack/react-next",
  },
  {
    id: 3,
    title: "Sliding Window & Two Pointers",
    category: "Java & DSA",
    chapter: "Chapter 03",
    difficulty: "Beginner",
    duration: "12 min",
    progress: 100,
    completed: true,
    path: "/roadmaps/java-dsa",
  },
];

const readingItems = [
  {
    id: 1,
    title: "Designing Data-Intensive Applications",
    subtitle: "Last read: Ch. 5 Replication · 74% read",
    icon: BookOpen,
    path: "/reading-library",
  },
  {
    id: 2,
    title: "TypeScript Type-Level Programming",
    subtitle: "Last read: Conditional Types · 45% read",
    icon: Code2,
    path: "/reading-library",
  },
  {
    id: 3,
    title: "PostgreSQL Indexing Deep Dive",
    subtitle: "Last read: B-Trees vs GIN · 88% read",
    icon: FileText,
    path: "/reading-library",
  },
];

const roadmaps = [
  {
    title: "Full Stack Development",
    progress: 68,
    color: "bg-primary",
  },
  {
    title: "System Design",
    progress: 62,
    color: "bg-primary",
  },
];

const quickAccess = [
  {
    title: "Start Roadmap",
    subtitle: "Pick a new track",
    icon: GraduationCap,
    path: "/my-learning",
  },
  {
    title: "Create Notes",
    subtitle: "Blank study page",
    icon: NotebookPen,
    path: "/my-notes",
  },
  {
    title: "Reading Library",
    subtitle: "Docs, PDFs & guides",
    icon: BookOpen,
    path: "/reading-library",
  },
  {
    title: "Practice DSA",
    subtitle: "Daily problem set",
    icon: Code2,
    path: "/roadmaps/java-dsa",
  },
  {
    title: "Review Topics",
    subtitle: "42 completed",
    icon: CheckCircle2,
    path: "/revision-notes",
  },
];

function ProgressBar({
  progress,
  color = "bg-primary",
}: {
  progress: number;
  color?: string;
}) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
      <div
        className={`h-full rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <h2 className="font-serif text-lg font-semibold tracking-tight text-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-secondary">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);

  const completedTasks = tasks.filter((task) => task.completed).length;

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const date = new Date();

  const greeting =
    date.getHours() < 12
      ? "Good morning"
      : date.getHours() < 17
        ? "Good afternoon"
        : "Good evening";

  return (
    <main className="min-h-screen w-full bg-background p-4 text-primary sm:p-5 lg:p-6">
      <div className="w-full space-y-6">

        {/* Welcome Banner */}
        <section className="flex min-h-[185px] flex-col justify-between gap-5 rounded-2xl border border-outline-variant bg-surface-bright p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-2.5 py-1 text-[10px] font-medium text-secondary">
                <Flame size={12} />
                14-day streak
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-2.5 py-1 text-[10px] font-medium text-secondary">
                <Target size={12} />
                Goal: 45 min reading + 2 DSA problems
              </span>
            </div>

            <h1 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              {greeting}, Alok — ready to study?
            </h1>

            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-secondary sm:text-sm">
              Small, steady chapters compound faster than weekend marathons.
              You are two chapters away from finishing Distributed Systems Foundations.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to="/my-learning"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-medium text-surface-bright transition hover:opacity-90"
              >
                <Play size={13} fill="currentColor" />
                Continue Learning
              </Link>

              <Link
                to="/daily-planner"
                className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-bright px-4 py-2.5 text-xs font-medium transition hover:bg-surface-container"
              >
                View Today's Plan
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Focus Companion */}
          <div className="flex shrink-0 flex-row items-center gap-3 sm:flex-col sm:gap-1">
            <div className="grid size-20 place-items-center rounded-2xl border border-outline-variant bg-surface-container sm:size-24">
              <Coffee size={36} strokeWidth={1.2} className="text-secondary" />
            </div>
            <p className="text-[10px] text-secondary">Focus Companion</p>
          </div>
        </section>

        {/* Today's Learning */}
        <section>
          <SectionHeading
            title="Today's Learning"
            subtitle="Three curated blocks queued for today's session."
            action={
              <span className="text-[10px] font-medium text-secondary">
                {completedTasks} of {tasks.length} completed
              </span>
            }
          />

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => (
              <article
                key={task.id}
                className={`flex flex-col rounded-2xl border border-outline-variant p-4 transition ${
                  task.completed
                    ? "bg-surface-container"
                    : "bg-surface-bright hover:border-outline"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-surface-container px-2 py-1 text-[9px] font-medium text-secondary">
                    {task.difficulty}
                  </span>

                  <span className="inline-flex items-center gap-1 text-[10px] text-secondary">
                    <Clock3 size={11} />
                    {task.duration}
                  </span>
                </div>

                <h3 className="mt-3 min-h-10 text-sm font-semibold leading-snug">
                  {task.title}
                </h3>

                <p className="mt-1 text-[10px] text-secondary">
                  {task.category} · {task.chapter}
                </p>

                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-[9px] text-secondary">
                    <span>{task.completed ? "Completed" : "Progress"}</span>
                    <span>{task.completed ? 100 : task.progress}%</span>
                  </div>

                  <ProgressBar
                    progress={task.completed ? 100 : task.progress}
                  />
                </div>

                <div className="mt-3 flex items-center gap-2">
                  {task.completed ? (
                    <>
                      <Link
                        to={task.path}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-surface-bright px-3 py-2 text-[10px] font-medium hover:bg-surface-container"
                      >
                        <BookMarked size={12} />
                        Review Notes
                      </Link>

                      <span className="inline-flex items-center gap-1 text-[10px] text-secondary">
                        <Check size={12} />
                        Done
                      </span>
                    </>
                  ) : (
                    <>
                      <Link
                        to={task.path}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[10px] font-medium text-surface-bright hover:opacity-90"
                      >
                        <Play size={11} />
                        Start Reading
                      </Link>

                      <button
                        onClick={() => toggleTask(task.id)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-surface-bright px-3 py-2 text-[10px] font-medium hover:bg-surface-container"
                      >
                        <CheckCircle2 size={12} />
                        Mark Completed
                      </button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Continue Reading + Learning Journey */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">

          {/* Continue Reading */}
          <div className="lg:col-span-3">
            <SectionHeading
              title="Continue Reading"
              action={
                <Link
                  to="/reading-library"
                  className="text-[10px] text-secondary hover:text-primary"
                >
                  View Library <ArrowRight size={12} className="inline" />
                </Link>
              }
            />

            <div className="space-y-2">
              {readingItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.id}
                    className="flex items-center gap-3 rounded-xl border border-outline-variant bg-surface-bright p-3 transition hover:bg-surface-container"
                  >
                    <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-container">
                      <Icon size={16} strokeWidth={1.6} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-xs font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-1 truncate text-[10px] text-secondary">
                        {item.subtitle}
                      </p>
                    </div>

                    <Link
                      to={item.path}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-outline-variant bg-surface-bright px-3 py-1.5 text-[10px] font-medium hover:bg-surface-container"
                    >
                      Continue
                      <ChevronRight size={12} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Learning Journey */}
          <div className="lg:col-span-2">
            <SectionHeading title="My Learning Journey" />

            <article className="rounded-2xl border border-outline-variant bg-surface-bright p-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-surface-container p-3">
                  <p className="text-[9px] text-secondary">Overall Progress</p>
                  <p className="mt-1 font-serif text-2xl font-semibold">64%</p>
                </div>

                <div className="rounded-xl bg-surface-container p-3">
                  <p className="text-[9px] text-secondary">Chapters Done</p>
                  <p className="mt-1 font-serif text-2xl font-semibold">42</p>
                </div>

                <div className="rounded-xl bg-surface-container p-3">
                  <p className="text-[9px] text-secondary">Learning Hours</p>
                  <p className="mt-1 font-serif text-2xl font-semibold">118.5h</p>
                </div>

                <div className="rounded-xl bg-surface-container p-3">
                  <p className="text-[9px] text-secondary">Current Streak</p>
                  <p className="mt-1 flex items-center gap-1 font-serif text-2xl font-semibold">
                    14d
                    <Flame size={16} className="text-secondary" />
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-3 text-[10px] font-medium text-secondary">
                  Active Roadmap Progress
                </p>

                <div className="space-y-4">
                  {roadmaps.map((roadmap) => (
                    <div key={roadmap.title}>
                      <div className="mb-1.5 flex justify-between gap-2 text-[10px]">
                        <span>{roadmap.title}</span>
                        <span className="text-secondary">
                          {roadmap.progress}%
                        </span>
                      </div>

                      <ProgressBar
                        progress={roadmap.progress}
                        color={roadmap.color}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Quick Access */}
        <section>
          <SectionHeading title="Quick Access" />

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {quickAccess.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.path}
                  className="group rounded-xl border border-outline-variant bg-surface-bright p-4 transition hover:-translate-y-0.5 hover:bg-surface-container"
                >
                  <Icon
                    size={16}
                    strokeWidth={1.6}
                    className="text-secondary transition group-hover:text-primary"
                  />

                  <h3 className="mt-3 text-xs font-semibold">{item.title}</h3>

                  <p className="mt-1 text-[9px] text-secondary">
                    {item.subtitle}
                  </p>

                  <ArrowUpRight
                    size={12}
                    className="mt-2 text-secondary opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant py-4 text-[10px] text-secondary">
          <p>AfterYourCollege · Your personal learning space</p>
          <p>One chapter at a time. Keep going. ✨</p>
        </footer>
      </div>
    </main>
  );
}
