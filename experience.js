(()=>{
  for(const card of document.querySelectorAll('.xp')){
    const toggle=card.querySelector('.expand'),panel=document.getElementById(toggle.getAttribute('aria-controls'));
    function expand(open){
      panel.hidden=!open;
      card.classList.toggle('open',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent=open?'Hide responsibilities ↑':'View full responsibilities ↓';
    }
    toggle.onclick=()=>expand(panel.hidden);
    card.querySelector('.less').onclick=()=>{
      expand(false);
      toggle.focus({preventScroll:true});
      card.scrollIntoView({block:'start',behavior:'instant'});
    };
  }
})();
