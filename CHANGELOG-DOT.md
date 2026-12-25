# Diez mejoras de Ludus Maximus / Imperium

Base: 6d62c12adf0b5a9c727155d97ee39d681f232baa. Mantener el motor, guardados IndexedDB y recursos originales salvo mejora verificada. Cada versión se prueba en navegador y motor y se publica antes de contarla.

## Iteración 1/10 — v1.1 · Tabula
Barra de móvil fija con cuatro secciones principales y menú romano para las cinco restantes, sin scroll horizontal obligatorio; gesto lateral entre páginas fuera de controles, mapas y listas horizontales. Ajustes de portada y botones, identificación de versión. Service worker limitado a este repositorio y caché específica (solo se elimina su caché anterior exacta), guardados intactos.
QA: 54 pantallas (9 secciones × 3 modos × 2 tamaños), gesto lateral real emulado, 7 días de juego y validación de estado por modo/tamaño. Motor: 360 días en cada modo, 357 combates por mundo, exportación/importación válidas. Chrome emulado, no iPhone físico.

Siguientes prioridades: escena de la escuela y controles diegéticos, portada y continuidad por modo, fichas, arena, economía, calendario y crónicas, ciclos y relaciones, auditoría de guardados y flujo completo. Prioridad visual: que parezca un videojuego romano, no una colección de tarjetas y textos de IA.

## Iteración 2/10 — v1.2 · Tabula aedificiorum
Escena del ludus con placas de bronce numeradas, no recuadros flotantes ni rombos. Inventario visual de instalaciones como inscripción sobre pergamino, cada acceso abre la ficha correspondiente. Nivel en números romanos, título y disponibilidad reales de la escuela y coste de mejora intacto.
QA: nueve accesos de inventario y un acceso directo en tres tamaños, modificación real de nivel y tesorería; regresión de nueve secciones en los tres modos y dos móviles. Sin cambiar motor ni guardados.

## Iteración 3/10 — v1.3 · Continuidad
La portada muestra el último universo guardado con nombre, modo y fecha de Roma, y abre directamente esa partida. Una nueva partida se crea seleccionando modo y nombre; los demás parámetros se pliegan bajo opciones avanzadas, sin eliminar configuración ni cambiar reglas. Cada modo tiene su propio nombre inicial.
QA: tres modos, configuración plegable, siete días de simulación, recarga y retorno exacto al día 7, integridad validada; 54 pantallas de regresión móvil.

## Iteración 4/10 — v1.4 · Registro de gladiadores
Listado sobre pergamino, retratos, nombre, escuela de combate, edad, disponibilidad, PWR y victorias/derrotas en renglones compactos. Filtros conservados, conteo visible y paginación incremental de 24 en 24 que evita dibujar cientos de retratos a la vez. Un toque abre la ficha completa; mercado comparte una lista legible. No altera datos ni motor.
QA: búsqueda, ausencia de resultados, acceso a ficha y paginación en tres modos; regresión 54 pantallas y avance de siete días válido.

## Iteración 5/10 — v1.5 · Cara a cara
Arena con retratos vivos de ambos contendientes, clase, PWR, ELO y registro, sobre el escenario real; botones de combate con jerarquía clara. El adversario se recalcula al cambiar al primer gladiador: nunca se permite elegir el mismo dos veces. Corona solo con su titular activo o vacante y misma clase (el texto anterior lo anunciaba pero el selector no lo garantizaba). Se conserva la simulación y repetición original.
QA: combinación de título válida e inválida, exclusión de duplicado, combate real registrado una sola vez, repetición hasta final sin duplicar resultado, integridad de estado, regresión 54 pantallas.

## Iteración 6/10 — v1.6 · Tesorería
Acceso desde el saldo en cabecera, libro de cuentas legible y previsión del próximo cierre calculada exactamente como el motor para Dominus y Promotor (sin contar premios/fichajes hipotéticos). Separa ingresos, gastos, saldo neto y desglose; Crónicas no confunde presupuesto gestionable con observación. Registros existentes sin modificar.
QA: 30 días en cada modo, estado validado, cuentas reales disponibles, pronóstico visible, navegación de regresión 54 pantallas.

## Iteración 7/10 — v1.7 · Fasti Romani
Calendario como pergamino romano: navegar meses sin avanzar el tiempo, volver al día actual, abrir cualquier fecha, programar desde el propio día y listar todas las competiciones si coinciden. Próximas citas ordenadas y salud según escuela, contratos o mundo; no añade eventos ficticios.
QA: programados dos duelos independientes para la misma fecha futura desde el calendario, ambos visibles, regreso a hoy sin mover el día; estado válido y regresión 54 pantallas.

## Iteración 8/10 — v1.8 · Linajes y crónicas personales
Expedientes con retrato sobre pergamino, estadísticas y vínculos agrupados por gladiador (evita mostrar un adversario y rival duplicados). Cuenta únicamente duelos directos reales; nombres enlazan con el expediente de su contraparte. Hitos de escuela, corona, lesiones, mentoría, rivalidad y retirada en orden cronológico inverso, con fechas reales.
QA: un mes de evolución, relaciones reales, navegación al gladiador conectado, cronología ordenada, estado válido y regresión 54 pantallas.

## Iteración 9/10 — v1.9 · Annales
Archivo de crónicas y actas con búsqueda de nombres, año, tipo de evento y paginación incremental. Actas permanentes consultables en cualquier año (no solo últimas 150), noticias conservadas marcadas como máximo 500 según motor. Corrige pestaña de historial activa al volver desde otra pantalla. No inventa datos perdidos.
QA: 720 días de simulación reales, índice de noticias, búsqueda vacía, paginación de actas, filtro por año, acta histórica y anales de los dos años; regresión 54 pantallas.

## Iteración 10/10 — v2.0 · Auditoría y seguridad del archivo
Indicador de guardado real incluso tras volver a renderizar; cuando una escritura falla no muestra guardado. Carga espera la cola de escritura previa, conserva el último slot y recupera una copia válida si el principal está dañado; al reparar conserva la copia válida en vez de copiar el principal corrupto. Barra horizontal para paisaje corto; navegación lateral de escritorio con scroll propio.
QA: 108 pantallas (9 secciones × 3 modos × 4 tamaños), recuperación de guardado sintético corrupto desde la copia de siete días, indicador de fallo simulado y recuperación del guardado, caché de otro juego intacta, recarga offline con partida preservada. Seis universos independientes (tres modos × dos semillas), 10 años cada uno = 60 años simulados y 21.588 combates, validación anual y export/import idéntico. QA reproducible en qa-ludus-final.py y qa-engine-v20.js; resultados de estrés en qa-engine-v20.json. Motor y esquema de partidas anteriores sin cambios. No prueba en iPhone físico.

## 2.1 — Roma en terracota
Dirección visual propia de un juego romano: escenarios ilustrados como protagonista, títulos Georgia y texto nativo sin Cinzel ni espaciado artificial, carbón cálido y terracota, paneles sin marcos reiterados, lista de gladiadores con retratos y datos, navegación sin cajones. Calendario, mapa, expediente y archivo conservan los datos reales. Se mantiene el motor y el almacén de partidas, cambiando solo el aspecto y la edición del cliente.
QA: 108 pantallas (9 vistas × 3 modos × 4 tamaños); recuperación de guardado sintético, fallo de escritura, recarga y reapertura sin conexión. No probado en dispositivo físico.
