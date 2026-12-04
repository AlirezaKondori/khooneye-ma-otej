# Photos for Khooneye Ma 📸

Drop photos into this folder with **exactly** these names (lowercase, `.jpg`).
Any photo that's missing shows a soft heart placeholder, so add them whenever.

Before uploading, shrink them for phones (≤ ~400 KB, ≤ 1400 px wide). See the bottom of this file.

## Home page
- [ ] `hero.jpg`: a favorite photo of us (portrait works best)

## Chapter: 6 months (one per moment)
- [ ] `june.jpg`: Two words, then one question
- [ ] `july.jpg`: Fireworks at English Bay
- [ ] `august.jpg`: August (still to write!)
- [ ] `september.jpg`: My new wallpaper (her birthday, Breka)
- [ ] `october.jpg`: Superman & Superwoman
- [ ] `november.jpg`: Movie night, our way

## Our Story (timeline)
- [ ] `story-2019.jpg`: We met
- [ ] `story-2021.jpg`: Graduation & college
- [ ] `story-cypress.jpg`: You told me (Cypress Village pop-up)
- [ ] `story-first-date.jpg`: Our first date
- [ ] `story-june6.jpg`: Will you be my girlfriend? (Lonsdale Quay)
- [ ] `story-6months.jpg`: Six months

## Our Places (map pins + list)
- [ ] `place-ambleside.jpg`
- [ ] `place-lonsdale.jpg`
- [ ] `place-cypress.jpg`
- [ ] `place-oxford.jpg`
- [ ] `place-seymour.jpg`
- [ ] `place-englishbay.jpg`
- [ ] `place-breka.jpg`

## Optional gallery (home page, "A few more of us")
- `gallery-1.jpg`, `gallery-2.jpg`, …: also add each name to `gallery: [ ]` in `content.js`.

## Future chapters
Name them however you like (e.g. `m7-december.jpg`) and use those names in `content.js`.

---

## Shrinking photos

**Easiest (Mac, no installs):** put the originals in a folder called `originals/` next to this one, then from the repo folder run:

```bash
./tools/resize.sh originals images
```

It makes each photo at most 1400 px wide and saves it as a JPEG of about 300–400 KB, keeping the same file name (`.jpeg`, `.png` and `.heic` become `.jpg`).

**One photo by hand on a Mac:**
```bash
sips -Z 1400 -s format jpeg -s formatOptions 72 photo.jpg --out images/june.jpg
```

**From iPhone:** Photos → Share → Options → turn off "All Photos Data". Or use any "compress photo" app, aiming for under 400 KB.

Check that a photo shows up right by opening the page; a heart placeholder means the name doesn't match.
File names are case-sensitive on GitHub Pages: `June.JPG` ≠ `june.jpg`.
