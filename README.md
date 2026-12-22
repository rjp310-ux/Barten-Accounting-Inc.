# Barten Accounting Inc. Website

Multi-page static website (plain HTML, CSS, JavaScript). No build step.

## Pages
`index.html` Home, `resources.html` (document checklist, FAQ, links), `contact.html`

Shared files: `style.css`, `script.js`, `favicon.svg`

## Before going live
Search the files for `EDIT` or `[` placeholders:
- `contact.html`: replace `YOUR_FORM_ID` with a free [Formspree](https://formspree.io) form ID; add office hours and a client portal link if wanted

## Deploy
Push to GitHub, import the repo in Vercel, leave the framework preset as **Other**, and deploy.

Do not collect SSNs or tax documents through the contact form. Use a secure portal.

## Availability calendar
In `availability.html`, replace `PASTE-CALENDAR-LINK-HERE` with your Google Calendar embed link (Google Calendar > Settings > your calendar > Integrate calendar > Embed code, use the `src` URL). Share the calendar publicly as "See only free/busy" so clients see open times but no private details.

## Client portal
In `portal.html`, replace `PASTE-PORTAL-LINK-HERE` (in `data-link`) with the portal address (must start with `https://`). Until then the page shows "coming soon" with the phone number.
