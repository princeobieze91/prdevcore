import type { VercelRequest, VercelResponse } from '@vercel/node';

// In-memory submissions store (resets on function cold start — replace with DB in production)
const submissions: {
  name: string;
  email: string;
  message: string;
  timestamp: Date;
}[] = [];

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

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
}