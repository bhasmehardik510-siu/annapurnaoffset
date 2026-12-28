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

Approvals are recorded in `approved.txt`. Original unedited source files are kept in `source-assets/` (and `New folder/`).

## Commands
- `npm run dev` — start local dev server
- `npm run build` — build static site into `dist/` (includes `sitemap-index.xml`)
- `npm run preview` — preview built `dist/`

## Web3Forms Setup
1. Visit https://web3forms.com and request an access key for `annapurnaoffset2@gmail.com`.
2. For local testing, copy `.env.example` to `.env` and set `PUBLIC_WEB3FORMS_KEY=<your-key>`, then rebuild.
3. For AWS Amplify Gen 3 preview/production:
   ```powershell
   aws amplifygen3 var set PUBLIC_WEB3FORMS_KEY <your-key>
   ```
The enquiry form never reports success unless Web3Forms confirms delivery (`res.ok && data.success === true`). If delivery fails or the key is unset, all typed fields remain intact and a pre-filled WhatsApp fallback link is provided.

## Deploy to AWS Amplify Gen 3
```powershell
aws login
aws sts get-caller-identity
aws amplifygen3 create --name annapurna-offset
aws amplifygen3 var set PUBLIC_WEB3FORMS_KEY <your-key>
aws amplifygen3 deploy
```
Only deploy to production (`aws amplifygen3 deploy --env production`) after reviewing the preview URL.

