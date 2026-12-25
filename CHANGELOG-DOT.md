# Diez mejoras de Ludus Maximus / Imperium

Base: 6d62c12adf0b5a9c727155d97ee39d681f232baa. Mantener el motor, guardados IndexedDB y recursos originales salvo mejora verificada. Cada versión se prueba en navegador y motor y se publica antes de contarla.

## Iteración 1/10 — v1.1 · Tabula
Barra de móvil fija con cuatro secciones principales y menú romano para las cinco restantes, sin scroll horizontal obligatorio; gesto lateral entre páginas fuera de controles, mapas y listas horizontales. Ajustes de portada y botones, identificación de versión. Service worker limitado a este repositorio y caché específica (solo se elimina su caché anterior exacta), guardados intactos.
QA: 54 pantallas (9 secciones × 3 modos × 2 tamaños), gesto lateral real emulado, 7 días de juego y validación de estado por modo/tamaño. Motor: 360 días en cada modo, 357 combates por mundo, exportación/importación válidas. Chrome emulado, no iPhone físico.

Siguientes prioridades: escena de la escuela y controles diegéticos, portada y continuidad por modo, fichas, arena, economía, calendario y crónicas, ciclos y relaciones, auditoría de guardados y flujo completo. Prioridad visual: que parezca un videojuego romano, no una colección de tarjetas y textos de IA.
