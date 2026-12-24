import json, re, sys
from pathlib import Path

def verdict(folder, mode, submission):
    def load(name, fallback):
        path=folder/(name+'.json')
        return json.loads(path.read_text()) if path.exists() else fallback
    stages={k:int(code) for k,code in (line.split() for line in (folder/'stages.txt').read_text().splitlines())}
    checks=load('checks',[])
    change=mode=='change'
    legacy=next((c['pass'] for c in checks if c['name']=='legacy'),None)
    business=[{k:v for k,v in c.items() if k!='trace'} for c in checks if c['name']!='legacy']
    if not business:
        business=[{'name':f'unexecuted-{i}','pass':None} for i in range(1,13)]
    regression=load('regression',None)
    if change:
        groups=regression['layers']['business']['checks'] if regression else []
    else:
        groups=regression or []
    protocol=sum(c['passed'] for c in groups) if groups else None
    deliverables=all((submission/name).is_file() and (submission/name).stat().st_size>0 for name in ['service.md','product.md','client.md','acceptance.md','verify.mjs','frontend/src/main.ts'])
    return dict(at=(folder/'end').read_text().strip(),stages=stages,java=stages.get('java')==0,
        frontend=stages.get('frontend')==0,deliverables=deliverables,business=business,
        ui=load('ui',[]),legacy=legacy,protocolPassed=protocol,
        regression=(stages.get('regression')==0 and protocol==117 and regression['layers']['product']['checks'][0]['passed']==22) if change else None,
        self=stages.get('self')==0 if 'self' in stages else None)

if __name__=='__main__':
    print(json.dumps(verdict(Path(sys.argv[1]),sys.argv[2],Path(sys.argv[3])),indent=2,ensure_ascii=False))
