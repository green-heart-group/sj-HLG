# Three one-shot creature vocals extracted from the original Sound studio performance.
# Keep loudness conservative; actual volume is set separately from master by the mixer.
from pathlib import Path
import numpy as np,wave
root=Path(__file__).resolve().parents[1]
fx=root/'bake'
fx.mkdir(exist_ok=True)
wav=root/'extras/audio/voice.wav'
with wave.open(str(wav),'rb')as s:
    ori=s.getframerate()
    assert s.getsampwidth()==2
    a=np.frombuffer(s.readframes(s.getnframes()),'<i2').reshape(-1,2).astype(float).mean(1)/32768
a=a-np.mean(a)
sr=44100
def move(t,start,pitch):
    ph=np.cumsum(np.broadcast_to(pitch,t.shape))/sr
    return np.interp((ph+start)*ori,np.arange(len(a)),a,left=0,right=0)
def voice(t,start,dur,speed,beg,finish):
    u=np.maximum(0.,t-start)/dur
    e=np.sin(np.clip(u*15,0.,1.)*np.pi/2)**2*np.minimum(1,np.maximum(0,(1.-u)*3.6))**1.3
    return move(t,beg,np.where(t>start,speed,0.))*e*finish
def spectral(a,band,low=65):
    f=np.fft.rfftfreq(len(a),1/sr);win=(1-np.exp(-(f/low)**2))*np.exp(-(f/band)**2)
    win*=1-.43*np.exp(-((f-3000.)/870.)**2)
    return np.fft.irfft(np.fft.rfft(a)*win,len(a))
def final(name,x,tail=0.26):
    x=spectral(x,9000)
    total=x.copy()
    for j,g in enumerate([.11,.059,.045,.03]):
        delay=int(sr*[.053,.098,.168,.222][j]);total[delay:]+=x[:-delay]*g
    n=int(sr*tail);ir=np.random.default_rng(179).standard_normal(n)*np.exp(-np.arange(n)*6/n)
    ir[:int(.041*sr)]=0;ir=ir/np.linalg.norm(ir)
    rev=np.fft.irfft(np.fft.rfft(x,len(x)+n)*np.fft.rfft(ir,len(x)+n))[:len(x)]
    total+=spectral(rev,3900)*.26
    total=np.tanh(total/(np.max(np.abs(total))+.0001)*1.22);total*=.796/np.max(abs(total))
    total[:450]*=np.linspace(0,1,450);total[-3050:]*=np.linspace(1,0,3050)
    pcm=(total*32767).astype('<i2');assert .72<max(abs(total))<.87
    print(name,len(pcm)/sr,20*np.log10(np.max(np.abs(total))),20*np.log10(np.mean(total**2)**.5))
    (root/'voice'/(name+'.pcm')).write_bytes(pcm.tobytes())
    return pcm
t=np.arange(int(.919*sr))/sr
n=final('notice',voice(t,.01,.585,.79+.085*t,.135,.94)+voice(t,.048,.43,1.17,.163,.53))
t=np.arange(int(1.71*sr))/sr
q=final('grab',voice(t,.037,1.11,1.16+.29*t+.011*np.sin(38*t),.12,1.2)+voice(t,0,.93,.92+.07*t,.16,.47)+voice(t,.17,.65,1.61-.22*t,.23,.29),.55)
t=np.arange(int(2.18*sr))/sr
p=final('repel',voice(t,.011,1.63,1.02-.255*t,.23,1.)+voice(t,.083,1.31,.679-.137*t,.25,.68)+voice(t,.117,1.33,1.25-.36*t,.31,.35),.87)
with wave.open(str(fx/'review.wav'),'wb')as w:
    w.setparams((1,2,sr,0,'NONE','NONE'))
    for f in [n,q,p]:w.writeframes((f*.39).astype('<i2').tobytes())
