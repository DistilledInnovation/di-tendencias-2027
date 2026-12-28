/* Sistema de prompts estratégicos · Tendencias 2027 · Distilled Innovation
   Construye prompts con el contenido del reporte (tendencias elegidas, escenarios, señales y fuentes)
   para que cualquier asistente de IA guíe al usuario de la lectura a un plan de acción. */
import { FORCES, TRENDS, SCENARIOS, ROUTES, SIGNALS, SOURCES, KPIS, NAV } from './content.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lang = () => window.__lang || 'es';
const T = (o) => (o && typeof o === 'object' && 'es' in o) ? o[lang()] : o;
const FC = Object.fromEntries(FORCES.map(f => [f.id, f.color]));
const SRC_N = Object.fromEntries(Object.keys(SOURCES).map((k, i) => [k, i + 1]));
const store = (k, v) => v === undefined ? JSON.parse(localStorage.getItem(k) || 'null') : localStorage.setItem(k, JSON.stringify(v));

const ctx = Object.assign({ company: '', sector: '', size: '', place: '', clients: '', challenge: '' }, store('di27-ctx') || {});
let picked = store('di27-picked') || [];
let step = 0;

const TXT = {
  es: {
    f: { company: 'Empresa o unidad de negocio', sector: 'Sector y qué vendes', size: 'Tamaño', place: 'Ciudad o región donde operas', clients: 'Quiénes son tus clientes principales', challenge: 'Tu mayor preocupación para 2027' },
    ph: { company: 'Ej.: Panadería La Espiga', sector: 'Ej.: alimentos, venta a tiendas y por WhatsApp', place: 'Ej.: Bogotá y Cundinamarca', clients: 'Ej.: tiendas de barrio y hogares de estrato 3–4', challenge: 'Ej.: costos que suben más rápido que mis precios' },
    sizes: ['Micro (1–10 personas)', 'Pequeña (11–50)', 'Mediana (51–200)', 'Grande (más de 200)'],
    pick: 'Elige de 3 a 6 tendencias que más te tocan', suggest: 'Sugerir según mi diagnóstico', clear: 'Limpiar', nPicked: 'tendencias elegidas',
    copy: 'Copiar prompt', copied: 'Copiado ✓', open: 'Abrir Claude', see: 'Ver el prompt', hide: 'Ocultar', dl: 'Descargar contexto del reporte (.md)', dlHint: 'Adjúntalo en tu chat de IA para darle el reporte completo.',
    goal: 'Para qué sirve', get: 'Qué obtienes', step: 'Paso', next: 'Siguiente paso →', prev: '← Anterior', need: 'Completa tu contexto y elige al menos 3 tendencias para personalizar los prompts.',
    master: 'Modo guiado (un solo prompt)', masterD: 'La IA te entrevista pregunta por pregunta y recorre los cinco pasos contigo. Ideal si es tu primera vez.',
    howT: 'Cómo usarlo', how: ['Completa tu contexto y elige tus tendencias. Todo se guarda solo en este navegador.', 'Copia el prompt del paso y pégalo en Claude u otro asistente de IA. Responde lo que te pregunte.', 'Pega la respuesta del paso anterior al empezar el siguiente. Al final tendrás tus focos y un plan de 90 días.'],
    privacy: 'Los prompts no se envían a ningún servidor: se arman en tu navegador. Antes de pegar información sensible de tu empresa, revisa la política de datos de tu herramienta de IA.'
  },
  en: {
    f: { company: 'Company or business unit', sector: 'Sector and what you sell', size: 'Size', place: 'City or region where you operate', clients: 'Who your main customers are', challenge: 'Your biggest concern for 2027' },
    ph: { company: 'E.g.: La Espiga Bakery', sector: 'E.g.: food, selling to corner shops and via WhatsApp', place: 'E.g.: Bogotá and Cundinamarca', clients: 'E.g.: corner shops and middle-income households', challenge: 'E.g.: costs rising faster than my prices' },
    sizes: ['Micro (1–10 people)', 'Small (11–50)', 'Medium (51–200)', 'Large (over 200)'],
    pick: 'Pick the 3 to 6 trends that affect you most', suggest: 'Suggest from my diagnostic', clear: 'Clear', nPicked: 'trends picked',
    copy: 'Copy prompt', copied: 'Copied ✓', open: 'Open Claude', see: 'See the prompt', hide: 'Hide', dl: 'Download the report context (.md)', dlHint: 'Attach it in your AI chat to give it the full report.',
    goal: 'What it is for', get: 'What you get', step: 'Step', next: 'Next step →', prev: '← Back', need: 'Fill in your context and pick at least 3 trends to personalise the prompts.',
    master: 'Guided mode (a single prompt)', masterD: 'The AI interviews you question by question and walks through the five steps with you. Ideal for a first run.',
    howT: 'How to use it', how: ['Fill in your context and pick your trends. Everything is saved only in this browser.', 'Copy the step\'s prompt and paste it into Claude or another AI assistant. Answer its questions.', 'Paste the previous step\'s answer when you start the next one. At the end you will have your focus areas and a 90-day plan.'],
    privacy: 'Prompts are not sent to any server: they are built in your browser. Before pasting sensitive company information, check your AI tool\'s data policy.'
  }
};
const X = () => TXT[lang()];

/* ---------- Bloques de contexto que se insertan en los prompts ---------- */
const srcLine = (id) => SOURCES[id] ? `[${SRC_N[id]}] ${SOURCES[id][0]}${SOURCES[id][1] ? ' — ' + SOURCES[id][1] : ''}` : '';
function companyBlock() {
  const f = X().f, v = (k) => ctx[k] || (lang() === 'en' ? '(not stated: ask me)' : '(no indicado: pregúntame)');
  return Object.keys(f).map(k => `- ${f[k]}: ${v(k)}`).join('\n');
}
function trendBlock(t) {
  const en = lang() === 'en', ids = [...new Set([...t.src, ...t.ex.map(e => e.s)])];
  return [`### ${t.code} ${T(t.title)} — ${T(t.tag)}`,
    `${en ? 'Definition' : 'Definición'}: ${T(t.def)}`,
    `${en ? 'World' : 'Mundo'}: ${T(t.lens.g)} | ${en ? 'Latin America' : 'América Latina'}: ${T(t.lens.la)} | Colombia: ${T(t.lens.co)}`,
    `${en ? 'Opportunities' : 'Oportunidades'}: ${t.pos.map(T).join(' / ')}`,
    `${en ? 'Risks' : 'Riesgos'}: ${t.neg.map(T).join(' / ')}`,
    `${en ? 'Suggested actions' : 'Acciones sugeridas'}: ${t.act.map(T).join(' / ')}`,
    `${en ? 'For SMEs' : 'Para PyMEs'}: ${T(t.pyme)}`,
    `${en ? 'Examples' : 'Ejemplos'}: ${t.ex.map(e => `${e.n} (${e.p}): ${T(e.t)} [${SRC_N[e.s]}]`).join(' / ')}`,
    `${en ? 'Distilled Index (1–5)' : 'Índice Distilled (1–5)'}: ${en ? 'impact' : 'impacto'} ${t.sc.imp}, ${en ? 'urgency' : 'urgencia'} ${t.sc.urg}, ${en ? 'maturity' : 'madurez'} ${t.sc.mad}; Colombia ${t.geo.co}/5, ${en ? 'LatAm' : 'LatAm'} ${t.geo.la}/5`,
    `${en ? 'Sources' : 'Fuentes'}: ${ids.map(i => '[' + SRC_N[i] + ']').join(' ')}`].join('\n');
}
function macroBlock() {
  const en = lang() === 'en';
  return [`## ${en ? 'Key figures' : 'Cifras clave'}`, ...KPIS.map(k => `- ${k.v}: ${T(k.k)} (${k.by}) [${SRC_N[k.s]}]`),
    `\n## ${en ? '2027 scenarios for Colombia (Distilled judgment)' : 'Escenarios 2027 para Colombia (juicio Distilled)'}`,
    ...SCENARIOS.map(s => `- ${T(s.name)} (${s.p}%): ${T(s.d)} Brent ${s.kpi.brent}, ${en ? 'GDP' : 'PIB'} ${s.kpi.gdp}, ${en ? 'inflation' : 'inflación'} ${s.kpi.inf}, ${en ? 'dollar' : 'dólar'} ${s.kpi.fx}.`),
    `\n## ${en ? '2027 signals to watch' : 'Señales 2027 por vigilar'}`, ...SIGNALS.map(s => `- ${T(s.d)}: ${T(s.t)}${s.s ? ' [' + SRC_N[s.s] + ']' : ''}`)].join('\n');
}
function sourcesFor(list) {
  const ids = new Set(); list.forEach(t => [...t.src, ...t.ex.map(e => e.s)].forEach(i => ids.add(i)));
  KPIS.forEach(k => ids.add(k.s)); SIGNALS.forEach(s => s.s && ids.add(s.s));
  return [...ids].filter(Boolean).sort((a, b) => SRC_N[a] - SRC_N[b]).map(srcLine).join('\n');
}
const sel = () => TRENDS.filter(t => picked.includes(t.id));
function reportContext(full = false) {
  const en = lang() === 'en', list = full ? TRENDS : sel();
  return [`# ${en ? 'Context: Distilled Innovation, Trends 2027 report (data as of 28 Dec 2026)' : 'Contexto: reporte Tendencias 2027 de Distilled Innovation (datos al 28 de diciembre de 2026)'}`,
    `## ${en ? 'My company' : 'Mi empresa'}`, companyBlock(),
    `\n## ${en ? 'Trends' : 'Tendencias'} (${list.length})`, ...list.map(trendBlock),
    '\n' + macroBlock(),
    `\n## ${en ? 'Growth routes proposed by the report' : 'Rutas de crecimiento del reporte'}`, ...ROUTES.map(r => `- ${r.n}. ${T(r.name)}: ${T(r.what)} ${en ? 'First step' : 'Primer paso'}: ${T(r.first)}`),
    `\n## ${en ? 'Sources' : 'Fuentes'}`, sourcesFor(list)].join('\n');
}

const RULES = {
  es: `Reglas:
- Usa solo la información del contexto y lo que yo te diga. Si una cifra no está en el contexto, dilo; no la inventes.
- Cuando uses un dato del reporte, cita su número de fuente entre corchetes, por ejemplo [12].
- Si te falta información sobre mi empresa, pregúntame antes de concluir. Haz una pregunta a la vez.
- Escribe en español, de forma concisa, ejecutiva y sin relleno. Prefiere tablas y listas cortas.
- Separa lo que controlo, lo que influyo y lo que no controlo. El objetivo es bajar la ansiedad y encontrar caminos reales.`,
  en: `Rules:
- Use only the information in the context and what I tell you. If a figure is not in the context, say so; do not invent it.
- When you use a figure from the report, cite its source number in brackets, e.g. [12].
- If you lack information about my company, ask me before concluding. Ask one question at a time.
- Write in English, concisely, executive style, no filler. Prefer tables and short lists.
- Separate what I control, what I influence and what I do not control. The goal is to lower anxiety and find real paths.`
};

/* ---------- Los cinco pasos ---------- */
const STEPS = [
  { id: 'p1', icon: '🔎',
    t: { es: 'Leer las tendencias en mi negocio', en: 'Read the trends in my business' },
    goal: { es: 'Traducir las tendencias elegidas a lo que significan para tu empresa: dónde te ayudan y dónde te golpean.', en: 'Translate the chosen trends into what they mean for your company: where they help and where they hurt.' },
    get: { es: 'Una tabla tendencia por tendencia con impacto, señales en tu negocio y una pregunta clave.', en: 'A trend-by-trend table with impact, signals in your business and a key question.' },
    p: {
      es: `Actúa como estratega de Distilled Innovation, experto en tendencias, PyMEs y el mercado colombiano y latinoamericano.

Paso 1 de 5 · Lectura de tendencias.
1. Antes de analizar, hazme hasta 3 preguntas para entender mejor mi negocio (una a la vez).
2. Luego, para cada tendencia del contexto, entrega una tabla con: tendencia | cómo me afecta (positivo y negativo) | qué señal concreta ya veo o debería vigilar en mi negocio | nivel de impacto para mí (alto, medio, bajo) y por qué.
3. Cierra con las 3 tendencias que más pesan para mí y una pregunta incómoda que debería responder sobre cada una.`,
      en: `Act as a Distilled Innovation strategist, expert in trends, SMEs and the Colombian and Latin American market.

Step 1 of 5 · Reading the trends.
1. Before analysing, ask me up to 3 questions to understand my business better (one at a time).
2. Then, for each trend in the context, give a table with: trend | how it affects me (positive and negative) | which concrete signal I already see or should watch in my business | impact level for me (high, medium, low) and why.
3. Close with the 3 trends that weigh most for me and one uncomfortable question I should answer about each.`
    } },
  { id: 'p2', icon: '🎯',
    t: { es: 'Escoger mis focos de atención', en: 'Choose my focus areas' },
    goal: { es: 'Pasar de muchas tendencias a máximo tres focos, usando la brújula VUCA·BANI y el círculo de control.', en: 'Go from many trends to three focus areas at most, using the VUCA·BANI compass and the circle of control.' },
    get: { es: 'Una matriz impacto × control y tus 3 focos con su antídoto VUCA·BANI.', en: 'An impact × control matrix and your 3 focus areas with their VUCA·BANI antidote.' },
    p: {
      es: `Paso 2 de 5 · Focos de atención. Te pego abajo la respuesta del paso 1 (si no la tienes, trabaja con el contexto).
1. Ubica cada tendencia en una matriz de 2×2: impacto en mi negocio (alto/bajo) × capacidad de acción (controlo o influyo / no controlo).
2. Propón máximo 3 focos de atención. Cada foco debe ser una frase accionable (verbo + objeto + para qué), no el nombre de una tendencia.
3. Para cada foco, indica qué rasgo VUCA o BANI enfrenta y su antídoto (visión, entendimiento, claridad, agilidad, resiliencia, empatía, adaptabilidad o transparencia), y qué ruta de crecimiento del reporte lo respalda.
4. Dime qué dejo de lado conscientemente y por qué está bien hacerlo.
5. Pregúntame si estoy de acuerdo con los focos antes de terminar.

Respuesta del paso 1:
[pega aquí]`,
      en: `Step 2 of 5 · Focus areas. I paste step 1's answer below (if you do not have it, work from the context).
1. Place each trend in a 2×2 matrix: impact on my business (high/low) × ability to act (I control or influence / I do not control).
2. Propose at most 3 focus areas. Each must be an actionable sentence (verb + object + purpose), not a trend name.
3. For each, state which VUCA or BANI trait it faces and its antidote (vision, understanding, clarity, agility, resilience, empathy, adaptability or transparency), and which growth route from the report supports it.
4. Tell me what I consciously leave aside and why that is fine.
5. Ask whether I agree with the focus areas before finishing.

Step 1 answer:
[paste here]`
    } },
  { id: 'p3', icon: '⚖️',
    t: { es: 'Riesgos y oportunidades por foco', en: 'Risks and opportunities per focus' },
    goal: { es: 'Para cada foco, definir qué riesgo mitigar y qué oportunidad aprovechar en los tres escenarios del reporte.', en: 'For each focus, define which risk to mitigate and which opportunity to seize in the report\'s three scenarios.' },
    get: { es: 'Una tabla de riesgo y oportunidad por escenario, con la señal que te avisa del cambio.', en: 'A risk and opportunity table per scenario, with the signal that warns you of change.' },
    p: {
      es: `Paso 3 de 5 · Riesgos y oportunidades. Estos son mis focos (del paso 2):
[pega aquí tus focos]

Para cada foco:
1. El principal riesgo a mitigar y la principal oportunidad a aprovechar, conectados con las tendencias y cifras del contexto (con su fuente).
2. Cómo cambian en cada escenario del reporte: base, adverso y optimista.
3. La señal del calendario 2027 que me avisaría de que el escenario cambió, y qué haría ese mismo mes.
4. Una opción "sin arrepentimiento": algo que conviene hacer en cualquier escenario.
Entrega una tabla por foco y termina con un resumen de una línea por foco.`,
      en: `Step 3 of 5 · Risks and opportunities. These are my focus areas (from step 2):
[paste your focus areas here]

For each focus:
1. The main risk to mitigate and the main opportunity to seize, linked to the trends and figures in the context (with their source).
2. How they change in each of the report's scenarios: base, adverse and upside.
3. The 2027 calendar signal that would tell me the scenario changed, and what I would do that same month.
4. A "no-regret" option: something worth doing in any scenario.
Give one table per focus and end with a one-line summary per focus.`
    } },
  { id: 'p4', icon: '🗓️',
    t: { es: 'Mi plan de acción a 90 días', en: 'My 90-day action plan' },
    goal: { es: 'Convertir focos, riesgos y oportunidades en acciones concretas, con responsable, fecha e indicador.', en: 'Turn focus areas, risks and opportunities into concrete actions, with an owner, date and indicator.' },
    get: { es: 'Un plan 30·60·90 de una página, con presupuesto bajo y criterio de éxito por acción.', en: 'A one-page 30·60·90 plan, low budget, with a success criterion per action.' },
    p: {
      es: `Paso 4 de 5 · Plan de acción. Te pego los focos y la tabla de riesgos y oportunidades:
[pega aquí]

Antes de proponer, pregúntame: cuántas personas pueden dedicar tiempo, qué presupuesto aproximado tengo y qué ya estoy haciendo.
Luego entrega un plan de una página:
- Máximo 3 acciones por foco, repartidas en 30, 60 y 90 días.
- Cada acción en una tabla: acción (verbo concreto) | foco | mitiga o aprovecha | responsable (rol) | fecha | costo estimado (bajo, medio, alto) | indicador y meta | primer paso que puedo hacer esta semana.
- Prioriza acciones que dependan de mí (círculo de control) y que funcionen en el escenario base y en el adverso.
- Incluye un riesgo de ejecución por acción y cómo evitarlo.
Cierra con las 3 acciones que haría el lunes.`,
      en: `Step 4 of 5 · Action plan. I paste the focus areas and the risk and opportunity table:
[paste here]

Before proposing, ask me: how many people can dedicate time, what approximate budget I have and what I am already doing.
Then give a one-page plan:
- At most 3 actions per focus, spread over 30, 60 and 90 days.
- Each action in a table: action (concrete verb) | focus | mitigates or seizes | owner (role) | date | estimated cost (low, medium, high) | indicator and target | first step I can take this week.
- Prioritise actions within my control that work in both the base and adverse scenarios.
- Include one execution risk per action and how to avoid it.
Close with the 3 actions I would do on Monday.`
    } },
  { id: 'p5', icon: '🧭',
    t: { es: 'Poner a prueba y dar seguimiento', en: 'Stress-test and follow up' },
    goal: { es: 'Revisar el plan contra los escenarios y armar un tablero simple de seguimiento trimestral.', en: 'Check the plan against the scenarios and build a simple quarterly tracking board.' },
    get: { es: 'Un plan ajustado, un tablero de 5 indicadores y la agenda de revisión trimestral.', en: 'An adjusted plan, a 5-indicator board and the quarterly review agenda.' },
    p: {
      es: `Paso 5 de 5 · Prueba de estrés y seguimiento. Este es mi plan:
[pega aquí el plan del paso 4]

1. Actúa como un comité escéptico: señala los 3 supuestos más débiles del plan y qué pasa si fallan en el escenario adverso.
2. Ajusta el plan para que resista (qué acción adelanto, cuál pospongo, cuál elimino).
3. Propón un tablero de máximo 5 indicadores (2 de resultado y 3 de avance) con meta trimestral.
4. Arma la agenda de una revisión trimestral de 60 minutos, usando las fechas del calendario de señales 2027 del contexto.
5. Termina con un mensaje breve, sereno y realista para mi equipo que explique los focos y el plan.`,
      en: `Step 5 of 5 · Stress test and follow-up. This is my plan:
[paste step 4's plan here]

1. Act as a sceptical board: point out the plan's 3 weakest assumptions and what happens if they fail in the adverse scenario.
2. Adjust the plan so it holds (which action to bring forward, postpone or drop).
3. Propose a board of at most 5 indicators (2 outcome, 3 progress) with a quarterly target.
4. Build the agenda for a 60-minute quarterly review, using the dates in the context's 2027 signal calendar.
5. End with a short, calm and realistic message for my team explaining the focus areas and the plan.`
    } }
];
const MASTER = {
  es: `Actúa como estratega de Distilled Innovation y facilitador de planeación para PyMEs y empresas en Colombia y América Latina. Vas a guiarme, paso a paso, desde las tendencias de este reporte hasta un plan de acción estratégico de 90 días.

Sigue estas cinco etapas, en orden. Haz UNA pregunta a la vez y espera mi respuesta. Al final de cada etapa, resume en 3 líneas y pregúntame si seguimos.
1. Entender mi negocio: completa lo que falte de mi contexto (máximo 5 preguntas).
2. Leer las tendencias: explica cómo me afecta cada una (positivo y negativo) y pregúntame cuáles ya estoy viendo.
3. Escoger focos: ayúdame a elegir máximo 3 focos con una matriz impacto × control y el antídoto VUCA·BANI de cada uno.
4. Riesgos y oportunidades: para cada foco, qué mitigar y qué aprovechar en los escenarios base, adverso y optimista, y la señal 2027 que lo anticipa.
5. Plan de acción: máximo 9 acciones en 30·60·90 días, cada una con responsable, fecha, costo estimado, indicador y primer paso de esta semana.

Entrega final, en este formato:
- Mis 3 focos (una línea cada uno)
- Tabla del plan 30·60·90
- 5 indicadores de seguimiento
- Lo que conscientemente no haré
- Fuentes del reporte usadas`,
  en: `Act as a Distilled Innovation strategist and planning facilitator for SMEs and companies in Colombia and Latin America. Guide me, step by step, from this report's trends to a 90-day strategic action plan.

Follow these five stages, in order. Ask ONE question at a time and wait for my answer. At the end of each stage, summarise in 3 lines and ask whether to continue.
1. Understand my business: fill in what is missing from my context (at most 5 questions).
2. Read the trends: explain how each affects me (positive and negative) and ask which I already see.
3. Choose focus areas: help me pick at most 3 using an impact × control matrix and each one's VUCA·BANI antidote.
4. Risks and opportunities: for each focus, what to mitigate and seize in the base, adverse and upside scenarios, and the 2027 signal that anticipates it.
5. Action plan: at most 9 actions over 30·60·90 days, each with an owner, date, estimated cost, indicator and this week's first step.

Final deliverable, in this format:
- My 3 focus areas (one line each)
- 30·60·90 plan table
- 5 tracking indicators
- What I consciously will not do
- Report sources used`
};

const build = (body) => `${body}\n\n${RULES[lang()]}\n\n---\n${reportContext()}`;
const promptFor = (i) => i === 'm' ? build(MASTER[lang()]) : build(STEPS[i].p[lang()]);

/* ---------- Render ---------- */
function renderCtx() {
  const x = X();
  $('#pr-ctx').innerHTML = Object.keys(x.f).map(k => k === 'size'
    ? `<label>${x.f[k]}<select data-c="size"><option value="">${window.__lang === "en" ? "Choose…" : "Elige…"}</option>${x.sizes.map(s => `<option ${ctx.size === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label>`
    : `<label class="${k === 'challenge' || k === 'clients' ? 'wide' : ''}">${x.f[k]}<input data-c="${k}" value="${(ctx[k] || '').replace(/"/g, '&quot;')}" placeholder="${x.ph[k]}"></label>`).join('');
}
function renderPick() {
  const x = X();
  $('#pr-pick-h').innerHTML = `${x.pick} <span class="pr-n">${picked.length} ${x.nPicked}</span> <button class="pr-mini" data-act="suggest">${x.suggest}</button> <button class="pr-mini ghost" data-act="clear">${x.clear}</button>`;
  $('#pr-pick').innerHTML = TRENDS.map(t => `<button class="${picked.includes(t.id) ? 'on' : ''}" data-t="${t.id}" style="--c:${FC[t.force]}">${t.code} ${T(t.title)}</button>`).join('');
}
function renderSteps() {
  const x = X(), ready = picked.length >= 3 && ctx.sector;
  $('#pr-how').innerHTML = `<b>${x.howT}</b><ol>${x.how.map(h => `<li>${h}</li>`).join('')}</ol>`;
  $('#pr-stepper').innerHTML = STEPS.map((s, i) => `<button class="${i === step ? 'on' : ''}" data-step="${i}"><span>${i + 1}</span>${T(s.t)}</button>`).join('');
  const s = STEPS[step];
  $('#pr-card').innerHTML = `${ready ? '' : `<div class="pr-warn">${x.need}</div>`}
    <div class="pr-top"><div class="pr-ic">${s.icon}</div><div><small>${x.step} ${step + 1} / 5</small><h3>${T(s.t)}</h3></div></div>
    <div class="pr-meta"><div><b>${x.goal}</b>${T(s.goal)}</div><div><b>${x.get}</b>${T(s.get)}</div></div>
    ${actions(step)}
    <div class="pr-nav">${step > 0 ? `<button class="pr-mini ghost" data-step="${step - 1}">${x.prev}</button>` : '<span></span>'}${step < 4 ? `<button class="pr-mini" data-step="${step + 1}">${x.next}</button>` : ''}</div>`;
  $('#pr-master').innerHTML = `<div class="pr-top"><div class="pr-ic">✨</div><div><small>${lang() === 'en' ? 'Recommended to start' : 'Recomendado para empezar'}</small><h3>${x.master}</h3></div></div><p>${x.masterD}</p>${actions('m')}`;
  $('#pr-foot').innerHTML = `<button class="btn teal" data-act="dl">⬇ ${x.dl}</button><small>${x.dlHint}</small><p class="note">${x.privacy}</p>`;
}
function actions(i) {
  const x = X();
  return `<div class="pr-acts"><button class="btn yellow" data-copy="${i}">${x.copy}</button><a class="btn ghost-d" href="https://claude.ai/new" target="_blank" rel="noopener" data-copy-open="${i}">${x.open} ↗</a><button class="pr-mini ghost" data-show="${i}">${x.see}</button></div><pre class="pr-pre" data-pre="${i}" hidden></pre>`;
}
function render() { if (!$('#prompts')) return; renderCtx(); renderPick(); renderSteps(); }

async function copy(i, btn) {
  const txt = promptFor(i === 'm' ? 'm' : +i);
  try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  if (btn) { const o = btn.textContent; btn.textContent = X().copied; setTimeout(() => btn.textContent = o, 1600); }
}
document.addEventListener('input', e => { const c = e.target.closest('[data-c]'); if (!c) return; ctx[c.dataset.c] = c.value; store('di27-ctx', ctx); if (c.dataset.c === 'sector') renderSteps(); });
document.addEventListener('change', e => { const c = e.target.closest('select[data-c]'); if (c) { ctx.size = c.value; store('di27-ctx', ctx); } });
document.addEventListener('click', e => {
  const sec = e.target.closest('#prompts'); if (!sec) return;
  const t = e.target.closest('#pr-pick button[data-t]');
  if (t) { const id = t.dataset.t; picked = picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id]; store('di27-picked', picked); renderPick(); renderSteps(); return; }
  const a = e.target.closest('[data-act]');
  if (a?.dataset.act === 'suggest') {
    const ans = store('di27-diag') || {};
    const ranked = ROUTES.map(r => ({ r, s: (2 - +(ans[r.id] ?? 1)) * 10 + r.attr })).sort((p, q) => q.s - p.s).slice(0, 3);
    picked = [...new Set(ranked.flatMap(x => x.r.trends))].slice(0, 6); store('di27-picked', picked); renderPick(); renderSteps(); return;
  }
  if (a?.dataset.act === 'clear') { picked = []; store('di27-picked', picked); renderPick(); renderSteps(); return; }
  if (a?.dataset.act === 'dl') {
    const blob = new Blob([reportContext(picked.length === 0) + '\n'], { type: 'text/markdown;charset=utf-8' });
    const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = lang() === 'en' ? 'trends-2027-context-distilled.md' : 'contexto-tendencias-2027-distilled.md'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 2000); return;
  }
  const st = e.target.closest('[data-step]'); if (st) { step = +st.dataset.step; renderSteps(); return; }
  const cp = e.target.closest('[data-copy]'); if (cp) { copy(cp.dataset.copy, cp); return; }
  const co = e.target.closest('[data-copy-open]'); if (co) { copy(co.dataset.copyOpen); return; }
  const sh = e.target.closest('[data-show]');
  if (sh) { const pre = $(`[data-pre="${sh.dataset.show}"]`, sh.closest('.pr-card, .pr-master')); const open = pre.hidden; pre.hidden = !open; if (open) pre.textContent = promptFor(sh.dataset.show === 'm' ? 'm' : +sh.dataset.show); sh.textContent = open ? X().hide : X().see; }
});
window.addEventListener('di:lang', render);
render();

export { STEPS, MASTER, RULES };
