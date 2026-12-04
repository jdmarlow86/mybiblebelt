/* Beginner's Journey: expandable steps and browser-only progress. */
(function(){
 const key='myBibleBelt.beginnerJourney.v1';
 const boxes=Array.from(document.querySelectorAll('[data-journey-step]'));
 const text=document.getElementById('journeyProgressText');
 const bar=document.getElementById('journeyProgressBar');
 const fill=document.getElementById('journeyProgressFill');
 function read(){try{const value=JSON.parse(localStorage.getItem(key)||'{}');return value&&typeof value==='object'?value:{}}catch(e){return{}}}
 function save(value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){if(text)text.textContent='Progress could not be saved in this browser'}}
 function render(){
  const count=boxes.filter(box=>box.checked).length,total=boxes.length;
  if(text)text.textContent=count+' of '+total+' steps explored';
  if(bar)bar.setAttribute('aria-valuenow',String(count));
  if(fill)fill.style.width=(total?count/total*100:0)+'%';
  boxes.forEach(box=>{const card=box.closest('.journey-card');if(card)card.classList.toggle('is-complete',box.checked)});
 }
 const saved=read();
 boxes.forEach(box=>{
  box.checked=saved[box.dataset.journeyStep]===true;
  box.addEventListener('change',()=>{const state=read();state[box.dataset.journeyStep]=box.checked;save(state);render()});
 });
 document.querySelectorAll('.journey-toggle').forEach(button=>{
  button.addEventListener('click',()=>{
   const card=button.closest('.journey-card');if(!card)return;
   const open=card.classList.toggle('is-open');
   button.setAttribute('aria-expanded',String(open));
   const symbol=button.querySelector('span');if(symbol)symbol.textContent=open?'−':'＋';
   button.firstChild.textContent=open?'Close this step ':'Explore this step ';
  });
 });
 render();
})();