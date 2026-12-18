"""Builds the journal app (cafewarm/log---) from the Gefühlsrad source + journal module.
Run: python3 src/build.py → writes index.html (+ CSP hashes). Needs the Gefühlsrad checkout at SRC."""
import re, hashlib, base64, json, shutil, os, sys
SRC='/home/claude/feelings/index.html'; OUT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
here=os.path.dirname(os.path.abspath(__file__))
s=open(SRC,encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    if a not in s: sys.exit('MISSING: '+a[:100])
    s=s.replace(a,b,cnt)

# --- fonts: self-hosted, no third-party requests ---
s=re.sub(r'<link rel="preconnect"[^>]*>\n','',s)
s=re.sub(r'<link href="https://fonts.googleapis.com[^>]*>\n','',s)
fontcss=''.join(f"@font-face{{font-family:Figtree;font-style:normal;font-weight:{w};font-display:swap;src:url(fonts/figtree-latin-{w}-normal.woff2) format('woff2')}}\n" for w in (400,600,700))
rep('<style>\n:root{','<style>\n'+fontcss+':root{')
# --- icons: own files ---
s=re.sub(r'<link rel="apple-touch-icon" href="data:[^"]*">','<link rel="apple-touch-icon" href="icon-180.png">',s)
s=re.sub(r'<link rel="icon" type="image/png" href="data:[^"]*">','<link rel="icon" type="image/svg+xml" href="icon.svg">',s)
# --- meta: title, search text ---
s=re.sub(r'<title>.*?</title>','<title>Gefühlstagebuch</title>',s)
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
s=re.sub(r'content="Gefühlsrad">','content="Tagebuch">',s)
# --- separate storage namespace from the Gefühlsrad (same origin!) ---
s=s.replace("'gr-","'lg-")
# --- default language from the device ---
rep("let lang=ORDER.includes(store.get('lg-lang'))?store.get('lg-lang'):'sv';","let lang=ORDER.includes(store.get('lg-lang'))?store.get('lg-lang'):(ORDER.find(l=>(navigator.language||'').toLowerCase().startsWith(l))||'en');")
# --- long press: mark feeling for the selected day instead of "feeling of the day" ---
rep("me.lp=true;fortune()","me.lp=true;if(!locked&&me.el.dataset&&me.el.dataset.i!==undefined)jPress(+me.el.dataset.i,me)")
rep("if(!st)return;st.far=Math.max(","if(!st)return;if(st.lp){jDrag(e);return}st.far=Math.max(")
rep("clearTimeout(lpT);if(pts.size===0&&st&&st.lp){st=null;return}","clearTimeout(lpT);if(pts.size===0&&st&&st.lp){jDragEnd();st=null;return}")
# --- star on the info card = mark for day ---
rep("on=favs.has(s.w[0]);f.setAttribute('aria-pressed',String(on));f.setAttribute('aria-label',on?UI[lang].unsave:UI[lang].save)",
    "on=jIsMarked(i);f.setAttribute('aria-pressed',String(on));f.setAttribute('aria-label',on?jt('unmark'):jt('mark'))")
rep("document.getElementById('fav').addEventListener('click',()=>{if(open===null)return;const k=segs[open].w[0];favs.has(k)?favs.delete(k):favs.add(k);saveFavs();show(open);if(quizOpen)renderQuiz()});",
    "document.getElementById('fav').addEventListener('click',()=>{if(open!==null)jToggle(open)});")
# --- menu: journal entries instead of quiz / saved words ---
m=re.search(r'<button class="qbtn" data-quiz="1">.*?\$\{favs\.size\?` <span class="cnt">\$\{favs\.size\}</span>`:\'\'\}</button>',s,re.S)
if not m: sys.exit('menu buttons not found')
IC_LOCK='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>'
IC_SH='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6z"/></svg>'
IC_CH='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
IC_PAT='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="12" cy="17" r="2.5"/><path d="M8.3 8.2 10.6 15M15.7 8.2 13.4 15M8.5 7h7"/></svg>'
IC_FIND='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>'
s=s[:m.start()]+(f'<button class="qbtn" data-j="viz">{IC_CH}${{esc(jt(\'viz\'))}}</button>'
 f'<button class="qbtn" data-j="pat">{IC_PAT}${{esc(jt(\'pat\'))}}</button>'
 f'<button class="qbtn" data-j="find">{IC_FIND}${{esc(jt(\'find\'))}}</button>'
 f'<button class="qbtn" data-j="sec">{IC_SH}${{esc(jt(\'sec\'))}}</button>'
 f'<button class="qbtn" data-j="lock">{IC_LOCK}${{esc(jt(\'lockNow\'))}}</button>')+s[m.end():]
rep("if(b.dataset.quiz){closePop();openQuiz();return}if(b.dataset.favs){closePop();openFavs();return}",
    "if(b.dataset.j){closePop();if(b.dataset.j==='lock')lock();else openSheet(b.dataset.j);return}")
rep('https://github.com/cafewarm/feelings/blob/main/LICENSE','https://github.com/cafewarm/log---/blob/main/LICENSE')
rep('<a href="https://github.com/cafewarm/feelings" target="_blank"','<a href="https://github.com/cafewarm/log---" target="_blank"')
# --- language / theme hooks ---
rep("menu();words();paint();if(open!==null)show(open);","menu();words();paint();if(open!==null)show(open);if(typeof jLang==='function')jLang();")
rep(" document.getElementById('dsw').style.background=swatch(p);"," document.getElementById('dsw').style.background=swatch(p);if(typeof renderMarks==='function'&&typeof mkG!=='undefined')renderMarks();")
# --- external links never send a referrer ---
s=s.replace('rel="noopener"','rel="noopener noreferrer"')
# --- journal css + module ---
css=open(os.path.join(here,'journal.css'),encoding='utf-8').read()
rep('</style>\n<header>',css+'</style>\n<header>')
js=open(os.path.join(here,'journal.js'),encoding='utf-8').read()+'''
function jLang(){labelsJ();if(!D)return;if(view==='cal')renderCal();renderMarks();if(!sh.hidden&&shMode)renderSheet();}
'''+open(os.path.join(here,'help.js'),encoding='utf-8').read()
init="setHeart(heart);setLang(lang);fit();draw();"
rep(init,js+'\n'+init)
rep("ib.setAttribute('aria-pressed',String(infoOn));","ib.setAttribute('aria-pressed',String(infoOn));setView(view);")
# --- anti-framing, CSP, referrer (meta: GitHub Pages can't send headers) ---
s=s.replace('<head>\n','<head>\n<script>if(top!==self){document.documentElement.style.display="none";try{top.location=self.location}catch(e){}}</script>\n',1)
hashes=["'sha256-"+base64.b64encode(hashlib.sha256(m.encode()).digest()).decode()+"'" for m in re.findall(r'<script>(.*?)</script>',s,re.S)]
csp=("default-src 'none'; script-src "+' '.join(hashes)+"; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; "
     "connect-src 'none'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'")
s=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="'+csp+'">\n<meta name="referrer" content="no-referrer">',1)
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(s)
os.makedirs(os.path.join(OUT,'fonts'),exist_ok=True)

print('ok',len(s),'bytes,',len(hashes),'scripts hashed')
