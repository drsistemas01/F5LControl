# Instalación y actualización

> Parte de la documentación de **F5X Control**. [← Volver al README](../README.md)

## Instalación

### Archivos

**Firmware:** a una **placa nueva** se le graba una sola vez por USB con el grabador web (abajo). Después todo se actualiza por Bluetooth (OTA) desde la web de control.

**Web de control:** el archivo `WEB Control/index.html`. Lo más simple es abrirla desde [drsistemas01.github.io/F5LControl](https://drsistemas01.github.io/F5LControl/) con Chrome o Edge (PC o Android; en iPhone, con Bluefy): se actualiza sola y se puede **instalar como app** (botón 📲 Instalar app). También está la [descarga directa](https://github.com/drsistemas01/F5LControl/raw/main/WEB%20Control/index.html), pero esa copia no se actualiza sola ni se instala como app.

### Primera grabación por USB (placas nuevas o con firmware anterior a la 3.1.0)

Con el **[grabador web](https://drsistemas01.github.io/F5LControl/FW/flashTool/)**, desde **Chrome o Edge en una PC** (no anda en celulares, iPhone, Firefox ni Safari). No hay que instalar nada.

1. Conectá la placa **solo por USB**: sin batería de motor y **sin hélice**.
2. Abrí el grabador y tocá **1 · Conectar placa**. Chrome abre una lista: elegí el puerto de la placa y tocá **Conectar**.
3. Marcá **Entiendo que se borra todo** y tocá **2 · Borrar y grabar**. Esperá a que diga **Listo** sin desconectar.
4. Desenchufá y volvé a enchufar el USB. La placa arranca en **E4 · SIN MOD**: cargá el mod de tu categoría desde la web de control por Bluetooth.

> **Grabar borra toda la placa:** vuelos, configuración y mod.
>
> Si no aparece la placa o no conecta: desenchufá el USB, mantené apretado **BOOT**, enchufá el USB, soltá BOOT y volvé a tocar **Conectar placa**.

### Qué permite la web

- conectar por Bluetooth BLE
- elegir la categoría y **cargar el mod** en la placa (con un resumen automático de sus reglas)
- ver en el encabezado **qué mod tiene cargado** la placa, con su versión y huella, y la versión del firmware
- listar vuelos guardados
- descargar vuelos
- exportar vuelos `.vlo`
- exportar CSV
- ver gráfica de altura
- ver PWM de entrada y salida
- identificar el corte de motor con su **altura y tiempo reales**
- ver en el vuelo y en el gráfico la **altura de corte**, la **máxima** y la **ALT FAI** (la máxima hasta 10 s después del corte), si las midió la placa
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

<a id="pasar-a-la-version-4"></a>

## Pasar una placa a la versión 4

Desde la versión 4 el firmware **no trae reglas fijas**: la categoría se carga con un archivo mod firmado (ver [Categorías y mods](user_mods.md)). Sirve para placas **con y sin pantalla**; las que no tienen pantalla necesitan la **4.1.0 o superior**.

**Con firmware 3.1.0 o superior: por Bluetooth**

1. Abrí la [web de control](https://drsistemas01.github.io/F5LControl/) y conectate a la placa. Hace falta internet.
2. La web ofrece pasarla a la versión 4. Tocá el botón para actualizar y confirmá.
3. Esperá a que termine, sin desconectar ni cerrar la web. La placa se reinicia sola.

**Con firmware anterior a 3.1.0: por cable**, con el [grabador web](https://drsistemas01.github.io/F5LControl/FW/flashTool/). Borra toda la placa: [mirá qué guardar antes](#firmware-anterior-a-3-1).

**Después de actualizar, la placa queda sin categoría** y no vuela hasta que le cargues un mod (error **E4 · SIN MOD**). [Cómo cargarlo](user_mods.md#cargar-la-categoría-mod).

**Qué se conserva al actualizar por Bluetooth:** los vuelos guardados, el piloto, el modelo, los pines y el resto de la configuración. Solo cambia el rearranque, que ahora lo decide el mod.

---

## Actualización por Bluetooth (OTA)

<p align="center">
  <img src="../IMAGENES/LOGO_OTA_BT.png" alt="OTA por Bluetooth" width="130">
</p>

> ✅ Disponible en el firmware desde la versión 3.1.0.

**OTA** (del inglés *Over-The-Air*, "por el aire") significa que el equipo puede **actualizar su firmware por Bluetooth, sin cables ni programas**. Se hace desde la misma **Web Control**, en el celular o la PC.

### Cómo se actualiza

Con el botón **"Buscar actualizaciones"** (o desde el cartel que aparece cuando hay una versión nueva), la web **descarga del repositorio e instala la última versión publicada**, con barra de progreso. Hace falta internet.

> Desde la web **4.0.13** ya **no se puede cargar el firmware desde un archivo `.bin`** (reglamento F5L): solo se instalan las versiones publicadas.

Durante la actualización la pantalla del equipo muestra **UPDATE** con el porcentaje. Si algo se corta o falla, **no pasa nada**: el equipo sigue con la versión anterior (la nueva recién queda activa cuando se verificó completa).

### Avisos y actualizaciones obligatorias

- **Aviso:** aparece un cartel, pero se puede usar todo normalmente.
- **Obligatoria** (por seguridad o reglamento): hay que actualizar antes de seguir. Si es del firmware, la web queda bloqueada hasta actualizarlo. Los vuelos guardados se conservan.
- Desde el firmware **4.0.12**, la placa solo trabaja con una web igual o más nueva que la que necesita. Si la tuya es vieja, te pide abrir la nueva.
- Sin internet, las versiones no bloquean nada.

### Seguridad

- El equipo **no está "escuchando" actualizaciones** todo el tiempo: la OTA se inicia **solo cuando vos se lo pedís** desde la web.
- La imagen se valida (tamaño + verificación de integridad) **antes** de activarse.

<a id="firmware-anterior-a-3-1"></a>

### ⚠️ Placas con firmware anterior a la 3.1.0

Esas versiones **no se pueden actualizar por Bluetooth**, porque la memoria de la placa estaba organizada de otra forma. Hay que grabarlas **una sola vez por USB** con el **[grabador web](https://drsistemas01.github.io/F5LControl/FW/flashTool/)**, siguiendo los pasos de [Primera grabación por USB](#primera-grabación-por-usb-placas-nuevas-o-con-firmware-anterior-a-la-310). El grabador instala directamente la versión actual, con todos los archivos que hacen falta.

> **Se borra toda la placa**, incluidos los vuelos y la configuración (pines, piloto y modelo).
>
> La web actual **no puede bajar los vuelos** de una placa con firmware anterior a la 4. Si los querés guardar y tenés una copia de la web 3.x, bajalos con esa copia antes de grabar. Si no la tenés, escribinos a **soporte.f5lcontrol@gmail.com** antes de grabar.

Después de esa grabación, todas las actualizaciones son por Bluetooth.
