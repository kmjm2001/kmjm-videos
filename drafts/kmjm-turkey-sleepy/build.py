# builds shots.js = header (WT, B, captions) + body.js ; words.json from real or synthetic timing
import json, re, sys, os
beats = [l.strip() for l in open('beats.txt') if l.strip()]
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
if os.path.exists('words_real.json'):
    WT = json.load(open('words_real.json'))
else:
    WT = []; t = .1
    for b in beats:
        for w in b.split():
            d = .2 + .03 * len(norm(w)); WT.append([norm(w), round(t,3), round(t + d,3)]); t += d + .04
            if w[-1] in '.?,': t += .25
        t += .2
dur = float(sys.argv[1]) if len(sys.argv) > 1 else WT[-1][2] + .8
json.dump(WT, open('words.json', 'w'))
# beat boundaries: midpoint of the pause before each beat's first word
idx = 0; starts = []; ends = []
for b in beats:
    n = len([w for w in b.split() if norm(w)])
    starts.append(WT[idx][1]); ends.append(WT[idx + n - 1][2]); idx += n
assert idx == len(WT), (idx, len(WT))
B = [0] + [round((ends[i-1] + starts[i]) / 2, 3) for i in range(1, len(beats))] + [round(dur, 3)]
hdr = 'const WT = ' + json.dumps(WT) + ';\nconst B = ' + json.dumps(B) + ';\nconst CAPS = ' + json.dumps(beats) + ';\n'
open('shots.js', 'w').write(hdr + open('body.js').read())
print('B =', B); print('beat lengths', [round(B[i+1]-B[i],2) for i in range(len(B)-1)])
