/**
 * 生成 Lighthouse 报告（需本机已启动 dev server：npm run dev）。
 * 使用：node scripts/run-lighthouse.js
 */
const { spawnSync } = require('child_process');
const path = require('path');

const url = process.env.LH_URL || 'http://127.0.0.1:8080/';
const outBase = path.join(__dirname, '..', 'lighthouse-report');
const lhBin = path.join(__dirname, '..', 'node_modules', '.bin', 'lighthouse');

const args = [
  url,
  '--only-categories=performance',
  '--output=html,json',
  `--output-path=${outBase}`,
  '--preset=desktop',
  '--chrome-flags=--headless=new --no-sandbox --disable-gpu',
];

const res = spawnSync(lhBin, args, {
  stdio: 'inherit',
  env: process.env,
  shell: false,
});

if (res.error || res.status !== 0) {
  // eslint-disable-next-line no-console
  console.error('Lighthouse 失败：请确认已 npm install，并已 npm run dev 启动 8080 端口。');
  process.exit(res.status || 1);
}
