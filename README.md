# GooseViewer

Visor de escritorio para explorar videos e imágenes locales, reproducirlos y montar mosaicos. Selecciona una carpeta, navega por la biblioteca y arma una vista con hasta ocho videos. Tus archivos originales se leen desde disco y permanecen en su ubicación.

**Plataformas:** Windows, Linux y macOS  
**Interfaz:** español, inglés y portugués  
**Licencia del proyecto:** MIT

## Instalar en Windows

Descarga **GooseViewer Setup** desde [Releases](https://github.com/betray32/GooseViewer/releases) y ejecútalo. El ZIP de la misma página ofrece una copia portable.

Cada vez que abres GooseViewer se crea una ventana nueva. Cada ventana mantiene su propia carpeta, filtros y reproducción.

## Usar la biblioteca

1. Pulsa **Carpeta de destino** y elige una carpeta.
2. Activa **Buscar en subcarpetas** para incluir su contenido anidado.
3. Activa **Incluir imágenes** cuando quieras añadir imágenes a la biblioteca.
4. Busca por nombre y filtra por tipo, fecha de modificación o tamaño. Ordena por nombre, fecha o tamaño.
5. Desplázate por la biblioteca. La app monta las tarjetas visibles y carga las vistas previas desde disco conforme aparecen en pantalla.

Pasa el cursor sobre una tarjeta para iniciar su vista previa. Se animan como máximo tres miniaturas a la vez para limitar el uso de recursos. Pulsa una tarjeta para abrirla en reproducción individual.

## Reproducción y mosaicos

- **Individual:** reproduce un archivo, salta a cualquier punto, ajusta volumen, silencia, gira el video en pasos de 90° y activa el bucle.
- **Mosaico:** muestra de 3 a 8 tarjetas. Arrastra videos desde la biblioteca para agregarlos y arrastra tarjetas para cambiar su posición.
- **Dados:** el dado de Individual elige un video al azar. El dado de Mosaico baraja los videos de la biblioteca. El orden de la tirada se conserva al cambiar de vista.
- **Volver:** regresa a la biblioteca o al mosaico desde donde abriste el video.
- **Audio:** el volumen maestro ajusta la salida general de la app. El volumen y el silencio del reproductor individual se conservan al cambiar de video.
- **Pantalla completa:** usa el botón superior o F11. En una ventana vertical, la biblioteca se coloca bajo el mosaico.
- **Clic derecho:** en Individual, abre la ubicación del archivo en el Explorador de Windows o el gestor de archivos del sistema.

El botón **Limpiar carpeta** cierra la selección actual. **Restablecer app** pregunta antes de limpiar la caché y las preferencias. Ninguna de estas opciones borra los archivos multimedia.

## Formatos

La app reconoce videos MP4, M4V, WebM, MOV, MKV, AVI, MPEG, MPG, WMV, FLV, TS, M2TS, OGV, 3GP, VOB, ASF y RMVB. También muestra GIF animados. Si activas **Incluir imágenes**, admite JPG, JPEG, PNG, WebP, AVIF, BMP e ICO.

Chromium reproduce directamente los formatos que admite. Para otros formatos, GooseViewer usa FFmpeg y convierte mientras reproduce, sin guardar un video convertido en disco. El desplazamiento en un archivo convertido comienza en la posición solicitada. El soporte depende de los códecs incluidos en FFmpeg.

## Compilar desde el código

Requiere Node.js y npm. Para iniciar desde el código:

```sh
npm install
npm start
```

Para crear el paquete para la plataforma actual:

```sh
npm run dist
```

El instalador y ZIP de Windows incluyen vendor/ffmpeg.exe. Ese binario no se distribuye en el repositorio. Coloca allí una compilación de FFmpeg antes de generar paquetes Windows y revisa sus términos de redistribución. En Linux y macOS, instala FFmpeg en el sistema o establece la variable GOOSE_FFMPEG con la ruta al ejecutable.

Electron Builder genera los paquetes para el sistema operativo anfitrión. Para preparar una versión de otra plataforma, compílala en un equipo o entorno de ese sistema.

## Privacidad

GooseViewer abre los archivos seleccionados localmente. El servidor de medios y la interfaz funcionan dentro de la app. FFmpeg se ejecuta localmente cuando hace falta convertir un formato para reproducirlo.

## Proyecto

[Repositorio en GitHub](https://github.com/betray32/GooseViewer) · [Reportar un problema](https://github.com/betray32/GooseViewer/issues) · [Releases](https://github.com/betray32/GooseViewer/releases)
