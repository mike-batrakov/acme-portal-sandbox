import express from 'express';

const router = express.Router();

router.get('/', (_req, res) => {
  res.status(200).contentType('text/html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Acme Portal Meadow</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, sans-serif;
      background: #f1f8e9;
      color: #1b3a1a;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    header {
      background: #1e4620;
      color: #fff;
      padding: 3rem 1.5rem 2rem;
      text-align: center;
    }
    header h1 {
      font-size: 2.5rem;
      letter-spacing: -0.5px;
      margin-bottom: 0.75rem;
    }
    header p.subtitle {
      font-size: 1.15rem;
      color: #c8e6c9;
      max-width: 540px;
      margin: 0 auto 1.75rem;
    }
    a.cta-button {
      display: inline-block;
      background: #2e7d32;
      color: #fff;
      text-decoration: none;
      padding: 0.75rem 2rem;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      transition: background 0.2s;
    }
    a.cta-button:hover { background: #1b5e20; }
    main {
      flex: 1;
      max-width: 960px;
      width: 100%;
      margin: 3rem auto;
      padding: 0 1.5rem;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.5rem;
    }
    .card {
      background: #fff;
      border-radius: 10px;
      padding: 1.75rem 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .card h2 {
      font-size: 1.15rem;
      margin-bottom: 0.5rem;
      color: #2e7d32;
    }
    .card p { font-size: 0.95rem; color: #555; }
    footer {
      text-align: center;
      padding: 1.5rem;
      font-size: 0.85rem;
      background: #1e4620;
      color: #c8e6c9;
    }
  </style>
</head>
<body>
  <header>
    <h1>Acme Portal Meadow</h1>
    <p class="subtitle">A calm, open space to help your projects, services, and teams grow.</p>
    <a class="cta-button" href="/dashboard">Enter the Meadow</a>
  </header>
  <main>
    <div class="cards">
      <div class="card">
        <h2>Open Fields</h2>
        <p>Plenty of room for every project to stretch out in one home base.</p>
      </div>
      <div class="card">
        <h2>Fresh Growth</h2>
        <p>Watch your services flourish and see what needs care at a glance.</p>
      </div>
      <div class="card">
        <h2>Calm Pastures</h2>
        <p>Ship releases at an easy pace with shared, repeatable workflows.</p>
      </div>
    </div>
  </main>
  <footer>
    &copy; 2024 Acme Corporation. All rights reserved.
  </footer>
</body>
</html>`);
});

export default router;
