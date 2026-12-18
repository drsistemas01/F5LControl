# Instalación y actualización

> Parte de la documentación de **F5X Control**. [← Volver al README](../README.md)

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
