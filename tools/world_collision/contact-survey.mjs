import {readFileSync,statSync} from 'node:fs';
import {analyzeContactLog} from './contact.mjs';
try {
 const [path,match,...extra]=process.argv.slice(2);
 if(!path||extra.length)throw Error('Usage: node contact-survey.mjs cx.log [placement.json]');
 if(statSync(path).size>32*1024*1024||(match&&statSync(match).size>65536))throw Error('Input budget exceeded');
 const result=analyzeContactLog(readFileSync(path,'utf8'),match?JSON.parse(readFileSync(match,'utf8')):null);
 console.log(JSON.stringify(result,null,2));
 if(result.status!=='observed')process.exitCode=2;
} catch(e){console.error(String(e));process.exitCode=2;}
