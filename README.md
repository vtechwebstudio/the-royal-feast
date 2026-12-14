# The Royal Feast — Luxury Restaurant Portfolio Demo

A responsive, editorial-grade single-page restaurant website built with **React 18** (native ES Modules + `htm`, zero build tooling required) and modular **modern CSS**.

## Features & Sections

- **Home Hero**: Full-bleed candlelit dining room showcase with headline *"An Extraordinary Dining Experience"*, introduction, and **Explore Menu** / **Book a Table** calls to action.
- **About**: Restaurant heritage story, **Chef Julian Vance** introduction, and **The Velvet Salon & Dining Room** atmosphere showcase.
- **Menu**: Filterable courses (**All**, **Starters**, **Main Course**, **Desserts**, **Beverages**) with photography, descriptions, dietary indicators, and sample prices.
- **Gallery**: Responsive editorial grid with an accessible keyboard-navigable lightbox (`Esc`, Left/Right arrows).
- **Reservations**: Client-side validation for name, email, phone, date (disallowing past dates and Mondays), seating time, and guest count. Displays a transparent **Demo Request Preview** instead of falsely confirming a booking without a backend.
- **Contact & Footer**: Clearly marked placeholder address, placeholder phone/email, opening hours, and a WhatsApp inquiry button using a placeholder number.

## Running Locally

Start the included lightweight PowerShell static server from the project root:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then open `http://localhost:4173` in your browser. Any static file server (such as VS Code Live Server, `python -m http.server`, or `npx serve`) also works out of the box.
