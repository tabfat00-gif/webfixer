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

1. **Pricing.** The pricing section currently shows custom quotes. If you later want published starting rates, update the pricing cards and the note above them.

2. **Business and legal details.** Add your real business name, registered details, privacy policy, terms and copyright information as needed. No credentials, testimonials or completed client projects are claimed on this page.

3. **SEO finishing touches.** Once a domain is known, add a canonical link, Open Graph URL and image, and submit a sitemap. The current metadata intentionally avoids inventing a URL or business identity.

4. **Portfolio content.** The three portfolio entries are explicitly labelled demonstration projects. Replace them with real, permitted work only when you have client approval, and never add fabricated reviews.

## Testing performed

- `node --check script.js` passed.
- The form script was executed in Node with a DOM shim: 19 checks passed for invalid-field messages, first-field focus, the valid submission path, the mailto recipient, the prepared subject and body (name, email, website URL, service and issue description), optional and absolute website URLs, and the wording that nothing is sent automatically.
- Static checks confirmed that both mailto links in `index.html` point to bexosit@gmail.com, no WhatsApp control or placeholder text remains in the page, and CSS/JavaScript delimiters are balanced.

Screen-reader testing and real-device cross-browser testing still need to be done. Delivery happens in the visitor's own email application; there is no backend to test.

## Notes

No deployment was performed, the website itself contacts no external services, and no secrets or credentials are included in this project.
