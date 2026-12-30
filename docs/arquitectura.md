# Arquitectura de TecnoGestión

## Caso de negocio
TecnoGestión es una aplicación web para una empresa que comercializa computadores, impresoras y accesorios. Su propósito es centralizar el inventario, reducir errores de registro y facilitar la consulta de existencias.

## Arquitectura cliente-servidor
```mermaid
flowchart LR
 A[Usuario] --> B[Navegador web]
 B --> C[Frontend React]
 C -->|HTTP / JSON| D[API REST Express]
 D --> E[Lógica de negocio y validaciones]
 E --> F[(Base de datos SQLite)]
 F --> E
 E --> D
 D --> C
```

## Modelo entidad-relación
```mermaid
erDiagram
 CATEGORIA ||--o{ PRODUCTO : clasifica
 CATEGORIA {
   int id PK
   string nombre UK
   string descripcion
 }
 PRODUCTO {
   int id PK
   string nombre
   string descripcion
   decimal precio
   int stock
   int categoria_id FK
 }
```

## Stack tecnológico
- Frontend: React con Vite y CSS adaptable.
- Backend: Node.js y Express.
- Base de datos: SQLite.
- Pruebas: Jest con Supertest y Postman.
- Control de versiones: Git y GitHub.

## Organización del código (MVC)
| Capa | Carpeta | Función |
|---|---|---|
| Modelo | `backend/src/models` | Consultas a SQLite |
| Controlador | `backend/src/controllers` | Reglas de negocio y respuestas |
| Vista | `frontend/src/views` | Pantallas en React |

Las rutas (`routes`) dirigen cada petición a su controlador y los `middlewares` validan los datos y responden los errores.
