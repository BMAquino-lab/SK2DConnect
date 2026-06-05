import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

let projects = [
  {
    id: 'atikha-ofw-seminar',
    title: 'ATIKHA: OFW Seminar for Kids',
    category: 'Education',
    status: 'published',
    featured: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'pride-march',
    title: 'Pride March',
    category: 'Community',
    status: 'published',
    featured: true,
    createdAt: new Date().toISOString(),
  },
];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'SK2D Connect API' });
});

app.get('/api/projects', (_req, res) => {
  res.json(projects);
});

app.post('/api/projects', (req, res) => {
  const project = {
    id: crypto.randomUUID(),
    status: 'draft',
    featured: false,
    createdAt: new Date().toISOString(),
    ...req.body,
  };

  projects.unshift(project);
  res.status(201).json(project);
});

app.put('/api/projects/:id', (req, res) => {
  const projectIndex = projects.findIndex((project) => project.id === req.params.id);

  if (projectIndex === -1) {
    res.status(404).json({ message: 'Project not found' });
    return;
  }

  projects[projectIndex] = {
    ...projects[projectIndex],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };

  res.json(projects[projectIndex]);
});

app.delete('/api/projects/:id', (req, res) => {
  const originalLength = projects.length;
  projects = projects.filter((project) => project.id !== req.params.id);

  if (projects.length === originalLength) {
    res.status(404).json({ message: 'Project not found' });
    return;
  }

  res.status(204).send();
});

app.listen(port, () => {
  console.log(`SK2D Connect API listening on http://127.0.0.1:${port}`);
});
