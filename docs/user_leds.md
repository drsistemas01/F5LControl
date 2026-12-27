# LED de la placa — qué significa cada parpadeo

> Parte de la documentación de **F5X Control**. [← Volver al README](../README.md)

La placa tiene un **LED integrado** (el LED chico de la ESP32-C3 Super Mini, en el **GPIO 8**). Desde el **firmware 4.1.0** el LED muestra **todo el estado de la placa** con patrones distintos que no se confunden entre sí.

- **Placa CON pantalla:** el LED acompaña lo que muestra la pantalla. La pantalla da más detalle (mod, huella, altura, resultado).
- **Placa SIN pantalla:** el LED es la **única indicación en el campo**. Por eso conviene conocer esta tabla. El resto del detalle se ve en la **web**.

> ℹ️ Los patrones de esta página son del **firmware 4.1.0 o superior**, y son **iguales con y sin pantalla**. Con versiones anteriores ver [Versiones anteriores](#versiones-anteriores-a-la-410).

---

## Cómo leerlo de un vistazo

| Lo que ves | Qué significa |
|---|---|
| 💡 **Fijo** | Todo bien: armado, listo para volar o en vuelo |
| 🟰 **Pulsos LARGOS** (0,6 s) | **2** = armando el variador · **3** = motor bloqueado |
| ▪️ **Pulsos CORTOS** (0,12 s) | **Error de arranque**: la cantidad de pulsos es el número del error |
| 〰️ **Parpadeo parejo** | Lento = arrancando · rápido = hubo rearranque · muy rápido = modo Bluetooth |
| 🆘 **SOS** (··· ––– ···) | Conectado a la web por Bluetooth |

---

## Tabla completa

| # | Estado | Patrón del LED | Tiempos | Cuándo pasa |
|:---:|---|---|---|---|
| 1 | **Arrancando** | Parpadeo **lento** parejo | 0,5 s prendido / 0,5 s apagado | Los primeros **2 s** al encender: la placa mide el mínimo del stick y fija la altura 0. **Dejá el stick del motor abajo.** |
| 2 | **Armando el variador (ESC)** | **2 pulsos largos** + pausa | 0,6 s on · 0,4 s off · 0,6 s on · 1,5 s off | Todo dio OK y la placa espera a que el variador termine de armarse. Desde el firmware 4.3.2 dura menos, porque el variador empieza a armarse durante el arranque. **Sigue hasta que vea el stick abajo**. Si tenías el stick arriba, bajalo. |
| 3 | **Armado / listo / en vuelo** | **Fijo** prendido | — | El variador está armado y la placa limita el motor según el mod. Sigue fijo durante todo el vuelo si **no hubo rearranque**. |
| 4 | **Hubo rearranque** | Parpadeo **rápido** parejo | 0,2 s / 0,2 s | El motor arrancó **2 veces o más** en este vuelo (solo en mods que permiten rearranque). En F5L eso hace el vuelo **NULO**: el LED te lo avisa al aterrizar. |
| 5 | **Motor bloqueado** | **3 pulsos largos** + pausa larga | 3 × (0,6 s on · 0,4 s off) + 2,5 s off | **a)** Mod **sin rearranque**: después del 1er corte el motor queda bloqueado hasta reiniciar (aunque aceleres, no arranca). **b)** La placa se **reinició sola** (falla) con el variador armado: por seguridad el motor queda bloqueado. En los dos casos: **desconectar la batería** para volver a usarla. |
| 6 | **Modo Bluetooth** (esperando la web) | Parpadeo **muy rápido** parejo | 0,1 s / 0,1 s | Se encendió con la **radio apagada** (no hay señal del receptor): la placa queda en Bluetooth para conectarse con la web. **No es un error.** |
| 7 | **Error de arranque** | **Pulsos cortos** = número del error + pausa | N × (0,12 s on · 0,25 s off) + 2 s off | Algo falló al encender y la placa **no vuela**: queda en Bluetooth. Ver [Errores](#errores-de-arranque). |
| 8 | **Conectado a la web** | **SOS** en Morse (··· ––– ···) | Punto 0,4 s · raya 1,2 s · pausa final 2,8 s | La web está conectada por Bluetooth (también durante una actualización de firmware). |

---

## Errores de arranque

Contá los **pulsos cortos** entre pausas:

| Pulsos | Error | Pantalla (si tiene) | Qué pasa | Qué hacer |
|:---:|:---:|---|---|---|
| ▪️ | **E1** | SIN BARO | No se detectó el barómetro | Revisar el cableado del sensor (SDA/SCL en GPIO 5/6, alimentación a 3,3 V) |
| ▪️▪️ | **E2** | MIN PWM | Hay señal del receptor, pero el stick del motor no estaba al mínimo al encender | Bajar el stick y encender de nuevo. Si sigue, ajustar el trim (la web indica para qué lado) |
| ▪️▪️▪️ | **E3** | MEMORIA | La memoria de vuelos no se pudo usar | Conectarse con la web y revisar la memoria; si no se recupera, formatear |
| ▪️▪️▪️▪️ | **E4** | SIN MOD | La placa no tiene categoría cargada (por ejemplo, recién pasada a la 4) | Cargar un mod desde la web: **Configuración → 🏷️ Categoría (mod)** |

- **Varios errores a la vez:** el LED los muestra **de a uno**, uno después del otro. Por ejemplo, con E1 y E4: 1 pulso, pausa, 4 pulsos, pausa, 1 pulso…
- **Al conectar la web** el LED pasa a SOS. El detalle de los errores se ve en la web, en **Estado del equipo → Diagnóstico del último arranque**.
- **Sin señal de la radio NO es un error:** es el **modo Bluetooth** (parpadeo muy rápido).

---

## Un vuelo normal, paso a paso

| Paso | Qué hacés | LED |
|:---:|---|---|
| 1 | Prendés la radio con el stick del motor **abajo** | — |
| 2 | Conectás la batería del modelo | Parpadeo **lento** (2 s) |
| 3 | La placa verifica todo y arma el variador | **2 pulsos largos** (unos 2 s) |
| 4 | Listo para volar | **Fijo** |
| 5 | Volás: el motor corta por tiempo, altura o al bajar el stick | **Fijo** (o rápido si rearrancaste) |
| 6 | Aterrizás | **Fijo** = vuelo con un solo arranque · **rápido** = hubo rearranque · **3 largos** = motor bloqueado (mod sin rearranque) |
| 7 | Desconectás la batería | Apagado |

Para entrar a **Bluetooth** (bajar vuelos o configurar): encendé la placa con la **radio apagada** → parpadeo **muy rápido** → conectate con la web → **SOS**.

---

## Con pantalla y sin pantalla

| Tema | Con pantalla | Sin pantalla |
|---|---|---|
| Patrones del LED | Los de esta página | Los mismos |
| Mod y huella al encender | En la pantalla | Solo en la web: recuadro *"Placa sin pantalla: verificá el mod antes de volar"* con el nombre y la huella |
| Armando / armado | Pantalla **ARMANDO** / **ARMADO** + LED | Solo el LED (2 largos / fijo) |
| Resultado del vuelo (VÁLIDO / NULO, altura) | En la pantalla al aterrizar | LED (fijo o rápido) + descargar el vuelo en la web |
| Errores E1–E4 | Código en la pantalla + LED | LED (pulsos cortos) + web |
| Memoria llena (80 % o más) | Pantalla **MEM nn%** | En la web (Estado del equipo) |
| Reiniciar con el botón BOOT | Sí (mantenerlo con la pantalla encendida) | **No**: se reinicia desconectando la batería |

- **Actualizar una placa sin pantalla:** por Bluetooth desde la web, con firmware 3.1.0 o superior, directo a la 4.1.0.
- ⚠️ **Ojo al actualizar:** una placa sin pantalla que antes quedaba en Bluetooth (E5) ahora **entra a vuelo sola** si todo está bien. Para entrar a Bluetooth, encendela con la **radio apagada**.

### Reiniciar con el botón BOOT

En las placas con pantalla, mantené apretado **BOOT** (2 s de fábrica, se ajusta en la web) con el avión en el piso y la pantalla encendida. La placa graba el vuelo, pone el motor en mínimo y recién ahí se reinicia. También sirve para desbloquear el motor después de un corte con un mod sin rearranque. **No uses el botón RST:** reinicia de golpe y se pueden perder los últimos datos.

> **Para competición se recomienda la placa con pantalla:** muestra la versión, el mod y su huella al encender, el armado y el resultado al aterrizar. El reglamento admite la pantalla como opcional, pero sin ella esas indicaciones quedan solo en el LED y en la web.

---

## Versiones anteriores a la 4.1.0

| Estado | Firmware 4.0.x y 3.x |
|---|---|
| Arrancando | Parpadeo lento |
| Armado / en vuelo | Fijo |
| Hubo rearranque | Parpadeo rápido |
| Modo Bluetooth **y** errores | Parpadeo rápido (**no se distinguen**: el error solo se ve en la pantalla o en la web) |
| Conectado a la web | SOS |
| Armando / bloqueado | Sin patrón propio (fijo) |

- Con firmware **4.0.0 a 4.0.13**, una placa **sin pantalla** no vuela: queda en Bluetooth con **E5 · SIN LCD**. Hay que actualizarla a la **4.1.0 o superior** desde la web, por Bluetooth.
- Más información: [LED, pantalla y códigos de error](user_indicaciones.md) · [Hardware](user_hardware.md)
