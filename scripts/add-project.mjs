import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PROJECTS_DIR = path.join(ROOT_DIR, 'src', 'data', 'projects');

const TR_CHAR_MAP = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  I: 'i',
  İ: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
};

function slugify(value) {
  return String(value ?? '')
    .replace(/[çÇğĞıIİöÖşŞüÜ]/g, (ch) => TR_CHAR_MAP[ch] ?? ch)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function inspectExistingProjects() {
  fs.mkdirSync(PROJECTS_DIR, { recursive: true });
  const files = fs.readdirSync(PROJECTS_DIR).filter((name) => name.endsWith('.json'));

  let maxIdNum = 0;
  let maxOrder = 0;

  for (const file of files) {
    const fullPath = path.join(PROJECTS_DIR, file);
    try {
      const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      const idMatch = typeof data.id === 'string' ? data.id.match(/^PRJ-(\d+)$/i) : null;
      if (idMatch) {
        maxIdNum = Math.max(maxIdNum, Number.parseInt(idMatch[1], 10));
      }
      if (typeof data.order === 'number' && Number.isFinite(data.order)) {
        maxOrder = Math.max(maxOrder, data.order);
      }
    } catch {
      // Ignore malformed files during suggestion scan
    }
  }

  const nextNum = maxIdNum + 1;
  return {
    count: files.length,
    nextId: `PRJ-${String(nextNum).padStart(2, '0')}`,
    nextOrder: maxOrder + 1,
  };
}

function createPrompter() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: Boolean(process.stdin.isTTY),
  });

  if (process.stdin.isTTY) {
    return {
      rl,
      question: (query) => rl.question(query),
      close: () => rl.close(),
    };
  }

  // Buffered queue for non-TTY / piped stdin so sequential awaits never drop lines
  const queuedLines = [];
  const waitingResolvers = [];
  let closed = false;

  rl.on('line', (line) => {
    if (waitingResolvers.length > 0) {
      const resolve = waitingResolvers.shift();
      resolve(line);
    } else {
      queuedLines.push(line);
    }
  });

  rl.on('close', () => {
    closed = true;
    while (waitingResolvers.length > 0) {
      const resolve = waitingResolvers.shift();
      resolve('');
    }
  });

  return {
    rl,
    question: (query) => {
      process.stdout.write(query);
      if (queuedLines.length > 0) {
        const next = queuedLines.shift();
        process.stdout.write('\n');
        return Promise.resolve(next);
      }
      if (closed) {
        return Promise.resolve('');
      }
      return new Promise((resolve) => {
        waitingResolvers.push((line) => {
          process.stdout.write('\n');
          resolve(line);
        });
      });
    },
    close: () => rl.close(),
  };
}

async function ask(prompter, label, defaultValue = '') {
  const suffix = defaultValue !== '' ? ` [${defaultValue}]` : '';
  const answer = (await prompter.question(`${label}${suffix}: `)).trim();
  return answer !== '' ? answer : String(defaultValue);
}

async function askRequired(prompter, label, defaultValue = '') {
  while (true) {
    const value = await ask(prompter, label, defaultValue);
    if (value.trim() !== '') return value.trim();
    console.log('  ! This field is required.');
  }
}

async function askInteger(prompter, label, defaultValue) {
  while (true) {
    const raw = await ask(prompter, label, String(defaultValue));
    const parsed = Number.parseInt(raw, 10);
    if (Number.isInteger(parsed) && parsed >= 1) return parsed;
    console.log('  ! Please enter a positive integer (1 or greater).');
  }
}

async function askYesNo(prompter, label, defaultBool = false) {
  const hint = defaultBool ? 'Y/n' : 'y/N';
  const answer = (await prompter.question(`${label} (${hint}): `)).trim().toLowerCase();
  if (answer === '') return defaultBool;
  return answer === 'y' || answer === 'yes' || answer === 'evet' || answer === 'e';
}

async function askOptionalLink(prompter, label) {
  const answer = (await prompter.question(`${label} (leave blank for none, or #TODO_...): `)).trim();
  return answer !== '' ? answer : null;
}

async function askBullets(prompter, heading) {
  console.log(`\n${heading} (enter one bullet per line; press Enter on an empty line when done):`);
  const items = [];
  while (true) {
    const line = (await prompter.question(`  ${String(items.length + 1).padStart(2, '0')} > `)).trim();
    if (line === '') {
      if (items.length > 0) return items;
      console.log('  ! Please enter at least one technical detail bullet.');
      continue;
    }
    items.push(line);
  }
}

async function askTags(prompter, label, defaultTags = []) {
  const defaultDisplay = defaultTags.join(', ');
  while (true) {
    const raw = await ask(prompter, `${label} (comma-separated)`, defaultDisplay);
    const tags = raw
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    if (tags.length > 0) return tags;
    console.log('  ! Please provide at least one tag.');
  }
}

async function main() {
  const { count, nextId, nextOrder } = inspectExistingProjects();
  const prompter = createPrompter();

  prompter.rl.on('SIGINT', () => {
    console.log('\nCancelled. No files were written.');
    prompter.close();
    process.exit(130);
  });

  try {
    console.log('============================================================');
    console.log('  PORTFOLIO PROJECT GENERATOR // src/data/projects/*.json');
    console.log(`  Detected ${count} existing project(s). Suggested next: ${nextId} (#${nextOrder})`);
    console.log('============================================================\n');

    // 1. Shared metadata
    console.log('--- [1/3] Shared Metadata ---');
    const rawId = await askRequired(prompter, 'Project ID', nextId);
    const id = /^prj-\d+$/i.test(rawId) ? rawId.toUpperCase() : rawId;
    const order = await askInteger(prompter, 'Display Order', nextOrder);
    const featured = await askYesNo(prompter, 'Featured flagship card (spans 2 columns)?', false);
    const period = await askRequired(prompter, 'Year / Period', String(new Date().getFullYear()));

    console.log('\nExternal Links:');
    const github = await askOptionalLink(prompter, '  GitHub Repo URL');
    const demo = await askOptionalLink(prompter, '  Live Demo URL');
    const certificate = await askOptionalLink(prompter, '  Certificate URL');

    // 2. Turkish localized fields
    console.log('\n--- [2/3] Turkish Content (TR) ---');
    const trTitle = await askRequired(prompter, 'Title (TR)');
    const trCategory = await askRequired(prompter, 'Category Header (TR, e.g. GÖMÜLÜ DONANIM // KİŞİSEL PROJE)');
    const trRole = await askRequired(prompter, 'Role (TR, e.g. Donanım & Yazılım Geliştirici)');
    const trShortDesc = await askRequired(prompter, 'Short Summary (TR)');
    const trDetails = await askBullets(prompter, 'Technical Details / Highlights (TR)');
    const trTags = await askTags(prompter, 'Tech Stack Tags (TR)');

    // 3. English localized fields
    console.log('\n--- [3/3] English Content (EN) ---');
    const enTitle = await askRequired(prompter, 'Title (EN)');
    const enCategory = await askRequired(prompter, 'Category Header (EN, e.g. EMBEDDED HARDWARE // PERSONAL)');
    const enRole = await askRequired(prompter, 'Role (EN, e.g. Hardware & Firmware Developer)');
    const enShortDesc = await askRequired(prompter, 'Short Summary (EN)');
    const enDetails = await askBullets(prompter, 'Technical Details / Highlights (EN)');
    const enTags = await askTags(prompter, 'Tech Stack Tags (EN)', trTags);

    // 4. Slug & target filename
    console.log('\n--- Output File ---');
    const defaultSlug = slugify(enTitle) || slugify(trTitle) || 'project';
    const rawSlug = await askRequired(prompter, 'File slug', defaultSlug);
    const slug = slugify(rawSlug) || defaultSlug;
    const idPrefix = slugify(id) || 'prj';
    const fileName = `${idPrefix}-${slug}.json`;
    const filePath = path.join(PROJECTS_DIR, fileName);

    if (fs.existsSync(filePath)) {
      const overwrite = await askYesNo(prompter, `File "${fileName}" already exists. Overwrite?`, false);
      if (!overwrite) {
        console.log('Aborted without overwriting existing file.');
        return;
      }
    }

    const projectRecord = {
      id,
      slug,
      order,
      featured,
      period,
      links: {
        github,
        demo,
        certificate,
      },
      tr: {
        category: trCategory,
        title: trTitle,
        role: trRole,
        shortDesc: trShortDesc,
        details: trDetails,
        tags: trTags,
      },
      en: {
        category: enCategory,
        title: enTitle,
        role: enRole,
        shortDesc: enShortDesc,
        details: enDetails,
        tags: enTags,
      },
    };

    fs.writeFileSync(filePath, `${JSON.stringify(projectRecord, null, 2)}\n`, 'utf8');

    console.log('\n------------------------------------------------------------');
    console.log(`Saved: ${path.relative(ROOT_DIR, filePath)}`);
    console.log('Vite will load this project automatically on dev/build.');
    console.log('------------------------------------------------------------');
  } finally {
    prompter.close();
  }
}

main().catch((err) => {
  if (err?.code === 'ABORT_ERR') {
    console.log('\nCancelled.');
    process.exit(130);
  }
  console.error('\nFailed to create project:', err);
  process.exit(1);
});
