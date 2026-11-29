# Finca Marbella — cambios aplicados

Partiendo de `naranjas.zip`, se han integrado las modificaciones acordadas:

- `src/components/Filosofia.astro`: fotografía del agricultor integrada bajo el texto en un formato editorial responsive; frase manuscrita original conservada.
- `public/imagenes/agricultor-cosecha.webp`: fotografía editada sin los textos superpuestos.
- `public/ilustraciones/rama-izquierda.svg`: nueva ilustración de línea gris, con dos naranjas.
- `public/ilustraciones/rama-derecha.svg`: nueva ilustración de línea gris, con una naranja.
- Las ramas se fijan a los laterales y se mantienen estáticas; ambas se cargan desde `/ilustraciones/`.
- `src/components/NuestrasNaranjas.astro`: fotografía del huerto y cajas reales, sin los textos superpuestos, en lugar de la provisional.
- `src/components/Hero.astro`: grabado a dos tintas aprobado y alto mínimo que llena la primera pantalla junto al header.
- `src/components/Envio.astro`: mantiene su composición y usa el grabado transparente, actualizado en `public/imagenes/grabado-envios.webp`.
- `src/components/Motion.astro` y `src/styles/global.css`: animaciones suaves de entrada ya acordadas, respetando preferencias de movimiento reducido.

Para iniciar el proyecto: `npm install` y `npm run dev`.

**Antes de publicar:** configurar `PUBLIC_WHATSAPP_NUMBER` y `PUBLIC_CONTACT_EMAIL`; confirmar condiciones y tiempos de entrega y crear las páginas de aviso legal y privacidad.

El proyecto se ha comprobado a nivel de estructura, rutas de recursos y validez de los SVG. No ha sido posible ejecutar una compilación completa de Astro en este entorno.
