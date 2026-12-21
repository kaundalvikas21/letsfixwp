from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly
import sys
sys.path.insert(0, str(Path.home() / "lemo-opuscar/core/audio"))
import sfx

assets = Path(__file__).parent / 'assets'
mix, sr = sf.read(assets / 'score.wav')
mix *= .85
for take, at in enumerate([0, 7, 15, 23, 32, 42, 50], 1):
    audio, source = sf.read(assets / f'take{take}.wav')
    sfx.add(mix, resample_poly(audio, sr, source), at+.4)
mix = sfx.limit(mix, .94)
print('Peak, RMS in dB', 20*np.log10(np.max(abs(mix))), 10*np.log10(np.mean(mix**2)))
sf.write(Path(__file__).parent/'.hyperframes'/'listen.mp3',mix,sr)
