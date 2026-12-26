# Cómo se ajustó el diseño del sitio: rondas, filtros y decisiones

Documento de contexto del sitio `Portafolio_David_Medina` (Astro, GitHub Pages, ES/EN). Cuenta cómo el borrador pasó por una cadena de revisiones de diseño web, qué cambió en cada ronda, qué se descartó y por qué, y qué decidió David en cada punto.

**Alcance y reglas de este documento**
- Solo recoge lo respaldado por el historial de git, los PR del repo o los hilos del proyecto. Lo que no pude respaldar va marcado como **no verificado**.
- La seguridad del sitio terminado (vulnerabilidades) la documenta otro hilo. Aquí solo aparece la revisión de seguridad **previa a instalar cada herramienta de diseño**, porque formó parte de las rondas.
- El repo es público: este archivo no nombra clientes ni incluye datos de contacto.

---

## 1. Punto de partida y decisiones de base (2026-12-17)

| Decisión | Qué se decidió | Quién |
|---|---|---|
| Repo y URL | Repo `Portafolio_David_Medina`; sitio en `https://myriskexp.github.io/Portafolio_David_Medina/`. Se renombró desde `myriskexp.github.io` porque David quiso otro nombre. Consecuencia: Astro necesita `base: "/Portafolio_David_Medina"`. | David |
| Logo | Solo el de David Medina (`DavidMegu.png`, fondo transparente). El logo de MyRiskExp no va en el sitio. `DavidMegu_white.png` resultó ser el mismo logo con fondo blanco opaco, no una versión de letras blancas. | David |
| Fondo | Siempre blanco (`#FFFFFF`) o gris claro (`#F4F5F7`). Sin hero oscuro, aunque las referencias lo usaban. | David |
| Paleta | Colores de MyRiskExp sin la marca: azul `#005DAA`, morado `#8C1D82`, naranja `#F4801A` solo decorativo (contraste ~2,6:1 sobre blanco, no sirve para texto), texto `#1F2933`. | David |
| Secciones | Menú con "Sobre mí" y "Portafolio"; el portafolio se agrupa por producto (Market Intelligence, Cuantificación de riesgo, Analítica de datos, IA aplicada). Después se añadió "Inicio". | David |
| Textos | Todo texto aprobado palabra por palabra por David se conserva literal (frase del banner, frase de riesgo, texto de la brújula, etiquetas, biografía, resúmenes de tarjeta). Las rondas de diseño solo recortaron o ajustaron textos redactados por Claude. | David |

### Referencias de diseño
- David preseleccionó 14 enlaces: 5 plantillas de Scrolltide, 7 de Slider Revolution y 2 sitios corporativos.
- Se leyó el texto de cada página, **no** capturas visuales. Conclusión: ninguna se puede usar como código en GitHub Pages (son plantillas de pago, un plugin de WordPress o PHP). Sirvieron solo como referencia de estructura y tono.
- Lo que se tomó: el tono sobrio y lento de una de las plantillas de Scrolltide, la estructura "Quiénes somos / línea de tiempo" de un sitio corporativo, el esqueleto Acerca de / Destacados / Portafolio / Contacto de la plantilla básica de Slider Revolution y la navegación por ficha de un portafolio de arte.
- Lo que se descartó: los heros oscuros, los degradados naranja-violeta (se leen "agencia creativa", no "riesgo"), los 3D y sliders pesados, el vídeo de fondo y las fuentes de pago.
- Pagar una plantilla: se recomendó no hacerlo; el sitio se construyó desde cero en Astro, sin licencias ajenas.

### La brújula
- David aportó una animación propia de una brújula marina que se "abre" con el scroll (193 fotogramas JPG, ~25,6 MB en total).
- Optimización: 97 fotogramas WebP (~1,2 MB), carga progresiva, 300 vh de scroll en lugar de 500, bordes difuminados para fundirse con el fondo gris claro, versión móvil con chinches numerados y leyenda, y imagen fija si el usuario activa "reducir movimiento".
- Cada pieza de la brújula lleva una etiqueta con un tema de riesgo (Decisión, Opciones, Incertidumbres, Método, Umbral, Salida, Cumplimiento). La correspondencia pieza-tema fue una lectura de diseño aprobada por David; las frases de cada etiqueta las aprobó David.
- Se dejó fuera de git el zip y el mp4 originales (27 MB): solo se versionan los fotogramas optimizados.

---

## 2. La cadena de diseño: seis rondas (2026-12-18)

Orden aprobado por David: 1) UI UX Pro Max, 2) frontend-design, 3) Hallmark (o Taste Skill, solo una), 4) Impeccable, 5) Emil Kowalski, 6) Modern Web Guidance más Playwright.

Reglas de la cadena:
- Solo herramientas gratuitas, con revisión de seguridad **antes** de instalar cada una (licencia, ganchos o hooks, qué datos envía).
- Una ronda a la vez; David aprueba cada ronda mirando el sitio en vivo (servidor local de Astro).
- Descartadas de entrada, por decisión de David: ECC, Arqe, Figma, 21st.dev, Astryx y el resto de su lista negra.
- Antes de la cadena, un estado honesto: el borrador solo había pasado compilación, pruebas visuales rápidas en móvil y revisión de confidencialidad. No había pasado ninguna de las rondas de abajo.

### Ronda 1: UI UX Pro Max (paleta y tipografía)
- **Revisión previa:** licencia MIT, sin hooks, sin red, sin envío de datos; se instaló solo la carpeta `ui-ux-pro-max` dentro del proyecto, excluida de git. No se instalaron las otras skills del repo, que sí llaman a servicios externos.
- **Paleta:** la herramienta propuso azul marino y azul cielo. **No se adoptó**: se mantuvo la paleta aprobada por David. De la herramienta solo se rescataron sus reglas de accesibilidad (contraste 4,5:1, foco visible, "reducir movimiento", áreas táctiles de 44 px).
- **Tipografía (se adoptó):** Lexend en títulos y Source Sans 3 en texto, autoalojadas con `@fontsource` (licencia OFL, ~90 KB), sin llamadas a Google. Commit `6300751`.
- **Arreglo asociado:** la etiqueta 1 de la brújula (Cumplimiento) quedaba tapada por el menú fijo; el escenario pasó a ajustarse al espacio bajo el menú. Commit `2f4cb42`.
- **Hallazgo de contenido:** en la tarjeta de Pet shops el título y el resumen repetían la misma idea; el resumen pasó a ser la decisión que informa el estudio. Commit `378e9ef`.

### Ronda 2: frontend-design (sin instalar nada)
Revisión de la portada y el portafolio para quitar lo que "se lee como plantilla". Cuatro ajustes aprobados:
1. Etiquetas en mayúsculas sobre cada título → minúscula normal.
2. Etiqueta repetida en las tarjetas de estudios → se quita "Market Intelligence" porque el grupo ya se llama así.
3. Dos enlaces en una tarjeta → la ficha es la acción principal y el estudio, un enlace secundario.
4. Jerarquía entre tarjetas.
Commit `0fcfced`. Nota: los puntos 3 y 4 se revisaron después (ver "Unificación de tarjetas" más abajo).

### Ronda 3: Hallmark
- **Revisión previa:** Hallmark (licencia MIT) frente a Taste Skill (licencia MIT, repo de 190 MB con generadores de imágenes). Se eligió Hallmark por ligera y sobria. Se instaló solo `skills/hallmark`, **sin** el instalador de hooks, **sin** generación de imágenes, excluida de git.
- **Qué detectó y se corrigió** (commit `bae4b43`): icono de play como carácter de texto → SVG; color de borde fijo → variable; niveles de encabezado en la brújula; descripción para buscadores; comillas tipográficas; cuadrícula de la foto más robusta.
- **Qué se dejó:** el aviso sobre el nombre del proyecto sobre cada tarjeta se atendió moviéndolo al pie (commit `27f46d7`, David lo pidió con "hagamos caso a Hallmark"). El aviso de ~720 palabras en la portada y de título de 9 palabras se resolvió dejando como único texto del banner la frase aprobada de LinkedIn (commit `bfa6073`).
- **Home de una sola página** (commit `8e0bb26`): David notó que no existía un home real. Se armó una página con banner y brújula, vídeo, resumen de Sobre mí y tarjetas del portafolio, con menú fijo por anclas y "Inicio" como primer ítem.

### Ronda 4: Impeccable (crítica y auditoría, hecha a mano)
- **Revisión previa:** Apache-2.0, pero su lanzador descarga y ejecuta un binario externo y puede activar hooks en cada edición. **No se instaló ni se ejecutó.** Se leyeron sus guías como texto y el método se aplicó a mano.
- **Hallazgos aplicados** (commit `7f86c6c`):
  1. Vista previa al compartir (Open Graph, descripción, dirección canónica, imagen).
  2. Foco de teclado azul en lugar de naranja (el naranja daba ~2,5:1).
  3. Áreas táctiles de enlaces de tarjeta ampliadas.
  4. Enlace "Saltar al contenido".
  5. Logo del encabezado más liviano y foto de Sobre mí con carga diferida.
- **Decisión de David:** la sección "Cada pieza es una..." va justo después de la brújula, antes del vídeo.

### Ronda 5: Emil Kowalski (interacción y movimiento, a mano)
- **Revisión previa:** MIT, solo archivos de texto. David preguntó por los riesgos de instalar y eligió **hacerlo a mano**. Riesgos considerados: instrucciones dañinas dentro del texto de una skill, y que `learn-taste` lea la conversación del proyecto (que contiene material que no debe publicarse) y lo escriba en un archivo que luego llegue al repo.
- **Cambios aplicados** (commit `dba8e34`): hover de 150 ms solo en equipos con ratón, respuesta al presionar (97 %) en botón de vídeo e idiomas, transición del menú, etiquetas de la brújula de 400 a 250 ms.
- **No se hizo:** desplazamiento suave del menú, porque con la brújula de 300 vh pasaría por todos los fotogramas como un parpadeo.

### Ronda 6: Modern Web Guidance (a mano) y Playwright
- **Modern Web Guidance:** Apache-2.0, pero la skill ordena ejecutar `npx -y modern-web-guidance@latest` en cada tarea (descarga código sin versión fija). **No se instaló.** Se leyeron a mano las guías aplicables, de una versión fija. Resultado: la brújula y el vídeo ya cumplían; se añadió que el menú del home marque la sección en lectura.
- **Playwright:** `playwright-core` como dependencia de desarrollo, sin descargar navegadores (usa el Chrome ya instalado). Una prueba de humo (`npm run test:smoke`) que revisa ES y EN, escritorio y móvil: carga, un solo título, sin desbordes, idioma, descripción, menú, cambio de idioma y sin errores de consola. Pasó los 140 chequeos al cerrar la ronda.
- **Lección de confidencialidad:** la primera versión de la prueba tenía escritos los nombres que no deben aparecer. Como el repo es público, eso era una fuga en sí misma. Se detectó antes de subirla; la lista vive ahora en un archivo local ignorado por git (`tests/forbidden.local.txt`) o en la variable `FORBIDDEN_TERMS`.
- **Decisión de David:** la barra naranja vertical junto a las frases "es muy de IA". Se eliminó en toda la página (commit `3af4cad`).

### Unificación de tarjetas
David vio diferencias entre tarjetas: la primera de cada grupo tenía borde azul y título mayor (efecto de la ronda 2) y la de Pet shops tenía dos enlaces apilados. Se unificó estilo y tamaño, enlaces en una sola fila y pies alineados. Commit `b1fb6b4`.

---

## 3. Gráficas interactivas y su revisión de diseño

- **Origen:** David pidió gráficas visuales (histogramas, dispersiones) sacadas de sus notebooks, con la regla de solo datos agregados, línea base, denominador e intervalos, nunca datos individuales.
- **Qué se hizo** (commit `2bed306`): medicamentos (histogramas y dispersión de la simulación), SpaceX (dispersión de lanzamientos, tasa por año con intervalo, exactitud de modelos frente a la línea base), K-means (tabla de calor por segmento y mapa 3D que carga bajo demanda desde el sitio publicado del repo del caso), Support Triage (aciertos por modelo con intervalo frente a la línea base) y Pet shops (concentración de cadenas).
- **Qué no se hizo y por qué:** histograma de edades y curva de selección de k (K-means) y matriz de confusión (Support Triage), porque no hay datos agregados publicados; no se inventan. Los estudios de mercado ya tienen sus gráficas en sus repos y no se rehacen.
- **Revisión de accesibilidad de las gráficas** (commit `1598063`), pasándolas por los criterios de las rondas anteriores. Ya cumplían paleta, tipografía y contraste. Se ajustó: la forma además del color (cuadrados para fracasos, círculos para éxitos), alternativa en tabla para los histogramas, descripciones para lector de pantalla, cientos de paradas de tabulación eliminadas, tooltips que se quedan al tocar en móvil, bordes y ejes con más contraste, texto más grande en móvil y colores fijos reemplazados por variables de la paleta.
- **Pendiente declarado:** la simulación de medicamentos guardada (6.000 corridas) no coincide al decimal con la tabla de la ficha (por ejemplo 26,6 % frente a 25,9 %). Las gráficas muestran los porcentajes de la ficha y la forma de las barras sale de las 6.000 corridas, con una nota que lo declara. Falta decidir cuál corrida es la oficial. **No verificado** si ya se resolvió.

---

## 4. Revisión de la brújula con la skill de storytelling

Aplicada a la frase de la sección, las siete etiquetas y su relación con el riesgo. Las siete etiquetas aprobadas se conservaron. Tres ajustes aprobados por David (commits `842b2f9` y `62e816c`):
1. El título decía "pregunta" pero los siete textos son afirmaciones → "Cada pieza es una condición que una buena decisión cumple."
2. "Reservas" era ambiguo → "reservas de contingencia" en Cumplimiento.
3. Se propuso una línea de cierre con enlace al portafolio; **David pidió eliminarla**, así que no está en el sitio.

Una ronda posterior reorganizó la brújula en **ocho pasos** anclados a las ocho piezas, con etiquetas de disciplina y un nuevo título de sección (PR 5, commit `dded12c`). El detalle del contenido de ese cambio **no está verificado en este documento**: solo consta el mensaje del commit.

---

## 5. Publicación y correcciones posteriores

- PR 1 (primer borrador completo) fusionado y Pages activado con GitHub Actions; las páginas respondieron 200.
- PR 2: pie de página con copyright en todas las páginas, enlaces de contacto en Sobre mí (el correo se arma en el navegador para frenar a los robots simples) y miniatura local del vídeo, que no hace peticiones a YouTube hasta que se pulsa.
- PR 3: ajustes de la tarjeta del vídeo (miniatura visible, botón de reproducir, sin la frase "se carga desde YouTube...").
- **Incidente de estilos:** en el Chrome de David la portada salió sin estilos. Causa probable: HTML guardado en caché que pedía un CSS con código (hash) del despliegue anterior, ya borrado, tras dos despliegues seguidos. Otro navegador lo mostraba bien. Solución en el PR 4: estilos incrustados en cada página (commit `6c229a9`). Costo: páginas algo más pesadas. Causa confirmada solo como "probable".
- README con enlace grande al sitio, ES y EN (commit `03c6c43`).

---

## 6. Qué se descartó (resumen)

| Descartado | Motivo |
|---|---|
| Plantillas de pago y plugins de WordPress | No se pueden publicar en Pages y atan el sitio a licencias ajenas. |
| Hero oscuro, degradados naranja-violeta, vídeo de fondo, 3D en la portada | Contra la regla de fondos claros y el tono ejecutivo; pesados en móvil. |
| Paleta propuesta por UI UX Pro Max | David ya había aprobado la suya. |
| Taste Skill | Repo de 190 MB con generadores; excesivo para un sitio sobrio. |
| Instalar Impeccable | Descarga y ejecuta un binario externo y activa hooks en cada edición. |
| Instalar Modern Web Guidance | Ejecuta `npx @latest` sin versión fija en cada tarea. |
| Instalar Emil Kowalski | David prefirió hacerlo a mano por el riesgo de instrucciones y de `learn-taste`. |
| Barra naranja junto a las frases | David: "muy de IA". |
| Desplazamiento suave del menú | Se vería como un parpadeo sobre los 300 vh de la brújula. |
| Línea de cierre bajo la brújula | David pidió eliminarla. |
| Figma, ECC, Arqe, 21st.dev, Astryx | Lista negra de David. |

---

## 7. Qué no está verificado

- **No hay una auditoría formal de vulnerabilidades** del sitio terminado en este registro. Lo documentado son las revisiones previas a instalar herramientas, la confidencialidad (búsqueda de nombres prohibidos en cada ronda y la prueba de humo) y el manejo de secretos y ramas. La parte de seguridad se cubre en otro hilo.
- Las referencias de diseño se leyeron como texto, no se vieron capturas.
- No consta en este registro una auditoría automatizada de accesibilidad (por ejemplo Lighthouse o axe) ni una prueba con lectores de pantalla reales; la revisión de accesibilidad fue manual, apoyada en las guías de las rondas y en Playwright para estructura.
- El detalle de la memoria del proyecto `historial-herramientas-diseno.md` y de `estado-2026-12-17.md` no se leyó para este documento; todo sale del historial de git y de los hilos.
- El cambio a ocho pasos de la brújula (PR 5) y cualquier ajuste posterior al 2026-12-18 no están desarrollados aquí.
