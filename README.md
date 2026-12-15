# Cabina TX15 · 0.9.1 · R12

Interfaz de CerdosVoladores para **RadioMaster TX15 Max con ELRS interno**.

[Guía e instalación](https://knpuma.github.io/Cabina-TX15/) · [Emisora virtual interactiva](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html#radio) · [Instrumentos](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html#instrumentos)

## Descargas

La R12 y sus 44 recursos gráficos vienen incluidos. No se necesitan versiones anteriores, modelos de ejemplo ni archivos de otros usuarios.

- [Windows x64 · 0.9.1 R12](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.1/Cabina-TX15-Windows-x64-0.9.1-R12.zip). Extrae todo el ZIP, entra en **Cabina** y abre **Cabina TX15.exe**.
- [macOS 14 o posterior · Apple Silicon e Intel · 0.9.1 R12](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.1/Cabina-TX15-Mac-0.9.1-R12.zip). Abre el ZIP y arrastra **Cabina TX15.app** a Aplicaciones. La guía incluida explica la primera apertura desde Privacidad y seguridad.
- [Huellas SHA-256](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.1/SHA256SUMS.txt).

Si ya tienes Cabina, **Buscar actualizaciones** permite preparar R12 con la emisora desconectada. La instalación en la emisora requiere después tu confirmación en el asistente.

## Novedades R12

- El color del tema y la órbita de los gimbals tienen prioridad sobre los efectos Lua mientras se muestra Cabina. Los scripts siguen ejecutándose y recuperan el control de los LED al volver a la vista clásica o abrir una herramienta nativa.
- Las listas se desplazan con la rueda física, también después de usar el dedo. RTN permite volver.
- **Ajustes → Interfaz** muestra cinco tarjetas con imagen, incluida **Instrumentos**. Se conservan las interfaces y carátulas anteriores.
- Instrumentos ofrece ocho vistas: Panel, Batería, Radar GPS, Horizonte, Búsqueda, Resumen, Navegación y Localizador QR, con seis paletas.

## Instalación y compatibilidad

Abre Cabina con la TX15 desconectada y el dron apagado. Utiliza una batería cargada, el ordenador conectado a la corriente y un cable USB de datos. Sigue el asistente ilustrado y guarda la copia verificada de modelos, ajustes y calibración antes de instalar.

Cabina conserva la base compatible identificada: **2.12.0 a 2.12.6, 2.12.0-rc1 y 3.0.0-rc1**. Reconoce además **112 compilaciones oficiales CloudBuild** con opciones predeterminadas o solo cambio de idioma. Las compilaciones con otras opciones requieren verificación. Si hace falta, **Guardar diagnóstico ZIP** reúne los archivos técnicos sin incluir modelos, ajustes ni registros de vuelo.

**3.0.0-RM-Build no es compatible.** Es una compilación de fábrica distinta de 3.0.0-rc1. Consulta la [guía de compatibilidad](https://knpuma.github.io/Cabina-TX15/compatibilidad.html) para actualizar primero a una base oficial compatible.

## Qué se ha comprobado

R12 se ha instalado desde Mac y probado en una **TX15 Max con EdgeTX 2.12.4**: arranque con el modelo conservado, cambio de color y órbita de ambos gimbals, rueda física después del uso táctil, RTN y acceso a Instrumentos. Las nueve bases y las 112 compilaciones reconocidas se han comprobado por software.

La aplicación Windows mantiene el arranque corregido y el mismo runtime de la versión probada. Su catálogo, recursos y actualización a R12 se han comprobado automáticamente; la aplicación **0.9.1 aún no se ha ejecutado físicamente en Windows**. La telemetría real, la estabilidad prolongada y las otras bases físicas siguen pendientes. La entrega continúa en beta.

## Código y licencias

El firmware deriva de [EdgeTX](https://github.com/EdgeTX/edgetx), bajo GPLv2. El kit contiene los árboles originales, los cambios y las instrucciones de reconstrucción. Las vistas de Instrumentos usan código y gráficos propios.

- [Fuentes del firmware R12](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.1/Cabina-TX15-Fuentes-R12.zip)
- [Fuentes de Windows 0.9.1](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.1/Cabina-Windows-0.9.1-fuentes.zip)
- [Fuentes de macOS 0.9.1](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.1/Cabina-Mac-0.9.1-fuentes.zip)
