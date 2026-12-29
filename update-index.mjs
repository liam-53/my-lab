#!/usr/bin/env node
/**
 * 扫描 web/ 和 scripts/ 下的所有小 case，自动生成：
 * 1. 根目录 README.md（仓库总索引）
 * 2. 根目录 index.html（GitHub Pages 作品墙入口）
 *
 * 用法：node update-index.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OWNER = 'liam-53';
const REPO = 'my-lab';
const REPO_URL = `https://github.com/${OWNER}/${REPO}`;
const PAGES_BASE = `https://${OWNER}.github.io/${REPO}`;

const PREVIEW_CANDIDATES = [
  'preview.webp',
  'preview.png',
  'preview.jpg',
  'preview.jpeg',
  'demo.gif',
  'assets/preview.webp',
  'assets/preview.png',
  'assets/screenshot.webp',
  'assets/screenshot.png',
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeMdCell(str) {
  return String(str).replaceAll('|', '\\|').replaceAll('\n', ' ').trim();
}

function prettifySlug(folderName) {
  return folderName
    .replace(/^\d{4}-\d{2}-\d{2}-/, '')
    .split('-')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

function parseReadme(readmePath, folderName) {
  const dateMatch = folderName.match(/^(\d{4}-\d{2}-\d{2})-/);
  let date = dateMatch ? dateMatch[1] : '';
  let title = prettifySlug(folderName);
  let summary = '';
  let tags = [];

  if (!fs.existsSync(readmePath)) {
    return { date, title, summary, tags };
  }

  const content = fs.readFileSync(readmePath, 'utf8');
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('# ') && title === prettifySlug(folderName)) {
      title = trimmed.slice(2).trim();
      continue;
    }

    if (trimmed.startsWith('> ') && !summary) {
      summary = trimmed.slice(2).trim();
      continue;
    }

    const dateLine = trimmed.match(/^-\s*\*\*(?:日期|Date)\*\*[：:]\s*(.+)$/i);
    if (dateLine && !date) {
      date = dateLine[1].trim();
      continue;
    }

    const tagLine = trimmed.match(/^-\s*\*\*(?:标签|Tags?)\*\*[：:]\s*(.+)$/i);
    if (tagLine) {
      const codeMatches = [...tagLine[1].matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
      tags = codeMatches.length > 0
        ? codeMatches
        : tagLine[1].split(/[,，/\s]+/).map((s) => s.trim()).filter(Boolean);
    }
  }

  return { date, title, summary, tags };
}

function scanSection(sectionDir) {
  const fullDir = path.join(__dirname, sectionDir);
  if (!fs.existsSync(fullDir)) return [];

  const entries = fs
    .readdirSync(fullDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_'))
    .map((d) => d.name)
    .sort((a, b) => b.localeCompare(a));

  return entries.map((name) => {
    const itemDir = path.join(fullDir, name);
    const meta = parseReadme(path.join(itemDir, 'README.md'), name);
    const hasIndexHtml = fs.existsSync(path.join(itemDir, 'index.html'));
    const previewFile = PREVIEW_CANDIDATES.find((file) => fs.existsSync(path.join(itemDir, file))) || null;

    return {
      section: sectionDir,
      name,
      relPath: `${sectionDir}/${name}`,
      date: meta.date || '—',
      title: meta.title,
      summary: meta.summary || '暂无简介',
      tags: meta.tags,
      hasIndexHtml,
      previewFile,
      liveUrl: sectionDir === 'web' && hasIndexHtml ? `${PAGES_BASE}/${sectionDir}/${name}/` : null,
      repoUrl: `${REPO_URL}/tree/main/${sectionDir}/${name}`,
    };
  });
}

function buildReadme(webCases, scriptCases) {
  const webRows = webCases.length
    ? webCases
        .map((c) => {
          const tags = c.tags.map((t) => `\`${t}\``).join(' ') || '—';
          const links = c.liveUrl
            ? `[在线预览](${c.liveUrl}) · [源码](./${c.relPath})`
            : `[查看](./${c.relPath})`;
          return `| ${c.date} | [${escapeMdCell(c.title)}](./${c.relPath}) | ${tags} | ${escapeMdCell(c.summary)} | ${links} |`;
        })
        .join('\n')
    : '| — | 暂无案例 | — | — | — |';

  const scriptRows = scriptCases.length
    ? scriptCases
        .map((c) => {
          const tags = c.tags.map((t) => `\`${t}\``).join(' ') || '—';
          return `| ${c.date} | [${escapeMdCell(c.title)}](./${c.relPath}) | ${tags} | ${escapeMdCell(c.summary)} |`;
        })
        .join('\n')
    : '| — | 暂无脚本（将新脚本放入 `scripts/YYYY-MM-DD-name/`） | — | — |';

  return `# my-lab

> Daily frontend demos, UI experiments, and utility scripts.

- **在线画廊（GitHub Pages）**：${PAGES_BASE}/
- **当前收录**：${webCases.length} 个前端页面 · ${scriptCases.length} 个脚本工具

---

## Web Demos（\`web/\`）

| 日期 | 名称 | 标签 | 简介 | 链接 |
| --- | --- | --- | --- | --- |
${webRows}

---

## Script Tools（\`scripts/\`）

| 日期 | 名称 | 标签 | 简介 |
| --- | --- | --- | --- |
${scriptRows}

---

## 日常新增流程

1. **前端页面**：在 \`web/\` 下新建 \`YYYY-MM-DD-name/\`，放入 \`index.html\`、可选 \`preview.png\` 和 \`README.md\`（参考 [\`_templates/web-README.md\`](./_templates/web-README.md)）。
2. **脚本工具**：在 \`scripts/\` 下新建 \`YYYY-MM-DD-name/\`，放入脚本与 \`README.md\`（参考 [\`_templates/script-README.md\`](./_templates/script-README.md)）。
3. **自动更新总目录与画廊页**：
   \`\`\`bash
   node update-index.mjs
   \`\`\`
4. **提交推送**：
   \`\`\`bash
   git add . && git commit -m "add: YYYY-MM-DD-name" && git push
   \`\`\`
`;
}

function buildGalleryHtml(webCases, scriptCases) {
  const webCardsHtml = webCases
    .map((c) => {
      const href = c.hasIndexHtml ? `./${c.relPath}/` : c.repoUrl;
      const thumbInner = c.previewFile
        ? `<img class="thumb-img" src="./${escapeHtml(c.relPath)}/${escapeHtml(c.previewFile)}" alt="${escapeHtml(c.title)}" loading="lazy" />`
        : c.hasIndexHtml
          ? `<iframe class="thumb-frame" src="./${escapeHtml(c.relPath)}/" title="${escapeHtml(c.title)}" loading="lazy" tabindex="-1" sandbox="allow-scripts allow-same-origin"></iframe>`
          : `<div class="thumb-empty">No preview</div>`;

      const tagsHtml = c.tags
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join('');

      return `        <article class="card">
          <a class="card-thumb" href="${escapeHtml(href)}" aria-label="打开 ${escapeHtml(c.title)}">
            ${thumbInner}
          </a>
          <div class="card-body">
            <div class="card-meta">
              <time class="card-date">${escapeHtml(c.date)}</time>
              <a class="card-src" href="${escapeHtml(c.repoUrl)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
            </div>
            <h2 class="card-title"><a href="${escapeHtml(href)}">${escapeHtml(c.title)}</a></h2>
            <p class="card-desc">${escapeHtml(c.summary)}</p>
            <div class="card-tags">${tagsHtml}</div>
          </div>
        </article>`;
    })
    .join('\n');

  const scriptsSectionHtml = scriptCases.length
    ? `
    <section class="section" aria-labelledby="scripts-heading">
      <div class="section-head">
        <h2 id="scripts-heading">Script Tools</h2>
        <span class="count">${scriptCases.length}</span>
      </div>
      <div class="script-list">
${scriptCases
  .map((c) => {
    const tagsHtml = c.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');
    return `        <a class="script-row" href="${escapeHtml(c.repoUrl)}" target="_blank" rel="noopener noreferrer">
          <time class="card-date">${escapeHtml(c.date)}</time>
          <div class="script-main">
            <span class="script-title">${escapeHtml(c.title)}</span>
            <span class="script-desc">${escapeHtml(c.summary)}</span>
          </div>
          <div class="card-tags">${tagsHtml}</div>
        </a>`;
  })
  .join('\n')}
      </div>
    </section>`
    : '';

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>my-lab — Liam</title>
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --bg: #f6f6f8;
      --surface: #ffffff;
      --ink: #14161c;
      --muted: #5c6270;
      --subtle: #8b91a0;
      --line: rgba(15, 20, 35, 0.08);
      --line-hover: rgba(15, 20, 35, 0.16);
      --radius: 16px;
      --ease: cubic-bezier(0.22, 1, 0.36, 1);
    }

    html, body {
      min-height: 100%;
      background: var(--bg);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "PingFang SC", sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    .page {
      max-width: 1120px;
      margin: 0 auto;
      padding: clamp(32px, 6vw, 72px) clamp(20px, 4vw, 40px) 80px;
    }

    .header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
      padding-bottom: 28px;
      border-bottom: 1px solid var(--line);
      margin-bottom: 36px;
    }

    .brand {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .brand h1 {
      font-size: clamp(24px, 4vw, 32px);
      font-weight: 650;
      letter-spacing: -0.03em;
      line-height: 1.1;
    }

    .brand p {
      font-size: 14.5px;
      color: var(--muted);
      line-height: 1.5;
    }

    .header-actions {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }

    .pill-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 34px;
      padding: 0 14px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--line);
      color: var(--ink);
      font-size: 13px;
      font-weight: 500;
      text-decoration: none;
      transition: border-color 180ms ease, transform 180ms var(--ease);
    }

    .pill-link:hover {
      border-color: var(--line-hover);
      transform: translateY(-1px);
    }

    .section + .section {
      margin-top: 52px;
    }

    .section-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 18px;
    }

    .section-head h2 {
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
    }

    .count {
      font-size: 11.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--subtle);
      background: rgba(15, 20, 35, 0.05);
      padding: 2px 8px;
      border-radius: 999px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
      gap: 22px;
    }

    .card {
      background: var(--surface);
      border-radius: var(--radius);
      border: 1px solid var(--line);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 1px 2px rgba(15, 20, 35, 0.03);
      transition: transform 240ms var(--ease), box-shadow 240ms var(--ease), border-color 180ms ease;
    }

    .card:hover {
      transform: translateY(-3px);
      border-color: var(--line-hover);
      box-shadow: 0 14px 30px -12px rgba(15, 24, 42, 0.12);
    }

    .card-thumb {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      background: #efeff2;
      overflow: hidden;
      border-bottom: 1px solid var(--line);
    }

    .thumb-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .thumb-frame {
      position: absolute;
      top: 0;
      left: 0;
      width: 1280px;
      height: 800px;
      border: 0;
      pointer-events: none;
      transform-origin: top left;
      background: #ffffff;
    }

    .thumb-empty {
      width: 100%;
      height: 100%;
      display: grid;
      place-items: center;
      font-size: 12px;
      color: var(--subtle);
    }

    .card-body {
      padding: 16px 18px 18px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }

    .card-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .card-date {
      font-family: ui-monospace, "SF Mono", Menlo, monospace;
      font-size: 11.5px;
      font-variant-numeric: tabular-nums;
      color: var(--subtle);
    }

    .card-src {
      font-size: 12px;
      color: var(--muted);
      text-decoration: none;
      transition: color 140ms ease;
    }

    .card-src:hover {
      color: var(--ink);
    }

    .card-title {
      font-size: 16px;
      font-weight: 600;
      letter-spacing: -0.015em;
      line-height: 1.3;
    }

    .card-title a {
      color: inherit;
      text-decoration: none;
    }

    .card-title a:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .card-desc {
      font-size: 13.5px;
      color: var(--muted);
      line-height: 1.55;
      flex: 1;
    }

    .card-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding-top: 4px;
    }

    .tag {
      font-size: 11px;
      font-weight: 500;
      color: var(--muted);
      background: rgba(15, 20, 35, 0.045);
      padding: 3px 8px;
      border-radius: 999px;
    }

    .script-list {
      display: flex;
      flex-direction: column;
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      overflow: hidden;
    }

    .script-row {
      display: grid;
      grid-template-columns: 96px 1fr auto;
      align-items: center;
      gap: 16px;
      padding: 14px 18px;
      color: inherit;
      text-decoration: none;
      border-bottom: 1px solid var(--line);
      transition: background 140ms ease;
    }

    .script-row:last-child {
      border-bottom: none;
    }

    .script-row:hover {
      background: rgba(15, 20, 35, 0.02);
    }

    .script-main {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .script-title {
      font-size: 14.5px;
      font-weight: 600;
    }

    .script-desc {
      font-size: 13px;
      color: var(--muted);
    }

    @media (max-width: 640px) {
      .script-row {
        grid-template-columns: 1fr;
        gap: 6px;
      }
    }
  </style>
</head>
<body>
  <main class="page">
    <header class="header">
      <div class="brand">
        <h1>my-lab</h1>
        <p>Daily frontend demos, UI experiments, and utility scripts.</p>
      </div>
      <div class="header-actions">
        <a class="pill-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </header>

    <section class="section" aria-labelledby="web-heading">
      <div class="section-head">
        <h2 id="web-heading">Web Demos</h2>
        <span class="count">${webCases.length}</span>
      </div>
      <div class="grid">
${webCardsHtml}
      </div>
    </section>
${scriptsSectionHtml}
  </main>

  <script>
    (() => {
      const frames = document.querySelectorAll('.thumb-frame');
      if (!frames.length) return;
      const updateScale = (frame) => {
        const box = frame.parentElement;
        if (!box) return;
        const scale = box.clientWidth / 1280;
        frame.style.transform = \`scale(\${scale})\`;
      };
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const frame = entry.target.querySelector('.thumb-frame');
          if (frame) updateScale(frame);
        }
      });
      frames.forEach((frame) => {
        updateScale(frame);
        if (frame.parentElement) ro.observe(frame.parentElement);
      });
    })();
  </script>
</body>
</html>
`;
}

const webCases = scanSection('web');
const scriptCases = scanSection('scripts');

fs.writeFileSync(path.join(__dirname, 'README.md'), buildReadme(webCases, scriptCases), 'utf8');
fs.writeFileSync(path.join(__dirname, 'index.html'), buildGalleryHtml(webCases, scriptCases), 'utf8');

console.log(`Updated README.md & index.html (${webCases.length} web demos, ${scriptCases.length} scripts).`);
