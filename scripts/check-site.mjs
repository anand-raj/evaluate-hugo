// Check built output without installing dependencies. Run after a production build.
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, relative, sep } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve(process.argv[2] ?? 'public');
const config = await readFile(new URL('../hugo.toml', import.meta.url), 'utf8');
const configuredURL = config.match(/^baseURL\s*=\s*'([^']+)'/m)?.[1];
assert(configuredURL, 'hugo.toml must define baseURL');
const base = new URL(process.env.SITE_BASE_URL || configuredURL);
const failures = [];
let pages = 0;
let links = 0;
const required = ['index.html', 'about/index.html', 'contact/index.html', 'news/index.html', '404.html', 'sitemap.xml', 'robots.txt', 'news/index.xml'];

async function exists(path) {
  try { return await stat(path); } catch { return null; }
}
async function* walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}
for (const file of required) {
  if (!(await exists(resolve(root, file)))) failures.push(`Missing required output: ${file}`);
}
for await (const file of walk(root)) {
  if (!file.endsWith('.html')) continue;
  pages++;
  const html = await readFile(file, 'utf8');
  const name = relative(root, file).split(sep).join('/');
  if (!/<html\b[^>]*lang\s*=\s*["']?en(?:["'\s>])/i.test(html)) failures.push(`${name}: missing page language`);
  const isRedirect = /<meta\b[^>]*http-equiv\s*=\s*["']?refresh(?:["'\s>])/i.test(html);
  if (!isRedirect && !/<meta\b[^>]*name\s*=\s*["']?viewport(?:["'\s>])/i.test(html)) failures.push(`${name}: missing viewport`);
  if (!isRedirect && [...html.matchAll(/<h1(?:\s|>)/gi)].length !== 1) failures.push(`${name}: expected one h1`);
  if (/<script\b/i.test(html)) failures.push(`${name}: unexpected client-side script`);
  if (/ZgotmplZ|&lt;script/i.test(html)) failures.push(`${name}: unsafe or invalid template output`);
  for (const tag of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt(?:\s*=|[\s>])/i.test(tag[0])) failures.push(`${name}: image without alt attribute`);
  }
  const pageURL = new URL(name.replace(/index\.html$/, ''), base);
  for (const match of html.matchAll(/\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
    const value = (match[1] ?? match[2] ?? match[3]).replaceAll('&amp;', '&');
    if (!value || value.startsWith('#') || /^(mailto:|tel:|data:)/i.test(value)) continue;
    let url;
    try { url = new URL(value, pageURL); } catch { failures.push(`${name}: malformed URL ${value}`); continue; }
    if (!['http:', 'https:'].includes(url.protocol)) { failures.push(`${name}: unsupported URL scheme ${value}`); continue; }
    if (url.origin !== base.origin) continue;
    if (!url.pathname.startsWith(base.pathname)) { failures.push(`${name}: URL escapes project path: ${value}`); continue; }
    const local = resolve(root, decodeURIComponent(url.pathname.slice(base.pathname.length)));
    if (local !== root && !local.startsWith(root + sep)) { failures.push(`${name}: URL escapes output directory`); continue; }
    const info = await exists(local);
    if (!info || (info.isDirectory() && !(await exists(resolve(local, 'index.html'))))) failures.push(`${name}: broken internal link ${value}`);
    links++;
  }
}
assert(pages >= 7, 'Expected home, about, contact, news, and sample article pages');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${pages} HTML pages and ${links} internal links/assets. Required pages, metadata, alt attributes, and project-path links passed.`);
}

