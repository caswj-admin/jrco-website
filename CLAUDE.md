# CLAUDE.md: Jordan River Chamber Orchestra website

Instructions for Claude (Claude Code or Cowork) working in this repository. Read this before making any change.

## What this is

The public site for jordanriverchamberorchestra.org. Static HTML and CSS, one small script, no build step. Hosted on Vercel (team CASWJ Dev, project `jrco-website`). This repository and the Vercel project are owned by CASWJ, not by any person.

Owner and approver: Dillon Workman, Executive Director, Cultural Arts Society of West Jordan.

## How changes flow

1. Work on a new branch, never directly on `main`.
2. Push the branch. Vercel builds a preview link automatically.
3. Send Dillon the preview link and a short list of what changed.
4. Wait for Dillon to say "merge." Only then merge into `main`. Merging to `main` publishes to the live domain.
5. Any step that needs Dillon (an approval, a setting, a login) is one single step at a time. Wait for his confirmation or a screenshot before the next step.

## Content rules

- Never write "the" before Jordan River Chamber Orchestra or West Jordan Symphony.
- The footer affiliation sentence is fixed wording and appears on every page: "Jordan River Chamber Orchestra is an artistic organization of the Cultural Arts Society of West Jordan, a 501(c)(3) nonprofit organization."
- Footer logos: "Presented by" holds CASWJ and West Jordan Symphony. "CASWJ is supported by" holds West Jordan City, Salt Lake County Zoo, Arts & Parks, and Utah Division of Arts & Museums.
- Footer credit stays: "Brand design by Adrian Marie Photography & Design."
- Do not invent names, dates, times, places, prices or bios. Anything not supplied shows as "To be announced" (class `tbd`).
- Trevor McFarland’s approved headshot is `assets/headshots/trevor-mcfarland.webp`, on the Musicians page. Use only that file. Do not swap in other photos of him without Dillon’s approval.
- Dates, the program and "Paid positions" are public claims. Flag them for Dillon's review when they change.

## Brand rules

- Use only the designer's files in `assets/logos/jrco/`, unedited. Do not redraw, optimize or recolor them.
- Use only the designer's approved patterns (plaid, cattails, diamonds, icon pattern, willows). The site currently uses plaid and cattails.
- Colors: #EAECED, #A1C4E8, #BF9094, #959A7B, #2E4D48, #16241F.
- Buttons and borders come from the shared system in `assets/site.css`. Follow "Buttons and borders" in `README.md`; no one-off button styles.
- Fonts: Crimson Pro and Carlito stand in for Minion Pro and Calibri.

## Where things repeat (update every copy)

The site has no shared templates, so the header, nav and footer are copied into all three pages. Some facts also appear in more than one place:

- Prescreening due date (January 16): home banner slide 1, Auditions intro, step 2, Key dates.
- Live audition date (January 30): home banner slide 1, Auditions intro, step 3, Key dates.
- Rehearsal dates: home concert section, Auditions Key dates, Auditions Rehearsals card.
- Concert date, venue and time: home banner slide 3, home concert card, Auditions concert card.
- Footer: all three `index.html` files.

After any edit, search the whole repo for the old text to confirm no copy was missed.

## Before asking for a merge

- Open the preview at phone width (390 px) and desktop width (1280 px).
- Check that every link and download works.
- Confirm no "the" crept in before the orchestra's name.
