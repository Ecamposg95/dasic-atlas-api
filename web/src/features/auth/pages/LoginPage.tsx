import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, AlertCircle, Loader2, Check } from 'lucide-react';
import { api, normalizeDetail } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { branding } from '@/lib/branding';
import { AtlasLockup, AtlasMark, ATLAS_URL } from '@/components/brand/Atlas';
import { useAuth, type User } from '@/stores/auth';
import { useSuspension } from '@/stores/suspension';

const VENTAJAS = branding.loginBullets;

/** Firma de Atlas Tech: lockup + versión. El ember solo aparece aquí. */
function Credito({ className = '' }: { className?: string }) {
  return (
    <a
      href={ATLAS_URL}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-2.5 text-[11px] rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-atlas-amber ${className}`}
    >
      <span className="opacity-70">Una plataforma de</span>
      <AtlasLockup className="text-[13px] transition-colors group-hover:text-atlas-ember" markClassName="h-4" />
      <span className="font-mono text-[10px] opacity-60">{branding.productVersion}</span>
    </a>
  );
}

/** Delay de entrada escalonada (respetando prefers-reduced-motion vía CSS). */
const stagger = (i: number) => ({ animationDelay: `${120 + i * 110}ms` });

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const setUser = useAuth((s) => s.setUser);

  // Si ya hay cookie válida, redirigir directo al dashboard (matching el
  // comportamiento previo de Jinja `view_login` que hacía RedirectResponse).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const me = await api.get<User>('/api/auth/me');
        if (cancelled) return;
        setUser(me);
        navigate('/spa/dashboard', { replace: true });
      } catch {
        // 401 esperado si no hay sesión — mantener login visible.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigate, setUser]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      // El endpoint /api/auth/login espera form-urlencoded (OAuth2PasswordRequestForm),
      // no JSON. El wrapper `api.post` hardcodea Content-Type: application/json,
      // así que aquí usamos `fetch` directo y normalizamos el detail con la
      // misma función que el wrapper para evitar React #31 cuando 422 trae
      // un array de errores Pydantic.
      const r = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ username: email, password, remember: String(remember) }).toString(),
      });
      if (!r.ok) {
        const body = (await r.json().catch(() => ({}))) as { detail?: unknown };
        setError(normalizeDetail(body.detail, 'Credenciales incorrectas'));
        setBusy(false);
        return;
      }
      const me = await api.get<User>('/api/auth/me');
      // Un 423 previo en esta pestaña (otra cuenta, o antes de reactivar) deja
      // marcada la suspensión; un login exitoso la desmiente.
      useSuspension.getState().limpiar();
      setUser(me);
      navigate('/spa/dashboard', { replace: true });
    } catch {
      setError('Error de conexión. Intenta de nuevo.');
      setBusy(false);
    }
  }

  const hideOnError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    (e.currentTarget as HTMLImageElement).style.display = 'none';
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* ── Panel de marca (solo desktop) — negro absoluto en ambos temas ── */}
      <aside className="relative hidden lg:flex lg:w-[46%] flex-col justify-between overflow-hidden p-12 bg-atlas-black text-atlas-ink">
        {/* Glow ambiente con deriva lenta */}
        <div className="login-blob pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent-glow/20 blur-3xl" />
        <div className="login-blob-alt pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-accent-deep/20 blur-3xl" />
        {/* Contraluz índigo (marca Atlas): segunda luz, opuesta al acento */}
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-[28rem] w-[34rem] rounded-full bg-atlas-indigo/25 blur-3xl" />
        {/* Línea de señal con barrido */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-deep/40 via-accent-glow/30 to-transparent" />
          <div className="login-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent-glow to-transparent" />
        </div>

        {/* Horizonte Atlas: arco de luz ember, muy tenue, detrás del crédito */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-[236px] h-[280px] w-[150%] rounded-[50%] border-t border-atlas-amber/50 opacity-70"
          style={{
            boxShadow: '0 -4px 28px rgba(255,140,60,.38), 0 -18px 90px rgba(255,106,31,.20)',
            background:
              'radial-gradient(50% 30% at 50% 0%, rgba(255,140,60,.22), rgba(122,36,10,.14) 45%, rgba(5,5,5,0) 75%)',
          }}
        />

        {/* Marca */}
        <div className="login-fade-up relative z-10 flex items-center gap-3" style={stagger(0)}>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-accent-glow to-accent-deep flex items-center justify-center shadow-glow-accent">
            <span className="text-base font-semibold text-atlas-black">{branding.organizationName.charAt(0)}</span>
          </div>
          {branding.logoUrl && (
            <img
              src={branding.logoUrl}
              alt={branding.organizationName}
              className="h-12 w-auto object-contain drop-shadow-2xl"
              onError={hideOnError}
            />
          )}
        </div>

        {/* Mensaje central */}
        <div className="relative z-10 max-w-md">
          <p className="login-fade-up font-mono text-[11px] uppercase tracking-[0.24em] text-accent-glow mb-5" style={stagger(1)}>
            {branding.tagline}
          </p>
          <h2
            className="login-fade-up flex items-center gap-3.5 text-[52px] leading-none tracking-[-0.035em] text-atlas-ink"
            style={stagger(2)}
          >
            <AtlasMark className="h-11" />
            <span>
              <span className="font-normal">Atlas</span> <span className="font-light text-sidebar-text/70">ONE</span>
            </span>
          </h2>
          <p className="login-fade-up mt-6 text-xl font-light text-sidebar-text leading-relaxed" style={stagger(3)}>
            {branding.loginHeadline}
          </p>
          <ul className="mt-9 space-y-4">
            {VENTAJAS.map((v, i) => (
              <li key={v} className="login-fade-up flex items-center gap-3 font-light text-sidebar-text" style={stagger(4 + i)}>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-glow/15 text-accent-glow border border-accent-glow/25">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {v}
              </li>
            ))}
          </ul>
        </div>

        <div className="login-fade-up relative z-10 text-sidebar-text" style={stagger(7)}>
          <Credito />
        </div>
      </aside>

      {/* ── Panel del formulario (theme-aware) ─────────────────────────── */}
      <main className="flex flex-1 items-center justify-center p-6 sm:p-10 app-canvas">
        <div className="w-full max-w-sm">
          {/* Marca compacta (solo móvil) */}
          <div className="login-fade-up lg:hidden mb-8 flex flex-col items-center gap-3" style={stagger(0)}>
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-accent-glow to-accent-deep flex items-center justify-center shadow-glow-accent">
              <span className="text-base font-semibold text-atlas-black">{branding.organizationName.charAt(0)}</span>
            </div>
            {branding.logoUrl && (
              <img
                src={branding.logoUrl}
                alt={branding.organizationName}
                className="h-12 w-auto object-contain"
                onError={hideOnError}
              />
            )}
          </div>

          <div className="login-fade-up bg-card/80 backdrop-blur-xl border border-border rounded-2xl shadow-elev-3 overflow-hidden" style={stagger(1)}>
            {/* Filo superior de acento */}
            <div className="h-[3px] bg-gradient-to-r from-accent-glow via-accent-deep to-transparent" />
            <div className="p-7 sm:p-8">
              <div className="mb-6">
                <h1 className="text-[26px] leading-tight font-light tracking-[-0.03em]">Bienvenido de vuelta</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Inicia sesión en {branding.productName}
                </p>
              </div>

              {error && (
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-sm text-danger" role="alert">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="mb-1.5 block text-xs text-muted-foreground">
                    Correo electrónico
                  </label>
                  <Input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    autoFocus
                    placeholder={branding.emailPlaceholder}
                    className="h-11 bg-background/60"
                  />
                </div>

                <div>
                  <label htmlFor="login-pass" className="mb-1.5 block text-xs text-muted-foreground">
                    Contraseña
                  </label>
                  <div className="relative">
                    <Input
                      id="login-pass"
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                      placeholder="••••••••"
                      className="h-11 bg-background/60 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 accent-accent-glow"
                  />
                  Recordar sesión en este equipo
                </label>

                <Button type="submit" size="lg" disabled={busy} className="group mt-2 w-full gap-2">
                  {busy ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Verificando…</span>
                    </>
                  ) : (
                    <>
                      <span>Ingresar al sistema</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>

          <div className="login-fade-up mt-8 flex justify-center text-muted-foreground lg:hidden" style={stagger(2)}>
            <Credito />
          </div>
        </div>
      </main>
    </div>
  );
}
