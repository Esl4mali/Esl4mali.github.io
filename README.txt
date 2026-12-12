Eslam Ali — portfolio site, GitHub Pages copy
=============================================

Contents
--------
site/                 The built website. This folder is what goes into the GitHub repository.
portfolio-admin.html  The control panel. Open it locally once to do the first upload, then you
                      can always open the same panel at  <your-site>/admin/  from any device.
README.txt            This file.

One-time publish (about 3 minutes)
----------------------------------
1. Open portfolio-admin.html in Chrome (double-click it).
2. Create a GitHub token: github.com -> Settings -> Developer settings ->
   Personal access tokens -> Tokens (classic) -> Generate new token (classic)
   -> tick "repo" -> Generate -> copy the token.
3. Paste the token in the panel, repository = Esl4mali/Esl4mali.github.io, branch = main.
4. Tab "رفع الموقع" -> choose the folder  site/  -> upload.
5. GitHub -> repo -> Settings -> Pages -> Source: Deploy from a branch, Branch: main / (root) -> Save.
6. Wait ~1 minute: https://esl4mali.github.io

After that
----------
Open  https://esl4mali.github.io/admin/  to add or remove project images. The token is
remembered in that browser only. Nothing else needs a computer: phone works too.

Notes
-----
- Pages is static, so the panel writes straight to the repository through the GitHub API.
  Every save is a commit; the site updates about a minute later.
- Added photos are converted to WebP (max 1600px) before upload to keep the site fast.
- data/content.json holds all the text and the image order. The panel edits it for you.
