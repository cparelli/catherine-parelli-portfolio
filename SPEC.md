# Catherine Parelli — Portfolio Specification

## 1. Purpose

Create a polished, minimal portfolio for Catherine Parelli, a junior at Stevens Institute of Technology majoring in Biomedical Engineering and minoring in Software Engineering. Keep the writing concise and factual, with projects as the main focus.

## 2. Technology

- HTML, CSS, JavaScript, and JSON.
- Static hosting on Vercel; no backend, database, framework, or external API.
- Project data is loaded from `projects_seed.json`.
- Crimson Pro is self-hosted in `assets/fonts/` for body and interface text.

## 3. Content and functionality

### Navigation and introduction

- Link to Projects, About, Skills, GitHub, and LinkedIn.
- Link LinkedIn directly to `https://www.linkedin.com/in/catherine-parelli-2a91a9366/`.
- Use this introduction: “Hi, I'm Catherine Parelli. I'm a junior at Stevens Institute of Technology majoring in Biomedical Engineering and minoring in Software Engineering.”
- Show `assets/profile.jpg` in a circular frame approximately 220–250px in diameter, with a subtle sage border.
- Preserve the image proportions without stretching and position the crop to show Catherine's face and upper shoulders. Do not add a background, caption, or heavy shadow to the portrait.

### Projects

- Make the project gallery the primary homepage section.
- Preserve the four existing real projects; exclude the Test Project.
- Load project data from `projects_seed.json`.
- Show each project's title, category, concise factual summary, relevant technical skills, and an image only when one is provided.
- Filter projects by category using tabs and by keyword using a compact search field.
- Use large, responsive project cards with rounded corners, subtle shadows, and support for supplied project images.
- Link each card to the reusable `project.html` page, which loads the selected project by ID.
- Support optional project overview, date, associated course or research program, objective, individual contributions, methods, results, technical skills, image gallery with captions, and resource links.
- Hide optional fields and sections when their information is unavailable.
- Do not fabricate project details, results, contributions, or images.

### Skills

- List technical and research skills in clear, compact categories.

## 4. Design

### Colors

- Ivory background: `#F8F6EF`
- Warm stone: `#E8E5DA`
- Sage: `#929B7D`
- Dark olive: `#454D36`
- Charcoal: `#292A24`

### Layout and typography

- Keep the existing serif font for Catherine's name, main and section headings, and project titles.
- Keep the existing serif heading font unchanged.
- Use Crimson Pro at 20px, regular weight (400), and 1.5 line height for body text, biographies, project descriptions, and skills. Use dark charcoal text for readability.
- Use Crimson Pro at medium weight (500) for navigation and buttons.
- Center the content with balanced margins and spacing.
- Use a warm, minimal visual style with clear hierarchy, restrained hover effects, and subtle card shadows.
- Keep project cards visually consistent and comfortably readable.
- Keep the existing colors, layout, spacing, profile framing, and card design when making typography changes.
- Avoid CP branding, slogans, decorative portrait elements, oversized italic type, and unnecessary copy.
- Support desktop, tablet, and mobile layouts.

## 5. Constraints

- Do not use Flask, SQLite, Jinja, backend services, or API requests.
- Do not include project creation, likes, upvotes, AI generation, or GitHub import features.
- Preserve the supplied profile image and `.gitignore`.
- Do not add credentials, unnecessary dependencies, stock project imagery, or unverified personal and project information.
- Do not commit, push, or deploy without approval.

## 6. Files

- `index.html` — Portfolio homepage.
- `project.html` — Reusable project detail page.
- `style.css` — Responsive styling.
- `app.js` — Project rendering, filtering, and detail-page behavior.
- `projects_seed.json` — Project content.
- `assets/` — Profile image, self-hosted Crimson Pro font and license, and future owner-supplied project images.
- `.gitignore` — Existing Git exclusions.
- `SPEC.md` — This specification.

## 7. Acceptance criteria

- The site runs from a static HTTP server and is compatible with Vercel static hosting.
- The introduction and circular profile portrait display at the specified size and framing without distortion.
- All four existing projects display, and no test project or lab controls remain.
- Category tabs and keyword search both filter projects.
- Project cards support supplied images and open the matching detail page.
- Unavailable optional detail fields remain hidden.
- The design is cohesive, responsive, readable, and uses the specified warm palette and type pairing.
- Navigation and direct LinkedIn and GitHub links work.
- No JavaScript console errors occur during normal use.
