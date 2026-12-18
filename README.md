<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="IMAGENES/logo_F5X_dark.png">
    <img src="IMAGENES/logo_F5X.png" alt="F5X Control" width="700">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Firmware-4.1.0-blue">
  <img src="https://img.shields.io/badge/Web-4.2.0-blue">
  <img src="https://img.shields.io/badge/Plataforma-ESP32--C3-orange">
  <img src="https://img.shields.io/badge/Categor%C3%ADas-F5L%20%C2%B7%20F5J%20%C2%B7%20mods-lightgrey">
  <img src="https://img.shields.io/badge/Licencia-libre%20y%20gratuita-brightgreen">
</p>

# F5X Control - Limitador y datalogger multicategoría con ESP32-C3

**F5X Control** es un sistema limitador y datalogger para aeromodelismo de las categorías **F5** (F5L, F5J y otras), desarrollado sobre **ESP32-C3 Super Mini**, con o sin pantalla OLED.

El proyecto nació con el objetivo de disponer de un equipo **simple, económico y liviano**, capaz de controlar los parámetros de vuelo de cada categoría y, al mismo tiempo, registrar la información necesaria para poder **consultar y verificar el vuelo posteriormente**.

Desde la **versión 4.0** el firmware **no trae reglas fijas**: las reglas de la categoría (altura y tiempo de corte, rearranque, etc.) se cargan en la placa con un **archivo mod** firmado, que se elige desde la web. Así, la misma placa sirve para F5L, F5J o cualquier categoría que tenga su mod.

> [!NOTE]
> ## ✅ Vuelven a funcionar las placas SIN pantalla (firmware 4.1.0)
>
> Desde el **firmware 4.1.0** (con la **web 4.2.0**), las placas **sin pantalla** vuelan igual que las que tienen pantalla. El estado se ve con el **LED** (armando, armado, bloqueado y errores por cantidad de pulsos: ver [LED de la placa](docs/user_leds.md)) y en la **web**, que muestra el recuadro *"Placa sin pantalla: verificá el mod antes de volar"*, el diagnóstico del último arranque y la memoria ocupada.
>
> - Se actualizan **por Bluetooth desde la web** (firmware 3.1.0 o superior) directo a la 4.1.0. Las que quedaron con 4.0.x (**E5 · SIN LCD**) también.
> - Sin pantalla **no hay reinicio con el botón BOOT**: se reinicia desconectando la batería.
> - ⚠️ Una placa sin pantalla que antes quedaba en Bluetooth (E5) **ahora entra a vuelo sola** si todo está OK. Para entrar a Bluetooth: encender con la **radio apagada**.
> - **Para competición se recomienda la placa con pantalla**: muestra la versión, el mod y su huella al encender, el armado y el resultado al aterrizar. El reglamento admite la pantalla como opcional, pero sin ella esas indicaciones quedan solo en el LED y en la web.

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
> ### Placas sin pantalla
> Funcionan desde la **4.1.0**. Con la 4.0.0 a 4.0.13 una placa **sin pantalla** no vuela (queda en Bluetooth con **E5 · SIN LCD**): hay que pasarla a la 4.1.0 o superior.
>
> ### Cómo se actualiza
> **A) Por Bluetooth, desde la web** (placas con firmware 3.1.0 o superior)
>
> 1. Abrí la **web 4.0** y conectate a la placa.
> 2. Si tiene pantalla y firmware 3.x, aparece el cartel **"Esta placa se puede pasar a la versión 4.0"**.
> 3. Tocá **"⬆️ Actualizar el firmware a 4.0.x"** y confirmá (hace falta internet).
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

---

## Índice

- [Características](#características)
- [El sistema](#el-sistema)
- [Versión actual](#versión-actual)
- [Instalación y actualización](#instalación-y-actualización)
- [Uso básico](#uso-básico)
- [Categorías y mods](#categorías-y-mods)
- [Modo Bluetooth](#modo-bluetooth)
- [LED, pantalla y códigos de error](#led-pantalla-y-códigos-de-error)
- [Datos guardados en cada vuelo](#datos-guardados-en-cada-vuelo)
- [Hardware](#hardware)
- [Seguridad](#seguridad)
- [Carcasa 3D](#carcasa-3d)
- [Imágenes](#imágenes)
- [Memoria de vuelos](#memoria-de-vuelos)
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
> ## Versión 4 — con y sin pantalla (OLED)
>
> | Tu placa | Firmware | Web |
> |---|:---:|:---:|
> | 🖥️ **Con pantalla OLED** | **`4.1.0`** | **`4.2.0`** |
> | ⬛ **Sin pantalla** | **`4.1.0`** | **`4.2.0`** |
>
> - Una placa con firmware 3.x (3.1.0 o superior): al conectarla, la web ofrece **actualizarla a la 4** por Bluetooth.
> - Las placas **sin pantalla** necesitan la **4.1.0 o superior** (con la 4.0.x quedan en **E5 · SIN LCD**). La web solo les ofrece versiones que sirven.
> - **Firmware 4.0 y Web 4.0 van juntos:** la web 4.0 solo funciona con firmware 4.0.


**VERSION FW:** `4.1.0`  
**VERSION WEB:** `4.2.0`

**Historial de cambios**
- [Historial de cambios del firmware](docs/history_FW.md)
- [Historial de cambios de la web](docs/history_WEB.md)

**¿Cómo actualizo?**

> Desde la **web 4.0.14**, cada versión nueva es de **aviso** (cartel, se usa todo normal) u **obligatoria** (seguridad o reglamento: hay que actualizar antes de seguir; si es del firmware, la web queda bloqueada hasta actualizarlo y los vuelos guardados se conservan). Desde el **firmware 4.0.12** la placa solo trabaja con una web igual o más nueva que la que necesita: si tu web es vieja te pide bajar la nueva. Sin internet las versiones no bloquean nada.

**FW:** seguir el manual de flasheo:  
[Manual_Flasheo_ESP32-C3.pdf](https://github.com/drsistemas01/F5LControl/blob/main/FW/Manual_Flasheo_ESP32-C3.pdf)

**WEB:** abrila desde **[drsistemas01.github.io/F5LControl](https://drsistemas01.github.io/F5LControl/)** en Chrome o Edge (PC o Android; en iPhone, con Bluefy). Se actualiza sola y, desde la web 4.1.0, se puede **instalar como app** (botón 📲 Instalar app) y anda sin internet.  
Si preferís tener el archivo: [WebControl - descarga directa](https://github.com/drsistemas01/F5LControl/raw/main/WEB%20Control/index.html) (la copia bajada no se instala como app ni se actualiza sola).

---

## Instalación y actualización

Cómo cargar el firmware por cable la primera vez, qué permite la web y cómo actualizar después por Bluetooth (OTA).

👉 Explicación completa: **[Instalación y actualización](docs/user_instalacion.md)**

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

## Categorías y mods

Cómo cargar la categoría (mod) en la placa y qué categorías hay.

👉 Explicación completa: **[Categorías y mods](docs/user_mods.md)**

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

## LED, pantalla y códigos de error

Qué significa cada parpadeo del LED, cada pantalla del OLED y los códigos de error E1–E4 (E5 solo en firmware 4.0.x).

👉 Explicación completa: **[LED, pantalla y códigos de error](docs/user_indicaciones.md)**

💡 **Todo sobre el LED** (cada parpadeo, con y sin pantalla, un vuelo paso a paso): **[LED de la placa](docs/user_leds.md)**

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

Placa usada, pines, conexión, alimentación y receptores probados.

👉 Explicación completa: **[Hardware](docs/user_hardware.md)**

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
- alimentación de la placa de 6 V como máximo (si es mayor, usar step-down regulado a 5 V: ver [Alimentación](docs/user_hardware.md#alimentación))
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

## Memoria de vuelos

La placa guarda unos **200 vuelos**. Con la memoria al **80 %** la pantalla avisa **MEM**, y al **90 %** borra sola algunos vuelos viejos al encender (sin demorar el arranque). **El último vuelo nunca se puede borrar.**

👉 Explicación completa, con el tiempo estimado de grabación: **[Memoria de vuelos](docs/user_memoria.md)**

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

## Autor

**Desarrollo: DRSistemas / JMG**  
**Tandil · Bs. As. · Argentina**  
**GIT: github.com/drsistemas01/F5LControl**  
**Proyecto orientado a aeromodelismo F5X (F5L, F5J…) con ESP32-C3.**
