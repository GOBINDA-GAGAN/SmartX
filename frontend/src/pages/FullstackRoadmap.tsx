import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Circle,
  CircleCheck,
  Code2,
  FileText,
  Play,
  Plus,
  Search,
  X,
} from "lucide-react";

import fullstackData from "../data/fullstack.json";

type Chapter = {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
  path: string;
  progress: number;
  completed: boolean;
  topics: string[];
};

const chapters = fullstackData.chapters as Chapter[];

const chapterDescriptions: Record<number, string> = {
  1: "OS, Networking, HTTP & Memory",
  2: "Semantic HTML, Forms & Accessibility",
  3: "Closures, Event Loop & Async/Await",
  4: "Generics, Narrowing & Type Inference",
  5: "Hooks, Reconciliation & State Patterns",
  6: "App Router, Streaming SSR & Server Actions",
  7: "Streams, Worker Threads & File I/O",
  8: "Middleware, REST Validation & Error Handling",
  9: "PostgreSQL, Indexing, Transactions & Redis",
  10: "OAuth 2.0, JWTs, Sessions & RBAC",
  11: "Multi-stage Builds & Docker Compose",
  12: "CI/CD Pipelines, TLS & Observability",
  13: "Caching, Consistent Hashing & Queues",
  14: "Real Time Collaborative Notebook Capstone",
};

const initialProgress: Record<string, number> = {
  "fs-01": 100,
  "fs-02": 100,
  "fs-03": 100,
  "fs-04": 100,
  "fs-05": 100,
  "fs-06": 60,
};

const initialChecklist: Record<string, boolean[]> = {
  "fs-06": [true, true, false],
};

const roadmapTabs = [
  "Full Stack Development",
  "JavaScript Mastery",
  "System Design",
  "Java & DSA",
];

export default function FullStackRoadmap() {
  const [selectedChapter, setSelectedChapter] = useState(
    chapters.find((chapter) => chapter.number === 6) ?? chapters[0]
  );

  const [progress, setProgress] = useState(initialProgress);
  const [checklist, setChecklist] = useState(initialChecklist);
  const [activeTab, setActiveTab] = useState(roadmapTabs[0]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showNewRoadmap, setShowNewRoadmap] = useState(false);

  const totalChapters = chapters.length;

  const completedChapters = useMemo(
    () =>
      chapters.filter(
        (chapter) => (progress[chapter.id] ?? 0) === 100
      ).length,
    [progress]
  );

  const overallProgress = Math.round(
    chapters.reduce(
      (total, chapter) => total + (progress[chapter.id] ?? 0),
      0
    ) / totalChapters
  );

  const filteredChapters = chapters.filter((chapter) =>
    chapter.title.toLowerCase().includes(search.toLowerCase())
  );

  const currentTopics = selectedChapter.topics ?? [];

  const checkedItems = checklist[selectedChapter.id] ?? [
    false,
    false,
    false,
  ];

  const toggleChecklist = (index: number) => {
    const next = [...checkedItems];
    next[index] = !next[index];

    setChecklist((previous) => ({
      ...previous,
      [selectedChapter.id]: next,
    }));

    const chapterProgress = Math.round(
      (next.filter(Boolean).length / next.length) * 100
    );

    setProgress((previous) => ({
      ...previous,
      [selectedChapter.id]: chapterProgress,
    }));
  };

  const markCompleted = (chapter: Chapter) => {
    setProgress((previous) => ({
      ...previous,
      [chapter.id]: 100,
    }));
  };

  const startLearning = () => {
    const current = chapters.find(
      (chapter) => (progress[chapter.id] ?? 0) < 100
    );

    if (current) {
      setSelectedChapter(current);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-primary">
      {/* Centered page with responsive margins */}
      <div className="mx-auto w-full max-w-[1400px] space-y-5 px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Roadmap Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {roadmapTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full border px-4 py-2 text-xs transition ${
                  activeTab === tab
                    ? "border-primary bg-primary text-white"
                    : "border-outline-variant bg-surface-bright hover:bg-surface-container"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowNewRoadmap(true)}
            className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface-bright px-4 py-2 text-xs hover:bg-surface-container"
          >
            <Plus size={14} />
            New Roadmap
          </button>
        </div>

        {/* Roadmap Header */}
        <section className="rounded-2xl border border-outline-variant bg-surface-bright p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary-container px-3 py-1 text-[10px]">
                  Web & Systems Engineering
                </span>

                <span className="rounded-full bg-secondary-container px-3 py-1 text-[10px]">
                  Beginner → Advanced
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Full Stack Development
              </h1>

              <p className="max-w-2xl text-sm leading-6 text-secondary">
                A structured path from computer fundamentals and modern
                frontend frameworks to distributed backends, containers,
                and production projects.
              </p>
            </div>

            <button
              onClick={startLearning}
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs font-semibold text-white hover:opacity-90"
            >
              <Play size={14} fill="currentColor" />
              Continue Learning
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-outline-variant pt-5 sm:grid-cols-4">
            <Stat
              label="Total Chapters"
              value={`${totalChapters} chapters`}
            />

            <Stat label="Estimated Time" value="140 hrs" />

            <Stat
              label="Completed"
              value={`${completedChapters} of ${totalChapters}`}
            />

            <div>
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-secondary">Completion</span>
                <span>{overallProgress}%</span>
              </div>

              <ProgressBar value={overallProgress} />
            </div>
          </div>
        </section>

        {/* Chapter Tree and Inspector */}
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
          {/* Chapter Tree */}
          <section className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold">
                Chapter Tree
              </h2>

              <div className="flex items-center gap-2 text-xs text-secondary">
                {searchOpen ? (
                  <div className="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-bright px-3 py-2">
                    <Search size={14} />

                    <input
                      autoFocus
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search chapters..."
                      className="w-36 bg-transparent text-xs outline-none"
                    />

                    <button
                      onClick={() => {
                        setSearchOpen(false);
                        setSearch("");
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="flex items-center gap-2"
                  >
                    <Search size={14} />
                    Select a chapter to inspect
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {filteredChapters.map((chapter) => {
                const chapterProgress = progress[chapter.id] ?? 0;
                const isSelected = selectedChapter.id === chapter.id;
                const isCompleted = chapterProgress === 100;

                return (
                  <button
                    key={chapter.id}
                    onClick={() => setSelectedChapter(chapter)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-primary bg-surface-bright ring-1 ring-primary"
                        : "border-outline-variant bg-surface-bright hover:bg-surface-container"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">
                        {isCompleted ? (
                          <CircleCheck
                            size={17}
                            className="text-primary"
                          />
                        ) : chapterProgress > 0 ? (
                          <Circle
                            size={17}
                            className="text-primary"
                          />
                        ) : (
                          <Circle
                            size={17}
                            className="text-outline"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-semibold">
                            {String(chapter.number).padStart(2, "0")}.{" "}
                            {chapter.title}
                          </p>

                          <span className="shrink-0 text-[10px] text-secondary">
                            {chapterProgress}%
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-secondary">
                          {chapterDescriptions[chapter.number] ??
                            chapter.description}
                          {" · "}
                          {chapter.topics.length} topics
                        </p>

                        {isSelected && (
                          <div className="mt-3">
                            <ProgressBar value={chapterProgress} />
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Chapter Inspector */}
          <aside className="h-fit w-full rounded-2xl border border-outline-variant bg-surface-bright p-4 xl:sticky xl:top-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wide text-secondary">
                Chapter Inspector
              </span>

              <span className="rounded-full bg-secondary-container px-2 py-1 text-[10px]">
                {progress[selectedChapter.id] ?? 0}%
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold leading-tight">
                {String(selectedChapter.number).padStart(2, "0")}.{" "}
                {selectedChapter.title}
              </h2>

              <button
                onClick={() =>
                  window.location.assign(selectedChapter.path)
                }
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-[10px] font-semibold text-white hover:opacity-90"
              >
                Open Chapter
                <ArrowRight size={12} />
              </button>
            </div>

            <p className="mt-3 text-xs leading-5 text-secondary">
              {selectedChapter.description}
            </p>

            {/* Reading Materials */}
            <div className="mt-5 space-y-3">
              <p className="text-xs font-semibold">
                Reading Materials & Code
              </p>

              <ResourceRow
                icon={<BookOpen size={14} />}
                title={currentTopics[0] ?? "Chapter Theory"}
                subtitle="Reading material"
                time="24m"
              />

              <ResourceRow
                icon={<Code2 size={14} />}
                title={currentTopics[1] ?? "Code Examples"}
                subtitle="Code snippets"
                time="3 snippets"
              />

              <ResourceRow
                icon={<FileText size={14} />}
                title="Revision Notes"
                subtitle="Quick revision"
                time="10m"
              />
            </div>

            {/* Practice and Interview */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-surface-container p-3">
                <p className="text-[10px] text-secondary">
                  Practice Tasks
                </p>
                <p className="mt-1 text-xs font-bold">
                  {Math.max(3, Math.ceil(currentTopics.length / 3))} exercises
                </p>
              </div>

              <div className="rounded-lg bg-surface-container p-3">
                <p className="text-[10px] text-secondary">
                  Interview Prep
                </p>
                <p className="mt-1 text-xs font-bold">
                  12 questions
                </p>
              </div>
            </div>

            {/* Checklist */}
            <div className="mt-5">
              <p className="mb-3 text-xs font-semibold">
                Completion Checklist
              </p>

              <div className="space-y-3">
                {[
                  "Understand core concepts",
                  "Build practical examples",
                  "Write revision notes",
                ].map((item, index) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2 text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={checkedItems[index] ?? false}
                      onChange={() => toggleChecklist(index)}
                      className="mt-0.5 size-3.5 accent-primary"
                    />

                    <span className="leading-4">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => markCompleted(selectedChapter)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-3 text-xs font-semibold text-white hover:opacity-90"
            >
              <Check size={14} />
              Mark Completed
            </button>

            <button
              onClick={() =>
                window.location.assign(
                  `/revision-notes?chapter=${selectedChapter.id}`
                )
              }
              className="mt-3 flex w-full items-center justify-between rounded-lg border border-outline-variant bg-surface-container px-3 py-3 text-xs hover:bg-secondary-container"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={14} />
                Revision Notes
              </span>

              <ArrowRight size={13} />
            </button>
          </aside>
        </div>

        {/* New Roadmap Modal */}
        {showNewRoadmap && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-2xl border border-outline-variant bg-surface-bright p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold">
                  Create New Roadmap
                </h2>

                <button onClick={() => setShowNewRoadmap(false)}>
                  <X size={18} />
                </button>
              </div>

              <p className="mt-3 text-sm text-secondary">
                Create a personalized learning path for another technology.
              </p>

              <input
                placeholder="Roadmap name"
                className="mt-5 w-full rounded-xl border border-outline-variant bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />

              <button
                onClick={() => setShowNewRoadmap(false)}
                className="mt-4 w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white"
              >
                Create Roadmap
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-secondary">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
      <div
        className="h-full rounded-full bg-primary transition-all duration-300"
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
        }}
      />
    </div>
  );
}

function ResourceRow({
  icon,
  title,
  subtitle,
  time,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  time: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-outline-variant p-2.5">
      <div className="grid size-7 shrink-0 place-items-center rounded-md bg-surface-container">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-medium">{title}</p>

        <p className="mt-1 text-[9px] text-secondary">{subtitle}</p>
      </div>

      <span className="shrink-0 text-[9px] text-secondary">{time}</span>
    </div>
  );
}