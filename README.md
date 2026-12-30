Nombre del repositorio

TecnoGestion

Descripción

Sistema web para la gestión de inventario de una tienda de tecnología,
desarrollado con Node.js, Express y SQLite. Incluye una API REST para administrar productos y categorías,
validaciones y documentación técnica.

TecnoGestion/
│
├── README.md
│
├── package.json
├── package-lock.json
│
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   │
│   └── src/
│       ├── app.js
│       ├── db.js
│       ├── server.js
│       │
│       ├── controllers/
│       │   ├── categoriaController.js
│       │   └── productoController.js
│       │
│       ├── middlewares/
│       │   ├── errores.js
│       │   └── validaciones.js
│       │
│       ├── models/
│       │   ├── categoriaModel.js
│       │   └── productoModel.js
│       │
│       └── routes/
│           ├── categoriaRoutes.js
│           └── productoRoutes.js
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
└── docs/
    ├── arquitectura.md
    └── endpoints.md
