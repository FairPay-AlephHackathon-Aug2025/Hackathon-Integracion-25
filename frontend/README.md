# Blockchain Contract Manager - Frontend

Una aplicación React moderna para gestionar contratos inteligentes en la blockchain Ethereum.

## 🚀 Características

### Funcionalidades Principales
- **Dashboard Completo**: Vista general con información de sesión y estadísticas
- **Gestión de Sesiones**: Iniciar, cerrar y cancelar sesiones de contratos
- **Reporte de Uso**: Reportar consumo de unidades y calcular costos
- **Gestión de Depósitos**: Agregar fondos adicionales a sesiones existentes
- **Cálculos en Tiempo Real**: Calcular costos y verificar disponibilidad de unidades
- **Estadísticas Globales**: Monitorear métricas del contrato

### Interfaz de Usuario
- **Diseño Moderno**: UI limpia y profesional con Tailwind CSS
- **Responsive**: Optimizada para dispositivos móviles y desktop
- **Navegación Intuitiva**: Sistema de pestañas para organizar funcionalidades
- **Notificaciones**: Sistema de toast para feedback del usuario
- **Iconos**: Iconografía consistente con Lucide React

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- npm o yarn
- Backend API funcionando en `http://localhost:3001`

## 🛠️ Instalación

1. **Clonar el repositorio** (si no lo has hecho ya):
```bash
cd frontend
```

2. **Instalar dependencias**:
```bash
npm install
```

3. **Configurar variables de entorno** (opcional):
Crear un archivo `.env` en la raíz del proyecto:
```env
REACT_APP_API_URL=http://localhost:3001/api
```

4. **Iniciar la aplicación**:
```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## 🏗️ Estructura del Proyecto

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SessionInfo.js      # Información de sesión actual
│   │   ├── GlobalStats.js      # Estadísticas globales
│   │   └── SessionActions.js   # Acciones de gestión
│   ├── services/
│   │   └── api.js             # Servicios de API
│   ├── App.js                 # Componente principal
│   ├── App.css               # Estilos de la aplicación
│   ├── index.js              # Punto de entrada
│   └── index.css             # Estilos globales
├── package.json
└── README.md
```

## 🔧 Configuración de la API

La aplicación está configurada para conectarse a tu backend en `http://localhost:3001/api`. Si necesitas cambiar la URL de la API:

1. **Opción 1**: Crear archivo `.env`:
```env
REACT_APP_API_URL=http://tu-servidor:puerto/api
```

2. **Opción 2**: Modificar `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://tu-servidor:puerto/api';
```

## 📱 Uso de la Aplicación

### Dashboard
- Vista general con información de sesión actual
- Estadísticas globales del contrato
- Acceso rápido a todas las funcionalidades

### Información de Sesión
- Detalles completos de la sesión activa
- Estado, depósitos, unidades consumidas
- Fecha de inicio y reembolsos disponibles

### Acciones
- **Iniciar Sesión**: Crear nueva sesión con precio unitario y depósito
- **Reportar Uso**: Registrar consumo de unidades
- **Agregar Depósito**: Añadir fondos adicionales
- **Cerrar Sesión**: Liquidar fondos y finalizar sesión
- **Cancelar Sesión**: Devolver todos los fondos
- **Calcular Costo**: Obtener costo estimado de unidades
- **Verificar Consumo**: Comprobar si se pueden consumir unidades

### Estadísticas
- Total de sesiones creadas
- Ganancias totales del contrato
- Balance actual del contrato

## 🎨 Tecnologías Utilizadas

- **React 18**: Framework de interfaz de usuario
- **Axios**: Cliente HTTP para llamadas a la API
- **React Toastify**: Sistema de notificaciones
- **Lucide React**: Iconografía moderna
- **CSS Personalizado**: Estilos similares a Tailwind CSS

## 🔌 Endpoints Consumidos

La aplicación consume todos los endpoints de tu API:

### GET Endpoints
- `GET /api/session` - Información de sesión
- `GET /api/stats` - Estadísticas globales
- `GET /api/calculate-cost?units=X` - Calcular costo
- `GET /api/can-consume?units=X` - Verificar consumo

### POST Endpoints
- `POST /api/start-session` - Iniciar sesión
- `POST /api/report-usage` - Reportar uso
- `POST /api/add-deposit` - Agregar depósito
- `POST /api/close-session` - Cerrar sesión
- `POST /api/cancel-session` - Cancelar sesión

## 🚀 Scripts Disponibles

```bash
# Iniciar en modo desarrollo
npm start

# Construir para producción
npm run build

# Ejecutar tests
npm test

# Eyectar configuración (irreversible)
npm run eject
```

## 🔧 Personalización

### Cambiar Colores
Modifica las variables CSS en `src/index.css` para personalizar el esquema de colores.

### Agregar Nuevas Funcionalidades
1. Crear nuevo componente en `src/components/`
2. Agregar endpoint en `src/services/api.js`
3. Integrar en `src/App.js`

### Modificar Estilos
Los estilos están organizados en:
- `src/index.css`: Utilidades CSS globales
- `src/App.css`: Estilos específicos de la aplicación
- Clases inline: Para estilos específicos de componentes

## 🐛 Solución de Problemas

### Error de Conexión a la API
1. Verificar que el backend esté ejecutándose en `http://localhost:3001`
2. Comprobar la configuración de CORS en el backend
3. Revisar la URL de la API en `src/services/api.js`

### Errores de Dependencias
```bash
# Limpiar cache de npm
npm cache clean --force

# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Problemas de Rendimiento
- Verificar que el backend esté optimizado
- Revisar las llamadas a la API en la consola del navegador
- Considerar implementar caché para datos estáticos

## 📄 Licencia

Este proyecto es parte del sistema de gestión de contratos blockchain.

## 🤝 Contribución

Para contribuir al proyecto:
1. Fork el repositorio
2. Crear una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Crear un Pull Request

---

**Desarrollado para interacción con contratos inteligentes en Ethereum**
