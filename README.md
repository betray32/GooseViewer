<p align="center">
  <img src="assets/banner.svg" alt="GooseViewer" width="100%">
</p>

<p align="center">
  <img alt="License: PolyForm Noncommercial" src="https://img.shields.io/badge/license-PolyForm%20Noncommercial-blue">
  <img alt="Platforms: Windows, Linux, macOS" src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-lightgrey">
  <img alt="Built with Electron" src="https://img.shields.io/badge/built%20with-Electron-f6b25c">
</p>

<p align="center"><img src="assets/icon.png" alt="GooseViewer icon" width="96"></p>

**GooseViewer** is a desktop app to explore local videos and images, play them, and view them as mosaics, a Masonry wall or a carousel. Your files are read from disk and never moved or modified.

- **Languages:** English, Spanish and Portuguese.
- **Platforms:** Windows (installer + ZIP), macOS on Apple Silicon (`.dmg` / ZIP) and Linux x64 (AppImage, `.deb`, `.rpm`).

## Install

Download the package for your system from [Releases](https://github.com/betray32/GooseViewer/releases):

| System | File |
|---|---|
| Windows | `GooseViewer Setup <version>.exe` (installer) or the portable `-win.zip` |
| macOS (Apple Silicon) | `GooseViewer-<version>-mac-arm64.dmg` |
| Linux | `.AppImage` (any distro), `.deb` (Debian/Ubuntu) or `.rpm` (Fedora/openSUSE) |

macOS builds are not notarized. On first launch, right-click the app and choose **Open**, or run `xattr -cr /Applications/GooseViewer.app`. On Linux, make the AppImage executable first: `chmod +x GooseViewer-*.AppImage`.

Each launch opens a new window, and every window keeps its own folder, filters and playback.

## Library

1. Press **Destination folder** and choose a folder.
2. Turn on **Search subfolders** to include nested content.
3. Turn on **Include images** to add images to the library.
4. Search by name; filter by type, modified date or size; sort by name, date or size.
5. Scroll freely: only visible cards are mounted and previews load from disk as they appear.

A shuffle-on-load option (on by default) randomizes the library, and the dice reshuffles it from any mode. Hover a card to preview it (at most three thumbnails animate at once). Click a card to open it in single playback.

## Playback and view modes

- **Single:** seek, volume, mute, 90 degree rotation and loop. Photos support wheel zoom, drag to pan and double click to reset.
- **Mosaic:** 3-8 tiles. Drag videos in from the library and drag tiles to reorder.
- **Dice:** in Single, pick a random video; in Mosaic, shuffle the library. The order is kept when you switch views.
- **Fullscreen:** top button or `F11` (`F` on a Mac). In a vertical window the library sits below the mosaic.
- **Right-click** (Single): reveal the file in your file manager.

**Clear folder** closes the current selection and **Reset app** asks before clearing cache and preferences. Neither deletes your media.

## Masonry and more modes

The mode button next to **Mosaic** opens the extra views. The last one you used is remembered.

- **Masonry:** a dense bento grid with mixed card sizes; every card on screen plays and off-screen ones stay paused. Orientation filter, card-size zoom (Ctrl+wheel, Cmd+wheel on a Mac, or pinch), hover sound with its own volume, an optional **Photos** switch (photos-only mode), a dice that reshuffles the wall, and an ambient mode that drifts down by itself in full screen with an auto-scroll switch. Double-click a card to open the viewer in place; the wall returns to the same scroll, and the video you were watching stays highlighted.
- **Carousel, Vertical feed, Slideshow, Compare and Quick review:** one big video with a thumbnail strip, one video at a time with the wheel, auto-advance every N seconds, two videos side by side, and keep / delete with one key. Quick review keeps its "kept" list in memory only.
- **GIF / photo wall:** tiny thumbnails of GIFs and images, with the same zoom as Masonry.
- **Viewer extras:** progress is shared across the viewer, Individual and Masonry cards; photos zoom with the wheel and pan by dragging (double-click resets). The mini player can be detached into its own window.
- **Side list:** five designs (List, Compact, Details, Grid, Cards), remembered.
- **Size filter:** presets or a custom range such as `30m`, `500mb` or `1.5g`.
- **Window and photos:** minimum window size 660x600. Photo thumbnails are generated as small JPEGs so a wall of large photos stays responsive.

## Settings and memory

- Settings has a side navigation, an About section (version, GitHub links), a language picker (English, Spanish, Portuguese) and a Reset dialog.
- Window position, size and monitor are remembered (switch in settings); absurd sizes are reset.
- Library filters are remembered between launches. Deleted media goes to the system trash after a confirmation with a file summary.
- Windows Explorer menu: **Open with GooseViewer** on a folder or folder background.

## Formats

Videos: MP4, M4V, WebM, MOV, MKV, AVI, MPEG, MPG, WMV, FLV, TS, M2TS, OGV, 3GP, VOB, ASF, RMVB. Animated GIFs are supported. With **Include images**: JPG, JPEG, PNG, WebP, AVIF, BMP, ICO.

Chromium plays what it supports natively. For anything else GooseViewer transcodes on the fly with FFmpeg, without saving a converted copy.

## Build from source

Clone the repository and build on the system you are targeting. Requires Node.js 22+ and npm. FFmpeg is fetched and staged automatically for your platform.

```sh
git clone https://github.com/betray32/GooseViewer.git && cd GooseViewer
npm install
npm start              # run from source

npm run dist:win       # Windows: installer + ZIP         (run on Windows)
npm run dist:mac       # macOS: .dmg + ZIP, Apple Silicon (run on a Mac)
npm run dist:linux     # Linux: AppImage, .deb, .rpm      (run on Linux; .rpm needs the `rpm` package)
```

Packages land in `dist/`. Electron Builder only packages for the host OS, so each command checks that you are on the right system. To build all three without the machines, run the **Packages** workflow in GitHub Actions (manually, or push a `v*` tag to publish a release).

To use your own FFmpeg, place it at `vendor/ffmpeg` (`vendor/ffmpeg.exe` on Windows) before building, or set `GOOSE_FFMPEG` to its path when running from source. The bundled binary comes from [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static); check the redistribution terms of any build you ship.

## Privacy

Everything runs locally: the media server, the interface and FFmpeg. Nothing is uploaded.

## Credits and license

Released under the [PolyForm Noncommercial License 1.0.0](LICENSE): free for noncommercial use. If you copy, modify or share any part of this code, you must include the license (or its URL) and the credit line `Required Notice: Copyright (c) 2026 betray32 (https://github.com/betray32)`. Commercial use is not permitted.

This repository does not accept pull requests or issues.

| Tool | Used for | License |
|---|---|---|
| [Electron](https://www.electronjs.org/) / [electron-builder](https://www.electron.build/) | App shell and packaging | MIT |
| [FFmpeg](https://ffmpeg.org/) via [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) | Playback of formats Chromium cannot decode | LGPL-2.1+ / GPL-3.0 (static builds) |

[GitHub](https://github.com/betray32/GooseViewer) · [Report an issue](https://github.com/betray32/GooseViewer/issues) · [Releases](https://github.com/betray32/GooseViewer/releases)
