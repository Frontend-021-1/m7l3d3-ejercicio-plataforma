# l4-ejercicio-plataforma-vuex

Este ejercicio evalúa los conocimentos adquiridos de Vuex.
Temas incluidos:

- Gestión de autenticación con Vuex
- Rutas protegidas con Vue Router
- Guardia de rutas con Vue Router

## Requerimientos del proyecto

El proyecto consiste en construir una mini-app con **login** y un **dashboard** que lista datos desde una API, aplicando Vuex para centralizar estado y Vue Router para proteger rutas

- Módulos de Vuex:
  - [ ] Auth:
    - [ ] auth (booleano)
    - [ ] username (string)
    - [ ] loading
    - [ ] error
    - [ ] gestión de estado con mutations y actions
  - [ ] Consumo de API: JSONPlaceholder, endpoint Posts:
    - [ ] posts (array)
    - [ ] loading
    - [ ] error
    - [ ] gestión de estado con mutations y actions
  - [ ] Vue Router:
    - [ ] /login ruta pública
    - [ ] /dashboard ruta protegida
    - [ ] guardia de rutas
  - [ ] Vista Login
  - [ ] Vista Dashboard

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
