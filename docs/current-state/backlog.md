# Backlog — estado al 6 de diciembre de 2026

> **Fuente única de qué falta.** Consolida los pendientes repartidos en `bugs-funcionales.md`, `technical-debt.md`, `risk-register.md`, `testing.md`, `consistencia-visual.md`, `oportunidades-por-modulo.md` y el spec del golden path. Esos documentos siguen siendo la referencia de *detalle*; este dice **en qué orden**.
>
> Cada estado de aquí está **verificado contra el código o contra producción**, no recordado. Cuando un conteo aparece, se midió.

---

## P0 · Bloqueado por decisión ajena

Nada de esto avanza sin respuesta, y **P1 depende de las tres primeras**.

| # | Pregunta | Para | Bloquea |
|---|---|---|---|
| 1 | ¿Una venta puede facturarse en parcialidades? | Vania | Modelo de datos de la Ola 3. Si sí, `facturas` es tabla propia 1:N; si no, bastan campos en la orden |
| 2 | ¿"Autorizado" es un usuario del sistema, texto libre, o ambos? | Vania / Axel | Ola 2 (E3) |
| 3 | ¿La remisión imprime importes: siempre, nunca, o según el caso? | Vania / Axel | Ola 2 (E3). Hoy es un toggle |
| 4 | ¿Longitud del consecutivo de folio y reinicio mensual? Hoy 4 dígitos, mensual | Axel | Confirmación, no cambio |
| 5 | Tras un refetch del cotizador, ¿gana el servidor o lo que el usuario escribe? | Emmanuel | La mitad abierta del bug #7 |
| 6 | Módulo `compras`: ¿se abre a Ventas y Operativo, o se cierra en la matriz? | Emmanuel | `permissions.py` lo declara visible para ambos mientras sus 11 endpoints exigen admin o gerencia. **La matriz se contradice a sí misma** |
| 7 | En el orden de cobro, ¿un cargo **sin** fecha de vencimiento debe cobrarse antes que uno vencido? | Administración | Hoy sí (`nullsfirst`). Puede ser deliberado o efecto colateral; el comportamiento está fijado en una prueba |
| 8 | ¿Qué día se capturó realmente **C-2608009**? | Emmanuel | Si fue la tarde del 5, su fecha guardada (6 de agosto) está corrida por el bug del cotizador que se corrigió esa mañana. Determina si hay documentos que corregir |

### Operativos, no de producto

- ~~GitHub Actions dejó de crear runs el 6 de agosto~~ **Resuelto solo:** desde el 8 de agosto los runs se crean y pasan en verde con normalidad (verificado 2026-08-20).
- **Staging apunta a `main`**, así que hoy es un espejo y no una compuerta previa. La rama `staging` existe y está subida; falta cambiarla en el panel de Railway (la API rechaza ese cambio desde fuera). 30 segundos. La rama `staging` **ya está al día con `main`** (`5be65f38`, 2026-12-03); lo que no se ha confirmado es a qué rama apunta el servicio.
- **Caída de ~34 horas del workspace completo (2026-11-22 08:03 UTC → 2026-11-23 17:50 UTC).** Railway retiró y luego redesplegó todos los servicios de todos los proyectos, sin commit nuevo. Causa no confirmada; apunta a suspensión por facturación (límite duro de uso de 30). Pendiente: confirmar en Billing/Usage, ajustar el límite y poner un monitor externo de disponibilidad. Ver R12 en `risk-register.md`.

---

## P1 · Golden path — olas 2 a 4

Detalle en `docs/superpowers/specs/2026-08-05-golden-path-remisiones-facturacion-design.md`. **Las olas 0 y 1 están cerradas** (ver anexo).

**Ola 2 · E3 — documento oficial.** *Bloqueada por las decisiones 2 y 3.*
Columnas nuevas en `remisiones` (`autorizado_nombre`, `autorizado_usuario_id`, `documentos_relacionados`) con migración **y** espejo en `_BACKFILL_DDL`. PDF con ATENTAMENTE, línea de firma, autorizado y relacionados condicionales, desde la misma fuente que la vista previa.

**Ola 3 · E4 — facturación y pago.** *Bloqueada por la decisión 1.*
Facturado **se almacena** en la orden; pagado **se deriva** de CxC. Sin columna `pagado` que pueda contradecir al saldo.

**Ola 4 · E5/E6 — endurecer.** *No bloqueada.*
- ~~Ampliar la auditoría más allá de cotizaciones y fusiones~~ **Hecho (2026-08-20):** `audit_log` + `audit_service` capturan deletes de cliente/contacto/producto/gasto, cambios de precio y ciclo de vida de usuarios; la consola expone además los ajustes de stock. Spec: `docs/superpowers/specs/2026-08-20-auditoria-mutaciones-design.md`. Fuera de esa entrega: upload-csv masivo y cambio de contraseña (segunda pasada).
- Retirar el editor legacy demostrando que ninguna ruta activa lo alcanza.
- Quitar la carga completa de catálogo del KPI legacy.
- Suite E2E del golden path.

---

## P2 · Lo que quedó a medias

- **Prueba manual de los cambios de diciembre (PR #14 y #15).** El cambio de tema, el formato único, los modales del cotizador y la regla de saldos vencidos se verificaron con pruebas automáticas y capturas, no en navegador por una persona. Falta recorrer los flujos de guardar: cotización, pago y remisión.
- **Fecha de OC y de remisión en los listados.** `ComprasPage` y `RemisionesPage` formatean `fecha` y `fecha_remision` (ambas `timestamptz`) con `formatFechaDoc`; una OC capturada después de las 18:00 puede listarse con fecha del día siguiente. Falta confirmar cómo se captura `fecha_remision` antes de cambiarlo a `formatFechaInstante`.

Trabajo empezado y no terminado. Va antes que lo nuevo: media adopción es peor que ninguna, porque nadie sabe qué esperar.

- **Estado de error por página.** Medido el 2026-12-06: **23 de 36 páginas importan `QueryError`**. Dashboard, FX, reportes y reportes de servicio se cerraron en diciembre. De las 13 restantes, dos no aplican —`LoginPage` es un formulario con su propio error y `CrearRemisionPage` es código muerto sin ruta—; las otras son KPIs, catálogos, detalle de empresa, detalle de deal, seguimiento, cotizador, editor de remisión y cuatro de la consola (inicio, usuarios, salud y mantenimiento). Algunas tienen banner propio o delegan en componentes: hay que revisarlas una por una. El patrón está probado en tres formas (fila de tabla, bloque suelto y banner de página cuando hay varias consultas); lo que falta es mecánico.
- **Bug #7, mitad abierta.** Guardar ya no cierra los paneles de detalle, pero un refetch que aterrice mientras se teclea sigue pisando la edición. Depende de la decisión 5.
- **`B904` diferido en ruff** (67 casos): `raise ... from exc` dentro de un `except` conserva la causa en el traceback. Arreglarlo hoy habría tapado los cambios funcionales que lo acompañaban. Va en su propio commit.

---

## P3 · Deuda estructural

| Deuda | Estado verificado | Tamaño |
|---|---|---|
| **Routers gordos** | `ventas.py` **2 472 líneas**, `compras.py` 1 207, `clientes.py` 1 183, `productos.py` 1 003. Patrón de salida probado en `app/domains/remisiones/`. **Ya tiene red**: totales, redondeo, fechas, stock y cobranza están cubiertos por pruebas | L, incremental |
| **Doble vía de esquema** | **84** `ADD COLUMN IF NOT EXISTS` en `seeds.py`. Railway no corre Alembic, así que toda columna nueva exige entrada doble; olvidarla es un 500 | L |
| **Revisión base de Alembic** | La cadena no arranca desde vacío (53 revisiones + la de hoy). Atenuante: el despliegue tampoco corre Alembic, así que CI ya ejercita el camino real de producción. Ver `testing.md` | L, y una salida toca producción |
| **RBAC en dos mecanismos** | La matriz declarativa es el camino nuevo y ya la usan remisiones y la UI; el resto de routers sigue con helpers rol-string | M, incremental |
| **Branding en el backend** | **22** ocurrencias de "DASIC" en documentos de `compras.py`/`clientes.py` y en el título de la app. Bloquea la identidad neutra SaaS del lado servidor | S |
| **`useProveedores` ×4** | Cuatro definiciones (`compras`, `cotizador`, `fantasmas`, `inventario`) con claves divergentes → cachés duplicados. Es la misma clase de bug que se corrigió en cobranza extrayendo un helper | S |
| **Decimales `number \| string`** | El backend serializa `Decimal` como string y los types lo modelan como unión. Contrato frágil en ordenamientos y sumas | M |
| **Tipos de fecha en el resto del modelo** | `ordenes_venta` ya usa `DATE`. Conviene revisar si otras tablas guardan fechas de calendario como timestamp — la misma trampa | S, auditoría |
| **Día UTC vs. día de negocio en filtros** | `hero`, `tendencia` y `tops` del dashboard, y `ventas-mes`, `top-*`, `ranking-vendedores` de reportes, comparan columnas `DATE` contra `datetime.utcnow()`. No revientan (PostgreSQL convierte), pero después de las 18:00 de CDMX usan el día de mañana: la ventana "hoy" se vacía y el borde de 30 días se corre uno. Desde el hotfix de octubre `pipeline` usa el día de negocio y `hero` el de UTC, así que pueden discrepar por la tarde | S |
| **`liberar_vencidas` libera un día antes** | `inventario.py` filtra `fecha_vencimiento < utcnow()`; con la columna en `DATE`, una cotización que vence **hoy** pierde sus reservas de stock desde las 18:00 del día anterior. El dashboard ya la trata como vigente (0 días). Es regla de negocio sobre una ruta de escritura: requiere confirmar con el equipo si la vigencia incluye el día de vencimiento, y su propia prueba | S, con decisión |

---

## P4 · Consistencia visual

Detalle y conteos en `consistencia-visual.md`. El punto 1 (contraste de `status-tones`) **está cerrado**. Los conteos de abajo son de agosto, anteriores al cambio de tema de diciembre (que pasó ~670 colores crudos a tokens y unificó radios, píldoras y nombres accesibles): **hay que volver a medirlos** antes de trabajarlos. Lo que queda, por impacto:

1. **Corregir el mapa canónico de estados** — `inactivo` es *danger* cuando un cliente inactivo no es un error; `borrador` y `descartado` igual. Es un juicio de producto sobre qué color merece cada estado, por eso se separó del arreglo de contraste.
2. **`rounded` a secas → `rounded-md`** en 164 sitios: un radio que el sistema nunca definió.
3. **Unificar el icono de editar** (4 glifos distintos) y el botón-acción-de-fila (6 formas, 26 con área táctil bajo el mínimo).
4. Densidad de tabla a `px-4 py-3` en los 7 listados que usan la otra escala.
5. Migrar los ~50 `"Cargando…"` a skeleton, empezando por el dashboard.

---

## P5 · Oportunidades de producto

Detalle en `oportunidades-por-modulo.md`. Doce quick wins de esfuerzo S. Las tres de mejor retorno:

1. **CxC** — cablear el modal de registrar pago en la fila de vencimiento: **el componente y su hook ya existen sin usarse**. Hoy quien cobra va cliente por cliente.
2. **Export CSV** en gastos, inventario y aging — los módulos contables no tienen salida a Excel, y en inventario cierra el ciclo editar-y-resubir.
3. **Filtros en el Kanban del CRM** — es el único módulo sin ninguno.

> **Anotado en contra del plan:** producción tiene **473 productos fantasma contra 17 de catálogo**. El equipo cotiza mayoritariamente artículos que no existen en el sistema. Ninguna ola lo resuelve y probablemente sea el mayor retorno por hora de todo el backlog. Amerita un microciclo de carga o promoción masiva con Vania y Axel.

---

## Anexo · Cerrado (para no re-abrirlo)

**Ola 0** — staging con aislamiento probado, CI con PostgreSQL 16, `conftest` dual y **UAT-05 verificado por primera vez**, comprobado por mutación.

**Ola 1** — los 15 bugs del top de la auditoría, salvo media entrada del #7.

**Seguridad** — seis endpoints respondían sin credenciales, uno de ellos de **escritura**. Cerrados y verificados con 401 en producción. El guardián es un barrido de todas las rutas montadas, no una prueba por endpoint.

**Cobertura de pruebas** — de ~75 a **156** en el backend (PostgreSQL) y de 35 a **123** en el frontend, con harness de componentes React. Encontraron **cuatro defectos de producción, todos silenciosos**: un pago que desaparecía del saldo con dos cobradores simultáneos, un importe guardado distinto del aprobado, el calendario adelantado medio día, y errores de formulario que ningún lector de pantalla anunciaba.

**Fechas** — corregido de raíz. `fecha_creacion` y `fecha_vencimiento` pasan de instante a `DATE`, con conversión que distingue los dos orígenes de los datos (139 filas escritas por el cotizador vs. 56 generadas por el backend). Verificado contra producción. Antes, el mismo documento mostraba dos fechas distintas según la pantalla.

**Fechas, segunda parte (2026-10-05)** — el paso a `DATE` dejó **ocho endpoints** tratando la fecha como instante. Cinco devolvían 500 en producción desde el despliegue del 6 de agosto (`pipeline`, `alertas`, `heatmap` y `kpis` del dashboard, y `ultima-cotizacion-cliente` del cotizador): los logs de Railway conservan **859 errores entre el 7 de septiembre y el 2 de octubre**. Otros tres reventaban igual pero nadie abrió esa pantalla en la ventana de los logs (`vencimientos-proximos`, `conversion-cotizaciones` y `ordenes-pendientes-entrega` de reportes); los encontró el review final de la rama, no los logs. De paso se endureció `edad_dias` de borradores, que repetía el patrón en un respaldo hoy inalcanzable (`actualizado_en` es `NOT NULL`). Nadie lo reportó y ninguna prueba lo vio, porque `dashboard.py` y `reportes.py` no tenían ni una. Corregido contando días de calendario contra `hoy_negocio()`; el guardián son dos barridos con datos de todos los GET de dashboard y reportes (`tests/test_dashboard_fechas.py`, `tests/test_reportes_fechas.py`). Queda una lección operativa: **nadie mira los logs de producción** — el hallazgo salió de una revisión manual dos meses después.

**Auditoría de noviembre (PR #11, 2026-11-27)** — folios repetidos tras convertir una cotización (el consecutivo del mes ahora es uno para `C-` y `V-`), Auto-OC que respondía 500, usuarios desactivados que seguían entrando, `registrar-pago` que bajaba el saldo sin liquidar cargos, recepción de OC sin bloqueo y la contraseña inicial del admin fuera del código. 14 pruebas de regresión en `tests/test_auditoria_2026_11.py`. Lo que requiere decisión de negocio quedó en `bugs-funcionales.md`.

**Plataforma (PR #10, 2026-11-24)** — interruptor para suspender y reactivar el acceso desde la consola.

**Marca y tema (PR #12 y #14, 2026-11-27 y 2026-12-03)** — firma de Atlas Tech; estructura Atlas Tech (Niebla / Horizon) con acento DASIC; unos 670 colores crudos pasan a tokens (ya no queda ningún `slate-*` en `web/src`); tokens de estado con contraste AA calculado en pruebas; Escape por capas; 50 botones de icono con nombre accesible.

**Pendientes de la auditoría de UI (PR #15, 2026-12-03)** — formato único de dinero, números y fechas (`@/lib/formato`, `@/lib/fechas`) en lugar de ~65 formateadores locales; estados de error con reintento en Tipo de cambio, Reportes y Reportes de servicio; tablas de Inventario y Top deudores que ya no desbordan; seis modales del cotizador sobre el `Modal` común; la alerta de saldos vencidos deja de marcar 999 días a quien nunca ha abonado. **No se probó a mano en navegador**: faltan los flujos de guardar cotización, pago y remisión.

**Lint e higiene** — ruff en CI con reglas de alta señal (encontró el 500 del login con "recordar sesión") y `.gitattributes` que normaliza finales de línea, después de que tres archivos cambiaran de formato en silencio dentro de commits ajenos.
