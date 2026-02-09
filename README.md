# Children's Song Book – Pilot Page

This project is a **single-page preview** for a children's song book concept.  
It shows the song **"Head, Shoulders, Knees and Toes"** in four languages (Finnish, English, German, Japanese) on a book-like page, plus a simple audio player for publishers.

## How it works

- **`index.html`**: Structure of the page (lyrics, flags, song numbers, player on the right).
- **`styles.css`**: Visual design to resemble a picture book spread.
- **`script.js`**: Logic for the audio player.

On the right side, the player lets you select **1–4**:

1. **Finnish**
2. **English**
3. **German**
4. **Japanese**

Press **Play** to play the chorus in that language, or **Pause** to stop.

> Note: Audio file paths are placeholders – you can replace them with real recordings (see below).

## Adding your real audio

In `script.js` there is a `tracks` object:

- Each language (1–4) has a `src` like `audio/head-shoulders-fi.mp3`.
- Create an `audio/` folder next to `index.html`.
- Place your real `.mp3` (or `.ogg`) files there and update the `src` values if filenames differ.

Example:

- `audio/head-shoulders-fi.mp3`
- `audio/head-shoulders-en.mp3`
- `audio/head-shoulders-de.mp3`
- `audio/head-shoulders-ja.mp3`

## Running locally

Because this is a static page, you can:

- **Option 1**: Just open `index.html` in your browser (double-click).
- **Option 2**: Serve it with any simple HTTP server if you prefer, e.g. `npx serve .` (not required for basic viewing).

## Deploying to Netlify

You can absolutely use:

- The **same Git user/account** you used for your “NameIt” project.
- The **same Netlify account**, but you will create a **new site** for this book pilot.

Suggested steps:

1. Initialize Git in this folder:
   - `git init`
   - `git add .`
   - `git commit -m "Add children's song book pilot page"`
2. Push to a new repository in your Git hosting (e.g. GitHub), using the same user as before.
3. In **Netlify**:
   - Click **“Add new site” → “Import from Git”**.
   - Select this new repository.
   - For **build settings**, this is a static site:
     - **Build command**: *leave empty* (or `npm run build` is not needed).
     - **Publish directory**: `.` (the repository root).
4. Deploy and open the generated Netlify URL to share with publishers.

You can later extend this structure for all **10 songs × 4 languages** using the same design language.

