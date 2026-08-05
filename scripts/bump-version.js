import { execSync } from 'node:child_process';

const arg = process.argv[2];
const valid = ['patch', 'minor', 'major'];

if (!arg || !valid.includes(arg)) {
  console.error('Usage: node scripts/bump-version.js <patch|minor|major>');
  process.exit(1);
}

try {
  const result = execSync(`npm version ${arg} --no-git-tag-version`, {
    stdio: 'inherit',
  });
  process.stdout.write(result);
} catch (error) {
  process.exit(1);
}
