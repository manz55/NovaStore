# NOVA Store

Catálogo de productos hecho con Angular que consume [DummyJSON](https://dummyjson.com/products). Permite consultar el catálogo, buscar por nombre y ver el detalle de cada producto.

La API entrega los nombres y descripciones en inglés. La aplicación los muestra en español mediante el archivo `src/app/core/translations.es.json`, y la búsqueda acepta el nombre en ambos idiomas.

## Ejecutar

```bash
npm install
npm start
```

## Compilar

```bash
npm run build
```

La salida queda en `dist/nova-store/browser`.

## Decisiones de diseño

- Petróleo para marca, precios y acciones; turquesa para estados activos; ámbar para descuentos.
- Encabezado fijo con logo, búsqueda y total de resultados, para que el catálogo se vea al abrir.
- Tarjetas de igual altura con imagen completa, nombre en dos líneas y precio en cifras tabulares.
- Cuadrícula de una a cuatro columnas, paginada de 12 en 12, con búsqueda y página en la URL.
- Detalle en dos columnas con galería, disponibilidad y regreso al catálogo en el mismo punto.
