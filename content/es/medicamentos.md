# El paralelo gana plazo pero casi seguro rompe el presupuesto

## 1. Resumen ejecutivo

Ningún plan cumple ambas metas con probabilidad razonable, así que la decisión real es cuál meta flexibilizar. Licitar y aprobar el presupuesto en paralelo sube la probabilidad de terminar en 100 días de 26% a 69%, pero baja la de mantenerse en $20.000 de 38% a 5%. Ambas metas se cumplen en 25% de 6.000 corridas simuladas en secuencial y en 5% en paralelo. El paralelo ahorra cerca de 11 días y cuesta cerca de $3.000 más, unos $280 por día ganado: solo conviene si un día de retraso cuesta más que eso (el valor de un día lo fija quien decide).

## 2. El problema y la decisión

Una entidad pública de un país ficticio ("XYZ") debe entregar medicamentos esenciales en 100 días desde el 1 de julio de 2025 y con un presupuesto de $20.000. El trabajo tiene seis fases secuenciales: planeación, licitación, aprobación presupuestaria, contratación, producción y entrega. La necesidad: decidir si licitación y aprobación presupuestaria se hacen en paralelo para ganar tiempo, sabiendo que cuesta más. Se comparan dos planes: **E1** secuencial y **E2** paralelo. Caso ilustrativo; **todos los montos están en dólares estadounidenses (USD)**.

## 3. Cómo se analizó

Una cuantificación de riesgos del proyecto en cinco pasos:

1. **Modelar el proyecto.** Seis fases en orden, cada una con una duración y un costo. Se modelan dos planes: E1 las ejecuta en secuencia; E2 hace en paralelo la licitación y la aprobación presupuestaria y suma el costo adicional de hacerlo.
2. **Describir la incertidumbre.** Cada fase recibe una estimación mejor, una más probable y una peor en días (licitación, por ejemplo: 20, 30 y 60) y en costo diario (distribuciones PERT). El paralelo suma cuatro sobrecostos, cada uno como proporción del costo de licitación y aprobación: personal administrativo extra, asesoría simultánea, infraestructura de TI concurrente y reprocesos. Todas las estimaciones son supuestos de este caso ilustrativo.
3. **Simular.** El computador sortea un valor para cada fase y los suma, 6.000 veces por plan. Cada corrida es una versión posible de cómo se desarrollaría el proyecto.
4. **Leer los resultados como rangos.** Duración, fecha de fin y costo total típicos (P50) y prudentes (P90), más la proporción de corridas que cumplen 100 días, $20.000, o ambos.
5. **Hallar qué impulsa el riesgo y comparar planes.** La licitación explica la mayor parte de la incertidumbre del cronograma (correlación con la duración total cerca de 0,75), seguida de la producción (cerca de 0,5). En el plan paralelo, la aprobación presupuestaria nunca define la fecha de fin: la licitación es más larga en las 6.000 corridas.

**Resultado.** En secuencia, el proyecto termina típicamente en cerca de 106 días y cuesta cerca de $20.600; en paralelo, cerca de 95 días y $23.600. El paralelo cumple la meta de 100 días en 69% de las corridas frente a 26%, pero cumple el tope de $20.000 en solo 5% frente a 38%. Ambas metas juntas: 25% en secuencia, 5% en paralelo (6.000 corridas cada una).

| Métrica (6.000 corridas c/u) | E1 secuencial | E2 paralelo |
|---|---|---|
| Duración P50 (intervalo 95%) | 106,0 d (105,7–106,3) | 95,1 d (94,8–95,4) |
| Duración P90 | 119,9 d (119,3–120,3) | 108,3 d (108,0–108,8) |
| P(duración ≤ 100 d) | 25,9% ± 1,1 pp | 68,7% ± 1,2 pp |
| Costo P50 | $20.591 (20.519–20.648) | $23.558 (23.474–23.632) |
| Costo P90 | $23.346 (23.236–23.436) | $27.082 (26.926–27.205) |
| P(costo ≤ $20.000) | 37,8% ± 1,2 pp | 5,0% ± 0,6 pp |
| **P(ambas metas)** | **24,8% ± 1,1 pp** | **5,0% ± 0,6 pp** |

Línea base: metas de 100 días y $20.000, con el plan secuencial como referencia. Denominador: 6.000 corridas por plan. El paralelo ahorra cerca de 11 días y suma cerca de $3.000 (rango usual $2.300 a $3.900). En E2, 64% de las corridas cumple el plazo pero excede el presupuesto; 31% incumple ambos; ninguna cumple el presupuesto y falla el plazo.

## 4. Recomendaciones

1. **Primero valorar un día de retraso.** El paralelo cuesta unos $280 por día ganado ($3.000 por cerca de 11 días). Elegir E2 solo si un día de retraso cuesta más que eso (el valor de un día lo fija quien decide).
2. **Si el plazo es vinculante, elegir E2 y financiarlo por encima del tope de $20.000.** A P90 son cerca de $27.100. Cumple 100 días en 69% de las corridas, frente a 26% de E1.
3. **Si el presupuesto es vinculante, elegir E1 y planear la entrega hacia el día 106.** Cumple el tope en 38% de las corridas; E2 en 5%.
4. **Definir el nivel de confianza del presupuesto.** Lo decide el dueño del presupuesto. A P90, E1 necesita cerca de $23.300 y E2 cerca de $27.100, entre 13% y 15% sobre la mediana.
5. **No prometer ambas metas.** E1 las cumple en 25% de las corridas, E2 en 5%.
6. **Enfocar la mitigación de riesgos en la licitación,** la mayor fuente de incertidumbre del cronograma (correlación con la duración total cerca de 0,75).

## 5. Metodología y restricciones

**Método.** Simulación Monte Carlo: cada una de las seis fases tiene un caso mejor, uno más probable y uno peor de duración y costo (distribuciones PERT), y el proyecto se corre 6.000 veces por plan. Los resultados se leen como percentiles (P50 = lo típico, P90 = lo prudente) y como la probabilidad de cumplir cada meta. Las estimaciones son supuestos de este caso ilustrativo.

**Restricciones.**

- Caso ficticio con estimaciones supuestas; no son datos observados.
- Metas fijas de 100 días y $20.000; el trabajo en paralelo suma un sobrecosto supuesto de cerca de $3.000 en promedio.
- Los rangos (cerca de ±1 punto) reflejan solo el ruido de la simulación, no errores en los supuestos.
- No se usaron datos reales ni de clientes.
