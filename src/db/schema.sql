-- EducaciónVNE · Fase 1: cuentas, sesiones y recuperación de acceso.
-- Ejecutar una sola vez en el SQL Editor de Neon.

CREATE TABLE IF NOT EXISTS education_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'student'
    CHECK (role IN ('student', 'admin', 'instructor')),
  photo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS education_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES education_users(id) ON DELETE CASCADE,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS education_sessions_user_idx ON education_sessions(user_id);
CREATE INDEX IF NOT EXISTS education_sessions_expiry_idx ON education_sessions(expires_at);

CREATE TABLE IF NOT EXISTS education_password_resets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES education_users(id) ON DELETE CASCADE,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS education_password_resets_user_idx ON education_password_resets(user_id);
CREATE INDEX IF NOT EXISTS education_password_resets_expiry_idx ON education_password_resets(expires_at);
CREATE UNIQUE INDEX IF NOT EXISTS education_users_email_lower_unique ON education_users(LOWER(email));
CREATE INDEX IF NOT EXISTS education_users_created_at_idx ON education_users(created_at DESC);
CREATE TABLE IF NOT EXISTS education_auth_rate_limits (
  key_hash CHAR(64) PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0)
);
CREATE INDEX IF NOT EXISTS education_auth_rate_limits_window_idx
  ON education_auth_rate_limits(window_started_at);
