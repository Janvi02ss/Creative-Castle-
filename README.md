# Creative Castle

Creative Castle design agency website, built from the `creative-castle-website-starter` brand kit.

## Development

```bash
npm install
npm run dev
```

The development server runs on port `3000` (`0.0.0.0`).

## Brand Assets & Content

- Original brand assets are stored unmodified in `src/assets/`:
  - `creative-castle-logo-original.webp`
  - `janvi-gupta-founder-photo.jpg`
  - `creative-castle-instagram-qr.jpeg`
- All copy, service items, and editable portfolio placeholders live in `src/data/websiteContent.ts`.

## Integrations & Placeholders to Update Later

1. **Contact Form Delivery**: Set `VITE_CONTACT_FORM_ENDPOINT` (e.g., a Formspree or custom API endpoint) in your environment variables to enable live form submissions. Until configured, the form validates inputs and displays a clear notice without pretending messages were sent.
2. **Contact Email**: Replace `emailPlaceholder` (`ADD_CONTACT_EMAIL`) in `src/data/websiteContent.ts`.
3. **Instagram Profile URL**: Replace `instagramUrlPlaceholder` (`ADD_INSTAGRAM_URL`) in `src/data/websiteContent.ts` (the supplied QR code for `@creativecastle2_` is already displayed).
4. **Portfolio Projects**: Replace the editable placeholder items in `WORK_CONTENT.placeholders` inside `src/data/websiteContent.ts` with real project thumbnails and descriptions.
