import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const failures = [];

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function fail(message) {
  failures.push(message);
}

function tokensFromBlock(css, selector) {
  const start = css.indexOf(selector);
  const open = css.indexOf('{', start);
  const close = css.indexOf('\n}', open);
  if (start < 0 || open < 0 || close < 0) {
    fail('Missing token block for ' + selector);
    return {};
  }
  const body = css.slice(open + 1, close);
  return Object.fromEntries(
    Array.from(body.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g), token => [token[1], token[2].trim()])
  );
}

const tokenCss = read('assets/css/tokens.css');
const tokenJson = JSON.parse(read('assets/tokens/tokens.json'));
const cssLight = tokensFromBlock(tokenCss, ':root {');
const cssDark = tokensFromBlock(tokenCss, ':root[data-theme="dark"]');

if (JSON.stringify(cssLight) !== JSON.stringify(tokenJson.themes.light)) {
  fail('tokens.json light values do not match tokens.css');
}
if (JSON.stringify(cssDark) !== JSON.stringify(tokenJson.themes.dark)) {
  fail('tokens.json dark values do not match tokens.css');
}

const htmlFiles = ['index.html', 'examples/plain-html.html'];
for (const relativePath of htmlFiles) {
  const html = read(relativePath);
  if (/\sstyle\s*=/.test(html)) fail(relativePath + ' contains an inline style attribute');
  if (!html.includes('lang="en-GB"')) fail(relativePath + ' does not declare en-GB');
  if (!html.includes('class="skip-link"')) fail(relativePath + ' has no skip link');
  if (!html.includes('id="main"')) fail(relativePath + ' has no main target');

  const renderedHtml = html.replace(/<pre[\s\S]*?<\/pre>/g, '');
  for (const match of renderedHtml.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const value = match[1];
    if (/^(?:https?:|mailto:|tel:)/.test(value)) continue;
    const target = path.resolve(path.dirname(path.join(root, relativePath)), value);
    if (!fs.existsSync(target)) fail(relativePath + ' has a missing local asset ' + value);
  }
}

const mainCss = read('assets/css/main.css');
for (const match of mainCss.matchAll(/@import\s+url\("([^"]+)"\)/g)) {
  const target = path.join(root, 'assets/css', match[1]);
  if (!fs.existsSync(target)) fail('main.css imports missing file ' + match[1]);
}

const requiredFiles = [
  'README.md',
  'DESIGN_BRIEF.md',
  'AGENTS.md',
  'docs/SOURCE_AUDIT.md',
  'docs/LICENSING.md',
  'docs/LIMITATIONS.md'
];
for (const relativePath of requiredFiles) {
  if (!fs.existsSync(path.join(root, relativePath))) fail('Missing required file ' + relativePath);
}

if (failures.length) {
  console.error(failures.map(item => '- ' + item).join('\n'));
  process.exit(1);
}

console.log('Validation passed with ' + Object.keys(cssLight).length + ' light tokens and ' + Object.keys(cssDark).length + ' dark overrides.');

