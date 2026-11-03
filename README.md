# Bowen OS — Personal Resume

A bilingual personal resume styled as a 1990s desktop, built with React and Vite.

**Website:** https://ttzevol.github.io/wubowen-resume/

## Features

- Pixel icons, document windows, a project directory, and a working taskbar.
- Chinese and English content with automatic browser-language selection.
- A manual language preference that persists across visits; select Auto to follow the browser again.
- Responsive layouts for desktop and mobile.
- A print view containing the complete resume in the selected language.

## Development

```sh
npm ci
npm run dev
```

## Validation and production build

```sh
npm run lint
npm run build
```

## Content

Chinese resume data is in `src/resume-data.js`; English data is in `src/resume-data-en.js`. Interface translations and language preference handling are in `src/i18n.js`.

Automatic mode uses the first supported Chinese or English language in the browser's ordered preferences, falling back to English. Chinese language variants use the Simplified Chinese version. Language selection happens in the browser; manual preferences are stored locally when available.

## Deployment

The GitHub Pages workflow builds and deploys pushes to `main`. The application base path is `/wubowen-resume/`.
