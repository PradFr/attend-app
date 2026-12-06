import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const configuredApi = process.env.EXPO_PUBLIC_API_URL || '';
// Migrate a stale hosting override as well as the source default.
const apiUrl = /^https?:\/\/189\.72\.146\.93(?:[/:]|$)/.test(configuredApi)
  ? 'https://attendance.ourcareergrowth.com/api/v1'
  : configuredApi || 'https://attendance.ourcareergrowth.com/api/v1';
const result = spawnSync(process.execPath, [
  'node_modules/expo/bin/cli', 'export', '--platform', 'web',
  ...process.argv.slice(2),
], {
  cwd: projectRoot,
  stdio: 'inherit',
  env: {
    ...process.env,
    EXPO_PUBLIC_API_URL: apiUrl,
  },
});

if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
