# Dental Clinic

A complete responsive, one-page dental clinic website built with React 19, Vite 7, Tailwind CSS 4, and Lucide icons. The visual design combines warm white, mint, soft sky blue, and deep teal with Manrope and DM Sans typography.

## Start locally

Requires Node.js 20.19+ or 22.12+.

```powershell
cd "E:\All Projects\Dental Clinic"
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://127.0.0.1:5173).

```powershell
npm run build
npm run preview
```

The production website is generated in `dist/`. Deploy that directory to a static web host. This project does not require a database or server to preview.

## Included

- Responsive sticky navigation and mobile menu, smooth anchors, and a fixed mobile booking button.
- Hero with clinic photography, appointment actions, and a care-focused trust bar.
- Twelve treatments organized into general, cosmetic, and advanced services.
- Four interactive before/after comparisons, with keyboard and touch support.
- Filterable gallery with drag/swipe navigation, arrows, pagination dots, autoplay, pause controls, and a full-size modal lightbox.
- About section, three sample doctor profiles, care highlights, and a four-step treatment process.
- Three pricing packages, a four-review carousel, and six accessible FAQ accordions.
- Appointment form with required fields, email and phone checks, future date validation, Sunday closure validation, doctor/service preselection, editable summary, and a downloadable request.
- Contact information, an illustrated map placeholder, social-profile placeholders, and a newsletter preview.
- Focus indicators, skip navigation, native modal focus handling, reduced-motion support, and lazy-loaded secondary photography.

## Project structure

```text
src/
  App.jsx                         Page sections and appointment form
  data.js                         Photos, doctors, gallery, reviews, FAQs
  styles.css                      Theme, components, responsive styles
  components/
    BeforeAfterSlider.jsx         Reusable comparison component
    GalleryCarousel.jsx           Filterable gallery and lightbox
  main.jsx                        React entry point
public/
  favicon.svg
```

## Replace the sample content

This is a frontend demonstration. Doctors, qualifications, reviews, contact details, hours, prices, and outcomes must be replaced with verified clinic content before launch. The page labels sample content accordingly.

Photos are remote stock images from Unsplash. Fonts are loaded from Google Fonts. Both require an internet connection. Stock portraits and color adjustments demonstrate the comparison interaction; they are **not clinical before-and-after results**.

Use actual approved treatment photographs by supplying separate image props:

```jsx
<BeforeAfterSlider
  title="Teeth whitening"
  subtitle="An approved patient treatment story"
  treatment="Whitening"
  beforeImage="/images/whitening-before.jpg"
  afterImage="/images/whitening-after.jpg"
/>
```

When `beforeImage` is supplied, the demo color effect is disabled on the before image. Replace the after image effect in CSS as appropriate for clinical photographs, and update the illustrative captions after installing real, approved content.

## Forms and integrations

The appointment form validates data and prepares a downloadable text summary. It does not transmit or confirm appointments, and it does not persist personal details after the page is refreshed. The newsletter preview does not subscribe anyone. Social buttons explain that clinic profiles are not connected.

Before accepting actual bookings, connect the form to the clinic's booking system or an approved server endpoint, replace the demo messages with the real response states, configure the actual opening hours/timezone, and add the clinic's real contact, map, social links, and privacy information. Never place private API keys in client code.

## Verification

The production build passed. Browser checks covered desktop, phone, and tablet widths, anchor navigation, mobile menu, keyboard comparison controls, gallery category filters (including a single-image category), lightbox navigation, pause controls, review navigation, FAQ expansion, appointment validation and draft preservation, and the newsletter preview. No application console errors were observed during those checks.

Additional smile photography: Eye for Ebony (https://unsplash.com/photos/aZzXKGcyWqk), Abrahan Echeverria (https://unsplash.com/photos/ETA40RHpLZw), and Michael Dam (Unsplash).
