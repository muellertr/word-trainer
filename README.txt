# Word Trainer PWA

## Phone-only publishing option
You do not need a computer. On your Pixel, extract the ZIP with the Files app, then use Chrome to create a free GitHub account/repository and upload the extracted files (including the `icons` folder). In the repository, open Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save. When GitHub Pages gives you the site URL, open it in Chrome on your Pixel and choose ⋮ → Install app. GitHub's mobile website layout can vary; use Chrome's desktop-site option if the Pages settings are hard to find.

## Install on your Pixel 8 Pro
1. Upload the contents of this folder to a static HTTPS host (for example, GitHub Pages).
2. Open the resulting `https://...` website in Chrome on your Pixel.
3. Tap Chrome's ⋮ menu, then choose **Install app** (or **Add to Home screen**, depending on Chrome's wording).
4. Confirm. Word Trainer will appear on your home screen and open in its own app window.

A secure HTTPS website is required for reliable PWA installation and offline caching. Opening `index.html` directly from a downloaded ZIP is useful for a quick preview, but does not install the app.

## Features
- Add your own prompts and exact answers.
- Type answers rather than reveal a card.
- Case-insensitive matching; leading/trailing and repeated spaces are ignored.
- Each round shuffles all words.
- Lifetime correct/missed counts per word and overall.
- Automatic local saving on the device/browser.
- Reset scores while keeping the same word list.
- Clear all words and scores to start a completely new set.
- JSON backup export and restore.
- Offline use after the first successful visit.

## Privacy and storage
Your vocabulary and scores stay in this browser's local storage; they are not uploaded to a server. Clearing Chrome site data or changing devices can erase local progress, so export backups regularly. The backup file can be imported on another device.
