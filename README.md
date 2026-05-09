# Mother's Day Tribute Website

A warm, personal scrapbook-style website built with React, Vite, Tailwind CSS, custom animation styling, and Framer Motion.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal.

## Build Production Files

```bash
npm run build
npm run preview
```

## Bulk-import the photos you pasted in Cursor

Cursor stores chat attachments locally. From the **project folder** run:

```bash
powershell -ExecutionPolicy Bypass -File .\scripts\sync-mom-photos.ps1
```

By default (**auto** mode) it collects PNG/JPEG/WebP from:

- `%USERPROFILE%\.cursor\projects\c-Users-Swanandi-Deshkar-Mothers-Day\assets`
- `%APPDATA%\Cursor\User\workspaceStorage\*\images` *(where pasted chat uploads are saved)*

…sorts them by date, copies them into `public/media/photos/` as `mom-01.*`, `mom-02.*`, …, sets **`hero.*`** / **`final-bg.*`**, refreshes **`src/data/galleryFiles.generated.js`** and **`src/data/featured.generated.js`**, and writes `public/media/photos/manifest.json`.

**Captions:** edit the `CAPTIONS` list inside `src/data/photos.js` (the gallery length follows `galleryFiles.generated.js`).

If you prefer a plain folder instead of Cursor’s caches:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-mom-photos.ps1 -Source "D:\Pictures\mothers-day"
```

**Videos:** add MP4s under `public/media/videos/` and list them in `src/data/videos.js` (posters reference files in `public/media/photos/`).

## Add Your Photos, Videos, and Music

Drop media files into these folders:

- `public/media/photos/`
- `public/media/videos/`
- `public/media/audio/`

Then update the data config files (or run **`sync-mom-photos.ps1`** so **`galleryFiles.generated.js`** updates for you):

- `src/data/photos.js` - edit captions (filenames normally come from `galleryFiles.generated.js`)
- `src/data/videos.js` - set `filename`, `title`, `description`, optional `poster`
- `src/data/reasons.js` - replace placeholder reasons
- `src/data/timeline.js` - replace year/title/description/photo milestones

## Hero + closing background

- Filenames live in **`src/data/featured.generated.js`** after each sync (`hero.*`, `final-bg.*`).
- Toggle bouquet fallbacks vs your photo inside **`src/data/site.js`** (`USE_CUSTOM_HERO_IMAGE`).

## Edit Personal Messages

- Hero dedication text: `src/components/Hero.jsx`
- Opening letter message: `src/components/OpeningMessage.jsx`
  - Look for the `[YOUR MESSAGE HERE]` placeholder comment.
- Final quote: `src/components/FinalMessage.jsx`

## Project Structure

```text
public/
  media/
    photos/
    videos/
    audio/
src/
  components/
  data/
```

Built with love. Happy Mother's Day.
