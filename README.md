# Jordan River Chamber Orchestra website

Static site for jordanriverchamberorchestra.org. Jordan River Chamber Orchestra is an artistic organization of the Cultural Arts Society of West Jordan, a 501(c)(3) nonprofit organization.

Plain HTML and CSS with one small script for the home page banner. No build step. Vercel serves the folder as is.

## Structure

```
index.html                 Home (banner, mission, concert)
auditions/index.html       Audition process, dates, excerpt downloads
musicians/index.html       Leadership, with bios in a pop-up
donate/index.html          Donation page (Zeffy form to be embedded)
sponsors/index.html        Sponsorship options and the inaugural sponsor roll (more than $1,000 in 2027)
sponsors/inaugural/index.html     Inaugural Sponsorship page with its Zeffy form
sponsors/season/index.html        Season Sponsorship page with its Zeffy form
sponsors/chair/index.html         Chair Sponsorship page with its Zeffy shop
sponsors/concert/index.html       Concert Title Sponsorship page with its Zeffy form
middleware.js              Password page in front of /sponsors/ while it is being designed (delete to open it)
assets/sponsors.css        Extra styles for the Sponsors section
assets/patterns/           Designer's tileable patterns (SVG), unedited
assets/site.css            All styles
assets/buttons.js          Violin string that plays when you point at a button or menu link
assets/banner.js           Home page banner (auto-advance, arrows, dots, pause)
assets/nav.js              Menu button on narrow screens
assets/bio-dialog.js       Opens and closes the bio pop-ups
assets/headshots/         Headshots for the Musicians page (Jason Dexter, Tamra Baca, Adam Howell, Trevor McFarland)
assets/logos/jrco/         Designer's original JRCO logo files, unedited
assets/favicon/            Favicon from the brand guide (32 px, 180 px Apple touch, 512 px)
favicon.ico                Favicon for browsers that look for it at the site root
assets/logos/partners/     Partner and funder logo files as supplied, unedited
assets/excerpts/           Audition excerpt books (Rev 2) from the Artistic Director
assets/pat-plaid.webp      One repeat of the designer's plaid pattern
assets/pat-cattails.webp   One repeat of the designer's cattails pattern
```

## Brand rules

- Brand design by Adrian Marie Photography & Design. Use only the designer's logo files and patterns.
- Colors: #EAECED, #A1C4E8, #BF9094, #959A7B, #2E4D48, #16241F.
- Fonts: Minion Pro and Calibri in the brand guide. The site uses Crimson Pro and Carlito from Google Fonts as stand-ins until Minion Pro is licensed for web.
- Never put "the" before Jordan River Chamber Orchestra or West Jordan Symphony.
- Footer affiliation wording is fixed: "Jordan River Chamber Orchestra is an artistic organization of the Cultural Arts Society of West Jordan, a 501(c)(3) nonprofit organization."
- Trevor McFarland’s approved headshot is assets/headshots/trevor-mcfarland.webp. Use only that file; do not swap in other photos of him without approval.

## Buttons and borders

One system, at the end of `assets/site.css`. Never style a button by hand on a page.

- **Primary:** `class="btn"`. The main action, once per section.
- **Secondary:** `class="btn alt"`. Frosted glass, for the action beside it.
- **Quiet link:** `class="quiet"`. A text link that stands on its own under a card.
- **Background:** the section decides the button colors. White needs nothing. Add `on-color` for sky, sage, rose or a soft tint, and `on-dark` for river green or near black. `fog`, `skyband`, `card` and `rivband` already do this.
- **Hover:** the fill changes and the string plays. The button never moves. Menu links use the same string, and the current page keeps it in rose. `assets/buttons.js` must be on every page.
- **Corners:** 4px on buttons, form fields and pop-ups. Cards and photos are square.
- **Lines:** 1px `var(--line)` for dividers and for white cards on white. 3px for the rule above a column. No border on a card that sits on color.

## Still to be announced on the site

- Street address for the live audition location
- Biographies for Tamra Baca, Adam Howell and Dillon Workman, and a headshot for Dillon Workman
- Newsletter sign-up link, and the closed state for the prescreening form

## Working with Claude

See `CLAUDE.md` for the rules Claude follows in this repo, including the branch, preview, approve, merge flow.

## Deploying

Vercel project `jrco-website` (team CASWJ Dev). Once this repository is connected in Vercel, every push to `main` publishes to the live domain and every other branch gets a preview link.
