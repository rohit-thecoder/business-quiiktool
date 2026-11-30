export const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://business.quiiktool.com").replace(/\/+$/,"");
export const name = "QuiikTool Business";
export const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
export const number=(n:number)=>new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(n);
