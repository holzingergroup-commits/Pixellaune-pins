# Fold-and-cut simulation: square [-1,1]^2 (20 cm), folds: top->bottom, right->left, along diagonal y=x.
import numpy as np
from PIL import Image, ImageDraw
from matplotlib.path import Path
N=1200
xs=np.linspace(-1,1,N); X,Y=np.meshgrid(xs,-xs)
x=X.copy(); y=Y.copy()
m=y>0; y[m]=-y[m]           # fold 1
m=x>0; x[m]=-x[m]           # fold 2
m=y>x; x2=x.copy(); x[m]=y[m]; y[m]=x2[m]   # fold 3 (reflect across y=x)
t=np.tan(np.pi/8)
P1=(0,-0.5); T=(-t,-1.0); P2=(-0.5/np.sqrt(2),-0.5/np.sqrt(2))
keep=Path([(0,0),P1,T,P2,(0,0)])
inside=keep.contains_points(np.c_[x.ravel(),y.ravel()]).reshape(N,N)
img=np.zeros((N,N,4),np.uint8); img[inside]=(252,250,244,255)
im=Image.fromarray(img,'RGBA')
# faint fold creases on the result
d=ImageDraw.Draw(im)
for a in [(0,N/2,N,N/2),(N/2,0,N/2,N),(0,0,N,N),(0,N,N,0)]:
    pass
im.save('stern_result.png')
# checks
r=np.hypot(X[inside],Y[inside]); print('max radius',r.max().round(3),'(tip expected',np.hypot(t,1).round(3),')')
# count tips: angular profile of max radius
ang=np.degrees(np.arctan2(Y[inside],X[inside]))%360
prof=[r[(ang>=a)&(ang<a+1)].max() for a in range(360)]
peaks=[a for a in range(360) if prof[a]>=max(prof[(a-1)%360],prof[(a+1)%360]) and prof[a]>1.0]
print('tips at deg',peaks)
