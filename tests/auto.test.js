import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptQuote, autoRefresh } from '../src/auto.js';
test('回到前景、恢復連線與定時更新，背景不刷新',()=>{
 const doc=new EventTarget(), win=new EventTarget();let n=0,tick;
 win.setInterval=(fn,ms)=>{assert.equal(ms,1800000);tick=fn};
 autoRefresh(doc,win,()=>n++);
 doc.hidden=true;tick();doc.dispatchEvent(new Event('visibilitychange'));assert.equal(n,0);
 doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));win.dispatchEvent(new Event('online'));tick();assert.equal(n,3);
});
test('拒絕日期倒退、空白配息與異常淨值',()=>{
 const old={currency:'USD',dataDate:'2026/12/24',dividendDate:'2026/12/01'};
 const next={...old,dataDate:'2026-12-28',navUsd:9,distributionUsd:0};
 assert.ok(acceptQuote(old,next));
 for(const changes of [{dataDate:'2026-12-23'},{navUsd:NaN},{distributionUsd:null},{currency:'TWD'}])assert.ok(!acceptQuote(old,{...next,...changes}));
});