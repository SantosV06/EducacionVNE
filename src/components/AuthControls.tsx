import { useEffect, useState, type FormEvent } from "react";
import {
  getSessionUser,
  loginStudent,
  logoutStudent,
  registerStudent,
  requestPasswordReset,
  updateStudentProfile,
} from "../server/auth.functions";

type User = {
  id: string;
  fullName: string;
  email: string;
  role: "student" | "admin" | "instructor";
  photoUrl: string | null;
  createdAt: string;
};

type Props = { lang: "es" | "en" };

export default function AuthControls({ lang }: Props) {
  const es = lang === "es";
  const [user, setUser] = useState<User | null>(null);
  const [mode, setMode] = useState<"login" | "register" | "forgot" | "profile" | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getSessionUser().then((value) => { if (active) setUser(value as User | null); })
      .catch(() => { if (active) setUser(null); });
    return () => { active = false; };
  }, []);

  function open(next: "login" | "register" | "forgot" | "profile") {
    setMode(next);
    setMessage("");
    setError("");
    setPassword("");
    if (next === "profile" && user) { setFullName(user.fullName); setPhotoUrl(user.photoUrl ?? ""); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (mode === "profile") {
        const updated = await updateStudentProfile({ data: { fullName, photoUrl: photoUrl.trim() ? photoUrl.trim() : null } });
        setUser(updated as User);
        setMode(null);
        setBusy(false);
        return;
      }
      if (mode === "register") {
        await registerStudent({ data: { fullName, email, password } });
      } else if (mode === "login") {
        await loginStudent({ data: { email, password } });
      } else if (mode === "forgot") {
        await requestPasswordReset({ data: { email } });
        setMessage(es
          ? "Si el correo está registrado, recibirás instrucciones para recuperar el acceso."
          : "If the address is registered, recovery instructions will be sent.");
        setBusy(false);
        return;
      }
      const current = await getSessionUser();
      setUser(current as User | null);
      setMode(null);
      setPassword("");
    } catch (cause) {
      const raw = cause instanceof Error ? cause.message : "";
      setError(raw.includes("EMAIL_ALREADY_REGISTERED")
        ? (es ? "Ese correo ya tiene una cuenta." : "That email already has an account.")
        : raw.includes("INVALID_CREDENTIALS")
          ? (es ? "Correo o contraseña incorrectos." : "Incorrect email or password.")
          : (es ? "No se pudo completar la operación. Comprueba los datos e inténtalo de nuevo." : "The request could not be completed. Check the details and try again."));
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      await logoutStudent();
      setUser(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {user ? (
        <div className="auth-user">
          <button type="button" className="auth-user-name auth-profile-button" onClick={() => open("profile")}>{user.fullName}</button>
          <button type="button" className="auth-trigger" onClick={signOut} disabled={busy}>
            {es ? "Cerrar sesión" : "Sign out"}
          </button>
        </div>
      ) : (
        <div className="auth-actions">
          <button type="button" className="auth-trigger" onClick={() => open("login")}>
            {es ? "Iniciar sesión" : "Sign in"}
          </button>
          <button type="button" className="auth-trigger auth-trigger-primary" onClick={() => open("register")}>
            {es ? "Crear cuenta" : "Create account"}
          </button>
        </div>
      )}

      {mode && (
        <div className="auth-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setMode(null);
        }}>
          <section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
            <button type="button" className="auth-close" onClick={() => setMode(null)} aria-label={es ? "Cerrar" : "Close"}>×</button>
            <span className="auth-kicker">VNE EDUCACIÓN</span>
            <h2 id="auth-title">
              {mode === "register" ? (es ? "Crear cuenta de estudiante" : "Create a student account")
                : mode === "forgot" ? (es ? "Recuperar contraseña" : "Reset password")
                  : mode === "profile" ? (es ? "Mi perfil" : "My profile")
                    : (es ? "Bienvenido de nuevo" : "Welcome back")}
            </h2>
            <p>{mode === "register"
              ? (es ? "Regístrate para inscribirte y guardar tu avance." : "Create an account to enroll and save your progress.")
              : mode === "forgot"
                ? (es ? "Te enviaremos instrucciones al correo asociado a tu cuenta." : "We will email instructions to the address associated with your account.")
                : mode === "profile"
                  ? (es ? `Miembro desde ${new Date(user?.createdAt ?? Date.now()).toLocaleDateString("es-PA")}.` : `Member since ${new Date(user?.createdAt ?? Date.now()).toLocaleDateString("en-US")}.`)
                  : (es ? "Accede a tus cursos y continúa aprendiendo." : "Access your courses and continue learning.")}</p>
            <form onSubmit={submit}>
              {(mode === "register" || mode === "profile") && (
                <label>{es ? "Nombre completo" : "Full name"}
                  <input value={fullName} onChange={(event) => setFullName(event.target.value)} autoComplete="name" minLength={2} maxLength={120} required />
                </label>
              )}
              {mode !== "profile" && <label>{es ? "Correo electrónico" : "Email"}
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254} required />
              </label>}
              {mode === "profile" && <label>{es ? "Correo electrónico" : "Email"}<input value={user?.email ?? ""} disabled /></label>}
              {mode === "profile" && <label>{es ? "URL de foto (opcional)" : "Photo URL (optional)"}<input type="url" value={photoUrl} onChange={(event) => setPhotoUrl(event.target.value)} placeholder="https://…" /></label>}
              {mode === "login" || mode === "register" ? (
                <label>{es ? "Contraseña" : "Password"}
                  <input type="password" value={password} onChange={(event) => setPassword(event.target.value)}
                    autoComplete={mode === "register" ? "new-password" : "current-password"}
                    minLength={mode === "register" ? 12 : 1} maxLength={128} required />
                  {mode === "register" && <small>{es ? "Mínimo 12 caracteres." : "At least 12 characters."}</small>}
                </label>
              )}
              {error && <p className="auth-error" role="alert">{error}</p>}
              {message && <p className="auth-success" role="status">{message}</p>}
              <button className="auth-submit" type="submit" disabled={busy}>
                {busy ? (es ? "Procesando…" : "Processing…")
                  : mode === "register" ? (es ? "Crear cuenta" : "Create account")
                    : mode === "forgot" ? (es ? "Enviar instrucciones" : "Send instructions")
                      : mode === "profile" ? (es ? "Guardar perfil" : "Save profile")
                        : (es ? "Iniciar sesión" : "Sign in")}
              </button>
            </form>
            {mode === "login" && <button className="auth-text-button" onClick={() => open("forgot")}>{es ? "¿Olvidaste tu contraseña?" : "Forgot your password?"}</button>}
            <div className="auth-switch">
              {mode !== "login" && mode !== "profile" && <button onClick={() => open("login")}>{es ? "Ya tengo una cuenta" : "I already have an account"}</button>}
              {mode !== "register" && mode !== "profile" && <button onClick={() => open("register")}>{es ? "Crear una cuenta" : "Create an account"}</button>}
            </div>
          </section>
        </div>
      )}
    </>
  );
}