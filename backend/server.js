const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary in-memory course storage (or swap with MongoDB/database from zyBooks)
let courses = [
  { 
    id: 1, 
    name: 'SDEV 225 - Web Development', 
    description: 'Advanced web dev and backend integration',
    subject: 'Software Development',
    credits: 3
  }
];

// ROOT ROUTE: Friendly message so Render doesn't show "Cannot GET /"
app.get('/', (req, res) => {
  res.send('CollegeConnect Backend API is running successfully! Access courses at /api/courses');
});

// READ: Get all courses
app.get('/api/courses', (req, res) => {
  res.json(courses);
});

// CREATE: Add a new course
app.post('/api/courses', (req, res) => {
  const newCourse = { id: Date.now(), ...req.body };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

// UPDATE: Edit an existing course
app.put('/api/courses/:id', (req, res) => {
  const courseId = parseInt(req.params.id);
  const index = courses.findIndex(c => c.id === courseId);
  
  if (index !== -1) {
    courses[index] = { ...courses[index], ...req.body, id: courseId };
    res.json(courses[index]);
  } else {
    res.status(404).json({ message: 'Course not found' });
  }
});

// DESTROY (DELETE): Remove a course
app.delete('/api/courses/:id', (req, res) => {
  const courseId = parseInt(req.params.id);
  courses = courses.filter(c => c.id !== courseId);
  res.json({ message: 'Course deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});