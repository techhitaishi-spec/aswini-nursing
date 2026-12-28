# Aswini College of Nursing

Website for Aswini College of Nursing, Guntur, part of the SIMS Group. Built with Next.js, React and plain CSS. It is a separate project: nothing here changes the other SIMS college websites.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Vercel needs no special settings.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, menu and dropdowns | `src/data/site.ts` |
| News and events | `src/data/news.ts` |
| Classrooms, labs and other facilities | `src/data/rooms.ts` |
| Photo captions | `src/data/photo-catalog.json` |
| Which photos appear in the gallery | `src/data/photos.ts` |
| Page text | `src/app/<page>/page.tsx` |
| Colours, fonts and text sizes | top of `src/styles/base.css` |
| Results and placement PDFs | `public/files` |

## Photos

Site photos came from the college's previous website. The originals are not stored here. To add one, list it in `photo-catalog.json` and run `npm run photos -- /path/to/originals`.

## Old addresses

Links to the previous website's `.php` pages open the matching new page. The list is in `next.config.ts`.

## Enquiry forms

Forms check every field. To deliver them by email, set the values from `.env.example` in Vercel (Settings, Environment Variables). Until then the visitor is told plainly that nothing was sent, and is offered a ready-written email instead.

## Checks

```bash
npm run typecheck
```

```bash
npm run test:site -- http://localhost:3000
```
