<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="IMAGENES/logo_F5X_dark.png">
    <img src="IMAGENES/logo_F5X.png" alt="F5X Control" width="620">
  </picture>
</p>

<h3 align="center">Limitador de motor y datalogger de vuelo para aeromodelismo F5</h3>

<p align="center">
  Simple, económico y liviano. Corta el motor según las reglas de tu categoría,<br>
  graba el vuelo y lo ves en el celular o la PC por Bluetooth.<br>
  <b>⚠️ No está homologado por FAI/CIAM.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Firmware-4.5.0-blue" alt="Firmware 4.5.0">
  <img src="https://img.shields.io/badge/Web-4.5.2-blue" alt="Web 4.5.2">
  <img src="https://img.shields.io/badge/Placa-ESP32--C3-orange" alt="Placa ESP32-C3">
  <img src="https://img.shields.io/badge/Uso-libre%20y%20gratuito-brightgreen" alt="Uso libre y gratuito">
</p>

<p align="center">
  <a href="https://drsistemas01.github.io/F5LControl/"><img src="https://img.shields.io/badge/ABRIR%20LA%20WEB%20DE%20CONTROL-1f6feb?style=for-the-badge" alt="Abrir la web de control"></a>
  <a href="https://drsistemas01.github.io/F5LControl/FW/flashTool/"><img src="https://img.shields.io/badge/GRABAR%20UNA%20PLACA%20NUEVA-e8590c?style=for-the-badge" alt="Grabar una placa nueva"></a>
  <a href="https://www.youtube.com/@F5LControl"><img src="https://img.shields.io/badge/VIDEOS-c4302b?style=for-the-badge&logo=youtube&logoColor=white" alt="Videos en YouTube"></a>
</p>

<p align="center">
  <img src="IMAGENES/VersionOLED.png" alt="Placa F5X Control con pantalla, en su carcasa" height="380">
  &nbsp;
  <img src="IMAGENES/grafico1.jpg" alt="Gráfico de un vuelo en la web de control" height="380">
</p>

<p align="center">
  <a href="#que-hace">Qué hace</a> ·
  <a href="#empezar">Empezar</a> ·
  <a href="#categorias">Categorías</a> ·
  <a href="#campo">En el campo</a> ·
  <a href="#seguridad">Seguridad</a> ·
  <a href="#guias">Guías</a> ·
  <a href="#galeria">Galería y carcasa</a> ·
  <a href="#apoyar">Apoyar</a> ·
  <a href="#contacto">Contacto</a>
</p>

---

<a id="que-hace"></a>

## ✨ Qué hace

| | |
|---|---|
| ✂️ **Corta el motor** | Por altura y por tiempo, según las reglas de la categoría cargada |
| 📈 **Graba el vuelo** | Altura, acelerador, salida al ESC, motivo del corte, y altura y tiempo exactos del corte |
| 🏷️ **Sirve para varias categorías** | Las reglas vienen en un archivo **mod** firmado: nadie las puede modificar |
| 📲 **Se maneja por Bluetooth** | Desde una web, sin instalar programas, en el celular o la PC |
| 🔄 **Se actualiza sin cables** | El firmware nuevo se instala por Bluetooth desde la misma web |
| 🖥️ **Con o sin pantalla** | El LED muestra el estado en las dos. Para competir se recomienda con pantalla |

---

<a id="empezar"></a>

## 🚀 Empezar

> [!TIP]
> ### 🎥 Está todo en YouTube, paso a paso
> Mirá en los videos cómo hacer el **armado**, la **instalación** y la **configuración**, de principio a fin.
>
> <a href="https://www.youtube.com/@F5LControl"><img src="https://img.shields.io/badge/VER%20LOS%20VIDEOS%20PASO%20A%20PASO-c4302b?style=for-the-badge&logo=youtube&logoColor=white" alt="Ver los videos paso a paso en YouTube"></a>

Si preferís leerlo, estos son los pasos:

| Paso | Qué hacer | Guía |
|:---:|---|---|
| **1** | **Armá y conectá** la placa, el barómetro, el receptor y el ESC | [Hardware](docs/user_hardware.md) |
| **2** | **Grabá el firmware** por USB. Una sola vez, solo en placas nuevas | [Instalación](docs/user_instalacion.md) |
| **3** | **Conectate con la web**: encendé la placa con la **radio apagada** y tocá **Conectar** | [Modo Bluetooth](#campo) |
| **4** | **Cargá tu categoría** (mod). Sin mod, la placa no vuela | [Categorías y mods](docs/user_mods.md) |
| **5** | **Probá en el banco, sin hélice**, antes de volar | [Seguridad](#seguridad) |

La web se abre con **Chrome o Edge** en PC y Android; en iPhone, con **Bluefy**. Se puede instalar como app y usar sin internet para ver los vuelos.

> 🔄 **¿Ya tenés una placa con una versión anterior?** Mirá [cómo pasarla a la versión 4](docs/user_instalacion.md#pasar-a-la-version-4).

---

<a id="categorias"></a>

## 🏷️ Categorías

| Mod | Tiempo de motor | Corte por altura | Rearranque |
|---|:---:|:---:|:---:|
| **F5L** | 30 s | 90 m | No |
| **F5L TRAINING** | 30 s | 90 m | Sí |

> ⚠️ **Desde el firmware 4.3.2 hace falta el mod nuevo.** Después de actualizar, cargalo desde la web. El mod nuevo de **F5J** todavía no está publicado: con el firmware actual no se puede volar esa categoría.
>
> ⚠️ **El firmware 4.5.0 y la web 4.5.0 o superior son obligatorios.** El barómetro **BMP180** ya no funciona: hay que cambiarlo por un BMP280, BME280 o BMP580.

La placa verifica la firma del mod en cada arranque. Su **huella** de 4 letras se ve en la pantalla, en la web y en cada vuelo grabado, para saber con qué reglas se voló.

👉 [Todo sobre las categorías, el rearranque y los mods](docs/user_mods.md)

---

<a id="campo"></a>

## 🛩️ En el campo

| Quiero… | Cómo |
|---|---|
| **Volar** | Encendé la **radio primero**, con el acelerador al mínimo, y después la placa. Si está todo bien, el LED queda **fijo** |
| **Bajar vuelos o configurar** | Encendé la placa con la **radio apagada**. El LED parpadea rápido: abrí la web y tocá **Conectar** |
| **Volver a volar** | Encendé la radio y reiniciá la placa. En modo Bluetooth el motor no arranca |
| **Reiniciar** | Con pantalla: mantené apretado **BOOT** 2 segundos, con el avión en el piso. Sin pantalla: desconectá la batería |

<details>
<summary><b>¿Qué revisa la placa antes de dejar volar?</b></summary>

<br>

Al encender tarda unos 2 segundos en tomar el mínimo del acelerador y la altura cero. Entra en modo vuelo solo si están bien el barómetro, la memoria, la señal del receptor, el mínimo del acelerador y el mod. Si algo falla, queda en Bluetooth y muestra el error en la pantalla, en el LED y en la web.

👉 [Códigos de error](docs/user_indicaciones.md)

</details>

<details>
<summary><b>¿Cuántos vuelos entran?</b></summary>

<br>

Unos **200**. Con la memoria al 80 % la placa avisa, y al 90 % borra sola los más viejos al encender, hasta bajar a cerca del 70 %. **El último vuelo nunca se borra.**

👉 [Memoria de vuelos](docs/user_memoria.md)

</details>

---

<a id="seguridad"></a>

## ⚠️ Seguridad

> [!CAUTION]
> - **Probá siempre sin hélice.**
> - **La señal del receptor no puede superar 3,3 V.** Con 5 V se quema la placa. Medila antes de conectar; si es mayor, usá un adaptador de nivel.
> - **La placa admite 6 V como máximo.** Con más tensión, usá un step-down a 5 V. [Ver alimentación](docs/user_hardware.md#alimentación)
> - **No reinicies con el botón RST:** podés perder los últimos datos del vuelo y mandarle una señal inesperada al ESC.

<details>
<summary><b>✅ Lista para revisar antes de volar</b></summary>

<br>

- [ ] Señal del receptor de 3,3 V o menos
- [ ] Masa (GND) común entre receptor, ESC y placa
- [ ] Alimentación de 6 V o menos y batería adecuada
- [ ] Barómetro detectado
- [ ] El ESC responde bien y el acelerador tiene el sentido correcto
- [ ] Mod correcto (huella en la pantalla al encender o en la web)
- [ ] El corte de motor funciona
- [ ] Carcasa bien fijada

</details>

El uso en vuelo es responsabilidad del usuario. **F5X Control no está homologado por FAI/CIAM.** Antes de usarlo en una competencia, consultá con la organización si lo acepta.

---

<a id="guias"></a>

## 📚 Guías

| Guía | Qué vas a encontrar |
|---|---|
| 🔧 **[Hardware](docs/user_hardware.md)** | Placa, pines, conexiones, alimentación y receptores probados |
| 💾 **[Instalación y actualización](docs/user_instalacion.md)** | Primera grabación, paso a la versión 4 y actualización por Bluetooth |
| 🏷️ **[Categorías y mods](docs/user_mods.md)** | Cargar la categoría, sus reglas y el rearranque |
| 🖥️ **[Pantalla y errores](docs/user_indicaciones.md)** | Qué muestra la pantalla y qué hacer con cada error |
| 💡 **[LED de la placa](docs/user_leds.md)** | Cada parpadeo explicado y diferencias con y sin pantalla |
| 🗂️ **[Memoria de vuelos](docs/user_memoria.md)** | Cuánto entra y qué pasa cuando se llena |

**También en este repositorio:** archivos [mod](MODS), [normativas](NORMATIVAS), [firmware](FW/BIN) y [carcasas para imprimir](CARCASAS/STL). El código fuente del firmware no está incluido.

---

<a id="galeria"></a>

## 📸 Galería y carcasa 3D

<details>
<summary><b>Ver más imágenes</b></summary>

<br>

<p align="center">
  <img src="IMAGENES/web2.jpg" alt="Elegir la categoría en la web de control" width="600">
</p>
<p align="center">
  <img src="IMAGENES/grafico2.jpg" alt="Otro gráfico de vuelo" width="600">
</p>

</details>

| Carcasa | Archivos para imprimir |
|---|---|
| **Con pantalla** | [Base](CARCASAS/STL/CASE_OLED_BASE.stl) · [Tapa](CARCASAS/STL/CASE_OLED_TAPA.stl) |
| **Sin pantalla** | [Base](CARCASAS/STL/CASE_SIN_LCD_BASE.stl) · [Tapa](CARCASAS/STL/CASE_SIN_LCD_TAPA.stl) |

---

<a id="apoyar"></a>

## ☕ Apoyá el proyecto

F5X Control es **libre y gratuito**. Detrás hay muchas horas de programación, vuelos de prueba, componentes y prototipos. Si te sirvió, podés colaborar con lo que quieras. **Es totalmente opcional.**

<p align="center">
  <a href="https://mpago.la/1ow62Ju"><img src="https://img.shields.io/badge/Mercado%20Pago-pesos%20argentinos-009ee3?style=for-the-badge" alt="Donar con Mercado Pago, en pesos argentinos"></a>
  <a href="https://github.com/sponsors/drsistemas01"><img src="https://img.shields.io/badge/GitHub%20Sponsors-d%C3%B3lares-ea4aaa?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="Apoyar con GitHub Sponsors, en dólares"></a>
</p>

---

<a id="contacto"></a>

## 📬 Contacto

Escribí a **soporte.f5lcontrol@gmail.com** si encontraste una falla, tenés una idea o probaste un receptor, haya funcionado o no. Si podés, contá el modelo y el nivel de señal que mediste: así la [lista de receptores probados](docs/user_hardware.md#receptores-probados) les sirve a todos.

<p align="center">
  <b>DRSistemas / JMG</b> · Tandil, Buenos Aires, Argentina
</p>
