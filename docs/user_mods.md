# Categorías y mods

> Parte de la documentación de **F5X Control**. [← Volver al README](../README.md)

## Cargar la categoría (mod)

Una placa nueva o recién pasada a la versión 4 queda **sin mod** (virgen): no vuela y muestra **E4 · SIN MOD**. Para cargarle la categoría:

1. Entrar en modo Bluetooth y conectar con la web 4.0.
2. En **Configuración**, recuadro **🏷️ Categoría (mod)**, elegir el mod en la lista (se baja de la carpeta `MODS` del repositorio; si no hay internet, se usa la última copia guardada o se puede abrir un archivo `.mod` desde la PC).
3. Revisar el **resumen** de las reglas que aparece debajo.
4. Tocar **"Cargar este mod en la placa"** y confirmar.
5. La placa verifica la firma, lo guarda y se reinicia sola. Si el mod no es válido, la web avisa y la placa no cambia nada.

Para cambiar de categoría se repite lo mismo con otro mod. El mod queda guardado en la placa y se vuelve a verificar en cada arranque.

---

## Rearranque del motor

El rearranque lo define **el mod**; no se configura en la web.

- **Con rearranque** (F5L TRAINING y F5J TRAINING): si el motor se corta y volvés a acelerar después de la espera que fija el mod, vuelve a arrancar **sin límites** y el vuelo queda **NULO**.
- **Sin rearranque** (F5L y F5J): cuando el motor se corta por cualquier motivo (altura, tiempo, acelerador bajo, pérdida de señal o falla del barómetro) queda **bloqueado** hasta reiniciar la placa. El vuelo se sigue grabando y queda **válido**.

Con un mod sin rearranque, la pantalla de arranque se ve con los **colores invertidos** (fondo claro).

---

## La huella

Cada mod tiene una **huella** de 4 letras (por ejemplo `1C2F`). Se ve en la pantalla al encender, en la web y en cada vuelo grabado, para saber con qué reglas se voló. Los mods están **firmados digitalmente**: si alguien cambia una sola letra, la placa lo rechaza.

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
| Pantalla | Opcional desde el firmware 4.1.0 (recomendada para competir) |

Los valores de cada mod son los que muestra la web en su resumen y los que tiene el archivo firmado; ante cualquier duda, manda el resumen de la web.

El firmware fue diseñado para cumplir los requisitos funcionales solicitados por FAI/CIAM para estas categorías: limitación por altura/tiempo, registro de datos y posibilidad de verificación posterior.

> ⚠️ **F5X Control no está homologado por FAI/CIAM.** Antes de usarlo en una competencia, consultá con la organización si lo acepta y verificá la normativa vigente.

Referencia: [FAI Sporting Code - Aeromodelling / CIAM](https://www.fai.org/page/sporting-code)

**Normativas:** la carpeta `NORMATIVAS` incluye documentación de referencia de las categorías y especificaciones del sistema.
