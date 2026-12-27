# Zuschnitt und einheitliche Blautonung der CC0-Spurenfotos (Motiv unverändert). Aufruf: python3 bilder.py <ordner-mit-originalen>
import sys
from PIL import Image,ImageOps,ImageFilter
def prep(src,out,box,size,cut):
    im=ImageOps.exif_transpose(Image.open(f'{sys.argv[1]}/{src}')).convert('RGB');W,H=im.size
    im=im.crop(tuple(int(v) for v in (box[0]*W,box[1]*H,box[2]*W,box[3]*H)))
    g=ImageOps.autocontrast(ImageOps.grayscale(im),cutoff=cut)
    c=ImageOps.colorize(g,(20,38,78),(250,252,255),mid=(134,165,214))
    ImageOps.fit(c,size,Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2)).save(out,quality=94)
prep('amsel.jpg','t4.jpg',(0,0,.86,1),(1000,560),(1,1))
prep('hase.jpg','t1.jpg',(.05,.3,.95,.80),(327,550),(1,1))
prep('eich.jpg','t2.jpg',(.2,0,.64,1),(327,550),(.3,1))
prep('reh.jpg','t3.jpg',(.25,.475,.64,.97),(327,550),(.2,1))
