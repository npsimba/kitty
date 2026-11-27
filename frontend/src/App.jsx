import { useState, useEffect } from "react";
import {
  Check, Plus, Heart, BookOpen, CalendarDays, X, Minus, Sparkles, Trash2,
  Sprout, ArrowLeft, Pencil, Target
} from "lucide-react";
import "./App.css";

const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
};

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getWeekDates() {
  const today = new Date();
  const monday = new Date(today);
  const day = today.getDay();

  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}
function PixelKitty({ mood, onWake, followCursor = false }) {
  const visualMood = mood === "working" ? "awake" : mood;
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  const trackCursor = (event) => {
    if (!followCursor || mood === "sleeping" || mood === "drinking") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setEyeOffset({ x: Math.round(x * 4), y: Math.round(y * 3) });
  };

  const resetEyes = () => setEyeOffset({ x: 0, y: 0 });
  const eyeTransform = `translate(${eyeOffset.x} ${eyeOffset.y})`;

  return (
    <div
      className={`kitty-character ${visualMood} ${mood === "working" ? "working" : ""} ${followCursor ? "kitty-cursor-aware" : ""}`}
      onClick={onWake}
      onMouseMove={trackCursor}
      onMouseLeave={resetEyes}
      role="button"
      tabIndex={0}
      aria-label={mood === "working" ? "Kitty is in work mode" : "Kitty"}
    >
      {mood === "working" && <span className="kitty-work-mode-label">💻 Work Mode</span>}
      {mood === "sleeping" && <div className="sleep-text">z z z</div>}
      {mood === "awake" && <div className="kitty-speech">Hiii! ♡</div>}
      {mood === "drinking" && (
        <div className="kitty-speech treat-speech">Yummy milk! ♡</div>
      )}
      {mood === "happy" && (
        <div className="kitty-speech">Yay! Thank you! ♡</div>
      )}

      <svg
        viewBox="0 0 160 145"
        className="kitty-svg"
        shapeRendering="crispEdges"
      >
        <g className="kitty-tail">
          <rect x="24" y="94" width="14" height="14" fill="#E7B844" />
          <rect x="12" y="82" width="14" height="14" fill="#E7B844" />
          <rect x="8" y="68" width="14" height="14" fill="#E7B844" />
          <rect x="8" y="56" width="14" height="14" fill="#E7B844" />
        </g>

        <rect x="42" y="26" width="24" height="24" fill="#E9BC4D" />
        <rect x="94" y="26" width="24" height="24" fill="#E9BC4D" />
        <rect x="48" y="32" width="12" height="12" fill="#F2B6B4" />
        <rect x="100" y="32" width="12" height="12" fill="#F2B6B4" />

        <rect x="36" y="38" width="88" height="66" fill="#F5D36D" />
        <rect x="30" y="50" width="100" height="48" fill="#F5D36D" />
        <rect x="42" y="32" width="76" height="72" fill="#F5D36D" />

        <rect x="42" y="76" width="18" height="12" fill="#F4B6AD" />
        <rect x="100" y="76" width="18" height="12" fill="#F4B6AD" />

        {mood === "sleeping" ? (
          <>
            <rect x="54" y="64" width="18" height="5" fill="#76533B" />
            <rect x="88" y="64" width="18" height="5" fill="#76533B" />
          </>
        ) : (
          <>
            <g className="kitty-eyes" transform={eyeTransform}>
              <rect
                x="56"
                y="62"
                width="12"
                height={mood === "drinking" ? 5 : 14}
                fill="#76533B"
              />
              <rect
                x="90"
                y="62"
                width="12"
                height={mood === "drinking" ? 5 : 14}
                fill="#76533B"
              />

              {mood !== "drinking" && (
                <>
                  <rect x="58" y="64" width="5" height="5" fill="#FFFFFF" />
                  <rect x="92" y="64" width="5" height="5" fill="#FFFFFF" />
                </>
              )}
            </g>
          </>
        )}

        <rect x="74" y="78" width="10" height="7" fill="#B77E75" />
        <rect x="74" y="85" width="5" height="5" fill="#76533B" />
        <rect x="79" y="85" width="5" height="5" fill="#76533B" />

        <rect x="44" y="100" width="72" height="30" fill="#F5D36D" />
        <rect x="36" y="108" width="88" height="20" fill="#F5D36D" />
        <rect x="44" y="122" width="20" height="10" fill="#FFF0C1" />
        <rect x="96" y="122" width="20" height="10" fill="#FFF0C1" />
        <rect x="60" y="108" width="40" height="18" fill="#FFF0C1" />
      </svg>

      {mood === "drinking" && (
        <div className="milk-bowl">
          <div className="bowl-milk">~~~~</div>
          <div className="bowl-body">▰▰▰</div>
        </div>
      )}

      {mood === "happy" && (
        <div className="kitty-sparkles">✦ ♡ ✦</div>
      )}
    </div>
  );
}

function WindowBar({ title }) {
  return (
    <div className="window-bar">
      <span>{title}</span>
      <div className="window-controls">
        <Minus size={13} />
        <X size={13} />
      </div>
    </div>
  );
}
function KittyPomodoro({ seconds, running, onStart, onReset, onDurationChange, duration }) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return (
    <section className="kitty-pomodoro window">
      <WindowBar title="♡ tomato focus" />
      <div className="pomodoro-content tomato-focus-content">
        <span className="tiny-label">A LITTLE FOCUS TIME ✿</span>
        <h2>Study with Kitty</h2>
        <div className={`pixel-tomato ${running ? "tomato-running" : ""} ${seconds === 0 ? "tomato-finished" : ""}`} aria-label="Pixel tomato timer">
          <div className="tomato-leaf leaf-one"/><div className="tomato-leaf leaf-two"/><div className="tomato-leaf leaf-three"/>
          <div className="tomato-body"><span className="tomato-shine"/><span className="tomato-timer">{mins}:{secs}</span></div>
          <div className="tomato-hand">♡</div>
        </div>
        <p>{seconds === 0 ? "Focus session complete! You did great! ♡" : running ? "You're doing great — keep going!" : "Ready for a tiny focus session?"}</p>
        {!running && seconds === duration * 60 && <div className="tomato-duration"><label htmlFor="focus-duration">Minutes</label><select id="focus-duration" value={duration} onChange={(e) => onDurationChange(Number(e.target.value))}><option value={5}>5</option><option value={15}>15</option><option value={25}>25</option><option value={30}>30</option><option value={45}>45</option><option value={60}>60</option></select></div>}
        <div className="pomodoro-buttons"><button onClick={onStart}>{running ? "Pause" : seconds === 0 ? "Start again" : "Start focus"}</button><button onClick={onReset}>Reset</button></div>
      </div>
    </section>
  );
}

function KittyCalendar({ subjects, onClose }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Make the calendar start on Monday
  const startingDay = (firstDay.getDay() + 6) % 7;

  const todayKey = getDateKey(new Date());
  const selectedKey = getDateKey(selectedDate);

  const deadlineSubjects = subjects.filter((subject) => subject.deadline);

  const calendarDays = [];

  for (let i = 0; i < startingDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(new Date(year, month, day));
  }

  const selectedDeadlines = deadlineSubjects.filter(
    (subject) => subject.deadline === selectedKey
  );

  function previousMonth() {
    setCurrentMonth(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setCurrentMonth(new Date(year, month + 1, 1));
  }

  function goToToday() {
    const today = new Date();
    setCurrentMonth(today);
    setSelectedDate(today);
  }

  return (
    <div className="kitty-calendar-overlay" onClick={onClose}>
      <div
        className="kitty-calendar-modal"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Calendar Header */}
        <div className="kitty-calendar-header">
          <div>
            <span className="calendar-mini-label">
              ♡ YOUR LITTLE PLANNER ♡
            </span>

            <h2>My calendar</h2>
          </div>

          <button
            className="calendar-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Month Navigation */}
        <div className="calendar-month-navigation">
          <button onClick={previousMonth}>‹</button>

          <h3>
            {currentMonth.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </h3>

          <button onClick={nextMonth}>›</button>
        </div>

        <button className="calendar-today-button" onClick={goToToday}>
          ♡ Jump to today
        </button>

        {/* Weekdays */}
        <div className="calendar-grid">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            )
          )}

          {/* Calendar Dates */}
          {calendarDays.map((date, index) => {
            if (!date) {
              return (
                <div
                  className="calendar-empty"
                  key={`empty-${index}`}
                />
              );
            }

            const dateKey = getDateKey(date);

            const dayDeadlines = deadlineSubjects.filter(
              (subject) => subject.deadline === dateKey
            );

            const isToday = dateKey === todayKey;
            const isSelected = dateKey === selectedKey;

            const isPast = dateKey < todayKey;

            return (
              <button
                key={dateKey}
                className={[
                  "calendar-date",
                  isToday ? "calendar-today" : "",
                  isSelected ? "calendar-selected" : "",
                  isPast ? "calendar-past" : "",
                  dayDeadlines.length ? "calendar-has-deadline" : "",
                ].join(" ")}
                onClick={() => setSelectedDate(date)}
              >
                <span>{date.getDate()}</span>

                {dayDeadlines.length > 0 && (
                  <span className="calendar-dots">
                    {dayDeadlines.slice(0, 3).map((subject, dotIndex) => (
                      <span
                        key={`${subject.id}-${dotIndex}`}
                        className={`calendar-dot calendar-dot-${dotIndex % 4}`}
                      />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Day */}
        <div className="calendar-selected-info">
          <h3>
            ♡{" "}
            {selectedDate.toLocaleDateString("en-US", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </h3>

          {selectedDeadlines.length === 0 ? (
            <p className="calendar-no-deadlines">
              No deadlines today! A little breathing room ♡
            </p>
          ) : (
            <div className="calendar-deadline-list">
              {selectedDeadlines.map((subject, index) => (
                <div
                  className={`calendar-deadline-item deadline-color-${index % 4}`}
                  key={subject.id}
                >
                  <span>✦</span>
                  <span>{subject.name}</span>
                  <span className="deadline-tag">Due today!</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="calendar-legend">
          <span><i className="legend-dot legend-purple" /> Deadline</span>
          <span><i className="legend-dot legend-pink" /> Today</span>
        </div>

      </div>
    </div>
  );
}

const normalizeProfileName = (value) => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
const emptyProfile = () => ({ subjects: [], tasks: [], note: "Remember: little steps every day! ♡", treatCount: 0 });
const profileFromLegacy = () => ({
  subjects: read("kitty-subjects", []),
  tasks: read("kitty-tasks", []),
  note: read("kitty-note", "Remember: little steps every day! ♡"),
  treatCount: read("kitty-treats", 0),
});

function App() {
  const storedProfiles = read("kitty-profiles", {});
  const legacyName = read("kitty-name", "") || (() => {
    try {
      return (localStorage.getItem("kitty-name") || "").replace(/^\"|\"$/g, "");
    } catch {
      return "";
    }
  })();
  const legacyKey = normalizeProfileName(legacyName);
  const migratedProfiles = storedProfiles && typeof storedProfiles === "object" ? { ...storedProfiles } : {};
  if (legacyKey && !migratedProfiles[legacyKey]) migratedProfiles[legacyKey] = profileFromLegacy();

  // Always show the name-entry screen on a fresh page load. Profile data is still saved locally.
  const [profiles, setProfiles] = useState(migratedProfiles);
  const [activeProfileKey, setActiveProfileKey] = useState("");
  const [route, setRoute] = useState("page");
  const [name, setName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [pomodoroDuration, setPomodoroDuration] = useState(25);
  const [pomodoroSeconds, setPomodoroSeconds] = useState(25 * 60);
  const [pomodoroRunning, setPomodoroRunning] = useState(false);

  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [quickTask, setQuickTask] = useState("");
  const [note, setNote] = useState("Remember: little steps every day! ♡");
  const [kittyMood, setKittyMood] = useState("sleeping");
  const [treatKittyMood, setTreatKittyMood] = useState("sleeping");
  const [treatCount, setTreatCount] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [showGoals, setShowGoals] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [subjectName, setSubjectName] = useState("");
  const [subjectTopics, setSubjectTopics] = useState("");
  const [subjectDeadline, setSubjectDeadline] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Keep up to six unfinished tasks in the queue, following subject/topic order.
  function refillTaskQueue(currentTasks, currentSubjects) {
    const pendingCount = currentTasks.filter((task) => !task.done && !task.skipped).length;
    if (pendingCount >= 6) return currentTasks;

    const queuedTopicKeys = new Set(
      currentTasks
        .filter((task) => task.subjectId && task.topicId)
        .map((task) => `${task.subjectId}:${task.topicId}`)
    );

    const additions = [];
    let remainingSlots = 6 - pendingCount;

    for (const subject of currentSubjects) {
      for (const topic of subject.topics || []) {
        if (remainingSlots <= 0) break;
        if (topic.done || topic.skipQueue) continue;

        const key = `${subject.id}:${topic.id}`;
        if (queuedTopicKeys.has(key)) continue;

        additions.push({
          id: topic.id,
          title: topic.title,
          subject: subject.name,
          subjectId: subject.id,
          topicId: topic.id,
          done: false,
          completedAt: null,
          completedDate: null,
        });
        queuedTopicKeys.add(key);
        remainingSlots -= 1;
      }
      if (remainingSlots <= 0) break;
    }

    return additions.length ? [...currentTasks, ...additions] : currentTasks;
  }

  // Two simple routes: /page is name entry, /main is the dashboard.
  // A fresh reload always starts at /page; profile data remains saved locally.
  useEffect(() => {
    if (window.location.pathname !== "/page") {
      window.history.replaceState({}, "", "/page");
    }
    setRoute("page");
    const onPopState = () => {
      if (window.location.pathname === "/page") {
        setRoute("page");
        setActiveProfileKey("");
        setName("");
        setNameInput("");
      } else {
        // Never expose a profile on direct navigation without entering its name.
        window.history.replaceState({}, "", "/page");
        setRoute("page");
        setActiveProfileKey("");
        setName("");
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Every profile has its own subjects, quests, notes and treats. Name-only profiles are local to this browser.
  useEffect(() => {
    localStorage.setItem("kitty-profiles", JSON.stringify(profiles));
  }, [profiles]);
  useEffect(() => {
    if (!activeProfileKey) return;
    setTasks((currentTasks) => refillTaskQueue(currentTasks, subjects));
  }, [activeProfileKey, subjects, tasks]);

  useEffect(() => {
    if (!activeProfileKey) return;
    localStorage.setItem("kitty-active-profile", activeProfileKey);
    localStorage.setItem("kitty-name", JSON.stringify(name));
    localStorage.setItem("kitty-subjects", JSON.stringify(subjects));
    localStorage.setItem("kitty-tasks", JSON.stringify(tasks));
    localStorage.setItem("kitty-note", JSON.stringify(note));
    localStorage.setItem("kitty-treats", JSON.stringify(treatCount));
    setProfiles((previous) => ({
      ...previous,
      [activeProfileKey]: { name, subjects, tasks, note, treatCount },
    }));
  }, [activeProfileKey, name, subjects, tasks, note, treatCount]);

  useEffect(() => {
    if (!pomodoroRunning) return;
    const timer = setInterval(() => {
      setPomodoroSeconds((current) => {
        if (current <= 1) {
          setPomodoroRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [pomodoroRunning]);

  function switchProfile(rawName) {
    const cleanName = String(rawName || "").trim().replace(/\s+/g, " ");
    const key = normalizeProfileName(cleanName);
    if (!key) return;
    window.history.pushState({}, "", "/main");
    setRoute("main");
    if (key === activeProfileKey) {
      setName(cleanName);
      setNameInput("");
      setShowProfileEdit(false);
      return;
    }
    // Save the profile we're leaving, then restore or initialize the one we're entering.
    if (activeProfileKey) {
      setProfiles((previous) => ({
        ...previous,
        [activeProfileKey]: { name, subjects, tasks, note, treatCount },
      }));
    }
    const nextProfile = profiles[key] || emptyProfile();
    setProfiles((previous) => previous[key] ? previous : ({ ...previous, [key]: { name: cleanName, ...emptyProfile() } }));
    setActiveProfileKey(key);
    setName(profiles[key]?.name || cleanName);
    setSubjects(nextProfile.subjects || []);
    setTasks(nextProfile.tasks || []);
    setNote(nextProfile.note ?? "Remember: little steps every day! ♡");
    setTreatCount(nextProfile.treatCount || 0);
    setKittyMood("sleeping");
    setPomodoroRunning(false);
    setPomodoroDuration(25);
    setPomodoroSeconds(25 * 60);
    setNameInput("");
    setShowProfileEdit(false);
    setShowGoals(false);
    setShowCalendar(false);
    setQuickTask("");
  }

  function returnToNameScreen() {
    window.history.pushState({}, "", "/page");
    setRoute("page");
    if (activeProfileKey) {
      setProfiles((previous) => ({
        ...previous,
        [activeProfileKey]: { name, subjects, tasks, note, treatCount },
      }));
    }
    setActiveProfileKey("");
    setName("");
    setNameInput("");
    setShowProfileEdit(false);
    setShowGoals(false);
    setShowCalendar(false);
    setPomodoroRunning(false);
    setQuickTask("");
    setKittyMood("sleeping");
  }

  useEffect(() => {
    if (!activeProfileKey) return;
    if (tasks.some((task) => !task.done)) setKittyMood("working");
    else setKittyMood("sleeping");
  }, [activeProfileKey, tasks]);

  const finished = tasks.filter((t) => t.done).length;
  const total = tasks.length;

  const percentage = total
    ? Math.round((finished / total) * 100)
    : 0;

  const todayKey = getDateKey(new Date());

  const completedDates = [
    ...new Set(
      tasks
        .filter((task) => task.done)
        .map((task) => {
          if (task.completedDate) return task.completedDate;

          if (task.completedAt) {
            return getDateKey(new Date(task.completedAt));
          }

          return null;
        })
        .filter(Boolean)
    ),
  ];

  let streak = 0;
  let checkDate = new Date();

  if (!completedDates.includes(todayKey)) {
    checkDate.setDate(checkDate.getDate() - 1);
  }

  while (completedDates.includes(getDateKey(checkDate))) {
    streak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
    function createHearts() {
      const spawned = Array.from({ length: 5 }, (_, i) => ({
        id: Date.now() + Math.random() + i,
        left: 35 + Math.random() * 40,
        delay: Math.random() * 0.35,
        type: ["♥", "♡", "♥", "❤", "♡"][i],
      }));

      setHearts((prev) => [...prev, ...spawned]);

      setTimeout(() => {
        setHearts((prev) =>
          prev.filter((h) => !spawned.some((s) => s.id === h.id))
        );
      }, 2400);
    }

    function addQuickTask() {
      if (!quickTask.trim()) return;

      const newTask = {
        id: Date.now(),
        title: quickTask.trim(),
        subject: "Quick task",
        done: false,
        completedAt: null,
        completedDate: null,
      };

      setTasks((prev) => [...prev, newTask]);
      setQuickTask("");
    }

    function toggleTask(id) {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;

      const completing = !task.done;

     setTasks((prev) =>
       prev.map((t) =>
         t.id === id
           ? {
               ...t,
               done: completing,
               completedAt: completing ? new Date().toISOString() : null,
               completedDate: completing ? getDateKey(new Date()) : null,
             }
           : t
       )
     );
      if (task.topicId) {
        setSubjects((prev) =>
          prev.map((s) =>
            s.id === task.subjectId
              ? {
                  ...s,
                  topics: s.topics.map((topic) =>
                    topic.id === task.topicId
                      ? { ...topic, done: completing }
                      : topic
                  ),
                }
              : s
          )
        );
      }

      if (completing) {
        setTreatCount((v) => v + 1);
        setTreatKittyMood("drinking");
        createHearts();
        setTimeout(() => setTreatKittyMood("happy"), 1800);
        setTimeout(() => setTreatKittyMood("awake"), 3500);
      } else {
        setKittyMood("awake");
      }
    }


function saveEditedName() {
  if (nameInput.trim()) switchProfile(nameInput);
}

function saveSubject(e) {
  e.preventDefault();

  if (!subjectName.trim() || !subjectTopics.trim()) {
    return;
  }

  const topicNames = subjectTopics
    .split("\n")
    .map((t) => t.trim())
    .filter(Boolean);

  const existing = editingId
    ? subjects.find((s) => s.id === editingId)
    : null;

  const newSubject = {
    id: editingId || Date.now(),
    name: subjectName.trim(),
    deadline: subjectDeadline || "",
    topics: topicNames.map((title, i) => {
      const old = existing?.topics?.find(
        (t) => t.title === title
      );

      return old || {
        id: Date.now() + i + Math.random(),
        title,
        done: false,
      };
    }),
  };

  setSubjects((prev) =>
    editingId
      ? prev.map((s) =>
          s.id === editingId ? newSubject : s
        )
      : [...prev, newSubject]
  );

  setTasks((prev) => {
    const oldSubjectTasks = prev.filter((t) => t.subjectId === newSubject.id);
    const otherTasks = prev.filter((t) => t.subjectId !== newSubject.id);
    const topicById = new Map(newSubject.topics.map((topic) => [topic.id, topic]));

    // Preserve completed state, timestamps, and existing task IDs for topics still present.
    const updatedOldTasks = oldSubjectTasks
      .filter((task) => topicById.has(task.topicId))
      .map((task) => {
        const topic = topicById.get(task.topicId);
        return {
          ...task,
          title: topic.title,
          subject: newSubject.name,
          done: topic.done || task.done,
          completedAt: task.done ? task.completedAt : (topic.done ? task.completedAt || new Date().toISOString() : null),
          completedDate: task.done ? task.completedDate : (topic.done ? task.completedDate || getDateKey(new Date()) : null),
        };
      });

    const presentTopicIds = new Set(updatedOldTasks.map((task) => task.topicId));
    const availableSlots = Math.max(0, 3 - updatedOldTasks.length);
    const addedTasks = newSubject.topics
      .filter((topic) => !topic.done && !presentTopicIds.has(topic.id))
      .slice(0, availableSlots)
      .map((topic) => ({
        id: topic.id,
        title: topic.title,
        subject: newSubject.name,
        subjectId: newSubject.id,
        topicId: topic.id,
        done: false,
        completedAt: null,
        completedDate: null,
      }));

    return [...otherTasks, ...updatedOldTasks, ...addedTasks];
  });

  setSubjectName("");
  setSubjectTopics("");
  setSubjectDeadline("");
  setEditingId(null);
  setShowAddSubject(false);
}

    function editSubject(s) {
      setEditingId(s.id);
      setSubjectName(s.name);
      setSubjectDeadline(s.deadline || "");
      setSubjectTopics((s.topics || []).map((t) => t.title).join("\n"));
      setShowAddSubject(true);
    }

    function deleteSubject(id) {
      setSubjects((prev) => prev.filter((s) => s.id !== id));
      setTasks((prev) => prev.filter((t) => t.subjectId !== id));
    }

    function deleteTask(id) {
      const taskToRemove = tasks.find((task) => task.id === id);
      setTasks((prev) => prev.filter((t) => t.id !== id));

      if (taskToRemove?.subjectId && taskToRemove?.topicId) {
        setSubjects((prev) =>
          prev.map((subject) =>
            subject.id === taskToRemove.subjectId
              ? {
                  ...subject,
                  topics: subject.topics.map((topic) =>
                    topic.id === taskToRemove.topicId
                      ? { ...topic, skipQueue: true }
                      : topic
                  ),
                }
              : subject
          )
        );
      }
    }

    function addTopicToDaily(subjectId) {
      const subject = subjects.find((s) => s.id === subjectId);
      if (!subject) return;

      setSubjects((prev) =>
        prev.map((s) =>
          s.id === subject.id
            ? { ...s, topics: s.topics.map((topic) => ({ ...topic, skipQueue: false })) }
            : s
        )
      );

      setTasks((prev) => {
        const existingTopicIds = new Set(
          prev.filter((t) => t.subjectId === subject.id).map((t) => t.topicId)
        );

        const newTasks = (subject.topics || [])
          .filter((topic) => !topic.done && !existingTopicIds.has(topic.id))
          .map((topic) => ({
            id: Date.now() + Math.random(),
            title: topic.title,
            subject: subject.name,
            subjectId: subject.id,
            topicId: topic.id,
            done: false,
          }));

        return [...prev, ...newTasks];
      });
    }

    function wakeKitty() {
      setKittyMood((m) => (m === "sleeping" ? "awake" : m));
    }

    function saveName() {
      if (nameInput.trim()) switchProfile(nameInput);
    }

    function openGoals() {
      setShowGoals(true);
      setShowAddSubject(false);
    }

    // First-time welcome screen
    if (!name || route === "page") {
      return (
        <div className="kitty-world kitty-onboarding">
          <div className="sky">
            <span className="cloud cloud-one">☁</span>
            <span className="cloud cloud-two">☁</span>
            <span className="cloud cloud-three">☁</span>
            <span className="cloud cloud-four">☁</span>
            <span className="cloud cloud-five">☁</span>
            <span className="cloud cloud-six">☁</span>
            <span className="sky-stars">
              ✦　·　✧　　·　✦　·　✧
            </span>
          </div>

          <main className="welcome-setup window">
            <WindowBar title="♡ a little welcome" />

            <div className="welcome-setup-inner">
              <PixelKitty
                mood={kittyMood}
                onWake={wakeKitty}
              />
              <span className="tiny-label">
                A LITTLE WORLD JUST FOR YOU
              </span>

              <h1>
                Hi! I'm Kitty <span>♡</span>
              </h1>

              <p>
                Let's grow your little learning garden together.
              </p>

              <label htmlFor="kitty-name">
                What should I call you?
              </label>

              <input
                id="kitty-name"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your name..."
                onKeyDown={(e) =>
                  e.key === "Enter" && saveName()
                }
                autoFocus
              />

              <button
                className="kitty-primary"
                onClick={saveName}
              >
                Let's get started ♡
              </button>

              <small>
                Your name opens your own little world on this browser. ♡
              </small>
            </div>
          </main>
        </div>
      );
    }
  return (
    <div className="kitty-world">

      {/* Floating hearts */}
      <div className="heart-effects">
        {hearts.map(h => (
          <span
            key={h.id}
            className="floating-heart"
            style={{
              left: `${h.left}%`,
              animationDelay: `${h.delay}s`
            }}
          >
            {h.type}
          </span>
        ))}
      </div>

      {/* Background sky */}
      <div className="sky">
        <span className="cloud cloud-one">☁</span>
        <span className="cloud cloud-two">☁</span>
        <span className="cloud cloud-three">☁</span>
        <span className="cloud cloud-four">☁</span>
        <span className="cloud cloud-five">☁</span>
        <span className="cloud cloud-six">☁</span>
        <span className="sky-stars">✦　·　✧　　·　✦　·　✧</span>
      </div>

      {/* Desktop Header */}
      <header className="desktop-header">

        <div className="logo">
          <span>KITTY</span>
          <small>your tiny life companion ♡</small>
        </div>

        <div className="desktop-date">
          ♡ {today} ♡
        </div>

        <div className="desktop-icons">
          <button title="My goals" onClick={openGoals}>
            <Target size={17} />
          </button>

          <button title="Subjects" onClick={openGoals}>
            <BookOpen size={17} />
          </button>

          <button
            title="Cute Calendar"
            onClick={() => setShowCalendar(true)}
          >
            <CalendarDays size={17} />
          </button>
        </div>

      </header>

      {/* Main Desktop */}
      <main className="desktop">

        {/* Welcome Window */}
        <section className="welcome-window window">

          <WindowBar title="♡ welcome" />

          <div className="welcome-content">

            <div className="welcome-text">

              <span className="tiny-label">
                A NEW DAY, A NEW LITTLE CHANCE ✿
              </span>

              <h1>
                hello, {name}! <span>♡</span>
              </h1>
              <button className="profile-edit-button" onClick={() => { setNameInput(name); setShowProfileEdit(true); }}>✎</button>

              <p>We don't have to do everything.</p>

              <p>We just have to do a little something today.</p>

              <div className="welcome-progress">
                <span>Today's progress</span>
                <strong>{percentage}%</strong>
              </div>

              <button className="garden-link" onClick={openGoals}>
                🌱 My learning garden
                <span>({subjects.length} subjects)</span>
              </button>

            </div>

            <PixelKitty
              mood={tasks.some((task) => !task.done) ? "working" : kittyMood}
              onWake={wakeKitty}
              followCursor
            />

          </div>

        </section>

        {/* Daily Quests Window */}
        <section className="quest-window window">

          <WindowBar title="✧ daily quests" />

          <div className="quest-content">

            <div className="quest-heading">

              <div>
                <span className="tiny-label">
                  YOUR LITTLE TO-DO WORLD
                </span>

                <h2>Today's quests</h2>
              </div>

              <div className="quest-counter">
                {finished}/{total}
              </div>

            </div>

            {/* Progress bar */}
            <div className="quest-progress">
              <div
                className="quest-progress-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <p className="progress-caption">
              {total === 0
                ? "Your garden is quiet. Plant a goal to begin! ♡"
                : percentage === 100
                ? "You did it! Kitty is so proud! ♡"
                : "Tiny steps still count. Keep going!"
              }
            </p>

            {/* Tasks */}
            <div className="quest-list">

              {tasks
                .filter((task) => !task.done && !task.skipped)
                .sort((a, b) => {
                  const subjectIndexA = subjects.findIndex((subject) => subject.id === a.subjectId);
                  const subjectIndexB = subjects.findIndex((subject) => subject.id === b.subjectId);
                  if (subjectIndexA !== subjectIndexB) {
                    if (subjectIndexA === -1) return 1;
                    if (subjectIndexB === -1) return -1;
                    return subjectIndexA - subjectIndexB;
                  }
                  const subjectA = subjects[subjectIndexA];
                  const subjectB = subjects[subjectIndexB];
                  const topicIndexA = subjectA?.topics?.findIndex((topic) => topic.id === a.topicId) ?? -1;
                  const topicIndexB = subjectB?.topics?.findIndex((topic) => topic.id === b.topicId) ?? -1;
                  if (topicIndexA !== topicIndexB && topicIndexA !== -1 && topicIndexB !== -1) {
                    return topicIndexA - topicIndexB;
                  }
                  return 0;
                })
                .slice(0, 6)
                .map(task => (
                <div
                  key={task.id}
                  className="quest-item"
                >

                  <button
                    className="task-toggle"
                    onClick={() => toggleTask(task.id)}
                  >

                    <span className="quest-checkbox">
                      {task.done && <Check size={14} />}
                    </span>

                    <span className="quest-info">

                      <span className="quest-title">
                        {task.title}
                      </span>

                      <span className="quest-subject">
                        {task.subject}
                      </span>

                    </span>

                    <span className="quest-heart">
                      {task.done ? "♥" : "♡"}
                    </span>

                  </button>

                  <button
                    className="delete-task"
                    title="Remove from today's quests"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 size={13} />
                  </button>

                </div>
              ))}

            </div>

            {/* Add Tasks */}
            <button className="add-quest" onClick={openGoals}>

              <Plus size={15} />

              {tasks.length
                ? "Manage goals & add quests"
                : "Plant your first goal 🌱"
              }

            </button>

          </div>

        </section>
                {/* Focus timer */}
                <KittyPomodoro
                  seconds={pomodoroSeconds}
                  running={pomodoroRunning}
                  duration={pomodoroDuration}
                  onDurationChange={(minutes) => { setPomodoroDuration(minutes); setPomodoroSeconds(minutes * 60); }}
                  onStart={() => setPomodoroRunning((running) => !running)}
                  onReset={() => { setPomodoroRunning(false); setPomodoroSeconds(pomodoroDuration * 60); }}
                />

                {/* Sticky Note Window */}
                <section className="note-window window">

                  <WindowBar title="♡ sticky notes" />

                  <div className="note-content">

                    <span className="tiny-label">
                      A LITTLE NOTE TO YOURSELF ✿
                    </span>

                    <textarea
                      className="sticky-note"
                      placeholder="Write a little reminder for yourself... ♡"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />

                    <div className="note-footer">
                      <span>your thoughts are safe here ♡</span>
                      <span>autosaved ✧</span>
                    </div>

                  </div>

                </section>


                {/* Progress Window */}
                <section className="stats-window window">

                  <WindowBar title="✧ progress report" />

                  <div className="stats-content">

                    <span className="tiny-label">
                      LOOK HOW FAR YOU'VE COME
                    </span>

                    <div className="stats-grid">

                      <div className="stat-card">
                        <span className="stat-icon">🌸</span>
                        <strong>{subjects.length}</strong>
                        <small>Subjects</small>
                      </div>

                      <div className="stat-card">
                        <span className="stat-icon">📖</span>
                        <strong>{finished}</strong>
                        <small>Quests done</small>
                      </div>

                      <div className="stat-card">
                        <span className="stat-icon">♡</span>
                        <strong>{percentage}%</strong>
                        <small>Today's progress</small>
                      </div>

                      <div className="stat-card">
                        <span className="stat-icon">🥛</span>
                        <strong>{treatCount}</strong>
                        <small>Kitty treats</small>
                      </div>

                    </div>

                  </div>

                </section>
                {/* STREAK CARD */}
                <section className="kitty-streak-card">
                  <div className="streak-icon">🔥</div>
                  <div>
                    <h3>{streak} day{streak !== 1 ? "s" : ""} streak!</h3>
                    <p>
                      {streak === 0
                        ? "Complete a task today to start your streak!"
                        : "You're showing up for yourself. Keep going!"}
                    </p>
                  </div>
                </section>
                {/* TODAY'S FOCUS */}
                <section className="kitty-focus-card">
                  <h3>🌷 Today's Focus</h3>

                  <div className="focus-numbers">
                    <span>{tasks.filter((task) => task.done).length}</span>
                    <span> / {tasks.length}</span>
                  </div>

                  <p>tasks completed today</p>

                  <div className="focus-progress-track">
                    <div
                      className="focus-progress-fill"
                      style={{
                        width: `${
                          tasks.length === 0
                            ? 0
                            : (tasks.filter((task) => task.done).length / tasks.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                </section>

                {/* UPCOMING DEADLINES */}
                <section className="kitty-deadlines-card">
                  <h3>📅 Upcoming deadlines</h3>

                  {subjects.filter((subject) => subject.deadline).length === 0 ? (
                    <p>No deadlines added yet. Enjoy your free time! ♡</p>
                  ) : (
                    subjects
                      .filter((subject) => subject.deadline)
                      .sort(
                        (a, b) =>
                          new Date(a.deadline) - new Date(b.deadline)
                      )
                      .map((subject) => (
                        <div className="deadline-item" key={subject.id}>
                          <span>{subject.name}</span>
                          <span>
                            {new Date(subject.deadline).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                            })}
                          </span>
                        </div>
                      ))
                  )}
                </section>

                {/* QUICK ADD */}
                <section className="kitty-quick-add">
                  <h3>✨ Quick add a task</h3>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addQuickTask();
                    }}
                    className="quick-add-form"
                  >
                    <input
                      type="text"
                      placeholder="What do you want to do today?"
                      value={quickTask}
                      onChange={(e) => setQuickTask(e.target.value)}
                    />

                    <button type="submit">＋ Add</button>
                  </form>
                </section>

               {/* Weekly Progress Window */}
               <section className="weekly-window window">

                 <WindowBar title="♡ weekly progress" />

                 <div className="weekly-content">

                   <span className="tiny-label">
                     LITTLE STEPS EVERY DAY
                   </span>

                   <h2>This week ✧</h2>

                   <div className="weekly-chart">

                     {getWeekDates().map((date) => {

                       const dateKey = getDateKey(date);
                       const todayKey = getDateKey(new Date());

                       const completedCount = tasks.filter((task) => {
                         if (!task.done) return false;

                         if (task.completedDate) {
                           return task.completedDate === dateKey;
                         }

                         if (task.completedAt) {
                           return getDateKey(new Date(task.completedAt)) === dateKey;
                         }

                         return false;
                       }).length;

                       const maxTasks = Math.max(
                         1,
                         ...getWeekDates().map((day) => {
                           const key = getDateKey(day);

                           return tasks.filter((task) => {
                             if (!task.done) return false;

                             if (task.completedDate) {
                               return task.completedDate === key;
                             }

                             if (task.completedAt) {
                               return getDateKey(new Date(task.completedAt)) === key;
                             }

                             return false;
                           }).length;
                         })
                       );

                       const barHeight = completedCount === 0
                         ? 5
                         : Math.max(12, (completedCount / maxTasks) * 100);

                       const isToday = dateKey === todayKey;

                       return (
                         <div className="chart-column" key={dateKey}>

                           <div className="chart-bar-wrapper">
                             <div
                               className={`chart-bar ${isToday ? "today-bar" : ""}`}
                               style={{ height: `${barHeight}%` }}
                             />
                           </div>

                           <span className={`chart-day ${isToday ? "today-day" : ""}`}>
                             {date.toLocaleDateString("en-US", {
                               weekday: "short"
                             })}
                           </span>

                           <span className="chart-date">
                             {date.getDate()}
                           </span>

                           <span className="chart-count">
                             {completedCount}
                           </span>

                         </div>
                       );
                     })}

                   </div>
                 </div>
               </section>


                {/* Kitty Treat Window */}
                <section className="treat-window window">

                  <WindowBar title="♡ kitty care" />

                  <div className="treat-content">

                    <div className="treat-kitty">
                      <PixelKitty
                        mood={treatKittyMood}
                        onWake={() => setTreatKittyMood((m) => m === "sleeping" ? "awake" : "sleeping")}
                      />
                    </div>

                    <div className="treat-text">

                      <span className="tiny-label">
                        YOUR LITTLE STUDY BUDDY
                      </span>

                      <h2>Take care of kitty ♡</h2>

                      <p>
                        Every time you complete a quest,
                        kitty gets a little treat!
                      </p>

                      <div className="treat-count">
                        🥛 Milk treats collected: <strong>{treatCount}</strong>
                      </div>

                      <button
                        className="treat-button"
                        onClick={wakeKitty}
                      >
                        <Heart size={14} />
                        Give kitty some love
                      </button>

                    </div>

                  </div>

                </section>


              </main>


              {/* Desktop Bottom Bar */}
              <footer className="desktop-footer">

                <span>♡ KITTY OS</span>

                <span>
                  made with ♡ by NP
                </span>

                <span>
                  {finished} quests completed
                </span>

              </footer>
                    {showProfileEdit && (
                      <div className="modal-overlay" onClick={() => setShowProfileEdit(false)}>
                        <div className="profile-modal window" onClick={(e) => e.stopPropagation()}>
                          <WindowBar title="♡ edit profile" />
                          <button className="modal-close" onClick={() => setShowProfileEdit(false)}><X size={18} /></button>
                          <div className="profile-modal-content">
                            <h2>Switch your Kitty profile ♡</h2>
                            <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} autoFocus onKeyDown={(e) => e.key === "Enter" && saveEditedName()} />
                            <small>Enter a name to open its saved world, or start a fresh one.</small>
                            <button className="kitty-primary" onClick={saveEditedName}>Open this world</button>
                            <button className="profile-return-button" onClick={returnToNameScreen}>← Back to name screen</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Goals Modal */}
                    {showGoals && (
                      <div className="modal-overlay">

                        <div className="goals-modal window">

                          <WindowBar title="♡ my learning garden" />

                          <button
                            className="modal-close"
                            onClick={() => setShowGoals(false)}
                          >
                            <X size={18} />
                          </button>

                          <div className="modal-content">

                            <span className="tiny-label">
                              GROW AT YOUR OWN PACE ✿
                            </span>

                            <h2>My learning garden 🌱</h2>

                            <p className="modal-description">
                              Add subjects, topics and little goals.
                              Kitty will help you keep track!
                            </p>


                            {/* Add / Edit Subject Form */}
                            <form onSubmit={saveSubject} className="subject-form">

                              <label>
                                Subject name
                              </label>

                              <input
                                type="text"
                                placeholder="e.g. Java, Python, SQL..."
                                value={subjectName}
                                onChange={(e) => setSubjectName(e.target.value)}
                                required
                              />

                              <label>
                                Topics (one topic per line)
                              </label>

                              <textarea
                                placeholder={"Arrays\nStrings\nMethods\nOOP"}
                                value={subjectTopics}
                                onChange={(e) => setSubjectTopics(e.target.value)}
                                required
                              />

                              <p className="priority-instruction">
                                💡 Add your highest-priority subject and tasks first. Kitty follows the order you add them.
                              </p>

                              <label>
                                Target date (optional)
                              </label>

                              <input
                                type="date"
                                value={subjectDeadline}
                                onChange={(e) => setSubjectDeadline(e.target.value)}
                              />

                              <button type="submit" className="save-subject">

                                <Plus size={15} />

                                {editingId
                                  ? "Update subject"
                                  : "Plant this subject 🌱"
                                }

                              </button>

                            </form>


                            {/* Existing Subjects */}
                            <div className="subjects-section">

                              <h3>
                                My subjects ({subjects.length})
                              </h3>

                              {subjects.length === 0 ? (

                                <div className="empty-garden">
                                  <span>🌱</span>
                                  <p>Your garden is empty.</p>
                                  <small>Plant your first subject above!</small>
                                </div>

                              ) : (

                                subjects.map(subject => (

                                  <div className="subject-card" key={subject.id}>

                                    <div className="subject-card-top">

                                      <div className="subject-card-info">

                                        <span className="subject-flower">
                                          🌸
                                        </span>

                                        <div>

                                          <strong>{subject.name}</strong>

                                          <small>
                                            {subject.topics.filter(t => t.done).length}
                                            /
                                            {subject.topics.length} topics completed
                                          </small>

                                        </div>

                                      </div>

                                      <div className="subject-actions">

                                        <button
                                          title="Edit subject"
                                          onClick={() => editSubject(subject)}
                                        >
                                          <Pencil size={14} />
                                        </button>

                                        <button
                                          title="Delete subject"
                                          onClick={() => deleteSubject(subject.id)}
                                        >
                                          <Trash2 size={14} />
                                        </button>

                                      </div>

                                    </div>


                                    {/* Subject Progress */}
                                    <div className="subject-progress">

                                      <div
                                        className="subject-progress-fill"
                                        style={{
                                          width: `${
                                            subject.topics.length
                                              ? (subject.topics.filter(t => t.done).length /
                                                  subject.topics.length) * 100
                                              : 0
                                          }%`
                                        }}
                                      />

                                    </div>


                                    {/* Topics */}
                                    <div className="subject-topics">

                                      {subject.topics.map(topic => (

                                        <div
                                          className={`subject-topic ${
                                            topic.done ? "topic-done" : ""
                                          }`}
                                          key={topic.id}
                                        >

                                          <span>
                                            {topic.done ? "♡" : "○"}
                                          </span>

                                          {topic.title}

                                        </div>

                                      ))}

                                    </div>


                                    {/* Add unfinished topics to today's tasks */}
                                    <button
                                      className="add-subject-quests"
                                      onClick={() => addTopicToDaily(subject.id)}
                                    >
                                      <Plus size={13} />
                                      Add unfinished topics to today's quests
                                    </button>


                                    {subject.deadline && (

                                      <small className="subject-deadline">
                                        📅 Target: {subject.deadline}
                                      </small>

                                    )}

                                  </div>

                                ))

                              )}

                            </div>

                          </div>

                        </div>

                      </div>
                    )}

                  {showCalendar && (
                    <KittyCalendar
                      subjects={subjects}
                      onClose={() => setShowCalendar(false)}
                    />
                  )}

                  </div>
                );
              }

              export default App;