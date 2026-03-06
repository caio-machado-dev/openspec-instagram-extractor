const { spawnSync } = require('child_process');
const path = require('path');
const { findPython } = require('./utils');

async function fetchVideos(username, sessionUser, limit = 10) {
  const python = findPython();
  if (!python) {
    console.error('Error: Python 3 not found. Install it from https://python.org');
    process.exit(1);
  }

  const helperScript = path.join(__dirname, 'instaloader_helper.py');
  // Scan at least limit*3 posts to have a meaningful ranking pool (min 30)
  const maxPosts = Math.max(limit * 3, 30);
  const args = [helperScript, username, sessionUser || '', String(maxPosts)];

  console.log(`Fetching videos from @${username}...`);

  // stdout piped (JSON lines), stderr inherited (shows progress live)
  const result = spawnSync(python, args, {
    encoding: 'utf-8',
    maxBuffer: 100 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'inherit'],
  });

  if (result.error) {
    console.error(`Error running instaloader helper: ${result.error.message}`);
    process.exit(1);
  }

  const lines = (result.stdout || '').split('\n').filter(l => l.trim());

  if (lines.length === 0) {
    if (result.status !== 0) {
      process.exit(1);
    }
    console.warn(`No videos found for @${username}`);
    return [];
  }

  const videos = lines.map(line => {
    try { return JSON.parse(line); } catch { return null; }
  }).filter(Boolean);

  return videos;
}

module.exports = { fetchVideos };
