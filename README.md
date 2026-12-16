# Divya Parikela portfolio

## Structure
portfolio/
  index.html
  css/style.css
  js/script.js
  assets/        (put profile.jpg here)
  README.md

## Run locally
Unzip, then double-click index.html. Or run `python -m http.server 8000`
in this folder and open http://localhost:8000

## Personalise (in index.html)
- Photo: replace the avatar div with the <img> shown in the comment above it.

## Deploy with GitHub Pages
1. Create a public repository on GitHub.
2. Upload the CONTENTS of this folder, so index.html is at the top level.
3. Settings > Pages > Deploy from a branch > main, /(root) > Save.
4. Wait a minute or two for the link to appear.

## Deploy with Netlify
Sign in, choose "Add new project" > "Deploy manually", and drag this folder in.

## Contact form
It opens the visitor's email app with the message filled in. It does not send
by itself. For direct delivery, connect a form service such as Netlify Forms.
