"""Builds bg.jpg (2480x3508): starfield, glow, real Earth render, orbit ring, constellations."""
import numpy as np, random, math
from PIL import Image, ImageDraw, ImageFilter
W,H=2480,3508; rng=np.random.default_rng(4); random.seed(4)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# base gradient + nebulae
t=yy/H
base=np.zeros((H,W,3),np.float32)
base[...,0]=4+10*(1-t); base[...,1]=8+16*(1-t); base[...,2]=22+30*(1-t)
def blob(cx,cy,r,col,a):
    d=np.sqrt((xx-cx)**2+(yy-cy)**2)/r; g=np.exp(-d*d*1.6)*a
    for i in range(3): base[...,i]+=g*col[i]
blob(1900,500,1300,(20,170,170),.38); blob(300,1200,1100,(30,70,170),.3); blob(1240,2700,1500,(10,60,120),.8); blob(500,3000,900,(40,40,120),.3)
img=Image.fromarray(np.clip(base,0,255).astype(np.uint8)).convert("RGB")
# stars
star=Image.new("RGB",(W,H),(0,0,0)); sd=ImageDraw.Draw(star)
for i in range(2600):
    x,y=random.randrange(W),random.randrange(H); b=random.random()**3; r=random.choice([1,1,1,2,2,3]); c=int(90+165*b)
    tint=random.choice([(1,1,1),(.8,.95,1),(1,.92,.7)]); sd.ellipse([x-r,y-r,x+r,y+r],fill=tuple(int(c*k) for k in tint))
glow=star.filter(ImageFilter.GaussianBlur(5)); 
img=Image.fromarray(np.clip(np.asarray(img,np.float32)+np.asarray(star,np.float32)+np.asarray(glow,np.float32)*.8,0,255).astype(np.uint8))
# constellations (faint)
cons=Image.new("RGBA",(W,H),(0,0,0,0)); cd=ImageDraw.Draw(cons)
def constel(pts,col=(120,230,225)):
    for a,b in zip(pts,pts[1:]): cd.line([a,b],fill=col+(90,),width=3)
    for p in pts: cd.ellipse([p[0]-9,p[1]-9,p[0]+9,p[1]+9],fill=col+(200,)); cd.ellipse([p[0]-22,p[1]-22,p[0]+22,p[1]+22],outline=col+(70,),width=2)
constel([(140,820),(330,700),(520,860),(700,760)]); constel([(1850,980),(2050,860),(2250,1010),(2380,880)],(255,215,120)); constel([(180,1780),(420,1900),(640,1760)]); constel([(1900,1700),(2130,1820),(2330,1690)],(255,215,120))
img=Image.alpha_composite(img.convert("RGBA"),cons)
# earth + atmosphere
E=Image.open("earth.png").convert("RGBA"); D=2300; E=E.resize((D,D),Image.LANCZOS); R=D*(1946/2000)/2; cx,cy=1240,2830
d=np.sqrt((xx-cx)**2+(yy-cy)**2)
atm=np.zeros((H,W,4),np.float32)
a=np.exp(-np.maximum(d-R,0)/55)*(d>=R-6)*.75 + np.exp(-np.maximum(d-R,0)/380)*(d>=R-6)*.30
atm[...,0]=70;atm[...,1]=170;atm[...,2]=255;atm[...,3]=np.clip(a,0,1)*255
img=Image.alpha_composite(img,Image.fromarray(atm.astype(np.uint8),"RGBA"))
# orbit ring: back half, planet, front half
def ring(front):
    S=2; L=Image.new("RGBA",(W*S,H*S),(0,0,0,0)); dr=ImageDraw.Draw(L); a_,b_=1500*S,330*S; ang=math.radians(-16)
    pts=[]
    for k in range(0,721):
        th=math.radians(k/2); x=a_*math.cos(th); y=b_*math.sin(th)
        X=cx*S+x*math.cos(ang)-y*math.sin(ang); Y=cy*S+x*math.sin(ang)+y*math.cos(ang); pts.append((X,Y,math.sin(th)))
    for p,q in zip(pts,pts[1:]):
        if (p[2]>0)==front: dr.line([p[:2],q[:2]],fill=(80,235,220,230 if front else 150),width=7*S)
    L=L.resize((W,H),Image.LANCZOS); return L
bk=ring(False); fr=ring(True)
img=Image.alpha_composite(img,bk.filter(ImageFilter.GaussianBlur(10))); img=Image.alpha_composite(img,bk)
pl=Image.new("RGBA",(W,H),(0,0,0,0)); pl.paste(E,(int(cx-D/2),int(cy-D/2)),E); img=Image.alpha_composite(img,pl)
img=Image.alpha_composite(img,fr.filter(ImageFilter.GaussianBlur(10))); img=Image.alpha_composite(img,fr)
# satellite (gold) on front arc
S_=Image.new("RGBA",(W,H),(0,0,0,0)); sdr=ImageDraw.Draw(S_); th=math.radians(35); ang=math.radians(-16); x=1500*math.cos(th); y=330*math.sin(th)
sx=cx+x*math.cos(ang)-y*math.sin(ang); sy=cy+x*math.sin(ang)+y*math.cos(ang)
sdr.ellipse([sx-60,sy-60,sx+60,sy+60],fill=(240,180,41,90)); sdr.ellipse([sx-24,sy-24,sx+24,sy+24],fill=(255,214,102,255))
img=Image.alpha_composite(img,S_.filter(ImageFilter.GaussianBlur(14))); img=Image.alpha_composite(img,S_)
# bottom fade for the CTA area
fade=np.zeros((H,W,4),np.float32); m=np.clip((yy-3000)/500,0,1); fade[...,3]=m*235; fade[...,2]=10
img=Image.alpha_composite(img,Image.fromarray(fade.astype(np.uint8),"RGBA"))
img.convert("RGB").save("bg.jpg",quality=90); print("bg ok")
