<div align="center">

<a href="https://layoutlab.adilaben.com"><img src="src/app/icon.svg" width="64" height="64" alt=""></a>

# Layout Lab

**Make CSS layout finally click.**

Learn Flexbox, Grid and more by moving real boxes.<br>
Click a value, watch the layout change, keep the CSS.

[**Start learning →**](https://layoutlab.adilaben.com)

<sub>Free · no login · progress saved in your browser</sub>

<br>

<a href="https://layoutlab.adilaben.com"><img src="docs/home.jpg" alt="Layout Lab home page: 'Make CSS layout finally click.' with a live flexbox playground and the CSS it writes" width="100%"></a>

</div>

## Why it exists

I built Layout Lab years ago to teach my team CSS layout. Reading about `justify-content` doesn't stick; moving boxes does. When AI tools arrived I used them to add more lessons and features, and now it's free for everyone.

## Three ways to learn

### 1 · Lessons

**39 interactive lessons** in five modules. Each lesson gives you one property, a live demo, a small task ("Turn the container into a flex container"), the CSS it produces, and a tip worth remembering.

| Module | Lessons |
|:--|:--:|
| Flexbox | 12 |
| Grid | 12 |
| Position | 6 |
| Container queries | 5 |
| Sizing & aspect-ratio | 4 |

<img src="docs/lessons.jpg" alt="A lesson on display: flex, with a task, a live demo, the CSS and a 'Good to know' tip" width="100%">

### 2 · Challenges

- **Match the shadows:** move your boxes onto the grey shadows by picking the right values.
- **Six quiz levels**, Flexbox and Grid from beginner to advanced: **30 questions** with live previews and an explanation after every answer.
- Finish all six levels to unlock a **certificate** with your name and score, downloaded as a PNG drawn in your browser.

<img src="docs/challenges.jpg" alt="The challenges page: six quiz level cards and a locked certificate preview" width="100%">

### 3 · Studio

Build a layout visually and take the code with you.

- **Grid, Flex and Position** modes, with starting templates (holy grail, dashboard, gallery).
- Drag across cells to draw a box, drag to move it, pull the corner to resize.
- Live code in **CSS, HTML or Tailwind JSX**: copy it, download it, or open it in **CodePen**.
- **Every layout gets a link**, so you can share exactly what you built.

<img src="docs/studio.jpg" alt="The studio in Grid mode: a holy grail layout with header, sidebar, main, aside and footer, and the generated CSS" width="100%">

## Tech

| | |
|:--|:--|
| Framework | Next.js 14, App Router, static export (`output: 'export'`) |
| Language | TypeScript, React 18 |
| Styling | Hand-written CSS (`src/app/lab.css`) |
| Hosting | Cloudflare (static assets from `out/`) |

There is no backend, database or account. Lesson progress and quiz scores are stored in `localStorage`, and the certificate is drawn on a canvas in the browser.

```
src/
├── app/                  Routes: / · /lessons · /challenges · /studio
│   └── lab.css           All styles
└── components/lab/
    ├── Home.tsx          Landing page with the live playground
    ├── Lessons.tsx       Lesson player, module sidebar, progress
    ├── lessonsData.tsx   The 39 lessons: demo, task, code and tip for each
    ├── Challenges.tsx    Quiz levels and certificate
    ├── Shadows.tsx       "Match the shadows" practice
    ├── Studio.tsx        Grid, Flex and Position studio, code export
    ├── Shell.tsx         Navigation and footer
    └── ui.tsx            Shared controls, copy, download, CodePen
src/data/challenges.ts    The 30 quiz questions
src/utils/certificate.ts  Draws the certificate on a canvas and downloads it as PNG
```

## Run it locally

```bash
git clone https://github.com/adilaben/css-layout.git
cd css-layout
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

### Add a lesson or a question

- **Lesson:** add an entry to a module in `src/components/lab/lessonsData.tsx`. The helpers `flexContainerLesson`, `flexItemLesson`, `gridContainerLesson` and `gridItemLesson` cover most cases.
- **Quiz question:** add an object to `src/data/challenges.ts` with its category, difficulty, options and explanation.

## Credits

Designed and built by **[Aâdila Bendahou](https://www.adilaben.com)**.
