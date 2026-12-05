#!/usr/bin/env node
// Static contract checker for ClubFlow docs/api.
// Node built-ins only. This does not call an API; it checks that every indexed
// endpoint has an executable request/answer pair and that examples are listed.
//
//   node checks/pa4/static-contract-check.mjs [--repo .] [--json out.json]
//
// It reports: unpaired examples, endpoints without examples, examples whose
// method/path is not in the README index, unknown token names, request-body
// ellipses, malformed JSON answer bodies, and unknown error codes.

import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : dflt;
};
const REPO = path.resolve(opt('--repo', '.'));
const DOCS = path.join(REPO, 'docs', 'api');
const JSON_OUT = opt('--json', null);

if (!fs.existsSync(DOCS)) {
  console.error(`No docs/api directory at ${DOCS}`);
  process.exit(2);
}

const failures = [];
const warnings = [];
const fail = (where, message) => failures.push({ where, message });

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function fencedBlocks(text) {
  const lines = text.split(/\r?\n/);
  const blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(\s*)(`{3,}|~{3,})\s*([\w+-]*)/);
    if (!m) continue;
    const fence = m[2];
    const lang = m[3].toLowerCase();
    const body = [];
    let j = i + 1;
    for (; j < lines.length; j++) {
      const c = lines[j].match(/^\s*(`{3,}|~{3,})\s*$/);
      if (c && c[1][0] === fence[0] && c[1].length >= fence.length) break;
      body.push(lines[j]);
    }
    const indent = Math.min(
      ...body.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length),
      99,
    );
    blocks.push({
      lang,
      line: i + 1,
      lines: body.map((l) => l.slice(Math.min(indent, l.match(/^\s*/)[0].length))),
    });
    i = j;
  }
  return blocks;
}

function endpointKey(method, target) {
  const clean = target.split('?')[0].replace(/\/+$/, '') || '/';
  return `${method.toUpperCase()} ${clean}`;
}

function normalizePath(p) {
  return p
    .replace(/\{([^}]+)\}/g, ':$1')
    .replace(/<([^>]+)>/g, ':$1')
    .replace(/\/+$/, '') || '/';
}

function endpointPattern(endpoint) {
  const [method, rawPath] = endpoint.split(' ');
  const escaped = rawPath
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/:[\w-]+/g, '[^/]+');
  return new RegExp(`^${method} ${escaped}$`);
}

function shellWords(text) {
  const src = text.replace(/\\\r?\n/g, ' ').replace(/^\s*\$\s+/gm, '');
  const words = [];
  let cur = null;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === "'") {
      const j = src.indexOf("'", i + 1);
      cur = (cur || '') + src.slice(i + 1, j < 0 ? src.length : j);
      i = j < 0 ? src.length : j;
    } else if (ch === '"') {
      let j = i + 1;
      let buf = '';
      for (; j < src.length && src[j] !== '"'; j++) {
        if (src[j] === '\\' && j + 1 < src.length) j++;
        buf += src[j];
      }
      cur = (cur || '') + buf;
      i = j;
    } else if (/\s/.test(ch)) {
      if (cur !== null) words.push(cur);
      cur = null;
    } else {
      cur = (cur || '') + ch;
    }
  }
  if (cur !== null) words.push(cur);
  return words;
}

function parseRequest(block) {
  if (block.lang === 'http') {
    const first = block.lines.find((l) => l.trim())?.trim() || '';
    const m = first.match(/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+(\S+)/i);
    if (!m) return null;
    const bodyStart = block.lines.findIndex((l) => l.trim() === '');
    const body = bodyStart >= 0 ? block.lines.slice(bodyStart + 1).join('\n').trim() : '';
    return { method: m[1].toUpperCase(), target: m[2], body };
  }
  if (['sh', 'bash', 'shell', 'console'].includes(block.lang)) {
    const words = shellWords(block.lines.join('\n'));
    const start = words.indexOf('curl');
    if (start < 0) return null;
    let method = null;
    let target = null;
    let hasFormOrData = false;
    for (let i = start + 1; i < words.length; i++) {
      const w = words[i];
      if (w === '-X' || w === '--request') method = (words[++i] || '').toUpperCase();
      else if (w === '-F' || w === '--form' || w === '-d' || w === '--data' || w === '--data-raw' || w === '--data-binary' || w === '--json') {
        hasFormOrData = true;
        i += 1;
      } else if (/^https?:\/\//.test(w) || w.startsWith('/')) target = w;
    }
    if (!target) return { error: 'curl request has no URL' };
    const u = new URL(target, 'http://x');
    return {
      method: method || (hasFormOrData ? 'POST' : 'GET'),
      target: u.pathname,
      body: '',
    };
  }
  return null;
}

function parseLooseJson(src) {
  let s = '';
  const stack = [];
  let prev = '';
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '"') {
      let j = i + 1;
      for (; j < src.length; j++) {
        if (src[j] === '\\') { j++; continue; }
        if (src[j] === '"') break;
      }
      s += src.slice(i, j + 1);
      i = j;
      prev = '"';
      continue;
    }
    const dots = ch === '…' ? 1 : src.startsWith('...', i) ? 3 : 0;
    if (dots) {
      const top = stack[stack.length - 1];
      let k = i + dots;
      while (k < src.length && /\s/.test(src[k])) k++;
      const closing = src[k] === '}' || src[k] === ']';
      if (top === '{' && (prev === '{' || prev === ',')) s += '"\\u0000open":true';
      else if (top === '[' && (prev === '[' || prev === ',') && closing) s += '"\\u0000open"';
      else s += '"\\u0000any"';
      i += dots - 1;
      prev = 'v';
      continue;
    }
    if (ch === '{' || ch === '[') stack.push(ch);
    if (ch === '}' || ch === ']') stack.pop();
    if (!/\s/.test(ch)) prev = ch;
    s += ch;
  }
  return JSON.parse(s);
}

const readmePath = path.join(DOCS, 'README.md');
const readme = read(readmePath);
const endpoints = new Set();
for (const line of readme.split(/\r?\n/)) {
  const m = line.match(/^\|\s*(GET|POST|PUT|PATCH|DELETE)\s*\|\s*(\/api\/[^|]+?)\s*\|/i);
  if (m) endpoints.add(`${m[1].toUpperCase()} ${normalizePath(m[2].trim())}`);
}

const errorCodes = new Set();
for (const line of readme.split(/\r?\n/)) {
  const m = line.match(/^\|\s*(400|401|403|404|409|500)\s*\|\s*([A-Z_]+)\s*\|/);
  if (m) errorCodes.add(m[2]);
}

const frontend = read(path.join(REPO, 'FRONTEND.md'));
const demoAccounts = new Set();
for (const line of frontend.split(/\r?\n/)) {
  const m = line.match(/^\|\s*([\w-]+)\s*\|\s*(Executive|Applicant|Interviewer)(?:\s*\([^|]*\))?\s*\|/i);
  if (m) demoAccounts.add(m[1]);
}
const endpointPatterns = [...endpoints].map((endpoint) => ({
  endpoint,
  regex: endpointPattern(endpoint),
}));
const isIndexed = (key) => endpointPatterns.some((item) => item.regex.test(key));

const files = fs.readdirSync(DOCS)
  .filter((name) => name.endsWith('.md'))
  .sort((a, b) => (a === 'README.md' ? -1 : b === 'README.md' ? 1 : a.localeCompare(b)));

let executablePairs = 0;
let requestBlocks = 0;
let answerBlocks = 0;
let unknownEndpoints = 0;
let missingExamples = 0;
let unknownTokens = 0;
let malformedAnswers = 0;
let ellipsisBodies = 0;
let unknownCodes = 0;
const perFile = {};

for (const name of files) {
  const file = path.join(DOCS, name);
  const blocks = fencedBlocks(read(file));
  const items = [];
  for (const block of blocks) {
    const first = block.lines.find((l) => l.trim())?.trim() || '';
    if (block.lang === 'http') {
      if (/^HTTP\/\d(\.\d)?\s+\d{3}/i.test(first)) {
        items.push({ kind: 'answer', ...block });
        answerBlocks += 1;
      } else if (/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+\S+/i.test(first)) {
        items.push({ kind: 'request', ...block });
        requestBlocks += 1;
      }
    } else if (['sh', 'bash', 'shell', 'console'].includes(block.lang) && /\bcurl\b/.test(block.lines.join(' '))) {
      items.push({ kind: 'request', ...block });
      requestBlocks += 1;
    }
  }

  const filePairs = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const where = `${name}:${item.line}`;
    if (item.kind === 'answer') {
      fail(where, 'answer block has no request block before it');
      continue;
    }
    const next = items[i + 1];
    if (!next || next.kind !== 'answer') {
      fail(where, 'request block has no http answer block after it');
      continue;
    }
    const request = parseRequest(item);
    if (!request) {
      fail(where, 'could not parse request method and path');
      continue;
    }
    if (request.error) {
      fail(where, request.error);
      continue;
    }
    const key = endpointKey(request.method, request.target);
    filePairs.push({ where, key });
    executablePairs += 1;

    if (!isIndexed(key)) {
      unknownEndpoints += 1;
      fail(where, `example ${key} is not in the README endpoint index`);
    }
    if (/\.\.\.|…/.test(request.body || '')) {
      ellipsisBodies += 1;
      fail(where, 'request body contains an ellipsis placeholder');
    }

    const tokenMatches = [...item.lines.join('\n').matchAll(/\{\{token:([^}]+)\}\}/g)];
    for (const match of tokenMatches) {
      if (!demoAccounts.has(match[1])) {
        unknownTokens += 1;
        fail(where, `token name ${match[1]} is not a FRONTEND demo account`);
      }
    }

    const answerFirst = next.lines.find((l) => l.trim())?.trim() || '';
    const statusGraphic = answerFirst.match(/^HTTP\/\d(\.\d)?\s+(\d{3})/i);
    const answerBodyStart = next.lines.findIndex((l) => l.trim() === '');
    const answerBody = answerBodyStart >= 0 ? next.lines.slice(answerBodyStart + 1).join('\n').trim() : '';
    if (statusGraphic && statusGraphic[2] !== '204' && answerBody) {
      const contentType = next.lines.slice(0, answerBodyStart).join('\n');
      if (/application\/json/i.test(contentType)) {
        try {
          const parsed = parseLooseJson(answerBody);
          const code = parsed?.error?.code;
          if (code && !errorCodes.has(code)) {
            unknownCodes += 1;
            fail(where, `answer error code ${code} is not in the README table`);
          }
        } catch (error) {
          malformedAnswers += 1;
          fail(where, `answer JSON does not parse: ${error.message}`);
        }
      }
    }
    i += 1;
  }
  perFile[name] = { pairs: filePairs.length, requests: items.filter((i) => i.kind === 'request').length };
}

const exampleKeys = new Set();
for (const name of files) {
  const file = path.join(DOCS, name);
  const blocks = fencedBlocks(read(file));
  for (let i = 0; i < blocks.length; i++) {
    const req = parseRequest(blocks[i]);
    if (!req || req.error) continue;
    exampleKeys.add(endpointKey(req.method, req.target));
  }
}
for (const { endpoint, regex } of endpointPatterns.sort((a, b) => a.endpoint.localeCompare(b.endpoint))) {
  if (![...exampleKeys].some((key) => regex.test(key))) {
    missingExamples += 1;
    fail('README.md', `endpoint ${endpoint} has no executable example`);
  }
}

const nonExecutableHeadings = [];
for (const name of files) {
  const lines = read(path.join(DOCS, name)).split(/\r?\n/);
  lines.forEach((line, index) => {
    if (/^###\s+.*non-executable/i.test(line)) {
      nonExecutableHeadings.push(`${name}:${index + 1}: ${line.replace(/^###\s+/, '')}`);
    }
  });
}

const summary = {
  repo: REPO,
  files: files.length,
  endpoints: endpoints.size,
  executablePairs,
  requestBlocks,
  answerBlocks,
  missingExamples,
  unknownEndpoints,
  unknownTokens,
  malformedAnswers,
  ellipsisBodies,
  unknownCodes,
  demoAccounts: [...demoAccounts].sort(),
  failures,
  warnings,
  perFile,
  nonExecutableHeadings,
};

console.log('ClubFlow static contract check');
console.log(`repo: ${REPO}`);
console.log(`files: ${summary.files}`);
console.log(`indexed endpoints: ${summary.endpoints}`);
console.log(`executable request/answer pairs: ${summary.executablePairs}`);
console.log(`request blocks: ${summary.requestBlocks}; answer blocks: ${summary.answerBlocks}`);
console.log(`missing endpoint examples: ${summary.missingExamples}`);
console.log(`examples not in index: ${summary.unknownEndpoints}`);
console.log(`unknown token names: ${summary.unknownTokens}`);
console.log(`malformed JSON answers: ${summary.malformedAnswers}`);
console.log(`request-body ellipses: ${summary.ellipsisBodies}`);
console.log(`unknown error codes: ${summary.unknownCodes}`);
console.log(`non-executable headings (informational): ${summary.nonExecutableHeadings.length}`);
for (const line of summary.nonExecutableHeadings) console.log(`  ${line}`);
if (failures.length) {
  console.log('');
  console.log(`FAIL (${failures.length})`);
  for (const item of failures) console.log(`  ${item.where}: ${item.message}`);
} else {
  console.log('');
  console.log('PASS');
}

if (JSON_OUT) {
  fs.writeFileSync(JSON_OUT, JSON.stringify(summary, null, 2) + '\n');
}

process.exit(failures.length ? 1 : 0);
