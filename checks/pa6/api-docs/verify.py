from pathlib import Path
import re,json,hashlib
root=Path('.')
folder=root/'checks/pa6/api-docs'
before=json.loads((folder/'before-hashes.json').read_text(encoding='utf-8'))
changed=[name for name,digest in before.items() if hashlib.sha256(Path(name).read_bytes()).hexdigest()!=digest]
combined=Path('docs/api-architecture.md').read_text(encoding='utf-8')
def fences(text):return re.findall(r'^```(?:http|sh)\n[\s\S]*?^```',text,re.M)
original=[]
for p in sorted(Path('docs/api').glob('*.md')):
 original+=fences(p.read_text(encoding='utf-8').replace('\r\n','\n'))
actual=fences(combined)
links=[]
for target in re.findall(r'\]\(([^)]+)\)',combined):
 if re.match(r'https?:|#|mailto:',target):continue
 if not (Path('docs')/target.split('#')[0]).exists():links.append(target)
rows=re.findall(r'^\| (?:GET|POST|PUT|PATCH|DELETE) \| /api/[^\n]+',combined,re.M)
expected=[]
index=Path('docs/api/README.md').read_text(encoding='utf-8')
for method,endpoint in re.findall(r'^\| (GET|POST|PUT|PATCH|DELETE) \| ([^ |]+)',index,re.M):expected.append(method+' '+endpoint)
# All routes currently use literal paths and router.get/post/put/patch declarations.
app=Path('server/src/app.mjs').read_text(encoding='utf-8')
mounts=dict((factory,prefix) for prefix,factory in re.findall(r"app\.use\(\s*'([^']+)',\s*(\w+)\(",app))
actual_routes=[]
for p in Path('server/src/routes').glob('*.mjs'):
 text=p.read_text(encoding='utf-8')
 factory=re.search(r'export function (\w+)',text).group(1)
 for method,endpoint in re.findall(r"router\.(get|post|put|patch|delete)\(\s*'([^']+)'",text):
  actual_routes.append(method.upper()+' '+mounts[factory]+endpoint)
result={'protectedFiles':len(before),'changedProtectedFiles':changed,'executableFences':len(original),'executableFencesIdentical':actual==original,'visibleEndpointRows':len(rows),'brokenLocalLinks':links,'undocumentedRoutes':sorted(set(actual_routes)-set(expected)),'unimplementedRoutes':sorted(set(expected)-set(actual_routes))}
(folder/'preservation.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
print(json.dumps(result,indent=2))
assert not changed and actual==original and len(rows)==27 and not links
assert set(actual_routes)==set(expected)
