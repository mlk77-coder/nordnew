import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { API_BASE_URL, UPLOADS_FILE_BASE_URL } from "../API_URL";
import { downloadTrainingCertificate } from "../utils/trainingCertificatePdf";
import "./trainingWizard.css";

type Quiz = {
  id: number;
  question: string;
  options: string[];
  order: number;
};

type Lesson = {
  id: number;
  title: string;
  description: string;
  videoFileName: string | null;
  youtubeId: string | null;
  duration: number;
  watchUnlockPercent: number;
  order: number;
  progress: { watchProgressPercent: number; completed: boolean };
};

type Mod = {
  id: number;
  title: string;
  description: string;
  order: number;
  progress: { status: string; quizScore?: number; completedAt?: string };
  /** May be missing on some API payloads — use normalizeModule */
  lessons?: Lesson[];
  quizzes?: Quiz[];
};

export type CourseDetail = {
  id: number;
  title: string;
  description: string;
  category: string;
  standard: string;
  level: string;
  passScore: number;
  enrollment: {
    status: string;
    overallScore: number | null;
    certificateId: string | null;
    completedAt: string | null;
  };
  modules?: Mod[];
};

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** API/Sequelize may omit or stringify nested arrays — never spread undefined */
function normalizeModule(m: Mod): Mod {
  return {
    ...m,
    lessons: Array.isArray(m.lessons) ? m.lessons : [],
    quizzes: Array.isArray(m.quizzes) ? m.quizzes : [],
  };
}

function normalizeQuizOptions(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map((x) => String(x));
  if (typeof raw === "string") {
    try {
      const p = JSON.parse(raw) as unknown;
      return Array.isArray(p) ? p.map((x) => String(x)) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

type SidebarRow =
  | { key: string; kind: "video" | "quiz"; moduleId: number; title: string; sub: string; icon: string }
  | { key: string; kind: "analysis" | "cert"; title: string; sub: string; icon: string };

export default function TrainingCoursePlayer({
  courseId,
  token,
  userName,
  onExit,
}: {
  courseId: number;
  token: string | null;
  userName: string;
  onExit: () => void;
}) {
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [curPanel, setCurPanel] = useState<string>("");
  const [quizSubmitBanner, setQuizSubmitBanner] = useState<{
    moduleId: number;
    pass: boolean;
    score: number;
    text: string;
  } | null>(null);

  const progressDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  const authHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }),
    [token],
  );

  const loadCourse = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/training-courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data: CourseDetail = await res.json();
        setCourse(data);
        const mods = [...(data.modules ?? [])].sort((a, b) => a.order - b.order);
        const first = mods[0];
        if (first) setCurPanel(`video-${first.id}`);
        else setCurPanel("analysis");
      }
    } finally {
      setLoading(false);
    }
  }, [courseId, token]);

  useEffect(() => {
    void loadCourse();
  }, [loadCourse]);

  const sortedModules = useMemo(() => {
    if (!course) return [];
    return [...(course.modules ?? [])]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map(normalizeModule);
  }, [course]);

  const passScore = course?.passScore ?? 75;

  const sidebarRows: SidebarRow[] = useMemo(() => {
    const rows: SidebarRow[] = [];
    sortedModules.forEach((m, idx) => {
      rows.push({
        key: `video-${m.id}`,
        kind: "video",
        moduleId: m.id,
        title: m.title,
        sub: `Module ${idx + 1} · Video`,
        icon: "🎬",
      });
      if (m.quizzes?.length) {
        rows.push({
          key: `quiz-${m.id}`,
          kind: "quiz",
          moduleId: m.id,
          title: `Quiz — ${m.title}`,
          sub: `${m.quizzes.length} questions`,
          icon: "📝",
        });
      }
    });
    rows.push({
      key: "analysis",
      kind: "analysis",
      title: "Performance Analysis",
      sub: "Review results",
      icon: "📊",
    });
    rows.push({
      key: "cert",
      kind: "cert",
      title: "Certificate",
      sub: "Completion",
      icon: "🏆",
    });
    return rows;
  }, [sortedModules]);

  const unlocked = useMemo(() => {
    const u = new Set<string>();
    if (!course) return u;
    const mods = sortedModules;
    if (mods[0]) u.add(`video-${mods[0].id}`);

    mods.forEach((m, i) => {
      const lessonsDone =
        !m.lessons?.length ||
        m.lessons.every((l) => l.progress?.completed);
      if (lessonsDone) {
        if (m.quizzes?.length) u.add(`quiz-${m.id}`);
      }
      if (m.progress?.status === "completed" && mods[i + 1]) {
        u.add(`video-${mods[i + 1].id}`);
      }
    });

    const allDone = mods.every((m) => {
      const lessonsOk =
        !m.lessons?.length ||
        m.lessons.every((l) => l.progress?.completed);
      const quizOk =
        !m.quizzes?.length || m.progress?.status === "completed";
      return lessonsOk && quizOk;
    });

    if (allDone && mods.length > 0) {
      u.add("analysis");
      u.add("cert");
    }

    return u;
  }, [course, sortedModules]);

  const topProgressPct = useMemo(() => {
    if (!sidebarRows.length) return 0;
    let done = 0;
    for (const row of sidebarRows) {
      if (row.kind === "video") {
        const m = sortedModules.find((x) => x.id === row.moduleId);
        if (
          m?.lessons?.every((l) => l.progress?.completed) &&
          m.lessons.length
        )
          done++;
        if (m && !m.lessons?.length) done++;
      } else if (row.kind === "quiz") {
        const m = sortedModules.find((x) => x.id === row.moduleId);
        if (m?.progress?.status === "completed") done++;
      } else if (row.kind === "analysis") {
        if (course?.enrollment?.status === "completed") done++;
      } else if (row.kind === "cert") {
        if (course?.enrollment?.certificateId) done++;
      }
    }
    return Math.round((done / sidebarRows.length) * 100);
  }, [sidebarRows, sortedModules, course]);

  const tryNav = (key: string) => {
    if (unlocked.has(key)) setCurPanel(key);
  };

  const saveLessonProgress = useCallback(
    async (moduleId: number, lessonId: number, pct: number) => {
      await fetch(
        `${API_BASE_URL}/training-courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/progress`,
        {
          method: "POST",
          headers: authHeaders,
          body: JSON.stringify({ watchProgressPercent: pct }),
        },
      );
    },
    [authHeaders, courseId],
  );

  const scrollContentTop = () => {
    const el = document.querySelector(".training-wizard-root .tw-content");
    if (el) el.scrollTop = 0;
  };

  useEffect(() => {
    scrollContentTop();
  }, [curPanel]);

  if (loading || !course) {
    return (
      <div className="training-wizard-root" style={{ padding: 24 }}>
        <p style={{ color: "#94a3b8" }}>Loading course…</p>
        <button type="button" className="tw-btn" onClick={onExit}>
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div className="training-wizard-root" style={{ position: "fixed", inset: 0, zIndex: 1300 }}>
      <div className="tw-topbar">
        <div className="tw-logo" aria-hidden>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L4 6.5V12.5C4 17 7.5 21 12 22.5C16.5 21 20 17 20 12.5V6.5L12 2Z"
              stroke="#36D399"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 12L10.5 14L15.5 9"
              stroke="#36D399"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="tw-course-title">{course.title}</div>
        <div className="tw-course-meta">
          {course.category || "Safety Training"}
          {course.standard ? ` · ${course.standard}` : ""}
        </div>
        <div className="tw-top-progress">
          <div className="tw-top-prog-track">
            <div className="tw-top-prog-fill" style={{ width: `${topProgressPct}%` }} />
          </div>
          <div className="tw-top-prog-label">{topProgressPct}%</div>
        </div>
        <button type="button" className="tw-btn tw-btn-p" onClick={onExit}>
          Exit
        </button>
      </div>

      <div className="tw-main">
        <aside className="tw-sidebar">
          <div className="tw-sb-head">Course Modules</div>
          {sidebarRows.map((row) => {
            const active = curPanel === row.key;
            const locked = !unlocked.has(row.key);
            let done = false;
            if (row.kind === "video") {
              const m = sortedModules.find((x) => x.id === row.moduleId);
              done = !!(
                m?.lessons?.length &&
                m.lessons.every((l) => l.progress?.completed)
              );
            } else if (row.kind === "quiz") {
              const m = sortedModules.find((x) => x.id === row.moduleId);
              done = m?.progress?.status === "completed";
            } else if (row.kind === "analysis") {
              done = course.enrollment?.status === "completed";
            } else {
              done = !!course.enrollment?.certificateId;
            }
            return (
              <button
                type="button"
                key={row.key}
                className={`tw-module-item${active ? " tw-active" : ""}${done ? " tw-done" : ""}${locked ? " tw-locked" : ""}`}
                onClick={() => tryNav(row.key)}
                disabled={locked}
                style={{ width: "100%", border: "none", background: "transparent", textAlign: "left" }}
              >
                <div
                  className={`tw-mi-icon tw-${row.kind === "video" ? "video" : row.kind === "quiz" ? "quiz" : row.kind === "analysis" ? "analysis" : "cert"}`}
                >
                  {row.icon}
                </div>
                <div className="tw-mi-info">
                  <div className="tw-mi-title">{row.title}</div>
                  <div className="tw-mi-sub">{row.sub}</div>
                </div>
                <div className="tw-mi-check">
                  {done ? "✅" : locked ? "🔒" : active ? "▶" : ""}
                </div>
              </button>
            );
          })}
        </aside>

        <main className="tw-content">
          {sortedModules.map((m, mi) => (
            <VideoPanel
              key={m.id}
              visible={curPanel === `video-${m.id}`}
              module={m}
              moduleIndex={mi + 1}
              saveLessonProgress={saveLessonProgress}
              progressDebounce={progressDebounce}
              onWatched={() => void loadCourse()}
              onOpenQuiz={() => setCurPanel(`quiz-${m.id}`)}
              onCompleteNoQuiz={async () => {
                const res = await fetch(
                  `${API_BASE_URL}/training-courses/${courseId}/modules/${m.id}/complete`,
                  {
                    method: "POST",
                    headers: authHeaders,
                    body: JSON.stringify({ answers: [] }),
                  },
                );
                const data = await res.json();
                if (res.ok) {
                  await loadCourse();
                  if (data.courseCompleted && data.certificateId) {
                    downloadTrainingCertificate({
                      recipientName: userName,
                      courseTitle: course.title,
                      certificateId: data.certificateId,
                      completedAt: new Date().toLocaleString(),
                      score: data.overallScore ?? 100,
                    });
                  }
                  const next = sortedModules[mi + 1];
                  setCurPanel(next ? `video-${next.id}` : "analysis");
                }
              }}
              prevPanel={() => {
                const prevM = sortedModules[mi - 1];
                if (!prevM) return;
                if (prevM.quizzes?.length) setCurPanel(`quiz-${prevM.id}`);
                else setCurPanel(`video-${prevM.id}`);
              }}
              nextPanel={() => {
                const next = sortedModules[mi + 1];
                if (m.quizzes?.length) setCurPanel(`quiz-${m.id}`);
                else if (next) setCurPanel(`video-${next.id}`);
                else setCurPanel("analysis");
              }}
              hasPrev={mi > 0}
              hasQuiz={!!m.quizzes?.length}
            />
          ))}

          {sortedModules.map((m) => (
            <QuizPanel
              key={`q-${m.id}`}
              visible={curPanel === `quiz-${m.id}`}
              course={course}
              module={m}
              courseId={courseId}
              passScore={passScore}
              authHeaders={authHeaders}
              userName={userName}
              banner={quizSubmitBanner?.moduleId === m.id ? quizSubmitBanner : null}
              onClearBanner={() => setQuizSubmitBanner(null)}
              onSubmitted={(b) => setQuizSubmitBanner(b)}
              reload={loadCourse}
              onBackToVideo={() => setCurPanel(`video-${m.id}`)}
              onNextAfterPass={() => {
                const idx = sortedModules.findIndex((x) => x.id === m.id);
                const next = sortedModules[idx + 1];
                if (next) setCurPanel(`video-${next.id}`);
                else setCurPanel("analysis");
              }}
              onFail={() => void loadCourse()}
            />
          ))}

          <AnalysisPanel
            visible={curPanel === "analysis"}
            course={course}
            sortedModules={sortedModules}
            passScore={passScore}
            onBack={() => {
              const last = sortedModules[sortedModules.length - 1];
              if (last?.quizzes?.length) setCurPanel(`quiz-${last.id}`);
              else if (last) setCurPanel(`video-${last.id}`);
            }}
            onCert={() => setCurPanel("cert")}
          />

          <CertificatePanel
            visible={curPanel === "cert"}
            course={course}
            userName={userName}
            sortedModules={sortedModules}
            onBack={() => setCurPanel("analysis")}
            onReset={async () => {
              if (!confirm("Reset all progress and restart the course?")) return;
              await fetch(`${API_BASE_URL}/training-courses/${courseId}/reset-progress`, {
                method: "POST",
                headers: authHeaders,
              });
              setQuizSubmitBanner(null);
              await loadCourse();
              const first = sortedModules[0];
              if (first) setCurPanel(`video-${first.id}`);
            }}
          />
        </main>
      </div>
    </div>
  );
}

function VideoPanel({
  visible,
  module,
  moduleIndex,
  saveLessonProgress,
  progressDebounce,
  onWatched,
  onOpenQuiz,
  onCompleteNoQuiz,
  prevPanel,
  nextPanel,
  hasPrev,
  hasQuiz,
}: {
  visible: boolean;
  module: Mod;
  moduleIndex: number;
  saveLessonProgress: (moduleId: number, lessonId: number, pct: number) => Promise<void>;
  progressDebounce: React.MutableRefObject<ReturnType<typeof setTimeout> | null>;
  onWatched: () => void;
  onOpenQuiz: () => void;
  onCompleteNoQuiz: () => void | Promise<void>;
  prevPanel: () => void;
  nextPanel: () => void;
  hasPrev: boolean;
  hasQuiz: boolean;
}) {
  const lessons = [...(module.lessons ?? [])].sort((a, b) => a.order - b.order);
  const primary = lessons[0];
  const [overlayVisible, setOverlayVisible] = useState(true);
  /** Live % from the video element (server may lag); fixes bar + unlock while API saves */
  const [localWatchByLesson, setLocalWatchByLesson] = useState<Record<number, number>>({});

  const lesson = primary;
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setLocalWatchByLesson({});
  }, [module.id]);

  const pctForLesson = (l: Lesson) => {
    const p = l.progress?.watchProgressPercent ?? 0;
    return Math.min(100, p);
  };

  const combinedPct = (l: Lesson) =>
    Math.min(100, Math.max(pctForLesson(l), localWatchByLesson[l.id] ?? 0));

  const allComplete = useMemo(() => {
    if (!lessons.length) return true;
    return lessons.every((l) => {
      const u = l.watchUnlockPercent ?? 80;
      const c = Math.min(
        100,
        Math.max(pctForLesson(l), localWatchByLesson[l.id] ?? 0),
      );
      return Boolean(l.progress?.completed) || c >= u;
    });
  }, [lessons, localWatchByLesson]);

  const unlockPct = lesson?.watchUnlockPercent ?? 80;
  const quizUnlocked = allComplete && hasQuiz;
  const estMin = lesson?.duration || 8;

  const onTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const el = e.currentTarget;
    const l = lessons.find((x) => x.id === Number(el.dataset.lid));
    if (!el.duration || !isFinite(el.duration) || !l) return;
    const pct = Math.min(100, (el.currentTime / el.duration) * 100);
    setLocalWatchByLesson((prev) => ({
      ...prev,
      [l.id]: Math.max(prev[l.id] ?? 0, pct),
    }));
    if (progressDebounce.current) clearTimeout(progressDebounce.current);
    progressDebounce.current = setTimeout(() => {
      void saveLessonProgress(module.id, l.id, pct);
      void onWatched();
    }, 2000);
  };

  const onEnded = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const el = e.currentTarget;
    const l = lessons.find((x) => x.id === Number(el.dataset.lid));
    if (!l) return;
    setLocalWatchByLesson((prev) => ({ ...prev, [l.id]: 100 }));
    void saveLessonProgress(module.id, l.id, 100);
    void onWatched();
  };

  if (!visible) return null;

  return (
    <div className={`tw-panel${visible ? " tw-on" : ""}`}>
      <div className="tw-section-head">
        <div className="tw-section-icon" style={{ background: "rgba(37,99,235,.2)" }}>
          🎬
        </div>
        <div>
          <div className="tw-section-title">
            Module {moduleIndex} — {module.title}
          </div>
          <div className="tw-section-sub">
            Video lesson · ~{estMin} min · Watch {unlockPct}% to
            {hasQuiz ? " unlock quiz" : " complete"}
          </div>
        </div>
      </div>

      {lessons.map((l) => {
        const src = l.videoFileName
          ? `${UPLOADS_FILE_BASE_URL}/training/${l.videoFileName}`
          : null;
        const yt = l.youtubeId;
        return (
          <div key={l.id}>
            <div className="tw-video-wrap">
              {src ? (
                <>
                  <video
                    ref={l.id === lesson.id ? videoRef : undefined}
                    data-lid={l.id}
                    src={src}
                    preload="metadata"
                    onTimeUpdate={onTimeUpdate}
                    onEnded={onEnded}
                    onPlay={() => setOverlayVisible(false)}
                    onPause={() => setOverlayVisible(true)}
                  />
                  {l.id === lesson.id && (
                    <div
                      className="tw-video-overlay"
                      style={{ opacity: overlayVisible ? 1 : 0, pointerEvents: overlayVisible ? "auto" : "none" }}
                      onClick={() => {
                        const v = document.querySelector(
                          `video[data-lid="${l.id}"]`,
                        ) as HTMLVideoElement | null;
                        v?.play();
                      }}
                      role="presentation"
                    >
                      <div className="tw-play-btn">▶</div>
                    </div>
                  )}
                </>
              ) : yt ? (
                <iframe
                  title={l.title}
                  src={`https://www.youtube.com/embed/${yt}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div style={{ padding: 40, textAlign: "center", color: "#94a3b8" }}>
                  No video file for this lesson.
                </div>
              )}
              <div className="tw-video-badge">
                {src ? (
                  <>
                    <span className="v-cur">—</span> / {fmtTime((l.duration || 8) * 60)}
                  </>
                ) : (
                  "Video"
                )}
              </div>
              <div className="tw-video-progress">
                <div
                  className="tw-video-prog-fill"
                  style={{ width: `${combinedPct(l)}%` }}
                />
              </div>
            </div>

            <div className="tw-watch-prog">
              <span className="tw-wp-label">Watch progress</span>
              <div className="tw-wp-track">
                <div className="tw-wp-fill" style={{ width: `${combinedPct(l)}%` }} />
              </div>
              <div className="tw-wp-pct">{Math.round(combinedPct(l))}%</div>
              {combinedPct(l) >= (l.watchUnlockPercent ?? 80) ? (
                <span className="tw-unlock-done">✅ Threshold met</span>
              ) : (
                <span className="tw-unlock-msg">
                  Watch {l.watchUnlockPercent ?? 80}% to continue
                </span>
              )}
            </div>
          </div>
        );
      })}

      <div className="tw-v-info">
        <div className="tw-v-title">{module.title}</div>
        <div className="tw-v-meta">
          <div className="tw-v-chip">🕐 ~{estMin} min</div>
          {module.description && (
            <div className="tw-v-chip">📋 {module.description.slice(0, 80)}</div>
          )}
        </div>
        {module.description && <div className="tw-v-desc">{module.description}</div>}
      </div>

      <div className="tw-panel-nav">
        <button type="button" className="tw-btn" onClick={prevPanel} disabled={!hasPrev}>
          ← Previous
        </button>
        <div style={{ display: "flex", gap: 8 }}>
          {hasQuiz ? (
            <button
              type="button"
              className="tw-btn tw-btn-green"
              disabled={!quizUnlocked}
              onClick={onOpenQuiz}
            >
              Take Quiz →
            </button>
          ) : (
            <button
              type="button"
              className="tw-btn tw-btn-green"
              disabled={!allComplete}
              onClick={() => void onCompleteNoQuiz()}
            >
              Complete module →
            </button>
          )}
          {!hasQuiz && (
            <button type="button" className="tw-btn tw-btn-p" onClick={nextPanel}>
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function QuizPanel({
  visible,
  course,
  module,
  courseId,
  passScore,
  authHeaders,
  userName,
  banner,
  onClearBanner,
  onSubmitted,
  reload,
  onBackToVideo,
  onNextAfterPass,
  onFail,
}: {
  visible: boolean;
  course: CourseDetail;
  module: Mod;
  courseId: number;
  passScore: number;
  authHeaders: Record<string, string>;
  userName: string;
  banner: { pass: boolean; score: number; text: string } | null;
  onClearBanner: () => void;
  onSubmitted: (b: { moduleId: number; pass: boolean; score: number; text: string }) => void;
  reload: () => Promise<void>;
  onBackToVideo: () => void;
  onNextAfterPass: () => void;
  onFail: () => void;
}) {
  const quizzes = [...(module.quizzes ?? [])].sort((a, b) => a.order - b.order);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correctIdx, setCorrectIdx] = useState<number | null>(null);
  const [explanation, setExplanation] = useState("");
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (visible) {
      setIdx(0);
      setPicked(null);
      setRevealed(false);
      setCorrectIdx(null);
      setExplanation("");
      setAnswers([]);
      onClearBanner();
    }
  }, [visible, module.id, module.progress?.status]);

  const q = quizzes[idx];

  const pickOption = async (opt: number) => {
    if (revealed || !q) return;
    setPicked(opt);
    const res = await fetch(
      `${API_BASE_URL}/training-courses/${courseId}/modules/${module.id}/quizzes/${q.id}/check`,
      {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ answerIndex: opt }),
      },
    );
    const data = await res.json();
    if (res.ok) {
      setRevealed(true);
      setCorrectIdx(data.correctIndex);
      setExplanation(data.explanation || "");
    }
  };

  const nextQ = async () => {
    if (picked === null || !revealed) return;
    const combined = [...answers, picked];

    if (idx < quizzes.length - 1) {
      setAnswers(combined);
      setIdx(idx + 1);
      setPicked(null);
      setRevealed(false);
      setCorrectIdx(null);
      setExplanation("");
      return;
    }

    setSubmitting(true);
    const res = await fetch(
      `${API_BASE_URL}/training-courses/${courseId}/modules/${module.id}/complete`,
      {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ answers: combined }),
      },
    );
    const data = await res.json();
    setSubmitting(false);
    await reload();
    if (!res.ok) return;

    const score = data.quizScore ?? 0;
    const passed = data.passed === true || data.status === "completed";

    if (data.courseCompleted && data.certificateId) {
      downloadTrainingCertificate({
        recipientName: userName,
        courseTitle: course.title,
        certificateId: data.certificateId,
        completedAt: new Date().toLocaleString(),
        score: data.overallScore ?? score,
      });
    }

    if (passed) {
      onSubmitted({
        moduleId: module.id,
        pass: true,
        score,
        text: `Passed — ${score}%`,
      });
      onNextAfterPass();
    } else {
      onSubmitted({
        moduleId: module.id,
        pass: false,
        score,
        text: `Need ${passScore}% to pass (got ${score}%)`,
      });
      void onFail();
    }
  };

  if (!visible || !quizzes.length) return null;

  return (
    <div className={`tw-panel${visible ? " tw-on" : ""}`}>
      <div className="tw-section-head">
        <div className="tw-section-icon" style={{ background: "rgba(124,58,237,.2)" }}>📝</div>
        <div>
          <div className="tw-section-title">Quiz — {module.title}</div>
          <div className="tw-section-sub">
            {quizzes.length} questions · Pass {passScore}% · Retry allowed
          </div>
        </div>
      </div>

      <div className="tw-quiz-progress">
        {quizzes.map((_, i) => (
          <div
            key={i}
            className={`tw-qp-dot${i === idx ? " tw-active" : ""}${i < idx ? " tw-done" : ""}`}
          />
        ))}
      </div>

      {banner && (
        <div className={`tw-q-result ${banner.pass ? "tw-pass" : "tw-fail"}`}>
          {banner.text}
        </div>
      )}

      {q && (
        <div className="tw-q-card">
          <div className="tw-q-num">
            Question {idx + 1} of {quizzes.length}
          </div>
          <div className="tw-q-text">{q.question}</div>
          <div className="tw-options">
            {normalizeQuizOptions(q.options).map((o, i) => {
              let cls = "tw-qopt";
              if (revealed) {
                if (i === correctIdx) cls += " tw-correct";
                else if (i === picked) cls += " tw-wrong";
              } else if (i === picked) cls += " tw-selected";
              return (
                <button
                  type="button"
                  key={i}
                  className={cls}
                  onClick={() => void pickOption(i)}
                  disabled={revealed}
                  style={{ width: "100%", cursor: revealed ? "default" : "pointer", border: "none" }}
                >
                  <div className="tw-opt-letter">{LETTERS[i] ?? i}</div>
                  <div className="tw-opt-text">{o}</div>
                  <div className="tw-opt-icon">
                    {revealed ? (i === correctIdx ? "✅" : i === picked ? "❌" : "") : ""}
                  </div>
                </button>
              );
            })}
          </div>
          {revealed && explanation && (
            <div className="tw-explanation">
              <strong>💡 Explanation:</strong> {explanation}
            </div>
          )}
        </div>
      )}

      <div className="tw-panel-nav">
        <button type="button" className="tw-btn" onClick={onBackToVideo}>
          ← Back to Video
        </button>
        <button
          type="button"
          className="tw-btn tw-btn-green"
          disabled={!revealed || submitting}
          onClick={() => void nextQ()}
        >
          {idx < quizzes.length - 1 ? "Next Question →" : "Submit Quiz ✓"}
        </button>
      </div>
    </div>
  );
}

function AnalysisPanel({
  visible,
  course,
  sortedModules,
  passScore,
  onBack,
  onCert,
}: {
  visible: boolean;
  course: CourseDetail;
  sortedModules: Mod[];
  passScore: number;
  onBack: () => void;
  onCert: () => void;
}) {
  if (!visible) return null;

  const scores = sortedModules.map((m) => m.progress?.quizScore ?? 0);
  const avg =
    scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  const insights: { type: "good" | "warn" | "bad"; em: string; h: string; p: string }[] = [];
  if (avg >= 90)
    insights.push({
      type: "good",
      em: "🌟",
      h: "Outstanding Performance",
      p: `You scored ${avg}% overall — strong understanding of the material.`,
    });
  else if (avg >= passScore)
    insights.push({
      type: "good",
      em: "✅",
      h: "Course Passed",
      p: `You achieved ${avg}% — above the ${passScore}% pass threshold.`,
    });
  else
    insights.push({
      type: "bad",
      em: "⚠️",
      h: "Pass score not reached",
      p: `Average ${avg}% — review the videos and retake quizzes where needed.`,
    });

  return (
    <div className={`tw-panel${visible ? " tw-on" : ""}`}>
      <div className="tw-section-head">
        <div className="tw-section-icon" style={{ background: "rgba(245,158,11,.2)" }}>📊</div>
        <div>
          <div className="tw-section-title">Performance Analysis</div>
          <div className="tw-section-sub">Review of your quiz results across modules</div>
        </div>
      </div>

      <div className="tw-analysis-grid">
        <div className="tw-an-card">
          <div
            className="tw-an-val"
            style={{ color: avg >= passScore ? "var(--tw-green)" : "var(--tw-amber)" }}
          >
            {avg}%
          </div>
          <div className="tw-an-label">Overall score</div>
          <div className="tw-an-sub">Across module quizzes</div>
        </div>
        <div className="tw-an-card">
          <div className="tw-an-val" style={{ color: "#60a5fa" }}>
            {course.enrollment?.status === "completed" ? "✓" : "—"}
          </div>
          <div className="tw-an-label">Course status</div>
          <div className="tw-an-sub">{course.enrollment?.status}</div>
        </div>
        <div className="tw-an-card">
          <div
            className="tw-an-val"
            style={{ color: avg >= passScore ? "var(--tw-green)" : "var(--tw-red)" }}
          >
            {avg >= passScore ? "PASSED" : "REVIEW"}
          </div>
          <div className="tw-an-label">Pass threshold</div>
          <div className="tw-an-sub">{passScore}% required per module</div>
        </div>
      </div>

      <div style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", marginBottom: 12 }}>
        SCORE PER MODULE
      </div>
      <div className="tw-video-scores">
        {sortedModules.map((m) => {
          const s = m.progress?.quizScore ?? 0;
          const col =
            s >= passScore ? "var(--tw-green)" : s >= 50 ? "var(--tw-amber)" : "var(--tw-red)";
          return (
            <div key={m.id} className="tw-vs-card">
              <div className="tw-vs-title">{m.title}</div>
              <div className="tw-vs-score" style={{ color: col }}>
                {m.quizzes?.length ? `${s}%` : "—"}
              </div>
              <div className="tw-vs-bar">
                <div className="tw-vs-bar-fill" style={{ width: `${s}%`, background: col }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="tw-q-breakdown">
        <div className="tw-qb-title">📋 Modules</div>
        {sortedModules.map((m) => (
          <div key={m.id} className="tw-qb-row">
            <div className="tw-qb-num">•</div>
            <div className="tw-qb-q">{m.title}</div>
            <div className="tw-qb-icon">{m.progress?.status === "completed" ? "✅" : "—"}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.3)", marginBottom: 12 }}>
        INSIGHTS
      </div>
      {insights.map((ins, i) => (
        <div key={i} className={`tw-insight-card tw-${ins.type}`}>
          <div className="tw-insight-em">{ins.em}</div>
          <div className="tw-insight-text">
            <h4>{ins.h}</h4>
            <p>{ins.p}</p>
          </div>
        </div>
      ))}

      <div className="tw-panel-nav">
        <button type="button" className="tw-btn" onClick={onBack}>
          ← Back
        </button>
        <button type="button" className="tw-btn tw-btn-green tw-btn-lg" onClick={onCert}>
          🏆 Get Certificate →
        </button>
      </div>
    </div>
  );
}

function CertificatePanel({
  visible,
  course,
  userName,
  sortedModules,
  onBack,
  onReset,
}: {
  visible: boolean;
  course: CourseDetail;
  userName: string;
  sortedModules: Mod[];
  onBack: () => void;
  onReset: () => void | Promise<void>;
}) {
  if (!visible) return null;

  const modWithQuiz = sortedModules.filter((m) => m.quizzes?.length);
  const scores = modWithQuiz.map((m) => m.progress?.quizScore ?? 0);
  const avg =
    scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : (course.enrollment?.overallScore ?? 0);

  const now = new Date();
  const valid = new Date(now);
  valid.setFullYear(valid.getFullYear() + 1);
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <div className={`tw-panel${visible ? " tw-on" : ""}`}>
      <div className="tw-section-head">
        <div className="tw-section-icon" style={{ background: "rgba(54,211,153,.2)" }}>🏆</div>
        <div>
          <div className="tw-section-title">Certificate of Completion</div>
          <div className="tw-section-sub">Course completed · Valid 12 months</div>
        </div>
      </div>

      <div className="tw-cert-wrap">
        <div className="tw-cert-seal">
          NordSafe
          <br />
          VERIFIED
        </div>
        <div className="tw-cert-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L4 6.5V12.5C4 17 7.5 21 12 22.5C16.5 21 20 17 20 12.5V6.5L12 2Z"
              stroke="#36D399"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 12L10.5 14L15.5 9"
              stroke="#36D399"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="tw-cert-badge">🏆</div>
        </div>
        <div className="tw-cert-label">NordSafe EHS — Certificate of Completion</div>
        <div className="tw-cert-heading">{course.title}</div>
        <div className="tw-cert-sub">This certifies that</div>
        <div className="tw-cert-name">{userName}</div>
        <div className="tw-cert-course">has successfully completed all modules and assessments for</div>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 20 }}>{course.title}</div>
        <div className="tw-cert-divider" />
        <div className="tw-cert-details">
          <div className="tw-cert-detail">
            <div className="tw-cert-detail-label">Final score</div>
            <div className="tw-cert-detail-val">{avg}%</div>
          </div>
          <div className="tw-cert-detail">
            <div className="tw-cert-detail-label">Completed</div>
            <div className="tw-cert-detail-val">
              {course.enrollment?.completedAt ? fmt(new Date(course.enrollment.completedAt)) : fmt(now)}
            </div>
          </div>
          <div className="tw-cert-detail">
            <div className="tw-cert-detail-label">Valid until</div>
            <div className="tw-cert-detail-val">{fmt(valid)}</div>
          </div>
          <div className="tw-cert-detail">
            <div className="tw-cert-detail-label">Standard</div>
            <div className="tw-cert-detail-val">{course.standard || "—"}</div>
          </div>
        </div>
        <div className="tw-cert-id">
          CERT-ID: {course.enrollment?.certificateId || "Pending completion"}
        </div>
      </div>

      <div className="tw-btn-row">
        <button
          type="button"
          className="tw-btn tw-btn-green tw-btn-lg"
          onClick={() =>
            downloadTrainingCertificate({
              recipientName: userName,
              courseTitle: course.title,
              certificateId: course.enrollment?.certificateId || "PENDING",
              completedAt: course.enrollment?.completedAt
                ? new Date(course.enrollment.completedAt).toLocaleString()
                : new Date().toLocaleString(),
              score: avg,
            })
          }
        >
          ⬇ Download PDF
        </button>
        <button
          type="button"
          className="tw-btn tw-btn-lg"
          onClick={() => {
            const id = course.enrollment?.certificateId;
            if (id) void navigator.clipboard.writeText(id);
          }}
        >
          🔗 Copy cert ID
        </button>
        <button type="button" className="tw-btn tw-btn-lg" onClick={() => void onReset()}>
          🔄 Retake course
        </button>
      </div>

      <div className="tw-panel-nav">
        <button type="button" className="tw-btn" onClick={onBack}>
          ← Analysis
        </button>
      </div>
    </div>
  );
}
