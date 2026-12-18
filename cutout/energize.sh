#!/bin/sh
# Lorelit narrator polish: pitch +1.5 semitones (duration kept), presence boost, compression, loud. Usage: energize.sh in.wav out.wav
f=$(python3 -c "print(2**(1.5/12))")
ffmpeg -v error -y -i "$1" -af "asetrate=24000*$f,aresample=24000,atempo=$(python3 -c "print(1/$f)"),equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=-24dB:ratio=5:attack=5:release=80:makeup=6,loudnorm=I=-14:TP=-1:LRA=5" "$2"
