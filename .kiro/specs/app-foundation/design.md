# Diario-Terapia — App Foundation Design

## 1. Objetivo arquitectónico

Este documento define el diseño técnico de la fundación de Diario-Terapia. Establece la estructura del proyecto, configuración de herramientas, arquitectura de datos, sistema de diseño y estrategia de implementación.

## 2. Estructura del proyecto

### 2.1 Organización de carpetas

```
diario-terapia/
├── public/
│   ├── manifest.json
│   ├── icons/
│   │   ├── icon-72x72.png
│   │   ├── icon-96x96.png
│   │   ├── icon-128x128.png
│   │   ├── icon-144x144.png
│   │   ├── icon-152x152.png
│   │   ├── icon-192x192.png
│   │   ├── icon-384x384.png
│   │   └── icon-512x512.png
│   └── robots.txt
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   │   └── BaseRecord.ts
│   │   ├── contracts/
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── application/
│   │   ├── useCases/
│   │   │   └── index.ts
│   │   ├── repositories/
│   │   │   ├── IRecordRepository.ts
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── infrastructure/
│   │   ├── database/
│   │   │   ├── db.ts
│   │   │   ├── migrations.ts
│   │   │   └── index.ts
│   │   ├── repositories/
│   │   │   └── RecordRepository.ts
│   │   ├── services/
│   │   │   ├── ExportService.ts
│   │   │   ├── BackupService.ts
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── presentation/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Textarea.tsx
│   │   │   │   ├── Select.tsx
│   │   │   │   ├── Label.tsx
│   │   │   │   ├── ErrorMessage.tsx
│   │   │   │   ├── LoadingSpinner.tsx
│   │   │   │   └── index.ts
│   │   │   └── layout/
│   │   │       ├── Header.tsx
│   │   │       ├── Footer.tsx
│   │   │       ├── Sidebar.tsx
│   │   │       └── index.ts
│   │   ├── screens/
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── ThoughtsScreen.tsx
│   │   │   ├── SchemasScreen.tsx
│   │   │   ├── SocialAnxietyScreen.tsx
│   │   │   ├── HabitsScreen.tsx
│   │   │   ├── BehavioralActivationScreen.tsx
│   │   │   ├── HistoryScreen.tsx
│   │   │   ├── PatternsScreen.tsx
│   │   │   ├── ReportsScreen.tsx
│   │   │   ├── SettingsScreen.tsx
│   │   │   └── index.ts
│   │   ├── layouts/
│   │   │   ├── MainLayout.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   └── index.ts
│   │   ├── navigation/
│   │   │   ├── AppRouter.tsx
│   │   │   ├── routes.ts
│   │   │   └── index.ts
│   │   ├── hooks/
│   │   │   ├── useRecords.ts
│   │   │   ├── useDatabase.ts
│   │   │   ├── useExport.ts
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── shared/
│   │   ├── types/
│   │   │   ├── record.ts
│   │   │   ├── navigation.ts
│   │   │   └── index.ts
│   │   ├── utils/
│   │   │   ├── date.ts
│   │   │   ├── uuid.ts
│   │   │   ├── storage.ts
│   │   │   └── index.ts
│   │   ├── constants/
│   │   │   ├── colors.ts
│   │   │   ├── typography.ts
│   │   │   ├── spacing.ts
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .kiro/
│   ├── steering/
│   └── specs/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── prettier.config.cjs
└── vitest.config.ts
```

## 3. Configuración técnica

### 3.1 Testing

**Frameworks:**
- Vitest como test runner.
- React Testing Library para componentes.
- @testing-library/jest-dom para matchers.

**No se incluirá Playwright en la fundación.** Se agregará en fase posterior cuando existan flujos funcionales.

### 3.2 TypeScript

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@domain/*": ["src/domain/*"],
      "@application/*": ["src/application/*"],
      "@infrastructure/*": ["src/infrastructure/*"],
      "@presentation/*": ["src/presentation/*"],
      "@shared/*": ["src/shared/*"]
    }
  }
}
```

### 3.2 Vite

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@domain': resolve(__dirname, './src/domain'),
      '@application': resolve(__dirname, './src/application'),
      '@infrastructure': resolve(__dirname, './src/infrastructure'),
      '@presentation': resolve(__dirname, './src/presentation'),
      '@shared': resolve(__dirname, './src/shared'),
    },
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-router-dom'],
          infrastructure: ['dexie'],
        },
      },
    },
  },
});
```

### 3.3 Dependencias base

Producción:
- react ^18.3.0
- react-dom ^18.3.0
- react-router-dom ^6.x
- dexie ^4.x
- uuid ^9.x
- vite-plugin-pwa ^0.x (para Service Worker)

Desarrollo:
- typescript
- vite
- @vitejs/plugin-react
- vite-plugin-pwa
- eslint
- prettier
- vitest
- @testing-library/react
- @testing-library/jest-dom
- @testing-library/user-event
- @types/react
- @types/react-dom
- @types/uuid
- jsdom

## 4. IndexedDB con Dexie

### 4.1 Versión inicial (v1)

```typescript
import Dexie, { Table } from 'dexie';

export interface BaseRecord {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  localDate: string;
  localTime: string;
  timezone: string;
  moduleType: string;
  recordType: string;
  tags: string[];
  isDeleted: boolean;
  sourceReference?: string;
  [key: string]: unknown;
}

export class DiarioTerapiaDB extends Dexie {
  records!: Table<BaseRecord, string>;

  constructor() {
    super('DiarioTerapiaDB');
    this.version(1).stores({
      records: 'id, moduleType, recordType, localDate, createdAt, *tags',
    });
  }
}

export const db = new DiarioTerapiaDB();
```

### 4.2 Estrategia de versionado y migraciones

**Principio:** Nunca ejecutar una migración destructiva sin estrategia de protección de datos.

**Versión 1 (inicial):**
- Store: `records` con índices `id, moduleType, recordType, localDate, createdAt, *tags`
- No hay datos previos, no requiere migración

**Para futuras versiones:**
1. Agregar nuevo bloque `.stores()` con los cambios necesarios
2. Implementar función de migración dentro del bloque `version().upgrade()`
3. Probar la migración con datos existentes
4. Documentar cada cambio de versión

**Estructura de migración:**
```typescript
this.version(nuevaVersión)
  .stores({ /* nuevos stores */ })
  .upgrade(tx => {
    // Migrar datos de versión anterior
    return tx.table('records').toCollection().modify(record => {
      // Transformaciones necesarias
    });
  });
```

**Reglas:**
- Siempre mantener los datos existentes.
- Nuevos campos opcionales:默认值 en la aplicación, no en la DB.
- Índices nuevos: no afectar datos existentes.
- Eliminación de índices: no eliminar datos.
- No renombrar campos directamente; usar transformación.

### 4.3 Pruebas de migración

- Crear pruebas que verifiquen la migración de datos existentes.
- Verificar que los índices se crean correctamente.
- Verificar que no se pierden datos.

### 4.4 Contrato de repositorio

```typescript
import { BaseRecord } from '@domain/entities/BaseRecord';

export interface IRecordRepository {
  getAll(): Promise<BaseRecord[]>;
  getById(id: string): Promise<BaseRecord | undefined>;
  getByModuleType(moduleType: string): Promise<BaseRecord[]>;
  getByDateRange(startDate: string, endDate: string): Promise<BaseRecord[]>;
  getByTag(tag: string): Promise<BaseRecord[]>;
  create(record: Omit<BaseRecord, 'id'>): Promise<string>;
  update(id: string, updates: Partial<BaseRecord>): Promise<void>;
  softDelete(id: string): Promise<void>;
  hardDelete(id: string): Promise<void>;
  search(query: string): Promise<BaseRecord[]>;
}
```

## 5. PWA

### 5.1 vite-plugin-pwa

Se utilizará vite-plugin-pwa para generar el Service Worker automáticamente.

**Configuración en vite.config.ts:**
- Modo: generateSW
- Estrategias de caché: solo para recursos estáticos (assets)
- Excluir de caché: registros de usuario, exportaciones, respaldos
- RegisterType: autoUpdate
- Include fallback: 'offline.html' para navegación offline

### 5.2 Web App Manifest

```json
{
  "name": "Diario-Terapia",
  "short_name": "Diario",
  "description": "Aplicación personal de autoconocimiento y reflexión psicológica",
  "start_url": "/",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#F5F0E6",
  "theme_color": "#718575",
  "icons": [
    {
      "src": "/icons/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["health", "lifestyle", "productivity"]
}
```

### 5.3 Service Worker

vite-plugin-pwa genera automáticamente el Service Worker con estrategia **CacheFirst** para assets estáticos.

**Restricciones de caché:**
- NO almacenar registros psicológicos en caché del Service Worker.
- NO almacenar archivos de exportación en caché.
- NO almacenar archivos de respaldo en caché.
- Solo caché para: HTML, CSS, JS, fuentes, iconos, imágenes estáticas de la interfaz.

El Service Worker deberá:
- Precachear recursos esenciales (HTML, CSS, JS, icons).
- Interceptar requests y servir desde caché cuando esté offline.
- Actualizarse en background y notificar al usuario.
- Manejar la navegación offline con una página fallback.

### 5.4 Iconos

Utilizar placeholders provisionales (SVG simple o color sólido) para las siguientes resoluciones:
- 72x72
- 96x96
- 128x128
- 144x144
- 152x152
- 192x192
- 384x384
- 512x512

### 5.5 Registro de Service Worker

```typescript
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(
      (registration) => {
        console.log('SW registered:', registration);
      },
      (error) => {
        console.log('SW registration failed:', error);
      }
    );
  });
}
```

## 6. Sistema de diseño

### 6.1 Tokens de color

```typescript
export const colors = {
  paper: '#F5F0E6',
  surface: '#FFFCF6',
  ink: '#303C35',
  secondary: '#625F56',
  botanical: '#718575',
  sand: '#D9C8A9',
  terracotta: '#B9795B',
  border: '#E5DED1',
} as const;
```

### 6.2 Componentes base

Los componentes de UI deberán:
- Recibir tokens de diseño como props o mediante contexto.
- Soportar estados: default, hover, focus, active, disabled, error.
- Ser accesibles (ARIA, keyboard navigation).
- Ser compatibles con mobile-first.

### 6.3 Tipografía

- Familia: Inter, system-ui, sans-serif.
- Jerarquía: h1, h2, h3, h4, body, small, caption.
- Tamaños escalables mediante REM.

### 6.4 Espaciado

Escala de spacing:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- xxl: 48px

## 7. Navegación

### 7.1 Dashboard principal

La ruta `/` será un **Dashboard propio de Diario-Terapia**, no una redirección a otro módulo.

El Dashboard deberá:
- Mostrar mensaje de bienvenida con el concepto "Date cuenta".
- Proporcionar accesos visuales a los módulos principales.
- Respetar la identidad visual definida en design-system.md.
- Ser coherente con la experiencia de un cuaderno contemporáneo.

**Por ahora, el Dashboard solo tendrá la estructura visual y los accesos.** Los módulos funcionales se implementarán posteriormente.

### 7.2 Estructura de rutas

```typescript
export const routes = {
  home: '/',
  thoughts: '/thoughts',
  thoughtsNew: '/thoughts/new',
  thoughtsDetail: (id: string) => `/thoughts/${id}`,
  schemas: '/schemas',
  schemasNew: '/schemas/new',
  socialAnxiety: '/social-anxiety',
  socialAnxietyNew: '/social-anxiety/new',
  habits: '/habits',
  habitsDetail: (id: string) => `/habits/${id}`,
  habitsNew: '/habits/new',
  behavioralActivation: '/behavioral-activation',
  behavioralActivationNew: '/behavioral-activation/new',
  history: '/history',
  patterns: '/patterns',
  reports: '/reports',
  settings: '/settings',
} as const;
```

### 7.2 Navegación móvil

Implementar navegación inferior (bottom navigation) para móvil:
- 4-5 acciones principales visibles.
- Acceso rápido a módulos más utilizados.
- Badge o indicador para elementos pendientes.

## 8. Seguridad local y privacidad

### 8.1 Decisión de cifrado

**El MVP utilizará almacenamiento sin cifrado.**

### 8.2 Limitaciones documentadas

- IndexedDB NO está cifrada por defecto en ningún navegador.
- Los datos son visibles para cualquier persona con acceso físico al dispositivo.
- Los datos pueden perderse por: limpieza del navegador, desinstalación, fallo del dispositivo, falta de espacio.
- No afirmar que IndexedDB está cifrada.

### 8.3 Restricciones de privacidad

- NO enviar información personal fuera del dispositivo.
- NO incluir datos personales en logs.
- NO incluir datos personales en caché del Service Worker.
- NO utilizar analítica de terceros.
- NOTIFICACIONES deben usar mensajes neutrales.

### 8.4 Análisis de alternativas de cifrado

**Sin cifrado (MVP - adoptado):**
- Ventaja: Simplicidad, sin riesgo de pérdida de clave.
- Limitación: Datos visibles si alguien tiene acceso físico al dispositivo.
- Recomendación: Apropiado para MVP con documentación clara.

**Web Crypto API:**
- Ventaja: Cifrado AES-GCM nativo del navegador.
- Limitación: La clave debe almacenarse en algún lugar (memory, IndexedDB, password del usuario).
- Consideración: Si se usa password, el usuario debe recordarla; si se guarda la clave, sigue expuesta.

**Conclusión:**
El MVP utilizará almacenamiento sin cifrado, documentando claramente esta limitación. Se advertirá al usuario que los datos locales pueden perderse por limpieza del navegador, desinstalación o fallo del dispositivo.

## 9. Exportación y respaldo

### 9.1 Formato de exportación

```typescript
interface BackupData {
  version: 1;
  exportedAt: string;
  records: BaseRecord[];
  metadata: {
    totalRecords: number;
    modules: string[];
    dateRange: { start: string; end: string };
  };
}
```

### 9.2 Proceso de exportación

1. El usuario selecciona qué exportar (todos los registros o módulos específicos).
2. Se confirma la acción.
3. Se generan los datos en formato JSON.
4. Se ofrece download mediante blob URL.
5. Se muestra mensaje de éxito/error.

### 9.3 Proceso de restauración

1. El usuario selecciona archivo de respaldo.
2. Se valida el formato JSON y estructura.
3. Se valida integridad (número de registros, campos requeridos).
4. Se pregunta si quiere hacer merge o reemplazar.
5. Se confirma la acción.
6. Se restauran los registros.
7. Se invalidan cachés y estadísticas derivadas.

## 10. Manejo de errores

### 10.1 Errores de persistencia

- Capturar errores de Dexie (QuotaExceededError, TransactionInactiveError).
- Mostrar mensaje claro al usuario.
- Ofrecer opciones: exportar datos, liberar espacio, reintentar.

### 10.2 Errores de navegación

- Manejar rutas no encontradas con componente 404.
- Redireccionar a ruta válida cuando sea apropiado.

### 10.3 Errores de red

- Detectar estado offline mediante navigator.onLine.
- Mostrar indicador visual de modo offline.
- Deshabilitar funcionalidades que requieran red.

## 11. Pruebas

### 11.1 Unitarias (Vitest)

- Repositorios: operaciones CRUD, búsquedas, filtros.
- Utilidades: fechas, UUID, formateo.
- Componentes UI: rendering, estados, interacciones básicas.

### 11.2 Integración

- Navegación entre rutas.
- Flujo completo de creación y edición.
- Migraciones de IndexedDB.

### 11.3 E2E (Playwright) — opcional

- Instalación de PWA.
- Flujos críticos de usuario.

## 12. Restricciones técnicas

- No utilizar localStorage para datos de registros (solo preferencias UI).
- No guardar información sensible en cookies.
- No依赖 de APIs externas para funcionalidades offline.
- No crear cuentas ni solicitar email en MVP.
- No incluir código de analítica externo.
- No minificar en desarrollo (facilitar debugging).