# Logu Home Services

**Any brand. Fixed at home.**

A mobile-first website for requesting home appliance repairs in Bengaluru and nearby service markets. Visitors can choose a city, explore six repair services and prepare a visit request with their preferred time.

Built with React, TypeScript and Vite. The production build generates static HTML for Home, Services, About, Contact and each appliance page. No database or application server is required.

## Run locally

Use Node.js 24 and npm. From a fresh checkout, run the following commands.

```sh
git clone https://github.com/LOGANATHANTECH/logu-appliance-repair.git
cd logu-appliance-repair
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/) or the address Vite prints if that port is busy. If you already have the project, start in the folder containing `package.json` and skip the clone step.

## Customize the business

Edit the `site` object in [src/siteData.ts](src/siteData.ts). The development server reloads changes automatically. Rebuild and redeploy to update the live site.

| Field | What it controls |
| --- | --- |
| `name`, `accent` | Business name and primary accent color |
| `cities` | City choices. The first city is the default and appears in the homepage title. |
| `phone` | Call link on the Contact page. Include the country code, such as `+91` for India. |
| `whatsapp` | Destination for repair requests. Use the country code and number as a string of digits without spaces or a plus sign. |
| `headline`, `intro`, `about` | Homepage and About copy |
| `scenes` | Repair photos, captions and marker positions as percentages |
| `services` | Appliance pages, service cards and booking choices |
| `steps`, `faq` | Repair process and common questions |

All values in this file are public. Keep credentials and private customer information out of it.

### Add an appliance

1. Put the product image in [public/](public/).
2. Add a row to `services` using a unique URL slug, display name, common issues and image path. For example, with a file named `dryer.webp`, use the following row.

   ```ts
   ['dryer', 'Clothes dryer', 'No heat, long cycles or unusual noise', '/dryer.webp'],
   ```

3. Visit `/services/dryer/` and check the image and booking selection. The next build generates the page automatically.

New appliances use [RepairDetails](src/components/RepairDetails.tsx) automatically. For a custom layout, create `src/pages/services/dryer.tsx` using the exact slug. Export a default component that accepts `ServiceProps`. See [washing-machine.tsx](src/pages/services/washing-machine.tsx) for a photo override.

## How visit requests work

Homepage bookings start with an empty appliance field. Individual service pages preselect the matching appliance. Customers describe the issue, enter their locality and preferred time, then review the request.

- **Preview mode** — With `whatsapp` empty, customers can copy the request. Nothing is sent automatically.
- **WhatsApp mode** — With a number configured, the site opens a prefilled WhatsApp message. Customers must send it themselves.

**The preferred time is a request.** The team confirms availability by replying. The website does not store bookings or reserve time slots. The selected city is remembered in browser session storage.

## Build and test

Run these commands in the first terminal.

```sh
npm run build
npm run preview -- --port 4173 --strictPort
```

Open [localhost:4173](http://localhost:4173/) to inspect the production build. Keep the preview running and use a second terminal in the project folder for the browser tests.

```sh
npm test
```

The [Playwright test](test.mjs) checks generated pages at mobile and desktop widths, the request form, clipboard feedback and carousel controls. It expects Chromium at `/usr/bin/chromium`, a free preview port of `4173`, and the default demo content with `whatsapp` empty. Update its fixtures if you change cities, appliance names, carousel images or the booking mode.

## Deploy

1. Verify the service areas and configure the business phone and WhatsApp number.
2. Set the hosting provider to Node.js 24, run `npm ci` to install dependencies and use `npm run build` as the build command.
3. Publish **only `dist/`** at the domain root. The site uses root-relative URLs. The `.ssr/` directory is an intermediate build artifact.
4. Open a service URL directly, such as `/services/tv/`, and verify that the WhatsApp draft targets the correct business number.

## Code guide

| File | Responsibility |
| --- | --- |
| [src/App.tsx](src/App.tsx) | Route selection, city state and booking defaults |
| [src/pages/](src/pages/) | Home, Services, About, Contact and the missing-page fallback |
| [src/pages/services/](src/pages/services/) | One file per appliance, matched by URL slug |
| [Layout](src/components/Layout.tsx) | Navigation, footer, repair steps and common questions |
| [PageHero](src/components/PageHero.tsx) | Shared introduction for About, Contact and appliance pages |
| [ServiceGrid](src/components/ServiceGrid.tsx) | Appliance cards for Home, Services and related repairs |
| [src/components/Showcase.tsx](src/components/Showcase.tsx) | Homepage carousel, swipe controls and reduced-motion behavior |
| [src/components/Booking.tsx](src/components/Booking.tsx) | Visit form, request summary and WhatsApp handoff |
| [src/components/Picker.tsx](src/components/Picker.tsx) | Custom city and appliance dropdowns |
| [src/style.css](src/style.css) | Responsive layouts, colors, animations and interaction states |
| [src/main.tsx](src/main.tsx) | Browser entry point and React hydration |
| [src/server.ts](src/server.ts) and [render.mjs](render.mjs) | Build-time rendering and page metadata |
