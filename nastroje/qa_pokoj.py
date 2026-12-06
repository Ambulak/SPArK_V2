"""Nástroj: screenshot pokoje (headless Edge). Vyrenderuje pokoj z aktuálního kódu M:/SPArK_V2/.wt-main/demo do PNG.
Použití: python -X utf8 -I qa_room.py VYSTUP.png [zoom=1] [tx=0] [ty=0] [tridy_na_mistnost="houpe"] [sirka=480] [vyska=680]
  zoom: CSS zoom celé scény (0.6 = vidíš celý pokoj; 2 = detail)
  tx, ty: posun scény v px PŘED zoomem (záporné = posun doleva/nahoru), pro detail oříznutí
Okno headless Edge je malé (~754x440) a --window-size se ignoruje: celý pokoj uvidíš při zoom ≈ 0.6, detail při zoom 1.5–3 s posunem."""
import shutil,subprocess,re,html,sys
import os,tempfile
src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','demo'); T=tempfile.gettempdir().replace(chr(92),'/')+'/spark-qa'; os.makedirs(T,exist_ok=True)
out=sys.argv[1]; zoom=float(sys.argv[2]) if len(sys.argv)>2 else 1; tx=sys.argv[3] if len(sys.argv)>3 else '0'; ty=sys.argv[4] if len(sys.argv)>4 else '0'
tridy=sys.argv[5] if len(sys.argv)>5 else ''; sir=sys.argv[6] if len(sys.argv)>6 else '480'; vys=sys.argv[7] if len(sys.argv)>7 else '680'
dst=T+'/hroom'; shutil.rmtree(dst,ignore_errors=True); shutil.copytree(src,dst)
h=open(dst+'/spark.html',encoding='utf-8').read()
js='''<script>(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));await w(900);document.getElementById('zar-telefon').click();await w(300);HRA.dev.skokNaDen(2,0);await w(1200);
document.getElementById('qa').textContent=document.getElementById('mistnost').outerHTML;})();</script>'''
open(dst+'/spark.html','w',encoding='utf-8').write(h.replace('</body>','<pre id="qa" style="display:none"></pre>'+js+'</body>'))
E="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
r=subprocess.run([E,'--headless=new','--disable-gpu','--no-sandbox','--user-data-dir='+T+'/udroom','--virtual-time-budget=7000','--dump-dom','file:///'+dst+'/spark.html'],capture_output=True,encoding='utf-8',errors='replace')
m=re.search(r'<pre id="qa"[^>]*>(.*?)</pre>',r.stdout,re.S)
room=html.unescape(m.group(1))
css=''.join('<link rel="stylesheet" href="css/%s">'%c for c in ['style.css','room-art.css','room-vylepseni.css','apps.css','opravy.css'])
room=re.sub(r'class="[^"]*"','class="%s"'%tridy,room,count=1) if tridy else room
open(dst+'/room.html','w',encoding='utf-8').write('<!DOCTYPE html><meta charset=utf-8>'+css+'<body class="hra" data-vzhled="kluk" style="margin:0;background:#222"><div style="zoom:%s"><div id="hra" style="position:relative;width:%spx;height:%spx;overflow:hidden;transform:translate(%spx,%spx)">%s</div></div></body>'%(zoom,sir,vys,tx,ty,room.replace('id="mistnost"','id="mistnost" style="position:absolute;inset:0"',1)))
subprocess.run([E,'--headless=new','--disable-gpu','--no-sandbox','--user-data-dir='+T+'/udroom2','--virtual-time-budget=3000','--screenshot='+out,'file:///'+dst+'/room.html'],capture_output=True)
print('ok',out)
