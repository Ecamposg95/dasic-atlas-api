# Recap del proyecto · Atlas ONE para DASIC Industrial

> **Corte:** 6 de diciembre de 2026 · rama `main` en `5be65f38` (PR #15).
> Todas las cifras de este documento se midieron ese día contra el repositorio (`git`, conteo de archivos, GitHub). Donde algo es una estimación o no consta en el repo, se dice.

---

## 1. En una página

| | |
|---|---|
| **Qué es** | ERP/CRM a la medida de DASIC Industrial: cotizador costo + utilidad multimoneda, CRM de pipeline, compras, remisiones con entregas parciales, inventario auditable, cobranza y analítica |
| **Quién lo construye** | Atlas Tech (un desarrollador, con asistencia de Claude Code) |
| **Estado** | En producción en Railway, con autodeploy desde `main` |
| **Sustituye a** | La operación previa en Excel (CRM, lista de materiales, tipo de cambio) y Word (cotizaciones) |
| **Periodo** | Primer commit el 13 de noviembre de 2025; desarrollo real de abril a diciembre de 2026 |
| **Tamaño** | 848 commits · 15 pull requests · ~61,600 líneas de código propio · 252 endpoints · 48 tablas · 36 páginas |
| **Esfuerzo** | 44 días con commits · unas 175 horas estimadas a partir de las marcas de tiempo de los commits |

---

## 2. Qué se construyó

| Área | Módulos |
|---|---|
| **Comercial** | Dashboard · CRM v2 (Kanban, detalle de deal, actividades con timeline, métricas por etapa) · Cotizador · Borradores · Seguimiento · Recordatorios |
| **Clientes** | Empresas y contactos con deduplicación · Plantas y activos instalados · Estado de cuenta |
| **Operación** | Remisiones v2 (borrador → emitida → recibida / cancelada, entregas parciales) · Compras y OC desde cotización · Fantasmas · Reportes de servicio · Gastos |
| **Catálogo** | Inventario costo-first con kardex y reservas · Servicios · Precios por proveedor · Diccionarios y catálogos SAT |
| **Finanzas** | Centro de cobranza con aging y pago FIFO · Tipo de cambio (Banxico) con modelo direccional |
| **Reportes** | Analítica de ventas y operativa |
| **Plataforma** | Consola super-admin: usuarios, configuración en runtime, interruptor de acceso, auditoría, salud y mantenimiento |

Flujo que cubre: `Prospecto → Oportunidad → Cotización → Venta → Compra → Entrega → Cobranza`.

---

## 3. Con qué se construyó

### Aplicación

| Capa | Tecnología |
|---|---|
| Backend | Python 3.11 · FastAPI · SQLAlchemy 2.x · Alembic · Pydantic |
| Base de datos | PostgreSQL (driver `psycopg`) |
| Autenticación | JWT (`python-jose`) en cookie HttpOnly · `passlib[bcrypt]` · `starlette-csrf` |
| Frontend | React 18 · Vite 5 · TypeScript 5 · Tailwind 3 · shadcn/ui (Radix) · Zustand 5 · TanStack Query 5 · React Router 6 |
| Gráficas e interacción | recharts 3 · `@dnd-kit` · lucide-react |
| Documentos | Plantillas Jinja imprimibles · `fpdf2` · `python-docx` · `openpyxl` · `qrcode` |
| Integraciones | Banxico SIE (TC FIX, serie SF63528) con respaldo en `open.er-api.com` · SMTP · Anthropic SDK (sugerencias comerciales) |

### Calidad y operación

| | |
|---|---|
| Pruebas backend | `pytest`: 214 funciones de prueba en 30 archivos. En SQLite pasan 208 y se omiten las marcadas `postgres`; CI las corre todas sobre PostgreSQL 16 |
| Pruebas frontend | `vitest`: 161 pruebas en 11 archivos (motor de cálculo, store del cotizador, fechas, formato, contraste de tokens, componentes) |
| Lint y tipos | `ruff` (backend) · `tsc -b` estricto (frontend) |
| CI | GitHub Actions en cada push a `main` y cada PR: ruff + pytest, typecheck + vitest + build. Valida, no bloquea el deploy |
| Hosting | Railway: servicio API + PostgreSQL, ambientes `production` y `staging`. Builder Railpack, proceso `uvicorn` |
| Repositorio | GitHub, público. Ramas vivas: `main`, `staging`, `stable/v1.0-pre-refactor` |

### Herramientas de desarrollo

- **Claude Code** como asistente de programación. En los 824 commits que no son merges hay 536 firmas `Co-Authored-By` de un modelo de Claude:

  | Modelo | Commits |
  |---|---:|
  | Claude Opus 4.7 | 174 |
  | Claude Fable 5 | 135 |
  | Claude Sonnet 4.6 | 83 |
  | Claude Opus 4.8 | 81 |
  | Claude Opus 5 | 47 |
  | Claude Fable 5.2 | 7 |
  | Claude Fable 5.1 | 5 |
  | Claude Sonnet 5.5 | 4 |

- **Playwright + Chromium** para revisar pantallas por captura (claro, oscuro, 1440 / 1280 / 1024 / 390 px) contra un backend local con datos de demostración.
- **Docker** para levantar PostgreSQL y el backend de pruebas.
- **Skill `atlas-tech-brand`** (en `.claude/skills/`) como fuente de las reglas de marca.

---

## 4. Cómo se construyó

- **Specs y planes antes del código.** Cada feature grande tiene su diseño en `docs/superpowers/specs/` y su plan por fases en `docs/superpowers/plans/` (unos 45 documentos).
- **Commits convencionales.** 387 `feat`, 183 `fix`, 86 `docs`, 64 `refactor`, 46 `chore`, 26 `build`, 10 `test`.
- **Pull requests para lo que toca producción.** 15 PRs, todos mergeados. Desde agosto, cada uno pasa por CI antes del merge.
- **Reglas de negocio en el servidor.** Folios, totales y movimientos de stock nunca se calculan en el navegador.
- **Auditorías periódicas** (agosto y noviembre de 2026) que alimentan `docs/current-state/backlog.md`, la lista única y priorizada de pendientes.
- **Verificación declarada.** Cada PR dice qué se probó y qué no; lo no probado a mano queda escrito.

### Línea de tiempo

| Periodo | Commits | Qué pasó |
|---|---:|---|
| Nov–Dic 2025 | 7 | Repositorio inicial |
| Abril 2026 | 111 | MVP DASIC: retiro del esquema multi-tenant, RBAC por roles, catálogo costo-first, cotizador robusto, seguimiento, sidebar |
| Mayo 2026 | 204 | Migración completa de SSR (Jinja + Alpine) a SPA React el día 22 · TC explícito en el cotizador · overhaul de UX |
| Junio 2026 | 314 | Empresas y contactos con dedup · OC y fantasmas con recepción parcial · campos SAT · cotización en Word · consola super-admin · CRM Kanban · cobranza · recordatorios |
| Agosto 2026 | 188 | Remisiones v2 con arquitectura por dominios · CRM v2 · base instalada · design system · TC direccional · CI con PostgreSQL · staging · cierre de 6 endpoints sin autenticación · fechas a `DATE` · auditoría de mutaciones |
| Octubre 2026 | 10 | Hotfix: 8 endpoints de dashboard y reportes que fallaban con 500 desde agosto |
| Noviembre 2026 | 10 | Interruptor de acceso a la plataforma · arreglos de la auditoría de noviembre · firma de Atlas Tech |
| Diciembre 2026 | 4 | Tema con estructura Atlas Tech y acento DASIC · formato único de dinero y fechas · estados de error · modales unificados |

No hubo commits en julio ni en septiembre de 2026. El día de más actividad fue el 1 de junio (89 commits).

---

## 5. Cuánto

### Código (versionado, sin contar el build ni `package-lock.json`)

| | Archivos | Líneas |
|---|---:|---:|
| Backend `app/` (Python) | 114 | 20,463 |
| Pruebas backend `tests/` | 32 | 4,838 |
| Frontend `web/src/` (TS / TSX, incluye sus pruebas) | 310 | 36,343 |
| Documentación (`.md`) | 112 | ~30,000 |

Movimiento total en el historial: 148,947 líneas agregadas y 37,091 eliminadas.

### Sistema

| | |
|---|---:|
| Endpoints HTTP | 252 |
| Routers (`app/routers/` + dominio remisiones) | 24 + 1 |
| Servicios (`app/services/`) | 13 |
| Módulos de modelos · tablas | 24 · 48 |
| Revisiones Alembic | 55 |
| Features de la SPA · páginas | 25 · 36 |
| Primitivas de UI (`components/ui/`) | 22 |
| Peso del build de producción (`app/static/dist/`) | 1.7 MB |

### Esfuerzo

| | |
|---|---:|
| Commits | 848 (824 sin merges) |
| Pull requests mergeados | 15 |
| Días con al menos un commit | 44 |
| Sesiones de trabajo (commits separados por menos de 2 h) | 74 |
| Horas estimadas | ~175 |

La cifra de horas es una estimación: suma la duración de cada sesión de commits más media hora de arranque. No cuenta tiempo de análisis, reuniones ni pruebas que no terminaron en commit, así que el esfuerzo real es mayor.

### Costo

El repositorio **no registra costos en dinero**. Para completar esta sección hacen falta datos que viven fuera del repo:

| Concepto | Dónde consultarlo |
|---|---|
| Hosting (Railway: API + PostgreSQL, dos ambientes) | Panel de Railway → Billing / Usage. El backlog anota un límite duro de uso de 30 en el workspace |
| Asistente de IA (Claude Code) | Consola o suscripción de Anthropic |
| API de Anthropic en producción (sugerencias del cotizador) | Consola de Anthropic, por la llave `ANTHROPIC_API_KEY` |
| Dominio, correo SMTP | Proveedor correspondiente |
| Honorarios de desarrollo | Acuerdo Atlas Tech – DASIC |

Banxico (registro gratuito) y GitHub Actions en repositorio público no generan costo.

---

## 6. Incidentes y lecciones

| Fecha | Qué pasó | Qué quedó |
|---|---|---|
| Ago 2026 | Seis endpoints respondían sin credenciales, uno de escritura | Cerrados; un barrido de todas las rutas montadas lo vigila en la suite |
| Ago 2026 | El mismo documento mostraba dos fechas según la pantalla (instante vs. día de calendario) | `fecha_creacion` y `fecha_vencimiento` pasaron a `DATE` |
| Ago–Oct 2026 | El cambio a `DATE` dejó 8 endpoints con error 500; 859 errores en logs que nadie vio en dos meses | Hotfix del 5 de octubre y pruebas de todos los GET de dashboard y reportes. Lección: nadie mira los logs de producción |
| 22–23 Nov 2026 | Unas 34 horas con todo el workspace de Railway apagado; causa no confirmada (apunta a facturación) | Pendiente: confirmar en Billing, ajustar el límite y poner un monitor externo |
| Nov 2026 | Convertir una cotización liberaba su folio y la siguiente lo repetía; Auto-OC respondía 500; usuarios desactivados seguían entrando | Corregido en el PR #11 con 14 pruebas de regresión |
| Nov 2026 | La contraseña inicial del admin estaba en el código de un repo público | Salió del código (`INITIAL_ADMIN_PASSWORD`); sigue en el historial de git, así que debe estar cambiada |

---

## 7. Qué falta

La lista priorizada vive en [`current-state/backlog.md`](current-state/backlog.md). Resumen:

1. **Decisiones de producto abiertas** (facturación en parcialidades, "autorizado" e importes en la remisión): bloquean el documento oficial de remisión y el módulo de facturación.
2. **Golden path remisión → factura → pago**: olas 2 y 3 bloqueadas por lo anterior; falta la suite E2E.
3. **Deuda estructural**: routers gordos (`ventas.py` con 2,472 líneas), doble vía de esquema (Alembic + backfill), RBAC en dos mecanismos.
4. **Operación**: monitor de disponibilidad, revisión de logs, confirmar que el servicio de staging despliega la rama `staging`.
5. **Sin probar a mano**: los cambios de diciembre (tema, formato, modales, regla de saldos vencidos) se verificaron con pruebas automáticas y capturas, no con una persona guardando cotizaciones, pagos y remisiones.
6. **Producto**: producción tenía 473 productos fantasma contra 17 de catálogo (medición de noviembre); una carga o promoción masiva es probablemente el mayor retorno pendiente.

---

## 8. Dónde está cada cosa

| Necesito… | Documento |
|---|---|
| Reglas para trabajar en el repo | [`CLAUDE.md`](../CLAUDE.md) |
| Panorama del producto y sus módulos | [`Atlas-ONE-Proyecto.md`](Atlas-ONE-Proyecto.md) |
| Estado del repo con cifras | [`context/02_REPO_CURRENT_STATE.md`](../context/02_REPO_CURRENT_STATE.md) |
| Qué falta, en orden | [`current-state/backlog.md`](current-state/backlog.md) |
| Riesgos | [`current-state/risk-register.md`](current-state/risk-register.md) |
| Tablas y columnas | [`reference/documentacion-tecnica.md`](reference/documentacion-tecnica.md) |
| Levantar el proyecto, probar, desplegar | [`development/`](development/) |
| El porqué de un diseño | [`superpowers/specs/`](superpowers/specs/) |

### Cómo regenerar las cifras

```bash
git rev-list --count HEAD                                  # commits
git log --format=%ad --date=short | sort -u | wc -l        # días con commits
git log --format=%B | grep -i '^Co-Authored-By' | sort | uniq -c
gh pr list --state all --limit 200                         # pull requests
grep -rhoE '@(router|app)\.(get|post|put|patch|delete)\(' app | wc -l   # endpoints
grep -rhoE '__tablename__' app/models | wc -l              # tablas
ls migrations/versions/*.py | wc -l                        # revisiones Alembic
grep -rhE '^\s*(async )?def test_' tests | wc -l           # pruebas backend
cd web && npm run test                                     # pruebas frontend
```
