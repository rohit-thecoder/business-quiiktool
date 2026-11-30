export const site = "https://business.quiiktool.com";
export const name = "QuiikTool Business";
export const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
export const number=(n:number)=>new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(n);
