const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function findYtDlp() {
  // 1. Try PATH first (works when session has correct PATH)
  try {
    const cmd = process.platform === 'win32' ? 'where yt-dlp' : 'which yt-dlp';
    const found = execSync(cmd, { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('\n')[0].trim();
    if (found && fs.existsSync(found)) return found;
  } catch { /* not in PATH */ }

  // 2. On Windows, check winget packages directory
  if (process.platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE || 'C:\\Users\\Default', 'AppData', 'Local');
    const wingetBase = path.join(localAppData, 'Microsoft', 'WinGet', 'Packages');
    if (fs.existsSync(wingetBase)) {
      const entries = fs.readdirSync(wingetBase);
      for (const entry of entries) {
        if (entry.startsWith('yt-dlp.yt-dlp_')) {
          const candidate = path.join(wingetBase, entry, 'yt-dlp.exe');
          if (fs.existsSync(candidate)) return candidate;
        }
      }
    }

    // 3. Check Scoop
    const scoopPath = path.join(process.env.USERPROFILE || '', 'scoop', 'shims', 'yt-dlp.exe');
    if (fs.existsSync(scoopPath)) return scoopPath;
  }

  return null;
}

function checkYtDlp() {
  return findYtDlp() !== null;
}

function formatDate(uploadDate) {
  if (!uploadDate || uploadDate.length !== 8) return uploadDate || 'unknown';
  return `${uploadDate.slice(0, 4)}-${uploadDate.slice(4, 6)}-${uploadDate.slice(6, 8)}`;
}

function sanitizeFilename(str) {
  return str.replace(/[<>:"/\\|?*\x00-\x1F]/g, '_');
}

function findPython() {
  for (const cmd of ['py', 'python', 'python3']) {
    const result = require('child_process').spawnSync(cmd, ['--version'], { encoding: 'utf-8' });
    if (!result.error && result.status === 0) return cmd;
  }
  return null;
}

function checkInstaloader() {
  const python = findPython();
  if (!python) return false;
  const result = require('child_process').spawnSync(python, ['-c', 'import instaloader'], { encoding: 'utf-8' });
  return !result.error && result.status === 0;
}

module.exports = { checkYtDlp, findYtDlp, findPython, checkInstaloader, formatDate, sanitizeFilename };
