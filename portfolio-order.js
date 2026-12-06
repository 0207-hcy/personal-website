let orderObserver;
function setupPortfolioOrdering(){if(orderObserver){orderObserver.disconnect();orderObserver=null}if(location.hash!=='#portfolio')return;const grid=document.querySelector('.detail-grid');
 function cards(){return [...grid.children].filter(x=>x.tagName==='ARTICLE')}
 function key(card,i){return card.dataset.projectId?'extra:'+card.dataset.projectId:'base:'+i}
 function install(){const all=cards();all.forEach((c,i)=>{if(!c.dataset.sortKey)c.dataset.sortKey=key(c,i);if(c.querySelector('.order-controls'))return;const controls=document.createElement('div');controls.className='editor-control order-controls';controls.hidden=!editState.on;const earlier=document.createElement('button'),later=document.createElement('button');earlier.type=later.type='button';earlier.textContent='前移';later.textContent='后移';earlier.setAttribute('aria-label','将此作品前移');later.setAttribute('aria-label','将此作品后移');earlier.onclick=()=>move(c,-1);later.onclick=()=>move(c,1);controls.append(earlier,later);c.append(controls)});apply()}
 function sorted(){const all=cards(),saved=Array.isArray(editState.data['portfolio:order'])?editState.data['portfolio:order']:[];return all.sort((a,b)=>{const x=saved.indexOf(a.dataset.sortKey),y=saved.indexOf(b.dataset.sortKey);return (x<0?1e6:x)-(y<0?1e6:y)})}
 function apply(){sorted().forEach((c,i)=>c.style.order=String(i))}
 function move(card,delta){const all=sorted();const i=all.indexOf(card),j=i+delta;if(j<0||j>=all.length)return;[all[i],all[j]]=[all[j],all[i]];const old=editState.data['portfolio:order'];editState.data['portfolio:order']=all.map(c=>c.dataset.sortKey);if(saveDraft()){apply();card.querySelector(delta<0?'button:first-child':'button:last-child').focus()}else editState.data['portfolio:order']=old}
 install();orderObserver=new MutationObserver(install);orderObserver.observe(grid,{childList:true});}
window.addEventListener('hashchange',setupPortfolioOrdering);setupPortfolioOrdering();

let resumeOrderObserver;
function setupResumeOrdering(){
 if(resumeOrderObserver) resumeOrderObserver.disconnect();
 if(location.hash !== '#experience') return;
 const list=document.querySelector('.resume-cards'); if(!list) return;
 function cards(){return [...list.children].filter(c=>c.classList.contains('resume-card'))}
 function install(){
  const extras=editState.data['resume:extras']||[];
  cards().forEach((card,i)=>{
   if(!card.dataset.resumeOrderKey) card.dataset.resumeOrderKey=card.classList.contains('resume-extra')?'extra:'+(extras[i-4]?.id||''): 'base:'+i;
   if(card.querySelector('.resume-order-controls')) return;
   const controls=document.createElement('div'); controls.className='editor-control order-controls resume-order-controls'; controls.hidden=!editState.on;
   [-1,1].forEach(delta=>{const button=document.createElement('button');button.type='button';button.textContent=delta<0?'前移':'后移';button.setAttribute('aria-label',delta<0?'将此项目前移':'将此项目后移');button.onclick=()=>move(card,delta);controls.append(button)});
   card.append(controls);
  }); apply();
 }
 function sorted(){const saved=editState.data['resume:order']||[];return cards().sort((a,b)=>{const x=saved.indexOf(a.dataset.resumeOrderKey),y=saved.indexOf(b.dataset.resumeOrderKey);return (x<0?1e6:x)-(y<0?1e6:y)})}
 function apply(){sorted().forEach((card,i)=>card.style.order=String(i))}
 function move(card,delta){const visible=sorted().filter(c=>!c.classList.contains('resume-deleted'));const i=visible.indexOf(card),j=i+delta;if(j<0||j>=visible.length)return;[visible[i],visible[j]]=[visible[j],visible[i]];const old=editState.data['resume:order'];editState.data['resume:order']=visible.map(c=>c.dataset.resumeOrderKey).concat(sorted().filter(c=>c.classList.contains('resume-deleted')).map(c=>c.dataset.resumeOrderKey));if(saveDraft())apply();else editState.data['resume:order']=old}
 install();resumeOrderObserver=new MutationObserver(install);resumeOrderObserver.observe(list,{childList:true});
}
window.addEventListener('hashchange',setupResumeOrdering);setupResumeOrdering();
function updateCapabilityCopy(){
 if(location.hash!=='#capabilities'||editState.data['capabilities:four-areas-v1'])return;
 const fields=textFields().filter(el=>el.closest('.detail'));
 const backup={};
 document.querySelectorAll('.detail-grid article').forEach((card,i)=>{
  const item=pages.capabilities.items[i];if(!item)return;
  [[card.querySelector('h2'),item[0]],[card.querySelector('.detail-tag'),item[1]],[card.querySelector('p:not(.detail-tag)'),item[2]]].forEach(([el,value])=>{
   const key='text:#capabilities:'+fields.indexOf(el);if(editState.data[key]!==undefined)backup[key]=editState.data[key];editState.data[key]=value;el.textContent=value;
  });
 });
 editState.data['capabilities:previous-copy']=backup;editState.data['capabilities:four-areas-v1']=true;saveDraft();
}
window.addEventListener('hashchange',updateCapabilityCopy);updateCapabilityCopy();
