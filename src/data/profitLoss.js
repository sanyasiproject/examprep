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

export const practiceQuestions = [
  {
    "id": 1,
    "question": "Sohan sells sugar at the cost price but uses false weights, thus gaining 28% profit. How many grams of sugar is he giving for 3.2 kg of sugar?",
    "options": [
      "1500",
      "1900",
      "2200",
      "2500"
    ],
    "correct": 3,
    "answer": "2500",
    "solution": "28% = 7/25, so if CP of the sugar given is 25 units, SP is 32 units.\nSince he charges cost price, 32 units correspond to the claimed 3.2 kg = 3200 g.\n1 unit = 100 g.\nActual sugar given = 25 units = 2500 g.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "The difference between a discount of 27% and two successive discounts of 20% and 10% on a certain bill was ₹56. Find the amount of the bill.",
    "options": [
      "₹1,866",
      "₹5,500",
      "₹5,600",
      "₹1,120"
    ],
    "correct": 2,
    "answer": "₹5,600",
    "solution": "Successive discounts of 20% and 10% = 20 + 10 - (20 × 10)/100 = 28%.\nDifference from the single 27% discount = 1%.\n1% of bill = ₹56.\nBill = 56 × 100 = ₹5,600.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "Two offers were being made to Swaroop for a watch with a marked price of ₹1,600. Either two successive discounts of 20%, or two discounts of 30% and 10% after each other is offered. If Swaroop opted for the better plan over the other, how much more must he have saved?",
    "options": [
      "₹35",
      "₹16",
      "₹30",
      "₹22"
    ],
    "correct": 1,
    "answer": "₹16",
    "solution": "Two successive 20% discounts = 20 + 20 - 4 = 36%, price = 0.64 × 1600 = 1024.\nDiscounts of 30% and 10% = 30 + 10 - 3 = 37%, price = 0.63 × 1600 = 1008.\nSaving by choosing the better plan = 1024 - 1008 = ₹16.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "A shopkeeper decides to raise the marked price of an article by 40%. How much percentage discount should he allow to be able to sell the article at the original marked price?",
    "options": [
      "26 3/7 %",
      "24 3/7 %",
      "31 2/7 %",
      "28 4/7 %"
    ],
    "correct": 3,
    "answer": "28 4/7 %",
    "solution": "Let the original marked price = 100.\nRaised marked price = 100 × 1.4 = 140.\nTo sell at the original marked price, SP = 100, so discount = 140 - 100 = 40.\nDiscount % = 40/140 × 100 = 200/7 = 28 4/7%.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "A shopkeeper marks up the price of the oil by 40% and uses a faulty machine which measures 15% less. If the shopkeeper gives a discount of 32%, the profit/loss percentage is:",
    "options": [
      "15% Loss",
      "25% Profit",
      "18% Loss",
      "12% Profit"
    ],
    "correct": 3,
    "answer": "12% Profit",
    "solution": "Let CP = 100, so MP = 140.\nDiscount 32%: SP = 140 × 0.68 = 95.2.\nFaulty machine gives only 85% quantity, so the real cost of goods sold = 85.\nProfit = 95.2 - 85 = 10.2.\nProfit % = 10.2/85 × 100 = 12%.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 6,
    "question": "Ravi sells his goods at a 25% loss on cost price but uses 45% less weight. What is his percentage profit or loss?",
    "options": [
      "Profit, 47 9/10 %",
      "Loss, 36 4/11 %",
      "Loss, 47 9/10 %",
      "Profit, 36 4/11 %"
    ],
    "correct": 3,
    "answer": "Profit, 36 4/11 %",
    "solution": "Let CP of 1000 kg = 1000 units; SP is 75% of CP = 750 units.\nFalse weight 45% less: he actually gives 550 kg, costing 550 units.\nProfit = 750 - 550 = 200 units.\nProfit % = 200/550 × 100 = 400/11 = 36 4/11%.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "If the selling price of 100 pens is equal to the cost price of 140 pens, find the profit percentage.",
    "options": [
      "30%",
      "45%",
      "40%",
      "36%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Let CP of one pen = X, SP of one pen = Y.\nSP of 100 pens = CP of 140 pens: 100Y = 140X, so Y = 7X/5.\nProfit per pen = 7X/5 - X = 2X/5.\nProfit % = (2X/5) ÷ X × 100 = 40%.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "A shopkeeper gives a 10% discount and still earns 10% profit. The marked price of the item is how many times (correct to 2 decimal places) the cost price?",
    "options": [
      "1.28",
      "1.24",
      "1.22",
      "1.20"
    ],
    "correct": 2,
    "answer": "1.22",
    "solution": "Let CP = x and MP = y.\n10% discount: SP = 0.9y.\n10% profit: SP = 1.1x.\n0.9y = 1.1x, so y/x = 11/9 ≈ 1.22.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "If the selling price of 40 articles is equal to the cost price of 50 articles, then the percentage gain is:",
    "options": [
      "25%",
      "20%",
      "30%",
      "35%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Let CP of 1 article = 1 and SP of 1 article = x.\nCP of 50 = SP of 40: 50 = 40x, so x = 1.25.\nProfit % = (1.25 - 1)/1 × 100 = 25%.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "A grocer purchased 10 kg of rice for ₹700. He spends some amount on transportation and then sells it for ₹1,400. If the percentage of profit made by the grocer is 30%, then what is the amount (in ₹) he spends on transportation? (Round off to the nearest integer)",
    "options": [
      "300",
      "380",
      "377",
      "350"
    ],
    "correct": 2,
    "answer": "377",
    "solution": "Let transport cost = x; total CP = 700 + x.\n30% profit: 1400 = 1.3(700 + x).\n700 + x = 1400/1.3 = 1076.92.\nx = 376.92 ≈ ₹377.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "A doll is marked for ₹2,500. A customer pays ₹1,800 for it. If the customer got a series of two discounts and the rate of the first discount is 10%, then the rate of the second discount is:",
    "options": [
      "15%",
      "25%",
      "18%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Price after first 10% discount = 2500 × 0.9 = 2250.\nCustomer pays 1800, so second discount = 2250 - 1800 = 450.\nSecond discount % = 450/2250 × 100 = 20%.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "The marked price of an article is 35% more than its cost price. If a discount of 15% is given, what will be the profit percentage?",
    "options": [
      "12 3/4 %",
      "10 1/4 %",
      "14 3/4 %",
      "13 2/3 %"
    ],
    "correct": 2,
    "answer": "14 3/4 %",
    "solution": "Let CP = x; MP = 1.35x.\nAfter 15% discount, SP = 1.35x × 0.85 = 1.1475x.\nProfit % = (1.1475x - x)/x × 100 = 14.75% = 14 3/4%.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "A merchant bought two watches for ₹9,000 each. He sold one watch at a loss of 10%. At what price (in ₹) should he sell the other watch to earn a profit of 18% overall?",
    "options": [
      "14,310",
      "14130",
      "13410",
      "13140"
    ],
    "correct": 3,
    "answer": "13140",
    "solution": "Total CP of two watches = 2 × 9000 = 18000.\nFirst watch sold at 10% loss: SP = 8100.\nRequired total SP for 18% profit = 18000 × 1.18 = 21240.\nSP of second watch = 21240 - 8100 = Rs. 13140.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "A dishonest dealer sells his goods at 20% loss on the cost price but uses a faulty weight that weighs 25% less. His profit or loss percentage (rounded off to 2 decimal places) is:",
    "options": [
      "6.67%, profit",
      "3.33%, profit",
      "3.33%, loss",
      "6.67%, loss"
    ],
    "correct": 0,
    "answer": "6.67%, profit",
    "solution": "Selling at 20% loss: SP = 80% of the price of goods given.\nWeight 25% less: goods given cost 75% of what is charged for.\nSP : CP = 80 : 75 = 16 : 15.\nProfit % = 1/15 × 100 = 6.67% (profit).",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "Aarav owns a watch worth ₹10,000. He sells it to Bhavin at a profit of 15%. After some days, Bhavin sells it back to Aarav at 15% loss. Find the percentage profit or loss faced by Aarav.",
    "options": [
      "17.25% loss",
      "18.75% loss",
      "18.25% profit",
      "17.25% profit"
    ],
    "correct": 3,
    "answer": "17.25% profit",
    "solution": "Aarav sells to Bhavin at 15% profit: 10000 × 1.15 = 11500, profit 1500.\nBhavin sells back at 15% loss: 11500 × 0.85 = 9775.\nAarav gains 10000 - 9775 = 225 on getting the watch back.\nTotal profit = 1500 + 225 = 1725.\nProfit % = 1725/10000 × 100 = 17.25%.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 16,
    "question": "The cost price of 36 articles is the same as the selling price of N articles. If the profit is 20%, then the value of N is:",
    "options": [
      "40",
      "30",
      "25",
      "42"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Let CP of 1 article = 1; with 20% profit SP of 1 article = 1.2.\nCP of 36 articles = SP of N articles: 36 = 1.2N.\nN = 36/1.2 = 30.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "A dishonest dealer professes to sell his goods at cost price but uses a false weight of 950 grams instead of 1 kilogram. His gain percentage is:",
    "options": [
      "6 5/19 %",
      "7 5/19 %",
      "4 5/19",
      "5 5/19 %"
    ],
    "correct": 3,
    "answer": "5 5/19 %",
    "solution": "He charges for 1000 g but gives 950 g.\nSP : CP = 1000 : 950.\nGain % = 50/950 × 100 = 100/19 = 5 5/19%.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "On the tag price, a seller offers a 10% discount and a cashback of ₹250. He still earns 10% profit. If the cost price is ₹1,200, then the tag price (rounded off to 2 decimal places) is ₹______.",
    "options": [
      "1774.44",
      "1777.44",
      "1744.44",
      "1447.44"
    ],
    "correct": 2,
    "answer": "1744.44",
    "solution": "Let tag price = x; CP = 1200.\nProfit of 10% on CP = 120, so SP = 1320.\nSP = 0.9x - 250 = 1320, so 0.9x = 1570.\nx = 1570/0.9 = ₹1744.44.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "The marked price of an article is Rs. 9900. If a discount of 25 percent is given, then what is the selling price of the article?",
    "options": [
      "Rs. 7425",
      "Rs. 7555",
      "Rs. 7825",
      "Rs. 7215"
    ],
    "correct": 0,
    "answer": "Rs. 7425",
    "solution": "MP = 9900, discount = 25%.\nDiscount = 0.25 × 9900 = 2475.\nSP = 9900 - 2475 = Rs. 7425.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 20,
    "question": "The selling price of a table is Rs. 7686. If the profit percentage is 22 percent, then what is the cost price of the table?",
    "options": [
      "Rs. 6400",
      "Rs. 6500",
      "Rs. 6000",
      "Rs. 6300"
    ],
    "correct": 3,
    "answer": "Rs. 6300",
    "solution": "Let CP = x; profit 22% so SP = 1.22x.\n1.22x = 7686.\nx = 7686/1.22 = Rs. 6300.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 21,
    "question": "A person sells pencils at a profit of 30 percent. If he reduces its selling price by Rs. 200, then he suffers a loss of 10 percent. What was the initial selling price of the pencil?",
    "options": [
      "Rs. 550",
      "Rs. 650",
      "Rs. 600",
      "Rs. 700"
    ],
    "correct": 1,
    "answer": "Rs. 650",
    "solution": "Let CP = y.\nSP at 30% profit = 1.3y; SP at 10% loss = 0.9y.\nDifference: 1.3y - 0.9y = 0.4y = 200, so y = 500.\nInitial SP = 1.3 × 500 = Rs. 650.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "After a discount of 25 percent an article is sold for Rs. 5550. What is the marked price of the article?",
    "options": [
      "Rs. 7500",
      "Rs. 7200",
      "Rs. 7000",
      "Rs. 7400"
    ],
    "correct": 3,
    "answer": "Rs. 7400",
    "solution": "After 25% discount, SP = 75% of MP.\n0.75 × MP = 5550.\nMP = 5550 × 4/3 = Rs. 7400.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "Saurabh purchased a ring at 26% less than the marked price and sold it at 10% more than the marked price. Find the approximate profit earned by him.",
    "options": [
      "48.6%",
      "45.2%",
      "46.7%",
      "49.9%"
    ],
    "correct": 0,
    "answer": "48.6%",
    "solution": "Let MP = x.\nCP = x - 26% of x = 0.74x.\nSP = x + 10% of x = 1.10x.\nProfit = 1.10x - 0.74x = 0.36x.\nProfit % = 0.36/0.74 × 100 ≈ 48.65% ≈ 48.6%.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 24,
    "question": "The cost price of an article is 60 percent of the marked price. What will be the profit percentage after allowing a discount of 4 percent on the marked price?",
    "options": [
      "50 percent",
      "40 percent",
      "30 percent",
      "60 percent"
    ],
    "correct": 3,
    "answer": "60 percent",
    "solution": "Let MP = x; CP = 60% of MP = 0.6x.\n4% discount: SP = 0.96x.\nProfit = 0.96x - 0.6x = 0.36x.\nProfit % = 0.36x/0.6x × 100 = 60%.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "Cost price of an article is Rs. 440. If the profit percentage is 18 percent, then what is the profit?",
    "options": [
      "Rs. 82.5",
      "Rs. 78.2",
      "Rs. 75.6",
      "Rs. 79.2"
    ],
    "correct": 3,
    "answer": "Rs. 79.2",
    "solution": "CP = Rs. 440, profit % = 18.\nProfit = 18% of 440 = 0.18 × 440 = Rs. 79.2.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "By selling an article for ₹2352, one gains ₹752. What is the gain percent?",
    "options": [
      "41%",
      "47%",
      "33%",
      "35%"
    ],
    "correct": 1,
    "answer": "47%",
    "solution": "CP = SP - gain = 2352 - 752 = 1600.\nProfit % = 752/1600 × 100 = 47%.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 27,
    "question": "The cost of manufacture of a tape recorder is ₹3500. The manufacturer fixes the marked price 30% above the cost price and allows a discount in such as to get a profit of 5%. Find the discount percentage.",
    "options": [
      "17.5%",
      "19.23%",
      "15.14%",
      "21.15%"
    ],
    "correct": 1,
    "answer": "19.23%",
    "solution": "CP = 3500; MP = 3500 × 1.3 = 4550.\nFor 5% profit, SP = 3500 × 1.05 = 3675.\nDiscount = 4550 - 3675 = 875.\nDiscount % = 875/4550 × 100 ≈ 19.23%.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "If the ratio of marked price and selling price of an article is 3: 2, then what is the discount percentage?",
    "options": [
      "100 percent",
      "33.33 percent",
      "50 percent",
      "75 percent"
    ],
    "correct": 1,
    "answer": "33.33 percent",
    "solution": "MP : SP = 3 : 2, so take MP = 3x, SP = 2x.\nDiscount = 3x - 2x = x.\nDiscount % = x/3x × 100 = 33.33%.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "Ankit sells a chair at a loss of 25 percent. If he sells it for Rs. 900 more, then he earns a profit of 5 percent. What should be the selling price of the chair to earn a profit of 40 percent?",
    "options": [
      "Rs. 4500",
      "Rs. 4800",
      "Rs. 4000",
      "Rs. 4200"
    ],
    "correct": 3,
    "answer": "Rs. 4200",
    "solution": "Let CP = x; SP at 25% loss = 0.75x.\nSelling for 900 more gives 5% profit: 0.75x + 900 = 1.05x.\n0.3x = 900, so x = 3000.\nSP for 40% profit = 1.4 × 3000 = Rs. 4200.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "If price of papaya is increased by 40 percent, then by what percentage consumption of papaya should be decreased so that the expenditure incurred on papaya gets decreased by 10 percent?",
    "options": [
      "32.7 percent",
      "35.7 percent",
      "36.7 percent",
      "38.7 percent"
    ],
    "correct": 1,
    "answer": "35.7 percent",
    "solution": "Let price = 100 and consumption = 1, so expenditure = 100.\nNew price = 140; target expenditure = 90 (10% less).\nNew consumption = 90/140 of the original.\nDecrease = (140 - 90)/140 × 100 = 50/140 × 100 ≈ 35.7%.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "If a trader marks the price of an article 50 percent more than the cost price and allows a discount of 30 percent, then what is his profit percentage?",
    "options": [
      "15 percent",
      "5 percent",
      "10 percent",
      "8 percent"
    ],
    "correct": 1,
    "answer": "5 percent",
    "solution": "Let CP = 100; MP is 50% more = 150.\n30% discount: SP = 150 × 0.7 = 105.\nProfit % = (105 - 100)/100 × 100 = 5%.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 32,
    "question": "A chair is bought for Rs. 1500 and is sold at 25 percent loss. What is the selling price of the chair?",
    "options": [
      "Rs. 1225",
      "Rs. 1250",
      "Rs. 1175",
      "Rs. 1125"
    ],
    "correct": 3,
    "answer": "Rs. 1125",
    "solution": "CP = 1500, loss = 25%.\nSP = 1500 × 75/100 = Rs. 1125.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 33,
    "question": "A shopkeeper allows a discount of 18% on the marked price of an article such that the selling price is Rs. 574. Find the marked price of the article.",
    "options": [
      "Rs. 850",
      "Rs. 780",
      "Rs. 840",
      "Rs. 700"
    ],
    "correct": 3,
    "answer": "Rs. 700",
    "solution": "Let MP = x; discount 18%, so SP = 0.82x.\n0.82x = 574.\nx = 574/0.82 = Rs. 700.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "P sells a laptop to Q at a profit of 50 percent and Q sells it to R at a profit of 60 percent. What is the ratio of cost prices of P and R?",
    "options": [
      "12 : 13",
      "12 : 17",
      "5 : 12",
      "13 : 5"
    ],
    "correct": 2,
    "answer": "5 : 12",
    "solution": "P sells to Q at 50% profit: Q's cost = 1.5 × P's cost.\nQ sells to R at 60% profit: R's cost = 1.6 × Q's cost.\nR's cost = 1.5 × 1.6 × P's cost = 2.4 × P's cost.\nP's cost : R's cost = 1 : 2.4 = 5 : 12.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "On selling a book at 16/25 of the marked price there is a loss. What will be the ratio of marked price and selling price of the book?",
    "options": [
      "16 : 15",
      "8 : 3",
      "25 : 16",
      "3 : 8"
    ],
    "correct": 2,
    "answer": "25 : 16",
    "solution": "SP = 16/25 of MP.\nMP/SP = 25/16.\nMP : SP = 25 : 16.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "If 70 percent of total articles are sold at a profit of 20 percent and remaining articles are sold at a loss of 10 percent, then what will be the overall profit percentage?",
    "options": [
      "15 percent",
      "11 percent",
      "12 percent",
      "8 percent"
    ],
    "correct": 1,
    "answer": "11 percent",
    "solution": "Let there be x articles each costing y; total CP = xy.\n70% sold at 20% profit: SP = 0.7x × 1.2y = 0.84xy.\n30% sold at 10% loss: SP = 0.3x × 0.9y = 0.27xy.\nTotal SP = 1.11xy, profit = 0.11xy.\nProfit % = 0.11xy/xy × 100 = 11%.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 37,
    "question": "The selling price of an article is Rs. 1690. If discount of 35 percent is given, then what will be the marked price of the article?",
    "options": [
      "2800",
      "2600",
      "2500",
      "2700"
    ],
    "correct": 1,
    "answer": "2600",
    "solution": "Discount 35%, so SP = 0.65 × MP.\n0.65 × MP = 1690.\nMP = 1690/0.65 = Rs. 2600.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 38,
    "question": "A man buys 35 pens for a rupee. How many pens should he sell for a rupee to earn a profit of 40 percent?",
    "options": [
      "34",
      "25",
      "27",
      "37"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "CP per pen = 1/35 rupee.\nFor 40% profit, SP per pen = 1.4/35 = 1/25 rupee.\nPens sold for Re 1 = 1 ÷ (1/25) = 25.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "A bike is sold for ₹87,500 by allowing a discount of 44% on its marked price. The marked price (in ₹) of the bike is:",
    "options": [
      "1,56,100",
      "1,58,225",
      "1,56,250",
      "1,55,500"
    ],
    "correct": 2,
    "answer": "1,56,250",
    "solution": "SP = Rs 87500, discount = 44%.\nSP is (100 - 44)% = 56% of MP.\nMP = 87500 ÷ 0.56 = Rs 1,56,250.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 40,
    "question": "A man buys a machine for Rs.5,000. After one year, he sells it for Rs.6000. After two years, again he buys the same machine at Rs.8,000 and sells it for Rs.10,000. Find his overall profit percentage for both the transactions.",
    "options": [
      "20.23%",
      "23.08%",
      "18.75%",
      "15.23%"
    ],
    "correct": 1,
    "answer": "23.08%",
    "solution": "First sale: CP 5000, SP 6000, profit = 1000.\nSecond sale: CP 8000, SP 10000, profit = 2000.\nTotal profit = 3000 on total CP = 13000.\nOverall profit % = 3000/13000 × 100 = 300/13 ≈ 23.08%.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 41,
    "question": "The cost of 3 kg of rice is ₹180. The cost of 8 kg of rice is equal to that of 5 kg of pulse. The cost of 15 kg of pulses is equal to that of 2 kg of tea. The cost of 3 kg of tea is equal to that of 6 kg of walnuts. What is the cost (in ₹) of 10 kg of walnuts?",
    "options": [
      "2400",
      "3200",
      "2800",
      "3600"
    ],
    "correct": 3,
    "answer": "3600",
    "solution": "Chain the equalities: 8 kg rice = 5 kg pulse, 15 kg pulse = 2 kg tea, 3 kg tea = 6 kg walnuts.\nScaling: 72 kg rice = 45 kg pulse = 6 kg tea = 12 kg walnuts.\nRice costs Rs 180 per 3 kg = Rs 60/kg, so 72 kg rice = Rs 4320.\n12 kg walnuts = Rs 4320, so 1 kg walnuts = Rs 360.\n10 kg walnuts = 360 × 10 = Rs 3600.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 42,
    "question": "Find the single equivalent discount for successive discounts of 12%, 18% and 25% on the marked price of a car",
    "options": [
      "35.28%",
      "42.65%",
      "40.25%",
      "45.88%"
    ],
    "correct": 3,
    "answer": "45.88%",
    "solution": "Two successive discounts x and y equal x + y - xy/100.\n12% and 18%: 12 + 18 - 216/100 = 27.84%.\n27.84% and 25%: 27.84 + 25 - (27.84 × 25)/100 = 52.84 - 6.96 = 45.88%.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "Products pass successively through the hands of three traders and each of them sells his goods at a profit of 30% of his cost price. If the last trader sold the products for Rs.300, then how much did the first trader pay for them?",
    "options": [
      "Rs.330.55 (approx)",
      "Rs.136.55 (approx)",
      "Rs.240.55 (approx)",
      "Rs.137.55 (approx)"
    ],
    "correct": 1,
    "answer": "Rs.136.55 (approx)",
    "solution": "Let the first trader pay x.\nEach of the three sales adds 30%, so x × (13/10)³ = 300.\n(13/10)³ = 2197/1000.\nx = 300 × 1000/2197 = 300000/2197 ≈ Rs 136.55.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "At a clearance sale, a shopkeeper gives 45% discount. If a customer paid ₹330 during the sale, then what is the marked price of that shirt ?",
    "options": [
      "₹550",
      "₹600",
      "₹500",
      "₹650"
    ],
    "correct": 1,
    "answer": "₹600",
    "solution": "Discount = 45%, customer pays SP = Rs 330.\nSP = 55% of MP.\nMP = 330 × 100/55 = Rs 600.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 45,
    "question": "If two LED TVs and one mobile phone cost ₹31,000, while two mobile phones and one LED TV cost ₹35,000, then the value of one mobile phone is:",
    "options": [
      "Rs. 13,500",
      "Rs.12,500",
      "Rs.13,000",
      "Rs.12,000"
    ],
    "correct": 2,
    "answer": "Rs.13,000",
    "solution": "2 LED + 1 Mobile = 31000 ...(1)\n1 LED + 2 Mobile = 35000 ...(2)\nDouble (2): 2 LED + 4 Mobile = 70000.\nSubtract (1): 3 Mobile = 39000.\n1 Mobile = Rs 13000.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 46,
    "question": "A dishonest dealer marks up his goods by 50% and then gives a discount of 20% on the marked price. Apart from this, he uses a faulty balance which reads 1kg for 900 gm. What is his net profit percentage (rounded off to the nearest integer)?",
    "options": [
      "24",
      "27",
      "36",
      "33"
    ],
    "correct": 3,
    "answer": "33",
    "solution": "Write each effect as a CP : SP style ratio.\nMark-up 50%: 2 : 3. Discount 20%: 5 : 4. Faulty balance (900 g for 1 kg): 900 : 1000.\nCombined: (2 × 5 × 900) : (3 × 4 × 1000) = 9000 : 12000 = 3 : 4.\nNet profit % = 1/3 × 100 ≈ 33.33% (printed as 33).",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 47,
    "question": "Successive discounts of 10% and 10% are equivalent to a single discount of:",
    "options": [
      "18%",
      "19%",
      "20%",
      "21%"
    ],
    "correct": 1,
    "answer": "19%",
    "solution": "Successive discounts x and y equal x + y - xy/100.\nWith 10% and 10%: 10 + 10 - 100/100 = 20 - 1 = 19%.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "B purchased 15 kg apples at the rate of ₹180 per kg from a wholesaler who uses a weight of 950 grams for the kg weight. B sold all these apples at ₹180 per kg but used a weight of 750 grams for the kg weight. Find the percentage profit earned by B in the transaction (correct to 2 places of decimal).",
    "options": [
      "22.55%",
      "25.75",
      "33.33%",
      "26.67%"
    ],
    "correct": 3,
    "answer": "26.67%",
    "solution": "Combine the buying and selling weight effects as ratios.\nSP/CP = (950/1000) × (1000/750) = 950/750 = 95/75 ≈ 1.2667.\nProfit % = (1.2667 - 1) × 100 ≈ 26.67%.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "A merchant fixes the sale price of his goods at 42% above the cost price. He sells his goods at a 15% discount marked price. His percentage of profit (rounded off to the nearest integer) is:",
    "options": [
      "21%",
      "42%",
      "35%",
      "27%"
    ],
    "correct": 0,
    "answer": "21%",
    "solution": "Let CP = 100; MP is 42% higher = 142.\nDiscount 15%: SP = 0.85 × 142 = 120.7.\nProfit = 120.7 - 100 = 20.7.\nProfit % = 20.7% ≈ 21%.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "A table was bought for ₹3,000 and sold for ₹3,200. Find the gain or loss in terms of money.",
    "options": [
      "Gain ₹200",
      "Loss ₹200",
      "Gain ₹100",
      "Loss ₹150"
    ],
    "correct": 0,
    "answer": "Gain ₹200",
    "solution": "CP = Rs 3000, SP = Rs 3200.\nSP > CP, so it is a gain.\nGain = 3200 - 3000 = Rs 200.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 51,
    "question": "After allowing a discount of 15%, the value of a washing machine is ₹29,750. If no discount is allowed, then the shopkeeper gains 12%. The cost price of the washing machine is:",
    "options": [
      "Rs.31,250",
      "Rs.31,500",
      "Rs.31,750",
      "Rs.32,000"
    ],
    "correct": 0,
    "answer": "Rs.31,250",
    "solution": "SP = Rs 29750 after 15% discount, so 85% of MP = 29750.\nMP = 29750 ÷ 0.85 = Rs 35000.\nWith no discount, SP = MP = 35000 and gain is 12%.\nCP = 35000 × 100/112 = Rs 31250.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "If the selling price of an article is doubled, then the profit becomes four times. What was the original profit percentage?",
    "options": [
      "75%",
      "100%",
      "50%",
      "25%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "Let SP = S, profit = P, so CP = S - P.\nDoubling SP makes profit 4P: 2S - 4P = S - P (CP unchanged).\nSo S = 3P and CP = 3P - P = 2P.\nProfit % = P/2P × 100 = 50%.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "A dealer marks his goods at 20% above the cost price and allows a discount of 15% on the marked price. What is his gain or loss percentage?",
    "options": [
      "4% gain",
      "2% loss",
      "2% gain",
      "4% loss"
    ],
    "correct": 2,
    "answer": "2% gain",
    "solution": "Let CP = 100; MP = 120.\nDiscount 15%: SP = 120 × 85/100 = 102.\nProfit = 102 - 100 = 2.\nProfit % = 2%, a gain.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "A seller professes to sell his fruits at cost price but still gains 5 5/19 %. How much does he give for 1 kg?",
    "options": [
      "905 gm",
      "5 gm",
      "900 gm",
      "950 gm"
    ],
    "correct": 3,
    "answer": "950 gm",
    "solution": "The dealer charges the 1000 g price (Rs 1000) but gives only x g.\nGain % = (1000 - x)/x × 100 = 100/19.\nSo (1000 - x)/x = 1/19, giving 19000 - 19x = x.\n20x = 19000, x = 950 g.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "A shopkeeper offers three schemes as given below to sell a particular type of product. Which of the following schemes offer(s) the maximum discount percentage?\nA. Buy 6, get 4 free\nB. Buy 5, get 5 free\nC. Two successive discounts of 18% and 24%",
    "options": [
      "Only B",
      "Only B and C",
      "Only A and C",
      "Only A"
    ],
    "correct": 0,
    "answer": "Only B",
    "solution": "Scheme A: 4 free out of 10 = 40% discount.\nScheme B: 5 free out of 10 = 50% discount.\nScheme C: successive 18% and 24% = 18 + 24 - 432/100 = 37.68%.\nThe largest discount is in Scheme B only.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 56,
    "question": "A shopkeeper sold a pair of headphones for ₹5,520 at a gain of 20%. What would have been the gain or loss percent if it had been sold for ₹4,370?",
    "options": [
      "Gain 15%",
      "Loss 5%",
      "Gain 2%",
      "Loss 10%"
    ],
    "correct": 1,
    "answer": "Loss 5%",
    "solution": "Selling at Rs 5520 gives 20% gain, so 1.2 × CP = 5520.\nCP = Rs 4600.\nNew SP = Rs 4370, loss = 4600 - 4370 = 230.\nLoss % = 230/4600 × 100 = 5%.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "The marked price of a frock is ₹4,500. It is to be sold at ₹2,400 at two successive discounts. If the first discount is 20%, then the second discount will be:",
    "options": [
      "40%",
      "30%",
      "66 1/3 %",
      "33 1/3 %"
    ],
    "correct": 3,
    "answer": "33 1/3 %",
    "solution": "MP = Rs 4500; after 20% discount price = 4500 × 0.8 = 3600.\nFinal SP = Rs 2400, so second discount = 3600 - 2400 = 1200.\nSecond discount % = 1200/3600 × 100 = 33 1/3%.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "Adtiya buy 300 mangoes for RS. 1,100. Some of the mangoes are rotten and are thrown away. He sells the remaining mangoes at Rs. 5 each and makes a profit of Rs. 150. Find the percentage of mangoes thrown away.",
    "options": [
      "16 1/2 %",
      "15 2/3 %",
      "16 2/3 %",
      "16 1/3 %"
    ],
    "correct": 2,
    "answer": "16 2/3 %",
    "solution": "300 mangoes cost Rs 1100; let X be rotten.\nRemaining (300 - X) sold at Rs 5 each: SP = 1500 - 5X.\nProfit: 1500 - 5X - 1100 = 150, so 5X = 250, X = 50.\nRotten % = 50/300 × 100 = 16 2/3%.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "A dealer marks an article 60% above the cost price and sells it to a customer allowing two successive discounts of 10% and 20% on the marked price. If he gains ₹1,064 in the transaction, the cost price (in ₹) of the article is :",
    "options": [
      "8400",
      "7000",
      "6300",
      "7200"
    ],
    "correct": 1,
    "answer": "7000",
    "solution": "Let CP = 100 units; MP = 160 units.\nAfter 10% and 20% discounts: SP = 160 × 0.9 × 0.8 = 115.2 units.\nGain = 15.2 units = Rs 1064, so 1 unit = Rs 70.\nCP = 100 × 70 = Rs 7000.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 60,
    "question": "The marked price on a book is ₹1,000. In a book fair, it is available for sale with a discount scheme offering two successive discounts of 12% and 8%. What is the final selling price (in ₹) of the book for a customer (rounded off to the nearest integer)?",
    "options": [
      "810",
      "790",
      "825",
      "800"
    ],
    "correct": 0,
    "answer": "810",
    "solution": "Successive 12% and 8% discounts: 12 + 8 - 96/100 = 19.04%.\nSP ≈ 1000 × (1 - 0.1904) = 809.6.\nTo the nearest option, SP ≈ Rs 810.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "A and B invested money in a business in the ratio of 7 : 5. If 15% of the total profit goes for charity, and A's share in the profit is Rs.5,950, then what is the total profit?",
    "options": [
      "Rs.12,500",
      "Rs.12,000",
      "Rs.10,500",
      "Rs. 11,750"
    ],
    "correct": 1,
    "answer": "Rs.12,000",
    "solution": "A and B share the distributed profit in 7 : 5; A gets Rs 5950.\nDistributed profit = 5950 × 12/7 = Rs 10200.\nThis is 85% of total profit (15% went to charity).\nTotal profit = 10200 × 100/85 = Rs 12000.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "A shopkeeper purchases six small cold drink bottles for ₹100. For how much should he sell one such bottle to get a profit of 20%?",
    "options": [
      "₹22",
      "₹20",
      "₹21",
      "₹23"
    ],
    "correct": 1,
    "answer": "₹20",
    "solution": "6 bottles cost Rs 100; profit wanted = 20%.\nSP of 6 bottles = 100 × 1.2 = Rs 120.\nSP per bottle = 120/6 = Rs 20.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "The cost of 50 dozens of bananas is ₹2,400 and the transport cost per banana is ₹0.25. The selling price is ₹10 for a pair of bananas. What is the profit percentage (rounded off up to one decimal place)?",
    "options": [
      "14.5%",
      "17.6%",
      "15.4%",
      "16.7%"
    ],
    "correct": 1,
    "answer": "17.6%",
    "solution": "50 dozen = 600 bananas cost Rs 2400, so Rs 4 each.\nAdd transport Rs 0.25: CP = Rs 4.25 per banana.\nSP = Rs 10 per pair = Rs 5 per banana.\nProfit = 0.75; profit % = 0.75/4.25 × 100 ≈ 17.6%.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "A retailer announces a discount of 30% for selling an air-conditioner marked at Rs. 92,000. The cost price of the air-conditioner is 70% below the marked price. He offers a further discount of 20% if the buyer presents his membership card of the retailer's store. The profit of the retailer with the membership card scheme is what percentage of the profit of the retailer without the membership card scheme?",
    "options": [
      "62%",
      "65%",
      "70%",
      "74%"
    ],
    "correct": 1,
    "answer": "65%",
    "solution": "MP = Rs 92000; CP is 70% below MP = 30% of 92000 = Rs 27600.\nWithout card: SP = 70% of 92000 = 64400, profit = 36800.\nWith extra 20% card discount: SP = 64400 × 0.8 = 51520, profit = 23920.\nRequired % = 23920/36800 × 100 = 65%.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 65,
    "question": "A grocer claims that he is selling sugar at ₹48/kg, which costs him ₹50/kg, but he is giving 900 g instead of 1000 g. What will be the approximate percentage profit?",
    "options": [
      "7.5%",
      "5.5%",
      "8.5%",
      "6.7%"
    ],
    "correct": 3,
    "answer": "6.7%",
    "solution": "Sugar costs Rs 50/kg, so 900 g costs Rs 45.\nHe charges Rs 48 for those 900 g.\nProfit = 48 - 45 = 3.\nProfit % = 3/45 × 100 ≈ 6.7%.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "A dealer purchased a washing machine for ₹9,000. He allows a discount of 10% on its marked price and still gains 10%. Find the marked price of the machine.",
    "options": [
      "₹11,000",
      "₹12,000",
      "₹13,000",
      "₹10,000"
    ],
    "correct": 0,
    "answer": "₹11,000",
    "solution": "CP = Rs 9000, discount 10%, profit 10%.\nMP/CP = (100 + profit%)/(100 - discount%) = 110/90.\nMP = 9000 × 110/90 = Rs 11000.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "The cost price and selling price of rice are the same. Due to a faulty weighing machine, the seller earns a 15% profit. If Rs, x is the cost price of 1000 gm of rice and the machine is changed to show 1000 gm instead of 950 gm, what should be the selling price (in RS) now to get the same percentage of profit?",
    "options": [
      "1.0295x",
      "1.0259x",
      "1.0925x",
      "1.0950x"
    ],
    "correct": 2,
    "answer": "1.0925x",
    "solution": "1000 g of rice costs Rs x; the machine shows 1000 g but gives 950 g.\nCost of 950 g = 0.95x.\nWith 15% profit, SP = 0.95x × 1.15 = 1.0925x.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "A dealer's cost price for each fan he would like to sell is ₹2,000. After allowing a discount of 20% on its marked price, he gains 20%. His marked price of the fan is:",
    "options": [
      "₹ 5000",
      "₹ 2500",
      "₹ 3000",
      "₹ 4000"
    ],
    "correct": 2,
    "answer": "₹ 3000",
    "solution": "CP = Rs 2000, gain 20%: SP = 2000 × 1.2 = Rs 2400.\nDiscount 20% on MP, so SP = 80% of MP.\nMP = 2400 × 100/80 = Rs 3000.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 69,
    "question": "The marked price of a geyser is ₹9,400 and the shopkeeper allows a discount 4% on it. Find the selling price of the geyser.",
    "options": [
      "₹9,024",
      "₹9,124",
      "₹9,324",
      "₹39,224"
    ],
    "correct": 0,
    "answer": "₹9,024",
    "solution": "MP = Rs 9400, discount 4%.\nSP = 9400 × 96/100 = Rs 9024.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "To earn a 12% profit, a shopkeeper sells a television for Rs. 22,400. What should be the selling price (in) of the television if he wants a double profit?",
    "options": [
      "24,000",
      "24,800",
      "24,600",
      "25,000"
    ],
    "correct": 1,
    "answer": "24,800",
    "solution": "SP of Rs 22400 gives 12% profit, so 112% of CP = 22400.\nCP = 22400 × 100/112 = Rs 20000.\nDouble profit = 24%: new SP = 20000 × 1.24 = Rs 24800.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 71,
    "question": "Three successive discounts of 25% each on the marked price of an item are together equivalent to a single discount (correct up to 2 decimal places) of:",
    "options": [
      "62.35%",
      "60.25%",
      "56.45%",
      "57.81%"
    ],
    "correct": 3,
    "answer": "57.81%",
    "solution": "Combine two discounts with x + y - xy/100.\n25% and 25%: 50 - 625/100 = 43.75%.\n43.75% and 25%: 68.75 - 10.9375 = 57.8125%.\nCheck: 1 - 0.75³ = 1 - 0.421875 = 0.578125.\nSingle discount ≈ 57.81%.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 72,
    "question": "A sold an article to B at 25% profit and B further sold it to C by earning a certain profit. If the cost price of C is 30% more than the cost price of A, then find the profit percentage earned by B.",
    "options": [
      "5 1/2 %",
      "4",
      "5",
      "4 1/2 %"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Let A's CP = 100 units.\nA sells to B at 25% profit: B's CP = 125.\nC pays 30% more than A's cost: 130.\nB's profit % = (130 - 125)/125 × 100 = 4%.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "The marked price of a television set is ₹18,000. A shopkeeper allows a discount of 40% and gets a profit of 10%. What is the cost price of the television set? (in Rs)",
    "options": [
      "9,531 5/11",
      "8,181 1/11",
      "7,821 3/11",
      "9,818 2/11"
    ],
    "correct": 3,
    "answer": "9,818 2/11",
    "solution": "MP = Rs 18000, discount 40% = 7200.\nSP = 18000 - 7200 = Rs 10800.\nFor a 10% gain, CP = 10800 × 100/110 = 108000/11.\nCP = Rs 9818 2/11.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "Ten refrigerators and four mobile phones together cost ₹2,10,000 while six refrigerators and two mobile phones together cost ₹1,22,000. The cost (in ₹) of one refrigerator and two mobile phones is:",
    "options": [
      "37000",
      "35200",
      "34500",
      "36000"
    ],
    "correct": 0,
    "answer": "37000",
    "solution": "Let refrigerator = R, mobile = M.\n10R + 4M = 210000 ...(1); 6R + 2M = 122000 ...(2)\nDouble (2): 12R + 4M = 244000; subtract (1): 2R = 34000, R = 17000.\nFrom (2): 2M = 122000 - 102000 = 20000, M = 10000.\nR + 2M = 17000 + 20000 = Rs 37000.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 75,
    "question": "Ramachandran sold his computer at three successive discounts of 18%,12% and 5%. If the marked price of the computer if Rs 36000, then find the net selling price of the computer. (Correct to two places of decimals)",
    "options": [
      "Rs 24,786.72",
      "Rs 24,678.72",
      "Rs 24,687.72",
      "Rs 24,876.72"
    ],
    "correct": 1,
    "answer": "Rs 24,678.72",
    "solution": "MP = Rs 36000, successive discounts 18%, 12%, 5%.\nSP = 36000 × 0.82 × 0.88 × 0.95.\nSP = Rs 24678.72.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 76,
    "question": "A Publishers Supplies books to a book-seller at a 20% discount on the list price of Rs. 1,574.80. If the book-seller sells books at the list price and if his expenses for the freight etc. are Rs.45.40, determine his profit.",
    "options": [
      "Rs.285.34",
      "Rs.269.56",
      "Rs.273.50",
      "Rs.282.22"
    ],
    "correct": 1,
    "answer": "Rs.269.56",
    "solution": "List price = Rs 1574.80; publisher's discount 20% = 314.96.\nCost to seller = 1574.80 - 314.96 = 1259.84.\nAdd freight Rs 45.40: total cost = 1305.24.\nHe sells at list price 1574.80.\nProfit = 1574.80 - 1305.24 = Rs 269.56.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 77,
    "question": "A man buys a toy car for Rs 225 and sells it for Rs 210. Find his loss percentage (round up to two decimal places).",
    "options": [
      "4.44%",
      "93.33%",
      "3.33%",
      "6.67%"
    ],
    "correct": 3,
    "answer": "6.67%",
    "solution": "CP = 225, SP = 210.\nLoss = 225 - 210 = 15.\nLoss % = 15/225 × 100 ≈ 6.67%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "A laptop is marked at a price 20% above its cost price. At what discount percentage should it be sold to make a 5% profit.",
    "options": [
      "11.5%",
      "12.5%",
      "13.5%",
      "10.5%"
    ],
    "correct": 1,
    "answer": "12.5%",
    "solution": "Let CP = 100x; MP = 120% of CP = 120x.\nFor 5% profit, SP = 105x.\nDiscount = 120x - 105x = 15x.\nDiscount % = 15x/120x × 100 = 12.5%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "A shopkeeper marks his goods at 80% more than their cost price and allows at discount of 48% on the marked price. His loss percentage is :",
    "options": [
      "2 1/2 %",
      "7 1/7 %",
      "6 2/5 %",
      "3 1/5 %"
    ],
    "correct": 2,
    "answer": "6 2/5 %",
    "solution": "Let CP = 100; MP is 80% more = 180.\nDiscount 48%: SP = 180 × 52/100 = 93.6.\nLoss = 100 - 93.6 = 6.4.\nLoss % = 6.4% = 6 2/5%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 80,
    "question": "A dishonest shopkeeper professes to sell grains at the cost price, but he uses a weight of 920 gm for 1 kg weight. Find his gain percentage (round up to two decimal places).",
    "options": [
      "7.90%",
      "8.70%",
      "8.50%",
      "7.80%"
    ],
    "correct": 1,
    "answer": "8.70%",
    "solution": "Let 1 g cost 1 unit; he gives 920 g but charges for 1000 g at cost price.\nCP = 920, SP = 1000.\nProfit % = 80/920 × 100 ≈ 8.70%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "In a show room, the marked prices of various items are displayed in such a manner that after giving a 10% discount to the customers, the owner of the show room earns a profit of 20%. What is the ratio of the marked price and cost price of each item?",
    "options": [
      "3:4",
      "4:3",
      "5:2",
      "2:5"
    ],
    "correct": 1,
    "answer": "4:3",
    "solution": "Discount 10%, profit 20%.\nMP/CP = (100 + 20)/(100 - 10) = 120/90 = 4/3.\nRequired ratio MP : CP = 4 : 3.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "Manoj marked his goods 30% above the cost price and gave a 12% discount to the customers. The profit or loss percentage is:",
    "options": [
      "14.8% loss",
      "15.4% profit",
      "14.4% profit",
      "15% loss"
    ],
    "correct": 2,
    "answer": "14.4% profit",
    "solution": "Mark-up x = 30%, discount d = 12%.\nNet profit % = x - d - xd/100.\n= 30 - 12 - 360/100 = 18 - 3.6 = 14.4%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "A shopkeeper marked a product, 40% above the cost price and sold the product for ₹ 3,780 by giving a discount of 10%. The profit percentage of the shopkeeper is:",
    "options": [
      "30%",
      "26%",
      "42%",
      "14%"
    ],
    "correct": 1,
    "answer": "26%",
    "solution": "Let CP = 100 units; MP = 140 units.\n10% discount: SP = 140 × 0.9 = 126 units = Rs 3780.\nCP = 3780 × 100/126 = Rs 3000.\nProfit = 780; profit % = 780/3000 × 100 = 26%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 84,
    "question": "Amisha announced a festival discount of 30 % on all items in her gift shop. Gurmeet bought a gift for himself. He got a discount of ₹ 1,110. What was the marked price of the gift?",
    "options": [
      "₹ 3,650",
      "₹ 3,750",
      "₹ 3,850",
      "₹ 3,700"
    ],
    "correct": 3,
    "answer": "₹ 3,700",
    "solution": "Discount amount = ₹1,110 and discount rate = 30% of marked price.\nSo 30% of MP = 1110.\nMP = 1110 ÷ 0.3 = ₹3,700.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 85,
    "question": "S sells an item costing ₹ 37,800 to P with 8% profit. P sells it to Q with a 4% loss. At what price (in ₹) does P sell the item? (Correct to a nearest rupee)",
    "options": [
      "39,919",
      "39,119",
      "39,191",
      "39,911"
    ],
    "correct": 2,
    "answer": "39,191",
    "solution": "S's cost = ₹37,800; S sells to P at 8% profit.\nP's cost = 37800 × 108/100 = ₹40,824.\nP sells to Q at 4% loss.\nQ's price = 40824 × 96/100 = ₹39,191.04 ≈ ₹39,191.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "The marked price of the cupboard is Rs. 15,750, which is 50% above its cost price. It is sold at a discount of 40% What is the profit/loss percentage?",
    "options": [
      "Profit, 10%",
      "Loss, 10%",
      "Loss, 20%",
      "Profit, 20%"
    ],
    "correct": 1,
    "answer": "Loss, 10%",
    "solution": "Marked price = ₹15,750, which is 150% of cost price.\nCP = 15750 ÷ 1.5 = ₹10,500.\nAfter 40% discount, SP = 60% of 15750 = ₹9,450.\nLoss = 10500 − 9450 = ₹1,050.\nLoss% = 1050/10500 × 100 = 10%.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 87,
    "question": "If a man purchases kismis at ₹320 per kg and sells it at ₹6 per 25 grams. then his profit/loss percentage is:",
    "options": [
      "20% loss",
      "25% loss",
      "25% profit",
      "20% profit"
    ],
    "correct": 1,
    "answer": "25% loss",
    "solution": "CP = ₹320 per kg.\nSP = ₹6 per 25 g; 1 kg = 40 × 25 g, so SP = 6 × 40 = ₹240 per kg.\nLoss = 320 − 240 = ₹80 per kg.\nLoss% = 80/320 × 100 = 25%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "The ratio of cost price (CP) and marked price (MP) of an article is 4 : 7. A discount of 20% is given on MP and the shopkeeper made a profit of ₹ 80. Find the CP of the article.",
    "options": [
      "₹ 190",
      "₹ 170",
      "₹ 200",
      "₹ 180"
    ],
    "correct": 2,
    "answer": "₹ 200",
    "solution": "Take CP = 4x and MP = 7x.\nAfter 20% discount, SP = 0.8 × 7x = 5.6x.\nProfit = 5.6x − 4x = 1.6x = 80, so x = 50.\nCP = 4 × 50 = ₹200.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "A shopkeeper marked a product, 5% above the cost price and sold the product for ₹1890 by giving a discount of 10%. The cost price of the product is:",
    "options": [
      "₹ 1,701",
      "₹2,100",
      "₹ 2,000",
      "₹ 2,205"
    ],
    "correct": 2,
    "answer": "₹ 2,000",
    "solution": "Let CP = 100 units; MP is 5% above, i.e. 105 units.\nAfter 10% discount, SP = 0.9 × 105 = 94.5 units.\n94.5 units = ₹1,890, so 1 unit = ₹20.\nCP = 100 units = ₹2,000.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "Mohan purchased trousers for ₹ 765, after a discount of 15% was offered on its marked price. What is the marked price (in ₹) of the trousers?",
    "options": [
      "885",
      "855",
      "900",
      "870"
    ],
    "correct": 2,
    "answer": "900",
    "solution": "Price paid (SP) = ₹765 after a 15% discount on MP.\nSo 85% of MP = 765.\nMP = 765 × 100/85 = ₹900.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "What price should a trandeskman mark on an article which costs him Rs. 153 to gain 20% after allowing a discount of 15%?",
    "options": [
      "Rs. 416",
      "Rs. 116",
      "Rs. 216",
      "Rs. 316"
    ],
    "correct": 2,
    "answer": "Rs. 216",
    "solution": "CP = ₹153, desired gain 20%, discount 15%.\nMP/CP = (100 + 20)/(100 − 15) = 120/85.\nMP = 153 × 120/85 = 153 × 24/17 = ₹216.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "A tailor buy lining clothes for a wholesale mechant and cheats him by using a measurement tape which is 5 cm longer than the normal tape. The tailor offers the customers at cost price while stitching different garments and uses measuring tape, which is 5 cm shorter than normal tape. The gain per cent is:",
    "options": [
      "15%",
      "10 10/25 %",
      "10%",
      "10 10/19 %"
    ],
    "correct": 3,
    "answer": "10 10/19 %",
    "solution": "Buying tape is 5 cm too long, so for the price of 100 cm he gets 105 cm.\nSelling tape is 5 cm short, so he gives 95 cm for the price of 100 cm.\nShortcut for a cm extra on buying and a cm short on selling: gain% = 2a/(100 − a) × 100.\nWith a = 5: gain% = 10/95 × 100 = (105 − 95)/95 × 100 = 1000/95 = 200/19 = 10 10/19 %.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "A bag is listed at Rs. 1,500 and a discount of 20% is offered. if the customer wanted to get the bag at a net price of Rs. 1104, what additional discount must be offered to the customer?",
    "options": [
      "8%",
      "4%",
      "5%",
      "10%"
    ],
    "correct": 0,
    "answer": "8%",
    "solution": "MP of bag = ₹1,500; after 20% discount price = 1500 × 0.8 = ₹1,200.\nCustomer wants to pay ₹1,104.\nExtra discount needed = 1200 − 1104 = ₹96.\nAdditional discount% = 96/1200 × 100 = 8%.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 94,
    "question": "Shobha purchased a saree for Rs. 5,130 after availing of two successive discounts of 10% and 5% What is the marked price of the saree?",
    "options": [
      "Rs.6,000",
      "Rs.5,400",
      "Rs.5,000",
      "Rs.5,200"
    ],
    "correct": 0,
    "answer": "Rs.6,000",
    "solution": "Price after successive discounts of 10% and 5% = ₹5,130.\nMP × 0.90 × 0.95 = 5130.\nMP × 0.855 = 5130.\nMP = 5130 ÷ 0.855 = ₹6,000.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 95,
    "question": "A vendor earns 10% on an investment but loses 10% on another investment. What will be the combined loss or gain if the two investments are in the ratio 1 : 3?",
    "options": [
      "4% loss",
      "5% gain",
      "4% gain",
      "5% loss"
    ],
    "correct": 3,
    "answer": "5% loss",
    "solution": "Investments are in ratio 1 : 3; total = 4 parts.\nProfit on first = 10% of 1 = 0.1.\nLoss on second = 10% of 3 = 0.3.\nNet loss = 0.3 − 0.1 = 0.2.\nLoss% = 0.2/4 × 100 = 5%.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 96,
    "question": "A profit earned by selling an article for ₹1,032 is equal to the loss incurred when the same article is sold for ₹ 648. What should be the selling price of the article if the profit is 30%?",
    "options": [
      "₹ 2520",
      "₹ 1050",
      "₹ 1,092",
      "₹ 998"
    ],
    "correct": 2,
    "answer": "₹ 1,092",
    "solution": "Profit at ₹1,032 equals loss at ₹648, so CP is their average.\nCP = (1032 + 648)/2 = ₹840.\nFor 30% profit, SP = 840 × 1.3.\nSP = 840 + 252 = ₹1,092.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "The price of a certain mobile set is discounted by 10% and the reduced price is then discounted by 10%. This series of successive discounts is equivalent to a single discount of:",
    "options": [
      "17%",
      "16%",
      "19%",
      "18%"
    ],
    "correct": 2,
    "answer": "19%",
    "solution": "Equivalent of two successive discounts a% and b% = a + b − ab/100.\nHere a = b = 10.\nSingle discount = 10 + 10 − 100/100 = 19%.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "A trader allows a 40% discount on his goods, but he loses 30% on them. Find the percentage of the marked price above the cost price.",
    "options": [
      "15 2/3%",
      "15 1/3%",
      "16 2/3%",
      "16 1/3%"
    ],
    "correct": 2,
    "answer": "16 2/3%",
    "solution": "Let CP = 100.\nLoss 30% gives SP = 70.\nDiscount 40% means SP = 60% of MP, so MP = 70/0.6 = 350/3.\nMP is above CP by 350/3 − 100 = 50/3.\nRequired % = 50/3 % = 16 2/3 %.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 99,
    "question": "Catch Cola 300 ML with MRP Rs 20 is displayed in a Hyper Market with an Offer 'BUY 2 GET 1 FREE'. With this offer, the Hyper Market is giving what per cent discount?",
    "options": [
      "50%",
      "33.33%",
      "20%",
      "40%"
    ],
    "correct": 1,
    "answer": "33.33%",
    "solution": "MRP per bottle = ₹20; buy 2 get 1 free.\nCustomer receives 3 items (MRP 3 × 20 = ₹60) but pays for 2 (₹40).\nDiscount = ₹20 on ₹60.\nDiscount% = 20/60 × 100 = 33.33%.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "If a craftsman were to sell a table at ₹1,300, he would lose 35%. To gain 30%, he would sell it for:",
    "options": [
      "₹2,600",
      "₹2,500",
      "₹2,300",
      "₹2,400"
    ],
    "correct": 0,
    "answer": "₹2,600",
    "solution": "At SP ₹1,300 the loss is 35%, so 65% of CP = 1300.\nCP = 1300/0.65 = ₹2,000.\nThe required SP (30% gain) is 130% of CP.\nSP = 1300 × 130/65 = ₹2,600.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 101,
    "question": "Supriya made a profit of 8% by selling a t-shirt after offering a discount of 10%. If the marked price of the t-shirt is Rs. 1,080, then find its cost price (in Rs.) for Supriya.",
    "options": [
      "920",
      "940",
      "880",
      "900"
    ],
    "correct": 3,
    "answer": "900",
    "solution": "Let CP = x; profit 8% gives SP = 1.08x.\nDiscount 10% means SP = 0.9 × MP.\nMP = 1.08x/0.9 = 1.2x.\n1.2x = 1080, so x = ₹900.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 102,
    "question": "The successive discounts of 15% and 20% is equivalent to a single discount of:",
    "options": [
      "25%",
      "28%",
      "32%",
      "35%"
    ],
    "correct": 2,
    "answer": "32%",
    "solution": "Successive discounts 15% and 20%.\nEquivalent = 15 + 20 − (15 × 20)/100.\n= 35 − 3 = 32%.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "Akash bought an old phone for ₹3,450 and spent ₹450 on its repair. He sold it for ₹5,070. His profit percent is:",
    "options": [
      "40%",
      "20%",
      "10%",
      "30%"
    ],
    "correct": 3,
    "answer": "30%",
    "solution": "Total cost = 3450 + 450 = ₹3,900.\nSP = ₹5,070.\nProfit = 5070 − 3900 = ₹1,170.\nProfit% = 1170/3900 × 100 = 30%.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "A merchant advertise 10% off on the items bought from his store. Find the discount got by a customer who bought a bag worth Rs 560, an exercise book worth 190, and a pen worth 145.",
    "options": [
      "59",
      "69.50",
      "65",
      "67.50"
    ],
    "correct": 1,
    "answer": "69.50",
    "solution": "As printed, total = 560 + 190 + 145 = ₹895, giving a discount of ₹89.50, which is not an option.\nThe intended prices are ₹90 for the exercise book and ₹45 for the pen.\nTotal price = 560 + 90 + 45 = ₹695.\nDiscount at 10% = 695 × 10/100 = ₹69.50.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 105,
    "question": "A shopkeeper professes to sell sugar costing 40 Rs/kg at 42 R/kg but gives only 550 grams of sugar in place of 600 grams using the faulty weighing machine. His profit percentage (correct to 2 decimal places) is:",
    "options": [
      "14.54%",
      "15.54%",
      "15.45%",
      "16.45%"
    ],
    "correct": 0,
    "answer": "14.54%",
    "solution": "Cost ₹40/kg, claimed SP ₹42/kg; he gives 550 g in place of 600 g.\nCost of goods given ∝ 40 × 550; money received ∝ 42 × 600.\nCP : SP = 22000 : 25200 = 55 : 63.\nProfit% = (63 − 55)/55 × 100 = 14.54%.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 106,
    "question": "A retailer buys 50 pens at the marked price of 44 pens. If he sells these pens at a discount of 1% on the marked price, what is the profit percent?",
    "options": [
      "10%",
      "12.5%",
      "12%",
      "15%"
    ],
    "correct": 1,
    "answer": "12.5%",
    "solution": "Cost of 50 pens = MP of 44 pens, so CP/MP = 44/50 = 22/25.\nHe sells at 1% discount: MP/CP = (100 + P)/(100 − 1).\n25/22 = (100 + P)/99.\n100 + P = 99 × 25/22 = 112.5.\nProfit = 12.5%.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 107,
    "question": "An item with a marked price of ₹3,800 was sold for ₹3,496, after a discount of y% was offered. What was the value of y?",
    "options": [
      "7.5%",
      "8.5%",
      "8%",
      "7%"
    ],
    "correct": 2,
    "answer": "8%",
    "solution": "MP = ₹3,800 and SP = ₹3,496.\nSP as % of MP = 3496/3800 × 100 = 92%.\nDiscount = 100 − 92 = 8%.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 108,
    "question": "A dishonest dealer announces selling his articles with 22% loss, but uses 35% lighter weights. What is the percentage of his profit or loss?",
    "options": [
      "20% loss",
      "13% profit",
      "13% loss",
      "20% profit"
    ],
    "correct": 3,
    "answer": "20% profit",
    "solution": "Let CP = ₹1 per g; claimed 1 kg, but weight is 35% lighter, so he gives 650 g.\nActual cost = ₹650.\nHe sells at 22% loss on 1 kg: SP = 78% of 1000 = ₹780.\nProfit = 780 − 650 = ₹130.\nProfit% = 130/650 × 100 = 20%.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 109,
    "question": "The first shirt is sold at twice the selling price of the second shirt. The first shirt is sold at 8% profit and the second shirt is sold at a 3% loss. What is the overall percentage profit on the shirts (Rounded off to two decimal place)?",
    "options": [
      "4.86%",
      "4.07%",
      "4.60%",
      "3.86%"
    ],
    "correct": 1,
    "answer": "4.07%",
    "solution": "For CP 100 each: first shirt SP = 108 (8% profit), second SP = 97 (3% loss).\nFirst SP must be twice second SP, so scale: first CP = 100 × 194 = 19400 → SP 20952; second CP = 100 × 108 = 10800 → SP 10476.\nTotal CP = 19400 + 10800 = 30200.\nTotal SP = 20952 + 10476 = 31428.\nProfit% = 1228/30200 × 100 ≈ 4.07%.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 110,
    "question": "If the price item is increased by 70% and then allows a scheme discount of 5% and 20% on this marked price. If price is paid in cash and additional discount of 20% is allowed then what is his gain percentage?",
    "options": [
      "2.25%",
      "4.36%",
      "3.25%",
      "3.36%"
    ],
    "correct": 3,
    "answer": "3.36%",
    "solution": "Let original price (CP) = 100; increased by 70% gives 170.\nDiscounts 5% and 20%: 5 + 20 − 1 = 24% combined.\nCombine 24% with the extra 20%: 24 + 20 − 4.8 = 39.2%.\nSP = 170 × 60.8/100 = 103.36.\nGain% = 103.36 − 100 = 3.36%.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 111,
    "question": "Sukhvir purchased some perishable items for sale but 30% of those items could not be sold and went bad. However, Sukhvir managed to sell the rest of the items at a price that helped him earn an overall profit of 19%. At what percentage above the cost price of each item purchased by Sukhvir did he sell each of the items that did not go bad?",
    "options": [
      "49%",
      "70%",
      "63%",
      "75%"
    ],
    "correct": 1,
    "answer": "70%",
    "solution": "Let 100 items cost ₹1 each, total CP = ₹100.\nOverall profit 19%, so total SP = ₹119.\n30 items go bad, so 70 items fetch ₹119.\nCP of those 70 items = ₹70; profit = 119 − 70 = ₹49.\nMarkup on each item sold = 49/70 × 100 = 70%.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 112,
    "question": "An item with a marked price of ₹1,940 was sold at a discount of 15%. At what price (in ₹) was the item sold?",
    "options": [
      "1659",
      "1639",
      "1649",
      "1654"
    ],
    "correct": 2,
    "answer": "1649",
    "solution": "MP = ₹1,940, discount 15%.\nSP = 1940 × 85/100.\nSP = ₹1,649.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 113,
    "question": "If the marked price is 75% more than the cost price and a discount of 40% is allowed on the marked price, then the percentage profit is:",
    "options": [
      "6%",
      "7%",
      "8%",
      "5%"
    ],
    "correct": 3,
    "answer": "5%",
    "solution": "Let CP = 100x; MP is 75% more = 175x.\nAfter 40% discount, SP = 60% of 175x = 105x.\nProfit = 5x.\nProfit% = 5x/100x × 100 = 5%.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "If the difference between the selling prices of an article at profits of 10% and 7% is ₹6, then the cost price (in ₹) of the article is:",
    "options": [
      "175",
      "150",
      "200",
      "100"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "Let CP = 100x.\nSP at 10% profit − SP at 7% profit = 10x − 7x = 3x.\n3x = 6, so x = 2.\nCP = 100 × 2 = ₹200.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 115,
    "question": "Rakhi purchased a basket, a wallet and a belt. She got discounts of 5%, 8% and 10% on the basket, the wallet and the belt, respectively, on their respective marked prices of ₹80, ₹150 and ₹350. How much amount (in ₹) did she pay in total?",
    "options": [
      "529",
      "51",
      "280",
      "519"
    ],
    "correct": 0,
    "answer": "529",
    "solution": "Basket: 80 × 95/100 = ₹76.\nWallet: 150 × 92/100 = ₹138.\nBelt: 350 × 90/100 = ₹315.\nTotal paid = 76 + 138 + 315 = ₹529.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "Avi sold a house to Bhargav at a gain of 10% and Bhargav sold it to Chetan at a gain of 20%. If Chetan paid ₹2,64,00,000 for it, then at what price must Avi have purchased it?",
    "options": [
      "₹2,00,00,000",
      "₹2,30,00,000",
      "₹2,50,00,000",
      "₹1,75,00,000"
    ],
    "correct": 0,
    "answer": "₹2,00,00,000",
    "solution": "Chetan paid ₹2,64,00,000, which is Bhargav's cost plus 20%.\nBhargav's cost = 26400000 × 100/120 = ₹2,20,00,000.\nThat is Avi's SP at 10% gain.\nAvi's cost = 22000000 × 100/110 = ₹2,00,00,000.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 117,
    "question": "A dealer sells his goods at 10% loss on the cost price but uses 25% less weight. What is his profit percentage?",
    "options": [
      "35%",
      "20%",
      "25%",
      "15%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Let cost of 1000 g = 1000x.\nSelling at 10% loss, he charges 900x for what he calls 1000 g.\nHe actually gives 25% less, i.e. 750 g, costing 750x.\nProfit = 900x − 750x = 150x.\nProfit% = 150x/750x × 100 = 20%.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 118,
    "question": "After deducing a commission of 20%, a DVD set costs ₹9,080. Its marked price is:",
    "options": [
      "Rs. 11,200",
      "Rs. 11,350",
      "Rs. 10,000",
      "Rs. 10,100"
    ],
    "correct": 1,
    "answer": "Rs. 11,350",
    "solution": "After 20% commission (discount), price = ₹9,080.\nSo 80% of MP = 9080.\nMP = 9080 × 100/80 = ₹11,350.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "By selling 42 m of cloth, Vijay gains the selling price of 7 m of cloth. Find the profit percentage.",
    "options": [
      "15%",
      "30%",
      "20%",
      "25%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Let SP of 1 m = ₹1; SP of 42 m = ₹42.\nProfit = SP of 7 m = ₹7.\nCP = 42 − 7 = ₹35.\nProfit% = 7/35 × 100 = 20%.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "Ramesh gives fifteen per cent additional discount along with a discount of 25% on the marked price of a sofa set. If the selling price of the sofa set is ₹12,750, then find the marked price of the sofa set.",
    "options": [
      "₹20,000",
      "₹23,000",
      "₹22,000",
      "₹24,000"
    ],
    "correct": 0,
    "answer": "₹20,000",
    "solution": "Let MP = 100x.\nAfter 25% discount: 75x.\nAfter further 15% discount: 0.85 × 75x = 63.75x.\n63.75x = 12750, so x = 200.\nMP = 100 × 200 = ₹20,000.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 121,
    "question": "A vendor marked the selling price of a table at ₹5,670 after adding 35% profit to its cost price. Since the sale was very low at this price level, he decided to sell the table with 12% profit. Find the new selling price (in ₹).",
    "options": [
      "4,810",
      "4,750",
      "4,704",
      "4,608"
    ],
    "correct": 2,
    "answer": "4,704",
    "solution": "₹5,670 is CP plus 35%, so CP = 5670/1.35 = ₹4,200.\nNew SP at 12% profit = 4200 × 1.12.\nNew SP = ₹4,704.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 122,
    "question": "If a shopkeeper allows a discount of 10% to his customers and still gains 30%, then the marked price of an article which costs ₹450 is:",
    "options": [
      "₹700",
      "₹650",
      "₹500",
      "₹750"
    ],
    "correct": 1,
    "answer": "₹650",
    "solution": "CP = ₹450, profit 30%, discount 10%.\nMP/CP = (100 + 30)/(100 − 10) = 130/90.\nMP = 450 × 130/90 = ₹650.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "The price of a land passing through three hands rises on the whole by 65%. The first and second sellers earned 20% and 25% profit, respectively. Find the profit percentage earned by the third seller.",
    "options": [
      "10%",
      "20%",
      "25%",
      "15%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Let original price = X; final price = 1.65X.\nAfter three sales: X × 1.20 × 1.25 × (1 + P/100) = 1.65X.\n1.5 × (1 + P/100) = 1.65.\n1 + P/100 = 1.1, so P = 10%.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 124,
    "question": "On an item, there is an 18% discount on the marked price of ₹26,000. After giving an additional season's discount, the item is sold at ₹16,000. How much was the season's discount correct upto two places of decimal?",
    "options": [
      "22.45%",
      "24.95%",
      "24.65%",
      "35.25%"
    ],
    "correct": 1,
    "answer": "24.95%",
    "solution": "Price after 18% discount = 26000 × 0.82 = ₹21,320.\nFinal price = ₹16,000.\nSeason's discount = 21320 − 16000 = ₹5,320.\nDiscount% = 5320/21320 × 100 ≈ 24.95%.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 125,
    "question": "The cost price of pulses is 12% less than the selling price. Using a faulty weighing machine, shopkeeper is able to earn 25% profit. How much per cent of the faulty machine shows more weight as compared to the actual weight (Rounded off to the nearest integer)?",
    "options": [
      "13%",
      "15%",
      "10%",
      "14%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Let SP (per true unit) = 100x; CP is 12% less = 88x.\nWith the faulty machine he earns 25% on actual cost: revenue = 1.25 × 88x = 110x.\nSo the machine charges for 110 units' worth while giving 100.\nIt shows (110x − 100x)/100x × 100 = 10% more weight.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 126,
    "question": "What is the difference between a single discount of 35% on ₹700 and two successive discounts of 18% and 12% on the same amount (correct to two places of decimals)?",
    "options": [
      "₹51.20",
      "₹50.12",
      "₹52.10",
      "₹49.80"
    ],
    "correct": 1,
    "answer": "₹50.12",
    "solution": "Single 35% discount on ₹700 = ₹245.\nTwo successive discounts 18% and 12%: 18 + 12 − 216/100 = 27.84%.\nDiscount = 700 × 27.84/100 = ₹194.88.\nDifference = 245 − 194.88 = ₹50.12.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 127,
    "question": "A person sold two cars for ₹60,000 each. On one, he gained 20% while on the other, he lost 20%. Find the percentage of his gain or loss.",
    "options": [
      "Gain 4%",
      "Loss 4%",
      "Loss 2%",
      "No profit and no loss"
    ],
    "correct": 1,
    "answer": "Loss 4%",
    "solution": "Both cars have the same SP, one at 20% gain and one at 20% loss.\nIn such a case there is always a net loss of x²/100 %.\nLoss% = 20²/100 = 400/100 = 4%.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 128,
    "question": "Mihir buys a book for ₹625. However, because of a certain urgency, he sells it for ₹550. Find his loss percentage.",
    "options": [
      "12%",
      "14%",
      "10%",
      "15%"
    ],
    "correct": 0,
    "answer": "12%",
    "solution": "CP = ₹625, SP = ₹550.\nLoss = 625 − 550 = ₹75.\nLoss% = 75/625 × 100 = 12%.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "Rupu's income is 20% more than Madhu's income. Madhu's income is less than Rupu's income by:",
    "options": [
      "17 2/3%",
      "20%",
      "18 2/3%",
      "16 2/3%"
    ],
    "correct": 3,
    "answer": "16 2/3%",
    "solution": "Let Madhu's income = 100; Rupu's = 120.\nMadhu earns 20 less than Rupu.\nRequired % = 20/120 × 100 = 50/3 = 16 2/3 %.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "By selling a table for ₹1,596, Aarav loses 24%. At what price (in ₹) should he sell it to gain 24%?",
    "options": [
      "3196",
      "3024",
      "1979",
      "2604"
    ],
    "correct": 3,
    "answer": "2604",
    "solution": "Loss of 24% means 76% of CP = ₹1,596.\n1% of CP = 1596/76 = ₹21.\nFor 24% gain, SP = 124% of CP = 21 × 124.\nSP = ₹2,604.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 131,
    "question": "An article is sold at a discount of 25% and an additional discount of 28% is allowed on cash payment. If Ramendra purchased the article by paying ₹10,800 in cash, then what was the marked price of the article?",
    "options": [
      "₹19,800",
      "₹20,800",
      "₹20,000",
      "₹18,000"
    ],
    "correct": 2,
    "answer": "₹20,000",
    "solution": "Let MP = x.\nAfter discounts of 25% and 28%: x × 0.75 × 0.72 = 10800.\nx × 0.54 = 10800.\nx = ₹20,000.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "A shopkeeper marked the price as ₹15,000 on an article, and a successive discount of 5%, 10% and 20% was allowed on it. What is the selling price?",
    "options": [
      "₹10,260",
      "₹13,520",
      "₹11,520",
      "₹9,850"
    ],
    "correct": 0,
    "answer": "₹10,260",
    "solution": "Combine 5% and 10%: 5 + 10 − 0.5 = 14.5%.\nCombine 14.5% and 20%: 14.5 + 20 − 2.9 = 31.6%.\nSP = 15000 × (100 − 31.6)/100 = 15000 × 0.684.\nSP = ₹10,260.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "In a store, Arun has two options to buy a mobile phone, either he can pay the full amount of Rs.2,500 or he may buy at an instalment scheme, i.e. Rs.520 in down payment and four equal instalments, rate of interest being charged at 25% p.a. simple interest. Arun buys a mobile phone on the instalment scheme. What is the monthly instalment for Arun?",
    "options": [
      "Rs.510",
      "Rs.530",
      "Rs.550",
      "Rs.520"
    ],
    "correct": 3,
    "answer": "Rs.520",
    "solution": "Amount still owed = 2500 − 520 = ₹1,980, repaid in 4 equal monthly instalments x at 25% p.a. simple interest.\nValue of the debt after 4 months = 1980 + 1980 × 25/100 × 4/12 = 1980 + 165 = ₹2,145.\nInstalments earn interest for 3, 2, 1 and 0 months: total 6 months.\nValue of instalments = 4x + x × 25/100 × 6/12 = 4x + 0.125x = 4.125x.\n4.125x = 2145, so x = ₹520.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 134,
    "question": "Ankita sold three toys. The first toy was sold for ₹1,500 at a profit of 25%; the second toy was sold for ₹2,800 at a loss of 50% and the third toy was sold for ₹3,500 at a profit of 25%. Find her total profit or loss percentage.",
    "options": [
      "15.25% loss",
      "15.25% profit",
      "18.75% profit",
      "18.75% loss"
    ],
    "correct": 3,
    "answer": "18.75% loss",
    "solution": "Case I: CP = 1500 × 100/125 = Rs 1200\nCase II: CP = 2800 × 100/50 = Rs 5600\nCase III: CP = 3500 × 100/125 = Rs 2800\nTotal SP = 1500 + 2800 + 3500 = Rs 7800; total CP = 1200 + 5600 + 2800 = Rs 9600\nCP > SP, so loss = 1800\nLoss% = 1800/9600 × 100 = 18.75%",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 135,
    "question": "A shopkeeper sells sugar at ₹40 per kg, which he purchased at ₹36 per kg. His weighing machine is faulty and it weighs only 800 gm while selling. His percentage profit (correct to 2 decimal places) is:",
    "options": [
      "37.58%",
      "40%",
      "39.28%",
      "38.89%"
    ],
    "correct": 3,
    "answer": "38.89%",
    "solution": "He sells 800 g at the price of 1000 g = Rs 40\nCP of 1000 g = Rs 36, so CP of 800 g = 36 × 800/1000 = Rs 28.8\nProfit on 800 g = 40 - 28.8 = Rs 11.2\nProfit% = 11.2/28.8 × 100 = 38.89%",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 136,
    "question": "A shopkeeper increases the cost price of an item by 50% and offers a discount of 40% on this marked price. What is his loss percentage?",
    "options": [
      "15%",
      "20%",
      "10%",
      "5%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Let CP = 100; marked price = 150 (50% above CP)\nDiscount 40%, so SP = 150 × 60/100 = 90\nSP < CP by 10\nResult = 10/100 × 100 = 10% (a loss of 10%)",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "An item with a marked price of ₹z was sold for ₹6,622, after a discount of 12% was offered. What was the value of z?",
    "options": [
      "₹7,425",
      "₹7,500",
      "₹7,525",
      "₹7,575"
    ],
    "correct": 2,
    "answer": "₹7,525",
    "solution": "SP = MP × (100 - discount)/100\n6622 = z × 88/100\nz = 6622 × 100/88 = ₹7,525",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 138,
    "question": "Mahesh agreed to sell rice with 24% loss, as the rice got rotten. However, he cheated customers and gave only 19 gm of rice in place of 50 gm of rice. What is the percentage of his profit or loss?",
    "options": [
      "100% loss",
      "100%/3 loss",
      "100%/3 profit",
      "100% profit"
    ],
    "correct": 3,
    "answer": "100% profit",
    "solution": "Let CP of 50 g rice = 25 units; at 24% loss, SP = 19 units\nHe gives only 19 g but charges for 50 g\nCP of goods given ∝ 25 × 19, SP received ∝ 19 × 50\nProfit = 19 × 50 - 25 × 19 = 25 × 19\nProfit% = (25 × 19)/(25 × 19) × 100 = 100%",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 139,
    "question": "A can do 1/5 of a piece of work in 20 days, B can do 30% of the same work in 36 days, while C can do 80% of the same work in 160 days. B and C together started and worked for x days. After x days B left the work, and A joined C and both completed the remaining work in (x - 41) days. If the ratio between the work done by (B + C) together to the work done by (A + C) together is 19 : 6, then what fraction of the same work can be completed by C alone in 2x days?",
    "options": [
      "57/100",
      "13/25",
      "19/25",
      "6/25"
    ],
    "correct": 0,
    "answer": "57/100",
    "solution": "A alone: 20 × 5 = 100 days; B alone: 36 × 10/3 = 120 days; C alone: 160 × 10/8 = 200 days\nTotal work = LCM(100, 120, 200) = 600; efficiencies A = 6, B = 5, C = 3\n(B + C) work x days, then (A + C) work (x - 41) days to finish: 8x + 9(x - 41) = 600\n17x = 969, so x = 57\nC alone in 2x = 114 days does 114 × 3 = 342 units\nFraction = 342/600 = 57/100",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 140,
    "question": "A shopkeeper allows a discount of 15% on an article and still makes a profit of 20%. What does the shopkeeper pay for an article whose marked price is ₹7,200?",
    "options": [
      "₹6,120",
      "₹5,120",
      "₹6,100",
      "₹5,100"
    ],
    "correct": 3,
    "answer": "₹5,100",
    "solution": "CP/MP = (100 - D)/(100 + P)\nCP/7200 = 85/120\nCP = 7200 × 85/120 = ₹5,100",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 141,
    "question": "A vendor bought a book marked at ₹850 at successive discounts of 20% and 10%, respectively. He spent ₹55 on transport and sold the book for ₹980. What will be his profit percentage (rounded off to 2 decimal places)?",
    "options": [
      "45.65%",
      "45.25%",
      "50.65%",
      "46.93%"
    ],
    "correct": 3,
    "answer": "46.93%",
    "solution": "Price after discounts = 850 × 0.8 × 0.9 = ₹612\nTotal cost = 612 + 55 (transport) = ₹667\nProfit = 980 - 667 = ₹313\nProfit% = 313/667 × 100 ≈ 46.93%",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 142,
    "question": "Mayur sold a watch at a profit of 7%. If he had sold it for ₹1,329 more, he would have gained 57%. Find the cost price (in ₹) of the watch.",
    "options": [
      "2580",
      "2658",
      "2420",
      "2856"
    ],
    "correct": 1,
    "answer": "2658",
    "solution": "Extra ₹1,329 raises profit from 7% to 57%\n50% of CP = ₹1,329\nCP = 1329 × 2 = ₹2,658",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 143,
    "question": "The price of a treadmill is marked at ₹1,250. A shopkeeper earns a profit of 14% after allowing a discount of 14% on the marked price. Find the cost price (to the nearest rupee) of the treadmill.",
    "options": [
      "₹845",
      "₹840",
      "₹1,043",
      "₹943"
    ],
    "correct": 3,
    "answer": "₹943",
    "solution": "CP/MP = (100 - D)/(100 + P) = 86/114\nCP = 1250 × 86/114\nCP = 107500/114 ≈ ₹943",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "Aditya sold article X at a profit of 23% and article Y at a loss of 13%. He earned a profit of ₹180 in the entire transaction. If article X costs ₹90 less than article Y, then what is the price of article Y (in ₹)?",
    "options": [
      "2,100",
      "2,007",
      "2,020",
      "2,050"
    ],
    "correct": 1,
    "answer": "2,007",
    "solution": "Let CP of Y = y, so CP of X = y - 90\nNet profit: 0.23(y - 90) - 0.13y = 180\n0.10y - 20.7 = 180\n0.1y = 200.7, so y = ₹2,007",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 145,
    "question": "A shopkeeper earns 20% profit on his goods. He lost 20% of his goods during a theft. What is his profit or loss percent?",
    "options": [
      "4% loss",
      "4% gain",
      "6% gain",
      "6% loss"
    ],
    "correct": 0,
    "answer": "4% loss",
    "solution": "Effects +20% (profit) and -20% (goods lost)\nNet % = 20 - 20 + (20 × -20)/100 = -4%\nNegative sign means a loss of 4%",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 146,
    "question": "Manny bought an AC for ₹12000 and paid ₹400 for transportation. Then he sold it for ₹14000. Find his profit%.",
    "options": [
      "12.90%",
      "13.1%",
      "13%",
      "12.80%"
    ],
    "correct": 0,
    "answer": "12.90%",
    "solution": "Total cost = 12000 + 400 = ₹12,400\nProfit = 14000 - 12400 = ₹1,600\nProfit% = 1600/12400 × 100 ≈ 12.90%",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 147,
    "question": "The cost price of the box of pens is Rs.400. The shopkeeper gave 10% of discount on the cost price. What will be the selling price?",
    "options": [
      "Rs. 300",
      "Rs. 360",
      "Rs. 350",
      "Rs. 380"
    ],
    "correct": 1,
    "answer": "Rs. 360",
    "solution": "SP = 400 × (100 - 10)/100\nSP = 4 × 90 = Rs 360",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 148,
    "question": "A person sold an article at a loss of 4%. Had he sold it at a gain of 1%, he would have received Rs.42.5 more. To gain 18%, what must be his selling price?",
    "options": [
      "Rs. 756",
      "Rs.900",
      "Rs.1003",
      "Rs. 850"
    ],
    "correct": 2,
    "answer": "Rs.1003",
    "solution": "Let CP = 100x; SP at 4% loss = 96x, SP at 1% gain = 101x\n101x - 96x = 42.5, so x = 8.5\nCP = 850\nSP for 18% gain = 850 × 1.18 = Rs 1003",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "Successive discount of 15% and 35% is equivalent to a single discount of:",
    "options": [
      "42.28%",
      "12.5%",
      "44.75%",
      "33.33%"
    ],
    "correct": 2,
    "answer": "44.75%",
    "solution": "Equivalent of successive discounts a and b = a + b - ab/100\n= 35 + 15 - (35 × 15)/100\n= 50 - 5.25 = 44.75%",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 150,
    "question": "A man buys 21 mangoes for a rupee. How many mangoes had he sold for a rupee so that there is a loss of 30 percent?",
    "options": [
      "30",
      "40",
      "35",
      "25"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "CP of 21 mangoes = Re 1; for a 30% loss, SP of 21 mangoes = Re 0.70\nSo Re 1 buys (sells) 21/0.7 mangoes\n21/0.7 = 30 mangoes for a rupee",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 151,
    "question": "The marked price of a mobile phone was ₹10,000. The shop owner offered a 10% discount, but on further request by the customer, he sold it at ₹8500 after giving a cash discount. How much is this cash discount in percentage (up to 2 decimal places)?",
    "options": [
      "6.25%",
      "5.25%",
      "6.65%",
      "5.56%"
    ],
    "correct": 3,
    "answer": "5.56%",
    "solution": "After 10% discount: 10000 × 0.9 = ₹9,000\nLet second discount = x%: 9000 × (100 - x)/100 = 8500\n100 - x = 850/9\nx = 50/9 ≈ 5.56%",
    "exam": "GD Con - 16 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 152,
    "question": "A retailer announces a discount of 40% for selling a food processor marked at ₹86,000. The cost price of the food processor is 60% below the marked price. He offers a further discount of 10% if the buyer presents his membership card of the retailer's store. The profit of the retailer with the membership card scheme is what percentage of the profit of the retailer without the membership card scheme?",
    "options": [
      "70%",
      "67%",
      "82%",
      "73%"
    ],
    "correct": 0,
    "answer": "70%",
    "solution": "CP = 86000 × 40/100 = 34,400\nAfter 40% discount: 86000 × 0.6 = 51,600; profit without card = 51600 - 34400 = 17,200\nWith extra 10% card discount: 51600 × 0.9 = 46,440; profit = 46440 - 34400 = 12,040\n12040 = 17200 × x/100\nx = 70%",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 153,
    "question": "An article marked at ₹2,000 is sold with two successive discounts of 20% and 10%. Find the selling price.",
    "options": [
      "₹1,640",
      "₹1,540",
      "₹1,240",
      "₹1,440"
    ],
    "correct": 3,
    "answer": "₹1,440",
    "solution": "SP = 2000 × 80/100 × 90/100\n= 1600 × 0.9 = ₹1,440",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "A dealer buys 50 chairs for ₹50,000 but 20 of them are damaged. He decides to sell each of the damaged chairs at 3/4th of the selling price of a normal chair. What should be the selling price of the normal chair so that he may make a profit of 35% on the whole transaction?",
    "options": [
      "₹1,125",
      "₹5,000",
      "₹6,750",
      "₹1,500"
    ],
    "correct": 3,
    "answer": "₹1,500",
    "solution": "Required total SP = 50000 × 135/100 = ₹67,500\nLet normal chair price = x; 20 damaged sell at 3x/4 each = 15x\n30 good chairs = 30x\n15x + 30x = 45x = 67500\nx = ₹1,500",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 155,
    "question": "A dealer professes to sell his goods at cost price. If by using false weights he gain 5 5/19 %, then find the error in weight of 1 kg.",
    "options": [
      "50 g",
      "55g",
      "45 g",
      "60 g"
    ],
    "correct": 0,
    "answer": "50 g",
    "solution": "Let the error be x g per kg, so he gives 1000 - x g\nGain% = x/(1000 - x) × 100 = 5 5/19 = 100/19\nx/(1000 - x) = 1/19\n19x = 1000 - x, so 20x = 1000\nx = 50 g",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 156,
    "question": "15% of the marked price of an item is equal to 25% of its cost price. If a discount of 25% is given on the sale of the item, then what will be the profit percentage?",
    "options": [
      "22.5%",
      "20%",
      "17.5%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "15% of MP = 25% of CP, so MP/CP = 25/15 = 5/3\nLet MP = 100x, CP = 60x\nSP after 25% discount = 75x\nProfit = 75x - 60x = 15x\nProfit% = 15x/60x × 100 = 25%",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 157,
    "question": "Vinay purchased two bottles for a total of ₹100, and he sells these two bottles at the rate of ₹100 per bottle. What is the overall profit percentage that Vinay had on selling the two bottles?",
    "options": [
      "50%",
      "100%",
      "200%",
      "80%"
    ],
    "correct": 1,
    "answer": "100%",
    "solution": "CP = Rs 100, SP = Rs 200\nProfit = 200 - 100 = Rs 100\nProfit% = 100/100 × 100 = 100%",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "The selling price of a desktop is 9 times of the profit earned on selling this desktop. What is the profit percentage?",
    "options": [
      "10%",
      "12.5%",
      "11.11%",
      "8.33%"
    ],
    "correct": 1,
    "answer": "12.5%",
    "solution": "SP = 9 × (SP - CP)\nSP = 9SP - 9CP, so 9CP = 8SP\nCP : SP = 8 : 9; let CP = 8x, SP = 9x\nProfit = x\nProfit% = x/8x × 100 = 12.5%",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "On selling 15 balls for ₹450, there is a loss equal to the cost price of 5 balls. The cost price of a ball is:",
    "options": [
      "₹23",
      "₹54",
      "₹45",
      "₹32"
    ],
    "correct": 2,
    "answer": "₹45",
    "solution": "Let CP of one ball = x\nCP of 15 balls = 15x; loss = CP of 5 balls = 5x\nSP = 15x - 5x = 10x = 450\nx = ₹45",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 160,
    "question": "The ratio of the cost price and the selling price is 5 : 3. What is the loss percentage?",
    "options": [
      "35%",
      "40%",
      "25%",
      "30%"
    ],
    "correct": 1,
    "answer": "40%",
    "solution": "CP : SP = 5 : 3; let CP = 5x, SP = 3x\nLoss = 2x\nLoss% = 2x/5x × 100 = 40%",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "Nalini purchased 20 dozen of apples at Rs. 48 per dozen. She sold 8 dozen of them at 10% profit and the remaining 12 dozen at 20% profit. What is the overall profit percentage gained in this transaction?",
    "options": [
      "10%",
      "45%",
      "16%",
      "22%"
    ],
    "correct": 2,
    "answer": "16%",
    "solution": "Total CP = 20 × 48 = Rs 960\n8 dozen: CP 384, SP = 384 × 1.10 = 422.4\n12 dozen: CP 576, SP = 576 × 1.20 = 691.2\nTotal SP = 1113.6; profit = 153.6\nProfit% = 153.6/960 × 100 = 16%",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 162,
    "question": "When a watch is sold at 7/11 of the marked price, there is a loss of 20%. What is the ratio of the marked price to the cost price of this watch?",
    "options": [
      "44 : 35",
      "31 : 25",
      "41 : 25",
      "38 : 35"
    ],
    "correct": 0,
    "answer": "44 : 35",
    "solution": "Let MP = 110x; SP = 7/11 × 110x = 70x\nLoss 20%, so CP = 70x × 100/80 = 87.5x\nMP : CP = 110x : 87.5x\n= 44 : 35",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "Kapila bought 100 frocks at the rate of Rs. 320 each. Travel expenditure was Rs. 1000. If she increased the price of the frock by Rs 1.50 each and labor expenditure was Rs. 500 and she wants to make a profit of 10%, then what will be the selling price of each frock?",
    "options": [
      "₹385.45",
      "₹370.15",
      "₹390.80",
      "₹336.50"
    ],
    "correct": 1,
    "answer": "₹370.15",
    "solution": "Cost of frocks = 320 × 100 = ₹32,000\nAdd travel ₹1,000 and labour ₹500: total = ₹33,500\nCost per frock = 33500/100 = ₹335\nRaised by ₹1.50: ₹336.50\nFor 10% profit: 336.50 × 110/100 = ₹370.15",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "Ritika bought each set of 10 shirts at Rs. 8000 and sold at Rs. 9000 for each set of 12 shirts. Find out the profit or loss percentage.",
    "options": [
      "7% Profit",
      "7.25% Profit",
      "8% Loss",
      "6.25% Loss"
    ],
    "correct": 3,
    "answer": "6.25% Loss",
    "solution": "CP of 1 shirt = 8000/10 = Rs 800\nSP of 1 shirt = 9000/12 = Rs 750\nLoss = 50\nLoss% = 50/800 × 100 = 6.25%",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 165,
    "question": "The cost prices of a table and a chair are ₹400 and ₹1,200. respectively. The table and the chair are sold at a profit of 50% and 20% respectively. What is the overall profit percentage gained?",
    "options": [
      "24.5%",
      "22.5%",
      "27.5%",
      "23.5%"
    ],
    "correct": 2,
    "answer": "27.5%",
    "solution": "Table: CP 400, SP at 50% profit = 600\nChair: CP 1200, SP at 20% profit = 1440\nTotal SP = 2040, total CP = 1600\nProfit% = 440/1600 × 100 = 27.5%",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 166,
    "question": "By selling an article for ₹1,200, a shopkeeper suffered a loss of 20%. What was the cost price of that article?",
    "options": [
      "₹1,500",
      "₹1,020",
      "₹1,000",
      "₹1,180"
    ],
    "correct": 0,
    "answer": "₹1,500",
    "solution": "Let CP = x; at 20% loss, SP = 80% of x\n0.8x = 1200\nx = 1200 × 100/80 = ₹1,500",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "While purchasing an item costing ₹600, Rashi had to pay sales tax at 5%. What amount did Rashi have to pay as sales tax?",
    "options": [
      "₹30",
      "₹60",
      "₹45",
      "₹15"
    ],
    "correct": 0,
    "answer": "₹30",
    "solution": "Sales tax = 5% of the sale amount ₹600\n= 5/100 × 600 = ₹30",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 168,
    "question": "The marked price of an article is ₹20,000, and while selling, the shopkeeper offers two successive discounts of 12% and d%. If the selling price of the article is ₹16,720, then what is the value of d?",
    "options": [
      "8",
      "10",
      "4",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "SP = MP × (100 - D1)/100 × (100 - D2)/100\n16720 = 20000 × 88/100 × (100 - x)/100\n16720 = 176 × (100 - x)\n100 - x = 95\nx = 5%",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 169,
    "question": "If a person purchases an item at ₹3,000 and he sells it at 10% profit, then find the selling price of the item.",
    "options": [
      "₹3,100",
      "₹3,200",
      "₹3,400",
      "₹3,300"
    ],
    "correct": 3,
    "answer": "₹3,300",
    "solution": "SP = CP × (100 + profit%)/100\n= 3000 × 110/100\n= ₹3,300",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "Vijay sold a watch at a loss of 50%. If the loss is ₹2,400, then what is the selling price of the watch?",
    "options": [
      "₹3,600",
      "₹2,400",
      "₹4,800",
      "₹1,200"
    ],
    "correct": 1,
    "answer": "₹2,400",
    "solution": "Let CP = x; at 50% loss, SP = x/2\nLoss = x - x/2 = x/2 = 2400\nx = 4800\nSP = 4800/2 = ₹2,400",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 171,
    "question": "A merchant bought 60 sheep at ₹120 per sheep. He sold 40 of them at ₹150 each. Another 10 of the sheep died. What should be the selling price of the remaining sheep, if he wants a total profit of ₹800?",
    "options": [
      "₹150",
      "₹180",
      "₹250",
      "₹200"
    ],
    "correct": 3,
    "answer": "₹200",
    "solution": "CP of 60 sheep = 60 × 120 = ₹7,200\nRequired SP = 7200 + 800 = ₹8,000\nSP of 40 sheep = 40 × 150 = ₹6,000\nRemaining 10 sheep must fetch 8000 - 6000 = ₹2,000\nPrice per sheep = 2000/10 = ₹200",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 172,
    "question": "By selling 120 mangoes, a shopkeeper gains the selling price of 20 mangoes. Find his profit percentage.",
    "options": [
      "20%",
      "25%",
      "10%",
      "12%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Let SP of each mango = Re 1, so SP of 120 = Rs 120\nProfit = SP of 20 mangoes = Rs 20\nCP of 120 = 120 - 20 = Rs 100\nProfit% = 20/100 × 100 = 20%",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 173,
    "question": "A person bought an article and sold it at a loss of 15%. If he would have sold it for ₹50 more, he could have gained 10%. What was the original cost price of the article?",
    "options": [
      "₹260",
      "₹280",
      "₹160",
      "₹200"
    ],
    "correct": 3,
    "answer": "₹200",
    "solution": "Let CP = 100x; SP at 15% loss = 85x, SP at 10% gain = 110x\n110x - 85x = 25x = 50\nx = 2\nCP = 100 × 2 = ₹200",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 174,
    "question": "A dealer bought an item at a discount of 10% on its original price. He sold it for an amount 35% more than the original price. What percentage of profit did he get?",
    "options": [
      "42.5%",
      "50%",
      "62.5%",
      "57.5%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "Let original price = 100\nCP = 10% less = 90; SP = 35% more = 135\nProfit = 135 - 90 = 45\nProfit% = 45/90 × 100 = 50%",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 175,
    "question": "40 chairs are bought at the marked price of 36 chairs. If these 40 chairs are sold after giving a discount of 1%, then find the profit percentage?",
    "options": [
      "7.25%",
      "5%",
      "12.5%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "Let MP of one chair = x; MP of 40 chairs = 40x\nCP of 40 chairs = MP of 36 chairs = 36x\nSP of 40 chairs after 1% discount = 40x × 0.99 = 39.6x\nProfit = 39.6x - 36x = 3.6x\nProfit% = 3.6x/36x × 100 = 10%",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 176,
    "question": "On selling 18 pens at ₹660, there is a profit equal to the cost price of 4 pens. What is the cost price of one pen (in ₹)?",
    "options": [
      "33",
      "45",
      "30",
      "22"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "SP of 18 pens = 660, so SP of one pen = 110/3\nProfit on 18 pens = CP of 4 pens: 18(sp - cp) = 4cp\n18sp = 22cp, so 9sp = 11cp\n9 × 110/3 = 330 = 11cp\ncp = 30",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 177,
    "question": "Vishal and Param each sold their article at ₹1,818 but Vishal incurred a loss of 10%, while Param gained by 1%. What is the ratio of the cost price of Vishal's article to that of Param's article?",
    "options": [
      "101:90",
      "3:4",
      "85:89",
      "81:75"
    ],
    "correct": 0,
    "answer": "101:90",
    "solution": "Vishal (10% loss): CP = 1818 × 100/90 = 2020\nParam (1% gain): CP = 1818 × 100/101 = 1800\nRatio = 2020 : 1800\n= 101 : 90",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 178,
    "question": "The selling price of a plate is 140% of its cost price. What will be the profit percentage?",
    "options": [
      "35%",
      "28.57%",
      "40%",
      "25%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Let CP = x; SP = 140% of x = 1.4x\nProfit = 1.4x - x = 0.4x\nProfit% = 0.4x/x × 100 = 40%",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 179,
    "question": "The marked price of a pen is 25% more than its cost price. The pen is sold for ₹220 after a discount of ₹30. What is the profit percentage?",
    "options": [
      "10%",
      "15%",
      "20%",
      "17.5%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Let CP = x; marked price = 1.25x.\nSP = 1.25x - 30 = 220, so 1.25x = 250 and x = 200.\nProfit = 220 - 200 = 20.\nProfit% = 20/200 × 100 = 10%.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 180,
    "question": "The ratio of the selling price to the cost price of a computer is 7:5. What is the profit percentage?",
    "options": [
      "60%",
      "10%",
      "40%",
      "20%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Take SP = 7y and CP = 5y.\nProfit = 7y - 5y = 2y.\nProfit% = 2y/5y × 100 = 40%.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "A shopkeeper offers two successive discounts of 15% and 20% on an article and is still able to earn a 70% profit. If he offers a single discount of 30%, what will his profit percentage be?",
    "options": [
      "70%",
      "75%",
      "65%",
      "50%"
    ],
    "correct": 1,
    "answer": "75%",
    "solution": "Let MRP = 100.\nAfter successive discounts of 15% and 20%: SP = 100 × 0.85 × 0.80 = 68.\nThis gives 70% profit, so CP = 68/1.70 = 40.\nWith a single 30% discount, SP = 70.\nNew profit% = (70 - 40)/40 × 100 = 75%.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 182,
    "question": "A mobile phone is sold at a profit of 80%. The nominal profit is approximate what percentage of the selling price of the mobile phone?",
    "options": [
      "33.33%",
      "28.56%",
      "44.44%",
      "36.66%"
    ],
    "correct": 2,
    "answer": "44.44%",
    "solution": "Let CP = 100; with 80% profit, SP = 180.\nProfit = 180 - 100 = 80.\nProfit as a percentage of SP = 80/180 × 100 = 44.44% (approx.).",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "The cost price of two fans is the same. One fan is sold at a loss of 20% and the other fan is sold at loss of 60%. What will be the overall loss percentage?",
    "options": [
      "40%",
      "38%",
      "25%",
      "35%"
    ],
    "correct": 0,
    "answer": "40%",
    "solution": "Let each fan cost 100; total CP = 200.\nSP at 20% loss = 80; SP at 60% loss = 40; total SP = 120.\nLoss = 200 - 120 = 80.\nLoss% = 80/200 × 100 = 40%.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 184,
    "question": "David purchased an item and marked his price up by 10%. He sold the same item by giving a discount of 5% and he made a profit ₹12.87. What is the actual cost price of the item?",
    "options": [
      "₹220",
      "₹280",
      "₹286",
      "₹256"
    ],
    "correct": 2,
    "answer": "₹286",
    "solution": "Let CP = 100x; marked price = 110x.\nSP after 5% discount = 0.95 × 110x = 104.5x.\nProfit = 4.5x = 12.87, so x = 2.86.\nCP = 100 × 2.86 = Rs 286.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 185,
    "question": "Anil buys a motorcycle for ₹84,000 and sells it at a loss of 12%. What is the selling price of the motorcycle?",
    "options": [
      "₹80,000",
      "₹68,852",
      "₹78,520",
      "₹73,920"
    ],
    "correct": 3,
    "answer": "₹73,920",
    "solution": "CP = 84000, loss = 12%.\nSP = 84000 × 88/100.\nSP = 73,920.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 186,
    "question": "In what ratio, should rice at ₹60 per kg be mixed with rice at ₹42 per kg such that by selling the mixture at ₹56 per kg there is a gain of 12%?",
    "options": [
      "4 : 5",
      "6 : 7",
      "2 : 3",
      "2 : 5"
    ],
    "correct": 0,
    "answer": "4 : 5",
    "solution": "Mixture sold at 56 with 12% profit, so its cost = 56/1.12 = 50 per kg.\nBy alligation with costs 60 and 42 around mean 50:\nRice 1 share = 50 - 42 = 8; Rice 2 share = 60 - 50 = 10.\nRatio = 8 : 10 = 4 : 5.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 187,
    "question": "The marked price of an item is 25% more than its selling price. The selling price of the same item is 20% more than its cost price. The market price of that item is what percentage more than its cost price?",
    "options": [
      "45%",
      "35%",
      "50%",
      "40%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "Let CP = C; SP = 1.2C.\nMarked price is 25% above SP: MP = 1.25 × 1.2C = 1.5C.\nIncrease over CP = 1.5C - C = 0.5C.\nPercentage = 0.5C/C × 100 = 50%.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "A retailer buys a used laptop for ₹22,500. His overhead expenses are ₹1,500. He sells the laptop for ₹30,000. The profit percentage of the retailer is:",
    "options": [
      "50%",
      "25%",
      "10%",
      "52%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "SP = 30,000 and CP = 24,000.\nProfit = 30,000 - 24,000 = 6,000.\nProfit% = 6,000/24,000 × 100 = 25%.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 189,
    "question": "A shopkeeper marks up his price by 12% and then allows a 12% discount. What is his profit or loss percentage?",
    "options": [
      "1.44% loss",
      "1.2% profit",
      "6% profit",
      "4% loss"
    ],
    "correct": 0,
    "answer": "1.44% loss",
    "solution": "Let CP = 100; marked up 12%, MP = 112.\nAfter 12% discount, SP = 112 × 0.88 = 98.56.\nLoss = 100 - 98.56 = 1.44.\nLoss% = 1.44% (loss).",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 190,
    "question": "The cost price of a chair is three times of the profit earned on selling the chair. What is the approximate profit percentage gained through the sale?",
    "options": [
      "45%",
      "33.33%",
      "25%",
      "20%"
    ],
    "correct": 1,
    "answer": "33.33%",
    "solution": "Let profit = P; then CP = 3P.\nSP = CP + P = 4P.\nProfit% = P/3P × 100 = 33.33%.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 191,
    "question": "The marked price of a cup is 20% more than its cost price. What can be the maximum discount given while selling the cup so that there is no loss incurred? [Give your answer correct to 2 decimal place.]",
    "options": [
      "14.28%",
      "14.4%",
      "16.67%",
      "20%"
    ],
    "correct": 2,
    "answer": "16.67%",
    "solution": "Let CP = 100; MP = 120.\nNo profit, no loss means SP = CP = 100.\nDiscount = 120 - 100 = 20.\nDiscount% = 20/120 × 100 = 16.67%.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 192,
    "question": "What is the difference between a discount of 35% and two successive discounts of 30% and 5% on a bill on ₹10,00,000?",
    "options": [
      "₹15,500",
      "₹15,000",
      "₹14,000",
      "₹16,500"
    ],
    "correct": 1,
    "answer": "₹15,000",
    "solution": "Single discount of 35% on 10,00,000 = 3,50,000.\nSuccessive 30% and 5% is equivalent to 30 + 5 - (30 × 5)/100 = 33.5%.\nThat discount = 33.5% of 10,00,000 = 3,35,000.\nDifference = 3,50,000 - 3,35,000 = 15,000.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 193,
    "question": "The profit earned when a painting is sold for ₹1,200 is 15 times the loss incurred when it is sold for ₹240. At what price should the painting be sold to make a profit of 40%?",
    "options": [
      "₹300",
      "₹480",
      "₹420",
      "₹360"
    ],
    "correct": 2,
    "answer": "₹420",
    "solution": "Let CP = x. Profit at 1200 is 15 times the loss at 240.\n1200 - x = 15(x - 240).\n1200 - x = 15x - 3600, so 16x = 4800 and x = 300.\nFor 40% profit, SP = 300 × 1.4 = 420.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 194,
    "question": "The cost price of a notebook is ₹120. It is sold at a profit of 40%. What is the nominal profit made on the sale of each notebook?",
    "options": [
      "₹36",
      "₹48",
      "₹24",
      "₹40"
    ],
    "correct": 1,
    "answer": "₹48",
    "solution": "CP of a notebook = 120.\nProfit at 40% = 0.4 × 120.\nProfit = 48 per notebook.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 195,
    "question": "An article was sold for Rs. 2100 at a profit of 25%. What is its cost price?",
    "options": [
      "Rs. 1,620",
      "Rs. 1,640",
      "Rs. 1,660",
      "Rs. 1,680"
    ],
    "correct": 3,
    "answer": "Rs. 1,680",
    "solution": "SP = 2100 at 25% profit, so SP = 125% of CP.\nCP = 2100 × 100/125.\nCP = 1680.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "Ritesh sold a pen for Rs. 36 with a profit of 20%. If it were sold for Rs. 33, then what could be the percentage of profit or loss?",
    "options": [
      "10% Profit",
      "15% Profit",
      "12% Loss",
      "18% Loss"
    ],
    "correct": 0,
    "answer": "10% Profit",
    "solution": "At SP = 36 the profit is 20%, so 36 = 120% of CP.\nCP = 36 × 100/120 = 30.\nNew SP = 33, profit = 3.\nProfit% = 3/30 × 100 = 10% profit.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 197,
    "question": "A shop keeper purchased 10 kg of rice and 20 kg of sugar at Rs.75 and Rs. 85 per kg respectively. On selling, he gained 20% on rice and 10% on sugar. What was the total sale price?",
    "options": [
      "Rs. 2,695",
      "Rs. 2,770",
      "Rs. 2,800",
      "Rs. 2,750"
    ],
    "correct": 1,
    "answer": "Rs. 2,770",
    "solution": "Rice: 10 kg at 75 per kg, 20% gain: SP = 75 × 1.2 × 10 = 900.\nSugar: 20 kg at 85 per kg, 10% gain: SP = 85 × 1.1 × 20 = 1870.\nTotal SP = 900 + 1870 = 2770.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 200,
    "question": "A trader bought 10 kg of tea at Rs.400 per kg. He sold half the quantity at 20% loss and remaining at 10% profit. What was his net profit or loss in percentage?",
    "options": [
      "5% loss",
      "5% gain",
      "10% loss",
      "10% gain"
    ],
    "correct": 0,
    "answer": "5% loss",
    "solution": "Total CP = 10 kg × 400 = 4000.\nHalf (5 kg) at 20% loss: 320 per kg, SP = 1600.\nOther 5 kg at 10% profit: 440 per kg, SP = 2200.\nTotal SP = 3800, loss = 200.\nLoss% = 200/4000 × 100 = 5% loss.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
