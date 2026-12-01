# WV Vet Connect

Name: Jeremy Francis
Course: CSCT 230 Intermediate Web Design - W15 Final Website Project

## About

WV Vet Connect is a resource hub for veterans and their families in West Virginia. It puts benefits, health care, jobs, education, and local events in one place so veterans can find what they need quickly.

## Pages

| Page | File |
| --- | --- |
| Home | index.html |
| Benefits | benefits.html |
| Health & Mental Health | health.html |
| Jobs & Education | jobs.html |
| Events | events.html |
| Contact | contact.html |
| Custom 404 | 404.html |

## Technologies Used

- HTML5
- CSS3 (custom properties, nesting, clamp)
- Bootstrap 5.3.3 (CDN)
- Fuse.js 7.0.0 (CDN) for the home page search, code in js/search.js
- Geolocation API to find the nearest VA clinic from a set of static data
- Font Awesome 6.5.1 and Google Fonts (Oswald, Nunito Sans)
- GitHub Pages

## Bootstrap Components

Navbar, cards, accordion, list groups, breadcrumbs, buttons, alerts, spinners, and forms with validation.

## Folder Structure

```
final-project/
├── index.html, benefits.html, health.html, jobs.html, events.html, contact.html, 404.html
├── css/styles.css
├── js/
│   ├── layout.js     shared crisis bar, header and footer for every page
│   ├── nearest.js    finds the closest VA locations with the browser Geolocation API
│   ├── search.js     home page search (Fuse.js)
│   ├── contact.js    contact form validation
│   └── benefits.js   opens the matching accordion item from the URL
└── images/
    ├── brand/        logo.svg, favicon.svg, apple-touch-icon.png
    └── photos/       each photo in 480, 800, 1200 and 1600 px widths
```

File names are lowercase with hyphens because GitHub Pages URLs are case-sensitive.

## Accessibility

- One h1 per page and a clear heading order
- Skip to main content link
- Active page shown in the nav with aria-current
- Alt text on all meaningful images
- Colors checked for WCAG AA contrast
- Animations turn off for users who prefer reduced motion

## Notes

Event details are examples for this class project. The contact form is a demo and does not send messages.
