import Link from "next/link";
import {notFound} from "next/navigation";
import Directory from "../../../components/Directory";
import {categories} from "../../../lib/tools";
const names=[...categories,"Documents"];const slugOf=(s:string)=>s.toLowerCase().replaceAll(" ","-");
export const dynamicParams=false;
export function generateStaticParams(){return names.map(n=>({slug:slugOf(n)}))}
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const {slug}=await params;const n=names.find(s=>slugOf(s)===slug);return{title:n+" Tools",description:"Free "+n?.toLowerCase()+" tools for small business owners.",alternates:{canonical:"/categories/"+slug+"/"}}}
export default async function Page({params}:Props){const {slug}=await params;const n=names.find(s=>slugOf(s)===slug);if(!n)notFound();return <><div className="pageIntro"><Link href="/tools/">All tools</Link><h1>{n} tools</h1><p>Explore practical tools for {n.toLowerCase()} decisions.</p></div><Directory initial={n}/></>}
