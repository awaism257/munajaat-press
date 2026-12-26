# munajaatpress.com

The website of Munajaat Press: plain HTML and CSS, no build step, no cookies, no tracking. Visitor counts come from Cloudflare Web Analytics (cookie-free), switched on in the Pages project under Metrics, which adds the beacon automatically at deploy.
Hosted on Cloudflare Pages from this repository's `main` branch.

- `index.html` – home page: new release, series tiles, early readers, about, contact (also redirects old `#anchor` links to the series pages)
- `classics/`, `novels/`, `manga/`, `children/`, `apps/` – one page per series (`index.html` in each)
- `urdu/cry-across-the-sea/` – free Urdu book with audio, 16 chapters; built by `Islamic_Manga_Books/Muhammad_bin_Qasim_Novel/urdu/web/build_web.py`, so edit it there
- `privacy.html`, `404.html`
- `css/style.css`
- `fonts/` – self-hosted subsets of Noto Serif, Noto Nastaliq Urdu and Amiri (SIL Open Font License; see `fonts/`)
- `images/` – covers, logo, Readers' Favorite seal
- `downloads/` – free colouring sample PDF

To add a book: copy one `<article class="book">` block in the series page, add its cover to `images/books/`, update the store links, and update the book count on the homepage tile. All paths are root-relative (`/css/…`), so preview with a local server, not by opening the file.
