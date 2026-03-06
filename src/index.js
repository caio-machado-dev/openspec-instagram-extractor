#!/usr/bin/env node

const { Command } = require('commander');
const { checkYtDlp, checkInstaloader } = require('./utils');
const { fetchVideos } = require('./scraper');
const { rankVideos } = require('./ranker');
const { downloadVideos } = require('./downloader');

const program = new Command();

program
  .name('instagram-extractor')
  .description('Download and rank videos from public Instagram accounts')
  .version('1.0.0')
  .addHelpText('after', `
Examples:
  $ instagram-extractor --account nasa --limit 5 --sort views
  $ instagram-extractor -a nasa -n 10 -o ./downloads --sort likes
`);

program
  .requiredOption('-a, --account <username>', 'Instagram username of the public account')
  .option('-n, --limit <number>', 'Number of top videos to download', '10')
  .option('-o, --output <dir>', 'Output directory for downloaded videos', './output')
  .option('--sort <criterion>', 'Sort videos by "views" or "likes"', 'views')
  .option('--session <username>', 'Instagram username whose saved instaloader session to use for auth');

program.parse(process.argv);

const opts = program.opts();

// Validate --limit
const limit = parseInt(opts.limit, 10);
if (isNaN(limit) || limit < 1) {
  console.error('Error: --limit must be a positive integer');
  process.exit(1);
}

// Validate --sort
if (!['views', 'likes'].includes(opts.sort)) {
  console.error('Error: --sort must be "views" or "likes"');
  process.exit(1);
}

// Check instaloader (scraping)
if (!checkInstaloader()) {
  console.error('Error: instaloader not found.');
  console.error('Install it with:  pip install instaloader');
  process.exit(1);
}

// Check yt-dlp (downloading)
if (!checkYtDlp()) {
  console.error('Error: yt-dlp not found.');
  console.error('Install it with:  winget install yt-dlp');
  process.exit(1);
}

async function main() {
  const { account, output, sort } = opts;

  const videos = await fetchVideos(account, opts.session, limit);

  if (videos.length === 0) {
    process.exit(0);
  }

  const ranked = rankVideos(videos, sort, limit);
  await downloadVideos(ranked, account, output);
}

main().catch(err => {
  console.error('Unexpected error:', err.message);
  process.exit(1);
});
