/* ================= JOURNAL ================= */
const J={
sv:{mood:'Dagsform',moodL:['Mycket dåligt','Dåligt','Okej','Bra','Mycket bra'],moodT:'Dagsform',moodEmpty:'Ingen dagsform loggad det här året.',avg7:'7-dagars snitt',orph:'finns inte längre i hjulet',strP:p=>'Styrka '+p+' %',pat:'Mönster',find:'Sök',findPh:'Sök i kommentarer, anteckningar, känslor…',fam:'Känslofamilj',feelF:'Känsla',noRes:'Inga träffar',r30:'30 dagar',r90:'90 dagar',r365:'År',rAll:'Allt',wdays:'Veckodagar',together:'Ofta tillsammans',famMonth:'Familjer per månad',avgStr:'Genomsnittlig styrka',fewData:'För lite data än – logga några dagar till.',bakT:'Senaste säkerhetskopian är över 30 dagar gammal.',bakNever:'Du har ingen säkerhetskopia än.',bakNow:'Säkerhetskopiera',later:'Senare',clear:'Rensa',app:'Känslodagbok',cal:'Kalender',wheel:'Hjul',colors:'Färger',viz:'Översikt',today:'Idag',open:'Öppna',none:'Inga känslor loggade',feel:n=>n===1?'1 känsla':n+' känslor',
 mark:'Markera för dagen',unmark:'Ta bort markering',marked:d=>'Markerad för '+d,unmarked:'Markering borttagen',undo:'Ångra',
 cmt:'Kommentarer',cmtPh:'Kommentar (valfritt)',str:'Styrka',noMarks:'Inga markerade känslor för den här dagen. Håll fingret på en känsla i hjulet för att markera den.',
 note:'Dagens anteckning',notePh:'Hur var dagen? (valfritt)',toWheel:'Till hjulet',remove:'Ta bort',close:'Stäng',prevD:'Föregående dag',nextD:'Nästa dag',prevM:'Föregående månad',nextM:'Nästa månad',
 year:'År',spiral:'Spiral',freq:'Oftast',vizEmpty:'Inget loggat ännu det här året.',days:n=>n===1?'1 dag':n+' dagar',
 sec:'Säkerhet & data',lockNow:'Lås nu',
 setupT:'Välkommen',setupP:'Dagboken sparas bara på den här enheten, krypterad med ditt lösenord. Ingen – inte heller vi – kan läsa den utan lösenordet.',
 pw:'Lösenord',pw2:'Upprepa lösenord',pwMin:'Minst 8 tecken',pwDiff:'Lösenorden stämmer inte överens',create:'Skapa dagbok',
 rcT:'Din återställningskod',rcP:'Om du glömmer lösenordet är det enda sättet att komma åt dagboken. Skriv ner den eller spara den i en lösenordshanterare. Den visas bara nu.',rcCopy:'Kopiera',rcCopied:'Kopierad',rcOk:'Jag har sparat koden',
 unlockT:'Låst',unlock:'Lås upp',wrong:'Fel lösenord',wait:s=>'Vänta '+s+' s',faceid:'Lås upp med Face ID / Touch ID',forgot:'Glömt lösenordet?',
 recT:'Återställ',recP:'Ange din återställningskod och välj ett nytt lösenord.',rcIn:'Återställningskod',rcBad:'Koden stämmer inte',newPw:'Nytt lösenord',save:'Spara',back:'Tillbaka',
 encOk:'Krypterad (AES‑256) · bara på den här enheten',autolock:'Lås automatiskt',now:'direkt',min:m=>m+' min',
 bio:'Face ID / Touch ID',bioOn:'På',bioOff:'Av',bioNo:'Stöds inte på den här enheten eller webbläsaren.',bioFail:'Det gick inte att aktivera.',bioOk:'Aktiverat',
 chPw:'Byt lösenord',oldPw:'Nuvarande lösenord',newRc:'Ny återställningskod',confirmPw:'Bekräfta med lösenord',
 bak:'Säkerhetskopia',exp:'Exportera (krypterad fil)',imp:'Importera',impP:'Lösenord för säkerhetskopian',impQ:'Det ersätter allt på den här enheten. Fortsätta?',impBad:'Filen kunde inte läsas',impOk:'Importerad',expOk:'Sparad',
 store:'Lagring',persOk:'Skyddad mot automatisk radering',persNo:'Webbläsaren kan radera data vid platsbrist',inst:'Tips: lägg till på hemskärmen – annars kan Safari radera data efter 7 dagar utan besök.',
 del:'Radera allt',delQ:'Allt raderas permanent från den här enheten. Tryck igen för att bekräfta.',delOk:'Raderat',
 ok:'OK',cancel:'Avbryt',busy:'…'},
en:{mood:'Mood',moodL:['Very bad','Bad','Okay','Good','Very good'],moodT:'Mood',moodEmpty:'No mood logged this year.',avg7:'7-day average',orph:'no longer on the wheel',strP:p=>'Intensity '+p+' %',pat:'Patterns',find:'Search',findPh:'Search comments, notes, feelings…',fam:'Feeling family',feelF:'Feeling',noRes:'No matches',r30:'30 days',r90:'90 days',r365:'Year',rAll:'All',wdays:'Weekdays',together:'Often together',famMonth:'Families per month',avgStr:'Average intensity',fewData:'Not enough data yet – log a few more days.',bakT:'Your last backup is more than 30 days old.',bakNever:'You don’t have a backup yet.',bakNow:'Back up',later:'Later',clear:'Clear',app:'Feelings journal',cal:'Calendar',wheel:'Wheel',colors:'Colours',viz:'Overview',today:'Today',open:'Open',none:'No feelings logged',feel:n=>n===1?'1 feeling':n+' feelings',
 mark:'Mark for this day',unmark:'Remove mark',marked:d=>'Marked for '+d,unmarked:'Mark removed',undo:'Undo',
 cmt:'Comments',cmtPh:'Comment (optional)',str:'Intensity',noMarks:'No feelings marked for this day. Press and hold a feeling on the wheel to mark it.',
 note:'Note for the day',notePh:'How was the day? (optional)',toWheel:'To the wheel',remove:'Remove',close:'Close',prevD:'Previous day',nextD:'Next day',prevM:'Previous month',nextM:'Next month',
 year:'Year',spiral:'Spiral',freq:'Most often',vizEmpty:'Nothing logged this year yet.',days:n=>n===1?'1 day':n+' days',
 sec:'Security & data',lockNow:'Lock now',
 setupT:'Welcome',setupP:'Your journal is stored only on this device, encrypted with your password. Nobody – not even us – can read it without the password.',
 pw:'Password',pw2:'Repeat password',pwMin:'At least 8 characters',pwDiff:'Passwords don’t match',create:'Create journal',
 rcT:'Your recovery code',rcP:'If you forget your password, this is the only way back into your journal. Write it down or keep it in a password manager. It is shown only now.',rcCopy:'Copy',rcCopied:'Copied',rcOk:'I have saved the code',
 unlockT:'Locked',unlock:'Unlock',wrong:'Wrong password',wait:s=>'Wait '+s+' s',faceid:'Unlock with Face ID / Touch ID',forgot:'Forgot password?',
 recT:'Recover',recP:'Enter your recovery code and choose a new password.',rcIn:'Recovery code',rcBad:'That code doesn’t match',newPw:'New password',save:'Save',back:'Back',
 encOk:'Encrypted (AES‑256) · this device only',autolock:'Auto-lock',now:'at once',min:m=>m+' min',
 bio:'Face ID / Touch ID',bioOn:'On',bioOff:'Off',bioNo:'Not supported on this device or browser.',bioFail:'Couldn’t switch it on.',bioOk:'Switched on',
 chPw:'Change password',oldPw:'Current password',newRc:'New recovery code',confirmPw:'Confirm with password',
 bak:'Backup',exp:'Export (encrypted file)',imp:'Import',impP:'Password of the backup',impQ:'This replaces everything on this device. Continue?',impBad:'Couldn’t read the file',impOk:'Imported',expOk:'Saved',
 store:'Storage',persOk:'Protected from automatic deletion',persNo:'The browser may delete data when space runs low',inst:'Tip: add it to your Home Screen – otherwise Safari may delete data after 7 days without a visit.',
 del:'Delete everything',delQ:'Everything will be permanently deleted from this device. Tap again to confirm.',delOk:'Deleted',
 ok:'OK',cancel:'Cancel',busy:'…'},
de:{mood:'Tagesstimmung',moodL:['Sehr schlecht','Schlecht','Okay','Gut','Sehr gut'],moodT:'Stimmung',moodEmpty:'In diesem Jahr ist noch keine Stimmung geloggt.',avg7:'7-Tage-Schnitt',orph:'nicht mehr im Rad',strP:p=>'Stärke '+p+' %',pat:'Muster',find:'Suche',findPh:'Kommentare, Notizen, Gefühle durchsuchen…',fam:'Gefühlsgruppe',feelF:'Gefühl',noRes:'Keine Treffer',r30:'30 Tage',r90:'90 Tage',r365:'Jahr',rAll:'Alles',wdays:'Wochentage',together:'Oft zusammen',famMonth:'Gruppen pro Monat',avgStr:'Durchschnittliche Stärke',fewData:'Noch zu wenig Daten – logge noch ein paar Tage.',bakT:'Dein letztes Backup ist älter als 30 Tage.',bakNever:'Du hast noch kein Backup.',bakNow:'Backup machen',later:'Später',clear:'Zurücksetzen',app:'Gefühlstagebuch',cal:'Kalender',wheel:'Rad',colors:'Farben',viz:'Auswertung',today:'Heute',open:'Öffnen',none:'Keine Gefühle geloggt',feel:n=>n===1?'1 Gefühl':n+' Gefühle',
 mark:'Für den Tag markieren',unmark:'Markierung entfernen',marked:d=>'Markiert für '+d,unmarked:'Markierung entfernt',undo:'Rückgängig',
 cmt:'Kommentare',cmtPh:'Kommentar (optional)',str:'Stärke',noMarks:'Für diesen Tag ist noch nichts markiert. Halte den Finger auf ein Gefühl im Rad, um es zu markieren.',
 note:'Tagesnotiz',notePh:'Wie war der Tag? (optional)',toWheel:'Zum Rad',remove:'Entfernen',close:'Schließen',prevD:'Vorheriger Tag',nextD:'Nächster Tag',prevM:'Vorheriger Monat',nextM:'Nächster Monat',
 year:'Jahr',spiral:'Spirale',freq:'Am häufigsten',vizEmpty:'In diesem Jahr ist noch nichts geloggt.',days:n=>n===1?'1 Tag':n+' Tage',
 sec:'Sicherheit & Daten',lockNow:'Jetzt sperren',
 setupT:'Willkommen',setupP:'Dein Tagebuch wird nur auf diesem Gerät gespeichert, verschlüsselt mit deinem Passwort. Niemand – auch wir nicht – kann es ohne das Passwort lesen.',
 pw:'Passwort',pw2:'Passwort wiederholen',pwMin:'Mindestens 8 Zeichen',pwDiff:'Passwörter stimmen nicht überein',create:'Tagebuch anlegen',
 rcT:'Dein Wiederherstellungscode',rcP:'Falls du dein Passwort vergisst, ist das der einzige Weg zurück in dein Tagebuch. Schreib ihn auf oder speichere ihn im Passwortmanager. Er wird nur jetzt angezeigt.',rcCopy:'Kopieren',rcCopied:'Kopiert',rcOk:'Ich habe den Code gesichert',
 unlockT:'Gesperrt',unlock:'Entsperren',wrong:'Falsches Passwort',wait:s=>'Warte '+s+' s',faceid:'Mit Face ID / Touch ID entsperren',forgot:'Passwort vergessen?',
 recT:'Wiederherstellen',recP:'Gib deinen Wiederherstellungscode ein und wähle ein neues Passwort.',rcIn:'Wiederherstellungscode',rcBad:'Der Code passt nicht',newPw:'Neues Passwort',save:'Speichern',back:'Zurück',
 encOk:'Verschlüsselt (AES‑256) · nur auf diesem Gerät',autolock:'Automatisch sperren',now:'sofort',min:m=>m+' Min.',
 bio:'Face ID / Touch ID',bioOn:'An',bioOff:'Aus',bioNo:'Auf diesem Gerät oder Browser nicht unterstützt.',bioFail:'Konnte nicht aktiviert werden.',bioOk:'Aktiviert',
 chPw:'Passwort ändern',oldPw:'Aktuelles Passwort',newRc:'Neuer Wiederherstellungscode',confirmPw:'Mit Passwort bestätigen',
 bak:'Backup',exp:'Exportieren (verschlüsselte Datei)',imp:'Importieren',impP:'Passwort des Backups',impQ:'Das ersetzt alles auf diesem Gerät. Fortfahren?',impBad:'Datei konnte nicht gelesen werden',impOk:'Importiert',expOk:'Gespeichert',
 store:'Speicher',persOk:'Vor automatischem Löschen geschützt',persNo:'Der Browser kann Daten bei Platzmangel löschen',inst:'Tipp: zum Home-Bildschirm hinzufügen – sonst kann Safari die Daten nach 7 Tagen ohne Besuch löschen.',
 del:'Alles löschen',delQ:'Alles wird endgültig von diesem Gerät gelöscht. Zum Bestätigen nochmal tippen.',delOk:'Gelöscht',
 ok:'OK',cancel:'Abbrechen',busy:'…'}};
const jt=k=>J[lang][k];
for(const l of ORDER)UI[l].t=J[l].app;

/* ---------- crypto: PBKDF2 → AES-256-GCM, everything in IndexedDB ---------- */
const TE=new TextEncoder(),TD=new TextDecoder();
const b64=u=>{u=new Uint8Array(u);let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)};
const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const AAD=TE.encode('cafewarm-log/v1'),PW_IT=600000,RC_IT=200000;
async function kdf(secret,salt,it){const m=await crypto.subtle.importKey('raw',TE.encode(secret),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:it,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(key,bytes){const iv=rnd(12);return{iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:AAD},key,bytes))}}
async function unseal(key,o){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(o.iv),additionalData:AAD},key,ub64(o.ct)))}
const useKey=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']); // non-extractable
const DBN='cafewarm-log';
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function kvGet(k){const d=await idb();return new Promise((res,rej)=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>{res(q.result);d.close()};q.onerror=()=>rej(q.error)})}
async function kvSet(k,v){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>{res();d.close()};t.onerror=()=>rej(t.error)})}
function kvWipe(){return new Promise(res=>{const r=indexedDB.deleteDatabase(DBN);r.onsuccess=r.onerror=r.onblocked=()=>res()})}
const B32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function newCode(){const b=rnd(20);let bits='',o='';for(const x of b)bits+=x.toString(2).padStart(8,'0');for(let i=0;i<bits.length;i+=5)o+=B32[parseInt(bits.slice(i,i+5),2)];return o.match(/.{4}/g).join('-')}
const normCode=c=>c.toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,'');

let vault=null,K=null,D=null,saveT=0,locked=true;
async function setupVault(pw){const raw=rnd(32),salt=rnd(16),rsalt=rnd(16),code=newCode();
 const wPw=await seal(await kdf(pw,salt,PW_IT),raw),rc=await seal(await kdf(normCode(code),rsalt,RC_IT),raw);
 K=await useKey(raw);raw.fill(0);D={v:1,days:{}};
 vault={v:1,it:PW_IT,salt:b64(salt),wPw,rc:{salt:b64(rsalt),it:RC_IT,...rc},data:await seal(K,TE.encode(JSON.stringify(D)))};
 await kvSet('vault',vault);persist();return code}
async function rawFromPw(pw,v=vault){return unseal(await kdf(pw,ub64(v.salt),v.it),v.wPw)}
/* If a word on the wheel is ever renamed, add 'ring:old':'ring:new' here – entries move along on unlock. */
const ALIAS={};
function migrate(){D.days=D.days||{};let ch=false;for(const d of Object.values(D.days)){if(!d.f)continue;for(const[k,v]of Object.entries(d.f))if(!segOf.has(k)&&ALIAS[k]&&!d.f[ALIAS[k]]){d.f[ALIAS[k]]=v;delete d.f[k];ch=true}}
 if((D.v||1)<1){/* future structure changes go here */}D.v=1;if(ch)save()}
async function openWith(raw){K=await useKey(raw);raw.fill(0);D=JSON.parse(TD.decode(await unseal(K,vault.data)));migrate()}
function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,250)}
async function saveNow(){clearTimeout(saveT);if(!K||!D)return;vault.data=await seal(K,TE.encode(JSON.stringify(D)));await kvSet('vault',vault)}
async function persist(){try{if(navigator.storage&&navigator.storage.persist)return await navigator.storage.persist()}catch(e){}return false}
/* Face ID / Touch ID via WebAuthn PRF: the passkey yields a secret that only exists after biometric check */
async function prfKey(out){const b=await crypto.subtle.importKey('raw',out,'HKDF',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:TE.encode('cafewarm-log'),info:TE.encode('prf-kek-v1')},b,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function prfEval(id,salt){const a=await navigator.credentials.get({publicKey:{challenge:rnd(32),rpId:location.hostname,allowCredentials:[{type:'public-key',id}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
 const r=a.getClientExtensionResults().prf;if(!r||!r.results||!r.results.first)throw new Error('noprf');return r.results.first}
async function bioEnroll(raw){if(!window.PublicKeyCredential)throw new Error('nowebauthn');const salt=rnd(32);
 const c=await navigator.credentials.create({publicKey:{rp:{name:jt('app'),id:location.hostname},user:{id:rnd(16),name:jt('app'),displayName:jt('app')},challenge:rnd(32),
  pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
 const ex=c.getClientExtensionResults().prf;if(!ex||ex.enabled===false)throw new Error('noprf');
 const out=(ex.results&&ex.results.first)||await prfEval(new Uint8Array(c.rawId),salt);
 vault.pk={id:b64(c.rawId),salt:b64(salt),...await seal(await prfKey(out),raw)};await kvSet('vault',vault)}
async function bioRaw(){return unseal(await prfKey(await prfEval(ub64(vault.pk.id),ub64(vault.pk.salt))),vault.pk)}

/* ---------- days ---------- */
const pad=n=>String(n).padStart(2,'0'),dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const kdate=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const fkey=s=>s.r+':'+s.w[0],segOf=new Map(segs.map((s,i)=>[fkey(s),i]));
let selDay=dkey(new Date()),calM=(()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),1)})(),showCol=store.get('lg-col')!=='0',view=store.get('lg-view')==='wheel'?'wheel':'cal';
const orphans=k=>{const d=D&&D.days[k];return d&&d.f?Object.keys(d.f).filter(f=>!segOf.has(f)):[]};
const day=k=>D&&D.days[k],marks=k=>{const d=day(k);return d&&d.f?Object.entries(d.f).filter(([f])=>segOf.has(f)):[]};
function dayObj(k){if(!D.days[k])D.days[k]={f:{}};D.days[k].f=D.days[k].f||{};return D.days[k]}
function tidy(k){const d=D.days[k];if(d&&!Object.keys(d.f||{}).length&&!d.n&&!d.m)delete D.days[k]}
const fmtD=(k,o)=>kdate(k).toLocaleDateString(BCP[lang],o||{weekday:'short',day:'numeric',month:'short'});
const colOf=i=>fillOf(PAL[pal],segs[i]),baseCol=i=>PAL[pal].c[segs[i].ci];
let drag=null;
function jPress(i,me){if(!D)return;const k=fkey(segs[i]),d=dayObj(selDay),v=d.f[k];
 if(v)drag={i,k,s0:v.s??100,x0:me.x,un:true,moved:false};else{d.f[k]={s:100};drag={i,k,s0:100,x0:me.x,un:false,moved:false,fresh:true};pulseK=k;pulseT=Date.now();save()}
 renderMarks();syncCmb();if(open!==null)show(open);try{navigator.vibrate&&navigator.vibrate(v?12:25)}catch(e){}}
function jDrag(e){if(!drag||!D)return;const dx=e.clientX-drag.x0;if(!drag.moved&&Math.abs(dx)<8)return;drag.moved=true;
 const v=dayObj(selDay).f[drag.k];if(!v)return;const s=Math.max(0,Math.min(300,Math.round((drag.s0+dx*.9)/5)*5));
 if(s!==v.s){if([0,100,200,300].includes(s))try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}v.s=s;renderMarks()}
 const t=labels[drag.i].t;t.textContent=s+' %'}
function jDragEnd(){if(!drag)return;const g=drag;drag=null;words();renderMarks();
 if(g.moved){save();if(open!==null)show(open);jToast(jt('strP')((dayObj(selDay).f[g.k]||{}).s??100));return}
 if(g.un){const d=dayObj(selDay),old=d.f[g.k];delete d.f[g.k];tidy(selDay);save();renderMarks();syncCmb();if(open!==null)show(open);
  jToast(jt('unmarked')+': '+(segs[g.i].w[L[lang]]||segs[g.i].w[0]),()=>{dayObj(selDay).f[g.k]=old;save();renderMarks();syncCmb()});try{navigator.vibrate&&navigator.vibrate([10,40,10])}catch(x){}}
 else if(g.fresh){const k=g.k;jToast(jt('marked')(fmtD(selDay))+': '+(segs[g.i].w[L[lang]]||segs[g.i].w[0]),()=>{const d=dayObj(selDay);delete d.f[k];tidy(selDay);save();renderMarks();syncCmb()})}}
function jIsMarked(i){return!!(D&&day(selDay)&&day(selDay).f&&day(selDay).f[fkey(segs[i])])}
function jToggle(i,quiet){if(!D)return;const k=fkey(segs[i]),d=dayObj(selDay),had=d.f[k];
 if(had)delete d.f[k];else{d.f[k]={s:100};pulseK=k;pulseT=Date.now()}tidy(selDay);save();renderMarks();if(open!==null)show(open);syncCmb();if(view==='cal')renderCal();
 try{navigator.vibrate&&navigator.vibrate(had?[10,40,10]:25)}catch(e){}
 if(!quiet){const w=segs[i].w[L[lang]]||segs[i].w[0];jToast(had?jt('unmarked')+': '+w:jt('marked')(fmtD(selDay))+': '+w,()=>{const d2=dayObj(selDay);if(had)d2.f[k]=had;else delete d2.f[k];tidy(selDay);save();renderMarks();syncCmb();if(open!==null)show(open)})}}
let jtT=0;
function jToast(t,undo){const e=document.getElementById('toast');e.innerHTML=esc(t)+(undo?` <button class="tundo">${esc(jt('undo'))}</button>`:'');e.hidden=false;clearTimeout(jtT);clearTimeout(toastT);
 if(undo)e.querySelector('.tundo').onclick=()=>{undo();e.hidden=true};jtT=setTimeout(()=>e.hidden=true,4200)}

/* marks on the wheel */
const mkG=document.createElementNS('http://www.w3.org/2000/svg','g');mkG.id='jmk';mkG.setAttribute('pointer-events','none');rotG.insertBefore(mkG,hl);
let pulseK=null,pulseT=0;
const markCol=s=>{const b=PAL[pal].c[s.ci],f=fillOf(PAL[pal],s);return s.r===1?mix(b,night?'#ffffff':'#000000',.22):mix(f,b,.78)};
function renderMarks(){const m=D?marks(selDay):[],hot=Date.now()-pulseT<200?pulseK:null;
 for(const o of labels)if(o.mk){o.t.setAttribute('fill',inkOn(fillOf(PAL[pal],o.s)));o.mk=false}
 mkG.innerHTML=m.map(([f,v])=>{const i=segOf.get(f),s=segs[i],p=Math.max(0,v.s??100)/100,r0=R[s.r-1],sp=R[s.r]-r0,c=markCol(s),hi=mix(c,'#ffffff',night?.38:.55);
  const lab=labels[i];lab.t.setAttribute('fill',inkOn(p>=.5?c:fillOf(PAL[pal],s)));lab.mk=true;
  let h=p>0?`<path d="${arc(r0,r0+sp*Math.min(1,p),s.a0,s.a1)}" fill="${c}"/>`:'';
  if(p>1)h+=`<path d="${arc(r0,r0+sp*Math.min(1,(p-1)/2),s.a0,s.a1)}" fill="${hi}"/>`;
  return`<g class="mk${f===hot?' pls':''}" style="--g:${PAL[pal].c[s.ci]}">${h}</g>`}).join('')}

/* ---------- header: view switch + date chip ---------- */
const hdr=document.querySelector('header');
hdr.insertAdjacentHTML('beforeend',`<div id="hb"><div id="vsw" role="tablist"><button role="tab" data-v="cal"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg><span></span></button><button role="tab" data-v="wheel"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5"/></svg><span></span></button></div><button id="dchip" type="button"><span></span></button></div>`);
const vsw=document.getElementById('vsw'),dchip=document.getElementById('dchip');
vsw.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)setView(b.dataset.v)});
dchip.addEventListener('click',()=>setView('cal'));
const calEl=document.createElement('section');calEl.id='cal';document.getElementById('stage').appendChild(calEl);
const cmb=document.createElement('button');cmb.id='cmb';cmb.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5" stroke-linecap="round"/></svg><i></i>';
document.getElementById('stage').appendChild(cmb);cmb.addEventListener('click',()=>openSheet('cmt'));
function syncCmb(){const n=D?marks(selDay).length:0;cmb.querySelector('i').textContent=n||'';cmb.classList.toggle('has',n>0)}
function setView(v){const pv=view;view=v;document.body.dataset.dir=v==='wheel'?'l':'r';if(pv!==v)document.body.classList.remove('vtr'),void document.body.offsetWidth,document.body.classList.add('vtr');store.set('lg-view',v);document.body.dataset.view=v;vsw.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===v)));
 if(v==='cal'){card.hidden=true;open=null;renderCal()}else{renderMarks();syncCmb();requestAnimationFrame(fit);if(infoOn&&sel!==null)show(sel)}
 labelsJ()}
function labelsJ(){vsw.querySelector('[data-v=cal] span').textContent=selDay===dkey(new Date())?jt('today'):fmtD(selDay);vsw.querySelector('[data-v=cal]').setAttribute('aria-label',jt('cal')+': '+fmtD(selDay,{dateStyle:'full'}));vsw.querySelector('[data-v=wheel] span').textContent='Feels';
 dchip.querySelector('span').textContent=(selDay===dkey(new Date())?jt('today')+' · ':'')+fmtD(selDay);dchip.setAttribute('aria-label',jt('cal')+': '+fmtD(selDay,{dateStyle:'full'}));
 cmb.setAttribute('aria-label',jt('cmt'));cmb.title=jt('cmt')}

/* ---------- calendar ---------- */
const IC={l:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
 r:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
 x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 chart:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 pat:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="12" cy="17" r="2.5"/><path d="M8.3 8.2 10.6 15M15.7 8.2 13.4 15M8.5 7h7"/></svg>',
 find:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>',
 drop:'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5c3 4 6 7.2 6 10.5a6 6 0 0 1-12 0c0-3.3 3-6.5 6-10.5z" fill="currentColor"/></svg>'};
function stripes(k,max){const m=marks(k).sort((a,b)=>(b[1].s??100)-(a[1].s??100)).slice(0,max);return m.map(([f,v])=>`<i style="flex:${Math.max(10,v.s??100)};background:${baseCol(segOf.get(f))}"></i>`).join('')}
function renderCal(){if(!D){calEl.innerHTML='';return}
 const y=calM.getFullYear(),m=calM.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,nd=new Date(y,m+1,0).getDate(),tk=dkey(new Date());
 const wd=[...Array(7)].map((_,i)=>new Date(2024,0,1+i).toLocaleDateString(BCP[lang],{weekday:'narrow'}));
 let cells='';for(let i=0;i<first;i++)cells+='<span class="cd pad"></span>';
 for(let d=1;d<=nd;d++){const k=y+'-'+pad(m+1)+'-'+pad(d),n=marks(k).length,dd=day(k);
  cells+=`<button class="cd${k===tk?' tdy':''}${k===selDay?' sel':''}" data-k="${k}" aria-pressed="${k===selDay}" aria-label="${esc(fmtD(k,{weekday:'long',day:'numeric',month:'long'}))}${n?', '+esc(jt('feel')(n)):''}"><b>${d}</b>${dd&&dd.n?'<em></em>':''}${showCol&&n?`<span class="st">${stripes(k,6)}</span>`:n?`<span class="ct">${n}</span>`:''}</button>`}
 const sm=marks(selDay),sd=day(selDay);
 calEl.innerHTML=`<div class="cin"><div class="chd"><button class="ic" data-c="pm" aria-label="${esc(jt('prevM'))}">${IC.l}</button><b>${esc(calM.toLocaleDateString(BCP[lang],{month:'long',year:'numeric'}))}</b><button class="ic" data-c="nm" aria-label="${esc(jt('nextM'))}">${IC.r}</button>${(y!==new Date().getFullYear()||m!==new Date().getMonth()||selDay!==tk)?`<button class="pill tdb" data-c="tdy">${esc(jt('today'))}</button>`:''}
 </div><div class="tools"><button class="pill" data-c="col" aria-pressed="${showCol}">${IC.drop}<span>${esc(jt('colors'))}</span></button><button class="pill" data-c="viz">${IC.chart}<span>${esc(jt('viz'))}</span></button><button class="pill" data-c="pat">${IC.pat}<span>${esc(jt('pat'))}</span></button><button class="pill" data-c="find">${IC.find}<span>${esc(jt('find'))}</span></button></div>
 <div class="wd" aria-hidden="true">${wd.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="grid">${cells}</div>
 <button class="dsum" data-c="open"><span class="dt">${esc(fmtD(selDay,{weekday:'long',day:'numeric',month:'long'}))}</span><span class="dl">${sm.length?sm.slice(0,8).map(([f])=>`<i style="background:${baseCol(segOf.get(f))}"></i>`).join('')+' '+esc(jt('feel')(sm.length)):esc(jt('none'))}${sd&&sd.n?' · ✎':''}</span>${sd&&sd.m?`<span class="dm" style="color:${MOODC[sd.m-1]}">${face_(sd.m,22)}</span>`:''}<span class="go">${esc(jt('open'))} ${IC.r}</span></button></div>`;
 labelsJ()}
calEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;
 if(b.dataset.k){if(b.dataset.k===selDay)openSheet('day');else{selDay=b.dataset.k;renderCal()}return}
 if(c==='pm'||c==='nm'){calM=new Date(calM.getFullYear(),calM.getMonth()+(c==='pm'?-1:1),1);renderCal()}
 else if(c==='tdy'){setDay(dkey(new Date()))}
 else if(c==='col'){showCol=!showCol;store.set('lg-col',showCol?'1':'0');renderCal()}
 else if(c==='viz'||c==='pat'||c==='find')openSheet(c);else if(c==='open')openSheet('day')});
(()=>{let sw=null;const isH=(dx,dy)=>Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6;
 addEventListener('touchstart',e=>{if(locked||!sh.hidden||e.touches.length>1){sw=null;return}const t=e.touches[0],inHdr=!!e.target.closest('header'),edge=t.clientX<28;
  sw=(view==='cal'&&!e.target.closest('header'))||(view==='wheel'&&(edge||inHdr))?{x:t.clientX,y:t.clientY,t:Date.now()}:null},{passive:true});
 addEventListener('touchend',e=>{if(!sw)return;const t=e.changedTouches[0],dx=t.clientX-sw.x,dy=t.clientY-sw.y,q=Date.now()-sw.t<700;sw=null;if(!q||!isH(dx,dy))return;
  if(view==='cal'&&dx<0)setView('wheel');else if(view==='wheel'&&dx>0)setView('cal')},{passive:true});
 // mouse / trackpad: same gesture in the calendar
 let mx=null;calEl.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')mx={x:e.clientX,y:e.clientY}});calEl.addEventListener('pointerup',e=>{if(!mx)return;const dx=e.clientX-mx.x,dy=e.clientY-mx.y;mx=null;if(isH(dx,dy)&&dx<0)setView('wheel')})})();
function setDay(k){selDay=k;const d=kdate(k);calM=new Date(d.getFullYear(),d.getMonth(),1);renderMarks();syncCmb();labelsJ();if(view==='cal')renderCal();if(open!==null)show(open)}

/* ---------- sheets: day, comments, overview, security ---------- */
const sh=document.createElement('div');sh.id='sheet';sh.hidden=true;sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');document.body.appendChild(sh);
let shMode=null,vizY=new Date().getFullYear(),vizT='year';
function openSheet(m,arg){shMode=m;renderSheet(arg);sh.hidden=false;sh.scrollTop=0;closePop();const f=sh.querySelector('.shx');f&&f.focus({preventScroll:true})}
function closeSheet(){sh.hidden=true;shMode=null;if(view==='cal')renderCal();renderMarks();syncCmb()}
const top_=(t,extra='')=>`<div class="shtop">${extra}<b>${t}</b><button class="ic shx" data-a="x" aria-label="${esc(jt('close'))}">${IC.x}</button></div>`;
const FACE=[ 'M8 16.5q4-3.5 8 0','M8.5 16q3.5-2 7 0','M8.5 15.5h7','M8.5 14.5q3.5 2 7 0','M8 14q4 4 8 0'];
const face_=(n,sz=30)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><circle cx="9" cy="9.8" r=".9" fill="currentColor"/><circle cx="15" cy="9.8" r=".9" fill="currentColor"/><path d="${FACE[n-1]}"/></svg>`;
const MOODC=['#a6473b','#c47a3f','#b8a24a','#6f9a8d','#6b8f4e'];
function fRow(f,v,edit){const i=segOf.get(f),s=segs[i],w=s.w[L[lang]]||s.w[0],crumb=s.par.map(p=>p[L[lang]]||p[0]).join(' › '),pc=v.s??100;
 if(!edit)return`<button class="fr" data-f="${esc(f)}"><span class="bar" style="background:${colOf(i)}"></span><span class="fw"><b>${esc(w)}</b><small>${esc(crumb)}</small>${v.c?`<span class="fc">${esc(v.c)}</span>`:''}</span><span class="pc"><i style="width:${Math.min(100,pc/3)}%;background:${baseCol(i)}"></i><em>${pc}%</em></span></button>`;
 return`<div class="fe" data-f="${esc(f)}"><div class="feh"><span class="bar" style="background:${colOf(i)}"></span><span class="fw"><b>${esc(w)}</b><small>${esc(crumb)}</small></span><button class="ic rm" data-a="rm" aria-label="${esc(jt('remove'))}: ${esc(w)}">${IC.x}</button></div>
 <label class="sl"><span>${esc(jt('str'))}</span><input type="range" min="0" max="300" step="10" value="${pc}" style="--c:${baseCol(i)};--p:${pc/3}%" aria-label="${esc(jt('str'))}: ${esc(w)}"><output>${pc}%</output></label>
 <textarea rows="2" maxlength="2000" placeholder="${esc(jt('cmtPh'))}" aria-label="${esc(jt('cmtPh'))}: ${esc(w)}">${esc(v.c||'')}</textarea></div>`}
function renderSheet(arg){const u=J[lang];
 if(shMode==='day'){const m=marks(selDay),d=day(selDay);sh.setAttribute('aria-label',fmtD(selDay,{dateStyle:'full'}));
  sh.innerHTML=`<div class="shin">${top_(esc(fmtD(selDay,{weekday:'long',day:'numeric',month:'long',year:'numeric'})),`<button class="ic" data-a="pd" aria-label="${esc(u.prevD)}">${IC.l}</button><button class="ic" data-a="nd" aria-label="${esc(u.nextD)}">${IC.r}</button>`)}
  <div class="mood" role="group" aria-label="${esc(u.mood)}"><span>${esc(u.mood)}</span><div>${[1,2,3,4,5].map(n=>`<button data-mood="${n}" aria-pressed="${!!(d&&d.m===n)}" aria-label="${esc(u.moodL[n-1])}" title="${esc(u.moodL[n-1])}" style="--mc:${MOODC[n-1]}">${face_(n)}</button>`).join('')}</div></div>
  ${m.length?`<div class="frs">${m.map(([f,v])=>fRow(f,v,false)).join('')}</div>`:`<p class="mut">${esc(u.none)}</p>`}
  ${orphans(selDay).map(f=>`<div class="fr orph"><span class="bar"></span><span class="fw"><b>${esc(f.split(':').slice(1).join(':'))}</b><small>${esc(u.orph)}</small>${d.f[f].c?`<span class="fc">${esc(d.f[f].c)}</span>`:''}</span><span class="pc"><em>${d.f[f].s??100}%</em></span></div>`).join('')}
  <button class="wide" data-a="edit">${esc(m.length?u.cmt:u.toWheel)}</button>${m.length?`<button class="wide ghost" data-a="wheel">${esc(u.toWheel)}</button>`:''}
  <label class="nt"><span>${esc(u.note)}</span><textarea id="dnote" rows="5" maxlength="10000" placeholder="${esc(u.notePh)}">${esc(d&&d.n||'')}</textarea></label></div>`}
 else if(shMode==='cmt'){const m=marks(selDay);sh.setAttribute('aria-label',u.cmt);
  sh.innerHTML=`<div class="shin">${top_(esc(u.cmt)+` <small>${esc(fmtD(selDay))}</small>`)}${m.length?m.map(([f,v])=>fRow(f,v,true)).join(''):`<p class="mut">${esc(u.noMarks)}</p>`}
  <button class="wide ghost" data-a="day">${esc(u.note)} ›</button></div>`;
  if(arg){const el=sh.querySelector(`.fe[data-f="${CSS.escape(arg)}"] textarea`);if(el)setTimeout(()=>{el.scrollIntoView({block:'center'});el.focus()},50)}}
 else if(shMode==='viz')renderViz();
 else if(shMode==='sec')renderSec(arg);
 else if(shMode==='pat')renderPat();
 else if(shMode==='find')renderFind(true)}
sh.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
 if(a==='x'){closeSheet();return}
 if(shMode==='day'||shMode==='cmt'){
  if(a==='pd'||a==='nd'){const d=kdate(selDay);d.setDate(d.getDate()+(a==='pd'?-1:1));setDay(dkey(d));renderSheet();return}
  if(a==='edit'){if(marks(selDay).length){shMode='cmt';renderSheet()}else{closeSheet();setView('wheel')}return}
  if(a==='wheel'){closeSheet();setView('wheel');return}
  if(a==='day'){shMode='day';renderSheet();return}
  if(b.dataset.mood){const d=dayObj(selDay),n=+b.dataset.mood;d.m=d.m===n?undefined:n;if(!d.m)delete d.m;tidy(selDay);save();renderSheet();return}
  if(b.classList.contains('fr')&&b.dataset.f){shMode='cmt';renderSheet(b.dataset.f);return}
  if(a==='rm'){const f=b.closest('.fe').dataset.f;const d=dayObj(selDay),old=d.f[f];delete d.f[f];tidy(selDay);save();renderSheet();renderMarks();syncCmb();
   jToast(jt('unmarked'),()=>{dayObj(selDay).f[f]=old;save();renderSheet();renderMarks();syncCmb()});return}}
 if(shMode==='viz')vizClick(b);if(shMode==='sec')secClick(b);if(shMode==='pat')patClick(b);if(shMode==='find')findClick(b)});
sh.addEventListener('input',e=>{const t=e.target;
 if(t.id==='dnote'){const d=dayObj(selDay);d.n=t.value;tidy(selDay);save();return}
 const fe=t.closest('.fe');if(!fe)return;const d=dayObj(selDay),v=d.f[fe.dataset.f];if(!v)return;
 if(t.type==='range'){v.s=+t.value;t.style.setProperty('--p',(v.s/3)+'%');t.nextElementSibling.textContent=v.s+'%';renderMarks()}else v.c=t.value;save()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sh.hidden){e.stopImmediatePropagation();closeSheet()}},true);

/* ---------- overview: year grid, spiral, most often ---------- */
function mixCols(list){if(!list.length)return null;let r=0,g=0,b=0,w=0;for(const[c,s]of list){const x=hx(c),k=Math.max(.05,s);r+=x[0]*k;g+=x[1]*k;b+=x[2]*k;w+=k}return'#'+[r,g,b].map(v=>Math.round(v/w).toString(16).padStart(2,'0')).join('')}
function moodChart(y){const u=J[lang],pts=Object.keys(D.days).filter(k=>k.startsWith(y+'-')&&D.days[k].m).sort();if(!pts.length)return`<p class="mut">${esc(u.moodEmpty)}</p>`;
 const W=360,H=170,l=28,r=8,t=10,b=24,isL=(y%4===0&&y%100!==0)||y%400===0,N=isL?366:365,doy=k=>Math.round((kdate(k)-new Date(y,0,1))/864e5),X=d=>l+(W-l-r)*d/(N-1),Y=m=>t+(H-t-b)*(5-m)/4;
 let s='';for(let m=1;m<=5;m++)s+=`<line x1="${l}" x2="${W-r}" y1="${Y(m)}" y2="${Y(m)}" stroke="var(--line)"/><g transform="translate(${l-20} ${Y(m)-8})" style="color:${MOODC[m-1]}">${face_(m,16).replace('<svg ','<svg x="0" y="0" ')}</g>`;
 for(let mo=0;mo<12;mo++){const x=X(doy(dkey(new Date(y,mo,1))));s+=`<line x1="${x}" x2="${x}" y1="${t}" y2="${H-b}" stroke="var(--line)" stroke-dasharray="2 3"/><text x="${x+2}" y="${H-8}" font-size="9" fill="var(--mut)">${esc(new Date(y,mo,1).toLocaleDateString(BCP[lang],{month:'narrow'}))}</text>`}
 const P=pts.map(k=>[doy(k),D.days[k].m]);
 // 7-day rolling average over logged days
 const av=P.map(([d],i)=>{const w=P.filter(([e])=>e<=d&&e>d-7);return[d,w.reduce((a,x)=>a+x[1],0)/w.length]});
 s+=`<path d="${av.map(([d,m],i)=>(i?'L':'M')+X(d).toFixed(1)+' '+Y(m).toFixed(1)).join('')}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" stroke-opacity=".7"/>`;
 s+=P.map(([d,m])=>`<circle cx="${X(d).toFixed(1)}" cy="${Y(m).toFixed(1)}" r="3.2" fill="${MOODC[m-1]}"/>`).join('');
 return`<svg class="mch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(u.moodT)} ${y}">${s}</svg><p class="mut" style="text-align:center">● ${esc(u.mood)} · — ${esc(u.avg7)}</p>`}
function renderViz(){const u=J[lang],y=vizY,keys=Object.keys(D.days).filter(k=>k.startsWith(y+'-')&&marks(k).length);
 let body='';
 if(vizT==='mood')body=moodChart(y);
 else if(!keys.length)body=`<p class="mut">${esc(u.vizEmpty)}</p>`;
 else if(vizT==='year'){body='<div class="yg">'+[...Array(12)].map((_,m)=>{const nd=new Date(y,m+1,0).getDate();
   return`<span class="ym">${esc(new Date(y,m,1).toLocaleDateString(BCP[lang],{month:'short'}))}</span>`+[...Array(31)].map((_,d)=>{if(d>=nd)return'<i class="no"></i>';const k=y+'-'+pad(m+1)+'-'+pad(d+1),c=mixCols(marks(k).map(([f,v])=>[baseCol(segOf.get(f)),(v.s??100)/100]));
    return c?`<button class="yc" data-k="${k}" style="background:${c}" aria-label="${esc(fmtD(k,{day:'numeric',month:'long'}))}"></button>`:'<i></i>'}).join('')}).join('')+'</div>'}
 else if(vizT==='spiral'){const W=360,cx=180,cy=180,r0=46,r1=168,band=(r1-r0)/8,isL=(y%4===0&&y%100!==0)||y%400===0,N=isL?366:365,doy=k=>Math.round((kdate(k)-new Date(y,0,1))/864e5);
   let s=`<circle cx="${cx}" cy="${cy}" r="${r1}" fill="none" stroke="var(--line)"/>`+[...Array(8)].map((_,i)=>`<circle cx="${cx}" cy="${cy}" r="${(r0+band*(i+.5)).toFixed(1)}" fill="none" stroke="${PAL[pal].c[i]}" stroke-opacity=".18" stroke-width="${band.toFixed(1)}"/>`).join('');
   for(let m=0;m<12;m++){const a=(doy(dkey(new Date(y,m,1)))/N)*2*Math.PI-Math.PI/2,x1=cx+Math.cos(a)*r0,y1=cy+Math.sin(a)*r0,x2=cx+Math.cos(a)*(r1+4),y2=cy+Math.sin(a)*(r1+4),la=a+Math.PI/12,lx=cx+Math.cos(la)*(r1+11),ly=cy+Math.sin(la)*(r1+11);
    s+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--line)"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="9" fill="var(--mut)" text-anchor="middle" dominant-baseline="central">${esc(new Date(y,m,1).toLocaleDateString(BCP[lang],{month:'narrow'}))}</text>`}
   for(const k of keys){const a=(doy(k)+.5)/N*2*Math.PI-Math.PI/2;marks(k).forEach(([f,v],j)=>{const i=segOf.get(f),sg=segs[i],rr=r0+band*sg.ci+band*(sg.r===1?.5:sg.r===2?.3:.7)+((j%3)-1)*1.2,rad_=1.6+2.4*Math.min(3,(v.s??100)/100);
    s+=`<circle cx="${(cx+Math.cos(a)*rr).toFixed(1)}" cy="${(cy+Math.sin(a)*rr).toFixed(1)}" r="${rad_.toFixed(1)}" fill="${baseCol(i)}" fill-opacity=".85"/>`})}
   s+=`<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-size="26" font-weight="700" fill="var(--ink)">${y}</text>`;
   body=`<svg class="spi" viewBox="0 0 ${W} ${W}" role="img" aria-label="${esc(u.spiral)} ${y}">${s}</svg><div class="lg">${CATS.map((c,i)=>`<span><i style="background:${PAL[pal].c[i]}"></i>${esc(c[L[lang]]||c[0])}</span>`).join('')}</div>`}
 else{const agg=new Map();for(const k of keys)for(const[f,v]of marks(k)){const a=agg.get(f)||{n:0,s:0};a.n++;a.s+=(v.s??100);agg.set(f,a)}
   const top=[...agg.entries()].sort((a,b)=>b[1].s-a[1].s).slice(0,14),mx=top[0][1].s;
   body='<div class="fq">'+top.map(([f,a])=>{const i=segOf.get(f),s=segs[i];return`<div class="fqr"><span class="fqw">${esc(s.w[L[lang]]||s.w[0])}</span><span class="fqb"><i style="width:${(a.s/mx*100).toFixed(1)}%;background:${baseCol(i)}"></i></span><span class="fqn">${esc(u.days(a.n))}</span></div>`}).join('')+'</div>'}
 sh.setAttribute('aria-label',u.viz);
 sh.innerHTML=`<div class="shin wide">${top_(esc(u.viz))}<div class="vbar"><div class="seg">${[['year',u.year],['spiral',u.spiral],['freq',u.freq],['mood',u.moodT]].map(([t,l])=>`<button data-vt="${t}" aria-pressed="${vizT===t}">${esc(l)}</button>`).join('')}</div>
 <div class="yy"><button class="ic" data-a="py" aria-label="${y-1}">${IC.l}</button><b>${y}</b><button class="ic" data-a="ny" aria-label="${y+1}">${IC.r}</button></div></div>${body}</div>`}
function vizClick(b){if(b.dataset.vt){vizT=b.dataset.vt;renderViz()}else if(b.dataset.a==='py'||b.dataset.a==='ny'){vizY+=b.dataset.a==='py'?-1:1;renderViz()}
 else if(b.dataset.k){setDay(b.dataset.k);shMode='day';renderSheet()}}

/* ---------- security & data ---------- */
let delArm=0,secForm=null,newRc=null;
const AL=[0,1,5,15];let autoLock=AL.includes(+store.get('lg-al'))?+store.get('lg-al'):1;
async function renderSec(msg){const u=J[lang],pers=navigator.storage&&navigator.storage.persisted?await navigator.storage.persisted().catch(()=>false):false,
 standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const pwForm=(id,label,fields)=>`<form class="pf" data-form="${id}"><p>${esc(label)}</p>${fields.map(([n,ph])=>`<input type="password" name="${n}" autocomplete="${n==='old'?'current-password':'new-password'}" placeholder="${esc(ph)}" required minlength="${n==='old'?1:8}">`).join('')}<div class="row"><button type="button" data-a="fx">${esc(u.cancel)}</button><button class="pri" type="submit">${esc(u.ok)}</button></div><p class="err" hidden></p></form>`;
 sh.setAttribute('aria-label',u.sec);
 sh.innerHTML=`<div class="shin">${top_(esc(u.sec))}
 <p class="enc">🔒 ${esc(u.encOk)}</p>${msg?`<p class="msg">${esc(msg)}</p>`:''}
 ${newRc?`<div class="rcb"><b>${esc(u.newRc)}</b><code>${esc(newRc)}</code><p class="mut">${esc(u.rcP)}</p><button data-a="rccp">${esc(u.rcCopy)}</button> <button data-a="rcok" class="pri">${esc(u.rcOk)}</button></div>`:''}
 <button class="wide" data-a="lock">${esc(u.lockNow)}</button>
 <div class="srow"><span>${esc(u.autolock)}</span><div class="seg">${AL.map(m=>`<button data-al="${m}" aria-pressed="${autoLock===m}">${esc(m?u.min(m):u.now)}</button>`).join('')}</div></div>
 <div class="srow"><span>${esc(u.bio)}</span><button data-a="bio" aria-pressed="${!!vault.pk}">${esc(vault.pk?u.bioOn:u.bioOff)}</button></div>
 ${secForm==='bio'?pwForm('bio',u.confirmPw,[['old',u.pw]]):''}
 <button class="wide ghost" data-a="chpw">${esc(u.chPw)}</button>${secForm==='chpw'?pwForm('chpw',u.chPw,[['old',u.oldPw],['n1',u.newPw],['n2',u.pw2]]):''}
 <button class="wide ghost" data-a="rc">${esc(u.newRc)}</button>${secForm==='rc'?pwForm('rc',u.confirmPw,[['old',u.pw]]):''}
 <h3>${esc(u.bak)}</h3><button class="wide ghost" data-a="exp">${esc(u.exp)}</button><button class="wide ghost" data-a="imp">${esc(u.imp)}</button>
 ${secForm==='imp'?`<form class="pf" data-form="imp"><p>${esc(u.impQ)}</p><input type="file" name="f" accept=".json,application/json" required><input type="password" name="old" placeholder="${esc(u.impP)}" required autocomplete="off"><div class="row"><button type="button" data-a="fx">${esc(u.cancel)}</button><button class="pri" type="submit">${esc(u.imp)}</button></div><p class="err" hidden></p></form>`:''}
 <h3>${esc(u.store)}</h3><p class="mut">${esc(pers?u.persOk:u.persNo)}</p>${standalone?'':`<p class="mut">${esc(u.inst)}</p>`}
 <button class="wide danger" data-a="del">${esc(Date.now()-delArm<4000?u.delQ:u.del)}</button></div>`}
async function secClick(b){const a=b.dataset.a,u=J[lang];
 if(b.dataset.al!==undefined){autoLock=+b.dataset.al;store.set('lg-al',String(autoLock));renderSec();return}
 if(a==='fx'){secForm=null;renderSec();return}
 if(a==='lock'){closeSheet();lock();return}
 if(a==='bio'){if(vault.pk){delete vault.pk;await kvSet('vault',vault);renderSec()}else{if(!window.PublicKeyCredential){renderSec(u.bioNo);return}secForm='bio';renderSec()}return}
 if(a==='chpw'||a==='rc'||a==='imp'){secForm=secForm===a?null:a;renderSec();return}
 if(a==='rccp'){try{await navigator.clipboard.writeText(newRc);b.textContent=u.rcCopied}catch(e){}return}
 if(a==='rcok'){newRc=null;renderSec();return}
 if(a==='exp'){await saveNow();const out={app:'cafewarm-log',v:1,created:new Date().toISOString(),vault:{v:vault.v,it:vault.it,salt:vault.salt,wPw:vault.wPw,rc:vault.rc,data:vault.data}};
  const blob=new Blob([JSON.stringify(out)],{type:'application/json'}),name='journal-backup-'+dkey(new Date())+'.json';
  try{const f=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});D.bak=Date.now();save();renderSec(u.expOk);return}}catch(e){if(e&&e.name==='AbortError')return}
  const url=URL.createObjectURL(blob),l=document.createElement('a');l.href=url;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);D.bak=Date.now();save();renderSec(u.expOk);return}
 if(a==='del'){if(Date.now()-delArm<4000){await wipeAll();return}delArm=Date.now();renderSec();setTimeout(()=>{if(shMode==='sec')renderSec()},4100);return}}
sh.addEventListener('submit',async e=>{const f=e.target.closest('form.pf');if(!f)return;e.preventDefault();const u=J[lang],fd=new FormData(f),err=f.querySelector('.err'),btn=f.querySelector('[type=submit]'),fail=t=>{err.textContent=t;err.hidden=false;btn.disabled=false;btn.textContent=f.dataset.form==='imp'?u.imp:u.ok};
 btn.disabled=true;btn.textContent=u.busy;err.hidden=true;
 if(f.dataset.form==='imp'){try{const j=JSON.parse(await fd.get('f').text());if(j.app!=='cafewarm-log'||!j.vault||!j.vault.wPw)throw 0;
   let raw;try{raw=await rawFromPw(fd.get('old'),j.vault)}catch(x){fail(u.wrong);return}
   vault=Object.assign({},j.vault);await openWith(raw);await kvSet('vault',vault);secForm=null;setDay(selDay);renderSec(u.impOk)}catch(x){fail(u.impBad)}return}
 let raw;try{raw=await rawFromPw(fd.get('old'))}catch(x){fail(u.wrong);return}
 if(f.dataset.form==='bio'){try{await bioEnroll(raw);secForm=null;renderSec(u.bioOk)}catch(x){fail(/noprf|nowebauthn/.test(x&&x.message)?u.bioNo:u.bioFail)}finally{raw.fill(0)}return}
 if(f.dataset.form==='chpw'){const n1=fd.get('n1'),n2=fd.get('n2');if(n1.length<8){fail(u.pwMin);return}if(n1!==n2){fail(u.pwDiff);return}
  const salt=rnd(16);vault.salt=b64(salt);vault.it=PW_IT;vault.wPw=await seal(await kdf(n1,salt,PW_IT),raw);raw.fill(0);await kvSet('vault',vault);secForm=null;renderSec(u.save+' ✓');return}
 if(f.dataset.form==='rc'){const code=newCode(),rs=rnd(16);vault.rc={salt:b64(rs),it:RC_IT,...await seal(await kdf(normCode(code),rs,RC_IT),raw)};raw.fill(0);await kvSet('vault',vault);newRc=code;secForm=null;renderSec();return}});
async function wipeAll(){K=null;D=null;vault=null;await kvWipe();try{Object.keys(localStorage).filter(k=>k.startsWith('lg-')).forEach(k=>localStorage.removeItem(k))}catch(e){}closeSheet();locked=true;showLock('setup');jToast(jt('delOk'))}

/* ---------- lock screen ---------- */
const lk=document.createElement('div');lk.id='lock';lk.setAttribute('role','dialog');lk.setAttribute('aria-modal','true');document.body.appendChild(lk);
const cover=document.createElement('div');cover.id='cover';cover.setAttribute('aria-hidden','true');document.body.appendChild(cover);
let lkMode='unlock',fails=0,waitTo=0,shownCode=null;
const LOGO=`<svg width="64" height="64" viewBox="-50 -50 100 100" aria-hidden="true">${[0,1,2,3,4,5,6,7].map(i=>`<path d="${arc(18,44,i*45-90,i*45-45)}" transform="scale(1)" fill="${PAL[0].c[i]}" stroke="var(--bg)" stroke-width="2"/>`).join('')}<circle r="16" fill="var(--bg)"/><path d="M-6 -1v-4a6 6 0 0 1 12 0v4M-8 -1h16v11h-16z" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
function showLock(m){lkMode=m||lkMode;lk.hidden=false;document.body.classList.add('locked');renderLock()}
function renderLock(err){const u=J[lang],lb=`<div class="lkl">${ORDER.map(l=>`<button data-l="${l}" aria-pressed="${l===lang}">${CODE[l]}</button>`).join('')}</div>`;let b='';
 if(lkMode==='setup')b=`<h2>${esc(u.setupT)}</h2><p>${esc(u.setupP)}</p><form data-f="setup"><input type="password" name="a" autocomplete="new-password" placeholder="${esc(u.pw)}" required minlength="8" aria-label="${esc(u.pw)}"><input type="password" name="b" autocomplete="new-password" placeholder="${esc(u.pw2)}" required minlength="8" aria-label="${esc(u.pw2)}"><small>${esc(u.pwMin)}</small><button class="pri" type="submit">${esc(u.create)}</button></form>`;
 else if(lkMode==='code')b=`<h2>${esc(u.rcT)}</h2><p>${esc(u.rcP)}</p><code class="rc">${esc(shownCode)}</code><button data-a="cp">${esc(u.rcCopy)}</button><label class="ck"><input type="checkbox" id="rck"> ${esc(u.rcOk)}</label><button class="pri" data-a="go" disabled>${esc(u.ok)}</button>`;
 else if(lkMode==='unlock')b=`<h2>${esc(u.unlockT)}</h2><form data-f="unlock"><input type="password" name="a" autocomplete="current-password" placeholder="${esc(u.pw)}" required aria-label="${esc(u.pw)}"><button class="pri" type="submit">${esc(u.unlock)}</button></form>${vault&&vault.pk?`<button data-a="bio">${esc(u.faceid)}</button>`:''}<button class="lnk" data-a="forgot">${esc(u.forgot)}</button>`;
 else if(lkMode==='recover')b=`<h2>${esc(u.recT)}</h2><p>${esc(u.recP)}</p><form data-f="recover"><input name="c" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-…" required aria-label="${esc(u.rcIn)}"><input type="password" name="a" autocomplete="new-password" placeholder="${esc(u.newPw)}" required minlength="8" aria-label="${esc(u.newPw)}"><input type="password" name="b" autocomplete="new-password" placeholder="${esc(u.pw2)}" required minlength="8" aria-label="${esc(u.pw2)}"><button class="pri" type="submit">${esc(u.save)}</button></form><button class="lnk" data-a="back">${esc(u.back)}</button>`;
 lk.setAttribute('aria-label',u.app);
 lk.innerHTML=`<div class="lkin">${lb}${LOGO}<p class="app">${esc(u.app)}</p>${b}<p class="err" ${err?'':'hidden'} role="alert">${esc(err||'')}</p></div>`;
 const f=lk.querySelector('input');if(f&&lkMode!=='code')setTimeout(()=>f.focus(),60)}
lk.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.l){setLang(b.dataset.l);renderLock();return}
 const a=b.dataset.a;
 if(a==='forgot'){lkMode='recover';renderLock()}else if(a==='back'){lkMode='unlock';renderLock()}
 else if(a==='cp'){try{await navigator.clipboard.writeText(shownCode);b.textContent=jt('rcCopied')}catch(x){}}
 else if(a==='go'){shownCode=null;afterUnlock()}
 else if(a==='bio'){try{const raw=await bioRaw();await openWith(raw);afterUnlock()}catch(x){renderLock(jt('bioFail'))}}});
lk.addEventListener('change',e=>{if(e.target.id==='rck')lk.querySelector('[data-a=go]').disabled=!e.target.checked});
lk.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,fd=new FormData(f),u=J[lang],btn=f.querySelector('[type=submit]');
 if(Date.now()<waitTo){renderLock(u.wait(Math.ceil((waitTo-Date.now())/1000)));return}
 const busy=()=>{btn.disabled=true;btn.textContent=u.busy};
 if(f.dataset.f==='setup'){if(fd.get('a').length<8){renderLock(u.pwMin);return}if(fd.get('a')!==fd.get('b')){renderLock(u.pwDiff);return}busy();shownCode=await setupVault(fd.get('a'));lkMode='code';renderLock();return}
 if(f.dataset.f==='unlock'){busy();try{await openWith(await rawFromPw(fd.get('a')));fails=0;afterUnlock()}catch(x){fails++;waitTo=Date.now()+(fails>2?Math.min(60,2**(fails-2))*1000:0);renderLock(u.wrong)}return}
 if(f.dataset.f==='recover'){if(fd.get('a').length<8){renderLock(u.pwMin);return}if(fd.get('a')!==fd.get('b')){renderLock(u.pwDiff);return}busy();
  let raw;try{raw=await unseal(await kdf(normCode(fd.get('c')),ub64(vault.rc.salt),vault.rc.it),vault.rc)}catch(x){fails++;waitTo=Date.now()+(fails>2?Math.min(60,2**(fails-2))*1000:0);renderLock(u.rcBad);return}
  const salt=rnd(16);vault.salt=b64(salt);vault.it=PW_IT;vault.wPw=await seal(await kdf(fd.get('a'),salt,PW_IT),raw);await openWith(raw);await kvSet('vault',vault);fails=0;afterUnlock()}});
let spun=false;
function afterUnlock(){const lg=lk.querySelector('.lkin>svg');if(lg&&!reduce&&!lk.hidden&&!spun){spun=true;lg.classList.add('spin');lk.classList.add('out');setTimeout(afterUnlock,620);return}
 spun=false;lk.classList.remove('out');
 setTimeout(bakNag,1200);locked=false;lk.hidden=true;document.body.classList.remove('locked');lk.innerHTML='';setDay(dkey(new Date()));setView(view);persist();idle()}
async function lock(){if(locked)return;await saveNow().catch(()=>{});K=null;D=null;locked=true;sh.hidden=true;shMode=null;card.hidden=true;open=null;mkG.innerHTML='';calEl.innerHTML='';syncCmb();
 const t=document.getElementById('toast');t.hidden=true;lkMode='unlock';showLock()}
/* auto-lock + privacy cover (hides content in the app switcher) */
let hidAt=0,idleT=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();document.body.classList.add('cov');saveNow().catch(()=>{});if(autoLock===0)lock()}
 else{if(!locked&&Date.now()-hidAt>=autoLock*60000)lock();document.body.classList.remove('cov')}});
addEventListener('pagehide',()=>{document.body.classList.add('cov');saveNow().catch(()=>{})});
addEventListener('pageshow',()=>{if(!document.hidden)document.body.classList.remove('cov')});
function idle(){clearTimeout(idleT);idleT=setTimeout(()=>{if(!locked)lock()},Math.max(5,autoLock||5)*60000*2)}
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{if(!locked)idle()},{passive:true}));
(async()=>{try{vault=await kvGet('vault')}catch(e){vault=null}showLock(vault?'unlock':'setup')})();
const _setLang=setLang;
if(location.hostname==='localhost')window.__J={get D(){return D},jPress,jDrag,jDragEnd,segs,jToggle,dayObj,fkey,dkey,save,saveNow,renderCal,kvGet,day,lock,marks:k=>marks(k),get selDay(){return selDay},get locked(){return locked},set autoLock(v){autoLock=v},get shMode(){return shMode}};

/* ---------- backup reminder ---------- */
function bakNag(){if(!D)return;const n=Object.keys(D.days).length,now=Date.now(),M=864e5;
 if(n<7||now-(D.bak||0)<30*M||now-(D.bakSnz||0)<3*M)return;const e=document.getElementById('toast');
 e.innerHTML=`${esc(D.bak?jt('bakT'):jt('bakNever'))}<span class="tact"><button class="tundo" data-b="go">${esc(jt('bakNow'))}</button><button class="tundo ghost" data-b="later">${esc(jt('later'))}</button></span>`;
 e.hidden=false;clearTimeout(jtT);clearTimeout(toastT);jtT=setTimeout(()=>e.hidden=true,15000);
 e.onclick=ev=>{const b=ev.target.closest('[data-b]');if(!b)return;e.hidden=true;e.onclick=null;if(b.dataset.b==='go')openSheet('sec');else{D.bakSnz=Date.now();save()}}}

/* ---------- patterns ---------- */
let patR=90;
function rangeKeys(r){const all=Object.keys(D.days).filter(k=>marks(k).length).sort();if(r==='all')return all;const from=new Date();from.setHours(0,0,0,0);from.setDate(from.getDate()-r+1);const fk=dkey(from),tk=dkey(new Date());return all.filter(k=>k>=fk&&k<=tk)}
const fName=f=>{const s=segs[segOf.get(f)];return s.w[L[lang]]||s.w[0]};
const chip=f=>`<span class="chp"><i style="background:${baseCol(segOf.get(f))}"></i>${esc(fName(f))}</span>`;
const catN=i=>CATS[i][L[lang]]||CATS[i][0];
function renderPat(){const u=J[lang],keys=rangeKeys(patR);let body='';
 if(keys.length<5)body=`<p class="mut">${esc(u.fewData)}</p>`;
 else{
  const wd=[...Array(7)].map(()=>({n:0,agg:new Map()}));
  for(const k of keys){const w=(kdate(k).getDay()+6)%7;wd[w].n++;for(const[f,v]of marks(k))wd[w].agg.set(f,(wd[w].agg.get(f)||0)+(v.s??100))}
  body+=`<h3>${esc(u.wdays)}</h3><div class="pwd">`+wd.map((x,i)=>{const top=[...x.agg.entries()].sort((a,b)=>b[1]-a[1]).slice(0,3);
   return`<div class="pwr"><b>${esc(new Date(2024,0,1+i).toLocaleDateString(BCP[lang],{weekday:'short'}))}</b><span class="pch">${top.length?top.map(([f])=>chip(f)).join(''):'<span class="mut">–</span>'}</span><small>${esc(u.days(x.n))}</small></div>`}).join('')+'</div>';
  const pc=new Map();for(const k of keys){const fs=marks(k).map(([f])=>f).sort().slice(0,14);for(let a=0;a<fs.length;a++)for(let b=a+1;b<fs.length;b++){const p=fs[a]+'|'+fs[b];pc.set(p,(pc.get(p)||0)+1)}}
  const pairs=[...pc.entries()].filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,8);
  body+=`<h3>${esc(u.together)}</h3>`+(pairs.length?`<div class="ppr">${pairs.map(([p,n])=>{const[a,b]=p.split('|');return`<div>${chip(a)}<span class="pl">+</span>${chip(b)}<small>${esc(u.days(n))}</small></div>`}).join('')}</div>`:`<p class="mut">–</p>`);
  const months=[...new Set(keys.map(k=>k.slice(0,7)))].slice(-6);
  body+=`<h3>${esc(u.famMonth)}</h3><div class="pfm">`+months.map(mk=>{const c=Array(8).fill(0);for(const k of keys)if(k.startsWith(mk))for(const[f,v]of marks(k))c[segs[segOf.get(f)].ci]+=(v.s??100);const t=c.reduce((a,b)=>a+b,0)||1;
   return`<div class="pfr"><small>${esc(kdate(mk+'-01').toLocaleDateString(BCP[lang],{month:'short'}))}</small><span class="stk">${c.map((v,i)=>v?`<i style="flex:${v};background:${PAL[pal].c[i]}" title="${esc(catN(i))} ${Math.round(v/t*100)}%"></i>`:'').join('')}</span></div>`}).join('')+
   `</div><div class="lg">${CATS.map((c,i)=>`<span><i style="background:${PAL[pal].c[i]}"></i>${esc(catN(i))}</span>`).join('')}</div>`;
  const st=[...Array(8)].map(()=>({s:0,n:0}));for(const k of keys)for(const[f,v]of marks(k)){const ci=segs[segOf.get(f)].ci;st[ci].s+=(v.s??100);st[ci].n++}
  body+=`<h3>${esc(u.avgStr)}</h3><div class="fq">`+st.map((x,i)=>x.n?`<div class="fqr"><span class="fqw">${esc(catN(i))}</span><span class="fqb"><i style="width:${Math.min(100,x.s/x.n/3).toFixed(1)}%;background:${PAL[pal].c[i]}"></i></span><span class="fqn">${Math.round(x.s/x.n)}%</span></div>`:'').join('')+'</div>'}
 sh.setAttribute('aria-label',u.pat);
 sh.innerHTML=`<div class="shin">${top_(esc(u.pat))}<div class="seg rng">${[[30,u.r30],[90,u.r90],[365,u.r365],['all',u.rAll]].map(([r,l])=>`<button data-r="${r}" aria-pressed="${String(patR)===String(r)}">${esc(l)}</button>`).join('')}</div>${body}</div>`}
function patClick(b){if(b.dataset.r){patR=b.dataset.r==='all'?'all':+b.dataset.r;renderPat()}}

/* ---------- search: text, feeling (incl. its finer feelings) or feeling family ---------- */
let fq='',fCat=-1,fSeg=-1;
const nrm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function segHit(i){if(fSeg>=0){const t=segs[fSeg];return i===fSeg||segs[i].par.includes(t.w)}if(fCat>=0)return segs[i].ci===fCat;return true}
function renderFind(full){const u=J[lang],q=nrm(fq.trim()),filt=fCat>=0||fSeg>=0;
 const sugg=q.length>=2&&fSeg<0?segs.map((s,i)=>i).filter(i=>nrm(segs[i].w[L[lang]]||'').includes(q)).sort((a,b)=>segs[a].r-segs[b].r).slice(0,6):[];
 const res=[];for(const k of Object.keys(D.days).sort().reverse()){const d=D.days[k],ms=marks(k),hitF=ms.filter(([f])=>segHit(segOf.get(f)));
  if(filt&&!hitF.length)continue;let snip='';
  if(q){const texts=[d.n||'',...ms.map(([,v])=>v.c||'')],t=texts.find(x=>nrm(x).includes(q)),wHit=ms.some(([f])=>nrm(fName(f)).includes(q));if(!t&&!wHit)continue;
   if(t){const p=nrm(t).indexOf(q),a=Math.max(0,p-40);snip=(a?'…':'')+esc(t.slice(a,p))+'<mark>'+esc(t.slice(p,p+q.length))+'</mark>'+esc(t.slice(p+q.length,p+q.length+70))+(p+q.length+70<t.length?'…':'')}}
  else if(!filt)continue;
  res.push({k,fs:(filt?hitF:ms).slice(0,6),snip})}
 const list=(q||filt)?(res.length?`<p class="mut">${esc(u.days(res.length))}</p><div class="frs">${res.slice(0,200).map(r=>`<button class="fres" data-k="${r.k}"><b>${esc(fmtD(r.k,{weekday:'short',day:'numeric',month:'short',year:'numeric'}))}</b><span class="pch">${r.fs.map(([f])=>chip(f)).join('')}</span>${r.snip?`<small>${r.snip}</small>`:''}</button>`).join('')}</div>`:`<p class="mut">${esc(u.noRes)}</p>`):'';
 if(!full){sh.querySelector('#fsug').innerHTML=sugg.map(i=>`<button class="chp sg" data-s="${i}"><i style="background:${baseCol(i)}"></i>${esc(segs[i].w[L[lang]])}${segs[i].par.length?`<small>${esc(segs[i].par.map(p=>p[L[lang]]||p[0]).join(' › '))}</small>`:''}</button>`).join('');sh.querySelector('#flist').innerHTML=list;return}
 sh.setAttribute('aria-label',u.find);
 sh.innerHTML=`<div class="shin">${top_(esc(u.find))}<input id="fin" type="search" autocomplete="off" placeholder="${esc(u.findPh)}" aria-label="${esc(u.find)}" value="${esc(fq)}">
 ${fSeg>=0?`<div class="fsel">${esc(u.feelF)}: <span class="chp"><i style="background:${baseCol(fSeg)}"></i>${esc(segs[fSeg].w[L[lang]]||segs[fSeg].w[0])}</span><button class="ic" data-x="seg" aria-label="${esc(u.clear)}">${IC.x}</button></div>`:''}
 <div id="fsug" class="pch"></div><div class="fcat" role="group" aria-label="${esc(u.fam)}">${CATS.map((c,i)=>`<button data-cat="${i}" aria-pressed="${fCat===i}"><i style="background:${PAL[pal].c[i]}"></i>${esc(catN(i))}</button>`).join('')}</div><div id="flist"></div></div>`;
 renderFind(false)}
sh.addEventListener('input',e=>{if(e.target.id==='fin'){fq=e.target.value;renderFind(false)}});
function findClick(b){if(b.dataset.cat!==undefined){const c=+b.dataset.cat;fCat=fCat===c?-1:c;fSeg=-1;renderFind(true);return}
 if(b.dataset.s!==undefined){fSeg=+b.dataset.s;fCat=-1;fq='';renderFind(true);return}
 if(b.dataset.x==='seg'){fSeg=-1;renderFind(true);return}
 if(b.dataset.k){setDay(b.dataset.k);shMode='day';renderSheet()}}
