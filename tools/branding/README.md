# Profile artwork

The [LinkedIn cover](../../assets/linkedin-cover.png) is the 1584 × 396 PNG uploaded on December 29, 2026. The [editable SVG](../../assets/linkedin-cover.svg) contains named groups for the curves, monogram, name and role. The lettering is outlined, so the artwork displays without installing fonts.

## Rebuild

Run these commands from `tools/branding` with Node.js 24 and Python 3.12 or newer. Use a virtual environment for the Python packages.

```sh
npm ci
python -m pip install -r requirements.txt
python header.py
npm run build
```

Edit `header.py` to change the wording or type. It rebuilds the [GitHub header](../../assets/header.svg) with Source Serif 4 and IBM Plex Sans. The JH mark comes from [monogram.svg](monogram.svg).

Edit `cover.cjs` to change the background or placement. The script reads the shared lettering and regenerates both cover files. Keep the text on the right to clear the profile photo on narrow screens.

If you edit the cover SVG directly, run `npm run render` after `npm ci` to export just the PNG. Running `npm run build` overwrites manual SVG changes.

The uploaded PNG has SHA-256 digest `4315a6600a1414eb895d472159f678dd0dce7e08511e96e8684b87474d433e3a`. Different graphics libraries can produce different PNG encodings.
