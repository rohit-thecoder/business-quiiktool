"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {findTool} from "../lib/tools";
import {documents} from "../lib/documents";
import {BrandMark,Icon} from "./Visuals";
import Theme from "./Theme";
const items=[{href:"/",label:"Home"},{href:"/tools/",label:"All tools"},{href:"/categories/service-pricing/",label:"Pricing"},{href:"/categories/financial/",label:"Finance"},{href:"/categories/documents/",label:"Documents"},{href:"/guides/",label:"Guides"},{href:"/templates/",label:"Templates"},{href:"/workspace/",label:"Workspace"}];
function activeRoute(pathname:string){const path=pathname.replace(/\/$/,"")||"/";if(path.startsWith("/tools/")){const slug=path.split("/")[2];if(documents.some(d=>d.slug===slug))return "/categories/documents/";const category=findTool(slug)?.category;if(category==="Service pricing")return "/categories/service-pricing/";if(category==="Financial")return "/categories/financial/";return "/tools/"}if(path.startsWith("/categories/")){const exact=items.find(i=>i.href.replace(/\/$/,"")===path);return exact?.href||"/tools/"}return items.find(i=>i.href.replace(/\/$/,"")===path||(i.href!=="/"&&path.startsWith(i.href)))?.href||(path==="/"?"/":"")}
export default function Navigation(){const path=usePathname();const active=activeRoute(path||"/");const [open,setOpen]=useState(false);return <header className="header"><div className="nav"><Link href="/" className="brand" onClick={()=>setOpen(false)}><BrandMark/><span className="brandText">QuiikTool<span>BUSINESS</span></span></Link><nav className={open?"navLinks isOpen":"navLinks"} aria-label="Main navigation">{items.map(item=><Link key={item.href} href={item.href} onClick={()=>setOpen(false)} className={active===item.href?"navActive":""} aria-current={active===item.href?"page":undefined}>{item.label}</Link>)}</nav><div className="navActions"><Theme/><button className="secondary mobileToggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}><Icon name={open?"close":"menu"}/></button></div></div></header>}
