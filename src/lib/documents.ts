export const documents=[
{slug:"invoice-generator",title:"Invoice Generator",kind:"Invoice",description:"Create an itemized invoice with payment terms, taxes and balance due."},
{slug:"business-quote-generator",title:"Business Quote Generator",kind:"Quote",description:"Create a customer-facing price proposal from your services and materials."},
{slug:"service-estimate-generator",title:"Service Estimate Generator",kind:"Estimate",description:"Prepare a written service estimate with itemized costs and assumptions."},
{slug:"receipt-generator",title:"Receipt Generator",kind:"Receipt",description:"Record received payments and an itemized transaction summary."}
];
export type Item={description:string;quantity:string;price:string};
export function totals(items:Item[],discount:number,tax:number,paid:number,shipping=0){
 if([discount,tax,paid,shipping].some(x=>!Number.isFinite(x)||x<0)||discount>100||tax>100)throw Error("Check tax, discount and payment inputs.");
 let subtotal=0;
 for(const i of items){const q=Number(i.quantity),p=Number(i.price);if(!i.quantity.trim()||!i.price.trim()||!Number.isFinite(q)||!Number.isFinite(p)||q<0||p<0||q>100000||p>10000000)throw Error("Enter valid line quantities and prices.");subtotal+=Math.round(q*Math.round(p*100))}
 const reduction=Math.round(subtotal*discount/100),ship=Math.round(shipping*100),taxCents=Math.round((subtotal-reduction+ship)*tax/100),total=subtotal-reduction+ship+taxCents;
 return{subtotal:subtotal/100,discount:reduction/100,shipping:ship/100,tax:taxCents/100,total:total/100,balance:(total-Math.round(paid*100))/100};
}
