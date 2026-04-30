# Little Nest — Landing Page

Astro 4 + Tailwind v4 static site. Deploy: `npm run build` → drag `dist/` to Netlify.

## Commands

| Command | Action |
|---|---|
| `npm install` | Install deps |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview build locally |

## Asset swap list (before launch)

All placeholder images use `picsum.photos/seed/...`. Swap by replacing `<img src>` with the real file in `public/images/`. Match filename to `data-placeholder` attribute.

| data-placeholder | Target file | Prompt |
|---|---|---|
| `hero` | `public/images/hero.jpg` | mother in her 30s handing infant to female caregiver in her late 20s, warm late-afternoon golden hour light, soft indoor setting with linen curtains, shallow depth of field, film grain, editorial magazine style, no faces fully visible, hands and gesture are the subject |
| `founder` | `public/images/founder.jpg` | warm portrait of woman in her 30s, natural linen shirt, soft smile, golden hour window light, editorial not corporate, Fujifilm 400H aesthetic |
| `littlenest-nanny-1` | `public/images/nanny-1.jpg` | same treatment as founder — warmth, editorial, no corporate feel |
| `littlenest-nanny-2` | `public/images/nanny-2.jpg` | same treatment as founder |
| `fullbleed` | `public/images/fullbleed.jpg` | caregiver reading picture book to toddler on sunlit floor, Montessori wood toys nearby, shot from behind/side, faces not central, 35mm film look, warm amber and cream palette |

OG image: 1200×630, hero composition cropped + "Little Nest" wordmark bottom-left, Fraunces italic. Place at `public/og-image.jpg`.

## Before publishing checklist

- [ ] Replace all `<!-- TODO: real testimonial -->` blocks with real client quotes
- [ ] Swap Formspree endpoint: find `XXXXXX` in `Kontakt.astro`, replace with your form ID
- [ ] Rewrite founder copy in your own voice (search `TODO: Founder copy`)
- [ ] Confirm Instagram handle is `@littlenestbabysitting_`
- [ ] Swap all placeholder images (see table above)
- [ ] Confirm domain for OG tags (`littlenest.rs` assumed — check `Base.astro`)
- [ ] Test WhatsApp FAB opens correctly on mobile
- [ ] Test form submission via Formspree
