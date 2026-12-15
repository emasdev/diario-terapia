# Diario-Terapia — History & Insights

## 1. Objetivo

Construir el módulo de historial, estadísticas y patrones de Diario-Terapia.

Este módulo permitirá al usuario consultar sus registros, observar recurrencias y comprender relaciones entre sus experiencias, pensamientos, emociones y comportamientos.

No debe realizar diagnósticos ni presentar sus observaciones como verdades clínicas.

## 2. Principios

- Mobile-first: Android es la plataforma prioritaria.
- PWA instalable y funcional offline.
- Local-first: los datos permanecen en el dispositivo.
- Privacidad por defecto.
- Análisis determinista, explicable y reproducible.
- El usuario conserva el control de las interpretaciones.
- No confundir correlación con causalidad.
- No interpretar la ausencia de registros como fracaso.
- No presentar estadísticas como evaluaciones clínicas.

## 3. Requisitos funcionales

### REQ-001 — Historial unificado

El sistema deberá mostrar los registros de los distintos módulos en una cronología unificada.

Cada elemento deberá mostrar:
- Fecha y hora.
- Tipo de registro.
- Módulo de origen.
- Información descriptiva disponible.
- Estado del registro, cuando corresponda.

El usuario podrá abrir, consultar, editar y eliminar sus registros según las capacidades del módulo de origen.

### REQ-002 — Búsqueda y filtros

El usuario podrá filtrar registros por:
- Periodo.
- Módulo.
- Emoción.
- Etiquetas.
- Palabras clave.
- Tipo de actividad.

Los filtros deberán poder combinarse.

### REQ-003 — Calendario

Mostrar un calendario con indicadores discretos de actividad.

El calendario no deberá comunicar éxito o fracaso mediante colores, puntuaciones o rachas.

Al seleccionar un día se mostrarán los registros correspondientes.

### REQ-004 — Estadísticas generales

Mostrar estadísticas para periodos de:
- 7 días.
- 30 días.
- 90 días.
- 6 meses.
- 12 meses.
- Periodo personalizado.

Incluir, cuando existan datos:
- Número de registros.
- Frecuencia de emociones.
- Intensidad emocional.
- Evolución temporal.
- Actividad por módulo.
- Frecuencia de hábitos.
- Actividades de activación conductual.

### REQ-005 — Patrones emocionales

Identificar posibles recurrencias en:
- Emociones.
- Intensidad emocional.
- Contextos.
- Situaciones desencadenantes registradas.

Cada observación deberá mostrar el periodo analizado, el número de registros y los registros que la sustentan.

### REQ-006 — Patrones cognitivos

Permitir observar:
- Pensamientos recurrentes.
- Distorsiones cognitivas registradas.
- Contextos asociados.
- Cambios en la valoración de pensamientos.

La normalización inicial podrá contemplar minúsculas, espacios y puntuación, pero deberá conservar siempre el texto original.

No agrupar automáticamente pensamientos diferentes por una supuesta similitud semántica no validada.

El usuario podrá agrupar o separar pensamientos manualmente.

### REQ-007 — Patrones de esquemas

Permitir consultar frecuencias y recurrencias de esquemas, modos y estilos de afrontamiento registrados por el usuario.

No inferir esquemas automáticamente a partir de la frecuencia de palabras o emociones.

Las interpretaciones serán hipótesis editables y no diagnósticos.

### REQ-008 — Ansiedad social

Permitir consultar la evolución de:
- Situaciones sociales registradas.
- Ansiedad anticipatoria.
- Ansiedad experimentada.
- Conductas de evitación.
- Conductas de seguridad.
- Predicciones frente a resultados observados.
- Aprendizajes de experimentos conductuales.

### REQ-009 — Hábitos

Mostrar estadísticas individuales para cada hábito configurado.

Incluir:
- Frecuencia.
- Objetivos personales.
- Días de registro.
- Impulsos y desencadenantes cuando se hayan registrado.
- Periodos de abstinencia cuando correspondan.
- Historial de lapsos sin penalización.

No imponer objetivos ni interpretar una interrupción como fracaso.

La pornografía y la masturbación deberán tratarse como conceptos distintos. El seguimiento de pornografía no deberá registrar contenido sexual específico ni URLs.

### REQ-010 — Relaciones entre módulos

Permitir explorar asociaciones entre:
- Emociones y pensamientos.
- Emociones y hábitos.
- Esquemas y situaciones.
- Ansiedad social y conductas.
- Actividades y estados emocionales.

Las asociaciones deberán identificarse como exploratorias y no causales.

Para presentar una asociación se requerirán al menos cinco observaciones emparejadas.

### REQ-011 — Comparación de periodos

Permitir comparar dos periodos seleccionados.

Mostrar:
- Valores de cada periodo.
- Diferencia absoluta.
- Porcentaje de variación cuando exista un denominador válido.
- Número de registros de cada periodo.

No utilizar automáticamente etiquetas como mejoría o deterioro.

### REQ-012 — Reflexión

Presentar preguntas neutrales relacionadas con los datos observados.

Ejemplos:
- ¿Qué reconoces en estos registros?
- ¿Hay algo que se repita?
- ¿Qué diferencias observas entre ambos periodos?
- ¿Qué interpretación le darías a esta observación?

El usuario podrá marcar una observación como relevante, no relevante o pendiente, y añadir su propia interpretación.

### REQ-013 — Informes

Permitir generar informes:
- Semanales.
- Mensuales.
- Personalizados.

Formatos:
- PDF.
- CSV.

El usuario deberá seleccionar qué información incluir y confirmar explícitamente la exportación.

### REQ-014 — Trazabilidad

Toda observación derivada deberá permitir consultar:
- Periodo analizado.
- Número de registros considerados.
- Criterio utilizado.
- Registros fuente.
- Fecha de cálculo.
- Versión de la regla de análisis.

Las observaciones deberán poder reconstruirse a partir de los registros originales.

### REQ-015 — Calidad de datos

Considerar:
- Registros incompletos.
- Registros editados.
- Registros eliminados.
- Diferencias de zona horaria.
- Fechas y horas locales.
- Ausencia de registros.
- Cambios en las categorías de los módulos.

No calcular estadísticas con datos que no cumplan los criterios necesarios sin indicarlo.

### REQ-016 — Experiencia Android

El módulo deberá funcionar correctamente en teléfonos Android.

Requisitos:
- Interfaz mobile-first.
- Navegación táctil.
- Gráficas legibles en pantallas pequeñas.
- Filtros utilizables desde el móvil.
- Formularios y selectores adaptados al teclado Android.
- Instalación como PWA.
- Apertura independiente del navegador cuando esté instalada.
- Funcionamiento offline.
- Persistencia local de los registros.

### REQ-017 — Privacidad

Los análisis deberán ejecutarse localmente.

No se transmitirán registros personales a servicios externos.

No se utilizarán servicios externos de IA ni analítica de terceros para procesar información terapéutica.

El usuario podrá exportar y eliminar sus datos.

Al eliminar un registro fuente, deberán invalidarse los resultados derivados que dependan de él.

### REQ-018 — Ausencia de datos suficientes

Cuando no existan suficientes datos, mostrar:

«Todavía no hay suficientes registros para identificar un patrón».

No generar ejemplos ficticios que parezcan estadísticas reales.

No interpretar la falta de registros como deterioro.

## 4. Reglas de presentación de patrones

Estos umbrales son decisiones iniciales de producto, no criterios clínicos universales.

- Una observación: no constituye un patrón.
- Dos observaciones: pueden mostrarse como recurrencia incipiente si el usuario lo solicita.
- Tres o más: puede mostrarse como posible recurrencia.
- Cinco o más observaciones emparejadas: requisito inicial para asociaciones exploratorias.

Los umbrales deberán documentarse y ser configurables.

## 5. Criterios de aceptación generales

El módulo estará listo cuando:

1. Los registros puedan consultarse de forma unificada.
2. Los filtros y periodos funcionen correctamente.
3. Las estadísticas se calculen a partir de datos reales.
4. Los patrones sean explicables y trazables.
5. Las asociaciones no se presenten como causalidad.
6. La eliminación o modificación de registros invalide los resultados derivados.
7. El módulo funcione offline.
8. La experiencia sea usable en Android.
9. Las exportaciones sean explícitas y controladas.
10. No existan diagnósticos, juicios o mensajes punitivos.