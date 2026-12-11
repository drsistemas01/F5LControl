# LED, pantalla y códigos de error

> Parte de la documentación de **F5X Control**. [← Volver al README](../README.md)

## Indicaciones del LED

| Estado | LED |
|---|---|
| Ventana de arranque | Parpadeo lento |
| Bluetooth activo esperando conexión | Parpadeo rápido |
| Bluetooth conectado | Patrón SOS |
| Vuelo normal | LED fijo |
| Hubo rearranque | Parpadeo rápido |

---

## Indicaciones de la pantalla (OLED)

Si el equipo tiene pantalla, muestra:

| Momento | Pantalla |
|---|---|
| Al encender (1ª mitad) | El **texto del mod**, centrado y bien grande (hasta 3 letras, por ejemplo **F5L**, y una 2ª línea chica si el mod la tiene). Con la **2ª letra cabeza abajo** si la entrada PWM invertida está habilitada, y con los **colores invertidos** (fondo claro) si el mod es sin rearranque. Sin mod: **F5 · SIN MOD** |
| Al encender (2ª mitad) | La **huella** del mod en grande (4 letras, por ejemplo **1C2F**), para confirmar de un vistazo qué reglas tiene la placa, y debajo la **versión del firmware** |
| Listo para volar | Altura en metros (número grande) + tilde de OK |
| En vuelo (con motor) | Apagada (se enciende sola al aterrizar) |
| Al terminar el vuelo | **VÁLIDO** o **NULO** y la **altura máxima (MAX)** o la **altura de corte (CORTE)**, según el mod (el mod también puede no mostrar pantalla final). Si el vuelo es **NULO**, la pantalla se ve con los **colores invertidos** (fondo claro) |
| Modo Bluetooth | Logo de Bluetooth + nombre del equipo (**CONECTADO** al vincular la app) |
| Falla de arranque | El código de error (**E1** a **E5**): ver [Códigos de error](#códigos-de-error) |

La altura a la que la pantalla se enciende sola al aterrizar es configurable desde la web (hasta 10 m; 10 m por defecto).

---

## Códigos de error

| Código | Pantalla | Qué pasa | Qué hacer |
|:---:|---|---|---|
| **E1** | SIN BARO | No se detectó el barómetro | Revisar el cableado del sensor (SDA/SCL en GPIO 5/6, alimentación a 3,3 V) |
| **E2** | MIN PWM | Hay señal del receptor, pero el acelerador no estaba al mínimo al encender | Bajar el stick y encender de nuevo. Si sigue, ajustar el trim (la web te indica para qué lado) |
| **E3** | MEMORIA | La memoria de vuelos no se pudo usar | Conectarse con la web y revisar la memoria; si no se recupera, formatear |
| **E4** | SIN MOD | La placa no tiene categoría cargada (por ejemplo, recién pasada a la 4.0) | Cargar un mod desde la web: **Configuración → 🏷️ Categoría (mod)** |
| **E5** | SIN LCD | No se detectó la pantalla, que en la 4.0 es obligatoria | Revisar la pantalla. Si la placa no tiene pantalla, volver al firmware 3.1.15 |

En cualquiera de estos casos la placa **no vuela**: queda en Bluetooth para que te conectes con la web y veas el detalle. Si aparecen varios a la vez, la pantalla los va mostrando uno por uno. Si solo falta la señal de la radio, no es un error: es **MODO BT**.
