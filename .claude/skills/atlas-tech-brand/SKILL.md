---
name: "atlas-tech-brand"
description: "Identidad visual de Atlas Tech: ember e índigo sobre negro (Horizon) o sobre niebla (Niebla), más Paper para impresos; decks, documentos, web, redes y UI de Atlas ONE o Cortex. Úsala siempre que se mencione Atlas o nuestra marca."
---

# Atlas Tech — Atlas Horizon

Atlas Tech es una consultora de **tecnología de frontera** (IA, datos, software) con alma de startup. **Atlas Horizon** la presenta como una empresa de IA de nueva generación: cinematográfica, cálida, segura y con espacio para respirar. La idea central es **luz en el horizonte**: la tecnología de frontera vista como el borde iluminado de algo que apenas empieza.

Esta versión reemplaza a Atlas Noir, Dark Lima y Teal Aurora. No uses azul hielo `#A9C9EB` como acento, ni lima, teal, cyan, magenta, Montserrat o Barlow. La marca tiene **dos colores**: ember (cálido, principal) e índigo (frío, secundario), en oscuro y en claro. Lavanda y bruma son luces del índigo; coral es una luz del ember.

**Cuatro ideas que definen el look**
1. **Ember + índigo.** La luz cálida (ember) es la protagonista; el índigo es su contraluz frío. Sobre negro en Horizon, sobre niebla en Niebla.
2. **Horizonte.** Un arco de luz enorme (el borde iluminado de un planeta) que nace del círculo del logo. Es el motivo de la marca.
3. **Tipografía ligera y grande.** Inter 300 en titulares y cifras, con una palabra clave en naranja. La seguridad viene del tamaño y del aire, no del peso.
4. **Vidrio y grano.** Cards translúcidas con esquinas redondeadas, una card "ember" con degradado para lo destacado y una textura de grano sutil que da calidad de película.

En claro, la misma idea se vuelve **Niebla**: fondo gris niebla, tinta índigo y un velo de luz ember-índigo difuminado, como humo o tela en movimiento.

---

## 1. Tres modos

| Modo | Para qué | Fondo | Acento |
|---|---|---|---|
| **Horizon** (por defecto) | Decks, pitch, keynotes, web, artifacts, redes, banners, portadas; tema oscuro de producto | `#050505` + luz ember con contraluz índigo | Ember + índigo como segundo color |
| **Niebla** | Tema claro de producto (Atlas ONE, Cortex Console) y piezas de marca claras: pósters, posts, portadas y decks claros | `#ECECF0` + velo ember/índigo | Ember + índigo como segundo color |
| **Paper** | Documentos impresos o de lectura larga: propuestas, cotizaciones, temarios, contratos, one-pagers PDF | `#F6F3EF` | Naranja quemado |

- Pantalla oscura → Horizon. Pantalla clara → Niebla. Impreso → Paper. Un documento Paper puede abrir con portada Horizon o Niebla.
- **Jerarquía en ambos modos:** ember es siempre el acento principal (palabra clave, CTA, card protagonista, serie principal). El índigo es el segundo color: contraluz, cifras o series de apoyo, métodos de pago, estados neutros. Nunca compiten en la misma palabra ni en el mismo elemento destacado.

---

## 2. Logo

Marca: "A" geométrica dentro de un círculo. Siempre `fill="currentColor"`: `#F5F2EE` en Horizon, `#17162B` en Niebla y `#0A0908` en Paper. Sobre el horizonte puede ir en `--glow` con `filter:drop-shadow(0 0 18px rgba(255,140,60,.9))`; es el único caso en que el logo lleva luz. Nunca lo deformes ni lo pongas con degradado interno. Espacio libre mínimo = altura de la "A".

```html
<svg viewBox="0 0 375.71 340" aria-hidden="true" height="30"><g fill="currentColor"><polygon points="252.36 236.3 195.47 110.84 140.66 236.21 98.8 235.8 174.88 71.93 216.92 71.85 295.23 235.73 252.36 236.3"/><polygon points="235.1 264.18 156.85 264.18 169.04 236.37 222.59 236.45 235.1 264.18"/><path d="M322.77,271.46c-5.63,7.02-12.31,13.43-18.68,19.74-31,30.74-75.65,46.25-119.14,44.73-92.04-3.23-164.14-80-162.22-171.68C24.29,89.2,76.26,23.61,149.63,4.95,164.96,1.05,180.47-.39,196.78.09c49.74,1.45,95.91,25.54,126.33,64.35,47.43,60.52,48.14,146.58-.34,207.02ZM285.77,268.38c61.55-58.4,56.66-157.12-9.84-209.36-54.27-42.64-132.41-38.36-181.82,10.11-54.43,53.4-55.5,140.38-2.56,195.07,52.52,54.26,139.28,56.32,194.22,4.19Z"/></g></svg>
```
Si el logo se repite, defínelo una vez como `<symbol id="atlas-mark" viewBox="0 0 375.71 340">…</symbol>` y úsalo con `<use href="#atlas-mark"/>`.

**Lockup**: marca + `Atlas` (Inter 500, 24px, tracking -.01em) + segundo nombre en Inter 300.
- Marca madre: `Atlas Tech`, con "Tech" en `--muted`.
- Productos: `Atlas ONE`, `Atlas Core`, `Atlas Labs`, con el nombre en `--muted`. Solo el producto protagonista del deck puede ir en `--ember` (por ejemplo `Atlas Cortex` en un deck de Cortex).

Va arriba a la izquierda. Marca a 30px de alto en slide de 1920×1080 y a 20pt en página carta. A la derecha de la barra superior va el nombre de la sección (label) o una píldora con `atlastech.mx`.

---

## 3. Tokens

```css
:root{
  /* Horizon */
  --black:#050505;      /* fondo */
  --night:#0B0A09;      /* fondo alterno */
  --glass:rgba(255,255,255,.045);   /* card de vidrio */
  --glass-line:rgba(255,255,255,.12);
  --rule:rgba(255,255,255,.14);     /* reglas y divisores */
  --ink:#F5F2EE;        /* texto principal (blanco cálido) */
  --muted:#A8A29A;      /* bajadas, cuerpo secundario */
  --dim:#8A837B;        /* labels, pies, metadatos (5.4:1 sobre negro) */
  --dim-line:#6E6862;   /* SOLO líneas y detalles; como texto no alcanza 4.5:1 */
  --ember:#FF6A1F;      /* ACENTO: palabra clave, highlight */
  --amber:#FFA14A;      /* luz media, tag MVP */
  --glow:#FFD3A8;       /* núcleo de la luz, logo en horizonte */
  --deep:#7A240A;       /* sombra cálida del degradado */
  --dawn:#C9DBEA;       /* toque frío al final de un haz (= bruma en oscuro); nunca como texto */
  --indigo-d:#5B58B8;   /* índigo en oscuro: contraluz, rellenos, botón de pago */
  --lavanda-d:#9AA6E0;  /* índigo claro: texto o cifra secundaria sobre negro (8:1) */
  --indigo-apoyo:#565C8F; /* series de apoyo en gráficas: apagada para no ganarle al ember */
  --coral-d:#F0646A;    /* solo dentro de la luz; no es el rojo de error */
  --signal:#9FE0C0;     /* SOLO tag "Validado" */

  /* Niebla (tema claro) */
  --niebla:#ECECF0; --niebla-2:#E3E3EA;     /* fondo y superficie */
  --niebla-card:rgba(255,255,255,.74);      /* vidrio claro */
  --tinta:#17162B;      /* texto principal: tinta índigo */
  --tinta-muted:#55546B; --tinta-faint:#62617A;   /* ambos ≥4.5:1 sobre niebla */
  --ember-n:#F2622A;    /* ember sobre niebla: luz, rellenos y botones; NUNCA como texto (2.7:1) */
  --ember-text:#B53A09; /* ember para texto sobre niebla (5:1) */
  --indigo:#2E2B5F;     /* segundo color: cifras, botón primario hover, card protagonista */
  --lavanda:#7B86C6;    /* velo y serie de apoyo en gráficas; nunca texto */
  --bruma:#BFD0E6;      /* velo frío */
  --coral:#E5484D;      /* solo dentro del velo; no es el rojo de error */
  --niebla-rule:rgba(23,22,43,.14);

  /* Paper */
  --paper:#F6F3EF; --paper-ink:#0A0908; --paper-body:#2B2724;
  --paper-muted:#5C554F; --paper-dim:#7A726B; --paper-line:#DDD6CE;
  --paper-accent:#C2410C;  /* naranja quemado: contrasta sobre claro */

  --f:'Inter',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,'SFMono-Regular',Menlo,Consolas,monospace;
}
```
Fuentes: `https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`

**Uso del color**
- Horizon: 80% negro, 12% tinta cálida y grises, 8% luz. De esa luz, ember domina; el índigo ocupa como mucho un tercio, en la esquina opuesta.
- Niebla: 75% niebla, 15% tinta índigo, 10% velo (ember, índigo, lavanda, bruma). Una palabra clave por slide en `--ember-text`.
- `--ember` en texto va solo en una palabra o frase clave por slide, en la card destacada y en el nombre del producto protagonista.
- La luz (haces, horizonte, resplandor, velo) es ambiental: va detrás del contenido, nunca detrás de texto pequeño. Máximo **una composición de luz por slide**.
- Sin neón ni colores fuera de la paleta (nada de teal, cyan, magenta o verde lima): lo frío entra solo como índigo, lavanda o bruma.
- Los semánticos (éxito, aviso, error) son de estado, nunca decorativos, y no se confunden con el ámbar ni el coral de la marca.

---

## 4. Tipografía

Inter para todo; JetBrains Mono solo para folios, tags de estado, teléfonos y códigos (en Niebla también para labels y pies).

| Rol | Estilo | Slide 1920×1080 | Página carta |
|---|---|---|---|
| Hero de portada | Inter 300, tracking -.035em, line-height 1 | 140–160px | 36–42pt |
| Titular de slide | Inter 300, -.035em, 1.02 | 96–110px | 26–30pt |
| Statement (párrafo grande) | Inter 300, -.03em, 1.08 | 64–80px | 16–18pt |
| Cifra | Inter 200–300, -.045em, 1 | 104–128px (máx. 112px con 4 columnas) | 24–30pt |
| Título de card | Inter 300, -.02em, 1.1 | 40–48px | 13–15pt |
| Bajada | Inter 300, `--muted` | 24–30px | 12pt |
| Cuerpo | Inter 300–400 | 22–26px | 10–10.5pt, interlineado 1.55 |
| Label / eyebrow | Inter 400, MAYÚSCULAS, tracking .22–.24em, `--dim` o `--muted` | 14–16px | 7–8pt |
| Folio / tag | JetBrains Mono | 14–16px | 8pt |

- Mínimo 14px en slide (solo labels) y 22px para cualquier texto que deba leerse. En papel, mínimo 7pt.
- Pesos: 200–300 para titulares, cifras y cuerpo grande; 400–500 para UI, botones y nombres. **Nunca 700**: rompe el look.
- Titulares cortos con punto final. Patrón recomendado de dos tiempos: "Menos fricción. **Más operación real.**", con la segunda frase en `--ember` (o `--ember-text` en Niebla).
- Alineación a la izquierda por defecto. Solo la portada y los statements de una línea pueden ir centrados.

---

## 5. Luz y motivo

### Horizonte (motivo principal)
Un arco gigante con el borde superior iluminado y un resplandor hacia arriba. El logo puede descansar sobre la línea del horizonte, al centro.

```html
<div style="position:absolute;left:50%;transform:translateX(-50%);top:690px;width:2600px;height:900px;border-radius:50%;z-index:1;
  border-top:2px solid #FFB27A;
  box-shadow:0 -6px 40px rgba(255,140,60,.9),0 -30px 140px rgba(255,106,31,.55);
  background:radial-gradient(50% 30% at 50% 0%,rgba(255,140,60,.55),rgba(122,36,10,.35) 45%,rgba(5,5,5,0) 75%)"></div>
<!-- anillo interior opcional -->
<div style="position:absolute;left:50%;transform:translateX(-50%);top:730px;width:1500px;height:560px;border-radius:50%;border-top:1px solid rgba(255,200,160,.35);z-index:1"></div>
```
Úsalo en la portada (centrado), el cierre (desplazado a un lado) y los divisores. No va en slides de contenido denso.

### Contraluz índigo
En Horizon, la luz ember puede llevar un contraluz índigo en la esquina opuesta: una mancha `radial-gradient(50% 50% at 50% 50%,rgba(91,88,184,.45–.55),rgba(91,88,184,0))` de unos 1200×700px con `filter:blur(50px)`. Cuenta como parte de la misma composición de luz, no como segunda fuente.

### Haz de luz
Banda difuminada en diagonal que va de transparente a ember, luego a glow y termina en un toque de dawn. Úsalo en slides de datos, statements y cierre.

```html
<div style="position:absolute;z-index:1;left:-200px;top:200px;width:2400px;height:320px;transform:rotate(-14deg);filter:blur(70px);border-radius:50%;
  background:linear-gradient(90deg,rgba(255,106,31,0) 5%,rgba(255,106,31,.5) 45%,rgba(255,215,180,.55) 75%,rgba(201,219,234,.35) 95%)"></div>
```

### Resplandor
Mancha radial suave en una esquina, para slides de contenido: `radial-gradient(50% 50% at 50% 50%,rgba(255,106,31,.35),rgba(255,106,31,0))` sobre un div de unos 1100×700px con `filter:blur(50px)`.

### Grano (siempre presente)
```html
<div style="position:absolute;inset:0;z-index:2;opacity:.18;mix-blend-mode:overlay;pointer-events:none;background-image:url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E&quot;)"></div>
```

**Capas**: luz (`z-index:1`), grano (`z-index:2`) y contenido (`z-index:3`). La slide lleva `isolation:isolate;overflow:hidden`.

### Luna (variante "Moonshot")
Para slides de visión o de mentalidad: horizonte abajo, una luna luminosa (círculo de 52px con degradado radial glow → amber y un halo difuminado) arriba a la derecha y una trayectoria punteada (`stroke-dasharray:6 14`, `#FFC08F` al 55%) que sale de un punto sobre el horizonte hacia la luna. La palabra grande va a la izquierda, sin cruzarse con la trayectoria.

### Velo (motivo de Niebla)
En Niebla la luz es un **velo**: dos o tres manchas difuminadas (`filter:blur(70–110px)`) que se cruzan como tela o humo, sobre el fondo niebla y con grano. Una masa índigo-lavanda y un núcleo ember-coral dentro de ella; opcional, una mancha de bruma en la esquina opuesta. Es la versión clara del horizonte: una sola composición de luz por pieza, siempre detrás del contenido y lejos del texto pequeño.

```html
<div style="position:absolute;z-index:1;right:-120px;top:-160px;width:1100px;height:1300px;border-radius:50%;transform:rotate(18deg);filter:blur(90px);
  background:radial-gradient(40% 50% at 55% 40%,rgba(46,43,95,.85),rgba(123,134,198,.45) 55%,rgba(191,208,230,0) 80%)"></div>
<div style="position:absolute;z-index:1;right:120px;top:120px;width:560px;height:700px;border-radius:50%;transform:rotate(18deg);filter:blur(70px);
  background:radial-gradient(45% 50% at 50% 50%,rgba(242,98,42,.9),rgba(229,72,77,.45) 50%,rgba(242,98,42,0) 75%)"></div>
```
Grano en Niebla: el mismo SVG de ruido, pero gris (`feColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .55 0 0 0 .5 0'`), con `mix-blend-mode:multiply` y opacidad .35.

**Fotografía** (opcional): personas en silueta o de espaldas, paisajes desérticos o arquitectura con luz rasante, en tonos negro con luz ember-índigo (Horizon) o en niebla con movimiento difuminado, tela y luz ember-índigo (Niebla). Sin fotos de stock genéricas y sin fotos del equipo hasta tenerlas aprobadas.

---

## 6. Estructura de slide (Horizon, 1920×1080)

Padding de 56px arriba, 80px a los lados y 48px abajo. **No hay reglas horizontales de encabezado ni de pie**; el aire separa.

- **Barra superior**: lockup a la izquierda; a la derecha, el nombre de la sección como label `--dim` o la píldora `atlastech.mx`.
- **Eyebrow** `NN / Nombre del bloque` (label 14px `--dim`) 90–150px debajo de la barra; el titular va 24px debajo.
- **Pie**: `ATLAS TECH / FRONTIER TECHNOLOGY` a la izquierda y el folio `NN / TT` en mono a la derecha, a 15px en `--dim`. En slides con horizonte, el pie va en `rgba(255,220,190,.7)`.
- **Fuente de datos**: 15px `--dim`, justo debajo de las cifras.

### Layouts

| Layout | Composición |
|---|---|
| **Portada** | Contenido centrado: eyebrow `Frontier technology consulting · Ciudad de México`, hero en dos líneas y bajada. Horizonte abajo con el logo luminoso sobre la línea. Píldora `atlastech.mx` arriba a la derecha. Pie: `Atlas Tech / [tipo de documento] 2026` y `Desde 2016`. |
| **Statement** | Grid de 600px y 1fr: eyebrow a la izquierda; statement de 64–80px a la derecha (una palabra en ember) más la bajada. Abajo, 3 cifras con regla vertical izquierda. Resplandor en la esquina superior derecha. |
| **Divisor** | Número `01` en Inter 300 a 280px en `--ink`, nombre de la sección a 96px y un horizonte desplazado a la derecha. |
| **Producto / cards** | Titular arriba (palabra clave en ember); abajo, una fila de 3–4 cards de altura igual (unos 380px): vidrio con nombre corto y tag arriba y título de card abajo. La card destacada es **ember**. Resplandor abajo. |
| **Datos** | Titular de dos tiempos; 3–4 cifras ancladas abajo, cada una con regla vertical izquierda (`border-left:1px solid var(--rule);padding-left:28px`), label arriba, cifra y descripción. Haz diagonal de fondo. Fuente obligatoria. |
| **Pricing** | 3 cards de vidrio con precio (el plan recomendado en card ember) y una tabla debajo. Encabezados como labels; filas con regla de 1px `--rule`; precios en Inter 400 `--ink` alineados a la derecha. |
| **Proceso** | 3–5 pasos con regla vertical izquierda, folio mono, título de 40px y entregable en `--muted`. El paso actual lleva el título en ember. |
| **Producto en pantalla** | Mockup de la UI (Cortex Console, Atlas ONE) dentro de un marco de vidrio inclinado o sobre el horizonte, con dos cards ember flotando como notificaciones. Solo con capturas reales o UI construida, nunca métricas inventadas dentro del mockup. |
| **Cierre** | Grid 1.4fr / .6fr: eyebrow, titular de acción (palabra en ember), píldoras `Agenda un diagnóstico ↗` (blanca) y `atlastech.mx` (contorno), y fila de correo y teléfono a la izquierda. A la derecha, card de vidrio oscura (`background:rgba(5,5,5,.6)`) con el QR de LinkedIn, nombre y cargo. Haz desde la derecha y horizonte abajo. |

### Niebla en slides y piezas claras
Misma estructura que Horizon, con estos cambios:
- Fondo `--niebla`, velo + grano gris. Texto en `--tinta`; bajadas en `--tinta-muted`; labels y pies en `--tinta-faint`.
- Labels, eyebrows, folios y pies en **JetBrains Mono** 14–16px, mayúsculas, tracking .06em (estilo póster editorial).
- Palabra clave del titular en `--ember-text`. Cifras en Inter 200–300 color `--indigo`.
- Botón primario: píldora `--tinta` con texto `#F4F4F8` (hover `--indigo`); secundario con borde `rgba(23,22,43,.2)` y fondo `rgba(255,255,255,.5)`.
- Card protagonista: `radial-gradient(120% 95% at 22% 112%,#FFB37A 0%,#F2622A 34%,#4A3A7A 72%,#1F1D42 100%)` con texto `#F4F4F8`.
- Opcional: fechas o números enormes en Inter 200 sobre el velo (como en un cartel), recortados por el borde.

### Producto (Atlas ONE, Cortex Console)
La UI de producto implementa estos tokens con prefijo `--dax-*` en `frontend/src/index.css` del repo `Ecamposg95/atlas-one`: `:root` = Niebla, `.dark` = Horizon. Al tocar la UI, sigue este skill y mantén los tokens del repo sincronizados. Reglas extra de producto:
- En oscuro, el índigo va aclarado (`--indigo-d`, `--lavanda-d`) y la serie de apoyo apagada (`--indigo-apoyo`). Métodos de pago: efectivo ember, tarjeta índigo, transferencia lavanda; mixto en degradado ember → índigo.
- Gráficas en ambos modos: serie principal ember, apoyo índigo/lavanda (`--lavanda` en Niebla, `--indigo-apoyo` en Horizon), resto en gris.
- Variables declaradas una sola vez (no repetir bloques en `:root`, `.dark` y `html`) y sin alias con nombres de colores que ya no existen (`--p-magenta`, `--p-purple`).

---

## 7. Componentes

- **Píldoras / botones** (`border-radius:999px`, padding 16px 30px, Inter 500 20px):
  - Primario: fondo `--ink`, texto `--black` (en Niebla: fondo `--tinta`, texto `#F4F4F8`).
  - Secundario: borde 1px `--glass-line`, fondo `rgba(255,255,255,.03)`, texto `--ink`.
  - CTA de acción: termina con `↗`.
  - Focus: `outline:2px solid var(--amber);outline-offset:3px`.
- **Card de vidrio**: `background:var(--glass);border:1px solid var(--glass-line);border-radius:22px;backdrop-filter:blur(24px)`, padding 34px.
- **Card ember** (una por slide como máximo): `border-radius:22px;border:1px solid rgba(255,190,140,.35);background:radial-gradient(120% 90% at 30% 110%,#FFB061 0%,#FF6A1F 35%,#8A2B0C 70%,#2A0E05 100%)`, texto `#FFF4EA` en Inter 400.
- **Card índigo** (opcional, secundaria a la ember): `border-radius:22px;background:radial-gradient(120% 90% at 30% 110%,#9AA6E0 0%,#5B58B8 35%,#2E2B5F 70%,#0E0D1F 100%)`, texto `#F4F4F8`.
- **Tags de estado** (JetBrains Mono 14px, píldora, borde 1px, padding 4px 12px):
  - `Validado`: `--signal`
  - `MVP`: `--amber`
  - `En desarrollo`: `--ink` (sobre card ember, borde `rgba(255,230,210,.5)`)
  - `Concepto`: `--muted`
  - `Investigación`: `--muted` con borde punteado
- **Cifra**: regla vertical de 1px `--rule` a la izquierda, label arriba, número en Inter 200–300 y descripción en `--muted`. Una cifra secundaria puede ir en `--lavanda-d` (Horizon) o `--indigo` (Niebla). Unidades pequeñas al lado del número (`2 sem`, con "sem" al 45% del tamaño).
- **Tablas**: sin fondo de encabezado; labels en `--dim`, filas con regla de 1px `--rule` y el dato clave en `--ink`.
- **Gráficas**: serie principal en `--ember`, secundaria en índigo (`--indigo-apoyo` en Horizon, `--lavanda` en Niebla) y el resto en `--dim`. Grid `--rule`, sin bordes, ejes en `--dim` a 15px y valores rotulados directamente.

---

## 8. Contacto (va siempre en portada y cierre)

- Web: **atlastech.mx**
- Correo: `[correo de contacto]` (pídelo al usuario; no se guarda en el repo)
- Teléfono: `[teléfono de contacto]` (en mono; pídelo al usuario)
- Firma: **Ing. Emmanuel Campos** · Ingeniería Técnica. En piezas comerciales, añade a **Damián Medina** · Director Comercial (usa `[correo de Damián]` hasta tener el dato).
- QR a LinkedIn (`https://www.linkedin.com/in/ecamposg95/`), para una card de vidrio oscura con padding de 30px y 258px de ancho:

```html
<svg viewBox="0 0 29 29" width="258" style="color:#F5F2EE;display:block" aria-label="LinkedIn de Emmanuel Campos"><path stroke="currentColor" d="M0 0.5h7m1 0h3m2 0h2m2 0h4m1 0h7m-29 1h1m5 0h1m1 0h2m1 0h1m2 0h1m1 0h1m1 0h1m3 0h1m5 0h1m-29 1h1m1 0h3m1 0h1m2 0h1m3 0h3m2 0h1m3 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m1 0h2m2 0h2m1 0h1m1 0h1m4 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m3 0h1m1 0h1m2 0h2m2 0h1m2 0h1m1 0h3m1 0h1m-29 1h1m5 0h1m2 0h1m3 0h2m3 0h2m2 0h1m5 0h1m-29 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-21 1h3m4 0h1m1 0h3m-20 1h1m1 0h2m1 0h3m3 0h1m5 0h1m4 0h1m2 0h1m1 0h2m-29 1h4m1 0h1m4 0h2m1 0h1m2 0h4m1 0h4m3 0h1m-29 1h1m1 0h1m1 0h3m1 0h1m2 0h3m2 0h1m1 0h1m1 0h5m1 0h2m-26 1h1m1 0h1m2 0h1m1 0h1m3 0h3m2 0h1m1 0h1m1 0h3m3 0h1m-28 1h2m3 0h2m2 0h3m4 0h1m1 0h1m5 0h2m-26 1h3m3 0h1m1 0h1m2 0h1m1 0h3m2 0h1m2 0h2m2 0h3m-29 1h1m4 0h4m4 0h1m2 0h1m2 0h2m2 0h2m1 0h3m-29 1h1m2 0h3m1 0h1m1 0h4m2 0h1m7 0h2m2 0h1m-26 1h1m1 0h1m1 0h2m1 0h1m1 0h2m1 0h1m1 0h1m1 0h4m2 0h2m1 0h1m-27 1h1m1 0h1m1 0h1m1 0h1m1 0h4m2 0h1m1 0h1m2 0h1m2 0h1m1 0h3m-28 1h1m1 0h2m2 0h2m3 0h1m1 0h5m4 0h2m2 0h1m-25 1h1m2 0h1m1 0h1m1 0h2m2 0h2m1 0h2m4 0h1m3 0h1m-26 1h1m4 0h1m3 0h1m2 0h5m1 0h8m-19 1h2m1 0h2m3 0h3m1 0h1m3 0h5m-29 1h7m1 0h1m2 0h2m1 0h1m1 0h1m1 0h3m1 0h1m1 0h2m1 0h1m-28 1h1m5 0h1m1 0h2m2 0h3m1 0h1m1 0h1m1 0h1m3 0h2m1 0h1m-28 1h1m1 0h3m1 0h1m8 0h1m1 0h1m2 0h5m1 0h1m-27 1h1m1 0h3m1 0h1m1 0h3m2 0h1m1 0h3m1 0h3m2 0h2m2 0h1m-29 1h1m1 0h3m1 0h1m1 0h2m1 0h1m1 0h1m4 0h1m4 0h1m2 0h1m1 0h1m-29 1h1m5 0h1m2 0h1m3 0h1m6 0h4m1 0h1m1 0h1m-28 1h7m1 0h3m2 0h1m4 0h5m2 0h1m1 0h1"/></svg>
```
En Paper o Niebla, cambia `color` a `#0A0908` / `#17162B` y quita la card oscura. Para otro QR, genéralo con `segno` (`pip install segno`) como SVG de path único con `border=0`.

---

## 9. Documentos Paper (carta, 8.5 × 11 in)

Base: `@page{size:8.5in 11in;margin:0}` y `.page{width:8.5in;height:11in;padding:.7in .75in;display:flex;flex-direction:column;break-after:page}`, con Inter 300–400 a 10.5pt, interlineado 1.55, en `--paper-body` sobre `--paper`.

- **Portada** (opcional, recomendada en propuestas): página completa en Horizon o Niebla, con horizonte o velo, título, cliente y fecha.
- **Encabezado**: lockup en `--paper-ink` a la izquierda y folio en mono 8pt `--paper-dim` a la derecha (`PROP-2026-014 · 17.11.2026`). Sin regla; deja 28pt de aire.
- **Título**: Inter 300 a 28pt, tracking -.03em, con la palabra clave en `--paper-accent`.
- **Labels** en `--paper-accent` (Inter 500, 7.5pt, MAYÚSCULAS, tracking .2em).
- **Bloque de cifras clave**: tres cards con radio de 10px; la principal en Horizon (fondo `#050505` con un resplandor ember en una esquina y label en `--amber`); las otras con borde de 1px `--paper-line`.
- **Secciones**: `01  Contexto` en Inter 500 13pt, con el número en `--paper-accent`.
- **Tablas**: encabezado sin fondo, con labels en `--paper-dim`; filas con regla de 1px `--paper-line`; montos alineados a la derecha. El total va en un bloque oscuro con radio de 10px.
- **Pie**: `ATLAS TECH / ATLASTECH.MX` a la izquierda y `NN / TT` en mono a la derecha, a 7.5pt `--paper-dim`.
- No uses haces ni grano en las páginas Paper; solo en la portada y en el bloque oscuro de cifras.

### Tipos de documento

| Documento | Estructura |
|---|---|
| **Propuesta comercial** | Portada Horizon → página 1: título, "Preparada para [cliente] · Vigencia N días" y cifras (Inversión / Duración / Arranque) → 01 Contexto → 02 Objetivo → 03 Alcance (incluye / no incluye) → 04 Plan de trabajo (fases y semanas) → 05 Equipo → 06 Inversión y condiciones de pago → 07 Siguientes pasos y firma (Ing. Emmanuel Campos; Damián Medina cuando aplique). |
| **Cotización** | 1–2 páginas: folio y fecha, datos del cliente, tabla de conceptos (concepto · cantidad · precio unitario · importe), subtotal, IVA 16% y total en el bloque oscuro, vigencia, condiciones y contacto. Las sumas se verifican con código. |
| **One-pager** | Pantalla: una página Horizon o Niebla de 1080×1350 o 1920×1080 con lockup, titular, 3 bloques de valor en vidrio, franja de cifras con fuente, tag de estado del producto y contacto con QR. Impreso: la misma estructura en Paper. |
| **Temario de curso** | Portada Horizon o Niebla con título del curso, cliente o intermediario, modalidad, duración y sede. Después, módulos `M01` en mono, cada uno con objetivo, temas, práctica y entregable, y una tabla de horas por módulo. Cierra con perfil del facilitador y contacto. |

---

## 10. Redes y web

- **Post 1080×1080 o 1080×1350**: fondo negro con horizonte u haz (Horizon) o niebla con velo (Niebla), una frase en Inter 300 de 64–88px y el lockup pequeño abajo. Sin listas.
- **Landing / web hero**: navbar en píldora flotante (`border-radius:999px`, borde `--glass-line`), titular centrado en Inter 300 y CTA en píldora. Debajo, el horizonte o el producto en pantalla, seguidos por la sección de statement y las cifras con reglas verticales.
- **Banner / portada LinkedIn**: horizonte o velo a lo ancho, lockup a la izquierda y `Frontier technology consulting` como label.

---

## 11. Voz y contenido

**Tono**: startup de IA que habla como consultora senior. Calmado, seguro y concreto. Frases cortas con contraste ("Menos busywork. Más operación."). Sin relleno ("potenciar", "sinergia", "solución integral", "revolucionar").

**Idioma**: todo en español. Solo van en inglés los nombres de producto y plan (Atlas Cortex, Quick Deployment, Team, Enterprise), los nombres cortos de módulo en cards (Knowledge, Agentic) y el descriptor `Frontier technology consulting`. No mezcles labels en ambos idiomas.

**Productos**: **Atlas ONE** (operación) · **Atlas Core** (datos, APIs, integraciones) · **Atlas Cortex** (agentes, razonamiento, decisiones) · **Atlas Labs** (investigación). Cada producto o proyecto lleva su tag de estado visible, y un concepto nunca se presenta como producto.

**No inventar cifras.** Toda cifra publicada lleva fuente, periodo y fecha de corte en un pie visible. Las cifras redondeadas (`134K`) muestran el valor exacto en la descripción.

Datos autorizados:
- $80.1M MXN en ventas registradas · 90 días · corte 09.09.2026
- 134,844 tickets procesados · mismo periodo
- $593.93 ticket promedio · mismo periodo
- 13 sucursales activas
- $350M MXN procesados durante 2026
- 7 clientes enterprise · 25 integraciones activas · 100+ usuarios directos · MVP en 2 semanas
- 13 reconocimientos internacionales, 2016–2021

No publicar hasta tener el dato: serie mensual de GMV, metodología de "110 horas ahorradas", pricing interno/MRR/márgenes, certificaciones (ISO, SOC 2), SLA medido, nombres de clientes sin autorización ni foto del founding team.

**Pricing**: un nombre de plan o modalidad significa una sola cosa en todo el documento. Los "desde" coinciden con el mínimo real de la tabla. Cada tabla indica moneda e impuestos ("MXN antes de IVA"). Usa MXN para clientes en México salvo que se pida otra moneda.

**Placeholders permitidos**: `[cliente]`, `[monto]`, `[fecha]`, `[correo de Damián]`. Nunca lorem ipsum.

---

## 12. Entrega

**HTML / artifact**
- Un solo archivo con el CSS en `<style>`. La única dependencia externa permitida es Google Fonts; incluye siempre los fallbacks de `--f` y `--mono`.
- Imágenes como SVG inline o data URI, nunca rutas relativas.
- Slides en lienzo fijo de 1920×1080 (`position:relative;overflow:hidden;isolation:isolate`), escaladas a la ventana. Al imprimir, una slide por página (`@page{size:1920px 1080px;margin:0}`) y `-webkit-print-color-adjust:exact;print-color-adjust:exact` para que salgan la luz y el fondo.
```html
<script>function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);document.querySelectorAll('.slide').forEach(e=>{e.style.transform=`scale(${s})`;e.style.transformOrigin='top left'});}addEventListener('resize',fit);fit();</script>
```
- React: tokens en `const T={...}` con estilos inline, sin librerías de UI.

**PowerPoint (.pptx con pptxgenjs)**: pptxgenjs no hace degradados, blur ni grano, así que la luz va como imagen.
1. Renderiza cada fondo de luz (horizonte, haz, resplandor, contraluz o velo + grano) como PNG de 1920×1080 con Playwright desde el HTML de este skill, solo con las capas de luz y sin texto.
2. Úsalo como `background:{data:"image/png;base64,..."}` del layout o la slide, y pon el texto y las cards encima con objetos nativos.
3. Cards de vidrio: `ROUNDED_RECTANGLE` con `rectRadius:.15`, relleno `FFFFFF` con `transparency:95` y línea `FFFFFF` con `transparency:88`. Cards ember e índigo: imagen PNG del degradado.
4. THEME: `dk1 050505`, `lt1 F5F2EE`, `dk2 0B0A09`, `lt2 A8A29A`, `accent1 FF6A1F`, `accent2 5B58B8`, `accent3 FFA14A`, `accent4 9AA6E0`, `accent5 8A837B`, `accent6 7A240A`.
5. Fuentes: Inter (Light para titulares). Avisa que Inter debe estar instalada; si el deck va a terceros, usa Arial y sube los titulares un 5% para compensar. Nunca Aptos.
6. Escala para 13.33 in: hero 60–66pt, titular 42–46pt, cifra 46–52pt, cuerpo 14–16pt, label 9pt con `charSpacing` 4 y pie de 8pt como mínimo.

**Formato de slides de Claude (artifact tipo Slides)**: ese formato no ejecuta todo el CSS de este skill. Adapta así:
- La luz y el grano van como **un `<svg>` de 1920×1080 fijado como primer hijo de la slide** (degradados, `feGaussianBlur` y `feTurbulence` dentro del SVG sí funcionan). No uses `background-image:url()`, `backdrop-filter` ni `mix-blend-mode`.
- Card ember con un solo `linear-gradient(160deg,#2A0E05 0%,#8A2B0C 38%,#FF6A1F 80%,#FFB061 100%)` (no admite degradados radiales con tamaño).
- Texto mínimo de 24px: labels y pies a 24px.
- Si una tarjeta lleva fondo de luz, el SVG va en flujo y el contenido en un `<div>` fijado encima (un fijado siempre pinta sobre el flujo de su contenedor).
- Referencia viva: el deck "Manual de marca Atlas Horizon".

**Antes de entregar**, verifica:
- Logo presente y contacto en portada y cierre.
- Una sola composición de luz y una sola palabra en ember por slide; el índigo nunca le gana al ember.
- Ningún texto sobre la parte más brillante de un haz o del velo.
- Ningún peso 700.
- Tags de estado en cada producto y fuente en cada cifra.
- Un solo idioma.
- Sumas y "desde" consistentes.
- Si es posible, revisa el render en imagen: en fondos con luz, los encimados y los textos que se pierden solo se notan en la imagen.