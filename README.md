# Annapurna Offset — Website

Static Astro website for **Annapurna Offset** (Nagpur) built to showcase printed work and hospitality supplies and convert mobile purchase-manager visits into enquiries and WhatsApp messages.

## Confirmed Facts Used
- **Phone & WhatsApp**: `+91 98817 43027` (`https://wa.me/919881743027`)
- **Email**: `annapurnaoffset2@gmail.com`
- **Address**: 37, Arvind Society, Narendra Nagar, Nagpur 440015
- **Hours**: 11 am to 7 pm, closed Sunday
- **Years in business**: 15
- **Team**: 15 people
- **Area served**: Nagpur and Vidarbha

Approvals are recorded in `approved.txt`. Original unedited source files stay local in `source-assets/` and `New folder/` (gitignored).

## Commands
- `npm run dev` — start local dev server
- `npm run build` — build static site into `dist/` (includes `sitemap-index.xml`)
- `npm run preview` — preview built `dist/`

## Deploy to Netlify (Free, No Git Required)
1. Ensure `.env` has `PUBLIC_WEB3FORMS_KEY=<your-key>` and run `npm run build`.
2. Open **https://app.netlify.com/drop** and drag in the **`dist/`** folder.
3. In Netlify, open **Site configuration → Change site name** and set **`annapurnaoffset`** → `https://annapurnaoffset.netlify.app`.
