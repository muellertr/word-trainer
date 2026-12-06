(()=>{
'use strict';
const $=id=>document.getElementById(id),KEY='word-trainer-data-v1';
let data={words:[],rounds:0,attempts:0,correct:0,wrong:0},queue=[],index=0,rc=0,rw=0,waiting=false,completed=false;
const norm=s=>String(s).normalize('NFKC').trim().toLocaleLowerCase().replace(/\s+/g,' ').replace(/[.,!?;:]+$/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const newId=()=> 'w'+Date.now().toString(36)+Math.random().toString(36).slice(2);
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));$('saveState').textContent='Saved on this device'}catch(e){$('saveState').textContent='Export a backup to save progress'}}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function tab(name){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));['practice','words','stats'].forEach(x=>$(x).classList.toggle('active',x===name))}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
function render(){
 $('total').textContent=data.words.length;$('correct').textContent=data.correct;$('wrong').textContent=data.wrong;
 $('roundLabel').textContent='Round '+data.rounds;$('roundCorrect').textContent=rc;$('roundWrong').textContent=rw;
 $('rounds').textContent=data.rounds;$('attempts').textContent=data.attempts;$('accuracy').textContent=(data.attempts?Math.round(data.correct/data.attempts*100):0)+'%';
 $('mastered').textContent=data.words.filter(w=>w.right>=3&&w.wrong===0).length;
 $('wordCount').textContent=data.words.length+' entries';
 $('wordList').innerHTML=data.words.length?data.words.map(w=>`<div class="panel wordrow"><div class="details"><strong>${esc(w.word)}</strong><span class="small">${esc(w.answer)}</span><div class="pill"><span class="good">✓ ${w.right}</span> · <span class="bad">✕ ${w.wrong}</span></div></div><button data-delete="${esc(w.id)}" aria-label="Delete ${esc(w.word)}">Delete</button></div>`).join(''):'<p class="small">No words yet. Add your first word above.</p>';
 $('statsList').innerHTML=data.words.length?data.words.map(w=>{let n=w.right+w.wrong,p=n?Math.round(w.right/n*100):0;return `<div class="panel" style="margin-top:9px"><div class="row"><strong>${esc(w.word)}</strong><span class="small">${p}%</span></div><div class="bar"><div style="width:${p}%"></div></div><div class="row small"><span class="good">Correct: ${w.right}</span><span class="bad">Missed: ${w.wrong}</span></div><div class="small">${n} total attempts</div></div>`}).join(''):'<p class="small">Add words to see statistics.</p>';
}
function show(){
 if(index>=queue.length){finish();return}
 let w=data.words.find(x=>x.id===queue[index]);if(!w){index++;show();return}
 waiting=false;$('questionLabel').textContent='TYPE THE ANSWER';$('question').textContent=w.word;$('instruction').textContent='Write the complete answer from memory.';
 $('answer').value='';$('answer').disabled=false;$('submit').disabled=false;$('next').classList.add('hidden');$('feedback').textContent='';
 $('position').textContent=(index+1)+' / '+queue.length;$('progress').style.width=(index/queue.length*100)+'%';$('progressLabel').textContent=index+' of '+queue.length+' completed';$('answer').focus();
}
function finish(){completed=true;waiting=false;data.rounds++;save();render();$('questionLabel').textContent='ROUND COMPLETE';$('question').textContent='Great work!';$('instruction').textContent=`You completed all ${queue.length} words.`;$('answer').disabled=true;$('submit').disabled=true;$('next').classList.add('hidden');$('feedback').textContent=`${rc} correct · ${rw} missed · ${queue.length?Math.round(rc/queue.length*100):0}% accuracy`;$('progress').style.width='100%';$('progressLabel').textContent='Round completed';$('position').textContent=queue.length+' / '+queue.length;$('start').textContent='Start another randomized round'}
function start(){if(!data.words.length){tab('words');$('notice').textContent='Add some words before starting.';return}queue=shuffle(data.words.map(w=>w.id));index=0;rc=0;rw=0;completed=false;$('start').textContent='Restart with a new shuffle';render();show()}
$('start').addEventListener('click',start);
function check(){if(waiting||completed)return;let w=data.words.find(x=>x.id===queue[index]);if(!w)return;let ok=norm($('answer').value)===norm(w.answer);data.attempts++;if(ok){w.right++;data.correct++;rc++;$('feedback').textContent='✓ Correct!';$('feedback').className='feedback good'}else{w.wrong++;data.wrong++;rw++;$('feedback').textContent='✕ Not quite.\nCorrect answer: '+w.answer;$('feedback').className='feedback bad'}save();render();waiting=true;$('answer').disabled=true;$('submit').disabled=true;$('next').classList.remove('hidden');$('next').textContent=index===queue.length-1?'Finish round':'Next word →'}
$('submit').addEventListener('click',check);$('answer').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}});
$('next').addEventListener('click',()=>{if(waiting){index++;show()}});
$('add').addEventListener('click',()=>{let word=$('newWord').value.trim(),answer=$('newAnswer').value.trim();if(!word||!answer){$('notice').textContent='Please enter both a word and its answer.';return}if(data.words.some(w=>norm(w.word)===norm(word))){$('notice').textContent='That word already exists.\nDelete it first if you want to replace it.';return}data.words.push({id:newId(),word,answer,right:0,wrong:0});$('newWord').value='';$('newAnswer').value='';$('notice').textContent='Word added.';save();render()});
$('wordList').addEventListener('click',e=>{let b=e.target.closest('[data-delete]');if(!b)return;if(!confirm('Delete this word and its statistics?'))return;data.words=data.words.filter(w=>w.id!==b.dataset.delete);queue=queue.filter(id=>id!==b.dataset.delete);save();render()});
$('resetStats').addEventListener('click',()=>{if(!confirm('Reset all scores and round history? Your words will be kept.'))return;data.attempts=0;data.correct=0;data.wrong=0;data.rounds=0;data.words.forEach(w=>{w.right=0;w.wrong=0});rc=0;rw=0;save();render()});
$('newSet').addEventListener('click',()=>{if(!confirm('Start a completely new set? This permanently clears every word and all scores on this device. Export a backup first if you want to keep them.'))return;data={words:[],rounds:0,attempts:0,correct:0,wrong:0};queue=[];index=0;rc=0;rw=0;waiting=false;completed=false;save();render();$('questionLabel').textContent='YOUR WORD';$('question').textContent='Add some words to begin';$('instruction').textContent='The app will show a word. Type its answer from memory.';$('answer').value='';$('answer').disabled=true;$('submit').disabled=true;$('feedback').textContent='';$('position').textContent='0 / 0';$('progress').style.width='0%';$('progressLabel').textContent='Ready to practice';$('start').textContent='Start new randomized round';$('notice').textContent='Your new blank word set is ready.';tab('words')});
$('export').addEventListener('click',()=>{
 let suggested='word-trainer-backup-'+new Date().toISOString().slice(0,10);
 let name=prompt('Enter a name for this backup file:',suggested);
 if(name===null)return;
 name=name.trim().replace(/\.json$/i,'').replace(/[\\/:*?"<>|]/g,'-');
 if(!name)name=suggested;
 let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 $('notice').textContent='Backup exported as '+name+'.json';
});
$('import').addEventListener('click',()=>$('file').click());
$('file').addEventListener('change',async e=>{
 let f=e.target.files[0];if(!f)return;
 try{
  let d=JSON.parse(await f.text());
  if(!Array.isArray(d.words)||!Number.isFinite(d.rounds)||!Number.isFinite(d.attempts)||!Number.isFinite(d.correct)||!Number.isFinite(d.wrong))throw Error('Invalid backup');
  d.words.forEach(w=>{if(typeof w.word!=='string'||typeof w.answer!=='string'||!Number.isFinite(w.right)||!Number.isFinite(w.wrong))throw Error('Invalid word')});
  let existing=new Set(data.words.map(w=>norm(w.word))),added=[];
  d.words.forEach(w=>{let key=norm(w.word);if(!key||existing.has(key))return;existing.add(key);added.push({id:newId(),word:w.word,answer:w.answer,right:w.right,wrong:w.wrong})});
  if(!added.length){$('notice').textContent='No new words were found. Everything in this file is already in your list; your current scores were left unchanged.';return}
  if(!confirm(`Add ${added.length} new word${added.length===1?'':'s'} from “${f.name}”? Your existing words and scores will stay as they are.`))return;
  data.words.push(...added);
  let importedCorrect=added.reduce((n,w)=>n+w.right,0),importedWrong=added.reduce((n,w)=>n+w.wrong,0);
  data.correct+=importedCorrect;data.wrong+=importedWrong;data.attempts+=importedCorrect+importedWrong;data.rounds+=d.rounds;
  queue=[];save();render();$('notice').textContent=`Added ${added.length} new word${added.length===1?'':'s'}. Existing words and scores were preserved.`;
 }catch(err){$('notice').textContent='This backup file is not valid.'}
 finally{e.target.value=''}
});
try{let d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.words)&&Number.isFinite(d.rounds)&&Number.isFinite(d.attempts)&&Number.isFinite(d.correct)&&Number.isFinite(d.wrong))data=d}catch(e){}
render();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
