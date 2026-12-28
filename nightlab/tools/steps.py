from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
a=np.fromfile(root/'extras/audio/steps.f32','<f4').astype(float)
sr=44100
audio=[]
for idx,onset in enumerate([.2,1.16,2.09,3.04,3.90,4.83]):
 start=round((onset-.018)*sr)
 v=a[start:start+15435].copy()
 # Align the leading edge of all six heel strikes 3 ms into each slice.
 shift=max(0,np.where(np.abs(v)>.007)[0][0]-132)
 v=a[start+shift:start+shift+15435].copy()
 v-=np.mean(v)
 v[:125]*=np.linspace(0,1,125)**2
 v[-4700:]*=np.linspace(1,0,4700)**2
 peak=np.max(abs(v))
 rms=np.sqrt(np.mean(v[:1400]**2))
 v=np.tanh(v*.16/rms)
 v*=.8/max(abs(v))
 audio.append(v)
 print(idx,len(v),np.argmax(np.abs(v)),round(rms,3),round(peak,3))
np.round(np.concatenate(audio)*32760).astype('<i2').tofile(root/'voice/wet-steps.pcm')
