class N { constructor(t){this.nodeType=t;this.childNodes=[];this.parentNode=null;this.attrs={};this.style={};}
  get firstChild(){return this.childNodes[0]||null} get lastChild(){return this.childNodes[this.childNodes.length-1]||null}
  appendChild(c){if(c.parentNode)c.parentNode.removeChild(c);c.parentNode=this;this.childNodes.push(c);return c}
  removeChild(c){const i=this.childNodes.indexOf(c);this.childNodes.splice(i,1);c.parentNode=null;return c}
  setAttribute(k,v){this.attrs[k]=v} hasAttribute(k){return k in this.attrs} getAttribute(k){return k in this.attrs?this.attrs[k]:null}
  contains(n){while(n){if(n===this)return true;n=n.parentNode}return false} }
const el=(tag,...kids)=>{const n=new N(1);n.tagName=tag;kids.forEach(k=>n.appendChild(typeof k==='string'?tx(k):k));return n};
const tx=(v)=>{const n=new N(3);n.nodeValue=v;return n};
let SEL=null;
global.document={createElement:(t)=>el(t.toUpperCase()),createTextNode:tx,activeElement:null};
global.window={getSelection:()=>({rangeCount:SEL?1:0,anchorNode:SEL&&SEL[0],anchorOffset:SEL&&SEL[1],focusNode:SEL&&SEL[2],focusOffset:SEL&&SEL[3],setBaseAndExtent:(a,b,c,d)=>{SEL=[a,b,c,d]}})};
const C=eval('(function(){class DCLogic{};'+require('fs').readFileSync(require('path').join(__dirname,'comp.js'),'utf8')+';return Component;})()');
let fails=0; const eq=(a,b,msg)=>{const A=JSON.stringify(a),B=JSON.stringify(b); if(A!==B){fails++;console.log('FAIL',msg,'\n  got ',A,'\n  want',B)}};
const plain=r=>r.map(x=>x.text).join('');
const B=['bold'], col=v=>({type:'color',value:v});
// round trips with compound marks
const cases=[[],[{text:'abc'}],[{text:'ab'},{text:'cd',marks:B},{text:'ef'}],[{text:'end\n'}],[{text:'a\n\nb'},{text:'B\nC',marks:B}],
 [{text:'x',marks:['bold','italic','underline','strike',col('blue')]},{text:' y',marks:['italic']},{text:'z\n',marks:[col('#ff0000')]}]];
cases.forEach((c,i)=>{const root=el('DIV');C.rtRender(root,c);eq(C.rtRead(root),C.rtNorm(c),'roundtrip '+i);
  const L=plain(c).length; for(let p=0;p<=L;p++){const pt=C.rtPoint(root,p);eq(C.rtPos(root,pt[0],pt[1]),p,'pos/point '+i+' p'+p)}});
// canonical order + dedupe
eq(C.rtCanon(['strike',col('red'),'bold','bold',col('blue')]),['bold','strike',col('blue')],'canon');
eq(C.rtNorm([{text:'a',marks:['italic','bold']},{text:'b',marks:['bold','italic']}]),[{text:'ab',marks:['bold','italic']}],'merge equal sets');
function inst(runs){const o=Object.create(C.prototype);const root=el('DIV');root.isContentEditable=true;root.focus=()=>{document.activeElement=root};C.rtRender(root,runs);document.activeElement=root;o.wInputs={w1:root};o.state={mode:'edit'};o.setState=(x)=>Object.assign(o.state,x);o.updWidget=(id,p)=>{o.stored=p};return o}
function select(o,a,b){const r=o.wInputs.w1;const p=C.rtPoint(r,a),q=C.rtPoint(r,b);SEL=[p[0],p[1],q[0],q[1]]}
let o=inst([{text:'Hello world'}]); select(o,6,11);
o.rtToggle('w1','bold'); o.rtToggle('w1','italic');
eq(o.stored.runs,[{text:'Hello '},{text:'world',marks:['bold','italic']}],'bold+italic');
eq(o.state.wMk,{bold:true,italic:true,underline:false,strike:false,sup:false,sub:false,link:false,tag:false},'pressed state');
select(o,0,8); o.rtToggle('w1','italic');
eq(o.stored.runs,[{text:'Hello ',marks:['italic']},{text:'wo',marks:['bold','italic']},{text:'rld',marks:['bold','italic']}].length?C.rtNorm([{text:'Hello ',marks:['italic']},{text:'world',marks:['bold','italic']}]):0,'mixed italic -> all italic, bold kept');
o.rtToggle('w1','italic'); eq(o.stored.runs,[{text:'Hello wo'.slice(0,6)},{text:'wo',marks:['bold']},{text:'rld',marks:['bold','italic']}],'remove italic from range only');
o=inst([{text:'abc def'}]); select(o,0,3); o.rtToggle('w1','underline'); o.rtToggle('w1','strike');
eq(o.stored.runs,[{text:'abc',marks:['underline','strike']},{text:' def'}],'underline+strike');
// colour
o=inst([{text:'red blue',marks:['bold']}]); select(o,0,3); o.rtColor('w1','red');
eq(o.stored.runs,[{text:'red',marks:['bold',col('red')]},{text:' blue',marks:['bold']}],'colour keeps bold');
select(o,0,8); o.rtColor('w1','blue'); eq(o.stored.runs,[{text:'red blue',marks:['bold',col('blue')]}],'colour replaces colour');
eq(o.state.wColor,'blue','colour state');
select(o,4,8); o.rtColor('w1',null); eq(o.stored.runs,[{text:'red ',marks:['bold',col('blue')]},{text:'blue',marks:['bold']}],'default removes colour');
// colour via saved range when focus left (custom picker)
o=inst([{text:'abcdef'}]); select(o,2,4); o.rtSaved={wid:'w1',sel:[2,4]}; document.activeElement=null; o.rtColor('w1','#00ff00',false);
eq(o.stored.runs,[{text:'ab'},{text:'cd',marks:[col('#00ff00')]},{text:'ef'}],'custom colour via saved range');
// insert inherits all marks of char before
o=inst([{text:'ab',marks:['italic',col('red')]},{text:'cd'}]); select(o,2,2); o.rtInsert('w1','X');
eq(o.stored.runs,[{text:'abX',marks:['italic',col('red')]},{text:'cd'}],'typing inherits compound marks');
// browser markup
const r2=el('DIV',el('B','a',el('I','b')),el('SPAN','c'),(()=>{const s=el('SPAN','d');s.style.textDecoration='underline';return s})());
eq(C.rtRead(r2),[{text:'a',marks:['bold']},{text:'b',marks:['bold','italic']},{text:'c'},{text:'d',marks:['underline']}],'foreign markup');
// converter + preview
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'x',marks:['bold',col('blue')]},{text:'y',marks:[col('#123456')]}]}]}),
 '<article class="pf-node"><p class="pf-p"><span class="pf-c-blue"><strong>x</strong></span><span style="color: #123456">y</span></p></article>','converter colour');
eq(C.pvRuns([{text:'a',marks:['bold','italic','underline','strike',col('red')]}],''),[{text:'a',href:'',isLink:false,notLink:true,cls:'pvr pv-b pv-i pv-u pv-s pf-c-red',color:'',bg:'',bd:'',bs:'',bw:'',br:'',tip:''}],'preview classes');
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'q',marks:[col('x" onmouseover="1')]}]}]}),'<article class="pf-node"><p class="pf-p">q</p></article>','colour value is sanitised');
console.log(fails?fails+' FAILED':'all passed');
eq(C.rtAnyColor([{text:'ab'},{text:'cd',marks:[col('red')]}],0,3),true,'any colour in mixed selection');
eq(C.rtAnyColor([{text:'ab'},{text:'cd',marks:[col('red')]}],0,2),false,'no colour');
eq(C.rtAnyColor([{text:'ab',marks:[col('red')]}],2,2),true,'caret after coloured char');
console.log(fails?fails+' FAILED':'extra passed');
// ---- links
const lnk=h=>({type:'link',href:h});
{ const c=[{text:'see ',marks:[]},{text:'docs',marks:[lnk('https://a.io'),'bold']},{text:' now'}]; const root=el('DIV'); C.rtRender(root,c); eq(C.rtRead(root),C.rtNorm(c),'link roundtrip'); eq(root.childNodes[1].tagName,'A','link is outermost'); }
eq(C.normHref('example.com/page'),'https://example.com/page','adds https');
eq(C.normHref('http://x.org'),'http://x.org','keeps http');
eq(C.normHref('javascript:alert(1)'),null,'rejects javascript');
eq(C.normHref('ftp://x.org'),null,'rejects ftp');
eq(C.normHref('hello'),null,'rejects bare word');
eq(C.normHref('  '),null,'rejects empty');
const LR=[{text:'go '},{text:'here',marks:[lnk('https://h.io')]},{text:' ok'}];
eq(C.rtLinkAt(LR,5,5),{a:3,b:7,href:'https://h.io'},'caret inside link');
eq(C.rtLinkAt(LR,7,7),{a:3,b:7,href:'https://h.io'},'caret at link end');
eq(C.rtLinkAt(LR,0,2),null,'not in link');
eq(C.rtLinkAt(LR,2,8),null,'selection spills out of link');
// apply via dialog: keep per-char marks when text unchanged
o=inst([{text:'a '},{text:'bold',marks:['bold']},{text:' c'}]); o.state.linkDlg={wid:'w1',a:2,b:6,text:'bold',orig:'bold',href:'x.io',editing:false};
o.linkApply(); eq(o.stored.runs,[{text:'a '},{text:'bold',marks:[lnk('https://x.io'),'bold']},{text:' c'}],'link applied keeping bold');
// caret insert new linked text
o=inst([{text:'ab'}]); o.state.linkDlg={wid:'w1',a:1,b:1,text:'NEW',orig:'',href:'https://n.io',editing:false};
o.linkApply(); eq(o.stored.runs,[{text:'a'},{text:'NEW',marks:[lnk('https://n.io')]},{text:'b'}],'insert linked text at caret');
eq(o.rtPendingSel,{wid:'w1',sel:[1,4]},'selection returns over the new link');
// edited text replaces, keeps first char style
o=inst([{text:'x'},{text:'old',marks:['italic']}]); o.state.linkDlg={wid:'w1',a:1,b:4,text:'new words',orig:'old',href:'https://n.io',editing:false};
o.linkApply(); eq(o.stored.runs,[{text:'x'},{text:'new words',marks:[lnk('https://n.io'),'italic']}],'edited link text');
// invalid url -> error, nothing stored
o=inst([{text:'ab'}]); o.stored=null; o.state.linkDlg={wid:'w1',a:0,b:2,text:'ab',orig:'ab',href:'nope',editing:false}; o.linkApply(); eq(!!o.state.linkDlg.err && o.stored===null,true,'invalid url blocked');
// remove link
o=inst(LR); o.state.linkDlg={wid:'w1',a:3,b:7,text:'here',orig:'here',href:'https://h.io',editing:true}; o.linkRemove(); eq(o.stored.runs,[{text:'go here ok'}],'remove link');
// typing at the end of a link is plain; inside it stays linked
o=inst(LR); select(o,7,7); o.rtInsert('w1','!'); eq(o.stored.runs,[{text:'go '},{text:'here',marks:[lnk('https://h.io')]},{text:'! ok'}],'not inclusive at end');
o=inst(LR); select(o,5,5); o.rtInsert('w1','X'); eq(o.stored.runs,[{text:'go '},{text:'heXre',marks:[lnk('https://h.io')]},{text:' ok'}],'inside link stays linked');
// converter + preview
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'q',marks:[lnk('https://e.com/?a=1&b="2"')]}]}]}),'<article class="pf-node"><p class="pf-p"><a href="https://e.com/?a=1&amp;b=&quot;2&quot;" target="_blank" rel="noopener noreferrer">q</a></p></article>','converter link escaped');
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'q',marks:[lnk('javascript:x')]}]}]}),'<article class="pf-node"><p class="pf-p">q</p></article>','converter drops js link');
eq(C.pvRuns([{text:'a',marks:[lnk('javascript:x')]}],'')[0].isLink,false,'preview drops js link');
console.log(fails?fails+' FAILED':'link tests passed');

// ---- highlight
const hl=v=>({type:'highlight',value:v});
{ const c=[{text:'a',marks:['bold',col('red'),hl('amber')]},{text:'b',marks:[hl('#ff00ff')]}]; const root=el('DIV'); C.rtRender(root,c); eq(C.rtRead(root),C.rtNorm(c),'highlight roundtrip'); }
eq(C.rtCanon([hl('green'),'bold',col('blue'),hl('blue')]),['bold',col('blue'),hl('blue')],'highlight canonical, last wins');
o=inst([{text:'one two',marks:[col('red')]}]); select(o,0,3); o.rtHighlight('w1','green');
eq(o.stored.runs,[{text:'one',marks:[col('red'),hl('green')]},{text:' two',marks:[col('red')]}],'highlight keeps text colour');
eq([o.state.wHl,o.state.wHasHl],['green',true],'highlight state');
select(o,0,7); o.rtHighlight('w1',null); eq(o.stored.runs,[{text:'one two',marks:[col('red')]}],'remove highlight');
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'x',marks:[hl('amber')]},{text:'y',marks:[hl('#00ff00')]}]}]}),
 '<article class="pf-node"><p class="pf-p"><mark class="pf-hl-amber">x</mark><mark style="background: color-mix(in srgb, #00ff00 32%, transparent)">y</mark></p></article>','converter highlight');
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'x',marks:[hl('x" onclick="1')]}]}]}),'<article class="pf-node"><p class="pf-p">x</p></article>','highlight value sanitised');
eq(C.pvRuns([{text:'a',marks:[hl('blue')]},{text:'b',marks:[hl('#123456')]}],'').map(r=>[r.cls,r.bg]),[['pvr pf-hl-blue',''],['pvr','color-mix(in srgb, #123456 32%, transparent)']],'preview highlight');
console.log(fails?fails+' FAILED':'highlight tests passed');
// ---- superscript / subscript
{ const c=[{text:'m'},{text:'2',marks:['bold','sup']},{text:'H'},{text:'2',marks:['sub']},{text:'O'}]; const root=el('DIV'); C.rtRender(root,c); eq(C.rtRead(root),C.rtNorm(c),'sup/sub roundtrip'); }
eq(C.rtCanon(['sub','sup']),['sup'],'sup and sub never both');
o=inst([{text:'x2'}]); select(o,1,2); o.rtToggle('w1','sup'); eq(o.stored.runs,[{text:'x'},{text:'2',marks:['sup']}],'superscript');
o.rtToggle('w1','sub'); eq(o.stored.runs,[{text:'x'},{text:'2',marks:['sub']}],'subscript replaces superscript');
o.rtToggle('w1','sub'); eq(o.stored.runs,[{text:'x2'}],'subscript off');
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'m'},{text:'2',marks:['sup']},{text:'H'},{text:'2',marks:['sub']}]}]}),'<article class="pf-node"><p class="pf-p">m<sup>2</sup>H<sub>2</sub></p></article>','converter sup/sub');
console.log(fails?fails+' FAILED':'sup/sub tests passed');
// ---- rule
eq(C.nodeToHTML({blocks:[{type:'rule'},{type:'rule',style:{color:'blue'}},{type:'rule',style:{color:'#ff0000'}}]}),
 '<article class="pf-node"><hr class="pf-hr"><hr class="pf-hr pf-c-blue"><hr class="pf-hr" style="color: #ff0000"></article>','converter rule');
{ const o=Object.create(C.prototype); o.state={widgets:{n:[{id:'a',type:'rule',color:'green'},{id:'b',type:'para',text:'x'}]}}; eq(o.nodeDocument('n').blocks[0],{id:'a',type:'rule',style:{color:'green'}},'rule in document'); }
console.log(fails?fails+' FAILED':'rule tests passed');
// ---- rule styles
eq(C.ruleCls({line:'dinkus',thickness:'thick',width:'third',align:'left'}),' pf-hr-dinkus pf-hr-thick pf-hr-third pf-hr-left','rule classes');
eq(C.ruleCls({line:'solid',thickness:'thin',width:'full',align:'center'}),'','defaults add nothing');
eq(C.ruleCls({line:'x" onclick="1',width:'evil'}),'','unknown values ignored');
{ const o=Object.create(C.prototype); o.state={widgets:{n:[{id:'a',type:'rule',color:'blue',rline:'swelled',rthick:'medium',rwidth:'two-thirds'}]}};
  const d=o.nodeDocument('n'); eq(d.blocks[0].style,{color:'blue',line:'swelled',thickness:'medium',width:'two-thirds'},'rule style in document');
  eq(C.nodeToHTML(d),'<article class="pf-node"><hr class="pf-hr pf-hr-swelled pf-hr-medium pf-hr-two-thirds pf-c-blue"></article>','converter rule styles'); }
console.log(fails?fails+' FAILED':'rule style tests passed');
// ---- lists
eq(C.rtSlice([{text:'ab'},{text:'cd',marks:['bold']},{text:'ef'}],1,5),[{text:'b'},{text:'cd',marks:['bold']},{text:'e'}],'slice');
eq(C.rtSlice([{text:'abc'}],3,3),[],'empty slice');
function listInst(items){
  const o=Object.create(C.prototype); o.wid=5; o.state={mode:'edit',editId:'n',widgets:{n:[{id:'L',type:'list',items:items}]}};
  o.setState=(x)=>Object.assign(o.state,x); o.nodeWidgets=()=>o.state.widgets.n; o.setNodeWidgets=(list,extra)=>{o.state.widgets={n:list}; if(extra) Object.assign(o.state,extra);};
  o.updWidget=(id,p)=>{o.setNodeWidgets(o.nodeWidgets().map(x=>x.id===id?Object.assign({},x,p):x));}; o.wInputs={}; o.wBoxes={};
  items.forEach(it=>{const root=el('DIV');root.isContentEditable=true;root.focus=()=>{document.activeElement=root};C.rtRender(root,C.rtNorm(C.rtRuns(it)));o.wInputs['L#'+it.id]=root;});
  return o; }
function sel2(o,tid,a,b){const r=o.wInputs[tid];const p=C.rtPoint(r,a),q=C.rtPoint(r,b);SEL=[p[0],p[1],q[0],q[1]];}
let L=listInst([{id:'a',runs:[{text:'Hello '},{text:'world',marks:['bold']}],text:'Hello world'}]);
sel2(L,'L#a',6,6); L.listEnter('L#a');
let its=L.nodeWidgets()[0].items; eq(its.map(x=>x.runs),[[{text:'Hello '}],[{text:'world',marks:['bold']}]],'enter splits, keeps marks');
eq(L.rtPendingSel.sel,[0,0],'caret at start of new bullet');
// backspace joins
L=listInst([{id:'a',runs:[{text:'one'}],text:'one'},{id:'b',runs:[{text:'two',marks:['italic']}],text:'two'}]);
sel2(L,'L#b',0,0); eq(L.listBackspace('L#b'),true,'backspace handled');
its=L.nodeWidgets()[0].items; eq(its.length,1,'joined'); eq(its[0].runs,[{text:'one'},{text:'two',marks:['italic']}],'joined runs'); eq(L.rtPendingSel,{wid:'L#a',sel:[3,3]},'caret at the join');
// enter on empty bullet in the middle: paragraph + second list
L=listInst([{id:'a',runs:[{text:'one'}],text:'one'},{id:'b',runs:[],text:''},{id:'c',runs:[{text:'three'}],text:'three'}]);
sel2(L,'L#b',0,0); L.listEnter('L#b');
const ws=L.nodeWidgets(); eq(ws.map(w=>w.type),['list','para','list'],'exit splits the list'); eq(ws[0].items.map(i=>i.id),['a'],'first part'); eq(ws[2].items.map(i=>i.id),['c'],'second part');
// enter on the only, empty bullet: list replaced by a paragraph
L=listInst([{id:'a',runs:[],text:''}]); sel2(L,'L#a',0,0); L.listEnter('L#a'); eq(L.nodeWidgets().map(w=>w.type),['para'],'empty list becomes paragraph');
// toolbar acts on the last focused bullet
L=listInst([{id:'a',runs:[{text:'x'}],text:'x'},{id:'b',runs:[{text:'y'}],text:'y'}]); eq(L.activeTid('L'),'L#a','defaults to first bullet'); L.lastItem={L:'L#b'}; eq(L.activeTid('L'),'L#b','last focused bullet');
sel2(L,'L#b',0,1); L.rtToggle(L.activeTid('L'),'bold'); eq(L.nodeWidgets()[0].items[1].runs,[{text:'y',marks:['bold']}],'bold on a bullet stores into the item');
// classes, document, converter
eq(C.listCls({bullet:'check',bulletSize:'large',bulletColor:'blue',indent:16,gap:12,spacing:8}),' pf-ul-check pf-ul-blarge pf-bc-blue pf-li16 pf-lg12 pf-ls8','list classes');
eq(C.listCls({bullet:'x"y',indent:13,gap:99}),'','bad values ignored');
{ const o=Object.create(C.prototype); o.state={widgets:{n:[{id:'L',type:'list',lbullet:'square',items:[{id:'a',runs:[{text:'hi',marks:['bold']}]}]}]}};
  const d=o.nodeDocument('n'); eq(d.blocks[0],{id:'L',type:'list',style:{bullet:'square'},items:[{id:'a',level:0,text:[{text:'hi',marks:['bold']}]}]},'list document');
  eq(C.nodeToHTML(d),'<article class="pf-node"><ul class="pf-ul pf-ul-square"><li><strong>hi</strong></li></ul></article>','list converter'); }
console.log(fails?fails+' FAILED':'list tests passed');
// ---- delete bullet
L=listInst([{id:'a',runs:[{text:'one'}],text:'one'},{id:'b',runs:[{text:'two'}],text:'two'},{id:'c',runs:[{text:'three'}],text:'three'}]);
L.listDelete('L#b'); eq(L.nodeWidgets()[0].items.map(x=>x.id),['a','c'],'delete middle bullet'); eq(L.rtPendingSel,{wid:'L#a',sel:[3,3]},'cursor to end of bullet above');
L.listDelete('L#a'); eq(L.nodeWidgets()[0].items.map(x=>x.id),['c'],'delete first bullet'); eq(L.rtPendingSel,{wid:'L#c',sel:[0,0]},'cursor to start of next');
let delled=null; L.delWidget=(id)=>{delled=id;}; L.listDelete('L#c'); eq(delled,'L','last bullet deletes the list');
console.log(fails?fails+' FAILED':'delete bullet tests passed');
// ---- bullet controls
L=listInst([{id:'a',runs:[{text:'one'}],text:'one'},{id:'b',runs:[{text:'two'}],text:'two'}]);
sel2(L,'L#b',1,1); L.listMove('L#b',-1); eq(L.nodeWidgets()[0].items.map(x=>x.id),['b','a'],'move bullet up'); eq(L.rtPendingSel,{wid:'L#b',sel:[1,1]},'cursor kept');
L.listMove('L#b',-1); eq(L.nodeWidgets()[0].items.map(x=>x.id),['b','a'],'no move past the top');
L.listAddAfter('L#b'); its=L.nodeWidgets()[0].items; eq(its.length,3,'add below'); eq(its[1].text,'','new bullet empty'); eq(L.rtPendingSel.sel,[0,0],'cursor in new bullet');
console.log(fails?fails+' FAILED':'bullet control tests passed');
// ---- undo / redo
function histInst(widgets){
  const o=Object.create(C.prototype); o.wid=10; o.past=[]; o.future=[]; o.wInputs={}; o.wBoxes={}; o.toasts=[];
  o.state={mode:'edit',editId:'n',widgets:{n:widgets},tree:[]}; o.setState=(x)=>Object.assign(o.state,x); o.showToast=(t)=>o.toasts.push(t);
  return o; }
let H=histInst([{id:'p',type:'para',runs:[{text:'hello'}],text:'hello'}]);
H.insertRule(); eq(H.nodeWidgets().map(w=>w.type),['para','rule'],'rule added'); eq(H.toasts.pop(),'Added a rule','loud step shows toast');
H.undo(); eq(H.nodeWidgets().map(w=>w.type),['para'],'undo add'); H.redo(); eq(H.nodeWidgets().map(w=>w.type),['para','rule'],'redo add');
// typing bursts merge into one step
H=histInst([{id:'p',type:'para',runs:[],text:''}]);
H.hist('Typing','type:p'); H.updWidget('p',{text:'a'}); H.hist('Typing','type:p'); H.updWidget('p',{text:'ab'}); H.hist('Typing','type:p'); H.updWidget('p',{text:'abc'});
eq(H.past.length,1,'a typing burst is one step'); H.undo(); eq(H.nodeWidgets()[0].text,'','undo the whole burst'); H.redo(); eq(H.nodeWidgets()[0].text,'abc','redo the burst');
// a pause splits typing into steps
H=histInst([{id:'p',type:'para',runs:[],text:''}]);
H.hist('Typing','type:p'); H.updWidget('p',{text:'a'}); H.lastHistAt-=2000; H.hist('Typing','type:p'); H.updWidget('p',{text:'ab'});
eq(H.past.length,2,'pause makes a new step');
// formatting, list ops and Style panel changes are steps
H=histInst([{id:'L',type:'list',items:[{id:'a',runs:[{text:'one'}],text:'one'},{id:'b',runs:[{text:'two'}],text:'two'}]}]);
H.listDelete('L#b'); eq(H.nodeWidgets()[0].items.length,1,'bullet deleted'); eq(H.toasts.pop(),'Deleted a bullet','delete bullet toast');
H.undo(); eq(H.nodeWidgets()[0].items.map(i=>i.id),['a','b'],'undo bullet delete');
H.state.styleFor={scope:'widget'}; H.state.wSel='L'; H.stLSet('lindent',true)({target:{value:'16'}}); H.stLSet('lindent',true)({target:{value:'24'}});
eq(H.nodeWidgets()[0].lindent,24,'slider applied'); eq(H.past.filter(e=>e.label==='Changed the list style').length,1,'slider drag is one step'); H.undo(); eq(H.nodeWidgets()[0].lindent,undefined,'undo slider');
// a new change clears redo
H.redo(); H.undo(); H.insertPara(); eq(H.future.length,0,'new change clears redo');
// stale names never stick to a later change
H=histInst([{id:'p',type:'para',runs:[],text:''}]); H.hist('Old label'); H.histMeta.t-=1000; H.updWidget('p',{text:'x'}); eq(H.past[0].label,'Edited the node','stale label ignored');
// outline and blocks share one history, undone in order
H=histInst([{id:'p',type:'para',runs:[],text:''}]); H.past.push({tree:[{id:'t1'}],label:'Moved x',id:'t1'}); H.restore=(e,t)=>{H.state.tree=e.tree;}; H.insertRule();
H.undo(); eq(H.nodeWidgets().length,1,'undo the block step first'); H.undo(); eq(H.state.tree,[{id:'t1'}],'then the outline step');
console.log(fails?fails+' FAILED':'undo tests passed');

// ---- style cascade
{ const o=histInst([{id:'p',type:'para',runs:[],text:''},{id:'q',type:'para',runs:[],text:'',color:'red'}]);
  eq(o.eff(o.nodeWidgets()[0]).color,'default','built-in default');
  o.state.pathStyles={blocks:{para:{color:'blue'}},tagKinds:{}}; eq(o.eff(o.nodeWidgets()[0]).color,'blue','path layer');
  o.state.nodeStyles={n:{blocks:{para:{color:'green'}}}}; eq(o.eff(o.nodeWidgets()[0]).color,'green','node beats path');
  eq(o.eff(o.nodeWidgets()[1]).color,'red','block beats node'); eq(o.effSource(o.nodeWidgets()[1],'color'),'block','source: block'); eq(o.effSource(o.nodeWidgets()[0],'color'),'node','source: node');
  // promote the block's setting to the path; the block then inherits
  o.state.nodeStyles={}; o.state.wSel='q'; o.promoteStyles('path');
  eq(o.state.pathStyles.blocks.para.color,'red','promoted to path'); eq(o.nodeWidgets()[1].color,null,'block now inherits'); eq(o.eff(o.nodeWidgets()[0]).color,'red','other paragraphs follow');
  o.undo(); eq(o.state.pathStyles.blocks.para.color,'blue','undo restores the path layer'); eq(o.nodeWidgets()[1].color,'red','and the block');
  // the stored document carries resolved values
  o.state.pathStyles={blocks:{list:{lbullet:'check'}},tagKinds:{}}; o.state.widgets.n=[{id:'L',type:'list',items:[{id:'a',runs:[{text:'x'}]}]}];
  eq(o.nodeDocument('n').blocks[0].style,{bullet:'check'},'document resolves the cascade'); }
// ---- tags
const tg=(id,kind,extra)=>Object.assign({type:'tag',id:id,kind:kind,color:null,tip:'',corner:'round',border:'solid'},extra||{});
{ const c=[{text:'a '},{text:'term',marks:[tg('t1','term',{tip:'A word'}),'bold']},{text:' '},{text:'tool',marks:[tg('t2','tool',{color:'#ff00ff'})]}];
  const root=el('DIV'); C.rtRender(root,c); eq(C.rtRead(root),C.rtNorm(c),'tag roundtrip'); }
eq(C.rtNorm([{text:'a',marks:[tg('t1','term')]},{text:'b',marks:[tg('t2','term')]}]).length,2,'separate tags stay separate');
eq(C.rtTagAt([{text:'x '},{text:'abc',marks:[tg('t1','term')]}],3,3).a,2,'caret inside tag finds whole tag');
eq(C.rtAtEndOfLinkOrTag([{text:'abc',marks:[tg('t1','term')]},{text:' d'}],3),true,'end of tag is not inclusive');
{ const o=histInst([{id:'p',type:'para',runs:[{text:'recursion is neat'}],text:'recursion is neat'}]); const root=el('DIV'); root.isContentEditable=true; root.focus=()=>{}; C.rtRender(root,[{text:'recursion is neat'}]); o.wInputs={p:root};
  o.state.tagDlg={tid:'p',a:0,b:9,text:'recursion',orig:'recursion',id:null,kind:'term',color:null,tip:'A function calling itself',newName:'',editing:false,err:''};
  o.tagApply(); const r0=o.nodeWidgets()[0].runs[0]; eq([r0.text,r0.marks[0].kind,r0.marks[0].tip],['recursion','term','A function calling itself'],'tag applied');
  // new kind is saved to the path and undo removes it with the tag
  C.rtRender(root,o.nodeWidgets()[0].runs); o.state.tagDlg={tid:'p',a:13,b:17,text:'neat',orig:'neat',id:null,kind:'__new',color:'blue',tip:'',newName:'Concept',editing:false,err:''};
  o.tagApply(); eq(o.state.pathStyles.tagKinds.concept,{name:'Concept',color:'blue'},'new kind saved'); eq(o.kindsAll().concept.name,'Concept','kind available');
  o.undo(); eq((o.state.pathStyles.tagKinds||{}).concept,undefined,'undo removes the new kind'); }
// converter: chip, kind class, accessible tooltip, escaped
C._kinds=C.TAG_KINDS();
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'x',marks:[tg('t1','term',{tip:'<b>hi</b>'})]}]}]}),'<article class="pf-node"><p class="pf-p"><span class="pf-tag pf-tag-k-term" style="background: color-mix(in srgb, var(--c-amber) 16%, transparent); border-color: color-mix(in srgb, var(--c-amber) 55%, transparent); border-style: solid; border-width: 1px; border-radius: 4px" tabindex="0">x<span class="pf-tip" role="tooltip">&lt;b&gt;hi&lt;/b&gt;</span></span></p></article>','tag converter');
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'x',marks:[tg('t1','x" onclick="1')]}]}]}).indexOf('onclick'),-1,'bad kind sanitised');
console.log(fails?fails+' FAILED':'cascade and tag tests passed');

// ---- tag shape: corners and border style (border always present)
eq(C.rtCanon([{type:'tag',id:'t',kind:'term',corner:'sharp',border:'double'}]),[{type:'tag',id:'t',kind:'term',color:null,tip:'',corner:'sharp',border:'double'}],'tag shape kept');
eq(C.rtCanon([{type:'tag',id:'t',kind:'term',border:'none'}])[0].border,'solid','border can never be removed');
{ const root=el('DIV'); const c=[{text:'x',marks:[tg('t1','term',{corner:'sharp',border:'dotted'})]}]; C.rtRender(root,c); eq(C.rtRead(root),C.rtNorm(c),'shape round trip'); }
eq(C.nodeToHTML({blocks:[{type:'text',text:[{text:'x',marks:[tg('t1','term',{corner:'sharp',border:'double'})]}]}]}).indexOf('border-style: double; border-width: 3px; border-radius: 0')>-1,true,'converter writes the shape');
console.log(fails?fails+' FAILED':'tag shape tests passed');
