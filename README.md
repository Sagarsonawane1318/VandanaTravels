# Vandana Travels

Landing page for a car rental and travel service in Nashik. Next.js (App Router), TypeScript, Tailwind CSS 4, Motion and React Three Fiber.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint |

## Before launch

1. **Contact numbers and domain:** set them in `.env.local` or your host's environment settings (see `.env.example`), then rebuild. The WhatsApp number has a default in `src/config/contact.ts`; the environment variable overrides it.
2. **Fleet:** `src/data/vehicles.ts` is sample content with stock photos. Replace it with real vehicles. `seats`, `luggage`, `transmission` and `fuel` appear on cards once filled in; add them only when verified.
3. **Map:** it is a Google Maps search for "Bali Mandir, Nashik". Check the pin, or set your own Google Business links.
4. **Legal pages:** `/privacy` and `/terms` describe how the site works today. Have the business review them and add its rental terms.

## Where things live

| Path | Contents |
| --- | --- |
| `src/config` | Business name, address, contact details |
| `src/data` | Vehicles, services, FAQs, navigation |
| `src/components/sections` | One file per page section |
| `src/components/3d` | The hero car, usable on its own |
| `src/lib/enquiry.ts` | Decides where an enquiry goes |
| `src/app/globals.css` | Colours, fonts and design tokens |

## Enquiries

The form validates with Zod, builds a message and opens WhatsApp. Nothing is stored. `POST /api/enquiry` is a stub for a future backend: it validates and returns 501. To use it, add delivery and rate limiting in `src/app/api/enquiry/route.ts`, then call it from `submitEnquiry()`.

## The 3D car

`public/models/hyundai-aura.glb` (1.9 MB, about 128,000 triangles, Meshopt compressed). To swap it, export a GLB with the front facing +Z, wheels resting on Y = 0 and dimensions in metres, save it in `public/models` under a new name (models are cached for 30 days) and update `CAR_MODEL_URL`. Repainting (`restyle()` in `CarModel.tsx`) matches material names and wheel nodes are found by name (`WheelFrontL` and so on), so a different model simply keeps its own look and still wheels.

The still image shows first. The live scene replaces it after page load, and does not run with reduced motion, data saver, no hardware WebGL2, or low memory or CPU. Phones get a lighter version. If you change the car, replace the stills in `public/images/hero` too.

## Asset licences

- **3D model:** [2021 Hyundai Aura (With Textures)](https://sketchfab.com/3d-models/2021-hyundai-aura-with-textures-8704d4b199ed4f878b87f4af34c38f79) by [ShreyanshChaurasia_13](https://sketchfab.com/shreyanshchaurasia13), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modified: materials changed, edge lines and duplicate faces removed, simplified, wheels separated. Attribution is required and appears on `/terms`; keep it while the model is in use.
- **Photographs:** [Pexels licence](https://www.pexels.com/license/). They show third-party car brands and identifiable people, so replace them with your own photos where possible.
- **Hero stills:** rendered from this project's own 3D scene.
