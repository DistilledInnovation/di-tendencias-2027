/* Contenido del reporte · Distilled Innovation · Tendencias 2027
   Fuente única de textos (ES / EN), datos de gráficas y fuentes.
   Puntajes 1–5 = Índice Distilled (juicio experto del equipo a partir de las fuentes citadas). */
const L = (es, en) => ({ es, en });

export const REGIONS = [
  { id: 'na', name: L('Norteamérica', 'North America'), lat: 39, lon: -98 },
  { id: 'eu', name: L('Europa', 'Europe'), lat: 50, lon: 10 },
  { id: 'ap', name: L('Asia-Pacífico', 'Asia-Pacific'), lat: 28, lon: 112 },
  { id: 'la', name: L('América Latina', 'Latin America'), lat: -14, lon: -58 },
  { id: 'co', name: L('Colombia', 'Colombia'), lat: 4.6, lon: -74.1 }
];

export const FORCES = [
  {
    id: 1, color: '#00FFCC', icon: 'globe',
    name: L('Tendencias globales', 'Global trends'),
    sub: L('Consumo · Tecnología · Regulación', 'Consumer · Technology · Regulation'),
    intro: L('Tres macrotendencias guían el comportamiento en todo el mundo: la certeza se volvió el recurso más escaso, la IA empieza a comprar por las personas y los reguladores exigen pruebas de lo que las empresas prometen.',
      'Three macrotrends steer behaviour worldwide: certainty has become the scarcest resource, AI is starting to shop on people\'s behalf, and regulators now demand proof of what companies promise.'),
    thesis: L('Del "cree en mí" al "pruébamelo".', 'From "trust me" to "prove it".')
  },
  {
    id: 2, color: '#469DE6', icon: 'shopping-bag',
    name: L('Fuerzas del mercado', 'Market forces'),
    sub: L('Cómo se mueve la demanda', 'How demand is moving'),
    intro: L('El crecimiento ya no sale de vender más unidades. Sale de nuevas ocasiones, experiencias, nichos de precisión y de monetizar datos y audiencias. 2026 cerró con consumidores golpeados por el costo de vida y el crédito caro.',
      'Growth no longer comes from selling more units. It comes from new occasions, experiences, precision niches and monetising data and audiences. 2026 closed with consumers squeezed by living costs and expensive credit.'),
    thesis: L('Menos volumen, más valor por ocasión.', 'Less volume, more value per occasion.')
  },
  {
    id: 3, color: '#FECB28', icon: 'landmark',
    name: L('Fuerzas macro y geopolíticas', 'Macro & geopolitical forces'),
    sub: L('Economía · Geoeconomía · Política', 'Economy · Geo-economics · Politics'),
    intro: L('Los viejos consensos se rompieron: comercio fragmentado, el mayor choque petrolero registrado, dinero caro otra vez y, en Colombia, un ajuste fiscal profundo bajo un nuevo gobierno.',
      'Old consensus has broken: fragmented trade, the largest oil shock on record, expensive money again and, in Colombia, a deep fiscal adjustment under a new government.'),
    thesis: L('Volatilidad como estado normal.', 'Volatility as the normal state.')
  },
  {
    id: 4, color: '#BCF8FF', icon: 'factory',
    name: L('Fuerzas industriales', 'Industry forces'),
    sub: L('Proveedores · Sustitutos · Barreras · Poder de negociación', 'Suppliers · Substitutes · Barriers · Bargaining power'),
    intro: L('Las cinco fuerzas se endurecen al mismo tiempo. Las barreras de entrada dejan de ser solo capital físico: ahora son datos, cumplimiento y ser legible para los algoritmos.',
      'All five forces are tightening at once. Entry barriers are no longer just physical capital: they are data, compliance and being readable by algorithms.'),
    thesis: L('Gana quien controla el dato y la confianza.', 'Whoever controls data and trust wins.')
  }
];

/* ---------- 17 tendencias ---------- */
export const TRENDS = [
  /* ===== FUERZA 1 ===== */
  {
    id: 't11', src: ['s9', 's26', 's22'], force: 1, code: '1.1',
    title: L('Consumo a prueba de fallos', 'Failure-proof consumption'),
    tag: L('La confiabilidad es la nueva propuesta de valor', 'Reliability is the new value proposition'),
    def: L('Ante la incertidumbre, el consumidor deja de premiar la promesa aspiracional y premia la certeza: que el producto esté, que funcione, que el precio sea justo y que la marca cumpla. Euromonitor lo llama "Shelf Assured": más de la mitad solo compra marcas en las que confía por completo y el 72% se preocupa por el alza de precios.',
      'Under uncertainty, consumers stop rewarding aspirational promises and reward certainty: the product is in stock, it works, the price is fair and the brand delivers. Euromonitor calls it "Shelf Assured": more than half only buy brands they fully trust, and 72% worry about rising prices.'),
    lens: {
      g: L('Disponibilidad, garantía y precio transparente pesan más que la novedad.', 'Availability, guarantees and transparent pricing outweigh novelty.'),
      la: L('Con inflación y crédito caro, la región castiga a la marca que falla una sola vez.', 'With inflation and costly credit, the region punishes a brand that fails even once.'),
      co: L('La reputación institucional y la entrega confiable se vuelven ventaja competitiva directa.', 'Institutional reputation and reliable delivery become a direct competitive edge.')
    },
    pos: [L('Premia a quien opera bien: la excelencia operativa se convierte en marketing.', 'Rewards good operators: operational excellence becomes marketing.'),
      L('Mayor lealtad y menor sensibilidad al precio para quien cumple de forma consistente.', 'Higher loyalty and lower price sensitivity for consistent performers.')],
    neg: [L('Un quiebre de inventario o una mala experiencia destruye confianza más rápido que nunca.', 'A stock-out or a bad experience destroys trust faster than ever.'),
      L('El marketing aspiracional sin respaldo pierde eficacia y presupuesto.', 'Aspirational marketing without proof loses effectiveness and budget.')],
    act: [L('Convierte tus promesas en métricas visibles: tiempos de entrega reales, garantías, política de devolución.', 'Turn promises into visible metrics: real delivery times, guarantees, return policy.'),
      L('Prioriza el nivel de servicio (fill rate) de tus 20 referencias clave antes que lanzar nuevas.', 'Prioritise fill rate on your top 20 SKUs before launching new ones.'),
      L('Comunica el "por qué cuesta lo que cuesta": transparencia de precio como argumento.', 'Explain "why it costs what it costs": price transparency as an argument.')],
    pyme: L('Publica una garantía simple y cúmplela sin excepción. En una PyME, la confianza se construye cliente por cliente.', 'Publish one simple guarantee and honour it without exception. For an SME, trust is built customer by customer.'),
    ex: [
      { n: 'D1, Ara e Ísimo', p: 'CO', t: L('Más de 4.700 tiendas de descuento: el consumidor premia un precio bajo predecible y un surtido sin sorpresas.', 'Over 4,700 discount stores: consumers reward a predictably low price and a no-surprises range.'), s: 's26' },
      { n: 'Bancolombia', p: 'CO', t: L('Conserva el primer lugar en Merco Empresas 2026: la reputación como activo en un año de desconfianza.', 'Holds first place in Merco Companies 2026: reputation as an asset in a year of distrust.'), s: 's22' },
      { n: 'Euromonitor · Top Global Consumer Trends 2027', p: 'Global', t: L('Encuesta a más de 40.000 consumidores: la certeza es el recurso más escaso del mercado.', 'Survey of 40,000+ consumers: certainty is the scarcest resource in the market.'), s: 's9' }
    ],
    geo: { na: 4, eu: 5, ap: 3, la: 5, co: 5 },
    geoNote: L('Más intensa donde la inflación y el crédito caro llevan más tiempo: Europa, América Latina y Colombia.', 'Strongest where inflation and expensive credit have lasted longest: Europe, Latin America and Colombia.'),
    sc: { imp: 4.6, urg: 4.4, mad: 3.8 }
  },
  {
    id: 't12', src: ['s9', 's39', 's40', 's41'], force: 1, code: '1.2',
    title: L('Los pares son los nuevos prescriptores', 'Peers are the new prescribers'),
    tag: L('La comunidad reemplaza a la publicidad', 'Community replaces advertising'),
    def: L('La recomendación de amigos, familia y comunidades reemplaza a la publicidad y a los expertos como filtro de compra. Casi tres de cada cuatro consumidores confían en lo que les recomiendan personas cercanas (Euromonitor, "Peer Powered"). Las comunidades digitales y el comercio social convierten esa confianza en canal de venta.',
      'Recommendations from friends, family and communities replace advertising and experts as the purchase filter. Nearly three in four consumers trust recommendations from people close to them (Euromonitor, "Peer Powered"). Digital communities and social commerce turn that trust into a sales channel.'),
    lens: {
      g: L('El comercio social y los creadores de nicho capturan la decisión de compra.', 'Social commerce and niche creators capture the purchase decision.'),
      la: L('Región con tradición de venta por relaciones (venta directa, WhatsApp): el salto a lo social es natural.', 'A region with a tradition of relationship selling (direct sales, WhatsApp): the jump to social is natural.'),
      co: L('Grupos de WhatsApp, reseñas y redes de consultoras pesan más que la pauta masiva.', 'WhatsApp groups, reviews and consultant networks outweigh mass media.')
    },
    pos: [L('Baja el costo de adquisición para marcas que generan conversación genuina.', 'Lowers acquisition cost for brands that spark genuine conversation.'),
      L('Las PyMEs compiten de tú a tú con grandes marcas en comunidades de nicho.', 'SMEs compete head-to-head with big brands in niche communities.')],
    neg: [L('Una crisis de reputación se amplifica en horas.', 'A reputation crisis amplifies within hours.'),
      L('La pauta masiva pierde retorno; medir influencia es más difícil.', 'Mass advertising loses return; influence is harder to measure.')],
    act: [L('Diseña programas de referidos y embajadores con incentivos claros.', 'Design referral and ambassador programmes with clear incentives.'),
      L('Responde todas las reseñas: la conversación pública es tu vitrina.', 'Answer every review: the public conversation is your shop window.'),
      L('Invierte en microcreadores y clientes reales antes que en celebridades.', 'Invest in micro-creators and real customers before celebrities.')],
    pyme: L('Pide a tus 50 mejores clientes una reseña y un referido este trimestre. Es el canal más barato que tienes.', 'Ask your 50 best customers for a review and a referral this quarter. It is the cheapest channel you have.'),
    ex: [
      { n: 'Natura Colombia', p: 'CO', t: L('Cerca de 190.000 consultoras: la venta por relaciones sigue siendo el corazón del negocio, integrada con e-commerce y tiendas físicas.', 'Around 190,000 consultants: relationship selling remains the heart of the business, integrated with e-commerce and physical stores.'), s: 's39' },
      { n: 'TikTok Shop', p: 'MX · BR', t: L('Llegó a México el 6 de febrero de 2025 (primer país de LatAm) y a Brasil el 8 de mayo de 2025: el contenido de creadores se vuelve punto de venta.', 'Launched in Mexico on 6 February 2025 (first in LatAm) and Brazil on 8 May 2025: creator content becomes the point of sale.'), s: 's40' },
      { n: 'Euromonitor · Peer Powered', p: 'Global', t: L('Casi 3 de cada 4 consumidores confían en recomendaciones de amigos y familia al comprar.', 'Nearly 3 in 4 consumers trust friends and family recommendations when buying.'), s: 's9' }
    ],
    geo: { na: 4, eu: 3, ap: 5, la: 5, co: 4 },
    geoNote: L('Asia-Pacífico lidera el comercio social; América Latina lo sigue por su cultura de venta relacional.', 'Asia-Pacific leads social commerce; Latin America follows thanks to its relationship-selling culture.'),
    sc: { imp: 3.9, urg: 3.6, mad: 3.9 }
  },
  {
    id: 't13', src: ['s9', 's12', 's13', 's14', 's34'], force: 1, code: '1.3',
    title: L('El comprador no humano', 'The non-human buyer'),
    tag: L('De la IA generativa a los agentes que compran', 'From generative AI to agents that buy'),
    def: L('La IA pasa de responder preguntas a actuar: agentes autónomos que comparan precios, programan pedidos y cambian de marca sin intervención humana. El 81% de los consumidores ya usa IA generativa en su día a día, pero solo el 19% la considera muy confiable para compras (Euromonitor, "Reluctant Reliance"). Se usa aunque no se confíe del todo: esa brecha es la oportunidad.',
      'AI moves from answering questions to acting: autonomous agents that compare prices, schedule orders and switch brands without human input. 81% of consumers already use generative AI daily, but only 19% see it as highly trustworthy for shopping (Euromonitor, "Reluctant Reliance"). People use it without fully trusting it: that gap is the opportunity.'),
    lens: {
      g: L('Los catálogos deben ser 100% legibles para algoritmos: datos, precios, disponibilidad y reseñas estructurados.', 'Catalogues must be 100% machine-readable: structured data, prices, availability and reviews.'),
      la: L('Las plataformas regionales construyen sus propios agentes y cierran la puerta a los externos.', 'Regional platforms build their own agents and close the door on outside ones.'),
      co: L('Adopción empresarial de IA en 42%, pero solo 18% con estrategia integral: brecha de ejecución.', 'Business AI adoption at 42%, but only 18% with a full strategy: an execution gap.')
    },
    pos: [L('Marcas con datos limpios y buena relación valor/precio ganan visibilidad sin pauta.', 'Brands with clean data and good value gain visibility without paid media.'),
      L('Automatiza ventas recurrentes (reposición) y reduce costo de servicio.', 'Automates recurring sales (replenishment) and lowers cost to serve.')],
    neg: [L('Marcas sin diferenciación real son sustituidas automáticamente por el agente.', 'Brands without real differentiation get swapped out automatically by the agent.'),
      L('Dependencia de plataformas que controlan el agente y el dato.', 'Dependence on platforms that control the agent and the data.')],
    act: [L('Audita tus fichas de producto: atributos completos, precios actualizados, stock en tiempo real.', 'Audit your product listings: full attributes, updated prices, real-time stock.'),
      L('Optimiza para buscadores de IA (GEO), no solo para Google.', 'Optimise for AI search engines (GEO), not just Google.'),
      L('Define qué decisiones delegarías a un agente propio (cotizar, reponer, atender).', 'Decide which decisions you would delegate to your own agent (quoting, replenishing, service).')],
    pyme: L('Completa al 100% tu catálogo en Mercado Libre, Google Business y WhatsApp Business. Si una máquina no te entiende, no te recomienda.', 'Complete 100% of your catalogue on Mercado Libre, Google Business and WhatsApp Business. If a machine cannot read you, it will not recommend you.'),
    ex: [
      { n: 'Mercado Libre', p: 'LatAm', t: L('Lanzó su propio agente de compras y bloqueó en su robots.txt a los asistentes de OpenAI, Anthropic, Perplexity y Amazon (dic. 2026).', 'Launched its own shopping agent and blocked OpenAI, Anthropic, Perplexity and Amazon assistants in its robots.txt (Dec 2026).'), s: 's13' },
      { n: 'Visa Agentic Ready', p: 'LatAm', t: L('Su programa de pagos para agentes llegó a la región con Mercado Libre entre los primeros de la región.', 'Its payments-for-agents programme reached the region with Mercado Libre among the region\'s first.'), s: 's12' },
      { n: 'Frávega + MODO', p: 'AR', t: L('Permite comprar directamente desde ChatGPT.', 'Lets shoppers buy directly from ChatGPT.'), s: 's14' },
      { n: 'Tiendanube', p: 'BR', t: L('Visitas desde asistentes de IA ×4,1, pero apenas 0,20% de las ventas: temprano, pero creciendo rápido.', 'Visits from AI assistants ×4.1, but just 0.20% of sales: early, but growing fast.'), s: 's12' }
    ],
    geo: { na: 5, eu: 3, ap: 4, la: 3, co: 2 },
    geoNote: L('Estados Unidos y China lideran. En LatAm crece dentro de las plataformas (Mercado Libre) más que en agentes abiertos.', 'The US and China lead. In LatAm it grows inside platforms (Mercado Libre) rather than through open agents.'),
    sc: { imp: 4.8, urg: 3.9, mad: 2.0 }
  },
  {
    id: 't14', src: ['s16', 's17', 's19', 's48'], force: 1, code: '1.4',
    title: L('Pruébalo o no lo vendes', 'Prove it or you can\'t sell it'),
    tag: L('Gobernanza de IA y trazabilidad obligatoria', 'AI governance and mandatory traceability'),
    def: L('Una ola normativa global exige pruebas: cómo usas la IA, de dónde viene tu producto, qué huella deja. La Ley de IA europea fija obligaciones de alto riesgo para el 2 de diciembre de 2027, Brasil votará su marco de IA en febrero de 2027 y el reglamento europeo de deforestación (EUDR) exige geolocalizar fincas de café, cacao y palma.',
      'A global regulatory wave demands proof: how you use AI, where your product comes from, what footprint it leaves. The EU AI Act sets high-risk obligations for 2 December 2027, Brazil votes on its AI framework in February 2027, and the EU deforestation regulation (EUDR) requires geolocating coffee, cocoa and palm farms.'),
    lens: {
      g: L('Auditoría de IA, etiquetado de contenido sintético y trazabilidad climática se vuelven requisitos de mercado.', 'AI audits, synthetic-content labelling and climate traceability become market requirements.'),
      la: L('Brasil marca la pauta regional; quien exporta a Europa ya tiene que cumplir.', 'Brazil sets the regional pace; anyone exporting to Europe already has to comply.'),
      co: L('CONPES 4144 y un proyecto de ley de IA en el Congreso; los exportadores de café ya reciben pedidos de trazabilidad.', 'CONPES 4144 and an AI bill in Congress; coffee exporters already receive traceability requests.')
    },
    pos: [L('Quien cumple primero accede a mercados premium y a compradores exigentes.', 'Early compliers access premium markets and demanding buyers.'),
      L('La trazabilidad se convierte en argumento de venta y de precio.', 'Traceability becomes a selling and pricing argument.')],
    neg: [L('Costos de cumplimiento que golpean más a pequeños productores y PyMEs.', 'Compliance costs that hit small producers and SMEs hardest.'),
      L('Riesgo de multas: el proyecto brasileño contempla sanciones sobre ingresos globales.', 'Fine risk: the Brazilian bill contemplates penalties on global revenue.')],
    act: [L('Haz un inventario de dónde usas IA y con qué datos; define una política mínima de uso.', 'Inventory where you use AI and with what data; set a minimum usage policy.'),
      L('Digitaliza la trazabilidad de tu cadena (origen, lote, finca) antes de que te la exijan.', 'Digitise your supply-chain traceability (origin, batch, farm) before it is required.'),
      L('Asigna un responsable de cumplimiento regulatorio de datos e IA.', 'Appoint someone accountable for data and AI regulatory compliance.')],
    pyme: L('Si exportas o le vendes a un exportador, pide hoy qué datos de trazabilidad necesitará en 2027.', 'If you export or sell to an exporter, ask today what traceability data they will need in 2027.'),
    ex: [
      { n: 'Federación Nacional de Cafeteros · SICA', p: 'CO', t: L('Su base georreferenciada de fincas permite a los exportadores demostrar café libre de deforestación ante compradores europeos.', 'Its georeferenced farm database lets exporters prove deforestation-free coffee to European buyers.'), s: 's19' },
      { n: 'Solidaridad · preparación EUDR', p: 'CO', t: L('79% de exportadores de café recibió solicitudes de trazabilidad, pero solo 14% de los grupos de productores tiene plan de acción.', '79% of coffee exporters received traceability requests, but only 14% of producer groups have an action plan.'), s: 's19' },
      { n: 'Ley de IA de la UE · Omnibus Digital', p: 'EU', t: L('Alto riesgo (Anexo III) desde el 2 dic. 2027; IA embebida en productos desde el 2 ago. 2028.', 'High-risk (Annex III) from 2 Dec 2027; AI embedded in products from 2 Aug 2028.'), s: 's16' },
      { n: 'Brasil · PL 2338', p: 'BR', t: L('La Cámara aprobó la urgencia (298–154) en dic. 2026; la votación en plenario pasó a febrero de 2027.', 'The Chamber approved urgency (298–154) in Dec 2026; the floor vote moved to February 2027.'), s: 's17' }
    ],
    geo: { na: 2, eu: 5, ap: 3, la: 3, co: 3 },
    geoNote: L('Europa legisla y exporta su estándar. En LatAm, Brasil lidera; Colombia lo siente por sus exportaciones agrícolas.', 'Europe legislates and exports its standard. In LatAm, Brazil leads; Colombia feels it through its farm exports.'),
    sc: { imp: 3.8, urg: 3.4, mad: 3.0 }
  },

  /* ===== FUERZA 2 ===== */
  {
    id: 't21', src: ['s25', 's23', 's24'], force: 2, code: '2.1',
    title: L('Del volumen a la ocasión', 'From volume to occasion'),
    tag: L('Las experiencias le ganan al consumo masivo', 'Experiences beat mass consumption'),
    def: L('El gasto se desplaza de "más unidades" a "mejores momentos": experiencias, entretenimiento, viajes, bienestar accesible y nuevas ocasiones de consumo. En América Latina el gasto en consumo masivo creció 6,6% en 2026, pero el volumen apenas 1,4%: se paga más por menos unidades y el excedente se va a vivir experiencias.',
      'Spending shifts from "more units" to "better moments": experiences, entertainment, travel, accessible wellness and new consumption occasions. In Latin America, FMCG spending grew 6.6% in 2026 but volume only 1.4%: people pay more for fewer units and the surplus goes to experiences.'),
    lens: {
      g: L('El crecimiento viene de ocasiones, nichos de precisión y experiencias, no de volumen.', 'Growth comes from occasions, precision niches and experiences, not volume.'),
      la: L('Hogares recortan unidades y defienden el gasto en momentos con significado.', 'Households cut units and protect spending on meaningful moments.'),
      co: L('Conciertos y turismo rompen récords de ingresos aunque llegan menos visitantes.', 'Concerts and tourism break revenue records even as fewer visitors arrive.')
    },
    pos: [L('Espacio para propuestas de mayor margen ligadas a momentos y emociones.', 'Room for higher-margin propositions tied to moments and emotions.'),
      L('Las ciudades intermedias se vuelven destinos de eventos y turismo.', 'Mid-sized cities become event and tourism destinations.')],
    neg: [L('Las categorías de volumen puro se estancan y compiten solo en precio.', 'Pure-volume categories stagnate and compete on price alone.'),
      L('El 51% de los colombianos considera costoso el turismo nacional: el precio limita la experiencia.', '51% of Colombians find domestic tourism expensive: price limits the experience.')],
    act: [L('Mapea las ocasiones de uso de tu producto y diseña un formato para cada una.', 'Map your product\'s usage occasions and design a format for each.'),
      L('Asóciate con eventos, destinos y experiencias donde ya está tu cliente.', 'Partner with events, destinations and experiences where your customer already is.'),
      L('Ofrece formatos compactos y "premium accesible" en vez de descuentos permanentes.', 'Offer compact and "affordable premium" formats instead of permanent discounts.')],
    pyme: L('Convierte tu producto en una experiencia: un taller, una cata, una visita. Se cobra mejor y se recomienda más.', 'Turn your product into an experience: a workshop, a tasting, a visit. It earns more and gets recommended more.'),
    ex: [
      { n: 'Bad Bunny en Medellín', p: 'CO', t: L('Tres conciertos en enero de 2026, ~150.000 asistentes y más de $160.000 millones de derrama económica.', 'Three concerts in January 2026, ~150,000 attendees and over COP 160 billion in economic impact.'), s: 's23' },
      { n: 'Turismo receptor', p: 'CO', t: L('Más de US$9.000 millones en divisas entre enero y septiembre de 2026, aunque las llegadas cayeron 4,5%.', 'Over US$9 billion in foreign exchange from January to September 2026, even as arrivals fell 4.5%.'), s: 's24' },
      { n: 'Worldpanel by Numerator', p: 'LatAm', t: L('Consumo masivo: gasto +6,6% y volumen +1,4% en 2026.', 'FMCG: spending +6.6% and volume +1.4% in 2026.'), s: 's25' }
    ],
    geo: { na: 4, eu: 4, ap: 4, la: 4, co: 5 },
    geoNote: L('Global, pero muy visible en Colombia, que se consolidó como plaza de grandes conciertos y destino turístico.', 'Global, but very visible in Colombia, now established as a major concert market and tourism destination.'),
    sc: { imp: 4.1, urg: 3.8, mad: 3.9 }
  },
  {
    id: 't22', src: ['s26', 's27', 's28', 's9'], force: 2, code: '2.2',
    title: L('El gran trade-down', 'The great trade-down'),
    tag: L('Hard discount y marcas propias se vuelven estructurales', 'Hard discount and private labels become structural'),
    def: L('El cambio a opciones más baratas dejó de ser temporal. El consumidor perdió el miedo a la marca propia y prioriza precio y funcionalidad sobre el reconocimiento de marca. En Colombia, el hard discount ya explica el 20,4% de las ventas del retail (NielsenIQ) y en D1 las marcas propias llegan hasta el 80% de la facturación.',
      'Trading down is no longer temporary. Consumers lost their fear of private labels and put price and function ahead of brand recognition. In Colombia, hard discount already accounts for 20.4% of retail sales (NielsenIQ), and private labels reach up to 80% of D1\'s turnover.'),
    lens: {
      g: L('Las marcas propias y los formatos de descuento ganan participación en casi todos los mercados.', 'Private labels and discount formats gain share in almost every market.'),
      la: L('Los compradores de la región hacen 3,4% menos elecciones de marca al año: carritos más cortos y planeados.', 'Shoppers in the region make 3.4% fewer brand choices a year: shorter, more planned baskets.'),
      co: L('D1, Ara e Ísimo superan las 4.700 tiendas: el descuento es el formato dominante de proximidad.', 'D1, Ara and Ísimo pass 4,700 stores: discount is the dominant proximity format.')
    },
    pos: [L('Oportunidad para fabricantes de marca propia y maquila con eficiencia de costos.', 'Opportunity for private-label and contract manufacturers with cost efficiency.'),
      L('Las marcas con diferenciación real se separan del resto.', 'Brands with real differentiation pull away from the rest.')],
    neg: [L('Las marcas "del medio", sin diferenciación ni precio, quedan atrapadas.', '"Middle" brands, with neither differentiation nor price, get squeezed.'),
      L('El poder de negociación se concentra en pocas cadenas.', 'Bargaining power concentrates in a few chains.')],
    act: [L('Decide con claridad: o eres el mejor valor, o eres claramente distinto. El medio desaparece.', 'Choose clearly: be the best value or be clearly different. The middle disappears.'),
      L('Evalúa fabricar para marcas propias como línea de negocio complementaria.', 'Consider manufacturing for private labels as a complementary business line.'),
      L('Rediseña empaques y tamaños para llegar a precios psicológicos clave.', 'Redesign packs and sizes to hit key price points.')],
    pyme: L('Las cadenas de descuento buscan proveedores locales eficientes. Prepara una propuesta de maquila con costos claros.', 'Discount chains look for efficient local suppliers. Prepare a contract-manufacturing offer with clear costs.'),
    ex: [
      { n: 'D1, Ara e Ísimo', p: 'CO', t: L('Más de 4.700 tiendas en 2026; el hard discount ya pesa 20,4% de las ventas del retail.', 'Over 4,700 stores in 2026; hard discount already makes up 20.4% of retail sales.'), s: 's26' },
      { n: 'Tiendas Ara (Jerónimo Martins)', p: 'CO', t: L('1.708 tiendas al cierre del primer semestre de 2026; las marcas propias rondan el 41% de sus ventas.', '1,708 stores by mid-2026; private labels are around 41% of its sales.'), s: 's27' },
      { n: 'Kantar · Brand Footprint', p: 'LatAm', t: L('Los compradores hacen 3,4% menos elecciones de marca al año.', 'Shoppers make 3.4% fewer brand choices per year.'), s: 's28' }
    ],
    geo: { na: 3, eu: 4, ap: 3, la: 5, co: 5 },
    geoNote: L('Colombia es uno de los mercados de hard discount más agresivos de la región; Europa es el referente histórico.', 'Colombia is one of the region\'s most aggressive hard-discount markets; Europe is the historical benchmark.'),
    sc: { imp: 4.3, urg: 4.5, mad: 4.4 }
  },
  {
    id: 't23', src: ['s29', 's31'], force: 2, code: '2.3',
    title: L('El dato es el nuevo margen', 'Data is the new margin'),
    tag: L('Commerce media y monetización de audiencias', 'Commerce media and audience monetisation'),
    def: L('Con márgenes de producto bajo presión, los comercios convierten su tráfico y sus datos de compra en un negocio de publicidad (retail media o commerce media). Es el ingreso de mayor crecimiento del comercio: la publicidad de Mercado Libre creció 58% anual en el tercer trimestre de 2026 y ya se extiende a plataformas de streaming.',
      'With product margins under pressure, retailers turn their traffic and purchase data into an advertising business (retail or commerce media). It is commerce\'s fastest-growing revenue: Mercado Libre\'s advertising grew 58% year on year in Q3 2026 and now extends to streaming platforms.'),
    lens: {
      g: L('Todo comercio con audiencia propia se vuelve medio de comunicación.', 'Every retailer with its own audience becomes a media company.'),
      la: L('Mercado Libre lidera y conecta la pauta fuera de su plataforma con compras reales.', 'Mercado Libre leads and links off-platform ads with real purchases.'),
      co: L('Plataformas y cadenas compensan el freno del consumo con ingresos por datos y visibilidad.', 'Platforms and chains offset slower consumption with data and visibility revenue.')
    },
    pos: [L('Nueva línea de ingresos de alto margen para quien tiene clientes y datos propios.', 'A new high-margin revenue line for anyone with their own customers and data.'),
      L('Medición más precisa: la pauta se conecta directamente con la venta.', 'More precise measurement: ads connect directly to sales.')],
    neg: [L('Las marcas pagan cada vez más por visibilidad en el punto de venta digital.', 'Brands pay ever more for visibility at the digital point of sale.'),
      L('Riesgo regulatorio y reputacional por el uso de datos personales.', 'Regulatory and reputational risk from personal data use.')],
    act: [L('Construye tu base de datos propia (first-party) con consentimiento claro.', 'Build your own first-party database with clear consent.'),
      L('Si eres marca, negocia paquetes de commerce media atados a resultados de venta.', 'If you are a brand, negotiate commerce media packages tied to sales results.'),
      L('Si eres comercio, evalúa vender visibilidad a tus proveedores.', 'If you are a retailer, consider selling visibility to your suppliers.')],
    pyme: L('Tu lista de clientes de WhatsApp es un activo. Ordénala, pide permiso y úsala con ofertas relevantes, no masivas.', 'Your WhatsApp customer list is an asset. Organise it, ask permission and use it for relevant, not mass, offers.'),
    ex: [
      { n: 'Mercado Ads', p: 'LatAm', t: L('Publicidad +58% en dólares (+51% sin efecto cambiario) en el 3T 2026; alianza con Netflix para extender su oferta.', 'Advertising +58% in USD (+51% FX-neutral) in Q3 2026; partnership with Netflix to extend its offering.'), s: 's29' },
      { n: 'Mercado Libre', p: 'LatAm', t: L('Ingresos de US$10.750 millones en el 3T 2026, +45% anual.', 'Revenue of US$10.75 billion in Q3 2026, +45% year on year.'), s: 's29' },
      { n: 'Bancolombia y Nequi', p: 'CO', t: L('Su ecosistema de pagos y su billetera digital generan datos transaccionales que vuelven más precisa la oferta a comercios y PyMEs.', 'Its payments ecosystem and digital wallet generate transaction data that sharpen offers to merchants and SMEs.'), s: 's31' }
    ],
    geo: { na: 5, eu: 3, ap: 5, la: 4, co: 3 },
    geoNote: L('Estados Unidos y Asia son los mercados más maduros. En LatAm crece rápido de la mano de Mercado Libre, sobre todo en Brasil y México.', 'The US and Asia are the most mature markets. In LatAm it grows fast with Mercado Libre, especially in Brazil and Mexico.'),
    sc: { imp: 3.7, urg: 3.2, mad: 3.3 }
  },
  {
    id: 't24', src: ['s30', 's31', 's43', 's44'], force: 2, code: '2.4',
    title: L('Dinero instantáneo', 'Instant money'),
    tag: L('Pagos inmediatos y finanzas embebidas', 'Instant payments and embedded finance'),
    def: L('Los pagos inmediatos interoperables reemplazan efectivo y transferencias lentas, y llevan los servicios financieros al punto de compra. En su primer año, Bre-B alcanzó más de 36 millones de usuarios, cerca de 1.800 millones de transacciones por $264 billones y unas 10 millones de operaciones diarias, con 245 entidades conectadas.',
      'Interoperable instant payments replace cash and slow transfers, and bring financial services to the point of purchase. In its first year, Bre-B reached over 36 million users, nearly 1.8 billion transactions worth COP 264 trillion and about 10 million daily operations, with 245 connected institutions.'),
    lens: {
      g: L('Los pagos en tiempo real se vuelven infraestructura pública básica.', 'Real-time payments become basic public infrastructure.'),
      la: L('Pix (Brasil) demostró el modelo; Colombia lo replica a gran velocidad con Bre-B.', 'Pix (Brazil) proved the model; Colombia replicates it at high speed with Bre-B.'),
      co: L('El 62% de las operaciones son menores a $50.000: el pago instantáneo ya es cotidiano.', '62% of operations are under COP 50,000: instant payment is now everyday.')
    },
    pos: [L('Baja costos de recaudo y acelera el flujo de caja de las PyMEs.', 'Lowers collection costs and speeds up SME cash flow.'),
      L('Formaliza y genera datos para crédito y fidelización.', 'Formalises and generates data for credit and loyalty.')],
    neg: [L('Más fraude y estafas por la velocidad e irreversibilidad del pago.', 'More fraud and scams due to payment speed and irreversibility.'),
      L('Presión sobre los ingresos tradicionales de bancos y adquirentes.', 'Pressure on traditional bank and acquirer revenue.')],
    act: [L('Acepta pagos inmediatos con QR y llaves en todos tus puntos de contacto.', 'Accept instant payments with QR and keys at every touchpoint.'),
      L('Integra el pago en el flujo de venta (WhatsApp, web, factura) para cobrar en segundos.', 'Embed payment in the sales flow (WhatsApp, web, invoice) to collect in seconds.'),
      L('Refuerza protocolos antifraude y educa a tu equipo y clientes.', 'Strengthen anti-fraud protocols and educate your team and customers.')],
    pyme: L('Registra tu llave Bre-B y pon el QR en tu caja y en tus facturas. Cobrar el mismo día cambia tu capital de trabajo.', 'Register your Bre-B key and put the QR at your till and on invoices. Same-day collection changes your working capital.'),
    ex: [
      { n: 'Bre-B · Banco de la República', p: 'CO', t: L('36,1 millones de usuarios y 1.796 millones de transacciones por $263,99 billones al 5 de octubre de 2026.', '36.1 million users and 1.796 billion transactions worth COP 263.99 trillion as of 5 October 2026.'), s: 's30' },
      { n: 'Nequi y QR interoperable', p: 'CO', t: L('La interoperabilidad permite a las PyMEs cobrar con un código QR unificado.', 'Interoperability lets SMEs collect payments with a unified QR code.'), s: 's31' },
      { n: 'Pix', p: 'BR', t: L('154 millones de usuarios (89% de los adultos) y récord de 331,3 millones de transacciones en un día (18 dic. 2026).', '154 million users (89% of adults) and a record 331.3 million transactions in one day (18 Dec 2026).'), s: 's43' }
    ],
    geo: { na: 2, eu: 3, ap: 5, la: 5, co: 5 },
    geoNote: L('América Latina es líder mundial con Pix y Bre-B; India (UPI) es el otro gran referente.', 'Latin America is a world leader with Pix and Bre-B; India (UPI) is the other major benchmark.'),
    sc: { imp: 3.9, urg: 3.9, mad: 3.6 }
  },

  {
    id: 't25', src: ['s56', 's57', 's58', 's59', 's66', 's60'], force: 2, code: '2.5',
    title: L('La economía plateada', 'The silver economy'),
    tag: L('La longevidad como mercado, no como nicho', 'Longevity as a market, not a niche'),
    def: L('El envejecimiento de la población crea uno de los mercados de mayor crecimiento: salud, cuidado, vivienda, finanzas, turismo, tecnología y consumo pensados para personas de 50 o 60 años en adelante. Según AARP, la población de 50+ era el 24% de la población mundial en 2020, pero generaba cerca del 34% del PIB global (US$45 billones); en 2050 podría llegar al 39% (US$118 billones).',
      'Population ageing creates one of the fastest-growing markets: health, care, housing, finance, tourism, technology and consumption designed for people aged 50 or 60 and over. According to AARP, the 50+ population was 24% of the world population in 2020 but generated about 34% of global GDP (US$45 trillion); by 2050 it could reach 39% (US$118 trillion).'),
    lens: {
      g: L('No es asistencia: es una economía transversal que redefine productos, servicios y canales.', 'It is not welfare: it is a cross-cutting economy that redefines products, services and channels.'),
      la: L('La región envejece más rápido que Europa en su momento; el BID lo plantea como oportunidad de innovación e inclusión.', 'The region is ageing faster than Europe did; the IDB frames it as an opportunity for innovation and inclusion.'),
      co: L('Bogotá tiene más de 1,2 millones de personas de 60+ (~15%) y la CCB estima más de 8.000 empresas ligadas a este mercado.', 'Bogotá has over 1.2 million people aged 60+ (~15%) and the Chamber of Commerce estimates over 8,000 companies linked to this market.')
    },
    pos: [L('Demanda creciente y poco atendida en salud preventiva, cuidado, vivienda adaptada, finanzas y ocio.', 'Growing, underserved demand in preventive health, care, adapted housing, finance and leisure.'),
      L('Las personas mayores también producen: el 23,8% de los dueños de empresas en Bogotá tiene 60+.', 'Older people also produce: 23.8% of business owners in Bogotá are 60+.')],
    neg: [L('Ofertas diseñadas "para jóvenes" pierden a un segmento con poder de compra.', 'Offers designed "for the young" lose a segment with purchasing power.'),
      L('El tamaño demográfico no equivale a demanda pagadora: hay que separar usuario, comprador y financiador.', 'Demographic size does not equal paying demand: user, buyer and payer must be separated.')],
    act: [L('Segmenta por autonomía, redes de apoyo e ingresos, no solo por edad.', 'Segment by autonomy, support networks and income, not just age.'),
      L('Adapta tu oferta actual (accesibilidad, servicio, canal) antes de crear una nueva.', 'Adapt your current offer (accessibility, service, channel) before creating a new one.'),
      L('Co-crea con otros sectores: las mejores soluciones combinan salud, tecnología, finanzas y cuidado.', 'Co-create with other sectors: the best solutions combine health, technology, finance and care.')],
    pyme: L('Revisa si tus clientes de 60+ pueden comprarte sin fricción: letra, tiempos, canal, acompañamiento. Ahí empieza tu oportunidad.', 'Check whether your 60+ customers can buy from you without friction: font size, timing, channel, support. That is where your opportunity starts.'),
    ex: [
      { n: 'Distilled Innovation × CCB · Economía Plateada', p: 'CO', t: L('Programa 2026 con autodiagnóstico de madurez y tres rutas (Explorar, Sofisticar, Innovar) para preparar a empresas de Bogotá–Región a crecer con la longevidad.', '2026 programme with a maturity self-assessment and three routes (Explore, Sophisticate, Innovate) to prepare Bogotá-Region companies to grow with longevity.'), s: 's60', di: true },
      { n: 'Cámara de Comercio de Bogotá · Clúster de Economía Plateada', p: 'CO', t: L('Lanzado en marzo de 2026: más de 1,2 millones de personas 60+ en Bogotá y potencial de más de 8.000 empresas relacionadas.', 'Launched in March 2026: over 1.2 million people aged 60+ in Bogotá and potential for over 8,000 related companies.'), s: 's57' },
      { n: 'AARP · Global Longevity Economy Outlook', p: 'Global', t: L('El gasto de la población 50+ pasaría de US$35 billones (2020) a US$96 billones (2050).', 'Spending by the 50+ population would grow from US$35 trillion (2020) to US$96 trillion (2050).'), s: 's56' },
      { n: 'DANE · Personas mayores en Colombia', p: 'CO', t: L('Unos 7,1 millones de personas de 60+ en 2021, el 13,9% de la población.', 'About 7.1 million people aged 60+ in 2021, 13.9% of the population.'), s: 's58' }
    ],
    geo: { na: 4, eu: 5, ap: 5, la: 3, co: 4 },
    geoNote: L('Más madura en Japón, Corea y Europa. En LatAm crece rápido; Bogotá ya la organiza como clúster.', 'Most mature in Japan, Korea and Europe. In LatAm it grows fast; Bogotá already organises it as a cluster.'),
    sc: { imp: 4.0, urg: 3.3, mad: 2.6 }
  },

  /* ===== FUERZA 3 ===== */
  {
    id: 't31', src: ['s6', 's11', 's38', 's18', 's49'], force: 3, code: '3.1',
    title: L('Globalización selectiva', 'Selective globalisation'),
    tag: L('Comercio fragmentado y alianzas por afinidad', 'Fragmented trade and alliances by affinity'),
    def: L('El comercio no se detiene, pero se reorganiza por bloques, afinidad política y seguridad de suministro. En febrero de 2026 la Corte Suprema de EE.UU. anuló los aranceles basados en la ley IEEPA, pero fueron reemplazados por otras herramientas (secciones 122 y 301). La tregua comercial EE.UU.–China vence en enero de 2027.',
      'Trade does not stop, but it reorganises by blocs, political affinity and supply security. In February 2026 the US Supreme Court struck down tariffs based on the IEEPA law, but they were replaced by other tools (Sections 122 and 301). The US–China trade truce expires in January 2027.'),
    lens: {
      g: L('Aranceles como herramienta política permanente; cadenas de suministro redundantes.', 'Tariffs as a permanent political tool; redundant supply chains.'),
      la: L('México capta la mayor parte del nearshoring; el impacto arancelario es limitado fuera de México y Brasil.', 'Mexico captures most nearshoring; tariff impact is limited outside Mexico and Brazil.'),
      co: L('Ganancia en servicios y talento (Bogotá, Medellín) más que en manufactura; Venezuela se reabre como mercado.', 'Gains in services and talent (Bogotá, Medellín) more than manufacturing; Venezuela reopens as a market.')
    },
    pos: [L('LatAm se posiciona como proveedor confiable y cercano de EE.UU.', 'LatAm positions itself as a reliable, nearby supplier to the US.'),
      L('Exportación de servicios basados en conocimiento con ventaja de huso horario.', 'Knowledge-based service exports with a time-zone advantage.')],
    neg: [L('Reglas cambiantes que encarecen la planeación y la inversión.', 'Shifting rules that make planning and investment costlier.'),
      L('Riesgo de nuevas guerras arancelarias en 2027 si la tregua EE.UU.–China no se renueva.', 'Risk of new tariff wars in 2027 if the US–China truce is not renewed.')],
    act: [L('Diversifica proveedores y mercados de destino: evita depender de un solo país.', 'Diversify suppliers and destination markets: avoid depending on a single country.'),
      L('Explora la exportación de servicios (tecnología, BPO, diseño) hacia Norteamérica.', 'Explore service exports (tech, BPO, design) to North America.'),
      L('Evalúa el mercado venezolano con socios locales y gestión de riesgo.', 'Assess the Venezuelan market with local partners and risk management.')],
    pyme: L('Identifica un segundo proveedor para tu insumo más crítico y un segundo mercado para tu producto estrella.', 'Identify a second supplier for your most critical input and a second market for your star product.'),
    ex: [
      { n: 'Learning Resources v. Trump', p: 'EE.UU. / US', t: L('Fallo 6–3 (feb. 2026): la IEEPA no autoriza al presidente a fijar aranceles.', '6–3 ruling (Feb 2026): IEEPA does not authorise the president to set tariffs.'), s: 's6' },
      { n: 'Comercio Colombia–Venezuela', p: 'CO · VE', t: L('Intercambio +21% entre enero y octubre de 2026 (~US$1.160 millones); 17 empresas retoman inversiones.', 'Trade +21% from January to October 2026 (~US$1.16 billion); 17 companies resume investments.'), s: 's11' },
      { n: 'Centros de datos en Querétaro', p: 'MX', t: L('El nearshoring y la IA concentran inversión en México; Colombia tiene 7,1% de los centros de datos de la región.', 'Nearshoring and AI concentrate investment in Mexico; Colombia has 7.1% of the region\'s data centres.'), s: 's18' }
    ],
    geo: { na: 5, eu: 4, ap: 5, la: 3, co: 3 },
    geoNote: L('Epicentro en EE.UU.–China. En LatAm, México es el gran ganador; Colombia gana en servicios y con Venezuela.', 'Epicentre in US–China. In LatAm, Mexico is the big winner; Colombia gains in services and with Venezuela.'),
    sc: { imp: 4.0, urg: 3.6, mad: 4.0 }
  },
  {
    id: 't32', src: ['s37', 's4', 's5', 's36', 's49', 's20', 's32', 's50'], force: 3, code: '3.2',
    title: L('Energía y teatros de guerra', 'Energy and theatres of war'),
    tag: L('El mayor choque petrolero registrado', 'The largest oil shock on record'),
    def: L('La disrupción del estrecho de Ormuz en 2026 es, según el Banco Mundial, el mayor choque del mercado petrolero de la historia: Brent alrededor de US$86 en 2026, con una baja esperada hacia US$64–70 en 2027 si los flujos se normalizan. A esto se suman la guerra en Ucrania, con treguas frágiles, y la tensión sobre Taiwán.',
      'The 2026 disruption of the Strait of Hormuz is, according to the World Bank, the largest oil-market shock in history: Brent around US$86 in 2026, expected to ease to US$64–70 in 2027 if flows normalise. Add the war in Ukraine, with fragile truces, and tension over Taiwan.'),
    lens: {
      g: L('La energía vuelve a ser variable geopolítica de primer orden e inflación importada.', 'Energy is again a first-order geopolitical variable and a source of imported inflation.'),
      la: L('Los exportadores de energía ganan ingresos; los importadores pagan más. La región queda por fuera del auge de inversión en IA.', 'Energy exporters gain revenue; importers pay more. The region misses out on the AI investment boom.'),
      co: L('Minería y petróleo crecieron 7,8% en el 3T; El Niño agrega riesgo energético interno en abril–mayo de 2027.', 'Mining and oil grew 7.8% in Q3; El Niño adds domestic energy risk in April–May 2027.')
    },
    pos: [L('Ingresos extraordinarios para la cadena de hidrocarburos y sus proveedores.', 'Windfall revenue for the hydrocarbon chain and its suppliers.'),
      L('Acelera la eficiencia energética y la generación propia (solar).', 'Speeds up energy efficiency and self-generation (solar).')],
    neg: [L('Costos de transporte, insumos y energía más altos y volátiles.', 'Higher and more volatile transport, input and energy costs.'),
      L('Escenarios extremos (recesión, racionamiento) más probables que antes.', 'Extreme scenarios (recession, rationing) more likely than before.')],
    act: [L('Modela tus costos con Brent a US$55, US$70 y US$90.', 'Model your costs with Brent at US$55, US$70 and US$90.'),
      L('Invierte en eficiencia y autogeneración antes del pico de El Niño.', 'Invest in efficiency and self-generation before El Niño peaks.'),
      L('Incluye cláusulas de ajuste por energía y transporte en tus contratos.', 'Include energy and freight adjustment clauses in your contracts.')],
    pyme: L('Revisa tu factura de energía: un diagnóstico de eficiencia o paneles solares se paga más rápido con tarifas altas.', 'Review your energy bill: an efficiency audit or solar panels pay back faster at high tariffs.'),
    ex: [
      { n: 'Banco Mundial · Commodity Markets Outlook', p: 'Global', t: L('Brent ~US$86 en 2026 y ~US$70 en 2027; riesgos al alza.', 'Brent ~US$86 in 2026 and ~US$70 in 2027; upside risks.'), s: 's4' },
      { n: 'Fitch', p: 'Golfo / Gulf', t: L('Las exportaciones del Golfo que evitan Ormuz pasarían de 45% a 65% en 2027.', 'Gulf exports bypassing Hormuz would rise from 45% to 65% in 2027.'), s: 's5' },
      { n: 'IDEAM · El Niño', p: 'CO', t: L('Se extendería hasta el primer semestre de 2027; abril–mayo es la prueba más exigente para el sistema eléctrico.', 'Expected to last into H1 2027; April–May is the toughest test for the power system.'), s: 's20' }
    ],
    geo: { na: 3, eu: 5, ap: 5, la: 3, co: 4 },
    geoNote: L('Mayor impacto en Europa y Asia (importadores). Colombia tiene doble exposición: petróleo y riesgo hídrico por El Niño.', 'Biggest impact on Europe and Asia (importers). Colombia has double exposure: oil and El Niño water risk.'),
    sc: { imp: 4.5, urg: 4.2, mad: 4.2 }
  },
  {
    id: 't33', src: ['s7', 's8', 's52', 's10', 's35', 's1', 's50'], force: 3, code: '3.3',
    title: L('El regreso del dinero caro', 'The return of expensive money'),
    tag: L('Tasas al alza e inflación pegajosa', 'Rising rates and sticky inflation'),
    def: L('Contra lo que se esperaba a inicios de 2026, los bancos centrales volvieron a subir tasas. La Reserva Federal subió a 4,00–4,25% en diciembre de 2026 y anticipa más alzas en 2027. En Colombia, el Banco de la República subió a 12,5% con una junta dividida, ante una inflación de 6,6% en noviembre y expectativas de 5,3% para 2027.',
      'Contrary to early-2026 expectations, central banks went back to raising rates. The Federal Reserve hiked to 4.00–4.25% in December 2026 and signals more hikes in 2027. In Colombia, the central bank raised to 12.5% with a split board, facing 6.6% inflation in November and 5.3% expectations for 2027.'),
    lens: {
      g: L('Crédito global encarecido, en parte por la enorme demanda de deuda para infraestructura de IA.', 'Global credit is costlier, partly due to huge debt demand for AI infrastructure.'),
      la: L('Primas de riesgo más altas frenan la apreciación de las monedas y la inversión.', 'Higher risk premiums curb currency appreciation and investment.'),
      co: L('Tasa de 12,5%, dólar cerca de $3.450 y un salario mínimo +10,1% que presiona precios en 2027.', 'A 12.5% rate, the dollar near COP 3,450 and a +10.1% minimum wage pressuring prices in 2027.')
    },
    pos: [L('Premia a empresas con caja, bajo endeudamiento y buena rotación de capital de trabajo.', 'Rewards companies with cash, low debt and fast working-capital turnover.'),
      L('Oportunidades de adquisición de activos a buen precio.', 'Opportunities to acquire assets at good prices.')],
    neg: [L('Encarece la inversión y el crédito de consumo: frena el gasto discrecional.', 'Makes investment and consumer credit costlier: slows discretionary spending.'),
      L('PyMEs con deuda de corto plazo bajo presión de liquidez.', 'SMEs with short-term debt under liquidity pressure.')],
    act: [L('Reduce días de inventario y de cartera: el capital de trabajo es la financiación más barata.', 'Cut inventory and receivable days: working capital is the cheapest funding.'),
      L('Cubre tu exposición cambiaria si importas o exportas.', 'Hedge your FX exposure if you import or export.'),
      L('Prioriza inversiones con retorno en menos de 18 meses.', 'Prioritise investments with payback under 18 months.')],
    pyme: L('Haz un flujo de caja semanal a 13 semanas. Con tasas de 12,5%, cada día de cartera cuenta.', 'Build a 13-week weekly cash-flow forecast. At 12.5% rates, every day of receivables counts.'),
    ex: [
      { n: 'Reserva Federal', p: 'EE.UU. / US', t: L('Segunda alza de 2026 (dic. 9) a 4,00–4,25%; las proyecciones apuntan a más alzas en 2027.', 'Second hike of 2026 (Dec 9) to 4.00–4.25%; projections point to more hikes in 2027.'), s: 's7' },
      { n: 'Banco de la República', p: 'CO', t: L('Alza a 12,5% el 18 de diciembre (4 votos a favor, 2 por mantener, 1 por bajar).', 'Hike to 12.5% on 18 December (4 votes for, 2 to hold, 1 to cut).'), s: 's8' },
      { n: 'Salario mínimo 2027', p: 'CO', t: L('+10,1% a $1.927.746 (Decreto 1985 de 2026), acordado entre gobierno, empresarios y centrales.', '+10.1% to COP 1,927,746 (Decree 1985 of 2026), agreed by government, employers and unions.'), s: 's10' }
    ],
    geo: { na: 4, eu: 4, ap: 2, la: 5, co: 5 },
    geoNote: L('Las tasas reales más altas están en América Latina; Colombia y Brasil, entre las más restrictivas.', 'The highest real rates are in Latin America; Colombia and Brazil are among the most restrictive.'),
    sc: { imp: 4.4, urg: 4.6, mad: 4.5 }
  },
  {
    id: 't34', src: ['s54', 's15', 's53', 's32', 's3', 's2', 's51', 's33'], force: 3, code: '3.4',
    title: L('Colombia: ajuste y nuevo ciclo', 'Colombia: adjustment and a new cycle'),
    tag: L('Austeridad fiscal, nuevo gobierno y recuperación a media marcha', 'Fiscal austerity, a new government and a half-speed recovery'),
    def: L('El gobierno de Abelardo de la Espriella (desde el 7 de agosto de 2026) sancionó la Ley de Rescate Económico (Ley 2646 de 2026): facultades extraordinarias por seis meses, recorte de gasto, fin del impuesto al patrimonio desde 2027 y una mejora fiscal estimada de $42,2 billones (~2% del PIB). La economía creció apenas 0,5% en el tercer trimestre y cerraría 2027 entre 2,0% y 2,3%.',
      'The government of Abelardo de la Espriella (since 7 August 2026) enacted the Economic Rescue Law (Law 2646 of 2026): extraordinary powers for six months, spending cuts, an end to the wealth tax from 2027 and an estimated fiscal improvement of COP 42.2 trillion (~2% of GDP). The economy grew only 0.5% in Q3 and would close 2027 between 2.0% and 2.3%.'),
    lens: {
      g: L('Los inversionistas premian la disciplina fiscal, pero castigan la incertidumbre jurídica.', 'Investors reward fiscal discipline but punish legal uncertainty.'),
      la: L('La región crece 2,4% en 2027 (CEPAL), insuficiente para salir de la "trampa de baja capacidad para crecer".', 'The region grows 2.4% in 2027 (ECLAC), not enough to escape the "low growth-capacity trap".'),
      co: L('Menos contratación pública, más espacio a la inversión privada; elecciones regionales el 31 de octubre de 2027.', 'Less public contracting, more room for private investment; regional elections on 31 October 2027.')
    },
    pos: [L('Mejora de la confianza inversionista y posible reducción de primas de riesgo.', 'Improved investor confidence and possible lower risk premiums.'),
      L('Incentivos para proyectos de inversión (régimen RUGE) e infraestructura.', 'Incentives for investment projects (RUGE regime) and infrastructure.')],
    neg: [L('Recorte de gasto público: menos contratos de prestación de servicios (a la mitad en 2027).', 'Public spending cuts: fewer service contracts (halved in 2027).'),
      L('Riesgo de que la Corte Constitucional modifique la ley y de que el ajuste sea insuficiente (Moody\'s, CARF).', 'Risk that the Constitutional Court modifies the law and that the adjustment falls short (Moody\'s, CARF).')],
    act: [L('Si dependes del Estado como cliente, diversifica hacia clientes privados ya.', 'If you depend on the state as a client, diversify to private clients now.'),
      L('Revisa el impacto tributario de la nueva ley en tu estructura (renta, IVA, consumo).', 'Review the new law\'s tax impact on your structure (income, VAT, consumption).'),
      L('Ajusta precios y costos laborales al salario mínimo +10,1% desde enero.', 'Adjust prices and labour costs to the +10.1% minimum wage from January.')],
    pyme: L('Calcula hoy cuánto sube tu nómina en 2027 con el +10,1% y el auxilio de transporte +18,1%, y decide cómo lo vas a compensar.', 'Calculate today how much your payroll rises in 2027 with +10.1% wages and +18.1% transport allowance, and decide how you will offset it.'),
    ex: [
      { n: 'Ley 2646 de 2026 · Rescate Económico', p: 'CO', t: L('Sancionada el 24 de diciembre: mejora fiscal estimada de $42,2 billones en 2027.', 'Enacted 24 December: estimated fiscal improvement of COP 42.2 trillion in 2027.'), s: 's15' },
      { n: 'DANE · PIB 3T 2026', p: 'CO', t: L('+0,5% anual (el dato más débil en dos años y medio); agro −6,7%, minería +7,8%.', '+0.5% year on year (weakest in two and a half years); agriculture −6.7%, mining +7.8%.'), s: 's32' },
      { n: 'Remesas', p: 'CO', t: L('US$13.098 millones en 2025, más que las exportaciones de petróleo: sostienen el consumo de los hogares.', 'US$13.1 billion in 2025, more than oil exports: they sustain household consumption.'), s: 's33' }
    ],
    geo: { na: 1, eu: 1, ap: 1, la: 3, co: 5 },
    geoNote: L('Tendencia propia de Colombia, con eco regional en otros procesos de ajuste fiscal.', 'A Colombia-specific trend, echoed regionally in other fiscal adjustments.'),
    sc: { imp: 4.2, urg: 4.8, mad: 3.5 }
  },

  /* ===== FUERZA 4 ===== */
  {
    id: 't41', src: ['s20', 's33', 's32', 's19', 's4'], force: 4, code: '4.1',
    title: L('El proveedor resiliente manda', 'The resilient supplier rules'),
    tag: L('Poder de negociación de proveedores ↑', 'Supplier bargaining power ↑'),
    def: L('El clima extremo rompe la estacionalidad, la energía se encarece y la trazabilidad se vuelve obligatoria. Los proveedores con cercanía regional, logística confiable y datos de origen ganan poder de negociación. Comprar barato ya no basta: hay que comprar seguro.',
      'Extreme weather breaks seasonality, energy gets costlier and traceability becomes mandatory. Suppliers with regional proximity, reliable logistics and origin data gain bargaining power. Buying cheap is no longer enough: you have to buy safe.'),
    lens: {
      g: L('Las cadenas pasan de "justo a tiempo" a "por si acaso": más inventario de seguridad y proveedores redundantes.', 'Chains move from "just in time" to "just in case": more safety stock and redundant suppliers.'),
      la: L('La oferta agroindustrial y verde de la región gana valor estratégico.', 'The region\'s agro-industrial and green supply gains strategic value.'),
      co: L('El agro cayó 6,7% en el 3T y las exportaciones de café −10%: el clima y el tipo de cambio pegan en origen.', 'Agriculture fell 6.7% in Q3 and coffee exports −10%: weather and the exchange rate hit at the source.')
    },
    pos: [L('Proveedores locales con trazabilidad pueden subir precios y firmar contratos más largos.', 'Local suppliers with traceability can raise prices and sign longer contracts.'),
      L('Oportunidad para integrarse hacia atrás o hacer alianzas con proveedores clave.', 'Opportunity to integrate backwards or partner with key suppliers.')],
    neg: [L('Mayor costo y volatilidad de insumos para compradores sin poder.', 'Higher input cost and volatility for buyers without leverage.'),
      L('Riesgo de desabastecimiento por eventos climáticos.', 'Shortage risk from weather events.')],
    act: [L('Clasifica tus proveedores por criticidad y riesgo climático; asegura alternativas.', 'Rank suppliers by criticality and weather risk; secure alternatives.'),
      L('Firma acuerdos de largo plazo con precios indexados en insumos clave.', 'Sign long-term agreements with indexed prices for key inputs.'),
      L('Si eres proveedor, invierte en trazabilidad y úsala para negociar mejor.', 'If you are a supplier, invest in traceability and use it to negotiate better.')],
    pyme: L('Si eres proveedor de una gran empresa, documenta tu origen y tu capacidad: hoy eso vale más que un descuento.', 'If you supply a large company, document your origin and capacity: today that is worth more than a discount.'),
    ex: [
      { n: 'Exportaciones de café', p: 'CO', t: L('−10% entre enero y septiembre de 2026, presionadas por la revaluación del peso y el clima.', '−10% from January to September 2026, pressured by peso appreciation and weather.'), s: 's33' },
      { n: 'Plan Energía YA', p: 'CO', t: L('El gobierno sostiene medidas de ahorro de agua, energía y gas ante El Niño.', 'The government maintains water, power and gas saving measures due to El Niño.'), s: 's20' },
      { n: 'Ormuz y fletes', p: 'Global', t: L('El choque energético encarece transporte e insumos en todas las cadenas.', 'The energy shock raises transport and input costs across all chains.'), s: 's4' }
    ],
    geo: { na: 3, eu: 4, ap: 4, la: 4, co: 4 },
    geoNote: L('Más fuerte en cadenas agroalimentarias y energéticas expuestas al clima: América Latina, Europa y Asia.', 'Strongest in weather-exposed agri-food and energy chains: Latin America, Europe and Asia.'),
    sc: { imp: 3.8, urg: 3.9, mad: 3.7 }
  },
  {
    id: 't42', src: ['s26', 's13', 's9'], force: 4, code: '4.2',
    title: L('Sustitutos algorítmicos', 'Algorithmic substitutes'),
    tag: L('Amenaza de sustitutos ↑', 'Threat of substitutes ↑'),
    def: L('Los sustitutos ya no son solo otros productos: son marcas propias que imitan al líder a menor precio, agentes de IA que cambian de marca de forma automática y experiencias que compiten por el mismo presupuesto. Una marca sin diferenciación real es reemplazable en un clic.',
      'Substitutes are no longer just other products: they are private labels that copy the leader at lower prices, AI agents that switch brands automatically, and experiences competing for the same budget. A brand without real differentiation is replaceable in one click.'),
    lens: {
      g: L('La comparación automática de valor desplaza la lealtad de marca.', 'Automatic value comparison displaces brand loyalty.'),
      la: L('Las plataformas regionales controlan qué alternativas ve el consumidor.', 'Regional platforms control which alternatives consumers see.'),
      co: L('Las marcas propias del hard discount ya representan hasta el 80% de las ventas en algunas cadenas.', 'Hard-discount private labels already make up to 80% of sales in some chains.')
    },
    pos: [L('Oportunidad para retadores que ofrecen igual calidad a menor precio.', 'Opportunity for challengers offering the same quality at a lower price.'),
      L('Obliga a innovar de verdad y a construir diferenciación defendible.', 'Forces real innovation and defensible differentiation.')],
    neg: [L('Erosión de márgenes en categorías commoditizadas.', 'Margin erosion in commoditised categories.'),
      L('Pérdida de control sobre la relación con el cliente final.', 'Loss of control over the end-customer relationship.')],
    act: [L('Identifica qué parte de tu oferta es copiable y cuál no; invierte en la segunda.', 'Identify which part of your offer can be copied and which cannot; invest in the latter.'),
      L('Construye relación directa con el cliente (servicio, comunidad, suscripción).', 'Build a direct customer relationship (service, community, subscription).'),
      L('Monitorea cómo te comparan los agentes de IA frente a tus sustitutos.', 'Monitor how AI agents compare you against your substitutes.')],
    pyme: L('Pregúntale a un asistente de IA por "la mejor opción" en tu categoría y mira si apareces. Si no, ese es tu plan de trabajo.', 'Ask an AI assistant for "the best option" in your category and see if you appear. If not, that is your work plan.'),
    ex: [
      { n: 'D1', p: 'CO', t: L('Marcas propias de hasta el 80% de la facturación: el sustituto vive dentro del canal.', 'Private labels up to 80% of turnover: the substitute lives inside the channel.'), s: 's26' },
      { n: 'Agente de Mercado Libre', p: 'LatAm', t: L('El agente de la plataforma decide qué alternativas recomienda al comprador.', 'The platform\'s agent decides which alternatives to recommend to the buyer.'), s: 's13' },
      { n: 'Euromonitor', p: 'Global', t: L('Solo el 19% confía plenamente en la IA para compras, pero el 81% ya la usa: la sustitución ocurre igual.', 'Only 19% fully trust AI for shopping, but 81% already use it: substitution happens anyway.'), s: 's9' }
    ],
    geo: { na: 4, eu: 4, ap: 4, la: 4, co: 5 },
    geoNote: L('Colombia combina dos sustitutos fuertes a la vez: hard discount dominante y plataformas digitales.', 'Colombia combines two strong substitutes at once: dominant hard discount and digital platforms.'),
    sc: { imp: 4.2, urg: 4.0, mad: 3.2 }
  },
  {
    id: 't43', src: ['s30', 's17', 's34', 's8'], force: 4, code: '4.3',
    title: L('Nuevas barreras de entrada', 'New barriers to entry'),
    tag: L('Datos, cumplimiento y legibilidad algorítmica', 'Data, compliance and algorithmic readability'),
    def: L('Las barreras ya no son solo de capital físico. Ahora pesan los datos propios, la capacidad de cumplir regulación (IA, datos, trazabilidad) y ser legible para los algoritmos que deciden la visibilidad. Al mismo tiempo, la infraestructura digital pública (Bre-B, plataformas) baja las barreras de distribución.',
      'Barriers are no longer just physical capital. Own data, the ability to comply with regulation (AI, data, traceability) and being readable by the algorithms that decide visibility now carry weight. At the same time, public digital infrastructure (Bre-B, platforms) lowers distribution barriers.'),
    lens: {
      g: L('Escala de datos y cumplimiento favorecen a los incumbentes grandes.', 'Data scale and compliance favour large incumbents.'),
      la: L('El costo de capital alto (tasas reales elevadas) frena a los nuevos entrantes intensivos en activos.', 'High cost of capital (high real rates) holds back asset-heavy new entrants.'),
      co: L('Con tasa de 12,5%, entrar con activos es caro; entrar con modelos digitales y alianzas es más viable.', 'At a 12.5% rate, entering with assets is expensive; entering with digital models and partnerships is more viable.')
    },
    pos: [L('Barreras más bajas para modelos ligeros en activos y apalancados en plataformas.', 'Lower barriers for asset-light, platform-leveraged models.'),
      L('Quien domina el dato y el cumplimiento construye un foso defendible.', 'Whoever masters data and compliance builds a defensible moat.')],
    neg: [L('Costos fijos de cumplimiento que dificultan escalar a las PyMEs.', 'Fixed compliance costs that make it harder for SMEs to scale.'),
      L('Dependencia de plataformas que pueden cambiar las reglas.', 'Dependence on platforms that can change the rules.')],
    act: [L('Convierte tus datos de clientes y operación en un activo ordenado y explotable.', 'Turn your customer and operations data into an organised, usable asset.'),
      L('Usa la infraestructura pública y las plataformas para entrar sin activos pesados.', 'Use public infrastructure and platforms to enter without heavy assets.'),
      L('Trata el cumplimiento como capacidad competitiva, no como trámite.', 'Treat compliance as a competitive capability, not paperwork.')],
    pyme: L('Entra a nuevos mercados aliado con quien ya tiene la distribución, en vez de construirla tú.', 'Enter new markets by partnering with whoever already has distribution, rather than building it yourself.'),
    ex: [
      { n: 'Bre-B', p: 'CO', t: L('245 entidades conectadas (antes ~25): la infraestructura pública abrió el mercado de pagos.', '245 connected institutions (previously ~25): public infrastructure opened the payments market.'), s: 's30' },
      { n: 'Brasil · PL 2338', p: 'BR', t: L('Multas calculadas sobre ingresos globales: el cumplimiento como barrera.', 'Fines calculated on global revenue: compliance as a barrier.'), s: 's17' },
      { n: 'Adopción de IA en Colombia', p: 'CO', t: L('42% de las empresas usa IA (40% de las PyMEs), pero solo 18% tiene estrategia integral.', '42% of companies use AI (40% of SMEs), but only 18% have a full strategy.'), s: 's34' }
    ],
    geo: { na: 4, eu: 5, ap: 4, la: 3, co: 3 },
    geoNote: L('Europa (regulación) y EE.UU. (datos y plataformas) son donde más pesan las nuevas barreras.', 'Europe (regulation) and the US (data and platforms) are where the new barriers weigh most.'),
    sc: { imp: 3.6, urg: 3.2, mad: 2.8 }
  },
  {
    id: 't44', src: ['s27', 's28', 's26'], force: 4, code: '4.4',
    title: L('Comprador poderoso, rivalidad máxima', 'Powerful buyer, maximum rivalry'),
    tag: L('Poder del comprador ↑ · Rivalidad ↑', 'Buyer power ↑ · Rivalry ↑'),
    def: L('El consumidor y el distribuidor concentran el poder: el primero exige transparencia total y cero fricción, y el segundo (cadenas de descuento, plataformas) controla el acceso al cliente. La competencia directa se intensifica en precio y disponibilidad en mercados que crecen poco.',
      'Consumers and distributors concentrate power: the former demand total transparency and zero friction, and the latter (discount chains, platforms) control access to customers. Direct competition intensifies on price and availability in markets that grow slowly.'),
    lens: {
      g: L('Con poco crecimiento, ganar significa quitarle participación a otro.', 'With little growth, winning means taking share from someone else.'),
      la: L('Carritos más cortos y planeados: el comprador elige menos marcas y compara más.', 'Shorter, more planned baskets: buyers choose fewer brands and compare more.'),
      co: L('La expansión del descuento y las superapps concentra la distribución en pocos actores.', 'Discount expansion and super-apps concentrate distribution in a few players.')
    },
    pos: [L('Empresas eficientes ganan participación frente a competidores débiles.', 'Efficient companies gain share from weaker rivals.'),
      L('Consolidación: oportunidades de fusiones y adquisiciones.', 'Consolidation: merger and acquisition opportunities.')],
    neg: [L('Guerras de precio que destruyen el margen de toda la categoría.', 'Price wars that destroy margin for the whole category.'),
      L('Dependencia de pocos clientes grandes con alto poder de negociación.', 'Dependence on a few large customers with high bargaining power.')],
    act: [L('Ningún cliente debería pesar más del 25% de tus ventas: diversifica canales.', 'No customer should exceed 25% of your sales: diversify channels.'),
      L('Compite en costo de servicio y disponibilidad, no solo en precio.', 'Compete on cost to serve and availability, not just price.'),
      L('Busca consolidación inteligente: alianzas, compras o fusiones con competidores complementarios.', 'Seek smart consolidation: alliances, acquisitions or mergers with complementary competitors.')],
    pyme: L('Calcula la rentabilidad por cliente y por canal. Muchas PyMEs descubren que su cliente más grande es el menos rentable.', 'Calculate profitability by customer and by channel. Many SMEs discover their biggest customer is the least profitable.'),
    ex: [
      { n: 'Tiendas Ara', p: 'CO', t: L('225 tiendas abiertas en 2025 y 1.708 a mitad de 2026: el canal crece y negocia con fuerza.', '225 stores opened in 2025 and 1,708 by mid-2026: the channel grows and negotiates hard.'), s: 's27' },
      { n: 'Kantar', p: 'LatAm', t: L('3,4% menos elecciones de marca por comprador: la batalla es por un lugar en un carrito más corto.', '3.4% fewer brand choices per shopper: the battle is for a spot in a shorter basket.'), s: 's28' },
      { n: 'Hard discount', p: 'CO', t: L('Ya explica el 20,4% de las ventas del retail (NielsenIQ): pocos canales concentran el acceso al comprador.', 'Already 20.4% of retail sales (NielsenIQ): a few channels concentrate access to the shopper.'), s: 's26' }
    ],
    geo: { na: 4, eu: 4, ap: 4, la: 5, co: 5 },
    geoNote: L('Más intenso en mercados de bajo crecimiento y alta concentración del canal, como Colombia.', 'Most intense in low-growth markets with high channel concentration, like Colombia.'),
    sc: { imp: 4.0, urg: 4.1, mad: 4.1 }
  }
];

/* ---------- Datos de gráficas ---------- */
export const DATA = {
  growth: { // % PIB real
    imf: { label: 'FMI · WEO oct. 2026', world: [3.1, 3.4], latam: [2.3, 2.5], col: [2.2, 2.3] },
    cepal: { label: 'CEPAL · Balance Preliminar dic. 2026', world: [null, null], latam: [1.9, 2.4], col: [2.1, 2.0] }
  },
  brent: [ // US$/barril 2027
    { k: L('Banco Mundial 2026 (prom.)', 'World Bank 2026 (avg.)'), v: 86, y: 2026 },
    { k: L('Vanda · Ormuz estancado', 'Vanda · Hormuz deadlocked'), v: 85, y: 2027 },
    { k: L('Banco Mundial 2027', 'World Bank 2027'), v: 70, y: 2027 },
    { k: L('EIA 2027', 'EIA 2027'), v: 64, y: 2027 },
    { k: L('Fitch · escenario bajo', 'Fitch · low case'), v: 55, y: 2027 }
  ],
  rates: [
    { k: L('Tasa Fed (punto medio)', 'Fed rate (midpoint)'), v: 4.125 },
    { k: L('Tasa Banco de la República', 'Colombia policy rate'), v: 12.5 },
    { k: L('Inflación Colombia nov. 2026', 'Colombia inflation Nov 2026'), v: 6.6 },
    { k: L('Inflación básica Colombia', 'Colombia core inflation'), v: 5.9 },
    { k: L('Expectativa inflación 2027', '2027 inflation expectation'), v: 5.3 }
  ],
  fmcg: { spend: 6.6, vol: 1.4 },
  fx2025: [ // US$ millones, 2025
    { k: L('Remesas', 'Remittances'), v: 13098 },
    { k: L('Petróleo', 'Oil'), v: 12476 },
    { k: L('Café', 'Coffee'), v: 5788 },
    { k: L('Carbón', 'Coal'), v: 4902 }
  ],
  breb: { labels: ['oct-25', 'ene-26', 'abr-26', 'oct-26'], tx: [0, 103, 670, 1796], users: [null, null, 34.9, 36.1] },
  ai: { labels: [L('Empresas', 'Companies'), L('PyMEs', 'SMEs')], y2025: [34, 33], y2026: [42, 40], strategy: 18 },
  porter: {
    axes: [L('Poder proveedores', 'Supplier power'), L('Amenaza sustitutos', 'Threat of substitutes'), L('Nuevos entrantes', 'New entrants'), L('Poder compradores', 'Buyer power'), L('Rivalidad', 'Rivalry')],
    y2025: [3.0, 3.0, 3.0, 3.5, 3.5],
    y2027: [4.0, 4.5, 3.0, 4.5, 4.5]
  }
};

/* ---------- Escenarios 2027 (juicio Distilled) ---------- */
export const SCENARIOS = [
  { id: 'base', p: 55, color: '#469DE6',
    name: L('Base · Navegar en neblina', 'Base · Navigating fog'),
    d: L('Ormuz se normaliza de forma gradual, la Fed sube una o dos veces más y la Ley de Rescate sobrevive en lo esencial. Colombia crece entre 2,0% y 2,3%, con inflación cediendo hacia 5,0–5,5% y un dólar entre $3.400 y $3.600.',
      'Hormuz normalises gradually, the Fed hikes once or twice more and the Rescue Law survives in essence. Colombia grows 2.0–2.3%, with inflation easing to 5.0–5.5% and the dollar at COP 3,400–3,600.'),
    kpi: { brent: '65–75', gdp: '2,0–2,3%', inf: '5,0–5,5%', fx: '3.400–3.600' } },
  { id: 'bear', p: 25, color: '#FECB28',
    name: L('Bajista · Tormenta perfecta', 'Bear · Perfect storm'),
    d: L('Se reactiva la disrupción en Ormuz, se rompe la tregua EE.UU.–China y El Niño obliga a racionar energía en abril–mayo. Colombia crece menos de 1,5%, la inflación se queda sobre 6% y el dólar supera $3.800.',
      'Hormuz disruption flares again, the US–China truce breaks and El Niño forces power rationing in April–May. Colombia grows below 1.5%, inflation stays above 6% and the dollar tops COP 3,800.'),
    kpi: { brent: '>90', gdp: '<1,5%', inf: '>6%', fx: '>3.800' } },
  { id: 'bull', p: 20, color: '#00FFCC',
    name: L('Alcista · Ventana de oportunidad', 'Bull · Window of opportunity'),
    d: L('Flujos de petróleo normales, la Fed hace una pausa, la reapertura de Venezuela se acelera y la confianza inversionista mejora con el ajuste fiscal. Colombia crece cerca de 2,8%, con inflación hacia 4,5% y dólar por debajo de $3.350.',
      'Normal oil flows, the Fed pauses, Venezuela\'s reopening accelerates and investor confidence improves with the fiscal adjustment. Colombia grows near 2.8%, with inflation toward 4.5% and the dollar below COP 3,350.'),
    kpi: { brent: '<60', gdp: '~2,8%', inf: '~4,5%', fx: '<3.350' } }
];

/* ---------- Rutas de crecimiento ---------- */
export const ROUTES = [
  { id: 'r1', n: 1, trends: ['t13', 't42', 't43'], attr: 4.6, ease: 3.8, size: 4.5,
    name: L('Hazte legible para las máquinas', 'Become machine-readable'),
    what: L('Estructura datos, fichas, precios y disponibilidad para que agentes de IA y buscadores te encuentren y te recomienden.', 'Structure data, listings, prices and availability so AI agents and search engines find and recommend you.'),
    first: L('Auditoría de catálogo en 30 días: atributos, fotos, precios, reseñas y stock.', '30-day catalogue audit: attributes, photos, prices, reviews and stock.') },
  { id: 'r2', n: 2, trends: ['t11', 't12'], attr: 4.4, ease: 4.4, size: 4.2,
    name: L('Vende certeza, no promesas', 'Sell certainty, not promises'),
    what: L('Reemplaza el marketing aspiracional por pruebas verificables: garantías, disponibilidad, precio transparente y comunidad.', 'Replace aspirational marketing with verifiable proof: guarantees, availability, transparent pricing and community.'),
    first: L('Define tres promesas medibles y publícalas con su indicador.', 'Define three measurable promises and publish them with their metric.') },
  { id: 'r3', n: 3, trends: ['t21', 't22', 't25'], attr: 4.0, ease: 3.6, size: 3.8,
    name: L('Diseña ocasiones, no solo productos', 'Design occasions, not just products'),
    what: L('Formatos compactos, premium accesible y experiencias: crece en valor por ocasión aunque el volumen no crezca.', 'Compact formats, affordable premium and experiences: grow value per occasion even if volume does not grow.'),
    first: L('Mapea cinco ocasiones de consumo y lanza un piloto para la más rentable.', 'Map five consumption occasions and pilot the most profitable one.') },
  { id: 'r4', n: 4, trends: ['t23', 't24'], attr: 3.8, ease: 3.0, size: 3.4,
    name: L('Monetiza datos y audiencias', 'Monetise data and audiences'),
    what: L('Datos propios con consentimiento, pagos inmediatos integrados y alianzas de commerce media como nuevas fuentes de ingreso.', 'Consented first-party data, embedded instant payments and commerce-media partnerships as new revenue sources.'),
    first: L('Unifica tu base de clientes y activa el cobro con Bre-B en todos los canales.', 'Unify your customer base and enable Bre-B collection across all channels.') },
  { id: 'r5', n: 5, trends: ['t32', 't33', 't34', 't41'], attr: 4.2, ease: 4.2, size: 4.8,
    name: L('Blinda el margen con agilidad', 'Shield margins with agility'),
    what: L('Inventarios, mermas, cobertura cambiaria, eficiencia energética y contratos indexados ante un año volátil.', 'Inventory, shrinkage, FX hedging, energy efficiency and indexed contracts for a volatile year.'),
    first: L('Flujo de caja a 13 semanas y prueba de estrés con tres escenarios.', '13-week cash flow and a stress test with three scenarios.') },
  { id: 'r6', n: 6, trends: ['t31', 't14', 't44'], attr: 3.9, ease: 2.8, size: 3.6,
    name: L('Diversifica mercados y canales', 'Diversify markets and channels'),
    what: L('Venezuela, nearshoring de servicios, exportaciones con trazabilidad y canales que reduzcan la dependencia de pocos clientes.', 'Venezuela, nearshore services, traceable exports and channels that reduce dependence on a few customers.'),
    first: L('Evalúa un mercado nuevo y un canal nuevo con un piloto de 90 días.', 'Assess one new market and one new channel with a 90-day pilot.') }
];

/* ---------- Calendario de señales 2027 ---------- */
export const SIGNALS = [
  { m: 1, d: L('1 ene', 'Jan 1'), t: L('Entra en vigor el salario mínimo +10,1% y el fin del impuesto al patrimonio.', 'Minimum wage +10.1% and end of wealth tax take effect.'), f: 3, s: 's10' },
  { m: 1, d: L('Ene', 'Jan'), t: L('Vence la tregua comercial EE.UU.–China.', 'US–China trade truce expires.'), f: 3, s: 's49' },
  { m: 2, d: L('Feb', 'Feb'), t: L('Votación del marco de IA en la Cámara de Brasil (PL 2338).', 'Brazil\'s Chamber votes on its AI framework (PL 2338).'), f: 1, s: 's17' },
  { m: 4, d: L('Abr–May', 'Apr–May'), t: L('Prueba crítica del sistema eléctrico colombiano por El Niño.', 'Critical test for Colombia\'s power system due to El Niño.'), f: 3, s: 's20' },
  { m: 6, d: L('Jun', 'Jun'), t: L('Terminan las facultades extraordinarias de la Ley de Rescate (6 meses).', 'Rescue Law extraordinary powers end (6 months).'), f: 3, s: 's15' },
  { m: 8, d: L('1 ago', 'Aug 1'), t: L('Centenario del Ejército Popular de Liberación: punto de tensión sobre Taiwán.', 'People\'s Liberation Army centenary: a tension point over Taiwan.'), f: 3, s: 's49' },
  { m: 10, d: L('31 oct', 'Oct 31'), t: L('Elecciones regionales en Colombia: gobernadores, alcaldes, asambleas y concejos 2028–2031.', 'Regional elections in Colombia: governors, mayors, assemblies and councils for 2028–2031.'), f: 3, s: 's51' },
  { m: 10, d: L('Otoño', 'Autumn'), t: L('XXI Congreso del Partido Comunista de China.', '21st Congress of the Chinese Communist Party.'), f: 3, s: 's49' },
  { m: 12, d: L('2 dic', 'Dec 2'), t: L('Obligaciones de alto riesgo de la Ley de IA de la UE (Anexo III).', 'EU AI Act high-risk obligations (Annex III).'), f: 1, s: 's16' }
];

/* ---------- Fuentes ---------- */
export const SOURCES = {
  s1: ['FMI · Perspectivas de la economía mundial, oct. 2026 (cobertura)', 'https://www.intellinews.com/imf-cuts-2026-global-growth-forecast-sees-latin-america-holding-steady-at-2-4-453689/'],
  s2: ['FMI · Colombia por debajo del promedio regional (oct. 2026)', 'https://colombiaone.com/2026/10/13/imf-colombia-growth-latin-america/'],
  s3: ['CEPAL · Balance Preliminar de las Economías de ALC 2026', 'https://www.cepal.org/sites/default/files/infographic/files/onepager_bp2026.pdf'],
  s4: ['Banco Mundial · Strait of Hormuz disruption sends oil prices surging', 'https://blogs.worldbank.org/en/opendata/strait-of-hormuz-disruption-sends-oil-prices-surging'],
  s5: ['Proyecciones de bancos para el petróleo en 2027 (Fitch, Goldman Sachs)', 'https://www.world-today-news.com/wall-street-banks-forecast-prices-fall-2027-middle-east/'],
  s6: ['Inter-American Dialogue · Where does the Supreme Court ruling leave tariffs?', 'https://thedialogue.org/analysis/where-does-the-u-s-supreme-courts-ruling-leave-tariffs'],
  s7: ['Fed sube tasas y anticipa alzas en 2027 (dic. 2026)', 'https://www.wealthmanagement.com/fixed-income/fed-raises-rates-projects-two-additional-hikes-in-2027'],
  s8: ['Banco de la República · Decisión de la Junta, dic. 2026', 'https://www.banrep.gov.co/en/news/board-directors/december-2026'],
  s9: ['Euromonitor · Top Global Consumer Trends 2027', 'https://www.euromonitor.com/newsroom/press-releases/november-2026/tendencias-globales-de-consumo-en-2027'],
  s10: ['La República · Decreto del salario mínimo 2027 (+10,1%)', 'https://www.larepublica.co/economia/gobierno-oficializo-mediante-decreto-el-aumento-de-10-1-del-salario-minimo-4553929'],
  s11: ['Cámara Colombo Venezolana · Perspectivas 2027', 'https://comvenezuela.com/camara-colombo-venezolana-preve-un-2027-de-consolidacion-del-comercio-y-la-inversion-con-venezuela/'],
  s12: ['Balloon Group · Agentic commerce: ACP, UCP y qué hacer en LATAM', 'https://www.balloon-group.com/en/blog/agentic-commerce-acp-ucp-latam/'],
  s13: ['El Fondo · MercadoLibre bloquea agentes de IA externos', 'https://www.el-fondo.com/en/news/mercadolibre-blocks-ai-agents-from-openai-anthropic-and-amazon'],
  s14: ['La Nación · La IA abre una nueva batalla por las compras online', 'https://www.lanacion.com.ar/economia/la-inteligencia-artificial-abre-una-nueva-batalla-por-el-negocio-de-las-compras-online-nid09122026/'],
  s15: ['Infobae · Ley de Rescate Económico proyecta mejora fiscal de $42,2 billones', 'https://www.infobae.com/colombia/2026/12/25/ley-de-rescate-economico-sancionada-por-el-presidente-de-la-espriella-proyecta-una-mejora-fiscal-de-422-billones-en-2027/'],
  s16: ['Orrick · EU AI Act: Digital Omnibus finaliza 8 cambios', 'https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes'],
  s17: ['Latin Times · La votación de la ley de IA de Brasil pasa a febrero de 2027', 'https://www.latintimes.com/brazil-ai-bill-vote-delayed-february-2027-603248'],
  s18: ['Americas Quarterly · Latin America\'s data center gold rush', 'https://www.americasquarterly.org/article/latin-americas-data-center-gold-rush-myth-and-reality/'],
  s19: ['Daily Coffee News · Colombia se prepara para el EUDR', 'https://dailycoffeenews.com/2026/05/12/as-colombia-preps-for-eudr-challenges-for-smallholders-and-indigenous-growers-remain/'],
  s20: ['La República · El Niño se extendería hasta 2027', 'https://www.larepublica.co/economia/el-nino-se-extenderia-hasta-2027-y-pone-en-alerta-las-reservas-de-agua-y-energia-4544170'],
  s22: ['Impacto TIC · Merco Empresas Colombia 2026', 'https://impactotic.co/tecnologia/merco-empresas-colombia-2026-tecnologicas/'],
  s23: ['Semana · El negocio detrás de los conciertos en Colombia', 'https://www.semana.com/foros-semana/articulo/conciertos-que-mueven-millones-el-negocio-detras-de-los-grandes-espectaculos-en-colombia-hay-un-crecimiento-desbordado/202629/'],
  s24: ['Pulzo · Turismo en Colombia: récord de US$9.000 millones en divisas', 'https://www.pulzo.com/vivir-bien/turismo-en-colombia-record-de-us-9-000-millones-en-divisas-en-2026-pese-a-menor-crecimiento-PP5371342A'],
  s25: ['Worldpanel by Numerator · Consumer Insights Latam 2026 (cobertura)', 'https://mercado.com.ar/tendencias/worldpanel-by-numerator-hogares-argentinos-recortan-harinas-y-ultraprocesados-y-buscan-menos-azucar'],
  s26: ['KienyKe · Hard discount superará 4.700 tiendas en 2026', 'https://www.kienyke.com/colombia/hard-discount-en-colombia-superara-4700-tiendas-en-2026'],
  s27: ['La República · El hard discount reina en marcas propias', 'https://www.larepublica.co/empresas/el-hard-discount-reina-en-marcas-propias-4241004'],
  s28: ['Kantar · Shoppers in Latam make 3.4% fewer FMCG brand choices', 'https://www.kantar.com/inspiration/fmcg/shoppers-in-latam-make-34-fewer-fmcg-brand-choices-year-on-year'],
  s29: ['Mercado Libre · Resultados 3T 2026 (cobertura)', 'https://www.webull.com/news/15867779112672256'],
  s30: ['Banco de la República · Bre-B cumple un año', 'https://banrep.gov.co/es/noticias/bre-b-cumple-un-anio-en-colombia'],
  s31: ['TodoEcommerce · Comercio electrónico en Colombia 2026', 'https://todoecommerce.com/2026/11/02/dinamicas-del-comercio-electronico-en-colombia-2026/'],
  s32: ['ANIF · Colombia pierde impulso en el tercer trimestre', 'https://anif.com.co/comentario-economico/colombia-pierde-impulso-en-el-tercer-trimestre/'],
  s33: ['Infobae · Colombia vende menos café y flores (DANE)', 'https://www.infobae.com/colombia/2026/08/04/colombia-le-esta-vendiendo-menos-cafe-y-flores-al-mundo-cifras-del-dane-confirman-problema-de-la-revaluacion-del-peso-ante-el-dolar/'],
  s34: ['Más Colombia · Adopción real de IA en empresas colombianas', 'https://mascolombia.com/inteligencia-artificial-empresas-colombianas-adopcion/'],
  s35: ['Infobae · Precio del dólar al cierre de diciembre de 2026', 'https://www.infobae.com/colombia/2026/12/27/precio-del-dolar-en-colombia-asi-cerrara-diciembre-de-2026-ante-los-efectos-de-la-ley-de-rescate-del-gobierno-de-la-espriella/'],
  s36: ['Al Jazeera · Comienza la tregua Rusia–Ucrania (dic. 2026)', 'https://www.aljazeera.com/news/2026/12/24/russia-ukraine-ceasefire-begins-history-suggests-these-deals-rarely-hold'],
  s37: ['SCMP · China crecería 4,5–4,6% en 2027', 'https://scmp.com/economy/article/3378853/china-gdp-poised-45-46-growth-2027-top-state-think-tank-says'],
  s38: ['El Colombiano · 17 empresas vuelven a invertir en Venezuela', 'https://www.elcolombiano.com/negocios/empresas-regresan-venezuela-inversiones-comercio-reactivacion-2026-OM38254864'],
  s39: ['Portafolio · Natura: tiendas, e-commerce y consultoras como ecosistema integrado', 'https://www.portafolio.co/negocios/empresas/las-tiendas-el-e-commerce-y-las-consultoras-funcionan-como-un-ecosistema-integrado-natura-495598'],
  s40: ['TikTok Newsroom · TikTok Shop llega a México (6 feb. 2025)', 'https://newsroom.tiktok.com/tiktok-shop-llega-a-mexico?lang=es-419'],
  s41: ['Olhar Digital · TikTok Shop desembarca no Brasil (8 may. 2025)', 'https://olhardigital.com.br/2025/05/08/internet-e-redes-sociais/tiktok-shop-desembarca-no-brasil-e-pode-redesenhar-comercio-online/'],
  s43: ['Agência Gov · Pix celebra 6 años (nov. 2026)', 'https://agenciagov.ebc.com.br/noticias/202611/pix-celebra-6-anos-como-motor-de-inclusao-e-eficiencia-financeira-em-todo-o-brasil'],
  s44: ['BP Money · Pix: récord de 331,3 millones de transacciones en un día', 'https://bpmoney.com.br/politica/banco-central/pix-recorde-3313-milhoes-transacoes-um-dia/'],
  s45: ['Jamais Cascio · Human Responses to a BANI World (Medium)', 'https://medium.com/@cascio/human-responses-to-a-bani-world-fb3a296e9cac'],
  s46: ['Cascio, Johansen y Williams · Navigating the Age of Chaos (Berrett-Koehler, 2025)', 'https://bkconnection.com/books/title/Navigating-the-Age-of-Chaos'],
  s47: ['Institute for the Future · Get There Early: the VUCA opportunity (Bob Johansen)', 'https://legacy.iftf.org/future-now/article-detail/get-there-early-the-vuca-opportunity'],
  s48: ['Mentora Colombia · IA en pymes de Colombia 2026: CONPES 4144 y ley de IA', 'https://mentoracolombia.com/ia-pymes-colombia-conpes-4144-ley-ia-2026/'],
  s49: ['FXStreet (ING) · Ten questions for China in 2027', 'https://www.fxstreet.com/analysis/ten-questions-for-china-in-2027-202611110800'],
  s50: ['IndexBox · El FMI recorta el crecimiento de LatAm; el auge de la IA no llega a la región', 'https://www.indexbox.io/blog/imf-cuts-latin-america-growth-forecasts-as-ai-boom-bypasses-most-of-the-region/'],
  s51: ['Noticias RCN · Elecciones regionales de 2027 serán el 31 de octubre', 'https://www.noticiasrcn.com/colombia/elecciones-regionales-de-2027-seran-el-31-de-octubre-registrador-advierte-que-grupos-armados-buscaran-interferir-1094350'],
  s52: ['Infobae · Junta del Banco de la República y expectativas de inflación', 'https://www.infobae.com/colombia/2026/12/24/junta-del-banco-de-la-republica-habria-evaluado-subir-la-tasa-de-interes-al-1275-finalmente-el-aumento-fue-del-25-puntos-basicos/'],
  s53: ['La Opinión · Cambios de la Ley de Rescate en renta, IVA y consumo', 'https://laopinion.co/colombia/de-la-espriella-sanciono-la-ley-de-rescate-economico-con-cambios-en-renta-iva-y-consumo'],
  s54: ['Lavibrante · De la Espriella asumió la Presidencia (7 ago. 2026)', 'https://lavibrante.com/abelardo-de-la-espriella-asumio-la-presidencia-y-anuncio-cambios-economicos-y-de-seguridad/'],
  s55: ['PYMEnoticias · CEPAL: la región crecería 2,4% en 2027 y Colombia 2,0%', 'https://www.pymenoticias.com/post/cepal-crecimiento-america-latina-colombia-pymes'],
  s56: ['AARP · Informe: la población mayor aporta de forma creciente a la economía global (2022)', 'https://www.aarp.org/press/releases/2022-11-10-aarp-report-finds-that-older-population-makes-significant-and-growing-contributions-to-global-economy.html'],
  s57: ['Cámara de Comercio de Bogotá · Lanza el Clúster de Economía Plateada (mar. 2026)', 'https://www.ccb.org.co/de-interes/comunicados/la-camara-de-comercio-de-bogota-lanza-el-cluster-de-economia-plateada'],
  s58: ['DANE · Nota estadística: personas mayores en Colombia (nov. 2021)', 'https://www.dane.gov.co/files/investigaciones/notas-estadisticas/nov-2021-nota-estadistica-personas-mayores-en-colombia-presentacion.pdf'],
  s59: ['BID · La economía plateada en América Latina y el Caribe (2020)', 'https://publications.iadb.org/es/la-economia-plateada-en-america-latina-y-el-caribe-el-envejecimiento-como-oportunidad-para-la'],
  s60: ['Distilled Innovation · Programa Economía Plateada con la CCB, Convocatoria 2589 (2026) · documentación del proyecto', null],
  s61: ['Distilled Innovation · Fábricas de Productividad con la CCB (2026) · documentación del proyecto', null],
  s62: ['Distilled Innovation · IA para líderes (curso público, 2026)', 'https://distilledinnovation.github.io/di-ia-para-lideres/'],
  s63: ['Distilled Innovation · Gestión de la innovación con IA (curso público, 2026)', 'https://distilledinnovation.github.io/di-gestion-innovacion-ia/'],
  s64: ['Distilled Innovation · Taller de claridad estratégica con IA (2026)', 'https://distilledinnovation.github.io/di-taller-claridad-estrategica/'],
  s65: ['Distilled Innovation · Metas que se cumplen: taller de planeación con IA (2026)', 'https://distilledinnovation.github.io/di-taller-metas-ia/'],
  s66: ['Bogotá · Secretaría de Integración Social: Bogotá se prepara para el envejecimiento poblacional', 'https://bogota.gov.co/mi-ciudad/integracion-social/bogota-se-prepara-para-el-envejecimiento-poblacional'],
  s67: ['EIA vía Yahoo Finance · El choque petrolero eleva el pronóstico de precios de la EIA', 'https://finance.yahoo.com/news/oil-shock-lifts-eia-price-173000464.html'],
  s68: ['EconoTimes · Los riesgos en Ormuz dividen los pronósticos de Brent para 2027 (Vanda Insights)', 'https://econotimes.com/Hormuz-Shipping-Risks-Drive-Divergent-Brent-Outlooks-for-2027-1790121']
};


/* ---------- Casos Distilled 2026: cómo preparamos a las empresas ---------- */
export const DCASES = [
  { id: 'd1', s: 's60', trends: ['t25', 't21', 't12'], routes: ['r3', 'r6'],
    name: L('Economía Plateada · Cámara de Comercio de Bogotá', 'Silver Economy · Bogotá Chamber of Commerce'),
    ch: L('Cientos de empresas veían el envejecimiento como un tema asistencial, no como un mercado. No sabían por dónde entrar ni cómo adaptar su oferta.', 'Hundreds of companies saw ageing as a welfare issue, not a market. They did not know where to enter or how to adapt their offer.'),
    did: L('Diseñamos un autodiagnóstico de madurez y tres rutas según el punto de partida: Explorar (70 empresas), Sofisticar (100 empresas) y Innovar (co-creación intersectorial con al menos 30 participantes). Talleres, asesorías, mapa de oportunidades y retos priorizados.', 'We designed a maturity self-assessment and three routes by starting point: Explore (70 companies), Sophisticate (100 companies) and Innovate (cross-sector co-creation with at least 30 participants). Workshops, advisory sessions, an opportunity map and prioritised challenges.'),
    res: L('Más de 200 empresas registradas. Cada empresa sale con un Canvas de Oportunidad Silver, una ruta de sofisticación o un concepto co-creado y un plan de 90 días para crecer ligada a una tendencia real.', 'Over 200 companies registered. Each leaves with a Silver Opportunity Canvas, a sophistication route or a co-created concept, and a 90-day plan to grow on a real trend.'),
    lesson: L('Una tendencia demográfica se vuelve crecimiento cuando cada empresa sabe en qué punto está y cuál es su siguiente paso.', 'A demographic trend becomes growth when each company knows where it stands and what its next step is.') },
  { id: 'd2', s: 's61', trends: ['t33', 't41', 't43'], routes: ['r5', 'r1'],
    name: L('Fábricas de Productividad · Cámara de Comercio de Bogotá', 'Productivity Factories · Bogotá Chamber of Commerce'),
    ch: L('PyMEs con márgenes presionados por costos, tasas y competencia, sin datos para decidir dónde mejorar.', 'SMEs with margins squeezed by costs, rates and competition, without data to decide where to improve.'),
    did: L('Extensionismo tecnológico: diagnóstico, productividad, transformación digital y acompañamiento con indicadores en gestión comercial y operativa.', 'Technology extension: diagnosis, productivity, digital transformation and support with indicators in sales and operations.'),
    res: L('Capacidad instalada para medir y mejorar: el blindaje de margen que exige 2027.', 'Installed capability to measure and improve: the margin shield 2027 demands.'),
    lesson: L('En un año de dinero caro, la productividad es la financiación más barata.', 'In a year of expensive money, productivity is the cheapest funding.') },
  { id: 'd3', s: 's62', s2: 's63', trends: ['t13', 't43', 't14'], routes: ['r1', 'r4'],
    name: L('IA para líderes y Gestión de la innovación con IA', 'AI for leaders and Innovation management with AI'),
    ch: L('Directivos que sentían ansiedad frente a la IA: mucho ruido, poca claridad sobre qué hacer en su propio rol.', 'Executives anxious about AI: lots of noise, little clarity about what to do in their own role.'),
    did: L('Cursos prácticos abiertos con ejercicios de 10 minutos, prompts, skills de Claude, política de IA y plan 30-60-90.', 'Open practical courses with 10-minute exercises, prompts, Claude skills, an AI policy and a 30-60-90 plan.'),
    res: L('Líderes que pasan de la curiosidad a casos de uso con valor y reglas claras de gobierno.', 'Leaders who move from curiosity to valuable use cases with clear governance rules.'),
    lesson: L('Frente a lo incomprensible (BANI), la respuesta es transparencia y práctica guiada.', 'Facing the incomprehensible (BANI), the answer is transparency and guided practice.') },
  { id: 'd4', s: 's64', s2: 's65', trends: ['t34', 't31'], routes: ['r5', 'r2'],
    name: L('Claridad estratégica y metas con IA', 'Strategic clarity and goals with AI'),
    ch: L('Equipos directivos con demasiadas prioridades y poca alineación para un año incierto.', 'Leadership teams with too many priorities and little alignment for an uncertain year.'),
    did: L('Talleres de planeación con IA: claridad estratégica, aportes por gerencia y OKR del primer trimestre.', 'AI-assisted planning workshops: strategic clarity, contributions by department and Q1 OKRs.'),
    res: L('Tres prioridades compartidas y metas medibles para arrancar el año.', 'Three shared priorities and measurable goals to start the year.'),
    lesson: L('Frente a lo complejo (VUCA), la claridad es reducir a pocas prioridades y repetirlas.', 'Facing complexity (VUCA), clarity means narrowing to a few priorities and repeating them.') }
];

/* ---------- KPIs del resumen ---------- */
export const KPIS = [
  { v: '3,4%', k: L('Crecimiento mundial 2027', 'World growth 2027'), by: 'FMI', s: 's1' },
  { v: '2,4%', k: L('América Latina 2027', 'Latin America 2027'), by: 'CEPAL', s: 's3' },
  { v: '2,0–2,3%', k: L('Colombia 2027', 'Colombia 2027'), by: 'CEPAL · FMI', s: 's55' },
  { v: '12,5%', k: L('Tasa del Banco de la República', 'Colombia policy rate'), by: 'BanRep', s: 's8' },
  { v: '~US$70', k: L('Brent promedio 2027', 'Average Brent 2027'), by: 'Banco Mundial', s: 's4' },
  { v: '+10,1%', k: L('Salario mínimo 2027', 'Minimum wage 2027'), by: 'Decreto 1985', s: 's10' }
];

/* ---------- Brújula VUCA / BANI ---------- */
export const NAV = {
  vuca: [
    { k: 'V', w: L('Volátil', 'Volatile'), a: L('Visión', 'Vision'),
      now: L('Petróleo, dólar y tasas cambian de rumbo en semanas (Ormuz, Fed, BanRep).', 'Oil, the dollar and rates change course within weeks (Hormuz, Fed, BanRep).'),
      do: L('Fija un norte de 3 años que no cambie con cada noticia y revisa la táctica cada trimestre.', 'Set a 3-year north star that does not change with every headline and review tactics quarterly.'), t: ['t32', 't33'] },
    { k: 'U', w: L('Incierto', 'Uncertain'), a: L('Entendimiento', 'Understanding'),
      now: L('Nadie sabe si la tregua EE.UU.–China se renueva ni qué dirá la Corte sobre la Ley de Rescate.', 'No one knows whether the US–China truce will be renewed or what the Court will say about the Rescue Law.'),
      do: L('Escucha a clientes y proveedores de forma sistemática; planea con tres escenarios, no con uno.', 'Listen to customers and suppliers systematically; plan with three scenarios, not one.'), t: ['t31', 't34'] },
    { k: 'C', w: L('Complejo', 'Complex'), a: L('Claridad', 'Clarity'),
      now: L('IA, regulación, canales y consumidores cambian a la vez y se afectan entre sí.', 'AI, regulation, channels and consumers change at once and affect each other.'),
      do: L('Reduce a tres prioridades. Lo que no está en la lista no se hace en 2027.', 'Narrow it down to three priorities. Anything not on the list does not happen in 2027.'), t: ['t13', 't14'] },
    { k: 'A', w: L('Ambiguo', 'Ambiguous'), a: L('Agilidad', 'Agility'),
      now: L('Señales contradictorias: el consumo crece en valor pero cae en volumen.', 'Contradictory signals: consumption grows in value but falls in volume.'),
      do: L('Prueba en pequeño (pilotos de 90 días), mide y escala lo que funciona.', 'Test small (90-day pilots), measure and scale what works.'), t: ['t21', 't22'] }
  ],
  bani: [
    { k: 'B', w: L('Frágil', 'Brittle'), a: L('Resiliencia', 'Resilience'),
      now: L('Sistemas que parecían sólidos se quiebran de golpe: cadenas de suministro, energía, hidrología.', 'Systems that looked solid break suddenly: supply chains, energy, water.'),
      do: L('Crea holgura: segundo proveedor, inventario de seguridad, caja para 3 meses.', 'Build slack: a second supplier, safety stock, three months of cash.'), t: ['t41', 't32'] },
    { k: 'A', w: L('Ansioso', 'Anxious'), a: L('Empatía y atención', 'Empathy and mindfulness'),
      now: L('El consumidor y los equipos viven con miedo al futuro ("Future Tense", Euromonitor).', 'Consumers and teams live with fear of the future ("Future Tense", Euromonitor).'),
      do: L('Comunica con calma y datos; vende certeza; cuida a tu equipo antes que al plan.', 'Communicate calmly and with data; sell certainty; look after your team before the plan.'), t: ['t11', 't12'] },
    { k: 'N', w: L('No lineal', 'Nonlinear'), a: L('Contexto y adaptabilidad', 'Context and adaptability'),
      now: L('Causas pequeñas, efectos enormes: un estrecho bloqueado sube precios en todo el mundo.', 'Small causes, huge effects: one blocked strait raises prices worldwide.'),
      do: L('Vigila señales tempranas (calendario 2027) y ten planes de respuesta listos.', 'Watch early signals (the 2027 calendar) and have response plans ready.'), t: ['t31', 't33'] },
    { k: 'I', w: L('Incomprensible', 'Incomprehensible'), a: L('Transparencia e intuición', 'Transparency and intuition'),
      now: L('Agentes de IA y algoritmos deciden qué ve el cliente sin que entendamos bien cómo.', 'AI agents and algorithms decide what customers see without us fully understanding how.'),
      do: L('Haz visibles tus datos y decisiones; combina análisis con el criterio de quien conoce el negocio.', 'Make your data and decisions visible; combine analysis with the judgment of people who know the business.'), t: ['t13', 't43'] }
  ],
  control: {
    yes: [L('Tu promesa y cómo la cumples', 'Your promise and how you keep it'), L('Precios, costos y capital de trabajo', 'Prices, costs and working capital'), L('Tu catálogo y tus datos', 'Your catalogue and your data'), L('La adopción de IA en tu equipo', 'AI adoption in your team'), L('A qué tres prioridades dices sí', 'Which three priorities you say yes to')],
    inf: [L('Tus proveedores y aliados', 'Your suppliers and partners'), L('Tu canal y tus clientes grandes', 'Your channel and large customers'), L('Tu comunidad y tu reputación', 'Your community and reputation'), L('Tu gremio y tu región', 'Your trade association and region')],
    no: [L('Ormuz y el precio del petróleo', 'Hormuz and the oil price'), L('La Fed y el Banco de la República', 'The Fed and Colombia\'s central bank'), L('Aranceles y geopolítica', 'Tariffs and geopolitics'), L('El Niño', 'El Niño'), L('Las decisiones de la Corte y las elecciones', 'Court rulings and elections')]
  }
};

/* ---------- Diagnóstico rápido (cada pregunta alimenta una ruta) ---------- */
export const DIAG = [
  { r: 'r1', q: L('¿Tu catálogo (precios, atributos, stock) está completo y actualizado en tus canales digitales?', 'Is your catalogue (prices, attributes, stock) complete and up to date across your digital channels?') },
  { r: 'r2', q: L('¿Tus clientes pueden verificar lo que prometes (garantías, tiempos, reseñas)?', 'Can your customers verify what you promise (guarantees, delivery times, reviews)?') },
  { r: 'r3', q: L('¿Tienes ofertas o formatos diseñados para ocasiones de consumo específicas?', 'Do you have offers or formats designed for specific consumption occasions?') },
  { r: 'r4', q: L('¿Tienes una base de clientes propia y cobras con pagos inmediatos (Bre-B, QR)?', 'Do you have your own customer base and collect via instant payments (Bre-B, QR)?') },
  { r: 'r5', q: L('¿Tienes flujo de caja semanal y escenarios de costos (energía, dólar, salarios)?', 'Do you have a weekly cash flow and cost scenarios (energy, dollar, wages)?') },
  { r: 'r6', q: L('¿Ningún cliente, canal o mercado pesa más del 25% de tus ventas?', 'Does no single customer, channel or market exceed 25% of your sales?') }
];

/* ---------- Compartido por la web y el PDF ---------- */
export const PLAN = {
  p30: [[L('Flujo de caja semanal a 13 semanas y prueba de estrés con tres escenarios', '13-week weekly cash flow and a three-scenario stress test'), 'r5'], [L('Calcular el impacto del salario mínimo +10,1% en costos y precios', 'Calculate the +10.1% minimum wage impact on costs and prices'), 't34'], [L('Registrar la llave Bre-B y poner el QR en caja y facturas', 'Register a Bre-B key and put the QR at the till and on invoices'), 't24'], [L('Plan de contingencia energética para abril–mayo (El Niño)', 'Energy contingency plan for April–May (El Niño)'), 't32'], [L('Auditar el catálogo digital: atributos, precios, stock y reseñas', 'Audit the digital catalogue: attributes, prices, stock and reviews'), 'r1']],
  p60: [[L('Definir y publicar tres promesas medibles', 'Define and publish three measurable promises'), 'r2'], [L('Asegurar un segundo proveedor para el insumo más crítico', 'Secure a second supplier for the most critical input'), 't41'], [L('Pedir reseña y referido a los 50 mejores clientes', 'Ask the top 50 customers for a review and a referral'), 't12'], [L('Inventario de usos de IA y política mínima de uso', 'Inventory AI uses and set a minimum usage policy'), 't14'], [L('Revisar si clientes de 60+ pueden comprar sin fricción', 'Check whether 60+ customers can buy without friction'), 't25']],
  p90: [[L('Pilotear un formato u ocasión de consumo nueva', 'Pilot a new format or consumption occasion'), 'r3'], [L('Pilotear un mercado o canal nuevo', 'Pilot a new market or channel'), 'r6'], [L('Unificar la base de clientes propia con consentimiento', 'Unify your own customer base with consent'), 'r4'], [L('Primera revisión trimestral con tres escenarios', 'First quarterly review with three scenarios'), 'escenarios'], [L('Acordar las tres prioridades del año con el equipo', 'Agree the year\'s three priorities with the team'), 'brujula']]
};
export const SCEN_DO = {
  base: L('Ejecuta tus tres prioridades, protege el margen y revisa el escenario cada trimestre.', 'Execute your three priorities, protect margin and review the scenario every quarter.'),
  bear: L('Activa el plan de caja y energía, protege a tus clientes clave y congela inversiones de retorno lento.', 'Activate the cash and energy plan, protect key customers and freeze slow-payback investments.'),
  bull: L('Acelera las rutas 1, 3 y 6: catálogo legible, nuevas ocasiones y nuevos mercados como Venezuela.', 'Accelerate routes 1, 3 and 6: readable catalogue, new occasions and new markets such as Venezuela.')
};
export const COL_FACTS = [
  { v: '+0,5%', k: L('PIB del 3T 2026, el más débil en dos años y medio', 'Q3 2026 GDP, the weakest in two and a half years'), s: 's32' },
  { v: '6,6%', k: L('Inflación anual a noviembre de 2026', 'Annual inflation to November 2026'), s: 's8' },
  { v: '~$3.450', k: L('Dólar al cierre de diciembre de 2026', 'Dollar at the end of December 2026'), s: 's35' },
  { v: '$42,2 bn', k: L('Mejora fiscal estimada de la Ley de Rescate en 2027 (billones de pesos)', 'Estimated 2027 fiscal improvement from the Rescue Law (COP trillion)'), s: 's15' }
];
