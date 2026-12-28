# Project memory

## Product intent & audience

- Single-page marketing site for **Daksh Enterprises**, consumer brand **Oxycool Water** (packaged drinking water + water supply services).
- Serves retail shops, commercial establishments, wholesale distributors, offices, and individual customers; dual wholesale/retail focus.
- Primary goals: convey premium/trustworthy brand, drive enquiries via form and WhatsApp.
- Framework: Vite + React (per established setup); single-page with section navigation.

## Brand personality & voice

- Fresh, trustworthy, professional, premium — international bottled-water brand feel.
- Company name "DAKSH ENTERPRISES" stays prominent; "OXYCOOL WATER" is the primary consumer-facing brand.
- Hero tagline: "PURE HYDRATION. EVERYDAY TRUST." used as established anchor copy.

## Visual design & UX direction

- Aqua palette: Ocean Blue #087FC3, Deep Navy #06345B, White #FFFFFF, Aqua Cyan #39D9E8, Light #EAF8FF.
- Modern/minimal: large typography, generous white space, glassmorphism cards, smooth blue gradients, water photography.
- Motion vocabulary: ripple effects, floating droplets/bubbles, animated bottle entrance, scroll-triggered fade-ins, staggered text, parallax water background, hover effects on cards, animated buttons, subtle cursor interaction. Must stay smooth/lightweight on mobile.
- Section structure: Hero → About (split layout) → Products (4 packaging categories with Enquire buttons) → Services (4 animated cards) → "The Oxycool Advantage" icon grid → Supply process timeline (Enquiry → Discussion → Confirmation → Supply → Satisfaction) → Contact + enquiry form → Footer.
- Mobile-first responsive, semantic HTML, optimized image loading.

## Decisions, constraints & rationale

- Real contact details now live across contact section, footer, and WhatsApp links: phone +91 7208573214, email jyotipatil4343@gmail.com, address 131/ Lottery House, near SMG School, Diva East. WhatsApp uses the same phone number.
- Product sizes/prices intentionally shown only on enquiry; cards remain placeholders until client supplies packaging details.
- Enquiry form submissions persist to a database (Supabase), with success/error feedback; no credentials in code or memory — stored in secure env/config.
- No invented facts: no capacities, prices, specs, certifications, mineral claims, purity guarantees, lab testing, or statistics counters (counters deferred until verified figures exist).
- Enquiry form fields: Name, Mobile, Email, Requirement Type, Message.
- Global tooling/style conventions (JSX + Tailwind + lucide-react, `@/` alias, no extra UI packages) are defined in `.bolt/prompt` and followed.

## Open questions & assumptions

- Awaiting product packaging sizes/capacities and any pricing.
- Awaiting verified business figures if stats counters are to be added.
- Assumption: enquiry volume is low enough that DB-backed form (no backend API layer beyond Supabase client) suffices.