// 出典の点検で使う並べ方（#169）：同じホストは1つずつ順番に、ちがうホストどうしは同時に（max まで）
// 結果は items と同じ順に返す（報告の形を変えないため）
export const hostOf = (u) => {
  try {
    return new URL(u).hostname;
  } catch {
    return u;
  }
};

export async function perHost(items, urlOf, work, max = 4) {
  const groups = new Map();
  items.forEach((it, i) => {
    const h = hostOf(urlOf(it));
    if (!groups.has(h)) groups.set(h, []);
    groups.get(h).push(i);
  });
  const queue = [...groups.values()];
  const out = new Array(items.length);
  const lane = async () => {
    for (let g = queue.shift(); g; g = queue.shift()) {
      for (const i of g) out[i] = await work(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(max, queue.length) }, lane));
  return out;
}

// 同じホストが続けて n 回つながらなかったら、そのホストの残りは読まない（止まっているホストを何度も待たない・#169）
export function downHosts(n = 3) {
  const miss = new Map();
  return {
    isDown: (h) => (miss.get(h) || 0) >= n,
    note: (h, failed) => miss.set(h, failed ? (miss.get(h) || 0) + 1 : 0),
  };
}
