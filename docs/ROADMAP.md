# Roadmap del Proyecto — Recuerdos Papá y Mamá

## Estado Actual
- **Fase:** En Producción (`https://abdulhanif.pages.dev/` en Cloudflare Pages).
- **Entorno local:** `v1/web` en rama `dev` compilando con TypeScript estricto en < 1s con 0 errores.
- **Producción y QR:** Web principal en Cloudflare Pages con vídeo Hero en bucle y redirección permanente `308` desde Vercel para las tazas impresas.

---

## Hitos Completados
- [x] Análisis y catalogación cronológica de 115 fotos y 3 vídeos familiares.
- [x] Generación de catálogo WebP optimizado (`thumbs/` 480px y `full/` 1600px).
- [x] Adaptación completa a ambos padres (*"Para papá y mamá"* / *"For Dad & Mom"* / *"বাবা ও মায়ের জন্য"*).
- [x] Tipografía consolidada de alta gama con soporte nativo para bengalí (`Cormorant Garamond` + `Noto Serif Bengali`).
- [x] Integración de galería animada de 21st.dev con scroll 3D.
- [x] Visor de 109 fotos a pantalla completa con memoria de posición y botón bandera de Bangladesh.
- [x] Carta interactiva con sobre vintage, solapas, sello de cera roja y firma jerárquica de los 4 hijos.
- [x] Optimización de vídeo principal a 18.3 MiB (cumpliendo límite de 25 MiB de Cloudflare Pages).
- [x] Despliegue en producción completado en verde en Cloudflare Pages (`https://abdulhanif.pages.dev/`).
- [x] Integración de vídeo vertical en el Hero con autoplay infinito y difuminación lateral ambiental para iPad/tablet.
- [x] Redirección permanente `308` desde Vercel hacia `https://abdulhanif.pages.dev/` para conservar el QR impreso en las tazas.

---

## Próximos Pasos (Futuro)
- [ ] Confirmar con Musa en la próxima sesión que el QR impreso en la taza redirige bien a `https://abdulhanif.pages.dev/` y que el vídeo Hero se ve perfecto en móvil e iPad.
- [ ] Opcional: Selector cinemático para los vídeos adicionales (`video-001..003.mp4`) en `VideoSection`.
