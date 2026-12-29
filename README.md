# Praveen Raj Kalidoss — Portfolio

A responsive, portrait-free portfolio in a sand, cream, and white palette. Built with HTML, CSS, and JavaScript. Home, About, Services, Work, and Contact follow the section navigation pattern of the supplied reference.

## Preview

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173.

## Edit

- `dist/index.html`: profile, experience, education, certifications, and links.
- `dist/app.js`: featured project descriptions, navigation, tabs, clipboard, and motion preference.
- `dist/styles.css`: theme, layout, typography, and responsive styles.

## Publish

GitHub Pages serves `/docs` on the `main` branch. The `docs` directory is a publication copy of `dist`. Run the command below after edits, commit, and push to publish an update:

```powershell
Copy-Item -Path dist/* -Destination docs -Recurse -Force
```

## Content

Content was consolidated from 16 supplied resumes and the owner's public GitHub repositories. LinkedIn was behind an authentication wall; the supplied profile is linked without claiming that its contents were read. Conflicting academic grades and detection metrics were omitted. The Role-finder README credits a different author, so it is not represented as an original project. CyberSentinel's synthetic-data scope is stated explicitly.

The raw resume extraction and local review notes are excluded from version control. No private repositories, original resume files, personal phone numbers, or photographs are published.

Fonts: DM Sans and Italiana via Google Fonts, with system fallbacks. The interface supports keyboard navigation, reduced motion, and mobile layouts. No build tools or server-side services are required.
