<p align="center">
  <img src="assets/banner.svg" alt="GooseViewer" width="100%">
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Platforms: Windows, Linux, macOS" src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-lightgrey">
  <img alt="Built with Electron" src="https://img.shields.io/badge/built%20with-Electron-f6b25c">
</p>

<p align="center"><img src="assets/icon.png" alt="GooseViewer icon" width="96"></p>

**GooseViewer** is a desktop app to explore local videos and images, play them, and build mosaics of up to eight videos. Your files are read from disk and never moved or modified.

- **Languages:** English, Spanish and Portuguese.
- **Platforms:** Windows builds are published. Linux (AppImage) and macOS (dmg) packages are configured but not published yet.

## Install (Windows)

Download **GooseViewer Setup** from [Releases](https://github.com/betray32/GooseViewer/releases) and run it. The ZIP on the same page is a portable copy. Each launch opens a new window, and every window keeps its own folder, filters and playback.

## Library

1. Press **Destination folder** and choose a folder.
2. Turn on **Search subfolders** to include nested content.
3. Turn on **Include images** to add images to the library.
4. Search by name; filter by type, modified date or size; sort by name, date or size.
5. Scroll freely: only visible cards are mounted and previews load from disk as they appear.

Hover a card to preview it (at most three thumbnails animate at once). Click a card to open it in single playback.

## Playback and mosaics

- **Single:** seek, volume, mute, 90 degree rotation and loop.
- **Mosaic:** 3-8 tiles. Drag videos in from the library and drag tiles to reorder.
- **Dice:** in Single, pick a random video; in Mosaic, shuffle the library. The order is kept when you switch views.
- **Fullscreen:** top button or `F11`. In a vertical window the library sits below the mosaic.
- **Right-click** (Single): reveal the file in your file manager.

**Clear folder** closes the current selection and **Reset app** asks before clearing cache and preferences. Neither deletes your media.

## Formats

Videos: MP4, M4V, WebM, MOV, MKV, AVI, MPEG, MPG, WMV, FLV, TS, M2TS, OGV, 3GP, VOB, ASF, RMVB. Animated GIFs are supported. With **Include images**: JPG, JPEG, PNG, WebP, AVIF, BMP, ICO.

Chromium plays what it supports natively. For anything else GooseViewer transcodes on the fly with FFmpeg, without saving a converted copy.

## Build from source

Requires Node.js and npm.

```sh
npm install
npm start          # run from source
npm run dist       # package for the current platform
```

Windows packages bundle `vendor/ffmpeg.exe`, which is **not** included in this repository: place an FFmpeg build there first and check its redistribution terms. On Linux and macOS, install FFmpeg on the system or set `GOOSE_FFMPEG` to the executable path. Electron Builder packages for the host OS, so build each platform on that platform.

## Privacy

Everything runs locally: the media server, the interface and FFmpeg. Nothing is uploaded.

## Credits and license

Released under the MIT License.

| Tool | Used for | License |
|---|---|---|
| [Electron](https://www.electronjs.org/) / [electron-builder](https://www.electron.build/) | App shell and packaging | MIT |
| [FFmpeg](https://ffmpeg.org/) | Playback of formats Chromium cannot decode | LGPL-2.1+ / GPL (depends on the build you bundle) |

[GitHub](https://github.com/betray32/GooseViewer) · [Report an issue](https://github.com/betray32/GooseViewer/issues) · [Releases](https://github.com/betray32/GooseViewer/releases)
