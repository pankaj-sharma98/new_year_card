# For Akanksha — New Year 2027

A luxury, cinematic, mobile-first New Year surprise website built with plain HTML, CSS and JavaScript.

## Run locally
1. Extract the project folder.
2. Open `index.html` in a browser, or use VS Code's Live Server extension.
3. Scroll through the letter, rooms and final wish. Tap each room to open its note.

## Personalise before sharing
- In `index.html`, edit the letter and footer text.
- In `script.js`, replace the starter room copy with your real memories, promises and reasons.
- Add your photos in an `images/` folder and build a memory gallery if you want to include pictures.
- Add a licensed ambient audio file and wire it to the sound button if desired. Audio should remain opt-in.
- Test on a phone before sharing the link.

## Deploy
- GitHub Pages: push the files to a GitHub repository, then go to Settings → Pages → deploy from the `main` branch and `/ (root)`.
- Netlify: drag the extracted folder into Netlify Drop, or connect the GitHub repository.
- Share the HTTPS URL privately with Akanksha.

## Suggested next upgrades
1. Add a real photo gallery with captions.
2. Add a custom countdown to your next meeting (only if you have a date).
3. Add a hidden final message revealed by a password or heart button.
4. Add subtle background music with a clear play/pause control.


## Personal photos added
The `images/` folder contains six photos supplied for this project. They are displayed in the personal gallery section. Replace captions in `index.html` if you want to add dates or private nicknames.


## First-meeting keepsake
A timeline keepsake has been added for **20 September 2021**, phrased as a tentative date because it is not confirmed. Update the date and wording in `index.html` if you later verify it.


## Cinematic interaction update
Added a full-screen envelope-opening intro, animated envelope and wax seal, decorative orbital graphics, scroll progress line, and chapter navigation dots. The site remains a normal scrollable page and is designed mobile-first.


## Final letter scene
Added a final full-screen letter reveal with a paper-unfold animation, falling rose petals, typewriter-style personal message, signature reveal, and close/Escape controls.


## Phone-ready version
- The layout has a dedicated small-screen pass for iPhone and Android, including touch targets, responsive typography, photo grid, modal sizing, landscape handling and reduced-motion support.
- Added a web app manifest, icon and service worker. After deployment to HTTPS, the site can be added to a phone's home screen and its core files can be cached.
- To share with Akanksha, deploy the folder to GitHub Pages or Netlify and send her the HTTPS URL. Opening `index.html` from a ZIP/file manager is not the same as sharing a hosted website.
- iPhone: open the HTTPS link in Safari → Share → Add to Home Screen.
- Android: open the HTTPS link in Chrome → menu (⋮) → Add to Home screen / Install app.
