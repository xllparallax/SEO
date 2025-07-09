<!-- # React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```

--- -->

# Documentación del Proyecto

## Descripción General

Este proyecto es una aplicación web moderna construida con React, TypeScript y Vite. Está diseñada para ser una plataforma escalable y fácil de mantener, con un enfoque en la gestión de restaurantes, clientes y campañas de marketing. La aplicación cuenta con un sistema de autenticación, internacionalización y una arquitectura basada en componentes.

## Características Principales

- **Stack Tecnológico Moderno:** React, TypeScript, Vite.
- **Enrutamiento Avanzado:** Gestión de rutas con TanStack Router, incluyendo rutas anidadas y protegidas.
- **Gestión de Estado:** Implementación de React Query para el manejo de datos asíncronos y cacheo.
- **Internacionalización (i18n):** Soporte para múltiples idiomas (inglés y español) utilizando `i18next`.
- **Componentes Reutilizables:** Una amplia gama de componentes de UI que aseguran consistencia y agilizan el desarrollo.
- **Autenticación:** Sistema de autenticación y gestión de sesiones.
- **Estructura Escalable:** Organización del código por funcionalidades para facilitar el crecimiento y mantenimiento.

## Estructura del Proyecto

El proyecto sigue una estructura organizada por funcionalidades, lo que facilita la localización y modificación del código.

```
/
├── public/               # Archivos estáticos y recursos públicos
├── src/
│   ├── components/       # Componentes de UI reutilizables
│   ├── context/          # Contextos de React (ej. Auth)
│   ├── data/             # Datos de prueba (mocks)
│   ├── restaurants/      # Lógica y componentes específicos de la funcionalidad de restaurantes
│   ├── routes/           # Definición de las rutas de la aplicación
│   ├── services/         # Servicios (ej. gestión de sesión)
│   ├── types/            # Definiciones de tipos de TypeScript
│   ├── const.ts          # Constantes globales
│   ├── http.ts           # Configuración del cliente HTTP (axios)
│   ├── i18n.ts           # Configuración de internacionalización
│   ├── main.tsx          # Punto de entrada de la aplicación
│   └── App.css           # Estilos globales
├── .gitignore
├── package.json          # Dependencias y scripts del proyecto
├── tsconfig.json         # Configuración de TypeScript
└── vite.config.ts        # Configuración de Vite
```

## Dependencias Principales

A continuación se listan las librerías más importantes utilizadas en el proyecto, junto con su versión y un enlace a su documentación oficial.

| Librería                      | Versión    | Documentación                                                               | Descripción                                                                 |
| ----------------------------- | ---------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **React**                     | `~18.3.1`  | [react.dev](https://react.dev/)                                             | Librería principal para la construcción de la interfaz de usuario.          |
| **Vite**                      | `^5.3.1`   | [vitejs.dev](https://vitejs.dev/)                                           | Herramienta de desarrollo que ofrece un servidor de desarrollo rápido y HMR. |
| **TypeScript**                | `^5.2.2`   | [typescriptlang.org](https://www.typescriptlang.org/docs/)                  | Superset de JavaScript que añade tipado estático.                           |
| **TanStack Router**           | `^1.40.0`  | [tanstack.com/router](https://tanstack.com/router/v1/docs/overview)         | Enrutador para aplicaciones React con búsqueda de tipo seguro.              |
| **TanStack Query**            | `^5.48.0`  | [tanstack.com/query](https://tanstack.com/query/v5/docs/react/overview)     | Librería para la obtención, cacheo y actualización de datos en React.       |
| **i18next**                   | `^23.11.5` | [i18next.com](https://www.i18next.com/overview/getting-started)             | Framework de internacionalización para JavaScript.                          |
| **axios**                     | `^1.7.2`   | [axios-http.com](https://axios-http.com/docs/intro)                         | Cliente HTTP basado en promesas para el navegador y Node.js.                |
| **Tailwind CSS**              | `^3.4.4`   | [tailwindcss.com](https://tailwindcss.com/docs)                           | Framework de CSS "utility-first" para un diseño rápido y personalizado.     |
| **ESLint**                    | `^9.5.0`   | [eslint.org](https://eslint.org/docs/latest/user-guide/getting-started)     | Herramienta de linting para identificar y corregir problemas en el código.  |

## Scripts Disponibles

En el archivo `package.json`, puedes encontrar los siguientes scripts:

- `npm run dev`: Inicia el servidor de desarrollo con Vite.
- `npm run build`: Compila la aplicación para producción.
- `npm run lint`: Ejecuta ESLint para analizar el código en busca de errores.
- `npm run preview`: Inicia un servidor local para previsualizar el build de producción.

## Internacionalización (i18n)

La configuración de `i18next` se encuentra en `src/i18n.ts`. Los archivos de traducción están en la carpeta `public/locales/{idioma}/{namespace}.json`. La aplicación detecta el idioma del navegador y carga las traducciones correspondientes.

## Enrutamiento

El enrutamiento se gestiona con **TanStack Router**, que utiliza una convención basada en archivos para definir las rutas. La configuración principal se encuentra en `src/routes/__root.tsx`, que actúa como el layout raíz de la aplicación.

### Estructura de Rutas

La estructura de las rutas en el directorio `src/routes` sigue un patrón específico:

- **Archivos:** Un archivo como `index.tsx` o `about.tsx` define una ruta. Por ejemplo, `src/routes/about.tsx` corresponde a la ruta `/about`.
- **Directorios:** Un directorio crea una ruta anidada. Por ejemplo, `src/routes/dashboard/settings.tsx` corresponde a la ruta `/dashboard/settings`.

### Layouts y Rutas Anidadas

- **`__root.tsx`:** Es el archivo principal que define el layout global de la aplicación. Aquí se suelen colocar elementos comunes como la barra de navegación y el pie de página.
- **Rutas de Layout:** Un archivo con el prefijo `_` (como `_authenticated.tsx`) define un layout para un grupo de rutas. Este layout se aplica a todas las rutas anidadas dentro del mismo directorio.
- **Grupos de Rutas:** Los directorios con paréntesis `()` se utilizan para agrupar rutas sin afectar a la URL. Esto es útil para organizar la estructura de archivos y aplicar layouts a secciones específicas de la aplicación.

### Ejemplo de Estructura de Rutas

```
src/routes/
├── __root.tsx            # Layout principal de la aplicación
├── _authenticated.tsx      # Layout para rutas que requieren autenticación
├── (agents)/             # Grupo de rutas para "agentes"
│   └── restaurants/      # Ruta /restaurants (para agentes)
│       └── index.tsx     # Componente para la ruta /restaurants
├── login/                # Ruta /login
│   └── index.tsx         # Componente para la ruta /login
└── index.tsx             # Componente para la ruta principal (/)
```

### Componentes y Lógica en Rutas

Dentro de cada archivo de ruta (ej. `index.tsx`), se sigue la siguiente estructura:

1.  **`createFileRoute`:** Se utiliza esta función de TanStack Router para definir la ruta y sus propiedades.
2.  **`component`:** Dentro de `createFileRoute`, se especifica el componente de React que se renderizará para esa ruta.
3.  **Lógica de la Ruta:** La lógica específica de la ruta, como la obtención de datos, se puede manejar dentro del componente utilizando hooks como `useLoaderData` de TanStack Router o `useQuery` de React Query.
4.  **Estilos:** Los estilos se aplican utilizando Tailwind CSS directamente en los componentes, siguiendo el enfoque de "utility-first". No se utilizan archivos de CSS separados por componente.

Esta estructura permite mantener la lógica y la presentación de cada ruta en un único lugar, lo que facilita el mantenimiento y la escalabilidad de la aplicación.

## Flujo de Autenticación

El sistema de autenticación se basa en un contexto de React y un servicio de sesión que interactúa con el `localStorage` para persistir el estado de autenticación del usuario.

### Componentes Clave

- **`src/context/auth.tsx`:** Define el `AuthProvider` y el hook `useAuth`. El `AuthProvider` utiliza el estado de React para mantener la información del usuario y el token de sesión. El hook `useAuth` proporciona acceso a este contexto a los componentes que lo necesiten.
- **`src/services/session.tsx`:** Contiene la lógica para interactuar con el `localStorage`. Se encarga de guardar, leer y eliminar el token de sesión y la información del usuario.
- **`src/routes/_authenticated.tsx`:** Este es un layout de ruta que protege todas las rutas anidadas. Antes de renderizar el componente, comprueba si el usuario está autenticado. Si no lo está, lo redirige a la página de login (`/login`).

### Proceso de Login

1.  El usuario introduce sus credenciales en el formulario de login.
2.  Al enviar el formulario, se llama a una función que realiza una petición a la API para validar las credenciales.
3.  Si la autenticación es exitosa, la API devuelve un token de sesión y la información del usuario.
4.  El `AuthProvider` actualiza su estado con la información recibida y el servicio de sesión guarda el token en el `localStorage`.
5.  El usuario es redirigido a la página principal de la aplicación o a la página que intentaba acceder.

### Proceso de Logout

1.  El usuario hace clic en el botón de cerrar sesión.
2.  Se llama a la función de `logout` del `AuthProvider`.
3.  El `AuthProvider` limpia su estado y el servicio de sesión elimina el token del `localStorage`.
4.  El usuario es redirigido a la página de login.

### Rutas Protegidas

Cualquier ruta que se encuentre anidada bajo `src/routes/_authenticated.tsx` estará protegida. El layout `_authenticated` se encarga de verificar el estado de autenticación antes de renderizar la ruta solicitada, asegurando que solo los usuarios autenticados puedan acceder a ciertas partes de la aplicación.

## Cómo Empezar

1.  **Clonar el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd client
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Iniciar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

La aplicación estará disponible en `http://localhost:5173`.
