# Mr Wright Insures — Design Preview (Warm & Human)

Static design preview for **Mischa Wright Insurance Agency** (`Mr Wright Insures` / `Trusted LTC`).

## Design Direction: Warm & Human
- **Palette:** Warm sand/linen (`#F6F1E9`), deep forest green (`#1E3A2F`), botanical sage (`#6E8B78`), baked clay (`#B85D3B`), and soft ochre (`#D49B4B`).
- **Typography:** *Fraunces* (soft optical serif) paired with *Plus Jakarta Sans* (humanist sans).
- **Centerpiece:** Interactive **"What Planning Looks Like"** 5-chapter visual journey on Home (plus full 8-step process on `process.html`) with bespoke organic SVG illustrations and Mischa's real portrait in an arched organic frame.
- **Voice:** Story-led (Opa's Parkinson's story), plain-spoken, education-first ("We serve, not sell").

## Client Portal Security Decision
Static GitHub Pages hosting cannot safely hold client PII or medical documents. `portal.html` is a clearly labeled **"Client Portal — Coming Soon (Preview Placeholder)"** with **no login fields or upload inputs**, stating that documents are never uploaded to this website and that secure document upload / e-signature will run through a vetted third-party service (e.g., DocuSign) when launched.

## Launch Checklist (Before Going Live)
1. Remove `<meta name="robots" content="noindex,nofollow">` from all HTML files.
2. Update `robots.txt` from `Disallow: /` to `Allow: /`.
3. Remove the top `.preview-ribbon` banner from all HTML files.
4. Connect the `book.html` email note form to the approved form-to-email endpoint (currently disabled in preview mode so no test/activation emails fire).
5. Replace `portal.html` placeholder copy with the verified external DocuSign / secure upload link once configured.
