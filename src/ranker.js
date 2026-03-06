function rankVideos(videos, sortBy, limit) {
  if (videos.length === 0) return [];

  const sorted = [...videos].sort((a, b) => {
    const primary = b[sortBy] - a[sortBy];
    if (primary !== 0) return primary;
    // tiebreak: more recent first
    return (b.rawDate || '').localeCompare(a.rawDate || '');
  });

  if (videos.length < limit) {
    console.warn(`Only ${videos.length} video(s) available, downloading all.`);
  }

  const top = sorted.slice(0, limit);
  printRankingTable(top, sortBy);
  return top;
}

function printRankingTable(videos, sortBy) {
  const sortLabel = sortBy === 'views' ? 'Views' : 'Likes';
  console.log(`\nTop ${videos.length} videos ranked by ${sortLabel}:`);
  console.log('─'.repeat(70));
  console.log(
    '#'.padEnd(4) +
    'ID'.padEnd(14) +
    'Date'.padEnd(14) +
    'Views'.padEnd(14) +
    'Likes'
  );
  console.log('─'.repeat(70));

  videos.forEach((v, i) => {
    const rank = String(i + 1).padEnd(4);
    const id = String(v.id).slice(0, 12).padEnd(14);
    const date = String(v.timestamp).padEnd(14);
    const views = String(v.views).padEnd(14);
    const likes = String(v.likes);
    console.log(`${rank}${id}${date}${views}${likes}`);
  });

  console.log('─'.repeat(70));
  console.log('');
}

module.exports = { rankVideos };
