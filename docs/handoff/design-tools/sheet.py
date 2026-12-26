import sys,glob,os
from PIL import Image,ImageDraw
files=sorted(glob.glob(sys.argv[1]+'/**/*.png',recursive=True))
cell=300;cols=5;rows=(len(files)+cols-1)//cols
S=Image.new('RGB',(cols*cell,rows*(cell+24)),'white');d=ImageDraw.Draw(S)
for i,f in enumerate(files):
    im=Image.open(f).convert('RGBA');im.thumbnail((cell-10,cell-10))
    bg=Image.new('RGBA',im.size,(255,255,255,255));cd=ImageDraw.Draw(bg)
    for y in range(0,im.size[1],12):
        for x in range(0,im.size[0],12):
            if (x//12+y//12)%2: cd.rectangle([x,y,x+11,y+11],fill=(255,120,200,255))
    bg.alpha_composite(im)
    x=(i%cols)*cell;y=(i//cols)*(cell+24)
    S.paste(bg.convert('RGB'),(x+5,y+5));d.text((x+5,y+cell+4),os.path.basename(f)[:40],fill='black')
S.save(sys.argv[2])
