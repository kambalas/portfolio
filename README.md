# Portfolio – Ugnius Motiejūnas

This is my personal portfolio website, built with **React, Vite, and TailwindCSS**.  
It showcases my projects, education, and experience in software engineering.

🔗 **Live Demo:** [https://udevelops.com/](https://udevelops.com/)

---

## 🚀 Getting Started

Clone the repository and start the development server:

```bash
git clone https://github.com/kambalas/portfolio.git
cd portfolio
yarn install
yarn dev
```

Then open http://localhost:5173/ in your browser

## Editing content

- `src/data/user_info.js`: facts, projects, experience. `src/data/services.js`: service pages.
- When you change a page's content, change its `updated` date too. The sitemap and structured data use it.
- `yarn build` writes one HTML file per page plus `sitemap.xml`, `robots.txt`, `llms.txt` and `404.html`.
