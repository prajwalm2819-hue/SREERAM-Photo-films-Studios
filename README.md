# SREERAM Photo Films Studios

A responsive photography studio website built with plain HTML, CSS, and JavaScript. No build step, framework, or package installation is required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a current browser. For the best local experience, serve the folder over HTTP (for example, `python -m http.server 8000`) and visit `http://localhost:8000`.

The site uses external Unsplash image URLs and Google Fonts; those assets require an internet connection. If a browser blocks remote fonts, the site falls back to Georgia and Arial. The page is built with standard HTML, CSS, and JavaScript and includes responsive layouts for phones, tablets, and desktops.

## Features

- Responsive photography studio landing page, service list, portfolio gallery, category filters, lightbox, packages, testimonials, FAQ, and contact details.
- Mobile navigation, light/dark theme toggle, and WhatsApp contact shortcut.
- Enquiry form with browser validation. Submitting opens the visitor's default email app with the enquiry addressed to `shankarnari70@gmail.com`.
- Contact phone/WhatsApp: `+91 99646 13990`.

## Deploy

This static site can be hosted on GitHub Pages or any static web host. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. GitHub Pages will publish the site at the URL shown in Pages settings.

## Important: forms and admin

This version is a static frontend. Enquiries are handed off to the visitor's email application; they are not saved to a database. A secure admin dashboard, online booking storage, payment handling, and editable content require a backend service and authenticated server-side access. Do not put secret keys or customer data in this static repository. The studio address, social profile URLs, package prices, and sample portfolio images should be updated with verified studio information before launch.
