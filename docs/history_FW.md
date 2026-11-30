# Historial de cambios — Firmware F5X Control

> Cambios del **firmware**, del más reciente al más antiguo.
>
> La línea **4.x** (F5X Control, multicategoría con mods) requiere placa con pantalla. La **3.x** (F5LControl) queda disponible para las placas que la usan.
>
> **Referencias:** ✨ Mejora · 🔧 Arreglo · 🎨 Visual

| Versión | Tipo | Cambio |
|:---:|:---:|---|
| **4.0.4** | 🔧 | **F5J según el reglamento: la altura de inicio es la MÁXIMA.** El reglamento F5J (5.5.11.1.3 h-i y Anexo A) pide la altura **máxima** entre el arranque del motor y 10 s después de que se detiene. Antes se tomaba la altura justo a los 10 s. Ahora, en los mods que miden "N s después del corte", el equipo toma la **máxima** de esa ventana con **cada lectura del barómetro** (cada 50 ms, no cada segundo) y guarda también **en qué momento** fue. Sin cambios en el mod ni en F5L. |
| **4.0.3** | 🎨 | **Pantalla de arranque más clara.** El texto del mod queda **solo, centrado y lo más grande que entra** (sin 2ª línea, letras de casi toda la pantalla; con 2ª línea, letras grandes y la línea chica abajo, centrado como un bloque). La **versión del firmware** pasó a la 2ª pantalla, chiquita **debajo de la huella**. Se mantienen el marco, los colores invertidos sin rearranque y la 2ª letra cabeza abajo con PWM invertido. |
| **4.0.2** | 🔧 | **Altura de corte "unos segundos después" exacta (F5J).** La cuenta de los segundos que fija el mod (por ejemplo 10 s en F5J) arranca en el **instante real del corte** y la altura se toma **justo en ese instante** (se calcula entre las dos lecturas del barómetro que lo rodean). Además, cerca de ese momento el equipo no escribe en la memoria, para que nada lo demore. El corte en sí (altura, tiempo y tiempo de motor) ya era exacto desde la 4.0.1. |
| **4.0.1** | 🔧 | **Corte exacto.** El equipo ahora guarda la **altura y el momento reales** en que cortó el motor, y también el **tiempo de motor exacto**. Antes, con muestreo de 1 s, el punto de corte del gráfico caía en la muestra siguiente: hasta 1 s más tarde y varios metros más arriba (por ejemplo, 100 m en vez de 90 m). En los mods que miden la **altura de corte "en el instante"** (F5L), ese valor también es ahora el exacto. Los vuelos grabados antes se siguen viendo igual. |
| **4.0.0** | ✨ | **Nace F5X Control: un mismo equipo para varias categorías.** El firmware ya no trae reglas fijas: las define un **archivo mod** firmado que se carga desde la web (F5L, F5L TRAINING, F5J…). La placa **verifica la firma** al cargarlo y en cada arranque, así que nadie puede cambiar las reglas. Cada mod decide: corte por **tiempo** (sí/no y cuántos segundos), corte por **altura** (sí/no y cuántos metros), **rearranque** (sí/no y la espera antes de permitirlo), cuándo se mide la **altura de corte** (en el instante del corte o unos segundos después, como F5J a los 10 s) y qué muestra la **pantalla final** (altura máxima, altura de corte o nada). **Pantalla de arranque:** muestra el **texto del mod** (hasta 3 letras grandes y una 2ª línea chica) y, en la 2ª mitad, la **huella** del mod en grande (4 letras) para confirmar qué reglas tiene la placa; con mod sin rearranque, colores invertidos; con entrada PWM invertida, la 2ª letra cabeza abajo. **Cada vuelo guarda el mod** con el que se voló (nombre, versión, huella, rearranque) y la altura de corte. **Nuevas fallas de arranque:** **E4 · SIN MOD** (placa sin mod: no vuela hasta cargarle uno) y **E5 · SIN LCD** (la versión 4.0 requiere pantalla). El rearranque ya no se configura en la web: lo trae el mod. |
| **3.1.15** | 🎨 | La pantalla de **resultado** al aterrizar se ve con los **colores invertidos** (fondo claro y letras oscuras) cuando el vuelo es **NULO**, para que se note de lejos. Si es **VÁLIDO** se ve como siempre (fondo negro). Sin cambios de funcionamiento. |
| **3.1.14** | 🎨 | Pantalla de arranque más clara: (1) el **color de la pantalla de arranque indica el rearranque**: **habilitado** = fondo negro, como siempre; **deshabilitado** = **colores invertidos** (fondo claro y letras oscuras). Ya no se tacha "CONTROL", que casi no se veía. Es **solo en la pantalla de arranque**: las demás pantallas se ven normales. (2) Las letras de **"F5L"** quedan **un poco más separadas**; con la **entrada PWM invertida**, el **5 cabeza abajo** ya no queda pegado a la F y a la L. Sin cambios de funcionamiento. |
| **3.1.13** | ✨ | Nueva opción para **deshabilitar el rearranque** del motor (viene **habilitada**: si no la tocás, funciona igual que antes). Si la deshabilitás, cuando el motor se corta por cualquier motivo (altura, tiempo, acelerador bajo, pérdida de señal o fallo del barómetro) queda **bloqueado** y **no se puede volver a encender** hasta reiniciar el equipo, desconectando la batería o con el botón de reset. El vuelo sigue grabándose y queda **válido**. Se cambia desde la web, en **Avanzadas**, y aplica al reiniciar. Con la opción deshabilitada, el logo de arranque muestra **CONTROL tachado**. |
| **3.1.12** | ✨ | Nueva opción **"Entrada PWM invertida"** para equipos con **hardware especial** (un **optoacoplador** entre el receptor y la placa). Viene **desactivada**: si no la tocás, todo funciona igual que antes. Se habilita desde la web, en **Avanzadas**, y aplica al reiniciar. Cuando está habilitada, el logo de arranque muestra el **5 cabeza abajo**, para que se note al encender. |
| **3.1.11** | 🎨 | Se **quitó el zoom** (la trepada por inercia) de la pantalla final porque era un **dato poco relevante**. Ahora el resultado muestra solo **VÁLIDO/NULO** y la **altura máxima**, fijos (ya no alterna). |
| **3.1.10** | 🎨 | Ajustes de pantalla y botón: **"ARMADO"** se muestra **solo antes de despegar** (una vez que diste motor no reaparece; la pantalla queda apagada hasta el resultado). Y el **reset con el botón** funciona en el piso **aunque la pantalla esté apagada**: se habilita con el **motor apagado** — antes de pasar la altura de aviso siempre, y después de volar solo si ya **bajó** de esa altura (resultado a la vista). Antes quedaba bloqueado tras dar motor. |
| **3.1.9** | 🎨 | Pantallas del OLED más claras: al **armar** muestra **"ARMADO"** en un recuadro (antes "LISTO"); el **reset con el botón** al terminar dice **"GRABADO"** (antes "LISTO", se confundía con la de volar); y la pantalla de **resultado** del vuelo pone el **VÁLIDO/NULO más chico** y el número de **máximo/zoom más grande** (más fácil de leer de lejos). |
| **3.1.8** | 🔧 | Arregla el **E1 aleatorio de la versión con pantalla** (al armar y en vuelo). Causa: el **OLED comparte el bus I²C con el barómetro** y el clon a veces lo **traba** (no suelta la línea), lo que hacía fallar la lectura del sensor. Ahora el firmware **destraba el bus I²C** al arrancar (antes de detectar el baró) y, si una lectura falla en vuelo, **recupera el bus y re-inicializa el sensor** en vez de quedar colgado (sin perder el cero del vuelo). Además baja el bus I²C a **100 kHz** (más tolerante con el OLED clon → se traba menos). La versión **sin pantalla** no estaba afectada. Además, la pantalla de **"listo para volar"** ahora muestra solo la palabra **"LISTO"** (antes mostraba la altura actualizándose cada segundo): más claro y con **menos dibujos al OLED** antes de despegar (ayuda a que el bus no se trabe). |
| **3.1.7** | ✨ | El **PWM mínimo del ESC** (el valor de **reposo/failsafe/arranque** que se le manda al ESC apagado) ahora es **configurable de 900 a 1000 µs** (default **900**). Algunos ESC **no arman** si el mínimo está en 1000; bajándolo a 900 sí lo toman. Se ajusta desde la web en la sección **Avanzadas (Solo para expertos)** con un deslizador. **Aplica al reiniciar.** Probar **SIN hélice**. |
| **3.1.6** | ✨ | **Reset controlado con el botón** (solo versión con pantalla): manteniendo el botón **2 s** (configurable) **con la pantalla encendida** (o sea, en el piso), el equipo **cierra y graba el vuelo**, pone el motor en mínimo y **se reinicia** — sin tener que desconectar la batería. Muestra **"RESET" + barra de progreso** mientras lo mantenés, y **"LISTO"** al cumplirse (soltás y reinicia). Habilitar/tiempo quedan listos para configurar desde la web. |
| **3.1.5** | 🔧 | **Seguridad:** al **resetear** el equipo con la batería puesta, el motor ya **no da un tirón**. Antes, tras el reset, la salida al ESC quedaba ~1 s en un estado indefinido y algunos ESC lo tomaban como acelerador; ahora esa salida se pone en **mínimo/apagado apenas arranca** el firmware. (Recomendado además un pull-down de 10k en la señal del ESC para cubrir el instante previo al firmware.) |
| **3.1.4** | 🔧 | El **corte por sensor** ahora tolera un glitch corto del barómetro: en vez de cortar a las 3 lecturas malas (~150 ms), corta solo si el sensor sigue fallando **~1,5 s seguidos**. Así un bache momentáneo (ruido del motor al arrancar) ya no corta el vuelo, pero un sensor realmente colgado igual corta. |
| **3.1.3** | 🔧 | Tres mejoras de pantalla/registro: (1) la pantalla de **resultado** ahora se maneja **por nivel** — por debajo de la altura de aviso y **sin motor** queda encendida, se apaga solo con motor y **vuelve a encender** al apagarlo (un toque de motor por debajo del umbral ya no la deja apagada). (2) **Reintento de detección del OLED** al arrancar (hasta 3 veces): un glitch del bus I²C al encender ya no deja sin pantalla todo el vuelo. (3) Se elimina la **falsa "pérdida de señal" de ~10 s** que aparecía en el registro después de cada corte (la ventana de protección ahora sigue leyendo el receptor). |
| **3.1.2** | 🔧 | Dos correcciones de seguridad/robustez: (1) tras un **rearranque**, si se perdía y volvía la señal con el acelerador al mínimo, podía darse un **breve impulso de motor**; ahora el filtro se reinicia y la salida sube suave desde el mínimo. (2) El estado de "motor encendido" ahora es **único y con antirrebote**: un bache momentáneo del acelerador ya no prende la pantalla a mitad de corrida ni provoca una escritura a memoria con el motor girando. |
| **3.1.1** | 🎨 | Durante la actualización por Bluetooth, la pantalla muestra **UPDATE** con una **barra de progreso** y el porcentaje recibido. Si la actualización se corta, la pantalla vuelve al estado de Bluetooth. |
| **3.1.0** | ✨ | El equipo ahora puede **actualizar su firmware por Bluetooth** desde la web, sin cable. La actualización se inicia solo a pedido y, si algo falla o se corta, el equipo sigue con el firmware anterior. |
| **3.0.25** | 🔧 | El firmware ocupa bastante menos espacio (alrededor de 400 KB menos): se quitó el Wi-Fi, que no se usaba (el equipo funciona solo con Bluetooth). Sin cambios de funcionamiento. |
| **3.0.24** | ✨ | El cero de altura se vuelve a ajustar solo cada vez que la lectura se aleja del cero (con el equipo quieto, también en Bluetooth), hasta que das motor. Al arrancar el motor el cero queda congelado y desde ahí se mide la altura del vuelo. |
| **3.0.23** | ✨ | Guarda un reporte del último arranque (barómetro, receptor, mínimo, memoria y resultado) que se puede consultar desde la web. En los avisos de error, la pantalla muestra además un logo de Bluetooth chico indicando que el equipo quedó accesible por Bluetooth. |
| **3.0.22** | 🎨 | En la pantalla de listo para volar, la altura en metros se actualiza sola cada segundo con la lectura actual del sensor. |
| **3.0.21** | 🔧 | Al encender, el equipo reintenta detectar el sensor de altura antes de dar el aviso de falta de barómetro, para evitar falsos avisos por un fallo momentáneo de conexión o arranque. |
| **3.0.20** | 🎨 | La pantalla de listo para volar muestra la altura en metros (número grande) junto al tilde de OK, y ya no muestra el dato del acelerador. |
| **3.0.19** | ✨ | La altura a la que la pantalla se enciende sola al aterrizar ahora llega hasta 10 metros y viene configurada en 10 metros por defecto. |
| **3.0.18** | 🔧 | Al encender, el cero de altura se calcula de forma más robusta para que el equipo parta lo más cerca posible de 0 m y no muestre desvíos de varios metros estando quieto. El equipo sigue quedando listo para vuelo en 2 segundos. |
| **3.0.17** | 🔧 | La pantalla de resultado ya no queda detenida en un dato al aterrizar (alterna siempre la altura máxima y la altura adicional). La altura de autoencendido predeterminada pasa a 3 m, y una vez activada la pantalla solo se apaga al volver a encender el motor. |
| **3.0.16** | ✨ | Se agregó compatibilidad con un nuevo sensor de altura (BME280). |
| **3.0.15** | 🎨 | La pantalla de Bluetooth muestra el nombre del equipo. |
| **3.0.14** | ✨ | Se mejoró el ingreso al modo Bluetooth y se agregaron avisos en pantalla cuando el equipo no puede iniciar el vuelo. |
| **3.0.13** | 🎨 | Al finalizar el vuelo, la pantalla muestra la altura máxima y la altura adicional ganada tras el corte del motor. |
| **3.0.12** | 🔧 | Se corrigió que la pantalla quedara congelada al reiniciar el equipo. |
| **3.0.11** | ✨ | Se optimizó el guardado de datos para cuidar la memoria del equipo. |
| **3.0.10** | 🔧 | Se corrigió la pérdida de datos en vuelos prolongados. |
| **3.0.9** | 🔧 | La altura máxima de la pantalla coincide con la de la aplicación web. |
| **3.0.8** | 🔧 | Se solucionó el inicio del equipo en placas con pantalla. |
| **3.0.7** | 🔧 | Primer arreglo del inicio con pantalla (mejorado en la 3.0.8). |
| **3.0.6** | ✨ | El vuelo se guarda al confirmarse el despegue, conservando los segundos previos. |
| **3.0.5** | ✨ | Guardado de vuelos orientado a cuidar la memoria (revisado en la 3.0.10). |
| **3.0.4** | 🔧 | Recuperación automática de la memoria dañada para poder volar. |
| **3.0.3** | ✨ | Calibración del acelerador más compatible. |
| **3.0.2** | 🎨 | La aplicación web puede ver el estado del receptor. |
| **3.0.1** | 🎨 | Nuevas pantallas de estado y de resultado del vuelo. |
| **3.0** | ✨ | Soporte inicial para pantalla. |
| **2.6.20** | 🔧 | Respuesta más segura ante la pérdida de señal del receptor. |
| **2.6.19** | 🔧 | Registro de vuelos más robusto. |
| **2.6.18** | ✨ | Respuesta más rápida del control. |
| **2.6.17** | 🔧 | Corrección de la lectura de señal en dos pines de entrada. |
| **2.6.16** | 🔧 | Inicio más confiable con el sensor de altura. |
| **2.6.15** | ✨ | Más pines disponibles para las conexiones. |
| **2.6.14** | ✨ | Compatibilidad con nuevos sensores de altura. |
| **2.6.13** | ✨ | Inicio del equipo más rápido (2 segundos). |
| **2.6.12** | ✨ | La descarga incluye el motivo del corte del motor. |
| **2.6.11** | ✨ | La configuración de diagnóstico queda guardada. |
| **2.6.10** | 🔧 | El motor ya no funciona entrecortado durante el registro. |
| **2.6.9** | 🔧 | Corrección del formateo de la memoria. |
| **2.6.8** | ✨ | Altura de referencia más estable al encender. |
| **2.6.7** | ✨ | Lecturas de altura más estables. |
| **2.6.6** | 🎨 | Indicaciones más claras con el LED durante el vuelo. |
| **2.6.5** | 🔧 | Corrección de la calibración del acelerador. |
| **2.6.4** | 🔧 | Corrección de la lectura de la señal del receptor. |
| **2.6.3** | 🔧 | Corrección de la señal de salida hacia el motor. |
| **2.5** | ✨ | Límites de la categoría fijos y monitoreo por Bluetooth. |
| **2.4** | ✨ | Registro de vuelos en la memoria. |
| **2.3** | ✨ | Lógica completa de corte del motor. |
| **2.2** | ✨ | Control de la salida hacia el motor. |
| **2.1** | ✨ | Lectura de la señal del receptor. |
| **2.0** | ✨ | Estructura inicial del firmware. |
