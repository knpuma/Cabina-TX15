# Cabina · CerdosVoladores

[Web y guía de instalación](https://knpuma.github.io/Cabina-TX15/) · [Compatibilidad](https://knpuma.github.io/Cabina-TX15/compatibilidad.html) · [Visor interactivo TX15](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R23#radio) · [Instrumentos](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R23#instrumentos)

## [Firmware R23](https://github.com/knpuma/Cabina-TX15/releases/tag/r23)

R23 corrige el cabeceo en el horizonte de Instrumentos. Al levantar el morro se ve más cielo. Se mantienen los ajustes de Betaflight y la base compatible de EdgeTX.

Si ya tienes Cabina 0.9.8, abre **Buscar actualizaciones** antes de hacer la copia. Puedes pasar directamente de R21 a R23. La V15 también puede actualizar desde R22. [Ver los pasos para Mac y Windows](https://knpuma.github.io/Cabina-TX15/#actualizar).

## Descarga unificada · 0.9.8 beta 1

Elige tu sistema operativo. Cabina detecta por USB la familia de emisora e incluye la R21 y las carátulas. Si usabas la aplicación específica de una emisora, descarga el instalador unificado una vez.

- [Windows x64](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.8-beta.1/Cabina-Windows-x64-0.9.8.zip) · Extrae todo el ZIP y abre **Cabina.exe**.
- [Mac · macOS 14 o posterior, Intel y Apple Silicon](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.8-beta.1/Cabina-Mac-0.9.8.zip) · Descomprime y arrastra **Cabina.app** a Aplicaciones. La aplicación lleva firma local y carece de notarización de Apple.

[Huellas SHA-256](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.8-beta.1/SHA256SUMS.txt) · [Notas del instalador](https://github.com/knpuma/Cabina-TX15/releases/tag/v0.9.8-beta.1)

| Emisora | De serie / actualización | Bases EdgeTX | Variantes verificadas por software |
| --- | --- | --- | --- |
| RadioMaster TX15 / Max | R21 → R23 | 9 | 112 |
| HelloRadioSky V15 Ultra | R21 → R23 | 3 | 14 |
| RadioMaster TX16S MK3 y MK3 Max | R21 → R23 | 8 | 124 |

Ambas MK3 comparten la misma placa de destino. Sigue la [guía de tu modelo](https://knpuma.github.io/Cabina-TX15/#instalar) con el dron apagado. Guarda una copia verificada y comprueba la placa y la versión antes de instalar. Si no coinciden, guarda el diagnóstico. La instalación escribe el programa y el cargador. Una interrupción puede requerir recuperación mediante DFU.

Tras instalar R23, comprueba **Cabina R23**, la versión de EdgeTX y los créditos en **Ajustes → Versión**.

## Visor TX15

El visor y la web muestran un vuelo simulado por defecto. En la emisora se utiliza la telemetría recibida. Prueba el [horizonte en vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R23#horizonte) o abre los [widgets de vuelo](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R23#widgets).

## Dragonfly FPV · 15 nuevas combinaciones

[Elige piloto, entorno y pantalla](https://knpuma.github.io/Cabina-TX15/?v=R23#dragonfly) · [Abrir Dragonfly en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R23#dragonfly)

Toca el rótulo de Inicio en CerdosVoladores y pulsa **Dragonfly**. Selecciona un color y toca **Vega**, **Kira** o **Alba**. **Mis carátulas** recupera el catálogo anterior.

## Las 70 carátulas

En **CerdosVoladores**, toca el rótulo de Inicio o abre **Ajustes → Carátulas**. Elige un color, selecciona un piloto y pulsa **Aplicar**. Cada uno de los cinco entornos incluye una carátula principal y diez pilotos del club y tres de Dragonfly. [Prueba las animaciones en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R23#caratulas).

Los pilotos mueven las extremidades y los accesorios por separado. Prueba la bufanda de **Cumbre** en **Glaciar**. Si la radio acumula retrasos de dibujo, usa la imagen fija durante esa sesión.

## Código y licencias

El firmware deriva de [EdgeTX](https://github.com/EdgeTX/edgetx), bajo GPLv2. Los kits incluyen los árboles originales, los cambios y las instrucciones de reconstrucción.

[TX15 R23](https://github.com/knpuma/Cabina-TX15/releases/download/r23/Cabina-TX15-Fuentes-R23.zip) · [V15 R23](https://github.com/knpuma/Cabina-TX15/releases/download/r23/Cabina-V15-Fuentes-R23.zip) · [TX16S MK3 y MK3 Max R23](https://github.com/knpuma/Cabina-TX15/releases/download/r23/Cabina-TX16SMK3-Fuentes-R23.zip) · [Aplicaciones Windows y Mac](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.8-beta.1/Cabina-Apps-Fuentes-0.9.8.zip)
