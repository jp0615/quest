/* 試煉題目產生器（國小二上 單元 1～5 一步驟應用題、單元 6 加減兩步驟、單元 7 乘法（一）、8 時間、9 乘法（二）、10 面的大小比較）。瀏覽器：window.QG；Node：module.exports */
(function(root){
'use strict';
var R=Math.random;
function setRand(f){R=f||Math.random}
function ri(a,b){return a+Math.floor(R()*(b-a+1))}
function pick(a){return a[Math.floor(R()*a.length)]}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var MI='−',BOX='□';
var UNITS={1:{n:'200以內的數',r:'海拉魯平原',e:'🌾'},2:{n:'二位數的加減',r:'卡卡利科村',e:'🏮'},3:{n:'公分',r:'鼓隆城',e:'🌋'},4:{n:'加減應用',r:'哈特諾村',e:'🏡'},5:{n:'容量',r:'卓拉領地',e:'💧'},
  6:{n:'加減兩步驟',r:'利特村',e:'🪶'},7:{n:'乘法（一）',r:'格魯德小鎮',e:'🏜️'},8:{n:'時間',r:'海布拉地區',e:'❄️'},9:{n:'乘法（二）',r:'費羅尼地區',e:'🌴'},10:{n:'面的大小比較',r:'拉聶爾地區',e:'⛰️'}};
var READY=[1,2,3,4,5,6,7,8,9,10];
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
  if(u===9)return with9(storyU7);
  if(u===8||u===10)return null; /* 時間、面的大小：看圖題本身就要想，不另外出思考石板 */
  if(u===1)return storyU1();
  if(u===3)return storyTwo(3,'len');
  if(u===5)return storyTwo(5,'cup');
  return storyTwo(u,R()<.6?'join':'take')}

function thinkExtra(u){
  if(u===8||u===10)return null;
  var P=null,k=0,id;
  while(!P&&k<25){k++;P=GEN[u]();if(!P)continue;id=P.id;
    if(u===9&&id!=='mulpic'&&id!=='app'&&id!=='word9'){P=null;continue}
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
  if(u===9)return with9(thinkErr7);
  if(u===8||u===10)return null;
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
  if(u===9)return with9(thinkQpick7);
  if(u===8||u===10)return null;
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
var TABS=[2,4,5,8],MU=7;
function with9(fn){var t=TABS,m=MU;TABS=[3,6,7,9];MU=9;try{return fn()}finally{TABS=t;MU=m}}
function fact(opt){opt=opt||{};var a=opt.a||pick(TABS),b,bag=[2,3,4,5,6,7,8,9,10,10];
  if(opt.b!=null)b=opt.b;else if(R()<.04&&!opt.minB)b=1;else b=pick(bag);
  if(opt.minB)b=Math.max(b,opt.minB);if(opt.noSame&&a===b)b=a===10?8:pick([3,6,7,9,10].filter(function(x){return x!==a}));
  return {a:a,b:b,p:a*b}}
function addRep(a,n){return Array(n).fill(a).join(' + ')+' = '+BOX}
function addRepS(a,n){return n<=6?addRep(a,n):a+' + '+a+' + … + '+a+'（一共 '+n+' 個 '+a+'） = '+BOX}
function mulS(a,b){return a+' × '+b+' = '+BOX}
function mulOpts(a,b,wantAlt){var ans=a*b,right={x:a,op:'×',y:b,z:null,s:mulS(a,b),ok:true,canon:true},alt={x:b,op:'×',y:a,z:null,s:mulS(b,a),ok:true,alt:true};
  var wb=b<10?b+1:b-1,wa={2:4,4:2,5:8,8:5,3:6,6:3,7:9,9:7}[a]||5;
  var wrongs=[{x:a,op:'+',y:b,z:null,s:a+' + '+b+' = '+BOX,ok:false},{x:a,op:'×',y:wb,z:null,s:mulS(a,wb),ok:false},{x:a,op:'×',y:a,z:null,s:mulS(a,a),ok:false},{x:b,op:'×',y:b,z:null,s:mulS(b,b),ok:false},{x:wa,op:'×',y:b,z:null,s:mulS(wa,b),ok:false}];
  wrongs=wrongs.filter(function(e){var v=e.op==='×'?e.x*e.y:e.x+e.y;return v!==ans&&e.s!==right.s&&e.s!==alt.s});
  /* 只有「交換律」題兩種寫法都算對；應用題、看圖題照課本：一組有幾個 × 有幾組，寫反了要提醒 */
  var out=[right];if(a!==b){if(wantAlt===true)out.push(alt);else if(wantAlt!==false||R()<.6){alt.ok=false;alt.alt=false;alt.rev=true;out.push(alt)}}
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
  {g:'小車座位',one:'一輛競技場小車',per:'個人',em:'🦊',unit:'人',what:'人',grp:'輛小車',box:'車',max:4},
  {g:'木箱',one:'一個木箱',per:'罐武器油',em:'🧴',unit:'罐',what:'武器油',grp:'個木箱',box:'箱'},
  {g:'駱駝',one:'一隻駱駝',per:'個水袋',em:'💧',unit:'個',what:'水袋',grp:'隻駱駝',box:'駱駝'},
  {g:'攤位',one:'一個市集攤位',per:'顆盧比',em:'💚',unit:'顆',what:'盧比',grp:'個攤位',box:'攤'},
  {g:'旗子',one:'一排旗子',per:'面旗',em:'🚩',unit:'面',what:'旗子',grp:'排旗子',box:'排'},
  {g:'盤子',one:'一盤烤蘑菇',per:'朵蘑菇',em:'🍄',unit:'朵',what:'蘑菇',grp:'盤烤蘑菇',box:'盤'},
  {g:'襪子',one:'一雙靴子',per:'隻',em:'🥾',unit:'隻',what:'靴子',grp:'雙靴子',box:'雙',fix:2},
  {g:'燈籠',one:'一座燭台',per:'根蠟燭',em:'🕯️',unit:'根',what:'蠟燭',grp:'座燭台',box:'座'},
  {g:'布丁',one:'一盒布丁',per:'個布丁',em:'🍮',unit:'個',what:'布丁',grp:'盒布丁',box:'盒'},
  {g:'橘子',one:'一籃橘子',per:'顆橘子',em:'🍊',unit:'顆',what:'橘子',grp:'籃橘子',box:'籃'},
  {g:'湯圓',one:'一碗湯圓',per:'顆湯圓',em:'⚪',unit:'顆',what:'湯圓',grp:'碗湯圓',box:'碗'},
  {g:'手鍊',one:'一串手鍊',per:'顆藍珠子',em:'🔵',unit:'顆',what:'珠子',grp:'串手鍊',box:'串'}
];
/* fix：一組的數量是固定的（一雙靴子一定是 2 隻、一隻手一定是 5 根手指、一輛小車 2 或 4 個輪子），只能配對應的 a */
function u7ok(it,a){return (!it.max||a<=it.max)&&(it.fix==null||(Array.isArray(it.fix)?it.fix.indexOf(a)>=0:it.fix===a))}
function u7item(a){var L=U7IT.filter(function(it){return a==null||u7ok(it,a)});return pick(L)}
function u7fact(opt){ /* 先決定一組有幾個 a，再挑跟 a 搭得起來的情境 */
  var F=fact(opt);return {a:F.a,b:F.b,p:F.p,it:u7item(F.a)}}
function u7oneQ(it){return it.one+'有幾'+it.unit+(it.one.indexOf(it.what)>=0||it.unit===it.what?'':it.what)}
function u7who(){return pick(['林克','薩爾達','Brie','格魯德族的姊姊','商隊的導遊'])}

function u7pic(it,a,b,cap){return {pic:'groups',em:it.em,v:{g:b,n:a,em:it.em},cap:cap||('1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box)}}

function u7pack(o){
  var P={u:MU,id:o.id,sub:o.sub,kind:o.kind||'mul',unk:'p',ctx:o.ctx,qs:o.qs,ansQ:o.qs,unit:o.unit||'',ans:o.ans,nums:o.nums,steps:o.steps,v:o.v,pic:o.pic||null,em:o.em,cap:o.cap||'',
    ask:o.ask,eq:o.eq,calc:o.calc,bei:o.bei,canon:o.canon||'',eff:o.eff,why:o.why||{},key:o.key,two:o.two,parts:o.parts,mid:o.mid,bm:o.bm,bar:false};
  if(o.ansPre)P.ansPre=o.ansPre;
  P.key=P.key||(o.id+'|'+o.sub+'|'+(o.nums||[]).join(','));
  Object.defineProperty(P,'withFig',{value:function(f){P.fig=f;return P},enumerable:false});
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
  return u7pack({id:'beimatch',sub:MU===9?'9-5':'7-1',kind:'bei',ctx:ctx,qs:qs,unit:'',ans:a*b,nums:[a,b],steps:['eq','calc','ans'],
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
  return u7pack({id:'beiguide',sub:MU===9?'9-5':'7-1',kind:'bei',ctx:ctx,qs:qs,unit:it.unit,ans:a*b,nums:[a,b],steps:['ask','eq','calc','bei','ans'],
    v:{g:b,n:a},pic:'groups',em:it.em,cap:'1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box,
    ask:{opts:shuf([{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:true},{t:'有幾'+it.grp,ok:false},{t:u7oneQ(it),ok:false}])},
    eq:{opts:addOpts(a,b,b)},calc:{s:addRepS(a,b),r:a*b},canon:addRepS(a,b),eff:{a:a,op:'×',b:b},bei:bei,
    why:{ask:'題目問的是一共有幾個。',eq:'有 '+b+' 組，一組 '+a+' 個，把 '+a+' 加 '+b+' 次。',calc:calcTip(a,'×',b),
      bei:'一組有 '+a+' '+it.unit+'，有 '+b+' 組，所以一共有 '+(a*b)+' '+it.unit+'，是 '+a+' 的 '+b+' 倍。不是「'+b+' 的 '+a+' 倍」喔！'},
    key:'beiguide|'+it.g+'|'+a+'|'+b})}

function u7subOf(a){if(MU===9)return {3:'9-1',6:'9-2',7:'9-3',9:'9-4'}[a]||'9-5';return a===2||a===5?'7-2':a===4?'7-3':a===8?'7-4':'7-5'}

/* 7-2～7-4 看圖寫 □ × □ = □（被乘數＝一組幾個，乘數＝有幾組） */
function u7mulpic(app){var F=u7fact({minB:2}),it=F.it,a=F.a,b=F.b,who=u7who();
  var ctx=app?(who+(MU===9?'來到費羅尼雨林的市集。攤位上有 ':'來到格魯德小鎮。休息區裡有 ')+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。'):(who+'看到 '+b+' '+it.grp+'，'+it.one+'有 '+a+' '+it.per+'。');
  var qs='一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what)+'？';
  var eq=mulOpts(a,b),bm=R()<.4;
  var whyEq='一組有 '+a+' '+it.unit+'，有 '+b+' 組，算式是 '+mulS(a,b)+'。'+(a!==b?a+' × '+b+' 和 '+b+' × '+a+' 的答案一樣。':'')+(bm?('（'+a+' 是被乘數，'+b+' 是乘數。）'):'');
  if(a!==b)whyEq='一組有 '+a+' '+it.unit+'，有 '+b+' 組，算式是 '+mulS(a,b)+'。答案和 '+b+' × '+a+' 一樣大，可是算式要先寫「一組有幾個」。'+(bm?('（'+a+' 是被乘數，'+b+' 是乘數。）'):'');
  return u7pack({id:app?'app':'mulpic',sub:app?(MU+'-5'):u7subOf(a),kind:'mul',ctx:ctx,qs:qs,unit:it.unit,ans:a*b,nums:[a,b],steps:['ask','eq','calc','ans'],
    v:{g:b,n:a},pic:'groups',em:it.em,cap:'1 '+it.box+'有 '+a+' '+it.unit+'，共 '+b+' '+it.box,bm:bm,
    ask:{opts:shuf([{t:'一共有幾'+(it.unit===it.what?it.unit:it.unit+it.what),ok:true},{t:'有幾'+it.grp,ok:false},{t:u7oneQ(it),ok:false}])},
    eq:{opts:eq},calc:{s:mulS(a,b),r:a*b},canon:mulS(a,b),eff:{a:a,op:'×',b:b},
    why:{ask:'題目問的是一共有幾個。',eq:whyEq,calc:calcTip(a,'×',b)},
    key:(app?'app':'mulpic')+'|'+it.g+'|'+a+'|'+b})}

/* 7-3／9 比較：4×9 比 4×8 多（少）幾個 4，是多（少）多少。圖上一組一組排好，多出來的組框起來 */
function u7cmpmul(){var a=pick(TABS),hi=pick([4,5,6,7,8,9,10]),d=pick([1,1,2,2,2,3]),lo=hi-d,more=d*a,less=R()<.45,w=less?'少':'多';
  var big=a+' × '+hi,small=a+' × '+lo,A=less?small:big,B=less?big:small;
  var ctx='林克在石板上排了兩個算式：'+A+' 和 '+B+'。',qs=A+' 比 '+B+' '+w+'多少？';
  var q1=A+' 比 '+B+' '+w+'幾個 '+a+'？';
  var s1={sq:q1,ans:d,unit:'個',ansQ:q1,qs:q1,why:{ans:A.replace(' × ',' × ')+' 是 '+(less?lo:hi)+' 個 '+a+'，'+B+' 是 '+(less?hi:lo)+' 個 '+a+'，相差 '+hi+' − '+lo+' = '+d+' 個 '+a+'。'}};
  var eqs=[{x:a,op:'×',y:d,z:null,s:mulS(a,d),ok:true,canon:true}],seen={};seen[eqs[0].s]=1;
  [{x:a,op:'×',y:hi,z:null,s:mulS(a,hi),ok:false},{x:a,op:'+',y:d,z:null,s:a+' + '+d+' = '+BOX,ok:false},{x:hi,op:'-',y:lo,z:null,s:hi+' − '+lo+' = '+BOX,ok:false},{x:a,op:'×',y:lo,z:null,s:mulS(a,lo),ok:false}].forEach(function(e){if(eqs.length<4&&!seen[e.s]&&val(e.x,e.op,e.y)!==more){seen[e.s]=1;eqs.push(e)}});
  var sq2='是'+w+'多少';
  var s2={sq:sq2+'？',ans:more,unit:'',ansQ:'是'+w+'多少？',qs:'是'+w+'多少？',eq:{opts:shuf(eqs)},canon:mulS(a,d),eff:{a:a,op:'×',b:d},
    why:{eq:w+'了 '+d+' 個 '+a+'，就是 '+a+' × '+d+'。',calc:calcTip(a,'×',d),ans:'相差 '+d+' 個 '+a+'，是'+w+' '+more+'。'}};
  return u7pack({id:'cmpmul',sub:u7subOf(a),kind:'cmpmul',ctx:ctx,qs:qs,unit:'',ans:more,nums:[a,hi,lo],steps:['ask','ans','eq2','calc2','ans2'],
    two:1,parts:[s1,s2],mid:d,ask:{opts:shuf([{t:A+' 比 '+B+' '+w+'多少',ok:true},{t:big+' 是多少',ok:false},{t:small+' 是多少',ok:false}])},
    why:{ask:'題目問的是兩個算式相差多少，不是只要算其中一個。'},
    key:'cmpmul|'+MU+'|'+a+'|'+hi+'|'+lo+'|'+w}).withFig({t:'diff',a:a,hi:hi,lo:lo,A:A,B:B,less:less?1:0})}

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

function u7(){var t=pick(['addpick','addpick','beimatch','beiguide','beiguide','mulpic','mulpic','mulpic','app','app','cmpmul','cmpmul','comm','plus1','plus1','terms','times','whichmul']);
  var p=null,k=0,fn={addpick:u7addpick,beimatch:u7beimatch,beiguide:u7beiguide,mulpic:function(){return u7mulpic(false)},app:function(){return u7mulpic(true)},cmpmul:u7cmpmul,comm:u7comm,plus1:u7plus1,terms:mTerms,times:mTimes,whichmul:mWhich}[t];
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
  var P=packStory(MU,'sbei',ctx,[partOf(P1),partOf(P2)],{pic:'groups'});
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
    Q={u:MU,id:'e7'+ek,think:'err',ctx:ctx,qs:qs,ansQ:qs,unit:un,ans:tot,nums:[a,b],eff:{a:a,op:'×',b:b},canon:mulS(a,b),kind:'mul',v:{g:b,n:a},pic:'groups',em:it.em,
      err:{kind:ek,lines:lines,opts:shuf(opts),linkAns:linkAns},steps:['spot','ans'],linkAns:linkAns,_linkKind:ek};
    Q.why={spot:why,ans:'題目問的是「'+qs+'」，答案是 '+tot+ansU+'。'};Q.key='err|'+MU+'|'+ek+'|'+a+'|'+b;return Q}
  /* mid：再多一組，只寫了本來的總數 */
  P=u7plus1();if(!P)return null;un=P.unit;ansU=un?' '+un:'';
  linkAns=P.mid;lines=[mulS(P.nums[0],P.nums[1]).replace(BOX,String(P.mid)),'答：'+P.mid+ansU];opts=mk('mid');
  why='林克只算了本來的 '+P.nums[1]+' 組，得到 '+P.mid+'。題目問的是又多了 1 組以後「現在」一共有幾個，還要再加 1 組：'+P.mid+' + '+P.nums[0]+' = '+P.ans+'。';
  Q={u:MU,id:'e7mid',think:'err',two:1,ctx:P.ctx,qs:P.qs,ansQ:P.qs,unit:un,ans:P.ans,mid:P.mid,nums:P.nums,eff:P.parts[1].eff,canon:'',kind:'plus1',
    v:P.v,pic:P.pic,em:P.em,cap:P.cap,err:{kind:'mid',lines:lines,opts:shuf(opts),linkAns:linkAns},steps:['spot','ans'],linkAns:linkAns,_linkKind:'mid'};
  Q.why={spot:why,ans:'題目問的是「'+P.qs+'」，兩步都算完，答案是 '+P.ans+ansU+'。'};Q.key='err|mid|'+P.key;return Q}

function thinkQpick7(){var P=u7mulpic(R()<.5);if(!P||!P.ask||!P.canon)return null;
  var right=(P.ask.opts.filter(function(o){return o.ok})[0]||{}).t,wrongs=P.ask.opts.filter(function(o){return !o.ok}).map(function(o){return o.t});
  if(!right||wrongs.length<2)return null;
  var Q={u:MU,id:'q'+P.id,think:'qpick',hideQs:true,showEq:true,ctx:P.ctx,qs:P.qs,ansQ:P.qs,unit:P.unit,ans:P.ans,nums:P.nums,canon:P.canon,eff:P.eff,
    v:P.v,pic:P.pic,em:P.em,cap:P.cap,calc:{s:P.canon,r:P.ans},steps:['qpick','calc','ans'],
    qpick:{opts:shuf([{t:right,ok:true}].concat(wrongs.slice(0,2).map(function(s){return {t:s,ok:false}})))}};
  Q.why={qpick:'石板上的算式是「'+P.canon+'」，意思是一組有 '+P.eff.a+' 個，有 '+P.eff.b+' 組，要問一共有幾個。正確的問句是「'+right+'？」。',
    calc:calcTip(P.eff.a,'×',P.eff.b),ans:'題目問的是「'+P.qs+'」，答案是 '+P.ans+(P.unit?' '+P.unit:'')+'。'};
  Q.key='qpick|'+P.key;return Q}


/* ---------- 共用：看圖題／選擇題打包 ---------- */
function pk(o){
  var P={u:o.u,id:o.id,sub:o.sub,kind:o.kind||o.id,unk:'p',ctx:o.ctx||'',qs:o.qs,ansQ:o.qs,unit:o.unit||'',ans:o.ans,nums:o.nums||[],steps:o.steps||['ans'],why:o.why||{},bar:false,key:o.key};
  ['ansPre','ansQ','ansV','first','trapv','two','parts','which','mid','fig','ask','eq','calc','eff','canon','labels','say'].forEach(function(k){if(o[k]!=null)P[k]=o[k]});
  return P}
function cho(list,post){var ok=list.filter(function(o){return o.ok})[0];return {type:'choice',opts:shuf(list),post:post||'',v:ok.t}}
function choiceP(o,list){o.ans=cho(list,o.post);o.ansV=o.ans.v;return pk(o)}
/* 錯的數字 → 專屬提醒（不可以蓋到正確答案） */
function traps(ans,list){var r={};list.forEach(function(x){if(x[0]!==ans&&x[0]>=0&&r[x[0]]==null)r[x[0]]=x[1]});return r}
function wsel(list){var n=0,i;for(i=0;i<list.length;i++)n+=list[i][1];var r=R()*n;for(i=0;i<list.length;i++){r-=list[i][1];if(r<0)return list[i][0]}return list[0][0]}
function uniqT(list){var seen={};return list.filter(function(o){if(seen[o.t])return false;seen[o.t]=1;return true})}

/* ---------- 單元 7／9 共用：幾倍、被乘數乘數積、哪一個可以用這個算式 ---------- */
function mTimes(){var a=pick(TABS),b=ri(2,10),p=a*b;
  return pk({u:MU,id:'times',sub:u7subOf(a),ctx:'石板上寫著：'+a+' × '+b+' = '+p+'。',qs:p+' 是 '+a+' 的幾倍？',unit:'倍',ans:b,nums:[a,p],
    trapv:traps(b,[[a,'「'+a+' 的幾倍」問的是有幾個 '+a+'，看算式的乘數。'],[p,p+' 是全部，題目問的是幾倍。']]),
    why:{ans:a+' × '+b+' = '+p+'，就是 '+b+' 個 '+a+'，所以 '+p+' 是 '+a+' 的 '+b+' 倍。'},key:'times|'+a+'|'+b})}
function mTerms(){var a=pick(TABS),b=ri(2,10);if(b===a)b=a===10?2:a+1;var p=a*b;
  var w=pick([['被乘數',a,'「×」前面的數是被乘數（一組有幾個）。'],['乘數',b,'「×」後面的數是乘數（有幾組）。'],['積',p,'乘出來的答案叫作積。']]);
  var tv={};[[a,'那是被乘數喔。'],[b,'那是乘數喔。'],[p,'那是積喔。']].forEach(function(x){if(x[0]!==w[1])tv[x[0]]=x[1]+w[2]});
  return pk({u:MU,id:'terms',sub:u7subOf(a),ctx:'石板上寫著：'+a+' × '+b+' = '+p+'。',qs:'算式中的「'+w[0]+'」是多少？',ans:w[1],nums:[a,b,p],trapv:tv,why:{ans:w[2]},key:'terms|'+a+'|'+b+'|'+w[0]})}
var MTH=[['盤','壽司','個'],['盒','月餅','個'],['串','糖葫蘆','顆'],['籃','橘子','顆'],['袋','蘋果','顆'],['包','餅乾','片']];
function mWhich(){var a=pick(TABS),b=ri(2,9);if(b===a)b=a+1;var p=a*b,s=shuf(MTH),x=s[0],y=s[1],z=s[2];
  function tx(t,per,g){return g+' '+t[0]+t[1]+'，每'+t[0]+' '+per+' '+t[2]}
  return choiceP({u:MU,id:'whichmul',sub:u7subOf(a),ctx:'市集的攤位上擺了好多東西。',qs:'哪一個可以用 '+a+' × '+b+' = '+p+' 來表示？',nums:[a,b],
    why:{ans:a+' × '+b+' 是「一組有 '+a+' 個，有 '+b+' 組」。要找每一組 '+a+' 個、一共 '+b+' 組的。'},first:'先想：'+a+' × '+b+' 裡，哪個數是「一組有幾個」？',key:'whichmul|'+a+'|'+b+'|'+x[1]},
    [{t:tx(x,a,b),ok:true},{t:tx(y,b,a),ok:false},{t:tx(z,a,b+1),ok:false}])}

/* ---------- 單元 9：乘法（二）3、6、7、9 ---------- */
var W9=[
  {ctx:'哥哥有 {b} 盒巧克力，每盒有 {a} 顆。',qs:'哥哥一共有幾顆巧克力？',unit:'顆',g:'有幾盒巧克力',one:'每盒有幾顆'},
  {ctx:'教室裡有 {b} 個魚缸，每個魚缸裡有 {a} 條魚。',qs:'一共有幾條魚？',unit:'條',g:'有幾個魚缸',one:'每個魚缸有幾條魚'},
  {ctx:'老師買了 {b} 枝棒棒糖，每枝棒棒糖賣 {a} 元。',qs:'老師一共要付幾元？',unit:'元',g:'買了幾枝棒棒糖',one:'每枝棒棒糖賣幾元'},
  {ctx:'一支拔河隊伍要 {a} 個人，有 {b} 支隊伍參加比賽。',qs:'一共有幾個人參加比賽？',unit:'個人',g:'有幾支隊伍',one:'一支隊伍要幾個人'},
  {a:6,ctx:'一盒雞蛋有 6 顆，媽媽買了 {b} 盒。',qs:'一共有幾顆雞蛋？',unit:'顆',g:'買了幾盒雞蛋',one:'一盒雞蛋有幾顆'},
  {a:3,ctx:'一盒布丁有 3 個，林克買了 {b} 盒。',qs:'一共有幾個布丁？',unit:'個',g:'買了幾盒布丁',one:'一盒布丁有幾個'},
  {a:7,ctx:'一個星期有 7 天，薩爾達的旅行走了 {b} 個星期。',qs:'旅行一共走了幾天？',unit:'天',g:'走了幾個星期',one:'一個星期有幾天'},
  {a:7,ctx:'阿姨煮了 {b} 碗湯圓，每碗有 7 顆。',qs:'一共有幾顆湯圓？',unit:'顆',g:'有幾碗湯圓',one:'每碗有幾顆'},
  {a:9,ctx:'一串手鍊有 9 顆藍珠子，美美要做 {b} 串。',qs:'一共要幾顆藍珠子？',unit:'顆',g:'要做幾串手鍊',one:'一串手鍊有幾顆藍珠子'},
  {ctx:'攤販擺了 {b} 籃番茄，每籃有 {a} 個。',qs:'一共有幾個番茄？',unit:'個',g:'有幾籃番茄',one:'每籃有幾個'}
];
function word9(){var i=ri(0,W9.length-1),w=W9[i],a=w.a||pick(TABS),b=ri(2,9),v={a:a,b:b},tot=a*b;
  return pk({u:9,id:'word9',sub:'9-5',kind:'mul',ctx:fill(w.ctx,v),qs:w.qs,unit:w.unit,ans:tot,nums:[a,b],steps:['ask','eq','calc','ans'],
    ask:{opts:shuf([{t:w.qs.replace(/？$/,''),ok:true},{t:w.g,ok:false},{t:w.one,ok:false}])},eq:{opts:mulOpts(a,b,false)},calc:{s:mulS(a,b),r:tot},canon:mulS(a,b),eff:{a:a,op:'×',b:b},
    why:{ask:'題目最後一句問「'+w.qs+'」。',eq:'一組有 '+a+'，有 '+b+' 組，算式是 '+mulS(a,b)+'。題目先說哪個數不重要，算式要先寫「一組有幾個」。',calc:calcTip(a,'×',b)},key:'word9|'+i+'|'+a+'|'+b})}
/* 材料表（學習加油讚二） */
var RCP=[{n:'三明治',ing:[['吐司','片'],['培根','片'],['番茄切片','片'],['小黃瓜片','片']]},
  {n:'蘑菇串燒',ing:[['蘑菇','朵'],['青椒','片'],['肉','塊']]},
  {n:'水果盤',ing:[['草莓','顆'],['香蕉片','片'],['葡萄','顆']]}];
function recipe9(){var d=pick(RCP),am=shuf([2,3,4,5,6,7,9]),rows=d.ing.map(function(g,i){return [g[0],am[i],g[1]]}),k=ri(0,rows.length-1),r=rows[k],a=r[1],b=pick([3,6,7,9]),tot=a*b,who=pick(['林克','薩爾達','Brie']);
  var o2=rows[(k+1)%rows.length][1],ops=[{x:a,op:'×',y:b,z:null,s:mulS(a,b),ok:true,canon:true}],seen={};seen[ops[0].s]=1;
  [{x:b,op:'×',y:a,z:null,s:mulS(b,a),ok:false,rev:true},{x:o2,op:'×',y:b,z:null,s:mulS(o2,b),ok:false},{x:a,op:'+',y:b,z:null,s:a+' + '+b+' = '+BOX,ok:false}].forEach(function(e){if(!seen[e.s]){seen[e.s]=1;ops.push(e)}});
  var q=r[0]+'一共要準備幾'+r[2]+'？';
  return pk({u:9,id:'recipe',sub:'9-5',kind:'mul',ctx:who+'要做 '+b+' 份'+d.n+'。做 1 份要用的材料寫在表上。',qs:q,unit:r[2],ans:tot,nums:[a,b],steps:['ask','eq','calc','ans'],
    fig:{t:'recipe',title:d.n+'（1 份）',rows:rows},say:who+'要做 '+b+' 份'+d.n+'。做一份要用：'+rows.map(function(x){return x[0]+' '+x[1]+' '+x[2]}).join('，')+'。'+q,
    ask:{opts:shuf([{t:q.replace(/？$/,''),ok:true},{t:'1 份'+d.n+'要幾'+r[2]+r[0],ok:false},{t:'要做幾份'+d.n,ok:false}])},
    eq:{opts:shuf(ops)},calc:{s:mulS(a,b),r:tot},canon:mulS(a,b),eff:{a:a,op:'×',b:b},
    why:{ask:'題目最後一句問「'+q+'」。',eq:'先看表：1 份要 '+a+' '+r[2]+r[0]+'。做 '+b+' 份，就是 '+b+' 個 '+a+'：'+mulS(a,b)+'。',calc:calcTip(a,'×',b)},key:'recipe|'+d.n+'|'+r[0]+'|'+a+'|'+b})}
/* 蜘蛛小姐的襪子鋪（繪本） */
var LEGS=[['小陸龜',4],['蝴蝶',6],['蜘蛛',8],['瓢蟲',6],['小貓',4],['小鴨',2]];
function legs9(){var z=pick(LEGS),n=z[0],a=z[1],b=(a===3||a===6||a===7||a===9)?ri(2,9):pick([3,6,7,9]),tot=a*b;
  var q='蜘蛛小姐要織幾隻襪子？';
  return pk({u:9,id:'legs',sub:'9-5',kind:'mul',ctx:'蜘蛛小姐的襪子鋪接到訂單：'+b+' 隻'+n+'要訂襪子。每隻'+n+'有 '+a+' 隻腳，每隻腳穿 1 隻襪子。',qs:q,unit:'隻',ans:tot,nums:[a,b],steps:['ask','eq','calc','ans'],
    fig:{t:'socks',a:a,b:b,name:n},ask:{opts:shuf([{t:q.replace(/？$/,''),ok:true},{t:'有幾隻'+n+'要訂襪子',ok:false},{t:'每隻'+n+'有幾隻腳',ok:false}])},
    eq:{opts:mulOpts(a,b,false)},calc:{s:mulS(a,b),r:tot},canon:mulS(a,b),eff:{a:a,op:'×',b:b},
    why:{ask:'題目最後一句問「'+q+'」。',eq:'一隻'+n+'要 '+a+' 隻襪子，有 '+b+' 隻'+n+'：'+mulS(a,b)+'。',calc:calcTip(a,'×',b)},key:'legs|'+n+'|'+b})}
function tadpole9(){var n=ri(5,9);
  return choiceP({u:9,id:'tadpole',sub:'9-5',ctx:n+' 隻小蝌蚪也想穿襪子。可是小蝌蚪還沒有長腳。',qs:'蜘蛛小姐要替牠們織幾隻襪子？',nums:[n],
    why:{ans:'每隻小蝌蚪有 0 隻腳，'+n+' 個 0 加起來還是 0。'},first:'想一想：1 隻小蝌蚪有幾隻腳？',key:'tadpole|'+n},
    [{t:'0 隻',ok:true},{t:n+' 隻',ok:false},{t:(n*2)+' 隻',ok:false}])}
/* 乘法表 */
function table9(){var a=pick(TABS),k=ri(2,9),p=a*k;
  if(R()<.55){return pk({u:9,id:'table9',sub:u7subOf(a),ctx:a+' 的乘法表，有一格的答案不見了。',qs:a+' × '+k+' 是多少？',ans:p,nums:[a,k],
      fig:{t:'table',rows:[[a,k-1,(k-1)*a],[a,k,null],[a,k+1,(k+1)*a]]},eff:{a:a,op:'×',b:k},
      trapv:traps(p,[[(k-1)*a,'這是上一格的答案，'+a+' × '+k+' 要再多 1 個 '+a+'。'],[(k+1)*a,'這是下一格的答案喔，要少 1 個 '+a+'。']]),
      why:{ans:a+' × '+(k-1)+' = '+((k-1)*a)+'，再多 1 個 '+a+'：'+((k-1)*a)+' + '+a+' = '+p+'。'},key:'table9|p|'+a+'|'+k})}
  return pk({u:9,id:'table9',sub:u7subOf(a),ctx:'寶箱的密碼鎖寫著：'+a+' × □ = '+p+'。',qs:'□ 是多少？',ans:k,nums:[a,p],
      trapv:traps(k,[[p,p+' 是答案那一邊的數，要找的是幾個 '+a+' 會變成 '+p+'。']]),
      why:{ans:'背 '+a+' 的乘法：'+a+' × '+k+' = '+p+'，所以 □ 是 '+k+'。'},key:'table9|b|'+a+'|'+k})}
function U9(){return with9(function(){var f=wsel([[word9,6],[u7cmpmul,5],[function(){return u7mulpic(false)},2],[function(){return u7mulpic(true)},1],[u7plus1,2],[u7beiguide,1],[u7beimatch,1],
    [table9,2],[mTimes,1],[mTerms,1],[mWhich,1],[recipe9,2],[legs9,2],[tadpole9,.3]]),p=null,k=0;while(!p&&k<12){p=f();k++}return p})}
function u9(){return U9()}

/* ---------- 單元 8：時間（8-1 認識鐘面、8-2 報讀時刻、8-3 點數經過的時間） ----------
   照課本：短針＝時針、長針＝分針；經過幾小時只用整點，不跨過中午（到中午 12 時可以）。 */
var KN=['皮皮','美美','林克','薩爾達','Brie','小安','小美'];
var ACT=[['上午',6,7,'起床'],['上午',7,7,'出門上學'],['上午',9,10,'參觀消防局'],['上午',10,11,'到圖書館'],['下午',4,4,'放學'],['下午',4,5,'練鋼琴'],['晚上',6,7,'吃晚餐'],['晚上',8,9,'上床睡覺']];
function nextH(h){return h%12+1}
function ck(h,m,x){var o={h:h,m:m},k;for(k in x||{})o[k]=x[k];return o}
function fg(){return {t:'clock',list:[].slice.call(arguments)}}
function hourWhy(h,m){return m===0?'長針指著 12 是整點，短針指著 '+h+'，就是 '+h+' 時。':'短針走過 '+h+'、還沒走到 '+nextH(h)+'，所以是 '+h+' 時。'}
function minWhy(m){if(m===0)return '長針指著 12，是 0 分，也就是整點。';var k=Math.floor(m/5),r=m%5;
  if(!k)return '長針從 12 走了 '+m+' 小格，是 '+m+' 分。';
  return '長針從 12 走了 '+k+' 大格'+(r?'又 '+r+' 小格':'')+'。1 大格是 5 小格，5 × '+k+' = '+(5*k)+(r?'，再數 '+r+' 格是 '+m:'')+'，所以是 '+m+' 分。'}
function rmin(){return R()<.65?5*ri(1,11):ri(1,59)}
function readParts(h,m){
  var mt=m%5===0&&m>0?[[m/5,'長針指到 '+(m/5)+'，不是 '+(m/5)+' 分喔！每 1 大格是 5 分鐘。']]:[];mt.push([h,'那是短針指的。幾分要看長的那一支（分針）。']);
  return [{sq:'先看短針（時針）：是幾時？',ans:h,unit:'時',qs:'短針告訴我們是幾時？',ansQ:'是幾時？',why:{ans:hourWhy(h,m)},
      trapv:traps(h,[[nextH(h),'短針還沒走到 '+nextH(h)+' 喔！走過幾、還沒到下一個數，就是幾時。'],[Math.floor(m/5)||12,'那是長針指的數字。幾時要看短的那一支（時針）。']])},
    {sq:'再看長針（分針）：是幾分？',ans:m,unit:'分',qs:'長針告訴我們是幾分？',ansQ:'是幾分？',ansPre:'答：'+h+' 時',why:{ans:minWhy(m)},trapv:traps(m,mt)}]}
function read8(){var ac=pick(ACT),n=pick(KN),h=ri(ac[1],ac[2]),m=rmin(),q=n+'是'+ac[0]+'幾時幾分'+ac[3]+'的？';
  return pk({u:8,id:'read',sub:'8-2',two:1,parts:readParts(h,m),mid:h,ans:m,unit:'',ctx:n+ac[0]+ac[3]+'的時候，時鐘是這個樣子。',qs:q,steps:['ans','ans2'],labels:['看短針','看長針'],fig:fg(ck(h,m)),why:{},key:'read|'+h+'|'+m})}
function hour8(){var ac=pick(ACT),n=pick(KN),h=ri(ac[1],ac[2]),q=n+'是'+ac[0]+'幾時'+ac[3]+'的？';
  return pk({u:8,id:'hour',sub:'8-1',ctx:n+ac[0]+ac[3]+'的時候，時鐘是這個樣子。',qs:q,unit:'時',ans:h,fig:fg(ck(h,0)),trapv:traps(h,[[12,'12 是長針指的地方。幾時要看短的那一支（時針）。']]),why:{ans:hourWhy(h,0)},key:'hour|'+h+'|'+ac[3]})}
var FACE=[
  ['鐘面上比較短的那一支針叫作什麼？','時針',['分針','秒針'],'短針叫作時針，長針叫作分針。'],
  ['鐘面上比較長的那一支針叫作什麼？','分針',['時針','秒針'],'長針叫作分針，短針叫作時針。'],
  ['鐘面上一共有幾個大格？','12 個',['60 個','5 個'],'數字 1 到 12，一圈有 12 個大格。'],
  ['1 個大格裡面有幾個小格？','5 個',['10 個','12 個'],'數一數兩個數字中間：1 大格有 5 小格。'],
  ['分針走 1 圈，是走了幾個小格？','60 個',['12 個','100 個'],'一圈 12 大格，每 1 大格 5 小格，一共 60 小格。'],
  ['分針走 1 小格，是經過多久？','1 分鐘',['1 小時','5 分鐘'],'分針走 1 小格是經過 1 分鐘。'],
  ['時針走 1 大格，是經過多久？','1 小時',['1 分鐘','5 分鐘'],'時針走 1 大格是經過 1 小時。'],
  ['分針走 1 大格，是經過多久？','5 分鐘',['1 分鐘','1 小時'],'1 大格有 5 小格，分針走 1 大格是 5 分鐘。']];
function face8(){var i=ri(0,FACE.length-1),f=FACE[i];
  return choiceP({u:8,id:'face',sub:'8-1',ctx:'看看鐘面，想一想。',qs:f[0],fig:fg(ck(ri(1,12),pick([0,10,20,40,50]))),why:{ans:f[3]},first:'再看看鐘面上的針和格子喔！',key:'face|'+i},
    [{t:f[1],ok:true}].concat(f[2].map(function(t){return {t:t,ok:false}})))}
function num8(){var h=ri(1,12),n=ri(1,11),m=5*n;
  return pk({u:8,id:'num',sub:'8-2',ctx:'分針從 12 出發，現在指到鐘面上的數字 '+n+'。',qs:'這時候是幾分？',ans:m,unit:'分',ansPre:'答：'+h+' 時',fig:fg(ck(h,m)),
    trapv:traps(m,[[n,'指到 '+n+' 不是 '+n+' 分喔！每 1 大格是 5 分鐘，要數 '+n+' 個 5。']]),why:{ans:minWhy(m)},key:'num|'+h+'|'+n})}
function tick8(){var h=ri(1,11),m=R()<.5?5*ri(1,11):ri(1,45),big=m%5===0&&R()<.5;
  return pk({u:8,id:'tick',sub:'8-2',ctx:'現在是 '+h+' 時。分針從 12 開始走了 '+(big?(m/5)+' 大格。':m+' 小格。'),qs:'這時候是幾時幾分？',ans:m,unit:'分',ansPre:'答：'+h+' 時',fig:fg(ck(h,0,{cap:'出發前'})),
    trapv:traps(m,big?[[m/5,'走的是大格喔！1 大格是 5 分鐘。']]:[]),why:{ans:(big?'1 大格是 5 小格，':'')+minWhy(m)},first:'分針走 1 小格是 1 分鐘，走 1 大格是 5 分鐘。數數看！',key:'tick|'+h+'|'+m+'|'+(big?1:0)})}
function big8(){var n=ri(2,11),h=ri(1,11),m=5*n;
  return pk({u:8,id:'big',sub:'8-2',ctx:'分針從 12 開始，走了 '+n+' 大格（塗色的地方）。',qs:'也可以說分針走了幾小格？',ans:m,unit:'小格',fig:fg(ck(h,m,{sector:m})),
    trapv:traps(m,[[n,n+' 是大格的數量。1 大格裡面有 5 小格。']]),why:{ans:'1 大格有 5 小格，'+n+' 大格是 5 × '+n+' = '+m+' 小格。'},key:'big|'+n})}
function roll8(){var h=ri(1,11),m=R()<.6?59:58,s=60-m;
  return pk({u:8,id:'roll',sub:'8-2',two:1,mid:h+1,ans:0,ctx:'現在是 '+h+' 時 '+m+' 分，分針再走 '+s+' 小格。',qs:'這時候是幾時幾分？',steps:['ans','ans2'],labels:['幾時','幾分'],fig:fg(ck(h,m)),why:{},key:'roll|'+h+'|'+m,
    parts:[{sq:'分針走回 12 了，現在是幾時？',ans:h+1,unit:'時',qs:'現在是幾時？',why:{ans:'分針走滿一圈回到 12，時針也走到下一個數：'+h+' 時的下一個整點是 '+(h+1)+' 時。'},trapv:traps(h+1,[[h,'分針又走回 12 了，時針也走到下一個數字了喔。']])},
      {sq:'分針指著 12，是幾分？',ans:0,unit:'分',qs:'是幾分？',ansPre:'答：'+(h+1)+' 時',why:{ans:'走滿 60 小格就是下一個整點，是 0 分。我們不說「幾時 60 分」。'},trapv:traps(0,[[60,'我們不說幾時 60 分喔！走滿 60 小格就是下一個整點，是 0 分。'],[12,'12 是分針指的數字，整點是 0 分。']])}]})}
function tm(h,m){return h+' 時'+(m?' '+m+' 分':'')}
function dg(h,m){return h+':'+(m<10?'0':'')+m}
function digital8(){var h=ri(1,12),m=pick([3,4,5,6,8,10,15,20,30,40,45,50]),rev=R()<.5;
  var alt=[[h,m<10?m*10:(m%10===0?m/10:m+5)],[m<=12?m:nextH(h),m<=12?h:m],[nextH(h),m],[h,m%5===0?m/5:m+10]].filter(function(x){return !(x[0]===h&&x[1]===m)&&x[1]<60&&x[1]>=0});
  var list=uniqT([{t:rev?dg(h,m):tm(h,m),ok:true}].concat(shuf(alt).map(function(x){return {t:rev?dg(x[0],x[1]):tm(x[0],x[1]),ok:false}}))).slice(0,4);
  return choiceP({u:8,id:rev?'todigital':'digital',sub:'8-2',ctx:rev?'看看指針時鐘。':'看看數字鐘。',qs:rev?'數字鐘要顯示什麼，才是同一個時刻？':'數字鐘上是幾時幾分？',
    fig:rev?fg(ck(h,m)):{t:'digital',v:dg(h,m)},why:{ans:rev?hourWhy(h,m)+minWhy(m)+'數字鐘寫成 '+dg(h,m)+'。':'兩個點的左邊是幾時，右邊兩個數字是幾分。'+dg(h,m)+' 就是 '+tm(h,m)+'。'},first:rev?'先看短針是幾時，再看長針是幾分。':'兩個點的左邊是幾時，右邊是幾分。',key:(rev?'todigital|':'digital|')+h+'|'+m},list)}
var JIA=['甲','乙','丙'];
function pick8(){var h=ri(2,11),exact=R()<.5,m,list,q,why;
  if(exact){m=pick([5,10,20,25,35,40]);list=[[h,m,true],[h+1>12?1:h+1,m,false],[h,m===5?25:m-5,false]];var hh=m/5,mm=5*h;if(hh!==h&&mm<60)list[1]=[hh,mm,false];q='哪一個鐘面是 '+h+' 時 '+m+' 分？';why='先找短針走過 '+h+' 的，再看長針是不是走到 '+m+' 分（指著 '+(m/5)+'）。'}
  else{m=pick([10,15,20,25,30,35,40,45]);list=[[h,m,true],[h===1?12:h-1,m,false],[nextH(h),m,false]];q='哪一個鐘面是 '+h+' 時多？';why=h+' 時多，是短針走過 '+h+'、還沒走到 '+nextH(h)+'。'}
  list=shuf(list);var opts=list.map(function(x,i){return {t:JIA[i],ok:x[2],clock:{h:x[0],m:x[1]}}});
  var P=pk({u:8,id:'pickclock',sub:'8-2',ctx:'下面有 3 個時鐘。',qs:q,why:{ans:why},first:'先看短針在哪兩個數字中間。',key:'pickclock|'+(exact?1:0)+'|'+h+'|'+m});
  P.ans={type:'choice',opts:opts,post:''};P.ansV=opts.filter(function(o){return o.ok})[0].t;return P}
var EMIN=[['下午','下課','上課',3,3,[0],[5,10]],['晚上','開始刷牙','刷完牙',8,8,[0,10,30],[3,4,5]],['晚上','開始看故事書','看完故事書',7,8,[0,10,20],[15,20,30]],['上午','開始吃早餐','吃完早餐',7,7,[0,5,10],[15,20,25]],['下午','開始練鋼琴','練完鋼琴',4,5,[0,15,20],[25,30,35]]];
function emin8(){var i=ri(0,EMIN.length-1),e=EMIN[i],h=ri(e[3],e[4]),m1=pick(e[5]),d=pick(e[6]),m2=m1+d,n=pick(KN);
  var ctx=n+e[0]+' '+tm(h,m1)+e[1]+'，'+tm(h,m2)+e[2]+'。',q='經過了幾分鐘？';
  return pk({u:8,id:'elapmin',sub:'8-3',ctx:ctx,qs:q,ans:d,unit:'分鐘',nums:[m1,m2,h],fig:fg(ck(h,m1,{cap:e[1]}),ck(h,m2,{cap:e[2]})),
    trapv:m1&&d%5===0?traps(d,[[d/5,'那是大格的數量。1 大格是 5 分鐘。']]):(d%5===0?traps(d,[[d/5,'分針走了 '+(d/5)+' 大格，1 大格是 5 分鐘。']]):{}),
    why:{ans:'分針走 1 小格是 1 分鐘。從 '+m1+' 分走到 '+m2+' 分，走了 '+d+' 小格，是 '+d+' 分鐘。'},first:'數一數：分針從第一個鐘走到第二個鐘，走了幾小格？',key:'elapmin|'+i+'|'+h+'|'+m1+'|'+d})}
function hn(p,h){return (h===12&&p==='下午'?'中午':p)+' '+h+' 時'}
var EHR=[['運動會','上午',[8,9],'中午',[12,12]],['皮皮的爬山活動','上午',[7,8],'上午',[10,11]],['戲劇表演','下午',[6,7],'下午',[8,9]],['阿姨在動物園當義工','下午',[1,2],'下午',[4,5]],['園遊會','下午',[1,2],'下午',[3,6]]];
function ehr8(){var i=ri(0,EHR.length-1),e=EHR[i],s=ri(e[2][0],e[2][1]),t=ri(e[4][0],e[4][1]),d=t-s;
  var st=e[1]+' '+s+' 時',en=e[3]+' '+t+' 時';
  return pk({u:8,id:'elaph',sub:'8-3',ctx:e[0]+'從'+st+'開始，到'+en+'結束。',qs:'經過了幾小時？',ans:d,unit:'小時',nums:[s,t],fig:fg(ck(s,0,{cap:'開始'}),ck(t,0,{cap:'結束'})),
    why:{ans:'時針走 1 大格是 1 小時。從 '+s+' 走到 '+t+'，數一數是 '+d+' 大格，經過 '+d+' 小時。'},first:'看短針：從 '+s+' 走到 '+t+'，走了幾大格？',key:'elaph|'+i+'|'+s+'|'+t})}
var AFT=[['故事屋','開始播放影片','播完','下午',[2,4],[2,3]],['皮皮','開始看電影','電影演完','下午',[1,3],[2,3]],['爸爸','開始大掃除','打掃完','上午',[7,8],[2,3]],['媽媽','開始烤麵包','麵包出爐','上午',[8,9],[1,2]],['林克','從卡卡利科村出發','走到哈特諾村','下午',[1,3],[2,4]]];
function after8(){var i=ri(0,AFT.length-1),e=AFT[i],s=ri(e[4][0],e[4][1]),d=ri(e[5][0],e[5][1]),t=s+d;
  return pk({u:8,id:'after',sub:'8-3',ctx:e[0]+e[3]+' '+s+' 時'+e[1]+'，經過 '+d+' 小時以後'+e[2]+'。',qs:e[2]+'是'+e[3]+'幾時？',ans:t,unit:'時',ansPre:'答：'+e[3],nums:[s,d],fig:fg(ck(s,0,{cap:'開始'}),{q:1,cap:e[2]}),
    why:{ans:'時針從 '+s+' 再走 '+d+' 大格，就走到 '+t+'。'},first:'想一想：時針要從 '+s+' 往後走幾大格？',key:'after|'+i+'|'+s+'|'+d})}
var BEF=[['叔叔搭客運從高雄到臺中','到站下車','發車','下午',[5,8],[3,3]],['阿姨做蛋糕','做好蛋糕','開始做蛋糕','下午',[4,5],[2,3]],['姐姐去爬山','走到山頂','從山下出發','上午',[10,11],[2,3]],['Brie 看表演','看完表演','開始看表演','下午',[4,8],[2,3]]];
function before8(){var i=ri(0,BEF.length-1),e=BEF[i],t=ri(e[4][0],e[4][1]),d=ri(e[5][0],e[5][1]),s=t-d;
  return pk({u:8,id:'before',sub:'8-3',ctx:e[0]+'，花了 '+d+' 小時。'+e[1]+'的時候是'+e[3]+' '+t+' 時。',qs:e[2]+'是'+e[3]+'幾時？',ans:s,unit:'時',ansPre:'答：'+e[3],nums:[t,d],fig:fg({q:1,cap:e[2]},ck(t,0,{cap:e[1]})),
    trapv:traps(s,[[t+d,'問的是出發、開始的時刻，比結束早。時針要往回走！']]),why:{ans:'要找比較早的時刻：時針從 '+t+' 往回走 '+d+' 大格，是 '+s+'。'},first:'開始的時刻比結束早。時針要往前走，還是往回走？',key:'before|'+i+'|'+t+'|'+d})}
function intime8(){var h=pick([7,8,9]),g=pick([20,30,40,45]),d=pick([-15,-10,-5,5,10]),m=g+d,n=pick(KN),ok=d<0;
  return choiceP({u:8,id:'intime',sub:'8-2',ctx:'老師說上午 '+h+' 時 '+g+' 分坐遊覽車出發。'+n+'到學校的時候，時鐘是這個樣子。',qs:n+'來得及坐車嗎？',fig:fg(ck(h,m)),nums:[h,g],
    why:{ans:'時鐘是 '+h+' 時 '+m+' 分。'+(ok?m+' 分比 '+g+' 分早，還沒到出發時間。':m+' 分比 '+g+' 分晚，車子已經開走了。')},first:'先讀出時鐘是幾時幾分，再和 '+h+' 時 '+g+' 分比一比。',key:'intime|'+h+'|'+g+'|'+d},
    [{t:'來得及',ok:ok},{t:'來不及',ok:!ok}])}
function U8(){return wsel([[read8,7],[hour8,1],[face8,2],[num8,2],[tick8,2],[big8,1],[roll8,1],[digital8,2],[pick8,2],[emin8,3],[ehr8,3],[after8,2],[before8,1.5],[intime8,1]])()}
function u8(){return U8()}

/* ---------- 單元 10：面的大小比較（10-1 直接比較、10-2 間接比較） ---------- */
var BALLS10=[['籃球','basket'],['西瓜','melon'],['彈珠','marble'],['皮球','ball']];
var FLATS10=[['盒子','box'],['罐子','can'],['三角柱積木','prism'],['故事書','book']];
function plane10(){var no=R()<.6,b=shuf(BALLS10),f=shuf(FLATS10);
  var list=no?[{t:b[0][0],obj:b[0][1],ok:true}].concat(f.slice(0,3).map(function(x){return {t:x[0],obj:x[1],ok:false}}))
             :[{t:f[0][0],obj:f[0][1],ok:true}].concat(b.slice(0,3).map(function(x){return {t:x[0],obj:x[1],ok:false}}));
  var q=no?'哪一樣東西沒有平平的面？':'哪一樣東西有平面？';
  var P=pk({u:10,id:'plane',sub:'10-1',ctx:'摸摸看，像桌面那樣平平的面叫作平面。',qs:q,why:{ans:no?'球的表面都是彎彎、圓圓的，沒有平面。':'盒子、罐子的底、積木和書都有平平的面；球沒有。'},first:'用手想像摸摸看：哪裡是平平的？',key:'plane|'+(no?1:0)+'|'+list.map(function(x){return x.t}).join('')});
  P.ans={type:'choice',opts:shuf(list),post:''};P.ansV=list[0].t;return P}
function can10(){var w=pick(['罐子','茶葉罐','鼓']);
  return choiceP({u:10,id:'can',sub:'10-1',ctx:'這個圓柱形的'+w+'，有的面是平的，有的面不是平的。',qs:w+'的哪裡是平面？',fig:{t:'obj',v:'can'},why:{ans:'上面和下面是平平的圓形，是平面；旁邊彎彎的不是平面。'},first:'摸摸看：旁邊是彎的還是平的？',key:'can|'+w},
    [{t:'上面和下面',ok:true},{t:'旁邊彎彎的地方',ok:false},{t:'沒有一個面是平的',ok:false}])}
var DIR=[['毛巾','條'],['卡片','張'],['色紙','張'],['手帕','條'],['貼紙','張'],['退熱貼','片'],['地墊','塊']];
function direct10(){var d=pick(DIR),bw=ri(56,66),bh=ri(38,46),sc=[1,1.3,1.64],cols=shuf(['#ff9a6b','#8ecbff','#b9a4f0','#8fd67a','#ffd35c']),want=d[0]==='退熱貼'?pick([1,1,0,2]):pick([0,0,2,2,1]);
  var idx=shuf([0,1,2]),opts=idx.map(function(s,i){return {t:JIA[i],ok:s===want,rect:{w:Math.round(bw*sc[s]),h:Math.round(bh*sc[s]),c:cols[i]}}});
  var word=['最小','中號','最大'][want],q=want===1?'要拿「中號」（不是最大、也不是最小）的'+d[0]+'，要選哪一'+d[1]+'？':'哪一'+d[1]+d[0]+'的面'+word+'？';
  var P=pk({u:10,id:'direct',sub:'10-1',ctx:'3 '+d[1]+d[0]+'都攤平放好了。',qs:q,why:{ans:(want===1?'先找出最大的和最小的，剩下的那一'+d[1]+'就是中號。':'比一比哪一'+d[1]+'占的地方'+(want===2?'最多':'最少')+'。')},first:'把它們的大小一個一個比比看。',key:'direct|'+d[0]+'|'+idx.join('')+'|'+want+'|'+bw});
  P.ans={type:'choice',opts:opts,post:''};P.ansV=opts.filter(function(o){return o.ok})[0].t;return P}
function overlap10(){var c=shuf([['黃色','#ffd84d'],['藍色','#7fbdf5'],['橘色','#ff9a3d'],['綠色','#8fd67a'],['紫色','#b9a4f0']]),A=c[0],B=c[1],w=ri(150,190),h=ri(100,125),dw=ri(28,50),dh=ri(18,32),first=R()<.5;
  var big={w:w,h:h,c:A[1],n:A[0]},small={w:w-dw,h:h-dh,c:B[1],n:B[0]};
  return choiceP({u:10,id:'overlap',sub:'10-1',ctx:'把兩張紙疊在一起，左邊和下面都對齊。',qs:'哪一張紙的面比較大？',fig:{t:'overlap',big:big,small:small},why:{ans:'疊起來以後，'+A[0]+'紙還有露出來的地方，所以'+A[0]+'紙的面比較大。'},first:'哪一張紙有露出來、蓋不住的地方？',key:'overlap|'+A[0]+B[0]+'|'+w+'|'+h},
    first?[{t:A[0]+'紙',ok:true},{t:B[0]+'紙',ok:false},{t:'一樣大',ok:false}]:[{t:B[0]+'紙',ok:false},{t:A[0]+'紙',ok:true},{t:'一樣大',ok:false}])}
function method10(){var i=ri(0,1);
  var v=i===0?{ctx:'美美有一張黃色的紙和一張橘色的紙，看起來差不多大。',qs:'怎麼比哪一張的面比較大，最清楚？',o:[['把兩張紙疊起來、邊邊對齊',true],['看哪一張的顏色比較深',false],['拿起來比哪一張比較重',false]],w:'直接比較：疊在一起、對齊邊邊，看哪一張有多出來。'}
            :{ctx:'小狗卡片和小貓卡片都黏在牆上，拿不下來、不能疊在一起。',qs:'可以怎麼比哪一張的面比較大？',o:[['用描圖紙描下一張，再拿去和另一張比',true],['看哪一張的圖案比較可愛',false],['比哪一張貼得比較高',false]],w:'不能直接疊的時候，可以先描下來，或用一樣大的小方格排排看。'};
  return choiceP({u:10,id:'method',sub:i?'10-2':'10-1',ctx:v.ctx,qs:v.qs,why:{ans:v.w},first:'面的大小，是看占的地方有多大喔。',key:'method|'+i},v.o.map(function(x){return {t:x[0],ok:x[1]}}))}
/* 方格圖形：在 5×4 的範圍裡長出 n 格相連的圖形 */
function blobCells(n){var W=5,H=4,set={},L=[[ri(0,W-1),ri(0,H-1)]];set[L[0]]=1;
  while(L.length<n){var c=pick(L),d=pick([[1,0],[-1,0],[0,1],[0,-1]]),x=c[0]+d[0],y=c[1]+d[1];if(x<0||y<0||x>=W||y>=H||set[[x,y]])continue;set[[x,y]]=1;L.push([x,y])}
  return L}
var SHC=['#8fd67a','#7fbdf5','#f5a3b8'];
function gridFig(ns){return {t:'grid',shapes:ns.map(function(n,i){return {l:JIA[i],c:SHC[i],cells:blobCells(n)}})}}
function count10(){var n1=ri(4,12),n2=R()<.15?n1:ri(4,12);while(n2===n1&&R()<.85)n2=ri(4,12);var f=gridFig([n1,n2]),right=n1>n2?'甲圖':n2>n1?'乙圖':'一樣大';
  return pk({u:10,id:'count2',sub:'10-2',two:1,mid:n1,ans:n2,unit:'格',ctx:'甲圖和乙圖都畫在一樣大的方格上。',qs:'甲圖和乙圖，哪一個的面比較大？',steps:['ans','ans2','which'],labels:['數甲圖','數乙圖','比一比'],fig:f,why:{},key:'count2|'+n1+'|'+n2+'|'+f.shapes[0].cells.join(';'),
    parts:[{sq:'數一數：甲圖和幾格一樣大？',ans:n1,unit:'格',qs:'甲圖和幾格一樣大？',why:{ans:'甲圖塗色的格子，一排一排數，是 '+n1+' 格。'}},
           {sq:'數一數：乙圖和幾格一樣大？',ans:n2,unit:'格',qs:'乙圖和幾格一樣大？',why:{ans:'乙圖塗色的格子，一排一排數，是 '+n2+' 格。'},trapv:traps(n2,[[n1,'這是甲圖的格數喔！現在要數乙圖。']])}],
    which:{q:'哪一個圖的面比較大？',why:'格子一樣大，格數多的面比較大。甲 '+n1+' 格、乙 '+n2+' 格。',opts:[{t:'甲圖',ok:right==='甲圖'},{t:'乙圖',ok:right==='乙圖'},{t:'一樣大',ok:right==='一樣大'}]}})}
function big3_10(){var ns=shuf([4,5,6,7,8,9,10,11,12]).slice(0,3),most=R()<.6,t=most?Math.max.apply(null,ns):Math.min.apply(null,ns),f=gridFig(ns);
  return choiceP({u:10,id:'big3',sub:'10-2',ctx:'甲、乙、丙 3 個圖都畫在一樣大的方格上。',qs:'哪一個圖的面'+(most?'最大':'最小')+'？',fig:f,why:{ans:'數一數：甲 '+ns[0]+' 格、乙 '+ns[1]+' 格、丙 '+ns[2]+' 格。'},first:'每一個圖都數一數有幾格。',key:'big3|'+ns.join(',')+'|'+(most?1:0)},
    ns.map(function(n,i){return {t:JIA[i]+'圖',ok:n===t}}))}
function count1_10(){var n=ri(6,13),f=gridFig([n]);
  return pk({u:10,id:'count1',sub:'10-2',ctx:'用一樣大的小磁磚，把甲圖鋪滿。',qs:'甲圖的面和幾個小磁磚一樣大？',ans:n,unit:'個',fig:f,why:{ans:'一排一排數塗色的格子，一共 '+n+' 個。'},first:'一排一排慢慢數，數過的不要再數。',key:'count1|'+n+'|'+f.shapes[0].cells.join(';')})}
function unitsz10(){var a=pick([4,6]),b=a+pick([2,3]),who=shuf(['皮皮','美美']);
  return choiceP({u:10,id:'unitsize',sub:'10-2',ctx:who[0]+'用大方格排甲卡片，排了 '+a+' 個；'+who[1]+'用小方格排乙卡片，排了 '+b+' 個。',qs:'可以直接說乙卡片的面比較大嗎？',fig:{t:'unitsize',a:a,b:b},
    why:{ans:'格子不一樣大，數字就不能直接比。要用一樣大的格子排，才能比。'},first:'看看圖：兩種格子一樣大嗎？',key:'unitsize|'+a+'|'+b+'|'+who[0]},
    [{t:'不可以，兩種格子不一樣大',ok:true},{t:'可以，因為 '+b+' 比 '+a+' 大',ok:false},{t:'可以，格子多的就是比較大',ok:false}])}
function brick10(){var n=2*ri(2,6),m=ri(2,7),half=n/2,who=shuf(['皮皮','美美']),A=who[0],B=who[1],right=half>m?A:m>half?B:'一樣大';
  return pk({u:10,id:'brick',sub:'10-2',ctx:'2 個長方形壁磚和 1 個正方形壁磚一樣大。'+A+'用 '+n+' 個長方形壁磚排成一個圖，'+B+'用 '+m+' 個正方形壁磚排成另一個圖。',qs:'誰排的圖，面比較大？',
    ans:half,unit:'個',nums:[n,m],steps:['ans','which'],labels:['換成正方形','比一比'],ansPre:'答：'+n+' 個長方形＝正方形',fig:{t:'brick',n:n,m:m,a:A,b:B},
    trapv:traps(half,[[n,'2 個長方形才和 1 個正方形一樣大喔！兩個兩個圈起來數。'],[m,'那是正方形的數量。先算 '+n+' 個長方形和幾個正方形一樣大。']]),
    why:{ans:'2 個長方形是 1 個正方形。把 '+n+' 個長方形兩個兩個圈起來，可以圈 '+half+' 次，和 '+half+' 個正方形一樣大。'},
    which:{q:'都換成正方形來比。誰排的圖面比較大？',why:A+'的圖和 '+half+' 個正方形一樣大，'+B+'的圖是 '+m+' 個正方形。',opts:[{t:A,ok:right===A},{t:B,ok:right===B},{t:'一樣大',ok:right==='一樣大'}]},
    ansQ:n+' 個長方形壁磚和幾個正方形壁磚一樣大？',key:'brick|'+n+'|'+m+'|'+A})}
/* 彩色磁磚拼貼（學習加油讚二） */
var MOS=[['..AAA..','.ABBBA.','.ABBBA.','.ABBBA.','..AAA..','...G...','.GGGGG.'],
  ['...A...','..AAA..','.AABAA.','AABBBAA','...G...','...G...','..GGG..'],
  ['.AA.AA.','AAAAAAA','AABBBAA','.ABBBA.','..AAA..','...A...','GGGGGGG'],
  ['...B...','..AAA..','.AAAAA.','BBBBBBB','BBGGGBB','BBGGGBB']];
var MCOL=[['紅色','#e8695a'],['橘色','#f6a23c'],['黃色','#ffe06b'],['藍色','#6fb3f2'],['紫色','#b08ae8'],['綠色','#7cc96b']];
function mosaic10(){var mi=ri(0,MOS.length-1),g=MOS[mi],cnt={A:0,B:0,G:0};g.forEach(function(r){r.split('').forEach(function(ch){if(ch!=='.')cnt[ch]++})});
  var cs=shuf(MCOL.slice(0,5)),col={A:cs[0],B:cs[1],G:MCOL[5]},fig={t:'mosaic',grid:g,col:{A:col.A[1],B:col.B[1],G:col.G[1]}},keys=['A','B','G'],t=ri(0,2);
  var nm=function(k){return col[k][0]},ckey='mosaic|'+mi+'|'+nm('A')+nm('B');
  if(t===0){var two=shuf(keys).slice(0,2),x=two[0],y=two[1],max=keys.slice().sort(function(p,q){return cnt[q]-cnt[p]})[0];
    if(keys.filter(function(k){return cnt[k]===cnt[max]}).length!==1)return mosaic10();
    return pk({u:10,id:'mosaic',sub:'10-2',two:1,mid:cnt[x],ans:cnt[y],unit:'塊',ctx:'皮皮用一樣大的彩色磁磚拼了一幅畫。',qs:'哪一種顏色的磁磚拼出來的面最大？',steps:['ans','ans2','which'],labels:['數'+nm(x),'數'+nm(y),'比一比'],fig:fig,why:{},key:ckey+'|c|'+x+y,
      parts:[{sq:nm(x)+'磁磚用了幾塊？',ans:cnt[x],unit:'塊',qs:nm(x)+'磁磚用了幾塊？',why:{ans:'只數'+nm(x)+'的格子，一排一排數，是 '+cnt[x]+' 塊。'}},
             {sq:nm(y)+'磁磚用了幾塊？',ans:cnt[y],unit:'塊',qs:nm(y)+'磁磚用了幾塊？',why:{ans:'只數'+nm(y)+'的格子，一排一排數，是 '+cnt[y]+' 塊。'},trapv:traps(cnt[y],[[cnt[x],'這是'+nm(x)+'的塊數喔！現在數'+nm(y)+'。']])}],
      which:{q:'哪一種顏色的磁磚拼出來的面最大？（3 種都看一看）',why:nm('A')+' '+cnt.A+' 塊、'+nm('B')+' '+cnt.B+' 塊、'+nm('G')+' '+cnt.G+' 塊。',opts:keys.map(function(k){return {t:nm(k),ok:k===max}})}})}
  var f=cnt.A+cnt.B,G=cnt.G,used=f+G,all=used+ri(12,40);
  if(t===1)return pk({u:10,id:'mosaicsum',sub:'10-2',ctx:'皮皮拼的畫裡，'+nm('A')+'磁磚有 '+cnt.A+' 塊，'+nm('B')+'磁磚有 '+cnt.B+' 塊，'+nm('G')+'磁磚有 '+G+' 塊。',qs:nm('A')+'和'+nm('B')+'磁磚一共用了幾塊？',ans:f,unit:'塊',nums:[cnt.A,cnt.B,G],fig:fig,eff:{a:cnt.A,op:'+',b:cnt.B},
    trapv:traps(f,[[used,'題目只問'+nm('A')+'和'+nm('B')+'這 2 種喔。']]),why:{ans:cnt.A+' + '+cnt.B+' = '+f+'。'},first:'題目問的是哪 2 種顏色？',key:ckey+'|s'});
  return pk({u:10,id:'mosaicleft',sub:'10-2',two:1,mid:used,ans:all-used,unit:'塊',ctx:'皮皮原有 '+all+' 塊彩色磁磚。拼這幅畫，上面的圖案用了 '+f+' 塊，綠色的部分用了 '+G+' 塊。',qs:'還剩下幾塊磁磚？',steps:['ans','ans2'],labels:['用掉幾塊','剩下幾塊'],fig:fig,why:{},key:ckey+'|l|'+all,
    parts:[{sq:'一共用掉幾塊？',ans:used,unit:'塊',qs:'一共用掉幾塊？',why:{ans:f+' + '+G+' = '+used+'。'}},{sq:'原有的拿掉用掉的，還剩下幾塊？',ans:all-used,unit:'塊',qs:'還剩下幾塊磁磚？',why:{ans:all+' − '+used+' = '+(all-used)+'。'}}]})}
function U10(){return wsel([[plane10,2],[can10,.6],[direct10,3],[overlap10,1.5],[method10,.8],[count10,4],[big3_10,3],[count1_10,1],[unitsz10,1],[brick10,1.5],[mosaic10,3]])()}
function u10(){return U10()}

/* ---------- 對外 ---------- */
var GEN={8:u8,9:u9,10:u10,1:u1,2:function(){return u2(R()<.25)},3:function(){return u3(R()<.25)},4:u4,5:u5,6:function(){return u6()},7:function(){return u7()}};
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
  /* 只練單元 9 時，一定有一題「多（少）幾個幾」（Brie 練習園地錯過的題型） */
  if(units.length===1&&units[0]===9&&n>=5&&!out.some(function(p){return p.id==='cmpmul'})){var cq=null;for(k=0;k<40&&!cq;k++){var c0=tidy(with9(u7cmpmul));if(!avoid[c0.key]&&!seen[c0.key])cq=c0}if(cq){seen[cq.key]=1;out[ri(0,out.length-1)]=cq}}
  /* 每 5 題混入 1～2 題思考題，多數仍是熟悉的一步驟試煉 */
  var thinkN=n>=5?(R()<.5?1:2):(n>=3?1:0),types=shuf(['story','extra','err','qpick']),used={},i,j,tp,typ,idx,tried;
  var order=shuf(out.map(function(_,i){return i}).filter(function(i){return !(units.length===1&&units[0]===9&&out[i].id==='cmpmul')}));
  for(j=0;j<thinkN&&j<order.length;j++){idx=order[j];tried=0;tp=null;
    while(!tp&&tried<16){typ=types[tried%types.length];if(used[typ]&&tried<types.length){tried++;continue}
      tp=thinkMake(out[idx].u,typ);if(tp&&(seen[tp.key]||avoid[tp.key]))tp=null;tried++}
    if(tp){used[tp.think]=1;seen[tp.key]=1;out[idx]=tp}}
  return out}
/* 答案檢查：回傳 'ok' | 'check'（填成驗算的結果） | 'given'（填成題目裡的數） | 'op'（用錯加減） | 'no' */
function ansKind(P,v,checked){v=+v;if(typeof P.ans!=='number')return 'no';if(v===P.ans)return 'ok';
  if(checked&&P.check&&v===P.check.res)return 'check';
  if(P.trapv&&P.trapv[v]!=null)return 'trap';
  if(P.mid!=null&&v===P.mid)return 'mid';
  if((P.junk||[]).indexOf(v)>=0)return 'junk';
  if(P.linkAns!=null&&v===P.linkAns&&P.err&&P.err.kind==='checkans')return 'check';
  if(P.linkAns!=null&&v===P.linkAns&&P.err&&P.err.kind==='given')return 'given';
  if((P.nums||[]).indexOf(v)>=0)return 'given';
  if(P.eff){if(P.eff.op==='×'||P.eff.op==='*'){if(v===P.eff.a+P.eff.b)return 'op'}else{var w=P.eff.op==='+'?P.eff.a-P.eff.b:P.eff.a+P.eff.b;if(v===w)return 'op'}}
  return 'no'}
function ansHint(P,kind,v){var q='「'+(P.ansQ||P.qs)+'」';
  if(kind==='trap'&&P.trapv&&P.trapv[v]!=null)return P.trapv[v];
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
  if(P.say)t=P.say;
  if(P.think==='err'&&P.err)t+='林克的石板寫著：'+P.err.lines.join('，')+'。請找出林克哪裡錯了。';
  if(P.think==='extra')t+='有的數字這題用不到，要仔細看。';
  return t.replace(/□/g,'多少').replace(/−/g,'減').replace(/×/g,'乘').replace(/\+/g,'加').replace(/Brie/g,'布莉')}
var THINK=['story','extra','err','qpick'];
var api={setRand:setRand,UNITS:UNITS,READY:READY,THINK:THINK,make:make,thinkMake:thinkMake,round:round,eqTrue:eqTrue,eqStr:eqStr,eqEff:eqEff,allForms:allForms,ansKind:ansKind,ansHint:ansHint,
  calcTip:calcTip,effTxt:effTxt,riddleWhy:riddleWhy,clueOK:clueOK,speakText:speakText,GEN:GEN,MI:MI,BOX:BOX,opCh:opCh,_u:{u6:u6,u7:u7,u7addpick:u7addpick,u7beimatch:u7beimatch,u7beiguide:u7beiguide,u7mulpic:u7mulpic,u7cmpmul:u7cmpmul,u7comm:u7comm,u7plus1:u7plus1,with9:with9,u8:U8,u9:U9,u10:U10,mTerms:mTerms,mTimes:mTimes,mWhich:mWhich,thinkErr6:thinkErr6,thinkQpick6:thinkQpick6,thinkErr7:thinkErr7,thinkQpick7:thinkQpick7,storyU7:storyU7,bingOpts:bingOpts,build:build,ctxBuy:ctxBuy,ctxCmp:ctxCmp,ctxPW:ctxPW,ctxMon:ctxMon,tidy:tidy,u1:u1,u2:u2,u3:u3,u4:u4,u5:u5,riddle:riddle,thinkStory:thinkStory,thinkExtra:thinkExtra,thinkErr:thinkErr,thinkQpick:thinkQpick,packStory:packStory,partOf:partOf}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.QG=api;
})(this);
