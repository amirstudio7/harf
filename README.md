# HARF · حرف

A specimen book for twelve real Arabic typefaces. Not a brochure: the page is the
type, and the reader sets their own line in every face at once.

Live: https://amirstudio7.github.io/harf/

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | The cover (wordmark + contents by face), the setting room (one line, size, weight, numerals, baseline rule), and the index of faces filtered by use and weight. |
| `sheet.html?f=<slug>` | One plate per face: size ladder, running text, numerals, Arabic/Latin bidi run, vocalisation, every available weight, credits. |
| `assets/js/data.js` | Face metadata (Arabic name, Latin name, class, designers, weights, per-face line height) and the AR/EN copy. |
| `assets/js/app.js` | The setting room and the index. |
| `assets/js/sheet.js` | Builds a plate from `data.js`. |
| `assets/fonts/` | The twelve families, self-hosted woff2 (Arabic + Latin subsets), plus `fonts.css`. |

No framework, no build step, no images. Open `index.html` and it runs.

## The faces

All twelve are published on Google Fonts under the SIL Open Font License 1.1 and are
self-hosted here. Each plate names its designer and links to its source.

Amiri · Scheherazade New · Aref Ruqaa · Reem Kufi · IBM Plex Sans Arabic · Cairo ·
El Messiri · Lalezar · Noto Nastaliq Urdu · Marhey · Almarai · Noto Kufi Arabic

The licence text is at `assets/licenses/OFL-1.1.txt`.

## Arabic typography notes

- Every Arabic run carries `lang="ar"` and `dir="rtl"`, and is set in an Arabic face.
  Latin runs are wrapped in `<bdi>` so mixed lines never reorder.
- Line height is per face (1.75 for Lalezar, 2.9 for Nastaliq), not one global value.
- `letter-spacing` is never applied to Arabic: it breaks the joins.
- Numerals switch between ٠١٢٣ and 0123; the default follows the interface language.
- The size ladder uses the abjad order (أبجد هوز حطي كلمن سعفص قرشت ثخذ ضظغ), the
  traditional Arabic specimen sequence.

## Demo content

HARF is not a real foundry. The contact address, the place and the licensing page are
placeholders, and the site says so in its colophon.
