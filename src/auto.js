export function autoRefresh(doc,win,refresh){
  const check=()=>{if(!doc.hidden) refresh()};
  doc.addEventListener('visibilitychange',check);
  win.addEventListener('online',()=>refresh());
  win.setInterval(check,30*60*1000);
}
export const iso = value => String(value).replaceAll('/','-');
export function acceptQuote(old,next){
  return next.currency===old.currency && Number.isFinite(next.navUsd) && next.navUsd>0 &&
    Number.isFinite(next.distributionUsd) && next.distributionUsd>=0 &&
    ['dataDate','dividendDate'].every(key=>{
      const date=iso(next[key]);
      return /^\d{4}-\d\d-\d\d$/.test(date) && Number.isFinite(Date.parse(date)) && date>=iso(old[key]);
    });
}
