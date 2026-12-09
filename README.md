# How Agents Investigate — ICLR 2027 Workshop website

Static single-page site (plain HTML/CSS/JS, no build step), ready for GitHub Pages.

```
index.html               all page content
assets/css/style.css     styles
assets/js/main.js        nav, scroll effects, hero animation
assets/img/speakers/     speaker photos   (e.g. danqi_chen.jpg)
assets/img/organizers/   organizer photos (e.g. thong_nguyen.jpg)
.nojekyll                tells GitHub Pages to serve files as-is
```

## Preview locally

```bash
cd website
python3 -m http.server 8000
# open http://localhost:8000
```

## Photos

Drop a square image (about 400×400) named as in `index.html`
(for example `assets/img/speakers/yu_su.jpg`). Until a file exists, the card shows initials.

## Before going public

- [ ] Remove the `DRAFT · not for distribution` banner (top of `<body>` in `index.html`)
- [ ] Each speaker has confirmed in writing that they can be listed (two-workshop rule)
- [ ] OpenReview venue URL: hero button and the "Submission Site" paragraph (search for `TODO`)
- [ ] Shared workshop contact email (search for `TODO`)
- [ ] Confirm dates after the Dec 14 meeting and the exact workshop day once ICLR assigns it

## Deploy to GitHub Pages

**Option A: organization site** (URL `https://<org>.github.io/`)

1. Create a GitHub organization, for example `how-agents-investigate`.
2. Create a public repo named exactly `<org>.github.io`.
3. Push the *contents* of this folder to `main`:
   ```bash
   cd website
   git init && git add . && git commit -m "Initial workshop website"
   git branch -M main
   git remote add origin git@github.com:<org>/<org>.github.io.git
   git push -u origin main
   ```
4. In the repo, go to **Settings → Pages → Build and deployment**, set Source to *Deploy from a branch*, and choose `main` and `/ (root)`.

**Option B: project site** (URL `https://<user-or-org>.github.io/<repo>/`). Do the same steps with any repo name. All paths in the site are relative, so this works without changes.
