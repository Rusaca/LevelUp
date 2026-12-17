
## 1. Simulación de dispositivos en Edge DevTools

Se simularon dos dispositivos con Playwright y se revisaron las capturas en Edge DevTools. En ambos casos, el vídeo y el audio se colocaron en una sola columna y los controles quedaron dentro de la pantalla, sin desplazamiento horizontal.

| iPhone 13 · 390 × 664 px | Pixel 7 · 412 × 839 px |
| --- | --- |
| [![DevTools con el perfil de iPhone 13](pruebas/iphone-devtools.png)](pruebas/iphone-devtools.png) | [![DevTools con el perfil de Pixel 7](pruebas/pixel-devtools.png)](pruebas/pixel-devtools.png) |
| [Ver pantalla del iPhone 13](pruebas/iphone.png) | [Ver pantalla del Pixel 7](pruebas/pixel.png) |

Al ampliar las capturas se puede ver en la consola que las imágenes terminaron de cargar y que el vídeo y el audio avanzaron sin errores (`error: null`).

## 2. Pruebas multimedia en dos navegadores

En Microsoft Edge y Opera GX se comprobó que la portada cargaba la fotografía WebP de 352 × 377 px. También se reprodujeron el vídeo MP4 y el audio MP3 con sus propios controles. El vídeo original no tiene pista de sonido.

| Navegador | Imagen WebP | Vídeo MP4 y audio MP3 |
| --- | --- | --- |
| **Microsoft Edge 159** | [![Fotografía del mando en Edge](pruebas/edge-imagen.png)](pruebas/edge-imagen.png) | [![Reproductores de vídeo y audio en Edge](pruebas/edge-media.png)](pruebas/edge-media.png) |
| **Opera GX 141** | [![Fotografía del mando en Opera GX](pruebas/opera-imagen.png)](pruebas/opera-imagen.png) | [![Reproductores de vídeo y audio en Opera GX](pruebas/opera-media.png)](pruebas/opera-media.png) |

 Ninguno de los dos navegadores registró errores de reproducción.
