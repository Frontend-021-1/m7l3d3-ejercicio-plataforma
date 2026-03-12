# l4-ejercicio-plataforma-vuex

Este ejercicio evalúa los conocimentos adquiridos de Vuex.
Temas incluidos:

- Gestión de autenticación con Vuex
- Rutas protegidas con Vue Router
- Guardia de rutas con Vue Router

## Requerimientos del proyecto

El proyecto consiste en construir una mini-app con **login** y un **dashboard** que lista datos desde una API, aplicando Vuex para centralizar estado y Vue Router para proteger rutas

- Módulos de Vuex:
  - [x] Auth:
    - [x] auth (booleano)
    - [x] username (string)
    - [x] loading
    - [x] error
    - [x] gestión de estado con mutations y actions
  - [x] Consumo de API: JSONPlaceholder, endpoint Posts:
    - [x] posts (array)
    - [x] loading
    - [x] error
    - [x] gestión de estado con mutations y actions
  - [x] Vue Router:
    - [x] /login ruta pública
    - [x] /dashboard ruta protegida
    - [x] guardia de rutas
  - [x] Vista Login
  - [x] Vista Dashboard

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

```sh
pnpm build
```
