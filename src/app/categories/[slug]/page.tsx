import Link from "next/link";
import {notFound} from "next/navigation";
import {Icon,categoryStyle} from "../../../components/Visuals";
import Directory from "../../../components/Directory";
import {categories} from "../../../lib/tools";
const names=[...categories,"Documents"];const slugOf=(s:string)=>s.toLowerCase().replaceAll(" ","-");
export const dynamicParams=false;
export function generateStaticParams(){return names.map(n=>({slug:slugOf(n)}))}
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const {slug}=await params;const n=names.find(s=>slugOf(s)===slug);return{title:n+" Tools",description:"Free "+n?.toLowerCase()+" tools for small business owners.",alternates:{canonical:"/categories/"+slug+"/"}}}
export default async function Page({params}:Props){const {slug}=await params;const n=names.find(s=>slugOf(s)===slug);if(!n)notFound();return <><div className="pageIntro toolIntro" data-tone={categoryStyle(n).tone}><div className="cardGrid"/><Icon name={categoryStyle(n).icon} className="introWatermark" size={150}/><span className="toolIcon"><Icon name={categoryStyle(n).icon} size={30}/></span><div><div className="eyebrow"><Link href="/tools/">ALL BUSINESS TOOLS</Link></div><h1>{n} tools</h1><p>Explore practical tools for {n.toLowerCase()} decisions.</p></div></div><Directory initial={n}/></>}
