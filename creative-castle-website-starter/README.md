# Creative Castle — Website Starter Kit

This repository contains the brand assets, approved website content, brand configuration and a detailed build prompt for creating the Creative Castle website in Google AI Studio.

## Included files

```text
creative-castle-website-starter/
├── assets/
│   ├── creative-castle-logo-original.webp
│   └── janvi-gupta-founder-photo.jpg
├── docs/
│   └── GOOGLE_AI_STUDIO_BUILD_PROMPT.md
├── brand-config.json
├── website-content.json
└── README.md
```

## Important asset notes

- `assets/creative-castle-logo-original.webp` is the original supplied logo. Do not edit, redraw, recolour, crop, distort or separate its symbol and wordmark. Preserve its transparent background and proportions.
- `assets/janvi-gupta-founder-photo.jpg` is the founder photograph supplied for the About / Founder section. Use the original file; responsive CSS cropping is acceptable.
- The JSON files contain editable brand settings and website copy.
- The prompt includes explicit instructions not to fabricate missing social links, contact details, QR codes, testimonials or project work.

## How to use with GitHub and Google AI Studio

1. Create a new GitHub repository, for example `creative-castle-website`.
2. Upload the complete contents of this folder while preserving the folder structure.
3. Open Google AI Studio and use its Build experience / GitHub import option if available in your account.
4. Import or open the repository.
5. Open `docs/GOOGLE_AI_STUDIO_BUILD_PROMPT.md`, copy the full prompt and give it to the AI Studio builder with the repository as its project context.
6. Check that the builder can see both files in `assets/`. If it cannot, attach the two asset files directly in the builder.
7. Review the generated site on desktop and mobile before publishing.

Google AI Studio's interface and import options can change. If GitHub import is not available in your current Build view, open the repository locally or provide the prompt and assets through the import/upload options currently shown in AI Studio.

## Details to add later

Replace these placeholders when ready:
- `ADD_INSTAGRAM_URL` in `website-content.json`
- `ADD_CONTACT_EMAIL` in `website-content.json`
- Add the Instagram QR code to `assets/` and update the website prompt/content.
- Replace portfolio placeholders with real project images, titles and descriptions.
- Configure a real form service or backend before claiming that contact messages are being delivered.

## Brand colours

The pink and lemon-yellow values in `brand-config.json` are approximate web colour references sampled/selected from the supplied logo. The logo image itself remains the authoritative source and must never be modified.

## Note

This is a **website brief and asset starter kit**, not a finished website codebase. Use the included build prompt to have Google AI Studio generate the actual application.
