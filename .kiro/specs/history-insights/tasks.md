# Diario-Terapia — History & Insights Tasks

## Instrucciones generales

Implementar por fases.

Antes de programar:
- Leer `.kiro/steering/product.md`.
- Leer `.kiro/steering/tech.md`.
- Leer `.kiro/steering/privacy.md`.
- Leer `.kiro/steering/design-system.md`.
- Leer los requirements y design de este spec.
- Inspeccionar el repositorio.

No asumir que el proyecto necesita una arquitectura nueva.

No modificar funcionalidades ajenas al módulo.

Cada fase deberá incluir pruebas y validación antes de continuar.

## Fase 0 — Inspección y diagnóstico

- [ ] Inspeccionar estructura del repositorio.
- [ ] Identificar stack y dependencias.
- [ ] Identificar configuración PWA.
- [ ] Verificar compatibilidad y funcionamiento Android.
- [ ] Identificar almacenamiento IndexedDB.
- [ ] Identificar modelos y repositorios existentes.
- [ ] Identificar módulos que generan registros.
- [ ] Evaluar qué información estructurada está disponible.
- [ ] Detectar duplicaciones y brechas de datos.
- [ ] Proponer arquitectura de integración.
- [ ] Identificar pruebas existentes.

**Gate:** presentar diagnóstico y propuesta. Esperar aprobación antes de implementar.

## Fase 1 — Fundación del historial

- [ ] Definir contrato de consulta de registros.
- [ ] Adaptar los repositorios existentes.
- [ ] Implementar consulta cronológica.
- [ ] Implementar filtros.
- [ ] Implementar paginación si resulta necesaria.
- [ ] Implementar estados vacíos y errores.
- [ ] Implementar pruebas unitarias y de integración.

**Gate:** historial funcional con datos reales y sin duplicación de registros.

## Fase 2 — Calendario

- [ ] Implementar calendario adaptable.
- [ ] Mostrar indicadores de actividad.
- [ ] Permitir seleccionar fechas.
- [ ] Consultar registros por día.
- [ ] Validar zona horaria.
- [ ] Validar experiencia táctil Android.

**Gate:** calendario correcto en Android y escritorio.

## Fase 3 — Estadísticas

- [ ] Implementar selección de periodos.
- [ ] Implementar agregaciones generales.
- [ ] Implementar estadísticas emocionales.
- [ ] Implementar estadísticas cognitivas.
- [ ] Implementar estadísticas de hábitos.
- [ ] Implementar estadísticas de actividad.
- [ ] Implementar gráficas adaptables.
- [ ] Implementar estados de datos insuficientes.
- [ ] Probar cálculos con datos de prueba controlados.

**Gate:** todas las estadísticas deben ser reproducibles y derivarse de datos reales.

## Fase 4 — Patrones

- [ ] Implementar normalización conservando originales.
- [ ] Implementar detección de recurrencias.
- [ ] Implementar umbrales configurados.
- [ ] Implementar patrones emocionales.
- [ ] Implementar patrones cognitivos.
- [ ] Implementar patrones de esquemas registrados.
- [ ] Implementar observaciones de ansiedad social.
- [ ] Implementar asociaciones exploratorias.
- [ ] Implementar trazabilidad hacia registros fuente.
- [ ] Implementar feedback del usuario.
- [ ] Implementar interpretación personal editable.

**Gate:** ninguna observación debe presentarse sin criterio y registros fuente identificables.

## Fase 5 — Comparación temporal

- [ ] Permitir seleccionar dos periodos.
- [ ] Calcular diferencias absolutas.
- [ ] Calcular variaciones porcentuales cuando sean válidas.
- [ ] Mostrar tamaño de muestra.
- [ ] Mostrar limitaciones de comparación.
- [ ] Validar periodos sin datos.

**Gate:** comparaciones correctas sin conclusiones automáticas de mejoría o deterioro.

## Fase 6 — Reflexión

- [ ] Definir catálogo de preguntas neutrales.
- [ ] Asociar preguntas a tipos de observación.
- [ ] Evitar preguntas cuando no existan datos suficientes.
- [ ] Permitir registrar interpretaciones personales.
- [ ] Permitir descartar observaciones.

**Gate:** las reflexiones no deberán sonar a diagnóstico ni a juicio.

## Fase 7 — Informes

- [ ] Implementar selección de contenido.
- [ ] Implementar generación PDF.
- [ ] Implementar exportación CSV.
- [ ] Implementar confirmación explícita.
- [ ] Validar que los informes solo incluyan información seleccionada.
- [ ] Validar funcionamiento local.

**Gate:** exportaciones correctas y controladas por el usuario.

## Fase 8 — Integridad y privacidad

- [ ] Validar invalidación de caché.
- [ ] Validar eliminación de registros fuente.
- [ ] Validar reconstrucción de estadísticas.
- [ ] Validar funcionamiento offline.
- [ ] Validar ausencia de transmisión externa.
- [ ] Validar manejo de errores de almacenamiento.
- [ ] Validar exportación y eliminación de datos.

**Gate:** no deben quedar resultados derivados obsoletos ni transmisiones no autorizadas.

## Fase 9 — Validación Android

- [ ] Instalar PWA en un dispositivo Android real.
- [ ] Validar apertura independiente.
- [ ] Validar navegación táctil.
- [ ] Validar formularios y filtros.
- [ ] Validar gráficas en pantallas pequeñas.
- [ ] Validar persistencia al cerrar la aplicación.
- [ ] Validar uso offline.
- [ ] Validar rendimiento con volumen representativo de registros.
- [ ] Corregir problemas de usabilidad.

**Gate:** el módulo debe poder utilizarse cómodamente desde Android.

## Fase 10 — Revisión final

- [ ] Ejecutar todas las pruebas.
- [ ] Revisar accesibilidad.
- [ ] Revisar diseño visual.
- [ ] Revisar rendimiento.
- [ ] Revisar requisitos de privacidad.
- [ ] Documentar limitaciones conocidas.
- [ ] Actualizar documentación técnica.
- [ ] Presentar resumen de implementación.

## Definición de terminado

El módulo se considerará terminado cuando:
- Cumpla los requisitos aprobados.
- Funcione offline.
- Sea usable en Android.
- Utilice los registros existentes.
- No duplique fuentes de verdad.
- Sus estadísticas sean reproducibles.
- Sus observaciones sean trazables.
- Respete la privacidad.
- Todas las pruebas relevantes pasen.

No marcar una tarea como terminada si solamente se implementó su interfaz sin conectar la funcionalidad real.