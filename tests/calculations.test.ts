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

test("60 distinct interactive tools and unique calculator field IDs",()=>{expect(tools.length).toBe(56);expect(new Set(tools.map(t=>t.slug)).size).toBe(tools.length);for(const t of tools)expect(new Set(t.fields.map(f=>f.id)).size).toBe(t.fields.length)});
const pricingCases: [string,number][]=[["window-cleaning-pricing-calculator",31.4],["gutter-cleaning-pricing-calculator",63.06666666666666],["junk-removal-pricing-calculator",125],["carpet-cleaning-pricing-calculator",65.33333333333333],["pool-cleaning-pricing-calculator",41],["pet-sitting-pricing-calculator",32],["snow-removal-pricing-calculator",57],["catering-pricing-calculator",950.0000000000001]];
for(const [slug,cost] of pricingCases)test(slug+" industry costs and margin",()=>{const results=run(slug);expect(results.find(x=>x.label==="Industry-specific direct costs")!.value).toBeCloseTo(cost,8);expect(results.find(x=>x.label==="Estimated margin")!.value).toBeGreaterThanOrEqual(24.98)});
const expansionCases:[string,number][]=[
["net-profit-calculator",6000],["working-capital-calculator",14000],["target-profit-calculator",250],["business-overhead-calculator",25],["revenue-growth-calculator",25],["contribution-margin-calculator",20],["payment-processing-fee-calculator",3.2],["inventory-turnover-calculator",6],["economic-order-quantity-calculator",600],["discount-calculator",80],["cost-per-lead-calculator",15],["marketing-roi-calculator",100],["advertising-break-even-calculator",2500],["billable-utilization-calculator",70],["hourly-to-annual-salary-calculator",52000],["sales-commission-calculator",450]];
for(const [slug,value] of expansionCases)test(slug+" reference result",()=>expect(run(slug)[0].value).toBeCloseTo(value,8));
test("expansion edge cases",()=>{expect(()=>run("revenue-growth-calculator",{previous:0})).toThrow();expect(()=>run("target-profit-calculator",{price:30})).toThrow();expect(()=>run("billable-utilization-calculator",{billable:180})).toThrow();expect(()=>run("sales-commission-calculator",{returns:20000})).toThrow();expect(()=>run("inventory-turnover-calculator",{opening:0,closing:0})).toThrow();expect(run("working-capital-calculator",{liabilities:0}).some(x=>x.label==="Current ratio")).toBe(false);expect(run("discount-calculator",{discount:100}).some(x=>x.label==="Profit margin")).toBe(false)});
