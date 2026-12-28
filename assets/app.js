/* Reporte de tendencias 2027 · lógica de la página · Distilled Innovation */
import { REGIONS, FORCES, TRENDS, DATA, SCENARIOS, ROUTES, SIGNALS, SOURCES, KPIS, NAV, DIAG, DCASES, PLAN, SCEN_DO, COL_FACTS } from './content.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = localStorage.getItem('di27-lang') || 'es';
const T = (o) => (o && typeof o === 'object' && 'es' in o) ? o[lang] : o;
const num = (str) => lang === 'en' ? String(str).replace(/(\d)\.(\d)/g, '$1§$2').replace(/(\d),(\d)/g, '$1.$2').replace(/§/g, ',') : str;
const FC = Object.fromEntries(FORCES.map(f => [f.id, f.color]));
const byId = Object.fromEntries(TRENDS.map(t => [t.id, t]));
const rById = Object.fromEntries(ROUTES.map(r => [r.id, r]));

/* ---------- Fuentes numeradas ---------- */
const SRC_IDS = Object.keys(SOURCES);
const SRC_N = Object.fromEntries(SRC_IDS.map((k, i) => [k, i + 1]));
const cite = (id) => id && SOURCES[id] ? `<a class="cite${SOURCES[id][1] ? '' : ' int'}" href="#src-${SRC_N[id]}" data-src="${SRC_N[id]}" title="${SOURCES[id][0].replace(/"/g, '&quot;')}">${SRC_N[id]}</a>` : '';
const cites = (ids) => [...new Set(ids)].map(cite).join('');

/* ---------- Textos de interfaz (EN; el ES vive en el HTML) ---------- */
const EN = {
  brandSub: 'The 4 forces · Distilled Innovation', navHome: 'Home', navSummary: 'Executive summary', navCompass: 'VUCA · BANI compass', navMethod: 'How to read this report', navConst: '3D constellation', navForces: 'The 4 forces',
  f1: '1 · Global trends', f2: '2 · Market forces', f3: '3 · Macro & geopolitics', f4: '4 · Industry forces', navZoom: 'From the world to Colombia', navGeo: 'Where they are strongest', navCol: 'Colombia zoom', navScen: '2027 scenarios',
  navAct: 'Act', navRoutes: 'Growth routes', navCases: 'Distilled cases 2026', navSme: 'SME guide', navSignals: 'Signals to watch', navSources: 'Sources & method',
  heroEyebrow: 'Trend report · 2026 analysis → 2027 outlook', heroT1: 'The 4 forces', heroT2: 'shaping',
  heroLead: 'The world will close 2027 under <b>selective globalisation</b>, geopolitical volatility and an ultra-rational consumer who demands <b>verifiable trust</b>. This report moves from the global picture to Latin America and Colombia, and ends with concrete growth routes for business owners, leaders and SMEs.',
  heroCta1: 'Read the summary →', heroCta2: 'Go to growth routes', st1: 'macro forces', st2: 'trends', st3: 'scenarios', st4: 'growth routes', st5: 'cited sources',
  sumEyebrow: 'Executive summary', sumTitle: 'How the world ends 2027',
  sumLead: 'Certainty has become the scarcest resource. Markets grow little, money is expensive and energy is a geopolitical weapon. The winners will be organisations that <b>prove what they promise</b>, become <b>machine-readable</b> and <b>shield their margins with agility</b>.',
  sumQ: '"2027 will not reward the biggest or the cheapest, but the most reliable and the most agile."',
  cpEyebrow: 'Navigation map', cpTitle: 'A compass for a VUCA and BANI world',
  cpLead: 'Anxiety grows when everything seems out of control. It is not. Every trait of the environment has a practical antidote. <b>VUCA</b> (volatile, uncertain, complex, ambiguous) describes change; <b>BANI</b> (brittle, anxious, nonlinear, incomprehensible) describes how it feels. Pick a lens.',
  cpResp: 'Human responses', rgNo: 'Outside your control', rgInf: 'You influence', rgYes: 'You control',
  metEyebrow: 'How to read this report', metTitle: 'From macro to micro', metLead: 'Four forces, from the broadest to the closest to your business. Each trend is read at three levels (world, Latin America, Colombia) and follows the same anatomy.',
  metAnat: 'Anatomy of each trend', tab1: 'Concept', tab2: 'Impact', tab3: 'How to navigate it', tab4: 'Real examples', tab5: 'Where it is strongest',
  anat1: 'What it is and how it shows up at each level', anat2: 'How it affects you, positively and negatively', anat3: 'Seize the opportunity or mitigate the risk', anat4: 'Concrete cases, prioritising LatAm and Colombia', anat5: 'Geographic intensity from 1 to 5',
  metNote: 'Scores (impact, urgency, maturity and geographic intensity, 1 to 5) are the <b>Distilled Index</b>: expert judgment built from the cited sources, not a statistical measurement.',
  conEyebrow: '3D visualisation', conTitle: 'The 2027 trend constellation', conLead: 'Each sphere is a trend, placed by <b>impact</b> (width), <b>urgency</b> (height) and <b>maturity</b> (depth). Drag to rotate, scroll to zoom and click (or tap) a sphere to jump to its analysis.',
  geoEyebrow: 'Intensity map', geoTitle: 'Where each trend is strongest', geoLead: 'Pick a trend in the table and the globe shows its intensity by region. Taller columns show where the trend is already shaping the market.', geoNote: '1 = weak signal · 5 = dominant trend. Distilled Index.',
  colEyebrow: 'Colombia zoom', colTitle: 'Colombia enters 2027 at half speed', colLead: 'Growth near 2%, slowly easing inflation, rates at 12.5%, a deep fiscal adjustment and El Niño at its critical point. At the same time: record remittances, mass instant payments and a growing experience economy.',
  chGrowth: 'GDP growth 2026 → 2027 (%)', chRates: 'Expensive money: rates and inflation (%)', chFx: 'Colombia\'s foreign-currency inflows in 2025 (US$ million)', chBreb: 'Bre-B: cumulative transactions (million)', chAi: 'AI adoption in Colombia (% of companies)', chFmcg: 'LatAm FMCG 2026: spending vs volume (%)',
  scEyebrow: '2027 scenarios', scTitle: 'Three possible futures for Colombia', scLead: 'Planning on a single forecast is the costliest mistake of 2027. Pick a scenario to see its key variables. Probabilities are Distilled judgment.',
  chBrent: 'Brent: the forecast range (US$/barrel)', chScen: 'Probability of each scenario (%)', distJudg: 'Distilled judgment',
  rtEyebrow: '2027 recommendations', rtTitle: 'Six growth routes', rtLead: 'Each route comes from several trends. The map crosses how attractive the opportunity is with how easy it is for an SME to start; bubble size is urgency.', chOpp: 'Opportunity map',
  dgTitle: '2-minute diagnostic: which route do I start with?', dgLead: 'Answer honestly. We will show your three priority routes and the first step for each.',
  dcEyebrow: 'Distilled cases 2026', dcTitle: 'How we prepare companies for what is coming', dcLead: 'Trends only create value when they become capabilities. These are programmes Distilled Innovation designed and delivered in 2026, linked to this report\'s trends and routes.',
  smEyebrow: 'SME guide', smTitle: 'Your 30 · 60 · 90 plan for 2027', smLead: 'Tick what you have done. Your progress is saved in this browser.', smPorter: 'Your industry\'s five forces: 2025 vs 2027',
  porterRead: '<p>All five forces tighten at once. What is new is not more competition but <b>where it comes from</b>:</p><ul><li><b>Suppliers:</b> weather and traceability give them power.</li><li><b>Substitutes:</b> private labels and AI agents replace undifferentiated brands.</li><li><b>New entrants:</b> stable overall. Expensive capital holds back asset-heavy entrants while platforms open the way for digital ones.</li><li><b>Buyers:</b> demanding consumers and concentrated channels.</li><li><b>Rivalry:</b> markets grow little, so competition is for share.</li></ul>',
  sgEyebrow: 'Signals to watch', sgTitle: 'The 2027 calendar', sgLead: 'Dates that could shift the scenario. Put them in your strategic review agenda.',
  srcEyebrow: 'Sources & method', srcTitle: 'Where the data comes from', srcLead: 'Public data available as of 28 December 2026. Forecasts change: check figures against the original source before making investment decisions. Scores, scenarios and probabilities are Distilled Innovation expert judgment.',
  footTag: 'Your strategic partners for the sustainable growth of your business.',
  navPrompts: 'Your strategy with AI', prEyebrow: 'Prompt system', prTitle: 'Your 2027 strategy with AI, in five steps',
  prLead: 'Turn this report into your plan. Tell us about your company, pick the trends that affect you most and copy the prompts: they already carry the report\'s data, scenarios and sources. The AI will ask you questions until you reach your focus areas and a concrete action plan.',
  prCtx: '1 · Your context', dlEyebrow: 'Take it with you', dlTitle: 'Download the report as a PDF',
  dlLead: 'An edition designed to read, print and share with your board or team: cover, executive summary, the 17 trends with their sources, scenarios, routes and the 30·60·90 plan.',
  dlBtn: 'Download PDF', dlAlt: 'Versión en español'
};
const UI = {
  es: { lvlG: 'Mundo', lvlLA: 'América Latina', lvlCO: 'Colombia', imp: 'Impacto', urg: 'Urgencia', mad: 'Madurez', pos: 'Cómo te favorece', neg: 'Cómo te amenaza', act: 'Qué hacer', pyme: 'Para PyMEs', srcT: 'Fuentes de esta tendencia', seeGlobe: 'Ver en el globo →', force: 'Fuerza', trend: 'Tendencia', now: 'Cómo se ve en 2027', doit: 'Qué hacer', anti: 'Antídoto', first: 'Primer paso', yes: 'Sí', half: 'A medias', no: 'No', diagOut: 'Tus tres rutas prioritarias', diagHint: 'Responde las seis preguntas para ver tu resultado.', ch: 'El reto', did: 'Lo que hicimos', res: 'Lo que dejó', moreDi: 'Ver el programa', internal: 'Fuente interna Distilled', totalSrc: 'fuentes citadas', extSrc: 'fuentes públicas verificables', intSrc: 'documentos internos de Distilled', p30: '30 días', p60: '60 días', p90: '90 días', done: 'completado', y2026: '2026', y2027: '2027', y2025: '2025', spend: 'Gasto', vol: 'Volumen', users: 'Usuarios (M)', tx: 'Transacciones acumuladas (M)', strategy: 'Con estrategia integral', attr: 'Atractivo de la oportunidad', ease: 'Facilidad para empezar (PyME)', world: 'Mundo', latam: 'América Latina', col: 'Colombia', cepalNo: 'CEPAL no proyecta el crecimiento mundial', kBrent: 'Brent (US$)', kGdp: 'PIB Colombia', kInf: 'Inflación', kFx: 'Dólar (COP)', yes2: 'Controlas', inf2: 'Influyes', no2: 'No controlas', ctrlYes: 'Pon aquí tu energía: es donde está tu ventaja.', ctrlInf: 'Trabaja en alianzas y conversación: no decides solo, pero mueves la aguja.', ctrlNo: 'Vigila y prepara respuestas, pero no gastes energía en preocuparte.', related: 'Tendencias relacionadas', cvTip: 'Clic para ver el análisis', exDi: 'Caso Distilled' },
  en: { lvlG: 'World', lvlLA: 'Latin America', lvlCO: 'Colombia', imp: 'Impact', urg: 'Urgency', mad: 'Maturity', pos: 'How it helps you', neg: 'How it threatens you', act: 'What to do', pyme: 'For SMEs', srcT: 'Sources for this trend', seeGlobe: 'See it on the globe →', force: 'Force', trend: 'Trend', now: 'What it looks like in 2027', doit: 'What to do', anti: 'Antidote', first: 'First step', yes: 'Yes', half: 'Partly', no: 'No', diagOut: 'Your three priority routes', diagHint: 'Answer all six questions to see your result.', ch: 'The challenge', did: 'What we did', res: 'What it left', moreDi: 'See the programme', internal: 'Distilled internal source', totalSrc: 'cited sources', extSrc: 'verifiable public sources', intSrc: 'Distilled internal documents', p30: '30 days', p60: '60 days', p90: '90 days', done: 'completed', y2026: '2026', y2027: '2027', y2025: '2025', spend: 'Spending', vol: 'Volume', users: 'Users (M)', tx: 'Cumulative transactions (M)', strategy: 'With a full strategy', attr: 'Opportunity attractiveness', ease: 'Ease of starting (SME)', world: 'World', latam: 'Latin America', col: 'Colombia', cepalNo: 'ECLAC does not forecast world growth', kBrent: 'Brent (US$)', kGdp: 'Colombia GDP', kInf: 'Inflation', kFx: 'Dollar (COP)', yes2: 'You control', inf2: 'You influence', no2: 'Outside your control', ctrlYes: 'Put your energy here: this is where your advantage is.', ctrlInf: 'Work through partnerships and conversation: you do not decide alone, but you move the needle.', ctrlNo: 'Monitor and prepare responses, but do not spend energy worrying.', related: 'Related trends', cvTip: 'Click to see the analysis', exDi: 'Distilled case' }
};
const U = (k) => UI[lang][k];


const CHART_SRC = { 'ch-rates': ['s7', 's8', 's52'], 'ch-fx': ['s33'], 'ch-breb': ['s30'], 'ch-ai': ['s34'], 'ch-fmcg': ['s25'], 'ch-brent': ['s4', 's67', 's5', 's68'] };

/* ---------- i18n estático ---------- */
const ES = {};
$$('[data-i18n]').forEach(el => ES[el.dataset.i18n] = el.innerHTML);
function applyStatic() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; el.innerHTML = lang === 'en' && EN[k] ? EN[k] : ES[k]; });
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  const pb = $('#pdf-btn'), pa = $('#pdf-alt'), es = 'assets/pdf/Distilled-Tendencias-2027-ES.pdf', en = 'assets/pdf/Distilled-Trends-2027-EN.pdf';
  if (pb) { pb.href = lang === 'en' ? en : es; pa.href = lang === 'en' ? es : en; $('#pdf-cover').src = `assets/pdf/cover-${lang}.jpg`; }
  document.title = lang === 'en' ? 'Trends 2027 · The 4 forces · Distilled Innovation' : 'Tendencias 2027 · Las 4 fuerzas · Distilled Innovation';
}

/* ---------- Render ---------- */
function meter(v, label, color) {
  const r = 22, c = 2 * Math.PI * r, f = c * (v / 5);
  return `<div class="meter"><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="${r}" fill="none" stroke="#eef3f5" stroke-width="6"/><circle cx="28" cy="28" r="${r}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${f} ${c}" transform="rotate(-90 28 28)"/><text x="28" y="33" text-anchor="middle" font-size="14" font-weight="800" fill="#0F3B49">${lang === "es" ? v.toFixed(1).replace(".", ",") : v.toFixed(1)}</text></svg><small>${label}</small></div>`;
}
const tchip = (id) => { const t = byId[id]; return t ? `<a class="tchip" href="#${t.id}" data-goto="${t.id}" style="--c:${FC[t.force]}">${t.code} ${T(t.title)}</a>` : ''; };

function renderKpis() {
  $('#kpis').innerHTML = KPIS.map(k => `<div class="kpi"><b>${num(k.v)}</b><span>${T(k.k)}</span><small>${k.by} ${cite(k.s)}</small></div>`).join('');
  $('#force-cards').innerHTML = FORCES.map(f => `<div class="card fc" style="--c:${f.color}" data-href="#f${f.id}"><div class="num">${U('force').toUpperCase()} ${f.id}</div><h4>${T(f.name)}</h4><p>${T(f.sub)}</p><div class="th">${T(f.thesis)}</div></div>`).join('');
  $('#n-trends').textContent = TRENDS.length;
  $('#n-sources').textContent = SRC_IDS.length;
}

function renderCompass(k = $('#compass-tabs .on')?.dataset.k || 'vuca') {
  $('#compass').innerHTML = NAV[k].map(x => `<div class="cp"><div class="cp-top"><div class="L">${x.k}</div><div><b>${T(x.w)}</b><small>${U('anti')}: ${T(x.a)}</small></div></div>
    <div class="cp-body"><div><div class="lbl">${U('now')}</div>${T(x.now)}</div><div><div class="lbl">${U('doit')}</div><span class="anti">${T(x.a)}</span> ${T(x.do)}</div><div class="cp-links">${x.t.map(tchip).join('')}</div></div></div>`).join('');
  $('#compass-src').innerHTML = k === 'vuca'
    ? (lang === 'en' ? 'VUCA Prime: Bob Johansen, Institute for the Future' : 'VUCA Prime: Bob Johansen, Institute for the Future') + ' ' + cite('s47')
    : (lang === 'en' ? 'BANI and its human responses: Jamais Cascio (2020) and Cascio, Johansen & Williams (2025)' : 'BANI y sus respuestas humanas: Jamais Cascio (2020) y Cascio, Johansen y Williams (2025)') + ' ' + cites(['s45', 's46']);
}
function renderControl(k = $('#rings .rg.on')?.dataset.k || 'yes') {
  const col = { yes: '#0F3B49', inf: '#469DE6', no: '#9fb3ba' };
  $('#ctrl-list').innerHTML = ['yes', 'inf', 'no'].map(z => `<div class="box ${z === k ? '' : 'dim'}" style="--c:${col[z]}"><h4>${U(z + '2')}</h4><ul>${NAV.control[z].map(i => `<li>${T(i)}</li>`).join('')}</ul><small>${U('ctrl' + z[0].toUpperCase() + z.slice(1))}</small></div>`).join('');
}

function renderFunnel() {
  const lv = [[U('lvlG'), lang === 'en' ? 'Global trends and macro/geopolitical forces' : 'Tendencias globales y fuerzas macro y geopolíticas', '100%', '#0F3B49'], [U('lvlLA'), lang === 'en' ? 'How they land in the region\'s markets' : 'Cómo aterrizan en los mercados de la región', '82%', '#1D6CB0'], [U('lvlCO'), lang === 'en' ? 'Economy, policy and consumers in Colombia' : 'Economía, política y consumidor en Colombia', '64%', '#469DE6'], [lang === 'en' ? 'Your business' : 'Tu negocio', lang === 'en' ? 'Industry forces, growth routes and the SME plan' : 'Fuerzas industriales, rutas de crecimiento y plan PyME', '46%', '#00b894']];
  $('#funnel').innerHTML = lv.map((l, i) => `<div class="lv" style="width:${l[2]};background:${l[3]}" data-href="${['#f1', '#f2', '#colombia', '#rutas'][i]}"><b>${l[0]}</b><small>${l[1]}</small></div>`).join('');
}

function renderLegend() {
  $('#const-legend').innerHTML = TRENDS.map(t => `<button data-goto="${t.id}" data-hover="${t.id}" style="--c:${FC[t.force]}"><span class="code">${t.code}</span>${T(t.title)}</button>`).join('');
}

function trendCard(t) {
  const c = FC[t.force];
  const allSrc = [...t.src, ...t.ex.map(e => e.s)];
  return `<article class="trend" id="${t.id}" style="--c:${c === '#BCF8FF' ? '#7fd8e6' : c === '#00FFCC' ? '#00c9a1' : c}">
  <div class="t-head"><div><div class="t-code">${U('trend').toUpperCase()} ${t.code}</div><h3>${T(t.title)}</h3><div class="t-tag">${T(t.tag)}</div></div>
  <div class="meters">${meter(t.sc.imp, U('imp'), '#0F3B49')}${meter(t.sc.urg, U('urg'), '#FECB28')}${meter(t.sc.mad, U('mad'), '#469DE6')}</div></div>
  <div class="tabs" role="tablist">${[1, 2, 3, 4, 5].map(i => `<button role="tab" data-p="${i}" class="${i === 1 ? 'on' : ''}">${i}. ${lang === 'en' ? EN['tab' + i] : ES['tab' + i]}</button>`).join('')}</div>
  <div class="panel on" data-p="1"><p>${T(t.def)} ${cites(t.src.slice(0, 2))}</p>
    <div class="lens"><div class="g"><b>${U('lvlG')}</b>${T(t.lens.g)}</div><div class="la"><b>${U('lvlLA')}</b>${T(t.lens.la)}</div><div class="co"><b>${U('lvlCO')}</b>${T(t.lens.co)}</div></div></div>
  <div class="panel" data-p="2"><div class="pn"><div class="p"><h4>▲ ${U('pos')}</h4><ul>${t.pos.map(x => `<li>${T(x)}</li>`).join('')}</ul></div><div class="n"><h4>▼ ${U('neg')}</h4><ul>${t.neg.map(x => `<li>${T(x)}</li>`).join('')}</ul></div></div></div>
  <div class="panel" data-p="3"><h4>${U('act')}</h4><ol class="acts">${t.act.map(x => `<li>${T(x)}</li>`).join('')}</ol><div class="pyme"><b>${U('pyme')}</b>${T(t.pyme)}</div></div>
  <div class="panel" data-p="4"><div class="exs">${t.ex.map(e => `<div class="ex${e.di ? ' di' : ''}"><b>${e.n}</b><span class="pl">${e.di ? U('exDi') : e.p}</span><div>${T(e.t)} ${cite(e.s)}</div></div>`).join('')}</div></div>
  <div class="panel" data-p="5"><div class="geo-row"><div class="geo-bars">${REGIONS.map(r => `<div class="gb"><span>${T(r.name)}</span><div class="bar"><i data-w="${t.geo[r.id] * 20}"></i></div><b>${t.geo[r.id]}</b></div>`).join('')}</div>
    <div><div class="geo-note">${T(t.geoNote)}</div><button class="see-globe" data-globe="${t.id}">${U('seeGlobe')}</button></div></div></div>
  <div class="t-src">${U('srcT')}: ${cites(allSrc)}</div>
</article>`;
}

function renderForces() {
  $('#forces').innerHTML = FORCES.map(f => {
    const ts = TRENDS.filter(t => t.force === f.id);
    return `<section id="f${f.id}" style="--c:${f.color}">
  <div class="force-head"><div class="circles"><i></i><i></i></div><div class="wrap"><div class="fnum">0${f.id}</div><span class="eyebrow light">${U('force')} ${f.id} · ${ts.length} ${lang === 'en' ? 'trends' : 'tendencias'}</span>
  <h2>${T(f.name)}</h2><div class="sub">${T(f.sub)}</div><p>${T(f.intro)}</p><div class="oval">${T(f.thesis)}</div></div>
  <svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,60 C240,110 480,10 720,60 C960,110 1200,10 1440,60 L1440,120 L0,120 Z" fill="#BCF8FF" opacity=".35"/><path d="M0,80 C240,30 480,120 720,80 C960,30 1200,120 1440,80 L1440,120 L0,120 Z" fill="#fff"/></svg></div>
  <div class="force-body"><div class="wrap">${ts.map(trendCard).join('')}</div></div></section>`;
  }).join('');
  animateBars();
}

function heatColor(v) { const c = ['#eef6f8', '#cfe9ef', '#9fd2e0', '#469DE6', '#1D6CB0', '#0F3B49']; return c[v]; }
function renderHeat(sel = window.__geoSel || 't11') {
  $('#heat').innerHTML = `<thead><tr><th></th>${REGIONS.map(r => `<th>${T(r.name)}</th>`).join('')}</tr></thead><tbody>${TRENDS.map(t => `<tr data-t="${t.id}" class="${t.id === sel ? 'on' : ''}"><td class="tn">${t.code} ${T(t.title)}</td>${REGIONS.map(r => `<td style="background:${heatColor(t.geo[r.id])};color:${t.geo[r.id] >= 3 ? '#fff' : '#0F3B49'}">${t.geo[r.id]}</td>`).join('')}</tr>`).join('')}</tbody>`;
}

function renderColFacts() {
  $('#col-facts').innerHTML = COL_FACTS.map(f => `<div><b>${num(f.v)}</b>${T(f.k)} ${cite(f.s)}</div>`).join('');
  Object.entries(CHART_SRC).forEach(([id, ss]) => { const el = $('#' + id)?.closest('.chart-card')?.querySelector('.src'); if (el) { el.dataset.base ??= el.textContent; el.innerHTML = el.dataset.base + ' ' + cites(ss); } });
}

function renderScen(id = window.__scen || 'base') {
  window.__scen = id;
  $('#scen-tabs').innerHTML = SCENARIOS.map(s => `<button data-s="${s.id}" class="${s.id === id ? 'on' : ''}" style="--c:${s.color}">${T(s.name)} <span class="pp">${s.p}%</span></button>`).join('');
  const s = SCENARIOS.find(x => x.id === id);
  $('#scen-body').innerHTML = `<div style="--c:${s.color}"><h3>${T(s.name)}</h3><p>${T(s.d)}</p><div class="scen-do">→ ${T(SCEN_DO[s.id])}</div></div>
   <div class="scen-kpis" style="--c:${s.color}"><div><b>${num(s.kpi.brent)}</b><small>${U('kBrent')}</small></div><div><b>${num(s.kpi.gdp)}</b><small>${U('kGdp')}</small></div><div><b>${num(s.kpi.inf)}</b><small>${U('kInf')}</small></div><div><b>${num(s.kpi.fx)}</b><small>${U('kFx')}</small></div></div>`;
}

function renderRoutes(open = window.__route || 'r1', hl = []) {
  window.__route = open;
  $('#routes').innerHTML = ROUTES.map(r => `<div class="route ${r.id === open ? 'on' : ''} ${hl.includes(r.id) ? 'hl' : ''}" data-r="${r.id}"><span class="rn">${r.n}</span><h4>${T(r.name)}</h4>
   <div class="rbody"><p>${T(r.what)}</p><div class="cp-links">${r.trends.map(tchip).join('')}</div><div class="first"><b>${U('first')}</b>${T(r.first)}</div></div></div>`).join('');
}

const diagAns = JSON.parse(localStorage.getItem('di27-diag') || '{}');
function renderDiag() {
  $('#dq').innerHTML = DIAG.map((d, i) => `<div class="dq"><span>${i + 1}. ${T(d.q)}</span><div class="opts" data-r="${d.r}">${[['2', 'yes'], ['1', 'half'], ['0', 'no']].map(([v, k]) => `<button data-v="${v}" class="${diagAns[d.r] === v ? 'on' : ''}">${U(k)}</button>`).join('')}</div></div>`).join('');
  const done = DIAG.every(d => d.r in diagAns);
  const out = $('#diag-out');
  if (!done) { out.classList.add('on'); out.innerHTML = `<small>${U('diagHint')} (${Object.keys(diagAns).length}/6)</small>`; renderRoutes(); return; }
  const ranked = ROUTES.map(r => ({ r, score: (2 - +diagAns[r.id]) * 10 + r.attr + r.size / 10 })).sort((a, b) => b.score - a.score).slice(0, 3).map(x => x.r);
  out.classList.add('on');
  out.innerHTML = `<b>${U('diagOut')}</b><ol>${ranked.map(r => `<li><b>${T(r.name)}.</b> ${U('first')}: ${T(r.first)}</li>`).join('')}</ol>`;
  renderRoutes(ranked[0].id, ranked.map(r => r.id));
}

function renderDcases() {
  $('#dcases').innerHTML = DCASES.map((d, i) => {
    const link = (s) => SOURCES[s]?.[1] ? `<a class="btn yellow" style="padding:8px 16px;font-size:12px" href="${SOURCES[s][1]}" target="_blank" rel="noopener">${U('moreDi')} ↗</a>` : '';
    return `<div class="dcase ${i === 0 ? 'big' : ''}"><div class="dh"><small>${U('exDi')} · 2026</small><h3>${T(d.name)} ${cite(d.s)}${d.s2 ? cite(d.s2) : ''}</h3></div>
    <div class="db"><div><b>${U('ch')}</b>${T(d.ch)}</div><div><b>${U('did')}</b>${T(d.did)}</div><div><b>${U('res')}</b>${T(d.res)}</div></div>
    <div class="lesson">${T(d.lesson)}</div>
    <div class="links">${d.trends.map(tchip).join('')}${d.routes.map(r => `<span class="tchip" style="--c:#FECB28">${lang === 'en' ? 'Route' : 'Ruta'} ${rById[r].n}</span>`).join('')}${link(d.s)}${d.s2 ? link(d.s2) : ''}</div></div>`;
  }).join('');
}

const planDone = JSON.parse(localStorage.getItem('di27-plan') || '{}');
function renderPlan() {
  $('#plan').innerHTML = Object.entries(PLAN).map(([k, items]) => {
    const n = items.filter((_, i) => planDone[k + i]).length;
    return `<div class="plan-col"><h4><span>${U(k)}</span></h4>${items.map(([txt, ref], i) => `<label class="${planDone[k + i] ? 'done' : ''}"><input type="checkbox" data-k="${k + i}" ${planDone[k + i] ? 'checked' : ''}><span>${T(txt)} ${byId[ref] ? `<a class="tchip" href="#${ref}" data-goto="${ref}" style="--c:${FC[byId[ref].force]}">${byId[ref].code}</a>` : rById[ref] ? `<span class="tchip" style="--c:#FECB28">${lang === 'en' ? 'Route' : 'Ruta'} ${rById[ref].n}</span>` : ''}</span></label>`).join('')}<div class="plan-prog">${n}/${items.length} ${U('done')}</div></div>`;
  }).join('');
}

function renderTimeline() {
  const ms = lang === 'en' ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const has = new Set(SIGNALS.map(s => s.m));
  $('#timeline').innerHTML = ms.map((m, i) => `<div class="tl-month ${has.has(i + 1) ? 'has' : ''}">${m}</div>`).join('') +
    `<div class="tl-items">${SIGNALS.map(s => `<div class="tl-item" style="--c:${FC[s.f]}"><b>${T(s.d)}</b>${T(s.t)} ${cite(s.s)}</div>`).join('')}</div>`;
}

function renderSources() {
  const ext = SRC_IDS.filter(k => SOURCES[k][1]).length, int = SRC_IDS.length - ext;
  $('#src-count').innerHTML = `<div><b>${SRC_IDS.length}</b><small>${U('totalSrc')}</small></div><div><b>${ext}</b><small>${U('extSrc')}</small></div><div><b>${int}</b><small>${U('intSrc')}</small></div>`;
  $('#sources').innerHTML = SRC_IDS.map(k => `<li id="src-${SRC_N[k]}">${SOURCES[k][1] ? `<a href="${SOURCES[k][1]}" target="_blank" rel="noopener">${SOURCES[k][0]}</a>` : `${SOURCES[k][0]} <span class="int">${U('internal')}</span>`}</li>`).join('');
}

/* ---------- Gráficas ---------- */
const charts = {};
const wrapLbl = (t, n = innerWidth < 700 ? 16 : 40) => { const w = String(t).split(' '), out = ['']; w.forEach(x => { if ((out[out.length - 1] + ' ' + x).trim().length > n) out.push(x); else out[out.length - 1] = (out[out.length - 1] + ' ' + x).trim(); }); return out.length > 1 ? out : out[0]; };
function mk(id, cfg) { const el = document.getElementById(id); if (!el || !window.Chart) return; charts[id]?.destroy(); charts[id] = new Chart(el, cfg); }
let growthSrc = 'imf';
function renderCharts() {
  if (!window.Chart) return;
  Chart.defaults.font.family = "'Montserrat', sans-serif"; Chart.defaults.font.size = 12; Chart.defaults.color = '#33474e';
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  if (innerWidth < 700) { Chart.defaults.font.size = 11; Chart.defaults.scales.category = Chart.defaults.scales.category || {}; }
  const fmt = (v) => lang === 'en' ? v : String(v).replace('.', ',');
  const g = DATA.growth[growthSrc];
  mk('ch-growth', { type: 'bar', data: { labels: [U('world'), U('latam'), U('col')], datasets: [
    { label: '2026', data: [g.world[0], g.latam[0], g.col[0]], backgroundColor: '#469DE6', borderRadius: 6 },
    { label: '2027', data: [g.world[1], g.latam[1], g.col[1]], backgroundColor: '#0F3B49', borderRadius: 6 }] },
    options: { maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 4, ticks: { callback: fmt } } }, plugins: { tooltip: { callbacks: { label: c => `${c.dataset.label}: ${fmt(c.raw)}%` } } } } });
  $('#growth-src').innerHTML = (growthSrc === 'imf' ? 'FMI · WEO oct. 2026 ' + cites(['s1', 's2']) : 'CEPAL · Balance Preliminar dic. 2026 ' + cites(['s3', 's55']) + ` · ${U('cepalNo')}`);
  mk('ch-rates', { type: 'bar', data: { labels: DATA.rates.map(r => T(r.k)), datasets: [{ data: DATA.rates.map(r => r.v), backgroundColor: ['#469DE6', '#0F3B49', '#FECB28', '#f2d36b', '#00c9a1'], borderRadius: 6 }] },
    options: { indexAxis: 'y', maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => fmt(c.raw) + '%' } } }, scales: { x: { beginAtZero: true, ticks: { callback: fmt } }, y: { ticks: { callback(v) { return wrapLbl(this.getLabelForValue(v)); } } } } } });
  mk('ch-fx', { type: 'bar', data: { labels: DATA.fx2025.map(r => T(r.k)), datasets: [{ data: DATA.fx2025.map(r => r.v), backgroundColor: ['#00c9a1', '#0F3B49', '#469DE6', '#9fb3ba'], borderRadius: 6 }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => 'US$ ' + c.raw.toLocaleString(lang === 'en' ? 'en-US' : 'es-CO') + ' M' } } }, scales: { y: { beginAtZero: true } } } });
  mk('ch-breb', { type: 'line', data: { labels: DATA.breb.labels, datasets: [{ label: U('tx'), data: DATA.breb.tx, borderColor: '#0F3B49', backgroundColor: 'rgba(0,255,204,.25)', fill: true, tension: .35, pointRadius: 5, pointBackgroundColor: '#00c9a1' }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } });
  mk('ch-ai', { type: 'bar', data: { labels: [...DATA.ai.labels.map(T), U('strategy')], datasets: [
    { label: '2025', data: [...DATA.ai.y2025, null], backgroundColor: '#BCF8FF', borderRadius: 6 },
    { label: '2026', data: [...DATA.ai.y2026, DATA.ai.strategy], backgroundColor: ['#469DE6', '#469DE6', '#FECB28'], borderRadius: 6 }] },
    options: { maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 50 } }, plugins: { tooltip: { callbacks: { label: c => c.dataset.label + ': ' + c.raw + '%' } } } } });
  mk('ch-fmcg', { type: 'bar', data: { labels: [U('spend'), U('vol')], datasets: [{ data: [DATA.fmcg.spend, DATA.fmcg.vol], backgroundColor: ['#0F3B49', '#FECB28'], borderRadius: 8, barThickness: 70 }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => '+' + fmt(c.raw) + '%' } } }, scales: { y: { beginAtZero: true, ticks: { callback: fmt } } } } });
  const dk = { color: '#cfe7ec' }, grid = { color: 'rgba(255,255,255,.08)' };
  mk('ch-brent', { type: 'bar', data: { labels: DATA.brent.map(b => T(b.k)), datasets: [{ data: DATA.brent.map(b => b.v), backgroundColor: DATA.brent.map(b => b.y === 2026 ? '#FECB28' : b.v >= 75 ? '#f2d36b' : b.v >= 64 ? '#469DE6' : '#00FFCC'), borderRadius: 6 }] },
    options: { indexAxis: 'y', maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => 'US$ ' + c.raw } } }, scales: { x: { beginAtZero: true, ticks: dk, grid }, y: { ticks: dk, grid } } } });
  mk('ch-scen', { type: 'doughnut', data: { labels: SCENARIOS.map(s => T(s.name)), datasets: [{ data: SCENARIOS.map(s => s.p), backgroundColor: SCENARIOS.map(s => s.color), borderColor: '#0F3B49', borderWidth: 3 }] },
    options: { maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { color: '#e6f3f6' } } }, onClick: (e, el) => { if (el[0]) renderScen(SCENARIOS[el[0].index].id); } } });
  const rc = ['#0F3B49', '#469DE6', '#00c9a1', '#FECB28', '#1D6CB0', '#9fb3ba'];
  mk('ch-opp', { type: 'bubble', data: { datasets: ROUTES.map((r, i) => ({ label: `${r.n}. ${T(r.name)}`, data: [{ x: r.ease, y: r.attr, r: r.size * 7 }], backgroundColor: rc[i] + 'cc', borderColor: rc[i] })) },
    options: { maintainAspectRatio: false, scales: { x: { min: 2.4, max: 5, title: { display: true, text: U('ease') } }, y: { min: 3.4, max: 5, title: { display: true, text: U('attr') } } },
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } }, tooltip: { callbacks: { label: c => c.dataset.label } } },
      onClick: (e, el) => { if (el[0]) renderRoutes(ROUTES[el[0].datasetIndex].id); } } });
  mk('ch-porter', { type: 'radar', data: { labels: DATA.porter.axes.map(T), datasets: [
    { label: '2025', data: DATA.porter.y2025, borderColor: '#469DE6', backgroundColor: 'rgba(70,157,230,.15)', pointBackgroundColor: '#469DE6' },
    { label: '2027', data: DATA.porter.y2027, borderColor: '#0F3B49', backgroundColor: 'rgba(254,203,40,.3)', pointBackgroundColor: '#FECB28' }] },
    options: { maintainAspectRatio: false, scales: { r: { min: 0, max: 5, ticks: { stepSize: 1, backdropColor: 'transparent' }, pointLabels: { font: { size: 12, weight: '600' } } } } } });
}

/* ---------- Interacciones ---------- */
function animateBars() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$('.bar i', e.target).forEach(i => i.style.width = i.dataset.w + '%'); } }), { threshold: .2 });
  $$('.trend').forEach(t => io.observe(t));
}
function goto(id) {
  const el = document.getElementById(id); if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}
window.addEventListener('di:goto', e => goto(e.detail));

document.addEventListener('click', e => {
  const tab = e.target.closest('.tabs button');
  if (tab) { const card = tab.closest('.trend'); $$('.tabs button', card).forEach(b => b.classList.toggle('on', b === tab)); $$('.panel', card).forEach(p => p.classList.toggle('on', p.dataset.p === tab.dataset.p)); $$('.bar i', card).forEach(i => i.style.width = i.dataset.w + '%'); return; }
  const g = e.target.closest('[data-goto]'); if (g) { e.preventDefault(); goto(g.dataset.goto); closeMenu(); return; }
  const c = e.target.closest('.cite'); if (c) { const li = document.getElementById('src-' + c.dataset.src); if (li) { li.classList.remove('flash'); void li.offsetWidth; li.classList.add('flash'); } return; }
  const h = e.target.closest('[data-href]'); if (h) { document.querySelector(h.dataset.href)?.scrollIntoView({ behavior: 'smooth' }); return; }
  const gl = e.target.closest('[data-globe]'); if (gl) { selectGeo(gl.dataset.globe); $('#geo').scrollIntoView({ behavior: 'smooth' }); return; }
  const row = e.target.closest('#heat tr[data-t]'); if (row) { selectGeo(row.dataset.t); return; }
  const lb = e.target.closest('.lang button'); if (lb) { setLang(lb.dataset.lang); return; }
  const ct = e.target.closest('#compass-tabs button'); if (ct) { $$('#compass-tabs button').forEach(b => b.classList.toggle('on', b === ct)); renderCompass(ct.dataset.k); return; }
  const rg = e.target.closest('#rings .rg'); if (rg) { $$('#rings .rg').forEach(b => b.classList.toggle('on', b === rg)); renderControl(rg.dataset.k); return; }
  const sc = e.target.closest('#scen-tabs button'); if (sc) { renderScen(sc.dataset.s); return; }
  const ro = e.target.closest('.route'); if (ro && !e.target.closest('a')) { renderRoutes(ro.dataset.r, $$('.route.hl').map(x => x.dataset.r)); return; }
  const dq = e.target.closest('.dq .opts button'); if (dq) { diagAns[dq.parentElement.dataset.r] = dq.dataset.v; localStorage.setItem('di27-diag', JSON.stringify(diagAns)); renderDiag(); return; }
  const gs = e.target.closest('#growth-seg button'); if (gs) { growthSrc = gs.dataset.src; $$('#growth-seg button').forEach(b => b.classList.toggle('on', b === gs)); renderCharts(); return; }
});
document.addEventListener('change', e => {
  const cb = e.target.closest('#plan input'); if (cb) { planDone[cb.dataset.k] = cb.checked; localStorage.setItem('di27-plan', JSON.stringify(planDone)); renderPlan(); }
});
const hoverLegend = (e) => { const b = e.target.closest('[data-hover]'); window.dispatchEvent(new CustomEvent('di:hover', { detail: b ? b.dataset.hover : null })); };
document.addEventListener('mouseover', hoverLegend);

function selectGeo(id) {
  window.__geoSel = id; renderHeat(id);
  window.dispatchEvent(new CustomEvent('di:geo', { detail: id }));
}

/* Menú móvil */
const sb = $('#sidebar'), scrim = $('#scrim');
function closeMenu() { sb.classList.remove('open'); scrim.classList.remove('on'); }
$('#menu-btn').addEventListener('click', () => { sb.classList.toggle('open'); scrim.classList.toggle('on'); });
scrim.addEventListener('click', closeMenu);
$$('#nav a').forEach(a => a.addEventListener('click', closeMenu));

/* Navegación activa y progreso */
const navLinks = $$('#nav a');
function onScroll() {
  const h = document.documentElement; $('#pfill').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  let cur = null;
  navLinks.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s && s.getBoundingClientRect().top < 140) cur = a; });
  navLinks.forEach(a => a.classList.toggle('active', a === cur));
}
addEventListener('scroll', onScroll, { passive: true });

/* ---------- Idioma ---------- */
function renderAll() {
  applyStatic(); renderKpis(); renderCompass(); renderControl(); renderFunnel(); renderLegend(); renderForces();
  renderHeat(); renderColFacts(); renderScen(); renderRoutes(); renderDiag(); renderDcases(); renderPlan(); renderTimeline(); renderSources(); renderCharts();
  window.dispatchEvent(new CustomEvent('di:lang', { detail: lang }));
}
function setLang(l) { lang = l; localStorage.setItem('di27-lang', l); window.__lang = l; renderAll(); }
window.__lang = lang;
renderAll();
if (!window.Chart) addEventListener('load', renderCharts);
onScroll();
