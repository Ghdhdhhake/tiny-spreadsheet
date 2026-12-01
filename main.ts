import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E={};for(const c of"#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" "))E[c]={e:c};
const y=v=>v&&typeof v=='object'&&typeof v.e=='string';
const L=Math.floor,G=Math.sign,T=Math.trunc;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(s){
 const t=[];let m;
 R.lastIndex=0;
 for(let a=0;a<s.length;){
  if(/^\s*$/.test(s.slice(a)))break;
  R.lastIndex=a;m=R.exec(s);
  if(!m)throw new Error;
  a=R.lastIndex;
  if(m[1]!==undefined)t.push(['l',+m[1]]);
  else if(m[2]!==undefined)t.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);
  else if(m[3]!==undefined){const[g1,g2]=m[3].replaceAll('$','').split(':'),h1=C(g1);if(g2===undefined)t.push(['r',h1[0],h1[1]]);else{const h2=C(g2);t.push(['g',Math.min(h1[0],h2[0]),Math.min(h1[1],h2[1]),Math.max(h1[0],h2[0]),Math.max(h1[1],h2[1])]);}}
  else if(m[4]!==undefined)t.push(['w',m[4].toUpperCase()]);
  else t.push(['o',m[5]]);
 }
 let i=0;
 const io=v=>t[i]!==undefined&&t[i][0]==='o'&&t[i][1]===v;
 const xp=v=>{if(!io(v))throw new Error;i++;};
 const bn=(n,p)=>()=>{let a=n();while(t[i]!==undefined&&t[i][0]==='o'&&p.includes(t[i][1])){const e=t[i++][1];a=['b',e,a,n()];}return a;};
 const pr=()=>{
  const e=t[i++];
  if(e===undefined)throw new Error;
  if(e[0]==='l'||e[0]==='r'||e[0]==='g')return e;
  if(e[0]==='w'){
   if(io('(')){i++;const a=[];if(!io(')')){a.push(cm());while(io(',')){i++;a.push(cm());}}xp(')');return['f',e[1],a];}
   if(e[1]==='TRUE')return['l',true];
   if(e[1]==='FALSE')return['l',false];
   return['n',e[1]];
  }
  if(e[1]==='('){const a=cm();xp(')');return a;}
  throw new Error;
 };
 const un=()=>io('-')||io('+')?['u',t[i++][1],un()]:pr();
 const pc=()=>{let a=un();while(io('%')){i++;a=['p',a];}return a;};
 const pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),cc=bn(sm,['&']),cm=bn(cc,['=','<>','<','>','<=','>=']);
 const f=cm();
 if(t[i]!==undefined)throw new Error;
 return f;
}
const A=(t,s,q)=>{
 if(t[0]==='r')s.push(t);
 else if(t[0]==='g')q.push(t);
 else if(t[0]==='b'){A(t[2],s,q);A(t[3],s,q);}
 else if(t[0]==='u')A(t[2],s,q);
 else if(t[0]==='p')A(t[1],s,q);
 else if(t[0]==='f')for(const a of t[2])A(a,s,q);
};
const D=(y,m,d)=>{y-=m<=2?1:0;const e=L(y/400),o=y-e*400;return e*146097+o*365+L(o/4)-L(o/100)+L((153*(m+(m>2?-3:9))+2)/5)+d-1-719468;};
const V=z=>{z+=719468;const e=L(z/146097),d=z-e*146097,o=L((d-L(d/1460)+L(d/36524)-L(d/146096))/365),a=d-(365*o+L(o/4)-L(o/100)),p=L((5*a+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,a-L((153*p+2)/5)+1];};
const H=D(1899,12,30);
function W(s){
 const a=new Map(),o=[];
 for(const l of s.split('\n')){
  if(!l)continue;
  const tb=l.indexOf('\t'),[c,r]=C(l.slice(0,tb)),t=l.slice(tb+1),x={c,r};
  if(t[0]==='='){x.f=1;try{x.a=P(t.slice(1));}catch{x.a=null;}o.push(l.slice(0,tb));}
  else x.v=t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;
  a.set(r*32+c,x);
 }
 const w=[...a.values()].filter(x=>x.f),d=new Map();
 for(const f of w){
  const n=[],q=[];
  if(f.a)A(f.a,n,q);
  const p=new Set();
  for(const s of n){const g=a.get(s[2]*32+s[1]);if(g&&g.f)p.add(g);}
  for(const t of q)for(const g of w)if(g.c>=t[1]&&g.c<=t[3]&&g.r>=t[2]&&g.r<=t[4])p.add(g);
  d.set(f,[...p]);
 }
 const g=new Set();
 {
  let n=0;const x=new Map(),z=new Map(),u=[],m=new Set();
  const vs=v=>{
   x.set(v,n);z.set(v,n);n++;u.push(v);m.add(v);
   for(const e of d.get(v)){
    if(!x.has(e)){vs(e);z.set(v,Math.min(z.get(v),z.get(e)));}
    else if(m.has(e))z.set(v,Math.min(z.get(v),x.get(e)));
   }
   if(z.get(v)===x.get(v)){
    const q=[];let e;
    do{e=u.pop();m.delete(e);q.push(e);}while(e!==v);
    if(q.length>1||d.get(v).includes(v))for(const b of q)g.add(b);
   }
  };
  for(const f of w)if(!x.has(f))vs(f);
 }
 const n=x=>Number.isFinite(x)?x:E['#NUM!'];
 const c=(p,q)=>{
  const x=a.get(q*32+p);
  if(!x)return null;
  if(!x.f)return x.v;
  if(g.has(x))return E['#CIRC!'];
  if(x.v===undefined){x.v=x.a?X(x.a):E['#VALUE!'];if(x.v===null)x.v=0;}
  return x.v;
 };
 const M=v=>{
  if(typeof v=='number')return v;
  if(v===null)return 0;
  if(y(v))return v;
  if(typeof v=='boolean')return v?1:0;
  const m=N.exec(v);
  return m===null?E['#VALUE!']:m[2]?+m[1]/100:+m[1];
 };
 const S=v=>{
  if(typeof v=='string')return v;
  if(v===null)return'';
  if(y(v))return v;
  if(typeof v=='boolean')return v?'TRUE':'FALSE';
  return v===0?'0':String(Number(v.toPrecision(15)));
 };
 const B=v=>{
  if(typeof v=='boolean')return v;
  if(y(v))return v;
  if(v===null)return false;
  if(typeof v=='number')return v!==0;
  const u=v.toUpperCase();
  return u==='TRUE'?true:u==='FALSE'?false:E['#VALUE!'];
 };
 const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const O=(v,b)=>{
  if(v===null||b===null){
   if(v===null&&b===null)return 0;
   if(v===null)v=typeof b=='number'?0:typeof b=='string'?'':false;
   else b=typeof v=='number'?0:typeof v=='string'?'':false;
  }
  const x=k(v),z=k(b);
  if(x!==z)return x<z?-1:1;
  if(x===1){const p=v.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}
  const u=+v,w=+b;
  return u<w?-1:u>w?1:0;
 };
 const j=(v,b)=>v!==null&&b!==null&&!y(v)&&!y(b)&&k(v)===k(b);
 const Q=v=>v[0]==='g'?[v[1],v[2],v[3],v[4]]:v[0]==='r'?[v[1],v[2],v[1],v[2]]:null;
 const Z=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let e=q[0];e<=q[2];e++)o.push(c(e,r));return o;};
 const U=a=>{
  const o=[];
  for(const x of a){
   const q=Q(x);
   if(q){for(const v of Z(q)){if(y(v))return v;if(typeof v=='number')o.push(v);}}
   else{const z=M(X(x));if(y(z))return z;o.push(z);}
  }
  return o;
 };
 const K=(v,l,t)=>{
  let f=-1;
  for(let q=0;q<l.length;q++){
   const x=l[q];
   if(!j(x,v))continue;
   const o=O(x,v);
   if(t===0){if(o===0)return q;}
   else if(t===1?o<=0:o>=0)f=q;
   else break;
  }
  return f;
 };
 const h=v=>y(v)?v:T(v);
 const e=(a,l,m)=>a.length>=l&&a.length<=m;
 const sd=(a,l)=>{
  if(!e(a,1,2))return E['#VALUE!'];
  const t=S(X(a[0]));
  if(y(t))return t;
  const n=a.length===2?h(M(X(a[1]))):1;
  if(y(n))return n;
  if(n<0)return E['#VALUE!'];
  return l?t.slice(0,n):n===0?'':t.slice(-n);
 };
 const pt=(a,k)=>{
  if(!e(a,1,1))return E['#VALUE!'];
  let n=M(X(a[0]));
  if(y(n))return n;
  n=L(n);
  if(n<61||n>2958465)return E['#NUM!'];
  return V(n+H)[k];
 };
 const sm=a=>{const x=U(a);if(y(x))return x;let s=0;for(const z of x)s+=z;return[s,x.length];};
 const ex=(a,t)=>{const x=U(a);if(y(x))return x;let m=x.length?x[0]:0;for(const z of x)if(t?z>m:z<m)m=z;return m;};
 const F={
  SUM:a=>{const r=sm(a);return y(r)?r:n(r[0]);},
  AVERAGE:a=>{const r=sm(a);return y(r)?r:r[1]?n(r[0]/r[1]):E['#DIV/0!'];},
  MIN:a=>ex(a,0),
  MAX:a=>ex(a,1),
  COUNT:a=>{
   let t=0;
   for(const x of a){
    const q=Q(x);
    if(q){for(const v of Z(q))if(typeof v=='number')t++;continue;}
    const v=X(x);
    if(typeof v=='number')t++;
    else if(typeof v=='boolean'||(typeof v=='string'&&!y(M(v))))t++;
   }
   return t;
  },
  IF:a=>{
   if(!e(a,2,3))return E['#VALUE!'];
   const t=B(X(a[0]));
   if(y(t))return t;
   return t?X(a[1]):a.length===3?X(a[2]):false;
  },
  VLOOKUP:a=>{
   if(!e(a,3,4))return E['#VALUE!'];
   const t=X(a[0]);
   if(y(t))return t;
   if(t===null)return E['#N/A'];
   const q=Q(a[1]);
   if(!q)return E['#VALUE!'];
   const s=h(M(X(a[2])));
   if(y(s))return s;
   const p=a.length===4?B(X(a[3])):true;
   if(y(p))return p;
   if(s<1)return E['#VALUE!'];
   if(s>q[2]-q[0]+1)return E['#REF!'];
   const r=K(t,Z([q[0],q[1],q[0],q[3]]),p?1:0);
   return r<0?E['#N/A']:c(q[0]+s-1,q[1]+r);
  },
  INDEX:a=>{
   if(!e(a,2,3))return E['#VALUE!'];
   const q=Q(a[0]);
   if(!q)return E['#VALUE!'];
   let r=h(M(X(a[1])));
   if(y(r))return r;
   let s=1;
   if(a.length===3){s=h(M(X(a[2])));if(y(s))return s;}
   else if(q[1]===q[3]&&q[2]>q[0]){s=r;r=1;}
   if(r<1||s<1)return E['#VALUE!'];
   if(r>q[3]-q[1]+1||s>q[2]-q[0]+1)return E['#REF!'];
   return c(q[0]+s-1,q[1]+r-1);
  },
  MATCH:a=>{
   if(!e(a,2,3))return E['#VALUE!'];
   const t=X(a[0]);
   if(y(t))return t;
   if(t===null)return E['#N/A'];
   const q=Q(a[1]);
   if(!q)return E['#VALUE!'];
   let p=1;
   if(a.length===3){p=h(M(X(a[2])));if(y(p))return p;p=G(p);}
   if(q[1]!==q[3]&&q[0]!==q[2])return E['#N/A'];
   const r=K(t,Z(q),p);
   return r<0?E['#N/A']:r+1;
  },
  CONCAT:a=>{
   let s='';
   for(const x of a){
    const q=Q(x);
    for(const v of q?Z(q):[X(x)]){
     const t=S(v);
     if(y(t))return t;
     s+=t;
    }
   }
   return s;
  },
  LEFT:a=>sd(a,true),
  RIGHT:a=>sd(a,false),
  LEN:a=>{
   if(!e(a,1,1))return E['#VALUE!'];
   const t=S(X(a[0]));
   return y(t)?t:t.length;
  },
  DATE:a=>{
   if(!e(a,3,3))return E['#VALUE!'];
   const p=[];
   for(const x of a){const t=h(M(X(x)));if(y(t))return t;p.push(t);}
   const[z,m,d]=p;
   if(z<1900||z>9999)return E['#NUM!'];
   const q=z*12+m-1,w=L(q/12),s=D(w,q-w*12+1,1)+d-1-H;
   return s<61||s>2958465?E['#NUM!']:s;
  },
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 function X(t){
  switch(t[0]){
   case 'l':return t[1];
   case 'r':return c(t[1],t[2]);
   case 'g':return E['#VALUE!'];
   case 'n':return E['#NAME?'];
   case 'u':{
    const a=X(t[2]);
    if(t[1]==='+')return a;
    const x=M(a);
    return y(x)?x:x===0?0:-x;
   }
   case 'p':{
    const x=M(X(t[1]));
    return y(x)?x:x/100;
   }
   case 'f':{
    const f=Object.hasOwn(F,t[1])?F[t[1]]:undefined;
    return f===undefined?E['#NAME?']:f(t[2]);
   }
   case 'b':return b(t[1],X(t[2]),X(t[3]));
  }
 }
 function b(o,a,p){
  if(o==='&'){
   const s=S(a);
   if(y(s))return s;
   const t=S(p);
   return y(t)?t:s+t;
  }
  if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){
   if(y(a))return a;
   if(y(p))return p;
   const t=O(a,p);
   return o==='='?t===0:o==='<>'?t!==0:o==='<'?t<0:o==='>'?t>0:o==='<='?t<=0:t>=0;
  }
  const x=M(a);
  if(y(x))return x;
  const z=M(p);
  if(y(z))return z;
  if(o==='+')return n(x+z);
  if(o==='-')return n(x-z);
  if(o==='*')return n(x*z);
  if(o==='/')return z===0?E['#DIV/0!']:n(x/z);
  if(x===0&&z===0)return E['#NUM!'];
  if(x===0&&z<0)return E['#DIV/0!'];
  const q=Math.pow(x,z);
  return Number.isNaN(q)?E['#NUM!']:n(q);
 }
 const m=v=>y(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
 return o.map(r=>{const[t,u]=C(r);return r+'\t'+m(c(t,u))+'\n';}).join('');
}
for(const id of readdirSync(I).sort()){
 mkdirSync(join(O,id),{recursive:true});
 let o,t;
 try{t=readFileSync(join(I,id,'workbook.txt'),'utf8');o=W(t);}
 catch{
  try{o=t.split('\n').filter(l=>/^[A-Z][1-9]\d{0,2}\t=/.test(l)).map(l=>l.slice(0,l.indexOf('\t'))+'\t#VALUE!\n').join('');}catch{continue;}
 }
 writeFileSync(join(O,id,'values.txt'),o);
}
