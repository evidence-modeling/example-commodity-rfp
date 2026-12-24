import collections, csv, hashlib, io, json, re, sqlite3, subprocess
from pathlib import Path
from datetime import datetime

# Run in the OMP eval Python kernel. Only metadata leaves this function.
def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()[:24]

fields = 'input_tokens output_tokens cache_read_tokens cache_write_tokens'.split()
allowed = 'time requested_model model served_model effort reasoning_tokens cost_usd duration_ms status tries credits'.split() + fields

def gateway():
    csvdata = subprocess.check_output(['magpie','usage','--csv','--agent','omp','--last','24h'],text=True)
    return list(csv.DictReader(io.StringIO(csvdata)))

def match(rows, calls, gw):
    candidates = []
    for row in rows:
        # Completion probes in OMP 19.8.12 are timestamped at completion.
        row['startMs']=row['timestamp']-(row['duration'] if row['purpose']=='task-completion-probe' else 0)
        candidates.append([r for r in gw if abs(datetime.fromisoformat(r['time']).timestamp()*1000-row['startMs'])<=2000
                           and r['model']==row['model'].split('/')[-1] and all(str(row[f])==r[f] for f in fields)])
    sessions = {rs[0]['session'] for rs in candidates if len(rs)==1 and rs[0]['session']}
    if len(sessions)!=1:
        raise ValueError('gateway attribution ambiguous')
    session = sessions.pop()
    matched = []
    for options in candidates:
        hits = [r for r in options if r['session']==session]
        matched.append(hits[0] if len(hits)==1 else None)
    ids = [id(r) for r in matched if r]
    assert len(ids)==len(set(ids))
    def project(r):
        if not r: return None
        return {**{k:r[k] or None for k in allowed},'fingerprint':digest(r['request_id'] or str(r))}
    extra = [project(r) for r in gw if r['session']==session and id(r) not in ids]
    return {'gatewaySession':digest(session),'requests':[{**row,'magpie':project(r)} for row,r in zip(rows,matched)],
            'unmatchedGateway':extra,'tools':[{'id':digest(c['callId']),'time':c['at'],'tool':c['tool'],'error':c['isError'],
               'peer':c['args']['path'].split('://')[1] if c['tool']=='write' and re.fullmatch('agent://[A-Za-z0-9]+',c['args'].get('path','')) else None} for c in calls]}

async def collect(archive, names, since):
    subprocess.run(['omp','stats','--json'],check=True,stdout=subprocess.DEVNULL)
    conn=sqlite3.connect('file:'+str(Path.home()/'.omp/stats.db')+'?mode=ro',uri=True)
    conn.row_factory=sqlite3.Row
    log=await archive.calls(subagents=True,since=since,limit=10000,silent=True)
    assert len(log)<10000
    gw=gateway()
    results={}
    for role,name in names.items():
        calls=[c for c in reversed(log) if c['agent']==name]
        files={c['file'] for c in calls}
        assert len(files)==1,name
        rows=[dict(r) for r in conn.execute('select timestamp,duration,purpose,model,stop_reason,input_tokens,output_tokens,cache_read_tokens,cache_write_tokens,total_tokens,cost_unpriced from messages where session_file=? order by timestamp',(files.pop(),))]
        # A cancelled post-delivery probe may have no OMP duration. Preserve it outside
        # measured intervals; any gateway row remains in unmatchedGateway, not priced as zero.
        aborted=[]
        while rows and rows[-1]['purpose']=='task-completion-probe' and rows[-1]['stop_reason']=='aborted' and rows[-1]['duration'] is None:
            assert rows[-1]['total_tokens']==0 and all(rows[-1][f]==0 for f in fields),name
            aborted.append(rows.pop())
        assert rows and rows[-1]['stop_reason']=='stop',name
        results[role]=match(rows,calls,gw)
        if aborted: results[role]['untimedAbortedProbes']=aborted[::-1]
    conn.close()
    return results
