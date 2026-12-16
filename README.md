# RopaVecina · Prototipo web

Prototipo frontend de **RopaVecina**, una plataforma para alquilar ropa entre vecinos de Logroño (trajes, vestidos y ropa de fiesta para bodas, comuniones, graduaciones o cenas).

**Ver el prototipo:** https://mk-1379.github.io/ropavecina/

Proyecto del módulo **IPE II** (2º DAW, Sagrado Corazón Jesuitas Logroño), etapa de marketing: prototipo de página web con la imagen corporativa de la marca, adaptado a ordenador y móvil.

## Páginas

| Página | Qué se puede hacer | 
|---|---|
| `index.html` | Portada, cómo funciona, ocasiones, prendas destacadas, calculadora de ganancias para quien publica, Punto RopaVecina y preguntas frecuentes |
| `catalogo.html` | Catálogo con búsqueda y filtros por tipo, ocasión y talla, y orden por precio o valoración |
| `prenda.html?id=N` | Ficha de prenda con medidas reales, cálculo del precio según los días y reserva simulada |

## Estructura

```
├── index.html
├── catalogo.html
├── prenda.html
├── css/styles.css   → estilos con la paleta y tipografías de la marca
└── js/
    ├── datos.js     → prendas de ejemplo (en la web real vendrían de una API)
    └── app.js       → cabecera y pie comunes, ilustraciones SVG y lógica de cada página
```

## Decisiones técnicas

- **Solo frontend:** HTML, CSS y JavaScript sin frameworks ni dependencias. Los datos son de ejemplo y las acciones que necesitarían backend (entrar, publicar, pagar) muestran un aviso de prototipo.
- **Responsive:** diseño *mobile-first* con CSS Grid, `clamp()` y menú desplegable en móvil.
- **Accesibilidad:** HTML semántico, enlace "Saltar al contenido", foco visible, etiquetas en todos los campos y `prefers-reduced-motion`.
- **Ilustraciones en SVG** generadas por código según el tipo y el color de cada prenda, sin imágenes externas.
- **Identidad visual:** granate `#4B1A2E`, rosa fuerte `#C2477A`, rosa `#F4D9D6`, crema `#FBF6F1`; tipografías Fraunces e Inter.

## Autor

**Mario Díaz González**, 2º DAW · [Portfolio](https://mk-1379.github.io) · [GitHub](https://github.com/MK-1379)
