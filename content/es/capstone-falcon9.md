# Con 90 lanzamientos, el aterrizaje de Falcon 9 mejoró con la experiencia; un modelo que acierta 17 de 18 no basta para decidir nada

**Etiqueta de la página:** Proyecto de curso (IBM Data Science Professional Certificate, Capstone). No es un caso de cliente.

### 1. Resumen ejecutivo

**Qué es.** Proyecto final del curso de ciencia de datos aplicada de IBM: recolectar datos públicos de lanzamientos del Falcon 9, analizarlos y probar si un modelo puede anticipar si la primera etapa aterriza con éxito.

**Qué muestra.** Que sé llevar un problema de datos de punta a punta (recolección, limpieza, exploración, mapa interactivo, tablero y modelo) y comunicar el resultado con sus límites.

**Resultado principal.** De 90 lanzamientos, 60 terminaron en aterrizaje exitoso (66,7 %; intervalo de confianza 95 %: 56 % a 75 %). Los primeros seis lanzamientos (de junio de 2010 a enero de 2014) no lograron aterrizar; los éxitos aparecen después y se vuelven la norma con el tiempo.

**Resultado del modelo, con cautela.** El mejor de cuatro modelos acertó 17 de 18 lanzamientos de prueba (94,4 %; intervalo 95 %: 74 % a 99 %). Un modelo que respondiera siempre “aterriza” acertaría 12 de 18 (66,7 %). Con una muestra tan pequeña, la diferencia entre los modelos comparados (15/18 contra 17/18) es un solo lanzamiento: no es evidencia de que un modelo supere a los demás.

**Qué NO dice.** No es una herramienta para estimar costos ni para competir contra SpaceX. No hay decisión real detrás; el valor del proyecto es el método y la forma de comunicarlo.

### 2. Evidencia

- **Datos.** 90 lanzamientos de Falcon 9 con 17 variables (sitio, órbita, carga, reutilización, patas, aletas, plataforma de aterrizaje, etc.). Fuente: API pública de SpaceX (v4), tomada de una copia estática de IBM porque el servicio en vivo no respondió (error 525), y tabla de lanzamientos de Wikipedia (revisión fija, 121 registros).
- **Etiqueta.** Éxito = aterrizaje exitoso (en barco, plataforma terrestre u océano). Fracaso = aterrizaje fallido **o sin intento**. De los 30 lanzamientos con etiqueta 0, solo 9 son aterrizajes fallidos y 21 son sin intento o sin resultado: se mezclan dos cosas distintas y se declara como límite.
- **Tendencia.** Ninguno de los seis primeros lanzamientos (de junio de 2010 a enero de 2014) tuvo aterrizaje exitoso; los primeros éxitos son los lanzamientos 7 y 8 (abril y julio de 2014). El primer aterrizaje exitoso en plataforma terrestre en la base de datos SQL es del 22-dic-2015. [Pendiente de David: tasa por año con el número de lanzamientos de cada año.]
- **Modelos.** Regresión logística, SVM, árbol de decisión y KNN, ajustados con validación cruzada de 10 pliegues sobre 72 lanzamientos, y evaluados en 18.

| Modelo | Exactitud en prueba (n = 18) | Intervalo 95 % |
|---|---|---|
| Regresión logística | 83,3 % (15/18) | 61 % a 94 % |
| SVM | 83,3 % (15/18) | 61 % a 94 % |
| KNN | 83,3 % (15/18) | 61 % a 94 % |
| Árbol de decisión | 94,4 % (17/18) | 74 % a 99 % |
| Línea base: “siempre aterriza” | 66,7 % (12/18) | 44 % a 84 % |

Los intervalos se traslapan casi por completo.

- **Productos.** Mapa interactivo (Folium) de los 4 sitios de lanzamiento y su cercanía a costa, carretera, ferrocarril y ciudad; tablero (Plotly Dash) con filtro por sitio y por carga.

### 3. Cómo lo sabemos (incluye límites)

- **Fuente y fecha de corte.** Copia estática de la API de SpaceX hecha por IBM y revisión fija de Wikipedia (`oldid=1027686922`). Fecha de corte: último lanzamiento de la tabla de 90: 5-nov-2020. No está documentada para la revisión de Wikipedia ni para la SQL de 101. Los datos no son actuales.
- **Muestra pequeña.** 90 lanzamientos; 18 de prueba. Un solo lanzamiento mueve la exactitud 5,6 puntos. No se repitió la evaluación con otras divisiones de los datos.
- **El modelo se eligió con el conjunto de prueba**, así que el 94,4 % es optimista.
- **Fuga de información.** (a) El escalado de variables se ajustó con todos los datos antes de dividirlos (fuga leve). (b) Algunas variables (patas, aletas, plataforma de aterrizaje, número de serie del booster) pueden delatar si hubo intento de aterrizaje, que es parte de la etiqueta. **No se ha verificado el efecto; hay que repetir el modelo sin ellas antes de dar el desempeño por válido.**
- **Reproducibilidad.** El árbol de decisión usa aleatoriedad sin semilla fija; el resultado puede variar entre corridas.
- **Datos de otras fuentes.** Las tablas del curso tienen distinto tamaño (90, 56, 101, 121 filas); cada cifra se cita con su tabla. En la tabla de 56 (la del tablero) el éxito global es 24/56 (42,9 %); no se mezcla con el 60/90 de la tabla de 90. La tabla de 90 junta CCAFS LC-40 y SLC-40 como “SLC 40”; las de 56 y SQL las separan.
- **Alcance.** Proyecto de curso con datos y plantilla de IBM. No refleja un encargo ni una decisión real.
- **Código.** Notebooks y tablero en GitHub: [repositorio en GitHub](https://github.com/myriskexp/SpaceX-Falcon9-Capstone).
