# Rama horizontal de «Nuestras naranjas» — ajuste final

- Nuevo recurso `public/ilustraciones/rama-horizontal-izquierda-diagonal.svg` (vectorial, sin fondo).
- Más largo y ligeramente ascendente desde el lado izquierdo hacia la derecha.
- Ahora se sitúa como hijo absoluto de la SECCIÓN, no de `.container-page`, por lo que comienza en el borde real del viewport.
- En `NuestrasNaranjas.astro` se reserva espacio en la columna de texto para que no invada los párrafos.
- Opacidad CSS mantenida en el 55 %, acorde con la revisión anterior.
- La nueva rama derecha no se ha incorporado. El resto del proyecto queda intacto.

- Reserva de altura aumentada para evitar cruces con el texto incluso en pantallas grandes.
