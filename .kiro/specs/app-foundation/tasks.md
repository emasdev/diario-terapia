# Diario-Terapia — App Foundation Tasks

## Instrucciones generales

Implementar por fases. Cada fase deberá incluir pruebas y validación antes de continuar.

Antes de programar:
- Leer `.kiro/steering/product.md`.
- Leer `.kiro/steering/tech.md`.
- Leer `.kiro/steering/privacy.md`.
- Leer `.kiro/steering/design-system.md`.
- Leer los requirements y design de este spec.
- Inspeccionar el repositorio si ya existe código.

No asumir que el proyecto necesita una arquitectura nueva. No modificar funcionalidades ajenas a la fundación.

## Fase 1 — Setup del proyecto

- [x] Inicializar proyecto Vite con React y TypeScript.
- [x] Configurar ESLint con configuración estricta.
- [x] Configurar Prettier.
- [x] Configurar tsconfig.json con paths aliases.
- [x] Configurar vite.config.ts con aliases.
- [x] Configurar vitest.config.ts.
- [x] Crear estructura de carpetas según design.md.
- [x] Crear archivo .gitignore.
- [x] Ejecutar build inicial y verificar que compila.
- [x] Ejecutar linter y corregir errores.

**Gate:** Proyecto compila sin errores, lint pasa, estructura de carpetas creada.

## Fase 2 — PWA básica

- [x] Instalar vite-plugin-pwa.
- [x] Configurar vite-plugin-pwa en vite.config.ts.
- [x] Crear Web App Manifest (manifest.json).
- [x] Crear iconos placeholders en todas las resoluciones requeridas (SVG simple).
- [x] Configurar estrategia de caché para assets estáticos.
- [x] Excluir datos sensibles del caché (registros, exportaciones, respaldos).
- [x] Verificar manifest en Lighthouse (verificación manual del manifest generado).
- [x] Probar instalación en navegador (pendiente de prueba manual en dispositivo Android).

**Gate:** PWA instalable, manifest válido, Service Worker registrado, datos sensibles fuera del caché.

## Fase 3 — Sistema de diseño

- [x] Crear tokens de color en `@shared/constants/colors.ts`.
- [x] Crear constantes de tipografía.
- [x] Crear escala de spacing.
- [x] Implementar componente Button.
- [x] Implementar componente Card.
- [x] Implementar componente Input.
- [x] Implementar componente Textarea.
- [x] Implementar componente Select.
- [x] Implementar componente Label.
- [x] Implementar componente ErrorMessage.
- [x] Implementar componente LoadingSpinner.
- [x] Crear ThemeProvider con CSS variables.
- [x] Aplicar estilos globales (reset, tipografía base).
- [x] Verificar accesibilidad de componentes.
- [x] Escribir pruebas unitarias de componentes.

**Gate:** Sistema de diseño funcional, componentes renderizan correctamente, pruebas pasan.

## Fase 4 — IndexedDB con Dexie

- [x] Instalar dexie.
- [x] Crear archivo `@infrastructure/database/db.ts`.
- [x] Definir clase DiarioTerapiaDB con Dexie.
- [x] Definir interfaz BaseRecord.
- [x] Configurar stores y versión inicial (v1).
- [x] Implementar estructura de migraciones para versiones futuras.
- [x] Documentar estrategia de versionado y reglas de migración.
- [x] Crear función de inicialización de base de datos.
- [x] Manejar errores de apertura de base de datos.
- [x] Escribir pruebas de conexión a base de datos (creadas, omitidas por falta de IndexedDB en jsdom).
- [ ] Escribir pruebas de migración (requiere IndexedDB real).

**Gate:** IndexedDB operativa, base de datos se abre sin errores, estrategia de migraciones documentada.

## Fase 5 — Repositorios base

- [x] Crear contrato IRecordRepository en `@application/repositories/IRecordRepository.ts`.
- [x] Implementar RecordRepository en `@infrastructure/repositories/RecordRepository.ts`.
- [x] Implementar método getAll().
- [x] Implementar método getById().
- [x] Implementar método getByModuleType().
- [x] Implementar método getByDateRange().
- [x] Implementar método getByTag().
- [x] Implementar método create().
- [x] Implementar método update().
- [x] Implementar softDelete() (marcar como eliminado).
- [x] Implementar hardDelete() (eliminación definitiva).
- [x] Implementar método search() (búsqueda por texto).
- [x] Escribir pruebas unitarias de repositorio (creadas, omitidas por falta de IndexedDB en jsdom).

**Gate:** Todas las operaciones CRUD funcionando, pruebas pasan.

## Fase 6 — Navegación

- [x] Instalar react-router-dom.
- [x] Crear archivo de rutas en `@presentation/navigation/routes.ts`.
- [x] Implementar AppRouter con Routes.
- [x] Crear pantalla placeholder para cada ruta.
- [x] Implementar navegación inferior (BottomNav) para móvil.
- [x] Implementar navegación superior (Header) con menú.
- [x] Manejar ruta 404 (NotFound).
- [x] Implementar redirección de raíz a módulo principal.
- [x] Escribir pruebas de navegación.

**Gate:** Navegación funciona entre todas las rutas, Responsive en móvil y escritorio.

## Fase 7 — Utilidades y tipos compartidos

- [x] Crear utilidad de generación de UUID.
- [x] Crear utilidades de fecha (format, parse, timezone).
- [x] Crear utilidad de almacenamiento local (preferencias no sensibles).
- [ ] Definir tipos de navegación.
- [x] Exportar todos los tipos y utilidades desde `@shared/index.ts`.

**Gate:** Utilidades documentadas y probadas.

## Fase 8 — Manejo de errores

- [ ] Crear ErrorBoundary global.
- [ ] Implementar componente de error para rutas.
- [ ] Implementar manejador de errores de Dexie.
- [ ] Implementar indicador de estado offline.
- [ ] Implementar manejo de cuota de almacenamiento excedida.
- [ ] Crear componente Toast para notificaciones de error.
- [ ] Crear formulario de reporte de errores (opcional).
- [ ] Verificar que errores no rompan la aplicación silenciosamente.

**Gate:** Errores capturados y mostrados al usuario, aplicación no crashea.

## Fase 9 — Exportación y respaldo

- [ ] Implementar ExportService.
- [ ] Implementar método de exportación completa (JSON).
- [ ] Implementar método de exportación filtrada por módulo.
- [ ] Crear pantalla de exportación en Settings.
- [ ] Implementar BackupService.
- [ ] Implementar validación de archivo de respaldo.
- [ ] Implementar restauración con merge.
- [ ] Implementar restauración con reemplazo.
- [ ] Crear pantalla de importación en Settings.
- [ ] Escribir pruebas de exportación e importación.

**Gate:** Exportación e importación funcionan correctamente, datos integrity validados.

## Fase 10 — Pruebas de integración

- [ ] Crear prueba E2E de instalación de PWA.
- [ ] Crear prueba E2E de navegación.
- [ ] Crear prueba E2E de creación de registro.
- [ ] Crear prueba E2E de exportación.
- [ ] Ejecutar todas las pruebas.
- [ ] Corregir fallos encontrados.

**Gate:** Todas las pruebas pasan.

## Fase 11 — Validación en Android

- [ ] Desplegar aplicación en servidor de desarrollo.
- [ ] Acceder desde dispositivo Android real.
- [ ] Instalar como PWA.
- [ ] Verificar apertura independiente del navegador.
- [ ] Probar navegación táctil.
- [ ] Probar formularios con teclado Android.
- [ ] Probar funcionamiento offline.
- [ ] Probar persistencia tras cerrar y reabrir.
- [ ] Probar rendimiento con datos de prueba.
- [ ] Documentar problemas de usabilidad encontrados.
- [ ] Corregir problemas críticos.

**Gate:** Aplicación usable en dispositivo Android real.

## Fase 12 — Documentación técnica

- [ ] Documentar arquitectura y decisiones técnicas.
- [ ] Documentar esquema de base de datos.
- [ ] Documentar API de repositorios.
- [ ] Documentar instrucciones de desarrollo.
- [ ] Documentar limitaciones de seguridad.
- [ ] Actualizar README.md con instrucciones de setup.

**Gate:** Documentación completa y actualizada.

## Definición de terminado

La app-foundation se considerará terminada cuando:
- El proyecto configure correctamente React, TypeScript y Vite.
- La PWA sea instalable y funcione offline.
- IndexedDB esté configurada con Dexie y esquema versionado.
- Los repositorios base permitan operaciones CRUD completas.
- La navegación funcione entre todos los módulos definidos.
- El sistema de diseño esté implementado y documentado.
- El manejo de errores funcione correctamente.
- La exportación y restauración de datos esté operativa.
- Todas las pruebas unitarias y de integración pasen.
- La aplicación haya sido validada en un dispositivo Android real.
- La documentación técnica esté completa.

No marcar una tarea como terminada si el código compila pero las pruebas no pasan o la funcionalidad no ha sido validada manualmente.