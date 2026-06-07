import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const FORMATTABLE_EXTENSIONS = [
  'ts',
  'tsx',
  'js',
  'jsx',
  'mjs',
  'cjs',
  'json',
  'md',
  'css',
  'yaml',
  'yml',
];

const patterns = FORMATTABLE_EXTENSIONS.map((ext) => `*.${ext}`);
const isCheckMode = process.argv.includes('--check');

// Tracked + untracked (but not gitignored) files — formats the whole project, not just changed files.
const result = spawnSync(
  'git',
  ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', ...patterns],
  { encoding: 'utf8' },
);

if (result.status !== 0) {
  process.stderr.write(result.stderr);
  process.exit(result.status ?? 1);
}

const files = [...new Set(result.stdout.split('\0').filter(Boolean))].filter((file) =>
  existsSync(file),
);

if (files.length === 0) {
  process.exit(0);
}

const format = spawnSync('prettier', [isCheckMode ? '--check' : '--write', ...files], {
  stdio: 'inherit',
});

process.exit(format.status ?? 1);
