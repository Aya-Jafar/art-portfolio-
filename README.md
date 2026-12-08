# Aya Jaffar — Portfolio Website

A static, client-side portfolio site built with Nuxt. No server or database: all content lives in one file.

## Run it on your computer

You need Node.js 20 or newer.

```bash
cd ~/Desktop/aya-jaffar-portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

- **Paintings, titles, your email and Instagram:** `app/data/artworks.ts`
- **Images:** `public/artworks/` (the file name must match the `slug` in `artworks.ts`)
- **Artist statement:** `app/components/ArtistStatement.vue`
- **Colors and fonts:** `app/assets/css/main.css`

To add a painting, put the image in `public/artworks/`, for example `my-new-painting.jpg`, then add
`{ slug: 'my-new-painting', title: 'My new painting', alt: 'A short description of the painting' }`
to the `artworks` list.

## Publish it

```bash
npm run generate
```

This creates a static site in `.output/public`. Upload that folder to any static host, such as
Netlify, Vercel, Cloudflare Pages or GitHub Pages.
