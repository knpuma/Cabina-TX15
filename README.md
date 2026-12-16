# Cabina · TX15 Max R17 y V15 Ultra R18

Interfaz de CerdosVoladores para **RadioMaster TX15 Max con ELRS interno** y **HelloRadioSky V15 Ultra**.

[Guía e instalación](https://knpuma.github.io/Cabina-TX15/) · [Emisora virtual TX15 R17](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R17#radio) · [Instrumentos](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R17#instrumentos)

## Descargas

Beta de banco pendiente de prueba física. Windows x64 y macOS ya incluyen las revisiones de Dragonfly FPV. Con el dron apagado y batería cargada, sigue la guía de tu emisora. La escritura abarca el programa y el cargador. Una interrupción puede requerir recuperación por DFU.

### RadioMaster TX15 Max

- [Windows x64 · 0.9.6 R17](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-TX15-Windows-x64-R17.zip). Extrae todo el ZIP, entra en **Cabina** y abre **Cabina TX15.exe**.
- [macOS 14 o posterior · Apple Silicon e Intel · 0.9.6 R17](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-TX15-Mac-R17.zip). Abre el ZIP y arrastra **Cabina TX15.app** a Aplicaciones. La guía incluida explica la primera apertura desde Privacidad y seguridad.
- [Huellas SHA-256](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/SHA256SUMS.txt).

Si ya usas la versión anterior de Cabina TX15, pulsa **Buscar actualizaciones** con la emisora desconectada para preparar R17.

### HelloRadioSky V15 Ultra · R18

Cabina V15 **0.9.6** incluye **R18** desde la primera apertura en Windows y Mac. Funciona sin conexión y aprovecha la pantalla completa de 480 × 272. Beta de banco pendiente de prueba física.

Descarga la aplicación V15 específica de la placa **v15**. Reconoce 17 imágenes oficiales de 2.12.5, 2.12.6 y 3.0.0-rc1. Consulta la [guía V15](https://knpuma.github.io/Cabina-TX15/v15.html).

- [Windows x64 · V15](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-V15-Windows-x64-R18.zip)
- [Mac · V15](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-V15-Mac-R18.zip)

## Dragonfly FPV · 15 nuevas combinaciones

[Elige piloto, entorno y pantalla](https://knpuma.github.io/Cabina-TX15/?v=0.9.6#dragonfly) · [Abrir Dragonfly en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R17#dragonfly)

Toca el rótulo de Inicio en CerdosVoladores y pulsa **Dragonfly**. Selecciona un color y toca **Vega**, **Kira** o **Alba**. **Mis carátulas** recupera el catálogo anterior.

## Las 70 carátulas

En **CerdosVoladores**, toca el rótulo de Inicio o abre **Ajustes → Carátulas**. Elige un color, selecciona un piloto y pulsa **Aplicar**. Cada uno de los cinco entornos incluye una carátula principal y diez pilotos del club y tres de Dragonfly. [Prueba las animaciones en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html?r=R17#caratulas).

Los pilotos mueven las extremidades y los accesorios por separado. Prueba la bufanda de **Cumbre** en **Glaciar**. Si la radio acumula retrasos de dibujo, usa la imagen fija durante esa sesión.

## Otras funciones

- Si no has escrito un nombre, Inicio muestra **CerdosVoladores** o **Dragonfly FPV** según la colección con su rótulo original. El nombre personalizado utiliza el mismo estilo Inter inclinado y el degradado del entorno.
- Se comprueban tildes, espacios, nombres largos y los cinco colores. El perfil del piloto no se modifica al dibujar.

- El color del tema y la órbita de los gimbals tienen prioridad sobre los efectos Lua mientras se muestra Cabina. Los scripts siguen ejecutándose y recuperan el control de los LED al volver a la vista clásica o abrir una herramienta nativa.
- Las listas se desplazan con la rueda física, también después de usar el dedo. RTN permite volver.
- **Ajustes → Interfaz** muestra cinco tarjetas con imagen, incluida **Instrumentos**. Se conservan las interfaces y carátulas anteriores.
- Instrumentos ofrece ocho vistas: Panel, Batería, Radar GPS, Horizonte, Búsqueda, Resumen, Navegación y Localizador QR, con seis paletas.

## Instalación y compatibilidad de TX15

Abre Cabina con la TX15 desconectada y el dron apagado. Utiliza una batería cargada, el ordenador conectado a la corriente y un cable USB de datos. Sigue el asistente ilustrado y guarda la copia verificada de modelos, ajustes y calibración antes de instalar.

Cabina conserva la base compatible identificada: **2.12.0 a 2.12.6, 2.12.0-rc1 y 3.0.0-rc1**. Reconoce además **112 compilaciones oficiales CloudBuild** con opciones predeterminadas o solo cambio de idioma. Las compilaciones con otras opciones requieren verificación. Si hace falta, **Guardar diagnóstico ZIP** reúne los archivos técnicos sin incluir modelos, ajustes ni registros de vuelo.

**3.0.0-RM-Build no es compatible.** Es una compilación de fábrica distinta de 3.0.0-rc1. Consulta la [guía de compatibilidad](https://knpuma.github.io/Cabina-TX15/compatibilidad.html) para actualizar primero a una base oficial compatible.

## Qué se ha comprobado

Los instaladores han seleccionado la base correcta para 121 imágenes de TX15 y 17 de V15 en pruebas de software. El lector de EdgeTX Buddy comprobó la estructura de esas imágenes y las doce de destino. Quedan pendientes las pruebas en emisoras físicas y en Windows nativo, la telemetría en vuelo y el uso prolongado.

## Código y licencias

El firmware deriva de [EdgeTX](https://github.com/EdgeTX/edgetx), bajo GPLv2. El kit contiene los árboles originales, los cambios y las instrucciones de reconstrucción. Las vistas de Instrumentos usan código y gráficos propios.

### TX15

- [Fuentes del firmware R17](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-TX15-Fuentes-R17.zip)
- [Fuentes de Windows 0.9.6](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-TX15-Windows-0.9.6-fuentes.zip)
- [Fuentes de macOS 0.9.6](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-TX15-Mac-0.9.6-fuentes.zip)

### V15

- [Fuentes del firmware R18](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-V15-Fuentes-R18.zip)
- [Fuentes de Windows 0.9.6](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-V15-Windows-0.9.6-fuentes.zip)
- [Fuentes de macOS 0.9.6](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.6/Cabina-V15-Mac-0.9.6-fuentes.zip)
