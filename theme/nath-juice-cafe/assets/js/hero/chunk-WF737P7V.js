var e=0,n=new Set;function s(o){let r=Math.max(e,Math.min(1,o));r!==e&&(e=r,n.forEach(t=>t(e)))}var a=o=>{n.add(o)};export{s as a,a as b};
