# Tendencias 2027 · Las 4 fuerzas

Reporte de tendencias de **Distilled Innovation**: análisis de 2026 y proyección a 2027 a partir de cuatro macrofuerzas, de lo global a América Latina y Colombia, con rutas de crecimiento para empresarios, líderes y PyMEs.

**Ver el reporte:** https://distilledinnovation.github.io/di-tendencias-2027/

## Qué incluye

- **4 fuerzas y 17 tendencias.** Cada tendencia incluye su concepto, su impacto positivo y negativo, cómo navegarla, ejemplos reales (priorizando LatAm y Colombia) y dónde es más fuerte.
- **Brújula VUCA · BANI** con su círculo de control, para bajar la ansiedad y enfocar la energía.
- **Visualizaciones 3D:** la órbita de las fuerzas, la constelación de tendencias (impacto × urgencia × madurez) y un globo de intensidad por región.
- **Zoom Colombia, escenarios 2027 y seis rutas de crecimiento**, con un diagnóstico de 2 minutos.
- **Casos Distilled 2026**, entre ellos Economía Plateada con la Cámara de Comercio de Bogotá.
- **Sistema de prompts en cinco pasos.** Arma prompts personalizados con el contexto del usuario y los datos del reporte, para llegar a focos y a un plan de acción de 90 días.
- **Plan 30 · 60 · 90**, cinco fuerzas de Porter y calendario de señales 2027.
- **66 fuentes numeradas y citadas** en todo el reporte.
- **Versión bilingüe ES / EN** y **PDF descargable** en ambos idiomas.

## Estructura

```
index.html            Reporte interactivo
print.html            Edición PDF (A4). print.html?lang=es|en
assets/content.js     Contenido, datos y fuentes (una sola fuente de verdad)
assets/app.js         Render, idioma, gráficas e interacciones
assets/scenes.js      Escenas 3D (Three.js)
assets/prompts.js     Sistema de prompts estratégicos
assets/print.*        Maquetación y script de la edición PDF
assets/pdf/           PDF generados y miniaturas de portada
```

## Regenerar los PDF

Sirve la carpeta localmente (`python3 -m http.server 8765`) y ejecuta:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --virtual-time-budget=20000 --print-to-pdf=assets/pdf/Distilled-Tendencias-2027-ES.pdf "http://127.0.0.1:8765/print.html?lang=es"
```

Cambia `lang=en` y el nombre del archivo para generar la versión en inglés.

## Método

Datos públicos disponibles al 28 de diciembre de 2026. Los puntajes (Índice Distilled), los escenarios y las probabilidades son juicio experto de Distilled Innovation, no mediciones estadísticas.

---
© 2026 Distilled Innovation® · [distilledinnovation.co](https://distilledinnovation.co)
