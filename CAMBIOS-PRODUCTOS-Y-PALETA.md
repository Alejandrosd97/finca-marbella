# Ajustes: productos y paleta (28/11/2026)

- Paleta exacta en `src/styles/global.css`:
  - Verde salvia: `#DCE5C7`
  - Verde oscuro: `#183C30`
  - Crema: `#F4F0E6`
  - Naranja: `#C87B40`
- Color de texto secundario derivado mediante mezcla al 50 % de los dos verdes, sin añadir un quinto color fijo.
- `src/components/Products.astro`: módulo 50,8 % fotografía / 49,2 % verde, más altura en escritorio, selector anclado abajo, línea tras “Elige tu caja” y separador entre productos; nombre, precio y botón alineados horizontalmente en pantallas amplias.
- `src/data/products.ts`: formatos actuales 10 kg y 15 kg, 21,95 € y 27,95 €. Los utiliza `Products.astro`.
- `src/pages/index.astro` y `src/layouts/Layout.astro`: theme-color actualizado al crema.
- El resto de componentes e imágenes permanecen sin cambios.

Nota: Las animaciones CSS mantienen los mismos tiempos. No se ha podido verificar compilación de Astro porque `npm ci` no terminó en el entorno.
