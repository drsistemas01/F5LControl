# Hardware

> Parte de la documentación de **F5X Control**. [← Volver al README](../README.md)

## Hardware

### Placa usada

Placa recomendada:

**ESP32-C3 Super Mini con pantalla OLED integrada** (placa tipo "ABRobot ESP32-C3", OLED 0.42")

> ℹ️ Desde el firmware **4.1.0** la pantalla es **opcional**: sin pantalla la placa vuela igual y el estado se ve con el LED (ver [LED de la placa](user_leds.md)) y en la web. **Para competición se recomienda la placa con pantalla**: muestra el mod y su huella al encender, el armado y el resultado al aterrizar.

Características usadas:

- ESP32-C3
- 4 MB Flash
- USB nativo
- Bluetooth BLE
- GPIO con lógica de 3.3 V

![Despiece](../IMAGENES/despiece.png)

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

Sensores soportados: BMP280, BME280, BMP580. El firmware detecta automáticamente cuál está conectado al iniciar.

> ⚠️ El BMP180 funciona solo hasta el firmware 4.1.0: desde la 4.2.1 la placa queda en E1 y no vuela.

| Barómetro | ESP32-C3 |
|---|---|
| VCC | 3V3 (nunca a 5 V) |
| GND | GND |
| SDA | GPIO 5 |
| SCL | GPIO 6 |

### Entrada PWM invertida (solo con optoacoplador)

Opción para equipos con un **optoacoplador** entre el receptor y la placa, que invierte la señal. Viene **desactivada**: si el receptor va directo a la placa, **no hay que habilitarla**.

Está en la web, en **Avanzadas (Solo para expertos)**, dentro del recuadro **🔌 Hardware especial** (tocá la flecha ▸ para abrirlo). La web pide confirmación y reinicia la placa. Con la opción habilitada, la pantalla de arranque muestra la **segunda letra cabeza abajo** (por ejemplo, el 5 de F5L).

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
