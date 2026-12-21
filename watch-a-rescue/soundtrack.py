"""Run with the Lemo environment. Writes an original soft keys score and timed shop sounds."""
from pathlib import Path
import numpy as np
import soundfile as sf
import sys
sys.path.insert(0, str(Path.home() / "lemo-opuscar/core/audio"))
import sfx

rate = sfx.SR
mix = np.zeros((56*rate, 2))
def note(key, onset, amp, duration, pan):
    t = sfx.t_(duration)
    phase = 2*np.pi*440*2**((key-69)/12)*t
    env = (1-np.exp(-60*t))*np.exp(-3*t/duration)*np.minimum(1,(duration-t)*6)
    soft = np.sin(phase)+.22*np.sin(phase*2.002)*np.exp(-3*t)+.07*np.sin(phase*3.01)
    sfx.add(mix,soft*env,onset,amp,pan)

chords = [(50,57,60,65,69),(46,53,57,62,65),(41,48,55,60,64),(48,55,58,62,67),
          (50,57,60,65,69),(46,53,57,62,65),(43,50,53,57,62),(45,52,55,61,64),
          (46,53,57,62,65),(48,55,60,64,67),(41,48,55,60,69),(46,53,57,62,65),
          (48,55,58,62,67),(41,48,55,60,65)]
for i,chord in enumerate(chords):
    for j,key in enumerate(chord):
        note(key,4*i+.035*j,.028 if not j else .016,3.95-j*.075,(j-2)*.15)
    if i != 13:
        for j,beat in enumerate([1.5,2.25,3.5]):
            note(chord[[3,2,4][j]]+12,4*i+beat,.012,.95,.22*(-1)**j)
for t in (2.05,8.8,10.7,12.1,16.3,18.4,21.0,26.3,29.4,33.1,36.5,38.3,40.2,45.8,47.4):
    sfx.add(mix,sfx.click(),t,.072)
for t in (7,15,23,32,42,50):
    sfx.add(mix,sfx.whoosh(.34),t-.21,.034)
for t in (10.05,10.23,10.38,10.56,10.7,25,25.14,25.25,25.43,25.6):
    sfx.add(mix,sfx.clack(1.26),t,.033)
for i,key in enumerate([69,72,77]):
    note(key,[36.5,38.3,40.2][i],.037,1.25,.1)
mix[-rate:] *= np.linspace(1,0,rate)[:,None]
sf.write(Path(__file__).parent/"assets/score.wav",mix,rate,subtype="PCM_16")
