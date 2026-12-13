# CogAIt website

This repository contains the standalone institutional website. Run these commands from the repository root.

## Local preview

The built pages are in `dist/`. Serve that directory at the root of a local web server because links and asset paths start with `/`.

```sh
node build.mjs
python -m http.server 8080 --directory dist
```

Open http://localhost:8080/ to review the site. The query string `?review=1` enables page-by-page review.

## Editing

- Edit page copy in `pages.json` and shared markup in `build.mjs`.
- Edit the shared styles and browser behavior in `dist/site.css` and `dist/site.js`.
- Edit device narration and captions in `walkthrough.json`. Run `node build.mjs` to refresh HTML and the subtitle track.
- Photo sources are in `photo-credits.json`. The DM Sans license is in `dist/assets/`.

## Walkthrough video

The media page plays `dist/assets/CogAIt-walkthrough.mp4`. If the file is missing or you want to regenerate the 80-second video and its poster, install FFmpeg with libx264 and AAC support, then run the following with Python 3 in a virtual environment.

```sh
python -m pip install Pillow numpy fonttools
python video/render.py
```

The renderer uses the included photos and fonts. It creates a temporary symlink, so use a system that permits symlinks. The animation is in `video/film.py` and the soundtrack is in `video/score.py`. Browser narration is separate from the MP4.
