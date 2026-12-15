# Cabina TX15 · 0.9.3 · R14

Interfaz de CerdosVoladores para **RadioMaster TX15 Max con ELRS interno**.

[Guía e instalación](https://knpuma.github.io/Cabina-TX15/) · [Emisora virtual interactiva](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html#radio) · [Instrumentos](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html#instrumentos)

## Descargas

La R14 beta incluye los 44 recursos gráficos con las 55 carátulas animadas. No se necesitan versiones anteriores, modelos de ejemplo ni archivos de otros usuarios.

- [Windows x64 · 0.9.3 R14](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.3/Cabina-TX15-Windows-x64-0.9.3-R14.zip). Extrae todo el ZIP, entra en **Cabina** y abre **Cabina TX15.exe**.
- [macOS 14 o posterior · Apple Silicon e Intel · 0.9.3 R14](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.3/Cabina-TX15-Mac-0.9.3-R14.zip). Abre el ZIP y arrastra **Cabina TX15.app** a Aplicaciones. La guía incluida explica la primera apertura desde Privacidad y seguridad.
- [Huellas SHA-256](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.3/SHA256SUMS.txt).

Si ya tienes Cabina, **Buscar actualizaciones** permite preparar R14 con la emisora desconectada. La instalación en la emisora requiere después tu confirmación en el asistente.

## Las 55 carátulas de R14

En **CerdosVoladores**, toca el rótulo de Inicio o abre **Ajustes → Carátulas**. Elige un color, selecciona un piloto y pulsa **Aplicar**. Cada uno de los cinco entornos incluye una carátula principal y diez pilotos. [Prueba las animaciones en el visor](https://knpuma.github.io/Cabina-TX15/Cabina-TX15.html#caratulas).

Los pilotos mueven las extremidades y los accesorios por separado. Prueba la bufanda de **Cumbre** en **Glaciar**. Si la radio acumula retrasos de dibujo, usa la imagen fija durante esa sesión.

## Otras funciones

- Si no has escrito un nombre, Inicio muestra **CerdosVoladores** con su rótulo original. El nombre personalizado utiliza el mismo estilo Inter inclinado y el degradado del entorno.
- Se comprueban tildes, espacios, nombres largos y los cinco colores. El perfil del piloto no se modifica al dibujar.

- El color del tema y la órbita de los gimbals tienen prioridad sobre los efectos Lua mientras se muestra Cabina. Los scripts siguen ejecutándose y recuperan el control de los LED al volver a la vista clásica o abrir una herramienta nativa.
- Las listas se desplazan con la rueda física, también después de usar el dedo. RTN permite volver.
- **Ajustes → Interfaz** muestra cinco tarjetas con imagen, incluida **Instrumentos**. Se conservan las interfaces y carátulas anteriores.
- Instrumentos ofrece ocho vistas: Panel, Batería, Radar GPS, Horizonte, Búsqueda, Resumen, Navegación y Localizador QR, con seis paletas.

## Instalación y compatibilidad

Abre Cabina con la TX15 desconectada y el dron apagado. Utiliza una batería cargada, el ordenador conectado a la corriente y un cable USB de datos. Sigue el asistente ilustrado y guarda la copia verificada de modelos, ajustes y calibración antes de instalar.

Cabina conserva la base compatible identificada: **2.12.0 a 2.12.6, 2.12.0-rc1 y 3.0.0-rc1**. Reconoce además **112 compilaciones oficiales CloudBuild** con opciones predeterminadas o solo cambio de idioma. Las compilaciones con otras opciones requieren verificación. Si hace falta, **Guardar diagnóstico ZIP** reúne los archivos técnicos sin incluir modelos, ajustes ni registros de vuelo.

**3.0.0-RM-Build no es compatible.** Es una compilación de fábrica distinta de 3.0.0-rc1. Consulta la [guía de compatibilidad](https://knpuma.github.io/Cabina-TX15/compatibilidad.html) para actualizar primero a una base oficial compatible.

## Qué se ha comprobado

La instalación desde Mac en una **TX15 Max con EdgeTX 2.12.4** conservó el modelo. El piloto rosa siguió animado al volver de Ajustes y Cumbre azul mantuvo su animación al reiniciar. La emisora confirmó la escritura en verde, aunque el Mac perdió la conexión antes de confirmar la expulsión. Mantén el cable conectado hasta que el asistente indique **Terminado**.

Se han probado por software las 55 animaciones, las nueve bases, el reconocimiento de 112 compilaciones y la actualización desde entregas anteriores. La R14 sigue en beta para pruebas de banco. Falta ejecutar la aplicación 0.9.3 en un PC Windows y comprobar en hardware las demás carátulas y bases, la telemetría y la estabilidad prolongada.

## Código y licencias

El firmware deriva de [EdgeTX](https://github.com/EdgeTX/edgetx), bajo GPLv2. El kit contiene los árboles originales, los cambios y las instrucciones de reconstrucción. Las vistas de Instrumentos usan código y gráficos propios.

- [Fuentes del firmware R14](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.3/Cabina-TX15-Fuentes-R14.zip)
- [Fuentes de Windows 0.9.3](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.3/Cabina-Windows-0.9.3-fuentes.zip)
- [Fuentes de macOS 0.9.3](https://github.com/knpuma/Cabina-TX15/releases/download/v0.9.3/Cabina-Mac-0.9.3-fuentes.zip)
