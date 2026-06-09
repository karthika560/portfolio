const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── In-memory DB (replace with real DB in production) ─────────────────────────
const db = {
  profile: {
    name: "Alex Rivera",
    title: "Full-Stack Developer",
    tagline: "I build things for the web — fast, accessible, and thoughtfully designed.",
    email: "alex@example.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    bio: "5+ years crafting production-grade web applications. Passionate about clean architecture, developer tooling, and the intersection of design and engineering.",
    skills: [
      { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS"] },
      { category: "Backend",  items: ["Node.js", "Express", "Python", "Django"] },
      { category: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
      { category: "DevOps",   items: ["Docker", "AWS", "CI/CD", "Linux"] }
    ]
  },
  projects: [
    {
      id: 1,
      title: "Orbit — Project Management",
      description: "Real-time collaborative project management tool with Kanban boards, time tracking, and team analytics. Handles 10k+ concurrent users.",
      tech: ["React", "Node.js", "PostgreSQL", "WebSockets"],
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
      year: 2024
    },
    {
      id: 2,
      title: "Prism — Design System",
      description: "Accessible component library with 60+ components, dark mode, and full TypeScript support. Used by 12 internal teams.",
      tech: ["React", "TypeScript", "Storybook", "Radix UI"],
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
      year: 2024
    },
    {
      id: 3,
      title: "Flux — API Gateway",
      description: "High-performance API gateway with rate limiting, auth middleware, and real-time monitoring dashboard.",
      tech: ["Node.js", "Redis", "Docker", "Prometheus"],
      github: "https://github.com",
      live: null,
      featured: true,
      year: 2023
    },
    {
      id: 4,
      title: "Ledger — Finance Tracker",
      description: "Personal finance app with bank sync, smart categorization, and interactive spending visualizations.",
      tech: ["Next.js", "Prisma", "PostgreSQL", "Plaid API"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
      year: 2023
    },
    {
      id: 5,
      title: "Atlas — Travel Planner",
      description: "AI-assisted travel itinerary builder with offline maps, expense splitting, and collaborative editing.",
      tech: ["React Native", "Django", "MongoDB", "OpenAI"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
      year: 2022
    },
    {
      id: 6,
      title: "Pulse — Health Dashboard",
      description: "Wearable data aggregator connecting Fitbit, Apple Health, and Garmin into unified analytics.",
      tech: ["Vue.js", "FastAPI", "TimescaleDB", "D3.js"],
      github: "https://github.com",
      live: null,
      featured: false,
      year: 2022
    }
  ],
  messages: []
};

// ── API Routes ─────────────────────────────────────────────────────────────────
app.get('/api/profile', (req, res) => res.json(db.profile));

app.get('/api/projects', (req, res) => {
  const { featured } = req.query;
  let projects = db.projects;
  if (featured === 'true') projects = projects.filter(p => p.featured);
  res.json(projects);
});

app.get('/api/projects/:id', (req, res) => {
  const project = db.projects.find(p => p.id === parseInt(req.params.id));
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  const entry = {
    id: db.messages.length + 1,
    name, email, message,
    createdAt: new Date().toISOString()
  };
  db.messages.push(entry);
  console.log('📬 New contact:', entry);
  res.status(201).json({ success: true, message: 'Message received!' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio running at http://localhost:${PORT}`);
});
