"use client";
import {useRouter} from "next/navigation";
import {useEffect,useState,useRef,type FormEvent} from "react";
import {findTool,evaluate,type Field,type Result,type Values} from "../lib/tools";
import {money,number} from "../lib/site";
import {load,save,download,csvCell} from "../lib/storage";
import {Icon} from "./Visuals";

const format=(r:Result)=>r.unit==="usd"?money(r.value):number(r.value)+(r.unit==="percent"?"%":r.unit==="ratio"?"x":r.unit==="hours"?" hours":r.unit==="months"?" months":"");
const initialInputs=(fields:Field[])=>Object.fromEntries(fields.map(f=>[f.id,f.input==="date"?new Date(f.value*86400000).toISOString().slice(0,10):f.input==="time"?String(Math.floor(f.value/60)).padStart(2,"0")+":"+String(f.value%60).padStart(2,"0"):String(f.value)]));
function parseInput(field:Field,raw:string){if(!raw.trim())return NaN;if(field.input==="date"){if(!/^\d{4}-\d{2}-\d{2}$/.test(raw))return NaN;const d=Date.parse(raw+"T00:00:00Z");return Number.isFinite(d)&&new Date(d).toISOString().slice(0,10)===raw?d/86400000:NaN}if(field.input==="time"){if(!/^\d{2}:\d{2}$/.test(raw))return NaN;const [h,m]=raw.split(":").map(Number);return h<24&&m<60?h*60+m:NaN}return Number(raw)}
type Calculation={id:number;values:Values;results:Result[]};

function AnimatedResults({results}:{results:Result[]}){
 const [progress,setProgress]=useState(0);
 useEffect(()=>{
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  let start:number|undefined;
  const tick=(now:number)=>{
   if(media.matches){setProgress(1);return}
   start??=now;
   const fraction=Math.min(1,(now-start)/800);
   setProgress(1-Math.pow(1-fraction,3));
   if(fraction<1)frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(frame);
 },[]);
 return <div className="calculatedValues">{results.map((r,i)=><div className={i===0?"primaryResult animatedPrimary":"resultRow animatedRow"} key={r.label}><span>{r.label}</span><strong className="animatedNumber"><span aria-hidden="true" className="countingValue">{format({...r,value:progress===1?r.value:r.value*progress})}</span><span className="calculatorSrOnly">{format(r)}</span></strong></div>)}</div>
}

export default function Calculator({slug}:{slug:string}){
 const router=useRouter();
 const t=findTool(slug)!;
 const [inputs,setInputs]=useState<Record<string,string>>(()=>initialInputs(t.fields));
 const [calculation,setCalculation]=useState<Calculation|null>(null);
 const [comparison,setComparison]=useState<Result[]|null>(null);
 const [message,setMessage]=useState("");
 const [error,setError]=useState("");
 const [edited,setEdited]=useState(false);
 const sequence=useRef(0);
 const resultsRef=useRef<HTMLDivElement>(null);
 const results=calculation?.results??[];
 function calculate(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const values=Object.fromEntries(t.fields.map(f=>[f.id,parseInput(f,inputs[f.id]??"")])) as Values;
  try{
   const next=evaluate(t,values);
   sequence.current+=1;
   setCalculation({id:sequence.current,values,results:next});setError("");setEdited(false);setMessage("");
   if(window.matchMedia("(max-width: 850px)").matches){
    resultsRef.current?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});
   }
  }catch(e){
   setCalculation(null);setError(e instanceof Error?e.message:"Check the inputs.");setMessage("");setEdited(false);
  }
 }
 function change(id:string,value:string){
  setInputs(previous=>({...previous,[id]:value}));
  setEdited(Boolean(calculation)||edited);setCalculation(null);setError("");setMessage("");
 }
 function reset(){
  setInputs(initialInputs(t.fields));
  setCalculation(null);setComparison(null);setMessage("");setError("");setEdited(false);
 }
 function persist(){
  if(!calculation)return;
  const old=load<unknown[]>("history",[]);const entries=Array.isArray(old)?old:[];
  setMessage(save("history",[{slug,values:calculation.values,date:new Date().toISOString()},...entries].slice(0,50))?"Scenario saved to this browser.":"Storage is unavailable.");
 }
 function favorite(){const old=load<string[]>("favorites",[]);const items=Array.isArray(old)?old:[];setMessage(save("favorites",Array.from(new Set([...items,slug])))?"Added to favorites.":"Storage unavailable.")}
 return <section className="calculator" aria-label={t.title}>
 <form className="panel calculatorForm" onSubmit={calculate} noValidate>
  <div className="eyebrow">YOUR ASSUMPTIONS</div><h2>Enter your details</h2><p className="muted">Illustrative values. Replace them with your own costs, then select Calculate.</p>
  {slug==="time-card-calculator"&&<p className="timeCardHelp">Use 12- or 24-hour clock inputs as shown by your browser. Set both times equal and break to zero for days off. An earlier end time means the shift ends after midnight.</p>}
  <div className={slug==="time-card-calculator"?"fields timeCardFields":"fields"}>{t.fields.map(f=><label key={f.id}>{f.label}<input type={f.input||"number"} min={f.input==="date"?new Date(f.min*86400000).toISOString().slice(0,10):f.input==="time"?undefined:f.min} max={f.input==="date"?new Date(f.max*86400000).toISOString().slice(0,10):f.input==="time"?undefined:f.max} step={f.input==="time"?60:f.step} value={inputs[f.id]} onChange={e=>change(f.id,e.target.value)}/></label>)}</div>
  {error&&<p role="alert" className="error calculatorError">{error}</p>}
  <div className="calculateActions"><button className="calculateButton" type="submit"><Icon name="calculator" size={21}/><span>Calculate</span><Icon name="arrow" size={20}/></button><div className="actions"><button type="button" className="secondary" onClick={reset}>Reset</button><button type="button" className="secondary" onClick={favorite}>☆ Favorite</button></div></div>
 </form>
 <div className="panel resultPanel" ref={resultsRef}>
  <div className="eyebrow">ESTIMATED RESULTS</div><h2>Calculation breakdown</h2>
  <div className="calculatorSrOnly" role="status" aria-live="polite" aria-atomic="true">{calculation?"Calculation complete. "+results.map(r=>r.label+": "+format(r)).join(". "):edited?"Inputs changed. Calculate again to update results.":""}</div>
  {calculation?<AnimatedResults key={calculation.id} results={results}/>:<div className="calculatorEmpty"><div className="calculatorEmptyGrid" aria-hidden="true"/><span className="calculatorEmptyIcon"><Icon name="chart" size={30}/></span><h3>{edited?"Ready to recalculate?":"Your results will appear here"}</h3><p>{edited?"Your inputs have changed. Press Calculate to see the updated results.":error?"Correct the highlighted input requirements, then press Calculate again.":"Enter your details and press Calculate to see your estimated results and breakdown."}</p></div>}
  {calculation&&<div className="actions calculatedActions"><button onClick={persist}>Save scenario</button><button className="secondary" onClick={()=>download(slug+".csv",["Metric,Value,Unit",...results.map(r=>[r.label,r.value.toFixed(2),r.unit].map(csvCell).join(","))].join("\n"),"text/csv")}>Export CSV</button><button className="secondary" onClick={async()=>{try{await navigator.clipboard.writeText(results.map(r=>r.label+": "+format(r)).join("\n"));setMessage("Results copied.")}catch{setMessage("Clipboard unavailable.")}}}>Copy</button><button className="secondary" onClick={()=>setComparison(results)}>Compare scenario</button>{t.category==="Service pricing"&&<button className="secondary" onClick={()=>{if(save("quote-transfer",{description:t.title,price:results[2]?.value??results[0].value,tax:calculation.values.tax??0}))router.push("/tools/business-quote-generator/");else setMessage("Storage unavailable.")}}>Create quote</button>}</div>}
  {comparison&&<div className="scenarioComparison"><h3>Scenario comparison</h3><p className="muted">Edit inputs and press Calculate to compare against the saved baseline.</p>{comparison.map(r=>{const current=results.find(x=>x.label===r.label);return <div className="resultRow" key={r.label}><span>{r.label}</span><span>{format(r)} → {current?format(current):"—"}</span></div>})}<button className="secondary" onClick={()=>setComparison(null)}>Clear comparison</button></div>}
  <p role="status" className="muted">{message}</p><p className="fine">Estimates only. Review your real costs, local requirements and tax treatment before making business decisions.</p>
 </div></section>
}
