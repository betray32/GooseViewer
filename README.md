# GooseViewer

Visor de videos locales para escritorio. Selecciona una carpeta, activa la búsqueda en subcarpetas si la necesitas y elige reproducción individual o mosaico de 3, 4 o 5 tarjetas. Puedes arrastrar archivos desde la lista o reordenar tarjetas. Las miniaturas animadas se limitan a tres visibles. Incluye español, inglés y portugués.

`npm install` y `npm start` abren la app. `npm run dist` empaqueta para el sistema anfitrión. Windows genera instalador y ZIP, Ubuntu AppImage y macOS DMG y ZIP. Para códecs que Chromium no pueda abrir, instala FFmpeg en PATH o define GOOSE_FFMPEG con su ruta absoluta. Ese modo convierte durante la reproducción y puede limitar el salto dentro del video. Los GIF se ven como imágenes animadas.

Para empaquetar Windows, coloca un binario de FFmpeg en vendor/ffmpeg.exe. Si redistribuyes el paquete, incluye las licencias y el código fuente correspondiente al binario de FFmpeg que uses.
El mosaico admite de 3 a 8 tarjetas. Activa Incluir imágenes para mezclar fotos con video. Limpiar carpeta cierra la selección actual. Restablecer app pide confirmación y limpia preferencias y caché. La app lee los originales y convierte formatos compatibles en memoria, sin crear copias de video en disco.
Pantalla completa se activa con el botón superior o F11. Cuando la ventana queda en vertical, la biblioteca pasa automáticamente debajo del mosaico.
Abrir GooseViewer nuevamente crea otra ventana, con selección de carpeta y reproducción independientes.
El reproductor Individual incluye salto directo, volumen maestro y del reproductor, compresión suave de picos, silencio persistente, giro de 90 grados, repetición opcional y Mostrar en carpeta. Los formatos nativos se leen por rangos; FFmpeg arranca desde la posición elegida para otros formatos. No se crean copias convertidas en disco.
