import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Command,
  Moon,
  Search,
  Sun,
  X
} from "lucide-react";

const difficulties = ["All", "Easy", "Medium", "Hard"];
const progressStatuses = [
  { value: "not_started", label: "Not started" },
  { value: "self_solved", label: "Solved independently" },
  { value: "hint_used", label: "Used a hint" },
  { value: "solution_viewed", label: "Viewed solution" }
];
const priorities = [
  { value: "all", label: "All patterns" },
  { value: "M", label: "Must" },
  { value: "S", label: "Should" },
  { value: "A", label: "Advanced" }
];
const priorityLabels = { M: "Must", S: "Should", A: "Advanced" };

export default function App() {
  const [structures, setStructures] = useState([]);
  const [companyTagSource, setCompanyTagSource] = useState(null);
  const [selectedStructure, setSelectedStructure] = useState("");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [company, setCompany] = useState("");
  const [priority, setPriority] = useState("all");
  const [hideCompleted, setHideCompleted] = useState(false);
  const [expanded, setExpanded] = useState({});
  const [companyLists, setCompanyLists] = useState({});
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    let cancelled = false;

    async function loadTracker() {
      try {
        const response = await fetch("/api/problems");
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load your tracker.");
        if (!cancelled) {
          setStructures(data.structures);
          setCompanyTagSource(data.companyTagSource ?? null);
          setSelectedStructure(data.structures[0]?.name ?? "");
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError instanceof Error ? requestError.message : "Could not load your tracker.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadTracker();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const totals = useMemo(() => {
    let problemCount = 0;
    const progressCounts = { not_started: 0, self_solved: 0, hint_used: 0, solution_viewed: 0 };
    let patternCount = 0;
    let completedPatterns = 0;

    for (const structure of structures) {
      for (const pattern of structure.patterns) {
        patternCount += 1;
        const completed = pattern.problems.filter((problem) => problem.progressStatus === "self_solved" || (!problem.progressStatus && problem.completed)).length;
        problemCount += pattern.problems.length;
        for (const problem of pattern.problems) {
          const status = problem.progressStatus ?? (problem.completed ? "self_solved" : "not_started");
          if (Object.hasOwn(progressCounts, status)) progressCounts[status] += 1;
        }
        if (completed === pattern.problems.length) completedPatterns += 1;
      }
    }

    return {
      problemCount,
      completedCount: progressCounts.self_solved,
      progressCounts,
      patternCount,
      completedPatterns
    };
  }, [structures]);

  const companies = useMemo(() => {
    const counts = new Map();
    for (const structure of structures) {
      for (const pattern of structure.patterns) {
        for (const problem of pattern.problems) {
          for (const company of problem.companies ?? []) {
            const companyName = company.name;
            counts.set(companyName, (counts.get(companyName) ?? 0) + 1);
          }
        }
      }
    }

    return [...counts.entries()].sort(([first], [second]) => first.localeCompare(second));
  }, [structures]);

  const visiblePatterns = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    const searchAllStructures = query.length > 0;

    return structures.flatMap((structure) => {
      if (!searchAllStructures && structure.name !== selectedStructure) return [];

      return structure.patterns.flatMap((pattern) => {
        if (priority !== "all" && pattern.priority !== priority) return [];
        const structureMatches = structure.name.toLocaleLowerCase().includes(query);
        const patternMatches = pattern.name.toLocaleLowerCase().includes(query);
        const matchingProblems = pattern.problems.filter((problem) => {
          const matchesQuery =
            !query ||
            structureMatches ||
            patternMatches ||
            problem.name.toLocaleLowerCase().includes(query) ||
            (problem.companies ?? []).some((companyTag) => companyTag.name.toLocaleLowerCase().includes(query));
          const matchesDifficulty = difficulty === "All" || problem.difficulty === difficulty;
          const matchesCompany = !company || (problem.companies ?? []).some((tag) => tag.name === company);
          const matchesProgress = !hideCompleted || !problem.completed;
          return matchesQuery && matchesDifficulty && matchesCompany && matchesProgress;
        });

        if (matchingProblems.length === 0) return [];

        return [
          {
            ...pattern,
            structureName: structure.name,
            matchingProblems
          }
        ];
      });
    });
  }, [structures, selectedStructure, search, difficulty, priority, company, hideCompleted]);

  async function sendUpdate(url, body) {
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not save your progress.");
    return data;
  }

  async function updateProblemStatus(problem, progressStatus) {
    const key = `problem:${problem.id}`;
    setBusy(key);
    setError("");
    try {
      await sendUpdate(`/api/problems/${encodeURIComponent(problem.id)}`, { progressStatus });
      setStructures((current) =>
        current.map((structure) => ({
          ...structure,
          patterns: structure.patterns.map((pattern) => ({
            ...pattern,
            problems: pattern.problems.map((item) =>
              item.id === problem.id
                ? { ...item, progressStatus, completed: progressStatus === "self_solved" }
                : item
            )
          }))
        }))
      );
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save your progress.");
    } finally {
      setBusy("");
    }
  }

  async function togglePattern(pattern) {
    const key = `pattern:${pattern.id}`;
    const completed = pattern.problems.every((problem) => problem.completed);
    setBusy(key);
    setError("");
    try {
      await sendUpdate(`/api/patterns/${encodeURIComponent(pattern.id)}/progress`, !completed);
      setStructures((current) =>
        current.map((structure) => ({
          ...structure,
          patterns: structure.patterns.map((item) =>
            item.id === pattern.id
              ? {
                  ...item,
                  problems: item.problems.map((problem) => ({
                    ...problem,
                    completed: !completed,
                    progressStatus: !completed ? "self_solved" : "not_started"
                  }))
                }
              : item
          )
        }))
      );
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save your progress.");
    } finally {
      setBusy("");
    }
  }

  function chooseStructure(name) {
    setSelectedStructure(name);
    setSearch("");
    setExpanded({});
  }

  const selected = structures.find((structure) => structure.name === selectedStructure);
  const progress = totals.problemCount ? (totals.completedCount / totals.problemCount) * 100 : 0;

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand brand-button" type="button" aria-label="DSA Tracker home" onClick={() => chooseStructure(structures[0]?.name ?? "")}>
          <span className="brand-mark"><Command size={18} strokeWidth={2.4} /></span>
          <span>DSA<span className="brand-accent">TRACKER</span></span>
        </button>
        <div className="topbar-right">
          <span className="catalog-label">{totals.problemCount.toLocaleString()} problems <span>·</span> {totals.patternCount} patterns</span>
          <button
            className="icon-button"
            type="button"
            onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </header>

      <main>
        <section className="intro">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PRACTICE, WITH A PLAN</p>
            <h1>Build your <span>DSA</span> muscle.</h1>
            <p className="intro-copy">One pattern at a time. Track the work, and see how far you have come.</p>
          </div>
          <div className="overall-progress">
            <div className="overall-topline">
              <span>Overall progress</span>
              <strong>{Math.round(progress)}%</strong>
            </div>
            <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
            <div className="overall-foot">
              <span>{totals.completedCount.toLocaleString()} of {totals.problemCount.toLocaleString()} solved</span>
              <span>{totals.completedPatterns} / {totals.patternCount} patterns</span>
            </div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Your progress">
          <StatCard label="Solved independently" value={totals.progressCounts.self_solved} total={totals.problemCount} accent="purple" icon={<CheckCheck size={18} />} />
          <StatCard label="Hint used" value={totals.progressCounts.hint_used} total={totals.problemCount} accent="orange" icon={<CircleHelp size={18} />} />
          <StatCard label="Solution viewed" value={totals.progressCounts.solution_viewed} total={totals.problemCount} accent="red" icon={<Search size={18} />} />
          <StatCard label="Not started" value={totals.progressCounts.not_started} total={totals.problemCount} accent="blue" icon={<ArrowDownUp size={18} />} />
          <StatCard label="Patterns completed" value={totals.completedPatterns} total={totals.patternCount} accent="green" icon={<ArrowUpRight size={18} />} />
        </section>

        <section className="workspace">
          <aside className="sidebar">
            <div className="sidebar-heading">
              <span>DATA STRUCTURES</span>
              <span className="sidebar-count">{structures.length}</span>
            </div>
            <nav className="structure-list" aria-label="Data structures">
              {structures.map((structure) => {
                const total = structure.patterns.reduce((count, pattern) => count + pattern.problems.length, 0);
                const solved = structure.patterns.reduce(
                  (count, pattern) =>
                    count + pattern.problems.filter(
                      (problem) => problem.progressStatus === "self_solved" || (!problem.progressStatus && problem.completed)
                    ).length,
                  0
                );
                const isSelected = selectedStructure === structure.name && !search;

                return (
                  <button
                    key={structure.name}
                    className={`structure-link${isSelected ? " selected" : ""}`}
                    type="button"
                    onClick={() => chooseStructure(structure.name)}
                    aria-current={isSelected ? "page" : undefined}
                  >
                    <span className="structure-name">{structure.name}</span>
                    <span className="structure-count">{solved}/{total}</span>
                    <span className="structure-meter"><span style={{ width: `${total ? (solved / total) * 100 : 0}%` }} /></span>
                  </button>
                );
              })}
            </nav>
            <div className="sidebar-note">
              <CircleHelp size={15} />
              <span>Choose a status for each problem. Your progress saves automatically.</span>
            </div>
          </aside>

          <section className="content">
            <div className="content-heading">
              <div>
                <p className="eyebrow">{search ? "SEARCH RESULTS" : "YOUR ROADMAP"}</p>
                <h2>{search ? `Results for “${search.trim()}”` : selected?.name ?? "Loading roadmap"}</h2>
                <p className="content-subtitle">
                  {search
                    ? `${visiblePatterns.length} matching patterns across all data structures`
                    : `${selected?.patterns.length ?? 0} patterns · work through them at your own pace`}
                </p>
              </div>
              <span className="section-index">{String(structures.findIndex((item) => item.name === selectedStructure) + 1).padStart(2, "0")}</span>
            </div>

            <div className="toolbar">
              <label className="search-box">
                <Search size={17} aria-hidden="true" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search problems, patterns..."
                  aria-label="Search problems and patterns"
                />
                {search && <button type="button" className="clear-search" onClick={() => setSearch("")} aria-label="Clear search"><X size={15} /></button>}
                {!search && <kbd>⌘ K</kbd>}
              </label>
              <div className="toolbar-actions">
                <button
                  type="button"
                  className={`toolbar-button${hideCompleted ? " active" : ""}`}
                  onClick={() => setHideCompleted((value) => !value)}
                  aria-pressed={hideCompleted}
                >
                  {hideCompleted ? <Check size={15} /> : <X size={15} />}
                  {hideCompleted ? "Show completed" : "Hide completed"}
                </button>
              </div>
            </div>

            <div className="filters">
              <div className="filter-group" aria-label="Filter by difficulty">
                {difficulties.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`filter-chip${difficulty === item ? " active" : ""}${item !== "All" ? ` filter-${item.toLowerCase()}` : ""}`}
                    onClick={() => setDifficulty(item)}
                    aria-pressed={difficulty === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <span className="filter-divider" />
              <label className="company-filter">
                <span>Company</span>
                <select value={company} onChange={(event) => setCompany(event.target.value)} aria-label="Filter by company">
                  <option value="">All companies</option>
                  {companies.map(([name, count]) => <option value={name} key={name}>{name} ({count})</option>)}
                </select>
              </label>
              <span className="filter-divider" />
              <div className="filter-group priority-filters" aria-label="Filter by pattern priority">
                {priorities.map((item) => (
                  <button
                    type="button"
                    key={item.value}
                    className={`priority-chip${priority === item.value ? " active" : ""}`}
                    onClick={() => setPriority(item.value)}
                    aria-pressed={priority === item.value}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <span className="result-count">{visiblePatterns.reduce((count, pattern) => count + pattern.matchingProblems.length, 0)} problems</span>
            </div>

            {error && <div className="error-banner" role="alert">{error}</div>}
            {loading ? (
              <div className="empty-state"><span className="spinner" /> Loading your roadmap…</div>
            ) : error && structures.length === 0 ? (
              <div className="empty-state error-state">
                <strong>Could not connect to MongoDB.</strong>
                <span>Start the local database, then refresh this page. See the README for setup.</span>
              </div>
            ) : visiblePatterns.length === 0 ? (
              <div className="empty-state">
                <Search size={22} />
                <strong>No problems found</strong>
                <span>Try another search or adjust your filters.</span>
                <button type="button" className="text-button" onClick={() => { setSearch(""); setDifficulty("All"); setCompany(""); setPriority("all"); setHideCompleted(false); }}>Clear filters</button>
              </div>
            ) : (
              <div className="pattern-list">
                {visiblePatterns.map((pattern) => (
                  <PatternCard
                    key={`${pattern.structureName}-${pattern.id}`}
                    pattern={pattern}
                    expanded={Boolean(expanded[pattern.id]) || Boolean(search)}
                    busy={busy}
                    companyLists={companyLists}
                    onToggle={() => setExpanded((current) => ({ ...current, [pattern.id]: !current[pattern.id] }))}
                    onUpdateProblemStatus={updateProblemStatus}
                    onTogglePattern={togglePattern}
                    onToggleCompanies={(id) => setCompanyLists((current) => ({ ...current, [id]: !current[id] }))}
                  />
                ))}
              </div>
            )}

            <footer className="page-footer">
              <span>Small steps. Strong fundamentals.</span>
              <span>
                MongoDB progress · historical company reports ({companyTagSource?.snapshotDate ?? "date unavailable"}), not guarantees.{" "}
              </span>
            </footer>
          </section>
        </section>
      </main>
    </div>
  );
}

function StatCard({ label, value, total, accent, icon }) {
  return (
    <article className={`stat-card stat-${accent}`}>
      <span className="stat-icon">{icon}</span>
      <span className="stat-label">{label}</span>
      <div className="stat-value-row">
        <strong>{value.toLocaleString()}</strong>
        {total !== undefined && <span> / {total.toLocaleString()}</span>}
      </div>
      {total !== undefined && <div className="stat-progress"><span style={{ width: `${total ? (value / total) * 100 : 0}%` }} /></div>}
    </article>
  );
}

function PatternCard({ pattern, expanded, busy, companyLists, onToggle, onUpdateProblemStatus, onTogglePattern, onToggleCompanies }) {
  const solved = pattern.problems.filter((problem) => problem.completed).length;
  const total = pattern.problems.length;
  const complete = solved === total;
  return (
    <article className={`pattern-card${complete ? " pattern-complete" : ""}`}>
      <div className="pattern-header">
        <button
          type="button"
          className="pattern-toggle"
          onClick={onToggle}
          aria-expanded={expanded}
        >
          <span className={`pattern-chevron${expanded ? " open" : ""}`}>
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
          <span className="pattern-copy">
            <span className="pattern-title-row">
              <strong>{pattern.name}</strong>
              <span className={`priority-badge priority-${pattern.priority.toLowerCase()}`}>{priorityLabels[pattern.priority]}</span>
              {complete && <span className="complete-badge"><Check size={12} /> Completed</span>}
            </span>
            <span className="pattern-meta">{solved} / {total} solved · {pattern.structureName}</span>
          </span>
        </button>
        <div className="pattern-end">
          <span className="pattern-percent">{Math.round((solved / total) * 100)}%</span>
          <button
            type="button"
            className="mark-button"
            onClick={() => onTogglePattern(pattern)}
            disabled={busy === `pattern:${pattern.id}`}
            title={complete ? "Clear all progress in this pattern" : "Mark all problems in this pattern as solved"}
          >
            {complete ? "Undo" : "Mark all"}
          </button>
        </div>
        <div className="pattern-progress"><span style={{ width: `${(solved / total) * 100}%` }} /></div>
      </div>
      {expanded && (
        <ul className="problem-list">
          {pattern.matchingProblems.map((problem) => (
            <li className={`problem-row${problem.completed ? " problem-completed" : ""}`} key={problem.id}>
              <div className="problem-entry">
                <div className="problem-topline">
                  <div className="problem-label">
                    <span className="problem-copy">
                      <span className="problem-title">
                        <span className="problem-name">{problem.name}</span>
                        <span className={`difficulty-badge difficulty-${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
                      </span>
                    </span>
                  </div>
                  <select
                    className={`progress-status progress-${problem.progressStatus ?? (problem.completed ? "self_solved" : "not_started")}`}
                    value={problem.progressStatus ?? (problem.completed ? "self_solved" : "not_started")}
                    onChange={(event) => onUpdateProblemStatus(problem, event.target.value)}
                    disabled={busy === `problem:${problem.id}` || busy === `pattern:${pattern.id}`}
                    aria-label={`Progress status for ${problem.name}`}
                  >
                    {progressStatuses.map((status) => (
                      <option value={status.value} key={status.value}>{status.label}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className={`companies-button${companyLists[problem.id] ? " is-open" : ""}`}
                    aria-expanded={Boolean(companyLists[problem.id])}
                    aria-controls={`companies-${problem.id}`}
                    onClick={() => onToggleCompanies(problem.id)}
                  >
                    Companies
                  </button>
                </div>
                {problem.guide && <ProblemGuide guide={problem.guide} />}
                {companyLists[problem.id] && (
                  <div className="company-panel" id={`companies-${problem.id}`}>
                    {problem.companies?.length > 0 ? (
                      problem.companies.map((companyTag) => (
                        <span
                          className="company-item"
                          key={companyTag.name}
                          title={companyTag.reportedCount == null
                            ? "Historical company tag · source frequency unavailable"
                            : `Historical source frequency: ${companyTag.reportedCount}`}
                        >
                          <img className="company-logo" src={companyTag.logo} alt="" width="24" height="24" loading="lazy" />
                          <span>{companyTag.name}</span>
                        </span>
                      ))
                    ) : (
                      <span className="companies-empty">No company tags in this historical dataset.</span>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function ProblemGuide({ guide }) {
  return (
    <details className="problem-guide">
      <summary>Problem guide</summary>
      <div className="guide-content">
        <section>
          <h4>Problem</h4>
          <p>{guide.description}</p>
        </section>
        <div className="guide-samples">
          <section>
            <h4>Sample input</h4>
            <pre>{guide.sampleInput}</pre>
          </section>
          <section>
            <h4>Sample output</h4>
            <pre>{guide.sampleOutput}</pre>
          </section>
        </div>
        {guide.constraints?.length > 0 && (
          <section>
            <h4>Constraints</h4>
            <ul>{guide.constraints.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
        {guide.notes?.length > 0 && (
          <section>
            <h4>Key notes</h4>
            <ul>{guide.notes.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
        {(guide.timeComplexity || guide.spaceComplexity) && (
          <p className="guide-complexity">
            {guide.timeComplexity && <>Time: <code>{guide.timeComplexity}</code></>}
            {guide.timeComplexity && guide.spaceComplexity && " · "}
            {guide.spaceComplexity && <>Space: <code>{guide.spaceComplexity}</code></>}
          </p>
        )}
      </div>
    </details>
  );
}
