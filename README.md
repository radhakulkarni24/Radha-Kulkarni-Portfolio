# Radha Kulkarni — Developer Portfolio

A responsive full-stack developer portfolio built with React, Vite, Node.js and Express.

## Features
- Responsive dark portfolio UI
- About, experience, skills, projects and contact sections
- Resume download link (add your PDF at `client/public/Radha-Kulkarni-Resume.pdf`)
- Contact form connected to an Express API
- Optional email delivery with Nodemailer

## Requirements
- Node.js 18+
- npm

## Run locally

```bash
npm run install:all
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000  
API health check: http://localhost:5000/api/health

## Configure email (optional)
The contact form works in demo mode and logs messages on the backend by default. To receive messages by email:

1. Copy `server/.env.example` to `server/.env`.
2. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO`.
3. Restart the server.

For Gmail, use an app password rather than your regular account password. Never commit `.env`.

## Add your resume
Place your latest PDF in `client/public/` and name it `Radha-Kulkarni-Resume.pdf`. The Download Resume button will then work.

## Publish on GitHub
Create a new public repository, for example `radha-kulkarni-portfolio`, then run:

```bash
git init
git add .
git commit -m "Build developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/radha-kulkarni-portfolio.git
git push -u origin main
```

## Deploy
- Frontend: Vercel or Netlify (root directory: `client`, build command: `npm run build`, output: `dist`). Set `VITE_API_URL` to your deployed backend URL plus `/api`.
- Backend: Render, Railway or another Node hosting provider (root directory: `server`, start command: `npm start`). Set the environment variables there.

Update the GitHub and LinkedIn URLs in `client/src/data/portfolio.js` before publishing. Replace any project repository/demo URLs with your actual links; placeholder links are intentionally omitted.
