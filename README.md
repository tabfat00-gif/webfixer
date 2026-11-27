# WebFixer

A lightweight, responsive demonstration website for a website repair and improvement service. It uses only HTML, CSS and vanilla JavaScript, with no frameworks, build tools, packages or external assets.

## Files

- `index.html` - semantic page structure, SEO metadata and all content.
- `style.css` - responsive design system, layouts and accessibility styles.
- `script.js` - mobile navigation, client-side form validation, professional email preparation with `mailto:` links and brief copying.
- `README.md` - setup notes and pre-launch configuration checklist.

## Run locally

Open `index.html` directly in a browser, or serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What works now

- Responsive header with an accessible mobile navigation menu.
- All required sections: hero, services, process, starting prices, demonstration portfolio, FAQ and contact.
- Contact form with client-side validation for name, email, website URL, service and issue description.
- A valid submission prepares a professional email addressed to bexosit@gmail.com that includes the visitor's name, email address, website URL, requested service and issue description.
- The form and the email button use `mailto:` links. The visitor's email application opens with the message ready to review and send; nothing is sent automatically by the page.
- No WhatsApp button or placeholder is present because no WhatsApp number has been provided.
- Native `<details>` FAQ accordion, skip link, visible focus styles and reduced-motion support.

## What still needs configuration before publishing

1. **Pricing.** The amounts shown are illustrative starting prices in USD. Replace them with your real rates before launch and remove the pricing note if it no longer applies.

2. **Business and legal details.** Add your real business name, registered details, privacy policy, terms and copyright information as needed. No credentials, testimonials or completed client projects are claimed on this page.

3. **SEO finishing touches.** Once a domain is known, add a canonical link, Open Graph URL and image, and submit a sitemap. The current metadata intentionally avoids inventing a URL or business identity.

4. **Portfolio content.** The three portfolio entries are explicitly labelled demonstration projects. Replace them with real, permitted work only when you have client approval, and never add fabricated reviews.

## Testing performed

The HTML structure, internal references, CSS variables, brace balance and JavaScript syntax were checked statically. The page was also opened in headless Chromium at desktop (1280 px), tablet (800 px) and mobile (500 px) widths: the responsive layouts rendered without horizontal overflow, the mobile menu opened and closed correctly, placeholder notices appeared, invalid and valid form paths behaved as intended, and no JavaScript console errors were reported.

Screen-reader testing, real-device cross-browser testing and backend delivery testing still need to be done after configuration.

## Notes

No deployment was performed, no external services were contacted, and no secrets or credentials are included in this project.
