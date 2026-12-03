# StoryNest — Reading Platform

## Project overview
**StoryNest** is a responsive frontend reading platform containing **120 original short stories**:
- 20 English stories
- 20 Bisaya stories
- 20 Tagalog stories

The intended users are students and casual readers who want short, accessible stories in any of the three languages. The platform offers a searchable library, language and genre filters, a reader window, saved favorites, read status, and light/dark theme.

## Features
1. Homepage with StoryNest branding and story collection overview.
2. Navigation to Home, Library, and About sections.
3. 120 original short stories in three languages.
4. Search by title, summary, language, or genre.
5. Language filter: English, Bisaya, Tagalog, or all.
6. Genre filter.
7. Read story in a modal reader window.
8. Increase/decrease reading text size.
9. Save and remove favorite stories.
10. Mark stories as read and view saved/read lists.
11. Light/dark theme toggle.
12. Responsive desktop, tablet, and mobile layout.

## Technologies
- HTML5
- CSS3
- JavaScript (ES6+)
- React 18 with JSX
- Vite
- npm

## Run locally
1. Install Node.js LTS.
2. Extract this ZIP.
3. Open the `StoryNest_Reading_Platform` folder in VS Code.
4. Open the terminal in the project folder.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local URL shown in the terminal, usually `http://localhost:5173`.
7. To check a production build:

   ```bash
   npm run build
   npm run preview
   ```

## Folder structure
```text
StoryNest_Reading_Platform/
├── index.html
├── package.json
├── README.md
├── PROJECT_PLAN.md
├── TESTING_CHECKLIST.md
├── VIDEO_PRESENTATION_SCRIPT.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    └── stories.json
```

## Guidelines mapping
| Required concept | Project evidence |
|---|---|
| HTML5 structure | `index.html`: doctype, html, head, title, body, meta |
| Elements and text | JSX headings, paragraphs, buttons, labels, lists |
| Links and attributes | Navigation anchors, `href`, image `src` and `alt` |
| Images | Hero and About images include meaningful alt text |
| Lists | Story category options and rendered story collection |
| Semantic HTML5 | `header`, `nav`, `main`, `section`, `article`, `footer` |
| Internal CSS | Small loading fallback style in `index.html` |
| External CSS | `src/styles.css` contains main design |
| Inline CSS | Reader text size is set dynamically based on user choice |
| CSS selectors | Element, class, and ID selectors |
| CSS variables | `:root` contains reusable colors and design values |
| CSS cascade | Inline reader font-size overrides normal stylesheet font-size |
| Flexbox / Grid | Header, hero, story cards, filters, and footer layouts |
| Responsive design | Media queries at 900px and 620px |
| Theme | React-controlled light/dark theme |
| JavaScript variables | `const`, `let`, strings, numbers, arrays, objects |
| Operators | Equality, logical AND, template strings, array operations |
| Functions | Function declarations and arrow functions |
| Higher-order functions | `map`, `filter`, `useMemo` |
| Conditions | Language/category/search filters and conditional UI |
| Loops | Array iteration with `map` to render cards and options |
| DOM understanding | React state controls rendered UI; direct DOM access is limited to smooth scrolling to the library section |
| React / JSX | `main.jsx` mounts the app; `App.jsx` defines UI |
| Functional components | Header, Hero, StoryCard, ReaderModal, Library, AboutSection, Footer, App |
| Props | Parent passes data and callbacks to child components |
| useState | Theme, reader, font size, filters, saved stories, read status |
| Declarative UI | State changes cause React to render the matching interface |

## Data and privacy
- Story text is stored in `src/stories.json`.
- Saved favorites and read status use browser `localStorage` on the current device.
- No account, password, payment, personal record, or backend is used.
- No user messages are collected.
- Images and Google Fonts load from external sources and need an internet connection.

## Limitations
- This is a frontend-only project; it is not a multi-user publishing platform.
- Stories are original short reading samples, not a full novel library.
- Favorites and read status are saved only in the same browser/device.
- There is no login, cloud sync, admin dashboard, comments, or online story submission.


## Login, sign-up, and forgot password
StoryNest now opens with a login screen. New users can create a demo account, existing users can log in, and the forgot-password screen checks whether an email is registered. The session and demo account records are stored in the browser's localStorage. This is suitable for a front-end classroom prototype only; it is not secure production authentication and does not send password-reset emails. A real deployment should use PHP + MySQL and securely hashed passwords on the server.


## Story collection and page navigation
The collection contains 120 original short stories: 40 English, 40 Bisaya, and 40 Tagalog. The library shows 9 stories per page with Previous, Next, and numbered page buttons, so readers can move between sets by clicking instead of browsing one long list.


## Visual theme and photos

The interface uses a muted sage, warm ivory, and earthy brown palette. Photo areas use real Unsplash photography via image URLs (internet connection required); story-card photos are selected from a small rotating set of photo images. The login and hero panels use library photographs rather than generated character illustrations.

## Tooling version

This project uses `vite@latest` and `@vitejs/plugin-react@latest`. Use Node.js 20.19+ or 22.12+ before running `npm install`, `npm run dev`, or `npm run build`.
