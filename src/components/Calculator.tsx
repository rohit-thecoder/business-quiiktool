"use client";
import {useRouter} from "next/navigation";
import {useState} from "react";
import {findTool,defaults,evaluate,type Result,type Values} from "../lib/tools";
import {money,number} from "../lib/site";
import {load,save,download,csvCell} from "../lib/storage";
const format=(r:Result)=>r.unit==="usd"?money(r.value):number(r.value)+(r.unit==="percent"?"%":r.unit==="ratio"?"x":r.unit==="hours"?" hours":r.unit==="months"?" months":"");
export default function Calculator({slug}:{slug:string}){
 const router=useRouter();
 const t=findTool(slug)!;
 const [inputs,setInputs]=useState<Record<string,string>>(()=>Object.fromEntries(t.fields.map(f=>[f.id,String(f.value)])));
 const [comparison,setComparison]=useState<Result[]|null>(null);
 const [message,setMessage]=useState("");
 const values=Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.trim()===""?NaN:Number(v)])) as Values;
 let results:Result[]=[];let error="";try{results=evaluate(t,values)}catch(e){error=e instanceof Error?e.message:"Check the inputs."}
 function persist(){const old=load<unknown[]>("history",[]);const entries=Array.isArray(old)?old:[];setMessage(save("history",[{slug,values,date:new Date().toISOString()},...entries].slice(0,50))?"Scenario saved to this browser.":"Storage is unavailable.")}
 function favorite(){const old=load<string[]>("favorites",[]);const items=Array.isArray(old)?old:[];setMessage(save("favorites",Array.from(new Set([...items,slug])))?"Added to favorites.":"Storage unavailable.")}
 return <section className="calculator" aria-label={t.title}>
 <div className="panel"><div className="eyebrow">YOUR ASSUMPTIONS</div><h2>Enter your details</h2><p className="muted">Illustrative values. Replace them with your own costs.</p><div className="fields">{t.fields.map(f=><label key={f.id}>{f.label}<input type="number" min={f.min} max={f.max} step={f.step} value={inputs[f.id]} onChange={e=>setInputs({...inputs,[f.id]:e.target.value})}/></label>)}</div><div className="actions"><button className="secondary" onClick={()=>{setInputs(Object.fromEntries(Object.entries(defaults(t)).map(([k,v])=>[k,String(v)])));setMessage("");setComparison(null)}}>Reset</button><button className="secondary" onClick={favorite}>☆ Favorite</button></div></div>
 <div className="panel resultPanel"><div className="eyebrow">ESTIMATED RESULTS</div><h2>Calculation breakdown</h2><div aria-live="polite">{error?<p role="alert" className="error">{error}</p>:results.map((r,i)=><div className={i===0?"primaryResult":"resultRow"} key={r.label}><span>{r.label}</span><strong>{format(r)}</strong></div>)}</div>
 <div className="actions"><button disabled={!!error} onClick={persist}>Save scenario</button><button disabled={!!error} className="secondary" onClick={()=>{download(slug+".csv",["Metric,Value,Unit",...results.map(r=>[r.label,r.value.toFixed(2),r.unit].map(csvCell).join(","))].join("\n"),"text/csv");}}>Export CSV</button><button disabled={!!error} className="secondary" onClick={async()=>{try{await navigator.clipboard.writeText(results.map(r=>r.label+": "+format(r)).join("\n"));setMessage("Results copied.")}catch{setMessage("Clipboard unavailable.")}}}>Copy</button><button disabled={!!error} className="secondary" onClick={()=>setComparison(results)}>Compare scenario</button>{t.category==="Service pricing"&&<button disabled={!!error} className="secondary" onClick={()=>{if(save("quote-transfer",{description:t.title,price:results[2]?.value??results[0].value,tax:values.tax??0}))router.push("/tools/business-quote-generator/");else setMessage("Storage unavailable.")}}>Create quote</button>}</div>
 {comparison&&<div><h3>Scenario comparison</h3><p className="muted">Edit inputs to compare against the saved baseline.</p>{comparison.map((r,i)=><div className="resultRow" key={r.label}><span>{r.label}</span><span>{format(r)} → {results[i]?format(results[i]):"—"}</span></div>)}<button className="secondary" onClick={()=>setComparison(null)}>Clear comparison</button></div>}
 <p role="status" className="muted">{message}</p><p className="fine">Estimates only. Review your real costs, local requirements and tax treatment before making business decisions.</p></div></section>
}
