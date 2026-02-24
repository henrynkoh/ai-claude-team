"use client";

import { useEffect, useMemo, useState } from "react";

type Section = {
  id: string;
  label: string;
  badge: string;
};

const sections: Section[] = [
  { id: "overview", label: "Overview", badge: "Start" },
  { id: "video-summary", label: "Video Summary Table", badge: "Core" },
  { id: "workflow", label: "Workflow", badge: "How it works" },
  { id: "features", label: "Features", badge: "Modern UI" },
  { id: "docs", label: "Documentation", badge: "Guides" },
  { id: "marketing", label: "Marketing Assets", badge: "Ads pack" },
  { id: "cta", label: "Quick Action", badge: "Launch" },
];

const summaryRows: Array<{ item: string; value: string }> = [
  { item: "Title", value: "Claude Code Agent Teams management with Kanban board" },
  { item: "Channel", value: "데이터가 답이다" },
  { item: "Upload date", value: "2026-02-20" },
  { item: "Length", value: "11m 26s" },
  { item: "Core theme", value: "Manage multiple AI agents with a persistent Kanban ticket flow" },
  { item: "Demo outcome", value: "Backend, Frontend, and Test agents build a quote app in about 10 minutes" },
  { item: "Tooling", value: "Claude Code Agent Teams, custom TaskForce.AI dashboard, FastAPI, Next.js, Tailwind" },
  { item: "Main pain", value: "Terminal logs are volatile and difficult to manage at scale" },
  { item: "Main solution", value: "To Do to In Progress to Done tickets with per-ticket activity history" },
  { item: "Availability", value: "TaskForce.AI is private and not publicly released as of Feb 2026" },
  { item: "Creator plan", value: "Future course planned for full setup walkthrough" },
];

const featureCards = [
  {
    title: "Visual Command Center",
    text: "A single dashboard view gives PM-level visibility across all active tickets and agents.",
  },
  {
    title: "Durable History",
    text: "Every ticket and activity update is persisted on disk for traceability and retro review.",
  },
  {
    title: "Parallel Agent Ready",
    text: "Role prompts for PM, Backend, Frontend, and QA support coordinated multi-agent execution.",
  },
  {
    title: "Fast Start",
    text: "Use the quickstarter and kick-off prompt to begin your first sprint in minutes.",
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("overview");
  const sectionIds = useMemo(() => sections.map((s) => s.id), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.2, 0.4, 0.6] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b1a] text-zinc-100">
      <div className="pointer-events-none absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-fuchsia-500/30 blur-3xl" />
      <div className="pointer-events-none absolute top-48 right-1/4 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-6 px-4 py-6 md:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:py-8">
        <aside className="lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
          <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
            <div className="mb-4">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Navigation</p>
              <h2 className="mt-1 text-lg font-semibold">Landing Sections</h2>
            </div>

            <nav className="h-[calc(100%-64px)] space-y-2 overflow-y-auto pr-1">
              {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full rounded-xl border px-3 py-2 text-left transition ${
                      isActive
                        ? "border-cyan-300/60 bg-cyan-500/20"
                        : "border-white/10 bg-white/5 hover:border-fuchsia-300/40 hover:bg-fuchsia-500/10"
                    }`}
                  >
                    <p className="text-[11px] uppercase tracking-wider text-zinc-300">{section.badge}</p>
                    <p className="text-sm font-medium">{section.label}</p>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="space-y-6">
          <section id="overview" className="rounded-2xl border border-white/15 bg-gradient-to-br from-indigo-600/25 via-slate-800/40 to-cyan-600/25 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">TaskForce Kanban Demo</p>
            <h1 className="mt-2 text-3xl font-bold md:text-5xl">Modern Multi-Agent Landing Page</h1>
            <p className="mt-3 max-w-4xl text-sm text-zinc-200 md:text-base">
              This page turns the project into a visual command center with smooth section navigation, a persistent workflow model, and clear implementation guidance for modern AI agent collaboration.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-cyan-300/40 bg-cyan-500/20 px-3 py-1">Interactive sidebar</span>
              <span className="rounded-full border border-fuchsia-300/40 bg-fuchsia-500/20 px-3 py-1">Smooth in-page navigation</span>
              <span className="rounded-full border border-indigo-300/40 bg-indigo-500/20 px-3 py-1">Colorful modern UI</span>
            </div>
          </section>

          <section id="video-summary" className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
            <h2 className="text-xl font-semibold md:text-2xl">YouTube Summary in Table Format</h2>
            <p className="mt-2 text-sm text-zinc-300">The key points are mapped into a clear visual table for fast review and onboarding.</p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="bg-white/10">
                  <tr>
                    <th className="w-56 border-b border-white/10 px-4 py-3 font-semibold">Item</th>
                    <th className="border-b border-white/10 px-4 py-3 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {summaryRows.map((row) => (
                    <tr key={row.item} className="odd:bg-white/[0.03] even:bg-black/10">
                      <td className="border-b border-white/10 px-4 py-3 font-medium text-cyan-200">{row.item}</td>
                      <td className="border-b border-white/10 px-4 py-3 text-zinc-200">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="workflow" className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
            <h2 className="text-xl font-semibold md:text-2xl">Workflow: Claim, Build, Report</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                { step: "1", title: "Create Tickets", detail: "Break scope into focused tasks and register them in todo." },
                { step: "2", title: "Claim & Execute", detail: "Agents move tickets to in_progress and log major actions." },
                { step: "3", title: "Complete & Refresh", detail: "Move tasks to done and refresh dashboard counts." },
              ].map((item) => (
                <article key={item.step} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs text-fuchsia-300">STEP {item.step}</p>
                  <h3 className="mt-1 font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-300">{item.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="features" className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
            <h2 className="text-xl font-semibold md:text-2xl">Modern Features</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {featureCards.map((card) => (
                <article key={card.title} className="rounded-xl border border-white/10 bg-gradient-to-br from-fuchsia-500/15 to-cyan-500/10 p-4">
                  <h3 className="font-semibold">{card.title}</h3>
                  <p className="mt-1 text-sm text-zinc-300">{card.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="docs" className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
            <h2 className="text-xl font-semibold md:text-2xl">Documentation Hub</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {[
                "README.md",
                "QUICKSTART.md",
                "TUTORIAL.md",
                "MANUAL.md",
                ".cursor/skills/taskforce-kanban/SKILL.md",
              ].map((doc) => (
                <div key={doc} className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm">
                  {doc}
                </div>
              ))}
            </div>
          </section>

          <section id="marketing" className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
            <h2 className="text-xl font-semibold md:text-2xl">Marketing & Outreach</h2>
            <p className="mt-2 text-sm text-zinc-300">Prepared ad assets include social, blogging, and email channels.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Facebook", "Instagram", "Threads", "Blogger", "Naver Blog", "Tistory", "WordPress", "Newsletter", "Email"].map((item) => (
                <span key={item} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs">
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section id="cta" className="rounded-2xl border border-white/15 bg-gradient-to-r from-cyan-600/30 via-indigo-500/20 to-fuchsia-500/30 p-5 backdrop-blur-xl">
            <h2 className="text-xl font-semibold md:text-2xl">Quick Action</h2>
            <p className="mt-2 text-sm text-zinc-100">Run your first multi-agent sprint from this repository with the provided quickstart and role prompts.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("docs")}
                className="rounded-lg bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-white"
              >
                Open Docs Section
              </button>
              <button
                onClick={() => scrollToSection("video-summary")}
                className="rounded-lg border border-white/30 bg-transparent px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Jump to Summary Table
              </button>
            </div>
          </section>
        </div>
      </div>

      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 rounded-full border border-white/20 bg-black/70 px-5 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-black"
      >
        Open GitHub
      </a>
    </main>
  );
}
