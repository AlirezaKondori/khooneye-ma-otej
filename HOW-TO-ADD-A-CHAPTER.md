# How to add a chapter (7 months, 8 months, …)

Every chapter is just a block of text in **`content.js`**. You never touch HTML.
The home page turns each block into an open door automatically, and the
tap-through page (`chapter.html?m=7`) builds itself from it.

## 1. Copy the 6-month block

In `content.js`, find `chapters: [`. Copy the whole `{ months: 6, … },` block
(from `{` to the matching `},`) and paste it right after it.

## 2. Change it for month 7

```js
{
  months: 7,                       // ← the important one
  emoji: "🎄",
  title: "7 months of us",
  titleFa: "۷ ماهِ ما",
  opensOn: "2027-01-06",           // optional: door stays 🔒 until this day
  envelopeLabel: "For Saba ❤️",
  envelopeLabelFa: "برای سبا",
  momentsTitle: "This month",      // small label above each moment
  moments: [
    { month: "December", monthFa: "دسامبر",
      title: "…", text: "…", photo: "m7-december.jpg" },
    // as many moments as you like: 1, 3, 6…
  ],
  letter: {
    greetingFa: "عزیزِ دلم",
    paragraphs: [ "First paragraph…", "Second paragraph…" ],
    signoff: "Always yours,",
    name: "Alireza",
  },
},
```

Farsi numerals, if you need them: ۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹

## 3. Add the photos

Put them in `/images/` with the names you used (see `images/README.md` for how to shrink them).

## 4. Check it before she does

- Open `chapter.html?m=7&preview` to read through it even while it's still locked.
- Open the home page with `?preview` (e.g. `…/khooneye-ma-otej/?preview`) to see every finished door unlocked.
- Then commit and push. GitHub Pages updates in about a minute.

## How the doors work

- A month with a chapter block **and** no `opensOn` (or an `opensOn` in the past) is an open door.
- A month with a chapter block whose `opensOn` is in the future shows 🔒 "Opens Jan 6, 2027".
- A month with **no** block yet shows 🔒 "Opens …" before its date and "Coming soon ❤️" after it, so you've got a gentle buffer if you're late.
- Locked doors are shown up to 1 year. After that, each new chapter you add gets its own door (13, 14, …).
- The date of each door comes from `anniversary` at the top of `content.js` (June 6, 2026, 9:30 PM Vancouver).

## A chapter that lives somewhere else

Like the 5-month card: give it a `url` and nothing else is needed.

```js
{ months: 5, emoji: "💌", title: "5 months", titleFa: "۵ ماهِ ما", url: "https://…" },
```

## Other quick edits

| I want to… | Edit in `content.js` |
|---|---|
| Add a reason to the jar | add a line to `reasons` |
| Add an "Open when…" letter | add a block to `letters` |
| Add a timeline event | add a line to `story` |
| Add a place to the map | add a line to `places` (lat/lng from Google Maps: long-press a spot) |
| Tick off a bucket-list item for good | set `done: true, doneDate: "…"` |
| Add a nickname card | fill in one of the empty `words` slots |
| Remove the Jefferson card | delete the block between the `---- Jefferson ----` comments |
| Show "Song of the month" | add songs to `songs: [ ]`; the section appears by itself |
