# Romantic dinner invitation

Open `index.html` in a browser to preview. All your words live in `content.js`.

## Edit your details
Open `content.js` in a plain text editor (Notepad, or TextEdit after choosing Format > Make Plain Text; VS Code is nicer).
- Names and anniversary: `personal`
- Letters and secret notes: `opening`
- Photos and captions: `memoryLane`
- Cards: `loveCards` (add or remove lines)
- Date, time, venue, map link, countdown: `dinner`
- Final messages and reply button: `finale`
- Song and volume: `music`

`date` and `time` are what your partner reads. `countdownDateTime` drives the timer, so change both together.

If the page says content.js could not be read, a quote or comma is missing near your last change. A quote mark inside quoted text also breaks it: use backticks around that text instead.

## Replace the photos
1. Export each photo as JPG. iPhone photos are often HEIC: in Photos on a Mac use File > Export, or email the photo to yourself and choose a smaller size.
2. Resize to about 1400 px on the long side (under roughly 400 KB) so it loads fast. squoosh.app does this in the browser and keeps the file on your device.
3. Name them `memory-01.jpg`, `memory-02.jpg`, ... and put them in `assets/photos/`, replacing the placeholders.
4. Names are case sensitive online: `Memory-01.JPG` is not `memory-01.jpg`.
5. For more photos, copy a `{ ... },` block in `memoryLane.memories`.

Portrait photos fit best; others are cropped in the scrapbook and shown whole when tapped.

## Add music
Put an MP3 in `assets/audio/` named `romantic-music.mp3` (or change `music.fileName`). Use music you have the right to share. It starts only after "Open Your Letter". Without a file, the site works silently. On iPhone, the silent switch may mute it.

## Publish for free

**Privacy first:** anyone who has the link can see your photos. The site asks search engines not to list it, but it is not password protected. On GitHub Pages with a free account the repository is public too, so Netlify is the more private choice.

### Netlify (easiest)
1. Go to https://app.netlify.com/drop and sign up or log in, so the site stays online.
2. Drag the whole `romantic-dinner` folder onto the page.
3. You get a link such as `https://something-random.netlify.app`.
4. To pick a nicer name: your site's settings > change site name, e.g. `a-note-for-you`.
5. After edits, open the site's Deploys tab and drag the folder in again. The link stays the same.

### GitHub Pages
1. Create an account at https://github.com and a new public repository.
2. Choose "uploading an existing file" and drag in the contents of the folder (`index.html` must be at the top level). Commit.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute or two your link appears there: `https://USERNAME.github.io/REPOSITORY/`.

## Share it
Copy the link and send it by message, or turn it into a QR code and tuck it into a real card. Before sending, open the link on your own phone and go through every scene, with sound on.

## Good to know
- There is no server, so you are not notified when your partner taps "Yes". The "Tell me" button on the last screen lets them send you a message. With `openWhatsAppOnYes`, WhatsApp opens by itself with the message ready, and they still press send. The number is visible in the site's files.
- Fonts come from Google Fonts; if they cannot load, similar system fonts are used.
