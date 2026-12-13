import numpy as np,wave
sr=44100
mix=np.zeros((80*sr,2))
def note(m,t,l,amp,pan=.5,kind='key'):
 n=int(l*sr);x=np.arange(n)/sr;f=440*2**((m-69)/12);ph=2*np.pi*x*f
 if kind=='key':
  w=(np.sin(ph+.9*np.exp(-x*7)*np.sin(ph*2))+.17*np.sin(ph*2.001)+.06*np.sin(3*ph))*(1-np.exp(-x*140))*np.exp(-x*2.1)
 elif kind=='pad':
  w=(np.sin(ph)+.33*np.sin(ph*1.002)+.15*np.sin(ph*1.5))*(1-np.exp(-x*4))*np.exp(-x*.60)
 elif kind=='beat':
  w=np.sin(2*np.pi*(56*x-2.9*np.exp(-x*27)))*np.exp(-x*16)
 else:w=np.diff(np.random.default_rng(m).normal(0,1,n+1))*np.exp(-x*69)
 w*=np.clip((l-x)*6,0,1)*amp
 s=round(sr*t);b=mix[s:s+n];b+=w[:len(b),None]*np.array([1-pan,pan])
chords=[[38,57,61,64,66],[45,56,59,61,64],[40,56,59,62,66],[42,57,61,64,68],[38,57,61,64,66],[45,57,59,61,64],[40,56,59,64,66],[40,56,59,61,64]]
for i in range(40):
 t=2*i;ch=chords[i%8] if i<38 else chords[1]
 for j,m in enumerate(ch):note(m,t+j*.038,3.6,.18 if j==0 else .053,.5 if j==0 else .26+j*.105,'pad')
 for j in range(4):
  note(ch[j+1],t+j*.016,2.4,.081,.24+.12*j)
 if i<38:
  for j in range(4):
   if i>=4:note(41,t+j*.5,.32,.103 if j%2==0 else .054,kind='beat')
   if 8<=i<36:note(j+i,t+j*.5+.25,.12,.016,.6,'hat')
  for j,k in enumerate([[2,4,3],[1,2,0],[3,2,4],[1,3,0]][i%4]):
   if k:note(ch[k]+12,t+[.25,1,1.5][j],1.9,.079,.62-.12*j)
for d in [.26,.51,.78]:
 n=int(d*sr);mix[n:]+=mix[:-n,::-1]*.11
mix*=np.clip((80-np.arange(len(mix))/sr)/2.6,0,1)[:,None]
with wave.open('score.wav','w') as f:
 f.setparams((2,2,sr,0,'NONE','NONE'));f.writeframes((mix/np.abs(mix).max()*16300).astype('<i2').tobytes())
