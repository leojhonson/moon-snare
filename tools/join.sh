#!/bin/bash
# tools/join.sh framesdir out.mp4 [crf] [maxrate] : joins the drawings and the sound into one 16:9 film
D=$1;O=$2;C=${3:-13};M=${4:-24M}
for i in $(seq -f %04.0f 0 1151);do cat $D/$i.gray;done | ffmpeg -v error -y -f rawvideo -pix_fmt gray -s 1920x1080 -r 24 -i - -i sound/mix.wav -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset ${P:-medium} -profile:v high -level 4.2 -crf $C -maxrate $M -bufsize 48M -g 48 -bf 2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 320k -ar 48000 -t 48 -movflags +faststart $O
