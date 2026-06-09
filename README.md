# Personal Portfolio — Full-Stack

A full-stack personal portfolio built with **Node.js + Express** backend and vanilla HTML/CSS/JS frontend.

## 🗂 Project Structure

```
portfolio/
├── server.js           # Express server + REST API
├── package.json
├── public/
│   ├── index.html      # Single-page app
│   ├── css/style.css   # All styles (dark theme, responsive)
│   └── js/app.js       # API calls, terminal animation, interactions
└── README.md
```

## ✨ Features

- **REST API** — `/api/profile`, `/api/projects`, `/api/contact`
- **Terminal hero animation** — types your name/role on load
- **Filter projects** — All / Featured toggle
- **Contact form** — with validation, API-backed submission
- **Smooth scroll, scroll-spy nav, scroll-reveal animations**
- **Responsive** — mobile-first, hamburger menu
- **In-memory DB** — swap for PostgreSQL/MongoDB in production

---

## 🚀 Running Locally

```bash
npm install
npm run dev       # with hot-reload (nodemon)
# or
npm start         # production
```

Open http://localhost:3000

---

## 🗄 Adding a Real Database

### PostgreSQL (Heroku / Railway)

```bash
npm install pg
```

```js
// In server.js, replace in-memory db with:
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.get('/api/projects', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM projects ORDER BY year DESC');
  res.json(rows);
});
```

Schema:
```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  tech TEXT[],
  github TEXT,
  live TEXT,
  featured BOOLEAN DEFAULT false,
  year INT
);
```

### MongoDB (Atlas)

```bash
npm install mongoose
```

```js
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI);

const ProjectSchema = new mongoose.Schema({
  title: String, description: String,
  tech: [String], github: String,
  live: String, featured: Boolean, year: Number
});
const Project = mongoose.model('Project', ProjectSchema);
```

---

## ☁️ Deployment

### Vercel (recommended for Node.js)

```bash
npm i -g vercel
vercel
```

Add a `vercel.json`:
```json
{
  "builds": [{ "src": "server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "server.js" }]
}
```

### Railway

1. Push to GitHub
2. New project → Deploy from GitHub repo
3. Add `DATABASE_URL` env var if using PostgreSQL
4. Done — Railway auto-detects Node.js

### Heroku

```bash
heroku create your-portfolio
git push heroku main
```

Add `Procfile`:
```
web: node server.js
```

---

## 🔧 Customizing

Edit `server.js` → update `db.profile` and `db.projects` with your real info.

| Field | Where |
|---|---|
| Name, bio, title, links | `db.profile` in server.js |
| Projects | `db.projects` array in server.js |
| Colors / fonts | `--accent`, `--bg` CSS variables in style.css |
| Skills | `db.profile.skills` in server.js |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js 18+, Express 4 |
| Database (prod) | PostgreSQL / MongoDB |
| Fonts | Playfair Display, Inter, JetBrains Mono |
| Deploy | Vercel / Railway / Heroku |
