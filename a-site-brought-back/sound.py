from pathlib import Path
import sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
sys.path.insert(0, str(Path.home() / 'lemo-opuscar/core/audio'))
import sfx
home = Path.home()/'.cache/hyperframes/tts'
assets = Path(__file__).parent/'assets'
voice = Kokoro(str(home/'models/kokoro-v1.0.onnx'), str(home/'voices/voices-v1.0.bin'))
lines = [
(.32, 'This WordPress test site should open to an article.'),
(3.85, 'Instead, we get a fatal error.'),
(6.55, 'The first line points to the reading time plugin.'),
(10.34, 'It calls a function that’s missing.'),
(13.25, 'We put that function back, then reload the same page.'),
(18.35, 'There’s the article.'),
(20.62, 'And just below it, look.'),
(23.43, 'One minute to read. The plugin works again.')]
sr=sfx.SR
mix=np.zeros((28*sr,2))
for i,(start,text) in enumerate(lines):
    wav,hz=voice.create(text,voice='af_heart',speed=.875,lang='en-us')
    where=np.flatnonzero(abs(wav)>.012)
    wav=wav[max(0,where[0]-1200):where[-1]+2400]
    dur=len(wav)/hz
    print(text,start,round(dur,2),round(start+dur,2),flush=True)
    sfx.add(mix,resample_poly(wav,sr,hz)*(.129/np.sqrt(np.mean(wav**2))),start)

# Sparse original felt keys and low pulses. Leave the article reveal room to breathe.
def key(at,n,level,pan,d=2.5):
    t=sfx.t_(d)
    phase=2*np.pi*440*2**((n-69)/12)*t
    tone=np.sin(phase)+.22*np.sin(2.005*phase)*np.exp(-t*2)+.064*np.sin(3.021*phase)
    env=(1-np.exp(-t*82))*np.exp(-t*3.8/d)*np.minimum(1,(d-t)*7)
    sfx.add(mix,tone*env,at,level,pan)
for j,chord in enumerate([(43,58,62,65),(39,55,62,65),(46,60,65,69),(41,57,60,67),(43,58,62,69),(39,58,62,67),(46,57,62,65),(41,55,60,65),(39,55,62,65),(46,60,65,69),(41,57,60,67),(46,57,62,72)]):
    at=j*2.25
    for i,n in enumerate(chord):
        key(at+[0,.022,.068,.56][i],n,[.033,.018,.016,.014][i],[-.08,-.46,.4,.24][i],2.95)
    if j in (0,3,6,8,10):
        key(at+1.68,chord[-2]+12,.009,-.35,1.6)
for t in [3.26,6.07,12.57,16.55,23.48]:
    sfx.add(mix,sfx.whoosh(.4),t,.037)
for t in [3.55,7.63,10.4,13.74,14.12,14.25,14.37,15.71,17.86,24.1]:
    sfx.add(mix,sfx.click(.87),t,.088)
key(18.02,74,.024,.32,1.44)
key(24.58,79,.017,-.19,2.4)
mix[-sr:]*=np.linspace(1,0,sr)[:,None]
sf.write(assets/'mix.wav',sfx.limit(mix,.83),sr)
