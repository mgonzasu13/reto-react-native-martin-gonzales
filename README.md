# TaskFlow - Reto React Native

Aplicación móvil desarrollada con React Native, Expo y TypeScript. Permite
administrar tareas en Redux y consultar un directorio desde una API remota.

## Funcionalidades

- Pantalla principal con navegación a las dos secciones.
- Lista de tareas almacenada en Redux.
- Creación de tareas mediante un modal.
- Validación para impedir tareas vacías.
- Persistencia de las tareas al navegar entre pantallas durante la sesión.
- Consulta automática del endpoint remoto.
- Estados de carga, error, reintento y lista vacía.
- Listado de nombres e imágenes cuando están disponibles.
- Pruebas de navegación, pantallas y Redux.

## Tecnologías

- Expo SDK 54
- React Native 0.81
- TypeScript
- React Navigation
- Redux Toolkit y React Redux
- Jest y React Native Testing Library

## Requisitos

- Node.js 20.19 o superior
- npm
- Expo Go en un teléfono Android, o Android Studio con un emulador

## Instalación

```bash
git clone <URL-DEL-REPOSITORIO>
cd reto-react-native
npm install
```

## Ejecución

Iniciar Expo:

```bash
npm start
```

Después, escanea el código QR con Expo Go.

Para abrir directamente el emulador de Android:

```bash
npm run android
```

## Verificaciones

Ejecutar las pruebas:

```bash
npm test
```

Verificar los tipos:

```bash
npm run typecheck
```

## Estructura

```text
src/
  features/tasks/       Estado Redux y pruebas del reducer
  navigation/           Stack y tipos de navegación
  screens/              Home, tareas, directorio y pruebas
  store/                Configuración y hooks tipados de Redux
  theme.ts              Colores y espaciado compartidos
```

## Decisiones técnicas

- Se utilizó Redux Toolkit porque es la forma oficial y moderna de trabajar
  con Redux.
- No se agregó `redux-persist`: el reto solicita conservar las tareas al
  navegar, y el store global ya cumple ese comportamiento.
- Se utilizó `fetch`, incluido en React Native, para evitar una dependencia
  innecesaria.
- La petición se realiza al montar `ListScreen`, como solicita el enunciado.
- La aplicación muestra un mensaje y permite reintentar si el servicio remoto
  no está disponible.

## Endpoint

```text
https://6172cfe5110a740017222e2b.mockapi.io/elements
```
