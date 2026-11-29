import { readFileSync, statSync } from 'node:fs';
import { compareWorldGeometry } from './compare.mjs';
const path=process.argv[2];
if (!path || process.argv.length!==3) { console.error('Usage: node survey.mjs geometry.json'); process.exit(2); }
try {
    if (statSync(path).size>32*1024*1024) throw Error('Input exceeds 32 MiB');
    const result=compareWorldGeometry(JSON.parse(readFileSync(path,'utf8')));
    console.log(JSON.stringify(result,null,2));
    if (result.status!=='surveyed') process.exitCode=2;
} catch (e) { console.error(String(e)); process.exitCode=2; }
