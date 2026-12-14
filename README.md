# Dhwani and Jainam

Run npm ci and npm run dev. The development server prints the four local links: rose (all events), lavender (Sangeet and wedding), marigold (Phoolon ki Holi and wedding), and jasmine (wedding only).

Run node test.cjs to build and check each audience. Deploy with npm run build and publish dist. Vercel clean URLs serve one prefiltered HTML file per link. The home page and 404 contain no schedule. Anyone with a forwarded link can see its events. Keep the source repo private because events.cjs contains the complete schedule.
