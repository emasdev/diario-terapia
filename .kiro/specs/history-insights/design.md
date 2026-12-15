# Diario-Terapia — History & Insights Design

## 1. Objetivo arquitectónico

Implementar un módulo independiente para consultar, analizar y visualizar información generada por los diferentes módulos de Diario-Terapia.

Debe integrarse con la arquitectura existente sin duplicar la fuente de verdad de los registros.

La implementación deberá comenzar con una inspección del repositorio.

No asumir que las entidades, servicios o dependencias sugeridas en este documento ya existen.

## 2. Arquitectura general

Separar responsabilidades en cuatro capas:

### Domain

Contiene:
- Entidades y contratos.
- Reglas de negocio.
- Definición de patrones.
- Criterios de agregación.
- Modelos de observación.

No dependerá de React ni de IndexedDB.

### Application

Contiene casos de uso:
- Consultar historial.
- Filtrar registros.
- Calcular estadísticas.
- Detectar recurrencias.
- Comparar periodos.
- Generar reflexiones.
- Generar informes.

### Infrastructure

Contiene:
- Adaptadores a los repositorios existentes.
- Acceso a IndexedDB.
- Exportación PDF y CSV.
- Caché reconstruible.
- Gestión de fechas y zona horaria.

### Presentation

Contiene:
- Pantallas.
- Componentes.
- Filtros.
- Calendario.
- Gráficas.
- Detalles de observaciones.
- Informes.

## 3. Modelo de datos

Primero inspeccionar los modelos existentes.

El módulo deberá consumir registros estructurados de los diferentes módulos mediante contratos o adaptadores.

Modelo conceptual de registro:

### HistoricalRecord

- id
- moduleType
- recordType
- createdAt
- updatedAt
- localDate
- timezone
- structuredData
- tags
- sourceReference

Los campos definitivos dependerán de los modelos existentes.

No duplicar los registros originales en una segunda colección permanente.

### PatternObservation

- id
- patternType
- title
- description
- periodStart
- periodEnd
- observationCount
- sourceRecordIds
- detectionRule
- ruleVersion
- calculatedAt
- userFeedback
- userInterpretation

Este objeto representa una observación derivada, no una verdad sobre la persona.

### AnalysisPreferences

- selectedPeriod
- enabledModules
- enabledPatternTypes
- minimumObservationThresholds
- displayPreferences

Las preferencias deberán almacenarse localmente.

## 4. Repositorios y servicios

Definir contratos antes de implementar.

### HistoryRepository

Responsable de:
- Obtener registros.
- Filtrar registros.
- Consultar por identificador.
- Detectar cambios.
- Respetar eliminación y edición.

### StatisticsService

Responsable de:
- Agregaciones.
- Frecuencias.
- Distribuciones.
- Evolución temporal.
- Comparaciones.

### PatternDetectionService

Responsable de:
- Detectar recurrencias.
- Evaluar umbrales.
- Crear observaciones.
- Asociar observaciones con registros fuente.

### ReflectionService

Responsable de generar preguntas neutrales a partir de observaciones existentes.

No utilizar IA externa.

### ReportGenerationService

Responsable de:
- Construir informes.
- Seleccionar datos.
- Exportar PDF.
- Exportar CSV.

## 5. Motor de análisis

El motor será determinista.

Una misma entrada y una misma versión de reglas deberán producir el mismo resultado.

Cada regla deberá documentar:
- Qué datos utiliza.
- Qué datos excluye.
- Cómo normaliza la información.
- Qué umbral aplica.
- Qué resultado produce.
- Qué limitaciones tiene.

No implementar inferencias clínicas.

### Normalización de pensamientos

Conservar siempre el texto original.

Normalización inicial:
- Minúsculas.
- Espacios consecutivos normalizados.
- Puntuación normalizada cuando corresponda.

No asumir equivalencia semántica.

Permitir agrupación manual.

### Umbrales

- 1 observación: no patrón.
- 2 observaciones: recurrencia incipiente opcional.
- 3 o más: posible recurrencia.
- 5 o más observaciones emparejadas: asociación exploratoria.

Documentar que son umbrales iniciales de producto.

## 6. Periodos y fechas

Todos los cálculos deberán contemplar la zona horaria local.

Definir claramente los límites de cada periodo.

Evitar errores por:
- Cambios de horario.
- Diferencias UTC/local.
- Registros editados.
- Registros incompletos.
- Comparaciones entre periodos de diferente duración.

Las fechas mostradas al usuario deberán corresponder a su contexto local.

## 7. Caché

Las estadísticas podrán utilizar caché para mejorar el rendimiento.

La caché:
- Nunca será fuente de verdad.
- Deberá poder reconstruirse.
- Deberá invalidarse al editar o eliminar registros.
- Deberá considerar la versión de las reglas.
- No deberá sobrevivir como información válida si sus fuentes dejan de existir.

## 8. Diseño de interfaz

Respetar el sistema visual de Diario-Terapia.

Paleta:
- Fondo papel: #F5F0E6.
- Superficie: #FFFCF6.
- Tinta: #303C35.
- Secundario: #625F56.
- Verde botánico: #718575.
- Arena: #D9C8A9.
- Terracota: #B9795B.
- Bordes: #E5DED1.

### Pantallas

1. Historial cronológico.
2. Calendario.
3. Resumen de estadísticas.
4. Patrones.
5. Comparación de periodos.
6. Detalle de observación.
7. Informes.

### Experiencia móvil

Android es la prioridad.

- Diseñar primero para pantallas pequeñas.
- Evitar tablas horizontales como presentación principal.
- Preferir tarjetas y listas verticales.
- Permitir filtros mediante paneles o selectores móviles.
- Gráficas adaptables.
- Etiquetas legibles.
- Áreas táctiles cómodas.
- Evitar interacciones que dependan exclusivamente de hover.
- Mantener navegación consistente con el resto de la aplicación.

En escritorio se podrá aprovechar el espacio adicional sin crear una experiencia distinta.

## 9. Arquitectura PWA y offline

El módulo deberá funcionar dentro de la PWA.

Los datos se consultarán desde IndexedDB mediante los repositorios existentes.

El historial, las estadísticas y los patrones deberán poder consultarse offline.

No depender de APIs externas.

La exportación se realizará localmente cuando sea técnicamente posible.

No implementar sincronización en nube como parte de este módulo.

## 10. Rendimiento

- Evitar recalcular todos los registros ante cada interacción.
- Utilizar consultas y agregaciones eficientes.
- Paginar o virtualizar historiales extensos cuando sea necesario.
- Calcular estadísticas por periodo.
- Mantener la interfaz fluida en dispositivos Android de gama media.
- Evitar dependencias innecesarias.

Antes de incorporar librerías nuevas, revisar las existentes en el repositorio.

## 11. Pruebas

### Unitarias
- Normalización.
- Agregaciones.
- Umbrales.
- Comparaciones.
- Reglas de patrones.
- Manejo de fechas.

### Integración
- Repositorios.
- Edición y eliminación.
- Invalidación de caché.
- Trazabilidad.

### Interfaz
- Filtros.
- Calendario.
- Gráficas.
- Informes.
- Estados vacíos.

### PWA y Android
- Instalación.
- Apertura independiente.
- Navegación táctil.
- Funcionamiento offline.
- Persistencia tras cerrar y volver a abrir.
- Adaptación a pantallas pequeñas.

## 12. Restricciones

No:
- Crear diagnósticos.
- Inferir esquemas automáticamente.
- Interpretar causalidad.
- Enviar datos a servicios externos.
- Crear estadísticas ficticias.
- Duplicar modelos existentes.
- Introducir complejidad nativa sin necesidad.
- Cambiar la fuente de verdad de los registros.

## 13. Estrategia de implementación

La primera tarea de desarrollo será inspeccionar el repositorio y documentar cómo se almacenan actualmente los registros.

El diseño definitivo deberá adaptarse a las decisiones técnicas existentes y ser aprobado antes de modificar código.