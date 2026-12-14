# Dhwani and Jainam

Run npm ci and npm run dev. Set INVITE_KEY to a 64-character random hex string in .env.local or the hosting environment. Keep the same key to preserve guest URLs. The development server prints the four local links. Never publish the key or link list.

Run node test.cjs to build and check each audience. Deploy with npm run build and publish dist. Vercel clean URLs serve one prefiltered HTML file per link. The home page and 404 contain no schedule. Anyone with a forwarded link can see its events. Keep the source repo private because events.cjs contains the complete schedule.
