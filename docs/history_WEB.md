# Historial de cambios — Web F5X Control

> Cambios de la **aplicación web**, del más reciente al más antiguo.
>
> La línea **4.x** (F5X Control, multicategoría con mods) requiere placa con pantalla. La **3.x** (F5LControl) queda disponible para las placas que la usan.
>
> **Referencias:** ✨ Mejora · 🔧 Arreglo · 🎨 Visual

| Versión | Tipo | Cambio |
|:---:|:---:|---|
| **4.0.13** | ✨ | **Aviso de actualización obligatorio.** Si hay una versión nueva de la **web** o del **firmware**, aparece un **cartel en el medio de la pantalla** con qué cambió y los botones para actualizar ahí mismo; se cierra con **"Entendido"**. Arriba queda una **franja fija que no se puede cerrar** hasta actualizar, y mientras tanto la **configuración queda bloqueada** (los vuelos se siguen viendo, bajando y borrando). Primero se actualiza la web y después el firmware. **Sin internet no se bloquea nada.** Las versiones beta no obligan. Arreglo: el aviso ahora también avisa de las versiones nuevas del **firmware 4** (antes solo avisaba de la web). **Por reglamento F5L:** el firmware se actualiza **solo desde el repositorio** (se sacó la opción de cargarlo desde un archivo `.bin`); la **señal de reposo al ESC (900 µs)**, el **procesador (80 MHz)**, la **pantalla (siempre encendida)** y la **altura de autoencendido (10,0 m)** se muestran fijos, ya no se cambian; y se sacó la **consola**. En la portada, **Conectar** queda como el botón principal: **"Importar .vlo"** y **"Cómo conectar"** pasan a ser enlaces discretos debajo, y **"Cerrar"** pasa a llamarse **"Desconectar"**, con borde rojo (se rellena al pasar el mouse). En Configuración se sacó la sección de la pantalla (sus valores ahora son fijos). Se sacó el botón **"Log de inicio"**, que repetía el estado: lo que agregaba ahora está en **"Estado del equipo"** (una línea **Memoria: OK / Falla** y, si el mínimo del stick quedó mal al encender, el receptor dice **"revisá el trim"** y el equipo figura **DESARMADO**). El estado ya no repite el **mod**, que se ve en la cápsula de arriba. *(2026-12-11)* |
| **4.0.12** | ✨ | **La web respeta la protección del último vuelo.** No ofrece borrar los vuelos protegidos, "Borrar todos" explica cuáles quedan guardados y aparecen avisos claros: "El último vuelo no se puede borrar", "No se pudo borrar el vuelo #N" y "La placa no respondió". Mientras borra, la web no deja mandar otras órdenes a la placa para que no se mezclen. Con firmware anterior a la 4.0.9 funciona como antes. *(2026-12-10)* |
| **4.0.11** | ✨ | **Borrar todos los vuelos, más claro y sin colgarse.** Antes de borrar aparece un cartel que dice **cuántos vuelos** se van a borrar; mientras tanto se ve una **barra de progreso** ("X de N") y al final un cartel con el resultado y la **memoria libre**. Si se corta el Bluetooth o la placa deja de responder, la web te avisa. Con firmware anterior a la 4.0.5 sigue borrando de a uno, pero también con barra. *(2026-12-09)* |
| **4.0.10** | 🔧 | En el cartel "Esta placa se puede pasar a la 4.0" se agregó **📂 Desde un archivo .bin…**, para actualizar con un firmware que tengas en la PC (sirve antes de que esté publicado o sin internet). Si la 4.0 todavía no está publicada, el cartel lo dice claro. |
| **4.0.9** | ✨ | **Pasar de la 3 a la 4 desde la web.** Si conectás una placa **con pantalla** que todavía tiene firmware 3.x, la web ya no te saca: te ofrece el botón **"⬆️ Actualizar el firmware a la 4.0"** y la actualiza por Bluetooth. Después de actualizar, la placa queda sin categoría (E4): se le carga el mod. Los vuelos guardados se conservan. Las placas **sin pantalla** siguen con el enlace a la web 3.1.27. |
| **4.0.8** | 🚀 | **La web 4 (F5X Control) pasa a ser la web publicada.** Solo funciona con placas con pantalla y firmware 4.0. Si conectás una placa con firmware 3.x o sin pantalla, el cartel trae un enlace para abrir la **web 3.1.27**, que queda guardada en el repositorio. |
| **4.0.7** | 🔧 | **El sombreado del motor termina justo en el corte.** Con muestreo de 1 s, el violeta del motor seguía hasta la muestra siguiente (hasta 1 s después del corte). Ahora la curva y el sombreado pasan por el **punto exacto del corte** y el planeo arranca ahí. En la imagen copiada, el recuadro de la altura de corte se rotula corto (**"F5J ALT"**) para que no se corte el texto. |
| **4.0.6** | 🎨 | **Logo definitivo de F5X Control** (sin el ícono de Bluetooth/OTA), en la portada y arriba al conectar, en modo claro y oscuro. |
| **4.0.5** | 🎨 | **Encabezado más lindo:** el mod cargado se ve en una **cápsula** de tres partes: la **categoría** en azul (ej. **F5J**), la **versión** del mod y la **huella** en letra de código. Se adapta al celular. |
| **4.0.4** | 🔧 | **F5J ALT = altura máxima** (con firmware 4.0.4): el punto "F5J ALT" del gráfico va en el **momento de la altura máxima** de la ventana (arranque → corte + 10 s); la línea "Corte + 10 s" marca el fin de esa ventana. El resumen del mod y la altura de corte dicen "máx. hasta 10 s tras el corte". |
| **4.0.3** | ✨ | **F5J: la altura de corte en el gráfico, como en la planilla de competencia.** En los mods que miden la altura unos segundos después del corte (F5J, 10 s), el gráfico muestra una **segunda marca**: línea en el instante exacto **corte + 10 s** (el tiempo sale del mod), punto sobre la curva y un recuadro **"F5J ALT 35.3 m"** con la altura exacta que midió la placa. El corte real del motor sigue marcado en rojo con su altura y su tiempo. En F5L el gráfico no cambia. También sale al **copiar el gráfico**. |
| **4.0.2** | 🎨 | **Nueva imagen: F5X Control.** Logo nuevo en la portada y arriba al conectar (en modo oscuro con letras blancas, en modo claro con letras negras) e ícono nuevo de la pestaña y del acceso directo (logo circular). Los textos pasan de F5LControl a **F5X Control**; el archivo que se baja al guardar la web se llama `F5XControl_v….html`. La ayuda "Cómo conectar" indica elegir **ESP32-FLIGHT** (o el nombre que le hayas puesto). Los enlaces al repositorio no cambian. |
| **4.0.1** | 🔧 | **Corte exacto en el gráfico** (con firmware 4.0.1): la línea y el punto rojo del corte se dibujan en la **altura y el momento reales del corte**, y la etiqueta dice la altura (por ejemplo *"Corte por altura · 90.3 m"*). El tiempo del corte va con un decimal y el **tiempo de motor** sale exacto (por ejemplo 21.4 s). Los vuelos viejos se ven como antes. |
| **4.0.0** | ✨ | **Web para F5X Control (firmware 4.0).** En Configuración, el recuadro **🏷️ Categoría (mod)**: lista de mods que se baja de la carpeta `MODS` del repositorio (con copia guardada para usar sin internet, o "Mods desde archivos…" de la PC), **resumen automático** de las reglas del mod elegido (en castellano o inglés) y botón **"Cargar este mod en la placa"** con confirmación; al terminar, un cartel con **Aceptar** dice si se cargó o por qué la placa no lo aceptó. En el **encabezado** se ve el **mod cargado** en grande con su versión y huella debajo (por ejemplo *F5L TRAINING* · *v1 · huella 0437*). Si la placa no tiene mod, aparece un cartel (E4). En cada **vuelo** se ve con qué mod se voló y la **altura de corte**; **Copiar gráfico** suma la línea del mod y un recuadro con la altura de corte. Se quitó la casilla de rearranque (lo define el mod). **La web 4.0 solo funciona con firmware 4.0 y placa con pantalla:** con firmware 3.x o sin pantalla se bloquea y avisa usar la web 3.1.27. |
| **3.1.27** | 🎨 | En el **encabezado**, al conectar la placa, aparece **centrada** una etiqueta grande que dice si es **LIBRE** *(con rearranque)*, en azul, u **OFICIAL** *(sin rearranque)*, en naranja. El logo, "Conectado" y el piloto quedan como estaban. En el celular, si no entra al lado, se muestra en su propia línea, centrada. Sin placa conectada no aparece. |
| **3.1.26** | ✨ | En Configuración, debajo del **Nombre Bluetooth**, se muestra **cómo se verá el nombre completo** (ej. *"Se verá como: ALADINO LIBRE"*), con la palabra **LIBRE / OFICIAL** que agrega la placa según el rearranque (requiere firmware 3.1.17+). El campo admite hasta **20 caracteres**. Textos de ayuda de conexión actualizados al nombre nuevo (**F5LControl LIBRE / OFICIAL**). |
| **3.1.25** | ✨ | Al tocar **"Copiar gráfico"**, la imagen ahora trae **arriba los datos del vuelo**: una línea con **número de vuelo, piloto y modelo** (si están cargados) y tres recuadros con la **altura máxima**, el **tiempo de vuelo estimado** y el **tiempo de motor** (si el vuelo tuvo motor). Así, cuando la pegás en WhatsApp o un mail, se entiende sola, sin tener que explicar de qué vuelo es. Sale en el idioma de la web y siempre sobre fondo blanco, esté el modo claro u oscuro. |
| **3.1.24** | ✨ | La web ahora tiene **modo claro y modo oscuro**. Por defecto sigue al del celular o la computadora (**automático**) y, con el botón de arriba a la derecha (siempre visible), podés elegir **claro**, **oscuro** o volver a automático. Se acuerda de tu elección. El modo claro es más cómodo para leer con sol en el campo. El logo cambia solo según el modo. |
| **3.1.23** | 🎨 | La web ahora tiene el **logo de F5LControl**: al abrirla se ve **grande, como portada**, y al conectar queda un **logo chico** arriba. Está **dentro del mismo archivo** (`index.html`), así que viaja con él aunque lo pases solo, y el ícono de la pestaña también. Además se arregló que las **banderas de idioma** seguían apareciendo después de conectar: ahora se ven solo en la pantalla de inicio. |
| **3.1.22** | 🎨 | El botón **"Copiar"** del gráfico ahora dice **"Copiar gráfico"** y tiene el ícono de un gráfico, para que se entienda a simple vista qué copia. Además, al pasar el mouse por arriba aparece una **explicación**: *"Copia el gráfico como imagen. Después lo pegás en WhatsApp, un mail o un documento."* (en el celular no hay mouse, así que se ve solo el nombre del botón). |
| **3.1.21** | 🎨 | En el recuadro de **Estado del equipo** (arriba, al conectar) ahora se ve a simple vista si la placa tiene el rearranque habilitado: **"Placa con rearranque"** (punto verde) o **"Placa SIN rearranque"** (punto naranja). El bloque **"Hardware especial"** (en Avanzadas) sigue **cerrado**, pero ahora está en un **recuadro con una flecha ▸** y el texto **"(tocá para desplegar)"**, para que se note que hay opciones adentro. Las opciones **"Permitir rearranque"** y **"Entrada PWM invertida"** ahora muestran el **cartel de confirmación siempre**, tanto al **habilitar** como al **deshabilitar** (antes solo en un sentido), con el texto que corresponde a cada caso; al confirmar, la placa **se reinicia** para aplicar el cambio, y con **Cancelar** no cambia nada. Además se corrigió el dato **"Rearranque: Sí/No"** de la sección de límites, que quedaba siempre en "–". |
| **3.1.20** | 🔧 | Al **conectar**, a veces quedaban **vacíos** el *Estado del equipo* (barómetro/PWM en gris con "–") y la **Configuración** (piloto, modelo, etc.): el pedido de configuración se **perdía** porque se mandaba casi junto con otros y el equipo atiende **un pedido a la vez**. Ahora la web pide las cosas **en orden** (lista de vuelos → configuración → memoria), **espera cada respuesta** y, si la configuración no llega, la **vuelve a pedir** (hasta 3 veces). Además, si un dato no llega se muestra en **gris** en vez de marcarlo como "No encontrado" en rojo. |
| **3.1.19** | ✨ | En **Avanzadas (Solo para expertos)** hay una casilla **"Permitir rearranque del motor"**, tildada por defecto. Al destildarla muestra una **advertencia** (el motor queda bloqueado tras el corte hasta reiniciar el equipo) con **Deshabilitar / Cancelar**, y al confirmar **reinicia el equipo**; al volver a tildarla también reinicia. Requiere firmware **3.1.13+**. Esta casilla y la de "Entrada PWM invertida" **dependen de la versión del firmware**: si el equipo tiene un firmware más viejo, se ven **apagadas** con el aviso **"Requiere firmware X o superior"**. |
| **3.1.18** | ✨ | En **Avanzadas (Solo para expertos)** hay un bloque cerrado **"Hardware especial"** con la opción **"Entrada PWM invertida (optoacoplador)"**. Al habilitarla muestra una **advertencia** (para equipos con el hardware especial) con **Habilitar / Cancelar**, y al confirmar **reinicia el equipo** para aplicarla; al deshabilitarla también reinicia. Requiere firmware **3.1.12+**. |
| **3.1.17** | 🎨 | Se **quitó el zoom** (la trepada por inercia) del gráfico por ser un **dato poco relevante**: ya no se dibuja el punto, la línea ni la etiqueta "Zoom". El zoom con rueda, pellizco y arrastre para moverse por el gráfico **sigue igual**. |
| **3.1.16** | 🎨 | Varias mejoras del gráfico. (1) Casilla **"Etiquetas"** para **mostrar/ocultar** los textos (Inicio, Corte, Zoom, Máx) y que no tapen la curva; las **líneas de marca** y el **veredicto** quedan siempre. Viene **tildada**. (2) **Altura máxima**: **línea punteada vertical** (fucsia) en el instante del pico + punto + **"Máx XX m"**, solo si **supera la altura de corte** (hubo trepada por inercia). (3) El **sombreado del tramo de motor** ahora es **violeta clarito** (línea + relleno) y llega **justo hasta la línea de corte**; el planeo queda beige y el rearranque rojo. (4) **Tiempo de corte** marcado **abajo**, sobre el eje de tiempo, alineado con la línea de corte. (5) En el eje de tiempo, **cada minuto en negrita** y un poco más grande (60 s → 1, 120 s → 2, …), además de los segundos. (6) **Bandera de llegada** (a cuadros) en el **6:30** (meta F5L), pero **solo si el vuelo es válido y llegó/pasó los 6:30**. |
| **3.1.15** | ✨ | Dos mejoras del gráfico: (1) botón **"Copiar"** que copia la **imagen del gráfico tal cual** al portapapeles (PNG, fondo blanco, alta resolución) para pegarla en un mensaje/documento (si el navegador no deja copiar, la descarga). (2) El **sombreado** se pinta **rojo** en los tramos de **rearranque** (motor encendido tras el primer tramo), para ver de un vistazo la parte que hace nulo el vuelo; el resto queda igual. |
| **3.1.14** | 🔧 | **Detección de aterrizaje más robusta:** ahora calcula el aterrizaje aunque el **barómetro tenga ruido cerca del piso** o el modelo se **levante/mueva justo después de tocar**. Antes esos vuelos quedaban en **"baja confianza"** sin tiempo de vuelo. Usa un "piso robusto" (percentil) que ignora un pozo/deriva transitorios y tolera más variación cerca del suelo. Sigue **conservadora**: un vuelo cortado arriba (sin descenso a piso) no inventa aterrizaje. |
| **3.1.13** | ✨ | En **Avanzadas (Solo para expertos)** se agregó un deslizador para ajustar el **PWM mínimo del ESC** (900 a 1000 µs). Es lo que se manda al ESC en reposo/failsafe; si tu ESC no arma con el mínimo en 1000, bajalo a 900. Requiere firmware **3.1.7+**. Probar **SIN hélice**. |
| **3.1.12** | ✨ | En la sección **Pantalla** se puede **habilitar/deshabilitar el "reset con el botón"** y ajustar el **tiempo de mantener** (1 a 5 s). Requiere firmware 3.1.6+. |
| **3.1.11** | 🔧 | **Detección de aterrizaje** más robusta: ahora también detecta el aterrizaje cuando la grabación **se corta justo al tocar** (el avión bajó y el registro termina abajo, sin unos segundos quieto en el piso). Antes esos vuelos quedaban sin aterrizaje y sin tiempo de vuelo. |
| **3.1.10** | ✨ | En "Buscar actualizaciones", cada bloque (Web y firmware) muestra su descripción y **el botón de actualizar aparece solo si hay una versión nueva**. Al **cerrar** el cartel del OTA, el equipo **se reinicia** para arrancar con el firmware nuevo. |
| **3.1.9** | 🎨 | La actualización por Bluetooth ahora muestra un **cartel (pop-up) con la barra de progreso** para **ambas** vías (repositorio y por archivo), con el aviso de **no cerrar ni desconectar**. |
| **3.1.8** | ✨ | Botón **"Descargar app web"**: guarda el `index.html` (con la versión en el nombre) para usarlo sin internet o compartirlo. |
| **3.1.7** | 🔧 | La **barra de progreso** de la actualización por Bluetooth ahora se ve al actualizar **desde "Buscar actualizaciones"** (antes estaba dentro de la sección "Solo para expertos" y quedaba oculta). |
| **3.1.6** | ✨ | "Buscar actualizaciones" ahora reconoce las versiones **BETA**: se muestran con una etiqueta 🧪 y como **opcional**, para que decidas vos si la instalás o no (nunca se baja sola). |
| **3.1.5** | 🎨 | Distintivo **"Actualización por Bluetooth (OTA)"** en el pie de la página, indicando que el proyecto soporta actualización de firmware por Bluetooth. |
| **3.1.4** | 🔧 | "Buscar actualizaciones" y la descarga del firmware ahora se leen desde **GitHub Pages** del repo (más estable) en vez de `raw.githubusercontent`, que a veces daba un error temporal (503). Sigue siendo el mismo repo público. |
| **3.1.3** | 🔧 | El veredicto **válido / nulo** del vuelo ya no se marca como nulo por un **bache momentáneo** del acelerador: un corte se cuenta solo si se sostiene. Un rearranque real (sostenido) se sigue detectando como nulo por reglas F5L. |
| **3.1.2** | 🎨 | La actualización de firmware **por archivo** se movió a la sección "Solo para expertos". La actualización **automática desde el repositorio** sigue en "Buscar actualizaciones". |
| **3.1.1** | ✨ | Cuando hay una versión de firmware **más nueva en el repositorio**, la app la baja sola y la actualiza por Bluetooth con un botón (además del selector manual de archivo). |
| **3.1.0** | ✨ | La app ahora puede **actualizar el firmware del equipo por Bluetooth**: elegís el archivo `firmware.bin`, se envía con barra de progreso y, si algo falla o se corta, el equipo sigue con la versión actual. |
| **3.0.22** | 🎨 | El botón **"Consultar log de inicio"** ahora está dentro del recuadro de "Estado del equipo" (que se muestra al conectar), a la derecha; el resultado aparece justo debajo y se puede ocultar con una ✕. |
| **3.0.21** | 🔧 | Se quitó la **altura sobre el nivel del mar** de "Consultar barómetro": era solo una estimación (dependía de la presión del día) y podía confundir. Se mantiene la altura relativa al encendido. |
| **3.0.20** | ✨ | Nueva sección **"Consultar log de inicio"**: muestra cómo fue el último arranque del equipo (barómetro, receptor, mínimo, memoria y resultado), con marcas de OK/falla. |
| **3.0.19** | ✨ | En "Consultar barómetro" se agrega la **altura sobre el nivel del mar (aproximada)**, además de la altura relativa al encendido. |
| **3.0.18** | ✨ | La altura de autoencendido de la pantalla ahora se puede ajustar hasta 10 metros. |
| **3.0.17** | ✨ | La app ahora está en **español e inglés**: elegís el idioma con el botón 🌐 de arriba (arranca en el del dispositivo y recuerda tu elección). |
| **3.0.16** | 🎨 | Textos más claros en la sección Pantalla. |
| **3.0.15** | ✨ | El aviso de nueva versión indica el tipo de cambio y su importancia. |
| **3.0.14** | 🎨 | En el gráfico, el tiempo comienza en el despegue. |
| **3.0.13** | 🎨 | El gráfico ya no muestra alturas negativas. |
| **3.0.12** | 🔧 | Mejor detección del aterrizaje en vuelos prolongados. |
| **3.0.11** | ✨ | Detección del aterrizaje más confiable. |
| **3.0.10** | ✨ | Detección del despegue y separación de los tiempos de vuelo y de motor. |
| **3.0.9** | 🎨 | Instrucciones de conexión más claras. |
| **3.0.8** | 🔧 | Recuperación de la configuración cuando llega incompleta. |
| **3.0.7** | 🎨 | Botón "Cómo conectar" más compacto. |
| **3.0.6** | 🔧 | La ventana "Cómo conectar" se cierra correctamente. |
| **3.0.5** | ✨ | Instrucciones de conexión en una ventana independiente. |
| **3.0.4** | 🎨 | Estado del equipo más fácil de interpretar. |
| **3.0.3** | 🎨 | Panel de estado más compacto. |
| **3.0.2** | ✨ | Nuevo panel de estado del equipo. |
| **3.0.1** | ✨ | Configuración de la pantalla desde la web. |
| **3.0** | 🎨 | Indica si el equipo posee pantalla. |
| **2.9.23** | 🔧 | Corrección del aviso de actualización. |
| **2.9.22** | 🔧 | La web carga siempre la versión más reciente. |
| **2.9.21** | ✨ | El botón Ignorar recuerda la elección. |
| **2.9.20** | ✨ | El aviso de actualización se verifica al conectar. |
| **2.9.19** | ✨ | Verificación automática de la versión de la web. |
| **2.9.18** | ✨ | Aviso de actualización e información del autor. |
| **2.9.17** | 🎨 | El tiempo del gráfico comienza en el arranque del motor. |
| **2.9.16** | 🔧 | Se corrigió un reintento que afectaba la conexión. |
| **2.9.15** | 🔧 | Recuperación de la configuración incompleta. |
| **2.9.14** | 🎨 | Opciones útiles activadas de forma predeterminada. |
| **2.9.13** | 🎨 | Escala de altura protegida e indicación de vuelo válido/nulo mejor ubicada. |
| **2.9.12** | 🎨 | Tiempo de vuelo también expresado en minutos. |
| **2.9.11** | ✨ | Búsqueda manual de actualizaciones. |
| **2.9.10** | ✨ | Más pines disponibles en la configuración. |
| **2.9.9** | 🎨 | Gráfico más limpio. |
| **2.9.8** | 🔧 | El recorte del gráfico se mantiene al ampliar. |
| **2.9.7** | 🎨 | Resumen del vuelo mejor organizado. |
| **2.9.6** | ✨ | Cálculo del tiempo de planeo. |
| **2.9.5** | ✨ | Cálculo de la altura por inercia más confiable. |
| **2.9.4** | 🎨 | Gráfico de mayor altura. |
| **2.9.3** | ✨ | Cálculo de la altura ganada por inercia. |
| **2.9.2** | 🎨 | Ayudas de configuración y consola oculta. |
| **2.9.1** | 🎨 | Indicación de pérdidas de señal en el gráfico. |
| **2.9** | ✨ | Análisis del corte y validez del vuelo. |
| **2.8.3** | 🔧 | La web recupera el estado de diagnóstico. |
| **2.8.2** | 🎨 | Estado de diagnóstico siempre visible. |
| **2.8.1** | ✨ | Control del diagnóstico desde la web. |
| **2.8** | ✨ | Gráfico con altura y señales del motor. |
| **2.7.1** | ✨ | El umbral del motor se obtiene del equipo. |
| **2.7** | 🎨 | Altura del gráfico coloreada según el motor. |
| **2.6.5** | 🎨 | La sección de configuración se inicia contraída. |
| **2.6.4** | 🎨 | Botón "Borrar todos" siempre visible. |
| **2.6.3** | ✨ | Borrado completo y aviso de memoria casi llena. |
| **2.6.2** | 🔧 | Aviso cuando la memoria no está disponible. |
| **2.6.1** | ✨ | Barra de uso de la memoria. |
| **2.6** | ✨ | Archivos de vuelo con información de las señales. |
| **2.5.1** | 🎨 | Opciones avanzadas reorganizadas. |
| **2.5** | 🎨 | Escala automática de altura. |
| **2.4** | 🔧 | El monitor de señal muestra datos solo con señal válida. |
| **2.3** | ✨ | Límites del reglamento protegidos. |
| **2.2** | ✨ | Configuración de los valores de corte. |
| **2.1** | ✨ | Selección de pines desde la web. |
