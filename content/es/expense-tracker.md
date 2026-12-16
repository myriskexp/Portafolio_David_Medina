# Una app de gastos sin servidor: tus datos nunca salen del navegador

## 1. Resumen ejecutivo

Este es un proyecto de ingeniería, no de análisis de riesgo. Es un registrador de gastos personales (alta, edición, borrado, filtros, totales por categoría y por mes, exportación a CSV) con interfaz en español e inglés. Lo que demuestra es criterio de producto: decidir que los datos vivan solo en el navegador de la persona, validar lo que se lee de ese almacenamiento y publicar la demo de forma automática. La construyó una IA (Claude) bajo mi dirección y revisión: yo definí el objetivo, revisé el resultado y decidí qué conservar. Es una demo, no un producto listo para uso intensivo.

**Demo:** https://myriskexp.github.io/expense-tracker-ai/ · **Código:** github.com/myriskexp/expense-tracker-ai

## 2. Evidencia

- **Privacidad por diseño.** No hay servidor, cuenta ni solicitud de red que envíe gastos a ninguna parte. Todo se guarda en el `localStorage` del navegador. Ventaja: nadie más ve esos datos. Costo: si se borra el navegador o se cambia de equipo, la lista empieza vacía; por eso existe la exportación a CSV.
- **Validación de datos.** El formulario exige fecha, monto mayor que cero y descripción. Los registros leídos del almacenamiento que no tienen la forma esperada se descartan y la app informa cuántos.
- **Revisión y corrección.** Una revisión de solo lectura de la primera versión encontró cinco defectos: fechas calculadas en UTC (en Bogotá, de noche, proponían el día siguiente), datos guardados sin validar, un 'mes más alto' engañoso cuando no hay datos, un gráfico que ocultaba gastos antiguos y archivos sobrantes de la plantilla. Esta versión los corrige. El gráfico mensual muestra solo los últimos 6 meses y la app lo indica.
- **Bilingüe.** Selector EN/ES que se recuerda en el navegador. La moneda es siempre dólar estadounidense (USD): el idioma cambia textos y formatos de número, no la moneda.
- **Despliegue.** Exportación estática de Next.js publicada en GitHub Pages con un flujo automático que ejecuta lint y build antes de publicar.

## 3. Cómo lo sabemos y límites

- **Fuente:** el código y el README del repositorio; lo descrito se puede comprobar allí. No hay datos de usuarios reales ni cifras de uso.
- **Pruebas:** no hay pruebas automatizadas. Los controles son lint, verificación de tipos y la compilación de producción. Por tanto, el comportamiento descrito está revisado, no probado de forma automatizada.
- **Alcance:** pensada para unos cientos de registros; sin sincronización entre dispositivos, sin copias de seguridad más allá del CSV, sin varios usuarios, una sola moneda sin conversión.
- **Tamaño:** toda la lógica está en un único componente de 910 líneas; es adecuado para una demo, y sería lo primero que habría que dividir para mantenerla.
- **Autoría:** código escrito con IA bajo dirección y revisión humana, como se declara arriba.
- No es asesoría financiera ni una herramienta contable.
