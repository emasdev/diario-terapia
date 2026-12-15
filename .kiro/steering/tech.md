# Diario-Terapia — Technical Guidelines

## 1. Objetivo técnico

Establecer los principios y decisiones tecnológicas que deberán respetarse durante el desarrollo de Diario-Terapia.

La aplicación debe ser mobile-first, priorizar Android, funcionar offline y mantener los datos personales almacenados localmente.

La arquitectura debe ser modular, mantenible y preparada para evolucionar sin introducir complejidad innecesaria.

## 2. Plataforma prioritaria

**Android es la plataforma principal de Diario-Terapia.**

La experiencia deberá diseñarse y probarse primero en teléfonos Android.

La aplicación también deberá funcionar en navegadores de escritorio, pero las decisiones de diseño y usabilidad deben favorecer inicialmente la experiencia móvil.

## 3. Stack tecnológico

Stack propuesto para el MVP:

- React.
- TypeScript.
- Vite.
- Progressive Web App (PWA).
- IndexedDB para almacenamiento local.
- Recharts para visualizaciones, si resulta adecuado.
- Generación local de PDF y CSV.

Antes de incorporar dependencias nuevas, inspeccionar el repositorio y comprobar si ya existe una solución apropiada.

No introducir librerías redundantes.

## 4. Arquitectura PWA

Diario-Terapia deberá ser una Progressive Web App instalable.

Requisitos:

- Web App Manifest.
- Service Worker.
- Iconos de aplicación.
- Nombre e identidad propios.
- Instalación en la pantalla de inicio de Android.
- Apertura independiente del navegador cuando esté instalada.
- Estrategia de actualización controlada.
- Experiencia responsive.
- Funcionamiento offline.

La PWA deberá ofrecer una experiencia similar a una aplicación móvil independiente.

No depender de una conexión permanente a internet.

## 5. Arquitectura offline-first

Las funcionalidades esenciales deberán funcionar sin conexión.

El usuario deberá poder:

- Crear registros.
- Editar registros.
- Consultar registros anteriores.
- Registrar hábitos.
- Consultar estadísticas.
- Explorar patrones calculados localmente.
- Consultar el calendario.
- Generar exportaciones locales cuando sea posible.

No utilizar servicios externos para ejecutar las funcionalidades esenciales.

## 6. Almacenamiento

IndexedDB será el almacenamiento principal del MVP.

Principios:

- Los registros originales son la fuente de verdad.
- Las estadísticas son información derivada.
- Los resultados derivados deben poder reconstruirse.
- Las modificaciones deben invalidar los cálculos afectados.
- Las eliminaciones deben propagarse a los datos derivados.
- Los modelos deben ser estructurados y tipados.
- Evitar duplicar información entre módulos.

Implementar repositorios y servicios desacoplados del almacenamiento concreto.

No acceder directamente a IndexedDB desde componentes de interfaz.

## 7. Arquitectura modular

Organizar el proyecto por responsabilidades.

Separar, cuando corresponda:

- Domain: entidades, reglas y contratos.
- Application: casos de uso.
- Infrastructure: persistencia, adaptadores y servicios técnicos.
- Presentation: componentes, pantallas y navegación.

Los módulos funcionales deben mantener sus responsabilidades independientes.

Los módulos podrán relacionar registros mediante identificadores y contratos compartidos.

No crear dependencias circulares.

No introducir abstracciones innecesarias para funcionalidades que todavía no existen.

## 8. Estructura de datos

Los registros deberán guardar información estructurada además de texto libre.

Ejemplos:
- Emoción.
- Intensidad.
- Situación.
- Pensamiento.
- Distorsión cognitiva.
- Conducta.
- Contexto.
- Fecha y hora.
- Módulo de origen.

Los modelos deberán permitir evolución mediante versiones y migraciones de datos.

Los campos específicos de cada módulo deberán conservar su significado y validaciones.

No asumir que todos los módulos utilizan la misma estructura de registro.

## 9. Interfaz y experiencia móvil

Diseño mobile-first.

Requisitos:
- Navegación táctil.
- Controles cómodos.
- Formularios adaptados al teclado Android.
- Áreas táctiles suficientemente amplias.
- Diseño adaptable a diferentes resoluciones.
- Gráficas legibles en pantallas pequeñas.
- Estados de carga y error claros.
- Persistencia ante cierres inesperados.
- Recuperación de borradores cuando corresponda.

Evitar interacciones que dependan exclusivamente de hover.

## 10. Rendimiento

La aplicación debe funcionar fluidamente en dispositivos Android de gama media.

Prioridades:
- Carga inicial eficiente.
- Consultas IndexedDB optimizadas.
- Cálculos locales eficientes.
- Evitar renderizados innecesarios.
- Dividir código cuando aporte beneficios reales.
- Evitar dependencias pesadas.
- Paginar o virtualizar historiales extensos cuando sea necesario.

## 11. Gestión de errores

Implementar manejo explícito de:
- Errores de persistencia.
- Cuota de almacenamiento.
- Fallos de lectura y escritura.
- Migraciones incompatibles.
- Datos incompletos.
- Exportaciones fallidas.
- Actualizaciones de la PWA.

No comunicar que un registro fue guardado hasta confirmar que la operación de persistencia tuvo éxito.

No descartar silenciosamente información del usuario.

## 12. Pruebas

Incluir pruebas apropiadas para:
- Reglas de dominio.
- Casos de uso.
- Repositorios.
- Persistencia.
- Migraciones.
- Cálculos estadísticos.
- Detección de patrones.
- Componentes.
- Navegación.
- Funcionamiento offline.

Validar la instalación y el uso en un dispositivo Android real.

## 13. Evolución futura

La arquitectura deberá permitir evaluar posteriormente:

- Capacitor para empaquetar una aplicación Android nativa.
- Sincronización opc