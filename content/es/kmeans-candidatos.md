# Ocho perfiles de candidatos sirven para dirigir vacantes, pero uno de cada cinco no se puede leer

## 1. Resumen ejecutivo

Los 10.348 candidatos se agrupan en 8 segmentos que ayudan a dirigir las vacantes, pero 2.108 de ellos (20,4%) no se pueden leer: están en dos segmentos "sin experiencia declarada" donde el 99% dejó vacío el campo de experiencia, así que los datos no distinguen "sin experiencia" de "no lo diligenció". El grupo más claro son los bilingües profesionales (10,6%, 1.095 candidatos), con inglés promedio de 2,4 sobre 4 frente a 0,3 en el total. Los 8 segmentos forman 4 familias: núcleo con experiencia 44,8%, talento de entrada 35,9%, perfil especializado 10,6% y búsqueda intensiva 8,6%. La solución resiste el remuestreo (índice de acuerdo 0,92 en promedio, 0,71 en la peor de 20 corridas), pero los grupos se solapan: es una tipología útil, no grupos nítidamente separados. Primero corregir el formulario, y usar los segmentos para organizar la convocatoria, nunca para descartar personas.

## 2. El problema y la decisión

Una operación de reclutamiento que contrata por una bolsa de empleo en línea de Colombia recibe miles de postulaciones al mes y las trata como un solo conjunto. La necesidad: decidir cómo dirigir vacantes y convocatorias según el perfil del candidato, y si los datos de candidatos son suficientemente buenos para hacerlo. Base: 10.348 candidatos seudonimizados de un solo mes de 2025. Son datos reales, sin nombres, documentos ni datos de contacto; solo se publican resultados agregados.

## 3. Cómo se analizó

Una segmentación de clientes en seis pasos:

1. **Preparar y validar.** 10.349 filas seudonimizadas, con controles automáticos (código de candidato único, sin vacíos, sin columnas de datos personales). Se excluyó una fila con campos desplazados en el origen: quedan 10.348.
2. **Elegir las variables.** Siete: edad (tope en 55 años, el percentil 99), escolaridad (0 a 8), inglés (0 a 4), experiencia (sí o no), número de aplicaciones (tope en 7, en escala logarítmica) y estado de estudios (en curso o interrumpidos, frente a finalizados). Todas escaladas al mismo peso. Género, región e idiomas distintos del inglés quedan fuera del modelo y solo sirven para probar el resultado.
3. **Elegir el número de grupos.** Se probaron de 2 a 10. Con 8: silhouette 0,305 (0,243 con datos barajados), el índice Davies-Bouldin más bajo del rango (1,17) y el mejor peor caso de estabilidad (índice de acuerdo 0,92 en promedio, mínimo 0,71 en 20 remuestreos). Con 9 y 10 el silhouette es mayor (0,317 y 0,335), pero no se probaron en estabilidad y dejan segmentos menores de 6%. La elección es un juicio.
4. **Contrastar con un segundo método.** El agrupamiento jerárquico de Ward con los mismos 8 grupos coincide de forma moderada (índice de acuerdo 0,61; información mutua 0,70): las fronteras entre segmentos dependen del método.
5. **Nombrar los segmentos y probarlos con lo que el modelo no vio.** 30 de 53 tipos de ocupación difieren entre segmentos (corregido por pruebas múltiples). Los vínculos más fuertes: bilingües con intérprete o traductor (cerca de 20% del segmento frente a 2,4% del total, 8,4 veces) y agente de call center (cerca de 23% frente a 5,5%, 4,2 veces); los maduros con conductor (cerca de 19% frente a 10,4%, 1,8 veces). Los porcentajes se calculan a partir de las razones reportadas. Género (V de Cramér 0,09), región (0,07) y español nativo (0,03) casi no difieren entre segmentos.
6. **Someter a estrés.** Reajuste con otra semilla aleatoria: acuerdo 0,99. Sin los 201 menores de 18: 0,99. Sin el tope a valores extremos: 0,95. Sin los candidatos que dejaron la experiencia en blanco (quedan 7.144): 0,77, es decir, la estructura depende de cómo se trate ese vacío.

**Resultado.** Ocho segmentos en cuatro familias. Los dos segmentos "sin experiencia declarada" (11,7% y 8,7%) son la lectura más débil, porque el 99% dejó el campo en blanco. El segmento bilingüe es el más diferenciado. Los tamaños de segmento llevan intervalos de 95% de 1.000 remuestreos bootstrap (tabla siguiente; capturan el ruido de muestreo con el modelo fijo).

| Familia | Segmento | Candidatos (de 10.348) | Rasgo distintivo |
|---|---|---|---|
| Núcleo con experiencia | Con experiencia, estudios finalizados | 2.165 (20,9%; IC 95% 20,1–21,7) | Experiencia declarada en 100%; edad promedio 24,7 |
| Talento de entrada | Estudiantes en curso | 1.611 (15,6%; 14,8–16,3) | 100% estudiando; 38% dejó la experiencia en blanco |
| Núcleo con experiencia | Con experiencia, estudios interrumpidos | 1.288 (12,4%; 11,8–13,1) | Experiencia en 100%; estudios interrumpidos en 100% |
| Talento de entrada | Sin experiencia declarada, estudios interrumpidos | 1.212 (11,7%; 11,0–12,3) | 99,8% dejó la experiencia en blanco; estudios interrumpidos en 100% |
| Núcleo con experiencia | Maduros con experiencia | 1.187 (11,5%; 10,9–12,1) | Edad promedio 43,9 frente a 28,0 del total |
| Perfil especializado | Bilingües profesionales | 1.095 (10,6%; 10,0–11,2) | Inglés 2,4 de 4; escolaridad 5,1 de 8 frente a 3,5 del total |
| Talento de entrada | Sin experiencia declarada, estudios finalizados | 896 (8,7%; 8,1–9,2) | 98,8% dejó la experiencia en blanco; estudios finalizados |
| Búsqueda intensiva | Alta actividad de búsqueda | 894 (8,6%; 8,1–9,2) | 4,7 aplicaciones por candidato frente a 1,2 a 1,4 en el resto |

Línea base: los 10.348 candidatos (edad promedio 28,0; inglés 0,3 de 4; cerca de 1,5 aplicaciones cada uno; 69% codificado con experiencia). Denominador: 10.348 en todos los porcentajes.

## 4. Recomendaciones

1. **Primero corregir el campo de experiencia.** Hacerlo obligatorio o añadir una opción explícita "sin experiencia". Mientras tanto, no usar para decidir los dos segmentos "sin experiencia declarada" (20,4% de los candidatos).
2. **Contactar directamente a los bilingües profesionales para vacantes que exijan inglés.** Son 10,6% de los candidatos y aplican a interpretación, call center y analista muy por encima del promedio.
3. **Usar el núcleo con experiencia (44,8%) como canal por defecto para roles operativos y de logística.** Los maduros (11,5%) aplican sobre todo a conducción, servicios generales y mensajería. Sirve para planear la convocatoria, no para seleccionar por edad.
4. **Ofrecer esquemas compatibles con el estudio a los estudiantes en curso (15,6%).** Aplican a asistente e impulsador 1,8 veces más que el promedio.
5. **Responder rápido a los candidatos de alta actividad (8,6%) y filtrar por ajuste, no por volumen.** Envían 4,7 aplicaciones frente a 1,2 a 1,4 en los demás, y parte de su amplitud es mecánica.
6. **No usar los segmentos para filtrar, ranquear ni descartar personas.** Describen quién aplica, no quién rinde. Antes de cualquier uso en selección, validar contra resultados de contratación y obtener revisión legal del tratamiento de datos personales.

## 5. Metodología y restricciones

**Método.** K-means con 8 grupos (50 inicios, semilla fija) sobre 7 variables estandarizadas, contrastado con agrupamiento jerárquico de Ward. El número de grupos se eligió con silhouette, Davies-Bouldin, estabilidad por bootstrap (20 remuestreos) y comparación contra datos barajados. El PCA solo sirve para dibujar los grupos (3 ejes explican 59% de la varianza); la asignación usa las 7 variables. Los segmentos se leen como perfiles, no como grupos naturales.

**Restricciones.**

- Estructura débil: el silhouette supera al de datos barajados por solo 0,06. Los segmentos se solapan.
- La experiencia en blanco en 31% de los registros (3.204 de 10.349) se codifica como "sin experiencia"; también afecta al 38% de los estudiantes, 26% de los bilingües y 16% de los de alta actividad.
- La elección de 8 grupos es un juicio; con 9 y 10 el silhouette es mayor y no se probaron en estabilidad.
- Un mes, una bolsa de empleo, sin resultados de contratación: el valor predictivo de los segmentos no está probado.
- Los vínculos con ocupaciones describen a qué aplican los candidatos, no qué tan idóneos son.
- El género se infiere del nombre de pila en cerca de 73% de los casos y no entra al modelo.
- Las cifras de estabilidad miden la solución completa; los intervalos de 95% por segmento reflejan solo el ruido de muestreo, con el modelo fijo.
- Una versión anterior tenía dos grupos artefacto (cerca de 2% cada uno) causados por las variables de idioma; esta versión los elimina.
- Datos reales, seudonimizados y agregados. No se publican nombres, documentos ni datos de contacto, y no se nombra a ningún cliente.
