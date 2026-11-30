export function load<T>(key:string,fallback:T):T{try{const value=localStorage.getItem("qb:v1:"+key);return value===null?fallback:JSON.parse(value) as T}catch{return fallback}}
export function save<T>(key:string,data:T):boolean{try{localStorage.setItem("qb:v1:"+key,JSON.stringify(data));return true}catch{return false}}
export function download(name:string,body:string,type="text/plain"){const url=URL.createObjectURL(new Blob([body],{type}));const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export function csvCell(value:string|number){let s=String(value);if(typeof value==="string"&&/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
