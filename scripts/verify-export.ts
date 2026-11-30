import {existsSync,readFileSync} from "node:fs";
import {tools} from "../src/lib/tools";
import {documents} from "../src/lib/documents";
import {toolContent} from "../src/lib/tool-content";
import {site} from "../src/lib/site";
const all=[...tools,...documents],slugs=new Set(all.map(x=>x.slug)),titles=new Set<string>(),descriptions=new Set<string>();
const sitemap=readFileSync("out/sitemap.xml","utf8");
for(const t of all){
 const path="out/tools/"+t.slug+"/index.html";if(!existsSync(path))throw Error("Missing "+path);
 const html=readFileSync(path,"utf8"),canonical=site+"/tools/"+t.slug+"/";
 if(!sitemap.includes(canonical)||!html.includes('rel="canonical" href="'+canonical+'"')&&!html.includes('href="'+canonical+'" rel="canonical"'))throw Error("Missing canonical/sitemap for "+t.slug);
 const title=html.match(/<title>([^<]+)<\/title>/)?.[1],desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 if(!title||!desc||titles.has(title)||descriptions.has(desc))throw Error("Missing/duplicate metadata for "+t.slug);
 titles.add(title);descriptions.add(desc);
 const c=toolContent[t.slug];if(!c||!c.question||!c.answer||c.related.some(s=>!slugs.has(s)))throw Error("Missing content or related link for "+t.slug);
 if(!html.includes("BreadcrumbList")||!html.includes("WebApplication"))throw Error("Missing structured data for "+t.slug);
 if(html.includes('src="https://pagead2.googlesyndication.com/'))throw Error("Advertising script unexpectedly enabled");
}
console.log("Verified "+all.length+" static tool pages, unique metadata, canonicals, sitemap, editorial data and structured data. Advertising script absent.");
