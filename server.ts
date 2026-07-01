import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// In-memory contact submissions store (replace with DB in production)
const submissions: {
  name: string;
  email: string;
  message: string;
  timestamp: Date;
}[] = [];

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Server-side validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'All fields are required: name, email, message'
    });
  }

  if (name.length < 2) {
    return res.status(400).json({
      success: false,
      error: 'Name must be at least 2 characters'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid email format'
    });
  }

  if (message.length < 10) {
    return res.status(400).json({
      success: false,
      error: 'Message must be at least 10 characters'
    });
  }

  const submission = {
    name,
    email,
    message,
    timestamp: new Date()
  };

  submissions.push(submission);

  console.log(`[CONTACT] New submission from ${name} (${email})`);
  console.log(`[CONTACT] Message: ${message.substring(0, 100)}...`);

  return res.status(200).json({
    success: true,
    message: 'Your transmission has been secured. Prince will review and respond within 12 hours.',
    submissionCount: submissions.length
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    totalSubmissions: submissions.length
  });
});

app.listen(PORT, () => {
  console.log(`PrDevCore API Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Contact endpoint: http://localhost:${PORT}/api/contact`);
});