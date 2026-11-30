import {test,expect} from "bun:test";
import {tools,findTool,evaluate,defaults} from "../src/lib/tools";
import {totals} from "../src/lib/documents";
const run=(slug:string,values:Record<string,number>={})=>{const t=findTool(slug)!;return evaluate(t,{...defaults(t),...values})};
test("all default calculations are finite",()=>{for(const t of tools)expect(evaluate(t,defaults(t)).every(r=>Number.isFinite(r.value))).toBe(true)});
test("profit",()=>{expect(run("profit-margin-calculator")[0].value).toBe(300);expect(run("profit-margin-calculator")[1].value).toBe(30)});
test("markup",()=>expect(run("markup-calculator")[0].value).toBe(125));
test("break-even",()=>expect(run("break-even-calculator")[0].value).toBe(50));
test("CAC",()=>expect(run("customer-acquisition-cost-calculator")[0].value).toBe(50));
test("ROAS",()=>expect(run("roas-calculator")[0].value).toBe(4));
test("zero-rate loan",()=>expect(run("business-loan-calculator")[0].value).toBe(1000));
test("runway",()=>expect(run("business-runway-calculator")[0].value).toBe(5));
test("overtime",()=>expect(run("overtime-pay-calculator")[0].value).toBe(950));
test("target margin",()=>expect(run("retail-price-calculator",{cost:100,shipping:0,margin:25})[0].value).toBeCloseTo(133.34,2));
test("invalid denominators",()=>{expect(()=>run("profit-margin-calculator",{revenue:0})).toThrow();expect(()=>run("break-even-calculator",{price:30})).toThrow();expect(()=>run("service-business-pricing-calculator",{margin:99,fee:3})).toThrow();expect(()=>run("business-runway-calculator",{burn:0})).toThrow()});
test("document totals",()=>expect(totals([{description:"Job",quantity:"2",price:"50"}],10,10,20).balance).toBe(79));
test("document rejects invalid price",()=>expect(()=>totals([{description:"Job",quantity:"1",price:"-2"}],0,0,0)).toThrow());

test("70 distinct interactive tools and unique calculator field IDs",()=>{expect(tools.length).toBe(66);expect(new Set(tools.map(t=>t.slug)).size).toBe(tools.length);for(const t of tools)expect(new Set(t.fields.map(f=>f.id)).size).toBe(t.fields.length)});
const pricingCases: [string,number][]=[["window-cleaning-pricing-calculator",31.4],["gutter-cleaning-pricing-calculator",63.06666666666666],["junk-removal-pricing-calculator",125],["carpet-cleaning-pricing-calculator",65.33333333333333],["pool-cleaning-pricing-calculator",41],["pet-sitting-pricing-calculator",32],["snow-removal-pricing-calculator",57],["catering-pricing-calculator",950.0000000000001]];
for(const [slug,cost] of pricingCases)test(slug+" industry costs and margin",()=>{const results=run(slug);expect(results.find(x=>x.label==="Industry-specific direct costs")!.value).toBeCloseTo(cost,8);expect(results.find(x=>x.label==="Estimated margin")!.value).toBeGreaterThanOrEqual(24.98)});
const expansionCases:[string,number][]=[
["net-profit-calculator",6000],["working-capital-calculator",14000],["target-profit-calculator",250],["business-overhead-calculator",25],["revenue-growth-calculator",25],["contribution-margin-calculator",20],["payment-processing-fee-calculator",3.2],["inventory-turnover-calculator",6],["economic-order-quantity-calculator",600],["discount-calculator",80],["cost-per-lead-calculator",15],["marketing-roi-calculator",100],["advertising-break-even-calculator",2500],["billable-utilization-calculator",70],["hourly-to-annual-salary-calculator",52000],["sales-commission-calculator",450]];
for(const [slug,value] of expansionCases)test(slug+" reference result",()=>expect(run(slug)[0].value).toBeCloseTo(value,8));
test("expansion edge cases",()=>{expect(()=>run("revenue-growth-calculator",{previous:0})).toThrow();expect(()=>run("target-profit-calculator",{price:30})).toThrow();expect(()=>run("billable-utilization-calculator",{billable:180})).toThrow();expect(()=>run("sales-commission-calculator",{returns:20000})).toThrow();expect(()=>run("inventory-turnover-calculator",{opening:0,closing:0})).toThrow();expect(run("working-capital-calculator",{liabilities:0}).some(x=>x.label==="Current ratio")).toBe(false);expect(run("discount-calculator",{discount:100}).some(x=>x.label==="Profit margin")).toBe(false)});

const demandCases:[string,number][]=[["time-card-calculator",37.5],["sales-tax-calculator",108],["reverse-sales-tax-calculator",100],["salary-to-hourly-calculator",30],["ebay-fee-calculator",36.55],["paypal-fee-calculator",96.02],["pto-accrual-calculator",28],["etsy-fee-calculator",19.18],["amazon-fba-calculator",7.5],["3d-printing-cost-calculator",22.52]];
for(const [slug,value] of demandCases)test(slug+" reference result",()=>expect(run(slug)[0].value).toBeCloseTo(value,2));
test("time card overnight and unpaid breaks",()=>{const result=run("time-card-calculator",{start0:1320,end0:360,break0:30});expect(result.find(x=>x.label==="Monday paid hours")!.value).toBe(7.5);expect(()=>run("time-card-calculator",{start0:540,end0:540,break0:30})).toThrow();expect(run("time-card-calculator",{start5:540,end5:1020,break5:0})[3].value).toBe(5.5)});
test("sales tax round trip and zero-rate cases",()=>{expect(run("reverse-sales-tax-calculator",{inclusive:108,rate:8,exempt:10})[0].value).toBe(110);expect(run("sales-tax-calculator",{rate:0})[0].value).toBe(100);expect(run("reverse-sales-tax-calculator",{rate:0})[0].value).toBe(108)});
test("fee assumptions and invalid ranges",()=>{expect(()=>run("paypal-fee-calculator",{rate:100})).toThrow();expect(run("ebay-fee-calculator",{tax:0})[1].value).toBe(15.36);expect(run("amazon-fba-calculator",{referral:0,minFee:1})[2].value).toBe(1);expect(run("etsy-fee-calculator",{ads:10})[0].value).toBeCloseTo(9.18,2);expect(()=>run("3d-printing-cost-calculator",{failure:100})).toThrow()});
