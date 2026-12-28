# Memoria de vuelos — cómo funciona

> Para firmware **4.4.0** o superior.

La placa guarda cada vuelo en su memoria interna. Desde la web los podés **bajar** (`.vlo` o CSV) y **borrar**. Esta página explica qué pasa cuando la memoria se va llenando.

---

## ¿Cuánto entra?

La memoria de vuelos es de unos **900 KB**. En la práctica entran **unos 200 vuelos** normales.

Un vuelo largo con muestreo rápido ocupa más. Como referencia, si toda la memoria se usara para un solo vuelo:

| Muestreo | Tiempo de grabación aproximado |
|---:|---:|
| 0.1 s | 4 h |
| 0.5 s | 21 h |
| 1 s | 42 h |
| 2 s | 85 h |
| 5 s | 212 h |

Son valores estimativos: dependen de cuántos vuelos haya guardados y de cómo se organiza la memoria por dentro.

El porcentaje de memoria usada lo ves en la web, con su barra.

---

## Qué hace la placa según lo ocupada que esté

| Memoria | Qué pasa |
|---|---|
| **Menos de 80 %** | Todo normal. |
| **80 % o más** | Aviso en la pantalla: **MEM 85%** con una barra. |
| **90 % o más** | Al encender, la placa borra sola vuelos viejos y muestra **LIMPIANDO MEMORIA**. |

### 🟢 Menos de 80 %

Al encender, la pantalla alterna como siempre:

- **ARMADO** ↔ **altura del último vuelo**
- En MODO BT: **logo BT** ↔ **altura del último vuelo**

### 🟡 80 % o más: aviso

A la rotación se suma una pantalla más, **MEM 85%** con una barra:

- **ARMADO → altura → MEM**
- En MODO BT: **logo BT → altura → MEM**

El aviso aparece **en cada encendido** a propósito, para que te acuerdes de **bajar los vuelos que quieras guardar y borrarlos desde la web**.

### 🔴 90 % o más: borrado automático

Si al **encender** la memoria está al 90 % o más, la placa:

1. Borra los vuelos **más viejos primero**.
2. Baja hasta cerca del **70 %**, así no tiene que volver a limpiar por muchos vuelos.
3. Muestra **LIMPIANDO MEMORIA** y tarda unos **3 segundos**, solo esa vez.

**Así el vuelo nuevo siempre tiene lugar para grabarse.**

La placa **no** borra:

- **Con el motor andando**: ahí nunca toca la memoria. Solo si el lugar se acaba en pleno planeo borra algún vuelo viejo, de a uno, para poder guardar el que estás haciendo.
- **Si se reinició por una falla**: ese reinicio pudo pasar en el aire, así que espera al próximo encendido normal.

---

## 🔒 El último vuelo no se puede borrar

Para que nadie pueda borrar un vuelo que no le gustó, la placa **protege siempre**:

- **El último vuelo grabado.**
- **El vuelo del resultado que muestra la pantalla** (la altura que ves al encender).
- **El resultado de la pantalla.**

Esto vale para todo:

- **Borrar un vuelo** desde la web: el último no ofrece la opción de borrar.
- **Borrar todos** desde la web: borra todos **menos** los protegidos.
- **El borrado automático** del 90 %.

Cuando hacés un vuelo nuevo, ese pasa a ser el protegido y el anterior ya se puede borrar.

---

## Preguntas frecuentes

**¿Se pierden los vuelos si no uso la placa por mucho tiempo?**
No. La memoria no necesita batería: los datos se conservan durante años.

**¿Se pierden al actualizar el firmware?**
No. Actualizar por Bluetooth o por cable de la forma normal conserva los vuelos y el resultado de la pantalla.

**¿Qué pasa si igual se llena del todo?**
Es muy difícil que pase, porque se limpia sola. Si pasara, **el limitador funciona igual**: el motor y los cortes por altura y tiempo no dependen de la memoria. Y si falla una grabación, la placa guarda los datos y vuelve a intentar cada 5 segundos. No desconectes la batería apenas aterrizás: esperá unos segundos.

**La pantalla dice SIN VUELO, pero tengo vuelos guardados.**
Pasa en placas que vienen de un firmware anterior al 4.0.6, que no guardaba el resultado para la pantalla. Se arregla solo con el primer vuelo nuevo.

**¿Qué hago si aparece MEM?**
Conectate con la web, bajá los vuelos que te interesen y borrá los demás con **Borrar todos**.
