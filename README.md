# Marina Kovaleva — Portfolio

A multipage portfolio website that presents three of my front-end projects, each with its own article page.

## Screenshot

![Social App: a post page in light mode on desktop and the feed in dark mode on mobile](./public/social-app-readme.webp)

## Links

- **Live site:** [m-kovaleva.github.io/marina-kovaleva-portfolio](https://m-kovaleva.github.io/marina-kovaleva-portfolio/)
- **Repository:** [github.com/M-Kovaleva/marina-kovaleva-portfolio](https://github.com/M-Kovaleva/marina-kovaleva-portfolio)

## Features

- Home page with a hero, three project teaser cards and a contact section
- One article page per project: image with caption, live site and README links, description and improvements with commit links
- Copy link button on every article page
- CV and cover letter available for download
- Responsive layout from 320 px, mobile-first
- Accessible markup: skip link, visible focus, semantic landmarks, screen-reader text for links that open in a new tab
- Optimised WebP images, all under 200 KB

## Projects

| Project    | Course                | Article                                                                                         |
| ---------- | --------------------- | ----------------------------------------------------------------------------------------------- |
| Social App | CSS Frameworks        | [Read](https://m-kovaleva.github.io/marina-kovaleva-portfolio/projects/social-app.html)         |
| Modo       | JavaScript Frameworks | [Read](https://m-kovaleva.github.io/marina-kovaleva-portfolio/projects/modo.html)               |
| BidNoroff  | Semester Project 2    | [Read](https://m-kovaleva.github.io/marina-kovaleva-portfolio/projects/bidnoroff.html)      
---

## Prerequisites

- A modern browser
- [VS Code](https://code.visualstudio.com/) with the Live Server extension, or Node.js to run `npx serve`

## Getting Started

### Installation

```bash
git clone https://github.com/M-Kovaleva/marina-kovaleva-portfolio.git
cd marina-kovaleva-portfolio
```

### Running the project

The site has no build step. Open `index.html` with Live Server, or run:

```bash
npx serve .
```
## Project structure

```
├── index.html        — home page
├── projects/         — one article page per project
├── css/styles.css    — design tokens and all styles
├── js/main.js        — copy link button
├── images/           — WebP images
└── files/            — CV and cover letter
```

## Technologies

- HTML
- CSS (custom properties, no framework)
- JavaScript
- Figma (style guide)
- GitHub Pages (hosting)

## Author

Marina Kovaleva — [GitHub](https://github.com/M-Kovaleva) ; [owlet.savvina@gmail.com](mailto:owlet.savvina@gmail.com)