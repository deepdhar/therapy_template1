# Editable Therapist Portfolio Content

This document lists the content fields a dashboard should expose for this React template. The current values are hardcoded in `src/main.jsx`; most image URLs are in the `photos` object near the top of that file. A dashboard integration should move these values into a content/config object and render the page from it.

## Site identity and navigation

| Field | Type | Current location | Notes |
|---|---|---|---|
| Therapist name | Text | `Header()` and `Footer()` | Displayed in the header, footer heading, and footer credit. Use one shared value. |
| About navigation label and target | Text + section ID | `Header()` | Currently links to `#about`. |
| Services navigation label and target | Text + section ID | `Header()` | Currently links to `#services`. |
| Header CTA label | Text | `Header()` | Currently “Book a consultation”. |
| Header CTA destination | URL | `Header()` | Currently `#contact`; can be a booking URL or contact section. |

## Hero

| Field | Type | Current location | Notes |
|---|---|---|---|
| Hero eyebrow | Text | `.hero` in `App()` | E.g. therapy, location, and online availability. |
| Headline | Text | `.hero` in `App()` | Main page title. |
| Supporting statement | Text | `.hero` in `App()` | Short introduction to the therapist’s work. |
| Hero CTA label | Text | `.hero` in `App()` | Currently “Schedule a first conversation”. |
| Hero CTA destination | URL | `.hero` in `App()` | Currently the contact section. |
| Hero portrait | Image | `photos.portrait` | Update image and its `alt` text. |

## About and approach

| Field | Type | Current location | Notes |
|---|---|---|---|
| About image | Image | `photos.approach` | Currently displayed beside the about copy. |
| Section eyebrow | Text | `.approach` in `App()` | Small introductory label. |
| Section heading | Text | `.approach` in `App()` | Currently “Therapy, at your pace.” |
| Approach item 1 title and body | Text | First `.approach-columns` article | Describe the therapist’s working style. |
| Approach item 2 title and body | Text | Second `.approach-columns` article | Describe collaboration or another relevant principle. |

## Practice values

| Field | Type | Current location | Notes |
|---|---|---|---|
| Value item title | Text, repeatable | `StatRow()` items | Three items are currently displayed. |
| Value item description | Text, repeatable | `StatRow()` items | Short supporting copy for each title. |
| Value item number | Number or automatic | `StatRow()` items | Currently `01`, `02`, `03`; can be generated from order. |

## Services offered

| Field | Type | Current location | Notes |
|---|---|---|---|
| Services eyebrow | Text | `.cases#services` in `App()` | Currently “Support for the seasons you’re in”. |
| Services heading | Text | `.cases#services` in `App()` | Currently “How I can help”. |
| Service title | Text, repeatable | Each `.case-card` in `App()` | Current examples include anxiety, life changes, and relationships. |
| Service description | Text, repeatable | Each `.case-card` in `App()` | Describe the therapist’s actual scope of practice. |
| Service CTA label | Text, repeatable | Each `.case-card` in `App()` | Currently “Ask about support”. |
| Service CTA destination | URL, repeatable | Each `.case-card` in `App()` | Currently links to `#contact`. |
| Scope note | Text | `.services-note` in `App()` | Remove or replace before publishing. |

## Reflection image banner

| Field | Type | Current location | Notes |
|---|---|---|---|
| Banner image | Image | `photos.nature` | Wide image between services and the next copy section. |
| Banner caption | Text | `.showcase-caption` in `App()` | Currently “A space to pause, reflect, and begin again”. |
| Image description | Text | `alt` on `.showcase` image | Keep accurate and concise for accessibility. |

## Reflective copy section

| Field | Type | Current location | Notes |
|---|---|---|---|
| Section eyebrow | Text | `.testimonials` in `App()` | Change to a suitable section label. |
| Section heading | Text | `.testimonials` in `App()` | Currently “You don’t have to have the right words.” |
| Copy item title | Text, repeatable | Each `.testimonial-grid` article | These are reassurance statements, not client testimonials. |
| Copy item body | Text, repeatable | Each `.testimonial-grid` article | Supporting text beneath each statement. |

## Contact

| Field | Type | Current location | Notes |
|---|---|---|---|
| Contact eyebrow | Text | `.contact` in `App()` | Currently “When you feel ready”. |
| Contact heading | Text | `.contact` in `App()` | Currently “Begin with a conversation.” |
| Contact description | Text | `.contact` in `App()` | Introductory contact guidance. |
| Contact CTA label | Text | `.contact` in `App()` | Currently “Get in touch”. |
| Contact email or booking URL | Email / URL | `.contact` in `App()` | Currently a `mailto:` link. |
| Response-time note | Text | `.contact` in `App()` | Replace the current setup note with confirmed response-time details. |
| Contact image | Image | `photos.room` | Update image and its `alt` text. |

## Consultation section

| Field | Type | Current location | Notes |
|---|---|---|---|
| Consultation image | Image | `photos.consultation` | Currently `/images/teleconsultation.png`; the image appears on the left. |
| Image description | Text | `alt` on `.consultation` image | Describe the image accurately. |
| Eyebrow | Text | `.consultation-overlay` in `App()` | Currently “Online sessions · your space”. |
| Heading | Text | `.consultation-overlay` in `App()` | Currently “Consultation”. |
| Description | Text | `.consultation-overlay` in `App()` | Explain what the introductory conversation is like. |
| CTA label | Text | `.consultation-overlay` in `App()` | Currently “Schedule a consultation”. |
| CTA destination | URL | `.consultation-overlay` in `App()` | Currently a `mailto:` link; replace with the booking destination if available. |

## FAQ

FAQs are stored in the `faqs` array near the top of `src/main.jsx`. Each entry is an accordion item.

| Field | Type | Notes |
|---|---|---|
| FAQ question | Text, repeatable | One per accordion item. |
| FAQ answer | Text, repeatable | Keep answers consistent with actual practice policies. |
| FAQ section eyebrow and heading | Text | Currently “A few practical details” and “Questions, answered.” |

## Practical information

| Field | Type | Current location | Notes |
|---|---|---|---|
| Practical information heading | Text | `.subscribe` inside `.faq` | Currently “Practical information”. |
| Session type and length | Text | `.practice-details` | Currently “Individual therapy · 50 minutes”. |
| Session format and location | Text | `.practice-details` | Currently “Online / in person · Your City”. |
| Fees and insurance | Text | `.practice-details` | Replace the setup prompt with confirmed details. |
| Credentials and license details | Text | `.practice-details` | Enter only verified qualifications and registration details. |
| Practical-information image | Image | `photos.detail` | Update image and its `alt` text. |

## Footer and policies

| Field | Type | Current location | Notes |
|---|---|---|---|
| Footer name | Text | `Footer()` | Use the same therapist name as the header. |
| Profession and location | Text | `Footer()` | Currently “Therapist · Your City”. |
| Service format | Text | `Footer()` | Currently “Online and in-person sessions”. |
| Contact email | Email | `Footer()` | Currently `hello@yourpractice.com`. |
| Privacy/contact link label and URL | Text + URL | `Footer()` | Currently points to `#contact`; replace if a privacy page exists. |
| General-information disclaimer | Text | `.footer-note` in `Footer()` | Review for the therapist’s location and professional requirements. |

## Image fields

The `photos` object currently defines these image slots:

| Key | Used in | Current role |
|---|---|---|
| `portrait` | Hero | Therapist portrait |
| `approach` | About section | Therapy room / setting |
| `room` | Contact section | Comfortable room image |
| `nature` | Reflection banner | Wide landscape image |
| `detail` | FAQ / practical information | Quiet private-space image |
| `consultation` | Consultation section | Teleconsultation image; currently in `public/images/teleconsultation.png` |

When an image is changed, update the corresponding `alt` text in `App()` as well. Dashboard uploads should be stored in a public or media location and the saved URL/path assigned to the matching image field.

## Suggested dashboard data model

```js
{
  therapist: {
    name: "Your Name",
    profession: "Therapist",
    location: "Your City",
    email: "hello@yourpractice.com",
    phone: "",
    bookingUrl: "",
    serviceFormat: "Online and in-person sessions",
    hero: {
      eyebrow: "THERAPY · YOUR CITY / ONLINE",
      headline: "Make room for yourself.",
      description: "A steady, compassionate space...",
      ctaLabel: "Schedule a first conversation",
      ctaUrl: "#contact",
      image: "/images/portrait.jpg",
      imageAlt: "Therapist portrait"
    },
    about: {
      eyebrow: "A little about this space",
      heading: "Therapy, at your pace.",
      image: "/images/therapy-room.jpg",
      points: [
        { title: "Curious, not judgmental", body: "..." },
        { title: "Working together", body: "..." }
      ]
    },
    values: [{ title: "...", description: "..." }],
    services: [{ title: "...", description: "...", ctaLabel: "Ask about support", ctaUrl: "#contact" }],
    reflection: { image: "/images/landscape.jpg", caption: "..." },
    consultation: {
      image: "/images/teleconsultation.png",
      heading: "Consultation",
      description: "...",
      ctaLabel: "Schedule a consultation",
      ctaUrl: ""
    },
    contact: { heading: "...", description: "...", responseTime: "...", image: "/images/contact-room.jpg" },
    faqs: [{ question: "...", answer: "..." }],
    practicalInfo: {
      sessionType: "Individual therapy",
      sessionLength: "50 minutes",
      format: "Online / in person",
      fees: "",
      insurance: "",
      credentials: "",
      image: "/images/private-space.jpg"
    },
    privacyUrl: ""
  }
}
```

Replace sample content and placeholders with information confirmed by the therapist before publishing. In particular, verify service descriptions, credentials, fees, location, session format, booking links, privacy information, and response-time statements.
