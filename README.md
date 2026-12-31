# Manas Pathak — Personal Portfolio

A personal portfolio website introducing **Manas Pathak**, his learning journey, areas of interest, and the technologies he is currently exploring. The site uses a dark editorial visual style with warm copper accents, responsive layouts, and subtle interactions.

> Built as a learning project and a work in progress.

## Live Website

[Visit my portfolio](https://manaspathak-portfolio.vercel.app/)

## Preview

**Live preview:** [https://manaspathak-portfolio.vercel.app/](https://manaspathak-portfolio.vercel.app/)

The portfolio includes:

- **Home** — introduction, profile image, social links, and primary navigation.
- **About** — a short introduction and learning approach.
- **What I'm Exploring** — web development, prompt engineering, and full-stack development interests.
- **Tech Stack** — HTML, CSS, JavaScript, Python, Django, and MySQL.
- **Journey** — a short note about the ongoing learning process.
- **Contact** — email and social links, copy-email actions, and a message form.

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts — Playfair Display and DM Sans
- Devicon — technology icons
- Font Awesome — interface and social icons
- Google Apps Script — contact-form email handling

## Project Structure

```text
Portfolio-Manas/
├── index.html       # Portfolio page and content
├── style.css        # Layout, styling, responsive rules, and animations
├── script.js        # Navigation, reveal effects, copy-email, and form logic
├── Image.webp       # Profile image
├── favicon.ico      # Browser favicon
├── favicon.png      # PNG favicon
└── README.md        # Project documentation
```

## Run Locally

This is a static website and does not require a package installation or build step.

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the **Live Server** extension for a local preview.
4. Keep the image and favicon files in the same folder as `index.html` so their relative paths resolve correctly.

## Contact Form

The contact form sends submissions to an email inbox through a deployed Google Apps Script web app. It does not use a Django backend or a database in this version.

The Apps Script endpoint is configured in `script.js` as `SCRIPT_URL`. If you fork or reuse this project, replace it with your own deployed endpoint and configure the Apps Script to accept form submissions and return a JSON response containing an `ok` property.

**Important:** The endpoint URL is visible in client-side JavaScript. Do not put passwords, private API keys, or other credentials in this repository. Add appropriate validation and abuse protection to your form endpoint before using it publicly.

## Customisation

- Update the text and links in `index.html`.
- Replace `Image.webp` with your own appropriately sized portrait, keeping the filename or updating the image path.
- Adjust the colour variables near the top of `style.css` to change the theme.
- Update the email address and social profile URLs in `index.html`.
- Update the contact endpoint in `script.js` if you use your own form service.

## Browser and Accessibility Notes

The page includes responsive layouts, semantic page sections, form labels, accessible status messages, navigation state attributes, and reduced-motion CSS support. Google Fonts and the icon libraries are loaded from third-party CDNs, so those visual assets require an internet connection.

## Status

This project is a personal learning portfolio. The content and code will evolve as new skills and projects are added.

## Author

**Manas Pathak**

- GitHub: [Hacker-Byte05](https://github.com/Hacker-Byte05)
- LinkedIn: [Manas Pathak](https://www.linkedin.com/in/manas-pathak-767ab4380/)
- Email: [manaspathak1977@gmail.com](mailto:manaspathak1977@gmail.com)

---

Made with passion by Manas Pathak.
