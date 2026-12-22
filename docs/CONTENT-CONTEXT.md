# Portfolio content brief: context for Claude

> **How to use this file:** paste the whole thing into a Claude chat. Attach your resume, LinkedIn export
> and any project notes if you have them. Claude will interview you, then return a single `CONTENT.md` in
> the exact format at the bottom. Hand that file back to the coding session and it gets wired into the site.

---

## 1. Instructions for Claude

You are helping **Rajeev Krishna** (alias "Radzhiv") write the content for his personal portfolio site,
**rajeevkrishna.pages.dev**. The site is already built. Your job is **content only**: no code, no design.

Work in this order:

1. **Read everything attached** (resume, LinkedIn, notes) and this brief.
2. **Interview him** using the question list in section 5. Ask a few questions at a time, not all at once.
   Skip questions the attachments already answer. Push for specifics: numbers, scale, before/after, his
   own role versus the team's.
3. **Draft**, then show him the draft and ask what's wrong or missing.
4. **Return the final `CONTENT.md`** in the exact template in section 6. Respect every character limit.

### Ground rules

- **Never invent facts, numbers, employers, dates or links.** If something is unknown, write `TODO: <what's needed>`.
  If a metric is an estimate, say so ("~30%", "roughly 500 users").
- **Job titles must be truthful.** His official titles were frontend-focused (Frontend Developer,
  Frontend Engineer, Frontend Developer Intern). The site currently shows generalised titles
  ("Software Engineer"). Ask him which wording he'd defend in an interview or background check, and use that.
  It's fine to keep the official title and let the *summary* show the broader product/data work.
- Write in **first person on the site, plain English**, short sentences. No buzzword soup
  ("leveraged synergies", "passionate", "rockstar"). Prefer verbs + outcomes: "Cut onboarding from 3 days to 1."
- Every project and role should answer: **what was the problem, what did *I* do, what changed.**

---

## 2. Positioning (who the site is for)

- **Goal:** land roles as a **generalist software engineer** who can also work in **product** and
  **analyst** roles (Product Engineer, Product Analyst, Associate PM, Data/Business Analyst, Software Engineer).
- **Deliberately not** branded as a "frontend developer". Frontend skills are fine to list, but the story is:
  *understands users and the business, works with data, and ships end to end.*
- **Readers:** recruiters skimming for 30 seconds, hiring managers reading 1–2 case studies, and search
  engines/LLMs (the site has full SEO + an `llms.txt`).
- **Tone:** calm, precise, a little personal. Think "thoughtful engineer who explains clearly", not "salesy".

---

## 3. What the site looks like (sections, top to bottom)

A single home page plus one page per project. Light/dark themes, graph-paper background, small "sticker" labels.

| Section | What it shows | Source field(s) |
|---|---|---|
| Header | Name, Email / LinkedIn / GitHub links, theme toggle | `name`, `links` |
| Hero | "Good morning from India", big "I'm Rajeev", one-line intro, 2 short about paragraphs, ~6 tilted trait stickers, "Open to software, product & analyst roles" | `intro`, `about`, `traits`, `location` |
| Now | 3 short rows: Building / Learning / Curious | `now` |
| Selected work | 2–3 **featured** projects as big case-study cards (category · year, title, italic tagline, description, "View case study →") | projects with `featured: true` |
| More work | Smaller numbered cards for the rest | projects with `featured: false` |
| Experience | Timeline: company, title, dates, one-line summary | `experience` |
| Contact | Call to action with email / Calendly | `links` |
| Project page | Title, skill stickers, Live / Source buttons, optional cover image, then the case-study write-up | one Markdown file per project |

---

## 4. Current content (what's live now; most of it is placeholder)

**Profile**
- name: Rajeev Krishna · alias: Radzhiv · role: Software Engineer · location: India
- intro: "Software engineer working where product, data and code meet."
- about:
  1. "I take fuzzy problems, find what actually matters to users and the business, and ship the smallest thing that moves the number."
  2. "Comfortable across the stack: talking to users, digging into data, writing specs and building the product myself."
- traits *(placeholder)*: Product-minded · Data-curious · Ships end to end · Asks why first · Systems thinker · Clear writer
- now *(placeholder)*: Building = Campusbite, Learning = dependable LLM features; **Curious is still a placeholder**
- knowsAbout (SEO): Software Engineering, Product Management, Data Analysis, SQL, TypeScript, React, Next.js, Node.js, Product Analytics

**Links** (confirm each still works)
- Email: rajeevkrishna.work@gmail.com
- GitHub: https://github.com/radzhiv25
- LinkedIn: https://linkedin.com/in/rajeevkrishna25
- X: https://x.com/RadzhivDev
- Calendly: https://calendly.com/radzhivkrishna/meet

**Experience** (titles generalised; **must be confirmed**)
| Company | Title on site | Official title | Dates | Summary on site |
|---|---|---|---|---|
| Vidyayatan Technologies | Software Engineer | Frontend Developer | 2024 – 2025 | Shipped 2 internal products and a mobile app to production; improved onboarding for 500+ users and cut manual steps by 10–15%. |
| Nexus | Software Engineer | Frontend Engineer | 2024 – 2025 | Built features for a developer IDE and integrated backend services end to end. |
| Judix | Software Engineering Intern | Frontend Developer Intern | Jul 2024 | Built product UI with designers and made pages load faster on mobile. |

**Projects:** 17 real projects. Featured: Shrtnr, PaperCue (AI exam-paper generator), PennWise, NewsX. Also: Hydroloop, Med Inc, Amazon Product Roaster, Campusbite (in progress), Menu component, Dashboard UI, Potato Leaf Analyser, Pathwise, Passage Point, Task Manager, Crypto News, Pixus Payment, Pixus Project. (Appwrite-based projects were removed on purpose.)
Each has a one-line description, skills, links, an icon and a short "Overview / What I built". **None have taglines, covers or outcome numbers yet.** Help him add those for the featured four. Pathwise and Passage Point share the same description; ask how they differ.

**Experience now on the site:** 6 roles (Vidyayatan, Nexus, Judix, JoinDevOps, Freelance UI/UX, Impetus), each with verbatim highlight bullets. Rewrite each one-line summary to lead with the outcome.

---

## 5. Questions to ask him

**Positioning**
1. Which roles are you applying for first? Rank: SWE, Product Engineer, Product Analyst, APM, Data/Business Analyst.
2. One sentence: what do you want a recruiter to remember after 30 seconds?
3. Anything you *don't* want to be known for or asked about?

**Experience (per company)**
4. Exact official title, start and end month/year, location/remote, team size.
5. What was the product and who used it?
6. Top 2–3 things *you* drove. For each: the problem, what you did, the result (numbers if any).
7. Any product/analyst-flavoured work: talking to users, defining metrics, dashboards, SQL, A/B tests, writing specs, prioritising?
8. Which title wording will you use on the site? (Official, or a truthful broader one?)
9. Any other roles, freelancing, college projects, hackathons, leadership or volunteering worth adding?

**Projects (aim for 2–3 featured + 2–5 smaller)**
10. List every project you could show. For each: name, one line on what it is, year, links (live, GitHub), screenshots available?
11. Which 2–3 best show *product thinking or data work*, not just UI? Those become featured.
12. For each featured one: the problem and who had it, how you knew it mattered, what you built and the key decisions, how you measured it, the outcome, what you'd do differently.
13. Tools/skills used (keep to 3–6 per project).

**Hero / Now / personality**
14. Six short traits (1–3 words each) that coworkers would actually say about you.
15. Building: what are you working on right now? Learning: what skill are you sharpening? Curious: what question keeps pulling you in?
16. Current status: open to work? Notice period? Locations/remote preference?

**Links & SEO**
17. Confirm every link in section 4; any to add (resume PDF, Medium/blog, Kaggle, Dribbble, LeetCode)?
18. Search terms you'd want to rank for (e.g. "Rajeev Krishna product engineer").

---

## 6. Output format: return exactly this

Keep the headings and keys exactly as written so the content can be dropped straight into the code.
Limits are hard limits (they come from layout and Google snippet lengths).

````markdown
# CONTENT.md

## Profile
- role: <job label, ≤ 30 chars, e.g. "Software Engineer">
- location: <e.g. "Bengaluru, India">
- description: <SEO meta description, 120–155 chars, third person, includes name + role>
- intro: <hero line, ≤ 80 chars, first person or fragment>
- about:
  1. <≤ 160 chars>
  2. <≤ 160 chars>
- traits: [<6 items, each 1–3 words, ≤ 20 chars>]
- status: <one line for the hero badge, ≤ 50 chars, e.g. "Open to software, product & analyst roles">
- keywords: [<6–10 search phrases>]
- knowsAbout: [<8–12 skills/topics for structured data>]

## Now
- Building: <≤ 140 chars>
- Learning: <≤ 140 chars>
- Curious: <≤ 140 chars>

## Links
- email: <address>
- github: <url>
- linkedin: <url>
- x: <url or REMOVE>
- calendly: <url or REMOVE>
- resume: <url or REMOVE>
- other: <label: url, or none>

## Experience
<!-- newest first; one block per role -->
### <Company>
- title: <the title he confirmed>
- dates: <"Mon YYYY – Mon YYYY" or "Mon YYYY – Present">
- location: <city / Remote>
- url: <company site or none>
- summary: <ONE line for the timeline, ≤ 160 chars, outcome first>
- highlights:
  - <optional, for a future detailed view; ≤ 140 chars each, max 3>

## Projects
<!-- one block per project; featured first, then the rest by `order` -->
### <Project name>
- slug: <kebab-case, used in the URL: /projects/<slug>>
- description: <≤ 160 chars, one sentence, used on cards + Google + link previews>
- tagline: <featured only: ≤ 70 chars, a short punchy hook shown in italics>
- category: <2–3 words, e.g. "Product analytics", "Internal tooling">
- year: <YYYY>
- featured: <true | false>
- order: <1, 2, 3…>
- skills: [<3–6 items>]
- live: <url or none>
- source: <url or none>
- cover: <filename of screenshot he'll provide, or none>
- coverAlt: <describe the image for screen readers, or none>

#### The problem
<2–4 sentences: what was broken, for whom, how he knew>

#### What I did
- <discovery / scoping>
- <what he built and the key decisions>
- <how he measured it>

#### Outcome
<1–3 sentences, numbers where real; mark estimates with ~>

#### What I'd do differently
<optional, 1–2 sentences>

## Open questions
- <anything still TODO or unconfirmed>
````
