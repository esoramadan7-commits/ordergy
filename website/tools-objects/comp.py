# بيجمع المجسم مع ضله الناعم، والضل بيختفي بالتدريج عند الحواف
import sys, glob, os, numpy as np
from PIL import Image, ImageFilter
def comp(fo, out, q=82):
    a = Image.open(fo).convert('RGBA'); n = a.width; s = Image.open(fo.replace('/o', '/s')).convert('RGBA').resize((n, n), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
    A = np.asarray(a).astype(float) / 255; sa = np.asarray(s).astype(float)[..., 3] / 255
    y, x = np.mgrid[0:n, 0:n] / (n / 2) - 1; d = np.sqrt(x * x + y * y); m = np.clip((1 - d) / .32, 0, 1); m = m * m * (3 - 2 * m); sa = np.clip(sa - .02, 0, 1) * m * .92
    al = A[..., 3]; o = al + sa * (1 - al); sc = np.array([.16, .14, .1])
    rgb = (A[..., :3] * al[..., None] + sc * (sa * (1 - al))[..., None]) / np.maximum(o, 1e-4)[..., None]
    Image.fromarray((np.dstack([rgb, o]) * 255 + .5).astype('uint8')).save(out, quality=q, alpha_quality=85, method=5)
if __name__ == '__main__':
    k, o = sys.argv[1:3]; os.makedirs(o, exist_ok=True)
    for i, f in enumerate(sorted(glob.glob(k + '/o*.png'), key=lambda p: float(os.path.basename(p)[1:-4]))): comp(f, '%s/%02d.webp' % (o, i))
