# NOVA Store

Catálogo de productos desarrollado con Angular consumiendo la API pública de DummyJSON. Permite explorar el listado, buscar productos por nombre y consultar el detalle de cada artículo.

Los nombres y descripciones originales de la API vienen en inglés, por lo que se agregó un diccionario local (`src/app/core/translations.es.json`) para mostrarlos en español sin perder la búsqueda en ambos idiomas.

## Instalación y ejecución

```bash
npm install
npm start
```

## Decisiones de diseño

- Petróleo para marca, precios y acciones; turquesa para interacción; ámbar para descuentos.
- Encabezado fijo con logo, búsqueda y total de resultados, para ver el catálogo al abrir.
- Tarjetas de igual altura con foto completa, nombre en dos líneas y precio en cifras tabulares.
- Cuadrícula de una a cuatro columnas, paginada de 12 en 12, con búsqueda y página en la URL.
- Detalle con galería, disponibilidad y regreso al catálogo conservando la búsqueda.
