/* What runs in the visitor's browser on a free file page. Everything from the file is put
   on the page as plain text, never as HTML. */
export const JS = String.raw`{
const $=i=>document.getElementById(i),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
document.querySelectorAll('.tg').forEach(b=>b.onclick=()=>{const l=root.dataset.theme!=='light';if(l)root.dataset.theme='light';else delete root.dataset.theme;try{localStorage.setItem('unmuted-theme',l?'light':'dark')}catch{}});
document.querySelectorAll('[data-wave]').forEach((w,k)=>{const n=+w.dataset.wave;let d='';for(let i=0;i<n;i++){const t=i/(n-1),o=(t-.5)*70,ph=t*Math.PI*2.4,fr=.0085+.0018*Math.sin(t*5);let q='';for(let x=0;x<=1600;x+=12){const v=Math.exp(-(((x-832)/430)**2)),A=(40+150*v)*(.55+.45*Math.sin(t*Math.PI));q+=(x?'L':'M')+x+','+(220+o*(1-v*.6)+A*Math.sin(x*fr+ph)*v).toFixed(1)}d+='<path d="'+q+'" stroke-opacity="'+(.12+.5*Math.sin(t*Math.PI)).toFixed(2)+'"/>'}
w.innerHTML='<svg viewBox="0 -10 1600 400" preserveAspectRatio="xMidYMin slice" fill="none" stroke="url(#g'+k+')" stroke-width=".7"><defs><linearGradient id="g'+k+'" gradientUnits="userSpaceOnUse" x1="0" x2="1600"><stop offset="0" style="stop-color:var(--w1);stop-opacity:0"/><stop offset=".35" style="stop-color:var(--w2)"/><stop offset=".55" style="stop-color:var(--w3)"/><stop offset=".75" style="stop-color:var(--w2)"/><stop offset="1" style="stop-color:var(--w1);stop-opacity:0"/></linearGradient></defs>'+d+'</svg>'});
let F=null;const V={};
const act=(id)=>{const a=el('div','act'),b=el('button','btn gh','Copy');b.type='button';b.dataset.c=id;a.append(b);return a};
function fill(){F.steps.forEach((s,i)=>{const t=$('p'+i);t.textContent='';s.text.split(/(\[\[\w+\]\]|\[[^\]\n]{2,60}\])/).forEach(x=>{const k=x.match(/^\[\[(\w+)\]\]$/),f=k&&F.fields.find(y=>y.key===k[1]);if(k||/^\[[^\]\n]{2,60}\]$/.test(x))t.append(el('mark','',k?(V[k[1]]||'['+(f?f.placeholder:k[1])+']'):x));else t.append(x)})})}
function show(name){
 $('who').textContent=name.split(/\s+/)[0]+'.';
 if(F.fields.length){const p=el('p','mad d');F.fields.forEach(f=>{p.append(f.lead+' ');const i=el('input');i.setAttribute('aria-label',f.lead);i.placeholder=f.placeholder;i.autocomplete='off';i.oninput=()=>{V[f.key]=i.value.trim();fill()};p.append(i,' ')});$('ask').append(p,el('p','m','Fill that in and the text below changes to match. It stays on this page.'))}
 F.steps.forEach((s,i)=>{if(s.new_chat)$('steps').append(el('p','new s','Now open a new chat'));
  const r=el('div','step'),l=el('div');l.append(el('span','n s',F.steps.length>1?i+1:''),el('h3','',s.title),el('p','m',s.how));
  const c=el('div',s.new_chat?'pc key':'pc'),inn=s.new_chat?el('div'):c,t=el('div','txt');t.id='p'+i;inn.append(t,act('p'+i));if(inn!==c)c.append(inn);r.append(l,c);$('steps').append(r)});
 fill();
 if(F.after){const p=el('p','m',F.after);p.style.cssText='padding-bottom:clamp(40px,5vw,70px);max-width:40rem';$('steps').append(p)}
 if(F.skill){const s=el('section','skill'),l=el('div'),h=el('h2','','For '),m=el('p','m','Save this file as ');h.append(el('em','','Claude Code.'));m.append(el('b','',F.skill.path),' in your project folder.'+(F.skill.path==='CLAUDE.md'?' It does the same as pasting the step above.':F.skill.say?' Then say "'+F.skill.say.replace(/^"|"$/g,'')+'".':''));l.append(h,m);
  const c=el('div','pc'),t=el('div','txt',F.skill.text),a=act('skill'),d=el('button','btn','Download the file');t.id='skill';d.type='button';d.onclick=()=>{const x=el('a');x.href=URL.createObjectURL(new Blob([F.skill.text],{type:'text/markdown'}));x.download=F.skill.path.split('/').pop();x.click();setTimeout(()=>URL.revokeObjectURL(x.href),1000)};a.prepend(d);c.append(t,a);s.append(l,c);$('more').append(s)}
 if(F.misses){const p=el('p','m miss');p.append(el('b','','What it misses: '),F.misses);$('more').append(p)}
 const open=()=>{$('gate').hidden=true;$('file').hidden=$('foot').hidden=false;scrollTo({top:0,behavior:'instant'});$('hi').focus({preventScroll:true})};
 document.startViewTransition&&!calm?document.startViewTransition(open):open();
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-c]');if(!b)return;const t=$(b.dataset.c);let ok=true;
 try{await navigator.clipboard.writeText(t.textContent)}catch{const r=document.createRange();r.selectNodeContents(t);const s=getSelection();s.removeAllRanges();s.addRange(r);ok=document.execCommand('copy')}
 b.textContent=ok?'Copied':'Select it';b.classList.toggle('on',ok);setTimeout(()=>{b.textContent='Copy';b.classList.remove('on')},1800)});
$('f').onsubmit=async e=>{e.preventDefault();const n=$('name').value.trim(),m=$('email').value.trim(),noN=!n,noE=!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(m),err=$('err'),go=$('go');
 const say=t=>{err.textContent=t;err.hidden=!t};
 $('name').setAttribute('aria-invalid',noN);$('email').setAttribute('aria-invalid',noE);
 if(noN||noE){say(noN&&noE?'Add your name and a working email.':noN?'Add your name.':"That email doesn't look right.");$(noN?'name':'email').focus();return}
 if(go.disabled)return;say('');go.disabled=true;
 try{const r=await fetch('/api/free',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:document.body.dataset.slug,name:n,email:m,website:$('website').value})}),j=await r.json();
  if(!j.ok){say(j.error||"That didn't work. Please try again.");go.disabled=false;return}F=j.file;show(n)}
 catch{say("That didn't work. Check your connection and try again.");go.disabled=false}};
}`;
