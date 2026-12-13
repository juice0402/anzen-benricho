import { test } from 'node:test';
import assert from 'node:assert/strict';
import { perHost, hostOf, downHosts } from '../scripts/host-pool.mjs';

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

test('ホストの取り出し', () => {
  assert.equal(hostOf('https://www.mhlw.go.jp/a/b.html'), 'www.mhlw.go.jp');
  assert.equal(hostOf('not a url'), 'not a url');
});

test('同じホストは1つずつ・ちがうホストは同時に4つまで・結果は元の順', async () => {
  const urls = [];
  for (let h = 0; h < 7; h++) for (let k = 0; k < 3; k++) urls.push(`https://h${h}.example/${k}`);
  urls.sort(() => 0.5 - Math.random());
  const busy = new Map();
  let now = 0;
  let peak = 0;
  const order = new Map();
  const res = await perHost(urls, (u) => u, async (u) => {
    const h = hostOf(u);
    assert.ok(!busy.get(h), `${h} を同時に読んだ`);
    busy.set(h, true);
    now++;
    peak = Math.max(peak, now);
    if (!order.has(h)) order.set(h, []);
    order.get(h).push(u);
    await wait(5);
    now--;
    busy.set(h, false);
    return `ok:${u}`;
  });
  assert.deepEqual(res, urls.map((u) => `ok:${u}`));
  assert.equal(peak, 4);
  // 同じホストの中は元の並びの順
  for (const [h, got] of order) assert.deepEqual(got, urls.filter((u) => hostOf(u) === h));
});

test('件数が少ないときと空のとき', async () => {
  assert.deepEqual(await perHost([], (u) => u, async () => 1), []);
  assert.deepEqual(await perHost(['https://a.example/'], (u) => u, async () => 'x'), ['x']);
});

test('続けて3回つながらないホストはあきらめる・間に成功があれば数えなおす', () => {
  const d = downHosts(3);
  d.note('a', true);
  d.note('a', true);
  d.note('a', false);
  d.note('a', true);
  d.note('a', true);
  assert.equal(d.isDown('a'), false);
  d.note('a', true);
  assert.equal(d.isDown('a'), true);
  assert.equal(d.isDown('b'), false);
});
