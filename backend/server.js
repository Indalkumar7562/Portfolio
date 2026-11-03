const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 5001;
const DATA_FILE = path.join(__dirname, 'data', 'messages.json');

// Allowed Origins for CORS
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim()) 
  : ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000', 'http://localhost:5000', 'http://localhost:5001'];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or same-origin)
    if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    return callback(new Error('CORS policy: Not allowed by Access-Control-Allow-Origin'));
  },
  credentials: true
}));

app.use(express.json({ limit: '1mb' }));

// Ensure data file and directory exist
if (!fs.existsSync(DATA_FILE)) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, '[]');
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Indal Kumar Portfolio Backend',
    timestamp: new Date().toISOString()
  });
});

// Friendly root landing page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Portfolio Backend API</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0A0D14; color: #F8FAFC; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 1rem; }
          .card { background: #111622; padding: 2.5rem 2rem; border-radius: 1.25rem; border: 1px solid rgba(255,255,255,0.1); max-width: 500px; width: 100%; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.6); }
          .badge { display: inline-block; font-size: 0.75rem; font-family: monospace; background: rgba(139, 92, 246, 0.15); color: #C4B5FD; border: 1px solid rgba(139, 92, 246, 0.3); padding: 0.3rem 0.75rem; border-radius: 9999px; margin-bottom: 1rem; }
          h2 { color: #FFFFFF; margin: 0.5rem 0 0.75rem; font-size: 1.5rem; letter-spacing: -0.025em; }
          p { color: #94A3B8; font-size: 0.95rem; line-height: 1.6; margin: 0.5rem 0; }
          .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; background: linear-gradient(135deg, #7C3AED, #4F46E5); color: white; padding: 0.85rem 1.75rem; border-radius: 0.75rem; text-decoration: none; font-weight: 600; font-size: 0.95rem; margin-top: 1.5rem; box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4); transition: transform 0.2s, box-shadow 0.2s; }
          .btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(124, 58, 237, 0.6); }
          .code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: rgba(255,255,255,0.06); padding: 0.2rem 0.45rem; border-radius: 0.35rem; color: #38BDF8; font-size: 0.85rem; }
          .footer-links { margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid rgba(255,255,255,0.06); font-size: 0.8rem; color: #64748B; font-family: monospace; }
          .footer-links a { color: #A78BFA; text-decoration: none; }
          .footer-links a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="badge">● EXPRESS BACKEND ACTIVE</div>
          <h2>Backend API Server</h2>
          <p>You have reached the API service on port <span class="code">5001</span>.</p>
          <p>The interactive frontend portfolio is running live on port <span class="code">5173</span>:</p>
          <a class="btn" href="http://localhost:5173/">
            <span>Open Frontend Portfolio</span>
            <span>&rarr;</span>
          </a>
          <div class="footer-links">
            API Health: <a href="/api/health">/api/health</a> &bull; Messages: <a href="/api/messages">/api/messages</a>
          </div>
        </div>
      </body>
    </html>
  `);
});

// Receive contact form submissions
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    // Basic presence validation
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Please provide your name.' });
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Please provide your email address.' });
    }

    // Email format regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a message.' });
    }

    // Length boundary checks
    if (name.trim().length > 100) {
      return res.status(400).json({ error: 'Name cannot exceed 100 characters.' });
    }
    if (email.trim().length > 120) {
      return res.status(400).json({ error: 'Email cannot exceed 120 characters.' });
    }
    if (subject && subject.length > 200) {
      return res.status(400).json({ error: 'Subject cannot exceed 200 characters.' });
    }
    if (message.trim().length > 5000) {
      return res.status(400).json({ error: 'Message cannot exceed 5000 characters.' });
    }

    const cleanEntry = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject && typeof subject === 'string' && subject.trim() ? subject.trim() : 'General Inquiry / Opportunity',
      message: message.trim(),
      receivedAt: new Date().toISOString()
    };

    let existing = [];
    try {
      const fileData = fs.readFileSync(DATA_FILE, 'utf-8');
      existing = fileData ? JSON.parse(fileData) : [];
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.push(cleanEntry);
    fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2));

    console.log(`[Contact Form] New submission from ${cleanEntry.name} <${cleanEntry.email}> - "${cleanEntry.subject}"`);

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received. I will respond to you shortly.',
      id: cleanEntry.id
    });
  } catch (err) {
    console.error('Failed to process contact submission:', err);
    return res.status(500).json({
      error: 'An internal server error occurred while saving your message. Please reach out directly via email.'
    });
  }
});

// View all messages (simple admin view — local/internal use)
app.get('/api/messages', (req, res) => {
  try {
    const fileData = fs.readFileSync(DATA_FILE, 'utf-8');
    const existing = fileData ? JSON.parse(fileData) : [];
    res.json(existing);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read messages log' });
  }
});

// 404 handler for API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`🚀 Portfolio backend running at http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} in use, attempting ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer(DEFAULT_PORT);
