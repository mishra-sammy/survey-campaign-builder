# Simplified Survey Campaign Builder

Configure a survey campaign from **Content** and **Styling** tabs with a **live mobile preview** that updates instantly (no save button).

**Live Demo:** https://survey-campaign-builder-pied.vercel.app/

## Setup Instructions

```bash
git clone https://github.com/mishra-sammy/survey-campaign-builder.git
cd survey-campaign-builder
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 (JavaScript) + Vite
- Plain CSS
- lottie-react (Lottie thank-you animations)
- Context API for state management

## Features

- Dynamic number of questions and options (minimum 2, add/delete, unlimited)
- Additional comments toggle
- Conditional logic (redirect based on selected option)
- Optional Thank You page with media upload (PNG, JPG, JPEG, GIF, Lottie JSON)
- Full styling controls: appearance, title, subtitle, options (selected/unselected), comments, CTA, cross button, thank-you page
- Live mobile preview: delay, backdrop, cross button, working logic

## Folder Structure

```text
src/
├── components/
│   ├── content/    ContentTab, QuestionEditor, ThankYouEditor
│   ├── styling/    StylingTab
│   ├── preview/    MobilePreview, CrossIcon
│   └── ui/         Fields, StyleEditors
├── context/        BuilderContext
├── data/           defaultState
├── utils/          styleHelpers
├── App.jsx
├── main.jsx
└── index.css
```

## Deployment

Deployed on Vercel:

https://survey-campaign-builder-pied.vercel.app/

**GitHub Repository:** https://github.com/mishra-sammy/survey-campaign-builder