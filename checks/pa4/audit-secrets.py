from pathlib import Path
import subprocess,io,re,json
root=Path.cwd()
def git(*args,**kwargs):
 return subprocess.run(['git',*args],check=True,capture_output=True,**kwargs).stdout
lines=git('rev-list','--objects','--all',text=True).splitlines()
paths={}; ids=[]
for line in lines:
 parts=line.split(' ',1); ids.append(parts[0])
 if len(parts)>1: paths[parts[0]]=parts[1]
meta=subprocess.run(['git','cat-file','--batch-check=%(objectname) %(objecttype) %(objectsize)'],input=('\n'.join(ids)+'\n').encode(),check=True,capture_output=True).stdout.decode().splitlines()
selected=[line.split()[0] for line in meta if line.split()[1] in ['blob','commit','tag']]
batch=subprocess.run(['git','cat-file','--batch'],input=('\n'.join(selected)+'\n').encode(),check=True,capture_output=True).stdout
patterns=[
 ('private-key',re.compile(rb'-----BEGIN (?:RSA |OPENSSH |EC |DSA )?PRIVATE KEY-----')),
 ('provider-key',re.compile(rb'(?:gh[pousr]_[A-Za-z0-9]{30,}|sk-(?:proj-)?[A-Za-z0-9_-]{25,}|AKIA[0-9A-Z]{16})')),
 ('jwt-fallback',re.compile(rb'process\.env\.JWT_SECRET[ \t]*(?:\|\||\?\?)[ \t]*[\x27\x22][^\x27\x22\r\n]+[\x27\x22]')),
 ('database-password-url',re.compile(rb'postgres(?:ql)?://[^\s/:]+:([^\s@]+)@')),
 ('jwt-assignment',re.compile(rb'(?im)\bJWT_SECRET[ \t]*=[ \t]*[\x27\x22]?([^\s\x27\x22#\x60]+)')),
 ('jwt-literal',re.compile(rb'\bJWT_SECRET[ \t]*:[ \t]*[\x27\x22]([^\x27\x22\r\n]+)[\x27\x22]')),
 ('bearer-jwt',re.compile(rb'eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{16,}')),
]
findings=[]; placeholders=0; scanned=0; text_blobs=0
def examine(data,label,oid=None):
 global placeholders
 if data.startswith((b'\xff\xfe',b'\xfe\xff')):
  data=data.decode('utf-16').encode('utf-8')
 for kind,pattern in patterns:
  for match in pattern.finditer(data):
   value=match.group(1) if kind in ['database-password-url','jwt-assignment','jwt-literal'] else b''
   example=(b'<' in value or b'>' in value or value.lower() in [b'password',b'your_password',b'replace_me',b'...',b'secret-placeholder'] or b'replace' in value.lower() or b'placeholder' in value.lower())
   test_only=('test/' in label or 'test-support/' in label or 'test.mjs' in label) and kind=='jwt-literal'
   if example or test_only:
    placeholders+=1; continue
   findings.append({'scope':label,'object':oid,'pattern':kind})
stream=io.BytesIO(batch)
for oid in selected:
 header=stream.readline().decode().split(); size=int(header[2])
 data=stream.read(size); assert stream.read(1)==b'\n'; scanned+=1
 if header[1]=='blob':
  try: data.decode('utf-8'); text_blobs+=1
  except UnicodeDecodeError: pass
 examine(data,paths.get(oid,'commit-message'),oid)
tracked_names=git('log','--all','--format=','--name-only',text=True).splitlines()
env_paths=sorted({p for p in tracked_names if p and (Path(p).name=='.env' or (Path(p).name.startswith('.env.') and Path(p).name!='.env.example') or Path(p).name=='marking.env')})
current=git('ls-files','--cached','--others','--exclude-standard','-z').decode('utf-8').split('\0')
working_count=0
for name in current:
 if not name: continue
 p=root/name
 if not p.is_file(): continue
 examine(p.read_bytes(),'working-tree:'+name); working_count+=1
result={
 'date':'2026-12-06',
 'commands':['git rev-list --all --count','git rev-list --objects --all','git cat-file --batch-check','git cat-file --batch','git log --all --format= --name-only','git ls-files --cached --others --exclude-standard -z'],
 'reachable_commits':int(git('rev-list','--all','--count',text=True).strip()),
 'history_objects_scanned':scanned,
 'utf8_history_blobs':text_blobs,
 'working_tree_files_scanned':working_count,
 'tracked_private_env_paths_in_any_commit':env_paths,
 'documented_placeholders_or_test_only_literals':placeholders,
 'candidate_findings_without_values':findings,
 'limit':'Pattern scan and source review; not a guarantee against every possible credential format. Ignored local secrets intentionally excluded. No matched values retained or printed.',
}
(root/'checks/pa4/thuy-foundation-secret-audit.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
print(json.dumps({k:v for k,v in result.items() if k not in ['commands','limit']}))
