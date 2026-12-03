# StoryNest — Suggested 8–10 Minute Development Video

**Record your genuine work.** This is a speaking guide, not a substitute for the required face-camera footage and actual screen recording. Replace placeholders and describe your real experience.

## 1. Opening (0:00–0:30) — Face camera
"Hello everyone! I am [Your Name] from [Course and Section]. For my Frontend Website Development Project, I created StoryNest, a reading platform with original short stories in English, Bisaya, and Tagalog."

## 2. Concept and planning (0:30–1:30) — Show plan
"StoryNest is designed for students and casual readers who want short stories in different languages. The collection contains 60 stories: 20 English, 20 Bisaya, and 20 Tagalog. Users can search stories, filter by language and genre, open a reading window, adjust text size, save favorites, and mark stories as read."

## 3. Development setup and structure (1:30–2:30) — Show VS Code
"I used React with Vite. The index.html file contains the HTML5 document structure. The main.jsx file mounts the React application. App.jsx contains the functional components, and stories.json stores the story data. I used semantic elements such as header, nav, main, section, article, and footer. Images include descriptive alt text."

## 4. Styling and layout (2:30–3:45) — Show styles.css
"I used an external CSS file for most of the design. The visual style uses forest green, cream, sage, and muted gold to create a calm reading atmosphere. I used CSS variables, Flexbox, Grid, and media queries for responsive design. There is also a small internal CSS example in index.html. The reader's font size uses an inline style because it changes based on the user's selected text size."

## 5. JavaScript interactions (3:45–5:00) — Demonstrate filters and favorites
"JavaScript handles the search, filters, saved stories, read status, and theme. I used arrays of story objects and methods such as filter and map. The search and filters work together. Favorites and read status are saved in localStorage, so they remain in the same browser on the same device. This project does not use a server or account system."

## 6. React implementation (5:00–6:15) — Show App.jsx
"I divided the interface into functional components: Header, Hero, StoryCard, ReaderModal, Library, AboutSection, and Footer. StoryCard is reused for every story. Data and event handlers are passed through props. I used useState to manage the theme, selected story, filters, saved stories, and reading controls. When the state changes, React updates the visible interface. This is the declarative approach."

## 7. Testing and problem-solving (6:15–7:15) — Show actual tests
"I tested the language filters to confirm that each language shows 20 stories and that all languages show 60. I tested search, genre filters, the reader, text-size buttons, favorites, read status, and theme switching. I also checked desktop and mobile screen widths. One real issue I encountered was [describe your actual issue], and I fixed it by [explain your actual correction]."

## 8. Final walkthrough (7:15–8:45) — Show browser
"Here is the finished StoryNest website. I can browse the library, search for a story, choose English, Bisaya, or Tagalog, and filter by genre. I can open a story, adjust its text size, save it as a favorite, and see my read list. The website also has a dark theme and responsive layout."

## 9. Reflection and closing (8:45–10:00) — Face camera
"Through this project, I learned how HTML, CSS, JavaScript, and React work together. The most challenging part for me was [your real challenge]. I learned how components and props help organize the interface, and how useState updates the page when a user interacts with it. In the future, I would like to add more stories and possibly learn how to connect a backend for accounts and cloud reading progress. Thank you for watching!"

## Concepts to explain if asked
- HTML structures the content.
- CSS controls the presentation and responsive layout.
- JavaScript adds logic and interaction.
- React is a JavaScript library for building user interfaces.
- JSX lets components describe UI with markup-like syntax.
- Components are reusable interface parts.
- Props pass read-only data from parent to child components.
- State is data that changes and causes the interface to update.
- useState is a React Hook for managing state in functional components.
- The DOM is the browser's object representation of a page.
- React's virtual DOM is part of how React coordinates UI updates.
- Node.js is a JavaScript runtime used for tooling and server-side JavaScript.
- npm installs and manages project packages.
- MERN stands for MongoDB, Express.js, React, and Node.js. This project uses React only; it is not a complete MERN application.
- React, Angular, and Vue are different frontend tools. React is a UI library, Angular is a full framework, and Vue is a progressive framework.
- Bootstrap, Tailwind CSS, Bulma, and Foundation are CSS frameworks. This project uses plain CSS.
- CSS-in-JS is not used in this project.
- HTML5 browser capabilities include audio/video, file inputs, notifications, geolocation, and offline features. These are not implemented here.
