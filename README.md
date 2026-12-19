# बालगीत अंगण: Marathi & Hindi songs for kids

Songs play on your page through YouTube's official embedded player. Nothing is downloaded or re-hosted.

## Files
- `index.html`: the portal
- `songs.js`: the song list; this is the only file you need to edit

## Add songs
1. Open `songs.js` and paste a YouTube link into `yt:''` for any song. Prefer the label's or artist's official channel.
2. Or open the site, tick **पालक मोड**, paste links, press **जतन करा**, then press **songs.js कॉपी करा** and replace `songs.js` with the copied text.
3. Songs with no link stay in the list as "लिंक हवी" and are left out of the player.

## Host it for free
- **GitHub Pages:** create a repo, upload both files, then go to Settings > Pages and deploy from the main branch.
- **Netlify:** drag the folder onto app.netlify.com/drop.

Opening `index.html` straight from disk (file://) may stop the YouTube player from working, so test it on a hosted URL or a local server, e.g. `python -m http.server`.

## Notes
- Some videos have embedding turned off by their owner. The player says so and skips to the next song; use another (official) link for that song.
- YouTube requires its player to stay visible, so it appears as a small screen in the player card.
- The new rhymes are read aloud by the browser's own voice. Marathi or Hindi voices depend on the device; Android and Chrome usually have them.
