# Práctica 6 - API REST de productos

## Cómo ejecutar

```bash
npm install
npm start
```

El servidor corre en http://localhost:3000

## Endpoints

| Método | Ruta              | Estado        |
|--------|-------------------|---------------|
| GET    | /productos        | Implementado  |
| GET    | /productos/:id    | Implementado  |
| POST   | /productos        | Implementado  |
| PUT    | /productos/:id    | Implementado  |
| DELETE | /productos/:id    | Implementado  |

Las rutas POST y PUT reciben un JSON con `nombre`, `descripcion` y `precio`.
Los campos son obligatorios y el precio debe ser un número mayor que cero.
Las rutas responden con JSON y usan `400` para datos inválidos y `404` cuando
el producto solicitado no existe.
