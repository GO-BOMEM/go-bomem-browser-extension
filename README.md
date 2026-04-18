# GO BOMEM — Browser Extension

Browser extension (Chrome, Firefox, Edge) to launch bombardeos in [GO BOMEM](https://go-bomem.com) directly from any webpage.

## Features

- **Popup**: click the GO BOMEM icon in the toolbar to launch the current page
- **Context menu**: right-click any link, page, or text selection → "Lanzar en GO BOMEM"
- Works with Chrome, Edge, and Firefox (MV3)

## Development

### Load unpacked (Chrome / Edge)

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** → select this folder

### Load unpacked (Firefox)

1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on** → select `manifest.json`

## Project structure

```
├── manifest.json       # Manifest V3
├── background.js       # Service worker — context menus
├── content.js          # Injected script — page metadata
├── popup/
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
└── icons/
    ├── icon-16.png
    ├── icon-48.png
    └── icon-128.png
```

## Icons

Replace the placeholder PNGs in `icons/` with the actual GO BOMEM logo assets before publishing.

## Publishing

- **Chrome Web Store**: https://chrome.google.com/webstore/devconsole
- **Firefox Add-ons**: https://addons.mozilla.org/developers
- **Edge Add-ons**: https://partner.microsoft.com/dashboard/microsoftedge
