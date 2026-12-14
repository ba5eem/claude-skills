#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const SKILLS_DIR = path.join(__dirname, '..', 'skills');
const pkg = require('../package.json');

function availableSkills() {
  return fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(SKILLS_DIR, d.name, 'SKILL.md')))
    .map((d) => d.name)
    .sort();
}

function readDescription(skill) {
  const text = fs.readFileSync(path.join(SKILLS_DIR, skill, 'SKILL.md'), 'utf8');
  const m = text.match(/^description:\s*(.+)$/m);
  if (!m) return '';
  const d = m[1].trim();
  return d.length > 100 ? d.slice(0, 97) + '...' : d;
}

function help() {
  console.log(`${pkg.name} v${pkg.version}

Usage:
  npx --allow-git=all github:ba5eem/claude-skills [command] [skills...] [options]

Commands:
  install [skills...]   Install skills (default command; installs all if none given)
  uninstall <skills...> Remove installed skills
  list                  List available skills

Options:
  -p, --project         Install into ./.claude/skills (current project)
  -g, --global          Install into ~/.claude/skills (default)
  -d, --dir <path>      Install into a custom skills directory
  -f, --force           Overwrite existing skills without asking
  -h, --help            Show help
  -v, --version         Show version

Examples:
  npx --allow-git=all github:ba5eem/claude-skills
  npx --allow-git=all github:ba5eem/claude-skills install engagement-audit --project
  npx --allow-git=all github:ba5eem/claude-skills list`);
}

function parseArgs(argv) {
  const opts = { command: null, skills: [], target: 'global', dir: null, force: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    switch (a) {
      case '-h': case '--help': opts.command = 'help'; break;
      case '-v': case '--version': opts.command = 'version'; break;
      case '-p': case '--project': opts.target = 'project'; break;
      case '-g': case '--global': opts.target = 'global'; break;
      case '-f': case '--force': opts.force = true; break;
      case '-d': case '--dir':
        opts.dir = argv[++i];
        if (!opts.dir) fail('--dir requires a path');
        break;
      default:
        if (a.startsWith('-')) fail(`Unknown option: ${a}`);
        if (!opts.command && ['install', 'uninstall', 'list', 'help'].includes(a)) opts.command = a;
        else opts.skills.push(a);
    }
  }
  opts.command = opts.command || 'install';
  return opts;
}

function fail(msg) {
  console.error(`Error: ${msg}`);
  process.exit(1);
}

function targetDir(opts) {
  if (opts.dir) return path.resolve(opts.dir);
  if (opts.target === 'project') return path.join(process.cwd(), '.claude', 'skills');
  return path.join(os.homedir(), '.claude', 'skills');
}

function validate(skills) {
  const all = availableSkills();
  const unknown = skills.filter((s) => !all.includes(s));
  if (unknown.length) fail(`Unknown skill(s): ${unknown.join(', ')}\nAvailable: ${all.join(', ')}`);
}

function install(opts) {
  const skills = opts.skills.length ? opts.skills : availableSkills();
  validate(skills);
  const dest = targetDir(opts);
  fs.mkdirSync(dest, { recursive: true });

  let installed = 0;
  for (const skill of skills) {
    const out = path.join(dest, skill);
    if (fs.existsSync(out)) {
      if (!opts.force) {
        console.log(`• ${skill}: already installed at ${out} (use --force to overwrite)`);
        continue;
      }
      fs.rmSync(out, { recursive: true, force: true });
    }
    fs.cpSync(path.join(SKILLS_DIR, skill), out, { recursive: true });
    console.log(`✓ ${skill} → ${out}`);
    installed++;
  }
  if (installed) console.log('\nDone. Restart Claude Code (or start a new session) to load new skills.');
}

function uninstall(opts) {
  if (!opts.skills.length) fail('Specify skill(s) to uninstall');
  validate(opts.skills);
  const dest = targetDir(opts);
  for (const skill of opts.skills) {
    const out = path.join(dest, skill);
    if (!fs.existsSync(out)) {
      console.log(`• ${skill}: not installed in ${dest}`);
      continue;
    }
    fs.rmSync(out, { recursive: true, force: true });
    console.log(`✗ ${skill} removed from ${dest}`);
  }
}

function list() {
  console.log('Available skills:\n');
  for (const s of availableSkills()) console.log(`  ${s}\n    ${readDescription(s)}\n`);
}

const opts = parseArgs(process.argv.slice(2));
switch (opts.command) {
  case 'help': help(); break;
  case 'version': console.log(pkg.version); break;
  case 'list': list(); break;
  case 'uninstall': uninstall(opts); break;
  default: install(opts);
}
