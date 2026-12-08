# Google AI Studio Build Prompt — Creative Castle Website

You are a senior web designer, brand designer and front-end developer. Build a polished, responsive website for **Creative Castle**, an emerging community-driven creative design studio founded by **Janvi Gupta**.

## First: inspect the repository assets
Use these exact files:
- Founder photograph: `assets/janvi-gupta-founder-photo.jpg`
- Original brand logo: `assets/creative-castle-logo-original.webp`
- Brand system: `brand-config.json`
- Approved website copy and section content: `website-content.json`

Do not ask me to re-upload these assets if they are present in the repository.

### Non-negotiable asset rules
1. The supplied Creative Castle logo is the final approved logo. Use the original file exactly as provided.
2. Do not redraw, recreate, trace, simplify, recolour, crop, distort, add effects to, or change any part of the logo, including its symbol, lettering, proportions and colours.
3. Preserve the logo's transparent background and aspect ratio. Display the complete logo image at an appropriate size. Do not separate the symbol from the wordmark.
4. Use the supplied Janvi Gupta photograph in the About / Founder section. Do not generate a replacement portrait, retouch her face, change her appearance or apply AI styling. Responsive CSS cropping is allowed, but preserve the original asset.
5. Do not invent an Instagram URL, email address, QR code, client, testimonial, award or completed project. Use clearly labelled editable placeholders where information is still missing.

## Brand and purpose
Creative Castle is an emerging creative studio offering graphic design, branding, UI/UX, website design, social media design/marketing and print design. Its longer-term ambition is to become a community where designers, founders and creative thinkers connect, exchange ideas, collaborate and grow.

The website should feel like an independent creative studio with a distinctive point of view—not a generic agency template and not a personal CV.

## Visual direction
Create a minimal editorial website with a premium, approachable and slightly playful personality:
- Strong typography and clear hierarchy.
- Generous whitespace and carefully composed layouts.
- Warm, light backgrounds.
- Brand pink and lemon yellow as memorable accents.
- Charcoal for readable text and contrast.
- A considered mix of asymmetric layouts, image-led sections and restrained graphic motifs.
- Thoughtful details that make the site feel art-directed.

Use the palette in `brand-config.json`. Pink and lemon yellow should be recognisable brand accents, not used as large blocks everywhere. Keep text contrast accessible. Avoid excessive gradients, glassmorphism, generic blobs, childish cartoons, clutter and overly decorative effects.

Typography: choose a contemporary display face for headlines and a highly legible sans-serif for body copy. Use reliable web fonts or sensible fallbacks. Maintain consistent spacing, type scale and button styles.

## Information architecture
Build a single-page scrolling website with:
1. Home / Hero
2. About the Founder
3. Services
4. Selected Work
5. Community
6. Collaborate
7. Contact
8. Footer

Use a clear sticky or thoughtfully persistent navigation. Navigation links must scroll to the correct sections. Include a responsive mobile menu.

## Section requirements and copy

### 1. Home / Hero
- Show the complete original Creative Castle logo prominently, without modifying it.
- Main headline: **“Ideas deserve to be designed differently.”**
- Supporting copy: “We turn ideas into meaningful visual experiences through design, creativity and collaboration.”
- Primary CTA: “Explore our work”
- Secondary CTA: “Let's collaborate”
- Include “DESIGN. CONNECT. CREATE.” and “Good ideas grow better together.”
- Make the first screen memorable through typography, composition and restrained motion. Do not let decorative elements compete with the logo or headline.

### 2. About the Founder
- Heading: **“Meet the mind behind Creative Castle.”**
- Use the exact supplied founder photo as the main visual.
- Name: **Janvi Gupta**
- Role: Founder & Aspiring UI/UX Designer
- Education: Pursuing a Master's in Visual Experimental Design at Karnavati University.
- Use this approved introduction:

“Hey, I'm Janvi Gupta! I'm an aspiring UI/UX designer currently pursuing my Master's in Visual Experimental Design at Karnavati University. An ambivert by nature, I enjoy exploring ideas, experimenting with visuals and connecting with people. My interests lie in graphic design, brand identity, UI/UX design and creating meaningful digital experiences. Beyond designing, I have a bigger vision: to build a creative community where designers, founders and curious minds can connect, exchange ideas, collaborate on projects and grow together. Creative Castle is my first step towards turning that vision into reality. I'm open to exciting projects, creative collaborations and opportunities to connect with like-minded people.”

Create a balanced editorial portrait-and-text composition. Keep the photo natural and prominent.

### 3. Services
Heading: **“What can we create together?”**
Create six distinct service cards:
- Logo Design — Distinctive logos that give brands a recognisable identity.
- Brand Identity — Visual systems, brand guidelines and brand collaterals.
- UI/UX Design — Thoughtful interfaces and user-focused digital experiences.
- Website Design — Aesthetic, functional and responsive website experiences.
- Social Media Design & Marketing — Social media creatives and visual communication for digital platforms.
- Print Design — Business cards, brochures, packaging and other printed collaterals.

Each card should have a concise description and a subtle hover state. Use a consistent icon/graphic language; do not use random stock imagery.

### 4. Selected Work
Heading: **“A little creativity, a lot of possibilities.”**
Create an attractive project gallery that can later hold project thumbnails, titles, categories and short descriptions. For now, use clearly labelled placeholders such as “Project preview coming soon”. Do not fabricate client work, outcomes, metrics or testimonials. Make it easy to add and replace projects later.

### 5. Community
Heading: **“More than a design studio. A community of creators.”**
Copy:
“We believe creativity grows when people come together. Creative Castle aims to bring designers, founders and creative thinkers under one roof to share ideas, collaborate on projects and build meaningful connections.”

Highlight:
- Connect with designers.
- Meet founders and startups.
- Collaborate on creative projects.
- Exchange ideas and knowledge.
- Grow together.

Give this section a distinctive visual treatment using the brand colours and a sense of connection, without implying that a community platform already exists.

### 6. Collaborate
Heading: **“Have an idea? Let's make it happen.”**
Show three clear invitations:
- Have a project? Let's work together.
- Are you a designer? Let's collaborate.
- Are you a founder? Let's build something.

Each CTA should lead to the Contact section or open a relevant contact pathway.

### 7. Contact
Heading: **“Let's get connected!”**
Intro: “Have a project, collaboration or just want to say hello? I'd love to hear from you.”

Create a contact form with:
- Name
- Email address
- Subject
- Message

Include clear labels, validation, keyboard accessibility, loading and error states. Do not pretend the form sends messages until a real form backend is configured. If no backend credentials are available, create the front-end form and clearly mark the integration point in the code and README.

Add placeholders for Instagram URL, contact email and Instagram QR code. Use the exact supplied QR code only after it is added; do not generate a fake QR code.

Closing line: **“Let's build a community. Let's get connected.”**

### 8. Footer
Include:
- Original Creative Castle logo, used without alteration.
- Navigation links.
- Instagram and contact links as placeholders until supplied.
- Tagline: “Designed with creativity, built with connections.”
- Copyright: “© 2026 Creative Castle. All Rights Reserved.”

## Motion and interaction
Use purposeful, restrained animation:
- Smooth scrolling.
- Subtle scroll-triggered reveal for section content.
- Gentle floating or drifting decorative elements in the hero only.
- Refined hover feedback on service and project cards.
- Button transitions.
- A small moving marquee or typographic motif if it improves the composition.
- Responsive mobile navigation.

Animations must be lightweight, performant and non-essential to understanding the content. Respect `prefers-reduced-motion`. Avoid excessive parallax, cursor gimmicks that interfere with usability, and long intro animations.

## Technical and quality requirements
- Build with a clean, maintainable React-based component structure suitable for Google AI Studio Build and later deployment to Vercel.
- Create reusable components for navigation, buttons, service cards, project cards and footer.
- Use semantic HTML, accessible labels, keyboard navigation and visible focus states.
- Make the site responsive for desktop, laptop, tablet and mobile.
- Optimise image display without altering the original source files.
- Add page title, meta description, favicon strategy and basic SEO metadata.
- Ensure all navigation, buttons and section anchors work.
- Avoid dead links and fake functionality.
- Keep content in a structured, easy-to-edit location.
- Do not introduce additional brand colours that overpower the supplied identity.

## Working method
Before coding, inspect the provided files and confirm the exact asset paths. Then implement the complete website. Do not stop at a wireframe or a textual plan. After implementation, check the site at desktop and mobile widths, fix layout issues, verify image paths, test navigation and form validation, and summarise any integrations that still require credentials (especially contact form, Instagram URL and QR code).

The final result should look like a thoughtfully art-directed creative studio website: professional enough to attract clients, expressive enough to feel memorable, and warm enough to communicate the community vision of Creative Castle.
