const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { sanitizeFilename, findYtDlp } = require('./utils');

function downloadVideos(videos, account, outputDir) {
  const ytDlp = findYtDlp();
  fs.mkdirSync(outputDir, { recursive: true });

  const total = videos.length;
  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < total; i++) {
    const video = videos[i];
    const rawDate = (video.rawDate || '').replace(/-/g, '');
    const filename = sanitizeFilename(`${account}_${rawDate}_${video.id}.mp4`);
    const filepath = path.join(outputDir, filename);

    if (fs.existsSync(filepath)) {
      console.log(`Skipping ${filename} (already exists)`);
      skipped++;
      continue;
    }

    console.log(`Downloading [${i + 1}/${total}] ${filename}...`);

    const result = spawnSync(
      ytDlp,
      [
        '--no-warnings',
        '--ignore-errors',
        '-o', filepath,
        '--merge-output-format', 'mp4',
        video.url,
      ],
      { stdio: 'inherit', encoding: 'utf-8' }
    );

    if (result.status === 0) {
      downloaded++;
    } else {
      console.warn(`Warning: Failed to download ${video.id}, skipping.`);
      failed++;
    }
  }

  console.log('');
  console.log(`Downloaded ${downloaded} video(s) to ${outputDir}/`);
  if (skipped > 0) console.log(`Skipped ${skipped} (already existed)`);
  if (failed > 0) console.log(`Failed ${failed}`);
}

module.exports = { downloadVideos };
