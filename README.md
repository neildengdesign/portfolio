# Neil Deng · Product design portfolio

[Visit the portfolio](https://neil-deng.com/) · [Furday: Pet Life & Friends](https://neil-deng.com/furday/) · [View Furday on the App Store](https://apps.apple.com/au/app/furday-pet-life-friends/id6836201887)

This repository contains the static deployment for GitHub Pages. Portfolio pages and media are encrypted. The public App Store listing opens independently.

## Running locally

Serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/ in a browser with Web Crypto and service workers enabled. Use the portfolio access password to view the work.

## Publishing

Keep the custom domain, root routing, service worker and encrypted assets together. Deploy the root of main via GitHub Pages. Never commit credentials, decrypted project files or key material. Test direct page access, navigation after unlock and video playback before publishing.
