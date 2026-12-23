/* Show each confirmed holiday closure through that local calendar day. */
(()=>{
  'use strict';
  const fmt=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'});
  function refresh(){
    const p=Object.fromEntries(fmt.formatToParts(new Date()).map(x=>[x.type,x.value]));
    const today=p.year+'-'+p.month+'-'+p.day;
    document.querySelectorAll('[data-cv-closure-notice]').forEach(notice=>{
      const rows=[...notice.querySelectorAll('[data-cv-closure-date]')];
      rows.forEach(row=>{row.hidden=today>row.dataset.cvClosureDate});
      notice.hidden=rows.every(row=>row.hidden);
    });
  }
  refresh();
  window.addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',refresh);
  setInterval(refresh,30000);
})();
