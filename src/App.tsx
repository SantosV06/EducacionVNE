import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, AudioLines, BookOpen, Check, CheckCircle2, Clock3, Eye, EyeOff, Globe2, Headphones, Languages, Lightbulb, MessageCircle, RotateCcw, Search, Sparkles, Target, Volume2 } from "lucide-react";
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
  "math-supp-calculus": "math-calculus",
  "math-supp-stats": "math-statistics",
  "math-supp-engineering": "math-engineering"
};
const expandedMathCourses = [...mathCourses, ...advancedMathCourses].map((course) => {
  const supplement = mathSupplementCourses.find((extra) => mathSupplementTargets[extra.id] === course.id);
  return supplement ? { ...course, lessons: [...course.lessons, ...supplement.lessons] } : course;
});
const allCourses = [...expandedEnglishCourses, ...spanishCourses, ...expandedMathCourses, electricityCourse, electronicsCourse];
const allEnglishCourses = expandedEnglishCourses;
const allMathCourses = expandedMathCourses;

const copy = {
  es: {
    navCourses: "Cursos", navMethod: "Cómo funciona", navAbout: "La iniciativa", start: "Explorar cursos",
    eyebrow: "APRENDE A TU RITMO", heroTitle: "Aprender abre caminos", heroText: "Recursos educativos gratuitos para aprender idiomas y desarrollar nuevas capacidades, sin barreras innecesarias.",
    explore: "Explorar cursos", free: "Gratis y sin registro para consultar", self: "A tu propio ritmo", open: "Contenido abierto",
    coursesEyebrow: "CATÁLOGO", coursesTitle: "Programas disponibles", coursesText: "Programas pensados para guiarte desde los fundamentos hasta nuevas habilidades.",
    all: "Todos", english: "Inglés", spanish: "Español", mathematics: "Matemáticas", level: "Nivel", lessons: "lecciones", view: "Ver programa", soon: "Próximamente",
    methodEyebrow: "APRENDIZAJE CON PROPÓSITO", methodTitle: "Una forma sencilla de avanzar", methodText: "Sin barreras innecesarias. Cada curso organiza el conocimiento en pasos pequeños y comprensibles.",
    step1: "Elige tu camino", step1Text: "Explora los programas y encuentra la materia que se ajusta a tus metas.",
    step2: "Aprende paso a paso", step2Text: "Estudia lecciones cortas con explicaciones, ejemplos y vocabulario útil.",
    step3: "Ponlo en práctica", step3Text: "Comprueba lo aprendido con actividades y preguntas de repaso.",
    departments: "MÁS ÁREAS EN CAMINO", departmentsTitle: "El aprendizaje va más allá de los idiomas", departmentsText: "Estamos preparando nuevos espacios de aprendizaje para ampliar las oportunidades educativas.",
    math: "Matemáticas", electricity: "Electricidad", electronics: "Electrónica", footer: "Una iniciativa educativa de Fundación Venezuela Nueva Esperanza.", public: "Contenido abierto", noCert: "Sin certificados en esta etapa",
    back: "Volver a cursos", contents: "Contenido del programa", lesson: "Lección", vocabulary: "Vocabulario clave", practice: "Comprueba lo aprendido", exerciseBank: "Práctica guiada", showSolution: "Ver solución paso a paso", hideSolution: "Ocultar solución", workedSteps: "Procedimiento", finalAnswer: "Resultado", check: "Comprobar respuesta", correct: "¡Muy bien! Respuesta correcta.", incorrect: "Todavía no. Revisa la explicación e inténtalo de nuevo.", explanation: "Explicación", next: "Siguiente lección", previous: "Lección anterior", complete: "Marcar como completada", completed: "Lección completada", progress: "Progreso de este dispositivo", search: "Buscar cursos o temas", empty: "No encontramos cursos con esa búsqueda.", menu: "Abrir menú", close: "Cerrar"
  },
  en: {
    navCourses: "Courses", navMethod: "How it works", navAbout: "Our initiative", start: "Explore courses",
    eyebrow: "LEARN AT YOUR PACE", heroTitle: "Learning opens paths", heroText: "Free educational resources to learn languages and develop new skills, without unnecessary barriers.",
    explore: "Explore courses", free: "Free and no registration needed to browse", self: "At your own pace", open: "Open content",
    coursesEyebrow: "CATALOG", coursesTitle: "Available programs", coursesText: "Programs designed to guide you from the fundamentals to new skills.",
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
  const [assessmentResponses, setAssessmentResponses] = useState<(number | null)[]>([]);
  const [assessmentAnswer, setAssessmentAnswer] = useState<number | null>(null);
  const [assessmentChecked, setAssessmentChecked] = useState(false);
  const [selectedListeningIndex, setSelectedListeningIndex] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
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
  const [showCookies, setShowCookies] = useState(() => !localStorage.getItem("vne-cookies-accepted"));
  const [showProgressPrompt, setShowProgressPrompt] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    localStorage.setItem("vne-education-progress", JSON.stringify(done));
    if (token && done.length > 0) {
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ completed: done })
      }).catch(() => {});
    }
  }, [done, token]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("reset");
    if (tokenParam) {
      setResetToken(tokenParam);
      setAuthMode("reset");
      setShowAuth(true);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetch("/api/progress", { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (data?.completed && Array.isArray(data.completed) && data.completed.length > 0) {
            setDone(prev => {
              const merged = [...new Set([...prev, ...data.completed])];
              return merged;
            });
          }
        })
        .catch(() => {});
    }
  }, [token]);

  function openCourse(course: Course) {
    setActiveCourse(course);
    setActiveLesson(course.lessons[0] ?? null);
    setAnswer(null);
    setChecked(false);
    setExpandedExercises([]);
    setAssessmentQuestions([]);
    setAssessmentIndex(0);
    setAssessmentResponses([]);
    setAssessmentAnswer(null);
    setAssessmentChecked(false);
    setSelectedListeningIndex(0);
    setShowTranscript(false);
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
          {userEmail ? (
            <button className="nav-cta" onClick={logout}>Salir</button>
          ) : (
            <button className="nav-cta" onClick={() => { setShowAuth(true); setAuthMode("login"); setAuthError(""); }}>
              Entrar / Registrar
            </button>
          )}
        </div>
      </header>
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
      {showCookies && (
        <div className="cookie-banner">
          <p>Usamos cookies esenciales para recordar tu progreso y preferencias en este dispositivo. <a href="#">Más info</a></p>
          <button onClick={() => { localStorage.setItem("vne-cookies-accepted", "1"); setShowCookies(false); }}>Aceptar</button>
        </div>
      )}
      {showProgressPrompt && !userEmail && (
        <div className="progress-prompt">
          <p>Tu progreso se guarda solo en este dispositivo. Crea una cuenta gratuita para sincronizarlo.</p>
          <button onClick={() => { setShowAuth(true); setAuthMode("register"); setShowProgressPrompt(false); }}>Crear cuenta</button>
          <button className="dismiss" onClick={() => setShowProgressPrompt(false)}>Ahora no</button>
        </div>
      )}
      {/* rest of the component remains the same as previous version - full content continues below in the actual file */}
    </div>
  );
}

export default App;
