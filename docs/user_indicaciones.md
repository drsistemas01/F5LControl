# LED, pantalla y códigos de error

> Parte de la documentación de **F5X Control**. [← Volver al README](../README.md)

## Indicaciones del LED

| Estado | LED |
|---|---|
| Ventana de arranque (primeros 2 s) | Parpadeo lento (½ s / ½ s) |
| Armando el variador (ESC) | **2 pulsos largos** + pausa |
| Armado / listo para volar / en vuelo | **Fijo** |
| Hubo rearranque | Parpadeo rápido (0,2 s / 0,2 s) |
| Motor bloqueado (tras el 1er corte en un mod sin rearranque, o tras un reinicio inesperado con el variador armado) | **3 pulsos largos** + pausa larga |
| Bluetooth activo esperando conexión (MODO BT) | Parpadeo muy rápido (0,1 s / 0,1 s) |
| Falla de arranque (E1 a E4) | **Pulsos cortos** = número del error (2 pulsos = E2) + pausa de 2 s. Si hay varios, los muestra de a uno |
| Bluetooth conectado a la web | Patrón SOS |

> 💡 Explicación completa del LED, con y sin pantalla: **[LED de la placa](user_leds.md)**.
>
> **Para leerlo rápido:** pulsos **largos** = armando (2) o bloqueado (3) · pulsos **cortos** = error · **fijo** = todo bien. *(Patrones del firmware 4.1.0; con versiones anteriores, el error y el MODO BT se ven igual: parpadeo rápido.)*

---

## Indicaciones de la pantalla (OLED)

Si el equipo tiene pantalla, muestra (sin pantalla, todo esto se ve con el LED y en la web):

| Momento | Pantalla |
|---|---|
| Al encender (1ª mitad) | El **texto del mod**, centrado y bien grande (hasta 3 letras, por ejemplo **F5L**, y una 2ª línea chica si el mod la tiene). Con la **2ª letra cabeza abajo** si la entrada PWM invertida está habilitada, y con los **colores invertidos** (fondo claro) si el mod es sin rearranque. Sin mod: **F5 · SIN MOD** |
| Al encender (2ª mitad) | La **huella** del mod en grande (4 letras, por ejemplo **1C2F**), para confirmar de un vistazo qué reglas tiene la placa, y debajo la **versión del firmware** |
| Listo para volar | Altura en metros (número grande) + tilde de OK |
| En vuelo (con motor) | Apagada (se enciende sola al aterrizar) |
| Al terminar el vuelo | **VÁLIDO** o **NULO** y la **altura máxima (MAX)** o la **altura de corte (CORTE)**, según el mod (el mod también puede no mostrar pantalla final). Si el vuelo es **NULO**, la pantalla se ve con los **colores invertidos** (fondo claro) |
| Modo Bluetooth | Logo de Bluetooth + nombre del equipo (**CONECTADO** al vincular la app) |
| Falla de arranque | El código de error (**E1** a **E4**): ver [Códigos de error](#códigos-de-error) |

La altura a la que la pantalla se enciende sola al aterrizar es configurable desde la web (hasta 10 m; 10 m por defecto).

---

## Códigos de error

| Código | Pantalla / LED | Qué pasa | Qué hacer |
|:---:|---|---|---|
| **E1** | SIN BARO · 1 pulso | No se detectó el barómetro | Revisar el cableado del sensor (SDA/SCL en GPIO 5/6, alimentación a 3,3 V). Desde el firmware 4.2.1 el BMP180 no es compatible |
| **E2** | MIN PWM · 2 pulsos | Hay señal del receptor, pero el acelerador no estaba al mínimo al encender | Bajar el stick y encender de nuevo. Si sigue, ajustar el trim (la web te indica para qué lado) |
| **E3** | MEMORIA · 3 pulsos | La memoria de vuelos no se pudo usar | Conectarse con la web y revisar la memoria; si no se recupera, formatear |
| **E4** | SIN MOD · 4 pulsos | La placa no tiene categoría cargada (por ejemplo, recién pasada a la 4.0) | Cargar un mod desde la web: **Configuración → 🏷️ Categoría (mod)** |
| **E5** | SIN LCD | Solo en firmware 4.0.0 a 4.0.13: la placa no tiene pantalla (esas versiones la exigían) | Actualizar a la **4.1.0 o superior** desde la web (por Bluetooth): desde esa versión las placas sin pantalla vuelan |

En cualquiera de estos casos la placa **no vuela**: queda en Bluetooth para que te conectes con la web y veas el detalle. Si aparecen varios a la vez, la pantalla y el LED los van mostrando uno por uno. Sin pantalla, la web los muestra en **Estado del equipo → Diagnóstico del último arranque**. Si solo falta la señal de la radio, no es un error: es **MODO BT**.
