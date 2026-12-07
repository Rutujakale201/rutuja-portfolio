# Rutuja Kale - Portfolio

Responsive black-theme portfolio in plain HTML, CSS and JavaScript.
No installation needed: double-click `index.html` to open it.

## Already added
- Your photo: `images/me.jpg`
- Your resume (both "Download resume" buttons): `resume.pdf`
- Your skills, education, certifications and 4 projects from your resume

## Update later
- Photo: replace `images/me.jpg` (keep the same name).
- Resume: replace `resume.pdf` (keep the same name).
- Project images: `images/project2.jpg`, `project3.jpg`, `project4.jpg` are simple illustrations for each project. To use your real screenshots, replace them with your own images using the same file names (16:10 shape looks best).
- Project buttons: in `index.html`, each project has "Live demo" (change `href="#"` to your deployed website link) and "Source code" (change the `href` to that project's GitHub repository link).
- Text, skills and contact details: edit `index.html`.
- Contact form (see "Contact form setup" below).
- Colors: the `[data-theme="dark"]` block at the top of `style.css` (`--accent` is the amber color).

## Put it online for free
- Netlify Drop: go to app.netlify.com/drop and drag this folder in.
- GitHub Pages: upload the files to a repository and turn on Pages in settings.

## Contact form setup (do this once, 2 minutes)
The form sends the message to your Gmail automatically, without opening any email app.
1. Go to https://web3forms.com and enter `rutujakale043@gmail.com`.
2. Open the mail they send you and copy your Access Key.
3. In `script.js`, replace `PASTE_YOUR_ACCESS_KEY_HERE` with that key (keep the quotes).
4. Upload the site again. Now "Send message" delivers straight to your inbox.

"Send on WhatsApp" opens WhatsApp with the visitor's message ready for your number
(`WHATSAPP_NUMBER` in `script.js`). The visitor taps Send there. WhatsApp does not allow
a website to send messages by itself without a paid business account, so this is the closest free option.

Until you add the key, "Send message" opens the visitor's email app instead.
