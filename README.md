<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="IMAGENES/logo_F5X_dark.png">
    <img src="IMAGENES/logo_F5X.png" alt="F5X Control" width="700">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Firmware-4.0.4-blue">
  <img src="https://img.shields.io/badge/Web-4.0.10-blue">
  <img src="https://img.shields.io/badge/Plataforma-ESP32--C3-orange">
  <img src="https://img.shields.io/badge/Categor%C3%ADas-F5L%20%C2%B7%20F5J%20%C2%B7%20mods-lightgrey">
  <img src="https://img.shields.io/badge/Licencia-libre%20y%20gratuita-brightgreen">
</p>

# F5X Control - Limitador y datalogger multicategoría con ESP32-C3

**F5X Control** es un sistema limitador y datalogger para aeromodelismo de las categorías **F5** (F5L, F5J y otras), desarrollado sobre **ESP32-C3 Super Mini con pantalla OLED**.

El proyecto nació con el objetivo de disponer de un equipo **simple, económico y liviano**, capaz de controlar los parámetros de vuelo de cada categoría y, al mismo tiempo, registrar la información necesaria para poder **consultar y verificar el vuelo posteriormente**.

Desde la **versión 4.0** el firmware **no trae reglas fijas**: las reglas de la categoría (altura y tiempo de corte, rearranque, etc.) se cargan en la placa con un **archivo mod** firmado, que se elige desde la web. Así, la misma placa sirve para F5L, F5J o cualquier categoría que tenga su mod.

> [!IMPORTANT]
> ## 🆕 Nueva versión 4.0 — F5X Control
>
> ### Qué cambia
> - El firmware **ya no trae reglas fijas**: las reglas de la categoría (tiempo de motor, altura de corte, rearranque, cómo se mide la altura de corte y qué muestra la pantalla) vienen en un **archivo mod firmado** que se carga desde la web.
> - La misma placa sirve para **F5L**, **F5L TRAINING**, **F5J**, **F5J TRAINING** o cualquier categoría que tenga su mod. La placa **verifica la firma** al cargarlo y en cada arranque: nadie puede cambiar las reglas.
> - Al encender, la pantalla muestra la **categoría** y después su **huella** (4 letras, por ejemplo `1C2F`) con la versión del firmware. Cada vuelo queda grabado con el mod con el que se voló.
> - El **rearranque** ya no se configura en la web: lo trae el mod.
> - **F5J:** la altura de inicio es la **máxima hasta 10 s después del corte**, como pide el reglamento, y se marca en el gráfico como **"F5J ALT"**. El corte se graba con su **altura y tiempo exactos**.
>
> ### ⚠️ Solo para placas CON pantalla (OLED)
> La 4.0 necesita la pantalla. Una placa **sin pantalla** con la 4.0 **no vuela** (queda en Bluetooth con **E5 · SIN LCD**). Las placas sin pantalla se quedan en la **3.1.15**: firmware en [`FW/FW_VERSIONS_OLDS/v3.1.15`](FW/FW_VERSIONS_OLDS/v3.1.15) y [web 3.1.28](https://drsistemas01.github.io/F5LControl/FW/FW_VERSIONS_OLDS/Web%20v3.1.28/index.html).
>
> ### Cómo se actualiza
> **A) Por Bluetooth, desde la web** (placas con firmware 3.1.0 o superior)
>
> 1. Abrí la **web 4.0** y conectate a la placa.
> 2. Si tiene pantalla y firmware 3.x, aparece el cartel **"Esta placa se puede pasar a la versión 4.0"**.
> 3. Tocá **"⬆️ Actualizar el firmware a 4.0.x"** y confirmá (sin internet: **"📂 Desde un archivo .bin…"** con el `firmware_v4.x.x.bin` de `FW/BIN`).
> 4. Esperá a que termine, sin desconectar ni cerrar la web. La placa se reinicia sola.
>
> **B) Por cable** (firmware anterior a 3.1.0, o placas nuevas): seguí el [manual de flasheo](FW/Manual_Flasheo_ESP32-C3.pdf) con los archivos de `FW/BIN`.
>
> ### Después de actualizar: la placa queda VACÍA
> Al pasar a la 4.0 la placa queda **sin categoría** y **no vuela** hasta cargarle un mod (pantalla **F5 · SIN MOD**, web **E4 · SIN MOD**). Para cargarle la categoría:
>
> 1. Conectate con la web 4.0.
> 2. Andá a **Configuración → 🏷️ Categoría (mod)**.
> 3. Elegí el mod (F5L, F5L TRAINING, F5J, F5J TRAINING…) y revisá el resumen de sus reglas.
> 4. Tocá **"Cargar este mod en la placa"** y confirmá.
> 5. La placa verifica el mod y se reinicia: al encender tiene que mostrar la categoría y su huella.
>
> Para cambiar de categoría, se repite lo mismo con otro mod.
>
> ### Qué se conserva
> Se conservan los **vuelos guardados**, el piloto, el modelo, los pines y el resto de la configuración. Solo cambia el rearranque, que ahora decide el mod.
>
> ### Volver a la 3.x
> Cargá el **[firmware 3.1.15](FW/FW_VERSIONS_OLDS/v3.1.15)** por cable (o desde la web 3.1.28 con el `.bin`) y usá la **[web 3.1.28](https://drsistemas01.github.io/F5LControl/FW/FW_VERSIONS_OLDS/Web%20v3.1.28/index.html)**.

---

## Índice

- [Características](#características)
- [El sistema](#el-sistema)
- [Versión actual](#versión-actual)
- [Instalación](#instalación)
- [Uso básico](#uso-básico)
- [Cargar la categoría (mod)](#cargar-la-categoría-mod)
- [Modo Bluetooth](#modo-bluetooth)
- [Actualización por Bluetooth (OTA)](#actualización-por-bluetooth-ota)
- [Indicaciones del LED](#indicaciones-del-led)
- [Indicaciones de la pantalla (OLED)](#indicaciones-de-la-pantalla-oled)
- [Datos guardados en cada vuelo](#datos-guardados-en-cada-vuelo)
- [Hardware](#hardware)
- [Seguridad](#seguridad)
- [Categorías y mods](#categorías-y-mods)
- [Carcasa 3D](#carcasa-3d)
- [Imágenes](#imágenes)
- [Tiempo estimado de grabación](#tiempo-estimado-de-grabación)
- [Apoyá el proyecto](#apoyá-el-proyecto)
- [Contacto y soporte](#contacto-y-soporte)
- [Agradecimientos](#agradecimientos)
- [Autor](#autor)

---

## 🎥 Canal de YouTube

Videos sobre **armado, configuración, actualización, pruebas de vuelo, funcionamiento y novedades** del proyecto **F5X Control**.

👉 **[Visitar el canal en YouTube](https://www.youtube.com/@F5LControl)**


---

## Características

- **Multicategoría con archivos mod**: las reglas de cada categoría (F5L, F5J…) vienen en un archivo firmado que se carga desde la web. Nadie puede modificarlas: la placa verifica la firma.
- Corte de motor por altura y por tiempo (cada uno se activa o no según el mod).
- Rearranque permitido o no, según el mod (con rearranque el vuelo queda NULO).
- **Altura de corte**: en el instante en que se corta el motor o la **máxima** desde el arranque hasta unos segundos después del corte (F5J: hasta 10 s después, como pide el reglamento), según el mod.
- **Corte exacto**: el punto de corte se graba con la altura y el tiempo reales, no con la muestra siguiente.
- Cada vuelo queda grabado **con el mod con el que se voló** (nombre, versión y huella).
- Registro de altura del vuelo.
- Registro de PWM de entrada desde receptor.
- Registro de PWM de salida hacia ESC.
- Descarga por Bluetooth BLE.
- Actualización de firmware por Bluetooth (OTA).
- Web de control sin instalar programas.
- Exportación de vuelos `.vlo` y CSV.
- Barra de uso de memoria.
- Compatible con BMP180/BMP280/BME280/BMP580.
- Carcasa imprimible en 3D.

---

## El sistema

**F5X Control está compuesto por tres partes:**

### Firmware

Es el software que se instala directamente en el **ESP32-C3** y se encarga del funcionamiento del dispositivo.

Entre sus funciones se encuentran:

* Control del limitador.
* Verificación del mod cargado (firma) en cada arranque.
* Medición y registro de altura.
* Control de los parámetros de vuelo según el mod.
* Registro de vuelos.
* Almacenamiento de los datos para su posterior consulta.
* Comunicación con la interfaz Web Control.

### Web Control

Es la interfaz utilizada para comunicarse con el dispositivo y administrar **F5X Control** de una manera sencilla, sin necesidad de instalar software adicional.

Desde la Web Control es posible:

* Elegir la categoría y cargar su **mod** en la placa.
* Configurar los parámetros del dispositivo.
* Consultar el estado y la información del equipo.
* Acceder al **datalogger**.
* Visualizar los vuelos registrados.
* Analizar y verificar los datos de cada vuelo.

### Archivos mod (categorías)

Cada categoría tiene su archivo **mod** con sus reglas: si corta por tiempo y cuánto, si corta por altura y a cuántos metros, si permite rearranque y la espera antes de permitirlo, cuándo se mide la altura de corte, qué muestra la pantalla al arrancar y al aterrizar.

Los mods están en la carpeta `MODS` de este repositorio y están **firmados digitalmente**: si alguien cambia una sola letra, la placa lo rechaza. Cada mod tiene una **huella** de 4 letras (por ejemplo `1C2F`) que se ve en la pantalla al encender, en la web y en cada vuelo grabado, para saber exactamente con qué reglas se voló.

### Contenido del repositorio

Este repositorio público contiene todo lo necesario para instalar y utilizar **F5X Control**:

* Binarios del firmware listos para instalar.
* Web Control.
* Archivos mod de las categorías (carpeta `MODS`).
* Manuales de instalación y utilización.
* Imágenes y documentación del proyecto.
* Normativas de las categorías.
* Archivos **STL** para impresión 3D de la carcasa.

> **Nota:** el repositorio no incluye el código fuente del firmware.

---

## Versión actual

> [!WARNING]
> ## ⚠️ La versión 4.0 es SOLO para placas CON PANTALLA (OLED)
>
> | Tu placa | Firmware | Web |
> |---|:---:|:---:|
> | 🖥️ **Con pantalla OLED** | **`4.0.4`** | **`4.0.10`** |
> | ⬛ **Sin pantalla** | **[`3.1.15`](FW/FW_VERSIONS_OLDS/v3.1.15)** (última para placas sin pantalla) | **[`3.1.28`](https://drsistemas01.github.io/F5LControl/FW/FW_VERSIONS_OLDS/Web%20v3.1.28/index.html)** |
>
> - Una placa **con pantalla** y firmware 3.x: al conectarla, la web 4.0 ofrece **actualizarla a la 4.0** por Bluetooth.
> - Una placa **sin pantalla** que se actualice a la 4.0 **no vuela**: queda en Bluetooth con el error **E5 · SIN LCD**. Las placas sin pantalla tienen que quedarse en la **3.1.15**, que sigue disponible.
> - **Firmware 4.0 y Web 4.0 van juntos:** la web 4.0 solo funciona con firmware 4.0. Con firmware 3.1.15 hay que usar la web 3.1.28.
>
> **⬇️ Para placas SIN pantalla:** 📦 [Firmware 3.1.15 (bin, bootloader y particiones)](FW/FW_VERSIONS_OLDS/v3.1.15) · 🌐 [Abrir la web 3.1.28](https://drsistemas01.github.io/F5LControl/FW/FW_VERSIONS_OLDS/Web%20v3.1.28/index.html)

**VERSION FW:** `4.0.4`  
**VERSION WEB:** `4.0.10`

**Historial de cambios**
- [Historial de cambios del firmware](docs/history_FW.md)
- [Historial de cambios de la web](docs/history_WEB.md)

**¿Cómo actualizo?**

**FW:** seguir el manual de flasheo:  
[Manual_Flasheo_ESP32-C3.pdf](https://github.com/drsistemas01/F5LControl/blob/main/FW/Manual_Flasheo_ESP32-C3.pdf)

**WEB:** descargar el archivo `index.html`:  
[WebControl - descarga directa](https://github.com/drsistemas01/F5LControl/raw/main/WEB%20Control/index.html)

---

## Instalación

### Archivos

**Firmware:** los binarios están en la carpeta `FW/BIN` y el manual de instalación en `FW/Manual_Flasheo_ESP32-C3.pdf`.

**Web de control:** el archivo `WEB Control/index.html`. Abrir con Chrome o Edge compatible con Web Bluetooth.

### Flasheo

> **LEER ANTES DE FLASHEAR**
>
> Antes de conectar la placa o cargar los binarios, leer el manual de instalación del firmware:
>
> `FW/Manual_Flasheo_ESP32-C3.pdf`
>
> Ahí está explicado el paso a paso completo para instalar el FW correctamente.

Cargar los binarios en estas direcciones:

| Dirección | Archivo |
|---|---|
| `0x0` | `bootloader.bin` |
| `0x8000` | `partitions.bin` |
| `0x10000` | `firmware.bin` |

No activar:

- Secure Boot
- Flash Encryption
- Encrypt
- eFuse
- opciones de seguridad permanente

Para uso normal, solo hacer flasheo estándar.

### Qué permite la web

- conectar por Bluetooth BLE
- elegir la categoría y **cargar el mod** en la placa (con un resumen automático de sus reglas)
- ver en el encabezado **qué mod tiene cargado** la placa, con su versión y huella
- listar vuelos guardados
- descargar vuelos
- exportar vuelos `.vlo`
- exportar CSV
- ver gráfica de altura
- ver PWM de entrada y salida
- identificar el corte de motor con su **altura y tiempo reales**
- en F5J, ver marcada la **altura de inicio** ("F5J ALT": la máxima hasta 10 s después del corte), como en la planilla de competencia
- ver con qué **mod** se voló cada vuelo y la **altura de corte**
- ver tiempo de vuelo en planeo
- ver uso de memoria
- borrar vuelos
- revisar configuración del firmware
- cambiar entre modo claro y oscuro (automático por defecto)
- **copiar el gráfico como imagen** con los datos del vuelo arriba (vuelo, piloto, modelo, mod, altura máxima, altura de corte, tiempo de vuelo y de motor), lista para pegar en WhatsApp o un mail
- ver el **estado del equipo** al conectar: barómetro, receptor y mod cargado
- configurar opciones avanzadas: PWM mínimo del ESC y **entrada PWM invertida** (con confirmación y reinicio automático)

---

## Uso básico

1. Encender la placa con la radio encendida y el acelerador al mínimo.
2. Durante el arranque (aproximadamente 2 segundos), el equipo calibra el mínimo del acelerador y el barómetro.
3. Si detecta barómetro OK, memoria OK, señal PWM válida, mínimo válido, **mod cargado** y **pantalla**, entra en modo vuelo.
4. Si algo falla, entra en modo Bluetooth y muestra el motivo en la pantalla (ver Modo Bluetooth).
5. Para entrar a Bluetooth a propósito (bajar vuelos o configurar), encender con la radio apagada.

> El botón BOOT queda reservado y no interviene en el arranque.

### Rearranque del motor

El rearranque lo define **el mod** (desde la versión 4.0 ya no se configura en la web). Por ejemplo, **F5L** y **F5J** son sin rearranque, y **F5L TRAINING** y **F5J TRAINING** son con rearranque.

- **Con rearranque:** si el motor se corta y volvés a acelerar después de la espera que fija el mod, el motor vuelve a arrancar **sin límites** y el vuelo queda **NULO**.
- **Sin rearranque:** cuando el motor se corta por cualquier motivo (altura, tiempo, acelerador bajo, pérdida de señal o fallo del barómetro) queda **bloqueado** y **no se puede volver a encender** hasta reiniciar el equipo (desconectando la batería o con el botón BOOT, ver *Cómo reiniciar el equipo*). El vuelo se sigue grabando y queda **válido**.

Con un mod **sin rearranque**, la pantalla de arranque se ve con los **colores invertidos** (fondo claro, letras oscuras); con rearranque se ve normal (fondo negro).

### Entrada PWM invertida (hardware especial)

Opción solo para equipos con un **optoacoplador** entre el receptor y la placa, que invierte la señal. Viene **desactivada**: sin tocarla, el equipo funciona igual que siempre. Se habilita desde la web, en **Avanzadas (Solo para expertos)**, dentro del recuadro **"🔌 Hardware especial"**, que viene **cerrado** (tocá la flecha ▸ para desplegarlo). La web pide confirmación **al habilitarla y al deshabilitarla** y reinicia el equipo para aplicarla. Si el receptor va directo a la placa, **no hay que habilitarla**.

Cuando está habilitada, el texto de arranque muestra la **segunda letra cabeza abajo** (por ejemplo, el 5 de F5L).

---

## Cargar la categoría (mod)

Una placa recién pasada a la versión 4.0 queda **sin mod** (virgen): no vuela y muestra **E4 · SIN MOD**. Para cargarle la categoría:

1. Entrar en modo Bluetooth y conectar con la web 4.0.
2. En **Configuración**, recuadro **🏷️ Categoría (mod)**, elegir el mod en la lista (se baja de la carpeta `MODS` del repositorio; si no hay internet, se usa la última copia guardada o se puede abrir un archivo `.mod` desde la PC).
3. Revisar el **resumen** de las reglas que aparece debajo.
4. Tocar **"Cargar este mod en la placa"** y confirmar.
5. La placa verifica la firma, lo guarda y se reinicia sola. Si el mod no es válido, la web avisa y la placa no cambia nada.

Para cambiar de categoría se repite lo mismo con otro mod. El mod queda guardado en la placa y se vuelve a verificar en cada arranque.

---

## Modo Bluetooth

Para entrar en modo Bluetooth:

1. Encender la placa con la **radio apagada**.
2. Esperar que el LED (parpadeo rápido) o la pantalla (logo de Bluetooth) indiquen Bluetooth activo.
3. Abrir la web de control.
4. Presionar conectar.
5. Elegir el dispositivo ESP32-FLIGHT (o el nombre que le hayas puesto).


Desde la web se pueden descargar vuelos, cargar el mod, revisar la configuración y ver los datos del receptor.

Cuando el equipo entra en modo Bluetooth, el modo vuelo queda bloqueado y el motor no puede arrancar desde el limitador. Para volver a modo vuelo, reiniciar la placa con la **radio encendida** y el acelerador al mínimo.

---

## Actualización por Bluetooth (OTA)

<p align="center">
  <img src="IMAGENES/LOGO_OTA_BT.png" alt="OTA por Bluetooth" width="130">
</p>

> ✅ Disponible en el firmware desde la versión 3.1.0.

**OTA** (del inglés *Over-The-Air*, "por el aire") significa que el equipo puede **actualizar su firmware por Bluetooth, sin cables ni programas**. Se hace desde la misma **Web Control**, en el celular o la PC.

### Dos formas de actualizar

- **Automática (la más fácil):** con el botón **"Buscar actualizaciones"**, la web mira si hay una versión más nueva publicada y, si la hay, **descarga e instala la última versión disponible** sola, con barra de progreso.
- **Por archivo (avanzada):** subís vos un archivo `firmware.bin` y la web lo instala. Sirve para **volver a una versión anterior** (rollback) o para probar una versión puntual que no sea la última.

En las dos, durante la actualización la pantalla del equipo muestra **UPDATE** con el porcentaje. Si algo se corta o falla, **no pasa nada**: el equipo sigue con la versión anterior (la nueva recién queda activa cuando se verificó completa).

### Seguridad

- El equipo **no está "escuchando" actualizaciones** todo el tiempo: la OTA se inicia **solo cuando vos se lo pedís** desde la web.
- La imagen se valida (tamaño + verificación de integridad) **antes** de activarse.

### ⚠️ Importante: el salto a la 3.1.X se hace una vez por cable

Como la versión **3.1.X cambió la organización interna de la memoria** (para poder tener dos firmwares y hacer OTA seguro), **la primera vez que pasás de una versión 3.0.X a la 3.1.X hay que flashear por USB**.

En ese flasheo por cable es **obligatorio grabar los 3 archivos** siguiendo el **manual de flasheo**:

- `bootloader.bin`
- `partitions.bin`
- `firmware.bin`

> ⚠️ No alcanza con grabar solo el `firmware.bin`: sin la tabla de particiones nueva (`partitions.bin`) el equipo no arranca ni queda habilitado el OTA.

A partir de ese flasheo, **todas las actualizaciones siguientes ya son por Bluetooth**.

> En resumen: **3.0.X → 3.1.X = por cable, los 3 `.bin` según el manual (una sola vez)**. **3.1.X → 3.1.Y en adelante = por Bluetooth (OTA)**.

---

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

---

## Datos guardados en cada vuelo

Cada vuelo registra:

- tiempo
- altura
- PWM de entrada desde receptor
- PWM de salida hacia ESC
- motivo de corte
- **mod** con el que se voló (nombre, versión y huella), rearranque y espera
- **altura de corte** (en el instante del corte o la máxima hasta unos segundos después, según el mod)
- **corte exacto**: altura y tiempo reales del corte y tiempo de motor

Los vuelos se guardan en memoria interna del ESP32-C3 y se descargan por Bluetooth desde la web.

---

## Hardware

### Placa usada

Placa recomendada:

**ESP32-C3 Super Mini con pantalla OLED integrada** (placa tipo "ABRobot ESP32-C3", OLED 0.42")

> ⚠️ Desde la versión 4.0 la **pantalla es obligatoria**: muestra el mod y su huella al encender, y el resultado al aterrizar. Sin pantalla la placa no vuela (**E5 · SIN LCD**). Las placas sin pantalla siguen con la versión 3.x.

Características usadas:

- ESP32-C3
- 4 MB Flash
- USB nativo
- Bluetooth BLE
- GPIO con lógica de 3.3 V

![Despiece](IMAGENES/despiece.png)

### Pines

| Función | GPIO |
|---|---|
| Entrada PWM desde receptor | GPIO 3 por defecto. Configurable: GPIO 0, 1, 3, 4, 7 o 10 |
| Salida PWM hacia ESC | GPIO 4 por defecto. Configurable: GPIO 0, 1, 3, 4, 7 o 10 |
| SDA barómetro | GPIO 5 |
| SCL barómetro | GPIO 6 |
| LED de estado | GPIO 8 |
| Botón BOOT (reservado) | GPIO 9 |

Pines permitidos para entrada PWM y salida ESC desde configuración avanzada:

- GPIO 0
- GPIO 1
- GPIO 3
- GPIO 4
- GPIO 7
- GPIO 10

No usar el mismo pin para entrada PWM y salida ESC.

### Conexión básica

**Receptor RC**

| Receptor | ESP32-C3 |
|---|---|
| Señal PWM | GPIO configurado como entrada PWM, por defecto GPIO 3 |
| GND | GND |

La masa del receptor, ESC y ESP32-C3 debe estar en común.

**ESC**

| ESP32-C3 | ESC |
|---|---|
| GPIO configurado como salida ESC, por defecto GPIO 4 | Señal PWM |
| GND | GND |

**Barómetro**

Sensores soportados: BMP180, BMP280, BME280, BMP580. El firmware detecta automáticamente cuál está conectado al iniciar.

| Barómetro | ESP32-C3 |
|---|---|
| VCC | 3V3 (nunca a 5 V) |
| GND | GND |
| SDA | GPIO 5 |
| SCL | GPIO 6 |

### Alimentación

> [!CAUTION]
> **La placa ESP32-C3 Super Mini soporta como máximo 6 V en el pin `5V`.** Si le das más tensión, se quema el regulador y puede quemarse la placa entera.

**Formas de alimentar la placa:**

| Fuente | Tensión | ¿Se puede conectar directo? |
|---|---|---|
| USB-C (PC o cargador) | 5 V | ✅ Sí |
| BEC del ESC o del receptor, de 5 V | 5 V | ✅ Sí, al pin `5V` |
| BEC de 6 V | 6 V | ⚠️ Sí, pero está en el límite: mejor configurarlo en 5 V |
| Batería 1S LiPo (3,7–4,2 V) | hasta 4,2 V | ✅ Sí, al pin `5V` |
| Batería 2S o más, o BEC de más de 6 V | más de 6 V | ❌ **No**: hace falta un **step-down** |

**Caso especial: alimentación de más de 6 V (con step-down)**

Si la única fuente disponible tiene más de 6 V (por ejemplo una batería 2S de 8,4 V o un BEC de 7,4 V), hay que poner un **módulo step-down** (reductor DC-DC) entre la fuente y la placa. Por ejemplo un MP1584 o un Mini-360, que ocupan poco y pesan poco.

```
   FUENTE  (más de 6 V)              STEP-DOWN                  ESP32-C3 Super Mini
  ┌───────────────────┐        ┌──────────────────┐        ┌─────────────────────┐
  │  +  ──────────────┼───────►│ IN+        OUT+ ─┼───────►│ 5V                  │
  │                   │        │                  │        │                     │
  │  –  ──────────────┼───┬───►│ IN–        OUT– ─┼───┬───►│ GND                 │
  └───────────────────┘   │    └──────────────────┘   │    └─────────────────────┘
                          │                           │
                          └─────── GND COMÚN ─────────┴──── GND del receptor y del ESC
```

Pasos:

1. **Antes de conectar la placa**, alimentá solo el step-down y ajustá su salida a **5,0 V** con el preset, midiendo con un tester.
2. Recién con la salida en 5 V, conectá `OUT+` al pin **`5V`** de la placa y `OUT–` a **`GND`**.
3. La **masa tiene que ser común** entre la fuente, el step-down, la placa, el receptor y el ESC.
4. Volvé a medir con todo conectado: en el pin `5V` tiene que haber entre **4,8 y 5,2 V**.

> [!WARNING]
> - **No conectes nunca más de 6 V al pin `5V`**, ni siquiera por un momento.
> - **No alimentes por el pin `3V3`** desde una fuente externa: ese pin es la salida del regulador interno de la placa.
> - El **barómetro va a 3,3 V** (pin `3V3` de la placa), nunca a 5 V.
> - Para conectar el USB a la PC con la placa instalada en el modelo, desconectá la batería antes, para no mezclar las dos alimentaciones.

### Receptores probados

Voy a ir actualizando esta lista con receptores probados.

Importante: no asumir que cualquier receptor es compatible. Un receptor solo debe conectarse directo si su salida PWM fue verificada en 3.3 V o menos. Si la salida PWM supera 3.3 V, puede dañar el ESP32-C3 y debe usarse adaptación de nivel.

| Marca | Modelo |
|---|---|
| CORONA | R4SF - R6SF - R8SF |
| FRSKY  | RX6R - DELTA-8 - V6fr-II |
| FLYSKY | FS-iA6B |

Si probaste un receptor, podés informar el resultado a **soporte.f5lcontrol@gmail.com** (marca y modelo, si funcionó, fallas encontradas y sugerencias).

---

## Seguridad

### Advertencia importante sobre PWM

La entrada PWM del receptor va directa al ESP32-C3.

> **ATENCION / CUIDADO**
>
> No todos los receptores son compatibles para conectarlos directo al ESP32-C3.
> Si el receptor entrega una señal PWM superior a 3.3 V, puede quemar el ESP32-C3.

**El pulso PWM del receptor NO debe superar 3.3 V.**

El ESP32-C3 no tolera 5 V en sus GPIO. Si se conecta una señal PWM de 5 V, o cualquier señal superior a 3.3 V, directamente al pin de entrada, se puede quemar la placa.

Algunos receptores entregan PWM a 3.3 V y otros pueden entregar PWM a 5 V. Antes de conectar cualquier receptor al limitador, hay que medir o verificar el nivel real de la señal PWM.

Antes de conectar un receptor:

1. Verificar el nivel de señal PWM.
2. Confirmar que el pulso sea de 3.3 V o menor.
3. No conectar señales PWM superiores a 3.3 V directo al ESP32-C3.
4. Si el receptor entrega PWM de 5 V, usar adaptación de nivel antes de conectarlo.

### Antes de volar

Realizar todas las pruebas de banco siempre **sin hélice**.

Antes de volar verificar:

- señal PWM máxima 3.3 V
- masa común entre receptor, ESC y ESP32-C3
- alimentación de la placa de 6 V como máximo (si es mayor, usar step-down regulado a 5 V: ver [Alimentación](#alimentación))
- barómetro detectado
- respuesta correcta del ESC
- sentido correcto del acelerador
- mod cargado correcto (huella en la pantalla al encender)
- funcionamiento del corte
- batería adecuada
- carcasa correctamente fijada

El uso en vuelo es responsabilidad del usuario.

### Cómo reiniciar el equipo

> ⚠️ **Bajo ningún motivo reinicies la placa con el botón de RESET (RST).**

Para reiniciar, usá **siempre el botón BOOT** manteniéndolo apretado (el tiempo configurado, 2 s por defecto) **con la pantalla encendida** (es decir, en el piso). Eso hace un **reinicio controlado**: primero **cierra y graba el vuelo**, pone el **motor en mínimo (failsafe)** y **recién ahí reinicia**. Seguro y sin perder datos. Se puede habilitar/deshabilitar y ajustar el tiempo desde la web (sección "Pantalla").

Con un mod **sin rearranque**, este reinicio también es la forma de **desbloquear el motor** después de un corte.

Si no podés usar el botón, el otro medio de reset es **desconectar la batería** — **no** usar el botón RST.

**Por qué evitar el RST:** reinicia el micro **de golpe** → si estabas en un vuelo podés **perder los últimos datos** que no se alcanzaron a grabar, y el ESC puede recibir un transitorio en el arranque.

---

## Categorías y mods

Las reglas de cada categoría vienen en su mod. Una categoría puede tener una versión **sin rearranque** (oficial) y otra **con rearranque** (entrenamiento: si se vuelve a dar motor, el vuelo queda NULO). Mods disponibles hoy en la carpeta `MODS`:

| Mod | Tiempo de motor | Corte por altura | Altura de corte | Rearranque | Pantalla final |
|---|---:|---:|---|---|---|
| **F5L** | 30 s | 90 m | en el instante del corte | no | altura máxima |
| **F5L TRAINING** | 30 s | 90 m | en el instante del corte | sí (espera 10 s) | altura máxima |
| **F5J** | 30 s | no corta (solo registra) | máxima hasta 10 s después del corte | no | altura de corte |
| **F5J TRAINING** | 30 s | no corta (solo registra) | máxima hasta 10 s después del corte | sí (espera 10 s) | altura de corte |

Se irán sumando mods para otras categorías.

En todas las categorías:

| Requisito | Valor |
|---|---:|
| Referencia de altura inicial | estabilizada durante la ventana inicial de 2 s |
| Registro posterior del vuelo | sí, con el mod usado |
| Verificación posterior del vuelo | sí |
| Barómetro | BMP180/BMP280/BME280/BMP580 |
| Pantalla | Obligatoria (desde 4.0) |

Los valores de cada mod son los que muestra la web en su resumen y los que tiene el archivo firmado; ante cualquier duda, manda el resumen de la web.

El firmware fue diseñado para cumplir los requisitos funcionales solicitados por FAI/CIAM para estas categorías: limitación por altura/tiempo, registro de datos y posibilidad de verificación posterior.

> Nota: este repositorio no declara una homologación oficial. Para competencia formal, verificar siempre contra la normativa vigente publicada por FAI/CIAM.

Referencia: [FAI Sporting Code - Aeromodelling / CIAM](https://www.fai.org/page/sporting-code)

**Normativas:** la carpeta `NORMATIVAS` incluye documentación de referencia de las categorías y especificaciones del sistema.

---

## Carcasa 3D

Carpeta: `CARCASAS/STL`

Archivos incluidos:

Version Con Pantalla (la que usa la versión 4.0)
- `CASE_OLED_BASE.stl`
- `CASE_OLED_TAPA.stl`

---

## Imágenes

### Web de control

![Web 1](IMAGENES/web1.jpg)

![Web 2](IMAGENES/web2.jpg)

### Gráficas

![Grafico 1](IMAGENES/grafico1.jpg)

![Grafico 2](IMAGENES/grafico2.jpg)

### Carcasa

Version OLED

![Case indoor](IMAGENES/VersionOLED.png)

---

## Tiempo estimado de grabación

Los siguientes valores son estimativos. El tiempo real puede variar según la memoria libre disponible, la cantidad de vuelos guardados, el formato interno del archivo y el uso del sistema de archivos.

La tabla está calculada con aproximadamente 896 KB libres y registros de 6 bytes.

| Intervalo de muestreo | Tiempo estimado de grabación |
|---:|---:|
| 0.1 s | 4 h |
| 0.5 s | 21 h |
| 1 s | 42 h |
| 2 s | 85 h |
| 5 s | 212 h |

---

## Apoyá el proyecto

F5X Control es un proyecto **libre y gratuito**. La idea es que cualquier aeromodelista pueda armar su propio limitador de forma segura, funcional y a un costo accesible para la categoría, con componentes fáciles de conseguir, firmware ya compilado, web de control y archivos de carcasa para impresión 3D.

**Detrás de cada mejora hay muchas horas de programación, vuelos de prueba, componentes y prototipos.** Si el proyecto te resultó útil, te ayudó en tus vuelos o simplemente te gusta la idea, podés colaborar con el monto que quieras. Cada aporte ayuda a comprar nuevos sensores y placas, realizar más pruebas y seguir sumando mejoras para todos.

### ☕ Invitame un café y apoyá el proyecto

* [Donar con Mercado Pago (donaciones en pesos desde Argentina)](https://mpago.la/1ow62Ju)
* [Apoyar mediante GitHub Sponsors (donaciones internacionales en dólares)](https://github.com/sponsors/drsistemas01)

**Donar es totalmente opcional.** F5X Control seguirá siendo gratuito, completo y disponible para toda la comunidad.

---

## Contacto y soporte

Email: **soporte.f5lcontrol@gmail.com**

Este proyecto es libre y gratuito. No se solicita ningún pago por su uso.

Lo único que se pide es colaborar enviando por email:

- fallas encontradas
- mejoras sugeridas
- receptores probados
- receptores no compatibles o que no funcionaron
- nivel PWM medido
- comentarios o agradecimientos

Esta información ayuda a mantener actualizada la lista pública de receptores probados y a mejorar el proyecto para toda la comunidad.

---

## Agradecimientos

- **Cristian L. (Sunchales, Santa Fe, Argentina)** — Un agradecimiento especial por impulsar la idea inicial de que era posible crear un altímetro de bajo costo y accesible para todos los participantes de la categoría, y por brindarme su asesoramiento desde las primeras etapas del proyecto con la plataforma Arduino.

- **Pablo B. y Guillermo F. (Gran Santiago, Chile)** — Un agradecimiento especial por su aporte en la evolución del proyecto hacia la plataforma ESP32, acompañándome en las pruebas masivas, la validación y las mejoras del código y el hardware.

---

## Autor

**Desarrollo: DRSistemas / JMG**  
**Tandil · Bs. As. · Argentina**  
**GIT: github.com/drsistemas01/F5LControl**  
**Proyecto orientado a aeromodelismo F5X (F5L, F5J…) con ESP32-C3.**
