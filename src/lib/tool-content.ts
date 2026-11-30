// Each page has a distinct editorial question, natural search aliases and hand-selected next steps.
export type ToolContent={queries:string;question:string;answer:string;related:string[]};
export const toolContent:Record<string,ToolContent>={
  "cleaning-business-pricing-calculator": {
    "queries": "house cleaning quote residential cleaning rates maid service",
    "question": "Should deep cleaning cost more than routine cleaning?",
    "answer": "Usually more time and supplies are needed. Enter the additional person-hours and materials rather than applying an arbitrary premium; compare your resulting quote with your actual job records.",
    "related": [
      "service-business-pricing-calculator",
      "business-overhead-calculator",
      "service-estimate-generator"
    ]
  },
  "lawn-care-pricing-calculator": {
    "queries": "lawn mowing estimate grass cutting yard maintenance",
    "question": "How should I price a recurring lawn visit?",
    "answer": "Measure the serviceable lawn area and record travel and equipment usage per visit. A recurring contract may reduce travel or setup costs; calculate those savings before offering a discount.",
    "related": [
      "snow-removal-pricing-calculator",
      "service-business-pricing-calculator",
      "business-quote-generator"
    ]
  },
  "pressure-washing-pricing-calculator": {
    "queries": "power washing estimate driveway pressure washing quote",
    "question": "Does surface area alone determine a pressure washing quote?",
    "answer": "No. Setup, surface condition, water, chemical cost and access can change labor significantly. Use measured job costs rather than assuming a national per-square-foot rate.",
    "related": [
      "window-cleaning-pricing-calculator",
      "painting-business-pricing-calculator",
      "service-estimate-generator"
    ]
  },
  "mobile-detailing-pricing-calculator": {
    "queries": "car detailing price estimate mobile auto detailing",
    "question": "How do I price a larger or dirtier vehicle?",
    "answer": "Adjust the actual labor hours and product costs for that vehicle. Extra travel and equipment allocation should be separate so a high-effort job is not priced like a basic wash.",
    "related": [
      "service-business-pricing-calculator",
      "profit-margin-calculator",
      "business-quote-generator"
    ]
  },
  "handyman-pricing-calculator": {
    "queries": "handyman job quote repair estimate contractor labor",
    "question": "Should materials be included in a handyman quote?",
    "answer": "Include the cost you expect to pay, including consumables and rentals. Avoid adding the same material markup twice when the calculator already includes a target margin.",
    "related": [
      "labor-cost-calculator",
      "painting-business-pricing-calculator",
      "service-estimate-generator"
    ]
  },
  "photography-pricing-calculator": {
    "queries": "photographer pricing session quote photo editing rate",
    "question": "Should editing time be included in photography pricing?",
    "answer": "Yes. Shooting is only part of the job. Enter editing hours, delivery and equipment allocation separately from on-site labor to avoid overlooking post-production costs.",
    "related": [
      "freelance-hourly-rate-calculator",
      "freelance-project-pricing-calculator",
      "business-quote-generator"
    ]
  },
  "painting-business-pricing-calculator": {
    "queries": "painting estimate house painter job cost paint coverage",
    "question": "How do extra coats affect a paint estimate?",
    "answer": "Extra coats increase paint consumption and may increase labor. Enter the actual coats and adjust preparation and labor hours for the surface condition.",
    "related": [
      "handyman-pricing-calculator",
      "labor-cost-calculator",
      "service-estimate-generator"
    ]
  },
  "service-business-pricing-calculator": {
    "queries": "service pricing formula job estimate hourly cost margin",
    "question": "What is the difference between cost and selling price?",
    "answer": "Cost covers the resources consumed to complete a job. The selling price must also cover applicable payment fees and the desired profit; markup on cost is not the same as margin on revenue.",
    "related": [
      "business-overhead-calculator",
      "profit-margin-calculator",
      "business-quote-generator"
    ]
  },
  "profit-margin-calculator": {
    "queries": "margin percentage net profit sales cost",
    "question": "Is margin the same as markup?",
    "answer": "No. A $25 profit on $100 revenue is a 25% margin. Against $75 cost, the same profit is a 33.33% markup.",
    "related": [
      "markup-calculator",
      "net-profit-calculator",
      "product-pricing-calculator"
    ]
  },
  "markup-calculator": {
    "queries": "markup percentage cost plus selling price",
    "question": "How do I convert markup to margin?",
    "answer": "Divide the profit by the selling price rather than cost. For example, $100 cost plus 25% markup gives $125 price and 20% margin.",
    "related": [
      "profit-margin-calculator",
      "retail-price-calculator",
      "wholesale-price-calculator"
    ]
  },
  "break-even-calculator": {
    "queries": "break even point units sales fixed costs",
    "question": "Why must unit price exceed variable cost?",
    "answer": "Each unit must contribute toward fixed expenses. If contribution is zero or negative, additional units cannot recover fixed costs under this model.",
    "related": [
      "target-profit-calculator",
      "contribution-margin-calculator",
      "startup-cost-calculator"
    ]
  },
  "freelance-hourly-rate-calculator": {
    "queries": "freelancer rate contractor hourly charge billable time",
    "question": "Why is a freelance rate different from employee wages?",
    "answer": "Freelancers must fund nonbillable time, expenses and reserves from billable work. Use realistic annual billable hours rather than all working hours.",
    "related": [
      "billable-utilization-calculator",
      "freelance-project-pricing-calculator",
      "1099-tax-calculator"
    ]
  },
  "employee-cost-calculator": {
    "queries": "true cost of employee employer payroll burden benefits",
    "question": "Is an employee's salary the whole cost?",
    "answer": "No. Employer taxes, insurance, benefits and other employment costs may increase total cost. Use your own payroll and benefits figures, not a universal burden percentage.",
    "related": [
      "payroll-calculator",
      "labor-cost-calculator",
      "business-overhead-calculator"
    ]
  },
  "labor-cost-calculator": {
    "queries": "job labor cost employee hours hourly rate",
    "question": "Should I include benefits in a job labor estimate?",
    "answer": "If benefits are not already included in your hourly cost, allocate relevant employer burden to the job. Avoid counting it again in overhead.",
    "related": [
      "employee-cost-calculator",
      "time-card-calculator",
      "service-business-pricing-calculator"
    ]
  },
  "overtime-pay-calculator": {
    "queries": "time and a half overtime weekly gross pay",
    "question": "Is overtime always based on 40 hours per week?",
    "answer": "Federal overtime generally applies after 40 hours in a workweek for covered nonexempt employees. State requirements and exemptions may differ; confirm the applicable rules.",
    "related": [
      "time-card-calculator",
      "payroll-calculator",
      "employee-cost-calculator"
    ]
  },
  "startup-cost-calculator": {
    "queries": "small business startup budget initial investment opening expenses",
    "question": "How much cash should a startup reserve?",
    "answer": "Model the months needed to reach a sustainable cash flow and include uncertain opening expenses. A reserve estimate is not a forecast of when revenue will arrive.",
    "related": [
      "business-runway-calculator",
      "cash-flow-calculator",
      "business-loan-calculator"
    ]
  },
  "cash-flow-calculator": {
    "queries": "cash inflows outflows ending cash business budget",
    "question": "Why can a profitable company run out of cash?",
    "answer": "Revenue may be recognized before customers pay. Inventory purchases, loan principal and timing of supplier payments can also reduce cash even when accounting profit is positive.",
    "related": [
      "working-capital-calculator",
      "business-runway-calculator",
      "days-sales-outstanding-calculator"
    ]
  },
  "business-roi-calculator": {
    "queries": "return on investment business investment return",
    "question": "Does a higher ROI mean a better investment?",
    "answer": "Not necessarily. Compare risk, time horizon and cash flow timing. A short-term return and a multiyear return are not directly comparable without considering duration.",
    "related": [
      "cagr-calculator",
      "marketing-roi-calculator",
      "business-valuation-calculator"
    ]
  },
  "product-pricing-calculator": {
    "queries": "product selling price target margin ecommerce price",
    "question": "Why include transaction fees in a price?",
    "answer": "A percentage fee rises when the price rises. Solving for the selling price with that fee in the denominator better reflects the amount retained per sale.",
    "related": [
      "stripe-fee-calculator",
      "retail-price-calculator",
      "landed-cost-calculator"
    ]
  },
  "wholesale-price-calculator": {
    "queries": "wholesale markup supplier price distributor",
    "question": "How do wholesale prices differ from retail prices?",
    "answer": "Wholesale prices must leave room for reseller expenses and margin, while still covering your production cost. Model the two prices separately.",
    "related": [
      "retail-price-calculator",
      "markup-calculator",
      "product-pricing-calculator"
    ]
  },
  "retail-price-calculator": {
    "queries": "retail margin wholesale cost selling price",
    "question": "Should shipping into my store count as product cost?",
    "answer": "Inbound freight and other nonrecoverable acquisition costs can be part of landed cost. Include them once before calculating the target retail margin.",
    "related": [
      "landed-cost-calculator",
      "wholesale-price-calculator",
      "discount-calculator"
    ]
  },
  "customer-acquisition-cost-calculator": {
    "queries": "CAC customer acquisition cost sales marketing",
    "question": "What expenses belong in CAC?",
    "answer": "Choose a consistent scope, such as advertising plus sales and acquisition labor. Divide by new customers, not all orders or leads.",
    "related": [
      "customer-lifetime-value-calculator",
      "cpa-calculator",
      "cost-per-lead-calculator"
    ]
  },
  "roas-calculator": {
    "queries": "return on ad spend revenue advertising",
    "question": "Does a 4x ROAS mean the campaign is profitable?",
    "answer": "Not always. A 4x ROAS means four dollars of attributed revenue per ad dollar; product, shipping and other variable costs still reduce profit.",
    "related": [
      "advertising-break-even-calculator",
      "marketing-roi-calculator",
      "cpm-calculator"
    ]
  },
  "customer-lifetime-value-calculator": {
    "queries": "CLV LTV lifetime customer revenue gross profit",
    "question": "Is customer lifetime value the same as total lifetime sales?",
    "answer": "Revenue LTV ignores the cost of serving the customer. Margin-adjusted LTV better supports comparison with acquisition cost, but still depends on retention assumptions.",
    "related": [
      "customer-acquisition-cost-calculator",
      "customer-churn-rate-calculator",
      "average-order-value-calculator"
    ]
  },
  "marketing-budget-calculator": {
    "queries": "annual marketing budget percentage revenue advertising plan",
    "question": "What percentage of revenue should go to marketing?",
    "answer": "There is no single correct percentage. Start with a scenario you can fund and test it against acquisition costs, contribution margin and growth goals.",
    "related": [
      "cpa-calculator",
      "marketing-roi-calculator",
      "advertising-break-even-calculator"
    ]
  },
  "business-loan-calculator": {
    "queries": "small business loan monthly payment amortization",
    "question": "What does an amortized monthly payment include?",
    "answer": "A fixed payment generally includes interest and principal. As principal declines, the interest portion falls. Separate upfront fees and variable rate changes from this estimate.",
    "related": [
      "sba-loan-calculator",
      "dscr-calculator",
      "cash-flow-calculator"
    ]
  },
  "reorder-point-calculator": {
    "queries": "inventory reorder level lead time demand",
    "question": "When should a business reorder inventory?",
    "answer": "When available inventory approaches expected lead-time demand plus the safety buffer, consider replenishment. Account for open orders and committed stock separately.",
    "related": [
      "safety-stock-calculator",
      "economic-order-quantity-calculator",
      "inventory-turnover-calculator"
    ]
  },
  "cost-of-goods-sold-calculator": {
    "queries": "COGS beginning ending inventory purchases",
    "question": "Why is ending inventory subtracted from purchases?",
    "answer": "Unsold goods remain inventory rather than cost of goods sold. The calculation assumes purchases and inventory use a consistent valuation basis.",
    "related": [
      "gross-profit-calculator",
      "inventory-turnover-calculator",
      "net-profit-calculator"
    ]
  },
  "business-runway-calculator": {
    "queries": "cash runway burn rate startup survival",
    "question": "What happens if monthly net burn is zero?",
    "answer": "A finite runway cannot be calculated using cash divided by zero. If cash inflows cover expenses, assess uncertainty and future commitments separately.",
    "related": [
      "cash-flow-calculator",
      "startup-cost-calculator",
      "working-capital-calculator"
    ]
  },
  "freelance-project-pricing-calculator": {
    "queries": "fixed price freelance project quote",
    "question": "Should a fixed-price project include contingency?",
    "answer": "A reasonable contingency helps account for estimated scope uncertainty, but does not replace clear revision limits or change-order terms.",
    "related": [
      "freelance-hourly-rate-calculator",
      "billable-utilization-calculator",
      "business-quote-generator"
    ]
  },
  "gross-profit-calculator": {
    "queries": "gross profit gross margin sales COGS",
    "question": "How is gross profit different from net profit?",
    "answer": "Gross profit subtracts cost of goods sold. Net profit additionally reflects operating expenses, financing and applicable income taxes.",
    "related": [
      "net-profit-calculator",
      "cost-of-goods-sold-calculator",
      "profit-margin-calculator"
    ]
  },
  "conversion-rate-calculator": {
    "queries": "website sales conversion percentage leads visitors",
    "question": "Which denominator should I use for conversion rate?",
    "answer": "Select a denominator matching your business question, such as sessions or qualified leads. Do not mix different reporting periods or observation units.",
    "related": [
      "ctr-calculator",
      "cpa-calculator",
      "average-order-value-calculator"
    ]
  },
  "window-cleaning-pricing-calculator": {
    "queries": "window washing pane screen cleaning estimate",
    "question": "Do screens and difficult access increase the cost?",
    "answer": "They can increase labor and equipment requirements. Include extra screen person-minutes separately and estimate safe access costs for the specific property.",
    "related": [
      "pressure-washing-pricing-calculator",
      "gutter-cleaning-pricing-calculator",
      "business-quote-generator"
    ]
  },
  "gutter-cleaning-pricing-calculator": {
    "queries": "gutter cleaning estimate downspout linear feet",
    "question": "Why include downspouts and debris disposal?",
    "answer": "Clearing blockages and disposing of debris may take additional time and resources beyond the gutter length. Use actual access and disposal costs.",
    "related": [
      "window-cleaning-pricing-calculator",
      "junk-removal-pricing-calculator",
      "service-estimate-generator"
    ]
  },
  "junk-removal-pricing-calculator": {
    "queries": "junk hauling quote truck cubic yards disposal cost",
    "question": "What if a load contains material with special disposal fees?",
    "answer": "Enter the actual special handling or recycling expense and adjust trips. Confirm which materials you may legally and safely accept.",
    "related": [
      "gutter-cleaning-pricing-calculator",
      "service-business-pricing-calculator",
      "business-quote-generator"
    ]
  },
  "carpet-cleaning-pricing-calculator": {
    "queries": "carpet cleaning estimate square footage stain treatment",
    "question": "How should stain treatment be priced?",
    "answer": "Treat it as incremental supplies and person-minutes when it is not covered by base labor. Material condition and treatment requirements vary.",
    "related": [
      "cleaning-business-pricing-calculator",
      "service-business-pricing-calculator",
      "service-estimate-generator"
    ]
  },
  "pool-cleaning-pricing-calculator": {
    "queries": "pool maintenance quote chemical budget service visit",
    "question": "Is the chemical budget a treatment recommendation?",
    "answer": "No. It is an expense input only. Determine safe maintenance requirements independently and enter the resulting actual product cost.",
    "related": [
      "lawn-care-pricing-calculator",
      "service-business-pricing-calculator",
      "business-quote-generator"
    ]
  },
  "pet-sitting-pricing-calculator": {
    "queries": "pet sitter quote dog cat care visit rates",
    "question": "How should I price multiple pets or visits?",
    "answer": "Calculate all booking labor hours and the supplies and travel associated with each visit. Additional pets may change both workload and liability considerations.",
    "related": [
      "service-business-pricing-calculator",
      "freelance-hourly-rate-calculator",
      "business-quote-generator"
    ]
  },
  "snow-removal-pricing-calculator": {
    "queries": "snow plow quote driveway snow clearing cost",
    "question": "Why does snow depth affect pricing?",
    "answer": "Deeper snow can increase machine time, labor and hauling. Adjust measured job costs instead of treating every surface area as the same job.",
    "related": [
      "lawn-care-pricing-calculator",
      "service-business-pricing-calculator",
      "business-quote-generator"
    ]
  },
  "catering-pricing-calculator": {
    "queries": "event catering estimate cost per guest quote",
    "question": "Should preparation be charged separately from event service?",
    "answer": "Include kitchen preparation person-hours if base hours describe service staff only. Rentals, packaging and food waste can also materially change the quote.",
    "related": [
      "food-cost-calculator",
      "service-business-pricing-calculator",
      "business-quote-generator"
    ]
  },
  "net-profit-calculator": {
    "queries": "net income after expenses taxes net margin",
    "question": "Can net profit be negative?",
    "answer": "Yes. If total expenses exceed revenue, the business reports a loss in this model. Compare periods and investigate cost categories rather than assuming every loss is a cash shortfall.",
    "related": [
      "gross-profit-calculator",
      "cash-flow-calculator",
      "ebitda-calculator"
    ]
  },
  "working-capital-calculator": {
    "queries": "current assets liabilities working capital current ratio",
    "question": "Does positive working capital guarantee enough cash?",
    "answer": "No. Inventory and receivables may not immediately convert to cash, while liabilities may be due soon. Examine collection and payment timing.",
    "related": [
      "cash-flow-calculator",
      "days-sales-outstanding-calculator",
      "inventory-turnover-calculator"
    ]
  },
  "target-profit-calculator": {
    "queries": "target profit sales volume required revenue",
    "question": "Why are required units rounded up?",
    "answer": "Selling a fractional unit may not be possible. Rounding upward helps meet the target under the assumed constant contribution per unit.",
    "related": [
      "break-even-calculator",
      "contribution-margin-calculator",
      "profit-margin-calculator"
    ]
  },
  "business-overhead-calculator": {
    "queries": "indirect costs overhead rate billable hour",
    "question": "How do I avoid double-counting overhead?",
    "answer": "Keep direct job materials and labor out of indirect expenses if already entered in quotes. Spread overhead over realistic billable hours.",
    "related": [
      "service-business-pricing-calculator",
      "employee-cost-calculator",
      "freelance-hourly-rate-calculator"
    ]
  },
  "revenue-growth-calculator": {
    "queries": "sales growth percentage year over year month over month",
    "question": "How do I measure growth from zero prior revenue?",
    "answer": "A percentage growth rate from zero is undefined. Report the absolute revenue increase instead.",
    "related": [
      "cagr-calculator",
      "net-profit-calculator",
      "average-order-value-calculator"
    ]
  },
  "contribution-margin-calculator": {
    "queries": "unit contribution variable costs ratio",
    "question": "Does contribution margin include fixed overhead?",
    "answer": "No. Contribution is what remains after variable expenses to cover fixed costs and profit. Use it to estimate required sales volume.",
    "related": [
      "break-even-calculator",
      "target-profit-calculator",
      "advertising-break-even-calculator"
    ]
  },
  "payment-processing-fee-calculator": {
    "queries": "credit card merchant transaction fees net payout",
    "question": "Why is a fixed transaction fee important?",
    "answer": "A fixed fee represents a larger percentage of a small sale. Combine it with percentage fees to estimate the actual amount retained.",
    "related": [
      "stripe-fee-calculator",
      "paypal-fee-calculator",
      "product-pricing-calculator"
    ]
  },
  "inventory-turnover-calculator": {
    "queries": "stock turnover ratio days inventory COGS",
    "question": "Is higher inventory turnover always better?",
    "answer": "Not necessarily. Excessively high turnover can signal stockouts, while low turnover can indicate slow-moving stock. Compare with your replenishment lead time and service needs.",
    "related": [
      "reorder-point-calculator",
      "safety-stock-calculator",
      "cost-of-goods-sold-calculator"
    ]
  },
  "economic-order-quantity-calculator": {
    "queries": "EOQ optimal order quantity holding ordering costs",
    "question": "Can EOQ handle bulk discounts?",
    "answer": "The basic model assumes constant unit and ordering costs. Compare supplier discount tiers and storage constraints separately before placing an order.",
    "related": [
      "reorder-point-calculator",
      "safety-stock-calculator",
      "inventory-turnover-calculator"
    ]
  },
  "discount-calculator": {
    "queries": "sale markdown percent discount profit",
    "question": "How does a discount change profit margin?",
    "answer": "Revenue falls but unit cost may stay unchanged. The percentage reduction in profit can be much larger than the percentage discount.",
    "related": [
      "profit-margin-calculator",
      "contribution-margin-calculator",
      "retail-price-calculator"
    ]
  },
  "cost-per-lead-calculator": {
    "queries": "CPL campaign lead cost marketing",
    "question": "Is a cheap lead necessarily a good lead?",
    "answer": "No. Leads vary in intent and probability of purchase. Track conversion rate and actual acquisition cost alongside CPL.",
    "related": [
      "cpa-calculator",
      "customer-acquisition-cost-calculator",
      "conversion-rate-calculator"
    ]
  },
  "marketing-roi-calculator": {
    "queries": "campaign profit marketing return",
    "question": "Why use contribution before marketing instead of revenue?",
    "answer": "Revenue alone ignores the cost of fulfilling additional sales. Using contribution before advertising estimates whether the campaign covers incremental costs.",
    "related": [
      "roas-calculator",
      "advertising-break-even-calculator",
      "contribution-margin-calculator"
    ]
  },
  "advertising-break-even-calculator": {
    "queries": "break even ROAS minimum revenue advertising target",
    "question": "Can an ad campaign break even while the business loses money?",
    "answer": "Yes. Campaign break-even covers its own incremental advertising cost, not necessarily company overhead or financing costs.",
    "related": [
      "roas-calculator",
      "marketing-roi-calculator",
      "break-even-calculator"
    ]
  },
  "billable-utilization-calculator": {
    "queries": "billable hours utilization consulting capacity",
    "question": "Should holidays count in available hours?",
    "answer": "Use a consistent capacity definition. If approved time off is excluded, exclude it from the denominator across periods and team comparisons.",
    "related": [
      "freelance-hourly-rate-calculator",
      "time-card-calculator",
      "freelance-project-pricing-calculator"
    ]
  },
  "hourly-to-annual-salary-calculator": {
    "queries": "hourly to salary annual gross wage",
    "question": "Does multiplying by 2,080 always work?",
    "answer": "Only for 40 paid hours per week and 52 paid weeks. Adjust for unpaid leave, part-time work or different schedules.",
    "related": [
      "salary-to-hourly-calculator",
      "payroll-calculator",
      "time-card-calculator"
    ]
  },
  "sales-commission-calculator": {
    "queries": "commission pay salesperson percentage bonus",
    "question": "How do refunds affect commission?",
    "answer": "If your plan calculates commission on net eligible sales, returns may reduce the commission base. Confirm whether prior-period adjustments or tiered rates apply.",
    "related": [
      "payroll-calculator",
      "net-profit-calculator",
      "average-order-value-calculator"
    ]
  },
  "time-card-calculator": {
    "queries": "timesheet calculator work hours time clock lunch breaks",
    "question": "How does the calculator handle overnight shifts?",
    "answer": "An end time earlier than start is treated as the next day. Subtract unpaid breaks, and allocate hours crossing workweek boundaries correctly for payroll.",
    "related": [
      "payroll-calculator",
      "overtime-pay-calculator",
      "business-days-calculator"
    ]
  },
  "sales-tax-calculator": {
    "queries": "US sales tax add tax receipt taxable subtotal",
    "question": "Does the calculator find my state or city tax rate?",
    "answer": "No. Enter the actual combined rate and taxable amount from the relevant jurisdiction. A state rate alone may omit local taxes.",
    "related": [
      "reverse-sales-tax-calculator",
      "invoice-generator",
      "retail-price-calculator"
    ]
  },
  "reverse-sales-tax-calculator": {
    "queries": "remove sales tax tax inclusive price reverse tax",
    "question": "Why divide instead of subtracting the rate from the total?",
    "answer": "Tax is calculated on the pretax price. Dividing the inclusive amount by one plus the rate reverses that calculation.",
    "related": [
      "sales-tax-calculator",
      "receipt-generator",
      "retail-price-calculator"
    ]
  },
  "salary-to-hourly-calculator": {
    "queries": "annual salary hourly wage conversion",
    "question": "What is a $62,400 salary per hour?",
    "answer": "At 40 paid hours for 52 weeks, the gross equivalent is $30 per hour. Different paid schedules change the answer.",
    "related": [
      "hourly-to-annual-salary-calculator",
      "payroll-calculator",
      "freelance-hourly-rate-calculator"
    ]
  },
  "ebay-fee-calculator": {
    "queries": "ebay seller profit final value fee net proceeds",
    "question": "Are eBay fees calculated only on the item price?",
    "answer": "The fee base can include shipping and applicable sales tax. Check the category and account fee schedule; this model accepts an effective percentage and fixed fee.",
    "related": [
      "etsy-fee-calculator",
      "amazon-fba-calculator",
      "landed-cost-calculator"
    ]
  },
  "paypal-fee-calculator": {
    "queries": "PayPal merchant fee goods services gross up net amount",
    "question": "How much should I charge to receive a target net amount?",
    "answer": "Add the fixed fee to the target and divide by one minus the percentage rate. Use the actual applicable PayPal fee schedule and check transaction terms.",
    "related": [
      "stripe-fee-calculator",
      "payment-processing-fee-calculator",
      "invoice-generator"
    ]
  },
  "pto-accrual-calculator": {
    "queries": "paid time off vacation accrual hours balance",
    "question": "Does PTO accrue during every paid hour?",
    "answer": "It depends on the employer policy and applicable law. Enter only eligible hours and review accrual caps, carryover and usage rules.",
    "related": [
      "time-card-calculator",
      "business-days-calculator",
      "payroll-calculator"
    ]
  },
  "etsy-fee-calculator": {
    "queries": "Etsy seller fees listing transaction payment profit",
    "question": "Are advertising fees included automatically?",
    "answer": "No. Enter your actual or estimated attributed advertising charge separately; the calculator does not decide which orders qualify for Offsite Ads.",
    "related": [
      "ebay-fee-calculator",
      "shopify-profit-calculator",
      "product-pricing-calculator"
    ]
  },
  "amazon-fba-calculator": {
    "queries": "Amazon FBA fees seller profit revenue per unit",
    "question": "Does the calculator determine my product's fulfillment size tier?",
    "answer": "No. Enter the actual fulfillment, inbound and storage charges from Seller Central. Size tiers, rates and eligibility can change.",
    "related": [
      "dimensional-weight-calculator",
      "landed-cost-calculator",
      "ebay-fee-calculator"
    ]
  },
  "3d-printing-cost-calculator": {
    "queries": "3D print filament electricity cost selling price",
    "question": "Why include a failed-print allowance?",
    "answer": "Failed prints consume material and machine time. The model divides printing expense by the expected success rate to estimate cost per successful item.",
    "related": [
      "product-pricing-calculator",
      "business-overhead-calculator",
      "profit-margin-calculator"
    ]
  },
  "payroll-calculator": {
    "queries": "US paycheck calculator gross to net FICA employer tax 2026",
    "question": "Does this calculate federal income tax from Form W-4?",
    "answer": "No. Enter federal and state withholding amounts determined by your payroll system or the relevant official withholding method. Social Security and Medicare are calculated using the 2026 rules described above.",
    "related": [
      "time-card-calculator",
      "overtime-pay-calculator",
      "employee-cost-calculator"
    ]
  },
  "business-days-calculator": {
    "queries": "working days between dates weekdays excluding holidays",
    "question": "Are US federal holidays automatically removed?",
    "answer": "No. Enter the number of weekday closures inside the selected period. This accommodates different business, state and federal calendars without guessing your schedule.",
    "related": [
      "time-card-calculator",
      "pto-accrual-calculator",
      "days-sales-outstanding-calculator"
    ]
  },
  "cagr-calculator": {
    "queries": "compound annual growth rate annualized growth",
    "question": "How is CAGR different from total growth?",
    "answer": "CAGR converts total change into an equivalent annual compounded rate. It does not describe year-to-year volatility or interim deposits.",
    "related": [
      "revenue-growth-calculator",
      "business-roi-calculator",
      "business-valuation-calculator"
    ]
  },
  "self-employment-tax-calculator": {
    "queries": "2026 Schedule SE Social Security Medicare tax independent contractor",
    "question": "Is self-employment tax the same as income tax?",
    "answer": "No. Self-employment tax generally funds Social Security and Medicare. Federal income tax, state income tax and other liabilities are separate.",
    "related": [
      "1099-tax-calculator",
      "quarterly-estimated-tax-calculator",
      "freelance-hourly-rate-calculator"
    ]
  },
  "stripe-fee-calculator": {
    "queries": "Stripe processing fee credit card net payout",
    "question": "Does the calculator include every Stripe product fee?",
    "answer": "No. Enter the relevant rate and fixed charge. Billing, cross-border, dispute and currency conversion costs depend on the selected service and account.",
    "related": [
      "paypal-fee-calculator",
      "payment-processing-fee-calculator",
      "shopify-profit-calculator"
    ]
  },
  "1099-tax-calculator": {
    "queries": "1099 contractor tax reserve freelance self employed 2026",
    "question": "Do I owe tax if a client does not send a 1099?",
    "answer": "Income reporting generally does not depend on receiving a form. Track all taxable business income and eligible expenses; confirm your filing situation with IRS guidance.",
    "related": [
      "self-employment-tax-calculator",
      "quarterly-estimated-tax-calculator",
      "freelance-hourly-rate-calculator"
    ]
  },
  "quarterly-estimated-tax-calculator": {
    "queries": "1040 ES estimated quarterly payments safe harbor 2026",
    "question": "Will the safe harbor estimate guarantee no penalty?",
    "answer": "No. Payment timing, prior-year eligibility, withholding and uneven income matter. Use Form 1040-ES and the annualized income method where applicable.",
    "related": [
      "1099-tax-calculator",
      "self-employment-tax-calculator",
      "cash-flow-calculator"
    ]
  },
  "sba-loan-calculator": {
    "queries": "SBA 7a loan payment amortization small business financing",
    "question": "Does SBA publish one interest rate for all loans?",
    "answer": "No. Rates and terms depend on the program and lender within applicable SBA limits. Enter your actual proposed loan terms and fees.",
    "related": [
      "business-loan-calculator",
      "dscr-calculator",
      "startup-cost-calculator"
    ]
  },
  "dscr-calculator": {
    "queries": "debt service coverage ratio lender cash flow",
    "question": "What does a DSCR below 1 mean?",
    "answer": "Under the entered assumptions, available cash is less than scheduled principal and interest. Lender-specific adjustments may change the calculation.",
    "related": [
      "sba-loan-calculator",
      "business-loan-calculator",
      "ebitda-calculator"
    ]
  },
  "ebitda-calculator": {
    "queries": "earnings before interest taxes depreciation amortization margin",
    "question": "Is EBITDA equal to cash flow?",
    "answer": "No. EBITDA excludes certain accounting and financing expenses but does not account for working capital movements, capital expenditures or debt principal.",
    "related": [
      "net-profit-calculator",
      "business-valuation-calculator",
      "cash-flow-calculator"
    ]
  },
  "cpm-calculator": {
    "queries": "cost per thousand impressions ad campaign CPM",
    "question": "What is the difference between CPM and page RPM?",
    "answer": "CPM is advertiser spending per thousand impressions. Page RPM is publisher revenue per thousand pageviews; the denominators and parties differ.",
    "related": [
      "cpc-calculator",
      "ctr-calculator",
      "adsense-revenue-calculator"
    ]
  },
  "cpc-calculator": {
    "queries": "cost per click PPC advertising budget clicks",
    "question": "Can I forecast clicks with an average CPC?",
    "answer": "Yes, as a scenario. Actual CPC can change with bidding, audience, season and ad quality, so compare forecasts against observed results.",
    "related": [
      "cpm-calculator",
      "ctr-calculator",
      "cpa-calculator"
    ]
  },
  "ctr-calculator": {
    "queries": "click through rate impressions clicks PPC SEO",
    "question": "Is a high CTR always good?",
    "answer": "Not if those clicks fail to convert or come from mismatched intent. Evaluate CTR together with acquisition cost and conversion quality.",
    "related": [
      "cpc-calculator",
      "conversion-rate-calculator",
      "cpa-calculator"
    ]
  },
  "shopify-profit-calculator": {
    "queries": "Shopify store profit ecommerce order margin",
    "question": "Should I allocate a monthly subscription to every order?",
    "answer": "You can model it as a monthly fixed cost and subtract it once after calculating order contribution. Avoid entering the same cost both per order and monthly.",
    "related": [
      "stripe-fee-calculator",
      "average-order-value-calculator",
      "landed-cost-calculator"
    ]
  },
  "business-valuation-calculator": {
    "queries": "small business worth earnings multiple equity enterprise value",
    "question": "Is the suggested valuation a professional appraisal?",
    "answer": "No. The range reflects only the earnings, multiples, debt and cash you enter. An appraisal requires market evidence, financial diligence and an appropriate valuation method.",
    "related": [
      "ebitda-calculator",
      "business-roi-calculator",
      "dscr-calculator"
    ]
  },
  "food-cost-calculator": {
    "queries": "restaurant menu pricing recipe yield food cost percentage",
    "question": "Does a 30% food cost mean a 70% net profit margin?",
    "answer": "No. Labor, rent, payment fees and other operating costs remain. Food cost percentage measures ingredient cost relative to selling price.",
    "related": [
      "catering-pricing-calculator",
      "contribution-margin-calculator",
      "net-profit-calculator"
    ]
  },
  "average-order-value-calculator": {
    "queries": "AOV average basket value ecommerce order revenue",
    "question": "Should tax collected be part of AOV?",
    "answer": "For business revenue analysis, typically use revenue excluding taxes collected for authorities. Define treatment of shipping, discounts and refunds consistently.",
    "related": [
      "shopify-profit-calculator",
      "customer-lifetime-value-calculator",
      "conversion-rate-calculator"
    ]
  },
  "cpa-calculator": {
    "queries": "cost per acquisition conversion ad spend",
    "question": "Is CPA the same as CAC?",
    "answer": "Not always. CPA may measure any chosen conversion, while CAC refers to new customers and can include sales and marketing expenses beyond ad spend.",
    "related": [
      "customer-acquisition-cost-calculator",
      "cost-per-lead-calculator",
      "roas-calculator"
    ]
  },
  "adsense-revenue-calculator": {
    "queries": "website ad earnings page RPM revenue estimator",
    "question": "Does high US traffic guarantee high advertising revenue?",
    "answer": "No. Earnings vary by content, user intent, fill rate, device, consent, season and actual page RPM. Use observed reporting data as soon as available.",
    "related": [
      "cpm-calculator",
      "cpc-calculator",
      "ctr-calculator"
    ]
  },
  "dimensional-weight-calculator": {
    "queries": "DIM weight shipping package inches pounds",
    "question": "Why might a light package be billed at a higher weight?",
    "answer": "Large boxes occupy carrier capacity. Dimensional weight can exceed actual weight, depending on the applicable carrier divisor and rounding rules.",
    "related": [
      "landed-cost-calculator",
      "amazon-fba-calculator",
      "product-pricing-calculator"
    ]
  },
  "landed-cost-calculator": {
    "queries": "import cost per unit freight duty tariff landed cost",
    "question": "Should tariffs be entered as a percentage or actual cost?",
    "answer": "Enter the actual or estimated dollar duty amount. Product classification, origin and tariff rules require separate research.",
    "related": [
      "product-pricing-calculator",
      "dimensional-weight-calculator",
      "wholesale-price-calculator"
    ]
  },
  "safety-stock-calculator": {
    "queries": "inventory buffer stock lead time demand safety stock",
    "question": "Does this formula guarantee a service level?",
    "answer": "No. It uses maximum and average demand and lead times, not a probability distribution. Evaluate variation and desired stockout risk separately.",
    "related": [
      "reorder-point-calculator",
      "economic-order-quantity-calculator",
      "inventory-turnover-calculator"
    ]
  },
  "days-sales-outstanding-calculator": {
    "queries": "DSO receivable days collection period",
    "question": "Why use credit sales rather than total sales?",
    "answer": "Cash sales create no accounts receivable. Including them could understate the average collection period.",
    "related": [
      "working-capital-calculator",
      "cash-flow-calculator",
      "invoice-generator"
    ]
  },
  "customer-churn-rate-calculator": {
    "queries": "customer retention churn loss SaaS subscription",
    "question": "Is customer churn the same as revenue churn?",
    "answer": "No. Customer churn counts lost accounts; revenue churn weights lost recurring revenue. A few high-value customers can have a disproportionate revenue impact.",
    "related": [
      "customer-lifetime-value-calculator",
      "customer-acquisition-cost-calculator",
      "revenue-growth-calculator"
    ]
  },
  "invoice-generator": {
    "queries": "free invoice maker PDF invoice small business",
    "question": "What should a small business invoice include?",
    "answer": "Include unique invoice identification, seller and customer details, itemized charges, payment terms and applicable tax information. Verify legal requirements for your business.",
    "related": [
      "business-quote-generator",
      "receipt-generator",
      "sales-tax-calculator"
    ]
  },
  "business-quote-generator": {
    "queries": "free quote maker PDF price proposal estimate",
    "question": "Is a quote proof that a customer has paid?",
    "answer": "No. A quote describes proposed prices and terms; record payment separately using an invoice or receipt when appropriate.",
    "related": [
      "invoice-generator",
      "service-estimate-generator",
      "service-business-pricing-calculator"
    ]
  },
  "service-estimate-generator": {
    "queries": "free estimate maker contractor job estimate PDF",
    "question": "How is an estimate different from a fixed quote?",
    "answer": "An estimate communicates expected costs under assumptions, while a quote may commit to specified terms. Clearly describe exclusions and possible changes.",
    "related": [
      "business-quote-generator",
      "handyman-pricing-calculator",
      "invoice-generator"
    ]
  },
  "receipt-generator": {
    "queries": "free receipt maker payment receipt PDF",
    "question": "When should I issue a receipt?",
    "answer": "A receipt documents payment received. Enter actual payment and transaction details rather than treating an unpaid quote as a receipt.",
    "related": [
      "invoice-generator",
      "sales-tax-calculator",
      "reverse-sales-tax-calculator"
    ]
  }
};
