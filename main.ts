import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),Q=v=>v&&v.e,nu=v=>typeof v==='number',bo=v=>typeof v==='boolean',st=v=>typeof v==='string';
let m,u;
const D0=Date.UTC(1899,11,30);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
const ts=[];let i=0;TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:E('#NAME?')];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim();
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
const N=v=>nu(v)?v:v===null?0:Q(v)?v:bo(v)?v?1:0:(m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?m[2]?+m[1]/100:+m[1]:E('#VALUE!');
const S=v=>st(v)?v:v===null?'':Q(v)?v:bo(v)?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const B=v=>bo(v)?v:Q(v)?v:v===null?false:nu(v)?v!==0:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:E('#VALUE!');
const rk=v=>nu(v)?0:st(v)?1:2;
const ord=(a,b)=>{if(a===null)a=nu(b)?0:st(b)?'':false;if(b===null)b=nu(a)?0:st(a)?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const same=(a,b)=>a!==null&&b!==null&&!Q(a)&&!Q(b)&&rk(a)===rk(b);
const A=(a,l,h)=>a.length<l||a.length>h;
const fin=x=>isFinite(x)?x:E('#NUM!');
function wb(t){
const M=new Map();
for(const l of t.split('\n')){if(!l)continue;const[k,s]=l.split('\t'),[c,r]=at(k),x={c,r,k};
if(s[0]==='='){x.a=parse(s.slice(1));x.f=1}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const fs=[...M.values()].filter(x=>x.f);
const rf=(n,a)=>{const k=n[0];if(k==='g')a.push(n[1]);else if(k==='b'){rf(n[2],a);rf(n[3],a)}else if(k==='n')rf(n[2],a);else if(k==='p')rf(n[1],a);else if(k==='f')for(const z of n[2])rf(z,a)};
const dp=new Map();
for(const f of fs){const rs=[];rf(f.a,rs);const s=new Set();for(const q of rs)for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g);dp.set(f,s)}
const cc=new Set();
for(const f of fs){const sn=new Set(),st2=[...dp.get(f)];while(st2.length){const w=st2.pop();if(w===f){cc.add(f);break}if(sn.has(w))continue;sn.add(w);for(const z of dp.get(w))st2.push(z)}}
const get=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return E('#CIRC!');if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v}return x.v};
const rc=n=>n[0]==='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of co(q)){if(Q(v))return v;if(nu(v))o.push(v)}else{const v=N(ev(n));if(Q(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!same(x,v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const sm=x=>x.reduce((a,b)=>a+b,0);
const ex=(a,h)=>{const x=ns(a);if(Q(x))return x;let v=x.length?x[0]:0;for(const y of x)if(h?y>v:y<v)v=y;return v};
const sd=(a,l)=>{if(A(a,1,2))return E('#VALUE!');const t=S(ev(a[0]));if(Q(t))return t;const n=a.length===2?W(a[1]):1;if(Q(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(A(a,1,1))return E('#VALUE!');let n=N(ev(a[0]));if(Q(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const t=new Date(D0+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const vl=a=>{const v=ev(a);return Q(v)?v:v===null?E('#N/A'):v};
const W=a=>{const v=N(ev(a));return Q(v)?v:Math.trunc(v)};
const F={
SUM:a=>{const x=ns(a);return Q(x)?x:fin(sm(x))},
AVERAGE:a=>{const x=ns(a);return Q(x)?x:!x.length?E('#DIV/0!'):fin(sm(x)/x.length)},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(nu(v))n++;continue}const v=ev(x);if(nu(v))n++;else if(bo(v)||(st(v)&&!Q(N(v))))n++}return n},
IF:a=>{if(A(a,2,3))return E('#VALUE!');const c=B(ev(a[0]));return Q(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(A(a,3,4))return E('#VALUE!');const v=vl(a[0]);if(Q(v))return v;const q=rc(a[1]);if(!q)return E('#VALUE!');const col=W(a[2]);if(Q(col))return col;const ap=a.length===4?B(ev(a[3])):true;if(Q(ap))return ap;if(col<1)return E('#VALUE!');if(col>q[2]-q[0]+1)return E('#REF!');const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return E('#N/A');return get(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(A(a,2,3))return E('#VALUE!');const q=rc(a[0]);if(!q)return E('#VALUE!');let row=W(a[1]);if(Q(row))return row;let col=1;if(a.length===3){col=W(a[2]);if(Q(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return E('#VALUE!');if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E('#REF!');return get(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(A(a,2,3))return E('#VALUE!');const v=vl(a[0]);if(Q(v))return v;const q=rc(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=W(a[2]);if(Q(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');const k=lk(v,co(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)]){const t=S(v);if(Q(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(A(a,1,1))return E('#VALUE!');const t=S(ev(a[0]));return Q(t)?t:t.length},
DATE:a=>{if(A(a,3,3))return E('#VALUE!');const p=[];for(const n of a){const x=W(n);if(Q(x))return x;p.push(x)}const[y,mo,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=Math.round((Date.UTC(y,mo-1,d)-D0)/864e5);if(!(s>=61&&s<=2958465))return E('#NUM!');return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?get(n[1][0],n[1][1]):E('#VALUE!');
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return Q(x)?x:x===0?0:-x}
if(k==='p'){const x=N(ev(n[1]));return Q(x)?x:x/100}
if(k==='f'){const f=F[n[1]];return f?f(n[2]):E('#NAME?')}
return bin(n[1],ev(n[2]),ev(n[3]))}
function bin(op,a,b){
if(op==='&'){const s=S(a);if(Q(s))return s;const t=S(b);return Q(t)?t:s+t}
if('<=>'.includes(op[0])){if(Q(a))return a;if(Q(b))return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=N(a);if(Q(x))return x;const y=N(b);if(Q(y))return y;
if(op==='+')return fin(x+y);
if(op==='-')return fin(x-y);
if(op==='*')return fin(x*y);
if(op==='/')return y===0?E('#DIV/0!'):fin(x/y);
if(x===0&&y===0)return E('#NUM!');
if(x===0&&y<0)return E('#DIV/0!');
const p=x**y;return isNaN(p)?E('#NUM!'):fin(p)}
const fm=v=>st(v)?JSON.stringify(v):bo(v)?v?'TRUE':'FALSE':Q(v)?v.e:''+(v||0);
return fs.map(x=>x.k+'\t'+fm(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
