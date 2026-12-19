/* 試煉題目產生器（國小二上 單元 1～5 一步驟應用題、單元 6 加減兩步驟、單元 7 乘法（一））。瀏覽器：window.QG；Node：module.exports */
(function(root){
'use strict';
var R=Math.random;
function setRand(f){R=f||Math.random}
function ri(a,b){return a+Math.floor(R()*(b-a+1))}
function pick(a){return a[Math.floor(R()*a.length)]}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var MI='−',BOX='□';
var UNITS={1:{n:'200以內的數',r:'海拉魯平原',e:'🌾'},2:{n:'二位數的加減',r:'卡卡利科村',e:'🏮'},3:{n:'公分',r:'鼓隆城',e:'🌋'},4:{n:'加減應用',r:'哈特諾村',e:'🏡'},5:{n:'容量',r:'卓拉領地',e:'💧'},
  6:{n:'加減兩步驟',r:'利特村',e:'🪶'},7:{n:'乘法（一）',r:'格魯德小鎮',e:'🏜️'},8:{n:'更多冒險',r:'海布拉地區',e:'❄️',soon:1},9:{n:'更多冒險',r:'費羅尼地區',e:'🌴',soon:1},10:{n:'更多冒險',r:'拉聶爾地區',e:'⛰️',soon:1}};
var READY=[1,2,3,4,5,6,7];
var NAMES=['林克','薩爾達','林克','薩爾達','Brie','小美','小安','小樂','小宇','小晴','小雨','小風','小花','小葵'];
function names2(){var a=pick(NAMES),b;do{b=pick(NAMES)}while(b===a);return [a,b]}
var ITEMS=[{it:'餅乾',un:'片',v:'吃掉'},{it:'貼紙',un:'張',v:'送給同學',nl:1},{it:'彈珠',un:'顆',v:'送給弟弟',nl:1},{it:'貝殼',un:'個',v:'送給朋友',nl:1},
  {it:'色紙',un:'張',v:'用掉'},{it:'積木',un:'塊',v:'用掉'},{it:'花',un:'朵',v:'送給老師',nl:1},{it:'寶石',un:'顆',v:'放回寶箱',nl:1},{it:'蘋果',un:'顆',v:'分給鄰居',nl:1},{it:'箭',un:'枝',v:'射出'},{it:'蘑菇',un:'朵',v:'煮成料理用掉'},{it:'木柴',un:'根',v:'燒掉'}];
var MONS=['波克布林','莫力布林','啾啾','小波克布林'];
var GIVERS=['媽媽','爸爸','奶奶','老師','阿姨','哥哥'];
var THINGS=['筆記本','色鉛筆','冰淇淋','故事書','三明治','水壺','玩具車','髮夾','小盆栽'];
var THCW={'筆記本':'本','色鉛筆':'盒','冰淇淋':'個','故事書':'本','三明治':'個','水壺':'個','玩具車':'台','髮夾':'個','小盆栽':'盆'};
function cwOf(t){return THCW[t]||'個'}
function cwBuy(s){ /* 「買了一個 5 元的故事書」→「買了一本 5 元的故事書」 */
  return typeof s==='string'?s.replace(/買了一個( \d+ 元的)?([^，。]+?)(?=以後|[，。]|$)/g,function(m,pr,th){return '買了一'+cwOf(th)+(pr||'')+th}):s}
var PLACES=[['島上的果樹','顆','蘋果','結了','又結了'],['排球社','顆','排球','有','又買了'],['方塊屋','塊','方塊','用了','又用了'],['卡卡利科村的倉庫','根','木柴','有','又搬來了'],['林克的箭袋裡','枝','箭','有','又撿到了']];
/* ---------- 共用：算式 ---------- */
/* eq = {x,op,y,z}，其中一個是 null（□）；x op y = z */
function opCh(op){return op==='+'?'+':(op==='×'||op==='*')?'×':MI}
function val(x,op,y){return op==='+'?x+y:(op==='×'||op==='*')?x*y:x-y}
function eqTrue(e,ans){var x=e.x===null?ans:e.x,y=e.y===null?ans:e.y,z=e.z===null?ans:e.z;if(x<0||y<0||z<0)return false;return val(x,e.op,y)===z}
function eqStr(e){function f(v){return v===null?BOX:String(v)}return f(e.x)+' '+opCh(e.op)+' '+f(e.y)+' = '+f(e.z)}
/* 這個算式實際要怎麼算 □：回傳 {a,op,b}（a op b = □） */
function eqEff(e){
  if(e.op==='×'||e.op==='*'){if(e.z===null)return {a:e.x,op:'×',b:e.y};return {a:e.x,op:'×',b:e.y}}
  if(e.z===null)return {a:e.x,op:e.op,b:e.y};
  if(e.op==='+')return {a:e.z,op:'-',b:e.x===null?e.y:e.x};   /* □+y=z、x+□=z → z−… */
  if(e.x===null)return {a:e.z,op:'+',b:e.y};                    /* □−y=z → z+y */
  return {a:e.x,op:'-',b:e.z}}                                  /* x−□=z → x−z */
function E(x,op,y,z){return {x:x,op:op,y:y,z:z}}
/* 給兩個已知數 g1 g2 和答案 ans，列出所有可能的算式寫法（不出現負數），並標出對錯 */
function allForms(g1,g2,ans){var L=[],P=[[g1,g2],[g2,g1]];
  P.forEach(function(p){var a=p[0],b=p[1];
    L.push(E(a,'+',b,null));if(a>=b)L.push(E(a,'-',b,null));
    L.push(E(null,'+',a,b));L.push(E(a,'+',null,b));L.push(E(null,'-',a,b));if(a>=b)L.push(E(a,'-',null,b))});
  var seen={};return L.filter(function(e){var k=eqStr(e);if(seen[k])return false;seen[k]=1;return true}).map(function(e){e.ok=eqTrue(e,ans);e.s=eqStr(e);return e})}
/* 選項：canon 是課本寫法；alt=true 時再放一個也正確的寫法（加減關係） */
function eqOpts(canon,g1,g2,ans,alt){var all=allForms(g1,g2,ans),cs=eqStr(canon),c=all.filter(function(e){return e.s===cs})[0];
  if(!c){c=canon;c.ok=eqTrue(c,ans);c.s=cs;c.canon=true}
  c.canon=true;
  var wrong=all.filter(function(e){if(e.ok)return false;var f=eqEff(e),s=val(f.a,f.op,f.b);return s>=0&&s!==ans}),tempt=wrong.filter(function(e){return e.z===null}),other=wrong.filter(function(e){return e.z!==null});
  var out=[c];
  if(tempt.length)out.push(pick(tempt));
  var good=all.filter(function(e){return e.ok&&e.s!==cs});
  if(alt&&good.length){var g=pick(good);g.alt=true;out.push(g)}
  else if(other.length&&out.length<3)out.push(pick(other));
  if(out.length<2&&other.length)out.push(pick(other));
  return shuf(out).map(function(e){return {x:e.x,op:e.op,y:e.y,z:e.z,s:e.s,ok:!!e.ok,canon:!!e.canon,alt:!!e.alt}})}
/* 計算的小提示（進位、退位） */
function calcTip(a,op,b){if(op==='×'||op==='*'){var p=a*b;if(b>=2&&b<=6)return a+' 加 '+b+' 次：'+Array(b).fill(a).join(' + ')+' = '+p+'。';return a+' 的 '+b+' 倍是 '+p+'，也可以想成 '+b+' 個 '+a+'。'}
  var oa=a%10,ob=b%10,ta=Math.floor(a/10)%10,tb=Math.floor(b/10)%10;
  if(op==='+'){if(oa+ob>=10)return '個位 '+oa+' + '+ob+' = '+(oa+ob)+'，滿十要進 1 到十位喔！';
    if(ta+tb>=10)return '十位 '+ta+' + '+tb+' = '+(ta+tb)+'，滿十要進 1 到百位喔！';return '先算個位 '+oa+' + '+ob+'，再算十位。'}
  if(oa<ob)return '個位 '+oa+' 不夠減 '+ob+'，要向十位借 1 當 10：'+(oa+10)+' '+MI+' '+ob+' = '+(oa+10-ob)+'。';
  if(a>=100&&ta<tb)return '十位 '+ta+' 不夠減 '+tb+'，要向百位借 1。';
  return '先算個位 '+oa+' '+MI+' '+ob+'，再算十位。'}
function effTxt(f){return f.a+' '+opCh(f.op)+' '+f.b}
/* ---------- 部分—全體（T = a + b）與比較（B = S + d） ---------- */
function fill(t,v){return t.replace(/\{(\w+)\}/g,function(m,k){return v[k]!==undefined?String(v[k]):m})}
function core(o){ /* o:{u,id,kind,unk,v,ctx,qs,q,lab,unit,bar,pic,check,rev} */
  var v=o.v,ans,g1,g2,canon,unk=o.unk;
  if(o.kind==='pw'){var T=v.T,a=v.a,b=v.b;
    if(unk==='T'){ans=T;g1=a;g2=b;canon=E(a,'+',b,null)}
    else if(unk==='a'){ans=a;g1=T;g2=b;canon=E(T,'-',b,null)}
    else {ans=b;g1=T;g2=a;canon=E(T,'-',a,null)}}
  else{var B=v.B,S=v.S,d=v.d;
    if(unk==='d'){ans=d;g1=B;g2=S;canon=E(B,'-',S,null)}
    else if(unk==='B'){ans=B;g1=S;g2=d;canon=E(S,'+',d,null)}
    else {ans=S;g1=B;g2=d;canon=E(B,'-',d,null)}}
  var roles=o.kind==='pw'?['T','a','b']:['B','S','d'];
  var askO=shuf(roles.map(function(r){return {t:fill(o.q[r],v),ok:r===unk}}));
  var P={u:o.u,id:o.id,kind:o.kind,unk:unk,v:v,ctx:fill(o.ctx,v),qs:fill(o.qs,v),unit:o.unit,ans:ans,nums:[g1,g2],
    steps:['ask','eq','calc'],ask:{opts:askO},eq:{opts:eqOpts(canon,g1,g2,ans,!!o.alt)},canon:eqStr(canon),rev:!!o.rev,
    lab:o.lab?(function(){var r={},k;for(k in o.lab)r[k]=fill(o.lab[k],v);return r})():null,bar:o.bar===false?null:o.kind,pic:o.pic||null};
  var f=eqEff(canon);P.eff=f;
  if(o.check){var c=f.op==='-'?{x:ans,op:'+',y:f.b,res:f.a}:{x:ans,op:'-',y:f.b,res:f.a};
    c.s=eqStr(E(c.x,c.op,c.y,null));c.cmp=f.a;P.check=c;P.steps.push('check')}
  P.steps.push('ans');P.ansQ=P.qs;
  P.why={ask:'題目最後一句問「'+P.qs+'」，要找的就是它喔！',eq:eqWhy(P,o),calc:calcTip(f.a,f.op,f.b)};
  P.key=o.id+'|'+unk+'|'+g1+'|'+g2;
  return P}
function eqWhy(P,o){var L=P.lab||{},v=P.v,u=P.unk;
  if(P.kind==='pw'){if(u==='T')return '要把兩個部分合起來，用加法：'+v.a+' 和 '+v.b+' 合起來。';
    return '全部是 '+v.T+'，知道其中一部分是 '+(u==='a'?v.b:v.a)+'，要找另一部分：全部 '+MI+' 部分。也可以想成「部分 + □ = 全部」。'}
  if(u==='d')return '要知道「多幾」，就用多的 '+MI+' 少的：'+v.B+' '+MI+' '+v.S+'。';
  if(u==='B')return '要找比較多的那一個，就是把 '+v.S+' 再加上多出來的 '+v.d+'。';
  return '要找比較少的那一個，就是從 '+v.B+' 拿掉多出來的 '+v.d+'。'+(o.rev?'小心！題目裡有「多」字，但是要找的那個比較少喔。':'')}
/* 數字範圍 */
function addPair(lo,hi,max,carry){for(var k=0;k<200;k++){var a=ri(lo,hi),b=ri(lo,hi);if(a+b>max)continue;var c=(a%10)+(b%10)>=10;if(carry===undefined||c===carry)return [a,b]}return [12,13]}
function subPair(lo,hi,borrow,minB){minB=minB||3;for(var k=0;k<200;k++){var T=ri(lo,hi),a=ri(Math.max(1,Math.floor(lo/3)),T-minB);if(a<1||T-a<minB)continue;var bw=(T%10)<(a%10);if(borrow===undefined||bw===borrow)return [T,a]}return [45,18]}
/* ---------- 單元 2、4：生活情境 ---------- */
function ctxPW(kind){var it=pick(ITEMS),nm=names2(),g=pick(GIVERS);
  var v={n:nm[0],n2:nm[1],it:it.it,un:it.un,vb:it.v,vl:it.v+(it.nl?'':'了'),g:g,thing:pick(THINGS)};
  if(kind==='join')return {v:v,unit:it.un,
    ctx:{T:'{n}有 {a} {un}{it}，{n2}有 {b} {un}{it}。',a:'{n}和{n2}一共有 {T} {un}{it}，其中{n2}有 {b} {un}。',b:'{n}和{n2}一共有 {T} {un}{it}，其中{n}有 {a} {un}。'},
    qs:{T:'兩個人合起來有幾{un}？',a:'{n}有幾{un}？',b:'{n2}有幾{un}？'},q:{T:'兩個人合起來有幾{un}',a:'{n}有幾{un}',b:'{n2}有幾{un}'},lab:{T:'合起來',a:'{n}',b:'{n2}'}};
  if(kind==='add')return {v:v,unit:it.un,
    ctx:{T:'{n}原本有 {a} {un}{it}，{g}又給{n} {b} {un}。',b:'{n}原本有 {a} {un}{it}，{g}又給{n}一些，現在有 {T} {un}。',a:'{n}原本有一些{it}，{g}又給{n} {b} {un}，現在有 {T} {un}。'},
    qs:{T:'{n}現在有幾{un}？',b:'{g}給了幾{un}？',a:'{n}原本有幾{un}？'},q:{T:'現在有幾{un}',b:'{g}給了幾{un}',a:'原本有幾{un}'},lab:{T:'現在',a:'原本',b:'又給的'}};
  /* take */
  return {v:v,unit:it.un,
    ctx:{b:'{n}有 {T} {un}{it}，{vl} {a} {un}。',a:'{n}有 {T} {un}{it}，{vb}了一些，還剩下 {b} {un}。',T:'{n}有一些{it}，{vl} {a} {un}，還剩下 {b} {un}。'},
    qs:{b:'還剩下幾{un}？',a:'{vl}幾{un}？',T:'{n}原本有幾{un}？'},q:{b:'還剩下幾{un}',a:'{vl}幾{un}',T:'原本有幾{un}'},lab:{T:'原本',a:'{vb}',b:'剩下'}}}
function ctxMon(){var m=pick(MONS),pl=pick(['海拉魯平原上','營地裡','山洞裡','橋邊']);var v={m:m,pl:pl,un:'隻'};
  return {v:v,unit:'隻',ctx:{b:'{pl}有 {T} 隻{m}，林克打倒了 {a} 隻。',a:'{pl}有 {T} 隻{m}，林克打倒了一些，還剩下 {b} 隻。',T:'{pl}有一些{m}，林克打倒了 {a} 隻，還剩下 {b} 隻。'},
    qs:{b:'還剩下幾隻{m}？',a:'林克打倒了幾隻？',T:'原本有幾隻{m}？'},q:{b:'還剩下幾隻',a:'林克打倒了幾隻',T:'原本有幾隻'},lab:{T:'原本',a:'打倒',b:'剩下'}}}
function ctxBuy(){var nm=names2(),th=pick(THINGS);var v={n:nm[0],thing:th,un:'元'};
  return {v:v,unit:'元',ctx:{b:'{n}有 {T} 元，買了一個 {a} 元的{thing}。',a:'{n}有 {T} 元，買了一個{thing}以後，還剩下 {b} 元。',T:'{n}買了一個 {a} 元的{thing}，還剩下 {b} 元。'},
    qs:{b:'{n}還剩下幾元？',a:'{thing}是幾元？',T:'{n}原本有幾元？'},q:{b:'還剩下幾元',a:'{thing}是幾元',T:'原本有幾元'},lab:{T:'原本的錢',a:'{thing}',b:'剩下'}}}
function ctxPlace(){var p=pick(PLACES);var v={pl:p[0],un:p[1],it:p[2],v1:p[3],v2:p[4]};
  return {v:v,unit:p[1],ctx:{T:'{pl}{v1} {a} {un}{it}，{v2} {b} {un}。'},qs:{T:'一共有幾{un}？'},q:{T:'一共有幾{un}',a:'第一次有幾{un}',b:'後來有幾{un}'},lab:{T:'一共',a:'先',b:'後來'}}}
function ctxCmp(){var nm=names2(),it=pick(ITEMS);var v={n:nm[0],n2:nm[1],it:it.it,un:it.un};
  return {v:v,unit:it.un,ctx:{d:'{n}有 {B} {un}{it}，{n2}有 {S} {un}{it}。',B:'{n2}有 {S} {un}{it}，{n}比{n2}多 {d} {un}。',S:'{n}有 {B} {un}{it}，{n2}比{n}少 {d} {un}。',
    Sr:'{n}有 {B} {un}{it}，{n}比{n2}多 {d} {un}。',Br:'{n2}有 {S} {un}{it}，{n2}比{n}少 {d} {un}。'},
    qs:{d:'{n}比{n2}多幾{un}？',B:'{n}有幾{un}？',S:'{n2}有幾{un}？'},q:{d:'{n}比{n2}多幾{un}',B:'{n}有幾{un}',S:'{n2}有幾{un}'},lab:{B:'{n}',S:'{n2}',d:'多'}}}
function build(u,id,kind,unk,C,v,opt){opt=opt||{};var key=opt.ck||unk,x={},k;for(k in C.v)x[k]=C.v[k];for(k in v)x[k]=v[k];
  return core({u:u,id:id,kind:kind,unk:unk,v:x,ctx:C.ctx[key]+'',qs:C.qs[unk],q:C.q,lab:C.lab,unit:C.unit,check:opt.check,alt:opt.alt,rev:opt.rev,pic:opt.pic,bar:opt.bar})}
function vPW(T,a){return {T:T,a:a,b:T-a}}
function vCmp(B,S){return {B:B,S:S,d:B-S}}
/* 單元 2：二位數加減（直接算：合起來、拿走、比多少） */
function u2(check){var t=ri(0,5),p,C;
  if(t===0){p=addPair(10,99,198,R()<.5);C=ctxPW('join');return build(2,'join','pw','T',C,{a:p[0],b:p[1],T:p[0]+p[1]},{check:check})}
  if(t===1){p=addPair(10,99,198,R()<.5);C=ctxPW('add');return build(2,'add','pw','T',C,{a:p[0],b:p[1],T:p[0]+p[1]},{check:check})}
  if(t===2){p=subPair(R()<.3?100:30,R()<.3?199:99,R()<.5);C=R()<.4?ctxMon():ctxPW('take');return build(2,'take','pw','b',C,vPW(p[0],p[1]),{check:check})}
  if(t===3){p=subPair(30,100,R()<.5);C=ctxBuy();return build(2,'buy','pw','b',C,vPW(p[0],p[1]),{check:check})}
  if(t===4){p=addPair(10,99,198);C=ctxPlace();return build(2,'place','pw','T',C,{a:p[0],b:p[1],T:p[0]+p[1]},{check:check})}
  var B=ri(30,99),S=ri(10,B-5);C=ctxCmp();var w=pick(['d','B','S']);
  if(w==='d')return build(2,'cmp','cmp','d',C,vCmp(B,S),{check:check});
  if(w==='B'){S=ri(10,90);var d=ri(5,Math.min(60,198-S));return build(2,'cmp','cmp','B',C,{S:S,d:d,B:S+d},{check:check})}
  return build(2,'cmp','cmp','S',C,vCmp(B,S),{check:check})}
/* 單元 4：加減關係（倒過來想）＋ 4-2 解題和驗算 */
function u4(){var t=ri(0,6),p,C;
  if(t===6){var q=u2(true);q.u=4;q.id='chk'+q.id;q.key='chk'+q.key;return q}                  /* 4-2：解題，再驗算 */
  if(t===0){p=subPair(15,99,undefined,3);C=R()<.35?ctxMon():ctxPW('take');return build(4,'take','pw','a',C,vPW(p[0],p[1]),{alt:true,rev:true,check:R()<.35})}  /* 吃掉一些剩下 7 片，吃掉幾片 */
  if(t===1){p=subPair(15,99,undefined,3);C=ctxPW('take');return build(4,'take','pw','T',C,vPW(p[0],p[1]),{alt:true,rev:true,check:R()<.35})}  /* 原本有幾 */
  if(t===2){p=subPair(20,99,undefined,4);C=ctxPW('add');return build(4,'add','pw','b',C,{T:p[0],a:p[0]-p[1],b:p[1]},{alt:true,rev:true,check:R()<.35})}
  if(t===3){p=subPair(20,99,undefined,4);C=ctxPW('add');return build(4,'add','pw','a',C,{T:p[0],a:p[0]-p[1],b:p[1]},{alt:true,rev:true,check:R()<.35})}
  if(t===4){p=subPair(20,100,undefined,4);C=ctxBuy();return build(4,'buy','pw','a',C,vPW(p[0],p[1]),{alt:true,rev:true,check:R()<.35})}
  C=ctxCmp();var B=ri(25,99),S=ri(8,B-4);
  if(R()<.5)return build(4,'cmpr','cmp','S',C,vCmp(B,S),{ck:'Sr',rev:true,alt:true});   /* 比…多，求少的 */
  S=ri(10,90);var d=ri(4,Math.min(40,198-S));return build(4,'cmpr','cmp','B',C,{S:S,d:d,B:S+d},{ck:'Br',rev:true,alt:true})}
/* ---------- 單元 3：公分 ---------- */
var LMAX={'大毛毛蟲':15,'小毛毛蟲':15,'鉛筆':20,'蠟筆':15};
function lcap(lp){return Math.min(LMAX[lp[0]]||99,LMAX[lp[1]]||99)}
var LPAIR=[['林克的劍','木棒'],['薩爾達的弓','林克的弓'],['鉛筆','蠟筆'],['紅緞帶','藍緞帶'],['木棒','竹棒'],['大毛毛蟲','小毛毛蟲'],['哥哥的跳繩','妹妹的跳繩']];
function u3(check){var t=ri(0,4),C,p;
  if(t===0){p=subPair(20,99,R()<.5,3);var c=pick(['一條','一捲','媽媽買的']);
    C={v:{c:c},unit:'公分',ctx:{b:'{c}緞帶長 {T} 公分，剪掉 {a} 公分。'},qs:{b:'還剩下幾公分？'},q:{b:'還剩下幾公分',T:'緞帶原來長幾公分',a:'剪掉幾公分'},lab:{T:'原來',a:'剪掉',b:'剩下'}};
    return build(3,'cut','pw','b',C,vPW(p[0],p[1]),{check:check})}
  if(t===1){p=addPair(8,60,120,R()<.5);
    C={v:{},unit:'公分',ctx:{T:'一條紅緞帶長 {a} 公分，一條藍緞帶長 {b} 公分，把兩條接起來（接的地方不重疊）。'},qs:{T:'一共長幾公分？'},q:{T:'接起來一共長幾公分',a:'紅緞帶長幾公分',b:'藍緞帶長幾公分'},lab:{T:'接起來',a:'紅',b:'藍'}};
    return build(3,'tie','pw','T',C,{a:p[0],b:p[1],T:p[0]+p[1]},{check:check})}
  if(t===2){var a=pick([10,15,20,30]),b=ri(3,a-1),nm=pick(NAMES),ob=pick(['書桌','窗戶','書架','白板']);
    C={v:{n:nm,ob:ob},unit:'公分',ctx:{T:'{n}用一把 {a} 公分長的尺量{ob}，量完一次 {a} 公分，後面還有 {b} 公分。'},qs:{T:'{ob}長幾公分？'},q:{T:'{ob}長幾公分',a:'尺長幾公分',b:'後面還有幾公分'},lab:{T:'{ob}',a:'尺量一次',b:'還有'}};
    return build(3,'ruler','pw','T',C,{a:a,b:b,T:a+b},{check:check,pic:'ruler'})}
  if(t===3){p=addPair(5,60,120);var fr=pick(['小青蛙','小兔子','林克']);
    C={v:{f:fr},unit:'公分',ctx:{T:'{f}第一次跳了 {a} 公分，第二次又往前跳了 {b} 公分。'},qs:{T:'兩次一共跳了幾公分？'},q:{T:'兩次一共跳了幾公分',a:'第一次跳了幾公分',b:'第二次跳了幾公分'},lab:{T:'一共',a:'第一次',b:'第二次'}};
    return build(3,'jump','pw','T',C,{a:p[0],b:p[1],T:p[0]+p[1]},{check:check})}
  var lp=pick(LPAIR),MX=lcap(lp),B=ri(Math.min(12,MX-4),MX),S=ri(Math.min(5,B-3),B-3),w=pick(['d','d','B','S']);
  C={v:{X:lp[0],Y:lp[1]},unit:'公分',ctx:{d:'{X}長 {B} 公分，{Y}長 {S} 公分。',B:'{Y}長 {S} 公分，{X}比{Y}長 {d} 公分。',S:'{X}長 {B} 公分，{Y}比{X}短 {d} 公分。'},
    qs:{d:'{X}比{Y}長幾公分？',B:'{X}長幾公分？',S:'{Y}長幾公分？'},q:{d:'{X}比{Y}長幾公分',B:'{X}長幾公分',S:'{Y}長幾公分'},lab:{B:'{X}',S:'{Y}',d:'長'}};
  if(w==='B'){S=ri(Math.min(5,MX-6),Math.min(80,MX-3));var d=ri(3,Math.min(40,MX-S));return build(3,'lcmp','cmp','B',C,{S:S,d:d,B:S+d},{check:check})}
  return build(3,'lcmp','cmp',w,C,vCmp(B,S),{check:check})}
/* ---------- 單元 5：容量（同樣的杯子） ---------- */
var CPAIR=[['藍水缸','紅水缸','個水缸','在卓拉領地，'],['甲瓶','乙瓶','瓶'],['綠水壺','黃水壺','個水壺'],['紅水桶','藍水桶','個水桶'],['A 鍋','B 鍋','個鍋子']];
function u5(){var t=ri(0,4),cp=pick(CPAIR),B=ri(4,18),S=ri(2,B-1),C;
  var pre=(cp[3]||'')+'用同樣大小的杯子倒水，';
  if(t<=1){var more=t===0,X=more?cp[0]:cp[1];var a=R()<.5;var v1=a?B:S,v2=a?S:B,n1=cp[0],n2=cp[1];
    var big=v1>v2?n1:n2,small=v1>v2?n2:n1;
    var P={u:5,id:'cupwho',kind:'choice',ctx:pre+n1+'裝滿可以倒 '+v1+' 杯，'+n2+'裝滿可以倒 '+v2+' 杯。',qs:'哪一'+cp[2].replace(/^個/,'個')+'裝的水比較'+(more?'多':'少')+'？',
      unit:'',steps:['ask','ans'],nums:[v1,v2],v:{n1:n1,n2:n2,v1:v1,v2:v2},pic:'cups',bar:null};
    P.ask={opts:shuf([{t:'哪一'+cp[2]+'裝的水比較'+(more?'多':'少'),ok:true},{t:'兩'+cp[2].replace(/^個/,'個')+'一共可以倒幾杯',ok:false},{t:(more?big:small)+'比'+(more?small:big)+'多幾杯',ok:false}])};
    P.ans={type:'choice',opts:shuf([{t:n1,ok:(more?big:small)===n1},{t:n2,ok:(more?big:small)===n2}]),post:'裝的水比較'+(more?'多':'少')};
    P.why={ask:'題目最後一句問「'+P.qs+'」，要找的就是它喔！',ans:'倒的杯數越多，裝的水就越多。'+n1+' '+v1+' 杯、'+n2+' '+v2+' 杯，'+(v1>v2?v1+' 比 '+v2+' 多':v2+' 比 '+v1+' 多')+'。'};
    P.key='cupwho|'+n1+'|'+v1+'|'+v2+'|'+(more?1:0);P.ansV=(more?big:small);return P}
  var pv={X:cp[0],Y:cp[1]};
  if(t===2){C={v:pv,unit:'杯',ctx:{d:pre+'{X}裝滿可以倒 {B} 杯，{Y}裝滿可以倒 {S} 杯。'},qs:{d:'{X}比{Y}多裝幾杯水？'},q:{d:'{X}比{Y}多裝幾杯',B:'{X}可以倒幾杯',S:'{Y}可以倒幾杯'},lab:{B:'{X}',S:'{Y}',d:'多'}};
    return build(5,'cupd','cmp','d',C,vCmp(B,S),{pic:'cups'})}
  if(t===3){var a=ri(3,15),b=ri(2,15);C={v:pv,unit:'杯',ctx:{T:pre+'{X}裝滿可以倒 {a} 杯，{Y}裝滿可以倒 {b} 杯。'},qs:{T:'兩個合起來一共可以倒幾杯？'},q:{T:'合起來一共可以倒幾杯',a:'{X}可以倒幾杯',b:'{Y}可以倒幾杯'},lab:{T:'合起來',a:'{X}',b:'{Y}'}};
    return build(5,'cupt','pw','T',C,{a:a,b:b,T:a+b},{pic:'cups'})}
  var T=ri(8,20),x=ri(2,T-2);var ct=pick(['水桶','大水壺','魚缸']);
  C={v:{c:ct},unit:'杯',ctx:{b:'{c}裝滿水可以倒 {T} 杯，已經倒出 {a} 杯了。'},qs:{b:'還可以再倒幾杯？'},q:{b:'還可以再倒幾杯',T:'裝滿可以倒幾杯',a:'已經倒出幾杯'},lab:{T:'裝滿',a:'倒出',b:'還可以倒'}};
  return build(5,'cupb','pw','b',C,vPW(T,x),{pic:'cups'})}
/* ---------- 單元 1：200 以內的數 ---------- */
function u1(){var t=ri(0,5);
  if(t===0){var h=1,te=ri(0,9),o=ri(0,9);if(R()<.25){h=0;te=ri(2,9)}var n=h*100+te*10+o;if(n<20)n=147,h=1,te=4,o=7;
    var place=pick(['寶箱','神廟的大門','冒險地圖']);
    var P={u:1,id:'pv',kind:'num',ctx:place+'上寫著密碼：'+(h?h+' 個百、':'')+te+' 個十、'+o+' 個一。',qs:'合起來是多少？',unit:'',ans:n,nums:[h,te,o],steps:['ask','calc','ans'],
      ask:{opts:shuf([{t:'合起來是多少',ok:true},{t:'有幾個十',ok:false},{t:'有幾個一',ok:false}])},calc:{s:(h?h+' 個百、':'')+te+' 個十、'+o+' 個一 → '+BOX,r:n}};
    P.why={ask:'題目最後一句問「合起來是多少？」',calc:(h?h+' 個百是 100，':'')+te+' 個十是 '+te*10+'，'+o+' 個一是 '+o+'。'+(h?'100 + ':'')+te*10+' + '+o+' = '+n+'。'};
    P.ansPre='答：合起來是';P.key='pv|'+n;return P}
  if(t===1){var cs=[100,50,10,5,1],cnt,tot,k;
    for(k=0;k<100;k++){cnt=[ri(0,1),ri(0,1),ri(0,4),ri(0,2),ri(0,5)];tot=cnt[0]*100+cnt[1]*50+cnt[2]*10+cnt[3]*5+cnt[4];if(tot>=20&&tot<=200&&cnt.filter(function(c){return c>0}).length>=3)break}
    var nm=pick(NAMES),parts=[],run=0,rs=[];cs.forEach(function(c,i){if(cnt[i]){parts.push(cnt[i]+' 個 '+c+' 元');for(var j=0;j<cnt[i];j++){run+=c}rs.push(run)}});
    var P={u:1,id:'coin',kind:'num',ctx:nm+'的錢包裡有：'+parts.join('、')+'。',qs:nm+'一共有幾元？',unit:'元',ans:tot,nums:cnt.slice(),coins:cnt,steps:['ask','calc','ans'],pic:'coins',
      ask:{opts:shuf([{t:'一共有幾元',ok:true},{t:'一共有幾個錢幣',ok:false},{t:'最大的錢幣是幾元',ok:false}])},calc:{s:'一共 '+BOX+' 元',r:tot}};
    P.why={ask:'題目最後一句問「'+P.qs+'」，要算的是錢有幾元。',calc:'從大的開始數：'+rs.join('、')+' 元。'};P.key='coin|'+cnt.join(',');return P}
  if(t===2){var a,b;do{a=ri(100,199);b=pick([a+ri(1,9),a-ri(1,9),Math.floor(a/100)*100+(a%10)*10+Math.floor(a/10)%10,a+ri(10,40)])}while(b===a||b<100||b>200);
    var nm2=names2(),more=R()<.6,IT=pick([['星星','顆'],['貝殼','個'],['金色葉子','片'],['貼紙','張']]),it=IT[0],cw=IT[1];
    var big=a>b?nm2[0]:nm2[1],small=a>b?nm2[1]:nm2[0];
    var P={u:1,id:'big',kind:'choice',ctx:nm2[0]+'收集了 '+a+' '+cw+it+'，'+nm2[1]+'收集了 '+b+' '+cw+it+'。',qs:'誰收集的比較'+(more?'多':'少')+'？',unit:'',nums:[a,b],steps:['ask','ans'],
      ask:{opts:shuf([{t:'誰收集的比較'+(more?'多':'少'),ok:true},{t:'兩人一共收集了幾'+cw,ok:false},{t:'多幾'+cw,ok:false}])},
      ans:{type:'choice',opts:shuf([{t:nm2[0],ok:(more?big:small)===nm2[0]},{t:nm2[1],ok:(more?big:small)===nm2[1]}]),post:'收集的比較'+(more?'多':'少')}};
    var pa=String(a),pb=String(b),i=0;while(pa[i]===pb[i])i++;var pn=['百','十','個'][i];
    P.why={ask:'題目最後一句問「'+P.qs+'」',ans:'先比百位，再比十位，最後比個位。'+a+' 和 '+b+' '+(i===1?'百位一樣，':i===2?'百位和十位都一樣，':'')+pn+'位是 '+pa[i]+' 和 '+pb[i]+'，'+Math.max(+pa[i],+pb[i])+' 比較大。'};
    P.key='big|'+a+'|'+b+'|'+(more?1:0);P.ansV=more?big:small;return P}
  if(t===3){var plus=R()<.5,dd=pick([10,10,10,1]),X=plus?ri(100,199-dd):ri(100+dd,199);
    if(R()<.5){var C0={v:{},unit:'',ctx:{B:'林克在石板上看到 {S}。',S:'林克在石板上看到 {B}。'},qs:{B:'比 {S} 多 {d} 的數是多少？',S:'比 {B} 少 {d} 的數是多少？'},
        q:{B:'比 {S} 多 {d} 的數',S:'比 {B} 少 {d} 的數',d:'{S} 和 {B} 差多少'}};
      var P0=plus?build(1,'pm','cmp','B',C0,{S:X,d:dd,B:X+dd},{bar:false}):build(1,'pm','cmp','S',C0,{B:X,d:dd,S:X-dd},{bar:false});P0.ansPre='答：這個數是';var X0=X,op0=plus?'多':'少',op1=plus?'少':'多';
      P0.ask={opts:shuf([{t:'比 '+X0+' '+op0+' '+dd+' 的數',ok:true},{t:'比 '+X0+' '+op1+' '+dd+' 的數',ok:false},{t:X0+' 的十位是幾',ok:false}])};return P0}
    var C1=ctxCmp();return plus?build(1,'pmc','cmp','B',C1,{S:X,d:dd,B:X+dd}):build(1,'pmc','cmp','S',C1,{B:X,d:dd,S:X-dd})}
  return riddle()}
var CL={
  tlo:{t:'十位的數字比個位的數字小',f:function(m){return T10(m)<m%10}},
  tgt:{t:'十位的數字比個位的數字大',f:function(m){return T10(m)>m%10}},
  teq:{t:'十位和個位的數字一樣',f:function(m){return T10(m)===m%10}},
  even:{t:'個位是雙數',f:function(m){return m%2===0}},
  odd:{t:'個位是單數',f:function(m){return m%2===1}},
  sum:{t:'十位和個位的數字加起來是 {s}',f:function(m,s){return T10(m)+m%10===s}}};
function T10(m){return Math.floor(m/10)%10}
function clueOK(c,m){return CL[c.k].f(m,c.s)}
function clueTxt(c){return CL[c.k].t.replace('{s}',c.s)}
function riddle(){for(var tr=0;tr<500;tr++){var n=R()<.8?ri(110,195):ri(25,95),lo=n-ri(2,6),hi=n+ri(2,6);if(hi>200)continue;
    var cand=[];for(var m=lo+1;m<hi;m++)cand.push(m);if(cand.length<5)continue;
    var pool=Object.keys(CL).map(function(k){return {k:k,s:k==='sum'?T10(n)+n%10:undefined}}).filter(function(c){return clueOK(c,n)});
    var cs=shuf(pool).slice(0,ri(1,2)),ok=cand.filter(function(m){return cs.every(function(c){return clueOK(c,m)})});
    if(ok.length!==1)continue;
    var all=[{k:'rng',t:'比 '+lo+' 大，比 '+hi+' 小'}].concat(cs.map(function(c){return {k:c.k,s:c.s,t:clueTxt(c)}}));
    var P={u:1,id:'riddle',kind:'riddle',ctx:pick(['薩爾達','林克'])+'在神廟的石板上，發現神秘數字的線索：',clues:all,qs:'這個數是多少？',unit:'',ans:n,nums:[lo,hi],cand:cand,lo:lo,hi:hi,steps:['pick','ans'],ansPre:'答：這個數是'};
    P.why={pick:'一條一條檢查：先看第 ① 條，把範圍裡的數排好，再用下一條線索把不對的刪掉。'};P.key='riddle|'+lo+'|'+hi+'|'+cs.map(function(c){return c.k+(c.s||'')}).join(',');return P}
  return null}
function riddleWhy(P,m){var bad=[];P.clues.forEach(function(c,i){var ok=c.k==='rng'?(m>P.lo&&m<P.hi):clueOK(c,m);if(!ok)bad.push(i)});return bad}
/* ---------- 思考題型：同一則故事換問題、用不到的數、林克算錯了、選對的問句 ---------- */
function unusedNum(avoid,lo,hi){lo=lo||2;hi=hi||18;for(var i=0;i<80;i++){var n=ri(lo,hi);if(avoid.indexOf(n)<0){avoid.push(n);return n}}return null}
function extraBits(avoid){
  var bits=[],pool=[
    function(n){return {t:n+' 歲',n:n,s:'林克今年 '+n+' 歲。'}},
    function(n){return {t:'走了 '+n+' 分鐘',n:n,s:'走到這裡花了 '+n+' 分鐘。'}},
    function(n){var m=pick(MONS);return {t:n+' 隻'+m,n:n,s:'路上看到 '+n+' 隻'+m+'。'}},
    function(n){return {t:n+' 朵花',n:n,s:'路邊開了 '+n+' 朵花。'}},
    function(n){return {t:n+' 步',n:n,s:'離村子還有 '+n+' 步。'}}
  ];
  var k=R()<.45?2:1,i,b,n;
  pool=shuf(pool);
  for(i=0;i<k && i<pool.length;i++){n=unusedNum(avoid,6,16);if(n==null)break;b=pool[i](n);if(avoid.filter(function(x){return x===n}).length)bits.push(b)}
  if(!bits.length){n=unusedNum(avoid,6,16);if(n!=null)bits.push({t:n+' 歲',n:n,s:'林克今年 '+n+' 歲。'})}
  return bits;
}
function partOf(P){return {qs:P.qs,ansQ:P.ansQ||P.qs,ans:P.ans,ansV:P.ansV,ansPre:P.ansPre,choice:(P.ans&&P.ans.type==='choice')?P.ans:(P.choice||null),
  unit:P.unit,ask:P.ask,eq:P.eq,canon:P.canon,eff:P.eff,unk:P.unk,kind:P.kind,lab:P.lab,bar:P.bar===false?null:P.bar,why:P.why,nums:P.nums,v:P.v,calc:P.calc||null}}
function storySteps(parts){var steps=[],i,p,sfx;
  for(i=0;i<parts.length;i++){p=parts[i];sfx=i?'2':'';if(p.ask)steps.push('ask'+sfx);if(p.eq)steps.push('eq'+sfx);if(p.eq||p.calc)steps.push('calc'+sfx);steps.push('ans'+sfx)}
  return steps}
function packStory(u,id,ctx,parts,opt){
  opt=opt||{};
  var P={u:u,id:id,think:'story',kind:parts[0].kind,unk:parts[0].unk,ctx:ctx,parts:parts,steps:storySteps(parts),
    unit:parts[0].unit||'',v:parts[0].v,bar:parts[0].bar,pic:opt.pic||null,lab:parts[0].lab,
    ans:parts[parts.length-1].ans,nums:parts[0].nums,qs:parts[0].qs,ansQ:parts[0].qs};
  P.why={ask:'第一問問「'+parts[0].qs+'」，第二問問「'+parts[1].qs+'」，問句不一樣，要用的算法也不一樣。'};
  P.key='story|'+u+'|'+id+'|'+parts.map(function(p){return (p.unk||'')+'|'+p.ans}).join('|')+'|'+(parts[0].nums||[]).join(',');
  return P}

function storyU1(){
  if(R()<.5){
    var plus=true,X=ri(110,180),nm=pick(['林克','薩爾達']);
    var ctx=nm+'在神廟的石板上，看到數字 '+X+'。';
    var C={v:{},unit:'',ctx:{B:ctx,S:ctx},qs:{B:'比 '+X+' 多 10 的數是多少？',S:'比 '+X+' 少 10 的數是多少？'},
      q:{B:'比 '+X+' 多 10 的數',S:'比 '+X+' 少 10 的數',d:X+' 和另一個數差多少'}};
    var P1=build(1,'spm','cmp','B',C,{S:X,d:10,B:X+10},{bar:false});
    var P2=build(1,'spm','cmp','S',C,{B:X,d:10,S:X-10},{bar:false});
    P1.ctx=ctx;P2.ctx=ctx;P1.ansPre=P2.ansPre='答：這個數是';
    P1.ask={opts:shuf([{t:'比 '+X+' 多 10 的數',ok:true},{t:'比 '+X+' 少 10 的數',ok:false},{t:X+' 的十位是幾',ok:false}])};
    P2.ask={opts:shuf([{t:'比 '+X+' 少 10 的數',ok:true},{t:'比 '+X+' 多 10 的數',ok:false},{t:X+' 的個位是幾',ok:false}])};
    var P=packStory(1,'spm',ctx,[partOf(P1),partOf(P2)]);P.ansPre='答：這個數是';return P}
  var a,b;do{a=ri(120,199);b=a+(R()<.5?ri(1,9):-ri(1,9))}while(b===a||b<100||b>200);
  var nm=names2(),IT=pick([['星星','顆'],['貝殼','個'],['金色葉子','片'],['貼紙','張']]),it=IT[0],cw=IT[1];
  var ctx=nm[0]+'收集了 '+a+' '+cw+it+'，'+nm[1]+'收集了 '+b+' '+cw+it+'。';
  var more=a>b?nm[0]:nm[1],less=a>b?nm[1]:nm[0];
  function who(qmore){var P={kind:'choice',qs:'誰收集的比較'+(qmore?'多':'少')+'？',unit:'',ansV:(qmore?more:less),
    ask:{opts:shuf([{t:'誰收集的比較'+(qmore?'多':'少'),ok:true},{t:'兩人一共收集了幾'+cw,ok:false},{t:'多幾'+cw,ok:false}])},
    choice:{type:'choice',opts:shuf([{t:nm[0],ok:(qmore?more:less)===nm[0]},{t:nm[1],ok:(qmore?more:less)===nm[1]}]),post:'收集的比較'+(qmore?'多':'少')},
    nums:[a,b],unk:qmore?'B':'S',why:{ask:'題目問「誰收集的比較'+(qmore?'多':'少')+'」，先比百位，再比十位。'}};
    return P}
  return packStory(1,'swho',ctx,[who(true),who(false)])}

function storyTwo(u,kind){
  var C,v,ctx,p,lp,cp,nm,it;
  if(kind==='len'){lp=pick(LPAIR);var LM=lcap(lp);p=LM<99?[ri(4,LM-3),ri(3,LM-3)]:addPair(12,70,120);if(LM<99&&p[0]+p[1]>LM+8)p=[ri(4,Math.floor(LM/2)+2),ri(3,Math.floor(LM/2))];v={X:lp[0],Y:lp[1],a:p[0],b:p[1],T:p[0]+p[1],B:Math.max(p[0],p[1]),S:Math.min(p[0],p[1]),d:Math.abs(p[0]-p[1])};
    if(v.d<3){v.B=v.S+4;v.d=4;if(p[0]>=p[1]){p[0]=v.B;p[1]=v.S}else{p[0]=v.S;p[1]=v.B}v.a=p[0];v.b=p[1];v.T=p[0]+p[1]}
    ctx=lp[0]+'長 '+p[0]+' 公分，'+lp[1]+'長 '+p[1]+' 公分。';
    var C1={v:{X:lp[0],Y:lp[1]},unit:'公分',ctx:{T:ctx,d:ctx},qs:{T:'兩樣接起來（接的地方不重疊）一共長幾公分？',d:lp[0]+'比'+lp[1]+(p[0]>=p[1]?'長':'短')+'幾公分？'},
      q:{T:'接起來一共長幾公分',d:lp[0]+'比'+lp[1]+'相差幾公分',a:lp[0]+'長幾公分',b:lp[1]+'長幾公分'},lab:{T:'接起來',a:lp[0],b:lp[1],B:lp[0],S:lp[1],d:'差'}};
    var P1=build(u,'slen','pw','T',C1,{a:p[0],b:p[1],T:p[0]+p[1]});
    var long=p[0]>=p[1]?lp[0]:lp[1],short=p[0]>=p[1]?lp[1]:lp[0],Bd=Math.max(p[0],p[1]),Sd=Math.min(p[0],p[1]);
    var C2={v:{X:long,Y:short},unit:'公分',ctx:{d:ctx},qs:{d:long+'比'+short+'長幾公分？'},q:{d:long+'比'+short+'長幾公分',B:long+'長幾公分',S:short+'長幾公分'},lab:{B:long,S:short,d:'長'}};
    var P2=build(u,'slen','cmp','d',C2,vCmp(Bd,Sd));
    P1.ctx=P2.ctx=ctx;return packStory(u,'slen',ctx,[partOf(P1),partOf(P2)])}
  if(kind==='cup'){cp=pick(CPAIR);var B=ri(6,16),S=ri(2,B-2);var pre=(cp[3]||'')+'用同樣大小的杯子倒水，';
    ctx=pre+cp[0]+'裝滿可以倒 '+B+' 杯，'+cp[1]+'裝滿可以倒 '+S+' 杯。';
    var C1={v:{X:cp[0],Y:cp[1]},unit:'杯',ctx:{d:ctx,T:ctx},qs:{d:cp[0]+'比'+cp[1]+'多裝幾杯水？',T:'兩個合起來一共可以倒幾杯？'},
      q:{d:cp[0]+'比'+cp[1]+'多裝幾杯',T:'合起來一共可以倒幾杯',a:cp[0]+'可以倒幾杯',b:cp[1]+'可以倒幾杯',B:cp[0]+'可以倒幾杯',S:cp[1]+'可以倒幾杯'},lab:{B:cp[0],S:cp[1],d:'多',T:'合起來',a:cp[0],b:cp[1]}};
    var P1=build(u,'scup','cmp','d',C1,vCmp(B,S),{pic:'cups'});
    var P2=build(u,'scup','pw','T',C1,{a:B,b:S,T:B+S},{pic:'cups'});
    P1.ctx=P2.ctx=ctx;return packStory(u,'scup',ctx,[partOf(P1),partOf(P2)],{pic:'cups'})}
  /* join + 差幾 */
  if(kind!=='take'){p=addPair(u===1?40:12,u===1?90:80,u===1?180:198);C=ctxPW('join');v={a:p[0],b:p[1],T:p[0]+p[1]};
    ctx=fill(C.ctx.T,Object.assign({},C.v,v));
    var P1=build(u,'sjoin','pw','T',C,v);P1.ctx=ctx;
    var B2=Math.max(p[0],p[1]),S2=Math.min(p[0],p[1]);if(B2===S2)B2=S2+5;
    var nBig=p[0]>=p[1]?C.v.n:C.v.n2,nS=p[0]>=p[1]?C.v.n2:C.v.n;
    var C2=ctxCmp();C2.v.n=nBig;C2.v.n2=nS;C2.v.it=C.v.it;C2.v.un=C.v.un;C2.unit=C.unit;
    var P2=build(u,'sjoin','cmp','d',C2,vCmp(B2,S2));P2.ctx=ctx;
    return packStory(u,'sjoin',ctx,[partOf(P1),partOf(P2)])}
  p=subPair(30,99,R()<.4,5);C=R()<.4?ctxMon():ctxPW('take');v=vPW(p[0],p[1]);
  ctx=fill(C.ctx.b,Object.assign({},C.v,v));
  var P1=build(u,'stake','pw','b',C,v);P1.ctx=ctx;
  var take=v.a,left=v.b,Bd=Math.max(take,left),Sd=Math.min(take,left);if(Bd===Sd)return null;
  var L=P1.lab||{},labA=L.a||'拿走的',labB2=L.b||'剩下的';
  var labB=take>=left?labA:labB2,labS=take>=left?labB2:labA;
  var qsd=(take>=left?labA+'比'+labB2+'多幾':labB2+'比'+labA+'多幾')+C.unit+'？';
  var C2={v:Object.assign({},C.v),unit:C.unit,ctx:{d:ctx},qs:{d:qsd},
    q:{d:qsd.replace('？',''),B:labB,S:labS},lab:{B:labB,S:labS,d:'多'}};
  var P2=build(u,'stake','cmp','d',C2,vCmp(Bd,Sd));P2.ctx=ctx;P2.qs=qsd;P2.ansQ=qsd;
  return packStory(u,'stake',ctx,[partOf(P1),partOf(P2)])}

function thinkStory(u){
  if(u===6)return null; /* 兩步驟本身就是分步驟問，不另外出「同一則故事換問題」 */
  if(u===7)return storyU7();
  if(u===1)return storyU1();
  if(u===3)return storyTwo(3,'len');
  if(u===5)return storyTwo(5,'cup');
  return storyTwo(u,R()<.6?'join':'take')}

function thinkExtra(u){
  var P=null,k=0,id;
  while(!P&&k<25){k++;P=GEN[u]();if(!P)continue;id=P.id;
    if(id==='riddle'||id==='pv'||!P.steps||P.steps[0]!=='ask'){P=null;continue}
    if(P.ans===undefined&&!(P.ans&&P.ans.type==='choice')){P=null;continue}}
  if(!P)return null;
  var avoid=(P.nums||[]).concat([P.ans,P.ansV]).map(function(x){return +x}).filter(function(x){return x===x});
  if(P.v)['T','a','b','B','S','d'].forEach(function(k){if(P.v[k]!=null)avoid.push(+P.v[k])});
  if(P.mid!=null)avoid.push(+P.mid);
  var bits=extraBits(avoid);if(!bits.length)return null;
  /* 多餘數字不能剛好等於答案 */
  if(bits.some(function(b){return b.n===P.ans||b.n===P.ansV}))return null;
  P=JSON.parse(JSON.stringify(P));
  P.ctx=bits.map(function(b){return b.s}).join('')+P.ctx;
  var chips=[],seen={};
  (P.nums||[]).forEach(function(n){if(n==null||seen[n])return;seen[n]=1;chips.push({t:n+(P.unit?' '+P.unit:''),n:n,ok:false})});
  if(!chips.length&&P.v){['a','b','T','B','S','d'].forEach(function(k){var n=P.v[k];if(n==null||seen[n])return;seen[n]=1;chips.push({t:n+(P.unit?' '+P.unit:''),n:n,ok:false})})}
  bits.forEach(function(b){chips.push({t:b.t,n:b.n,ok:true})});
  if(chips.filter(function(c){return !c.ok}).length<1||chips.filter(function(c){return c.ok}).length<1)return null;
  /* 插入 extra 步驟：問什麼之後 */
  var ix=P.steps.indexOf('ask');P.steps=P.steps.slice();P.steps.splice(ix<0?0:ix+1,0,'extra');
  if(P.two&&P.bing){P.steps=P.steps.filter(function(x){return x!=='bing2'});delete P.bing;delete P.bingS}  /* 兩步驟＋用不到的數就不再加併式，步驟不要太長 */
  P.think='extra';P.junk=bits.map(function(b){return b.n});P.extra={opts:shuf(chips),need:bits.length};
  P.why=P.why||{};P.why.extra='跟最後的問題沒有關係的是：'+bits.map(function(b){return b.t}).join('、')+'。題目問的是「'+P.qs+'」。';
  P.id='x'+P.id;P.key='extra|'+P.key+'|'+P.junk.join(',');
  return P}

function wrongCalc(a,op,b,ans){
  var w;
  if(op==='-'){w=a-b+10;if(w!==ans&&w>=0&&w<=200)return w;w=a-b-10;if(w!==ans&&w>=0)return w;w=Math.abs((a%10)-(b%10))+Math.floor(a/10)*10-Math.floor(b/10)*10;if(w!==ans&&w>=0)return w}
  else{w=a+b-10;if(w!==ans&&w>=0)return w;w=a+b+10;if(w!==ans&&w<=200)return w;var oa=a%10,ob=b%10;if(oa+ob>=10){w=a+b-10;if(w!==ans&&w>=0)return w}}
  w=ans+1;return w===ans?ans+2:w}

function thinkErr(u){
  if(u===6)return thinkErr6();
  if(u===7)return thinkErr7();
  var wantCheck=u!==1 && R()<((u===4)?.7:.45);
  var P=null,k=0,id;
  while(!P&&k<30){k++;P=u<=3?GEN[u](u===2||u===3?wantCheck:undefined):GEN[u]();
    if(!P)continue;id=P.id;
    if(id==='riddle'||id==='pv'||(P.ans&&P.ans.type==='choice'&&u!==1)){P=null;continue}
    if(wantCheck&&!P.check){P=null;continue}
    if(typeof P.ans!=='number'){P=null;continue}}
  if(!P)return null;
  P=JSON.parse(JSON.stringify(P));
  var kinds;
  if(u===1)kinds=['given','given','calc','op'];
  else if(P.check&&P.check.res!==P.ans)kinds=wantCheck||R()<.55?['checkans','checkans','checkans','op','given','calc']:['checkans','op','given','calc','none'];
  else kinds=['op','given','calc','none'];
  var ek=pick(kinds);
  if(ek==='checkans'&&(!P.check||P.check.res===P.ans))ek='given';
  var unit=P.unit||'',ansU=(unit?(' '+unit):''),lines,opts,why,linkAns,eff=P.eff,canon=P.canon,wa;
  if(ek==='checkans'){
    var c=P.check;linkAns=c.res;
    lines=[canon.replace('□',String(P.ans)),'驗算：'+c.x+' '+(c.op==='+'?'+':MI)+' '+c.y+' = '+c.res,'答：'+c.res+ansU];
    opts=[{t:'算式列錯了',ok:false,k:'eq'},{t:'算式對，可是算錯了',ok:false,k:'calc'},{t:'把驗算的結果當成答案了',ok:true,k:'checkans'},{t:'其實都沒有錯',ok:false,k:'ok'}];
    why='林克前面都算對了，也驗算對了。可是題目問的是「'+P.qs+'」，答案應該是 '+P.ans+ansU+'，不是驗算算出來的 '+c.res+'。'}
  else if(ek==='op'&&eff){
    wa=eff.op==='+'?eff.a-eff.b:eff.a+eff.b;if(wa<0||wa>200||wa===P.ans){ek='given'}
    if(ek==='op'){var wop=eff.op==='+'?'−':'+';linkAns=wa;
      lines=[eff.a+' '+wop+' '+eff.b+' = '+wa,'答：'+wa+ansU];
      opts=[{t:'算式列錯了',ok:true,k:'eq'},{t:'算式對，可是算錯了',ok:false,k:'calc'},{t:'把題目裡本來就有的數當成答案了',ok:false,k:'given'},{t:'其實都沒有錯',ok:false,k:'ok'}];
      why='題目問的是「'+P.qs+'」，要用'+(eff.op==='+'?'加法':'減法')+'：'+effTxt(eff)+' = '+P.ans+'。林克用反了。'}}
  if(ek==='calc'&&eff){
    wa=wrongCalc(eff.a,eff.op,eff.b,P.ans);linkAns=wa;
    lines=[eff.a+' '+(eff.op==='+'?'+':MI)+' '+eff.b+' = '+wa,'答：'+wa+ansU];
    opts=[{t:'算式列錯了',ok:false,k:'eq'},{t:'算式對，可是算錯了',ok:true,k:'calc'},{t:'把題目裡本來就有的數當成答案了',ok:false,k:'given'},{t:'其實都沒有錯',ok:false,k:'ok'}];
    why='算式 '+effTxt(eff)+' 是對的，可是林克算成 '+wa+' 了。再算一次，□ 是 '+P.ans+'。'}
  if(ek==='given'){
    var g=(P.nums||[]).filter(function(n){return n!==P.ans})[0];if(g==null)return null;linkAns=g;
    lines=[(canon?canon.replace('□','？')+'，':'')+'答：'+g+ansU];
    opts=[{t:'算式列錯了',ok:false,k:'eq'},{t:'把題目裡本來就有的數當成答案了',ok:true,k:'given'},{t:'其實都沒有錯',ok:false,k:'ok'}];
    why='這個數是題目裡本來就有的。題目問的是「'+P.qs+'」，答案是 '+P.ans+ansU+'。'}
  if(ek==='none'){
    linkAns=P.ans;
    lines=[canon?canon.replace('□',String(P.ans)):'',P.check?'驗算：'+P.check.x+' '+(P.check.op==='+'?'+':MI)+' '+P.check.y+' = '+P.check.res:'','答：'+P.ans+ansU].filter(Boolean);
    opts=[{t:'算式列錯了',ok:false,k:'eq'},{t:'算式對，可是算錯了',ok:false,k:'calc'},{t:'把驗算的結果當成答案了',ok:false,k:'checkans'},{t:'其實都沒有錯',ok:true,k:'ok'}];
    why='林克的算式、計算和答案都是對的。答案就是 '+P.ans+ansU+'。'}
  if(!opts)return null;
  P.think='err';P.err={kind:ek,lines:lines,opts:shuf(opts),linkAns:linkAns};
  P.steps=['spot','ans'];P.why=P.why||{};P.why.spot=why;
  P.why.ans=(ek==='checkans')?'題目問的是「'+P.qs+'」，答案是林克一開始算出來的 '+P.ans+'，不是驗算的結果。':'題目問的是「'+P.qs+'」，答案是 '+P.ans+(ansU)+'。';
  P.id='e'+P.id;P.key='err|'+ek+'|'+P.key;
  /* 讓寫答案時能辨認林克的錯答（驗算結果／題目裡的數／算錯的數） */
  if(ek==='checkans')P._linkKind='check';
  else if(ek==='given')P._linkKind='given';
  else if(ek==='op'||ek==='calc')P._linkKind='link';
  P.linkAns=linkAns;
  return P}

function thinkQpick(u){
  if(u===6)return thinkQpick6();
  if(u===7)return thinkQpick7();
  var P=null,k=0,right,wrongs;
  while(!P&&k<30){k++;P=GEN[u]();
    if(!P||P.id==='riddle'||P.id==='pv'||P.id==='cupwho'||P.id==='big'||!P.eq||!P.ask||typeof P.ans!=='number'){P=null;continue}
    right=(P.ask.opts.filter(function(o){return o.ok})[0]||{}).t||P.qs.replace(/？$/,'');
    wrongs=P.ask.opts.filter(function(o){return !o.ok}).map(function(o){return o.t});
    if(!right||wrongs.length<2){P=null;continue}
    if(numsIn(right).indexOf(P.ans)>=0){P=null;continue}}
  if(!P)return null;
  P=JSON.parse(JSON.stringify(P));
  right=(P.ask.opts.filter(function(o){return o.ok})[0]||{}).t||P.qs.replace(/？$/,'');
  wrongs=P.ask.opts.filter(function(o){return !o.ok}).map(function(o){return o.t});
  P.think='qpick';P.hideQs=true;P.showEq=true;
  P.qpick={opts:shuf([{t:right,ok:true}].concat(wrongs.slice(0,2).map(function(s){return {t:s,ok:false}})))};
  var st=P.steps.slice().filter(function(s){return s!=='ask'&&s!=='eq'&&s!=='check'});
  st.unshift('qpick');if(st[st.length-1]!=='ans')st.push('ans');
  P.steps=st;P.why=P.why||{};
  P.why.qpick='石板上的算式是「'+P.canon+'」。問句的意思要跟這個算式一樣。正確的問句是「'+right+'？」。';
  P.id='q'+P.id;P.key='qpick|'+P.key;
  return P}
function numsIn(s){return (String(s).match(/\d+/g)||[]).map(Number)}

function thinkMake(u,typ){var p=null,k=0,fn={story:thinkStory,extra:thinkExtra,err:thinkErr,qpick:thinkQpick}[typ];
  if(!fn||!GEN[u])return null;while(!p&&k<12){try{p=fn(u)}catch(e){p=null}k++}return p?tidy(p):null}


/* ---------- 單元 6：加減兩步驟（6-1 加法兩步驟、6-2 減法兩步驟、6-3 加減兩步驟） ----------
   一題分兩步：先問「這題最後要找什麼」，再「第一步」先算中間的數，「第二步」再算答案；有時再把兩步寫成一個算式（併式）。 */
var U6NM=['林克','薩爾達','Brie','小美','小安','小樂','小宇','小晴'];
function u6names(){var a=pick(U6NM),b;do{b=pick(U6NM)}while(b===a);return [a,b]}
function opS(op){return op==='+'?'+':MI}
/* 一個步驟用 core() 做成「一步驟」的格式（算式選項、線段圖、提示都沿用） */
function u6step(kind,unk,v,lab,sq,unit,q){
  var o={u:6,id:'u6s',kind:kind,unk:unk,v:v,ctx:'',qs:sq,q:q||(kind==='pw'?{T:'合起來',a:'第一部分',b:'第二部分'}:{B:'多的',S:'少的',d:'相差'}),lab:lab,unit:unit};
  var P=core(o);
  return {sq:sq,ans:P.ans,eq:P.eq,canon:P.canon,eff:P.eff,kind:P.kind,unk:P.unk,v:P.v,lab:P.lab,bar:P.bar,why:{eq:P.why.eq,calc:P.why.calc},nums:P.nums,unit:unit}}
function pwStep(op,x,y,labs,sq,unit){ /* op '+'：x 加上 y；'-'：x 拿掉 y */
  if(op==='+')return u6step('pw','T',{T:x+y,a:x,b:y},{T:labs[2],a:labs[0],b:labs[1]},sq,unit);
  return u6step('pw','b',{T:x,a:y,b:x-y},{T:labs[0],a:labs[1],b:labs[2]},sq,unit)}
/* 數字：x op1 y = m，m op2 z = f；全部在 1～200，三個已知數、中間數、答案都不一樣 */
function u6nums(op1,op2,cmp){for(var k=0;k<400;k++){
    var x=cmp?ri(25,99):(op1==='+'?ri(15,99):ri(40,150)),y=ri(6,op1==='-'?Math.min(60,x-10):60),z=cmp?x:ri(5,60),m=val(x,op1,y);
    if(cmp){z=x;m=val(x,op1,y);var f0=x+m;if(m<5||f0>200)continue;if(new Set([x,y,m,f0]).size<4)continue;return {x:x,y:y,z:z,m:m,f:f0}}
    if(m<5||m>200)continue;if(op2==='-'&&z>m-5)continue;var f=val(m,op2,z);if(f<1||f>200)continue;
    if(new Set([x,y,z,m,f]).size<5)continue;return {x:x,y:y,z:z,m:m,f:f}}
  return null}
/* 情境：t = {id,sub,op1,op2,cmp,ctx,qs,mq(第一步問句),wq(另一個不是題目要問的問句),unit,l1,l2(線段圖標籤)} */
function u6ctx(op1,op2,cmp){var it=pick(ITEMS),nm=u6names(),g=pick(GIVERS),n=nm[0],n2=nm[1],un=it.un,vb=it.v,c;
  var th=shuf(THINGS),T=[];
  if(cmp&&op1==='+')T.push({id:'aacmp',ctx:n2+'有 {x} '+un+it.it+'，'+n+'比'+n2+'多 {y} '+un+'。',qs:'兩個人一共有幾'+un+'？',mq:n+'有幾'+un,wq:n+'比'+n2+'多幾'+un,unit:un,
    s1:function(N){return u6step('cmp','B',{S:N.x,d:N.y,B:N.m},{B:n,S:n2,d:'多'},n+'有幾'+un+'？',un)},
    s2:function(N){return u6step('pw','T',{T:N.f,a:N.x,b:N.m},{T:'一共',a:n2,b:n},'兩個人一共有幾'+un+'？',un)}});
  if(cmp&&op1==='-')T.push({id:'smcmp',ctx:n+'有 {x} 元，'+n2+'比'+n+'少 {y} 元。',qs:'兩個人一共有幾元？',mq:n2+'有幾元',wq:n2+'比'+n+'少幾元',unit:'元',
    s1:function(N){return u6step('cmp','S',{B:N.x,d:N.y,S:N.m},{B:n,S:n2,d:'少'},n2+'有幾元？','元')},
    s2:function(N){return u6step('pw','T',{T:N.f,a:N.x,b:N.m},{T:'一共',a:n,b:n2},'兩個人一共有幾元？','元')}});
  if(cmp)return pick(T);
  if(op1==='+'&&op2==='+'){
    T.push({id:'aaget',ctx:n+'有 {x} '+un+it.it+'，'+g+'給'+n+' {y} '+un+'，'+n+'又撿到 {z} '+un+'。',qs:n+'現在有幾'+un+'？',mq:g+'給了以後，'+n+'有幾'+un,wq:n+'撿到幾'+un,unit:un,l1:['原本','給的','給了以後'],l2:['給了以後','撿到','現在']});
    T.push({id:'aacart',ctx:'馬車上有 {x} 人，第一站上來 {y} 人，第二站又上來 {z} 人。',qs:'現在馬車上有幾人？',mq:'第一站上來以後，馬車上有幾人',wq:'兩站一共上來幾人',unit:'人',l1:['原本','第一站上來','第一站以後'],l2:['第一站以後','第二站上來','現在']});
    T.push({id:'aafarm',ctx:'哈特諾村的田裡，第一天採了 {x} 根紅蘿蔔，第二天採了 {y} 根，第三天又採了 {z} 根。',qs:'三天一共採了幾根？',mq:'前兩天一共採了幾根',wq:'第三天比第二天多採幾根',unit:'根',l1:['第一天','第二天','前兩天'],l2:['前兩天','第三天','三天一共']})}
  else if(op1==='-'&&op2==='-'){
    T.push({id:'ssbuy',ctx:n+'有 {x} 元，買了一個 {y} 元的'+th[0]+'，又買了一個 {z} 元的'+th[1]+'。',qs:n+'還剩下幾元？',mq:'買了'+th[0]+'以後，還剩下幾元',wq:th[0]+'和'+th[1]+'一共幾元',unit:'元',l1:['原本的錢',th[0],'剩下'],l2:['剩下',th[1],'最後剩下']});
    T.push({id:'ssarrow',ctx:'林克的箭袋裡有 {x} 枝箭，第一次射出 {y} 枝，第二次又射出 {z} 枝。',qs:'箭袋裡還剩下幾枝箭？',mq:'第一次射完，還剩下幾枝',wq:'兩次一共射出幾枝',unit:'枝',l1:['原本','第一次射出','剩下'],l2:['剩下','第二次射出','最後剩下']});
    T.push({id:'sstake',ctx:n+'有 {x} '+un+it.it+'，'+vb+' {y} '+un+'，又'+vb+' {z} '+un+'。',qs:n+'還剩下幾'+un+'？',mq:'第一次'+vb+'以後，還剩下幾'+un,wq:'兩次一共'+vb+'幾'+un,unit:un,l1:['原本','第一次','剩下'],l2:['剩下','第二次','最後剩下']})}
  else if(op1==='+'){
    T.push({id:'asgive',ctx:n+'有 {x} '+un+it.it+'，'+g+'又給'+n+' {y} '+un+'，後來'+n+vb+' {z} '+un+'。',qs:n+'還剩下幾'+un+'？',mq:g+'給了以後，'+n+'有幾'+un,wq:n+vb+'幾'+un,unit:un,l1:['原本','給的','給了以後'],l2:['給了以後',vb,'剩下']});
    T.push({id:'asrito',ctx:'利特族的郵差包包裡有 {x} 封信，在卡卡利科村收到 {y} 封，到了哈特諾村送出 {z} 封。',qs:'包包裡現在有幾封信？',mq:'收到信以後，包包裡有幾封',wq:'收到的比送出的多幾封',unit:'封',l1:['原本','收到','收到以後'],l2:['收到以後','送出','現在']});
    T.push({id:'asapple',ctx:'林克有 {x} 顆蘋果，又買了 {y} 顆，煮料理用掉 {z} 顆。',qs:'林克還剩下幾顆蘋果？',mq:'買了以後，林克有幾顆',wq:'林克用掉幾顆',unit:'顆',l1:['原本','買的','買了以後'],l2:['買了以後','用掉','剩下']})}
  else{
    T.push({id:'sause',ctx:n+'有 {x} '+un+it.it+'，'+vb+' {y} '+un+'，'+g+'又給'+n+' {z} '+un+'。',qs:n+'現在有幾'+un+'？',mq:vb+'以後，還剩下幾'+un,wq:g+'給了幾'+un,unit:un,l1:['原本',vb,'剩下'],l2:['剩下','又給的','現在']});
    T.push({id:'sacart',ctx:'馬車上有 {x} 人，到了村子下車 {y} 人，又上車 {z} 人。',qs:'現在馬車上有幾人？',mq:'下車以後，馬車上還有幾人',wq:'上車的比下車的少幾人',unit:'人',l1:['原本','下車','下車以後'],l2:['下車以後','上車','現在']});
    T.push({id:'sarupee',ctx:n+'有 {x} 元，買了一個 {y} 元的'+th[0]+'，'+g+'又給'+n+' {z} 元。',qs:n+'現在有幾元？',mq:'買了'+th[0]+'以後，還剩下幾元',wq:th[0]+'是幾元',unit:'元',l1:['原本的錢',th[0],'剩下'],l2:['剩下','又給的','現在']})}
  return pick(T)}
/* 併式選項：對的一個＋兩個常見的錯（加減用反、只算一步） */
function bingOpts(N,op1,op2,cmp){var right,c=[],L=[];
  function s(a,o1,b,o2,d){return a+' '+opS(o1)+' '+b+(o2?' '+opS(o2)+' '+d:'')+' = □'}
  function ev(a,o1,b,o2,d){var r=val(a,o1,b);if(r<0)return -1;if(!o2)return r;return val(r,o2,d)}
  if(cmp){right=s(N.x,'+',N.x,op1,N.y);c.push([N.x,op1,N.y]);c.push([N.x,'+',N.y,op1==='+'?'-':'+',N.x]);c.push([N.x,'+',N.x,op1==='+'?'-':'+',N.y])}
  else{right=s(N.x,op1,N.y,op2,N.z);var f1=op1==='+'?'-':'+',f2=op2==='+'?'-':'+';c.push([N.x,op1,N.y,f2,N.z]);c.push([N.x,f1,N.y,op2,N.z]);c.push([N.x,op1,N.y]);c.push([N.x,f1,N.y,f2,N.z])}
  c=shuf(c);var seen={};seen[right]=1;
  c.forEach(function(a){if(L.length>=2)return;var r=ev(a[0],a[1],a[2],a[3],a[4]);if(r<0||r>200||r===N.f)return;var t=s(a[0],a[1],a[2],a[3],a[4]);if(seen[t])return;seen[t]=1;L.push({t:t,ok:false})});
  if(L.length<1)return null;
  return {right:right,opts:shuf([{t:right,ok:true}].concat(L))}}
function u6base(sub){var op1,op2,cmp=false;
  if(sub===1){op1='+';op2='+';if(R()<.3){cmp=true}}
  else if(sub===2){op1='-';op2='-'}
  else{if(R()<.2){cmp=true;op1='-';op2='+'}else if(R()<.5){op1='+';op2='-'}else{op1='-';op2='+'}}
  var t=u6ctx(op1,op2,cmp),N=u6nums(op1,op2,cmp);if(!N)return null;
  var fv={x:N.x,y:N.y,z:N.z},ctx=fill(t.ctx,fv),s1,s2;
  if(cmp){s1=t.s1(N);s2=t.s2(N)}
  else{s1=pwStep(op1,N.x,N.y,t.l1,t.mq+'？',t.unit);s2=pwStep(op2,N.m,N.z,t.l2,t.qs,t.unit)}
  if(s1.ans!==N.m||s2.ans!==N.f)return null;
  return {t:t,N:N,ctx:ctx,s1:s1,s2:s2,op1:op1,op2:op2,cmp:cmp,sub:sub,nums:cmp?[N.x,N.y]:[N.x,N.y,N.z]}}
function u6(sub,bing){sub=sub||pick([1,2,3,3]);var B=null,k=0;while(!B&&k<20){B=u6base(sub);k++}if(!B)return null;
  var t=B.t,N=B.N,un=t.unit;
  var P={u:6,id:t.id,two:1,sub:'6-'+sub,ctx:B.ctx,qs:t.qs,ansQ:t.qs,unit:un,ans:N.f,mid:N.m,nums:B.nums,parts:[B.s1,B.s2],
    ask:{opts:shuf([{t:t.qs.replace(/？$/,''),ok:true},{t:t.mq,ok:false},{t:t.wq,ok:false}])},kind:B.s2.kind,unk:B.s2.unk,v:B.s2.v,lab:B.s2.lab,bar:B.s2.bar,eff:B.s2.eff,canon:B.s2.canon};
  P.steps=['ask','eq','calc','eq2','calc2','ans2'];
  if(bing===undefined)bing=R()<.4;
  if(bing){var bo=bingOpts(N,B.op1,B.op2,B.cmp);if(bo){P.bing={opts:bo.opts};P.bingS=bo.right;P.steps=['ask','eq','calc','eq2','calc2','bing2','ans2']}}
  P.why={ask:'題目最後一句問「'+t.qs+'」。「'+t.mq+'」是要先算的第一步，還不是最後的答案喔！',
    bing:'先算第一步 '+effTxt(B.s1.eff)+' = '+N.m+'，再'+(B.op2==='+'?'加上':'減掉')+'，從左邊算到右邊：'+(P.bingS||'').replace('□',String(N.f))+'。'};
  P.key='two|'+t.id+'|'+N.x+'|'+N.y+'|'+N.z;
  return P}
/* 單元 6 的思考題：林克只算了第一步（最常見）、第二步列錯、第二步算錯、都對 */
function thinkErr6(){var P=u6(undefined,false);if(!P)return null;var s1=P.parts[0],s2=P.parts[1],un=P.unit,ansU=un?' '+un:'',e1=s1.eff,e2=s2.eff;
  var l1=effTxt(e1)+' = '+P.mid,ek=pick(['mid','mid','mid','mid','op2','op2','calc','none']),lines,opts,why,linkAns,wa;
  var O={mid:{t:'只算了第一步，還沒算完',ok:false,k:'mid'},eq:{t:'第二步的算式列錯了',ok:false,k:'eq'},calc:{t:'算式對，可是算錯了',ok:false,k:'calc'},ok:{t:'其實都沒有錯',ok:false,k:'ok'}};
  function mk(right){return ['mid','eq','calc','ok'].map(function(k){return {t:O[k].t,ok:k===right,k:k}})}
  if(ek==='op2'){wa=e2.op==='+'?e2.a-e2.b:e2.a+e2.b;if(wa<0||wa>200||wa===P.ans||wa===P.mid)ek='mid'}
  if(ek==='calc'){wa=wrongCalc(e2.a,e2.op,e2.b,P.ans);if(wa===P.mid||wa<0||wa>200)ek='mid'}
  if(ek==='mid'){linkAns=P.mid;lines=[l1,'答：'+P.mid+ansU];opts=mk('mid');
    why='林克只算到第一步「'+s1.sq+'」。題目問的是「'+P.qs+'」，還要再算第二步：'+effTxt(e2)+' = '+P.ans+'。'}
  else if(ek==='op2'){linkAns=wa;lines=[l1,e2.a+' '+(e2.op==='+'?MI:'+')+' '+e2.b+' = '+wa,'答：'+wa+ansU];opts=mk('eq');
    why='第一步是對的。第二步要用'+(e2.op==='+'?'加法':'減法')+'：'+effTxt(e2)+' = '+P.ans+'。林克用反了。'}
  else if(ek==='calc'){linkAns=wa;lines=[l1,effTxt(e2)+' = '+wa,'答：'+wa+ansU];opts=mk('calc');
    why='兩個算式都列對了，可是第二步 '+effTxt(e2)+' 算成 '+wa+' 了。再算一次，是 '+P.ans+'。'}
  else{linkAns=P.ans;lines=[l1,effTxt(e2)+' = '+P.ans,'答：'+P.ans+ansU];opts=mk('ok');why='林克兩步都算對了，答案就是 '+P.ans+ansU+'。'}
  var Q={u:6,id:'e'+P.id,think:'err',two:1,ctx:P.ctx,qs:P.qs,ansQ:P.qs,unit:un,ans:P.ans,mid:P.mid,nums:P.nums,eff:e2,canon:'',kind:'two',
    err:{kind:ek,lines:lines,opts:shuf(opts),linkAns:linkAns},steps:['spot','ans'],linkAns:linkAns,_linkKind:ek==='mid'?'mid':'link'};
  Q.why={spot:why,ans:'題目問的是「'+P.qs+'」，兩步都算完，答案是 '+P.ans+ansU+'。'};
  Q.key='err|'+ek+'|'+P.key;return Q}
/* 單元 6 的選對的問句：石板上是併式，要選出跟它一樣意思的問句 */
function thinkQpick6(){var P=u6(undefined,true);if(!P||!P.bingS)return null;
  var Q={u:6,id:'q'+P.id,think:'qpick',two:1,hideQs:true,showEq:true,ctx:P.ctx,qs:P.qs,ansQ:P.qs,unit:P.unit,ans:P.ans,mid:P.mid,nums:P.nums,canon:P.bingS,eff:P.parts[1].eff,
    calc:{s:P.bingS,r:P.ans},steps:['qpick','calc','ans'],
    qpick:{opts:shuf(P.ask.opts.map(function(o){return {t:o.t,ok:o.ok}}))}};
  Q.why={qpick:'石板上的算式「'+P.bingS+'」有三個數，是兩步一起算到最後。「'+P.parts[0].sq.replace(/？$/,'')+'」只是第一步。正確的問句是「'+P.qs+'」。',
    calc:'先算 '+effTxt(P.parts[0].eff)+' = '+P.mid+'，再算 '+effTxt(P.parts[1].eff)+'。',ans:'題目問的是「'+P.qs+'」，答案是 '+P.ans+(P.unit?' '+P.unit:'')+'。'};
  Q.key='qpick|'+P.key;return Q}

/* ---------- 單元 7：乘法（一）（7-1 幾的幾倍、7-2 2和5的乘法、7-3 4的乘法、7-4 8的乘法、7-5 乘法的應用） ----------
   只練 2、4、5、8 的乘法（乘到 10）。先用加法看出「幾的幾倍」，再寫 □ × □ = □。3、6、7、9 的乘法表是第九單元，這裡不教。 */
var TABS=[2,4,5,8];
function fact(opt){opt=opt||{};var a=opt.a||pick(TABS),b,bag=[2,3,4,5,6,7,8,9,10,10];
  if(opt.b!=null)b=opt.b;else if(R()<.04&&!opt.minB)b=1;else b=pick(bag);
  if(opt.minB)b=Math.max(b,opt.minB);if(opt.noSame&&a===b)b=a===10?8:pick([3,6,7,9,10].filter(function(x){return x!==a}));
  return {a:a,b:b,p:a*b}}
function addRep(a,n){return Array(n).fill(a).join(' + ')+' = '+BOX}
function addRepS(a,n){return n<=6?addRep(a,n):a+' + '+a+' + … + '+a+'（一共 '+n+' 個 '+a+'） = '+BOX}
function mulS(a,b){return a+' × '+b+' = '+BOX}
function mulOpts(a,b,wantAlt){var ans=a*b,right={x:a,op:'×',y:b,z:null,s:mulS(a,b),ok:true,canon:true},alt={x:b,op:'×',y:a,z:null,s:mulS(b,a),ok:true,alt:true};
  var wb=b<10?b+1:b-1,wa=a===2?4:a===4?2:a===5?8:5;
  var wrongs=[{x:a,op:'+',y:b,z:null,s:a+' + '+b+' = '+BOX,ok:false},{x:a,op:'×',y:wb,z:null,s:mulS(a,wb),ok:false},{x:a,op:'×',y:a,z:null,s:mulS(a,a),ok:false},{x:b,op:'×',y:b,z:null,s:mulS(b,b),ok:false},{x:wa,op:'×',y:b,z:null,s:mulS(wa,b),ok:false}];
  wrongs=wrongs.filter(function(e){var v=e.op==='×'?e.x*e.y:e.x+e.y;return v!==ans&&e.s!==right.s&&e.s!==alt.s});
  var out=[right];if(a!==b&&(wantAlt||(wantAlt!==false&&R()<.65)))out.push(alt);
  wrongs=shuf(wrongs);var seen={};out.forEach(function(e){seen[e.s]=1});
  wrongs.forEach(function(e){if(out.length>=4||seen[e.s])return;seen[e.s]=1;out.push(e)});
  return shuf(out)}
function addVal(s){if(/一共/.test(s)){var m=s.match(/一共 (\d+) 個 (\d+)/);return m?(+m[2])*(+m[1]):-1}
  if(!/…/.test(s)&&s.split('+').length===2){var n=(s.match(/\d+/g)||[]).map(Number);return n[0]+n[1]}
  if(/…/.test(s)){var m2=s.match(/^(\d+) .*一共 (\d+)/);return m2?(+m2[1])*(+m2[2]):-1}
  return s.split('=')[0].split('+').map(function(x){return +x.trim()}).filter(function(x){return x===x}).reduce(function(p,c){return p+c},0)}
function addOpts(a,b){ /* b 個 a。陷阱：把組數加組數次（4 隻手加成 4+4+4+4，不是手指 5+5+5+5） */
  var right=addRepS(a,b),ans=a*b,L=[{t:right,s:right,ok:true,canon:true,calc:right,r:ans}];
  var traps=[addRepS(b,b),a+' + '+b+' = '+BOX];
  if(b>2)traps.push(addRepS(a,b-1));else traps.push(addRepS(a,b+1));
  if(a!==b)traps.push(addRepS(b,a));
  var seen={};seen[right]=1;
  traps.forEach(function(s){if(L.length>=4||seen[s])return;var wr=addVal(s);if(wr===ans)return;seen[s]=1;L.push({t:s,s:s,ok:false,calc:s,r:wr})});
  return shuf(L)}

/* 情境庫：Zelda 風、原創用詞。a=一組有幾個（被乘數），b=有幾組（乘數） */
var U7IT=[
  {g:'克洛格',one:'一隻手',per:'根手指',fix:5,em:'🖐️',unit:'根',what:'手指',grp:'隻手',box:'手'},
  {g:'小車',one:'一輛小車',per:'個輪子',em:'🛞',unit:'個',what:'輪子',grp:'輛小車',box:'車',fix:[2,4]},
  {g:'盾牌',one:'一面格魯德盾牌',per:'顆寶珠',em:'💎',unit:'顆',what:'寶珠',grp:'面盾牌',box:'盾'},
  {g:'箭筒',one:'一個箭筒',per:'枝箭',em:'🏹',unit:'枝',what:'箭',grp:'個箭筒',box:'筒'},
  {g:'壺',one:'一個壺',per:'顆蘋果',em:'🍎',unit:'顆',what:'蘋果',grp:'個壺',box:'壺'},
  {g:'花圃',one:'一畦沙丘花圃',per:'朵花',em:'🌼',unit:'朵',what:'花',grp:'畦花圃',box:'畦'},
  {g:'石桌',one:'一張石桌',per:'張椅子',em:'🪑',unit:'張',what:'椅子',grp:'張石桌',box:'桌'},
  {g:'小車座位',one:'一輛競技場小車',per:'個人',em:'🦊',unit:'人',what:'人',grp:'輛小車',box:'車'},
  {g:'木箱',one:'一個木箱',per:'罐武器油',em:'🧴',unit:'罐',what:'武器油',grp:'個木箱',box:'箱'},
  {g:'駱駝',one:'一隻駱駝',per:'個水袋',em:'💧',unit:'個',what:'水袋',grp:'隻駱駝',box:'駱駝'},
  {g:'攤位',one:'一個市集攤位',per:'顆盧比',em:'💚',unit:'顆',what:'盧比',grp:'個攤位',box:'攤'},
  {g:'旗子',one:'一排旗子',per:'面旗',em:'🚩',unit:'面',what:'旗子',grp:'排旗子',box:'排'},
  {g:'盤子',one:'一盤烤蘑菇',per:'朵蘑菇',em:'🍄',unit:'朵',what:'蘑菇',grp:'盤烤蘑菇',box:'盤'},
  {g:'襪子',one:'一雙靴子',per:'隻',em:'🥾',unit:'隻',what:'靴子',grp:'雙靴子',box:'雙',fix:2},
  {g:'燈籠',one:'一盞燈籠',per:'根蠟燭',em:'🕯️',unit:'根',what:'蠟燭',grp:'盞燈籠',box:'盞'}
];
/* fix：一組的數量是固定的（一雙靴子一定是 2 隻、一隻手一定是 5 根手指、一輛小車 2 或 4 個輪子），只能配對應的 a */
function u7ok(it,a){return it.fix==null||(Array.isArray(it.fix)?it.fix.indexOf(a)>=0:it.fix===a)}
function u7item(a){var L=a==null?U7IT:U7IT.filter(function(it){return u7ok(it,a)});return pick(L.length?L:U7IT)}
function u7fact(opt){ /* 先決定一組有幾個 a，再挑跟 a 搭得起來的情境 */
  var F=fact(opt);return {a:F.a,b:F.b,p:F.p,it:u7item(F.a)}}
function u7oneQ(it){return it.one+'有幾'+it.unit+(it.one.indexOf(it.what)>=0||it.unit===it.what?'':it.what)}
function u7who(){return pick(['林克','薩爾達','Brie','格魯德族的姊姊','商隊的導遊'])}

function u7pic(it,a,b,cap){return {pic:'groups',em:it.em,v:{g:b,n:a,em:it.em},cap:cap||('1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box)}}

function u7pack(o){
  var P={u:7,id:o.id,sub:o.sub,kind:o.kind||'mul',unk:'p',ctx:o.ctx,qs:o.qs,ansQ:o.qs,unit:o.unit||'',ans:o.ans,nums:o.nums,steps:o.steps,v:o.v,pic:o.pic||null,em:o.em,cap:o.cap||'',
    ask:o.ask,eq:o.eq,calc:o.calc,bei:o.bei,canon:o.canon||'',eff:o.eff,why:o.why||{},key:o.key,two:o.two,parts:o.parts,mid:o.mid,bm:o.bm,bar:false};
  if(o.ansPre)P.ansPre=o.ansPre;
  P.key=P.key||(o.id+'|'+o.sub+'|'+(o.nums||[]).join(','));
  return P}

/* 7-1 選對的連加（含「加錯單位」的陷阱：4 隻手要加的是手指 5+5+5+5，不是 4+4+4+4） */
function u7addpick(){var it,a,b,trap,k=0;
  /* 固定幾個特別清楚的「單位陷阱」情境，再混一般組 */
  if(R()<.55){var T=pick([
    {it:U7IT[0],a:5,b:pick([3,4,5]),ctx:function(a,b){return '競技場旁邊，'+b+' 隻克洛格舉起手來，每隻手有 '+a+' 根手指。'},qs:'一共有幾根手指？',ask:['一共有幾根手指','有幾隻手','每隻手有幾根手指'],trap:'b',unit:'根'},
    {it:U7IT[1],a:2,b:pick([4,5,6,8]),ctx:function(a,b){return '格魯德小鎮門口停了 '+b+' 輛小車，每輛小車有 '+a+' 個輪子。'},qs:'一共有幾個輪子？',ask:['一共有幾個輪子','有幾輛小車','每輛小車有幾個輪子'],trap:'b',unit:'個'},
    {it:U7IT[2],a:5,b:pick([3,4,6]),ctx:function(a,b){return '牆上掛了 '+b+' 面格魯德盾牌，每面盾牌鑲了 '+a+' 顆寶珠。'},qs:'一共有幾顆寶珠？',ask:['一共有幾顆寶珠','有幾面盾牌','每面盾牌有幾顆寶珠'],trap:'b',unit:'顆'},
    {it:U7IT[13],a:2,b:pick([5,6,8,9]),ctx:function(a,b){return '洗衣繩上掛了 '+b+' 雙靴子，一雙有 '+a+' 隻。'},qs:'一共有幾隻靴子？',ask:['一共有幾隻靴子','有幾雙靴子','一雙有幾隻'],trap:'b',unit:'隻'}
  ]);it=T.it;a=T.a;b=T.b;trap=b;
    var ctx=T.ctx(a,b),qs=T.qs,unit=T.unit;
    var eq=addOpts(a,b,trap);
    var ask={opts:shuf(T.ask.map(function(t,i){return {t:t,ok:i===0}}))};
    var cap='1 '+(it.box)+'有 '+a+' '+unit+'，共 '+b+' '+it.box;
    return u7pack({id:'addpick',sub:'7-1',kind:'add',ctx:ctx,qs:qs,unit:unit,ans:a*b,nums:[a,b],steps:['ask','eq','calc','ans'],
      v:{g:b,n:a},pic:'groups',em:it.em,cap:cap,ask:ask,eq:{opts:eq},calc:{s:addRepS(a,b),r:a*b},canon:addRepS(a,b),eff:{a:a,op:'×',b:b},
      why:{ask:'題目最後一句問「'+qs+'」。要數的是'+it.what+'，不是'+it.grp+'的數量喔！',eq:'每'+it.one.replace(/^一/,'')+'有 '+a+' '+unit+'，有 '+b+' '+it.grp+'，要加 '+b+' 個 '+a+'：'+addRepS(a,b)+'。不要加成 '+addRepS(b,b)+'（那是在數幾'+it.grp+'，不是在數'+it.what+'）。',calc:calcTip(a,'×',b),ans:'一共有 '+(a*b)+' '+unit+'。'},
      key:'addpick|'+it.g+'|'+a+'|'+b})}
  var F=u7fact({minB:2,noSame:true});it=F.it;a=F.a;b=F.b;if(b>10)b=10;
  var ctx=u7who()+'看到 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。',qs='一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？';
  return u7pack({id:'addpick',sub:'7-1',kind:'add',ctx:ctx,qs:qs,unit:it.unit,ans:a*b,nums:[a,b],steps:['ask','eq','calc','ans'],
    v:{g:b,n:a},pic:'groups',em:it.em,cap:'1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box,
    ask:{opts:shuf([{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:true},{t:'有幾'+it.grp,ok:false},{t:u7oneQ(it),ok:false}])},
    eq:{opts:addOpts(a,b,b)},calc:{s:addRepS(a,b),r:a*b},canon:addRepS(a,b),eff:{a:a,op:'×',b:b},
    why:{ask:'題目問的是一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'。',eq:'有 '+b+' 組，一組有 '+a+' '+it.unit+'，要加 '+b+' 個 '+a+'：'+addRepS(a,b)+'。',calc:calcTip(a,'×',b)},
    key:'addpick|'+it.g+'|'+a+'|'+b})}

/* 7-1 對對看：「2 的 4 倍」對應 2+2+2+2 */
function u7beimatch(){var F=fact({minB:2});var a=F.a,b=F.b,who=u7who();
  var ctx=who+'在石板上寫了：「'+a+' 的 '+b+' 倍」。',qs=a+' 的 '+b+' 倍是多少？';
  var eq=addOpts(a,b,b);
  /* 再加一個「b 的 a 倍」當干擾（如果 a≠b） */
  return u7pack({id:'beimatch',sub:'7-1',kind:'bei',ctx:ctx,qs:qs,unit:'',ans:a*b,nums:[a,b],steps:['eq','calc','ans'],
    eq:{opts:eq},calc:{s:addRepS(a,b),r:a*b},canon:addRepS(a,b),eff:{a:a,op:'×',b:b},ansPre:'答：'+a+' 的 '+b+' 倍是',
    why:{eq:'「'+a+' 的 '+b+' 倍」就是把 '+a+' 加 '+b+' 次：'+addRepS(a,b)+'。不是 '+b+' 的 '+a+' 倍喔！',calc:calcTip(a,'×',b),ans:a+' 的 '+b+' 倍是 '+(a*b)+'。'},
    key:'beimatch|'+a+'|'+b})}

/* 7-1 引導：先寫加法，再選「有 □ 個，是 □ 的 □ 倍」，再寫總數 */
function u7beiguide(){var F=u7fact({minB:2,noSame:R()<.7}),it=F.it,a=F.a,b=F.b;
  var ctx=u7who()+'數了數，這裡有 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。',qs='一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？';
  var right='有 '+(a*b)+' '+it.unit+'，是 '+a+' 的 '+b+' 倍';
  var bei={opts:shuf([
    {t:right,ok:true},
    {t:'有 '+(a*b)+' '+it.unit+'，是 '+b+' 的 '+a+' 倍',ok:false},
    {t:'有 '+(a*b)+' '+it.unit+'，是 '+a+' 的 '+(a*b)+' 倍',ok:false},
    {t:'有 '+b+' '+it.unit+'，是 '+a+' 的 '+b+' 倍',ok:false}
  ].filter(function(o,i,arr){return arr.findIndex(function(x){return x.t===o.t})===i}))};
  if(bei.opts.filter(function(o){return o.ok}).length!==1)return null;
  return u7pack({id:'beiguide',sub:'7-1',kind:'bei',ctx:ctx,qs:qs,unit:it.unit,ans:a*b,nums:[a,b],steps:['ask','eq','calc','bei','ans'],
    v:{g:b,n:a},pic:'groups',em:it.em,cap:'1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box,
    ask:{opts:shuf([{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:true},{t:'有幾'+it.grp,ok:false},{t:u7oneQ(it),ok:false}])},
    eq:{opts:addOpts(a,b,b)},calc:{s:addRepS(a,b),r:a*b},canon:addRepS(a,b),eff:{a:a,op:'×',b:b},bei:bei,
    why:{ask:'題目問的是一共有幾個。',eq:'有 '+b+' 組，一組 '+a+' 個，把 '+a+' 加 '+b+' 次。',calc:calcTip(a,'×',b),
      bei:'一組有 '+a+' '+it.unit+'，有 '+b+' 組，所以一共有 '+(a*b)+' '+it.unit+'，是 '+a+' 的 '+b+' 倍。不是「'+b+' 的 '+a+' 倍」喔！'},
    key:'beiguide|'+it.g+'|'+a+'|'+b})}

function u7subOf(a){return a===2||a===5?'7-2':a===4?'7-3':a===8?'7-4':'7-5'}

/* 7-2～7-4 看圖寫 □ × □ = □（被乘數＝一組幾個，乘數＝有幾組） */
function u7mulpic(app){var F=u7fact({minB:2}),it=F.it,a=F.a,b=F.b,who=u7who();
  var ctx=app?(who+'來到格魯德小鎮。休息區裡有 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。'):(who+'看到 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。');
  var qs='一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？';
  var eq=mulOpts(a,b),bm=R()<.4;
  var whyEq='一組有 '+a+' '+it.unit+'，有 '+b+' 組，算式是 '+mulS(a,b)+'。'+(a!==b?a+' × '+b+' 和 '+b+' × '+a+' 的答案一樣。':'')+(bm?('（'+a+' 是被乘數，'+b+' 是乘數。）'):'');
  return u7pack({id:app?'app':'mulpic',sub:app?'7-5':u7subOf(a),kind:'mul',ctx:ctx,qs:qs,unit:it.unit,ans:a*b,nums:[a,b],steps:['ask','eq','calc','ans'],
    v:{g:b,n:a},pic:'groups',em:it.em,cap:'1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box,bm:bm,
    ask:{opts:shuf([{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:true},{t:'有幾'+it.grp,ok:false},{t:u7oneQ(it),ok:false}])},
    eq:{opts:eq},calc:{s:mulS(a,b),r:a*b},canon:mulS(a,b),eff:{a:a,op:'×',b:b},
    why:{ask:'題目問的是一共有幾個。',eq:whyEq,calc:calcTip(a,'×',b)},
    key:(app?'app':'mulpic')+'|'+it.g+'|'+a+'|'+b})}

/* 7-3 比較：4×9 比 4×8 多 □ 個 4，是多 □ */
function u7cmpmul(){var a=pick(TABS),hi=pick([5,6,7,8,9,10]),lo=hi-pick([1,1,1,2]);if(lo<2)lo=hi-1;
  var d=hi-lo,more=d*a;
  var ctx='林克在石板上算乘法：'+a+' × '+hi+' 和 '+a+' × '+lo+'。',qs=a+' × '+hi+' 比 '+a+' × '+lo+' 多多少？';
  var s1={sq:a+' × '+hi+' 比 '+a+' × '+lo+' 多幾個 '+a+'？',ans:d,unit:'個',ansQ:a+' × '+hi+' 比 '+a+' × '+lo+' 多幾個 '+a+'？',qs:a+' × '+hi+' 比 '+a+' × '+lo+' 多幾個 '+a+'？'};
  var s2={sq:'是多多少？',ans:more,unit:'',ansQ:'是多多少？',qs:'是多多少？'};
  return u7pack({id:'cmpmul',sub:u7subOf(a),kind:'cmpmul',ctx:ctx,qs:qs,unit:'',ans:more,nums:[a,hi,lo],steps:['ask','ans','ans2'],
    two:1,parts:[s1,s2],mid:d,ask:{opts:shuf([{t:a+' × '+hi+' 比 '+a+' × '+lo+' 多多少',ok:true},{t:a+' × '+hi+' 是多少',ok:false},{t:a+' × '+lo+' 是多少',ok:false}])},
    eff:{a:d,op:'×',b:a},canon:d+' × '+a+' = '+BOX,
    why:{ask:'題目問的是兩個算式相差多少，不是只要算其中一個。','ans':'乘數差 '+d+'，就是多 '+d+' 個 '+a+'。','ans2':'多 '+d+' 個 '+a+'，是多 '+(d*a)+'。'},
    key:'cmpmul|'+a+'|'+hi+'|'+lo})}

/* 7-4 交換律：2×8 和 8×2 答案一樣 */
function u7comm(){var F=fact({minB:2,noSame:true}),a=F.a,b=F.b;
  var ctx='林克先算了 '+a+' × '+b+' = '+(a*b)+'。',qs=b+' × '+a+' 是多少？';
  var eq=mulOpts(b,a,true);
  /* 確保  b×a 是 canon，a×b 是 alt */
  eq.forEach(function(e){e.canon=(e.x===b&&e.y===a&&e.op==='×');e.alt=(e.x===a&&e.y===b&&e.op==='×');if(e.canon||e.alt)e.ok=true});
  if(!eq.some(function(e){return e.canon}))eq.push({x:b,op:'×',y:a,z:null,s:mulS(b,a),ok:true,canon:true});
  return u7pack({id:'comm',sub:'7-4',kind:'mul',ctx:ctx,qs:qs,unit:'',ans:a*b,nums:[a,b],steps:['eq','calc','ans'],
    eq:{opts:shuf(eq)},calc:{s:mulS(b,a),r:a*b},canon:mulS(b,a),eff:{a:b,op:'×',b:a},ansPre:'答：'+b+' × '+a+' =',
    why:{eq:a+' × '+b+' 和 '+b+' × '+a+' 只是交換位置，答案都是 '+(a*b)+'。',calc:calcTip(b,'×',a),ans:b+' × '+a+' = '+(a*b)+'，和 '+a+' × '+b+' 一樣。'},
    key:'comm|'+a+'|'+b})}

/* 7-4／7-5 再多一組：先算已經有的，再加上一組 */
function u7plus1(){var F=u7fact({minB:2}),it=F.it,a=F.a,b=F.b;if(b>=10)b=9;
  var mid=a*b,fin=a*(b+1),who=u7who();
  var ctx=who+'數了數，倉庫裡有 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。後來又多了 1 '+it.grp+'。',qs='現在一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？';
  var s1eq=mulOpts(a,b,false),s2opts;
  var r2a={x:mid,op:'+',y:a,z:null,s:mid+' + '+a+' = '+BOX,ok:true,canon:true};
  var r2b={x:a,op:'×',y:b+1,z:null,s:mulS(a,b+1),ok:true,alt:true};
  var w2=[{x:mid,op:'+',y:1,z:null,s:mid+' + 1 = '+BOX,ok:false},{x:mid,op:'×',y:a,z:null,s:mid+' × '+a+' = '+BOX,ok:false},{x:b,op:'+',y:1,z:null,s:b+' + 1 = '+BOX,ok:false},{x:mid,op:'+',y:b,z:null,s:mid+' + '+b+' = '+BOX,ok:false}].filter(function(e){var v=val(e.x,e.op,e.y);return v!==fin&&v>=0});
  s2opts=shuf([r2a,r2b].concat(shuf(w2).slice(0,2)));
  var s1={sq:'本來的 '+b+' '+it.box+'，一共有幾'+it.unit+'？',ans:mid,eq:{opts:s1eq},canon:mulS(a,b),eff:{a:a,op:'×',b:b},kind:'mul',unk:'p',v:{g:b,n:a},unit:it.unit,why:{eq:'一組 '+a+' 個，有 '+b+' 組，用 '+mulS(a,b)+'。',calc:calcTip(a,'×',b)}};
  var s2={sq:'又多了 1 '+it.grp+'以後，現在一共有幾'+it.unit+'？',ans:fin,eq:{opts:s2opts},canon:mid+' + '+a+' = '+BOX,eff:{a:mid,op:'+',b:a},kind:'pw',unk:'T',v:{T:fin,a:mid,b:a},unit:it.unit,why:{eq:'第一步算出來的 '+mid+' 還要再加上 1 組的 '+a+' 個，也可以想成現在有 '+(b+1)+' 組：'+mulS(a,b+1)+'。',calc:calcTip(mid,'+',a)}};
  var P=u7pack({id:'plus1',sub:u7subOf(a),kind:'plus1',ctx:ctx,qs:qs,unit:it.unit,ans:fin,nums:[a,b,1],steps:['ask','eq','calc','eq2','calc2','ans2'],
    v:{g:b,n:a},pic:'groups',em:it.em,cap:'本來有 '+b+' '+it.box+'，1 '+it.box+'有 '+a+' '+it.unit,
    two:1,parts:[s1,s2],mid:mid,
    ask:{opts:shuf([{t:'現在一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:true},{t:'本來的 '+b+' '+it.box+'一共有幾'+it.unit,ok:false},{t:'後來又多了幾'+it.grp,ok:false}])},
    eff:s2.eff,canon:s2.canon,
    why:{ask:'題目問的是後來又多了 1 '+it.grp+'以後，「現在」一共有幾個。本來有幾個只是第一步。'},
    key:'plus1|'+it.g+'|'+a+'|'+b});
  return P}

function u7(){var t=pick(['addpick','addpick','beimatch','beiguide','beiguide','mulpic','mulpic','mulpic','app','app','cmpmul','comm','plus1','plus1']);
  var p=null,k=0,fn={addpick:u7addpick,beimatch:u7beimatch,beiguide:u7beiguide,mulpic:function(){return u7mulpic(false)},app:function(){return u7mulpic(true)},cmpmul:u7cmpmul,comm:u7comm,plus1:u7plus1}[t];
  while(!p&&k<12){try{p=fn()}catch(e){p=null}k++}
  return p}

function storyU7(){var F=u7fact({minB:2,noSame:true}),it=F.it,a=F.a,b=F.b,tot=a*b;
  var ctx=u7who()+'看到 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。';
  var P1={qs:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？',ansQ:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？',ans:tot,unit:it.unit,nums:[a,b],
    ask:{opts:shuf([{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:true},{t:'是 '+a+' 的幾倍',ok:false},{t:'有幾'+it.grp,ok:false}])},
    eq:{opts:mulOpts(a,b,false)},canon:mulS(a,b),eff:{a:a,op:'×',b:b},why:{eq:'一組 '+a+' 個，有 '+b+' 組，用乘法 '+mulS(a,b)+'。',calc:calcTip(a,'×',b)}};
  var P2={qs:'一共有 '+tot+' '+it.unit+'，是 '+a+' 的幾倍？',ansQ:'是 '+a+' 的幾倍？',ans:b,unit:'倍',nums:[a,b,tot],ansPre:'答：是 '+a+' 的',
    ask:{opts:shuf([{t:'是 '+a+' 的幾倍',ok:true},{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:false},{t:u7oneQ(it),ok:false}])},
    calc:{s:a+' 的 □ 倍是 '+tot,r:b},canon:mulS(a,b).replace(' = '+BOX,' 的倍數'),eff:{a:a,op:'×',b:b},
    why:{eq:'「是 '+a+' 的幾倍」問的是有幾組。',calc:tot+' 是 '+a+' 的 '+b+' 倍。'}};
  /* 有時先問幾倍、再問一共 */
  var parts,firstBei=R()<.45;
  if(firstBei){var t=P1;P1=P2;P2=t;P1.qs='是 '+a+' 的幾倍？';P1.ansQ=P1.qs;P1.ans=b;P1.unit='倍';P1.ansPre='答：是 '+a+' 的';
    P1.ask={opts:shuf([{t:'是 '+a+' 的幾倍',ok:true},{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:false},{t:'有幾'+it.grp,ok:false}])};
    P2.qs='一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？';P2.ansQ=P2.qs;P2.ans=tot;P2.unit=it.unit;P2.ansPre=undefined;
    P2.eq={opts:mulOpts(a,b,false)};P2.canon=mulS(a,b);P2.eff={a:a,op:'×',b:b};P2.calc=null}
  else {P1.calc=null}
  var P=packStory(7,'sbei',ctx,[partOf(P1),partOf(P2)],{pic:'groups'});
  P.v={g:b,n:a};P.em=it.em;P.cap='1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box;P.pic='groups';P.unit=it.unit;
  P.why={ask:'第一問和第二問問的不一樣：一個問一共幾個，一個問是幾的幾倍。'};
  return P}

function thinkErr7(){
  /* 最常見：連加加錯單位；其次把「幾的幾倍」說反；再多一組只算了第一步；乘法算錯；其實都對 */
  var ek=pick(['wrongadd','wrongadd','wrongadd','beiflip','mid','mid','calc','none']),Q,P,un,ansU,lines,opts,why,linkAns,wa;
  var O={wrongadd:{t:'把要加的數加錯了（加錯單位）',ok:false,k:'wrongadd'},beiflip:{t:'「幾的幾倍」說反了',ok:false,k:'beiflip'},mid:{t:'只算了第一步，還沒算完',ok:false,k:'mid'},
    calc:{t:'算式對，可是算錯了',ok:false,k:'calc'},ok:{t:'其實都沒有錯',ok:false,k:'ok'}};
  function mk(right){return ['wrongadd','beiflip','mid','calc','ok'].filter(function(k){return O[k]}).map(function(k){return {t:O[k].t,ok:k===right,k:k}})}
  if(ek==='wrongadd'||ek==='beiflip'||ek==='calc'||ek==='none'){
    var F=u7fact({minB:3,noSame:true}),it=F.it,a=F.a,b=F.b,tot=a*b;
    var ctx=u7who()+'看到 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。',qs='一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？';un=it.unit;ansU=un?' '+un:'';
    if(ek==='wrongadd'){var wr=b*b;if(wr===tot)wr=a*a;linkAns=wr;
      lines=[addRepS(b,b).replace(BOX,String(wr)),'答：'+wr+ansU];opts=mk('wrongadd');
      why='要加的是「一組有幾個」。一組有 '+a+' '+un+'，有 '+b+' 組，應該是 '+addRepS(a,b)+' = '+tot+'。林克加成 '+addRepS(b,b)+' 了。'}
    else if(ek==='beiflip'){linkAns=tot;
      lines=[addRepS(a,b)+' = '+tot,'有 '+tot+' '+un+'，是 '+b+' 的 '+a+' 倍','答：'+tot+ansU];opts=mk('beiflip');
      why='總數 '+tot+' 算對了，可是「幾的幾倍」說反了。一組有 '+a+' 個，有 '+b+' 組，是 '+a+' 的 '+b+' 倍，不是 '+b+' 的 '+a+' 倍。'}
    else if(ek==='calc'){wa=wrongCalc(a,'+',a,tot); /* reuse + wrongness then clamp */ wa=tot+(R()<.5?a:-a);if(wa===tot||wa<1)wa=tot+a;
      linkAns=wa;lines=[mulS(a,b).replace(BOX,String(wa)),'答：'+wa+ansU];opts=mk('calc');
      why='算式 '+mulS(a,b)+' 是對的，可是林克算成 '+wa+' 了。再算一次，是 '+tot+'。'}
    else{linkAns=tot;lines=[mulS(a,b).replace(BOX,String(tot)),'有 '+tot+' '+un+'，是 '+a+' 的 '+b+' 倍','答：'+tot+ansU];opts=mk('ok');
      why='林克都算對了，答案就是 '+tot+ansU+'，也是 '+a+' 的 '+b+' 倍。'}
    Q={u:7,id:'e7'+ek,think:'err',ctx:ctx,qs:qs,ansQ:qs,unit:un,ans:tot,nums:[a,b],eff:{a:a,op:'×',b:b},canon:mulS(a,b),kind:'mul',v:{g:b,n:a},pic:'groups',em:it.em,
      err:{kind:ek,lines:lines,opts:shuf(opts),linkAns:linkAns},steps:['spot','ans'],linkAns:linkAns,_linkKind:ek};
    Q.why={spot:why,ans:'題目問的是「'+qs+'」，答案是 '+tot+ansU+'。'};Q.key='err|'+ek+'|'+a+'|'+b;return Q}
  /* mid：再多一組，只寫了本來的總數 */
  P=u7plus1();if(!P)return null;un=P.unit;ansU=un?' '+un:'';
  linkAns=P.mid;lines=[mulS(P.nums[0],P.nums[1]).replace(BOX,String(P.mid)),'答：'+P.mid+ansU];opts=mk('mid');
  why='林克只算了本來的 '+P.nums[1]+' 組，得到 '+P.mid+'。題目問的是又多了 1 組以後「現在」一共有幾個，還要再加 1 組：'+P.mid+' + '+P.nums[0]+' = '+P.ans+'。';
  Q={u:7,id:'e7mid',think:'err',two:1,ctx:P.ctx,qs:P.qs,ansQ:P.qs,unit:un,ans:P.ans,mid:P.mid,nums:P.nums,eff:P.parts[1].eff,canon:'',kind:'plus1',
    v:P.v,pic:P.pic,em:P.em,cap:P.cap,err:{kind:'mid',lines:lines,opts:shuf(opts),linkAns:linkAns},steps:['spot','ans'],linkAns:linkAns,_linkKind:'mid'};
  Q.why={spot:why,ans:'題目問的是「'+P.qs+'」，兩步都算完，答案是 '+P.ans+ansU+'。'};Q.key='err|mid|'+P.key;return Q}

function thinkQpick7(){var P=u7mulpic(R()<.5);if(!P||!P.ask||!P.canon)return null;
  var right=(P.ask.opts.filter(function(o){return o.ok})[0]||{}).t,wrongs=P.ask.opts.filter(function(o){return !o.ok}).map(function(o){return o.t});
  if(!right||wrongs.length<2)return null;
  var Q={u:7,id:'q'+P.id,think:'qpick',hideQs:true,showEq:true,ctx:P.ctx,qs:P.qs,ansQ:P.qs,unit:P.unit,ans:P.ans,nums:P.nums,canon:P.canon,eff:P.eff,
    v:P.v,pic:P.pic,em:P.em,cap:P.cap,calc:{s:P.canon,r:P.ans},steps:['qpick','calc','ans'],
    qpick:{opts:shuf([{t:right,ok:true}].concat(wrongs.slice(0,2).map(function(s){return {t:s,ok:false}})))}};
  Q.why={qpick:'石板上的算式是「'+P.canon+'」，意思是一組有 '+P.eff.a+' 個，有 '+P.eff.b+' 組，要問一共有幾個。正確的問句是「'+right+'？」。',
    calc:calcTip(P.eff.a,'×',P.eff.b),ans:'題目問的是「'+P.qs+'」，答案是 '+P.ans+(P.unit?' '+P.unit:'')+'。'};
  Q.key='qpick|'+P.key;return Q}


/* ---------- 對外 ---------- */
var GEN={1:u1,2:function(){return u2(R()<.25)},3:function(){return u3(R()<.25)},4:u4,5:u5,6:function(){return u6()},7:function(){return u7()}};
function sp(s){return typeof s==='string'?s.replace(/([A-Za-z])([\u4e00-\u9fff])/g,'$1 $2').replace(/([\u4e00-\u9fff])([A-Za-z])/g,'$1 $2'):s}
function tidyOne(p){['ctx','qs','ansQ','sq'].forEach(function(k){if(p[k])p[k]=cwBuy(p[k])});if(p.why)for(var q in p.why)p.why[q]=cwBuy(p.why[q]);
  ['ctx','qs','ansQ','sq'].forEach(function(k){if(p[k])p[k]=sp(p[k])});if(p.ask)p.ask.opts.forEach(function(o){o.t=sp(o.t)});if(p.choice)p.choice.opts.forEach(function(o){o.t=sp(o.t)});if(p.ans&&p.ans.opts)p.ans.opts.forEach(function(o){o.t=sp(o.t)});
  p.ansQ=p.ansQ||p.qs;if(p.ansV)p.ansV=sp(p.ansV);if(p.why)for(var k in p.why)p.why[k]=sp(p.why[k]);if(p.lab)for(var j in p.lab)p.lab[j]=sp(p.lab[j]);
  if(p.extra)p.extra.opts.forEach(function(o){o.t=sp(o.t)});if(p.err){p.err.lines=p.err.lines.map(sp);p.err.opts.forEach(function(o){o.t=sp(o.t)})}if(p.qpick)p.qpick.opts.forEach(function(o){o.t=sp(o.t)});if(p.bing)p.bing.opts.forEach(function(o){o.t=sp(o.t)});if(p.bei)p.bei.opts.forEach(function(o){o.t=sp(o.t)});return p}
function tidy(p){tidyOne(p);if(p.parts)p.parts.forEach(tidyOne);return p}
function make(u){var p=null,k=0;while(!p&&k<20){p=GEN[u]();k++}return tidy(p)}
function round(units,n,avoid){units=(units||READY).filter(function(u){return GEN[u]});if(!units.length)units=READY;var out=[],seen={},bag=[],k=0;avoid=avoid||{};
  while(out.length<n&&k<200){k++;if(!bag.length)bag=shuf(units);var u=bag.pop(),p=make(u);if(!p||seen[p.key]||avoid[p.key])continue;
    var sameId=out.filter(function(x){return x.id===p.id}).length;if(sameId>=2&&k<150)continue;seen[p.key]=1;out.push(p)}
  /* 每 5 題混入 1～2 題思考題，多數仍是熟悉的一步驟試煉 */
  var thinkN=n>=5?(R()<.5?1:2):(n>=3?1:0),types=shuf(['story','extra','err','qpick']),used={},i,j,tp,typ,idx,tried;
  var order=shuf(out.map(function(_,i){return i}));
  for(j=0;j<thinkN&&j<order.length;j++){idx=order[j];tried=0;tp=null;
    while(!tp&&tried<16){typ=types[tried%types.length];if(used[typ]&&tried<types.length){tried++;continue}
      tp=thinkMake(out[idx].u,typ);if(tp&&(seen[tp.key]||avoid[tp.key]))tp=null;tried++}
    if(tp){used[tp.think]=1;seen[tp.key]=1;out[idx]=tp}}
  return out}
/* 答案檢查：回傳 'ok' | 'check'（填成驗算的結果） | 'given'（填成題目裡的數） | 'op'（用錯加減） | 'no' */
function ansKind(P,v,checked){v=+v;if(typeof P.ans!=='number')return 'no';if(v===P.ans)return 'ok';
  if(checked&&P.check&&v===P.check.res)return 'check';
  if(P.mid!=null&&v===P.mid)return 'mid';
  if((P.junk||[]).indexOf(v)>=0)return 'junk';
  if(P.linkAns!=null&&v===P.linkAns&&P.err&&P.err.kind==='checkans')return 'check';
  if(P.linkAns!=null&&v===P.linkAns&&P.err&&P.err.kind==='given')return 'given';
  if((P.nums||[]).indexOf(v)>=0)return 'given';
  if(P.eff){if(P.eff.op==='×'||P.eff.op==='*'){if(v===P.eff.a+P.eff.b)return 'op'}else{var w=P.eff.op==='+'?P.eff.a-P.eff.b:P.eff.a+P.eff.b;if(v===w)return 'op'}}
  return 'no'}
function ansHint(P,kind){var q='「'+(P.ansQ||P.qs)+'」';
  if(kind==='check')return '這是驗算的結果喔！驗算只是用來檢查的。題目問的是'+q+'，答案是你一開始算出來的那個數。';
  if(kind==='given')return '這個數是題目裡本來就有的喔！題目問的是'+q+'？';
  if(kind==='op')return (P.eff&&(P.eff.op==='×'||P.eff.op==='*'))?'想一想：幾個一樣多的組，要用乘法。題目問的是'+q+'。':'想一想：要用加法還是減法？題目問的是'+q+'。';
  if(kind==='mid'&&P.two)return '這是第一步算出來的數喔！還要再算第二步。題目問的是'+q+'。';
  if(kind==='mid')return '這是上一題的答案喔！這一題問的不一樣：'+q+'。';
  if(kind==='junk')return '這個數字這題用不到喔！題目問的是'+q+'。';
  return '再看一次上面算出來的數，題目問的是'+q+'。'}
function speakText(P){var t=P.ctx||'';
  if(P.think==='story'&&P.parts)t+='第一問，'+P.parts[0].qs+'第二問，'+P.parts[1].qs;
  else if(P.clues)t+=P.clues.map(function(c,i){return '第'+(i+1)+'條，'+c.t+'。'}).join('')+(P.qs||'');
  else if(P.think==='qpick')t+='石板上的算式是：'+(P.canon||'').replace('□','多少')+'。請選出正確的問句。';
  else t+=P.qs||'';
  if(P.think==='err'&&P.err)t+='林克的石板寫著：'+P.err.lines.join('，')+'。請找出林克哪裡錯了。';
  if(P.think==='extra')t+='有的數字這題用不到，要仔細看。';
  return t.replace(/□/g,'多少').replace(/−/g,'減').replace(/×/g,'乘').replace(/\+/g,'加').replace(/Brie/g,'布莉')}
var THINK=['story','extra','err','qpick'];
var api={setRand:setRand,UNITS:UNITS,READY:READY,THINK:THINK,make:make,thinkMake:thinkMake,round:round,eqTrue:eqTrue,eqStr:eqStr,eqEff:eqEff,allForms:allForms,ansKind:ansKind,ansHint:ansHint,
  calcTip:calcTip,effTxt:effTxt,riddleWhy:riddleWhy,clueOK:clueOK,speakText:speakText,GEN:GEN,MI:MI,BOX:BOX,opCh:opCh,_u:{u6:u6,u7:u7,u7addpick:u7addpick,u7beimatch:u7beimatch,u7beiguide:u7beiguide,u7mulpic:u7mulpic,u7cmpmul:u7cmpmul,u7comm:u7comm,u7plus1:u7plus1,thinkErr6:thinkErr6,thinkQpick6:thinkQpick6,thinkErr7:thinkErr7,thinkQpick7:thinkQpick7,storyU7:storyU7,bingOpts:bingOpts,build:build,ctxBuy:ctxBuy,ctxCmp:ctxCmp,ctxPW:ctxPW,ctxMon:ctxMon,tidy:tidy,u1:u1,u2:u2,u3:u3,u4:u4,u5:u5,riddle:riddle,thinkStory:thinkStory,thinkExtra:thinkExtra,thinkErr:thinkErr,thinkQpick:thinkQpick,packStory:packStory,partOf:partOf}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.QG=api;
})(this);
