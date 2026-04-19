# Substack Keyboard Navigator — Browser Extension

## Keys

| Key | Action |
|-----|--------|
| `J` | Scroll to next post |
| `K` | Scroll to previous post |
| `L` | Like (heart) the current post |

Activates automatically on `substack.com` and `*.substack.com`.

---

## Installing in Chrome / Edge / Brave (unpacked)

1. Open **chrome://extensions** (or **edge://extensions**)
2. Enable **Developer mode** (toggle, top-right)
3. Click **Load unpacked**
4. Select this `extension/` folder
5. Navigate to [substack.com/home](https://substack.com/home) — the extension is active immediately, no click needed

---

## Installing in Safari (macOS)

Safari requires extensions to be wrapped in an Xcode project.  
The easiest path:

1. Install Xcode (free from the App Store)
2. Run:
   ```
   xcrun safari-web-extension-converter /path/to/extension/
   ```
3. Open the generated Xcode project, build it, and enable the extension in
   **Safari → Settings → Extensions**

Alternatively, use the bookmarklet (`bookmarklet.html` in the parent folder) —
it works in Safari without any installation.

---

## How it works

Substack's Reader feed wraps each post in an element whose class starts with
`feedItem-`. The script queries `[class*="feedItem-"]` so it keeps working
even when Substack deploys build updates that rename hashed class suffixes.

The like button is located with `button[aria-label="Like"]` — an ARIA label
that is far more stable than any CSS class name.
