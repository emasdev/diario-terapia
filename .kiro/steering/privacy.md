# Diario-Terapia — Privacy Guidelines

## 1. Principio fundamental

La información registrada en Diario-Terapia puede contener datos psicológicos, emocionales, conductuales y personales altamente sensibles.

La privacidad debe formar parte de la arquitectura desde el inicio.

**El usuario debe conservar el control de sus datos.**

La aplicación debe funcionar bajo el principio de privacidad por defecto.

## 2. Almacenamiento local

Durante el MVP:

- Los registros se almacenarán localmente en el dispositivo.
- IndexedDB será el almacenamiento principal.
- No habrá sincronización automática en la nube.
- No se transmitirán registros personales a servidores externos.
- Los análisis se ejecutarán localmente.

La aplicación deberá seguir funcionando sin conexión.

## 3. Sin transmisión automática

Queda prohibido transmitir automáticamente información personal a:

- Servicios externos de IA.
- APIs de análisis psicológico.
- Plataformas de analítica de terceros.
- Sistemas publicitarios.
- Servicios de seguimiento del comportamiento.

No enviar pensamientos, emociones, esquemas, hábitos ni registros terapéuticos fuera del dispositivo.

Cualquier futura integración que requiera transmitir información deberá contar con consentimiento explícito, informado y específico.

## 4. Inteligencia artificial

La IA externa no forma parte del MVP.

No enviar registros personales a modelos externos.

Si en el futuro se incorpora IA:
- Debe ser opcional.
- Debe explicar qué información será transmitida.
- Debe solicitar consentimiento explícito.
- Debe permitir utilizar la aplicación sin IA.
- Debe permitir controlar qué información se comparte.
- No debe realizar diagnósticos automáticos.
- No debe presentar sus interpretaciones como verdades clínicas.

## 5. Datos derivados

Las estadísticas, patrones y observaciones también deben tratarse como información sensible.

Por lo tanto:
- Deben permanecer localmente.
- No deben enviarse a servicios externos.
- Deben poder reconstruirse a partir de los registros originales.
- Deben invalidarse cuando cambien sus fuentes.
- Deben eliminarse cuando dependan de registros eliminados.

La información derivada no debe conservarse de manera que permita reconstruir datos que el usuario haya eliminado.

## 6. Exportación

El usuario podrá exportar sus datos mediante una acción explícita.

Requisitos:
- Selección del contenido que desea exportar.
- Confirmación antes de generar el archivo.
- Generación local siempre que sea posible.
- No enviar automáticamente archivos a servicios externos.
- No compartir informes sin autorización del usuario.

Los informes podrán contener información especialmente sensible. La interfaz deberá recordarlo antes de exportar.

## 7. Eliminación de datos

El usuario deberá poder eliminar registros individuales y, cuando se implemente la gestión general de datos, eliminar toda su información.

La eliminación deberá contemplar:
- Registros originales.
- Estadísticas derivadas.
- Observaciones de patrones.
- Cachés.
- Datos temporales relacionados.

No mantener copias ocultas de información eliminada.

Cuando existan copias de seguridad futuras, deberán tener reglas de eliminación claramente documentadas.

## 8. Notificaciones

Las notificaciones no deberán revelar información psicológica o personal.

Evitar mostrar en la pantalla bloqueada:
- Pensamientos registrados.
- Emociones.
- Esquemas.
- Información sobre consumo de sustancias.
- Información sobre pornografía.
- Contenido de sesiones terapéuticas.

Utilizar mensajes neutrales y configurables.

Las notificaciones deberán ser opcionales.

## 9. Analítica y telemetría

No incorporar analítica de terceros que recolecte datos terapéuticos o personales.

No utilizar herramientas de seguimiento publicitario.

Si en el futuro se requiere telemetría técnica, deberá:
- Ser opcional cuando corresponda.
- No incluir contenido de registros.
- No incluir información psicológica.
- Minimizar los datos recolectados.
- Documentar su finalidad.

## 10. Seguridad local

Implementar medidas apropiadas para proteger la información:

- Evitar exposición innecesaria de datos.
- No incluir registros personales en logs.
- No insertar contenido del usuario como HTML ejecutable.
- Validar entradas.
- Proteger operaciones de exportación.
- Evitar almacenar secretos en el cliente.
- Mantener dependencias actualizadas.

No asumir que IndexedDB está cifrada automáticamente.

Si se implementa cifrado local, deberá definirse una estrategia de gestión de claves que no comprometa la recuperación de datos.

## 11. Almacenamiento del navegador

La aplicación deberá informar claramente que los datos locales pueden perderse por situaciones como:
- Eliminación de datos del navegador.
- Desinstalación o limpieza de almacenamiento.
- Fallos del dispositivo.
- Falta de espacio.

No presentar el almacenamiento local como una copia de seguridad garantizada.

Evaluar mecanismos de exportación y respaldo controlados por el usuario.

## 12. Privacidad en Android

La aplicación deberá:
- Evitar exponer información sensible en notificaciones.
- Evitar compartir datos mediante intents sin acción explícita.
- No solicitar permisos innecesarios.
- No recolectar ubicación.
- No acceder a contactos.
- No acceder al micrófono ni a la cámara sin una función justificada y consentimiento.
- Mantener la experiencia principal disponible offline.

## 13. Transparencia

El usuario debe poder entender:
- Dónde se almacenan sus datos.
- Qué información se guarda.
- Qué cálculos se realizan.
- Qué información se exporta.
- Qué acciones eliminan datos.
- Qué capacidades requieren conexión.

No utilizar afirmaciones absolutas de seguridad que no puedan demostrarse.

## 14. Reglas para Kiro

Antes de implementar cualquier funcionalidad:

1. Identificar qué datos personales procesa.
2. Determinar dónde se almacenan.
3. Verificar que no exista transmisión no autorizada.
4. Evaluar los datos derivados.
5. Considerar los efectos de editar y eliminar registros.
6. Evitar incluir datos personales en logs y errores.
7. Documentar cualquier excepción a estos principios.

La privacidad no es una funcionalidad opcional ni una tarea posterior: es una condición de aceptación de todas las funcionalidades de Diario-Terapia.