import json,hashlib,glob,os,re,sys
M=json.load(open('/home/claude/blobmap.json'))
H={}
for p in glob.glob('/home/claude/tasawy-world/public/art/**/*.*',recursive=True)+glob.glob('/home/claude/tasawy-world/design/fonts/*'):
    H.setdefault(hashlib.sha256(open(p,'rb').read()).hexdigest(),p)
def conv(s):
    def rep(m):
        k=m.group(1); p=M[k][1]; h=hashlib.sha256(open(p,'rb').read()).hexdigest(); r=H[h]
        r=r.replace('/home/claude/tasawy-world/','')
        return ('../fonts/'+os.path.basename(r)) if r.startswith('design/fonts') else '../../'+r
    return re.sub(r'/_blob/([0-9a-f]{32})',rep,s)
if __name__=='__main__':
    for a,b in zip(sys.argv[1::2],sys.argv[2::2]): open(b,'w').write(conv(open(a).read()))
