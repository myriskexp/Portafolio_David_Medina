# Un mismo mensaje de cliente, tres modelos: cómo convertir texto libre en una salida estructurada y comparable

**Etiqueta de la página:** Proyecto de curso (laboratorio adaptado, IBM RAG and Agentic AI Professional Certificate). No es un caso de cliente.

### 1. Resumen ejecutivo

**Qué es.** Una aplicación web que recibe el mensaje de un cliente y devuelve cinco campos en formato JSON: resumen, puntaje de sentimiento (0 a 100), categoría, siguiente paso para el agente de soporte y respuesta sugerida. Quien la usa elige entre tres modelos de Claude (Haiku, Sonnet y Opus) y la aplicación mide cuánto tarda cada llamada.

**Qué muestra.** Que sé adaptar un ejemplo de un proveedor de IA a otro, tomar decisiones de diseño explícitas (una sola plantilla, salida validada) y documentar lo que falló en el camino.

**Resultado principal.** En un banco de 24 mensajes inventados, con 3 corridas por modelo (72 llamadas por modelo), los tres modelos devolvieron JSON válido en 72 de 72 llamadas. La categoría fue la esperada (aceptando dos categorías en los 7 mensajes ambiguos) en 65 de 72 llamadas con Haiku (90,3 %; intervalo 95 %: 77,8 % a 100 %), 66 de 72 con Sonnet (91,7 %; 79,2 % a 100 %) y 63 de 72 con Opus (87,5 %; 75,0 % a 97,2 %). Responder siempre “billing” acertaría 11 de los 24 mensajes (45,8 %). Los intervalos se traslapan: no hay evidencia de que un modelo sea mejor que otro.

**Hallazgo clave.** Ninguna de las 216 respuestas eligió mal entre las tres categorías esperadas; los 22 fallos fueron categorías fuera de la lista (“account”, “cancelación”, “sales”, “feedback”), y 18 de ellos vienen de dos mensajes ambiguos. Es decir, el resultado mide tanto el diseño del prompt y del banco como a los modelos.

**Hallazgos de desarrollo,** sin conteo de corridas: con un tope de 256 tokens el JSON llegó cortado y con 1.024 se completó; los modelos usados rechazaron el parámetro de temperatura (error 400).

**Qué NO dice.** No demuestra que la clasificación funcione con tickets reales (no hay datos de clientes), ni que un modelo supere a otro, ni mide el puntaje de sentimiento. El costo por mensaje queda pendiente.

### 2. Evidencia

- **Flujo.** Mensaje del cliente → plantilla (prompt de sistema + instrucciones de formato) → modelo elegido → validación del JSON contra un esquema de cinco campos → respuesta con la duración de la llamada.
- **Decisiones.** Se conservó LangChain para mantener los conceptos del curso (plantillas, encadenamiento, analizador de salida). Una sola plantilla sirve para los tres modelos. Los modelos se llaman con roles de sistema y usuario, sin los marcadores especiales del ejemplo original.
- **Banco de pruebas.** 24 mensajes inventados (12 en español y 12 en inglés; 17 claros y 7 ambiguos), con la categoría esperada fijada antes de correr. En los ambiguos se aceptan dos categorías. Cada mensaje se corrió 3 veces por modelo: 72 llamadas por modelo, 216 en total, sin errores de llamada. La categoría se normalizó con una regla fija: si aparece exactamente una de billing, technical o general como palabra completa, esa es; si no, cuenta como fuera de lista y como incorrecta.
- **Tokens medios por llamada.** Entrada 729 en los tres modelos; salida 282 (Haiku), 339 (Sonnet) y 342 (Opus).

| Modelo | JSON válido | Acierto (categoría aceptada) | Intervalo 95 % | Coincidencia exacta | Mensajes claros | Mensajes ambiguos | Fuera de lista | Duración mediana, s (rango) | Misma respuesta en 3 corridas |
|---|---|---|---|---|---|---|---|---|---|
| Haiku | 72/72 | 65/72 (90,3 %) | 77,8 % a 100 % | 62/72 (86,1 %) | 51/51 | 14/21 (66,7 %) | 7 | 1,84 (1,17 a 3,76) | 23 de 24 mensajes |
| Sonnet | 72/72 | 66/72 (91,7 %) | 79,2 % a 100 % | 66/72 (91,7 %) | 51/51 | 15/21 (71,4 %) | 6 | 3,15 (2,07 a 6,13) | 24 de 24 |
| Opus | 72/72 | 63/72 (87,5 %) | 75,0 % a 97,2 % | 61/72 (84,7 %) | 48/51 (94,1 %) | 15/21 (71,4 %) | 9 | 4,52 (2,38 a 8,15) | 21 de 24 |
| Línea base: “siempre billing” | no aplica | 11/24 mensajes (45,8 %) | no aplica | 9/24 (37,5 %) | no aplica | no aplica | no aplica | no aplica | no aplica |

El intervalo es un bootstrap sobre los 24 mensajes (2.000 remuestreos), porque las 3 corridas de un mensaje no son independientes. Los intervalos de los tres modelos se traslapan casi por completo.

### 3. Cómo lo sabemos (incluye límites)

- **Fuente.** Adaptación propia de un laboratorio de curso, con la personalización de la aplicación y de su interfaz hecha por mí; el código y el texto del laboratorio original no se republican. Los mensajes de prueba son inventados.
- **Banco pequeño y de un solo etiquetador.** 24 mensajes escritos y etiquetados por mí antes de correr; un mensaje pesa 4,2 puntos. No son tickets reales.
- **Qué mide el acierto.** Los 22 fallos son categorías fuera de la lista billing, technical, general, que son los únicos ejemplos que da el prompt de la app. Ningún modelo eligió mal entre las tres. 18 de los 22 vienen de dos mensajes ambiguos (una cuenta con otro nombre y una cancelación), donde los tres modelos respondieron “account” o “cancelación” porque el banco no tiene esa categoría. Opus dio “feedback” y “sales” en dos mensajes claros, y Haiku respondió una vez “técnico” en español. Aceptar esas categorías cambiaría las cifras; no se hizo para no ajustar la regla después de ver los datos.
- **Mensajes claros.** 51 de 51 llamadas con Haiku y con Sonnet, 48 de 51 con Opus. Con 17 mensajes claros sin fallo no se descarta una tasa de error de hasta cerca de 18 % por mensaje (regla de tres: 3/17).
- **No hay modelo ganador.** Los intervalos de acierto se traslapan.
- **Duración.** Una sola tanda, desde mi red y a una hora; sirve para comparar los modelos entre sí, no como cifra general.
- **No determinista.** Los modelos usados no aceptan temperatura; las respuestas varían entre corridas (la misma respuesta en las 3 corridas ocurrió en 23, 24 y 21 de 24 mensajes).
- **Sentimiento sin validar.** El puntaje 0 a 100 es la opinión del modelo; no hay referencia contra la cual compararlo y no se midió.
- **Costo.** Pendiente: no hay tarifas cargadas en el análisis.
- **Privacidad.** El texto del mensaje viaja a la API del proveedor. No debe usarse con datos de clientes sin revisar ese punto.
- **No es demostración pública.** La aplicación necesita una clave de API en el servidor y no tiene autenticación.
- **Código.** [Código en GitHub](https://github.com/myriskexp/support-triage-AI-agent).
