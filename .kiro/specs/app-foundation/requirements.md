# Diario-Terapia — App Foundation Requirements

## 1. Objetivo

Establecer los fundamentos técnicos y arquitectónicos comunes que sustentarán todos los módulos de Diario-Terapia.

Este spec define la infraestructura base que permitirá:
- La instalación y funcionamiento de la aplicación como PWA en Android.
- El funcionamiento offline de las funcionalidades esenciales.
- El almacenamiento persistente de registros mediante IndexedDB.
- La navegación entre módulos.
- La exportación y respaldo de datos.
- La ejecución de pruebas automatizadas.

## 2. Principios arquitectónicos

### 2.1 Arquitectura de capas

La aplicación seguirá una arquitectura de cuatro capas:

- **Domain**: Entidades, contratos e interfaces que definen las reglas de negocio.
- **Application**: Casos de uso que orquestan la lógica de negocio.
- **Infrastructure**: Implementaciones de persistencia, adaptadores y servicios técnicos.
- **Presentation**: Componentes de interfaz, pantallas, layouts y navegación.

### 2.2 Principio de separación

Los componentes de interfaz (Presentation) no accederán directamente a IndexedDB. Toda la interacción con datos se realizará a través de repositorios y servicios definidos en Application e Infrastructure.

### 2.3 Fuente de verdad

Los registros originales creados por el usuario serán la única fuente de verdad.

Las estadísticas, patrones y otros datos derivados deberán poder reconstruirse a partir de los registros originales. No deberán existir datos derivados que no sean regenerables.

### 2.4 Contratos de datos

Antes de desarrollar cualquier módulo funcional, se establecerán contratos de datos compartidos que definan la estructura de los registros. Esto garantizará la compatibilidad entre módulos y la integridad de las consultas cross-module.

## 3. Requisitos funcionales

### REQ-AF-001 — Configuración del proyecto

El proyecto deberá utilizar:
- React 18+ como biblioteca de interfaz.
- TypeScript con configuración estricta.
- Vite como herramienta de build y desarrollo.
- ESLint y Prettier para linting y formateo.

### REQ-AF-002 — Progressive Web App

La aplicación deberá funcionar como PWA instalable.

Requisitos:
- Web App Manifest con nombre, icono, colores y configuración de pantalla completa.
- Service Worker con estrategia de caché adecuada para funcionamiento offline.
- Iconos de aplicación en múltiples resoluciones (72, 96, 128, 144, 152, 192, 384, 512).
- Nombre propio: "Diario-Terapia".
- Orientación portrait como predeterminada.
- Apertura independiente del navegador cuando esté instalada.

### REQ-AF-003 — Funcionamiento offline

Las funcionalidades esenciales deberán funcionar sin conexión a internet.

El usuario deberá poder:
- Crear nuevos registros.
- Editar registros existentes.
- Consultar registros anteriores.
- Consultar estadísticas calculadas localmente.
- Exportar datos cuando sea técnicamente posible.

La aplicación deberá detectar el estado de conectividad y mostrar indicadores claros.

### REQ-AF-004 — Almacenamiento local con IndexedDB

IndexedDB será el almacenamiento principal.

Requisitos:
- Utilizar Dexie.js como abstracción sobre IndexedDB.
- Implementar repositorios que encapsulen el acceso a la base de datos.
- Definir esquema de stores con versión y migraciones.
- Manejar errores de cuota de almacenamiento.
- Implementar transacciones cuando sea necesario actualizar múltiples stores.

### REQ-AF-005 — Modelo de datos base

Los registros deberán contener campos estructurados comunes:

```
BaseRecord:
  - id: string (UUID)
  - createdAt: Date
  - updatedAt: Date
  - localDate: string (YYYY-MM-DD)
  - localTime: string (HH:mm)
  - timezone: string
  - moduleType: string
  - recordType: string
  - tags: string[]
  - isDeleted: boolean
  - sourceReference?: string
```

Cada módulo funcional extenderá este modelo base con sus campos específicos.

### REQ-AF-006 — Migraciones de datos

El esquema de IndexedDB deberá soportar migraciones.

Requisitos:
- Versionado del esquema de base de datos.
- Migraciones incrementales.
- Migración de datos existentes cuando el esquema cambie.
- Validación de integridad post-migración.

### REQ-AF-007 — Navegación principal

La aplicación deberá implementar navegación entre módulos mediante React Router.

La ruta `/` será un **Dashboard propio de Diario-Terapia**, no una redirección a otro módulo.

Estructura de rutas:
```
/                       → Dashboard principal
/thoughts               → Registro de pensamientos (TCC)
/thoughts/new          → Nuevo pensamiento
/thoughts/:id          → Detalle del pensamiento
/schemas               → Terapia de esquemas
/schemas/new           → Nuevo registro de esquemas
/social-anxiety        → Ansiedad social
/social-anxiety/new    → Nuevo registro de ansiedad social
/habits                → Gestión de hábitos
/habits/:id            → Detalle de hábito
/habits/new            → Nuevo hábito
/behavioral-activation → Activación conductual (módulo independiente)
/behavioral-activation/new → Nuevo registro de activación conductual
/history               → Historial y estadísticas
/patterns              → Patrones personales
/reports               → Informes
/settings              → Configuración
```

El Dashboard proporcionará accesos visuales a los módulos principales y respetará la identidad visual de un cuaderno contemporáneo.

### REQ-AF-008 — Sistema de diseño

La interfaz deberá implementar el sistema visual definido en `.kiro/steering/design-system.md`.

Componentes requeridos:
- Tokens de color (paper, surface, ink, secondary, botanical, sand, terracotta, border).
- Tipografía Inter con jerarquía clara.
- Tarjetas con fondo surface, bordes sutiles y sombras discretas.
- Formularios con etiquetas explícitas y campos accesibles.
- Navegación mobile-first con controles táctiles adecuados.
- Estados: default, hover, focus, active, disabled, error.

### REQ-AF-009 — Manejo de errores

La aplicación deberá manejar errores de manera explícita.

Requisitos:
- No descartar silenciosamente datos del usuario.
- Confirmar operaciones de guardado antes de considerar completadas.
- Mostrar errores de persistencia claramente.
- Implementar guardado automático o recuperación de borradores cuando corresponda.
- Manejar errores de cuota de almacenamiento.
- Validar datos antes de persistir.

### REQ-AF-010 — Exportación de datos

El usuario podrá exportar sus datos mediante acción explícita.

Requisitos:
- Selección del contenido a exportar.
- Confirmación antes de generar el archivo.
- Generación local mediante File System Access API o download tradicional.
- Formato JSON para exportación completa.
- Validación de integridad post-exportación.

### REQ-AF-011 — Restauración de respaldos

El usuario podrá restaurar datos desde un archivo de respaldo.

Requisitos:
- Selección de archivo de respaldo.
- Validación de formato y estructura.
- Validación de integridad (checksum o validación de esquema).
- Merge o reemplazo según elección del usuario.
- Confirmación antes de sobrescribir datos existentes.
- Restauración de registros eliminados que existan en el respaldo.

### REQ-AF-012 — Seguridad local

La aplicación deberá implementar medidas de seguridad local.

**Decisión adoptada para el MVP:** Sin cifrado local.

Requisitos:
- Documentar claramente que IndexedDB NO está cifrada.
- No afirmar que los datos están cifrados.
- Advertir al usuario sobre las limitaciones del almacenamiento del navegador.
- No almacenar secretos en el cliente.
- Evaluar alternativas de cifrado para versiones futuras.

### REQ-AF-013 — Privacidad

La aplicación deberá respetar los principios de privacidad definidos en `.kiro/steering/privacy.md`.

Requisitos:
- Almacenamiento exclusivamente local durante el MVP.
- Sin transmisión automática de datos a servicios externos.
- Sin analítica de terceros.
- Notificaciones con mensajes neutrales.
- Posibilidad de eliminar todos los datos.

### REQ-AF-014 — Pruebas unitarias

El proyecto deberá incluir pruebas automatizadas.

Framework: Vitest + React Testing Library + @testing-library/jest-dom.

Cobertura requerida:
- Repositorios y acceso a datos.
- Casos de uso de aplicación.
- Utilidades y funciones de dominio.
- Componentes críticos de interfaz.

### REQ-AF-015 — Pruebas end-to-end

**Playwright se implementará en fase posterior**, cuando existan flujos funcionales que probar.

Por ahora, las pruebas E2E no forman parte de la fundación.

### REQ-AF-016 — Compatibilidad con Android

La aplicación deberá funcionar correctamente en dispositivos Android.

Requisitos:
- Diseñar primero para pantallas pequeñas.
- Controles táctiles con áreas adecuadas.
- Teclado Android compatible con formularios.
- Gráficas legibles en pantallas pequeñas.
- Instalación como PWA independiente.
- Persistencia tras cerrar y reabrir.
- Funcionamiento offline validado en dispositivo real.

## 4. Restricciones

No:
- Almacenar datos en la nube durante el MVP.
- Transmitir registros personales a servicios externos.
- Utilizar analítica de terceros.
- Crear diagnósticos automáticos.
- Guardar información sensible en localStorage (solo para preferencias no sensibles).
- Introducir dependencias sin justificación.
- Implementar funcionalidades que requieran conexión permanente.

## 5. Criterios de aceptación

La app-foundation se considerará completa cuando:

1. El proyecto configure correctamente React, TypeScript y Vite.
2. La PWA sea instalable y funcione offline.
3. IndexedDB esté configurada con Dexie y esquema versionado.
4. Los repositorios base permitan operaciones CRUD.
5. La navegación funcione entre módulos definidos.
6. El sistema de diseño esté implementado.
7. El manejo de errores funcione correctamente.
8. La exportación y restauración de datos esté operativa.
9. Las pruebas unitarias pasen.
10. La aplicación haya sido validada en un dispositivo Android real.