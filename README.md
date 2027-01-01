# Cabina · CerdosVoladores

[Web y guía de instalación](https://knpuma.github.io/Cabina-TX15/) · [Compatibilidad](https://knpuma.github.io/Cabina-TX15/compatibilidad.html) · [Visor interactivo TX15](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#radio) · [Instrumentos](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#instrumentos)

## [Cabina 0.9.16 · R30](https://github.com/knpuma/Cabina-TX15/releases/tag/r30.1)

La entrega R30.1 actualiza las aplicaciones de Mac y Windows. El botón **Actualizar** comprueba Cabina y el firmware de todas las emisoras en una sola operación. Se mantienen los bancos verificados de R30.

La R30 identifica por color cada sección de Betaflight. En Windows, Cabina reintenta la lectura inicial si el archivo está ocupado y muestra avisos específicos para la copia.

En **Telemetría → Betaflight** puedes leer los ajustes de la controladora y revisar los cambios antes de guardarlos. Solo en banco, sin hélices y con una copia completa previa. [Requisitos y precauciones](https://knpuma.github.io/Cabina-TX15/#ayuda-betaflight) · [Simulación](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#betaflight)

El módulo Lua independiente se basa en [EssenTune de kim2160](https://github.com/kim2160/EssenTune/tree/v1.2.0-beta.1), GPL-3.0-only. Sus fuentes, licencia y créditos se incluyen en los paquetes de fuentes de cada familia.

Una aplicación para las emisoras compatibles. Detecta la placa conectada y guarda una copia de los modelos y ajustes antes de instalar. En **Ajustes → Interfaz → Holo → Motores**, consulta las RPM que reporta cada variador y la orden que le envía Betaflight. Las flechas muestran el sentido configurado en Quad X. Para probarlo en banco, retira las hélices y mantén el dron desarmado. Si la controladora no tiene activada la telemetría de los motores, se mantiene la animación. «Sin datos» indica que no hay una lectura fiable. «Revisar» avisa de un posible fallo y requiere comprobación independiente.

[Configurar Betaflight y ExpressLRS](https://knpuma.github.io/Cabina-TX15/#ayuda-motores) · [Probar Motores en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#motores)

Si tienes una versión anterior, abre Cabina sin USB y pulsa **Buscar actualizaciones de Cabina** una última vez. Desde 0.9.16 usa **Actualizar Cabina y firmware** al inicio o **Actualizar** en la pantalla de tu emisora. Confirma el reinicio con el USB desconectado. Para grabar la emisora se mantiene la copia y la confirmación. [Cómo actualizar](https://knpuma.github.io/Cabina-TX15/#actualizar).

## Descarga unificada · 0.9.16

- [Windows x64](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/Cabina-Windows-x64-0.9.16.zip) · Extrae todo el ZIP y abre **Cabina.exe**.
- [Mac · macOS 14 o posterior, Intel y Apple Silicon](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/Cabina-Mac-0.9.16.zip) · Descomprime y arrastra **Cabina.app** a Aplicaciones. La aplicación lleva firma local y carece de notarización de Apple.

[Huellas SHA-256](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/SHA256SUMS.txt) · [Notas del instalador](https://github.com/knpuma/Cabina-TX15/releases/tag/r30.1)

| Emisora | Incluido | Bases EdgeTX | Variantes verificadas por software |
| --- | --- | --- | --- |
| RadioMaster TX15 / Max | R30 | 9 | 112 |
| HelloRadioSky V15 Ultra | R30 | 3 | 14 |
| RadioMaster TX16S MK3 y MK3 Max | R30 | 8 | 124 |
| Jumper T15 / Pro / H7 | R30 | 9 / 9 / 3 | 71 / 52 / 8 |
| Jumper T16 | R30 | 9 | 56 |
| Jumper T18 / H7 | R30 | 9 / 3 | 54 / 6 |
| Jumper T22 | R30 | 6 | 24 |

Ambas MK3 comparten la misma placa de destino. Sigue la [guía de tu modelo](https://knpuma.github.io/Cabina-TX15/#instalar) con el dron apagado. Guarda una copia verificada y comprueba la placa y la versión antes de instalar. Si no coinciden, guarda el diagnóstico. En UF2 se escriben el programa y el cargador. En las Jumper BIN, Cabina prepara el archivo y la escritura se confirma en la radio desde **Write Firmware**. Una interrupción puede requerir recuperación mediante DFU.

Tras instalar, comprueba **Cabina R30**, la versión de EdgeTX y los créditos en **Ajustes → Versión**.

## Visor TX15

El visor y la web muestran un vuelo simulado por defecto. En la emisora se utiliza la telemetría recibida. Prueba el [horizonte en vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#horizonte) o abre los [widgets de vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#widgets).

## Dragonfly FPV · 15 nuevas combinaciones

[Elige piloto, entorno y pantalla](https://knpuma.github.io/Cabina-TX15/?v=R30#dragonfly) · [Abrir Dragonfly en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#dragonfly)

Toca el rótulo de Inicio en CerdosVoladores y pulsa **Dragonfly**. Selecciona un color y toca **Vega**, **Kira** o **Alba**. **Mis carátulas** recupera el catálogo anterior.

## Las 71 carátulas

[Ver a Rasta en movimiento](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#rasta) · En la colección rosa, pasa a la segunda página y pulsa **Rasta → Aplicar**.

En **CerdosVoladores**, toca el rótulo de Inicio o abre **Ajustes → Carátulas**. Elige un color, selecciona un piloto y pulsa **Aplicar**. Cada uno de los cinco entornos incluye una carátula principal y diez pilotos del club y tres de Dragonfly. [Prueba las animaciones en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R30#caratulas).

Los pilotos mueven las extremidades y los accesorios por separado. Prueba la bufanda de **Cumbre** en **Glaciar**. Si la radio acumula retrasos de dibujo, usa la imagen fija durante esa sesión.

## Código y licencias

El firmware deriva de [EdgeTX](https://github.com/EdgeTX/edgetx), bajo GPLv2. Los kits incluyen los árboles originales, los cambios y las instrucciones de reconstrucción.

[TX15 R30](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/Cabina-TX15-Fuentes-R30.zip) · [V15 R30](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/Cabina-V15-Fuentes-R30.zip) · [TX16S MK3 y MK3 Max R30](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/Cabina-TX16SMK3-Fuentes-R30.zip) · [Aplicaciones Windows y Mac](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/Cabina-Apps-Fuentes-0.9.16.zip)

[Jumper R30 · fuentes y compilación](https://github.com/knpuma/Cabina-TX15/releases/download/r30.1/Cabina-Jumper-Fuentes-R30.zip)
