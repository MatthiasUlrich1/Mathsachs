import fs from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { DOMParser } = require('@xmldom/xmldom')
export const load = (file) => {
  let t = fs.readFileSync(file, 'utf8').replace(/<!DOCTYPE[^\[>]*(\[[\s\S]*?\])?\s*>/, '').replace(/&ns_[a-z_]+;/g, 'urn:x')
  return new DOMParser({ onError: () => {} }).parseFromString(t, 'image/svg+xml')
}
const mul = (a, b) => [a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1], a[0]*b[2]+a[2]*b[3], a[1]*b[2]+a[3]*b[3], a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5]]
export const parseTransform = (s) => {
  let m = [1,0,0,1,0,0]
  for (const [, fn, args] of (s||'').matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
    const v = args.split(/[\s,]+/).filter(Boolean).map(Number)
    let n
    if (fn==='matrix') n=v
    else if (fn==='translate') n=[1,0,0,1,v[0],v[1]||0]
    else if (fn==='scale') n=[v[0],0,0,v[1]??v[0],0,0]
    else throw new Error('transform '+fn)
    m = mul(m,n)
  }
  return m
}
export const parsePath = (d) => {
  const tok = d.match(/[a-zA-Z]|[-+]?(\d*\.\d+|\d+\.?)([eE][-+]?\d+)?/g) || []
  let i=0, cmd='', x=0,y=0, sx=0, sy=0, lc=null, lq=null
  const rings=[]; let cur=null
  const num=()=>Number(tok[i++])
  const start=(a,b)=>{cur={pts:[[a,b]],closed:false};rings.push(cur)}
  const line=(a,b)=>{ if(!cur) start(x,y); cur.pts.push([a,b]) }
  const bez=(p0,p1,p2,p3)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1])+Math.hypot(p2[0]-p1[0],p2[1]-p1[1])+Math.hypot(p3[0]-p2[0],p3[1]-p2[1]);const n=Math.max(1,Math.min(24,Math.ceil(L/0.6)))
    for(let k=1;k<=n;k++){const t=k/n,u=1-t;line(u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0], u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1])}}
  while(i<tok.length){
    if(/^[a-zA-Z]/.test(tok[i])) cmd=tok[i++]
    const rel=cmd===cmd.toLowerCase(), C=cmd.toUpperCase(), ox=rel?x:0, oy=rel?y:0
    let nc=null,nq=null
    if(C==='M'){x=ox+num();y=oy+num();sx=x;sy=y;start(x,y);cmd=rel?'l':'L'}
    else if(C==='L'){const a=ox+num(),b=oy+num();line(a,b);x=a;y=b}
    else if(C==='H'){const a=ox+num();line(a,y);x=a}
    else if(C==='V'){const b=oy+num();line(x,b);y=b}
    else if(C==='C'){const a=[ox+num(),oy+num()],b=[ox+num(),oy+num()],c=[ox+num(),oy+num()];if(!cur)start(x,y);bez([x,y],a,b,c);nc=b;x=c[0];y=c[1]}
    else if(C==='S'){const a=lc?[2*x-lc[0],2*y-lc[1]]:[x,y],b=[ox+num(),oy+num()],c=[ox+num(),oy+num()];if(!cur)start(x,y);bez([x,y],a,b,c);nc=b;x=c[0];y=c[1]}
    else if(C==='Q'){const q=[ox+num(),oy+num()],c=[ox+num(),oy+num()];if(!cur)start(x,y);bez([x,y],[x+2/3*(q[0]-x),y+2/3*(q[1]-y)],[c[0]+2/3*(q[0]-c[0]),c[1]+2/3*(q[1]-c[1])],c);nq=q;x=c[0];y=c[1]}
    else if(C==='Z'){if(cur)cur.closed=true;x=sx;y=sy;cur=null;cmd=''}
    else if(C==='A'){num();num();num();num();num();const a=ox+num(),b=oy+num();line(a,b);x=a;y=b}
    else throw new Error('cmd '+cmd+' '+i)
    lc=nc;lq=nq
  }
  return rings
}
/** all shapes: {ids:[ancestor..self], cls, fill, rings} in root coordinates */
export const shapes = (doc) => {
  const out=[]
  const css={}
  const st=doc.getElementsByTagName('style'); for(let i=0;i<st.length;i++) for(const [,c,body] of st[i].textContent.matchAll(/\.([\w-]+)\s*\{([^}]*)\}/g)){const f=body.match(/(?:^|;)\s*fill:\s*([^;]+)/);if(f)css[c]=f[1].trim()}
  const walk=(el,m,ids,cls,fill)=>{
    const tag=el.localName
    if(['defs','pattern','metadata','namedview','foreignObject','clipPath','style'].includes(tag))return
    const t=el.getAttribute('transform'); if(t)m=mul(m,parseTransform(t))
    const id=el.getAttribute('id'); if(id)ids=[...ids,id]
    const c=el.getAttribute('class'); if(c)cls=cls+' '+c
    const f=el.getAttribute('fill')||(el.getAttribute('style')||'').match(/fill:\s*([^;]+)/)?.[1]; if(f)fill=f
    if(c&&css[c.trim()])fill=css[c.trim()]
    let rings=null
    if(tag==='path')rings=parsePath(el.getAttribute('d')||'')
    else if(tag==='polygon'||tag==='polyline'){const v=(el.getAttribute('points')||'').trim().split(/[\s,]+/).map(Number);const pts=[];for(let i=0;i+1<v.length;i+=2)pts.push([v[i],v[i+1]]);rings=[{pts,closed:tag==='polygon'}]}
    if(rings){const stroke=el.getAttribute('stroke');out.push({tag,ids,cls,fill,stroke,rings:rings.map(r=>({closed:r.closed,pts:r.pts.map(([a,b])=>[m[0]*a+m[2]*b+m[4],m[1]*a+m[3]*b+m[5]])}))})}
    for(let k=el.firstChild;k;k=k.nextSibling) if(k.nodeType===1)walk(k,m,ids,cls,fill)
  }
  walk(doc.documentElement,[1,0,0,1,0,0],[],'',null)
  return out
}
