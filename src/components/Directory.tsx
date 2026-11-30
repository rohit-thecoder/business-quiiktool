"use client";
import Link from "next/link";
import {useState} from "react";
import {tools} from "../lib/tools";
import {documents} from "../lib/documents";
const entries=[...tools,...documents.map(d=>({...d,category:"Documents"}))];
export default function Directory({initial=""}:{initial?:string}){const [q,setQ]=useState(""),[category,setCategory]=useState(initial);const cats=[...new Set(entries.map(t=>t.category))];const filtered=entries.filter(t=>(!category||t.category===category)&&((t.title+" "+t.description+" "+t.category).toLowerCase().includes(q.trim().toLowerCase())));return <section><div className="directoryControls"><label>Find a business tool<input type="search" placeholder="Search cleaning, invoice, profit..." value={q} onChange={e=>setQ(e.target.value)}/></label><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{cats.map(c=><option key={c}>{c}</option>)}</select></label></div><p className="muted" aria-live="polite">{filtered.length} tools</p><div className="tiles">{filtered.map(t=><Link className="tile" href={"/tools/"+t.slug+"/"} key={t.slug}><span className="eyebrow">{t.category}</span><h3>{t.title}</h3><p>{t.description}</p><span className="arrow">Open tool ↗</span></Link>)}</div>{!filtered.length&&<p>No matching tools. Try a different term.</p>}</section>}
