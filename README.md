# 🌙 Shaniz Ann Mumbua | Portfolio

> *I build things that work, and make the people using them feel looked after.*

![Portfolio banner](assets/images/hero-moon.jpg)

## 🛠️ Tech Stack

**Languages & Web Technologies**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Tools & Hosting**

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)

**Fonts & Services**

![Google Fonts](https://img.shields.io/badge/Google%20Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)
![Formspree](https://img.shields.io/badge/Formspree-FFFFFF?style=for-the-badge&logo=formspree&logoColor=E5122E)

---

[![Live Site](https://img.shields.io/badge/🌐%20Live%20Portfolio-FF4D9D?style=for-the-badge)](https://samcodex-405.github.io)

Welcome to my personal website repository! 👋

I'm **Shaniz Ann Mumbua (YueRen)**, a full stack software developer based in Nairobi, Kenya. I'm an ALX Software Engineering graduate (2025) and I'm finishing my web development course at IYF WeCan Academy. This site brings together my story, skills, experience and projects.

---

## Table of contents

- [Live website](#live-website)
- [Features](#features)
- [Built with](#built-with)
- [Featured projects](#featured-projects)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Set up the contact form](#set-up-the-contact-form)
- [Add or edit projects](#add-or-edit-projects)
- [Deploy](#deploy)
- [Connect with me](#connect-with-me)

---

## Live website

🌐 **[samcodex-405.github.io](https://samcodex-405.github.io)**

## Features

- 🎨 **Light theme by default**, with a dark theme toggle (your choice is remembered)
- 📱 **Responsive layout** for phones, tablets and desktops
- 🌌 **Hero section** with illustrated moonlit artwork
- 🧩 **Sections** for About, Skills, Experience and Projects
- 🪟 **Project cards** with "Read more" pop-ups
- 🌱 **Growth roadmap** showing my learning journey
- ✉️ **Contact form** that sends messages to my inbox
- ✨ **Scroll progress bar**, smooth scrolling and a custom 404 page
- ♿ **Accessible**: keyboard friendly, labelled controls, respects reduced motion

## Built with

| Area | Tools |
| --- | --- |
| Languages | HTML5, CSS3, vanilla JavaScript (no frameworks, no build step) |
| Fonts | [Sora](https://fonts.google.com/specimen/Sora) and [Caveat](https://fonts.google.com/specimen/Caveat) from Google Fonts |
| Contact form | [Formspree](https://formspree.io) |
| Hosting | GitHub Pages |

## Featured projects

| Project | About | Tech | My role |
| --- | --- | --- | --- |
| **MamaCare** | A community platform where mothers share and find support | Node.js, Express, MongoDB, JWT | Built the Posts API and the Profile API in a team of seven |
| **Edenia** | A calm space for habits, notes and reflection, built as my full stack learning project | HTML, CSS, JavaScript | Solo builder |

## Project structure

```text
Samcodex-405.github.io/
├── index.html            # the page content
├── 404.html              # custom "page not found" screen
├── css/
│   └── style.css         # colours, layout and responsive styles
├── js/
│   ├── main.js           # theme toggle, project cards, contact form
│   └── projects.js       # the project list (edit this to add projects)
├── assets/
│   └── images/           # yueren.jpg, hero-moon.jpg, mamacare.jpg,
│                         # edenia.jpg, footer-garden.jpg
└── README.md
```

> [!NOTE]
> File names are lowercase and case-sensitive on GitHub Pages, so `yueren.jpg` and `Yueren.jpg` are different files.

## Run it locally

```bash
git clone git@github.com:Samcodex-405/Samcodex-405.github.io.git
cd Samcodex-405.github.io
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser, or simply open `index.html`.

## Set up the contact form

1. Create a free account at [formspree.io](https://formspree.io) and make a new form.
2. Copy the form ID (the part after `/f/` in the form's URL).
3. In `index.html`, replace `YOUR_FORM_ID` in the form's `action`:

   ```html
   <form id="cform" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

> [!TIP]
> Until a form ID is set, the Send button opens the visitor's email app with the message filled in, so nothing breaks.

## Add or edit projects

Open `js/projects.js`, copy an existing project block, and change its details:

```js
{
  title: "Project name", tag: "Team Project", img: "assets/images/project.jpg",
  summary: "One sentence about the project.",
  tech: ["HTML", "CSS", "JavaScript"],
  body: ["A paragraph about the project.", "Another paragraph."],
  role: "What I built",
  links: [["GitHub", "https://github.com/..."], ["Live site", "https://..."]]
}
```

Put the image in `assets/images/` and match the file name exactly.

## Deploy

1. Push to the `main` branch of `Samcodex-405.github.io`.
2. On GitHub, go to **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site goes live at [samcodex-405.github.io](https://samcodex-405.github.io) within a few minutes. Do a hard refresh (`Ctrl+Shift+R`) to see new changes.


# 📫 Let's Connect

[![GitHub](https://img.shields.io/badge/-GitHub-181717?style=flat&logo=GitHub&logoColor=white)](https://github.com/Samcodex-405)
[![LinkedIn](https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat&logo=LinkedIn&logoColor=white)](https://www.linkedin.com/in/shaniz-mumbua/)
[![Gmail](https://img.shields.io/badge/-Email-e54448?style=flat&logo=Gmail&logoColor=white)](mailto:shanizannmumbua@gmail.com)
[![Substack](https://img.shields.io/badge/-Substack-FF6719?style=flat&logo=Substack&logoColor=white)](https://becomingyueren.substack.com/)


---

<p align="center"><em>Built with curiosity, consistency, HTML, CSS and JavaScript by Yueren. 💙</em></p>
<p align="center">© 2026 Shaniz Ann Mumbua. All rights reserved.</p>
