/* Shared keyboard and screen-reader support. */
(()=>{
  const selector='a[href],button,input,select,textarea,[tabindex]';
  const visible=el=>!el.closest('[hidden],[inert]')&&!el.disabled&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
  const dialogs=()=>[...document.querySelectorAll('[role="dialog"][aria-modal="true"]')].filter(visible);
  const managed=new Set();
  function sync(){
    const dialog=dialogs().at(-1);
    const blocked=new Set();
    if(dialog){
      let node=dialog;
      while(node&&node!==document.body){
        for(const sibling of node.parentElement.children){
          if(sibling!==node&&!['SCRIPT','STYLE','LINK'].includes(sibling.tagName))blocked.add(sibling);
        }
        node=node.parentElement;
      }
    }
    for(const el of managed)if(!blocked.has(el)){el.inert=false;managed.delete(el);}
    for(const el of blocked)if(!el.inert){el.inert=true;managed.add(el);}
  }
  // Find open dialogs independently of the inert state we manage.
  function refresh(){
    for(const el of managed)el.inert=false;
    managed.clear();
    sync();
  }
  // Use native Tab navigation outside dialogs; keep section shortcuts explicit.
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');
    if(!link||link.classList.contains('cv-skip-link')||link.getAttribute('role')==='tab')return;
    const target=document.getElementById(link.hash.slice(1));
    if(target&&['SECTION','MAIN','HEADER'].includes(target.tagName)){
      target.tabIndex=-1;
      requestAnimationFrame(()=>target.focus({preventScroll:true}));
    }
  });
  let queued=false;
  const schedule=()=>{if(!queued){queued=true;queueMicrotask(()=>{queued=false;refresh()});}};
  new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
  document.addEventListener('keydown',e=>{
    if(e.key==='Tab'){
      const modal=dialogs().at(-1);
      if(!modal)return;
      const items=[...modal.querySelectorAll(selector)].filter(el=>visible(el)&&el.tabIndex>=0);
      if(!items.length){e.preventDefault();modal.tabIndex=-1;modal.focus();return;}
      if(!items.includes(document.activeElement)||(e.shiftKey&&document.activeElement===items[0])||(!e.shiftKey&&document.activeElement===items.at(-1))){
        e.preventDefault();e.stopImmediatePropagation();(e.shiftKey?items.at(-1):items[0]).focus();
      }
    }
    if(e.key==='Escape'){
      const menu=document.getElementById('menu'),nav=document.getElementById('nav');
      if(!dialogs().length&&nav?.classList.contains('open')){nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.focus();}
    }
  },true);
  document.querySelector('.cv-skip-link')?.addEventListener('click',()=>document.getElementById('main')?.focus());
  refresh();
})();
