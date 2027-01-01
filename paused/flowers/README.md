# Paused bouquet

The site currently uses the original typewriter and note. This folder holds the
flower jar, local counter, and draft Vercel function outside the active routes.
The local count stays in the ignored file `.local/bouquet.json`.

To restore the local version, run these commands from the repository root.

```sh
git apply --check paused/flowers/enable.patch
cp -n paused/flowers/Bouquet.astro src/components/
cp -n paused/flowers/local-bouquet.mjs scripts/
git apply paused/flowers/enable.patch
npm run dev
```

If the patch check fails after other edits, use the patch as a guide to restore
the three changes manually. The patch enables the jar in production builds too.
Before publishing, connect Upstash Redis to the Vercel project and copy
`paused/flowers/flowers.js` to `api/flowers.js`. The live storage starts empty
and is independent of the local jar. The Vercel function has only been tested
with simulated database responses.
