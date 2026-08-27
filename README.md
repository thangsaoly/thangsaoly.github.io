# Thang Saoly — Developer Portfolio

> **Live site:** [thangsaoly.github.io](https://thangsaoly.github.io)

Personal portfolio website built with pure HTML, CSS & JavaScript — premium black, white & yellow theme.

## ✨ Features

- **Single Data Source (`assets/js/data.js`)**: All personal info, projects, skills, education, and experience live in one easy-to-edit file.
- Fixed left sidebar with typing animation & smooth nav
- Scroll-reveal animations on all sections
- Animated stat counters on hero
- Timeline for Education
- Experience cards with tech tags
- Projects grid with icons & links
- Skills grouped by category
- Contact section with form (Formspree)
- Fully responsive — mobile sidebar with overlay
- Zero dependencies (vanilla HTML/CSS/JS)

## 📁 Structure

```
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── data.js       <-- ✏️ Edit all your information here!
│   │   └── main.js       <-- Core UI & animations logic
│   └── img/profile.jpg
└── README.md
```

## 🛠️ How to Customize Your Portfolio

Open **`assets/js/data.js`** and modify the `portfolioData` object:
- **`personal`**: Name, title, typing strings, stats, social links, resume link
- **`about`**: Bio paragraphs, key details, interests
- **`education`**: Schools, degrees, years, descriptions
- **`experience`**: Jobs, internships, roles, tags
- **`projects`**: Project titles, descriptions, icons, tags, GitHub / live demo links
- **`skills`**: Skill groups and tools
- **`contact`**: Contact links & Formspree ID

## 📬 Contact Form Setup

In `assets/js/data.js`, replace `formspreeId: "YOUR_FORM_ID"` with your [Formspree](https://formspree.io) form ID to activate the contact form.

## 🚀 Deploy to GitHub Pages

1. Create a new repo named **`thangsaoly.github.io`** on GitHub
2. Push this code to the `main` branch
3. Go to **Settings → Pages → Source: Deploy from branch → main / (root)**
4. Your site will be live at `https://thangsaoly.github.io` within ~60 seconds
