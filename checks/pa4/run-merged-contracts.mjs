import { loadConfig } from '../../server/src/config/env.mjs';
import { seedDatabase } from '../../server/db/seed.mjs';
import { startServer } from '../../server/src/start.mjs';
import { spawn } from 'node:child_process';
import { writeFile,readFile,mkdir } from 'node:fs/promises';
const config={...loadConfig(),port:0};
await mkdir(new URL('../../.tmp/',import.meta.url),{recursive:true});
const files=process.argv[2]?[process.argv[2]]:['01-auth.md','02-campaigns.md','03-interview-setup.md','04-applications.md','05-schedule.md','06-interviews.md','07-results.md','08-notifications.md'];
const summary=[];
for(const file of files){
 await seedDatabase(config);
 const server=await startServer(config);
 try {
  const stem=file.slice(0,2),raw='.tmp/merged-'+stem+'-raw.json';
  const args=['contract-check.mjs','--base','http://127.0.0.1:'+server.address().port,'--repo','.','--only',file,'--json',raw];
  if(file!=='01-auth.md' && file!=='04-applications.md')args.push('--strict-values');
  const child=spawn(process.execPath,args,{cwd:new URL('../../',import.meta.url),windowsHide:true});
  let output='';child.stdout.on('data',b=>output+=b);child.stderr.on('data',b=>output+=b);
  const code=await new Promise((resolve,reject)=>{child.on('error',reject);child.on('exit',resolve);});
  const redact=s=>s.replace(/eyJ[A-Za-z0-9_.-]+/g,'[REDACTED_JWT]');
  await writeFile(new URL('./thuy-merged-'+stem+'.txt',import.meta.url),'Fresh seed and new production listener for '+file+'\n'+redact(output)+'\nChecker exit: '+code+'\n');
  await writeFile(new URL('./thuy-merged-'+stem+'.json',import.meta.url),redact(await readFile(new URL('../../'+raw,import.meta.url),'utf8')));
  summary.push({file,mode:(file==='01-auth.md'||file==='04-applications.md')?'default':'strict-values',code,summary:output.match(/\d+\/\d+ examples answered[^\n]*/)?.[0]});console.log(file+': '+code+' '+summary.at(-1).summary);
 } finally {server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}
await writeFile(new URL('./thuy-merged-contract-summary.json',import.meta.url),JSON.stringify(summary,null,2)+'\n');
process.exitCode=summary.some(x=>x.code!==0)?1:0;
