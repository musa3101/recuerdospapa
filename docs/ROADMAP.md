# Roadmap del Proyecto — Recuerdos Papá y Mamá

## Estado Actual
- **Fase:** En Producción y Validado en iPhone Real (`https://abdulhanif.vercel.app` para el QR de las tazas + `https://abdulhanif.pages.dev/` en Cloudflare Pages).
- **Entorno local:** `v1/web` en rama `dev` compilando con TypeScript estricto en ~1.1s con 0 errores.
- **Producción:** Web nueva completa (vídeo Hero en bucle, efecto iPad, 109 fotos WebP, carta artesanal) activa en Vercel sin bloqueos de operadoras en España.

---

## Hitos Completados
- [x] Análisis y catalogación cronológica de 115 fotos y 3 vídeos familiares.
- [x] Generación de catálogo WebP optimizado (`thumbs/` 480px y `full/` 1600px).
- [x] Adaptación completa a ambos padres (*"Para papá y mamá"* / *"For Dad & Mom"* / *"বাবা ও মায়ের জন্য"*).
- [x] Tipografía consolidada de alta gama con soporte nativo para bengalí (`Cormorant Garamond` + `Noto Serif Bengali`).
- [x] Integración de galería animada de 21st.dev con scroll 3D y visor de 109 fotos con memoria de posición.
- [x] Carta interactiva con sobre vintage, solapas, sello de cera roja y firma jerárquica de los 4 hijos.
- [x] Optimización de vídeo principal a 18.3 MiB y vídeo Hero a 5.5 MiB (`faststart` + póster WebP).
- [x] Vídeo vertical en el Hero con autoplay infinito y difuminación lateral ambiental para iPad/tablet.
- [x] Refinamiento de altura inferior y legibilidad del subtítulo del Hero adaptado a personas mayores.
- [x] Despliegue en producción verificado en **`https://abdulhanif.vercel.app`** (QR de tazas funcionando sin bloqueos de operadoras) y sincronizado en Cloudflare Pages, GitHub y GitLab.

---

## Próximos Pasos (Futuro)
- [ ] Opcional: Vincular `abdulhanif.vercel.app` a `v1/web` en Vercel Settings para despliegues automáticos futuros al hacer merge a `main`.
- [ ] Opcional: Selector cinemático para los vídeos adicionales (`video-001..003.mp4`) en `VideoSection`.
