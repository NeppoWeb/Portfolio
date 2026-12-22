// Give each internship its own expandable list of responsibilities.
(()=>{
  for(const card of document.querySelectorAll('.xp')){
    const toggle=card.querySelector('.expand'),panel=document.getElementById(toggle.getAttribute('aria-controls'));
    // Show or hide the full details and update the button label.
    function expand(open){
      panel.hidden=!open;
      card.classList.toggle('open',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent=open?'Hide Responsibilities ↑':'View Responsibilities ↓';
    }
    // Toggle the details with the main button.
    toggle.onclick=()=>expand(panel.hidden);
    // Return focus to the top button after closing a long description.
    card.querySelector('.less').onclick=()=>{
      expand(false);
      toggle.focus({preventScroll:true});
      card.scrollIntoView({block:'start',behavior:'instant'});
    };
  }
})();
