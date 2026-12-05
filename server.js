const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Node.js application is running in Docker!',
    hostname: os.hostname(),
    commit: process.env.COMMIT_HASH || 'local',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
