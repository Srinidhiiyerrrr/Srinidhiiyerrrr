# Portfolio maintenance

The GitHub profile uses the root README and `profile.png`. The standalone website lives under `docs/`. It uses relative paths so it works under a repository subdirectory and requires no build or API keys.

From the repository root, run `python3 -m http.server 3000 --bind 127.0.0.1 --directory docs` and open [the local site](http://127.0.0.1:3000/).

- Update project summaries and detail templates together in `docs/index.html`. The card links lead to the repositories even when JavaScript is off.
- Check the layout on a phone and a wide screen. Test both themes, open each project with Enter, close with Escape and verify focus returns to the same link.
- Keep the font license files alongside the local WOFF2 files. The artwork lives in `docs/art/`.
- Publish only public contact information and synthetic examples. Keep lab reports and device data out of the site.
