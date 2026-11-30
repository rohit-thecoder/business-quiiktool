import type {MetadataRoute} from "next";
import {site} from "../lib/site";
import {tools,categories} from "../lib/tools";
import {documents} from "../lib/documents";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/tools/","/guides/","/templates/","/about/","/contact/","/privacy-policy/","/terms/","/disclaimer/","/editorial-policy/","/accessibility/",...[...tools,...documents].map(t=>"/tools/"+t.slug+"/"),...[...categories,"Documents"].map(c=>"/categories/"+c.toLowerCase().replaceAll(" ","-")+"/")].map(path=>({url:site+path}))}
