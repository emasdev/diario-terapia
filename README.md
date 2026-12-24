# Diario-Terapia (MVP)

Aplicación web progresiva (PWA) local-first para registro de pensamientos TCC, diario libre, seguimiento básico de hábitos e historial de registros.

> *Date cuenta. Sé coherente. Actúa.*

## Requisitos previos

- Node.js 18+
- npm

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción (TypeScript + Vite + PWA)
npm run build

# Previsualizar build de producción
npm run preview

# Ejecutar pruebas
npm test -- --run
```

## Documentación técnica

Consulta [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para detalles sobre:
- Arquitectura por capas y decisiones técnicas
- Esquema de base de datos (Dexie / IndexedDB)
- API de repositorios (`IRecordRepository`)
- Limitaciones de seguridad y privacidad
