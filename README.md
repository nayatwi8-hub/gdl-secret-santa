# GDL Secret Santa – Groupe SSCC Hadath

A small website with no accounts and no emails.

- `admin.html` – the organizer page (only for you). Type the names, add rules if needed, make the draw and send each person their own link.
- `index.html` – the page the guides see. Their link opens straight onto their page: they tap the gift and see who they are buying a present for.
- `style.css`, `santa.js` – the design and the shared code.
- `assets/` – the Guides du Liban and Groupe SSCC Hadath logos (all-white versions for the blue background) and the tab icon.

Each link holds only one person's result, scrambled, so nobody can see the whole draw, and nothing is stored on a server.

## Put it online

1. On github.com, create a new public repository, for example `gdl-secret-santa`.
2. Click "uploading an existing file", drag in everything inside this folder (not the folder itself), and click "Commit changes".
3. On netlify.com, choose "Add new project > Import an existing project > GitHub", pick the repository, leave the settings empty and click "Deploy".

## Send the links

1. Open `https://your-site.netlify.app/admin.html` on the phone you will send from.
2. Check the names, then press "Make the draw".
3. Press "WhatsApp" next to each name and send it to that person in a private chat.
4. Don't open the other people's links, or you will see their person.
