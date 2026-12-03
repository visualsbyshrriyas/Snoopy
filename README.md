# Snoopy Crush Gift Website

## 1. Add your files (all optional, the site works without them)
Put these in `images/` (PNG, any size, transparent background looks best):
`snoopy-welcome.png`, `snoopy-gift.png`, `snoopy-letter.png`, `snoopy-flowers.png`, `snoopy-music.png`, `snoopy-memories.png`, `snoopy-final.png`
Photos for the memories page: `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg`
Optional song cover: `song-cover.jpg`
Song: `audio/song.mp3` (use a track you have the right to use)
Missing images automatically show `placeholder.svg`. File names must match exactly, including lowercase.

## 2. Edit your text
Open `script.js` and change the `CONFIG` block at the top. Keep the quotes. Use `\n` for a new line inside a message.
To add more photos, copy a `{ img, caption }` line in `memories`.

## 3. Run locally in VS Code
1. Install VS Code, then File > Open Folder > `snoopy-crush`.
2. Install the "Live Server" extension.
3. Right-click `index.html` > Open with Live Server.
(Double-clicking `index.html` also works.)

## 4. Publish free on GitHub Pages
1. Create an account at github.com, then click New repository. Name it `snoopy-crush` and choose Public.
2. Click "uploading an existing file", drag in everything inside the folder (index.html, style.css, script.js, images, audio), then Commit.
3. Go to Settings > Pages. Under Branch choose `main` and `/ (root)`, then Save.
4. After 1 to 2 minutes your link appears: `https://YOUR-USERNAME.github.io/snoopy-crush/`
Tip: do not share the link publicly if you use copyrighted Snoopy art.

## Troubleshooting
- Image not showing: check the exact file name and folder.
- Song not playing: check it is `audio/song.mp3`, and tap play (phones block autoplay).
- Changes not appearing online: wait a minute and hard refresh.

## Latest refinements
- Gift tile uses `images/welcome.png`; letter tile uses `images/letter.png`.
- Gift box opens and `images/gift.png` (gift.jpeg with its background removed) rises out of it.
- Song page shows a CD (`images/cd.svg`) next to running lyrics. Paste your lyrics in `CONFIG.lyrics` in `script.js`:
  plain lines scroll evenly across the song, or start every line with a time like `[0:23] your line` for exact sync.
