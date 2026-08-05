export const theory = [
  {
    title: "Cost Price, Selling Price & Marked Price Basics",
    content: `**Cost Price (CP):** The price at which an article is purchased. It may include overhead expenses such as transport, labour, etc.
Total CP = Purchase price + Overhead expenses

**Selling Price (SP):** The price at which an article is sold.

**Marked Price (MP):** The price written/tagged on the article (also called List Price or Label Price). This is the price BEFORE any discount.
MP >= SP (in most cases, since discount is applied on MP)

**Key Relationship:** CP -> MP (markup applied) -> SP (discount applied)
MP = CP + Markup
SP = MP - Discount

**Exam Tip:** Always identify which price is given in the question first. Many errors happen because students confuse CP, SP, and MP. When in doubt, assume CP = 100 and work with percentages.`
  },
  {
    title: "Profit and Loss Calculation",
    content: `**Profit (Gain):** When SP > CP, Profit = SP - CP
**Loss:** When CP > SP, Loss = CP - SP

**Fundamental Rule:** Profit or Loss is ALWAYS calculated on Cost Price unless explicitly stated otherwise.

**Key Relationships:**
SP = CP + Profit = CP - Loss
CP = SP - Profit = SP + Loss

**Mains Trick:** If a person buys at X% discount and sells at Y% above MP:
SP/CP = (100)/(100-X) when selling at MP (no further markup).

**Example:** A trader buys goods at 20% discount on MP and sells at MP.
CP = 0.8 x MP, SP = MP. Profit% = (MP - 0.8MP)/(0.8MP) x 100 = 0.2/0.8 x 100 = 25%.`
  },
  {
    title: "Profit and Loss Percentage",
    content: `**Profit Percentage:** Profit% = (Profit / CP) x 100
**Loss Percentage:** Loss% = (Loss / CP) x 100

**Shortcut Formulas:**
SP = CP x (100 + P%) / 100
SP = CP x (100 - L%) / 100
CP = SP x 100 / (100 + P%)
CP = SP x 100 / (100 - L%)

**Fraction equivalents (memorize for speed):**
10% = 1/10, 12.5% = 1/8, 15% = 3/20, 16.67% = 1/6, 20% = 1/5
25% = 1/4, 33.33% = 1/3, 40% = 2/5, 50% = 1/2, 60% = 3/5

**Exam Shortcut:** If profit is 1/n of CP, then P% = (1/n) x 100 = 100/n%.
If SP = (n+1)/n x CP, profit = 100/n%.
If SP = (n-1)/n x CP, loss = 100/n%.`
  },
  {
    title: "Discount and Marked Price",
    content: `**Discount:** The reduction given on the Marked Price.
Discount = MP - SP
Discount% = (Discount / MP) x 100

**Relationship between CP, MP, SP, Profit%, and Discount%:**
SP = MP x (100 - D%) / 100
SP = CP x (100 + P%) / 100
Therefore: CP x (100 + P%) = MP x (100 - D%)

**Markup Percentage:** Markup% = [(MP - CP) / CP] x 100

**Key Formula:** (1 + Markup%/100) x (1 - Discount%/100) = (1 + Profit%/100)
This is the MASTER FORMULA for MP-Discount-Profit problems.

**Exam Trap:** A 20% markup followed by a 20% discount does NOT mean zero profit/loss!
SP = CP x 1.2 x 0.8 = 0.96 x CP -> 4% LOSS.

**Shortcut:** If markup = discount = x%, then there is always a loss of x^2/100 %.`
  },
  {
    title: "Successive Discounts",
    content: `When multiple discounts are applied one after another (not added):
**Two successive discounts of d1% and d2%:**
Effective SP = MP x (1 - d1/100) x (1 - d2/100)
Equivalent single discount = d1 + d2 - (d1 x d2)/100

**Three successive discounts of d1%, d2%, d3%:**
Effective SP = MP x (1 - d1/100) x (1 - d2/100) x (1 - d3/100)

**Important Properties:**
- Successive discounts of 10% and 20% != 30% (it is 28%)
- Order does not matter: 10% then 20% = 20% then 10%
- Successive discounts are always LESS than simple addition

**Exam Shortcut:** For two discounts d1 and d2:
Equivalent discount = d1 + d2 - d1*d2/100
For 20% and 10%: 20 + 10 - 200/100 = 28%
For 30% and 20%: 30 + 20 - 600/100 = 44%`
  },
  {
    title: "Dishonest Dealer Problems",
    content: `**Case 1: Uses false weights only (sells at CP)**
Gain% = (True weight - False weight) / False weight x 100
Or: Gain% = Error / (True value - Error) x 100

**Case 2: Uses false weights AND charges above CP**
Total Gain% = [(True weight / False weight) x (100 + markup%) / 100 - 1] x 100

**Case 3: Cheats while buying AND selling**
Gain% = [(Weight used while buying / Weight used while selling) - 1] x 100
If buys 1100g for 1kg and sells 900g as 1kg:
Gain% = (1100/900 - 1) x 100 = 22.22%

**Exam Shortcut:** If a dealer professes to sell at CP but uses a weight of w grams instead of 1000g:
Gain% = (1000 - w) / w x 100`
  },
  {
    title: "Partnership Profit Sharing",
    content: `**Simple Partnership (same duration):**
Profit sharing ratio = Investment ratio = A's capital : B's capital

**Compound Partnership (different durations):**
Profit sharing ratio = (A's capital x A's time) : (B's capital x B's time)

**Working Partner vs Sleeping Partner:**
- Working partner gets a salary/commission first from profit
- Remaining profit is divided in capital ratio
- Sleeping partner only gets return on investment

**Variable Investment:**
If A invests X for t1 months, then adds Y for remaining (12-t1) months:
A's equivalent = X x t1 + (X + Y) x (12 - t1)

**Exam Tip:** Always reduce the ratio to simplest form before calculating shares.

**Example:** A invests 10000 for 6 months, B invests 15000 for 8 months.
Ratio = 10000 x 6 : 15000 x 8 = 60000 : 120000 = 1 : 2
If profit = 9000: A gets 3000, B gets 6000.`
  },
  {
    title: "Buy X Get Y Free",
    content: `When a shopkeeper offers "Buy X Get Y Free":
Customer pays for X articles but gets (X + Y) articles.
**Effective Discount% = Y / (X + Y) x 100**
**Effective CP per article = Total paid / (X + Y)**

**If the shopkeeper bought all at same CP:**
Cost of (X + Y) articles, Revenue from X articles at SP.
Profit/Loss depends on SP relative to CP.

**Combined with Markup:**
If shopkeeper marks up by M% and offers Buy X Get Y Free:
Effective factor = X x (1 + M/100) / (X + Y)
Profit/Loss% = [X x (1 + M/100) / (X + Y) - 1] x 100

**Example:** Buy 4 Get 1 Free, items marked at 50% above CP.
Factor = 4 x 1.5 / 5 = 6/5 = 1.2. Profit% = 20%.`
  },
  {
    title: "Selling at Cost Price but Using False Weights",
    content: `This is a special case of dishonest dealer problems.

**The trick:** Dealer claims to sell at cost price (no profit), gaining customer trust. But uses a lighter weight.

**Formula:** Gain% = (True weight - False weight) / False weight x 100

**Why it works:**
- Dealer buys 1 kg (1000g) at, say, Rs. 100
- CP per gram = Rs. 100/1000 = Rs. 0.1
- Sells 900g but charges for 1000g at CP rate = Rs. 100
- Actual cost of 900g = Rs. 90
- Profit = Rs. 10 on cost of Rs. 90
- Profit% = 10/90 x 100 = 11.11%

**Shortcut:** Gain% = Excess quantity / Actual quantity x 100
= (1000 - 900) / 900 x 100 = 100/900 x 100 = 11.11%

**Exam Trap:** The percentage is calculated on FALSE weight (what he actually gives), not on TRUE weight (what he claims).`
  },
  {
    title: "Break-Even Analysis",
    content: `**Break-Even Point (BEP):** The point where total revenue equals total cost (no profit, no loss).

**Total Cost = Fixed Cost + Variable Cost**
Fixed Cost (FC): Rent, salary, etc. -- does not change with quantity
Variable Cost (VC): Raw material, labour per unit -- changes with quantity

**BEP (in units) = Fixed Cost / (SP per unit - VC per unit)**
**BEP (in units) = Fixed Cost / Contribution per unit**
where Contribution per unit = SP - VC per unit

**BEP (in revenue) = Fixed Cost / (1 - VC per unit / SP per unit)**

**Beyond BEP:** Every additional unit sold generates profit = Contribution per unit

**Example:** FC = 50000, VC = 30/unit, SP = 80/unit
Contribution = 80 - 30 = 50/unit
BEP = 50000/50 = 1000 units
To earn 20000 profit: Units = (50000 + 20000)/50 = 1400 units`
  },
  {
    title: "Overall Profit/Loss on Multiple Transactions",
    content: `**Two articles sold at SAME SELLING PRICE -- one at x% profit, other at x% loss:**
There is ALWAYS a loss.
Loss% = x^2/100 %
**This is one of the most tested formulas in competitive exams.**

**Proof:** Let SP = S for both.
CP1 = 100S/(100+x), CP2 = 100S/(100-x)
Total CP = 100S x [(100-x+100+x) / (10000-x^2)] = 20000S / (10000-x^2)
Total SP = 2S
Since Total CP > Total SP, it is always a loss.

**For different articles at different prices:** Calculate individual CP and SP, add up, then find overall %.

**Shortcut for same CP, different percentages:**
If one at a% profit and another at b% loss on same CP:
Net effect = (a - b)/2 % on total CP.`
  },
  {
    title: "Profit/Loss with Tax (GST)",
    content: `**GST (Goods and Services Tax):** Applied on the selling price.
Amount customer pays = SP x (1 + GST%/100)

**For traders/businesses:**
- Input Tax Credit: GST paid on purchases can be claimed back
- GST Payable = Output GST (on sales) - Input GST (on purchases)
- Profit calculation: Based on SP and CP excluding GST (if input credit available)

**For consumers (no input credit):**
- Effective cost = SP + GST on SP
- The GST is an additional cost

**Common GST Rates in India:** 5%, 12%, 18%, 28%

**Example:** Bought for 1000 + 18% GST = 1180. Sold for 1500 + 18% GST = 1770.
Input credit = 180, Output GST = 270, GST payable = 90.
Profit (excluding GST) = 1500 - 1000 = 500. Profit% = 50%.`
  },
  {
    title: "Barter System",
    content: `**Barter:** Direct exchange of goods without money.

**Principle:** The value of goods exchanged must be equal (at their respective selling prices or as specified in the problem).

**Method:**
1. Find the value of goods given by Person A (quantity x rate)
2. Find the value of goods given by Person B (quantity x rate)
3. Equate or find the difference

**With Profit/Loss:** If A sells goods worth X to B at Y% profit and receives goods worth Z:
A gives goods at SP = X x (100 + Y)/100
B gives goods worth Z
Settlement: If SP of A's goods != Z, the difference is paid in cash.

**Example:** A has rice at 40/kg and B has wheat at 50/kg. A gives 25 kg of rice.
Value of A's rice = 25 x 40 = 1000
Wheat B gives = 1000/50 = 20 kg

**Exam Tip:** In barter problems, read carefully whether prices are CP or SP.`
  },
  {
    title: "Exam Shortcuts and Tricks",
    content: `**Shortcut 1 -- CP of X = SP of Y:**
If CP of X articles = SP of Y articles:
Profit% = (X - Y)/Y x 100 (if X > Y, it is profit)
Loss% = (Y - X)/Y x 100 (if Y > X, it is loss)

**Shortcut 2 -- Multiplying Factors:**
Instead of calculating profit/loss separately, use multiplying factors:
20% profit -> x1.2, 15% loss -> x0.85, 30% profit -> x1.3

**Shortcut 3 -- Successive changes:**
a% profit then b% loss: Net = a - b - ab/100 (if positive -> profit, negative -> loss)

**Shortcut 4 -- Ratio Method:**
If profit% = x, then SP/CP = (100+x)/100. Set CP = 100 and work.

**Shortcut 5 -- Two items at same SP:**
Same SP, one at x% profit, one at x% loss -> Always loss = x^2/100 %

**Shortcut 6 -- Dishonest dealer at CP:**
Gain% = [(True - False)/False] x 100

**Shortcut 7 -- Manufacturer chain:**
If A sells to B at a% profit and B to C at b% profit:
C's CP = Original CP x (100+a)/100 x (100+b)/100`
  }
];

export const formulas = [
  {
    name: "Profit",
    formula: "Profit = SP - CP",
    note: "Applied when SP > CP. Profit is always calculated with respect to Cost Price."
  },
  {
    name: "Loss",
    formula: "Loss = CP - SP",
    note: "Applied when CP > SP. Loss is always calculated with respect to Cost Price."
  },
  {
    name: "Profit Percentage",
    formula: "Profit% = (Profit / CP) x 100",
    note: "Unless stated otherwise, profit percentage is always on CP. Memorize: 1/4 = 25%, 1/5 = 20%, 1/3 = 33.33%."
  },
  {
    name: "Loss Percentage",
    formula: "Loss% = (Loss / CP) x 100",
    note: "Loss percentage is always calculated on CP. If loss = CP/n, then Loss% = 100/n."
  },
  {
    name: "SP when Profit% is given",
    formula: "SP = CP x (100 + P%) / 100",
    note: "Multiplying factor for profit: (100+P%)/100. For 20% profit, multiply CP by 1.2."
  },
  {
    name: "SP when Loss% is given",
    formula: "SP = CP x (100 - L%) / 100",
    note: "Multiplying factor for loss: (100-L%)/100. For 15% loss, multiply CP by 0.85."
  },
  {
    name: "CP from SP and Profit%",
    formula: "CP = SP x 100 / (100 + P%)",
    note: "Used when SP and profit% are known. Example: SP=660, P%=10% -> CP = 660x100/110 = 600."
  },
  {
    name: "CP from SP and Loss%",
    formula: "CP = SP x 100 / (100 - L%)",
    note: "Used when SP and loss% are known. Example: SP=450, L%=10% -> CP = 450x100/90 = 500."
  },
  {
    name: "Discount",
    formula: "Discount = MP - SP, Discount% = (Discount / MP) x 100",
    note: "Discount is always calculated on Marked Price, never on CP."
  },
  {
    name: "SP from MP and Discount%",
    formula: "SP = MP x (100 - D%) / 100",
    note: "For 20% discount on MP of 800: SP = 800 x 80/100 = 640."
  },
  {
    name: "Markup Percentage",
    formula: "Markup% = [(MP - CP) / CP] x 100",
    note: "Markup is the percentage increase from CP to MP. If MP = 1.4 x CP, markup = 40%."
  },
  {
    name: "Master MP-Discount-Profit Relation",
    formula: "(1 + Markup%/100) x (1 - Discount%/100) = (1 + Profit%/100)",
    note: "This single formula connects markup%, discount%, and profit%. If any two are known, find the third."
  },
  {
    name: "Equivalent Single Discount (Two Successive Discounts)",
    formula: "Equivalent Discount = d1 + d2 - (d1 x d2) / 100",
    note: "For 20% and 10%: 20 + 10 - 2 = 28%. Always less than sum of individual discounts."
  },
  {
    name: "Successive Discounts (Three)",
    formula: "SP = MP x (1 - d1/100) x (1 - d2/100) x (1 - d3/100)",
    note: "Apply each discount sequentially. For 10%, 20%, 5% on MP=2000: 2000x0.9x0.8x0.95 = 1368."
  },
  {
    name: "Dishonest Dealer Gain (False Weights Only)",
    formula: "Gain% = [(True Weight - False Weight) / False Weight] x 100",
    note: "If sells 900g as 1kg: Gain% = (1000-900)/900 x 100 = 11.11%. Denominator is FALSE weight."
  },
  {
    name: "Dishonest Dealer Gain (False Weights + Markup)",
    formula: "Gain% = [(1 + Markup%/100) x (True Wt / False Wt) - 1] x 100",
    note: "Combines two sources of gain: overcharging (markup) and underweighing."
  },
  {
    name: "Partnership Ratio (Same Time)",
    formula: "Profit Ratio = A's Capital : B's Capital",
    note: "When all partners invest for the same duration. Simplify the ratio before dividing profit."
  },
  {
    name: "Partnership Ratio (Different Times)",
    formula: "Profit Ratio = (A's Capital x A's Time) : (B's Capital x B's Time)",
    note: "Compound partnership. Example: A invests 5000 for 12 months, B invests 10000 for 6 months -> 60000:60000 = 1:1."
  },
  {
    name: "False Weight Selling at CP",
    formula: "Gain% = [(1000 - w) / w] x 100, where w = false weight in grams",
    note: "When dealer sells at cost price but uses false weight w instead of 1000g."
  },
  {
    name: "Buy X Get Y Free -- Effective Discount",
    formula: "Effective Discount% = [Y / (X + Y)] x 100",
    note: "Buy 3 Get 1 Free = 1/4 = 25% discount. Buy 5 Get 2 Free = 2/7 = 28.57% discount."
  },
  {
    name: "Two Items at Same SP (x% Profit and x% Loss)",
    formula: "Net Loss% = x^2 / 100 %",
    note: "ALWAYS a loss, never a profit. For x=20%: Loss = 400/100 = 4%. For x=25%: Loss = 625/100 = 6.25%."
  },
  {
    name: "Break-Even Point",
    formula: "BEP (units) = Fixed Cost / (SP per unit - Variable Cost per unit)",
    note: "The minimum number of units to sell to cover all costs. Beyond BEP, each unit sold is pure contribution to profit."
  },
  {
    name: "CP of X articles = SP of Y articles",
    formula: "Profit% = [(X - Y) / Y] x 100 (when X > Y)",
    note: "If CP of 20 = SP of 16: Profit% = (20-16)/16 x 100 = 25%. If X < Y, it is a loss."
  },
  {
    name: "Successive Profit and Loss",
    formula: "Net Effect = a + b + ab/100 (use sign: + for profit, - for loss)",
    note: "20% profit then 10% loss: 20 + (-10) + 20x(-10)/100 = 20 - 10 - 2 = 8% profit."
  },
  {
    name: "Profit% when Profit on SP is given",
    formula: "Profit% on CP = (Profit% on SP x 100) / (100 - Profit% on SP)",
    note: "If profit is 20% of SP: P% on CP = 20x100/(100-20) = 2000/80 = 25%."
  },
  {
    name: "Loss Recovery -- Required SP for Target Gain",
    formula: "Required SP = CP x (100 + Target%) / 100",
    note: "If sold at loss and want to know SP for x% gain, first find CP from the loss transaction, then calculate new SP."
  },
  {
    name: "Manufacturer to Retailer Chain",
    formula: "Final SP = CP0 x (100+a)/100 x (100+b)/100 x (100+c)/100",
    note: "Where a%, b%, c% are successive profit percentages at each stage. Each multiplier can be profit (+) or loss (-)."
  },
  {
    name: "Equal Markup and Discount Loss",
    formula: "If Markup% = Discount% = x%, then Loss% = x^2/10000 as fraction, or x^2/100 %",
    note: "This is because (1+x/100)(1-x/100) = 1 - x^2/10000. For x=20: Loss = 400/100 = 4%."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "A shopkeeper buys an article for Rs. 800 and marks it 50% above cost price. He then offers a 20% discount. Find his profit percentage.",
    solution: `MP = 800 x 150/100 = Rs. 1200
SP = 1200 x 80/100 = Rs. 960
Profit = 960 - 800 = Rs. 160
Profit% = (160/800) x 100 = 20%

Shortcut: (1 + 50/100) x (1 - 20/100) = 1.5 x 0.8 = 1.2 -> 20% profit.`,
    answer: "20%",
    difficulty: "Medium"
  },
  {
    id: 2,
    question: "Two articles are sold at Rs. 1200 each. On one there is a profit of 20% and on the other a loss of 20%. Find the overall profit or loss percentage.",
    solution: `When two articles are sold at the same SP with x% profit and x% loss:
Net Loss% = x^2/100 = 20^2/100 = 400/100 = 4%

Verification: CP1 = 1200 x 100/120 = 1000, CP2 = 1200 x 100/80 = 1500
Total CP = 2500, Total SP = 2400
Loss = 100, Loss% = (100/2500) x 100 = 4%.`,
    answer: "4% loss",
    difficulty: "Medium"
  },
  {
    id: 3,
    question: "A dishonest dealer professes to sell his goods at cost price but uses a weight of 850 grams for a kilogram. Find his gain percentage.",
    solution: `Gain% = (True weight - False weight) / False weight x 100
= (1000 - 850) / 850 x 100
= 150/850 x 100
= 17.65% (approximately 17 and 11/17 %)

Shortcut: He gives 850g worth of goods but charges for 1000g.
Extra = 150g on 850g. Gain% = 150/850 x 100 = 17.65%.`,
    answer: "17.65% (approximately)",
    difficulty: "Medium"
  },
  {
    id: 4,
    question: "A, B, and C invest Rs. 20000, Rs. 30000, and Rs. 40000 respectively in a business. A is a working partner and gets 15% of the profit as salary. If the total profit is Rs. 36000, find A's total share.",
    solution: `A's salary = 15% of 36000 = Rs. 5400
Remaining profit = 36000 - 5400 = Rs. 30600
Ratio of investment = 20000:30000:40000 = 2:3:4
A's share from remaining = (2/9) x 30600 = Rs. 6800
A's total = 5400 + 6800 = Rs. 12200.`,
    answer: "Rs. 12200",
    difficulty: "Hard"
  },
  {
    id: 5,
    question: "The cost price of 25 articles is equal to the selling price of 20 articles. Find the profit percentage.",
    solution: `Let CP of each article = Re. 1
CP of 25 articles = Rs. 25
SP of 20 articles = Rs. 25 -> SP of 1 article = 25/20 = Rs. 1.25
Profit per article = 1.25 - 1 = Rs. 0.25
Profit% = (0.25/1) x 100 = 25%

Shortcut: Profit% = (25-20)/20 x 100 = 5/20 x 100 = 25%.`,
    answer: "25%",
    difficulty: "Easy"
  },
  {
    id: 6,
    question: "A merchant offers successive discounts of 20%, 10%, and 5% on an article marked at Rs. 5000. What is the selling price?",
    solution: `SP = 5000 x (1 - 20/100) x (1 - 10/100) x (1 - 5/100)
SP = 5000 x 0.80 x 0.90 x 0.95
SP = 5000 x 0.684
SP = Rs. 3420.`,
    answer: "Rs. 3420",
    difficulty: "Medium"
  },
  {
    id: 7,
    question: "A shopkeeper gains 20% after allowing a discount of 20% on the marked price. If the marked price is Rs. 150, find the cost price.",
    solution: `SP = MP x (100-20)/100 = 150 x 0.8 = Rs. 120
CP = SP x 100/(100+20) = 120/1.2 = Rs. 100

Shortcut: CP = MP x (1 - D%/100) / (1 + P%/100) = 150 x 0.8/1.2 = Rs. 100.`,
    answer: "Rs. 100",
    difficulty: "Medium"
  },
  {
    id: 8,
    question: "In a Buy 4 Get 1 Free offer, if the shopkeeper has marked the goods 60% above cost price, what is his actual profit percentage?",
    solution: `Let CP of each item = Rs. 100. MP of each = Rs. 160.
Customer buys 4, pays: 4 x 160 = Rs. 640
Customer gets 5 items.
Shopkeeper's cost for 5 items = 5 x 100 = Rs. 500
Profit = 640 - 500 = Rs. 140
Profit% = (140/500) x 100 = 28%.`,
    answer: "28%",
    difficulty: "Hard"
  },
  {
    id: 9,
    question: "A man bought two lots of articles, 200 at Rs. 10 each and 300 at Rs. 12 each. He mixed them together and sold at Rs. 13 each. Find his overall profit percentage.",
    solution: `Total CP = 200 x 10 + 300 x 12 = 2000 + 3600 = Rs. 5600
Total SP = 500 x 13 = Rs. 6500
Profit = 6500 - 5600 = Rs. 900
Profit% = (900/5600) x 100 = 16.07% (approximately).`,
    answer: "16.07% (approximately)",
    difficulty: "Medium"
  }
];

export const easyMcqQuestions = [
  {
    id: 1,
    difficulty: "Medium",
    question: "A shopkeeper bought an article for Rs. 400 and sold it for Rs. 480. Find the profit percentage.",
    options: ["15%", "20%", "25%", "10%"],
    correct: 1,
    explanation: "Profit = 480 - 400 = 80. Profit% = (80/400) x 100 = 20%."
  },
  {
    id: 2,
    difficulty: "Medium",
    question: "A trader bought goods for Rs. 3500 and sold them for Rs. 3150. Find the loss percentage.",
    options: ["8%", "12%", "10%", "15%"],
    correct: 2,
    explanation: "Loss = 3500 - 3150 = 350. Loss% = (350/3500) x 100 = 10%."
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "An article was bought for Rs. 250 and sold at a profit of Rs. 50. What is the selling price?",
    options: ["Rs. 300", "Rs. 200", "Rs. 275", "Rs. 350"],
    correct: 0,
    explanation: "SP = CP + Profit = 250 + 50 = Rs. 300."
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "If the cost price of 15 articles equals the selling price of 12 articles, find the profit percentage.",
    options: ["20%", "15%", "30%", "25%"],
    correct: 3,
    explanation: "Shortcut: P% = (15-12)/12 x 100 = 3/12 x 100 = 25%."
  },
  {
    id: 5,
    difficulty: "Medium",
    question: "A man sold an article at 10% profit. Had he sold it for Rs. 60 more, his profit would have been 25%. Find the cost price.",
    options: ["Rs. 350", "Rs. 450", "Rs. 500", "Rs. 400"],
    correct: 3,
    explanation: "Difference in profit% = 25% - 10% = 15% of CP = 60. CP = 60 x 100/15 = Rs. 400."
  },
  {
    id: 6,
    difficulty: "Easy",
    question: "A toy costing Rs. 600 is sold for Rs. 540. What is the loss percentage?",
    options: ["12%", "8%", "15%", "10%"],
    correct: 3,
    explanation: "Loss = 600 - 540 = 60. Loss% = (60/600) x 100 = 10%."
  },
  {
    id: 7,
    difficulty: "Medium",
    question: "The marked price of a shirt is Rs. 1000 and a discount of 15% is offered. Find the selling price.",
    options: ["Rs. 800", "Rs. 850", "Rs. 900", "Rs. 750"],
    correct: 1,
    explanation: "SP = MP x (100 - 15)/100 = 1000 x 85/100 = Rs. 850."
  },
  {
    id: 8,
    difficulty: "Medium",
    question: "Two successive discounts of 20% and 10% are equivalent to a single discount of:",
    options: ["30%", "32%", "26%", "28%"],
    correct: 3,
    explanation: "Equivalent discount = 20 + 10 - (20x10)/100 = 30 - 2 = 28%."
  },
  {
    id: 9,
    difficulty: "Easy",
    question: "A shopkeeper offers a 'Buy 3 Get 1 Free' deal. What is the effective discount percentage?",
    options: ["33.33%", "30%", "25%", "20%"],
    correct: 2,
    explanation: "Customer gets 4 items but pays for 3. Effective discount = 1/4 x 100 = 25%."
  },
  {
    id: 10,
    difficulty: "Medium",
    question: "A sells an article to B at 20% profit and B sells it to C for Rs. 1440 at 20% profit. What is A's cost price?",
    options: ["Rs. 1000", "Rs. 1100", "Rs. 900", "Rs. 1200"],
    correct: 0,
    explanation: "B's CP = 1440/1.2 = 1200. A's CP = 1200/1.2 = Rs. 1000."
  },
  {
    id: 11,
    difficulty: "Medium",
    question: "A dealer professes to sell goods at cost price but uses 900 grams weight instead of 1 kg. His gain percentage is:",
    options: ["11.11%", "9%", "10%", "12.5%"],
    correct: 0,
    explanation: "Gain% = (1000 - 900)/900 x 100 = 100/900 x 100 = 11.11%."
  },
  {
    id: 12,
    difficulty: "Medium",
    question: "An article is marked 40% above cost price and a discount of 15% is given. Find the profit percentage.",
    options: ["25%", "21%", "17%", "19%"],
    correct: 3,
    explanation: "SP factor = 1.4 x 0.85 = 1.19. Profit% = 19%."
  },
  {
    id: 13,
    difficulty: "Easy",
    question: "A and B start a business with investments of Rs. 6000 and Rs. 9000 respectively. If the profit at the end of the year is Rs. 5000, what is A's share?",
    options: ["Rs. 3000", "Rs. 2500", "Rs. 2000", "Rs. 1500"],
    correct: 2,
    explanation: "Ratio = 6000:9000 = 2:3. A's share = (2/5) x 5000 = Rs. 2000."
  },
  {
    id: 14,
    difficulty: "Medium",
    question: "The selling price of an article is Rs. 920. If the profit percentage is 15%, find the cost price.",
    options: ["Rs. 800", "Rs. 780", "Rs. 820", "Rs. 750"],
    correct: 0,
    explanation: "CP = SP x 100/(100 + P%) = 920 x 100/115 = Rs. 800."
  },
  {
    id: 15,
    difficulty: "Easy",
    question: "If an article is sold at Rs. 450 with a loss of 10%, what is the cost price?",
    options: ["Rs. 475", "Rs. 525", "Rs. 490", "Rs. 500"],
    correct: 3,
    explanation: "CP = SP x 100/(100 - L%) = 450 x 100/90 = Rs. 500."
  },
  {
    id: 16,
    difficulty: "Medium",
    question: "A shopkeeper marks his goods 30% above cost price but allows a 10% discount. His profit percentage is:",
    options: ["17%", "20%", "15%", "22%"],
    correct: 0,
    explanation: "SP factor = 1.3 x 0.9 = 1.17. Profit% = 17%."
  },
  {
    id: 17,
    difficulty: "Medium",
    question: "A trader gains 12% after allowing a discount of 20%. What is his markup percentage?",
    options: ["32%", "35%", "38%", "40%"],
    correct: 3,
    explanation: "1.12 = (1 + M/100) x 0.8. (1 + M/100) = 1.12/0.8 = 1.4. Markup = 40%."
  },
  {
    id: 18,
    difficulty: "Medium",
    question: "A bought an article for Rs. 200 and sold it for Rs. 170. What is the loss?",
    options: ["Rs. 20", "Rs. 25", "Rs. 35", "Rs. 30"],
    correct: 3,
    explanation: "Loss = CP - SP = 200 - 170 = Rs. 30."
  },
  {
    id: 19,
    difficulty: "Medium",
    question: "10 pens worth Rs. 15 each are exchanged for notebooks worth Rs. 25 each in a barter. How many notebooks are received?",
    options: ["6", "8", "5", "4"],
    correct: 0,
    explanation: "Value of 10 pens = 10 x 15 = Rs. 150. Notebooks = 150/25 = 6."
  },
  {
    id: 20,
    difficulty: "Medium",
    question: "A sold an article at 20% profit and B sold the same type at 20% loss. If B's selling price is Rs. 160 less than A's and both had the same CP, find the cost price.",
    options: ["Rs. 350", "Rs. 450", "Rs. 500", "Rs. 400"],
    correct: 3,
    explanation: "SP_A = CP x 1.2, SP_B = CP x 0.8. Difference = 0.4 x CP = 160. CP = Rs. 400."
  },
  {
    id: 21,
    difficulty: "Medium",
    question: "A shopkeeper bought 5 kg of rice at Rs. 40/kg and 5 kg at Rs. 60/kg. He mixed them and sold the mixture at Rs. 55/kg. Find his profit percentage.",
    options: ["8%", "10%", "12%", "15%"],
    correct: 1,
    explanation: "Total CP = 5x40 + 5x60 = 200 + 300 = 500. Total SP = 10 x 55 = 550. Profit = 50. P% = (50/500) x 100 = 10%."
  },
  {
    id: 22,
    difficulty: "Medium",
    question: "A man sold an article for Rs. 750 at 25% profit. At what price should he sell it to earn 40% profit?",
    options: ["Rs. 840", "Rs. 900", "Rs. 800", "Rs. 780"],
    correct: 0,
    explanation: "CP = 750 x 100/125 = Rs. 600. For 40% profit: SP = 600 x 140/100 = Rs. 840."
  },
  {
    id: 23,
    difficulty: "Medium",
    question: "Three successive discounts of 10%, 20%, and 10% on a marked price of Rs. 2000 give a selling price of:",
    options: ["Rs. 1200", "Rs. 1296", "Rs. 1350", "Rs. 1400"],
    correct: 1,
    explanation: "SP = 2000 x 0.9 x 0.8 x 0.9 = 2000 x 0.648 = Rs. 1296."
  },
  {
    id: 24,
    difficulty: "Medium",
    question: "A invests Rs. 8000 for 12 months and B invests Rs. 12000 for 8 months. If total profit is Rs. 5000, find B's share.",
    options: ["Rs. 3000", "Rs. 2500", "Rs. 2000", "Rs. 3500"],
    correct: 1,
    explanation: "A = 8000x12 = 96000. B = 12000x8 = 96000. Ratio = 1:1. B's share = 5000/2 = Rs. 2500."
  },
  {
    id: 25,
    difficulty: "Easy",
    question: "The cost price of an article is Rs. 500. If it is sold at 12% loss, what is the selling price?",
    options: ["Rs. 460", "Rs. 440", "Rs. 450", "Rs. 430"],
    correct: 1,
    explanation: "SP = 500 x (100-12)/100 = 500 x 88/100 = Rs. 440."
  },
  {
    id: 26,
    difficulty: "Medium",
    question: "A man purchases 10 articles for Rs. 8 and sells 8 articles for Rs. 10. His profit percentage is:",
    options: ["25%", "56.25%", "20%", "48%"],
    correct: 1,
    explanation: "CP per article = 8/10 = 0.8. SP per article = 10/8 = 1.25. Profit = 0.45. P% = (0.45/0.8) x 100 = 56.25%."
  },
  {
    id: 27,
    difficulty: "Medium",
    question: "A dealer uses a weight of 960 grams instead of 1 kg and also marks up by 10%. What is his actual gain percentage?",
    options: ["14.58%", "15.63%", "12.5%", "11.11%"],
    correct: 0,
    explanation: "Gain = (1000/960) x 1.1 - 1 = (25/24) x 1.1 - 1 = 27.5/24 - 1 = 3.5/24 = 0.14583. Gain% = 14.58%."
  },
  {
    id: 28,
    difficulty: "Medium",
    question: "Two articles are sold at Rs. 600 each. On one the gain is 25% and on the other the loss is 25%. The overall result is:",
    options: ["6.25% loss", "No profit no loss", "6.25% profit", "5% loss"],
    correct: 0,
    explanation: "Same SP, same percentage profit and loss: Net Loss% = x^2/100 = 625/100 = 6.25% loss."
  },
  {
    id: 29,
    difficulty: "Easy",
    question: "A person bought an article for Rs. 600 and sold it for Rs. 720. What is the profit percentage?",
    options: ["25%", "15%", "20%", "30%"],
    correct: 2,
    explanation: "Profit = 720 - 600 = 120. P% = (120/600) x 100 = 20%."
  },
  {
    id: 30,
    difficulty: "Medium",
    question: "A shopkeeper earns a profit of 20% on the selling price. What is his profit percentage on the cost price?",
    options: ["20%", "22%", "30%", "25%"],
    correct: 3,
    explanation: "If SP = 100, profit = 20, CP = 80. Profit% on CP = (20/80) x 100 = 25%."
  },
  {
    id: 31,
    difficulty: "Medium",
    question: "An article was sold at a loss of 15%. If it were sold for Rs. 75 more, there would have been a gain of 10%. Find the cost price.",
    options: ["Rs. 300", "Rs. 350", "Rs. 250", "Rs. 400"],
    correct: 0,
    explanation: "Difference = 10% - (-15%) = 25% of CP = 75. CP = 75 x 100/25 = Rs. 300."
  },
  {
    id: 32,
    difficulty: "Medium",
    question: "A man buys an article for Rs. 1000 and marks it at Rs. 1500. What is the markup percentage?",
    options: ["60%", "40%", "35%", "50%"],
    correct: 3,
    explanation: "Markup = (1500 - 1000)/1000 x 100 = 500/1000 x 100 = 50%."
  },
  {
    id: 33,
    difficulty: "Medium",
    question: "A shopkeeper has a fixed cost of Rs. 5000 per month. Each unit costs Rs. 20 to make and is sold for Rs. 45. How many units must he sell to break even?",
    options: ["250", "200", "100", "150"],
    correct: 1,
    explanation: "Contribution per unit = 45 - 20 = 25. BEP = 5000/25 = 200 units."
  },
  {
    id: 34,
    difficulty: "Medium",
    question: "Goods are purchased for Rs. 450. One-third is sold at 10% loss. At what profit% should the rest be sold to gain 20% on the whole?",
    options: ["32%", "30%", "25%", "35%"],
    correct: 3,
    explanation: "Total desired SP = 450 x 1.2 = 540. SP of 1/3 = 150 x 0.9 = 135. Remaining SP needed = 540 - 135 = 405. CP of remaining = 300. P% = (105/300) x 100 = 35%."
  },
  {
    id: 35,
    difficulty: "Medium",
    question: "A 'Buy 5 Get 2 Free' offer is given. What is the effective discount percentage?",
    options: ["28.57%", "40%", "25%", "33.33%"],
    correct: 0,
    explanation: "Customer pays for 5 but gets 7. Effective discount = 2/7 x 100 = 28.57%."
  },
  {
    id: 36,
    difficulty: "Medium",
    question: "A bicycle is bought for Rs. 1500 and sold for Rs. 1800. What is the profit?",
    options: ["Rs. 200", "Rs. 250", "Rs. 300", "Rs. 350"],
    correct: 2,
    explanation: "Profit = SP - CP = 1800 - 1500 = Rs. 300."
  },
  {
    id: 37,
    difficulty: "Medium",
    question: "A trader mixes 5 kg of rice at Rs. 30/kg with 5 kg at Rs. 50/kg and sells at Rs. 44/kg. Find the profit percentage.",
    options: ["8%", "10%", "12%", "15%"],
    correct: 1,
    explanation: "Total CP = 5x30 + 5x50 = 150 + 250 = 400. Total SP = 10 x 44 = 440. Profit = 40. P% = (40/400) x 100 = 10%."
  },
  {
    id: 38,
    difficulty: "Medium",
    question: "A man sells an article at 5% profit. If he had bought it at 5% less and sold it for Rs. 1 less, he would have gained 10%. Find the cost price.",
    options: ["Rs. 100", "Rs. 200", "Rs. 250", "Rs. 300"],
    correct: 1,
    explanation: "Let CP = x. SP = 1.05x. New CP = 0.95x. New SP = 1.05x - 1. For 10% profit: 1.05x - 1 = 0.95x x 1.1 = 1.045x. So 0.005x = 1. x = Rs. 200."
  },
  {
    id: 39,
    difficulty: "Easy",
    question: "An article costing Rs. 800 is sold at 15% profit. What is the selling price?",
    options: ["Rs. 900", "Rs. 960", "Rs. 920", "Rs. 880"],
    correct: 2,
    explanation: "SP = 800 x (100+15)/100 = 800 x 115/100 = Rs. 920."
  },
  {
    id: 40,
    difficulty: "Medium",
    question: "A person bought two watches for Rs. 1000 each. He sold one at 10% profit and the other at 10% loss. What is the net result?",
    options: ["No profit no loss", "1% profit", "2% loss", "1% loss"],
    correct: 0,
    explanation: "SP1 = 1000 x 1.1 = 1100. SP2 = 1000 x 0.9 = 900. Total CP = 2000, Total SP = 2000. No profit no loss. Note: The x^2/100 loss formula applies only when both are sold at the SAME SP, not same CP."
  },
  {
    id: 41,
    difficulty: "Medium",
    question: "A wholesaler sells goods to a retailer at 20% profit. The retailer sells to a customer at 25% profit. If the customer pays Rs. 1500, what is the wholesaler's cost price?",
    options: ["Rs. 1200", "Rs. 1050", "Rs. 1000", "Rs. 1100"],
    correct: 2,
    explanation: "Retailer's CP = 1500/1.25 = 1200. Wholesaler's CP = 1200/1.2 = Rs. 1000."
  },
  {
    id: 42,
    difficulty: "Medium",
    question: "A merchant offers a discount of 10% on purchases above Rs. 500. A customer buys goods worth Rs. 800. How much does the customer pay?",
    options: ["Rs. 750", "Rs. 720", "Rs. 760", "Rs. 700"],
    correct: 1,
    explanation: "Since 800 > 500, 10% discount applies. Customer pays = 800 x 0.9 = Rs. 720."
  },
  {
    id: 43,
    difficulty: "Medium",
    question: "A, B, C enter into a partnership. A invests Rs. 10000 for 8 months, B invests Rs. 15000 for 6 months, C invests Rs. 20000 for 4 months. What is the profit sharing ratio?",
    options: ["2:3:4", "8:9:8", "4:3:2", "4:5:4"],
    correct: 1,
    explanation: "A = 10000x8 = 80000, B = 15000x6 = 90000, C = 20000x4 = 80000. Ratio = 80:90:80 = 8:9:8."
  },
  {
    id: 44,
    difficulty: "Easy",
    question: "A vendor bought oranges at 5 for Rs. 10 and sold them at 4 for Rs. 12. What is his profit percentage?",
    options: ["40%", "60%", "50%", "45%"],
    correct: 2,
    explanation: "CP per orange = 10/5 = Rs. 2. SP per orange = 12/4 = Rs. 3. Profit = 1. P% = (1/2) x 100 = 50%."
  },
  {
    id: 45,
    difficulty: "Medium",
    question: "After getting a discount of 20% on the marked price, a customer pays Rs. 960. What is the marked price?",
    options: ["Rs. 1200", "Rs. 1100", "Rs. 1150", "Rs. 1250"],
    correct: 0,
    explanation: "SP = MP x 0.8 = 960. MP = 960/0.8 = Rs. 1200."
  },
  {
    id: 46,
    difficulty: "Medium",
    question: "A man gained 10% by selling an article for a certain price. If he sells it for Rs. 90 more, his gain is 25%. Find the cost price.",
    options: ["Rs. 500", "Rs. 700", "Rs. 650", "Rs. 600"],
    correct: 3,
    explanation: "Extra 15% of CP = 90. CP = 90 x 100/15 = Rs. 600."
  },
  {
    id: 47,
    difficulty: "Medium",
    question: "The cost price of 30 articles is equal to the selling price of 25 articles. The profit percentage is:",
    options: ["25%", "15%", "10%", "20%"],
    correct: 3,
    explanation: "P% = (30-25)/25 x 100 = 5/25 x 100 = 20%."
  },
  {
    id: 48,
    difficulty: "Easy",
    question: "A person bought a table for Rs. 2000 and spent Rs. 500 on its repair. He then sold it for Rs. 3000. His profit percentage is:",
    options: ["25%", "20%", "30%", "15%"],
    correct: 1,
    explanation: "Total CP = 2000 + 500 = 2500. SP = 3000. Profit = 500. P% = (500/2500) x 100 = 20%."
  },
  {
    id: 49,
    difficulty: "Medium",
    question: "A trader marks his goods at 25% above cost price and then allows a 25% discount. What is his loss percentage?",
    options: ["No loss", "5%", "5.25%", "6.25%"],
    correct: 3,
    explanation: "When markup = discount = x%, Loss% = x^2/100 = 625/100 = 6.25%."
  },
  {
    id: 50,
    difficulty: "Medium",
    question: "A sells a bicycle to B at 10% profit. B sells it to C at 20% profit for Rs. 1320. What did A pay for it?",
    options: ["Rs. 1050", "Rs. 1000", "Rs. 950", "Rs. 900"],
    correct: 1,
    explanation: "B's CP = 1320/1.2 = 1100. A's CP = 1100/1.1 = Rs. 1000."
  },
  {
    id: 51,
    difficulty: "Medium",
    question: "A man sold a watch for Rs. 1140 and incurred a loss of 5%. At what price should he sell to earn 10% profit?",
    options: ["Rs. 1250", "Rs. 1350", "Rs. 1320", "Rs. 1200"],
    correct: 2,
    explanation: "CP = 1140/0.95 = Rs. 1200. For 10% profit: SP = 1200 x 1.1 = Rs. 1320."
  },
  {
    id: 52,
    difficulty: "Medium",
    question: "A and B invest Rs. 12000 and Rs. 18000 respectively. A is a working partner and gets 10% of the profit as salary. If total profit is Rs. 30000, find B's share.",
    options: ["Rs. 16200", "Rs. 10800", "Rs. 15000", "Rs. 12000"],
    correct: 0,
    explanation: "A's salary = 10% of 30000 = 3000. Remaining = 27000. Ratio = 12:18 = 2:3. B's share = (3/5) x 27000 = Rs. 16200."
  },
  {
    id: 53,
    difficulty: "Easy",
    question: "The cost price of 8 articles is equal to the selling price of 6 articles. The profit percentage is:",
    options: ["25%", "30%", "20%", "33.33%"],
    correct: 3,
    explanation: "P% = (8-6)/6 x 100 = 2/6 x 100 = 33.33%."
  },
  {
    id: 54,
    difficulty: "Medium",
    question: "A person first gains 20% on an investment and then loses 20%. What is the net change?",
    options: ["No change", "2% loss", "4% gain", "4% loss"],
    correct: 3,
    explanation: "Net change = 20 + (-20) + (20 x (-20))/100 = 0 - 4 = -4%. Net loss = 4%."
  },
  {
    id: 55,
    difficulty: "Medium",
    question: "An article is sold for Rs. 1200 after allowing two successive discounts of 20% and 25% on the marked price. Find the marked price.",
    options: ["Rs. 2200", "Rs. 2000", "Rs. 1800", "Rs. 2500"],
    correct: 1,
    explanation: "SP = MP x 0.8 x 0.75 = MP x 0.6. 1200 = 0.6 x MP. MP = Rs. 2000."
  },
  {
    id: 56,
    difficulty: "Medium",
    question: "A dealer buys goods at 20% off the listed price. He sells at the listed price. His profit percentage is:",
    options: ["20%", "30%", "25%", "15%"],
    correct: 2,
    explanation: "CP = 0.8 x LP. SP = LP. Profit = 0.2 x LP. P% = (0.2LP/0.8LP) x 100 = 25%."
  },
  {
    id: 57,
    difficulty: "Medium",
    question: "An article is sold at Rs. 500 making a profit of 25%. What is the cost price?",
    options: ["Rs. 425", "Rs. 400", "Rs. 380", "Rs. 450"],
    correct: 1,
    explanation: "CP = 500 x 100/125 = Rs. 400."
  },
  {
    id: 58,
    difficulty: "Medium",
    question: "A man purchased an article and sells it at 10% loss. Had he purchased it for 20% less and sold for Rs. 55 more, he would have earned 40% profit. Find the original CP.",
    options: ["Rs. 250", "Rs. 500", "Rs. 350", "Rs. 400"],
    correct: 0,
    explanation: "Let CP = x. SP = 0.9x. New CP = 0.8x. New SP = 0.9x + 55. For 40% profit: 0.9x + 55 = 0.8x x 1.4 = 1.12x. So 55 = 0.22x. x = Rs. 250."
  },
  {
    id: 59,
    difficulty: "Medium",
    question: "A dishonest dealer sells goods at 10% above cost price and uses a weight of 800 grams for every kilogram. His actual profit percentage is:",
    options: ["32.5%", "35%", "37.5%", "40%"],
    correct: 2,
    explanation: "Gain = (1000/800) x 1.1 - 1 = 1.25 x 1.1 - 1 = 1.375 - 1 = 0.375. Gain% = 37.5%."
  },
  {
    id: 60,
    difficulty: "Easy",
    question: "A person incurs a 5% loss by selling a watch for Rs. 1140. What was the cost price?",
    options: ["Rs. 1250", "Rs. 1180", "Rs. 1200", "Rs. 1150"],
    correct: 2,
    explanation: "CP = 1140 x 100/(100-5) = 1140 x 100/95 = Rs. 1200."
  },
  {
    id: 61,
    difficulty: "Medium",
    question: "The cost price of an article is Rs. 400. It is marked at Rs. 600. If a discount of 15% is given, what is the profit percentage?",
    options: ["25.5%", "27.5%", "30%", "22.5%"],
    correct: 1,
    explanation: "SP = 600 x 0.85 = 510. Profit = 510 - 400 = 110. P% = (110/400) x 100 = 27.5%."
  },
  {
    id: 62,
    difficulty: "Medium",
    question: "A manufacturer sells at 15% profit to a wholesaler. The wholesaler sells at 20% profit to a retailer. If the retailer pays Rs. 2760, what is the manufacturing cost?",
    options: ["Rs. 2000", "Rs. 2200", "Rs. 1800", "Rs. 2400"],
    correct: 0,
    explanation: "Wholesaler's CP = 2760/1.2 = 2300. Manufacturer's CP = 2300/1.15 = Rs. 2000."
  },
  {
    id: 63,
    difficulty: "Easy",
    question: "A man sold an article for Rs. 960 at a profit of 20%. What was the cost price?",
    options: ["Rs. 800", "Rs. 780", "Rs. 850", "Rs. 820"],
    correct: 0,
    explanation: "CP = 960 x 100/120 = Rs. 800."
  },
  {
    id: 64,
    difficulty: "Medium",
    question: "By selling an article for Rs. 585, a trader loses 10%. At what price should he sell to gain 10%?",
    options: ["Rs. 700", "Rs. 650", "Rs. 660", "Rs. 715"],
    correct: 3,
    explanation: "CP = 585/0.9 = Rs. 650. For 10% gain: SP = 650 x 1.1 = Rs. 715."
  },
  {
    id: 65,
    difficulty: "Medium",
    question: "An article is marked 35% above cost price. What discount percentage should be allowed to make a profit of 8%?",
    options: ["20%", "15%", "25%", "27%"],
    correct: 0,
    explanation: "1.08 = 1.35 x (1 - d/100). (1-d/100) = 1.08/1.35 = 0.8. d = 20%."
  },
  {
    id: 66,
    difficulty: "Easy",
    question: "A profit of Rs. 150 is made on an article with cost price Rs. 750. What is the profit percentage?",
    options: ["25%", "18%", "15%", "20%"],
    correct: 3,
    explanation: "P% = (150/750) x 100 = 20%."
  },
  {
    id: 67,
    difficulty: "Medium",
    question: "A shopkeeper purchased an item for Rs. 1000 inclusive of 12% GST. What is the base price before GST (approximately)?",
    options: ["Rs. 900.50", "Rs. 892.86", "Rs. 880", "Rs. 910"],
    correct: 1,
    explanation: "Base price = 1000/1.12 = Rs. 892.86 (approximately)."
  },
  {
    id: 68,
    difficulty: "Medium",
    question: "In an exchange, 15 kg of sugar worth Rs. 40/kg is traded for tea at Rs. 100/kg. How many kg of tea is received?",
    options: ["5 kg", "6 kg", "8 kg", "4 kg"],
    correct: 1,
    explanation: "Value of sugar = 15 x 40 = Rs. 600. Tea received = 600/100 = 6 kg."
  },
  {
    id: 69,
    difficulty: "Medium",
    question: "A man sells an article at 20% profit. Had he sold for Rs. 200 more, the profit would have been 30%. Find the cost price.",
    options: ["Rs. 1800", "Rs. 2500", "Rs. 2000", "Rs. 1500"],
    correct: 2,
    explanation: "Difference of 10% on CP = 200. CP = 200 x 100/10 = Rs. 2000."
  },
  {
    id: 70,
    difficulty: "Medium",
    question: "A shopkeeper gives Buy 4 Get 1 Free and marks his goods at 50% above CP. His effective profit% is:",
    options: ["20%", "15%", "30%", "25%"],
    correct: 0,
    explanation: "Revenue = 4 x 1.5 x CP = 6CP. Cost = 5 x CP = 5CP. Profit = CP. P% = (CP/5CP) x 100 = 20%."
  },
  {
    id: 71,
    difficulty: "Easy",
    question: "The cost price of 40 articles is equal to the selling price of 35 articles. The profit percentage is:",
    options: ["10%", "12.5%", "15%", "14.29%"],
    correct: 3,
    explanation: "P% = (40-35)/35 x 100 = 5/35 x 100 = 14.29%."
  },
  {
    id: 72,
    difficulty: "Medium",
    question: "After successive profits of 20% and 10%, an article is sold for Rs. 1320. Find the cost price.",
    options: ["Rs. 900", "Rs. 1000", "Rs. 1100", "Rs. 950"],
    correct: 1,
    explanation: "CP x 1.2 x 1.1 = 1320. CP x 1.32 = 1320. CP = Rs. 1000."
  },
  {
    id: 73,
    difficulty: "Medium",
    question: "A shopkeeper sold an article at 15% gain. Had he sold it for Rs. 27 more, his gain would have been 18%. The cost price is:",
    options: ["Rs. 1000", "Rs. 800", "Rs. 950", "Rs. 900"],
    correct: 3,
    explanation: "3% of CP = 27. CP = 27/0.03 = Rs. 900."
  },
  {
    id: 74,
    difficulty: "Medium",
    question: "A person buys two articles for Rs. 500 each. He sells one at 20% profit and the other at 10% loss. What is the overall profit or loss?",
    options: ["3% profit", "5% profit", "10% profit", "8% profit"],
    correct: 1,
    explanation: "SP1 = 500 x 1.2 = 600. SP2 = 500 x 0.9 = 450. Total CP = 1000, Total SP = 1050. Profit% = 50/1000 x 100 = 5%."
  },
  {
    id: 75,
    difficulty: "Medium",
    question: "Successive discounts of 10%, 10%, and 20% are equivalent to a single discount of:",
    options: ["36%", "35.2%", "40%", "42.4%"],
    correct: 1,
    explanation: "Equivalent = 1 - (0.9 x 0.9 x 0.8) = 1 - 0.648 = 0.352 = 35.2%."
  },
  {
    id: 76,
    difficulty: "Easy",
    question: "An article is sold at Rs. 360 at a loss of 10%. What should be the selling price to gain 15%?",
    options: ["Rs. 420", "Rs. 500", "Rs. 460", "Rs. 440"],
    correct: 2,
    explanation: "CP = 360/0.9 = Rs. 400. For 15% gain: SP = 400 x 1.15 = Rs. 460."
  },
  {
    id: 77,
    difficulty: "Medium",
    question: "A and B are partners. A invests Rs. 20000 for the first 6 months and then increases to Rs. 30000 for the remaining 6 months. B invests Rs. 25000 for 10 months. Find the profit-sharing ratio.",
    options: ["6:5", "5:6", "3:2", "12:10"],
    correct: 0,
    explanation: "A = 20000x6 + 30000x6 = 120000 + 180000 = 300000. B = 25000x10 = 250000. Ratio = 300000:250000 = 6:5."
  },
  {
    id: 78,
    difficulty: "Medium",
    question: "A single discount equivalent to two successive discounts of 25% and 20% is:",
    options: ["45%", "42%", "38%", "40%"],
    correct: 3,
    explanation: "Equivalent = 25 + 20 - (25x20)/100 = 45 - 5 = 40%."
  },
  {
    id: 79,
    difficulty: "Easy",
    question: "A person buys an article for Rs. 350 and sells it for Rs. 420. His profit percentage is:",
    options: ["15%", "25%", "20%", "18%"],
    correct: 2,
    explanation: "Profit = 420 - 350 = 70. P% = (70/350) x 100 = 20%."
  },
  {
    id: 80,
    difficulty: "Medium",
    question: "A dealer uses a weight of 950 grams for 1 kg. He also sells at 5% above cost price. His actual gain% is approximately:",
    options: ["9.5%", "10.53%", "12%", "8.5%"],
    correct: 1,
    explanation: "Gain = (1000/950) x 1.05 - 1 = (20/19) x 1.05 - 1 = 21/19 - 1 = 2/19 = 0.1053. Gain% = 10.53%."
  },
  {
    id: 81,
    difficulty: "Medium",
    question: "A trader gains 15% after allowing a 15% discount. His markup percentage is approximately:",
    options: ["30%", "32.5%", "35.29%", "36%"],
    correct: 2,
    explanation: "1.15 = (1+M/100) x 0.85. (1+M/100) = 1.15/0.85 = 1.3529. Markup = 35.29%."
  },
  {
    id: 82,
    difficulty: "Medium",
    question: "200 bulbs are purchased at Rs. 10 each. 5 are fused. The remaining are sold at Rs. 12 each. Find the profit percentage.",
    options: ["20%", "15%", "17%", "14%"],
    correct: 2,
    explanation: "Total CP = 200 x 10 = 2000. SP = 195 x 12 = 2340. Profit = 340. P% = (340/2000) x 100 = 17%."
  },
  {
    id: 83,
    difficulty: "Medium",
    question: "The marked price of a TV is Rs. 25000. Two successive discounts of 10% and 5% are offered. What is the effective price paid?",
    options: ["Rs. 21375", "Rs. 21000", "Rs. 21250", "Rs. 21500"],
    correct: 0,
    explanation: "SP = 25000 x 0.9 x 0.95 = 25000 x 0.855 = Rs. 21375."
  },
  {
    id: 84,
    difficulty: "Easy",
    question: "If SP = Rs. 1440 and profit = 20%, find CP.",
    options: ["Rs. 1250", "Rs. 1100", "Rs. 1200", "Rs. 1300"],
    correct: 2,
    explanation: "CP = SP x 100/(100+20) = 1440 x 100/120 = Rs. 1200."
  },
  {
    id: 85,
    difficulty: "Medium",
    question: "A buys an article for Rs. 1600 and sells at a price which gives him 15% profit on the selling price. What is the selling price (approximately)?",
    options: ["Rs. 1840", "Rs. 1920", "Rs. 1760", "Rs. 1882.35"],
    correct: 3,
    explanation: "Profit on SP: SP - CP = 0.15 x SP. 0.85 x SP = 1600. SP = 1600/0.85 = Rs. 1882.35."
  },
  {
    id: 86,
    difficulty: "Medium",
    question: "A man bought a flat for Rs. 800000 and spent Rs. 200000 on renovation. He sold it for Rs. 1200000. What is his profit percentage?",
    options: ["30%", "25%", "20%", "15%"],
    correct: 2,
    explanation: "Total CP = 800000 + 200000 = 1000000. SP = 1200000. Profit = 200000. P% = (200000/1000000) x 100 = 20%."
  },
  {
    id: 87,
    difficulty: "Medium",
    question: "If by selling an article for Rs. 390, a shopkeeper gains 30%, find the cost price.",
    options: ["Rs. 280", "Rs. 350", "Rs. 310", "Rs. 300"],
    correct: 3,
    explanation: "CP = 390 x 100/130 = Rs. 300."
  },
  {
    id: 88,
    difficulty: "Easy",
    question: "A man buys an article for Rs. 100 and sells it for Rs. 115. His profit percentage is:",
    options: ["12%", "18%", "15%", "10%"],
    correct: 2,
    explanation: "Profit = 115 - 100 = 15. P% = (15/100) x 100 = 15%."
  },
  {
    id: 89,
    difficulty: "Medium",
    question: "A dealer marks an article 60% above cost price and allows two successive discounts of 20% and 10%. His profit or loss percentage is:",
    options: ["15.2% profit", "12% loss", "15.2% loss", "12% profit"],
    correct: 0,
    explanation: "SP factor = 1.6 x 0.8 x 0.9 = 1.152. Profit% = 15.2%."
  },
  {
    id: 90,
    difficulty: "Medium",
    question: "A, B, and C invest in ratio 3:5:7. If C's share of profit is Rs. 1400, find the total profit.",
    options: ["Rs. 2800", "Rs. 3500", "Rs. 2100", "Rs. 3000"],
    correct: 3,
    explanation: "C's ratio = 7/15 of total. 7/15 x Total = 1400. Total = 1400 x 15/7 = Rs. 3000."
  },
  {
    id: 91,
    difficulty: "Medium",
    question: "The cost price of an article is Rs. 500. After allowing a discount of 10% on the marked price, a trader still earns 35% profit. The marked price is:",
    options: ["Rs. 700", "Rs. 750", "Rs. 800", "Rs. 675"],
    correct: 1,
    explanation: "SP = 500 x 1.35 = 675. MP x 0.9 = 675. MP = 675/0.9 = Rs. 750."
  },
  {
    id: 92,
    difficulty: "Easy",
    question: "An article costing Rs. 200 is sold at 30% profit. Find the selling price.",
    options: ["Rs. 240", "Rs. 270", "Rs. 260", "Rs. 230"],
    correct: 2,
    explanation: "SP = 200 x 130/100 = Rs. 260."
  },
  {
    id: 93,
    difficulty: "Medium",
    question: "A shopkeeper buys 80 articles for Rs. 40 each and sells them at Rs. 50 each. But 10 articles were damaged and could not be sold. Find his overall profit percentage.",
    options: ["12.5%", "9.375%", "15%", "10%"],
    correct: 1,
    explanation: "Total CP = 80 x 40 = 3200. SP = 70 x 50 = 3500. Profit = 300. P% = (300/3200) x 100 = 9.375%."
  },
  {
    id: 94,
    difficulty: "Medium",
    question: "A sells goods to B at 10% profit. B sells to C at 20% profit. If A's cost price is Rs. 500, what does C pay?",
    options: ["Rs. 650", "Rs. 660", "Rs. 680", "Rs. 700"],
    correct: 1,
    explanation: "B's CP = 500 x 1.1 = 550. C's price = 550 x 1.2 = Rs. 660."
  },
  {
    id: 95,
    difficulty: "Medium",
    question: "A shopkeeper earns 25% profit after giving 10% discount on the marked price. The ratio of marked price to cost price is:",
    options: ["25:18", "28:19", "25:16", "5:4"],
    correct: 0,
    explanation: "SP = MP x 0.9 = CP x 1.25. MP/CP = 1.25/0.9 = 125/90 = 25/18. Ratio = 25:18."
  },
  {
    id: 96,
    difficulty: "Medium",
    question: "A man sold goods for Rs. 2340 and his loss was 10%. What was the cost price?",
    options: ["Rs. 2500", "Rs. 2600", "Rs. 2700", "Rs. 2800"],
    correct: 1,
    explanation: "CP = 2340 x 100/90 = Rs. 2600."
  },
  {
    id: 97,
    difficulty: "Medium",
    question: "A man sells an article at 5% profit. If he had sold it for Rs. 15 more, his profit would have been 8%. Find the cost price.",
    options: ["Rs. 500", "Rs. 550", "Rs. 400", "Rs. 600"],
    correct: 0,
    explanation: "3% of CP = 15. CP = 15/0.03 = Rs. 500."
  },
  {
    id: 98,
    difficulty: "Medium",
    question: "A shopkeeper marks goods 50% above cost and gives 30% discount. What is his profit or loss percentage?",
    options: ["5% profit", "10% loss", "5% loss", "10% profit"],
    correct: 0,
    explanation: "SP factor = 1.5 x 0.7 = 1.05. Profit% = 5%."
  },
  {
    id: 99,
    difficulty: "Easy",
    question: "If the selling price is doubled, the profit triples. What is the ratio of cost price to profit?",
    options: ["1:1", "2:1", "3:1", "1:2"],
    correct: 0,
    explanation: "Let CP = C, SP = S, P = S - C. New profit = 2S - C = 3P = 3(S-C). Solving: 2S - C = 3S - 3C, so 2C = S. Thus P = S - C = C. Ratio of CP to Profit = C:C = 1:1."
  },
  {
    id: 100,
    difficulty: "Medium",
    question: "A person buys 100 items at Rs. 50 each. He wants at least 20% profit on total investment. If 20 items are unsaleable, at what minimum price per item must he sell the remaining?",
    options: ["Rs. 75", "Rs. 80", "Rs. 70", "Rs. 65"],
    correct: 0,
    explanation: "Total CP = 100 x 50 = 5000. Required SP total = 5000 x 1.2 = 6000. Items to sell = 80. SP per item = 6000/80 = Rs. 75."
  }
];

export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Hard",
    question: "A merchant marks his goods 50% above cost price and allows a 20% discount. If he still makes a profit of Rs. 60, find the cost price.",
    options: ["Rs. 250", "Rs. 400", "Rs. 300", "Rs. 350"],
    correct: 2,
    explanation: "SP factor = 1.5 x 0.8 = 1.2. Profit = 20% of CP = 60. CP = 60/0.2 = Rs. 300."
  },
  {
    id: 2,
    difficulty: "Very Hard",
    question: "A dishonest dealer buys goods using a weight of 1100g for 1 kg and sells using 900g for 1 kg, all at cost price. His gain percentage is:",
    options: ["11.11%", "10%", "20%", "22.22%"],
    correct: 3,
    explanation: "He buys 1100g worth at price of 1000g and sells 900g worth at price of 1000g. Gain% = (1100/900 - 1) x 100 = (200/900) x 100 = 22.22%."
  },
  {
    id: 3,
    difficulty: "Very Hard",
    question: "A trader has 1000 kg of rice, part sold at 8% profit and rest at 18% profit. He gains 14% on the whole. How much was sold at 18% profit?",
    options: ["400 kg", "500 kg", "600 kg", "700 kg"],
    correct: 2,
    explanation: "Using alligation: (18-14):(14-8) = 4:6 = 2:3. Ratio of 8% to 18% = 2:3. At 18% = 1000 x 3/5 = 600 kg."
  },
  {
    id: 4,
    difficulty: "Hard",
    question: "A trader sold an article at a loss of 8%. Had he sold it for Rs. 108 more, he would have earned 10% profit. Find the cost price.",
    options: ["Rs. 500", "Rs. 700", "Rs. 650", "Rs. 600"],
    correct: 3,
    explanation: "Difference = 10% - (-8%) = 18% of CP = 108. CP = 108/0.18 = Rs. 600."
  },
  {
    id: 5,
    difficulty: "Very Hard",
    question: "A shopkeeper uses a false weight of 960g for 1 kg, marks up by 20%, and gives 4% discount. His actual gain percentage is:",
    options: ["18%", "16%", "22%", "20%"],
    correct: 3,
    explanation: "Gain = (1000/960) x 1.2 x 0.96 - 1 = (25/24) x 1.152 - 1 = 1.2 - 1 = 0.2. Gain% = 20%."
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "A man buys 3 articles at Rs. 600 each. He sells the first at 15% profit, the second at 10% loss, and the third at 20% profit. His overall profit percentage is:",
    options: ["25/3%", "10%", "15%", "8.33%"],
    correct: 3,
    explanation: "Total CP = 1800. SP1 = 690, SP2 = 540, SP3 = 720. Total SP = 1950. Profit = 150. P% = (150/1800) x 100 = 8.33%."
  },
  {
    id: 7,
    difficulty: "Very Hard",
    question: "An article passes through successive profits of 20% and 25%. If the final selling price is Rs. 2400, what is the original cost price?",
    options: ["Rs. 1400", "Rs. 1500", "Rs. 1800", "Rs. 1600"],
    correct: 3,
    explanation: "CP x 1.2 x 1.25 = 2400. CP x 1.5 = 2400. CP = Rs. 1600."
  },
  {
    id: 8,
    difficulty: "Hard",
    question: "A, B, and C invest Rs. 50000, Rs. 25000, and Rs. 25000 respectively. B is a working partner and receives 20% of the profit as commission. If B's total income is Rs. 8000, what is the total profit?",
    options: ["Rs. 16000", "Rs. 15000", "Rs. 18000", "Rs. 20000"],
    correct: 3,
    explanation: "Ratio = 50:25:25 = 2:1:1. Let P = total. B's commission = 0.2P. Remaining = 0.8P. B's share from remaining = (1/4) x 0.8P = 0.2P. B total = 0.2P + 0.2P = 0.4P = 8000. P = Rs. 20000."
  },
  {
    id: 9,
    difficulty: "Hard",
    question: "A trader bought articles at 2 for Rs. 10 and the same number at 3 for Rs. 10. He mixes them and sells at 5 for Rs. 20. Find the gain or loss percentage.",
    options: ["4% gain", "4% loss", "No gain no loss", "2% loss"],
    correct: 1,
    explanation: "Let he buy 6 of each. Cost of first 6 = 6 x 5 = 30. Cost of second 6 = 6 x 10/3 = 20. Total CP = 50. Total 12 articles at 5 for 20: SP = 12 x 4 = 48. Loss = 2. Loss% = (2/50) x 100 = 4%."
  },
  {
    id: 10,
    difficulty: "Very Hard",
    question: "Two articles are sold at Rs. 4000 each. One is sold at 25% profit and the other at 25% loss. What is the total cost price of both?",
    options: ["Rs. 8000", "Rs. 8533.33", "Rs. 7500", "Rs. 8266.67"],
    correct: 1,
    explanation: "CP1 = 4000/1.25 = 3200. CP2 = 4000/0.75 = 5333.33. Total CP = Rs. 8533.33."
  },
  {
    id: 11,
    difficulty: "Hard",
    question: "A manufacturer sells to a wholesaler at 20% profit, wholesaler to retailer at 12% profit, retailer to customer at 25% profit. If the customer pays Rs. 3360, what is the manufacturing cost?",
    options: ["Rs. 2000", "Rs. 2200", "Rs. 1800", "Rs. 2500"],
    correct: 0,
    explanation: "CP = 3360 / (1.2 x 1.12 x 1.25) = 3360 / 1.68 = Rs. 2000."
  },
  {
    id: 12,
    difficulty: "Very Hard",
    question: "A merchant marked an article 50% above cost. He sold it after giving two successive discounts of 20% and d%. If his net profit was 8%, find d.",
    options: ["8%", "12%", "10%", "15%"],
    correct: 2,
    explanation: "1.08 = 1.5 x 0.8 x (1 - d/100). 1.08 = 1.2 x (1 - d/100). (1 - d/100) = 0.9. d = 10%."
  },
  {
    id: 13,
    difficulty: "Hard",
    question: "A sells an item at 10% profit. If he had bought it for 10% less and sold it for Rs. 128 more, he would have earned 40% profit. Find the original CP.",
    options: ["Rs. 600", "Rs. 800", "Rs. 720", "Rs. 900"],
    correct: 1,
    explanation: "Let CP = x. SP = 1.1x. New CP = 0.9x. New SP = 1.1x + 128. For 40%: 1.1x + 128 = 0.9x x 1.4 = 1.26x. 128 = 0.16x. x = Rs. 800."
  },
  {
    id: 14,
    difficulty: "Hard",
    question: "P and Q enter a partnership. P invests Rs. 25000 for 8 months and Q invests Rs. 20000 for 10 months. They share 60% equally and the rest in capital-time ratio. If total profit is Rs. 10000, find P's share.",
    options: ["Rs. 5200", "Rs. 4800", "Rs. 5000", "Rs. 5500"],
    correct: 2,
    explanation: "Equal share: 60% of 10000 = 6000, each gets 3000. Capital-time: P = 25000x8 = 200000, Q = 20000x10 = 200000. Ratio = 1:1. Remaining = 4000, each gets 2000. P total = 3000 + 2000 = Rs. 5000."
  },
  {
    id: 15,
    difficulty: "Very Hard",
    question: "A dealer buys 200 kg of wheat at Rs. 10/kg. He sells 50 kg at 20% profit, 100 kg at 10% profit, and 50 kg at 10% loss. What is his overall profit percentage?",
    options: ["9%", "8%", "8.5%", "7.5%"],
    correct: 3,
    explanation: "Total CP = 2000. SP1 = 50x12 = 600. SP2 = 100x11 = 1100. SP3 = 50x9 = 450. Total SP = 2150. Profit = 150. P% = (150/2000) x 100 = 7.5%."
  },
  {
    id: 16,
    difficulty: "Hard",
    question: "A shopkeeper marked the price of an item at Rs. 1800 and gave a discount of 12%. If he still made 10% profit, what was the cost price?",
    options: ["Rs. 1540", "Rs. 1480", "Rs. 1440", "Rs. 1500"],
    correct: 2,
    explanation: "SP = 1800 x 0.88 = 1584. CP = 1584/1.1 = Rs. 1440."
  },
  {
    id: 17,
    difficulty: "Very Hard",
    question: "A and B enter partnership. A invests Rs. 15000 for 8 months then withdraws half for 4 months. B invests Rs. 12000 for 6 months then doubles for 6 months. Find the profit sharing ratio.",
    options: ["150:216", "5:6", "3:4", "25:36"],
    correct: 3,
    explanation: "A = 15000x8 + 7500x4 = 120000 + 30000 = 150000. B = 12000x6 + 24000x6 = 72000 + 144000 = 216000. Ratio = 150:216 = 25:36."
  },
  {
    id: 18,
    difficulty: "Hard",
    question: "A sold an article to B at 25% profit. B sold it to C at 20% profit. C sold it to D for Rs. 2250 at 25% loss. What was A's cost price?",
    options: ["Rs. 1500", "Rs. 1800", "Rs. 2500", "Rs. 2000"],
    correct: 3,
    explanation: "C's CP = 2250/0.75 = 3000. B's CP = 3000/1.2 = 2500. A's CP = 2500/1.25 = Rs. 2000."
  },
  {
    id: 19,
    difficulty: "Very Hard",
    question: "A shopkeeper sells goods at 10% above cost and uses 900 grams for every kilogram. His actual gain percentage is:",
    options: ["21.1%", "22.22%", "20%", "18.5%"],
    correct: 1,
    explanation: "Gain = (1000/900) x 1.1 - 1 = (10/9) x 1.1 - 1 = 11/9 - 1 = 2/9 = 0.2222. Gain% = 22.22%."
  },
  {
    id: 20,
    difficulty: "Hard",
    question: "Fixed cost of producing an item is Rs. 30000. Variable cost per item is Rs. 40 and SP per item is Rs. 100. To earn Rs. 30000 profit, how many items must be sold?",
    options: ["500", "750", "800", "1000"],
    correct: 3,
    explanation: "Contribution per unit = 100 - 40 = 60. Units = (30000+30000)/60 = 60000/60 = 1000."
  },
  {
    id: 21,
    difficulty: "Hard",
    question: "A person sells a table at 8% loss. If he had sold it for Rs. 900 more, he would have made 10% profit. What is the cost price?",
    options: ["Rs. 6000", "Rs. 4000", "Rs. 4500", "Rs. 5000"],
    correct: 3,
    explanation: "18% of CP = 900. CP = 900/0.18 = Rs. 5000."
  },
  {
    id: 22,
    difficulty: "Very Hard",
    question: "Two dealers A and B sell the same article. A makes 20% profit and B makes 25% profit. If A's SP is Rs. 300 less than B's and both had the same CP, find the CP.",
    options: ["Rs. 4000", "Rs. 5000", "Rs. 6000", "Rs. 3000"],
    correct: 2,
    explanation: "SP_A = 1.2 x CP, SP_B = 1.25 x CP. Difference = 0.05 x CP = 300. CP = Rs. 6000."
  },
  {
    id: 23,
    difficulty: "Hard",
    question: "A shopkeeper buys goods worth Rs. 4000. He sells half at 10% profit and the rest at 15% loss. His overall result is:",
    options: ["Rs. 100 loss", "2.5% loss", "No profit no loss", "Rs. 100 profit"],
    correct: 1,
    explanation: "SP1 = 2000 x 1.1 = 2200. SP2 = 2000 x 0.85 = 1700. Total SP = 3900. Loss = 100. L% = (100/4000) x 100 = 2.5%."
  },
  {
    id: 24,
    difficulty: "Very Hard",
    question: "A retailer buys shoes for Rs. 800. He marks at a certain price and gives 25% discount, still making 20% profit. What is the marked price?",
    options: ["Rs. 1280", "Rs. 1200", "Rs. 1350", "Rs. 1400"],
    correct: 0,
    explanation: "SP = 800 x 1.2 = 960. MP x 0.75 = 960. MP = 960/0.75 = Rs. 1280."
  },
  {
    id: 25,
    difficulty: "Hard",
    question: "12 kg of tea at Rs. 80/kg is mixed with 18 kg at Rs. 50/kg. At what rate per kg should the mixture be sold to earn 20% profit?",
    options: ["Rs. 72", "Rs. 76.80", "Rs. 68", "Rs. 74.40"],
    correct: 3,
    explanation: "Total CP = 12x80 + 18x50 = 960 + 900 = 1860. Total = 30 kg. CP/kg = 62. For 20% profit: SP/kg = 62 x 1.2 = Rs. 74.40."
  },
  {
    id: 26,
    difficulty: "Very Hard",
    question: "A trader buys 80 items at Rs. 120 each. He sells 48 at 30% profit and the rest at X% loss. If overall profit is 14%, find X.",
    options: ["8%", "10%", "12%", "15%"],
    correct: 1,
    explanation: "Total CP = 9600. Required SP = 9600 x 1.14 = 10944. SP of 48 at 30% profit = 48 x 156 = 7488. SP of 32 = 10944 - 7488 = 3456. CP of 32 = 3840. Loss = 384. X = (384/3840) x 100 = 10%."
  },
  {
    id: 27,
    difficulty: "Hard",
    question: "A shop offers 'Buy 3 Get 1 Free' on items marked 40% above cost price. The shopkeeper's actual profit percentage is:",
    options: ["10%", "3%", "5%", "8%"],
    correct: 2,
    explanation: "Customer pays for 3 at MP: 3 x 1.4CP = 4.2CP. Cost of 4 items = 4CP. Profit = 0.2CP. P% = (0.2/4) x 100 = 5%."
  },
  {
    id: 28,
    difficulty: "Very Hard",
    question: "A man sells 320 mangoes at the cost price of 400 mangoes. What is his profit percentage?",
    options: ["20%", "30%", "15%", "25%"],
    correct: 3,
    explanation: "SP of 320 = CP of 400. Let CP per mango = 1. Revenue = 400. Cost = 320. Profit = 80. P% = (80/320) x 100 = 25%."
  },
  {
    id: 29,
    difficulty: "Hard",
    question: "A trader marks goods at 80% above cost and gives successive discounts of 25% and 20%. His profit or loss percentage is:",
    options: ["6% profit", "8% profit", "8% loss", "10% profit"],
    correct: 1,
    explanation: "SP factor = 1.8 x 0.75 x 0.8 = 1.08. Profit% = 8%."
  },
  {
    id: 30,
    difficulty: "Very Hard",
    question: "The CP of 50 articles equals the SP of 40 articles. If a 10% discount is then offered on the SP, find the profit percentage after discount.",
    options: ["11.25%", "10%", "15%", "12.5%"],
    correct: 3,
    explanation: "Without discount: P% = (50-40)/40 x 100 = 25%. SP = 1.25CP. After 10% discount: New SP = 1.25CP x 0.9 = 1.125CP. Profit% = 12.5%."
  },
  {
    id: 31,
    difficulty: "Hard",
    question: "Three partners invest Rs. 50000, Rs. 25000, and Rs. 25000. B is working partner and gets 20% commission. Remaining is shared by investment ratio. If B's total income is Rs. 8000, what is total profit?",
    options: ["Rs. 16000", "Rs. 18000", "Rs. 20000", "Rs. 24000"],
    correct: 2,
    explanation: "Ratio = 2:1:1. B's commission = 0.2P. Remaining = 0.8P. B's share = (1/4) x 0.8P = 0.2P. B total = 0.2P + 0.2P = 0.4P = 8000. P = Rs. 20000."
  },
  {
    id: 32,
    difficulty: "Very Hard",
    question: "A person earns 15% on investment A and loses 10% on investment B. Total investment is Rs. 25000 and net profit is Rs. 500. How much was invested in A?",
    options: ["Rs. 10000", "Rs. 12000", "Rs. 15000", "Rs. 8000"],
    correct: 1,
    explanation: "Let A = x. 0.15x - 0.1(25000-x) = 500. 0.15x - 2500 + 0.1x = 500. 0.25x = 3000. x = Rs. 12000."
  },
  {
    id: 33,
    difficulty: "Hard",
    question: "100 kg of sugar: part at Rs. 30/kg, rest at Rs. 42/kg. He mixes and sells at Rs. 37.20/kg. How much was at Rs. 42/kg?",
    options: ["60 kg", "70 kg", "50 kg", "80 kg"],
    correct: 0,
    explanation: "Let x kg at 42, (100-x) at 30. 42x + 30(100-x) = 3720. 12x + 3000 = 3720. 12x = 720. x = 60 kg."
  },
  {
    id: 34,
    difficulty: "Hard",
    question: "A sells goods to B at 30% profit and B sells to C at 20% profit. If C pays Rs. 3120, how much did A pay?",
    options: ["Rs. 1800", "Rs. 2200", "Rs. 2000", "Rs. 2400"],
    correct: 2,
    explanation: "B's CP = 3120/1.2 = 2600. A's CP = 2600/1.3 = Rs. 2000."
  },
  {
    id: 35,
    difficulty: "Very Hard",
    question: "A TV is marked at Rs. 20000. A customer gets successive discounts of 15%, 10%, and 5%. What is the effective single discount?",
    options: ["30%", "27.33%", "28.5%", "27.325%"],
    correct: 3,
    explanation: "Effective factor = 0.85 x 0.9 x 0.95 = 0.72675. Effective discount = 1 - 0.72675 = 0.27325 = 27.325%."
  },
  {
    id: 36,
    difficulty: "Very Hard",
    question: "A sells 40% of his goods at 15% profit and the remaining at 20% loss. His net loss percentage is:",
    options: ["8%", "6%", "5%", "10%"],
    correct: 1,
    explanation: "Let total CP = 100. Profit on 40% = 40 x 0.15 = 6. Loss on 60% = 60 x 0.20 = 12. Net = 6-12 = -6. Loss = 6%."
  },
  {
    id: 37,
    difficulty: "Very Hard",
    question: "On selling an article at two-thirds of the marked price, a trader suffers a loss of 10%. The article was marked above cost price by:",
    options: ["30%", "40%", "35%", "25%"],
    correct: 2,
    explanation: "SP = (2/3) x MP = 0.9 x CP. MP = 0.9CP x 3/2 = 1.35CP. Markup = 35%."
  },
  {
    id: 38,
    difficulty: "Hard",
    question: "In a barter deal, 20 chairs worth Rs. 500 each are exchanged for tables worth Rs. 800 each plus Rs. 2000 in cash. How many tables are received?",
    options: ["8", "10", "12", "9"],
    correct: 1,
    explanation: "Value of chairs = 20 x 500 = 10000. Value of tables = 10000 - 2000 = 8000. Tables = 8000/800 = 10."
  },
  {
    id: 39,
    difficulty: "Very Hard",
    question: "A shopkeeper gives 25% discount on marked price and still earns 25% profit. If cost is Rs. 4800, what is the marked price?",
    options: ["Rs. 6400", "Rs. 7200", "Rs. 7500", "Rs. 8000"],
    correct: 3,
    explanation: "SP = 4800 x 1.25 = 6000. MP x 0.75 = 6000. MP = 6000/0.75 = Rs. 8000."
  },
  {
    id: 40,
    difficulty: "Hard",
    question: "A invested Rs. 30000: part at 8% profit and rest at 12% loss. If net loss is 2%, how much was at 12% loss?",
    options: ["Rs. 12000", "Rs. 18000", "Rs. 15000", "Rs. 20000"],
    correct: 2,
    explanation: "Let x at 8%, (30000-x) at 12% loss. 0.08x - 0.12(30000-x) = -600. 0.08x - 3600 + 0.12x = -600. 0.2x = 3000. x = 15000 at 8%. At 12% loss = Rs. 15000."
  },
  {
    id: 41,
    difficulty: "Very Hard",
    question: "A shopkeeper offers successive discounts of 30%, 20%, and 10% on the marked price. If the customer pays Rs. 504, find the marked price.",
    options: ["Rs. 1200", "Rs. 1000", "Rs. 1100", "Rs. 1250"],
    correct: 1,
    explanation: "SP = MP x 0.7 x 0.8 x 0.9 = MP x 0.504. 504 = 0.504 x MP. MP = Rs. 1000."
  },
  {
    id: 42,
    difficulty: "Hard",
    question: "Two items are sold at Rs. 4950 each, gaining 10% on one and losing 10% on the other. The overall loss percentage is:",
    options: ["2%", "0.5%", "1%", "1.5%"],
    correct: 2,
    explanation: "When two items are sold at same SP with x% profit and x% loss: Loss% = x^2/100 = 100/100 = 1%."
  },
  {
    id: 43,
    difficulty: "Very Hard",
    question: "A starts a business with Rs. 50000. After 3 months, B joins with Rs. 70000. If the annual profit is Rs. 61500, find A's share.",
    options: ["Rs. 40500", "Rs. 36000", "Rs. 27000", "Rs. 30000"],
    correct: 3,
    explanation: "A = 50000 x 12 = 600000. B = 70000 x 9 = 630000. Ratio = 600:630 = 20:21. A's share = (20/41) x 61500 = Rs. 30000."
  },
  {
    id: 44,
    difficulty: "Hard",
    question: "An article marked at Rs. 2500 is sold with successive discounts of 20% and 15%. If the seller makes 2% profit, find the cost price (approximately).",
    options: ["Rs. 1700", "Rs. 1650", "Rs. 1667", "Rs. 1600"],
    correct: 2,
    explanation: "SP = 2500 x 0.8 x 0.85 = 1700. CP = 1700/1.02 = Rs. 1666.67, approximately Rs. 1667."
  },
  {
    id: 45,
    difficulty: "Very Hard",
    question: "A dealer buys goods listed at Rs. 10000 with successive discounts of 20% and 10%. He marks them at Rs. 10000 and sells at 10% discount. His profit percentage is:",
    options: ["22%", "20%", "25%", "18%"],
    correct: 2,
    explanation: "CP = 10000 x 0.8 x 0.9 = 7200. SP = 10000 x 0.9 = 9000. Profit = 1800. P% = (1800/7200) x 100 = 25%."
  },
  {
    id: 46,
    difficulty: "Hard",
    question: "Three partners invest in ratio 5:4:3. If A's share is Rs. 3500 more than C's, find the total profit.",
    options: ["Rs. 21000", "Rs. 24000", "Rs. 18000", "Rs. 15000"],
    correct: 0,
    explanation: "A - C = (5-3)/12 x P = 2/12 x P = P/6. P/6 = 3500. P = Rs. 21000."
  },
  {
    id: 47,
    difficulty: "Very Hard",
    question: "A man buys a radio for Rs. 1600 and sells it at 25% profit. With that money, he buys another and sells at 20% loss. His overall gain or loss is:",
    options: ["No gain no loss", "Rs. 100 loss", "Rs. 200 gain", "Rs. 100 gain"],
    correct: 0,
    explanation: "SP1 = 1600 x 1.25 = 2000. Buys second at 2000, sells at 0.8 x 2000 = 1600. Total invested = 1600. Total returned = 1600. No gain, no loss."
  },
  {
    id: 48,
    difficulty: "Hard",
    question: "A shopkeeper makes 5% profit even after giving a 30% discount. What is his markup percentage?",
    options: ["40%", "38%", "45%", "50%"],
    correct: 3,
    explanation: "1.05 = (1+M/100) x 0.7. (1+M/100) = 1.05/0.7 = 1.5. Markup = 50%."
  },
  {
    id: 49,
    difficulty: "Very Hard",
    question: "A dealer sells goods at 6% loss on cost price but uses a weight of 840g instead of 1 kg. His actual profit or loss percentage is approximately:",
    options: ["11.9% profit", "10% profit", "6% loss", "5% loss"],
    correct: 0,
    explanation: "Effect = (1000/840) x 0.94 - 1 = (25/21) x 0.94 - 1 = 23.5/21 - 1 = 2.5/21 = 0.119. Profit% = 11.9%."
  },
  {
    id: 50,
    difficulty: "Hard",
    question: "An article bought at Rs. 5000 is sold at 20% loss. What should have been the selling price to earn 25% profit?",
    options: ["Rs. 6000", "Rs. 6500", "Rs. 6250", "Rs. 5500"],
    correct: 2,
    explanation: "CP = 5000. For 25% profit: SP = 5000 x 1.25 = Rs. 6250."
  },
  {
    id: 51,
    difficulty: "Very Hard",
    question: "A man buys 500 oranges at Rs. 3 each. 50 are rotten. He sells the rest at Rs. 4 each. What is his profit percentage?",
    options: ["20%", "15%", "10%", "25%"],
    correct: 0,
    explanation: "Total CP = 500 x 3 = 1500. SP = 450 x 4 = 1800. Profit = 300. P% = (300/1500) x 100 = 20%."
  },
  {
    id: 52,
    difficulty: "Hard",
    question: "A sold a car to B at 10% profit. B sold to C at 15% profit. C paid Rs. 2650 more than A's cost price. What was A's cost price?",
    options: ["Rs. 8000", "Rs. 10000", "Rs. 12000", "Rs. 9000"],
    correct: 1,
    explanation: "C's price = CP x 1.1 x 1.15 = 1.265 x CP. Difference = 0.265 x CP = 2650. CP = 2650/0.265 = Rs. 10000."
  },
  {
    id: 53,
    difficulty: "Very Hard",
    question: "A dealer sold 3/4 of his goods at 20% profit and the remaining at 10% loss. His overall gain percentage is:",
    options: ["12.5%", "10%", "15%", "11.25%"],
    correct: 0,
    explanation: "Let total CP = 100. Profit on 75% = 75 x 0.2 = 15. Loss on 25% = 25 x 0.1 = 2.5. Net = 15 - 2.5 = 12.5. Gain% = 12.5%."
  },
  {
    id: 54,
    difficulty: "Hard",
    question: "A dealer marks goods at Rs. 1200 and offers a 10% discount. He bought at 20% discount on a listed price of Rs. 1000. His profit percentage is:",
    options: ["30%", "32%", "35%", "40%"],
    correct: 2,
    explanation: "CP = 1000 x 0.8 = 800. SP = 1200 x 0.9 = 1080. Profit = 280. P% = (280/800) x 100 = 35%."
  },
  {
    id: 55,
    difficulty: "Very Hard",
    question: "An article was sold at 30% profit. If cost was 20% less and selling price 10% more, the profit percentage would have been:",
    options: ["78.75%", "75%", "82.5%", "80%"],
    correct: 0,
    explanation: "Let CP = 100, SP = 130. New CP = 80, New SP = 130 x 1.1 = 143. Profit = 63. P% = (63/80) x 100 = 78.75%."
  },
  {
    id: 56,
    difficulty: "Hard",
    question: "A buys an article for Rs. 800. At what price should he mark it so that after 20% discount, he earns 25% profit?",
    options: ["Rs. 1250", "Rs. 1200", "Rs. 1150", "Rs. 1300"],
    correct: 0,
    explanation: "SP = 800 x 1.25 = 1000. MP x 0.8 = 1000. MP = 1000/0.8 = Rs. 1250."
  },
  {
    id: 57,
    difficulty: "Very Hard",
    question: "A trader mixes rice at Rs. 20/kg with rice at Rs. 12/kg in ratio 3:2. He sells the mixture at Rs. 21/kg. His profit percentage is:",
    options: ["18%", "12%", "15%", "25%"],
    correct: 3,
    explanation: "Cost per kg = (3x20 + 2x12)/5 = (60+24)/5 = 84/5 = Rs. 16.80. SP = 21. Profit = 4.20. P% = (4.2/16.8) x 100 = 25%."
  },
  {
    id: 58,
    difficulty: "Hard",
    question: "By selling 33 meters of cloth, a shopkeeper gains the cost price of 11 meters. Find the gain percentage.",
    options: ["30%", "25%", "33.33%", "50%"],
    correct: 2,
    explanation: "Profit on 33m = CP of 11m. SP of 33m = CP of 33m + CP of 11m = CP of 44m. SP per m = CP x 44/33 = 4/3 x CP. P% = 1/3 x 100 = 33.33%."
  },
  {
    id: 59,
    difficulty: "Very Hard",
    question: "A dishonest trader marks up by 40%, uses false weight of 800g for 1 kg, and gives 5% discount. His actual profit percentage is:",
    options: ["60%", "66.25%", "62.5%", "56%"],
    correct: 1,
    explanation: "Gain = (1000/800) x 1.4 x 0.95 - 1 = 1.25 x 1.33 - 1 = 1.6625 - 1 = 0.6625. Gain% = 66.25%."
  },
  {
    id: 60,
    difficulty: "Hard",
    question: "The selling price of 18 articles equals the cost price of 15 articles. What is the loss percentage?",
    options: ["16.67%", "15%", "20%", "12%"],
    correct: 0,
    explanation: "SP of 18 = CP of 15. Let CP = 1. SP per article = 15/18 = 5/6. Loss = 1/6. Loss% = (1/6) x 100 = 16.67%."
  },
  {
    id: 61,
    difficulty: "Very Hard",
    question: "A man buys an item for Rs. 5000. He marks it at 30% above cost and gives a 10% discount. What is his profit?",
    options: ["Rs. 750", "Rs. 850", "Rs. 650", "Rs. 550"],
    correct: 1,
    explanation: "MP = 5000 x 1.3 = 6500. SP = 6500 x 0.9 = 5850. Profit = 5850 - 5000 = Rs. 850."
  },
  {
    id: 62,
    difficulty: "Hard",
    question: "A shopkeeper purchased goods at 30% discount on the listed price of Rs. 10000. He sold at 10% discount on the same listed price. His profit percentage is:",
    options: ["25.57%", "22.5%", "28.57%", "30%"],
    correct: 2,
    explanation: "CP = 10000 x 0.7 = 7000. SP = 10000 x 0.9 = 9000. Profit = 2000. P% = (2000/7000) x 100 = 28.57%."
  },
  {
    id: 63,
    difficulty: "Very Hard",
    question: "A trader sold an article at a certain price. Had he sold it at 2/3 of that price, he would have lost 20%. What is his actual profit percentage?",
    options: ["15%", "25%", "20%", "30%"],
    correct: 2,
    explanation: "Let actual SP = S. At 2S/3: 2S/3 = 0.8 x CP. CP = 2S/2.4 = 5S/6. P% = (S - 5S/6)/(5S/6) x 100 = (1/5) x 100 = 20%."
  },
  {
    id: 64,
    difficulty: "Hard",
    question: "An item sold at 20% profit fetches Rs. 2400. What would be the selling price at 5% profit?",
    options: ["Rs. 2000", "Rs. 2200", "Rs. 2100", "Rs. 1950"],
    correct: 2,
    explanation: "CP = 2400/1.2 = 2000. At 5% profit: SP = 2000 x 1.05 = Rs. 2100."
  },
  {
    id: 65,
    difficulty: "Very Hard",
    question: "A man sold an article for Rs. 4050 at 10% loss. What selling price would give him 20% profit?",
    options: ["Rs. 5000", "Rs. 5200", "Rs. 5400", "Rs. 4800"],
    correct: 2,
    explanation: "CP = 4050/0.9 = Rs. 4500. For 20% profit: SP = 4500 x 1.2 = Rs. 5400."
  },
  {
    id: 66,
    difficulty: "Hard",
    question: "In a 'Buy 6 Get 3 Free' offer, the shopkeeper marks prices at 50% above cost. What is his profit percentage?",
    options: ["5%", "0%", "8%", "10%"],
    correct: 1,
    explanation: "Customer pays for 6 at 1.5CP = 9CP revenue. Cost of 9 items = 9CP. Profit = 0. No profit."
  },
  {
    id: 67,
    difficulty: "Very Hard",
    question: "A person invests Rs. 15000 at 10% profit in business A and Rs. 25000 at 8% loss in business B. What is his net result on total investment?",
    options: ["1.25% loss", "2% loss", "1.5% loss", "0.75% loss"],
    correct: 0,
    explanation: "Profit from A = 15000 x 0.1 = 1500. Loss from B = 25000 x 0.08 = 2000. Net loss = 500. L% = (500/40000) x 100 = 1.25%."
  },
  {
    id: 68,
    difficulty: "Hard",
    question: "A trader marks up by 60% and offers 25% discount. Customer bargains and gets extra 10% off. What is the final profit?",
    options: ["6% profit", "8% profit", "10% loss", "8% loss"],
    correct: 1,
    explanation: "Factor = 1.6 x 0.75 x 0.9 = 1.08. Profit = 8%."
  },
  {
    id: 69,
    difficulty: "Very Hard",
    question: "Cost price of an article is Rs. 5000. After 12% GST, a retailer sells at 10% profit. What is the amount (inclusive of GST) the customer pays?",
    options: ["Rs. 6160", "Rs. 5600", "Rs. 6500", "Rs. 5900"],
    correct: 0,
    explanation: "SP before GST = 5000 x 1.1 = 5500. SP with 12% GST = 5500 x 1.12 = Rs. 6160."
  },
  {
    id: 70,
    difficulty: "Hard",
    question: "A sells goods worth Rs. 60 to B at 20% profit. B sells to C at 25% profit. C sells to customer at Rs. 135. What is C's profit percentage?",
    options: ["50%", "25%", "40%", "35%"],
    correct: 0,
    explanation: "B's CP = 60 x 1.2 = 72. C's CP = 72 x 1.25 = 90. C sells at 135. Profit = 45. P% = (45/90) x 100 = 50%."
  },
  {
    id: 71,
    difficulty: "Very Hard",
    question: "A trader uses a scale that weighs 1050g while buying (for price of 1000g) and 950g while selling (for price of 1000g). Selling at cost price, his gain% is approximately:",
    options: ["8.5%", "10.53%", "5%", "12%"],
    correct: 1,
    explanation: "He gets 1050g for the price of 1000g and sells 950g for the price of 1000g. Gain% = (1050/950 - 1) x 100 = (100/950) x 100 = 10.53%."
  },
  {
    id: 72,
    difficulty: "Hard",
    question: "The successive discounts of 20% and 10% on a marked price of Rs. 600 give a selling price of Rs. 432. What is the effective discount?",
    options: ["28%", "30%", "27%", "32%"],
    correct: 0,
    explanation: "SP = 600 x 0.8 x 0.9 = 432. Effective discount = (600-432)/600 x 100 = 168/600 x 100 = 28%."
  },
  {
    id: 73,
    difficulty: "Very Hard",
    question: "A trader gives 10% discount on the marked price. To get 17% profit, by how much percent above cost should he mark?",
    options: ["27%", "25%", "30%", "35%"],
    correct: 2,
    explanation: "1.17 = (1 + M/100) x 0.9. (1+M/100) = 1.17/0.9 = 1.3. M = 30%."
  },
  {
    id: 74,
    difficulty: "Hard",
    question: "A shopkeeper sells goods at 5% loss on cost but uses 900 grams for a kg. His actual profit or loss is approximately:",
    options: ["5.56% profit", "5% loss", "4% profit", "No profit no loss"],
    correct: 0,
    explanation: "Total effect = (1000/900) x 0.95 - 1 = (10/9) x 0.95 - 1 = 9.5/9 - 1 = 0.5/9 = 0.0556 = 5.56% profit."
  },
  {
    id: 75,
    difficulty: "Very Hard",
    question: "A bought an article for Rs. 4000. He sold it at 5% loss to B. B sold it to C at 10% profit. C sold it to D at 20% profit. How much did D pay?",
    options: ["Rs. 4950", "Rs. 4800", "Rs. 5016", "Rs. 5200"],
    correct: 2,
    explanation: "B's CP = 4000 x 0.95 = 3800. C's CP = 3800 x 1.1 = 4180. D's price = 4180 x 1.2 = Rs. 5016."
  },
  {
    id: 76,
    difficulty: "Hard",
    question: "A shopkeeper claims to sell at cost price but makes 25% profit by using false weights. What weight does he use for 1 kg?",
    options: ["850g", "900g", "750g", "800g"],
    correct: 3,
    explanation: "Gain% = (1000-w)/w x 100 = 25. (1000-w)/w = 0.25. 1000 = 1.25w. w = 800g."
  },
  {
    id: 77,
    difficulty: "Very Hard",
    question: "A store buys items at Rs. 240 each. Fixed monthly cost is Rs. 18000. Each item is sold at Rs. 360. How many must be sold per month to earn Rs. 12000 profit?",
    options: ["200", "250", "300", "150"],
    correct: 1,
    explanation: "Contribution per item = 360 - 240 = 120. Required = (18000 + 12000)/120 = 30000/120 = 250."
  },
  {
    id: 78,
    difficulty: "Hard",
    question: "A man sells 2 horses. On first he gains 15% (CP Rs. 4000) and on second he loses 15% (CP Rs. 6000). Net result is:",
    options: ["Rs. 300 loss", "Rs. 200 loss", "Rs. 300 profit", "No profit no loss"],
    correct: 0,
    explanation: "SP1 = 4000 x 1.15 = 4600. SP2 = 6000 x 0.85 = 5100. Total CP = 10000, Total SP = 9700. Loss = Rs. 300."
  },
  {
    id: 79,
    difficulty: "Very Hard",
    question: "A dealer sells goods marked at Rs. 2400 for Rs. 2040 after discount. His cost price is Rs. 1700. What is his profit percentage?",
    options: ["18%", "22%", "15%", "20%"],
    correct: 3,
    explanation: "SP = 2040. CP = 1700. Profit = 340. P% = (340/1700) x 100 = 20%."
  },
  {
    id: 80,
    difficulty: "Hard",
    question: "A person buys 100 items at Rs. 50 each. He wants 30% profit on total. If 20 are unsellable, at what price per item must he sell the rest?",
    options: ["Rs. 75", "Rs. 78.50", "Rs. 81.25", "Rs. 80"],
    correct: 2,
    explanation: "Total CP = 5000. Required SP = 5000 x 1.3 = 6500. Items to sell = 80. SP per item = 6500/80 = Rs. 81.25."
  },
  {
    id: 81,
    difficulty: "Very Hard",
    question: "A sold 2/5 of stock at 25% profit, 1/4 at 15% loss, rest at 10% profit. Overall profit percentage is:",
    options: ["8.25%", "9.75%", "7.5%", "10%"],
    correct: 1,
    explanation: "Let total CP = 100. 2/5 at 25%: 40 x 0.25 = 10. 1/4 at 15% loss: 25 x 0.15 = -3.75. Rest = 35/100 at 10%: 35 x 0.1 = 3.5. Net = 10 - 3.75 + 3.5 = 9.75%."
  },
  {
    id: 82,
    difficulty: "Hard",
    question: "A profit of 35% is made when an article is sold at Rs. 810. What is the profit if sold at Rs. 720?",
    options: ["Rs. 120", "Rs. 100", "Rs. 150", "Rs. 130"],
    correct: 0,
    explanation: "CP = 810/1.35 = Rs. 600. At SP = 720: Profit = 720 - 600 = Rs. 120."
  },
  {
    id: 83,
    difficulty: "Very Hard",
    question: "A invests Rs. 10000 in two schemes. Scheme A gives 15% and B gives 8%. If overall return is 10%, how much was in A?",
    options: ["Rs. 2857", "Rs. 3000", "Rs. 4000", "Rs. 5000"],
    correct: 0,
    explanation: "Let A = x. 0.15x + 0.08(10000-x) = 1000. 0.15x + 800 - 0.08x = 1000. 0.07x = 200. x = Rs. 2857 (approximately)."
  },
  {
    id: 84,
    difficulty: "Hard",
    question: "A buys 200 kg of rice at Rs. 40/kg. He sells 100 kg at 20% profit, 50 kg at 10% loss, and 50 kg remaining. At what price/kg must he sell the last 50 kg for 10% overall profit?",
    options: ["Rs. 48", "Rs. 52", "Rs. 56", "Rs. 44"],
    correct: 3,
    explanation: "Total CP = 8000. Required = 8800. SP of 100kg at 20% = 100x48 = 4800. SP of 50kg at 10% loss = 50x36 = 1800. Remaining need = 8800 - 4800 - 1800 = 2200. Price = 2200/50 = Rs. 44."
  },
  {
    id: 85,
    difficulty: "Very Hard",
    question: "An article was sold at 25% profit. If the cost price and selling price were both Rs. 100 less, the profit percentage would have been 30%. Find the original cost price.",
    options: ["Rs. 400", "Rs. 500", "Rs. 600", "Rs. 700"],
    correct: 2,
    explanation: "SP = 1.25CP. New CP = CP-100, New SP = 1.25CP-100. For 30% profit: (1.25CP-100)/(CP-100) = 1.3. So 1.25CP-100 = 1.3CP-130. 30 = 0.05CP. CP = Rs. 600. Verify: CP=600, SP=750. New CP=500, New SP=650. P%=(150/500)x100=30%. Correct."
  },
  {
    id: 86,
    difficulty: "Hard",
    question: "A book costs Rs. 200. The seller marks it at Rs. 300 and sells after two successive discounts of 10% and d% to earn exactly 8% profit. Find d.",
    options: ["15%", "12%", "20%", "18%"],
    correct: 2,
    explanation: "Required SP = 200 x 1.08 = 216. After 10% on MP: 300 x 0.9 = 270. After d%: 270 x (1-d/100) = 216. (1-d/100) = 0.8. d = 20%."
  },
  {
    id: 87,
    difficulty: "Very Hard",
    question: "A sold an article to B at 10% loss. B sold to C at 20% profit. If C pays Rs. 5400, what is A's cost price?",
    options: ["Rs. 5000", "Rs. 4800", "Rs. 5500", "Rs. 4500"],
    correct: 0,
    explanation: "B's CP = 5400/1.2 = 4500. A's CP = 4500/0.9 = Rs. 5000."
  },
  {
    id: 88,
    difficulty: "Hard",
    question: "A shopkeeper sold an article for Rs. 2575 inclusive of 3% GST. What is the base selling price (without GST)?",
    options: ["Rs. 2400", "Rs. 2450", "Rs. 2525", "Rs. 2500"],
    correct: 3,
    explanation: "Base SP = 2575/1.03 = Rs. 2500."
  },
  {
    id: 89,
    difficulty: "Very Hard",
    question: "A buys at Rs. 1200 and sells at 15% profit. B buys at Rs. 1800 and sells at 10% loss. Overall result of both transactions is:",
    options: ["2% loss", "No profit no loss", "3% loss", "1% profit"],
    correct: 1,
    explanation: "SP1 = 1200 x 1.15 = 1380. SP2 = 1800 x 0.9 = 1620. Total CP = 3000. Total SP = 3000. No profit, no loss."
  },
  {
    id: 90,
    difficulty: "Hard",
    question: "A merchant marks goods 45% above cost and gives 30% discount. His profit or loss percentage is:",
    options: ["1% profit", "2% profit", "1% loss", "1.5% profit"],
    correct: 3,
    explanation: "SP factor = 1.45 x 0.70 = 1.015. Profit% = 1.5%."
  },
  {
    id: 91,
    difficulty: "Very Hard",
    question: "A laptop marked at Rs. 50000: Dealer A gives 20% single discount. Dealer B gives successive discounts of 10% and 10%. Which is cheaper and by how much?",
    options: ["A cheaper by Rs. 500", "B cheaper by Rs. 500", "Both same", "A cheaper by Rs. 1000"],
    correct: 0,
    explanation: "A's price = 50000 x 0.8 = 40000. B's price = 50000 x 0.9 x 0.9 = 40500. A is cheaper by Rs. 500."
  },
  {
    id: 92,
    difficulty: "Hard",
    question: "12 notebooks at Rs. 30 each are bartered for pens at Rs. 15 each. How many pens are received?",
    options: ["20", "22", "24", "18"],
    correct: 2,
    explanation: "Value of notebooks = 12 x 30 = Rs. 360. Pens = 360/15 = 24."
  },
  {
    id: 93,
    difficulty: "Very Hard",
    question: "A buys an article for Rs. 4000. He sells it at 5% profit to B. B sells at 10% loss. At what price does B sell?",
    options: ["Rs. 3600", "Rs. 3780", "Rs. 3800", "Rs. 3420"],
    correct: 1,
    explanation: "B's CP = 4000 x 1.05 = 4200. B's SP = 4200 x 0.9 = Rs. 3780."
  },
  {
    id: 94,
    difficulty: "Hard",
    question: "An article costs Rs. 2000. It is marked at Rs. 2800. After giving discount d%, the profit is 12%. Find d.",
    options: ["18%", "15%", "20%", "22%"],
    correct: 2,
    explanation: "SP = 2000 x 1.12 = 2240. 2800 x (1-d/100) = 2240. (1-d/100) = 0.8. d = 20%."
  },
  {
    id: 95,
    difficulty: "Very Hard",
    question: "A man invests in two schemes: Rs. 10000 at 15% profit and Rs. 20000 at X% loss. If net result is 0%, find X.",
    options: ["5%", "7.5%", "10%", "12.5%"],
    correct: 1,
    explanation: "0.15 x 10000 = X/100 x 20000. 1500 = 200X. X = 7.5%."
  },
  {
    id: 96,
    difficulty: "Hard",
    question: "A article sold at Rs. 4800 gives 20% profit. What is the selling price for 30% profit?",
    options: ["Rs. 5000", "Rs. 5400", "Rs. 5200", "Rs. 4600"],
    correct: 2,
    explanation: "CP = 4800/1.2 = 4000. For 30%: SP = 4000 x 1.3 = Rs. 5200."
  },
  {
    id: 97,
    difficulty: "Very Hard",
    question: "A man sold an article at 20% profit. If he had bought it for 10% less and sold for Rs. 96 less, he would have still made 20% profit. What is the original cost price?",
    options: ["Rs. 900", "Rs. 600", "Rs. 1000", "Rs. 800"],
    correct: 3,
    explanation: "Let CP = x. SP = 1.2x. New CP = 0.9x. New SP = 1.2x - 96. For 20% profit on new CP: 1.2x - 96 = 0.9x x 1.2 = 1.08x. 0.12x = 96. x = Rs. 800. Verify: CP=800, SP=960. New CP=720, New SP=864. P%=(144/720)x100=20%. Correct."
  },
  {
    id: 98,
    difficulty: "Hard",
    question: "Two items at Rs. 1500 each. First at 20% profit, second at 10% loss. Net result is:",
    options: ["Rs. 150 profit", "5% profit", "Rs. 300 profit", "Rs. 100 profit"],
    correct: 1,
    explanation: "SP1 = 1500 x 1.2 = 1800. SP2 = 1500 x 0.9 = 1350. Total CP = 3000. Total SP = 3150. Profit = 150. P% = 5%."
  },
  {
    id: 99,
    difficulty: "Very Hard",
    question: "A shopkeeper mixes 30 kg of tea at Rs. 100/kg with 20 kg at Rs. 80/kg. He sells the mixture at Rs. 106/kg. What is his profit percentage (approximately)?",
    options: ["15.22%", "18.75%", "17.39%", "20%"],
    correct: 0,
    explanation: "Total CP = 30x100 + 20x80 = 3000 + 1600 = 4600. Total SP = 50 x 106 = 5300. Profit = 700. P% = (700/4600) x 100 = 15.22%."
  },
  {
    id: 100,
    difficulty: "Very Hard",
    question: "A man buys an article for Rs. 3600. He marks it 25% above cost and gives 10% discount. What is his profit percentage?",
    options: ["15%", "10%", "12.5%", "11%"],
    correct: 2,
    explanation: "MP = 3600 x 1.25 = 4500. SP = 4500 x 0.9 = 4050. Profit = 450. P% = (450/3600) x 100 = 12.5%."
  }
];
