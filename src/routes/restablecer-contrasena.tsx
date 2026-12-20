import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { resetStudentPassword } from "../server/auth.functions";

export const Route = createFileRoute("/restablecer-contrasena")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { token } = Route.useSearch();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (password !== confirmation) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setBusy(true);
    try {
      await resetStudentPassword({ data: { token, password } });
      setMessage("Tu contraseña fue actualizada. Ya puedes iniciar sesión.");
    } catch {
      setError("El enlace no es válido o ha vencido. Solicita una nueva recuperación.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-reset-page">
      <section className="auth-dialog">
        <span className="auth-kicker">VNE EDUCACIÓN</span>
        <h2>Crear una contraseña nueva</h2>
        {!token ? <p>Falta el enlace de recuperación. Solicita uno desde el inicio de sesión.</p> : (
          <form onSubmit={submit}>
            <label>Nueva contraseña
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={12} maxLength={128} autoComplete="new-password" required />
            </label>
            <label>Confirmar contraseña
              <input type="password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} minLength={12} maxLength={128} autoComplete="new-password" required />
            </label>
            {error && <p className="auth-error" role="alert">{error}</p>}
            {message && <p className="auth-success" role="status">{message}</p>}
            <button className="auth-submit" type="submit" disabled={busy || Boolean(message)}>{busy ? "Guardando…" : "Actualizar contraseña"}</button>
          </form>
        )}
        <Link to="/" className="auth-return-link">Volver a VNE Educación</Link>
      </section>
    </main>
  );
}