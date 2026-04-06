# Shoaib Shaikh — Portfolio Website

Personal portfolio website built with React, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React** (Vite) — fast development and static builds
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — scroll-triggered animations
- **EmailJS** — contact form without a backend

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
```

Static files are output to the `/dist` folder, ready for deployment.

## AI Recruiter Chatbot Setup

The chatbot is now AI-powered using Gemini and profile-grounded prompts.

1. Copy `.env.example` to `.env` for local development.
2. Add keys:
   - `GEMINI_API_KEY` for server-side API route (`/api/chat`)
   - `GEMINI_MODEL` optional, defaults to `gemini-1.5-flash-latest`
3. Restart dev server after updating environment variables.

### Notes

- On Vercel, set `GEMINI_API_KEY` in Project Settings -> Environment Variables.
- Keep `GEMINI_API_KEY` server-side only for production security.

## Deploy on Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import your GitHub repo
3. Vercel auto-detects Vite — click **Deploy**
4. Done! Your site is live.

## EmailJS Setup (Contact Form)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create an **Email Service** (e.g., connect your Gmail)
3. Create an **Email Template** with these variables:
   - `{{from_name}}` — sender's name
   - `{{from_email}}` — sender's email
   - `{{message}}` — the message body
4. Copy your **Service ID**, **Template ID**, and **Public Key**
5. Update `src/data/portfolioData.js`:

```js
export const emailjsConfig = {
  serviceId: "your_service_id",
  templateId: "your_template_id",
  publicKey: "your_public_key",
};
```

## Updating Content

All personal data lives in `src/data/portfolioData.js`. Edit that file to update your info, experience, projects, etc.

## Resume

Place your resume PDF at `public/resume.pdf` for the download button to work.
