import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const source = execFileSync('git', ['rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();
const metadata = { upstream: 'pierrecomputer/pierre@b049b9e', source };
writeFileSync('t3-fork.json', JSON.stringify(metadata, null, 2) + '\n');
