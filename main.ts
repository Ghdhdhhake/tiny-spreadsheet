import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E={};const[D0,V,R,Nm,NA,Nu,Ci]="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ").map(c=>E[c]={e:c});
const y=v=>v?.e!==undefined;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(s,c,r){
const t=[];let m,w=0;
TR.lastIndex=0;
for(let a=0;a<s.length;){
if(!s.slice(a).trim())break;
TR.lastIndex=a;
if(!(m=TR.exec(s)))throw new Error;
a=TR.lastIndex;
if(m[1])t.push(['l',+m[1]]);
else if(m[2])t.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]){const[g1,g2]=m[3].replaceAll('$','').split(':'),h1=C(g1),h2=g2===undefined?h1:C(g2),q=[Math.min(h1[0],h2[0]),Math.min(h1[1],h2[1]),Math.max(h1[0],h2[0]),Math.max(h1[1],h2[1])];if(g2===undefined)t.push(['r',h1[0],h1[1]]);else t.push(['g',...q]);if(c>=q[0]&&c<=q[2]&&r>=q[1]&&r<=q[3])w=1;}
else if(m[4])t.push(['w',m[4].toUpperCase()]);
else t.push(['o',m[5]]);
}
let i=0;
const io=v=>t[i]&&t[i][0]==='o'&&t[i][1]===v;
const OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{
const e=t[i++];
if(!e)throw new Error;
if(e[0]==='l'||e[0]==='r'||e[0]==='g')return e;
if(e[0]==='w'){
if(io('(')){i++;const a=[];while(!io(')')){if(a.length)i++;a.push(ex(1));}i++;return['f',e[1],a];}
if(e[1]==='TRUE'||e[1]==='FALSE')return['l',e[1]==='TRUE'];
return['n',e[1]];
}
if(e[1]==='('){const a=ex(1);if(!io(')'))throw new Error;i++;return a;}
throw new Error;
};
const ex=m=>{
let a;
if(io('-')||io('+'))a=['u',t[i++][1],ex(6)];
else a=pr();
while(io('%')){i++;a=['p',a];}
while(t[i]&&t[i][0]==='o'&&(OP[t[i][1]]??0)>=m){const o=t[i++][1];a=['b',o,a,ex(OP[o]+1)];}
return a;
};
const f=ex(1);
if(t[i])throw new Error;
return[f,w];
}
function W(s){
const a=[],o=[];
for(const l of s.split('\n')){
if(!l)continue;
const tb=l.indexOf('\t'),rf=l.slice(0,tb),[c,r]=C(rf),t=l.slice(tb+1),x={};
if(t[0]==='='){try{x.a=P(t.slice(1),c,r);}catch{x.a=[['n','?'],0];}o.push(rf);}
else x.v=t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;
a[r*32+c]=x;
}
const vs=new Set();
const n=x=>isFinite(x)?x:Nu;
const c=(p,q)=>{
const x=a[q*32+p];
if(!x)return null;
if(x.a===undefined)return x.v;
if(x.v!==undefined)return x.v;
if(x.a[1])return x.v=Ci;
if(vs.has(x))return Ci;
vs.add(x);
x.v=X(x.a[0]);
if(x.v===null)x.v=0;
vs.delete(x);
return x.v;
};
const M=v=>typeof v=='string'?((m)=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v)):typeof v=='number'?v:v===null?0:y(v)?v:v?1:0;
const S=v=>typeof v=='string'?v:v===null?'':y(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
const B=v=>typeof v!='string'?typeof v=='boolean'?v:y(v)?v:v===null?false:v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:V;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=(v,b)=>v===null?(typeof b=='number'?0:typeof b=='string'?'':false):v;
const O=(v,b)=>{
v=df(v,b);b=df(b,v);
const x=k(v),z=k(b);
if(x!==z)return x<z?-1:1;
if(x===1){v=v.toLowerCase();b=b.toLowerCase();return v<b?-1:v>b?1:0;}
const u=+v,w=+b;
return u<w?-1:u>w?1:0;
};
const Q=v=>v[0]==='g'?v.slice(1):v[0]==='r'?[v[1],v[2],v[1],v[2]]:null;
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
if(x===null||v===null||y(x)||y(v)||k(x)!==k(v))continue;
const o=O(x,v);
if(t===0){if(o===0)return q;}
else if(t===1?o<=0:o>=0)f=q;
else break;
}
return f;
};
const h=v=>y(v)?v:Math.trunc(v);
const sd=(a,l)=>{
const t=S(X(a[0]));
if(y(t))return t;
const n=a.length===2?h(M(X(a[1]))):1;
if(y(n))return n;
return l?t.slice(0,n):n===0?'':t.slice(-n);
};
const pt=(a,k)=>{
let n=M(X(a[0]));
if(y(n))return n;
n=Math.floor(n);
const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
};
const sm=a=>{const x=U(a);if(y(x))return x;let s=0;for(const z of x)s+=z;return[s,x.length];};
const ex2=(a,t)=>{const x=U(a);if(y(x))return x;let m=x.length?x[0]:0;for(const z of x)if(t?z>m:z<m)m=z;return m;};
const F={__proto__:null,
SUM:a=>{const r=sm(a);return y(r)?r:n(r[0]);},
AVERAGE:a=>{const r=sm(a);return y(r)?r:r[1]?n(r[0]/r[1]):D0;},
MIN:a=>ex2(a,0),
MAX:a=>ex2(a,1),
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
const t=B(X(a[0]));
if(y(t))return t;
return t?X(a[1]):a.length===3?X(a[2]):false;
},
VLOOKUP:a=>{
const t=X(a[0]);
if(y(t))return t;
if(t===null)return NA;
const q=Q(a[1]);
if(!q)return V;
const s=h(M(X(a[2])));
if(y(s))return s;
const p=a.length===4?B(X(a[3])):true;
if(y(p))return p;
if(s>q[2]-q[0]+1)return R;
const r=K(t,Z([q[0],q[1],q[0],q[3]]),p?1:0);
return r<0?NA:c(q[0]+s-1,q[1]+r);
},
INDEX:a=>{
const q=Q(a[0]);
if(!q)return V;
let r=h(M(X(a[1])));
if(y(r))return r;
let s=1;
if(a.length===3){s=h(M(X(a[2])));if(y(s))return s;}
if(r<1||s<1)return V;
if(r>q[3]-q[1]+1||s>q[2]-q[0]+1)return R;
return c(q[0]+s-1,q[1]+r-1);
},
MATCH:a=>{
const t=X(a[0]);
if(y(t))return t;
if(t===null)return NA;
const q=Q(a[1]);
if(!q)return V;
let p=1;
if(a.length===3){p=h(M(X(a[2])));if(y(p))return p;p=p<0?-1:p>0?1:0;}
const r=K(t,Z(q),p);
return r<0?NA:r+1;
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
const t=S(X(a[0]));
return y(t)?t:t.length;
},
DATE:a=>{
const p=[];
for(const x of a){const t=h(M(X(x)));if(y(t))return t;p.push(t);}
const[z,m,d]=p;
if(z<1900||z>9999)return Nu;
const s=Date.UTC(z,m-1,d)/864e5+25569;
return s!==s?Nu:s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function X(t){
switch(t[0]){
case 'l':return t[1];
case 'r':return c(t[1],t[2]);
case 'g':return V;
case 'n':return Nm;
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
const f=F[t[1]];
return f===undefined?Nm:f(t[2]);
}
case 'b':{
const o=t[1],a=X(t[2]),p=X(t[3]);
if(o==='&'){const s=S(a);if(y(s))return s;const u=S(p);return y(u)?u:s+u;}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(y(a))return a;if(y(p))return p;const u=O(a,p);return o==='='?u===0:o==='<>'?u!==0:o==='<'?u<0:o==='>'?u>0:o==='<='?u<=0:u>=0;}
const x=M(a);if(y(x))return x;const z=M(p);if(y(z))return z;
if(o==='+')return n(x+z);
if(o==='-')return n(x-z);
if(o==='*')return n(x*z);
if(o==='/')return z===0?D0:n(x/z);
if(x===0&&z===0)return Nu;
if(x===0&&z<0)return D0;
const q=x**z;
return q!==q?Nu:n(q);
}
}
}
const m=v=>y(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v===0?0:v);
return o.map(r=>r+'\t'+m(c(...C(r)))+'\n').join('');
}
for(const id of readdirSync(I).sort()){
mkdirSync(O+'/'+id,{recursive:true});
let o,t;
try{t=readFileSync(I+'/'+id+'/workbook.txt','utf8');o=W(t);}
catch{o=(t||'').split('\n').filter(l=>l.includes('\t=')).map(l=>l.slice(0,l.indexOf('\t'))+'\t#VALUE!\n').join('');}
writeFileSync(O+'/'+id+'/values.txt',o);
}
