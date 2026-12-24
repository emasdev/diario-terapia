# Arquitectura y Documentación Técnica — Diario-Terapia

## 1. Arquitectura y decisiones técnicas

Diario-Terapia sigue una arquitectura por capas inspirada en Clean Architecture:

- `src/domain/`: Entidades e interfaces del dominio (`BaseRecord`, `ModuleType`, `CreateRecordInput`, `UpdateRecordInput`). Sin dependencias externas.
- `src/application/`: Contratos de repositorios (`IRecordRepository`) y servicios de aplicación (`ExportService`, `BackupService`).
- `src/infrastructure/`: Implementaciones concretas de persistencia y manejo de errores (`DiarioTerapiaDB` con Dexie, `RecordRepository`, `dexieErrorHandler`).
- `src/presentation/`: Componentes UI, pantallas (`HomeScreen`, `SettingsScreen`, etc.), navegación (`AppRouter`, `BottomNav`, `routes`) y estilos globales.
- `src/shared/`: Constantes de diseño (`colors`, `spacing`, `typography`) y utilidades (`date`, `uuid`, `storage`, `error`).

### Stack tecnológico
- **Frontend**: React 19 + TypeScript + Vite
- **Enrutamiento**: React Router v6
- **Persistencia local**: IndexedDB mediante Dexie.js
- **PWA**: `vite-plugin-pwa` (manifest `standalone`, soporte offline)
- **Pruebas**: Vitest + React Testing Library + jsdom

---

## 2. Esquema de base de datos (IndexedDB / Dexie)

Base de datos: `DiarioTerapiaDB` (versión `1`).

### Tabla `records`
Índices definidos en `src/infrastructure/database/db.ts`:
- `id` (clave primaria, UUID v4)
- `moduleType` (`thoughts` | `schemas` | `social-anxiety` | `habits` | `behavioral-activation` | `history` | `settings`)
- `localDate` (formato `YYYY-MM-DD`)
- `createdAt` (fecha ISO / `Date`)
- `*tags` (índice multi-entrada)
- `isDeleted` (booleano / `0` o `1` para borrado lógico)
- `[moduleType+localDate]` (índice compuesto)

---

## 3. API de repositorios (`IRecordRepository`)

Definida en `src/application/repositories/IRecordRepository.ts` e implementada en `RecordRepository`:

- `getAll(): Promise<BaseRecord[]>` — Retorna todos los registros no eliminados (`isDeleted === 0`).
- `getById(id: string): Promise<BaseRecord | undefined>` — Busca un registro por ID.
- `getByModuleType(moduleType: ModuleType): Promise<BaseRecord[]>` — Filtra registros activos por módulo.
- `getByDateRange(startDate: string, endDate: string): Promise<BaseRecord[]>` — Filtra por rango de `localDate`.
- `getByTag(tag: string): Promise<BaseRecord[]>` — Filtra por etiqueta.
- `create(input: CreateRecordInput): Promise<string>` — Crea un registro generando UUID, timestamps y zona horaria local.
- `update(id: string, updates: UpdateRecordInput): Promise<void>` — Actualiza campos y refresca `updatedAt`.
- `softDelete(id: string): Promise<void>` — Marca `isDeleted: true` sin borrar físicamente.
- `hardDelete(id: string): Promise<void>` — Elimina físicamente el registro.
- `search(query: string): Promise<BaseRecord[]>` — Búsqueda insensible a mayúsculas sobre registros activos.

---

## 4. Instrucciones de desarrollo

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Verificación de tipos y build de producción
npm run build

# Ejecutar pruebas
npm test -- --run
```

---

## 5. Limitaciones de seguridad y privacidad

- **Sin cifrado en reposo**: IndexedDB no está cifrada; cualquier persona con acceso al dispositivo y al navegador puede inspeccionar los datos locales.
- **Almacenamiento exclusivamente local**: No existe sincronización en la nube en el MVP.
- **Riesgo de pérdida de datos**: Limpiar los datos del navegador o desinstalar la PWA elimina la base de datos local. Se recomienda exportar respaldos JSON periódicamente desde **Configuración**.
