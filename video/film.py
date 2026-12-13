import sys,subprocess, functools
from PIL import Image,ImageDraw,ImageFont,ImageOps
import numpy as np
from math import sin,cos
W,H=1280,720
ink='#141b3b';sub='#515879';vio='#5b44db';pale='#efedff';green='#007664';white='#ffffff';line='#dadcf0';mint='#9af3d4'
def bg(dark):
 y,x=np.mgrid[0:H,0:W]; x=x/W;y=y/H
 base=np.array([20,22,57] if dark else [248,249,255])
 return Image.fromarray(np.uint8(np.clip(base+np.exp(-((x-.91)**2+(y-.26)**2)/.32)[:,:,None]*([65,35,117] if dark else [-27,-28,0])+np.exp(-((x-.5)**2+(y-1.1)**2)/.16)[:,:,None]*([17,17,45] if dark else [4,-13,-10]),0,255)))
bgs=[bg(False),bg(True)]
def photo(name):
 im=ImageOps.fit(Image.open('assets/'+name+'.webp').convert('RGB'),(930,720),centering=(.48,.5))
 a=bgs[1].copy();a.paste(im,(350,0),Image.fromarray(np.broadcast_to(np.clip((np.arange(930)-65)*.715,0,255).astype('uint8'),(720,930)).copy()));return a
photos=[photo('student'),photo('lecture'),photo('discussion')]
def logo():
 tmp=Image.new('RGBA',(240,240));d=ImageDraw.Draw(tmp);k='#9787ff'
 for q in (-.7156,.7156):
  pts=[(120+107*cos(t)*cos(q)-47*sin(t)*sin(q),120+107*cos(t)*sin(q)+47*sin(t)*cos(q)) for t in np.arange(0,6.31,.018)]
  d.line(pts,k,15,joint='curve')
 d.ellipse((100,100,140,140),fill=k);d.ellipse((167,24,219,76),fill='#9583ff',outline='white',width=7)
 return tmp.resize((50,50),Image.Resampling.LANCZOS)
mark=logo()
@functools.lru_cache(None)
def font(size,b):return ImageFont.truetype(('bold' if b else 'sans')+'.ttf',size)
def text(x,y,s,size=30,c=ink,b=True,anchor='lm'):
 d.text((x,y),s,fill=c,font=font(size,b),anchor=anchor)
def rect(x,y,w,h,c=white,r=16,b=None):
 d.rounded_rectangle((x,y,x+w,y+h),r,fill=c,outline=b,width=2)
def ease(u):return 1-(1-min(1,max(0,u)))**3
def show(t0):return ease((t-t0)/.6)
def key(x,y,s,w=190,c=vio):
 rect(x,y,w,54,c,27);text(x+w/2,y+26,s,23,white,True,'mm')
def tick(x,y,p):
 d.ellipse((x-16,y-16,x+16,y+16),fill='#d5f7eb' if p else pale)
 if p:d.line([(x-8,y),(x-2,y+6),(x+9,y-6)],green,4,joint='curve')
def tap(x,y,start):
 if t<start-.9 or t>start+.55:return
 a=1-ease((t-start+.9)/.9);x+=110*a;y+=65*a
 if t>start:
  r=10+38*(t-start);d.ellipse((x-r,y-r,x+r,y+r),outline='#ad9cff',width=3)
 d.polygon([(x,y),(x+6,y+32),(x+13,y+23),(x+20,y+36),(x+26,y+33),(x+19,y+20),(x+31,y+19)],fill=ink,outline=white,width=2)
def panel(title,scope):
 rect(622,135,594,460,'#dfddf6',28)
 rect(622,128,594,460,white,28,line)
 text(658,181,title,31);d.line((658,227,1180,227),line,2)
 text(1180,182,scope,20,vio,True,'rm')
def row(y,s,label,start):
 if t>=start:
  yy=y+int(17*(1-show(start)));text(658,yy,s,24,sub,False);text(1175,yy,label,25,ink,True,'rm')
def head(lab,title,body,dark=False):
 text(68,185,lab,22,mint if dark else vio)
 yy=260+int(18*(1-show(0)))
 for j,l in enumerate(title.split('|')):text(65,yy+j*65,l,58,white if dark else ink)
 for j,l in enumerate(body.split('|')):text(68,yy+65*len(title.split('|'))+31+40*j,l,29,'#e4e4fc' if dark else sub,False)
def arc(u,arrow):
 pts=[(690+451*x,397-470*x*(1-x)) for x in np.linspace(0,1,151)]
 for a in range(0,148,5):d.line(pts[a:a+4],line,4)
 k=int(75*u);d.line(pts[:k+1],vio,5)
 x,y=pts[k];d.ellipse((x-10,y-10,x+10,y+10),fill=vio)
 if arrow>0:
  xx=x+118*arrow;d.line((x,y,xx,y),green,6);d.polygon([(xx+9,y),(xx-6,y-9),(xx-6,y+9)],green)
def render(i,sec):
 global t,d
 t=sec;dark=i in (0,7,8,9)
 im=({0:photos[0],7:photos[1],9:photos[2]}.get(i,bgs[dark])).copy();d=ImageDraw.Draw(im)
 im.paste(mark,(63,43),mark);text(121,68,'CogAIt',35,white if dark else ink)
 if i not in (0,7,9):text(1212,68,'INSTITUTIONAL PILOT     /     '+str(i).zfill(2),20,'#cfc8ff' if dark else sub,True,'rm')
 if i==0:
  head('FOR INSTITUTION LEADERS','Same answer.|How much help?','See how one assignment reveals|where students need support.',True)
  if t>.9: key(67,521,'One batch    /    One assignment',416)
 if i==1:
  head('ADMINISTRATOR  +  LECTURER','Set up one|pilot batch.','Invite a lecturer from the|Organisation page. They create|a classroom for their batch.')
  panel('Organisation','Admin')
  text(658,274,'Invite a lecturer',25);rect(656,307,518,58,pale,10);text(674,336,'physics@example.edu',25,ink,False)
  if t<3.7:key(656,392,'Create invite',194);tap(812,419,3.2)
  else:
   tick(676,405,True);text(708,405,'Share the one-time invite link',25,green)
   if t>4.8:
    rect(656,459,518,94,'#f4f6fc',12);text(678,487,'Lecturer creates a classroom',21,sub);text(678,526,'Physics   /   Batch A',27)
 if i==2:
  head('STUDENT ACCESS','Join the right|classroom.','The sign-up link includes the|institution code. Students then|use their classroom code.')
  panel('Join class','Student')
  for j,s in enumerate(['Open the sign-up link','Verify your email','Enter the classroom code']):
   tick(679,270+j*65,t>1+j*1.9);text(717,270+j*65,s,26)
  for j,l in enumerate('PHYS204A'):
   rect(660+j*62,442,51,58,pale,9)
   if t>3.5+j*.16:text(686+j*62,471,l,27,vio,True,'mm')
  if t>4.85:key(659,517,'Join class' if t<6.2 else 'Joined Batch A',220,vio if t<6.2 else green);tap(818,542,5.8)
 if i==3:
  head('LECTURER','Publish an|assignment.','Add or generate questions.|Review them and set the rules|for AI help before publishing.')
  panel('Create assignment','Physics   /   Batch A')
  row(270,'Topic','Projectile motion',.1);row(333,'Questions','10',1.1);row(396,'Time limit','30 minutes',2.2);row(459,'Reasoning before help','30 characters',3.3)
  if t>=4.3:key(656,509,'Publish assignment' if t<6.2 else 'Published to Batch A',288,vio if t<6.2 else green);tap(895,534,5.9)
 if i==4:
  head('STUDENT','Explain the|first attempt.','A ball travels up and forwards.|At the top of its path, does it|stop moving? Ignore air drag.')
  panel('Question 1','Projectile motion');arc(ease(t/1.9),0)
  rect(653,421,530,75,pale,12)
  s='It must stop before it starts falling.';n=max(0,int((t-1.45)*10));text(670,458,s[:n],24,ink,False)
  key(654,514,'Ask for a hint',202,vio if n>=30 else '#787e96');tap(818,542,6.8)
 if i==5:
  head('AI TUTOR  +  STUDENT','A hint leads to|a revision.','The tutor offers one prompt at|a time. The student decides|what to change and submits.')
  panel('Question 1','AI hint');arc(1,show(3.6))
  text(660,248,'What happens to the sideways motion?',24,vio)
  if t>2.8:
   rect(652,413,532,86,'#e3f9f1',12);text(671,438,'It stops rising, but it still moves',25,green);text(671,472,'forwards.',25,green)
  if t>4.7:key(654,514,'Submit answer' if t<6.7 else 'Submitted',222,vio if t<6.7 else green);tap(829,537,6.4)
 if i==6:
  head('LECTURER DASHBOARD','Where did the|class need help?','Compare completion and hint|use by topic. Here, horizontal|motion stands out.')
  panel('Batch A','Illustrative data')
  text(657,276,'Students who submitted',24,sub,False);text(1177,276,'28 of 30',28,ink,True,'rm')
  text(657,341,'Help requests by topic',24)
  for j,(label,num) in enumerate([('Horizontal motion',18),('Vertical motion',8),('Time of flight',4)]):
   y=394+j*65;text(657,y,label,23,sub,False);rect(890,y-8,219,16,pale,8)
   p=ease((t-1.8-.45*j)/1.6)
   if p>0:rect(890,y-8,219*num*p/20,16,vio if j==0 else '#a593ff',8)
   text(1175,y,str(round(p*num)),25,ink,True,'rm')
 if i==7:
  head('LECTURER FOLLOW-UP','Check what|students can do|on their own.','Try a new question without hints.|What changes if the ball goes|straight up?',True)
 if i==8:
  head('LEADERSHIP REVIEW','Is another|batch justified?','Use the pilot to decide whether|to expand, adjust the approach|or pause.',True)
  for j,(a,b) in enumerate([('Independent work','Can students explain a new case?'),('Lecturer time','How long did the review take?'),('Student feedback','Which hints helped them think?')]):
   if t>j*1.9+.4:
    y=201+136*j+int((1-show(j*1.9+.4))*22);d.line((634,y-14,634,y+57),mint,4);text(658,y,a,31,white);text(658,y+45,b,25,'#e4e4fc',False)
 if i==9:
  head('NEXT STEP','Bring one|assignment.','Choose a lecturer and a batch.|Together, we’ll agree on timing|and what to measure.',True)
  if t>.65:key(67,551,'Discuss an institutional pilot',360)
 for k in range(10):
  x=66+115*k;rect(x,658,107,5,('#79759f' if dark else '#d9d9f1'),2)
  if k<i or k==i and t>0:rect(x,658,107*(t/8 if k==i else 1),5,mint if dark else vio,2)
 return im
if __name__=='__main__':
 if len(sys.argv)==1:
  grid=Image.new('RGB',(1280,1800))
  for i in range(10):grid.paste(render(i,5.4).resize((640,360)),(640*(i%2),360*(i//2)))
  grid.save('preview.jpg',quality=94)
 else:
  render(0,2).save('assets/pilot-poster.webp',quality=91)
  p=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 1280x720 -r 24 -i - -i score.wav -c:v libx264 -preset veryfast -threads 5 -crf 18 -pix_fmt yuv420p -g 48 -c:a aac -b:a 128k -movflags +faststart final.mp4'.split(),stdin=subprocess.PIPE)
  prev=None
  for n in range(1920):
   i=n//192;u=n%192/24;frame=render(i,u)
   if u<.375 and prev is not None:frame=Image.blend(prev,frame,ease(u/.375))
   if n%192==191:prev=frame
   p.stdin.write(frame.tobytes())
  p.stdin.close();sys.exit(p.wait())
