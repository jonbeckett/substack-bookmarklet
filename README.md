# Substack Keyboard Navigator

Browse your Substack Reader feed with keyboard shortcuts — the way Gmail's J/K navigation works, but for Substack.

## Keyboard shortcuts

| Key | Action |
|-----|--------|
| `J` | Scroll to the next post |
| `K` | Scroll to the previous post |
| `L` | Like (heart) the current post |

---

## Option 1 — Bookmarklet (all browsers, including Safari)

1. Open `bookmarklet.html` in your browser
2. Drag the orange **📖 Substack Nav** button to your bookmarks bar
3. Navigate to [substack.com/home](https://substack.com/home)
4. Click the bookmark — the keyboard shortcuts are now active for that tab

The bookmarklet is self-contained and works in any browser without requiring an extension or developer tools.

---

## Option 2 — Browser Extension (Chrome / Edge / Brave / Firefox)

The extension activates automatically on `substack.com` and `*.substack.com` — no click needed.

### Chrome / Edge / Brave (unpacked)

1. Open `chrome://extensions` (or `edge://extensions`)
2. Enable **Developer mode** (toggle, top-right)
3. Click **Load unpacked**
4. Select the `extension/` folder

### Safari (macOS)

Safari requires extensions to be wrapped in an Xcode project. The quickest path:

1. Install Xcode (free from the App Store)
2. Run:
   ```
   xcrun safari-web-extension-converter /path/to/extension/
   ```
3. Open the generated Xcode project, build it, then enable the extension in **Safari → Settings → Extensions**

Alternatively, use the bookmarklet — it works in Safari with no installation at all.

---

## How it works

Substack's Reader feed wraps each post in an element whose class starts with `feedItem-`. The script queries `[class*="feedItem-"]` so it continues to work even when Substack deploys build updates that rename hashed class suffixes.

The like button is found via `button[aria-label="Like"]` — an ARIA label that is far more stable than any CSS class name.

Pressing `J` or `K` scrolls smoothly to the next or previous post and briefly highlights it with a pulse animation. Pressing `L` clicks the like button on the currently focused post and shows a small toast confirmation. Keystrokes are ignored while focus is inside an input, textarea, or any `contenteditable` element, and browser/OS shortcuts (Ctrl, Cmd, Alt combinations) are never intercepted.

---

## License

[MIT](LICENSE)
