# Cabina · CerdosVoladores

[Web y guía de instalación](https://knpuma.github.io/Cabina-TX15/) · [Compatibilidad](https://knpuma.github.io/Cabina-TX15/compatibilidad.html) · [Visor interactivo TX15](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R25#radio) · [Instrumentos](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R25#instrumentos)

## [Cabina 0.9.10 · R25](https://github.com/knpuma/Cabina-TX15/releases/tag/r25)

Una aplicación para las emisoras compatibles. Detecta la placa conectada y guarda una copia de los modelos y ajustes antes de instalar. R25 incluye las mismas correcciones para RadioMaster, HelloRadioSky y Jumper. RTN vuelve atrás, incluso si lo mantienes pulsado. La vista clásica se activa desde **Ajustes → Vista clásica** con confirmación. El QR busca la última posición GPS válida en Google Maps y el panel mantiene las cifras vigentes entre tramas.

Si ya tienes el actualizador, pulsa **Buscar actualizaciones de Cabina** con el USB desconectado. [Cómo actualizar](https://knpuma.github.io/Cabina-TX15/#actualizar).

## Descarga unificada · 0.9.10

- [Windows x64](https://github.com/knpuma/Cabina-TX15/releases/download/r25/Cabina-Windows-x64-0.9.10.zip) · Extrae todo el ZIP y abre **Cabina.exe**.
- [Mac · macOS 14 o posterior, Intel y Apple Silicon](https://github.com/knpuma/Cabina-TX15/releases/download/r25/Cabina-Mac-0.9.10.zip) · Descomprime y arrastra **Cabina.app** a Aplicaciones. La aplicación lleva firma local y carece de notarización de Apple.

[Huellas SHA-256](https://github.com/knpuma/Cabina-TX15/releases/download/r25/SHA256SUMS.txt) · [Notas del instalador](https://github.com/knpuma/Cabina-TX15/releases/tag/r25)

| Emisora | Incluido | Bases EdgeTX | Variantes verificadas por software |
| --- | --- | --- | --- |
| RadioMaster TX15 / Max | R25 | 9 | 112 |
| HelloRadioSky V15 Ultra | R25 | 3 | 14 |
| RadioMaster TX16S MK3 y MK3 Max | R25 | 8 | 124 |
| Jumper T15 / Pro / H7 | R25 | 9 / 9 / 3 | 71 / 52 / 8 |
| Jumper T16 | R25 | 9 | 56 |
| Jumper T18 / H7 | R25 | 9 / 3 | 54 / 6 |
| Jumper T22 | R25 | 6 | 24 |

Ambas MK3 comparten la misma placa de destino. Sigue la [guía de tu modelo](https://knpuma.github.io/Cabina-TX15/#instalar) con el dron apagado. Guarda una copia verificada y comprueba la placa y la versión antes de instalar. Si no coinciden, guarda el diagnóstico. En UF2 se escriben el programa y el cargador. En las Jumper BIN, Cabina prepara el archivo y la escritura se confirma en la radio desde **Write Firmware**. Una interrupción puede requerir recuperación mediante DFU.

Tras instalar, comprueba **Cabina R25**, la versión de EdgeTX y los créditos en **Ajustes → Versión**.

## Visor TX15

El visor y la web muestran un vuelo simulado por defecto. En la emisora se utiliza la telemetría recibida. Prueba el [horizonte en vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R25#horizonte) o abre los [widgets de vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R25#widgets).

## Dragonfly FPV · 15 nuevas combinaciones

[Elige piloto, entorno y pantalla](https://knpuma.github.io/Cabina-TX15/?v=R25#dragonfly) · [Abrir Dragonfly en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R25#dragonfly)

Toca el rótulo de Inicio en CerdosVoladores y pulsa **Dragonfly**. Selecciona un color y toca **Vega**, **Kira** o **Alba**. **Mis carátulas** recupera el catálogo anterior.

## Las 70 carátulas

En **CerdosVoladores**, toca el rótulo de Inicio o abre **Ajustes → Carátulas**. Elige un color, selecciona un piloto y pulsa **Aplicar**. Cada uno de los cinco entornos incluye una carátula principal y diez pilotos del club y tres de Dragonfly. [Prueba las animaciones en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R25#caratulas).

Los pilotos mueven las extremidades y los accesorios por separado. Prueba la bufanda de **Cumbre** en **Glaciar**. Si la radio acumula retrasos de dibujo, usa la imagen fija durante esa sesión.

## Código y licencias

El firmware deriva de [EdgeTX](https://github.com/EdgeTX/edgetx), bajo GPLv2. Los kits incluyen los árboles originales, los cambios y las instrucciones de reconstrucción.

[TX15 R25](https://github.com/knpuma/Cabina-TX15/releases/download/r25/Cabina-TX15-Fuentes-R25.zip) · [V15 R25](https://github.com/knpuma/Cabina-TX15/releases/download/r25/Cabina-V15-Fuentes-R25.zip) · [TX16S MK3 y MK3 Max R25](https://github.com/knpuma/Cabina-TX15/releases/download/r25/Cabina-TX16SMK3-Fuentes-R25.zip) · [Aplicaciones Windows y Mac](https://github.com/knpuma/Cabina-TX15/releases/download/r25/Cabina-Apps-Fuentes-0.9.10.zip)

[Jumper R25 · fuentes y compilación](https://github.com/knpuma/Cabina-TX15/releases/download/r25/Cabina-Jumper-Fuentes-R25.zip)
