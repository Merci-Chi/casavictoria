/* One-day Casa-Victoria opening announcement: Saturday, December 19, 2026 (Las Vegas). */
(()=>{
  'use strict';
  const targetDate='2026-12-19';
  const zone='America/Los_Angeles';
  const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  // Compare individual parts, avoiding browser-dependent localized date formatting.
  function isToday(){
    const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
    return `${p.year}-${p.month}-${p.day}`===targetDate;
  }
  if(!isToday())return;
  const style=document.createElement('style');
  style.textContent=`
    .cv-special-hours{position:relative;z-index:3;background:#23382f;color:#fff9ed;text-align:center;padding:13px 42px;box-shadow:0 4px 16px rgba(0,0,0,.12);font-family:'DM Sans',sans-serif}
    .cv-special-hours-inner{max-width:1120px;margin:auto;display:flex;align-items:center;justify-content:center;gap:11px;flex-wrap:wrap;line-height:1.55}
    .cv-special-hours-label{font-size:11px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:#ead5a9}
    .cv-special-hours strong{font-size:15px;font-weight:700}
    .cv-special-hours-note{font-size:12px;opacity:.88}
    .cv-special-hours-close{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:transparent;color:inherit;border:1px solid rgba(255,255,255,.45);border-radius:50%;width:28px;height:28px;cursor:pointer;font-size:18px;line-height:1}
    .cv-special-hours-close:focus-visible{outline:2px solid #fff;outline-offset:3px}
    @media(max-width:600px){.cv-special-hours{padding:11px 42px 11px 14px}.cv-special-hours-inner{gap:3px 8px}.cv-special-hours-label{width:100%}.cv-special-hours strong{font-size:13px}.cv-special-hours-note{font-size:11px}}
  `;
  document.head.append(style);
  const banner=document.createElement('aside');
  banner.className='cv-special-hours';
  banner.setAttribute('aria-label','Special opening hours for today');
  banner.innerHTML=`<div class="cv-special-hours-inner"><span class="cv-special-hours-label">Special Hours · Today Only</span><strong>We’re open Saturday, December 19, from 11:00 AM to 4:00 PM!</strong><span class="cv-special-hours-note">One-day opening · Regular business hours remain unchanged.</span></div><button class="cv-special-hours-close" type="button" aria-label="Dismiss special hours notice">×</button>`;
  const anchor=document.querySelector('header.header');
  if(anchor)anchor.insertAdjacentElement('afterend',banner);
  else document.body.prepend(banner);
  banner.querySelector('button').addEventListener('click',()=>banner.remove());
  // Remove automatically after the date changes in Las Vegas, including on long-lived tabs.
  const interval=setInterval(()=>{if(!isToday()){banner.remove();clearInterval(interval)}},30000);
  window.addEventListener('pageshow',()=>{if(!isToday()){banner.remove();clearInterval(interval)}});
})();