# Academic Personal Website

A clean, modern static academic homepage inspired by [AcademicPages](https://academicpages.github.io/), designed for zero-build deployment on **GitHub Pages**.

## Included Sections
- **Home**: Editorial research banner, bio, research vision, research themes, interests, selected honors, and recent news
- **Research**: Featured laboratory photography and detailed research pillars with methodology tags
- **Publications**: Searchable and filterable publication list by year and type, with expandable Abstract & one-click BibTeX copy
- **News**: Category-filterable chronological timeline
- **Talks**: Invited lectures, conference presentations, and seminars with slides and expandable abstracts
- **Gallery**: Responsive photo grid with keyboard-accessible Lightbox viewer

## How to Customize (只需修改一个文件)
1. Open **`site-data.js`** and replace the example name, affiliation, bio, links, publications, news, talks, and gallery entries with your own.
2. Replace the images in **`assets/`** (`avatar.jpg`, `research-lab.jpg`, `conference-talk.jpg`, `campus.jpg`) with your own photos.

## Deploy to GitHub Pages (免费上线)
1. Create a public GitHub repository named **`<your-github-username>.github.io`**.
2. Push all files in this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial academic homepage"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
3. In the repository's **Settings → Pages**, set **Source** to **Deploy from a branch** (`main` / `/ (root)`).
4. Within 1–2 minutes, your site will be live at `https://<your-github-username>.github.io/`.
