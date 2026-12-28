#!/usr/bin/env python3
"""Render original listening scripts from the verified open voice models.
The first 45 seconds are digital silence; this lets user-initiated playback
automatically transition to speech without a second autoplay request on iOS.
"""
import argparse, json, subprocess, tempfile, urllib.request, wave, hashlib
from pathlib import Path
from piper_tts import PiperVoice, SynthesisConfig

parser=argparse.ArgumentParser()
parser.add_argument('--voices', type=Path, default=Path('.listening-cache/voices'))
parser.add_argument('--output',type=Path,default=Path('public/listening'))
parser.add_argument('--only',default=None)
a=parser.parse_args()
a.voices.mkdir(parents=True,exist_ok=True);a.output.mkdir(parents=True,exist_ok=True)
model_names={'woman':'ljspeech','man':'joe'}
 # Verify models against recorded SHA256 for reproducibility.
# Model cards: LJ Speech public domain and Joe CC0. Models are never published with the site.
EXPECTED_SHA256 = {'en_US-joe-medium.onnx': 'abf4b998e34045cbd00eaf050de2de620f81ded6eb8b85a24b022a1c2b3f08d2', 'en_US-joe-medium.onnx.json': '9b91a652090ffa8a49e36569afa9acc8ead2b3a22a950e8e6ca11914f3e85d56', 'en_US-ljspeech-medium.onnx': '6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22', 'en_US-ljspeech-medium.onnx.json': '141d612cc0a95ed7efc1ca936b845c2364967f2e9217c5dbfcf69fc4d6c65860'}
voices={}
for label,name in model_names.items():
    base=f'https://huggingface.co/rhasspy/piper-voices/resolve/6992629d6fdfcf57cbf19cae34e747a532a390f6/en/en_US/{name}/medium'
    for suffix in ('onnx','onnx.json'):
        dest=a.voices/f'en_US-{name}-medium.{suffix}'
        if not dest.exists():
            with urllib.request.urlopen(f'{base}/{dest.name}', timeout=180) as r, dest.open('wb') as f:
                import shutil
                shutil.copyfileobj(r,f)
        if hashlib.sha256(dest.read_bytes()).hexdigest() != EXPECTED_SHA256[dest.name]:
            raise RuntimeError(f"Unexpected model checksum: {dest.name}")
    voices[label]=PiperVoice.load(a.voices/f'en_US-{name}-medium.onnx')
    assert voices[label].config.sample_rate==22050
config=SynthesisConfig(length_scale=1.06,noise_scale=0.48,noise_w_scale=0.33,sentence_silence=0.16,volume=0.85)
RATE=22050
NUM="one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split()+["twenty one","twenty two","twenty three","twenty four","twenty five"]

def silence(out,seconds):
    out.writeframesraw(b'\x00\x00'*round(RATE*seconds))

def speak(out,label,text):
    # synthesis chunks are signed 16-bit mono PCM
    for chunk in voices[label].synthesize(text, syn_config=config):
        out.writeframesraw(chunk.audio_int16_bytes)

sets=json.loads(Path('src/listeningData.json').read_text())
for paper in sets:
    if a.only and a.only != paper['id']: continue
    dest=a.output/(paper['id']+'.mp3')
    # Always write new file atomically.
    with tempfile.TemporaryDirectory(dir=str(a.output)) as td:
        wav=Path(td)/'exam.wav'; mp3=Path(td)/'exam.mp3'
        with wave.open(str(wav),'wb') as out:
            out.setparams((1,2,RATE,0,'NONE','not compressed'))
            silence(out,45)
            speak(out,'man','Listening comprehension. You will hear each recording and the questions only once. Choose the best answer for each question.')
            silence(out,1.6)
            last=None; counts={}
            for group in paper['segments']:
                section=group['section']
                if section!=last:
                    title={'A':'Section A. Long conversations.','B':'Section B. Passages.','C':'Section C. Talks.'}[section]
                    speak(out,'man',title); silence(out,1.2);last=section
                counts[section]=counts.get(section,0)+1
                kind={'A':'Conversation','B':'Passage','C':'Recording'}[section]
                speak(out,'man',f'{kind} {NUM[counts[section]-1]}.')
                silence(out,0.9)
                for turn in group['turns']:
                    speak(out,turn['voice'],turn['text']); silence(out,0.55)
                silence(out,1.0)
                for question in group['questions']:
                    speak(out,'man',f"Question {NUM[question['number']-1]}. {question['stem']}")
                    silence(out,9.0)
                silence(out,1.5)
            speak(out,'man','This is the end of the listening comprehension. Please check your answers.')
            silence(out,18.0)
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(wav),'-af','alimiter=limit=0.85:level=disabled','-c:a','libmp3lame','-b:a','48k','-ac','1',str(mp3)],check=True)
        mp3.replace(dest)
        duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(dest)]))
        print(f"{paper['id']}: {duration:.2f} seconds, {dest.stat().st_size} bytes",flush=True)
