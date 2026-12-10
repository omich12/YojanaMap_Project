# YojanaMap: content tasks (for the whole team)

The code is the easy part. The content is what makes YojanaMap different from roadmap.sh.
Split these by career: one person per roadmap.

| Career | Owner |
|---|---|
| Frontend Developer | |
| Data Analyst | |
| UI/UX Designer | |

## 1. Nepal job market data (`frontend/src/data/careers.js` → `nepalMarket`)

For your career:
1. Open merojob.com and jobsnepal.com and search the job title.
2. Read **15–20 real listings**. Note:
   - job titles that keep appearing
   - skills that keep appearing in the requirements
   - salary range, **only if the listing states one**
3. Fill in `listingsReviewed`, `reviewedOn`, `sources`, `commonTitles`, `topSkills`,
   `salaryRange`, `notes`.

The "Nepal Job Market" box on the career page appears automatically once
`listingsReviewed` is above 0. Never guess numbers. If no listing states a salary, leave it `null`.

## 2. Nepali-language resources (`frontend/src/data/roadmaps.js`)

For each skill in your roadmap, try to find one Nepali video or course:
- Open it and watch a few minutes to check it's actually good.
- Add it with the real URL, `language: 'Nepali'`, `source: 'Local'`.
- If you can't find a good one for a skill, skip it rather than adding a weak one.

## 3. Click-test every link

Before the demo, open every resource link in every roadmap. Fix or remove anything that's broken.

## 4. Sources slide for the presentation

Keep a list of which job portals you used, how many listings you read, and the date.
That slide is your proof that the platform is localized for Nepal.
