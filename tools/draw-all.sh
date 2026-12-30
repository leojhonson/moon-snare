#!/bin/bash
# tools/draw-all.sh outdir WxH ss workers : draws every shot, workers side by side, picks up where it stopped
O=$1;S=$2;Q=$3;N=$4;mkdir -p $O;rm -f $O/*.claim $O/*.tmp
for w in $(seq $N);do (for i in 12 22 24 14 13 15 23 1 2 5 17 21 3 11 4 7 9 16 18 6 10 8 19 20;do if mkdir $O/$i.claim.d 2>/dev/null;then node tools/draw.mjs $i --size $S --ss $Q --raw --out $O --face ${FACE:-1024} >> $O/log$w.txt 2>&1 || (sleep 2; node tools/draw.mjs $i --size $S --ss $Q --raw --out $O --face ${FACE:-1024} >> $O/log$w.txt 2>&1);fi;done) & done;wait;rmdir $O/*.claim.d;echo all done >> $O/log1.txt
