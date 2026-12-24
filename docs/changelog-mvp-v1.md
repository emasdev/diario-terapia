# Diario-Terapia — Tareas y Cambios de la Versión MVP (v0.1.0)

Registro consolidado de todo lo construido y validado en esta versión, siguiendo la estructura de fases y tareas de `.kiro/specs/`.

## 1. Inspección, diagnóstico y base técnica

- [x] Inspeccionar repositorio, `.kiro/steering/` y `.kiro/specs/` (`app-foundation` y `history-insights`).
- [x] Completar **Fase 0 — Inspección y diagnóstico** en `.kiro/specs/history-insights/tasks.md`.
- [x] Definir tipos de navegación en `src/shared/types/navigation.ts` (Fase 7 de `app-foundation`).
- [x] Corregir bug crítico en `src/infrastructure/repositories/RecordRepository.ts`: `getAll()` ahora usa `.filter(record => !record.isDeleted).toArray()` en lugar de `.where('isDeleted').equals(0)` (que fallaba en IndexedDB real).
- [x] Resolver incompatibilidad de `vite` 8 / `vitest` 5 (`rolldown`) cambiando a Node.js `v22.22.0` via `nvm`.
- [x] Ejecutar `npx vitest run` (51 pruebas pasando; 2 suites de IndexedDB omitidas por falta de API en `jsdom`).

## 2. Módulo principal: Registro TCC

- [x] Crear entidad de dominio `src/domain/entities/ThoughtRecord.ts` con las secciones A–F:
  - A. Situación
  - B. Pensamientos automáticos múltiples con convicción (0–100%)
  - C. Emociones comunes y personalizadas con intensidad (0–100%)
  - D. Lo que ocurrió realmente
  - E. Contraste: pensamientos frente a la realidad (preguntas orientadoras)
  - F. Aprendizaje
- [x] Implementar `src/presentation/screens/ThoughtsScreen.tsx` con lista cronológica de borradores en progreso y entradas guardadas.
- [x] Implementar `src/presentation/screens/ThoughtsNewScreen.tsx` para crear y editar entradas:
  - Campos cómodos mobile-first para Android.
  - Ningún campo obligatorio.
  - Autoguardado automático en IndexedDB como borrador (`status: 'draft'`).
  - Guardado explícito como borrador o entrada completa (`status: 'completed'`).
- [x] Implementar `src/presentation/screens/ThoughtsDetailScreen.tsx` con vista de lectura, edición y eliminación (`softDelete`).
- [x] Conectar rutas `/thoughts/:id` y `/thoughts/:id/edit` en `src/presentation/navigation/routes.ts` y `src/presentation/navigation/AppRouter.tsx`.

## 3. Historial y calendario mensual

- [x] Conectar `src/presentation/screens/HistoryScreen.tsx` a `recordRepository.getAll()` ordenado cronológicamente.
- [x] Implementar `src/presentation/components/history/CalendarView.tsx` y `CalendarView.module.css`:
  - Vista mensual navegable (`‹` / `›`), semana empezando en lunes.
  - Indicador visual (`terracotta`) en los días con notas registradas.
  - Filtro de registros al seleccionar una fecha (usando `localDate` para respetar zona horaria local).
- [x] Agregar selector **Calendario / Lista** en `HistoryScreen`.

## 4. Navegación en escritorio y móvil

- [x] Corregir `src/presentation/components/layout/Header.module.css` para que el encabezado no se oculte en escritorio (`>= 768px`).
- [x] Agregar menú superior en `src/presentation/components/layout/Header.tsx` con enlaces y estado activo para **Inicio**, **Pensamientos**, **Historial** y **Configuración**.
- [x] Agregar botón **«← Volver»** en `Header.tsx` cuando el usuario no está en Inicio.
- [x] Mantener `BottomNav` para navegación móvil en pantallas `< 768px`.

## 5. Integración en `emasdev-site-2023` (`https://emasdev.mx/diario-terapia/`)

- [x] Configurar `vite.config.ts` con `base`, `start_url`, `scope` e iconos usando `VITE_BASE`.
- [x] Configurar `<BrowserRouter basename={import.meta.env.BASE_URL}>` en `AppRouter.tsx`.
- [x] Agregar enlace **«Diario-Terapia»** (`/diario-terapia/`) en `emasdev-site-2023/src/components/Header.jsx`.
- [x] Configurar rewrite `/diario-terapia/**` → `/diario-terapia/index.html` en `emasdev-site-2023/firebase.json`.
- [x] Compilar con `VITE_BASE=/diario-terapia/` y copiar el build PWA (`dist/`) a `emasdev-site-2023/public/diario-terapia/`.

## 6. Firebase Auth (Google) y persistencia cifrada en Firestore

- [x] Instalar SDK `firebase`.
- [x] Crear `.env` con las credenciales `VITE_FIREBASE_*` (sin inicializar `getAnalytics` para respetar `privacy.md`).
- [x] Crear `.env.example` y agregar `.env` a `.gitignore`.
- [x] Implementar `src/infrastructure/auth/firebase.ts` (`signInWithGoogle`, `signOutFromGoogle`, `subscribeToAuthChanges`, `getFirebaseDb`).
- [x] Crear pantalla `src/presentation/screens/LoginScreen.tsx` y proteger `AppRouter.tsx` para requerir sesión con Google al entrar.
- [x] Agregar tarjeta **Cuenta (Google)** en `src/presentation/screens/SettingsScreen.tsx`.
- [x] Implementar cifrado del lado del cliente con Web Crypto API (`AES-GCM` 256-bit) en `src/infrastructure/crypto/recordCrypto.ts`.
- [x] Implementar sincronización en segundo plano en `src/infrastructure/sync/firestoreSync.ts` bajo `diario-terapia/{uid}/records/{recordId}`.
- [x] Conectar `pushRecordToFirestore`, `deleteRecordFromFirestore` y `pullRecordsFromFirestore` en `RecordRepository.ts` y `AppRouter.tsx`, registrando errores en consola sin exponer texto personal.

## 7. Pendientes / Siguientes pasos

- [ ] Desplegar `emasdev-site-2023` (`npm run build && firebase deploy`).
- [ ] Verificar en Firebase Console (`emas-dev-s`):
  - Google Sign-In habilitado en *Authentication → Sign-in method*.
  - `emasdev.mx` agregado en *Authorized domains*.
  - Reglas de Firestore restringidas a `request.auth != null && request.auth.uid == userId` en `/diario-terapia/{userId}/records/{recordId}`.
- [ ] Validar en DevTools (`[Firestore Sync]`) la escritura y descarga real en Firestore.
- [ ] Completar **Fase 11 — Validación en Android** (instalación PWA, uso offline, persistencia tras cerrar/reabrir).
- [ ] Agregar `fake-indexeddb` para ejecutar los 28 tests de `database.test.ts` y `RecordRepository.test.ts` en `jsdom`.
