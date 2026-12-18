import json,re,sys,os
D=json.load(open(os.environ.get('MP_V1_DATA','v1-data.json')))
def norm(s): return re.sub(r'[^a-z0-9]','',(s or '').lower().replace('’',"'"))
def islist(s): return s and (s.count(';')>=1 or len(re.findall(r'(^|; )\S{1,3} — ',s))>=2)
META=re.compile(r'wordplay|association|printed|section|heading|source|mnemonic|^type of|^supplement$|^procedure$|^lifestyle$|^stimulants$|^inhalants$',re.I)
def default(e):
    en,h,x=e['entry'],e['heading'],e['expansion']
    c={'q':en,'hint':e['category'],'a':h,'detail':'','note':''}
    if islist(h) and not islist(x):
        c.update(a='',detail=h,hint=x if x and not META.search(x) else e['category'])
        if x and META.search(x): c['note']=x
    elif islist(x):
        c.update(detail=x)
        if norm(h)==norm(en): c['a']=''
    else:
        if x:
            if META.search(x): c['note']=x
            else: c['detail']=x
        if norm(h)==norm(en): c['a']=''
    return c
cards={e['id']:default(e) for e in D}
if __name__=='__main__':
    for e in D:
        c=cards[e['id']]
        print(f"{e['id']}| Q:{c['q']} | H:{c['hint']} || A:{c['a']} | D:{c['detail'][:90]} | N:{c['note'][:60]}")
