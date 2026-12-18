# Simplified Survey Campaign Builder

Configure a survey campaign from **Content** and **Styling** tabs with a **live mobile preview** that updates instantly (no save button).

**Live demo:** <PASTE_YOUR_DEPLOYED_URL_HERE>

## Setup Instructions
```bash
git clone <your-repo-url>
cd survey-campaign-builder
npm install
npm run dev
```
Production build: `npm run build` then `npm run preview`.

## Tech Stack
- React 19 (JavaScript) + Vite
- Plain CSS
- lottie-react (Lottie thank-you animations)
- Context API for state management

## Features
- Dynamic number of questions, dynamic options (min 2, add/delete, unlimited)
- Additional comments toggle, conditional logic (redirect by selected option)
- Optional Thank You page with media upload (PNG, JPG, JPEG, GIF, Lottie JSON)
- Full styling controls: appearance, title, subtitle, options (selected/unselected), comments, CTA, cross button, thank-you page
- Live mobile preview: delay, backdrop, cross button, working logic

## Folder Structure
```
src/
├── components/
│   ├── content/    ContentTab, QuestionEditor, ThankYouEditor
│   ├── styling/    StylingTab
│   ├── preview/    MobilePreview, CrossIcon
│   └── ui/         Fields, StyleEditors (reusable form components)
├── context/        BuilderContext (global state)
├── data/           defaultState
├── utils/          styleHelpers
├── App.jsx
├── main.jsx
└── index.css
```

## Deployment
Deployed on Vercel: <PASTE_YOUR_DEPLOYED_URL_HERE>