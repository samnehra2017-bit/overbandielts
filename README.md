# overbandielts.com

Marketing landing + privacy page for the **OverbandIELTS** Android app
(package `com.rienvor.overbandielts`), published by Rienvor.

Static HTML — no build step, no framework.

## Structure

```
index.html            # Landing page
privacy.html          # Privacy policy (also linked from inside the Android app)
404.html              # Not-found page
css/style.css         # Brand styles (cream + navy + confident blue)
js/                   # (reserved — currently inline on index)
images/               # Logo mark, favicon, OG image (SVG)
manifest.webmanifest  # PWA manifest
robots.txt            # Robots
sitemap.xml           # Sitemap
_headers              # Cloudflare Pages: security + cache headers
_redirects            # Cloudflare Pages: clean-URL redirects
CNAME                 # GitHub Pages: custom domain
.nojekyll             # GitHub Pages: no Jekyll processing
```

## Hosting (dual)

The repo is hosted on **both** GitHub Pages and Cloudflare Pages:

1. **GitHub Pages** serves the site at
   `https://samnehra2017-bit.github.io/overbandielts/`.
   The Android app's Settings → Privacy policy link currently points to
   `https://samnehra2017-bit.github.io/overbandielts/privacy.html` and must
   keep working.
2. **Cloudflare Pages** serves the site at `https://overbandielts.com/`
   (auto-deploy from `main`), with `_headers` and `_redirects` honoured.

## Local preview

Any static server works, e.g.

```sh
python -m http.server 8080
# or
npx serve .
```

Then open http://localhost:8080/.

## Updating the privacy policy

1. Edit `privacy.html` here, push to `main` — both GitHub Pages and Cloudflare
   deploy automatically.
2. Bump the "Effective date" line.
3. If any material change: add a new effective date and let Play Console know.

## Brand

- Cream `#FBF4E8`, navy `#1C2541`, confident blue `#3867E0`
- Figtree (display) + Inter (body) via Google Fonts
- Freestyle Hindi + English voice, "bhai dekho" energy, not corporate.

---

Part of the Rienvor family of apps. Site © Rienvor.
