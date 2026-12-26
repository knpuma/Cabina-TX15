# Cabina · CerdosVoladores

[Web y guía de instalación](https://knpuma.github.io/Cabina-TX15/) · [Compatibilidad](https://knpuma.github.io/Cabina-TX15/compatibilidad.html) · [Visor interactivo TX15](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R26#radio) · [Instrumentos](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R26#instrumentos)

## [Cabina 0.9.11 · R26](https://github.com/knpuma/Cabina-TX15/releases/tag/r26)

Una aplicación para las emisoras compatibles. Detecta la placa conectada y guarda una copia de los modelos y ajustes antes de instalar. En R26 llega **Rasta** a todas las emisoras compatibles y Windows estrena el diseño de Mac.

Si ya tienes el actualizador, pulsa **Buscar actualizaciones de Cabina** con el USB desconectado. [Cómo actualizar](https://knpuma.github.io/Cabina-TX15/#actualizar).

## Descarga unificada · 0.9.11

- [Windows x64](https://github.com/knpuma/Cabina-TX15/releases/download/r26/Cabina-Windows-x64-0.9.11.zip) · Extrae todo el ZIP y abre **Cabina.exe**.
- [Mac · macOS 14 o posterior, Intel y Apple Silicon](https://github.com/knpuma/Cabina-TX15/releases/download/r26/Cabina-Mac-0.9.11.zip) · Descomprime y arrastra **Cabina.app** a Aplicaciones. La aplicación lleva firma local y carece de notarización de Apple.

[Huellas SHA-256](https://github.com/knpuma/Cabina-TX15/releases/download/r26/SHA256SUMS.txt) · [Notas del instalador](https://github.com/knpuma/Cabina-TX15/releases/tag/r26)

| Emisora | Incluido | Bases EdgeTX | Variantes verificadas por software |
| --- | --- | --- | --- |
| RadioMaster TX15 / Max | R26 | 9 | 112 |
| HelloRadioSky V15 Ultra | R26 | 3 | 14 |
| RadioMaster TX16S MK3 y MK3 Max | R26 | 8 | 124 |
| Jumper T15 / Pro / H7 | R26 | 9 / 9 / 3 | 71 / 52 / 8 |
| Jumper T16 | R26 | 9 | 56 |
| Jumper T18 / H7 | R26 | 9 / 3 | 54 / 6 |
| Jumper T22 | R26 | 6 | 24 |

Ambas MK3 comparten la misma placa de destino. Sigue la [guía de tu modelo](https://knpuma.github.io/Cabina-TX15/#instalar) con el dron apagado. Guarda una copia verificada y comprueba la placa y la versión antes de instalar. Si no coinciden, guarda el diagnóstico. En UF2 se escriben el programa y el cargador. En las Jumper BIN, Cabina prepara el archivo y la escritura se confirma en la radio desde **Write Firmware**. Una interrupción puede requerir recuperación mediante DFU.

Tras instalar, comprueba **Cabina R26**, la versión de EdgeTX y los créditos en **Ajustes → Versión**.

## Visor TX15

El visor y la web muestran un vuelo simulado por defecto. En la emisora se utiliza la telemetría recibida. Prueba el [horizonte en vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R26#horizonte) o abre los [widgets de vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R26#widgets).

## Dragonfly FPV · 15 nuevas combinaciones

[Elige piloto, entorno y pantalla](https://knpuma.github.io/Cabina-TX15/?v=R26#dragonfly) · [Abrir Dragonfly en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R26#dragonfly)

Toca el rótulo de Inicio en CerdosVoladores y pulsa **Dragonfly**. Selecciona un color y toca **Vega**, **Kira** o **Alba**. **Mis carátulas** recupera el catálogo anterior.

## Las 71 carátulas

[Ver a Rasta en movimiento](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R26#rasta) · En la colección rosa, pasa a la segunda página y pulsa **Rasta → Aplicar**.

En **CerdosVoladores**, toca el rótulo de Inicio o abre **Ajustes → Carátulas**. Elige un color, selecciona un piloto y pulsa **Aplicar**. Cada uno de los cinco entornos incluye una carátula principal y diez pilotos del club y tres de Dragonfly. [Prueba las animaciones en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R26#caratulas).

Los pilotos mueven las extremidades y los accesorios por separado. Prueba la bufanda de **Cumbre** en **Glaciar**. Si la radio acumula retrasos de dibujo, usa la imagen fija durante esa sesión.

## Código y licencias

El firmware deriva de [EdgeTX](https://github.com/EdgeTX/edgetx), bajo GPLv2. Los kits incluyen los árboles originales, los cambios y las instrucciones de reconstrucción.

[TX15 R26](https://github.com/knpuma/Cabina-TX15/releases/download/r26/Cabina-TX15-Fuentes-R26.zip) · [V15 R26](https://github.com/knpuma/Cabina-TX15/releases/download/r26/Cabina-V15-Fuentes-R26.zip) · [TX16S MK3 y MK3 Max R26](https://github.com/knpuma/Cabina-TX15/releases/download/r26/Cabina-TX16SMK3-Fuentes-R26.zip) · [Aplicaciones Windows y Mac](https://github.com/knpuma/Cabina-TX15/releases/download/r26/Cabina-Apps-Fuentes-0.9.11.zip)

[Jumper R26 · fuentes y compilación](https://github.com/knpuma/Cabina-TX15/releases/download/r26/Cabina-Jumper-Fuentes-R26.zip)
