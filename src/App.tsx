import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, AudioLines, BookOpen, Check, CheckCircle2, Clock3, Eye, EyeOff, Globe2, Headphones, Languages, Lightbulb, Menu, MessageCircle, RotateCcw, Search, Sparkles, Target, Volume2 } from "lucide-react";
import { courses, type Course, type Language, type Lesson } from "./data";
import { mathCourses } from "./math-courses";
import { mathPractice } from "./math-practice";
import { advancedMathCourses } from "./math-advanced";
import { advancedMathPractice } from "./math-advanced-practice";
import { englishCourses } from "./english-courses";
import { englishSupplementCourses } from "./english-supplement";
import { mathSupplementCourses } from "./math-supplement";
import { mathSupplementPractice } from "./math-supplement-practice";
import { englishPractice } from "./english-practice";
import { spanishCourses, spanishA1Lessons } from "./spanish-courses";
import { electricityCourse } from "./electricity-course";
import { electronicsCourse } from "./electronics-course";

const englishCoreCourses = [...courses.filter((course) => course.language === "english"), ...englishCourses];
const englishTransversalCourse = englishSupplementCourses.find((course) => course.level === "Transversal");
const expandedEnglishCourses = englishCoreCourses.map((course) => {
  const supplement = englishSupplementCourses.find((extra) => extra.level === course.level && extra.level !== "Transversal");
  return supplement ? { ...course, lessons: [...course.lessons, ...supplement.lessons] } : course;
});
const mathSupplementTargets: Record<string, string> = {
  "math-supp-arithmetic": "math-arithmetic",
  "math-supp-algebra": "math-algebra",
  "math-supp-geometry": "math-geometry",
  "math-supp-trig": "math-trigonometry",
  "math-supp-precalc": "math-functions",
  "math-supp-differential": "math-calculus",
  "math-supp-integral": "math-calculus",
  "math-supp-statistics": "math-statistics",
  "math-supp-engineering": "math-advanced-engineering"
};
const mathCoreCourses = [...mathCourses, ...advancedMathCourses];
const allMathCourses = mathCoreCourses.map((course) => {
  const extraLessons = mathSupplementCourses
    .filter((extra) => mathSupplementTargets[extra.id] === course.id)
    .flatMap((extra) => extra.lessons);
  return extraLessons.length ? { ...course, lessons: [...course.lessons, ...extraLessons] } : course;
});
const allEnglishCourses = englishTransversalCourse
  ? [...expandedEnglishCourses, englishTransversalCourse]
  : expandedEnglishCourses;
const expandedSpanishCourses = courses.filter((course) => course.language === "spanish").map((course) => ({
  ...course,
  lessons: spanishA1Lessons
}));
const allCourses = [...expandedSpanishCourses, ...spanishCourses, ...allEnglishCourses, ...allMathCourses, electricityCourse, electronicsCourse];

const copy = {
  es: {
    navCourses: "Cursos", navMethod: "Cómo funciona", navAbout: "La iniciativa", start: "Explorar cursos",
    eyebrow: "APRENDER ABRE CAMINOS", heroTitle: "El conocimiento es una oportunidad que debe estar al alcance de todos.", heroText: "Aprende a tu ritmo con recursos claros, prácticos y gratuitos. Empieza desde cero y avanza paso a paso.",
    explore: "Explorar programas", free: "Aprendizaje gratuito", self: "A tu propio ritmo", open: "Acceso abierto",
    coursesLabel: "PROGRAMAS DE APRENDIZAJE", coursesTitle: "Tu próximo paso empieza aquí", coursesText: "Programas diseñados para acompañarte desde los fundamentos hasta nuevas habilidades.",
    all: "Todos", english: "Inglés", spanish: "Español", mathematics: "Matemáticas", level: "Nivel", lessons: "lecciones", view: "Ver programa", soon: "Próximamente",
    methodEyebrow: "APRENDIZAJE CON PROPÓSITO", methodTitle: "Una forma sencilla de avanzar", methodText: "Sin barreras innecesarias. Cada curso organiza el conocimiento en pasos pequeños y comprensibles.",
    step1: "Elige tu camino", step1Text: "Explora los programas y encuentra el tema que se ajusta a tus objetivos.",
    step2: "Aprende paso a paso", step2Text: "Estudia lecciones breves con explicaciones, ejemplos y vocabulario útil.",
    step3: "Ponlo en práctica", step3Text: "Comprueba lo aprendido con actividades y preguntas de repaso.",
    departments: "MÁS ÁREAS EN CAMINO", departmentsTitle: "El aprendizaje no se detiene en los idiomas", departmentsText: "Estamos preparando nuevos espacios de formación para ampliar las oportunidades de aprendizaje.",
    math: "Matemáticas", electricity: "Electricidad", electronics: "Electrónica", footer: "Una iniciativa educativa de Fundación Venezuela Nueva Esperanza.", public: "Contenido abierto", noCert: "Sin certificados en esta etapa",
    back: "Volver a cursos", contents: "Contenido del programa", lesson: "Lección", vocabulary: "Vocabulario clave", practice: "Comprueba lo aprendido", exerciseBank: "Práctica guiada", showSolution: "Ver solución paso a paso", hideSolution: "Ocultar solución", workedSteps: "Procedimiento", finalAnswer: "Resultado", check: "Comprobar respuesta", correct: "¡Muy bien! Respuesta correcta.", incorrect: "Todavía no. Revisa la explicación e inténtalo de nuevo.", explanation: "Explicación", next: "Siguiente lección", previous: "Lección anterior", complete: "Marcar como completada", completed: "Lección completada", progress: "Progreso de este dispositivo", search: "Buscar cursos o temas", empty: "No encontramos cursos con esa búsqueda.", menu: "Abrir menú", close: "Cerrar"
  },
  en: {
    navCourses: "Courses", navMethod: "How it works", navAbout: "Our initiative", start: "Explore courses",
    eyebrow: "LEARNING OPENS DOORS", heroTitle: "Knowledge is an opportunity that should be within everyone's reach.", heroText: "Learn at your own pace with clear, practical and free resources. Start from the beginning and move forward step by step.",
    explore: "Explore programs", free: "Free learning", self: "At your own pace", open: "Open access",
    coursesLabel: "LEARNING PROGRAMS", coursesTitle: "Your next step starts here", coursesText: "Programs designed to guide you from the fundamentals to new skills.",
    all: "All", english: "English", spanish: "Spanish", mathematics: "Mathematics", level: "Level", lessons: "lessons", view: "View program", soon: "Coming soon",
    methodEyebrow: "PURPOSEFUL LEARNING", methodTitle: "A simple way to move forward", methodText: "No unnecessary barriers. Each course organizes knowledge into small, understandable steps.",
    step1: "Choose your path", step1Text: "Explore the programs and find the subject that matches your goals.",
    step2: "Learn step by step", step2Text: "Study short lessons with explanations, examples and useful vocabulary.",
    step3: "Put it into practice", step3Text: "Check what you have learned with activities and review questions.",
    departments: "MORE AREAS AHEAD", departmentsTitle: "Learning goes beyond languages", departmentsText: "We are preparing new learning spaces to expand educational opportunities.",
    math: "Mathematics", electricity: "Electricity", electronics: "Electronics", footer: "An educational initiative by Fundación Venezuela Nueva Esperanza.", public: "Open content", noCert: "No certificates at this stage",
    back: "Back to courses", contents: "Program contents", lesson: "Lesson", vocabulary: "Key vocabulary", practice: "Check what you learned", exerciseBank: "Guided practice", showSolution: "Show step-by-step solution", hideSolution: "Hide solution", workedSteps: "Worked steps", finalAnswer: "Answer", check: "Check answer", correct: "Great! Correct answer.", incorrect: "Not quite. Review the explanation and try again.", explanation: "Explanation", next: "Next lesson", previous: "Previous lesson", complete: "Mark as completed", completed: "Lesson completed", progress: "Progress on this device", search: "Search courses or topics", empty: "No courses match your search.", menu: "Open menu", close: "Close"
  }
};

function App() {
  const [lang, setLang] = useState<Language>("es");
  const [filter, setFilter] = useState<"all" | "english" | "spanish" | "math" | "electricity" | "electronics">("all");
  const [query, setQuery] = useState("");
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [expandedExercises, setExpandedExercises] = useState<string[]>([]);
  const [assessmentQuestions, setAssessmentQuestions] = useState<Lesson[]>([]);
  const [assessmentIndex, setAssessmentIndex] = useState(0);
  const [assessmentResponses, setAssessmentResponses] = useState<number[]>([]);
  const [assessmentAnswer, setAssessmentAnswer] = useState<number | null>(null);
  const [assessmentChecked, setAssessmentChecked] = useState(false);
  const [selectedListeningIndex, setSelectedListeningIndex] = useState(0);
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [listeningChecked, setListeningChecked] = useState<string[]>([]);
  const [transcriptVisible, setTranscriptVisible] = useState(false);
  const [visibleSpeakingModels, setVisibleSpeakingModels] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("vne-education-progress") || "[]") as string[]; } catch { return []; }
  });
  const [userEmail, setUserEmail] = useState<string | null>(localStorage.getItem("vne-user-email"));
  const [token, setToken] = useState<string | null>(localStorage.getItem("vne-user-token"));
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register" | "forgot" | "reset">("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [resetToken, setResetToken] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCookies, setShowCookies] = useState(() => !localStorage.getItem("vne-cookies-accepted"));
  const [showProgressPrompt, setShowProgressPrompt] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("reset");
    if (token) {
      setResetToken(token);
      setAuthMode("reset");
      setShowAuth(true);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    // Show progress prompt if not logged in and has some progress
    if (!userEmail && done.length > 0 && !localStorage.getItem("vne-progress-prompt-dismissed")) {
      setTimeout(() => setShowProgressPrompt(true), 3000);
    }
  }, []);

  function speakEnglish(text: string, rate = 0.95) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((item) => item.lang.toLowerCase() === "en-us")
      ?? voices.find((item) => item.lang.toLowerCase().startsWith("en-"));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }

  const visibleCourses = useMemo(() => allCourses.filter((course) => {
    const matchesFilter = filter === "all" || course.language === filter;
    const searchText = (course.title[lang] + " " + course.description[lang] + " " + course.lessons.map((lesson) => lesson.title[lang]).join(" ")).toLowerCase();
    return matchesFilter && searchText.includes(query.toLowerCase());
  }), [filter, query, lang]);

  function startCumulativeAssessment() {
    const poolCourses = activeCourse?.language === "english" ? allEnglishCourses : activeCourse?.language === "electricity" ? [electricityCourse] : activeCourse?.language === "electronics" ? [electronicsCourse] : allMathCourses;
    const pool = poolCourses.flatMap((course) => course.lessons).filter((lesson) => lesson.quiz);
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setAssessmentQuestions(shuffled.slice(0, 10));
    setAssessmentIndex(0);
    setAssessmentResponses([]);
    setAssessmentAnswer(null);
    setAssessmentChecked(false);
  }

  function checkAssessmentAnswer() {
    if (assessmentAnswer === null) return;
    setAssessmentResponses((current) => {
      const updated = [...current];
      updated[assessmentIndex] = assessmentAnswer;
      return updated;
    });
    setAssessmentChecked(true);
  }

  function nextAssessmentQuestion() {
    setAssessmentIndex((current) => current + 1);
    setAssessmentAnswer(null);
    setAssessmentChecked(false);
  }

  async function handleAuth() {
    setAuthError("");
    try {
      if (authMode === "forgot") {
        const res = await fetch("/api/auth/forgot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: authEmail })
        });
        const data = await res.json();
        if (!res.ok) { setAuthError(data.error || "Error"); return; }
        setAuthError(data.message || "Revisa tu correo");
        return;
      }
      if (authMode === "reset") {
        if (!resetToken) { setAuthError("Token inválido"); return; }
        const res = await fetch("/api/auth/reset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: resetToken, password: authPassword })
        });
        const data = await res.json();
        if (!res.ok) { setAuthError(data.error || "Error"); return; }
        setAuthError("Contraseña actualizada. Ahora puedes entrar.");
        setAuthMode("login");
        setResetToken(null);
        return;
      }
      const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: authEmail, password: authPassword })
      });
      const data = await res.json();
      if (!res.ok) { setAuthError(data.error || "Error"); return; }
      if (authMode === "register") {
        setAuthError("Registrado. Ahora inicia sesión.");
        setAuthMode("login");
        return;
      }
      setUserEmail(data.email);
      setToken(data.token);
      localStorage.setItem("vne-user-email", data.email);
      localStorage.setItem("vne-user-token", data.token);
      setShowAuth(false);
      const progRes = await fetch("/api/progress", { headers: { Authorization: `Bearer ${data.token}` } });
      const prog = await progRes.json();
      if (prog.completed_lessons) {
        setDone(prog.completed_lessons);
        localStorage.setItem("vne-education-progress", JSON.stringify(prog.completed_lessons));
      }
    } catch (e) { setAuthError("Error de conexión"); }
  }

  function logout() {
    setUserEmail(null);
    setToken(null);
    localStorage.removeItem("vne-user-email");
    localStorage.removeItem("vne-user-token");
  }

  function markComplete(lessonId: string) {
    const updated = done.includes(lessonId) ? done : [...done, lessonId];
    setDone(updated);
    try { localStorage.setItem("vne-education-progress", JSON.stringify(updated)); } catch { /* Storage may be unavailable. */ }
    if (token) {
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ completed: updated })
      }).catch(() => {});
    }
  }

  function openCourse(course: Course) {
    setActiveCourse(course);
    setActiveLesson(course.lessons[0]);
    setAnswer(null);
    setChecked(false);
    setAssessmentQuestions([]);
    setAssessmentIndex(0);
    setAssessmentResponses([]);
    setAssessmentAnswer(null);
    setAssessmentChecked(false);
    setSelectedListeningIndex(0);
    setTranscriptVisible(false);
    setVisibleSpeakingModels([]);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLesson(lesson: Lesson) {
    setActiveLesson(lesson);
    setAnswer(null);
    setChecked(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeCourse() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setActiveCourse(null);
    setActiveLesson(null);
    setAnswer(null);
    setChecked(false);
  }

  const lessonIndex = activeCourse && activeLesson ? activeCourse.lessons.findIndex((lesson) => lesson.id === activeLesson.id) : -1;
  const currentQuiz = activeLesson?.quiz;
  const lessonExercises = activeCourse?.language === "math"
    ? [...(mathPractice[activeCourse.id] ?? []), ...(advancedMathPractice[activeCourse.id] ?? []), ...(mathSupplementPractice[activeCourse.id] ?? [])]
    : [];
  const currentAssessmentQuestion = assessmentQuestions[assessmentIndex];
  const assessmentScore = assessmentResponses.reduce((score, response, index) => score + (response === assessmentQuestions[index]?.quiz?.answer ? 1 : 0), 0);
  const progress = activeCourse ? Math.round(activeCourse.lessons.filter((lesson) => done.includes(lesson.id)).length / activeCourse.lessons.length * 100) : 0;
  const levelPractice = activeCourse?.language === "english" ? englishPractice[activeCourse.level] : undefined;
  const activeListening = levelPractice?.listening[selectedListeningIndex] ?? levelPractice?.listening[0];

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" onClick={closeCourse} aria-label="VNE Educación, inicio">
          <span className="brand-mark"><img src="/favicon.svg" alt="Logo Fundación VNE" /></span>
          <span className="brand-copy"><strong>VNE <em>Educación</em></strong></span>
        </a>
        <div className="header-actions">
          <button className="lang-toggle" onClick={() => setLang(lang === "es" ? "en" : "es")} aria-label="Cambiar idioma">
            {lang.toUpperCase()}
          </button>
          <button className="menu-btn" aria-label={t.menu} onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={22} />
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}>
          <nav className="menu-panel" onClick={e => e.stopPropagation()}>
            <a href="#cursos" onClick={() => setMenuOpen(false)}>{t.navCourses}</a>
            <a href="#metodo" onClick={() => setMenuOpen(false)}>{t.navMethod}</a>
            <a href="#iniciativa" onClick={() => setMenuOpen(false)}>{t.navAbout}</a>
            <hr />
            {userEmail ? (
              <>
                <span className="menu-user">{userEmail}</span>
                <button onClick={() => { logout(); setMenuOpen(false); }}>Salir</button>
              </>
            ) : (
              <button className="menu-auth" onClick={() => { setShowAuth(true); setMenuOpen(false); }}>Entrar o Registrarse</button>
            )}
          </nav>
        </div>
      )}
      {showAuth && (
        <div className="auth-modal" onClick={() => { setShowAuth(false); setAuthMode("login"); setAuthError(""); }}>
          <div className="auth-box" onClick={e => e.stopPropagation()} onTouchStart={e => { /* swipe down to close */ const startY = e.touches[0].clientY; const el = e.currentTarget; const onMove = (ev: TouchEvent) => { if (ev.touches[0].clientY - startY > 80) { setShowAuth(false); setAuthMode("login"); setAuthError(""); } }; const onEnd = () => { el.removeEventListener("touchmove", onMove); el.removeEventListener("touchend", onEnd); }; el.addEventListener("touchmove", onMove); el.addEventListener("touchend", onEnd); }}>
            <div className="auth-handle" />
            <h3>
              {authMode === "login" && "Iniciar sesión"}
              {authMode === "register" && "Crear cuenta"}
              {authMode === "forgot" && "Recuperar contraseña"}
              {authMode === "reset" && "Nueva contraseña"}
            </h3>
            {authMode !== "reset" && (
              <input type="email" placeholder="Correo electrónico" value={authEmail} onChange={e => setAuthEmail(e.target.value)} />
            )}
            {(authMode === "login" || authMode === "register" || authMode === "reset") && (
              <input type="password" placeholder={authMode === "reset" ? "Nueva contraseña" : "Contraseña"} value={authPassword} onChange={e => setAuthPassword(e.target.value)} />
            )}
            {authError && <p className="auth-error">{authError}</p>}
            <button className="auth-primary" onClick={handleAuth}>
              {authMode === "login" && "Entrar"}
              {authMode === "register" && "Crear cuenta"}
              {authMode === "forgot" && "Enviar enlace"}
              {authMode === "reset" && "Guardar contraseña"}
            </button>
            <div className="auth-links">
              {authMode === "login" && (
                <>
                  <button type="button" onClick={() => setAuthMode("register")}>¿No tienes cuenta? Regístrate</button>
                  <button type="button" onClick={() => { setAuthMode("forgot"); setAuthError(""); }}>¿Olvidaste tu contraseña?</button>
                </>
              )}
              {authMode === "register" && (
                <button type="button" onClick={() => setAuthMode("login")}>¿Ya tienes cuenta? Entra</button>
              )}
              {authMode === "forgot" && (
                <button type="button" onClick={() => setAuthMode("login")}>Volver a iniciar sesión</button>
              )}
            </div>
          </div>
        </div>
      )}

      {activeCourse && activeLesson ? (
        <main className="learning-view">
          <div className="learning-topline"><button className="back-link" onClick={closeCourse}><ArrowLeft size={16}/>{t.back}</button><span>{activeCourse.title[lang]} · {activeCourse.level}</span></div>
          <div className="learning-layout">
            <aside className="lesson-sidebar">
              <div className="sidebar-course"><span className="course-kicker">{activeCourse.level} · {activeCourse.lessons.length} {t.lessons}</span><h2>{activeCourse.title[lang]}</h2><div className="progress-label"><span>{t.progress}</span><strong>{progress}%</strong></div><div className="progress-track"><span style={{width: progress + "%"}}/></div></div>
              <div className="lesson-list-title">{t.contents}</div>
              {activeCourse.lessons.map((lesson, index) => <button key={lesson.id} className={activeLesson.id === lesson.id ? "lesson-nav active" : "lesson-nav"} onClick={() => openLesson(lesson)}><span className="lesson-number">{done.includes(lesson.id) ? <Check size={14}/> : String(index + 1).padStart(2,"0")}</span><span>{lesson.title[lang]}</span><small>{lesson.duration}</small></button>)}
            </aside>
            <article className="lesson-content">
              <div className="lesson-meta"><span>{t.lesson} {lessonIndex + 1} / {activeCourse.lessons.length}</span><span><Clock3 size={14}/>{activeLesson.duration}</span></div>
              <h1>{activeLesson.title[lang]}</h1>
              <div className="lesson-prose">{activeLesson.content[lang].map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
              {activeLesson.vocabulary && <section className="vocabulary-box"><h3><Languages size={18}/>{t.vocabulary}</h3><div className="vocabulary-grid">{activeLesson.vocabulary.map((item) => <div key={item.term}><strong>{item.term}</strong><span>{item.meaning}</span></div>)}</div></section>}
              {levelPractice && activeListening && <section className="english-practice-box">
                <div className="english-practice-heading"><div><span className="course-kicker">{lang === "es" ? "HABILIDADES DE COMUNICACIÓN" : "COMMUNICATION SKILLS"}</span><h3><Headphones size={20}/>{lang === "es" ? "Listening · Comprensión auditiva" : "Listening · Understand spoken English"}</h3></div><span className="english-level-pill">{activeCourse.level}</span></div>
                <p className="english-practice-intro">{lang === "es" ? "Escucha cada diálogo, intenta responder sin leer y después consulta la transcripción. El audio se genera con la voz inglesa disponible en tu navegador." : "Listen to each dialogue, try to answer without reading, and then check the transcript. Audio is generated with the English voice available in your browser."}</p>
                <div className="listening-selector">{levelPractice.listening.map((exercise, index) => <button key={exercise.id} className={selectedListeningIndex === index ? "active" : ""} onClick={() => {setSelectedListeningIndex(index);setTranscriptVisible(false);}}><span>{String(index + 1).padStart(2, "0")}</span>{lang === "es" ? exercise.titleEs : exercise.title}</button>)}</div>
                <div className="listening-card">
                  <div className="listening-context"><span>{lang === "es" ? "SITUACIÓN" : "SITUATION"}</span><h4>{lang === "es" ? activeListening.titleEs : activeListening.title}</h4><p>{lang === "es" ? activeListening.contextEs : activeListening.context}</p></div>
                  <div className="audio-controls">
                    <button onClick={() => speakEnglish(activeListening.transcript, 0.95)}><Volume2 size={16}/>{lang === "es" ? "Escuchar" : "Listen"}</button>
                    <button className="secondary-audio" onClick={() => speakEnglish(activeListening.transcript, 0.76)}><RotateCcw size={15}/>{lang === "es" ? "Más despacio" : "Slower"}</button>
                    <button className="stop-audio" onClick={() => {if ("speechSynthesis" in window) window.speechSynthesis.cancel();}}>{lang === "es" ? "Detener" : "Stop"}</button>
                  </div>
                  <div className="transcript-toggle-row"><button onClick={() => setTranscriptVisible((visible) => !visible)}>{transcriptVisible ? <EyeOff size={15}/> : <Eye size={15}/>} {transcriptVisible ? (lang === "es" ? "Ocultar transcripción" : "Hide transcript") : (lang === "es" ? "Mostrar transcripción y vocabulario" : "Show transcript and vocabulary")}</button></div>
                  {transcriptVisible && <div className="listening-transcript"><p>{activeListening.transcript}</p>{lang === "es" && <p className="transcript-translation">{activeListening.translation}</p>}<div className="listening-vocabulary">{activeListening.vocabulary.map((item) => <span key={item.term}><strong>{item.term}</strong><small>{item.meaning}</small></span>)}</div></div>}
                  <div className="listening-question"><span>{lang === "es" ? "COMPRUEBA TU COMPRENSIÓN" : "CHECK YOUR UNDERSTANDING"}</span><h4>{activeListening.question}</h4><div className="quiz-options">{activeListening.options.map((option, index) => <button key={option} className={listeningAnswers[activeListening.id] === index ? "quiz-option chosen" : "quiz-option"} onClick={() => {setListeningAnswers((current) => ({...current,[activeListening.id]:index}));setListeningChecked((current) => current.filter((id) => id !== activeListening.id));}}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div><button className="check-answer" disabled={listeningAnswers[activeListening.id] === undefined} onClick={() => setListeningChecked((current) => current.includes(activeListening.id) ? current : [...current, activeListening.id])}>{lang === "es" ? "Comprobar" : "Check answer"}<ArrowRight size={15}/></button>{listeningChecked.includes(activeListening.id) && <div className={listeningAnswers[activeListening.id] === activeListening.answer ? "quiz-feedback good" : "quiz-feedback retry"}><CheckCircle2 size={16}/><div><strong>{listeningAnswers[activeListening.id] === activeListening.answer ? (lang === "es" ? "Respuesta correcta" : "Correct answer") : (lang === "es" ? "Inténtalo de nuevo" : "Try again")}</strong><p>{lang === "es" ? activeListening.explanationEs : activeListening.explanation}</p></div></div>}</div>
                </div>
                <div className="speaking-heading"><div><span className="course-kicker">{lang === "es" ? "PRODUCCIÓN ORAL" : "SPOKEN PRODUCTION"}</span><h3><MessageCircle size={20}/>{lang === "es" ? "Speaking · Practica hablar" : "Speaking · Build confidence"}</h3></div></div>
                <p className="english-practice-intro">{lang === "es" ? "Responde en voz alta. Escucha la consigna, organiza tus ideas y compara tu respuesta con el ejemplo cuando termines. La plataforma no graba ni califica tu voz." : "Answer out loud. Listen to the prompt, organize your ideas, and compare your response with the sample when you finish. The platform does not record or grade your voice."}</p>
                <div className="speaking-card-list">{levelPractice.speaking.map((exercise, index) => {
                  const modelVisible = visibleSpeakingModels.includes(exercise.id);
                  return <article className="speaking-card" key={exercise.id}>
                    <div className="speaking-card-top"><span>{lang === "es" ? "RETO ORAL" : "SPEAKING TASK"} {String(index + 1).padStart(2, "0")}</span><AudioLines size={18}/></div>
                    <h4>{lang === "es" ? exercise.titleEs : exercise.title}</h4><p className="speaking-goal">{lang === "es" ? exercise.goalEs : exercise.goal}</p>
                    <div className="speaking-prompt"><span>{lang === "es" ? "TU CONSIGNA" : "YOUR PROMPT"}</span><p>{lang === "es" ? exercise.promptEs : exercise.prompt}</p><button onClick={() => speakEnglish(exercise.prompt, 0.9)}><Volume2 size={15}/>{lang === "es" ? "Escuchar consigna" : "Listen to prompt"}</button></div>
                    <div className="useful-phrases"><strong>{lang === "es" ? "Expresiones útiles" : "Useful phrases"}</strong><div>{exercise.usefulPhrases.map((phrase) => <span key={phrase}>{phrase}</span>)}</div></div>
                    <div className="pronunciation-tip"><Lightbulb size={16}/><p><strong>{lang === "es" ? "Pronunciación" : "Pronunciation"}:</strong> {exercise.pronunciationTip}</p></div>
                    <div className="speaking-actions"><button onClick={() => setVisibleSpeakingModels((current) => modelVisible ? current.filter((id) => id !== exercise.id) : [...current, exercise.id])}>{modelVisible ? <EyeOff size={15}/> : <Eye size={15}/>} {modelVisible ? (lang === "es" ? "Ocultar ejemplo" : "Hide sample") : (lang === "es" ? "Ver ejemplo de respuesta" : "View sample answer")}</button><button className="sample-audio" onClick={() => speakEnglish(exercise.modelAnswer, 0.9)}><Volume2 size={15}/>{lang === "es" ? "Escuchar ejemplo" : "Hear sample"}</button></div>
                    {modelVisible && <div className="speaking-model"><span>{lang === "es" ? "RESPUESTA MODELO" : "SAMPLE ANSWER"}</span><p>{exercise.modelAnswer}</p>{lang === "es" && <p className="transcript-translation">{exercise.modelEs}</p>}</div>}
                  </article>;
                })}</div>
                <p className="speech-support-note">{lang === "es" ? "Nota: la reproducción depende de la compatibilidad y las voces instaladas en el navegador o dispositivo. No se necesita crear una cuenta ni enviar grabaciones." : "Note: playback depends on browser support and voices installed on your device. No account or voice upload is required."}</p>
              </section>}
              {currentQuiz && <section className="quiz-box"><div className="quiz-heading"><Target size={19}/><h3>{t.practice}</h3></div><p>{currentQuiz.question[lang]}</p><div className="quiz-options">{currentQuiz.options[lang].map((option, index) => <button key={option} className={answer === index ? "quiz-option chosen" : "quiz-option"} onClick={() => {setAnswer(index);setChecked(false);}}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div><button className="check-answer" disabled={answer === null} onClick={() => setChecked(true)}>{t.check}<ArrowRight size={15}/></button>{checked && <div className={answer === currentQuiz.answer ? "quiz-feedback good" : "quiz-feedback retry"}>{answer === currentQuiz.answer ? <Check size={17}/> : <Target size={17}/>}<div><strong>{answer === currentQuiz.answer ? t.correct : t.incorrect}</strong><p>{t.explanation}: {currentQuiz.explanation[lang]}</p></div></div>}</section>}
              {lessonExercises.length > 0 && <section className="math-practice-box">
                <div className="math-practice-heading"><div><span className="course-kicker">{lang === "es" ? "APLICA LO APRENDIDO" : "APPLY WHAT YOU LEARNED"}</span><h3>{t.exerciseBank}</h3></div><span className="math-practice-count">{lessonExercises.length} {lang === "es" ? "ejercicios" : "exercises"}</span></div>
                <p className="math-practice-intro">{lang === "es" ? "Intenta resolver cada problema antes de consultar el procedimiento. Puedes abrir y cerrar cada solución." : "Try to solve each problem before checking the method. You can reveal or hide each solution."}</p>
                <div className="math-exercise-list">
                  {lessonExercises.map((exercise, index) => {
                    const isExpanded = expandedExercises.includes(exercise.id);
                    return <article className="math-exercise" key={exercise.id}>
                      <div className="math-exercise-top"><span>{String(index + 1).padStart(2, "0")}</span><small>{exercise.topic}</small></div>
                      <h4>{exercise.prompt[lang]}</h4>
                      <button className="solution-toggle" aria-expanded={isExpanded} onClick={() => setExpandedExercises((current) => isExpanded ? current.filter((id) => id !== exercise.id) : [...current, exercise.id])}>{isExpanded ? t.hideSolution : t.showSolution}<ArrowRight size={15}/></button>
                      {isExpanded && <div className="solution-content"><strong>{t.workedSteps}</strong><ol>{exercise.steps[lang].map((step, stepIndex) => <li key={stepIndex}>{step}</li>)}</ol><div className="solution-answer"><span>{t.finalAnswer}</span><strong>{exercise.answer[lang]}</strong></div></div>}
                    </article>;
                  })}
                </div>
              </section>}
              {(activeCourse.language === "math" || activeCourse.language === "english") && <section className="assessment-box">
                <div className="assessment-heading"><div><span className="course-kicker">{lang === "es" ? "REPASO GENERAL" : "CUMULATIVE REVIEW"}</span><h3>{activeCourse.language === "english" ? (lang === "es" ? "Evaluación de inglés" : "English assessment") : (lang === "es" ? "Evaluación acumulativa" : "Cumulative assessment")}</h3></div><span className="assessment-tag">{lang === "es" ? "10 preguntas" : "10 questions"}</span></div>
                <p>{activeCourse.language === "english" ? (lang === "es" ? "Comprueba tu dominio de gramática, vocabulario y comunicación. Se seleccionan diez preguntas aleatorias de los niveles disponibles y se corrige cada respuesta." : "Check your grammar, vocabulary and communication skills. Ten random questions are selected from the available levels and each answer is graded.") : (lang === "es" ? "Pon a prueba lo aprendido en los programas de Matemáticas. El sistema selecciona diez preguntas al azar y corrige cada respuesta." : "Test what you have learned across the Mathematics programs. The system randomly selects ten questions and grades each answer.")}</p>
                {assessmentQuestions.length === 0 ? <button className="assessment-primary" onClick={startCumulativeAssessment}>{lang === "es" ? "Iniciar evaluación aleatoria" : "Start random assessment"}<ArrowRight size={15}/></button> : assessmentIndex < assessmentQuestions.length && currentAssessmentQuestion?.quiz ? <div className="assessment-question">
                  <div className="assessment-progress"><span>{lang === "es" ? "Pregunta" : "Question"} {assessmentIndex + 1} / {assessmentQuestions.length}</span><strong>{assessmentScore} {lang === "es" ? "correctas" : "correct"}</strong></div>
                  <div className="assessment-track"><span style={{width: ((assessmentIndex + 1) / assessmentQuestions.length * 100) + "%"}}/></div>
                  <h4>{currentAssessmentQuestion.quiz.question[lang]}</h4>
                  <div className="quiz-options">{currentAssessmentQuestion.quiz.options[lang].map((option, index) => <button key={option} className={assessmentAnswer === index ? "quiz-option chosen" : "quiz-option"} onClick={() => {setAssessmentAnswer(index);setAssessmentChecked(false);}}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>
                  {!assessmentChecked ? <button className="assessment-primary" disabled={assessmentAnswer === null} onClick={checkAssessmentAnswer}>{lang === "es" ? "Corregir respuesta" : "Check answer"}<ArrowRight size={15}/></button> : <><div className={assessmentAnswer === currentAssessmentQuestion.quiz.answer ? "quiz-feedback good" : "quiz-feedback retry"}><strong>{assessmentAnswer === currentAssessmentQuestion.quiz.answer ? (lang === "es" ? "Respuesta correcta" : "Correct answer") : (lang === "es" ? "Respuesta incorrecta" : "Incorrect answer")}</strong><p>{currentAssessmentQuestion.quiz.explanation[lang]}</p></div><button className="assessment-primary" onClick={nextAssessmentQuestion}>{assessmentIndex === assessmentQuestions.length - 1 ? (lang === "es" ? "Ver resultado" : "See results") : (lang === "es" ? "Siguiente pregunta" : "Next question")}<ArrowRight size={15}/></button></>}
                </div> : <div className="assessment-result"><strong>{assessmentScore} / {assessmentQuestions.length}</strong><span>{lang === "es" ? "Respuestas correctas" : "Correct answers"} · {Math.round(assessmentScore / assessmentQuestions.length * 100)}%</span><button className="assessment-primary" onClick={startCumulativeAssessment}>{lang === "es" ? "Repetir con nuevas preguntas" : "Try a new random set"}<ArrowRight size={15}/></button></div>}
              </section>}
              <div className="lesson-actions"><button className="complete-button" onClick={() => markComplete(activeLesson.id)}><Check size={16}/>{done.includes(activeLesson.id) ? t.completed : t.complete}</button><div className="lesson-paging"><button disabled={lessonIndex <= 0} onClick={() => openLesson(activeCourse.lessons[lessonIndex - 1])}><ArrowLeft size={15}/>{t.previous}</button><button disabled={lessonIndex >= activeCourse.lessons.length - 1} onClick={() => openLesson(activeCourse.lessons[lessonIndex + 1])}>{t.next}<ArrowRight size={15}/></button></div></div>
            </article>
          </div>
        </main>
      ) : (
        <main>
          <section className="hero" id="inicio">
            <div className="hero-copy"><div className="eyebrow"><span/> {t.eyebrow}</div><h1>{t.heroTitle}</h1><p>{t.heroText}</p><div className="hero-actions"><button className="primary-button" onClick={() => document.getElementById("cursos")?.scrollIntoView({behavior:"smooth"})}>{t.explore}<ArrowRight size={17}/></button><span><BookOpen size={16}/>{t.free}</span></div><div className="hero-proof"><span><Check size={15}/>{t.self}</span><span><Check size={15}/>{t.open}</span></div></div>
            <div className="hero-art"><div className="art-glow"/><div className="art-card card-back"><span className="art-dot">✳</span><small>LEARN · GROW · SHARE</small><div className="art-lines"><i/><i/><i/></div></div><div className="art-card card-front"><div className="art-card-top"><span className="art-icon"><BookOpen size={20}/></span><span className="art-pill">A1 · BEGINNER</span></div><div className="art-word">Hello<span>.</span></div><div className="art-translation">/həˈləʊ/ · hola</div><div className="art-divider"/><div className="art-mini-row"><span>My name is Ana.</span><span>→</span></div><div className="art-mini-row"><span>Nice to meet you.</span><span>✓</span></div><div className="art-progress"><span/></div><small>YOUR LEARNING JOURNEY</small></div><div className="floating-note"><span><Sparkles size={16}/></span><div><strong>One step at a time</strong><small>Small lessons. Real progress.</small></div></div><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/></div>
          </section>
          <section className="value-strip"><div><span className="value-icon"><BookOpen size={19}/></span><strong>{t.free}</strong></div><div><span className="value-icon"><Target size={19}/></span><strong>{t.self}</strong></div><div><span className="value-icon"><Globe2 size={19}/></span><strong>{t.open}</strong></div></section>
          <section className="courses-section section-wrap" id="cursos"><div className="section-heading"><div><div className="eyebrow dark">{t.coursesLabel}</div><h2>{t.coursesTitle}</h2><p>{t.coursesText}</p></div><div className="course-count"><strong>{allCourses.length}</strong><span>PROGRAMAS<br/>DISPONIBLES</span></div></div>
            <div className="catalog-tools"><div className="filter-tabs"><button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>{t.all}</button><button className={filter === "english" ? "active" : ""} onClick={() => setFilter("english")}>{t.english}</button><button className={filter === "spanish" ? "active" : ""} onClick={() => setFilter("spanish")}>{t.spanish}</button><button className={filter === "math" ? "active" : ""} onClick={() => setFilter("math")}>{t.mathematics}</button><button className={filter === "electricity" ? "active" : ""} onClick={() => setFilter("electricity")}>{t.electricity}</button><button className={filter === "electronics" ? "active" : ""} onClick={() => setFilter("electronics")}>{t.electronics}</button></div><label className="search-box"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search}/><kbd>⌕</kbd></label></div>
            <div className="course-grid">{visibleCourses.map((course, index) => <article className={index % 2 ? "course-card course-card-warm" : "course-card"} key={course.id}><div className="course-visual"><div className="course-visual-top"><span>{course.language === "english" ? "ENGLISH" : course.language === "spanish" ? "ESPAÑOL" : course.language === "electricity" ? "ELECTRICIDAD" : course.language === "electronics" ? "ELECTRÓNICA" : "MATEMÁTICAS"}</span><span>{course.level}</span></div><div className={course.language === "english" ? "language-art english-art" : course.language === "spanish" ? "language-art spanish-art" : course.language === "electricity" ? "language-art electricity-art" : course.language === "electronics" ? "language-art electronics-art" : "language-art math-art"}>{course.language === "english" ? <><span className="big-letter">A</span><span className="small-word">hello</span><span className="art-star">✳</span></> : course.language === "spanish" ? <><span className="big-letter">Ñ</span><span className="small-word">¡hola!</span><span className="art-star">✳</span></> : course.language === "electricity" ? <><span className="big-letter">⚡</span><span className="small-word">V · I · R</span><span className="art-star">Ω</span></> : course.language === "electronics" ? <><span className="big-letter">⌁</span><span className="small-word">DC · AC · IC</span><span className="art-star">⌘</span></> : <><span className="big-letter">∑</span><span className="small-word">x² + y²</span><span className="art-star">π</span></>}</div><div className="visual-caption">{course.language === "english" ? "LANGUAGE · COMMUNICATION" : course.language === "spanish" ? "IDIOMA · COMUNICACIÓN" : course.language === "electricity" ? "ELECTRICIDAD · CIRCUITOS" : course.language === "electronics" ? "ELECTRÓNICA · SISTEMAS" : "CIENCIA · RAZONAMIENTO"}</div></div><div className="course-card-body"><div className="course-meta"><span>{t.level} {course.level}</span><span><BookOpen size={14}/>{course.lessons.length} {t.lessons}</span></div><h3>{course.title[lang]}</h3><p>{course.description[lang]}</p><button className="course-link" onClick={() => openCourse(course)}>{t.view}<ArrowRight size={16}/></button></div></article>)}</div>
            {visibleCourses.length === 0 && <div className="empty-state">{t.empty}</div>}
          </section>
          <section className="method-section" id="metodo"><div className="section-wrap"><div className="section-heading centered"><div className="eyebrow">{t.methodEyebrow}</div><h2>{t.methodTitle}</h2><p>{t.methodText}</p></div><div className="steps-grid"><article><span className="step-number">01</span><div className="step-icon"><Search size={22}/></div><h3>{t.step1}</h3><p>{t.step1Text}</p></article><article><span className="step-number">02</span><div className="step-icon"><BookOpen size={22}/></div><h3>{t.step2}</h3><p>{t.step2Text}</p></article><article><span className="step-number">03</span><div className="step-icon"><Target size={22}/></div><h3>{t.step3}</h3><p>{t.step3Text}</p></article></div></div></section>
          <section className="future-section section-wrap" id="iniciativa"><div className="future-copy"><div className="eyebrow dark">{t.departments}</div><h2>{t.departmentsTitle}</h2><p>{t.departmentsText}</p></div><div className="future-cards"><div><span className="future-icon electricity"><Sparkles size={20}/></span><strong>{t.electricity}</strong><small>{t.soon}</small></div><div><span className="future-icon electronics"><Globe2 size={20}/></span><strong>{t.electronics}</strong><small>{lang === "es" ? "Disponible en catálogo" : "Available in catalog"}</small></div></div></section>
        </main>
      )}
      <footer className="site-footer"><a className="footer-brand" href="#inicio" onClick={closeCourse}><span className="brand-mark"><img src="/favicon.svg" alt="" /></span><strong>VNE Educación</strong></a><p>{t.footer}</p><div><span>{t.public}</span><span>·</span><span>{t.noCert}</span></div><small>© {new Date().getFullYear()} Fundación Venezuela Nueva Esperanza</small></footer>
      {showCookies && (
        <div className="cookie-banner">
          <p>Usamos cookies para mejorar tu experiencia y recordar tu progreso en este dispositivo.</p>
          <div>
            <button onClick={() => { localStorage.setItem("vne-cookies-accepted", "1"); setShowCookies(false); }}>Aceptar</button>
            <button onClick={() => setShowCookies(false)}>Cerrar</button>
          </div>
        </div>
      )}
      {showProgressPrompt && !userEmail && (
        <div className="progress-prompt" onClick={() => { setShowProgressPrompt(false); localStorage.setItem("vne-progress-prompt-dismissed", "1"); }}>
          <div className="progress-prompt-box" onClick={e => e.stopPropagation()}>
            <h3>Guarda tu progreso</h3>
            <p>Crea una cuenta gratuita para sincronizar tus lecciones completadas en todos tus dispositivos.</p>
            <button onClick={() => { setShowAuth(true); setAuthMode("register"); setShowProgressPrompt(false); }}>Crear cuenta</button>
            <button onClick={() => { setShowProgressPrompt(false); localStorage.setItem("vne-progress-prompt-dismissed", "1"); }}>Ahora no</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;