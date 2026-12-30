# Endpoints de la API

Dirección base: `http://localhost:3000/api`. Todas las respuestas son JSON. Los errores tienen la forma `{ "error": "mensaje" }`.

| Método | Ruta | Descripción | Códigos |
|---|---|---|---|
| GET | `/health` | Verifica que el servidor esté activo | 200 |
| GET | `/productos` | Lista los productos con su categoría | 200 |
| GET | `/productos/:id` | Consulta un producto | 200, 400, 404 |
| POST | `/productos` | Crea un producto | 201, 400 |
| PUT | `/productos/:id` | Actualiza un producto | 200, 400, 404 |
| DELETE | `/productos/:id` | Elimina un producto | 200, 400, 404 |
| GET | `/categorias` | Lista las categorías y cuántos productos tienen | 200 |
| GET | `/categorias/:id` | Consulta una categoría | 200, 400, 404 |
| POST | `/categorias` | Crea una categoría | 201, 400 |
| PUT | `/categorias/:id` | Actualiza una categoría | 200, 400, 404 |
| DELETE | `/categorias/:id` | Elimina una categoría sin productos | 200, 400, 404 |

Cualquier ruta puede responder 500 si ocurre un fallo interno.

## Cuerpo para crear o actualizar

Producto:
```json
{ "nombre": "Monitor 24 pulgadas", "descripcion": "Monitor LED", "precio": 620000, "stock": 4, "categoria_id": 1 }
```

Categoría:
```json
{ "nombre": "Redes", "descripcion": "Equipos de red" }
```

## Validaciones
- **nombre:** obligatorio, mínimo 2 caracteres. En categorías no se puede repetir.
- **precio:** número mayor o igual a 0.
- **stock:** entero mayor o igual a 0.
- **categoria_id:** debe existir.
- No se puede eliminar una categoría que tenga productos.
