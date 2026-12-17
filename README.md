# URL Copier

A minimal Chrome extension that copies the current URL without known tracking parameters. One keyboard shortcut, no setup.

## How it works

Press **Command+Shift+K** on macOS or **Ctrl+Shift+K** on Windows and Linux, or click the extension icon.

1. **Clean the URL.** URL Copier removes known tracking parameters such as `utm_*`, `gclid`, and `fbclid`. It also removes `si` from YouTube and Spotify links.
2. **Copy the link.** The remaining parameters keep their original order and encoding. The page address stays unchanged.
3. **Check the confirmation.** A small “URL copied” message appears at the top of the page. If the clipboard write fails, the message reads “Failed to copy URL”.

For example, `https://example.com/search?q=coffee&utm_source=email#results` becomes `https://example.com/search?q=coffee#results`.

URL Copier only removes parameters it recognizes. Check links for private information before sharing them.

## Installation (unpacked)

1. Download and unzip this repository, or clone it.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.

If the shortcut is already in use, choose another one at `chrome://extensions/shortcuts`.

## Permissions, and why

| Permission | Why |
| --- | --- |
| `activeTab` | Access the current tab when you use the shortcut or click the icon. |
| `scripting` | Run the copy script and show the confirmation on the page. |
| `clipboardWrite` | Write the cleaned URL to your clipboard. |

URL Copier processes links locally. It never reads your clipboard, stores a history of copied URLs, or sends data to a server.

## Browser support

Designed for Google Chrome. Chrome blocks extensions on protected pages such as `chrome://` pages and the Chrome Web Store. On those pages, URL Copier shows a `!` on its toolbar icon.

## License

[MIT](LICENSE)

The extension icon uses [Link](https://lucide.dev/icons/link) from Lucide. See the [Lucide license](LUCIDE-LICENSE.txt).
