# Historial de cambios — Firmware F5X Control

> Cambios del **firmware**, del más reciente al más antiguo.
>
> La línea **4.x** (F5X Control, multicategoría con mods) funciona con y sin pantalla (sin pantalla desde la 4.1.0). La **3.x** (F5LControl) queda disponible para las placas que la usan.
>
> **Referencias:** ✨ Mejora · 🔧 Arreglo · 🎨 Visual · 🔒 Seguridad

| Versión | Tipo | Cambio |
|:---:|:---:|---|
| **4.1.0** | ✨ | Vuelven a funcionar las **placas sin pantalla**: vuelan igual y el LED muestra el estado (armando, armado, bloqueado y errores por pulsos). ⚠️ Solo funciona con la web 4.2.0 o superior. *(2026-12-17)* |
| **4.0.13** | 🔒 | **Por reglamento:** altura calculada con la fórmula oficial (ISA), exacta en cualquier campo; antes cortaba unos metros antes en campos altos. ⚠️ Solo funciona con la web 4.0.14 o superior. *(2026-12-14)* |
| **4.0.12** | 🔒 | Por reglamento: parche importante de seguridad. ⚠️ Solo funciona con la web 4.0.14 o superior. *(2026-12-14)* |
| **4.0.11** | 🔒 | **Por reglamento y seguridad:** el variador se arma recién cuando todo está OK (pantalla "ARMANDO"). Reiniciar con el botón no lo desarma; si la placa se reinicia por una falla, el motor queda bloqueado hasta sacar la batería. *(2026-12-13)* |
| **4.0.10** | 🔧 | **Por reglamento:** quedan fijos el reposo del ESC (900 µs), el procesador (80 MHz), la pantalla siempre encendida y la altura de autoencendido (10 m). *(2026-12-11)* |
| **4.0.9** | ✨ | El último vuelo ya no se puede borrar. Aviso de memoria al 80 %; al 90 % la placa borra sola los vuelos más viejos. *(2026-12-10)* |
| **4.0.8** | 🎨 | Sin vuelos guardados, la pantalla dice "SIN VUELO" (antes se confundía con un vuelo NULO). *(2026-12-09)* |
| **4.0.7** | 🎨 | La altura en la pantalla se ve con un decimal (ej. 87.4). *(2026-12-09)* |
| **4.0.6** | 🎨 | Pantalla final más simple: solo la altura grande. Al encender, la placa muestra el resultado del último vuelo. *(2026-12-09)* |
| **4.0.5** | ✨ | Borrar todos los vuelos es mucho más rápido. *(2026-12-09)* |
| **4.0.4** | 🔧 | F5J según el reglamento: toma la altura máxima hasta 10 s después del corte. |
| **4.0.3** | 🎨 | Pantalla de arranque más clara, con el nombre del mod en grande. |
| **4.0.2** | 🔧 | F5J: la altura "10 s después del corte" se mide exacta. |
| **4.0.1** | 🔧 | La altura y el momento del corte se guardan exactos (antes podían quedar hasta 1 s tarde). |
| **4.0.0** | ✨ | **Nace F5X Control:** una placa para varias categorías (F5L, F5J…) que se eligen cargando un archivo mod firmado desde la web. Requiere placa con pantalla. |
| **3.1.15** | 🎨 | Vuelo NULO: la pantalla de resultado se ve con los colores invertidos. |
| **3.1.14** | 🎨 | Sin rearranque, la pantalla de arranque se ve con los colores invertidos. |
| **3.1.13** | ✨ | Nueva opción para deshabilitar el rearranque: tras el primer corte, el motor queda bloqueado hasta reiniciar. |
| **3.1.12** | ✨ | Nueva opción "Entrada PWM invertida" para placas con optoacoplador. |
| **3.1.11** | 🎨 | Se quitó el zoom de la pantalla final. |
| **3.1.10** | 🎨 | "ARMADO" se ve solo antes de despegar, y el reset con el botón funciona con la pantalla apagada. |
| **3.1.9** | 🎨 | Pantallas más claras: "ARMADO", "GRABADO" y el número de la altura más grande. |
| **3.1.8** | 🔧 | Arregla el error E1 que aparecía al azar en las placas con pantalla. |
| **3.1.7** | ✨ | El reposo del ESC se puede ajustar de 900 a 1000 µs (algunos ESC no arman con 1000). |
| **3.1.6** | ✨ | Reset con el botón: mantenerlo 2 s graba el vuelo y reinicia, sin sacar la batería. |
| **3.1.5** | 🔒 | El motor ya no da un tirón al resetear con la batería puesta. |
| **3.1.4** | 🔧 | Un error momentáneo del barómetro ya no corta el motor. |
| **3.1.3** | 🔧 | Mejoras de la pantalla de resultado y del registro después del corte. |
| **3.1.2** | 🔒 | Sin impulso de motor si se pierde y vuelve la señal tras un rearranque. |
| **3.1.1** | 🎨 | Barra de progreso en la pantalla al actualizar por Bluetooth. |
| **3.1.0** | ✨ | Actualización del firmware por Bluetooth, sin cable. |
| **3.0.25** | 🔧 | El firmware ocupa menos espacio (se quitó el Wi-Fi, que no se usaba). |
| **3.0.24** | ✨ | El cero de altura se ajusta solo hasta que das motor. |
| **3.0.23** | ✨ | Reporte del último arranque consultable desde la web. |
| **3.0.22** | 🎨 | En la pantalla de listo para volar, la altura en metros se actualiza sola cada segundo. |
| **3.0.21** | 🔧 | Menos falsos avisos de falta de barómetro al encender. |
| **3.0.20** | 🎨 | La pantalla de listo para volar muestra la altura en metros. |
| **3.0.19** | ✨ | La altura de autoencendido de la pantalla llega hasta 10 m (10 m por defecto). |
| **3.0.18** | 🔧 | El cero de altura al encender es más preciso. |
| **3.0.17** | 🔧 | La pantalla de resultado ya no se congela al aterrizar. |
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
