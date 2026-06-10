# Full-stack Personal Portfolio

A responsive portfolio website with a Node.js/Express backend, MongoDB project storage, and a plain HTML/CSS/JavaScript frontend.

## Features

- Responsive portfolio UI for projects, skills, profile stats, and contact.
- Express API routes for profile and project data.
- MongoDB persistence with automatic seed data.
- Local demo fallback when `MONGODB_URI` is not configured.
- Ready for deployment on Vercel, Render, Railway, or Heroku.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configure MongoDB

Create a `.env` file:

```bash
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net
MONGODB_DB=portfolio
```

The app seeds `data/projects.json` into the `projects` collection when the collection is empty.

## API

- `GET /api/health`
- `GET /api/profile`
- `GET /api/projects`
- `POST /api/projects`

Example project body:

```json
{
  "title": "New Project",
  "category": "Frontend",
  "summary": "Short project summary.",
  "description": "Longer project description.",
  "tech": ["HTML", "CSS", "JavaScript"],
  "year": "2026",
  "status": "Live",
  "impact": "What the project improved.",
  "repo": "https://github.com/yourusername/new-project",
  "demo": "https://example.com"
}
```

## Deployment Notes

- Vercel: import the repository, set `MONGODB_URI` and `MONGODB_DB`, and use `npm start`.
- Render or Railway: create a Node web service, set the same environment variables, and expose the assigned `PORT`.
- Heroku: create an app, add the MongoDB Atlas environment variables, and deploy the repository.
