/* Edición PDF · Tendencias 2027 · Distilled Innovation
   Uso: print.html?lang=es|en → Imprimir / Guardar como PDF (A4). */
import { REGIONS, FORCES, TRENDS, DATA, SCENARIOS, ROUTES, SIGNALS, SOURCES, KPIS, NAV, DCASES, DIAG, PLAN, SCEN_DO, COL_FACTS } from './content.js';
import { STEPS, MASTER } from './prompts.js';

const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
window.__lang = lang;
document.documentElement.lang = lang;
const en = lang === 'en';
const T = (o) => (o && typeof o === 'object' && 'es' in o) ? o[lang] : o;
const num = (s) => en ? String(s).replace(/(\d)\.(\d)/g, '$1§$2').replace(/(\d),(\d)/g, '$1.$2').replace(/§/g, ',') : s;
const dec = (v) => en ? v.toFixed(1) : v.toFixed(1).replace('.', ',');
const E = (es, enT) => en ? enT : es;
const FC = Object.fromEntries(FORCES.map(f => [f.id, f.color]));
const ink = (c) => c === '#BCF8FF' ? '#6fcfdc' : c === '#00FFCC' ? '#00b894' : c;
const SRC = Object.keys(SOURCES), SN = Object.fromEntries(SRC.map((k, i) => [k, i + 1]));
const cite = (id) => id && SN[id] ? `<span class="cite">${SN[id]}</span>` : '';
const cites = (ids) => [...new Set(ids)].filter(Boolean).map(cite).join('');
const byId = Object.fromEntries(TRENDS.map(t => [t.id, t]));
const rById = Object.fromEntries(ROUTES.map(r => [r.id, r]));
const chip = (id) => byId[id] ? `<span class="chip" style="--c:${ink(FC[byId[id].force])}">${byId[id].code} ${T(byId[id].title)}</span>` : '';

document.title = E('Distilled Innovation · Tendencias 2027 · Las 4 fuerzas', 'Distilled Innovation · Trends 2027 · The 4 forces');
const st = document.createElement('style');
st.textContent = `@page{@bottom-left{content:"${E('Tendencias 2027 · Las 4 fuerzas · Distilled Innovation · distilledinnovation.co', 'Trends 2027 · The 4 forces · Distilled Innovation · distilledinnovation.co')}"}}`;
document.head.appendChild(st);

const WAVE = `<svg class="wave" viewBox="0 0 1440 160" preserveAspectRatio="none"><path d="M0 80 C360 10 720 150 1440 50 V160 H0Z" fill="#BCF8FF" opacity=".4"/><path d="M0 110 C400 50 900 160 1440 95 V160 H0Z" fill="#BCF8FF"/></svg>`;
const head = (n, eyebrow, title, lead = '') => `<div class="sec-head"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${lead ? `<p class="lead" style="margin:0">${lead}</p>` : ''}</div>${n ? `<div class="n">${n}</div>` : ''}</div>`;
function meter(v, l, c) { const r = 22, C = 2 * Math.PI * r; return `<div class="meter"><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="${r}" fill="none" stroke="#eef3f5" stroke-width="6"/><circle cx="28" cy="28" r="${r}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C * v / 5} ${C}" transform="rotate(-90 28 28)"/><text x="28" y="33" text-anchor="middle" font-size="14" font-weight="800" fill="#0F3B49" font-family="Montserrat">${dec(v)}</text></svg><small>${l}</small></div>`; }

/* ---------- Portada ---------- */
const orbit = `<svg class="orbit" viewBox="0 0 300 300">${FORCES.map((f, i) => { const r = 40 + i * 30, a = [0.6, 2.4, 4.1, 5.5][i]; return `<circle cx="150" cy="150" r="${r}" fill="none" stroke="${f.color}" stroke-opacity=".5" stroke-width="1"/><circle cx="${150 + Math.cos(a) * r}" cy="${150 + Math.sin(a) * r}" r="${9 - i}" fill="${f.color}"/>`; }).join('')}<circle cx="150" cy="150" r="18" fill="#00FFCC"/><circle cx="150" cy="150" r="30" fill="#00FFCC" opacity=".15"/></svg>`;
const cover = `<section class="full cover"><i class="circ" style="width:150mm;height:150mm;top:-50mm;right:-40mm"></i><i class="circ" style="width:90mm;height:90mm;bottom:40mm;left:-30mm;background:rgba(0,255,204,.07)"></i>
  <img class="logo" src="assets/brand/logo-white.png" alt="Distilled Innovation">${orbit}
  <div class="in"><span class="tag">${E('Reporte de tendencias · Análisis 2026 → Proyección 2027', 'Trend report · 2026 analysis → 2027 outlook')}</span>
  <h1><span class="u">${E('Las 4 fuerzas', 'The 4 forces')}</span><br>${E('que definen', 'shaping')} <span class="m">2027</span></h1>
  <p class="sub">${E('De lo global a América Latina y Colombia: tendencias, escenarios y rutas de crecimiento para empresarios, líderes y PyMEs.', 'From the global picture to Latin America and Colombia: trends, scenarios and growth routes for business owners, leaders and SMEs.')}</p></div>
  <div class="meta"><div><b>4</b>${E('macrofuerzas', 'macro forces')}</div><div><b>${TRENDS.length}</b>${E('tendencias', 'trends')}</div><div><b>3</b>${E('escenarios', 'scenarios')}</div><div><b>6</b>${E('rutas', 'routes')}</div><div><b>${SRC.length}</b>${E('fuentes', 'sources')}</div></div>
  ${WAVE}<div class="url">distilledinnovation.co</div><div class="date">${E('Datos al 28 de diciembre de 2026', 'Data as of 28 December 2026')}</div></section>`;

/* ---------- Índice y método ---------- */
const tocItems = [
  [E('Para empezar', 'Getting started'), [['p-sum', E('Resumen ejecutivo', 'Executive summary')], ['p-cmp', E('Brújula VUCA · BANI', 'VUCA · BANI compass')], ['p-met', E('Cómo leer este reporte', 'How to read this report')]]],
  [E('Las 4 fuerzas', 'The 4 forces'), FORCES.map(f => [`p-f${f.id}`, `${f.id} · ${T(f.name)}`])],
  [E('Del mundo a Colombia', 'From the world to Colombia'), [['p-geo', E('Dónde es más fuerte cada tendencia', 'Where each trend is strongest')], ['p-col', E('Zoom Colombia', 'Colombia zoom')], ['p-scen', E('Escenarios 2027', '2027 scenarios')]]],
  [E('Actuar', 'Act'), [['p-rt', E('Seis rutas de crecimiento', 'Six growth routes')], ['p-di', E('Casos Distilled 2026', 'Distilled cases 2026')], ['p-pr', E('Tu estrategia con IA: sistema de prompts', 'Your strategy with AI: prompt system')], ['p-plan', E('Plan 30 · 60 · 90 y fuerzas de tu industria', '30 · 60 · 90 plan and your industry forces')], ['p-sig', E('Calendario de señales 2027', '2027 signal calendar')], ['p-src', E('Fuentes y método', 'Sources & method')]]]
];
const intro = `<section id="p-toc">${head('', E('Contenido', 'Contents'), E('Un mapa de navegación para 2027', 'A navigation map for 2027'), E('Este reporte va de lo más macro a lo más micro: cuatro fuerzas, sus tendencias, cómo aterrizan en América Latina y Colombia, y qué hacer con ellas en tu empresa.', 'This report moves from the most macro to the most micro: four forces, their trends, how they land in Latin America and Colombia, and what to do about them in your company.'))}
  <div class="toc">${tocItems.map(([g, its]) => `<div class="grp">${g}</div>${its.map(([id, t]) => `<a href="#${id}" data-href="#${id}"><span>${t}</span></a>`).join('')}`).join('')}</div>
  <div id="p-met" style="margin-top:6mm"><h3>${E('Cómo leer este reporte', 'How to read this report')}</h3>
  <div class="funnel">${[[E('Mundo', 'World'), E('Tendencias globales y fuerzas macro y geopolíticas', 'Global trends and macro/geopolitical forces'), '100%', '#0F3B49'], [E('América Latina', 'Latin America'), E('Cómo aterrizan en los mercados de la región', 'How they land in the region\'s markets'), '84%', '#1D6CB0'], ['Colombia', E('Economía, política y consumidor', 'Economy, policy and consumers'), '68%', '#469DE6'], [E('Tu negocio', 'Your business'), E('Fuerzas industriales, rutas y plan PyME', 'Industry forces, routes and SME plan'), '52%', '#00a383']].map(l => `<div style="width:${l[2]};background:${l[3]}"><b>${l[0]}</b><span>${l[1]}</span></div>`).join('')}</div>
  <h4>${E('Anatomía de cada tendencia', 'Anatomy of each trend')}</h4>
  <div class="anat">${[[E('Concepto', 'Concept'), E('Qué es y cómo se ve en cada nivel', 'What it is at each level')], [E('Impacto', 'Impact'), E('Cómo te afecta, positiva y negativamente', 'How it affects you, positively and negatively')], [E('Cómo navegarla', 'How to navigate it'), E('Aprovechar o mitigar', 'Seize or mitigate')], [E('Ejemplos reales', 'Real examples'), E('Casos concretos, priorizando LatAm y Colombia', 'Concrete cases, LatAm and Colombia first')], [E('Dónde es más fuerte', 'Where it is strongest'), E('Intensidad geográfica de 1 a 5', 'Geographic intensity 1 to 5')]].map((a, i) => `<div><span>${i + 1}</span><b>${a[0]}</b><small>${a[1]}</small></div>`).join('')}</div>
  <p class="small muted" style="margin-top:4mm">${E('Los puntajes de impacto, urgencia, madurez e intensidad geográfica (1 a 5) son el <b>Índice Distilled</b>: juicio experto construido a partir de las fuentes citadas, no una medición estadística. Los números pequeños en azul remiten a la lista de fuentes al final.', 'Impact, urgency, maturity and geographic intensity scores (1 to 5) are the <b>Distilled Index</b>: expert judgment built from the cited sources, not a statistical measurement. The small blue numbers refer to the source list at the end.')}</p></div></section>`;

/* ---------- Resumen ---------- */
const summary = `<section id="p-sum" class="brk">${head('', E('Resumen ejecutivo', 'Executive summary'), E('Cómo termina el mundo en 2027', 'How the world ends 2027'), E('La certeza se volvió el recurso más escaso. Los mercados crecen poco, el dinero es caro y la energía es un arma geopolítica. Ganarán las organizaciones que <b>demuestren lo que prometen</b>, sean <b>legibles para las máquinas</b> y <b>blinden su margen con agilidad</b>.', 'Certainty has become the scarcest resource. Markets grow little, money is expensive and energy is a geopolitical weapon. The winners will be organisations that <b>prove what they promise</b>, become <b>machine-readable</b> and <b>shield their margins with agility</b>.'))}
  <div class="kpis">${KPIS.map(k => `<div class="kpi"><b>${num(k.v)}</b><span>${T(k.k)}</span><small>${k.by}${cite(k.s)}</small></div>`).join('')}</div>
  <div class="thesis">${E('«2027 no premiará al más grande ni al más barato, sino al más confiable y al más ágil.»', '"2027 will not reward the biggest or the cheapest, but the most reliable and the most agile."')}</div>
  <div class="grid g2">${FORCES.map(f => `<div class="fc" style="--c:${ink(f.color)}"><div class="k">${E('FUERZA', 'FORCE')} ${f.id}</div><h4>${T(f.name)}</h4><p>${T(f.sub)}</p><div class="th">${T(f.thesis)}</div></div>`).join('')}</div></section>`;

/* ---------- Brújula ---------- */
const cmpTable = (k) => `<table class="cmp">${NAV[k].map(x => `<tr><td><span class="L">${x.k}</span><b>${T(x.w)}</b><br><small style="color:#BCF8FF">${E('Antídoto', 'Antidote')}: ${T(x.a)}</small></td><td><span class="lbl">${E('Cómo se ve en 2027', 'What it looks like in 2027')}</span>${T(x.now)}</td><td><span class="anti">${T(x.a)}</span><br>${T(x.do)}<div class="chips">${x.t.map(chip).join('')}</div></td></tr>`).join('')}</table>`;
const compass = `<section id="p-cmp" class="brk">${head('', E('Mapa de navegación', 'Navigation map'), E('Una brújula para un mundo VUCA y BANI', 'A compass for a VUCA and BANI world'), E('La ansiedad crece cuando todo parece fuera de control. No lo está: para cada rasgo del entorno hay un antídoto práctico. <b>VUCA</b> describe el cambio; <b>BANI</b> describe cómo se siente.', 'Anxiety grows when everything seems out of control. It is not: every trait of the environment has a practical antidote. <b>VUCA</b> describes change; <b>BANI</b> describes how it feels.'))}
  <h3>VUCA → VUCA Prime ${cite('s47')}</h3>${cmpTable('vuca')}
  <h3 style="margin-top:4mm">BANI → ${E('respuestas humanas', 'human responses')} ${cites(['s45', 's46'])}</h3>${cmpTable('bani')}
  <div class="ctrl avoid" style="margin-top:5mm"><div class="rings"><div class="a">${E('No controlas', 'Outside your control')}</div><div class="b">${E('Influyes', 'You influence')}</div><div class="c">${E('Controlas', 'You control')}</div></div>
  <div class="grid" style="gap:2.5mm">${[['yes', '#0F3B49', E('Controlas: pon aquí tu energía', 'You control: put your energy here')], ['inf', '#469DE6', E('Influyes: alianzas y conversación', 'You influence: partnerships and conversation')], ['no', '#9fb3ba', E('No controlas: vigila y prepara respuestas', 'Outside your control: monitor and prepare')]].map(([k, c, t]) => `<div class="box w" style="border-left:4px solid ${c};padding:2.5mm 4mm"><h4>${t}</h4><div class="small">${NAV.control[k].map(T).join(' · ')}</div></div>`).join('')}</div></div>
  <div class="box c avoid" style="margin-top:5mm"><h4>${E('Tres preguntas para bajar la ansiedad', 'Three questions to lower anxiety')}</h4><div class="grid g3" style="gap:4mm;font-size:8.6pt">${(en ? [['What part of this do I control?', 'Move the worry to the inner circle: price, cash, catalogue, team, customer promise.'], ['Which signal would warn me?', 'Pick one date or indicator from the 2027 calendar and decide today what you would do.'], ['What is my next small step?', 'One action this week, not a perfect plan. Agility beats prediction.']] : [['¿Qué parte de esto controlo?', 'Lleva la preocupación al círculo interior: precio, caja, catálogo, equipo, promesa al cliente.'], ['¿Qué señal me avisaría?', 'Elige una fecha o indicador del calendario 2027 y decide hoy qué harías.'], ['¿Cuál es mi siguiente paso pequeño?', 'Una acción esta semana, no un plan perfecto. La agilidad le gana a la predicción.']]).map(([q, a], i) => `<div><b style="font-size:16pt;color:#469DE6;display:block;line-height:1">${i + 1}</b><b>${q}</b><br>${a}</div>`).join('')}</div></div></section>`;

/* ---------- Fuerzas y tendencias ---------- */
function trendPage(t) {
  const c = ink(FC[t.force]), all = [...t.src, ...t.ex.map(e => e.s)];
  return `<article class="trend" style="--c:${c}">
  <div class="t-top"><div><div class="t-code">${E('TENDENCIA', 'TREND')} ${t.code} · ${E('FUERZA', 'FORCE')} ${t.force}</div><h2>${T(t.title)}</h2><div class="t-tag">${T(t.tag)}</div></div>
  <div class="meters">${meter(t.sc.imp, E('Impacto', 'Impact'), '#0F3B49')}${meter(t.sc.urg, E('Urgencia', 'Urgency'), '#FECB28')}${meter(t.sc.mad, E('Madurez', 'Maturity'), '#469DE6')}</div></div>
  <span class="lbl">1 · ${E('Concepto', 'Concept')}</span><p class="def">${T(t.def)}${cites(t.src.slice(0, 2))}</p>
  <div class="lens"><div><span class="lbl" style="color:#0F3B49">${E('Mundo', 'World')}</span>${T(t.lens.g)}</div><div><span class="lbl">${E('América Latina', 'Latin America')}</span>${T(t.lens.la)}</div><div class="co"><span class="lbl">Colombia</span>${T(t.lens.co)}</div></div>
  <span class="lbl">2 · ${E('Impacto', 'Impact')}</span>
  <div class="pn"><div class="p"><span class="lbl">▲ ${E('Cómo te favorece', 'How it helps you')}</span><ul>${t.pos.map(x => `<li>${T(x)}</li>`).join('')}</ul></div><div class="n"><span class="lbl">▼ ${E('Cómo te amenaza', 'How it threatens you')}</span><ul>${t.neg.map(x => `<li>${T(x)}</li>`).join('')}</ul></div></div>
  <div class="actrow avoid"><div><span class="lbl">3 · ${E('Cómo navegarla', 'How to navigate it')}</span><ol class="acts">${t.act.map(x => `<li>${T(x)}</li>`).join('')}</ol></div><div class="pyme"><span class="lbl">${E('Para PyMEs', 'For SMEs')}</span>${T(t.pyme)}</div></div>
  <span class="lbl">4 · ${E('Ejemplos reales', 'Real examples')}</span>
  <div class="exs">${t.ex.map(e => `<div class="ex${e.di ? ' di' : ''}"><b>${e.n}</b><span class="pl">${e.di ? E('Caso Distilled', 'Distilled case') : e.p}</span><div>${T(e.t)}${cite(e.s)}</div></div>`).join('')}</div>
  <div class="georow"><div><span class="lbl">5 · ${E('Dónde es más fuerte', 'Where it is strongest')}</span>${REGIONS.map(r => `<div class="gb"><span>${T(r.name)}</span><i><s style="width:${t.geo[r.id] * 20}%"></s></i><b>${t.geo[r.id]}</b></div>`).join('')}</div><div class="box small">${T(t.geoNote)}</div></div>
  <div class="t-src">${E('Fuentes de esta tendencia', 'Sources for this trend')}: ${[...new Set(all)].map(s => SN[s]).join(' · ')}</div></article>`;
}
const forces = FORCES.map(f => {
  const ts = TRENDS.filter(t => t.force === f.id);
  return `<div class="fopen"><section id="p-f${f.id}" class="fdiv" style="--c:${f.color}"><i class="circ" style="width:110mm;height:110mm;top:-40mm;right:-30mm"></i><div class="num">0${f.id}</div>
    <h2>${T(f.name)}</h2><div class="sub">${T(f.sub)}</div><p>${T(f.intro)}</p><div class="oval">${T(f.thesis)}</div>
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 70 C360 20 720 120 1440 50 V120 H0Z" fill="#BCF8FF" opacity=".35"/></svg></section>
    <h3>${E('Las tendencias de esta fuerza', 'The trends in this force')}</h3>
    <div class="trow">${ts.map(t => `<div class="tr" style="--c:${ink(f.color)}"><div><span class="t-code">${t.code}</span><b>${T(t.title)}</b><span class="tg">${T(t.tag)}</span><p><span class="lbl" style="display:inline;color:#8a6a00">Colombia · </span>${T(t.lens.co)}</p></div>
      <div class="sc">${[['imp', E('Impacto', 'Impact'), '#0F3B49'], ['urg', E('Urgencia', 'Urgency'), '#FECB28'], ['mad', E('Madurez', 'Maturity'), '#469DE6']].map(([k, l, c]) => `<div><small>${l}</small><i><s style="width:${t.sc[k] * 20}%;background:${c}"></s></i><b>${dec(t.sc[k])}</b></div>`).join('')}<div><small>Colombia</small><i><s style="width:${t.geo.co * 20}%;background:#00b894"></s></i><b>${t.geo.co}</b></div></div></div>`).join('')}</div></div>
    ${ts.map(trendPage).join('')}`;
}).join('');

/* ---------- Geo ---------- */
const hc = (v) => ['#eef6f8', '#cfe9ef', '#9fd2e0', '#469DE6', '#1D6CB0', '#0F3B49'][v];
const geo = `<section id="p-geo" class="brk">${head('', E('Mapa de intensidad', 'Intensity map'), E('Dónde es más fuerte cada tendencia', 'Where each trend is strongest'), E('1 = señal débil · 5 = tendencia dominante. Índice Distilled. En la versión web, el globo 3D interactivo muestra cada tendencia por región.', '1 = weak signal · 5 = dominant trend. Distilled Index. In the web version, the interactive 3D globe shows each trend by region.'))}
  <table class="heat"><thead><tr><th></th>${REGIONS.map(r => `<th>${T(r.name)}</th>`).join('')}</tr></thead><tbody>${TRENDS.map(t => `<tr><td class="n">${t.code} ${T(t.title)}</td>${REGIONS.map(r => `<td style="background:${hc(t.geo[r.id])};color:${t.geo[r.id] >= 3 ? '#fff' : '#0F3B49'}">${t.geo[r.id]}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`;

/* ---------- Colombia ---------- */
const chBox = (id, title, src, tall) => `<div class="ch"><h4>${title}</h4><div class="cv${tall ? ' tall' : ''}"><canvas id="${id}"></canvas></div><span class="src">${src}</span></div>`;
const col = `<section id="p-col" class="brk">${head('', E('Zoom Colombia', 'Colombia zoom'), E('Colombia entra a 2027 a media marcha', 'Colombia enters 2027 at half speed'), E('Crecimiento cercano al 2%, inflación que cede lento, tasas en 12,5%, ajuste fiscal profundo y El Niño en su punto crítico. A la vez: remesas récord, pagos inmediatos masivos y una economía de experiencias que crece.', 'Growth near 2%, slowly easing inflation, rates at 12.5%, a deep fiscal adjustment and El Niño at its critical point. At the same time: record remittances, mass instant payments and a growing experience economy.'))}
  <div class="facts">${COL_FACTS.map(f => `<div><b>${num(f.v)}</b>${T(f.k)}${cite(f.s)}</div>`).join('')}</div>
  <div class="grid g2">
  ${chBox('c-growth', E('Crecimiento del PIB 2026 → 2027 (%)', 'GDP growth 2026 → 2027 (%)'), `${E('FMI oct. 2026 y CEPAL dic. 2026', 'IMF Oct 2026 and ECLAC Dec 2026')} ${cites(['s1', 's2', 's3', 's55'])}`)}
  ${chBox('c-rates', E('Dinero caro: tasas e inflación (%)', 'Expensive money: rates and inflation (%)'), `Fed, BanRep, DANE ${cites(['s7', 's8', 's52'])}`)}
  ${chBox('c-fx', E('Ingresos de divisas de Colombia en 2025 (US$ millones)', 'Colombia\'s FX inflows in 2025 (US$ million)'), `BanRep ${cite('s33')}`)}
  ${chBox('c-breb', E('Bre-B: transacciones acumuladas (millones)', 'Bre-B: cumulative transactions (million)'), `BanRep ${cite('s30')}`)}
  ${chBox('c-ai', E('Adopción de IA en Colombia (% de empresas)', 'AI adoption in Colombia (% of companies)'), `${E('Encuesta de adopción de IA', 'AI adoption survey')} ${cite('s34')}`)}
  ${chBox('c-fmcg', E('Consumo masivo LatAm 2026: gasto vs. volumen (%)', 'LatAm FMCG 2026: spending vs volume (%)'), `Kantar ${cite('s25')}`)}
  </div></section>`;

/* ---------- Escenarios ---------- */
const scen = `<section id="p-scen" class="brk">${head('', E('Escenarios 2027', '2027 scenarios'), E('Tres futuros posibles para Colombia', 'Three possible futures for Colombia'), E('Planear con un solo pronóstico es el error más costoso de 2027. Las probabilidades son juicio Distilled.', 'Planning on a single forecast is the costliest mistake of 2027. Probabilities are Distilled judgment.'))}
  <div class="grid g3">${SCENARIOS.map(s => `<div class="scen" style="--c:${s.color}"><div class="p">${s.p}%</div><h3>${T(s.name)}</h3><p>${T(s.d)}</p>
  <div class="kp"><div><b>${num(s.kpi.brent)}</b><small>Brent (US$)</small></div><div><b>${num(s.kpi.gdp)}</b><small>${E('PIB Colombia', 'Colombia GDP')}</small></div><div><b>${num(s.kpi.inf)}</b><small>${E('Inflación', 'Inflation')}</small></div><div><b>${num(s.kpi.fx)}</b><small>${E('Dólar (COP)', 'Dollar (COP)')}</small></div></div>
  <div class="do">→ ${T(SCEN_DO[s.id])}</div></div>`).join('')}</div>
  <div class="grid g2" style="margin-top:5mm">${chBox('c-brent', E('Brent: el rango de pronósticos (US$/barril)', 'Brent: the forecast range (US$/barrel)'), `${E('Banco Mundial, EIA, Vanda, Fitch', 'World Bank, EIA, Vanda, Fitch')} ${cites(['s4', 's67', 's5', 's68'])}`)}
  ${chBox('c-scen', E('Probabilidad de cada escenario (%)', 'Probability of each scenario (%)'), E('Juicio Distilled', 'Distilled judgment'))}</div></section>`;

/* ---------- Rutas ---------- */
const routes = `<section id="p-rt" class="brk">${head('', E('Recomendaciones 2027', '2027 recommendations'), E('Seis rutas de crecimiento', 'Six growth routes'), E('Cada ruta nace de varias tendencias. El mapa cruza qué tan atractiva es la oportunidad con qué tan fácil es empezar para una PyME; el tamaño es la urgencia.', 'Each route comes from several trends. The map crosses how attractive the opportunity is with how easy it is for an SME to start; size is urgency.'))}
  ${chBox('c-opp', E('Mapa de oportunidades', 'Opportunity map'), E('Índice Distilled', 'Distilled Index'), true)}
  <div class="grid g2" style="margin-top:5mm;gap:3mm">${ROUTES.map(r => `<div class="route"><div class="n">${r.n}</div><div><h4>${T(r.name)}</h4>${T(r.what)}<div class="chips">${r.trends.map(chip).join('')}</div><div class="first"><span class="lbl">${E('Primer paso', 'First step')}</span>${T(r.first)}</div></div></div>`).join('')}</div>
  <div class="diag avoid"><h3>${E('Diagnóstico de 2 minutos: ¿por qué ruta empiezo?', '2-minute diagnostic: which route do I start with?')}</h3>
  <p class="small">${E('Marca una opción por pregunta. Cada «No» o «A medias» señala una ruta prioritaria: empieza por las que sumen más «No».', 'Tick one option per question. Each "No" or "Partly" points to a priority route: start with those with the most "No".')}</p>
  <table class="dg"><thead><tr><th></th><th>${E('Sí', 'Yes')}</th><th>${E('A medias', 'Partly')}</th><th>No</th><th>${E('Ruta', 'Route')}</th></tr></thead><tbody>${DIAG.map((d, i) => `<tr><td>${i + 1}. ${T(d.q)}</td><td><i></i></td><td><i></i></td><td><i></i></td><td><b>${rById[d.r].n}</b> ${T(rById[d.r].name)}</td></tr>`).join('')}</tbody></table></div></section>`;

/* ---------- Casos Distilled ---------- */
const cases = `<section id="p-di" class="brk">${head('', E('Casos Distilled 2026', 'Distilled cases 2026'), E('Así preparamos a las empresas para lo que viene', 'How we prepare companies for what is coming'), E('Las tendencias solo crean valor cuando se convierten en capacidades. Programas que Distilled Innovation diseñó y ejecutó en 2026, conectados con las tendencias y rutas de este reporte.', 'Trends only create value when they become capabilities. Programmes Distilled Innovation designed and delivered in 2026, linked to this report\'s trends and routes.'))}
  ${DCASES.map(d => `<div class="case"><div class="h"><small>${E('Caso Distilled', 'Distilled case')} · 2026</small><h3>${T(d.name)}${cite(d.s)}${d.s2 ? cite(d.s2) : ''}</h3></div>
  <div class="b"><div><span class="lbl">${E('El reto', 'The challenge')}</span>${T(d.ch)}</div><div><span class="lbl">${E('Lo que hicimos', 'What we did')}</span>${T(d.did)}</div><div><span class="lbl">${E('Lo que dejó', 'What it left')}</span>${T(d.res)}</div></div>
  <div class="lesson">${T(d.lesson)}</div><div class="chips">${d.trends.map(chip).join('')}${d.routes.map(r => `<span class="chip" style="--c:#FECB28">${E('Ruta', 'Route')} ${rById[r].n}</span>`).join('')}</div></div>`).join('')}
  <div class="box t avoid" style="padding:6mm"><h3>${E('Lo que tienen en común: del ruido a la ruta', 'What they share: from noise to route')}</h3>
  <div class="grid g3" style="gap:5mm;font-size:8.8pt">${(en ? [['Diagnose', 'Each company first knows where it stands: maturity, capabilities and the trend that affects it most.'], ['Choose a route', 'Different starting points, different routes: explore, sophisticate or innovate, with few clear priorities.'], ['Act in 90 days', 'Concrete tools and a 90-day plan with owners and indicators. Small, measurable, repeatable.']] : [['Diagnosticar', 'Cada empresa sabe primero en qué punto está: madurez, capacidades y la tendencia que más la toca.'], ['Escoger una ruta', 'Puntos de partida distintos, rutas distintas: explorar, sofisticar o innovar, con pocas prioridades claras.'], ['Actuar en 90 días', 'Herramientas concretas y un plan de 90 días con responsables e indicadores. Pequeño, medible, repetible.']]).map(([h, t], i) => `<div><b style="font-size:20pt;color:#00FFCC;display:block;line-height:1">0${i + 1}</b><b style="color:#fff">${h}</b><br><span style="color:#d4eaef">${t}</span></div>`).join('')}</div>
  <p style="margin:5mm 0 0;color:#BCF8FF">${E('¿Quieres llevar este proceso a tu empresa, gremio o cámara? <b style="color:#FECB28">distilledinnovation.co</b>', 'Want to bring this process to your company, association or chamber? <b style="color:#FECB28">distilledinnovation.co</b>')}</p></div></section>`;

/* ---------- Prompts ---------- */
const prompts = `<section id="p-pr" class="brk">${head('', E('Sistema de prompts', 'Prompt system'), E('Tu estrategia 2027 con IA, en cinco pasos', 'Your 2027 strategy with AI, in five steps'), E('Convierte este reporte en tu plan. En la versión web, los prompts se arman con tu contexto y las tendencias que elijas, e incluyen los datos y fuentes del reporte. Aquí tienes la secuencia y el prompt guiado para usarlos en cualquier asistente de IA.', 'Turn this report into your plan. In the web version, prompts are built from your context and the trends you pick, and include the report\'s data and sources. Here you have the sequence and the guided prompt to use with any AI assistant.'))}
  <ol class="howto">${(en ? ['Write down your company context: sector, size, region, customers and your biggest concern for 2027.', 'Pick the 3 to 6 trends from this report that affect you most and paste their pages (or the web context file) into the chat.', 'Run the guided prompt, or the five steps in order, pasting each answer into the next one.'] : ['Escribe el contexto de tu empresa: sector, tamaño, región, clientes y tu mayor preocupación para 2027.', 'Elige de 3 a 6 tendencias de este reporte que más te tocan y pega sus páginas (o el archivo de contexto de la web) en el chat.', 'Usa el prompt guiado, o los cinco pasos en orden, pegando cada respuesta en el siguiente.']).map(h => `<li>${h}</li>`).join('')}</ol>
  <div style="margin-top:5mm">${STEPS.map((s, i) => `<div class="pstep"><div class="n">${i + 1}</div><div><h4>${s.icon} ${T(s.t)}</h4><b>${E('Para qué sirve', 'What it is for')}:</b> ${T(s.goal)}<br><b>${E('Qué obtienes', 'What you get')}:</b> ${T(s.get)}</div></div>`).join('')}</div>
  <div class="box c avoid tips"><h4>${E('Consejos para obtener mejores respuestas', 'Tips for better answers')}</h4><div class="grid g4" style="gap:4mm">${(en ? [['Give real numbers', 'Margins, ticket size, number of customers: the AI decides better with your data than with assumptions.'], ['Ask it to cite', 'Every report figure must carry its source [n]. If it does not, ask where it came from.'], ['Challenge it', 'Ask "what could go wrong?" and "what would you drop?". The best plan is the one that holds in the adverse scenario.'], ['Keep the human in charge', 'The AI proposes; you and your team decide. Do not paste sensitive data your tool\'s policy does not allow.']] : [['Da cifras reales', 'Márgenes, ticket promedio, número de clientes: la IA decide mejor con tus datos que con supuestos.'], ['Pídele que cite', 'Cada cifra del reporte debe llevar su fuente [n]. Si no la trae, pregúntale de dónde salió.'], ['Ponla a prueba', 'Pregunta «¿qué podría salir mal?» y «¿qué eliminarías?». El mejor plan es el que resiste el escenario adverso.'], ['Decide tú', 'La IA propone; tú y tu equipo deciden. No pegues datos sensibles que la política de tu herramienta no permita.']]).map(([h, t]) => `<div><b>${h}.</b> ${t}</div>`).join('')}</div></div>
  <div class="brk" id="p-pr2"><h3>✨ ${E('Prompt guiado: copia y pega', 'Guided prompt: copy and paste')}</h3><p class="small muted">${E('Agrega al final el contexto de tu empresa y las tendencias elegidas.', 'Add your company context and chosen trends at the end.')}</p>
  <div class="ptext">${T(MASTER).replace(/</g, '&lt;')}\n\n${E(`Reglas: usa solo la información que te doy y cita la fuente [n] de cada dato del reporte. Si falta información, pregúntame. Escribe conciso y ejecutivo.

Contexto de mi empresa:
- Empresa y sector:
- Tamaño:
- Región:
- Clientes principales:
- Mayor preocupación 2027:

Tendencias del reporte que me tocan:
[pega aquí las páginas de las tendencias elegidas]`, `Rules: use only the information I give you and cite the source [n] of every report figure. If information is missing, ask me. Write concisely, executive style.

My company context:
- Company and sector:
- Size:
- Region:
- Main customers:
- Biggest concern for 2027:

Report trends that affect me:
[paste the chosen trend pages here]`)}</div>
  <h3 style="margin-top:6mm">${E('Los cinco pasos, uno por uno', 'The five steps, one by one')}</h3>
  ${STEPS.map((s, i) => `<div class="avoid" style="margin-bottom:3.5mm"><h4>${i + 1} · ${T(s.t)}</h4><div class="ptext light">${T(s.p).replace(/</g, '&lt;')}</div></div>`).join('')}</div></section>`;

/* ---------- Plan y Porter ---------- */
const plan = `<section id="p-plan" class="brk">${head('', E('Guía para PyMEs', 'SME guide'), E('Tu plan 30 · 60 · 90 para 2027', 'Your 30 · 60 · 90 plan for 2027'), E('Marca lo que ya hiciste y usa el espacio de notas para tus responsables y fechas.', 'Tick what you have done and use the notes space for owners and dates.'))}
  <div class="plan">${Object.entries(PLAN).map(([k, items]) => `<div class="col"><h4><span>${({ p30: E('30 días', '30 days'), p60: E('60 días', '60 days'), p90: E('90 días', '90 days') })[k]}</span></h4>${items.map(([t, ref]) => `<div class="it"><i></i><span>${T(t)} ${byId[ref] ? `<b style="color:#1D6CB0;font-size:7pt">${byId[ref].code}</b>` : rById[ref] ? `<b style="color:#b38700;font-size:7pt">${E('Ruta', 'Route')} ${rById[ref].n}</b>` : ''}</span></div>`).join('')}</div>`).join('')}</div>
  <div class="grid g2" style="margin-top:6mm">${chBox('c-porter', E('Las cinco fuerzas de tu industria: 2025 vs. 2027', 'Your industry\'s five forces: 2025 vs 2027'), E('Índice Distilled', 'Distilled Index'), true)}
  <div class="box method">${E('<p>Las cinco fuerzas se aprietan a la vez. Lo nuevo no es más competencia, sino <b>de dónde viene</b>:</p><ul><li><b>Proveedores:</b> el clima y la trazabilidad les dan poder.</li><li><b>Sustitutos:</b> las marcas propias y los agentes de IA reemplazan a las marcas sin diferencia.</li><li><b>Nuevos entrantes:</b> estable. El capital caro frena a los intensivos en activos; las plataformas abren paso a los digitales.</li><li><b>Compradores:</b> consumidores exigentes y canales concentrados.</li><li><b>Rivalidad:</b> los mercados crecen poco; se compite por participación.</li></ul>', '<p>All five forces tighten at once. What is new is not more competition but <b>where it comes from</b>:</p><ul><li><b>Suppliers:</b> weather and traceability give them power.</li><li><b>Substitutes:</b> private labels and AI agents replace undifferentiated brands.</li><li><b>New entrants:</b> stable. Expensive capital holds back asset-heavy entrants; platforms open the way for digital ones.</li><li><b>Buyers:</b> demanding consumers and concentrated channels.</li><li><b>Rivalry:</b> markets grow little, so competition is for share.</li></ul>')}</div></div>
  <h4 style="margin-top:5mm">${E('Mis notas: focos, responsables y fechas', 'My notes: focus areas, owners and dates')}</h4><div class="notes"></div></section>`;

/* ---------- Señales ---------- */
const sig = `<section id="p-sig" class="brk">${head('', E('Señales por vigilar', 'Signals to watch'), E('El calendario 2027', 'The 2027 calendar'), E('Fechas que pueden mover el escenario. Ponlas en tu agenda de revisión estratégica.', 'Dates that could shift the scenario. Put them in your strategic review agenda.'))}
  <div class="tl">${SIGNALS.map(s => `<div style="--c:${ink(FC[s.f])}"><b>${T(s.d)}</b>${T(s.t)}${cite(s.s)}</div>`).join('')}</div>
  <h3 style="margin-top:6mm">${E('Tu agenda de revisión trimestral', 'Your quarterly review agenda')}</h3>
  <div class="grid g4 qs">${[[E('T1 · ene–mar', 'Q1 · Jan–Mar'), E('Salario mínimo, tregua EE.UU.–China, IA en Brasil. ¿Mis precios y costos siguen el escenario base?', 'Minimum wage, US–China truce, AI in Brazil. Do my prices and costs follow the base scenario?')], [E('T2 · abr–jun', 'Q2 · Apr–Jun'), E('Pico de El Niño y facultades de la Ley de Rescate. ¿Mi plan de energía y caja está activo?', 'El Niño peak and Rescue Law powers. Is my energy and cash plan active?')], [E('T3 · jul–sep', 'Q3 · Jul–Sep'), E('Taiwán y la segunda mitad. ¿Qué piloto escalo y cuál cierro?', 'Taiwan and the second half. Which pilot do I scale and which do I close?')], [E('T4 · oct–dic', 'Q4 · Oct–Dec'), E('Elecciones regionales, China y la UE. ¿Qué aprendí y cuáles son mis 3 prioridades 2028?', 'Regional elections, China and the EU. What did I learn and what are my 3 priorities for 2028?')]].map(([q, t]) => `<div><b>${q}</b>${t}<div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>`).join('')}</div></section>`;

/* ---------- Fuentes ---------- */
const ext = SRC.filter(k => SOURCES[k][1]).length;
const srcs = `<section id="p-src" class="brk">${head('', E('Fuentes y método', 'Sources & method'), E('De dónde salen los datos', 'Where the data comes from'))}
  <p class="method">${E('Datos públicos disponibles al 28 de diciembre de 2026. Los pronósticos cambian: verifica las cifras en la fuente original antes de tomar decisiones de inversión. Puntajes, escenarios y probabilidades son juicio experto de Distilled Innovation. Referencias de estructura: reportes de tendencias de Distilled Innovation y Trend Hunter.', 'Public data available as of 28 December 2026. Forecasts change: check figures against the original source before making investment decisions. Scores, scenarios and probabilities are Distilled Innovation expert judgment. Structural references: Distilled Innovation trend reports and Trend Hunter.')}</p>
  <div class="srcc"><div><b>${SRC.length}</b>${E('fuentes citadas', 'cited sources')}</div><div><b>${ext}</b>${E('fuentes públicas verificables', 'verifiable public sources')}</div><div><b>${SRC.length - ext}</b>${E('documentos internos de Distilled', 'Distilled internal documents')}</div></div>
  <ol class="srcs">${SRC.map(k => `<li>${SOURCES[k][1] ? `<a href="${SOURCES[k][1]}">${SOURCES[k][0]}<span class="u">${SOURCES[k][1].replace(/^https?:\/\//, '')}</span></a>` : `${SOURCES[k][0]} <span class="int">${E('Fuente interna', 'Internal source')}</span>`}</li>`).join('')}</ol></section>`;

const back = `<section class="full back" style="break-before:page;break-after:auto"><i class="circ" style="width:160mm;height:160mm;top:-60mm;left:-50mm"></i><i class="circ" style="width:100mm;height:100mm;bottom:30mm;right:-30mm;background:rgba(0,255,204,.07)"></i>
  <div class="in"><img src="assets/brand/logo-white.png" alt="Distilled Innovation"><div class="oval">${E('Del ruido a la ruta', 'From noise to route')}</div>
  <p>${E('Tus aliados estratégicos para el crecimiento sostenible de tus negocios.', 'Your strategic partners for the sustainable growth of your business.')}</p>
  <p style="font-size:10pt;margin-top:6mm">${E('Versión interactiva con gráficas, 3D y sistema de prompts:', 'Interactive version with charts, 3D and the prompt system:')}<br><b style="color:#BCF8FF">distilledinnovation.github.io/di-tendencias-2027</b></p>
  <div class="url" style="margin-top:8mm">distilledinnovation.co</div></div>${WAVE}</section>`;

document.getElementById('doc').innerHTML = cover + intro + summary + compass + forces + geo + col + scen + routes + cases + prompts + plan + sig + srcs + back;

/* ---------- Gráficas (estáticas para impresión) ---------- */
function charts() {
  if (!window.Chart) return;
  Chart.defaults.font.family = 'Montserrat, sans-serif'; Chart.defaults.font.size = 9; Chart.defaults.color = '#33474e';
  Chart.defaults.animation = false; Chart.defaults.responsive = true; Chart.defaults.maintainAspectRatio = false; Chart.defaults.devicePixelRatio = 3;
  Chart.defaults.plugins.legend.labels.boxWidth = 9;
  const mk = (id, cfg) => new Chart(document.getElementById(id), cfg);
  const g = DATA.growth;
  mk('c-growth', { type: 'bar', data: { labels: [E('Mundo', 'World'), E('América Latina', 'Latin America'), 'Colombia'], datasets: [
    { label: E('FMI 2026', 'IMF 2026'), data: [g.imf.world[0], g.imf.latam[0], g.imf.col[0]], backgroundColor: '#BCF8FF' },
    { label: E('FMI 2027', 'IMF 2027'), data: [g.imf.world[1], g.imf.latam[1], g.imf.col[1]], backgroundColor: '#0F3B49' },
    { label: E('CEPAL 2027', 'ECLAC 2027'), data: [null, g.cepal.latam[1], g.cepal.col[1]], backgroundColor: '#469DE6' }] }, options: { scales: { y: { beginAtZero: true, max: 4 } } } });
  mk('c-rates', { type: 'bar', data: { labels: DATA.rates.map(r => T(r.k)), datasets: [{ data: DATA.rates.map(r => r.v), backgroundColor: ['#469DE6', '#0F3B49', '#FECB28', '#f2d36b', '#00b894'] }] }, options: { indexAxis: 'y', plugins: { legend: { display: false } } } });
  mk('c-fx', { type: 'bar', data: { labels: DATA.fx2025.map(r => T(r.k)), datasets: [{ data: DATA.fx2025.map(r => r.v), backgroundColor: ['#00b894', '#0F3B49', '#469DE6', '#9fb3ba'] }] }, options: { plugins: { legend: { display: false } } } });
  mk('c-breb', { type: 'line', data: { labels: DATA.breb.labels, datasets: [{ data: DATA.breb.tx, borderColor: '#0F3B49', backgroundColor: 'rgba(0,255,204,.25)', fill: true, tension: .35, pointBackgroundColor: '#00b894' }] }, options: { plugins: { legend: { display: false } } } });
  mk('c-ai', { type: 'bar', data: { labels: [...DATA.ai.labels.map(T), E('Con estrategia integral', 'With a full strategy')], datasets: [{ label: '2025', data: [...DATA.ai.y2025, null], backgroundColor: '#BCF8FF' }, { label: '2026', data: [...DATA.ai.y2026, DATA.ai.strategy], backgroundColor: ['#469DE6', '#469DE6', '#FECB28'] }] }, options: { scales: { y: { beginAtZero: true, max: 50 } } } });
  mk('c-fmcg', { type: 'bar', data: { labels: [E('Gasto', 'Spending'), E('Volumen', 'Volume')], datasets: [{ data: [DATA.fmcg.spend, DATA.fmcg.vol], backgroundColor: ['#0F3B49', '#FECB28'], barThickness: 46 }] }, options: { plugins: { legend: { display: false } } } });
  mk('c-brent', { type: 'bar', data: { labels: DATA.brent.map(b => T(b.k)), datasets: [{ data: DATA.brent.map(b => b.v), backgroundColor: DATA.brent.map(b => b.y === 2026 ? '#FECB28' : b.v >= 75 ? '#f2d36b' : b.v >= 64 ? '#469DE6' : '#00b894') }] }, options: { indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true } } } });
  mk('c-scen', { type: 'doughnut', data: { labels: SCENARIOS.map(s => `${T(s.name)} ${s.p}%`), datasets: [{ data: SCENARIOS.map(s => s.p), backgroundColor: SCENARIOS.map(s => s.color), borderColor: '#fff', borderWidth: 2 }] }, options: { cutout: '60%', plugins: { legend: { position: 'right' } } } });
  const rc = ['#0F3B49', '#469DE6', '#00b894', '#FECB28', '#1D6CB0', '#9fb3ba'];
  mk('c-opp', { type: 'bubble', data: { datasets: ROUTES.map((r, i) => ({ label: `${r.n}. ${T(r.name)}`, data: [{ x: r.ease, y: r.attr, r: r.size * 5 }], backgroundColor: rc[i] + 'cc', borderColor: rc[i] })) },
    options: { scales: { x: { min: 2.4, max: 5, title: { display: true, text: E('Facilidad para empezar (PyME)', 'Ease of starting (SME)') } }, y: { min: 3.4, max: 5, title: { display: true, text: E('Atractivo de la oportunidad', 'Opportunity attractiveness') } } }, plugins: { legend: { position: 'right' } } } });
  mk('c-porter', { type: 'radar', data: { labels: DATA.porter.axes.map(T), datasets: [{ label: '2025', data: DATA.porter.y2025, borderColor: '#469DE6', backgroundColor: 'rgba(70,157,230,.15)' }, { label: '2027', data: DATA.porter.y2027, borderColor: '#0F3B49', backgroundColor: 'rgba(254,203,40,.3)' }] }, options: { scales: { r: { min: 0, max: 5, ticks: { stepSize: 1, backdropColor: 'transparent' } } } } });
}
document.fonts.ready.then(() => {
  // Compacta las tendencias que no caben en una página A4 (263 mm útiles ≈ 994 px)
  const mm = 96 / 25.4, max = 262 * mm;
  document.querySelectorAll('.fopen').forEach(el => { ['tight', 'tighter'].forEach(c => { if (el.getBoundingClientRect().height > max) el.classList.add(c); }); });
  document.querySelectorAll('.trend').forEach(el => { if (el.getBoundingClientRect().height > max) el.classList.add('dense'); });
  charts(); document.body.dataset.ready = '1'; if (new URLSearchParams(location.search).has('print')) setTimeout(() => print(), 400); });
