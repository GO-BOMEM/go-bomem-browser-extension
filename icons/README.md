# Icons

Place the GO BOMEM logo PNG files here:

- `icon-16.png` — 16×16px (toolbar favicon)
- `icon-48.png` — 48×48px (extensions page)
- `icon-128.png` — 128×128px (Chrome Web Store)

You can generate these from `public/images/logo.png` in the main website repo using ImageMagick:

```bash
magick logo.png -resize 16x16 icon-16.png
magick logo.png -resize 48x48 icon-48.png
magick logo.png -resize 128x128 icon-128.png
```
