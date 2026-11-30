# Roadmap del Proyecto — Recuerdos Papá y Mamá

## Estado Actual
- **Fase:** En Producción (Desplegado con éxito en Cloudflare Pages).
- **Entorno local:** `v1/web` en rama `dev` compilando con TypeScript estricto en 1.1s con 0 errores.
- **Producción:** Despliegue automatizado en `main` funcionando correctamente con límites de assets respetados (vídeo principal a 18.3 MiB).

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
- [x] Configuración de directorio raíz (`v1/web`) y Wrangler en Cloudflare Pages.
- [x] Despliegue en producción completado en verde en Cloudflare Pages.

---

## Próximos Pasos (Futuro)
- [ ] Pruebas finales de navegación y fluidez en dispositivos reales (móvil y tablet).
- [ ] Opcional: Selector cinemático para los vídeos adicionales (`video-001..003.mp4`) en `VideoSection`.
