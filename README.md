# Dhwani and Jainam

React wedding invitation with an animated cover, three event pages, venue links and music.

## Run locally

Use Node.js 22 and npm. Run `npm ci` and then `npm run dev`. Open http://127.0.0.1:5173. Restart the server after editing the source.

## Deploy

Use the repository root as the working directory, `npm ci` for installation and `npm run build` for the build command. Publish the `dist` directory. The generated index.html embeds the artwork, music and scripts. Google Fonts and Maps use the network.

For GitHub Pages, publish the contents of `dist` using a Pages deployment workflow.
