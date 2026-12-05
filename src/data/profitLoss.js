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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "Find the gain percentage, given that Priya sold her scooter for ₹42564 gaining 1/6th of the selling price.",
    "options": [
      "15%",
      "20%",
      "30%",
      "40%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Gain = 1/6 × 42564 = 7094\nCP = 42564 − 7094 = 35470\nGain % = 7094 ÷ 35470 × 100 = 20%",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "If, on a marked price, the difference between selling prices with a discount of 65% and with two successive discounts of 30% and 40% is ₹105, then the marked price (in ₹) is:",
    "options": [
      "1,500",
      "1,050",
      "1,650",
      "1,320"
    ],
    "correct": 0,
    "answer": "1,500",
    "solution": "Single 65% discount: SP = 0.35M\nSuccessive 30% and 40%: SP = 0.7 × 0.6 × M = 0.42M\n0.07M = 105, so M = 1500",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 203,
    "question": "Ramesh purchased some items from a dealer on 19 November 2019. The bill generated was for ₹5,480. He had also purchased some items on 10 November 2019 having the bill value of ₹9,800. He cleared both the bills this time and paid the total amount in cash. If the dealer gives a scheme of 2% discount on the payments done within 10 days and 5% for the payments made in cash at the time of purchase, then find the amount paid by Ramesh on 19 November 2019.",
    "options": [
      "₹14,850",
      "₹14,950",
      "₹14,810",
      "₹14,890"
    ],
    "correct": 2,
    "answer": "₹14,810",
    "solution": "19 Nov bill paid in cash at purchase: 5480 × 0.95 = 5206\n10 Nov bill paid within 10 days: 9800 × 0.98 = 9604\nTotal = 5206 + 9604 = ₹14,810",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 204,
    "question": "Two successive discounts of 40% and 30% are equal to a single discount of:",
    "options": [
      "60%",
      "70%",
      "35%",
      "58%"
    ],
    "correct": 3,
    "answer": "58%",
    "solution": "Price paid = 0.6 × 0.7 = 0.42 of the price\nSingle discount = 1 − 0.42 = 58%",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "A merchant has 1000 kg of sugar, part of which he sells at a 10% profit and the rest at a 40% profit. He gains 20% on the whole. The quantity sold at 40% profit is:",
    "options": [
      "383 1/3 kg",
      "443 1/3 kg",
      "543 1/3 kg",
      "333 1/3 kg"
    ],
    "correct": 3,
    "answer": "333 1/3 kg",
    "solution": "Alligation: 10% and 40% around 20%\nRatio (10% part : 40% part) = (40 − 20) : (20 − 10) = 2 : 1\n40% part = 1000 × 1/3 = 333 1/3 kg",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "A bronze article having a marked price of ₹1,000 is sold during a festive season sale after three successive discounts of 20% and 30% and 10%. What will be the amount (in ₹) to be paid by a customer if she buys the article during the festival season?",
    "options": [
      "496",
      "504",
      "564",
      "508"
    ],
    "correct": 1,
    "answer": "504",
    "solution": "1000 × 0.8 × 0.7 × 0.9\n= 504",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 207,
    "question": "A shopkeeper allows a discount of 20% on the marked price of an item and thus gains 10%. What is the ratio of the cost price to the marked price of the item?",
    "options": [
      "9 : 13",
      "7 : 10",
      "11 : 14",
      "8 : 11"
    ],
    "correct": 3,
    "answer": "8 : 11",
    "solution": "SP = 0.8 × MP = 1.1 × CP\nCP : MP = 0.8 : 1.1 = 8 : 11",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "A dishonest merchant sells his grocery using weights that are 12% less than the true weights and makes a profit of 10%. Find his total gain percentage.",
    "options": [
      "15%",
      "20%",
      "10%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "He gives 880 g but charges for 1000 g at 10% above cost\nCost of 880 g = 88, money received = 110\nGain = 22/88 × 100 = 25%",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 209,
    "question": "A shopkeeper, on the eve of Diwali, allowed a series of discounts on television sets. Find the selling price of a television set, if the marked price of television is ₹1,200 and successive discounts are 15% and 10%.",
    "options": [
      "₹945",
      "₹975",
      "₹918",
      "₹965"
    ],
    "correct": 2,
    "answer": "₹918",
    "solution": "1200 × 0.85 = 1020\n1020 × 0.9 = ₹918",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "The cost price of a bat is 75% of the marked price. Calculate the gain percentage after allowing a discount of 15%.",
    "options": [
      "18.16%",
      "25.6%",
      "21.33%",
      "13.33%"
    ],
    "correct": 3,
    "answer": "13.33%",
    "solution": "Let MP = 100, so CP = 75\nSP = 85\nGain = 10/75 × 100 = 13.33%",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "If Ram purchases a fan, he gets 8% discount, however, if he purchases three fans he gets 6% on the first, 10% on the second and 12% on the third. If the price paid by the Ram for three fans is ₹6,800, then what will be the marked price of each fan?",
    "options": [
      "₹2,550",
      "₹2,500",
      "₹2,400",
      "₹2,450"
    ],
    "correct": 1,
    "answer": "₹2,500",
    "solution": "Let marked price = M\nPaid = 0.94M + 0.90M + 0.88M = 2.72M\n2.72M = 6800, so M = ₹2,500",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 212,
    "question": "Find the gain percentage, given that Siddhi sold her scooter for ₹31902 gaining 1/6th of the selling price.",
    "options": [
      "20%",
      "25%",
      "5%",
      "30%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Gain = SP/6, so CP = SP − SP/6 = 5SP/6\nGain % = (SP/6) ÷ (5SP/6) × 100 = 20%",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "A shopkeeper marked an article at ₹5,000. The shopkeeper allows successive discounts of 20%, 15% and 10%. The selling price of the article is:",
    "options": [
      "₹3,060",
      "₹2,750",
      "₹3,000",
      "₹2,800"
    ],
    "correct": 0,
    "answer": "₹3,060",
    "solution": "SP = 5000 × 0.80 × 0.85 × 0.90\n= 4000 × 0.85 × 0.90 = 3400 × 0.90 = ₹3,060",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 214,
    "question": "The MP of an article was Rs.180 and it was sold at a discount of 15%, the discount in Rs. is:",
    "options": [
      "27",
      "15",
      "12",
      "18"
    ],
    "correct": 0,
    "answer": "27",
    "solution": "Discount = 15% of 180 = ₹27",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 215,
    "question": "Find the gain percentage, given that Siddhi sold her scooter for ₹24318 gaining 1/6th of the selling price.",
    "options": [
      "25%",
      "35%",
      "5%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Gain = SP/6, so CP = 5SP/6\nGain % = (1/6) ÷ (5/6) × 100 = 20%",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 216,
    "question": "The difference between a discount of 25% and two successive discounts of 15% and 20% on a certain bill was ₹28. Find the amount of the bill.",
    "options": [
      "₹500",
      "₹400",
      "₹450",
      "₹550"
    ],
    "correct": 1,
    "answer": "₹400",
    "solution": "Successive 15% and 20% = 15 + 20 − 3 = 32%\nDifference = 32% − 25% = 7% of bill = 28\nBill = 28 × 100/7 = ₹400",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 217,
    "question": "The profit gained on selling a certain product is 320% of the cost. If the cost increases by 10% but the selling price remains constant, then what percentage of the selling price is the profit (correct to one decimal place)?",
    "options": [
      "70.2%",
      "73.8%",
      "75.7%",
      "63.8%"
    ],
    "correct": 1,
    "answer": "73.8%",
    "solution": "Let cost = 100: profit = 320, SP = 420\nNew cost = 110, profit = 420 − 110 = 310\n310/420 × 100 = 73.8%",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 218,
    "question": "An article is sold at a profit of 250%. What is the ratio of its cost price to selling price?",
    "options": [
      "7 : 2",
      "2 : 5",
      "5 : 2",
      "2 : 7"
    ],
    "correct": 3,
    "answer": "2 : 7",
    "solution": "Let CP = 100; profit = 250, so SP = 350\nCP : SP = 100 : 350 = 2 : 7",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 219,
    "question": "If the successive discount by 10%, 15%, then the single equivalent rate of discount is:",
    "options": [
      "24.2%",
      "43.4%",
      "23.5%",
      "32.3%"
    ],
    "correct": 2,
    "answer": "23.5%",
    "solution": "Equivalent = 10 + 15 − (10 × 15)/100\n= 25 − 1.5 = 23.5%",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 220,
    "question": "A discount series of 10% and 16% on an invoice is the same as a single discount of:",
    "options": [
      "24.4%",
      "23.4%",
      "21.4%",
      "22.4%"
    ],
    "correct": 0,
    "answer": "24.4%",
    "solution": "Single discount = 10 + 16 − (10 × 16)/100\n= 26 − 1.6 = 24.4%",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "Ramesh sells rice at ₹36 per kg, which he purchased for ₹30 per kg. Moreover, he gives only 800 g of rice instead of 1 kg while selling. Find the actual profit percentage of Ramesh.",
    "options": [
      "50%",
      "46%",
      "52%",
      "48%"
    ],
    "correct": 0,
    "answer": "50%",
    "solution": "Cost of 800 g = 0.8 × 30 = ₹24\nHe charges ₹36 for it\nProfit % = (36 − 24)/24 × 100 = 50%",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 222,
    "question": "A dishonest fruit-seller sells fruits at 20% profit but he uses 950 gm weight in place of 1 kg. What is the profit per cent?",
    "options": [
      "500/19%",
      "500/32%",
      "700/19%",
      "500/17%"
    ],
    "correct": 0,
    "answer": "500/19%",
    "solution": "Let cost be ₹1 per gram; he gives 950 g (cost ₹950) for the price of 1 kg\nSelling price = 1.2 × 1000 = ₹1200\nProfit % = 250/950 × 100 = 500/19%",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 223,
    "question": "A manufacturer announces a trade discount of 30% on his products for his dealers. One of the dealers purchased 6 smart phones manufactured by the company at the rate of Rs.25,000 each. What is the amount of trade discount?",
    "options": [
      "Rs.55,000",
      "Rs.45,000",
      "Rs.50,000",
      "Rs.1,05,000"
    ],
    "correct": 1,
    "answer": "Rs.45,000",
    "solution": "List price = 6 × 25000 = Rs.1,50,000\nTrade discount = 30% of 1,50,000 = Rs.45,000",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 224,
    "question": "A shopkeeper marked the price 20% more than its cost price. If he allows a discount of 30%, then find his loss percent.",
    "options": [
      "20%",
      "15%",
      "16%",
      "25%"
    ],
    "correct": 2,
    "answer": "16%",
    "solution": "Let CP = 100, so MP = 120\nSP = 120 × 0.7 = 84\nLoss = 16%",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 225,
    "question": "A shopkeeper sold the following items to Arushi earning profit on it. How much total profit (in ₹) did he earn on the basis of the given data?\n\nData — Items sold:\nItem | Cost price per unit (₹) | Profit on cost (%)\nMobile | 20,000 | 10\nLaptop | 72,000 | 20\nMobile covers | 300 | 12",
    "options": [
      "34,760",
      "16,636",
      "16,760",
      "16,436"
    ],
    "correct": 3,
    "answer": "16,436",
    "solution": "Mobile: 10% of 20000 = 2000\nLaptop: 20% of 72000 = 14400\nCover: 12% of 300 = 36\nTotal = ₹16,436",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "If a shopkeeper sells sugar at ₹44.8 per kg, he is able to make a 12% profit. Due to water seepage, 1/5 of the sugar is damaged. What should now be the selling price per kg of the rest of the sugar to have a 5% profit?",
    "options": [
      "₹49.5",
      "₹51.5",
      "₹52.5",
      "₹48.5"
    ],
    "correct": 2,
    "answer": "₹52.5",
    "solution": "CP = 44.8 ÷ 1.12 = ₹40 per kg\nTake 5 kg: cost ₹200, needed SP = ₹210\nOnly 4 kg left, so price = 210 ÷ 4 = ₹52.5 per kg",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 227,
    "question": "An article passing through two hands is sold at a total profit of 40% of the original cost price. If the first dealer makes a profit of 30%, then the profit percentage made by the second dealer is:",
    "options": [
      "7 1/13%",
      "7 9/13%",
      "6 3/13%",
      "8 6/13%"
    ],
    "correct": 1,
    "answer": "7 9/13%",
    "solution": "Let CP = 100: first dealer sells at 130, final price = 140\nSecond dealer's profit = 10 on 130\n= 100/13% = 7 9/13%",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 228,
    "question": "A shopkeeper allows 40% discount on his goods. He further gives 20% discount. What is the single discount equivalent to these two successive discounts?",
    "options": [
      "50%",
      "60%",
      "62%",
      "52%"
    ],
    "correct": 3,
    "answer": "52%",
    "solution": "Single discount = 40 + 20 − (40 × 20)/100\n= 60 − 8 = 52%",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "The marked price of a TV set is ₹18,500. If the dealer allows two successive discounts of 20% and 5%, for how much is the TV available?",
    "options": [
      "₹14,000",
      "₹14,060",
      "₹15,000",
      "₹15,060"
    ],
    "correct": 1,
    "answer": "₹14,060",
    "solution": "After 20%: 18500 × 0.8 = 14800\nAfter 5%: 14800 × 0.95 = ₹14,060",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 230,
    "question": "A shopkeeper offers the following discount schemes for buyers.\nI. Two successive discounts of 15% and 20%\nII. Successive discount of 25% and 10%\nIII. A discount of 33%\nThe selling price will be minimum under the scheme:",
    "options": [
      "II",
      "I or II",
      "III",
      "I"
    ],
    "correct": 2,
    "answer": "III",
    "solution": "I: 0.85 × 0.80 = 0.68, so 32% off\nII: 0.75 × 0.90 = 0.675, so 32.5% off\nIII: 33% off\nThe largest discount (III) gives the lowest selling price",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 231,
    "question": "A shopkeeper sold 5/8 of his articles at a gain of 20% and the remaining at the cost price. What is his gain percentage in the whole transaction?",
    "options": [
      "14 1/2%",
      "13 1/2%",
      "12 1/2%",
      "16 1/2%"
    ],
    "correct": 2,
    "answer": "12 1/2%",
    "solution": "Overall gain = (5/8) × 20% + (3/8) × 0%\n= 100/8 = 12 1/2%",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "Data — selling price and profit of two items:\nItem | Selling Price | Profit\nShirt | ₹1,200 | 20%\nTrouser | ₹660 | 10%\n\nFrom the given data, find the ratio of the cost prices of a shirt and a trouser.",
    "options": [
      "2 : 1",
      "3 : 4",
      "1 : 3",
      "5 : 3"
    ],
    "correct": 3,
    "answer": "5 : 3",
    "solution": "CP of shirt = 1200 ÷ 1.2 = ₹1,000\nCP of trouser = 660 ÷ 1.1 = ₹600\nRatio = 1000 : 600 = 5 : 3",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "After offering two successive discounts a toy with a marked price of ₹150 is sold at ₹105. If the value of the first discount is 12.5%, what is the value of the second discount?",
    "options": [
      "18%",
      "20%",
      "21%",
      "22%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "After 12.5% off: 150 × 0.875 = ₹131.25\nSecond discount = (131.25 − 105)/131.25 × 100\n= 26.25/131.25 × 100 = 20%",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 234,
    "question": "Find the gain percentage, given that Siddhi sold her scooter for ₹71785 gaining 1/5th of the selling price.",
    "options": [
      "20%",
      "15%",
      "10%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Gain = SP/5, so CP = SP − SP/5 = 4SP/5\nGain % = (SP/5)/(4SP/5) × 100 = 25%",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "If the selling price of an article is ₹1,792 after a 20% discount, then the marked price of the article is:",
    "options": [
      "₹2,140",
      "₹2,260",
      "₹2,160",
      "₹2,240"
    ],
    "correct": 3,
    "answer": "₹2,240",
    "solution": "SP = 80% of MP\nMP = 1792 ÷ 0.8 = ₹2,240",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 236,
    "question": "A seller sold 19 cookies for ₹95 instead of 20 cookies in one kg, cheating a customer. What is the gain (in ₹) if the seller bought the cookies for ₹76?",
    "options": [
      "22.8",
      "28.2",
      "26.2",
      "25.8"
    ],
    "correct": 0,
    "answer": "22.8",
    "solution": "₹76 buys 1 kg = 20 cookies\nCost of 19 cookies = 76 × 19/20 = ₹72.20\nGain = 95 − 72.20 = ₹22.80",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "A vendor started selling vegetables at ₹10 per kg, but couldn't find buyers at this rate. So he reduced the price to ₹7.2 per kg, but uses a faulty weight of 900 g instead of 1 kg. Find the percentage change in the actual price.",
    "options": [
      "10%",
      "15%",
      "25%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Customer pays ₹7.2 for 0.9 kg\nActual price per kg = 7.2 ÷ 0.9 = ₹8\nChange = (10 − 8)/10 × 100 = 20% (a decrease)",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 238,
    "question": "Successive discounts of 10% and 20% are given on the purchase of a purse. If the marked price of the purse is ₹2,250, find the selling price.",
    "options": [
      "₹1,290",
      "₹1,320",
      "₹1,520",
      "₹1,620"
    ],
    "correct": 3,
    "answer": "₹1,620",
    "solution": "SP = 2250 × 0.9 × 0.8\n= 2025 × 0.8 = ₹1,620",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "An article marked for ₹275 is sold at 5% discount. The seller still gains 4.5%. What did he pay for it?",
    "options": [
      "₹250",
      "₹200",
      "₹225",
      "₹125"
    ],
    "correct": 0,
    "answer": "₹250",
    "solution": "SP = 275 × 0.95 = ₹261.25\nCP = 261.25 ÷ 1.045 = ₹250",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "A shopkeeper sells rice at the rate of ₹44 per kg whose cost price is ₹40 per kg. Not satisfied with this, he tries to increase his profit by removing 200 grams of rice from each packet. What is the shopkeeper's overall gain percentage?",
    "options": [
      "35%",
      "37.5%",
      "37%",
      "35.5%"
    ],
    "correct": 1,
    "answer": "37.5%",
    "solution": "Each 1 kg packet now holds 800 g, sold for ₹44\nCost of 800 g = 0.8 × 40 = ₹32\nGain = 12/32 × 100 = 37.5%",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 241,
    "question": "Find the gain percentage, given that Anubha sold her scooter for ₹23358 gaining 1/6th of the selling price.",
    "options": [
      "20%",
      "35%",
      "30%",
      "25%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Gain = SP/6, so CP = SP − SP/6 = 5SP/6\nGain % = (SP/6) ÷ (5SP/6) × 100 = 20%",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 242,
    "question": "A cooker is marked at ₹12,500. The dealer allows successive discounts of 6%, 6% and 4% on it. What is the net selling price of the cooker?",
    "options": [
      "₹12,320.60",
      "₹10,306",
      "₹10,603.20",
      "₹12,230"
    ],
    "correct": 2,
    "answer": "₹10,603.20",
    "solution": "SP = 12500 × 0.94 × 0.94 × 0.96\n12500 × 0.94 × 0.94 = 11045\n11045 × 0.96 = ₹10,603.20",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 243,
    "question": "Amit and Bilal buy goods for ₹1,500 and ₹2,000, respectively. Amit marks his goods up by y%, while Bilal marks his goods up by 2y% and offers a discount of y%. If both make the same profit, then find the value of y.",
    "options": [
      "10.5",
      "12.5",
      "11.5",
      "12"
    ],
    "correct": 1,
    "answer": "12.5",
    "solution": "Amit's profit = 1500 × y/100 = 15y\nBilal's SP = 2000(1 + 0.02y)(1 − 0.01y); profit = 20y − 0.4y²\n15y = 20y − 0.4y² → 0.4y = 5\ny = 12.5",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 244,
    "question": "A trader offers the following discount schemes on the purchase of a refrigerator.\n(i) a discount of 10% followed by a discount of 8%\n(ii) successive discounts of 12% and 10%\n(iii) two successive discounts of 12%\n(iv) a discount of 20%\nIn which scheme is the selling price the lowest?",
    "options": [
      "(i)",
      "(iv)",
      "(iii)",
      "(ii)"
    ],
    "correct": 2,
    "answer": "(iii)",
    "solution": "Net discounts: (i) 10 + 8 − 0.8 = 17.2%\n(ii) 12 + 10 − 1.2 = 20.8%\n(iii) 12 + 12 − 1.44 = 22.56%\n(iv) 20%\nLargest discount (iii) gives the lowest price.",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 245,
    "question": "The marked price of a bed sheet is ₹500. At the time of its sale, two successive discounts of 10% and 5% are available. Find the selling price (in ₹) of the bed sheet.",
    "options": [
      "427.50",
      "430.00",
      "445.00",
      "432.50"
    ],
    "correct": 0,
    "answer": "427.50",
    "solution": "After 10%: 500 × 0.9 = 450\nAfter 5%: 450 × 0.95 = ₹427.50",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 246,
    "question": "The marked price of 55 items was equal to the cost price of 99 items. The selling price of 56 items was equal to the marked price of 35 items. Calculate the profit or loss percentage from the sale of each item.",
    "options": [
      "12.5% profit",
      "15% profit",
      "12.25% profit",
      "12.5% loss"
    ],
    "correct": 0,
    "answer": "12.5% profit",
    "solution": "55 MP = 99 CP → MP = (9/5) CP\n56 SP = 35 MP → SP = (5/8) MP = (5/8)(9/5) CP = (9/8) CP\nProfit = 1/8 = 12.5%",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 247,
    "question": "The single discount equivalent to a series discount of 60%, 70% and 80% is:",
    "options": [
      "95.5%",
      "85%",
      "70%",
      "97.6%"
    ],
    "correct": 3,
    "answer": "97.6%",
    "solution": "Price left = 0.4 × 0.3 × 0.2 = 0.024 = 2.4%\nEquivalent discount = 100 − 2.4 = 97.6%",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "Find the gain percentage, given that Anubha sold her scooter for ₹31524 gaining 1/6th of the selling price.",
    "options": [
      "30%",
      "20%",
      "35%",
      "5%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Gain = SP/6, CP = 5SP/6\nGain % = (1/6) ÷ (5/6) × 100 = 20%",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 249,
    "question": "The marked price of a revolving chair is ₹15,000. It is available on two successive discounts of 20% and 12%. What is its selling price (in ₹)?",
    "options": [
      "9,560",
      "10,230",
      "9,230",
      "10,560"
    ],
    "correct": 3,
    "answer": "10,560",
    "solution": "After 20%: 15000 × 0.8 = 12000\nAfter 12%: 12000 × 0.88 = ₹10,560",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 250,
    "question": "Samreen sells a keyboard for ₹1,260 at a profit of 25%, and another keyboard for ₹1,440 at a loss of 10%. What is her total gain or loss percentage?",
    "options": [
      "3 11/27 % Loss",
      "3 86/163 % Loss",
      "3 86/163 % Gain",
      "3 11/27 % Gain"
    ],
    "correct": 2,
    "answer": "3 86/163 % Gain",
    "solution": "CP1 = 1260 ÷ 1.25 = 1008; CP2 = 1440 ÷ 0.9 = 1600\nTotal CP = 2608, total SP = 2700 → gain 92\nGain % = 92/2608 × 100 = 575/163 = 3 86/163 %",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 251,
    "question": "An article is sold for ₹747 after successive discounts of 17% and x%. If the marked price of the article is ₹1,600, what is the value of x?",
    "options": [
      "40.28",
      "32.26",
      "43.75",
      "22.12"
    ],
    "correct": 2,
    "answer": "43.75",
    "solution": "After 17% off: 1600 × 0.83 = 1328\n747 ÷ 1328 = 0.5625\nx = 100 − 56.25 = 43.75",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 252,
    "question": "A person purchased a table and a sofa for ₹28,000. He sold the sofa at a profit of 10% and the table at a profit of 15.25%. If his total profit was 13%, then the difference between the cost price of the sofa and the table (in ₹) is:",
    "options": [
      "5000",
      "4000",
      "2500",
      "1500"
    ],
    "correct": 1,
    "answer": "4000",
    "solution": "Total profit = 13% of 28000 = 3640\n0.10S + 0.1525T = 3640 and 0.10(S + T) = 2800\n0.0525T = 840 → T = 16000, S = 12000\nDifference = 4000",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 253,
    "question": "Find the gain percentage, given that Aditi sold her scooter for ₹25404 gaining 1/6th of the selling price.",
    "options": [
      "30%",
      "25%",
      "40%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Gain = SP/6, so CP = 5SP/6\nGain % = (SP/6) ÷ (5SP/6) × 100 = 20%",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "If the market price of a bag is 25% above the cost price, and a discount of 18% is declared on it, then find the gain percentage.",
    "options": [
      "1.5%",
      "3.0%",
      "2.5%",
      "2.0%"
    ],
    "correct": 2,
    "answer": "2.5%",
    "solution": "Let CP = 100, MP = 125\nSP = 125 × 0.82 = 102.5\nGain = 2.5%",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "Ramesh purchased 130 books at the rate of ₹200 each and sold half of them at the rate of ₹300 each, one-fifth of them at the rate of ₹350 each and the rest at the cost price. Find his profit percentage.",
    "options": [
      "44%",
      "40%",
      "35%",
      "38%"
    ],
    "correct": 1,
    "answer": "40%",
    "solution": "CP = 130 × 200 = 26000\nSP = 65 × 300 + 26 × 350 + 39 × 200 = 19500 + 9100 + 7800 = 36400\nProfit = 10400 → 10400 ÷ 26000 = 40%",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 256,
    "question": "Rohini buys a Bluetooth headphone set for ₹1,700 from a wholesale shop and marks it at ₹2,000. Later on, she allows a discount of 40% on its sale. What is her loss or gain percentage (correct up to two decimal places)?",
    "options": [
      "29.41% gain",
      "25.19% loss",
      "25.19% gain",
      "29.41% loss"
    ],
    "correct": 3,
    "answer": "29.41% loss",
    "solution": "SP = 2000 × 0.6 = 1200\nLoss = 1700 − 1200 = 500\nLoss % = 500 ÷ 1700 × 100 = 29.41%",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "A man loses 28% by selling an article for ₹144. If he sells it for ₹288, what will be his gain/loss percentage?",
    "options": [
      "Loss, 43%",
      "Gain, 44%",
      "Gain, 41%",
      "Loss, 46%"
    ],
    "correct": 1,
    "answer": "Gain, 44%",
    "solution": "CP = 144 ÷ 0.72 = 200\nAt 288: gain = 88 on 200\nGain = 44%",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "During a new-year sale, a shopkeeper offers a discount scheme to his customers, 'Buy 5 Sweaters, Get 2 Sweaters Free'. Find the effective percentage discount given by the shopkeeper.",
    "options": [
      "28 4/7%",
      "22 2/9%",
      "25%",
      "30%"
    ],
    "correct": 0,
    "answer": "28 4/7%",
    "solution": "Customer gets 7 sweaters, pays for 5\nDiscount = 2/7 × 100 = 28 4/7%",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 259,
    "question": "Find the gain percentage, given that Aditi sold her scooter for ₹40620 gaining 1/5th of the selling price.",
    "options": [
      "25%",
      "20%",
      "35%",
      "10%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Gain = SP/5, so CP = 4SP/5\nGain % = (1/5) ÷ (4/5) × 100 = 25%",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "The single discount equivalent to the discount series of 15%, 20% and 5% is:",
    "options": [
      "35.4%",
      "20%",
      "32%",
      "32.5%"
    ],
    "correct": 0,
    "answer": "35.4%",
    "solution": "Price fraction = 0.85 × 0.80 × 0.95 = 0.646\nSingle discount = 1 − 0.646 = 35.4%",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "A person first increases the price of a commodity by 8% and then he announces a discount of 18%. The actual discount (in %) on the original price is:",
    "options": [
      "8.44",
      "14.44",
      "9.44",
      "11.44"
    ],
    "correct": 3,
    "answer": "11.44",
    "solution": "Final price = 100 × 1.08 × 0.82 = 88.56\nActual discount = 100 − 88.56 = 11.44%",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "If books bought at prices ranging from ₹200 to ₹260 are sold at prices ranging from ₹250 to ₹300, what is the greatest possible profit that might be made in selling 25 books?",
    "options": [
      "₹2,500",
      "₹1,800",
      "₹2,300",
      "₹2,700"
    ],
    "correct": 0,
    "answer": "₹2,500",
    "solution": "Greatest profit per book = highest selling price − lowest cost = 300 − 200 = ₹100\nFor 25 books = 25 × 100 = ₹2,500",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "The marked price of an electronic watch in a store is ₹15,620 and it is available at a discount of 27%. What is the price (in ₹, to the nearest tens) that a customer pays if he buys from the store?",
    "options": [
      "11,400",
      "9,880",
      "12,500",
      "10,800"
    ],
    "correct": 0,
    "answer": "11,400",
    "solution": "Price paid = 73% of 15,620 = 11,402.6\nTo the nearest tens = ₹11,400",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "Raman fixes the sale price of his goods at 16% above the cost price. He sells his goods at 12% less than the fixed price. Find the profit percentage correct to two places of decimal.",
    "options": [
      "0.08%",
      "2.08%",
      "1.07%",
      "3.01%"
    ],
    "correct": 1,
    "answer": "2.08%",
    "solution": "Let CP = 100, fixed price = 116\nSP = 116 × 0.88 = 102.08\nProfit = 2.08%",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "A shopkeeper has a fault of 100 g in a 3 kg weight. He sold 3 kg of potatoes to Charu using the same faulty weight for ₹46. The cost price of the potatoes for the seller was ₹12 per kg. How much profit (in ₹) did he earn on the potatoes?",
    "options": [
      "11.6",
      "11.2",
      "10.2",
      "10"
    ],
    "correct": 1,
    "answer": "11.2",
    "solution": "The faulty 3 kg weight actually weighs 2.9 kg\nCost of 2.9 kg = 2.9 × 12 = ₹34.80\nProfit = 46 − 34.80 = ₹11.20",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 266,
    "question": "An article costs ₹1,000 for a salesman. He fixes its marked price as ₹1,500. He sells it to a customer at a discount of 20%. He gives a further discount of 10% for cash payment. Find the percentage of loss or gain that the salesman makes on sale.",
    "options": [
      "loss 10%",
      "gain 10%",
      "loss 8%",
      "gain 8%"
    ],
    "correct": 3,
    "answer": "gain 8%",
    "solution": "SP = 1500 × 0.8 × 0.9 = ₹1,080\nGain = 80 on 1000 = 8%",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 267,
    "question": "A grocer professes to sell rice at the cost price, but uses a fake weight of 870 g for 1 kg. Find his profit percentage (correct to two decimal places).",
    "options": [
      "11.11%",
      "14.94%",
      "15.11%",
      "18.21%"
    ],
    "correct": 1,
    "answer": "14.94%",
    "solution": "He gives 870 g but charges for 1000 g.\nGain = 130 g on 870 g\nProfit % = 130 ÷ 870 × 100 ≈ 14.94%",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "An article is marked at ₹550. If it is sold at a discount of 40%, then the selling price becomes 10% more than its cost price. What is the cost price (in ₹)?",
    "options": [
      "330",
      "220",
      "300",
      "200"
    ],
    "correct": 2,
    "answer": "300",
    "solution": "SP = 550 × 0.6 = 330\n330 = 1.1 × CP\nCP = ₹300",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "Madhav purchased an item for ₹42,000 and sold it at a loss of 20%. With that amount, he purchased another item and sold it at a gain of 30%. What is the overall gain (in ₹)?",
    "options": [
      "6720",
      "4200",
      "2520",
      "1680"
    ],
    "correct": 3,
    "answer": "1680",
    "solution": "First sale = 42,000 × 0.8 = 33,600\nSecond sale = 33,600 × 1.3 = 43,680\nOverall gain = 43,680 − 42,000 = ₹1,680",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 270,
    "question": "The marked price of an article is 26% more than its cost price. If a discount of 32% is given, what will be the loss percentage?",
    "options": [
      "12.26%",
      "15.25%",
      "18.64%",
      "14.32%"
    ],
    "correct": 3,
    "answer": "14.32%",
    "solution": "Let CP = 100, MP = 126\nSP = 126 × 0.68 = 85.68\nLoss = 14.32%",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 271,
    "question": "A dishonest shopkeeper claims to sell salt at a rate of ₹25/kg. The cost price of the salt is ₹25/kg. Not satisfied with this, he tries to make profit by removing 200 gm from each kg. What is the shopkeeper's gain percentage?",
    "options": [
      "20%",
      "25%",
      "30%",
      "15%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "He gives 800 g but charges for 1000 g\nGain = 200/800 × 100 = 25%",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 272,
    "question": "In a clearance sale, a sari whose marked price was ₹10,490 is now sold for ₹9,441. What is the discount percentage on the sari?",
    "options": [
      "12%",
      "10%",
      "18%",
      "15%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "Discount = 10,490 − 9,441 = 1,049\n1049 ÷ 10490 × 100 = 10%",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "On the occasion of Republic Day, a retail store offers a scheme where customers can avail a discount of 26% on their total purchase. If Manish buys items worth ₹2,050, how much money (in ₹) will he save through the scheme discount?",
    "options": [
      "522",
      "511",
      "533",
      "544"
    ],
    "correct": 2,
    "answer": "533",
    "solution": "Saving = 26% of 2050 = 0.26 × 2050 = ₹533",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "A man buys 10 identical articles for a total of ₹15. If he sells each of them for ₹1.7, then his profit percentage will be ______% (rounded off to two decimal place).",
    "options": [
      "14.33",
      "13.33",
      "12.76",
      "11.76"
    ],
    "correct": 1,
    "answer": "13.33",
    "solution": "CP of one article = 15 ÷ 10 = ₹1.5\nProfit = 1.7 − 1.5 = ₹0.2\nProfit % = 0.2 ÷ 1.5 × 100 = 13.33%",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 275,
    "question": "A man sells a mobile phone for ₹680 and loses something. If he had sold it for ₹1070, his gain would have been double the former loss. The cost price (in ₹) of the mobile phone is:",
    "options": [
      "820",
      "830",
      "810",
      "800"
    ],
    "correct": 2,
    "answer": "810",
    "solution": "Let CP = x. Loss = x − 680, gain = 1070 − x\n1070 − x = 2(x − 680) → 3x = 2430\nx = ₹810",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "Murlidhar, the owner of a grocery store, offers a discount scheme 'buy 5 water bottles get 1 for free' to his customers. What is the effective percentage discount offered by Murlidhar? (correct up to two decimal places)",
    "options": [
      "13.33%",
      "16.67%",
      "13.67%",
      "20.00%"
    ],
    "correct": 1,
    "answer": "16.67%",
    "solution": "Customer gets 6 bottles and pays for 5.\nDiscount = 1 free out of 6 = 1/6 × 100 = 16.67%",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "A seller sells his goods using a weight that is 19% less than the actual weight and earns a profit of 35%. What is his net profit percentage (rounded off to 2 decimal places)?",
    "options": [
      "81.33%",
      "66.33%",
      "66.67%",
      "81.67%"
    ],
    "correct": 2,
    "answer": "66.67%",
    "solution": "He gives 81 units of goods for the price of 100 units, and also adds 35% profit.\nSelling value = 1.35 × 100 = 135 for goods costing 81\nNet profit % = (135 − 81) ÷ 81 × 100 = 66.67%",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 278,
    "question": "Shopkeeper A marks the price of an article 25% higher and gives a discount of 15%. On the same article, another shopkeeper B marks the price 20% higher and sells it at a discount of 12%. In terms of % profit, which one gets a better deal, and at what percentage profit does he sell the article?",
    "options": [
      "By B, 5.6%",
      "By B, 0.65%",
      "By A, 0.55%",
      "By A, 6.25%"
    ],
    "correct": 3,
    "answer": "By A, 6.25%",
    "solution": "A: 1.25 × 0.85 = 1.0625 → profit 6.25%\nB: 1.20 × 0.88 = 1.056 → profit 5.6%\nA gets the better deal at 6.25%",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "A vendor buys 20 dozen bananas for ₹1,200 and sells 5 dozen bananas for ₹350. What is his profit percentage?",
    "options": [
      "13 2/3%",
      "16 2/3%",
      "15 1/3%",
      "21 1/3%"
    ],
    "correct": 1,
    "answer": "16 2/3%",
    "solution": "CP per dozen = 1200 ÷ 20 = ₹60\nSP per dozen = 350 ÷ 5 = ₹70\nProfit % = 10 ÷ 60 × 100 = 16 2/3%",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 280,
    "question": "A trader sells 195 kg of wheat for ₹10,260 at a profit of ₹4.50 per kg. What is the cost price of 15 kg of wheat (in ₹, to the nearest integer)?",
    "options": [
      "722",
      "750",
      "595",
      "682"
    ],
    "correct": 0,
    "answer": "722",
    "solution": "SP per kg = 10260 ÷ 195 = ₹52.615\nCP per kg = 52.615 − 4.50 = ₹48.115\nCP of 15 kg = 15 × 48.115 ≈ ₹722",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 281,
    "question": "A coat with a marked price of ₹145 is sold for ₹127.6. What is the rate of discount given?",
    "options": [
      "13%",
      "12%",
      "11%",
      "10%"
    ],
    "correct": 1,
    "answer": "12%",
    "solution": "Discount = 145 − 127.6 = ₹17.4\nRate = 17.4/145 × 100 = 12%",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "The cost of A is three times that of B. A is sold at a loss of 10% and B is sold at 5/4 of its cost. If the selling price of A is ₹5,800 more than the selling price of B, what is the cost price of A?",
    "options": [
      "₹9,600",
      "₹4,000",
      "₹12,000",
      "₹15,000"
    ],
    "correct": 2,
    "answer": "₹12,000",
    "solution": "Let cost of B = x, cost of A = 3x.\nSP of A = 0.9 × 3x = 2.7x; SP of B = 1.25x.\n2.7x − 1.25x = 1.45x = 5800 → x = 4000\nCost of A = ₹12,000",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 283,
    "question": "A shopkeeper sells goods at a loss of 40% on cost price but uses a weight 25% less. What is his profit or loss percentage?",
    "options": [
      "Profit, 20%",
      "Loss, 10%",
      "Profit, 10%",
      "Loss, 20%"
    ],
    "correct": 3,
    "answer": "Loss, 20%",
    "solution": "He charges 0.6 of the cost of 1 unit but gives only 0.75 unit.\nSP/CP of goods given = 0.6/0.75 = 0.8\nLoss = 20%",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 284,
    "question": "After giving a 20% discount on an article, Prashant sells it for ₹2,160 and earns a profit of 28%. If the article were sold without any discount, what would be the profit?",
    "options": [
      "65%",
      "60%",
      "55%",
      "50%"
    ],
    "correct": 1,
    "answer": "60%",
    "solution": "Marked price = 2160 ÷ 0.8 = ₹2700\nCP = 2160 ÷ 1.28 = ₹1687.5\nProfit % at MP = (2700 − 1687.5)/1687.5 × 100 = 60%",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 285,
    "question": "A shopkeeper sells his goods using a weight 27% less than the actual weight and claims to sell at cost price. What is his profit percentage (rounded to 1 decimal place)?",
    "options": [
      "40.0",
      "37.0",
      "39.8",
      "47.9"
    ],
    "correct": 1,
    "answer": "37.0",
    "solution": "He gives 73 units for the price of 100.\nProfit = 27/73 × 100\n≈ 37.0%",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 286,
    "question": "The cost price of a fan is ₹4,400. A trader wants to earn a 24% profit by selling it. At the time of sale, the trader announces a 12% discount on the marked price. Find the marked price.",
    "options": [
      "₹6,020",
      "₹2,600",
      "₹2,060",
      "₹6,200"
    ],
    "correct": 3,
    "answer": "₹6,200",
    "solution": "SP = 4400 × 1.24 = ₹5456\nMP × 0.88 = 5456\nMP = ₹6,200",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "A shopkeeper sells an article at a 26% profit. If he sells it for ₹2,250 more, he gets a 41% profit. If the article is sold at a 12% profit, what is the selling price?",
    "options": [
      "₹15,000",
      "₹16,120",
      "₹15,800",
      "₹16,800"
    ],
    "correct": 3,
    "answer": "₹16,800",
    "solution": "41% − 26% = 15% of CP = ₹2250 → CP = ₹15,000\nSP at 12% profit = 15000 × 1.12 = ₹16,800",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "The marked price of a table lamp is ₹2,165. During the festive season it is sold for ₹1,710.35. Find the percentage discount given on it.",
    "options": [
      "20.5%",
      "21%",
      "22.5%",
      "18%"
    ],
    "correct": 1,
    "answer": "21%",
    "solution": "Discount = 2165 − 1710.35 = ₹454.65\nDiscount % = 454.65/2165 × 100 = 21%",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 289,
    "question": "A trader sells two refrigerators for ₹10,000 each. On one refrigerator he suffers a loss of 20% and on the other he gains 20%. What was his profit/loss percentage in the whole transaction?",
    "options": [
      "4% loss",
      "2% profit",
      "4% profit",
      "2% loss"
    ],
    "correct": 0,
    "answer": "4% loss",
    "solution": "Same selling price with x% gain and x% loss always gives a loss\nLoss % = x²/100 = 20²/100 = 4%",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 290,
    "question": "Pairs of gloves costing ₹180 a dozen are available at a 10% discount. How many pairs of gloves can be bought for ₹54?",
    "options": [
      "8",
      "2",
      "6",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Price after discount = 90% of 180 = ₹162 per dozen\nPrice per pair = 162/12 = ₹13.50\nPairs for ₹54 = 54/13.5 = 4",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "If a shopkeeper announces a scheme of 'buy five, get one free', what will be the effective discount percentage?",
    "options": [
      "16.33%",
      "15.67%",
      "15.33%",
      "16.67%"
    ],
    "correct": 3,
    "answer": "16.67%",
    "solution": "Customer gets 6 items for the price of 5\nDiscount = 1 item out of 6\n= 1/6 × 100 = 16.67%",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "If 70% of the cost price of an article is equal to 40% of its selling price, what is the profit percentage?",
    "options": [
      "85%",
      "45%",
      "20%",
      "75%"
    ],
    "correct": 3,
    "answer": "75%",
    "solution": "0.7 CP = 0.4 SP, so SP/CP = 7/4\nProfit = 3 on 4\nProfit % = 3/4 × 100 = 75%",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "A shopkeeper marks an item at ₹150 and sells it at a 25% discount. Along with it, he also gives a gift worth ₹2.5 on the purchase of the item. If he still earns a profit of 10%, what is the cost price (in ₹) of the item?",
    "options": [
      "100",
      "175",
      "125",
      "112"
    ],
    "correct": 0,
    "answer": "100",
    "solution": "Selling price = 75% of 150 = ₹112.50\nNet receipt after gift = 112.5 − 2.5 = ₹110\n110 = 1.1 × CP, so CP = ₹100",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 294,
    "question": "A shopkeeper bought 288 oranges for ₹115.20. He sold 50 of them at 70 paise per orange and the rest for ₹46.20. Find his profit or loss.",
    "options": [
      "Loss of ₹34",
      "Profit of ₹37",
      "Loss of ₹36",
      "Profit of ₹25"
    ],
    "correct": 0,
    "answer": "Loss of ₹34",
    "solution": "50 oranges at 70 paise = ₹35\nTotal selling price = 35 + 46.20 = ₹81.20\nLoss = 115.20 − 81.20 = ₹34",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "A retail fruit seller buys a score of apples for ₹400 and sells a dozen apples for ₹264. What was his profit/loss percentage? (1 score = 20 pieces)",
    "options": [
      "10% loss",
      "5% loss",
      "20% profit",
      "10% profit"
    ],
    "correct": 3,
    "answer": "10% profit",
    "solution": "CP per apple = 400/20 = ₹20\nSP per apple = 264/12 = ₹22\nProfit % = 2/20 × 100 = 10% profit",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "The marked price of an article is ₹600. A shopkeeper bought it at two successive discounts of 10% and 20%. He spent ₹68 on transportation and sold the article for ₹600. Find his profit or loss percentage.",
    "options": [
      "15% profit",
      "20% profit",
      "18% loss",
      "25% loss"
    ],
    "correct": 1,
    "answer": "20% profit",
    "solution": "Purchase price = 600 × 0.9 × 0.8 = ₹432\nTotal cost = 432 + 68 = ₹500\nProfit = 600 − 500 = ₹100\nProfit % = 100/500 × 100 = 20% profit",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "By selling an article at 66% of its marked price, a trader earns a profit of 10%. If he sells it at 80% of its marked price, what will be his profit percentage?",
    "options": [
      "25%",
      "20%",
      "33 2/3%",
      "33 1/3%"
    ],
    "correct": 3,
    "answer": "33 1/3%",
    "solution": "Let MP = 100. SP = 66 gives 10% profit, so CP = 66 ÷ 1.1 = 60\nNew SP = 80, profit = 20\nProfit % = 20/60 × 100 = 33 1/3%",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 298,
    "question": "A person wants to buy 10 chairs. The total cost of 10 chairs is ₹4,500. After bargaining, the shopkeeper agrees to reduce the price of each chair by 20%, after which the person bought 10% more chairs. What will be the cost of the chairs bought by him?",
    "options": [
      "₹3,960",
      "₹3,260",
      "₹3,900",
      "₹4,100"
    ],
    "correct": 0,
    "answer": "₹3,960",
    "solution": "Price of one chair = 4500 ÷ 10 = ₹450\nReduced price = 450 × 0.8 = ₹360\nChairs bought = 10 + 10% = 11\nCost = 11 × 360 = ₹3,960",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "A sells a bike to B at a profit of 45%. Then B sells it to C at a profit of 30%. If C pays ₹43,355, what is the cost price of the bike for A?",
    "options": [
      "₹27,000",
      "₹21,000",
      "₹23,000",
      "₹29,000"
    ],
    "correct": 2,
    "answer": "₹23,000",
    "solution": "CP × 1.45 × 1.30 = 43355\nCP × 1.885 = 43355\nCP = ₹23,000",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "By selling 30 metres of cloth, a shopkeeper earns a profit equal to the selling price of 10 metres of cloth. Find the selling price of 1 metre of cloth when the cost price of 1 metre of cloth is ₹480.",
    "options": [
      "₹960",
      "₹820",
      "₹720",
      "₹520"
    ],
    "correct": 2,
    "answer": "₹720",
    "solution": "SP of 30 m − CP of 30 m = SP of 10 m\nSo SP of 20 m = CP of 30 m\nSP of 1 m = 480 × 30/20 = ₹720",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 301,
    "question": "A seller buys an article with a marked price of ₹100 and gets successive discounts of 10% and 20%. He spends 10% of the cost price on transportation. At what price should he sell the article to earn a profit of 15%?",
    "options": [
      "₹89.08",
      "₹91.08",
      "₹81.07",
      "₹76.07"
    ],
    "correct": 1,
    "answer": "₹91.08",
    "solution": "Cost after discounts = 100 × 0.9 × 0.8 = ₹72\nWith transport: 72 × 1.1 = ₹79.20\nSP for 15% profit = 79.20 × 1.15 = ₹91.08",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 302,
    "question": "What discount should Rohan give on the remaining ₹8,000 of a laptop worth ₹48,000, if he has already given a 12% discount on the first payment of ₹28,000 and an 8% discount on the next payment of ₹12,000, so that the total is equal to a 9.5% discount on the total price of the laptop?",
    "options": [
      "₹402",
      "₹420",
      "₹204",
      "₹240"
    ],
    "correct": 3,
    "answer": "₹240",
    "solution": "Required total discount = 9.5% of 48000 = ₹4560\nAlready given: 12% of 28000 = 3360 and 8% of 12000 = 960, total 4320\nDiscount on the rest = 4560 − 4320 = ₹240",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 303,
    "question": "A seller reduced the selling price of each of his articles from ₹5,000 to ₹4,680, due to which his loss percentage increased by 4%. If he wants to earn a 4% profit, what should be the selling price of the article?",
    "options": [
      "₹8,840",
      "₹7,280",
      "₹8,320",
      "₹7,800"
    ],
    "correct": 2,
    "answer": "₹8,320",
    "solution": "Drop in SP = 5000 − 4680 = 320 = 4% of CP\nCP = ₹8000\nSP for 4% profit = 8000 × 1.04 = ₹8,320",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 304,
    "question": "Gaurav marks his goods 50% above the cost price and gives his customers a discount of 30% on the marked price. What is his profit percentage?",
    "options": [
      "2%",
      "5%",
      "3%",
      "4%"
    ],
    "correct": 1,
    "answer": "5%",
    "solution": "Let CP = 100, MP = 150\nSP = 150 × 0.7 = 105\nProfit = 5%",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 305,
    "question": "A company marks its goods 25% above the cost price. During a sale, the company gives a discount of 10% on the marked price. If a customer pays ₹540 after the discount, what was the original cost price of the goods?",
    "options": [
      "₹480",
      "₹470",
      "₹460",
      "₹450"
    ],
    "correct": 0,
    "answer": "₹480",
    "solution": "SP = CP × 1.25 × 0.9 = 1.125 CP\n1.125 CP = 540 → CP = ₹480",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 306,
    "question": "Kamlesh offers his customers the following two discount schemes on the sale of an article.\n(i) Successive discounts of 25% and 5%\n(ii) Successive discounts of 20% and 10%\nIf the marked price of the article is ₹1,000, what is the difference (in ₹) between the selling prices of the article under these two schemes?",
    "options": [
      "6.5",
      "7.0",
      "7.5",
      "8.0"
    ],
    "correct": 2,
    "answer": "7.5",
    "solution": "(i) 1000 × 0.75 × 0.95 = 712.5\n(ii) 1000 × 0.80 × 0.90 = 720\nDifference = ₹7.5",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 307,
    "question": "A retailer buys a batch of goods for ₹5,000. Due to a manufacturing defect, 5% of the goods get damaged. If the retailer wants to earn a 20% profit on the remaining goods, at what price should the undamaged goods be sold?",
    "options": [
      "₹5,800",
      "₹5,700",
      "₹6,000",
      "₹5,900"
    ],
    "correct": 1,
    "answer": "₹5,700",
    "solution": "Cost of undamaged goods = 95% of 5000 = ₹4,750\nSelling price for 20% profit = 4750 × 1.2 = ₹5,700",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 308,
    "question": "The marked price of an article is 25% more than its cost price. If a discount of 40% is given on the article under a scheme, find the loss percentage.",
    "options": [
      "15%",
      "20%",
      "25%",
      "30%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Let CP = 100, so MP = 125\nSP = 125 × 0.6 = 75\nLoss = 100 − 75 = 25, i.e. 25%",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "On giving a discount of 35% on the marked price of an article, there is a profit of 35%. What will be the profit percentage if the discount is 45%?",
    "options": [
      "11 3/13 %",
      "13 3/17 %",
      "14 3/13 %",
      "17 1/13 %"
    ],
    "correct": 2,
    "answer": "14 3/13 %",
    "solution": "Let MP = 100; SP = 65 = 1.35 × CP, so CP = 65/1.35\nNew SP = 55\nProfit % = (55 × 1.35/65 − 1) × 100 = 9.25/65 × 100\n= 14 3/13 %",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 310,
    "question": "A shopkeeper buys 1800 kg of wheat for ₹32,400. If 20% of this wheat gets spoiled due to rain, then at what rate (₹/kg) should he sell the remaining wheat to earn a 20% profit?",
    "options": [
      "27",
      "29",
      "25",
      "26"
    ],
    "correct": 0,
    "answer": "27",
    "solution": "Required SP = 32400 × 1.2 = ₹38,880\nRemaining wheat = 80% of 1800 = 1440 kg\nRate = 38880 ÷ 1440 = ₹27/kg",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "A coffee maker with a marked price of ₹4,000 is available at successive discounts of 15%, 10% and 5%. Find the selling price of the coffee maker.",
    "options": [
      "₹2,903",
      "₹2,905",
      "₹2,907",
      "₹2,900"
    ],
    "correct": 2,
    "answer": "₹2,907",
    "solution": "SP = 4000 × 0.85 × 0.90 × 0.95\n= 3400 × 0.855 = ₹2,907",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 312,
    "question": "Due to weather conditions, Rawat has to sell vegetables worth ₹4,960 for ₹4,712. What percentage of loss does he incur?",
    "options": [
      "5%",
      "20%",
      "10%",
      "15%"
    ],
    "correct": 0,
    "answer": "5%",
    "solution": "Loss = 4960 − 4712 = ₹248\nLoss % = 248/4960 × 100 = 5%",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "A shopkeeper marks his goods 32% above the cost price and gives a discount of 21% on the marked price. Find his profit percentage on the goods.",
    "options": [
      "4.82%",
      "8.42%",
      "4.28%",
      "8.24%"
    ],
    "correct": 2,
    "answer": "4.28%",
    "solution": "Let CP = 100, MP = 132\nSP = 132 × 0.79 = 104.28\nProfit = 4.28%",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 314,
    "question": "Samendra bought some watermelons for ₹1,500. He sold one-fourth of them at a loss of 12%. At what profit percentage should the remaining watermelons be sold so that there is a profit of 25% on the whole transaction (correct to two decimal places)?",
    "options": [
      "37.33%",
      "33.73%",
      "33.43%",
      "37.65%"
    ],
    "correct": 0,
    "answer": "37.33%",
    "solution": "Required total SP = 1500 × 1.25 = 1875\nOne-fourth costs 375, sold at 375 × 0.88 = 330\nRemaining cost 1125 must sell for 1545\nProfit % = 420/1125 × 100 = 37.33%",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "A mobile phone dealer buys a phone for ₹10,000 and sells it for ₹12,000. Later, he learns that he could have sold it for ₹13,000. What percentage loss does he incur?",
    "options": [
      "20%",
      "15%",
      "10%",
      "25%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Missed amount = 13000 − 12000 = ₹1,000\nThe loss is measured against the cost price\nLoss % = 1000/10000 × 100 = 10%",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 316,
    "question": "A retailer gets a discount of 40% on the marked price of an article. If the retailer sells it at the marked price, what is his profit percentage?",
    "options": [
      "37 2/3 %",
      "66 2/3 %",
      "66 1/3 %",
      "33 1/3 %"
    ],
    "correct": 1,
    "answer": "66 2/3 %",
    "solution": "Let MP = 100, so retailer's CP = 60\nSP = 100, profit = 40\nProfit % = 40/60 × 100 = 66 2/3 %",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "What is the difference (in ₹) between a discount of 37% on a sum of ₹2,635 and two successive discounts of 23% and 7% on the same sum? (Correct to 2 decimal places)",
    "options": [
      "226.87",
      "235.65",
      "242.25",
      "248.36"
    ],
    "correct": 0,
    "answer": "226.87",
    "solution": "Single discount = 37% of 2635 = 974.95\nSuccessive: 1 − 0.77 × 0.93 = 0.2839 → 28.39% of 2635 = 748.08\nDifference = 974.95 − 748.08 = 226.87",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 318,
    "question": "A shopkeeper cheats by 25% in weight while buying rice and cheats by 25% while selling it. If he sells the rice at a 12.5% profit, find his net profit percentage.",
    "options": [
      "87.5%",
      "62.5%",
      "92.5%",
      "82.5%"
    ],
    "correct": 0,
    "answer": "87.5%",
    "solution": "Buying: gets 1.25 kg for the price of 1 kg. Selling: gives 0.75 kg for the price of 1 kg.\nGain from weights = 1.25/0.75 = 5/3\nWith 12.5% profit: 5/3 × 1.125 = 1.875 → profit 87.5%",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 319,
    "question": "In a showroom, a hand mixer has a marked price of ₹2,000 and is being sold at successive discounts of 15% and 10%. What is its net selling price in rupees?",
    "options": [
      "1,560",
      "1,440",
      "1,600",
      "1,530"
    ],
    "correct": 3,
    "answer": "1,530",
    "solution": "SP = 2000 × 0.85 × 0.90\n= ₹1,530",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "A shopkeeper charges his customer 14% more than the cost price. If a customer paid ₹18,240 for a mobile phone, what was the cost price of the mobile phone?",
    "options": [
      "₹16,000",
      "₹15,686.40",
      "₹20,793.60",
      "₹16,600"
    ],
    "correct": 0,
    "answer": "₹16,000",
    "solution": "CP × 1.14 = 18240\nCP = 18240 ÷ 1.14 = ₹16,000",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "To clear old stock, Arshad gives his customers 12 glasses free on buying 24 glasses under a discount scheme. What is the effective percentage discount given by Arshad to his customers?",
    "options": [
      "33 1/3 %",
      "30 1/3 %",
      "32 2/3 %",
      "34 2/3 %"
    ],
    "correct": 0,
    "answer": "33 1/3 %",
    "solution": "Customer gets 36 glasses for the price of 24\nDiscount = 12/36 × 100\n= 33 1/3 %",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "The profit earned by selling an article for ₹86 is twice the loss incurred by selling the same article for ₹53. Find the cost price.",
    "options": [
      "₹33",
      "₹75",
      "₹22",
      "₹64"
    ],
    "correct": 3,
    "answer": "₹64",
    "solution": "86 − CP = 2(CP − 53)\n3 CP = 192\nCP = ₹64",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 323,
    "question": "Deep sells two fans at ₹480 each. On one fan he earns a profit of 20% and on the other he suffers a loss of 20%. What is his overall loss (in ₹)?",
    "options": [
      "10",
      "40",
      "20",
      "30"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "CP of first = 480 ÷ 1.2 = 400; CP of second = 480 ÷ 0.8 = 600\nTotal CP = 1000, total SP = 960\nLoss = ₹40",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 324,
    "question": "The marked price of a battery-operated rickshaw is ₹90,000. It is available for sale at two successive discounts of 10% and 5%. What is the selling price (in ₹) of the rickshaw?",
    "options": [
      "75,850",
      "76,950",
      "77,850",
      "78,950"
    ],
    "correct": 1,
    "answer": "76,950",
    "solution": "SP = 90000 × 0.90 × 0.95\n= ₹76,950",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "A sells an article to B at a profit of 10%, B sells the same article to C at a profit of 60%, and C sells the same article to D at a profit of 12.5%. If D paid ₹59.40 for the article, at what price did A buy it?",
    "options": [
      "₹28",
      "₹32",
      "₹30",
      "₹34"
    ],
    "correct": 2,
    "answer": "₹30",
    "solution": "A's cost × 1.1 × 1.6 × 1.125 = 59.40\nA's cost × 1.98 = 59.40\nA's cost = ₹30",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 326,
    "question": "Meena gets 6 bangles free on buying 24 bangles. What percentage discount does Meena get?",
    "options": [
      "5%",
      "15%",
      "20%",
      "10%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "She gets 30 bangles for the price of 24\nDiscount = 6/30 × 100 = 20%",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "A trader buys 500 kg of cotton for ₹8,000. If 10% of this cotton is spoiled due to rain, at what rate (₹/kg) should he sell the remaining cotton to earn a 20% profit?",
    "options": [
      "21 1/3",
      "22 1/3",
      "23 1/3",
      "25 1/3"
    ],
    "correct": 0,
    "answer": "21 1/3",
    "solution": "Required selling price = 8000 × 1.2 = ₹9,600\nCotton left = 90% of 500 = 450 kg\nRate = 9600 ÷ 450 = 21 1/3 ₹/kg",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 328,
    "question": "The marked price of an article is 1.4 times its cost price. What percentage discount can a shopkeeper give to earn a profit of 23.2%?",
    "options": [
      "15%",
      "12%",
      "13%",
      "17%"
    ],
    "correct": 1,
    "answer": "12%",
    "solution": "Let CP = 100, MP = 140\nRequired SP = 123.2\nDiscount = 16.8/140 × 100 = 12%",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "A dishonest trader claims to sell his goods at cost price, but he uses a false weight of 850 grams instead of 1 kg. Find his profit percentage (correct to two decimal places).",
    "options": [
      "17.54%",
      "17.45%",
      "17.65%",
      "17.56%"
    ],
    "correct": 2,
    "answer": "17.65%",
    "solution": "He gains 150 g on every 850 g sold.\nProfit % = 150/850 × 100 ≈ 17.65%",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "A shopkeeper gives a 22% discount to his customers and still earns a profit of 36%. If the cost of the article to the shopkeeper is ₹1,092, find the marked price (in ₹) of the article.",
    "options": [
      "1,904",
      "2,024",
      "1,792",
      "1,872"
    ],
    "correct": 0,
    "answer": "1,904",
    "solution": "SP = 1092 × 1.36 = ₹1,485.12\nMP = 1485.12 ÷ 0.78 = ₹1,904",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 331,
    "question": "By selling 60 pens, a man gains a profit equal to the selling price of 12 pens. What is his profit percentage?",
    "options": [
      "22%",
      "20%",
      "27%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "SP of 60 − CP of 60 = SP of 12 → CP of 60 = SP of 48\nProfit on CP of 48 pens' SP = SP of 12\nProfit % = 12/48 × 100 = 25%",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 332,
    "question": "After giving an 18% discount on the marked price, Ramesh sells an article for ₹34,440 and still earns a 40% profit. If Ramesh sells the article with a 12% discount on the marked price, what will be his profit (correct to two decimal places)?",
    "options": [
      "48.42%",
      "48.24%",
      "50.42%",
      "50.24%"
    ],
    "correct": 3,
    "answer": "50.24%",
    "solution": "MP = 34440 ÷ 0.82 = ₹42,000; CP = 34440 ÷ 1.4 = ₹24,600\nNew SP = 42000 × 0.88 = ₹36,960\nProfit = 12360/24600 × 100 ≈ 50.24%",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 333,
    "question": "By selling 22 articles, Rohit gains the selling price of 6 articles. What is his profit percentage?",
    "options": [
      "33 1/3 %",
      "37 1/3 %",
      "33 1/2 %",
      "37 1/2 %"
    ],
    "correct": 3,
    "answer": "37 1/2 %",
    "solution": "SP of 22 − CP of 22 = SP of 6 → CP of 22 = SP of 16\nProfit = SP of 6 on a cost of SP of 16\nProfit % = 6/16 × 100 = 37 1/2 %",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 334,
    "question": "A shopkeeper sells an article at a 20% discount on the marked price and earns a 90% profit. If he sells the same article at a 40% discount, what will be his new profit percentage?",
    "options": [
      "48.2%",
      "41.8%",
      "45.8%",
      "42.5%"
    ],
    "correct": 3,
    "answer": "42.5%",
    "solution": "Let MP = 100: SP = 80 = 1.9 × CP → CP = 80/1.9\nNew SP = 60\nNew profit = 60 × 1.9/80 − 1 = 1.425 − 1 = 42.5%",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 335,
    "question": "Sandeep made a profit of 22% when he sold an overcoat for ₹8,540. Find the cost price of the overcoat.",
    "options": [
      "₹7,000",
      "₹6,000",
      "₹6,500",
      "₹7,500"
    ],
    "correct": 0,
    "answer": "₹7,000",
    "solution": "SP = 1.22 × CP\nCP = 8540 ÷ 1.22 = ₹7,000",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 336,
    "question": "The marked price of an article is ₹2,800. It is sold at three successive discounts of 15%, 8% and 5%. Find the selling price of the article (in ₹).",
    "options": [
      "2,080.12",
      "1,890.20",
      "1,997.26",
      "1,923.56"
    ],
    "correct": 0,
    "answer": "2,080.12",
    "solution": "SP = 2800 × 0.85 × 0.92 × 0.95\n= 2380 × 0.92 × 0.95 = 2189.6 × 0.95\n= ₹2,080.12",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 337,
    "question": "The marked price of a table is ₹5,980. If the shopkeeper offers a discount of 18%, what is its selling price (in ₹, to the nearest rupee)?",
    "options": [
      "4,940",
      "4,490",
      "4,094",
      "4,904"
    ],
    "correct": 3,
    "answer": "4,904",
    "solution": "SP = 5980 × 0.82 = 4903.6\nTo the nearest rupee = ₹4,904",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 338,
    "question": "A vegetable vendor bought 100 kg of potatoes at the rate of ₹19 per kg and spent ₹100 as cartage. He sold 60 kg of potatoes with a 50% profit and half of the remaining stock with a 40% profit. He sold half of the still remaining potatoes with a 25% profit. What profit percentage (as a fraction) should he aim for when selling the ultimate remaining potatoes to achieve an overall profit of 42%?",
    "options": [
      "0.1",
      "0.15",
      "0.12",
      "0.16"
    ],
    "correct": 1,
    "answer": "0.15",
    "solution": "Total cost = 1900 + 100 = ₹2000, i.e. ₹20 per kg; target revenue = ₹2840\nSales: 60 kg × 30 = 1800; 20 kg × 28 = 560; 10 kg × 25 = 250\nLast 10 kg must bring 2840 − 2610 = ₹230 against cost ₹200\nProfit = 30/200 = 0.15 (15%)",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 339,
    "question": "A trader sells pulses at a 32% profit and uses weights 20% less than the actual measure. Find his gain percentage.",
    "options": [
      "72%",
      "62%",
      "58%",
      "65%"
    ],
    "correct": 3,
    "answer": "65%",
    "solution": "He gives 80 g for the price of 100 g, and charges 132 for cost 100\nCost of 80 g = 80; he receives 132\nGain = (132 − 80)/80 × 100 = 65%",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 340,
    "question": "A shopkeeper kept the marked price of an item at ₹500. He sold it at a scheme discount of 10% and 20% and got a profit of 25%. What was the cost price of the item?",
    "options": [
      "₹188",
      "₹482",
      "₹288",
      "₹384"
    ],
    "correct": 2,
    "answer": "₹288",
    "solution": "SP = 500 × 0.9 × 0.8 = ₹360\nCP = 360 ÷ 1.25 = ₹288",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 341,
    "question": "A shopkeeper wanted to sell ₹2,000 worth of products. But he had two options, giving three successive discounts of 10% each or giving a single discount of 28%. What was the difference between the two options of discounts (in rupees)?",
    "options": [
      "16",
      "28",
      "18",
      "22"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Three discounts: 2000 × 0.9³ = 1458, discount = 542\nSingle 28%: discount = 560\nDifference = 560 − 542 = ₹18",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 342,
    "question": "The cost price of two articles is equal. One article is sold at a profit of 12% and the other article for ₹3,600 more than the first. If the net profit is 15 27/51%, then what is the cost price of each article?",
    "options": [
      "₹50,990",
      "₹50,000",
      "₹51,000",
      "₹52,150"
    ],
    "correct": 2,
    "answer": "₹51,000",
    "solution": "Let each CP = x; first SP = 1.12x, second SP = 1.12x + 3600\nTotal profit = 0.24x + 3600 on cost 2x\n15 27/51% = 792/51 % = 264/1700\n(0.24x + 3600)/2x = 264/1700 gives 0.24x + 3600 = 0.3106x\nx = 3600 × 85/6 = ₹51,000",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 343,
    "question": "A trader sells an article at 16% below its cost price. Had he sold it for ₹192.20 more, he would have gained 15%. The new selling price (in ₹) of the article is:",
    "options": [
      "724",
      "742",
      "731",
      "713"
    ],
    "correct": 3,
    "answer": "713",
    "solution": "From 16% loss to 15% gain = 31% of CP\n31% of CP = 192.20, so CP = ₹620\nNew SP = 1.15 × 620 = ₹713",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "A shopkeeper offers a discount of 24% on the marked price. On a special sale day, he offers an extra 30% off coupon after the first discount. If the article was sold for ₹7,700.70, what is the marked price (in ₹) of the article?",
    "options": [
      "17475",
      "14745",
      "14475",
      "17745"
    ],
    "correct": 2,
    "answer": "14475",
    "solution": "SP = MP × 0.76 × 0.70 = 0.532 MP\nMP = 7700.70 ÷ 0.532 = ₹14,475",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 345,
    "question": "A dishonest dealer sells an article at a 10% loss on the cost price but uses a weight of 40 g instead of 50 g. What is his percentage of profit?",
    "options": [
      "12.5%",
      "10.0%",
      "11.5%",
      "18.4%"
    ],
    "correct": 0,
    "answer": "12.5%",
    "solution": "Let cost of 50 g = 100; he charges 90 but gives 40 g\nCost of 40 g = 80\nProfit = (90 − 80)/80 × 100 = 12.5%",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 346,
    "question": "A trader gives a 40% discount on his goods. Further, he gives 20% discount on the goods. Find the single discount equivalent to these two successive discounts.",
    "options": [
      "30%",
      "60%",
      "50%",
      "52%"
    ],
    "correct": 3,
    "answer": "52%",
    "solution": "Price paid = 0.6 × 0.8 = 0.48 of marked price\nSingle discount = 52%",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "A person bought two buffaloes for ₹11,520. One is sold at a loss of 15% and the other is sold at a gain of 19%. If the selling price of both buffaloes is equal, find the cost price of the first one.",
    "options": [
      "₹6,700",
      "₹6,720",
      "₹6,710",
      "₹6,715"
    ],
    "correct": 1,
    "answer": "₹6,720",
    "solution": "0.85x = 1.19(11520 − x)\nCP ratio x : y = 1.19 : 0.85 = 7 : 5\nFirst = 11520 × 7/12 = ₹6,720",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 348,
    "question": "The marked price of an immersion rod in an electronic store is ₹900. The store offers a discount of 12% on its sale. At what price (in ₹) can a customer buy it from the electronic store?",
    "options": [
      "782",
      "797",
      "787",
      "792"
    ],
    "correct": 3,
    "answer": "792",
    "solution": "Price = 900 × 0.88 = ₹792",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 349,
    "question": "A dishonest dealer claims to sell his products at 24% loss on the cost price but uses 100 g weight instead of 200 g weight. His profit percentage is:",
    "options": [
      "55%",
      "52%",
      "40%",
      "48%"
    ],
    "correct": 1,
    "answer": "52%",
    "solution": "Let 200 g cost 100; he charges 76 for it.\nHe actually gives 100 g, costing 50.\nProfit = (76 − 50)/50 × 100 = 52%",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 350,
    "question": "A shopkeeper sold 3 wristwatches for ₹2,800 each. If he has sold the watches with 40%, 25% and 12% profit, respectively, then find his overall profit percentage (correct to 2 decimal places).",
    "options": [
      "24.55%",
      "24.75%",
      "24.19%",
      "24.63%"
    ],
    "correct": 3,
    "answer": "24.63%",
    "solution": "CPs: 2800/1.4 = 2000, 2800/1.25 = 2240, 2800/1.12 = 2500\nTotal CP = 6740, total SP = 8400\nProfit % = 1660/6740 × 100 ≈ 24.63%",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 351,
    "question": "A shopkeeper offers a 10% discount on dairy products and still manages to make a 20% profit. What is the actual cost (in ₹) to the shopkeeper of a dairy product marked ₹420?",
    "options": [
      "325",
      "340",
      "350",
      "315"
    ],
    "correct": 3,
    "answer": "315",
    "solution": "SP = 420 × 0.9 = 378\nCP = 378 ÷ 1.2 = ₹315",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "A seller marks an item for ₹500 and sells it at a discount of 25%. He also gives a gift worth ₹65. If he still makes 24% profit, then the cost price of the item (in ₹) is:",
    "options": [
      "320",
      "270",
      "250",
      "280"
    ],
    "correct": 2,
    "answer": "250",
    "solution": "Net SP = 500 × 0.75 − 65 = 375 − 65 = 310\nCP = 310 ÷ 1.24 = ₹250",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 353,
    "question": "The marked price of a cycle is Rs. 2700. If 10 percent discount is given, then what will be the selling price of the cycle?",
    "options": [
      "Rs. 2430",
      "Rs. 2500",
      "Rs. 2400",
      "Rs. 2560"
    ],
    "correct": 0,
    "answer": "Rs. 2430",
    "solution": "SP = 2700 × 90/100\n= Rs. 2430",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 354,
    "question": "An article is sold for Rs. 4400 at a loss of 20 percent. What is the cost price of the article?",
    "options": [
      "Rs. 5500",
      "Rs. 5000",
      "Rs. 5200",
      "Rs. 6200"
    ],
    "correct": 0,
    "answer": "Rs. 5500",
    "solution": "SP = 80% of CP\nCP = 4400 ÷ 0.8 = Rs. 5500",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "An item is sold for Rs. 4964 after two successive discounts of 30 percent and 10 percent. What is the marked price of the article?",
    "options": [
      "Rs. 7200.47",
      "Rs. 7879.36",
      "Rs. 7120.46",
      "Rs. 6600"
    ],
    "correct": 1,
    "answer": "Rs. 7879.36",
    "solution": "SP = MP × 0.7 × 0.9 = 0.63 MP\nMP = 4964 ÷ 0.63 ≈ Rs. 7879.36",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "A person bought an article and sold it at a loss of 10 percent. If he had bought it for 30 percent less price and sold it for Rs. 20 more, then he would earn a profit of 40 percent. What is the cost price of the article?",
    "options": [
      "Rs. 250",
      "Rs. 200",
      "Rs. 300",
      "Rs. 350"
    ],
    "correct": 0,
    "answer": "Rs. 250",
    "solution": "Let CP = x, SP = 0.9x\nNew CP = 0.7x, new SP = 1.4 × 0.7x = 0.98x\n0.98x − 0.9x = 20 → x = Rs. 250",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 357,
    "question": "Abhishek marks the price of his laptop 80 percent above the cost price. He allows his customer a discount of 25 percent on the marked price. What is the profit percentage?",
    "options": [
      "40 percent",
      "25 percent",
      "35 percent",
      "55 percent"
    ],
    "correct": 2,
    "answer": "35 percent",
    "solution": "Let CP = 100, MP = 180\nSP = 180 × 0.75 = 135\nProfit = 35%",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 358,
    "question": "The profit earned on selling an article for Rs. 4550 is 5 times the loss incurred on selling the same article for Rs. 3290. What will be the selling price of the article to earn a profit of 20 percent?",
    "options": [
      "Rs. 3900",
      "Rs. 4200",
      "Rs. 4000",
      "Rs. 4500"
    ],
    "correct": 1,
    "answer": "Rs. 4200",
    "solution": "Let CP = C: 4550 − C = 5(C − 3290)\n6C = 4550 + 16450 = 21000 → C = 3500\nSP for 20% profit = 3500 × 1.2 = Rs. 4200",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 359,
    "question": "Cost price of a cooler is Rs. 6400. If the profit percentage is 24 percent, then what is the selling price of the cooler?",
    "options": [
      "Rs. 7936",
      "Rs. 8239",
      "Rs. 7256",
      "Rs. 8456"
    ],
    "correct": 0,
    "answer": "Rs. 7936",
    "solution": "SP = 6400 × 1.24 = Rs. 7936",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 360,
    "question": "If the ratio of marked price and selling price of an article is 13 : 9, then what is the discount percentage?",
    "options": [
      "30.77 percent",
      "28.76 percent",
      "25 percent",
      "32.77 percent"
    ],
    "correct": 0,
    "answer": "30.77 percent",
    "solution": "Discount = 13 − 9 = 4 on MP 13\n4/13 × 100 ≈ 30.77%",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 361,
    "question": "The marked price of an article is 250 percent of the cost price. If 50 percent discount is given, then what will be the profit percentage?",
    "options": [
      "25 percent",
      "20 percent",
      "10 percent",
      "15 percent"
    ],
    "correct": 0,
    "answer": "25 percent",
    "solution": "Let CP = 100, MP = 250\nSP = 250 × 0.5 = 125\nProfit = 25%",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "The difference between cost price and selling price of a watch is Rs. 560. If profit percentage is 35 percent, then what is the selling price?",
    "options": [
      "Rs. 2160",
      "Rs. 2240",
      "Rs. 2340",
      "Rs. 2200"
    ],
    "correct": 0,
    "answer": "Rs. 2160",
    "solution": "35% of CP = 560 → CP = 1600\nSP = 1600 + 560 = Rs. 2160",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "Ramesh earns a profit of Rs. 46 by selling an article for Rs. 236. What is the profit percentage?",
    "options": [
      "30.03 percent",
      "27.27 percent",
      "24.21 percent",
      "26.66 percent"
    ],
    "correct": 2,
    "answer": "24.21 percent",
    "solution": "CP = 236 − 46 = 190\nProfit % = 46/190 × 100 ≈ 24.21%",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "What is the discount percentage offered on a book having marked price Rs. 3800 being sold at Rs. 2128?",
    "options": [
      "45 percent",
      "50 percent",
      "44 percent",
      "56 percent"
    ],
    "correct": 2,
    "answer": "44 percent",
    "solution": "Discount = 3800 − 2128 = 1672\n1672/3800 × 100 = 44%",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 365,
    "question": "The marked price of a shirt is twice of the cost price. To earn a gain of 20 percent, what should be the discount percentage?",
    "options": [
      "40 percent",
      "37 percent",
      "47 percent",
      "45 percent"
    ],
    "correct": 0,
    "answer": "40 percent",
    "solution": "Let CP = 100, so MP = 200\nFor 20% gain, SP = 120\nDiscount = 80 on 200 = 40%",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "A table is purchased for Rs. 8500 and sold for Rs. 8000. What is the loss percentage?",
    "options": [
      "5.88 percent",
      "10 percent",
      "5 percent",
      "7.5 percent"
    ],
    "correct": 0,
    "answer": "5.88 percent",
    "solution": "Loss = 8500 − 8000 = 500\nLoss% = 500/8500 × 100 ≈ 5.88%",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "Last year Neil bought two watches. This year he sold them for ₹15,000 each. On one, he made a 25% profit and on the other, he had a x% loss. If his net loss is ₹2000, then find the value of x.",
    "options": [
      "50",
      "40",
      "25",
      "80"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "First watch: CP = 15000 ÷ 1.25 = 12000, profit = 3000\nNet loss 2000, so loss on second = 3000 + 2000 = 5000\nSecond CP = 15000 + 5000 = 20000\nx = 5000/20000 × 100 = 25",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 368,
    "question": "If Marked price of an article is Rs. 2500 and selling price is Rs. 2000. What is the discount percentage?",
    "options": [
      "10",
      "25",
      "15",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Discount = 2500 − 2000 = 500\nDiscount% = 500/2500 × 100 = 20",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "If the marked price and the selling price of an article are Rs. 2450 and Rs. 1960 respectively, what is the discount percentage?",
    "options": [
      "25 percent",
      "20 percent",
      "24 percent",
      "15 percent"
    ],
    "correct": 1,
    "answer": "20 percent",
    "solution": "Discount = 2450 − 1960 = 490\nDiscount% = 490/2450 × 100 = 20%",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "Find the single discount equivalent to two successive discounts of 15% and 10%.",
    "options": [
      "21.8%",
      "24.5%",
      "23.5%",
      "22.5%"
    ],
    "correct": 2,
    "answer": "23.5%",
    "solution": "Equivalent discount = a + b − ab/100\n= 15 + 10 − 150/100 = 23.5%",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "A trader marks the price of his goods 40 percent above the cost price. He gives some discount and earns a 10 percent profit. What is the discount percentage?",
    "options": [
      "20 percent",
      "21.42 percent",
      "14.28 percent",
      "25 percent"
    ],
    "correct": 1,
    "answer": "21.42 percent",
    "solution": "Let CP = 100, so MP = 140 and SP = 110\nDiscount = 30 on 140\nDiscount% = 30/140 × 100 ≈ 21.42%",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 372,
    "question": "If the cost price of an article is 5/8 of its selling price, then what is the profit percentage?",
    "options": [
      "60 percent",
      "30 percent",
      "45 percent",
      "75 percent"
    ],
    "correct": 0,
    "answer": "60 percent",
    "solution": "Let SP = 8, then CP = 5\nProfit = 3\nProfit% = 3/5 × 100 = 60%",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "The difference between cost price and selling price of a table is Rs. 224. If loss percentage is 40 percent, then what is the selling price?",
    "options": [
      "Rs. 336",
      "Rs. 352",
      "Rs. 306",
      "Rs. 406"
    ],
    "correct": 0,
    "answer": "Rs. 336",
    "solution": "Loss = 40% of CP = 224\nCP = 224 ÷ 0.4 = 560\nSP = 560 − 224 = Rs. 336",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "Umesh sells an article and earns a profit of 75 percent. What will be the ratio of cost price and selling price?",
    "options": [
      "4 : 7",
      "8 : 5",
      "5 : 8",
      "7 : 4"
    ],
    "correct": 0,
    "answer": "4 : 7",
    "solution": "Let CP = 100, then SP = 175\nCP : SP = 100 : 175 = 4 : 7",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 375,
    "question": "Hiten marks his pen at Rs. 15625 and after allowing discount of 20 percent, he still earns 25 percent profit. What is the cost price of the pen?",
    "options": [
      "Rs. 10000",
      "Rs. 11800",
      "Rs. 10500",
      "Rs. 12500"
    ],
    "correct": 0,
    "answer": "Rs. 10000",
    "solution": "SP = 15625 × 0.8 = 12500\nCP = 12500 ÷ 1.25 = Rs. 10000",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "Find the rate of discount when the marked price is ₹2280 and the selling price is ₹1482.",
    "options": [
      "35%",
      "40%",
      "25%",
      "33%"
    ],
    "correct": 0,
    "answer": "35%",
    "solution": "Discount = 2280 − 1482 = 798\nRate = 798/2280 × 100 = 35%",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "A bicycle was bought for $120 and sold at a profit of 15%. Find the selling price.",
    "options": [
      "$138",
      "$111",
      "$142",
      "$127"
    ],
    "correct": 0,
    "answer": "$138",
    "solution": "Profit = 15% of 120 = 18\nSP = 120 + 18 = $138",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "Dinesh purchases 12 dozens of apples at the rate of Rs. 300 per dozen. He sells each apple at the rate of Rs. 30. What is the profit of Dinesh?",
    "options": [
      "25 percent",
      "15 percent",
      "10 percent",
      "20 percent"
    ],
    "correct": 3,
    "answer": "20 percent",
    "solution": "CP per apple = 300 ÷ 12 = Rs. 25\nSP per apple = Rs. 30, profit = 5\nProfit% = 5/25 × 100 = 20%",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "Successive discounts of 15% and 12% are equivalent to a single discount of:",
    "options": [
      "20%",
      "27%",
      "18.5%",
      "25.2%"
    ],
    "correct": 3,
    "answer": "25.2%",
    "solution": "Equivalent discount = a + b − ab/100\n= 15 + 12 − 180/100 = 25.2%",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "Ritu sold a camera for ₹24000, earning a profit of 20%. If she wanted to earn a profit of 25%, at what price should she have sold the camera?",
    "options": [
      "Rs. 27000",
      "Rs. 22000",
      "Rs. 24000",
      "Rs. 25000"
    ],
    "correct": 3,
    "answer": "Rs. 25000",
    "solution": "CP = 24000 ÷ 1.2 = 20000\nFor 25% profit, SP = 20000 × 1.25 = Rs. 25000",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "The marked price of an article is Rs. 1960. A discount of 30 percent is given on it. What is the selling price of the article?",
    "options": [
      "Rs. 1522",
      "Rs. 1372",
      "Rs. 1342",
      "Rs. 1442"
    ],
    "correct": 1,
    "answer": "Rs. 1372",
    "solution": "SP = 70% of 1960\n= 0.7 × 1960 = Rs. 1372",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "The profit on a mobile is 250 percent of its cost price. If the cost price is increased by 50 percent but the selling price remains unchanged, what is the new profit percentage?",
    "options": [
      "150 percent",
      "133.33 percent",
      "100 percent",
      "120 percent"
    ],
    "correct": 1,
    "answer": "133.33 percent",
    "solution": "Let CP = 100, profit = 250, so SP = 350\nNew CP = 150, SP still 350, profit = 200\nProfit% = 200/150 × 100 = 133.33%",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 383,
    "question": "The marked price of an article is 160 percent of its cost price. A discount of 35 percent is given. What is the profit percentage?",
    "options": [
      "6 percent",
      "5 percent",
      "4.5 percent",
      "4 percent"
    ],
    "correct": 3,
    "answer": "4 percent",
    "solution": "Let CP = 100, so MP = 160\nSP = 160 × 0.65 = 104\nProfit = 4%",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 384,
    "question": "If the selling price of a shirt is 35 percent of its cost price, what is the loss percentage?",
    "options": [
      "60 percent",
      "55 percent",
      "70 percent",
      "65 percent"
    ],
    "correct": 3,
    "answer": "65 percent",
    "solution": "Let CP = 100, then SP = 35\nLoss = 65 on 100 = 65%",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "By selling a cup for Rs. 1792 a man earns a profit of 12 percent. If he sells it for Rs. 1472, then what will be the loss percent?",
    "options": [
      "8 percent",
      "12 percent",
      "15 percent",
      "6 percent"
    ],
    "correct": 0,
    "answer": "8 percent",
    "solution": "CP = 1792 ÷ 1.12 = 1600\nLoss = 1600 − 1472 = 128\nLoss% = 128/1600 × 100 = 8%",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "A man buys 15 mangoes for a rupee. How many mangoes had he sold for a rupee so that there is a loss of 25 percent?",
    "options": [
      "17",
      "20",
      "38",
      "28"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "CP of one mango = 1/15 rupee\nFor 25% loss, SP of one mango = 0.75 × 1/15 = 1/20 rupee\nSo he sells 20 mangoes for a rupee",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 387,
    "question": "A shirt is marked at ₹1200, and a discount of 15% is offered. Find the selling price of this shirt.",
    "options": [
      "Rs. 1290",
      "Rs. 1200",
      "Rs. 1020",
      "Rs. 1270"
    ],
    "correct": 2,
    "answer": "Rs. 1020",
    "solution": "Discount = 15% of 1200 = 180\nSP = 1200 − 180 = Rs. 1020",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "On selling a watch at 3/10 of the marked price there is a loss of 16 percent. What will be the ratio of the marked price and cost price of the watch?",
    "options": [
      "7 : 4",
      "8 : 5",
      "14 : 5",
      "19 : 8"
    ],
    "correct": 2,
    "answer": "14 : 5",
    "solution": "SP = 3/10 × MP = 0.84 × CP\nMP/CP = 0.84 ÷ 0.3 = 2.8\nMP : CP = 14 : 5",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 389,
    "question": "The marked price of an article is 60 percent more than its cost price. If the article is sold for Rs. 300 after offering a discount of Rs. 20, then what will be the profit percentage?",
    "options": [
      "45 percent",
      "60 percent",
      "40 percent",
      "50 percent"
    ],
    "correct": 3,
    "answer": "50 percent",
    "solution": "Marked price = 300 + 20 = Rs. 320\nCost price = 320 ÷ 1.6 = Rs. 200\nProfit = 300 − 200 = Rs. 100\nProfit % = 100/200 × 100 = 50%",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 390,
    "question": "A pair of shoes is sold for ₹960 after a discount of 25%. Find the marked price.",
    "options": [
      "Rs. 1280",
      "Rs. 1240",
      "Rs. 1200",
      "Rs. 1220"
    ],
    "correct": 0,
    "answer": "Rs. 1280",
    "solution": "Selling price = 75% of marked price\nMarked price = 960 ÷ 0.75 = Rs. 1280",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "A shirt was sold for $40, incurring a loss of 20%. Find the cost price.",
    "options": [
      "$55",
      "$50",
      "$35",
      "$30"
    ],
    "correct": 1,
    "answer": "$50",
    "solution": "Selling price = 80% of cost price\nCost price = 40 ÷ 0.8 = $50",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "A person loses 35 percent on selling a book for Rs. 2860. At what price should he sell the book to earn a profit of 20 percent?",
    "options": [
      "Rs. 5460",
      "Rs. 6460",
      "Rs. 5280",
      "Rs. 5540"
    ],
    "correct": 2,
    "answer": "Rs. 5280",
    "solution": "Cost price = 2860 ÷ 0.65 = Rs. 4400\nFor 20% profit: 4400 × 1.2 = Rs. 5280",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "If 60 tables are bought for Rs. 14800, then how many tables should be sold for Rs. 14800 to earn a profit of 20 percent?",
    "options": [
      "48",
      "50",
      "54",
      "40"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "Selling price of n tables = 1.2 × cost price of n tables\nRs. 14800 is the cost of 60 tables, so it must be the selling price of 60 ÷ 1.2 tables\nn = 50",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 394,
    "question": "If the selling price and cost price of a shirt are Rs. 1430 and Rs. 1000 respectively, then what is the profit percentage?",
    "options": [
      "37 percent",
      "44 percent",
      "40 percent",
      "43 percent"
    ],
    "correct": 3,
    "answer": "43 percent",
    "solution": "Profit = 1430 − 1000 = Rs. 430\nProfit % = 430/1000 × 100 = 43%",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "The marked price of an article is Rs. 2280. If a discount of 40 percent is given, then what is the selling price of the article?",
    "options": [
      "Rs. 1248",
      "Rs. 1342",
      "Rs. 1368",
      "Rs. 1272"
    ],
    "correct": 2,
    "answer": "Rs. 1368",
    "solution": "Selling price = 60% of 2280\n= 0.6 × 2280 = Rs. 1368",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "If 35% of the marked price is equal to 45% of the cost price, find the profit percentage if no discount is given.",
    "options": [
      "33.5%",
      "22.5%",
      "28.57%",
      "27.56%"
    ],
    "correct": 2,
    "answer": "28.57%",
    "solution": "0.35 × MP = 0.45 × CP, so MP : CP = 9 : 7\nWith no discount, SP = MP\nProfit % = 2/7 × 100 ≈ 28.57%",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 397,
    "question": "Sohan buys 16 oranges for ₹80 and sells 30 oranges for ₹168. Find the percentage of his profit.",
    "options": [
      "14%",
      "12%",
      "10%",
      "11%"
    ],
    "correct": 1,
    "answer": "12%",
    "solution": "CP per orange = 80 ÷ 16 = ₹5\nSP per orange = 168 ÷ 30 = ₹5.60\nProfit % = 0.60/5 × 100 = 12%",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "Find the gain percentage, given that Siddhi sold her scooter for ₹28935 gaining 1/5th of the selling price.",
    "options": [
      "25%",
      "45%",
      "30%",
      "50%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Gain = 1/5 of SP, so CP = 4/5 of SP\nGain % = (1/5) ÷ (4/5) × 100 = 25%",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "The difference between successive discounts of 25% followed by 12% and 20% followed by 15% on the marked price of a saree is ₹50. The marked price of the saree is:",
    "options": [
      "₹625",
      "₹5,000",
      "₹1,250",
      "₹2,500"
    ],
    "correct": 3,
    "answer": "₹2,500",
    "solution": "25% then 12%: 1 − 0.75 × 0.88 = 0.34, i.e. 34%\n20% then 15%: 1 − 0.80 × 0.85 = 0.32, i.e. 32%\n2% of MP = 50\nMP = ₹2,500",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 400,
    "question": "In a stationary shop, a pen is marked as ₹80 and it is sold at a discount of 15%. The shopkeeper also offers a special discount of ₹8 on the pen. Find the cost price of the pen if the shopkeeper earns a profit of 20%.",
    "options": [
      "₹60",
      "₹75",
      "₹62",
      "₹50"
    ],
    "correct": 3,
    "answer": "₹50",
    "solution": "After 15% discount: 80 × 0.85 = ₹68\nAfter special discount: 68 − 8 = ₹60 = SP\nCP = 60 ÷ 1.2 = ₹50",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 401,
    "question": "Manoj buys 1 kg tomato for ₹80 and sells it for ₹90. He also uses a weight of 800 gm in place of 1 kg. What is Manoj's actual profit percentage on the sale of 1 kg tomato?",
    "options": [
      "37.5%",
      "25%",
      "12.5%",
      "40.625%"
    ],
    "correct": 3,
    "answer": "40.625%",
    "solution": "He actually gives 800 g, which costs 0.8 × 80 = ₹64\nHe receives ₹90\nProfit % = (90 − 64)/64 × 100 = 40.625%",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 402,
    "question": "C.P. of 21 books is equal to S.P. of 20 books. What is the gain percentage?",
    "options": [
      "6%",
      "5%",
      "4%",
      "10%"
    ],
    "correct": 1,
    "answer": "5%",
    "solution": "Let CP of 1 book = ₹1; CP of 21 = ₹21 = SP of 20\nSP of 20 = 21, CP of 20 = 20\nGain % = 1/20 × 100 = 5%",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "The marked price of an article is ₹1,680 and it is sold at a discount of 19%. If there is a gain of 8%, then by what percentage above the cost price was the article marked?",
    "options": [
      "33 1/3%",
      "31 1/3%",
      "32 1/3%",
      "35 1/3%"
    ],
    "correct": 0,
    "answer": "33 1/3%",
    "solution": "SP = 1680 × 0.81 = ₹1360.80.\nCP = 1360.80 ÷ 1.08 = ₹1260.\nMark-up = (1680 − 1260) ÷ 1260 × 100 = 33 1/3%.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 404,
    "question": "Amar buys a wall clock for ₹300 and sells it for ₹200. Find his percentage loss.",
    "options": [
      "30.33% loss",
      "31.33% gain",
      "32.33% gain",
      "33.33% loss"
    ],
    "correct": 3,
    "answer": "33.33% loss",
    "solution": "Loss = 300 − 200 = ₹100.\nLoss % = 100 ÷ 300 × 100 = 33.33% loss.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 33% less than what is written on it. Find his profit percentage.",
    "options": [
      "51 34/67%",
      "48 17/67%",
      "50 18/67%",
      "49 17/67%"
    ],
    "correct": 3,
    "answer": "49 17/67%",
    "solution": "He gives 67 g but charges for 100 g.\nProfit = 33 on 67.\nProfit % = 33/67 × 100 = 3300/67 = 49 17/67%.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 406,
    "question": "A man sold his bicycle for ₹810 losing two-fifth of its cost price. What is the loss percentage?",
    "options": [
      "50%",
      "35%",
      "45%",
      "40%"
    ],
    "correct": 3,
    "answer": "40%",
    "solution": "Loss = 2/5 of the cost price.\nLoss % = 2/5 × 100 = 40%.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "A man buys 15 identical articles for a total of ₹15. If he sells each of them for ₹1.32, then his profit percentage is:",
    "options": [
      "23%",
      "50%",
      "8%",
      "32%"
    ],
    "correct": 3,
    "answer": "32%",
    "solution": "Cost of one article = ₹1.\nProfit per article = 1.32 − 1 = ₹0.32.\nProfit % = 0.32 ÷ 1 × 100 = 32%.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "A printer with a marked price of ₹9,000 is offered on successive discounts of 30%, 20%, and 15%. Identify the printer's selling price.",
    "options": [
      "₹4,284",
      "₹4,250",
      "₹4,264",
      "₹4,274"
    ],
    "correct": 0,
    "answer": "₹4,284",
    "solution": "SP = 9000 × 0.70 × 0.80 × 0.85.\n9000 × 0.70 = 6300; × 0.80 = 5040; × 0.85 = ₹4,284.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "If the cost price of a house is 86% of the selling price, then what is the profit percentage, correct up to two decimals?",
    "options": [
      "11.17%",
      "13.22%",
      "16.27%",
      "14.07%"
    ],
    "correct": 2,
    "answer": "16.27%",
    "solution": "Take SP = 100, so CP = 86 and profit = 14.\nProfit % = 14 ÷ 86 × 100 = 16.279...%.\nKeeping two decimals, this is 16.27% (the closest option).",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 410,
    "question": "A shopkeeper marked the price of a commodity at ₹37,000 more than the actual cost. If the shopkeeper allowed a 15% discount, it would fetch ₹7,500 more than if he allowed a 20% discount. Find the cost price.",
    "options": [
      "₹1,31,000",
      "₹1,13,000",
      "₹1,23,000",
      "₹1,50,000"
    ],
    "correct": 1,
    "answer": "₹1,13,000",
    "solution": "The two selling prices differ by 20% − 15% = 5% of MP.\n5% of MP = 7500 → MP = ₹1,50,000.\nCP = 1,50,000 − 37,000 = ₹1,13,000.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 411,
    "question": "Mihir buys a toy for ₹70 and sells it for ₹90. What is his gain percentage?",
    "options": [
      "35.62%",
      "28.57%",
      "25.25%",
      "20%"
    ],
    "correct": 1,
    "answer": "28.57%",
    "solution": "Gain = 90 − 70 = ₹20.\nGain % = 20 ÷ 70 × 100 ≈ 28.57%.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 412,
    "question": "The marked price of a mobile phone at a showroom is ₹25,000 and is sold at successive discounts of 20%, 15% and 10%. Find its selling price.",
    "options": [
      "₹15,000",
      "₹15,300",
      "₹14,000",
      "₹14,960"
    ],
    "correct": 1,
    "answer": "₹15,300",
    "solution": "SP = 25000 × 0.80 × 0.85 × 0.90.\n25000 × 0.80 = 20000; × 0.85 = 17000; × 0.90 = ₹15,300.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 413,
    "question": "The marked price of a speaker is ₹520 and the shopkeeper offers a discount of 10% and still he gains 17%. If no discount is allowed, then find the gain percentage.",
    "options": [
      "27%",
      "30%",
      "20%",
      "25%"
    ],
    "correct": 1,
    "answer": "30%",
    "solution": "SP = 520 × 0.9 = ₹468 = 1.17 × CP → CP = ₹400.\nWithout discount, gain = 520 − 400 = ₹120.\nGain % = 120 ÷ 400 × 100 = 30%.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 414,
    "question": "Pankaj bought a watch at a price range from ₹1,500 to ₹3,000 which are sold at prices ranging from ₹2,500 to ₹3,500. If Pankaj sells such 10 watches, then the greatest possible profit (in ₹) he made with the transaction is:",
    "options": [
      "19,000",
      "23,854",
      "21,765",
      "20,000"
    ],
    "correct": 3,
    "answer": "20,000",
    "solution": "Greatest profit comes from the lowest cost and the highest selling price.\nProfit per watch = 3500 − 1500 = ₹2000.\nFor 10 watches = ₹20,000.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "Vasudha claimed to sell her items at 18% above the cost of production, but used a weight that had 1 kg written on it, though it actually weighed y grams. If the actual profit percentage earned by Vasudha was 33 1/3%, what is the value of y?",
    "options": [
      "885",
      "890",
      "895",
      "880"
    ],
    "correct": 0,
    "answer": "885",
    "solution": "She charges 1.18 × cost of 1000 g but gives only y g.\nActual ratio SP : CP = 1180 : y = 4/3.\ny = 1180 × 3/4 = 885.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 416,
    "question": "A retailer announces a discount of 25% for selling a mobile phone marked at ₹48,000. The cost price of the mobile phone is 45% below the marked price. He offers a further discount of 7.5% if the buyer returns his old mobile phone. What is the ratio of the profit percentages of the retailer with the return of the old mobile phone scheme to that of without the return of the old mobile phone, respectively?",
    "options": [
      "32:23",
      "12:11",
      "11:12",
      "23:32"
    ],
    "correct": 3,
    "answer": "23:32",
    "solution": "CP = 0.55 × 48000 = ₹26,400.\nWithout scheme: SP = 0.75 × 48000 = ₹36,000, profit ₹9,600.\nWith scheme: SP = 36000 × 0.925 = ₹33,300, profit ₹6,900.\nSame CP, so ratio of profit % = 6900 : 9600 = 23 : 32.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 417,
    "question": "Find the gain percentage, given that Aditi sold her scooter for ₹53585 gaining 1/5th of the selling price.",
    "options": [
      "25%",
      "35%",
      "40%",
      "15%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Gain = 1/5 of SP, so CP = 4/5 of SP.\nGain % = (1/5) ÷ (4/5) × 100 = 25%.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "A certain shopping site gave successive discounts of 20% and 30% on purses during a new year sale. What is the actual discount received by the customer?",
    "options": [
      "44%",
      "39%",
      "47%",
      "41%"
    ],
    "correct": 0,
    "answer": "44%",
    "solution": "Price paid = 0.8 × 0.7 = 0.56 of the marked price.\nActual discount = 1 − 0.56 = 44%.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "Annu buys a dress from an online designer portal during a festival sale, marked at a price of ₹9,600. She gets a 15% festive discount and a further 10% discount on checkout as it is her first order from the site. How much did she actually pay for the dress?",
    "options": [
      "₹7,934",
      "₹7,344",
      "₹7,554",
      "₹8,160"
    ],
    "correct": 1,
    "answer": "₹7,344",
    "solution": "After 15% off: 9600 × 0.85 = ₹8160.\nAfter further 10% off: 8160 × 0.9 = ₹7344.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "A shopkeeper sells one-fourth of his items at a loss of 12%, one-third of the remaining items at a profit of 44%, and the rest at a loss of 7%. What is his overall profit/loss percentage?",
    "options": [
      "4.5% loss",
      "4.5% gain",
      "2% loss",
      "2% gain"
    ],
    "correct": 1,
    "answer": "4.5% gain",
    "solution": "Take 12 items costing ₹1 each: 3 sold at 12% loss, 3 at 44% profit, 6 at 7% loss.\nNet = −0.36 + 1.32 − 0.42 = +0.54 on a cost of 12.\nGain % = 0.54 ÷ 12 × 100 = 4.5% gain.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 421,
    "question": "Find the gain percentage, given that Komal sold her scooter for ₹1980 gaining 1/5th of the selling price.",
    "options": [
      "45%",
      "20%",
      "40%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Gain = 1/5 × 1980 = ₹396\nCP = 1980 − 396 = ₹1584\nGain% = 396/1584 × 100 = 25%",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "Ramesh bought a watch for Rs.460 and sold it for Rs.414. Find his percentage of loss.",
    "options": [
      "5%",
      "20%",
      "10%",
      "11%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Loss = 460 − 414 = Rs.46\nLoss% = 46/460 × 100 = 10%",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "By selling a book for ₹480 at marked price, a shopkeeper gains 20%. During a clearance sale, the shopkeeper allows a discount of 10% on the marked price. What is his gain per cent during the sale?",
    "options": [
      "12%",
      "8%",
      "16%",
      "18%"
    ],
    "correct": 1,
    "answer": "8%",
    "solution": "CP = 480 ÷ 1.2 = ₹400\nSale price = 480 × 0.9 = ₹432\nGain% = 32/400 × 100 = 8%",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 424,
    "question": "A bought an item for ₹384 and sold it for ₹576, and B bought another item for ₹1,254 and sold it for ₹1,672. What is the ratio of gain percentage of A to gain percentage of B?",
    "options": [
      "5/3",
      "3/2",
      "5/2",
      "3/4"
    ],
    "correct": 1,
    "answer": "3/2",
    "solution": "A's gain = 192, gain% = 192/384 × 100 = 50%\nB's gain = 418, gain% = 418/1254 × 100 = 100/3%\nRatio = 50 ÷ (100/3) = 3/2",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 425,
    "question": "After successive discounts of 26% and 22.5%, an item was sold at a profit of 24%. If the cost price of the item was ₹925, what was the marked price (in ₹) of the item?",
    "options": [
      "1,975",
      "2,000",
      "2,200",
      "2,250"
    ],
    "correct": 1,
    "answer": "2,000",
    "solution": "SP = 925 × 1.24 = ₹1147\nSP = MP × 0.74 × 0.775 = 0.5735 × MP\nMP = 1147 ÷ 0.5735 = ₹2,000",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 426,
    "question": "On selling a book for ₹348, a shopkeeper loses 13%. In order to gain 22%, he must sell that book for:",
    "options": [
      "₹379",
      "₹369",
      "₹488",
      "₹424"
    ],
    "correct": 2,
    "answer": "₹488",
    "solution": "CP = 348 ÷ 0.87 = ₹400\nSP for 22% gain = 400 × 1.22 = ₹488",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 427,
    "question": "A shopkeeper normally gives a discount of 40%. To increase his sale before off season, he announces an additional discount of 4% upto a specific date. How much additional discount (in ₹) will a customer get on an item marked for ₹500?",
    "options": [
      "₹19",
      "₹11",
      "₹15",
      "₹12"
    ],
    "correct": 3,
    "answer": "₹12",
    "solution": "Price after 40% discount = 500 × 0.6 = ₹300\nAdditional 4% on 300 = ₹12",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "The amount of profit and loss will be the same if an article is sold at ₹19,125 and ₹14,625. Find the percentage of profit if an article is sold at ₹19,125.",
    "options": [
      "12%",
      "12 1/4%",
      "13 1/3%",
      "11 3/4%"
    ],
    "correct": 2,
    "answer": "13 1/3%",
    "solution": "Equal profit and loss → CP is the midpoint\nCP = (19125 + 14625) ÷ 2 = ₹16875\nProfit = 2250, profit% = 2250/16875 × 100 = 13 1/3%",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 429,
    "question": "Which of the following equations is correct?",
    "options": [
      "SP = (100 − loss%) × CP/100",
      "Loss = SP − CP",
      "Gain % = CP / (gain × 100)",
      "SP = (100 − gain%) × CP/100"
    ],
    "correct": 0,
    "answer": "SP = (100 − loss%) × CP/100",
    "solution": "With a loss, SP is (100 − loss%)% of CP, so SP = (100 − loss%) × CP/100\nLoss = CP − SP, not SP − CP\nGain% = gain/CP × 100, and with a gain SP = (100 + gain%) × CP/100",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 430,
    "question": "A shop has two promotional offers: buy three shirts, get one shirt free, or a 25% discount on the marked price. If a customer buys five using both offers, what discount will he get all together?",
    "options": [
      "30%",
      "50%",
      "27.5%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Let each shirt cost 1\nFour shirts via buy-3-get-1: pays 3\nFifth shirt at 25% off: pays 0.75\nPays 3.75 for 5 → discount = 1.25/5 × 100 = 25%",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 431,
    "question": "A dealer sells his goods at 5% loss on cost price but uses 12 1/2% less weight. Find his percentage of loss or gain.",
    "options": [
      "Gain 8 4/7%",
      "Gain 7 4/7%",
      "Loss 7 3/7%",
      "Loss 8 4/7%"
    ],
    "correct": 0,
    "answer": "Gain 8 4/7%",
    "solution": "For goods costing 7/8, he charges 0.95 (cost of full weight = 1)\nRatio = 0.95 ÷ 0.875 = 38/35\nGain = 3/35 × 100 = 60/7 = 8 4/7%",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 432,
    "question": "Raman paid ₹18,656 for a mobile phone, after a single discount of 12%. If Raman is given successive discounts of 4% and 8%, then how much Raman would pay?",
    "options": [
      "₹18,723.84",
      "₹17,283.84",
      "₹17,238.84",
      "₹13,728.84"
    ],
    "correct": 0,
    "answer": "₹18,723.84",
    "solution": "Marked price = 18656 ÷ 0.88 = ₹21,200\nAfter 4% and 8%: 21200 × 0.96 × 0.92 = ₹18,723.84",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 433,
    "question": "If the cost price of an article is 75% of its selling price, then the profit percent is:",
    "options": [
      "33%",
      "25 1/3%",
      "33 1/3%",
      "25%"
    ],
    "correct": 2,
    "answer": "33 1/3%",
    "solution": "Let SP = 100, then CP = 75\nProfit = 25\nProfit% = 25/75 × 100 = 33 1/3%",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "A dishonest dealer professes to sell his goods at cost price but uses a false weight and thus gains 15%. For a kilogram he uses a weight of ____ grams.",
    "options": [
      "830.43",
      "1130.43",
      "930.43",
      "869.57"
    ],
    "correct": 3,
    "answer": "869.57",
    "solution": "Gain% = (1000 − w)/w × 100 = 15\n1000 = 1.15w\nw = 1000 ÷ 1.15 ≈ 869.57 grams",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 435,
    "question": "A tradesman marks his goods 30% more than the cost price. If he allows a discount of 6 1/4%, then his gain percentage is:",
    "options": [
      "21 7/8%",
      "22%",
      "22 3/4%",
      "21%"
    ],
    "correct": 0,
    "answer": "21 7/8%",
    "solution": "Let CP = 100, MP = 130\nDiscount 6 1/4% = 1/16 → SP = 130 × 15/16 = 121.875\nGain = 21.875% = 21 7/8%",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 436,
    "question": "The cost price of 20 articles is the same as the selling price of 15 articles. The profit percentage in the transaction is:",
    "options": [
      "33 1/3%",
      "30%",
      "50%",
      "25%"
    ],
    "correct": 0,
    "answer": "33 1/3%",
    "solution": "On 15 articles: SP = CP of 20, so profit = CP of 5\nProfit% = 5/15 × 100 = 33 1/3%",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 437,
    "question": "By selling an article for ₹19, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal place) so as to make a profit of 50%?",
    "options": [
      "8.91",
      "7.91",
      "6.91",
      "9.91"
    ],
    "correct": 2,
    "answer": "6.91",
    "solution": "CP = 19 ÷ 1.1 ≈ 17.273\nNew SP = 17.273 × 1.5 ≈ 25.909\nIncrease = 25.909 − 19 ≈ ₹6.91",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 438,
    "question": "A shopkeeper allows a 25% discount and gains 20%. By what percentage is the Marked Price above the Cost Price?",
    "options": [
      "60%",
      "50%",
      "80%",
      "20%"
    ],
    "correct": 0,
    "answer": "60%",
    "solution": "Let CP = 100, so SP = 120\nSP = 75% of MP, so MP = 120 ÷ 0.75 = 160\nMP is 60% above CP",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 439,
    "question": "A shopkeeper sells goods at the same price rate for which he has bought them, but gives 20% less quantity to the customer. Find the profit percentage.",
    "options": [
      "25%",
      "20%",
      "15%",
      "30%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "He charges for 100 units but gives only 80\nProfit = 20 on a cost of 80\nProfit % = 20 ÷ 80 × 100 = 25%",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "A trader sells his goods at 25% profit. Had he bought it at 10% more and sold it for ₹75 more, he would have earned a profit of 25%. The cost price of the goods is:",
    "options": [
      "₹400",
      "₹800",
      "₹600",
      "₹1,000"
    ],
    "correct": 2,
    "answer": "₹600",
    "solution": "Let CP = x, so SP = 1.25x\nNew CP = 1.1x, new SP = 1.25 × 1.1x = 1.375x\n1.375x − 1.25x = 75, so 0.125x = 75\nx = ₹600",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 441,
    "question": "A wholesale dealer announced during the festival season that they are offering 'buy 4 shirts, get one free'. Find the net discount percentage given by the dealer.",
    "options": [
      "20%",
      "10%",
      "5%",
      "15%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Customer gets 5 shirts for the price of 4\nDiscount = 1 shirt out of 5\nDiscount % = 1/5 × 100 = 20%",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 19% less than what is written on it. Find his profit percentage.",
    "options": [
      "25 74/81%",
      "22 37/81%",
      "23 37/81%",
      "24 38/81%"
    ],
    "correct": 2,
    "answer": "23 37/81%",
    "solution": "He gives 81 g but charges for 100 g\nProfit = 19 on a cost of 81\nProfit % = 19/81 × 100 = 1900/81 = 23 37/81%",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 443,
    "question": "The cost price of 25 balls is the same as the selling price of 20 balls. Find the profit percentage.",
    "options": [
      "15%",
      "18%",
      "25%",
      "16.66%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Let CP of 1 ball = 1, so SP of 20 balls = 25\nSP of 1 ball = 25/20 = 1.25\nProfit = 25%",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "A product having an MRP of ₹29,800 is on sale for ₹28,608 in-store. How much of a discount is being offered on the product?",
    "options": [
      "4%",
      "1%",
      "2%",
      "3%"
    ],
    "correct": 0,
    "answer": "4%",
    "solution": "Discount = 29800 − 28608 = ₹1192\nDiscount % = 1192 ÷ 29800 × 100 = 4%",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "By selling an article for ₹20, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal places) so as to make a profit of 35%?",
    "options": [
      "7.55",
      "4.55",
      "6.55",
      "5.55"
    ],
    "correct": 1,
    "answer": "4.55",
    "solution": "CP = 20 ÷ 1.1 = ₹18.18\nSP for 35% profit = 1.35 × 18.18 = ₹24.55\nIncrease = 24.55 − 20 = ₹4.55",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 446,
    "question": "A man sold an article for ₹237, thereby gaining 18.5%. The cost of the article (in ₹) was:",
    "options": [
      "193",
      "200",
      "291",
      "281"
    ],
    "correct": 1,
    "answer": "200",
    "solution": "SP = 118.5% of CP\nCP = 237 ÷ 1.185 = ₹200",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 447,
    "question": "The marked price of an article is ₹1,500 and it is sold at a discount of 19%. If there is a gain of 8%, then by what per cent above the cost price was the article marked?",
    "options": [
      "33 1/3%",
      "29 1/3%",
      "36 1/3%",
      "31 1/3%"
    ],
    "correct": 0,
    "answer": "33 1/3%",
    "solution": "SP = 1500 × 0.81 = ₹1215\nCP = 1215 ÷ 1.08 = ₹1125\nMarkup = (1500 − 1125) ÷ 1125 × 100 = 33 1/3%",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 448,
    "question": "A trader sells 25 kg of rice at ₹1,400. A customer asks for 15% discount. The shopkeeper agrees to it but instead of 1 kg he gives 10% less rice. What is the effective discount that the customer gets (correct to one decimal place)?",
    "options": [
      "5.1%",
      "5.7%",
      "5.6%",
      "5.8%"
    ],
    "correct": 2,
    "answer": "5.6%",
    "solution": "Price per kg = 1400 ÷ 25 = ₹56\nCustomer pays 0.85 × 56 = ₹47.60 but gets only 0.9 kg\nEffective price per kg = 47.60 ÷ 0.9 = ₹52.89\nDiscount = (56 − 52.89) ÷ 56 × 100 ≈ 5.6%",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 449,
    "question": "Raman purchased an iron at a cost of ₹2,400 and sold it to Rohan at a loss of 8%. Rohan sold it to Soham at a gain of 12.5%. At what price should Soham sell the iron to gain 15%?",
    "options": [
      "₹2,856.60",
      "₹2,658.60",
      "₹2,860.56",
      "₹2,568.60"
    ],
    "correct": 0,
    "answer": "₹2,856.60",
    "solution": "Rohan's cost = 2400 × 0.92 = ₹2208\nSoham's cost = 2208 × 1.125 = ₹2484\nSelling price = 2484 × 1.15 = ₹2,856.60",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 450,
    "question": "By selling an article for ₹19, a dealer makes a profit of 25%. By how much should he increase his selling price (in ₹) so as to make a profit of 50%?",
    "options": [
      "3.8",
      "5.8",
      "6.8",
      "4.8"
    ],
    "correct": 0,
    "answer": "3.8",
    "solution": "CP = 19 ÷ 1.25 = ₹15.20\nSP for 50% profit = 1.5 × 15.20 = ₹22.80\nIncrease = 22.80 − 19 = ₹3.80",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 451,
    "question": "If the cost price of a dozen mangoes is the same as the selling price of nine mangoes, then the percentage of loss or gain is:",
    "options": [
      "gain of 33 1/3%",
      "loss of 33 1/3%",
      "gain of 33%",
      "loss of 33%"
    ],
    "correct": 0,
    "answer": "gain of 33 1/3%",
    "solution": "CP of 12 = SP of 9\nGain = 12 − 9 = 3 on a cost of 9\nGain % = 3/9 × 100 = 33 1/3%",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "The marked price of a table is ₹10,500, and it was sold for ₹9,450. Find the percentage discount for this transaction.",
    "options": [
      "9.5%",
      "10%",
      "10.5%",
      "9%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "Discount = 10500 − 9450 = ₹1050\nDiscount % = 1050 ÷ 10500 × 100 = 10%",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "A man bought an article for ₹500 and sold it for ₹600. Find his profit percentage.",
    "options": [
      "20%",
      "40%",
      "30%",
      "10%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Profit = 600 − 500 = ₹100\nProfit % = 100 ÷ 500 × 100 = 20%",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 454,
    "question": "The difference between discounts on a bill for ₹22,500 under two schemes, a discount of 40% and two successive discounts of 36% and 4%, is:",
    "options": [
      "₹356",
      "₹342",
      "₹324",
      "₹365"
    ],
    "correct": 2,
    "answer": "₹324",
    "solution": "Single discount = 40% of 22500 = ₹9000\nSuccessive: net discount = 1 − 0.64 × 0.96 = 38.56%, i.e. ₹8676\nDifference = 9000 − 8676 = ₹324",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 455,
    "question": "If the cost price of 30 books is the same as the selling price of 20 books, then the gain percentage is:",
    "options": [
      "25%",
      "50%",
      "15%",
      "40%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "CP of 30 = SP of 20\nGain = 30 − 20 = 10 on a cost of 20\nGain % = 10/20 × 100 = 50%",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "An item is listed for ₹450 with 15% trade discount. Find the amount of trade discount.",
    "options": [
      "₹382.50",
      "₹517.50",
      "₹67.50",
      "₹52.50"
    ],
    "correct": 2,
    "answer": "₹67.50",
    "solution": "Trade discount = 15% of 450\n= 450 × 15 ÷ 100 = ₹67.50",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 457,
    "question": "The cost price of 12 bananas is equal to the sale price of 10 bananas. What is the percentage of profit?",
    "options": [
      "16%",
      "12%",
      "24%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Profit = 12 − 10 = 2 bananas on a cost of 10 bananas\nProfit % = 2 ÷ 10 × 100 = 20%",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 458,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 11% less than what is written on it. Find his profit percentage.",
    "options": [
      "13 33/89 %",
      "12 32/89 %",
      "14 64/89 %",
      "11 32/89 %"
    ],
    "correct": 1,
    "answer": "12 32/89 %",
    "solution": "He gives 89 g but charges for 100 g\nProfit = 11 on 89\nProfit % = 11 ÷ 89 × 100 = 1100/89 = 12 32/89 %",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 459,
    "question": "By selling an article for ₹20, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal places) so as to make a profit of 45%?",
    "options": [
      "7.36",
      "8.36",
      "6.36",
      "9.36"
    ],
    "correct": 2,
    "answer": "6.36",
    "solution": "CP = 20 ÷ 1.1 ≈ ₹18.18\nNew SP = 1.45 × 18.18 ≈ ₹26.36\nIncrease = 26.36 − 20 = ₹6.36",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 460,
    "question": "A shopkeeper offers two schemes, the first being a single discount of 30%, and the second being two successive discounts of 25% and 5%. What is the difference (in ₹) in the discounts of both the schemes if the customer did the shopping of ₹5,000 each in both the schemes?",
    "options": [
      "67.50",
      "62.50",
      "65",
      "70"
    ],
    "correct": 1,
    "answer": "62.50",
    "solution": "Scheme 1 discount = 30% of 5000 = ₹1500\nScheme 2: price paid = 5000 × 0.75 × 0.95 = ₹3562.50, discount = ₹1437.50\nDifference = 1500 − 1437.50 = ₹62.50",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 461,
    "question": "Find the gain percentage, given that Aditi sold her scooter for ₹40675 gaining 1/5th of the selling price.",
    "options": [
      "35%",
      "5%",
      "25%",
      "15%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Gain = 1/5 of SP, so CP = 4/5 of SP\nGain % = (1/5) ÷ (4/5) × 100\n= 25%",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "If the marked price of an article is 4/3 times the cost price and the selling price is 9/11 times the marked price, then what is the profit/loss percentage?",
    "options": [
      "9 1/11 % profit",
      "9 1/2 % loss",
      "9 1/11 % loss",
      "9 1/2 % profit"
    ],
    "correct": 0,
    "answer": "9 1/11 % profit",
    "solution": "SP = 9/11 × 4/3 × CP = 12/11 × CP\nProfit = 1/11 of CP\nProfit % = 100/11 = 9 1/11 %",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 463,
    "question": "Ramesh purchased a piano, marked at ₹18,000, at successive discounts of 12% and 15%, respectively. Ramesh gave ₹536 as transportation charge and sold it at ₹21,000. What is his gain percentage?",
    "options": [
      "35%",
      "48%",
      "50%",
      "40%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "Price paid = 18000 × 0.88 × 0.85 = ₹13,464\nTotal cost = 13464 + 536 = ₹14,000\nGain = 21000 − 14000 = ₹7000\nGain % = 7000 ÷ 14000 × 100 = 50%",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 464,
    "question": "A shopkeeper marks his goods k% more than their cost price. If the shopkeeper allows a 20% discount and still gains 25%, then find the value of k.",
    "options": [
      "56.52%",
      "65.25%",
      "65.52%",
      "56.25%"
    ],
    "correct": 3,
    "answer": "56.25%",
    "solution": "Let CP = 100, MP = 100 + k\n0.8 × (100 + k) = 125\n100 + k = 156.25 → k = 56.25%",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 465,
    "question": "A dealer marked the price of an item 30% above the cost price. He allowed two successive discounts of 15% and 20% to a particular customer. As a result, he incurred a loss of ₹696. At what price did he sell the item to the customer?",
    "options": [
      "₹5,304",
      "₹6,205",
      "₹4,904",
      "₹7,805"
    ],
    "correct": 0,
    "answer": "₹5,304",
    "solution": "SP = 1.3 × 0.85 × 0.8 × CP = 0.884 CP\nLoss = 0.116 CP = 696 → CP = ₹6000\nSP = 0.884 × 6000 = ₹5,304",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 466,
    "question": "The selling price of an almirah is 33 1/3 % of its cost price. Find the loss percentage.",
    "options": [
      "66 2/3 %",
      "44 2/3 %",
      "55 1/3 %",
      "33 1/3 %"
    ],
    "correct": 0,
    "answer": "66 2/3 %",
    "solution": "SP = 1/3 of CP\nLoss = 2/3 of CP\nLoss % = 66 2/3 %",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 467,
    "question": "Pushkar buys an article for ₹27.50 and sells it for ₹28.60. Find his gain percentage.",
    "options": [
      "3%",
      "6%",
      "4%",
      "7%"
    ],
    "correct": 2,
    "answer": "4%",
    "solution": "Gain = 28.60 − 27.50 = ₹1.10\nGain % = 1.10 ÷ 27.50 × 100 = 4%",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 468,
    "question": "A shopkeeper sells a notebook that has a marked price of ₹80 at a discount of 8% and gives a pen costing ₹8.60 free with each notebook. Even then he makes a profit of 17%. Find the cost price of each notebook correct to two places of decimals.",
    "options": [
      "₹55.56",
      "₹49.75",
      "₹51.32",
      "₹45.35"
    ],
    "correct": 0,
    "answer": "₹55.56",
    "solution": "SP = 80 × 0.92 = ₹73.60\nAfter paying for the pen, he keeps 73.60 − 8.60 = ₹65\nThis gives 17% profit on the notebook: CP = 65 ÷ 1.17 ≈ ₹55.56",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 469,
    "question": "By selling an article for ₹19.5, a dealer makes a profit of 30%. By how much should he increase his selling price (in ₹) so as to make a profit of 50%?",
    "options": [
      "5",
      "4",
      "6",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "CP = 19.5 ÷ 1.3 = ₹15\nSP for 50% profit = 15 × 1.5 = ₹22.5\nIncrease = 22.5 − 19.5 = ₹3",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "A sold an article to B at 40% profit and B sold it to C at 15% profit. If C paid ₹4,914 for the article, how much (in ₹, rounded off to the nearest integer) did A pay for it?",
    "options": [
      "3,052",
      "2,576",
      "3,250",
      "3,520"
    ],
    "correct": 0,
    "answer": "3,052",
    "solution": "C's price = A's cost × 1.40 × 1.15 = 1.61 × A's cost\nA's cost = 4914 ÷ 1.61 ≈ ₹3,052",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 471,
    "question": "A shopkeeper offers buy three, get one free; what is the percentage discount being offered by the shopkeeper in this scheme?",
    "options": [
      "30%",
      "33.33%",
      "25%",
      "20%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Customer gets 4 items and pays for 3\nDiscount = 1 item out of 4\n= 1/4 × 100 = 25%",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "P sold an article to Q at 11% profit and Q sold it to R at 11% loss. If R paid ₹19,758 for it, then at what price (in ₹) was the article purchased by P?",
    "options": [
      "22,500",
      "19,500",
      "20,000",
      "19,750"
    ],
    "correct": 2,
    "answer": "20,000",
    "solution": "R's price = P's cost × 1.11 × 0.89 = 0.9879 × P's cost\nP's cost = 19758 ÷ 0.9879 = ₹20,000",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 473,
    "question": "By selling 120 note books, a shopkeeper gains the selling price of 40 note books. Find his gain percentage.",
    "options": [
      "25%",
      "75%",
      "90%",
      "50%"
    ],
    "correct": 3,
    "answer": "50%",
    "solution": "SP of 120 − CP of 120 = SP of 40\nSo CP of 120 = SP of 80\nGain on SP of 80 is SP of 40\nGain % = 40/80 × 100 = 50%",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 474,
    "question": "Aravind purchased a book for Rs.450 and sold it for Rs.500. What is the profit percentage?",
    "options": [
      "11 1/9%",
      "13 1/7%",
      "11 1/7%",
      "13 1/9%"
    ],
    "correct": 0,
    "answer": "11 1/9%",
    "solution": "Profit = 500 − 450 = 50\nProfit % = 50/450 × 100 = 100/9 = 11 1/9%",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 475,
    "question": "A tradesman marks his goods at 45% above the cost price but allows a discount of 20% at the time of sale. His gain is:",
    "options": [
      "16%",
      "17%",
      "26%",
      "25%"
    ],
    "correct": 0,
    "answer": "16%",
    "solution": "Let CP = 100, so MP = 145\nSP = 145 × 0.8 = 116\nGain = 16%",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 476,
    "question": "By selling an article for ₹20, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal places) so as to make a profit of 20%?",
    "options": [
      "3.82",
      "1.82",
      "4.82",
      "2.82"
    ],
    "correct": 1,
    "answer": "1.82",
    "solution": "CP = 20 ÷ 1.1 = 200/11\nNew SP = 1.2 × 200/11 = 240/11 ≈ 21.82\nIncrease = 21.82 − 20 = ₹1.82",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 477,
    "question": "A retailer allows a trade discount of 25% and a further discount of 8% on the marked price of the products, if paid along with his shop's membership card. He makes a net profit of 15% on the cost. By what percentage are the products marked up by him?",
    "options": [
      "66 2/3%",
      "84 1/3%",
      "59 2/3%",
      "46 1/3%"
    ],
    "correct": 0,
    "answer": "66 2/3%",
    "solution": "Let CP = 100, so SP = 115\nSP = MP × 0.75 × 0.92 = 0.69 MP\nMP = 115 ÷ 0.69 = 500/3 ≈ 166.67\nMarkup = 66 2/3%",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 478,
    "question": "By selling an article for ₹19, a dealer makes a profit of 20%. By how much should he increase his selling price (in ₹, rounded off to two decimal place) so as to make a profit of 40%?",
    "options": [
      "3.17",
      "5.17",
      "4.17",
      "6.17"
    ],
    "correct": 0,
    "answer": "3.17",
    "solution": "Cost price = 19 ÷ 1.2 = ₹15.833\nNew SP = 1.4 × 15.833 = ₹22.167\nIncrease = 22.167 − 19 ≈ ₹3.17",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 479,
    "question": "A shopkeeper makes a 15% profit on a sale. He would have made 18%, if he had sold it for Rs.18 more. The cost price of the article is:",
    "options": [
      "Rs.600",
      "Rs.500",
      "Rs.550",
      "Rs.650"
    ],
    "correct": 0,
    "answer": "Rs.600",
    "solution": "Extra profit = 18% − 15% = 3% of cost price\n3% of CP = Rs. 18\nCP = 18 × 100/3 = Rs. 600",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 480,
    "question": "Manpreet offers two successive discounts of 12% and 8% on the sale of a sweater to his customers on the occasion of Diwali. What is the equivalent single percentage discount offered by Manpreet?",
    "options": [
      "19.64%",
      "20.96%",
      "19.04%",
      "20.00%"
    ],
    "correct": 2,
    "answer": "19.04%",
    "solution": "Equivalent discount = a + b − ab/100\n= 12 + 8 − (12 × 8)/100\n= 20 − 0.96 = 19.04%",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 481,
    "question": "Akhil bought two articles at ₹4,500 each. He sold one article at a 12% gain but had to sell the second article at a loss. If he had suffered a loss of ₹395 on the whole transaction, then what was the selling price of the second article?",
    "options": [
      "₹3,595",
      "₹3,550",
      "₹3,565",
      "₹3,500"
    ],
    "correct": 2,
    "answer": "₹3,565",
    "solution": "Total CP = 9000, so total SP = 9000 − 395 = 8605\nSP of first = 4500 × 1.12 = 5040\nSP of second = 8605 − 5040 = ₹3565",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 482,
    "question": "The ratio of cost price to marked price of a shirt is 3 : 5. If a shopkeeper earned 33 1/3% profit on the sale of this, then the discount given on the marked price was:",
    "options": [
      "20%",
      "10%",
      "15%",
      "25%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Let CP = 3, MP = 5\nSP = 3 × 4/3 = 4\nDiscount = 1 on 5 = 20%",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 483,
    "question": "A man bought an article for ₹500 and sold it for ₹400. Find his loss percentage.",
    "options": [
      "30%",
      "100%",
      "25%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Loss = 500 − 400 = 100\nLoss % = 100/500 × 100 = 20%",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "A dishonest dealer claims to sell groceries at cost price and still makes a profit of 2 22/39%. For a kg, he uses a weight of:",
    "options": [
      "978 g",
      "985 g",
      "981 g",
      "975 g"
    ],
    "correct": 3,
    "answer": "975 g",
    "solution": "Profit = 2 22/39% = 100/39% = 1/39\nError/true weight = 1/39, so (1000 − w)/w = 1/39\n40w = 39000 → w = 975 g",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 485,
    "question": "A shopkeeper buys 15 mobiles and sells 12 mobiles at the cost price of 15 mobiles. If the shopkeeper sells all the mobiles at the same price at which he sold the 12 mobiles in the first case, what is the profit percentage?",
    "options": [
      "25%",
      "22.5%",
      "27.5%",
      "20%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "SP of 12 = CP of 15\nProfit on 12 mobiles = CP of 3\nProfit % = 3/12 × 100 = 25%",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "A tradesman marks his goods at 40% above the cost price and then allows customers a discount of 15%. What is the profit percentage for the tradesman?",
    "options": [
      "21%",
      "19%",
      "25%",
      "15%"
    ],
    "correct": 1,
    "answer": "19%",
    "solution": "Let CP = 100, MP = 140\nSP = 140 × 0.85 = 119\nProfit = 19%",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 487,
    "question": "Maria buys a dress for ₹3,000. She could not decide between a discount of 35% and three successive discounts of 20%, 10% and 5%. The difference between both discounts (in ₹) is:",
    "options": [
      "0",
      "102",
      "20",
      "68"
    ],
    "correct": 1,
    "answer": "102",
    "solution": "Single discount = 35% of 3000 = ₹1050\nSuccessive: 3000 × 0.8 × 0.9 × 0.95 = 2052, discount = ₹948\nDifference = 1050 − 948 = ₹102",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 488,
    "question": "Shikha sells a bookshelf to Vansh at a loss of 5%, Vansh sells the same bookshelf to Swarnima at a profit of 10%, and Swarnima sells the same bookshelf to Nikhil at a loss of 20%. If Nikhil purchased the bookshelf for ₹16,720, then what was the cost (in ₹) of the bookshelf for Shikha?",
    "options": [
      "18,000",
      "21,500",
      "19,500",
      "20,000"
    ],
    "correct": 3,
    "answer": "20,000",
    "solution": "x × 0.95 × 1.10 × 0.80 = 16720\n0.836x = 16720\nx = ₹20,000",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 489,
    "question": "Rohit made a profit of 22% when he sold a jacket for ₹7,930. Find the cost price of the jacket.",
    "options": [
      "₹7,500",
      "₹7,000",
      "₹6,000",
      "₹6,500"
    ],
    "correct": 3,
    "answer": "₹6,500",
    "solution": "CP = SP ÷ 1.22\n= 7930 ÷ 1.22 = ₹6500",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 490,
    "question": "Aditya bought a mobile for ₹21,500 and sold it for ₹18,500. Find the loss percentage (up to two decimal places) in the complete process.",
    "options": [
      "12.38%",
      "13.95%",
      "10.69%",
      "11.25%"
    ],
    "correct": 1,
    "answer": "13.95%",
    "solution": "Loss = 21500 − 18500 = 3000\nLoss % = 3000/21500 × 100 ≈ 13.95%",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "A refrigerator manufacturer earns 15% profit by selling each refrigerator for ₹17,250. If the production cost is increased by 18%, then what should be the selling price of a refrigerator so as to gain 18%?",
    "options": [
      "₹20,886",
      "₹34,086",
      "₹19,094",
      "₹21,032"
    ],
    "correct": 0,
    "answer": "₹20,886",
    "solution": "Cost = 17250 ÷ 1.15 = 15000\nNew cost = 15000 × 1.18 = 17700\nSP = 17700 × 1.18 = ₹20,886",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 492,
    "question": "A television costs ₹20,500 for a trader. He fixes its marked price as ₹24,000 and gives a discount of 15%. He further gives a discount of 5% for cash payment. Find his percentage of profit or loss.",
    "options": [
      "Gain 5 19/14%",
      "Gain 5 9/4%",
      "Loss 5 19/41%",
      "Loss 5 1/4%"
    ],
    "correct": 2,
    "answer": "Loss 5 19/41%",
    "solution": "SP = 24000 × 0.85 × 0.95 = 19380\nLoss = 20500 − 19380 = 1120\nLoss % = 1120/20500 × 100 = 224/41 = 5 19/41%",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 493,
    "question": "By selling an article for ₹19, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal place) so as to make a profit of 40%?",
    "options": [
      "6.18",
      "8.18",
      "7.18",
      "5.18"
    ],
    "correct": 3,
    "answer": "5.18",
    "solution": "CP = 19 ÷ 1.1 = 190/11\nNew SP = 190/11 × 1.4 = 266/11 ≈ 24.18\nIncrease = 24.18 − 19 = ₹5.18",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 494,
    "question": "In a scheme, a shopkeeper offers 4% discount if you buy three or more products. Ritu buys three bottles of guava juice for ₹330. If the shopkeeper still makes a profit of 10%, find the profit he would make if had sold it without discount (rounded off to 2 decimal places).",
    "options": [
      "15%",
      "15.74%",
      "15.28%",
      "14.58%"
    ],
    "correct": 3,
    "answer": "14.58%",
    "solution": "CP = 330 ÷ 1.1 = 300\nPrice without discount = 330 ÷ 0.96 = 343.75\nProfit % = 43.75/300 × 100 ≈ 14.58%",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 495,
    "question": "A tradesman marks his goods 25% above the cost price and allows his customers 12% reduction on their bills. What percentage profit does he make?",
    "options": [
      "10%",
      "11%",
      "9%",
      "12%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Let CP = 100, MP = 125\nSP = 125 × 0.88 = 110\nProfit = 10%",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "A shopkeeper gives 4 shirts free on buying 6 shirts. Find the percentage of discount given to the customers.",
    "options": [
      "20%",
      "30%",
      "40%",
      "10%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Customer gets 6 + 4 = 10 shirts but pays for 6.\nDiscount = 4 shirts out of 10 = 4/10 × 100 = 40%",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 497,
    "question": "The cost price of some table lamps is ₹25,000. The shopkeeper will get ₹15,000 more if he sells these table lamps for ₹1,200 per lamp instead of ₹900 per lamp. Find the selling price of 23 table lamps if he earned 21% profit.",
    "options": [
      "₹12,919",
      "₹14,917",
      "₹12,585",
      "₹13,915"
    ],
    "correct": 3,
    "answer": "₹13,915",
    "solution": "Extra ₹300 per lamp gives ₹15,000, so number of lamps = 15000 ÷ 300 = 50\nCP per lamp = 25000 ÷ 50 = ₹500\nSP per lamp at 21% profit = 500 × 1.21 = ₹605\nSP of 23 lamps = 23 × 605 = ₹13,915",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 498,
    "question": "If the cost price of an article is 70.5% of its selling price, what is the profit percentage (rounded off to 1 decimal place)?",
    "options": [
      "42.7%",
      "41.8%",
      "39.5%",
      "51.6%"
    ],
    "correct": 1,
    "answer": "41.8%",
    "solution": "Let SP = 100, then CP = 70.5\nProfit = 29.5\nProfit % = 29.5 ÷ 70.5 × 100 ≈ 41.8%",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "Sam purchased 20 dozen toys at the rate of ₹375 per dozen. He sold each of them at the rate of ₹33. What was his profit percentage?",
    "options": [
      "4.5%",
      "3.5%",
      "5.6%",
      "6.5%"
    ],
    "correct": 2,
    "answer": "5.6%",
    "solution": "CP = 20 × 375 = ₹7500\nSP = 240 × 33 = ₹7920\nProfit % = 420 ÷ 7500 × 100 = 5.6%",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "A shopkeeper purchases oil at ₹50/litre and sells the same at ₹54/litre. While selling, he gives 900 ml of oil instead of 1 litre. What is his profit percentage?",
    "options": [
      "14%",
      "20%",
      "21%",
      "18%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Cost of 900 ml = 0.9 × 50 = ₹45\nHe gets ₹54 for it\nProfit % = 9 ÷ 45 × 100 = 20%",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 501,
    "question": "The difference between successive discounts of 28% followed by 25% and 10% followed by 5% on the marked price of a pen is ₹63. The marked price of the pen is:",
    "options": [
      "₹200",
      "₹150",
      "₹165",
      "₹331"
    ],
    "correct": 0,
    "answer": "₹200",
    "solution": "28% then 25%: pays 0.72 × 0.75 = 0.54, discount 46%\n10% then 5%: pays 0.9 × 0.95 = 0.855, discount 14.5%\nDifference = 31.5% of MP = ₹63\nMP = 63 ÷ 0.315 = ₹200",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 502,
    "question": "A shopkeeper offered following four different discount schemes for buyers on an item.\nA. Two successive discounts of 8%\nB. A discount of 11% followed by a discount of 5%.\nC. Successive discounts of 13% and 3%\nD. A discount of 16%.\nIf Rajiv wants to purchase the item from this shop at minimum price, he should opt for the discount scheme:",
    "options": [
      "B",
      "A",
      "D",
      "C"
    ],
    "correct": 2,
    "answer": "D",
    "solution": "A: 1 − 0.92 × 0.92 = 15.36%\nB: 1 − 0.89 × 0.95 = 15.45%\nC: 1 − 0.87 × 0.97 = 15.61%\nD: 16%, the largest discount, so D gives the minimum price",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 503,
    "question": "Reena buys an iron for ₹900 and sells it at a loss of 12%. What is the selling price of the iron?",
    "options": [
      "₹792",
      "₹763",
      "₹825",
      "₹658"
    ],
    "correct": 0,
    "answer": "₹792",
    "solution": "SP = 900 × (100 − 12)/100\n= 900 × 0.88 = ₹792",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 504,
    "question": "Find the gain percentage, given that Nidhi sold her scooter for ₹80442 gaining 1/6th of the selling price.",
    "options": [
      "20%",
      "35%",
      "15%",
      "10%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Gain = 1/6 SP, so CP = 5/6 SP\nGain % = (1/6) ÷ (5/6) × 100 = 20%",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "A vendor loses the selling price of 4 oranges on selling 36 oranges. His loss percentage is:",
    "options": [
      "10%",
      "20%",
      "15%",
      "11 1/9%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "CP of 36 = SP of 36 + SP of 4 = SP of 40\nLoss = SP of 4 on a CP worth SP of 40\nLoss % = 4/40 × 100 = 10%",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 506,
    "question": "By selling an item for ₹125, S earns 12% profit. What is the cost of the item (in ₹)? (Correct up to 2 decimal digits)",
    "options": [
      "116.61",
      "111.61",
      "116.16",
      "111.16"
    ],
    "correct": 1,
    "answer": "111.61",
    "solution": "CP = SP ÷ 1.12\n= 125 ÷ 1.12 ≈ ₹111.61",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "The marked price of a trouser is ₹1,200. A shopkeeper offers 20% discount on this trouser and then again offers 30% discount on the new price. How much will you have to pay finally?",
    "options": [
      "₹672",
      "₹665",
      "₹655",
      "₹650"
    ],
    "correct": 0,
    "answer": "₹672",
    "solution": "After 20% off: 1200 × 0.8 = ₹960\nAfter 30% off: 960 × 0.7 = ₹672",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "By selling a TV set for ₹26,000, a seller earns 30% profit. If the production cost is increased by 10%, what should be the new selling price of a set so as to gain 15% profit?",
    "options": [
      "₹25,300",
      "₹28,300",
      "₹26,300",
      "₹30,300"
    ],
    "correct": 0,
    "answer": "₹25,300",
    "solution": "CP = 26000 ÷ 1.3 = ₹20,000\nNew CP = 20000 × 1.1 = ₹22,000\nNew SP = 22000 × 1.15 = ₹25,300",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 509,
    "question": "A shopkeeper marks his good 12% above the cost price and allows a discount of 8.5% on the marked price. Find his profit or loss percentage.",
    "options": [
      "Profit 2.48%",
      "Loss 2.48%",
      "Loss 4.65%",
      "Profit 4.65%"
    ],
    "correct": 0,
    "answer": "Profit 2.48%",
    "solution": "Let CP = 100, MP = 112\nSP = 112 × 0.915 = 102.48\nProfit = 2.48%",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 510,
    "question": "A trader sells an item at 25% profit. Had he bought it at 15% more and sold it for ₹147 more, he would have earned a profit of 30%. Find the cost price of the item.",
    "options": [
      "₹600",
      "₹525",
      "₹650",
      "₹450"
    ],
    "correct": 0,
    "answer": "₹600",
    "solution": "Let CP = x, SP = 1.25x\nNew CP = 1.15x, new SP = 1.3 × 1.15x = 1.495x\n1.495x − 1.25x = 147, so 0.245x = 147\nx = ₹600",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 511,
    "question": "A shopkeeper offers 38% discount on a certain item. He announces an additional 15% discount to a customer for paying cash. A customer paid a cash amount of ₹2,108 for that item. What is the marked price (in ₹) of the item?",
    "options": [
      "3,800",
      "3,560",
      "4,200",
      "4,000"
    ],
    "correct": 3,
    "answer": "4,000",
    "solution": "Price paid = MP × 0.62 × 0.85 = 0.527 × MP\n0.527 × MP = 2108\nMP = ₹4,000",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 512,
    "question": "A shopkeeper sells an item at a profit of 25% and dishonestly uses a weight that is 30% less than the actual weight. Find his total profit percentage.",
    "options": [
      "42%",
      "78.57%",
      "65.75%",
      "23%"
    ],
    "correct": 1,
    "answer": "78.57%",
    "solution": "He gives 700 g but charges for 1000 g at 125% of cost\nSP ÷ CP = 1.25 ÷ 0.7 = 1.7857\nProfit ≈ 78.57%",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 513,
    "question": "A shopkeeper sold the Refrigerator and the Geyser set together for ₹30,400, thereby making a profit of 25% on the Refrigerator and 10% on the Geyser. By selling them together for ₹30,700, he would have made a 10% profit on the Refrigerator and 25% on the Geyser. Now, if the Geyser is sold at 17% profit, then the selling price (in ₹) of the Geyser is:",
    "options": [
      "16,380",
      "12,130",
      "17,510",
      "14,380"
    ],
    "correct": 0,
    "answer": "16,380",
    "solution": "1.25R + 1.1G = 30400 and 1.1R + 1.25G = 30700\nAdding: 2.35(R + G) = 61100, so R + G = 26000\nSubtracting: 0.15(G − R) = 300, so G − R = 2000\nG = 14000, SP at 17% profit = 14000 × 1.17 = ₹16,380",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 514,
    "question": "By selling an article for ₹19.5, a dealer makes a profit of 30%. By how much should he increase his selling price (in ₹) so as to make a profit of 35%?",
    "options": [
      "2.75",
      "0.75",
      "1.75",
      "3.75"
    ],
    "correct": 1,
    "answer": "0.75",
    "solution": "CP = 19.5 ÷ 1.30 = ₹15\nNew SP = 15 × 1.35 = ₹20.25\nIncrease = 20.25 − 19.5 = ₹0.75",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 515,
    "question": "Reeta buys 90 kg potatoes and sells them at a profit equal to the cost price of 40 kg potatoes. Find her profit percentage.",
    "options": [
      "34 5/9%",
      "34 4/9%",
      "44 5/9%",
      "44 4/9%"
    ],
    "correct": 3,
    "answer": "44 4/9%",
    "solution": "Profit % = CP of 40 kg ÷ CP of 90 kg × 100\n= 40/90 × 100 = 400/9 = 44 4/9%",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 516,
    "question": "A chair was sold for ₹8,601 after giving two successive discounts of 8.5% and 6%. Find the marked price.",
    "options": [
      "₹9,612",
      "₹9,000",
      "₹9,848",
      "₹10,000"
    ],
    "correct": 3,
    "answer": "₹10,000",
    "solution": "SP = MP × 0.915 × 0.94 = 0.8601 × MP\n0.8601 × MP = 8601\nMP = ₹10,000",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 517,
    "question": "Ankur sells a box to Sunita earning a profit of 20%. Sunita sold it to Mohit with a 9% profit. Mohit sold it to Anjali for ₹24,525 thereby gaining 25%. At what price (in ₹) did Ankur buy the box?",
    "options": [
      "20000",
      "15000",
      "12000",
      "17000"
    ],
    "correct": 1,
    "answer": "15000",
    "solution": "Mohit's CP = 24525 ÷ 1.25 = 19620\nSunita's CP = 19620 ÷ 1.09 = 18000\nAnkur's CP = 18000 ÷ 1.20 = ₹15000",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 518,
    "question": "Anirudh bought an old mobile for ₹18,000 and spent 5% of the cost price on its repairing and then sold it for ₹21,735. Find the profit percentage earned by Anirudh.",
    "options": [
      "16%",
      "13%",
      "14%",
      "15%"
    ],
    "correct": 3,
    "answer": "15%",
    "solution": "Total cost = 18000 × 1.05 = ₹18900\nProfit = 21735 − 18900 = ₹2835\nProfit % = 2835 ÷ 18900 × 100 = 15%",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "If a shopkeeper marks a T-shirt at 20% above the cost price and gives a discount of 10% on it, then find his gain percentage.",
    "options": [
      "4%",
      "6%",
      "9%",
      "8%"
    ],
    "correct": 3,
    "answer": "8%",
    "solution": "Let CP = 100, MP = 120\nSP = 120 × 0.9 = 108\nGain = 8%",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 520,
    "question": "An item was sold for ₹40 with a profit of 15%. If it were sold for ₹36, then what would have been the percentage of profit or loss? (rounded off to 1 decimal place)",
    "options": [
      "Profit 4.7%",
      "Profit 3.5%",
      "Loss 4.5%",
      "Loss 3.7%"
    ],
    "correct": 1,
    "answer": "Profit 3.5%",
    "solution": "CP = 40 ÷ 1.15 = ₹34.78\nAt ₹36, profit = 36 − 34.78 = 1.22\nProfit % = 1.22 ÷ 34.78 × 100 ≈ 3.5%",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 521,
    "question": "The marked price of an item is 50% more than its cost price. The shopkeeper offers two successive discounts of 10% and 15%. What is his profit percentage?",
    "options": [
      "15%",
      "12.75%",
      "15.75%",
      "14.75%"
    ],
    "correct": 3,
    "answer": "14.75%",
    "solution": "Let CP = 100, MP = 150\nSP = 150 × 0.9 × 0.85 = 114.75\nProfit = 14.75%",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 522,
    "question": "By selling an article for ₹20, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal places) so as to make a profit of 25%?",
    "options": [
      "3.73",
      "5.73",
      "2.73",
      "4.73"
    ],
    "correct": 2,
    "answer": "2.73",
    "solution": "CP = 20 ÷ 1.10 = ₹18.18\nNew SP = 18.18 × 1.25 = ₹22.73\nIncrease = 22.73 − 20 = ₹2.73",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 523,
    "question": "By selling an article for ₹20, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal places) so as to make a profit of 30%?",
    "options": [
      "6.64",
      "3.64",
      "4.64",
      "5.64"
    ],
    "correct": 1,
    "answer": "3.64",
    "solution": "CP = 20 ÷ 1.10 = ₹18.18\nNew SP = 18.18 × 1.30 = ₹23.64\nIncrease = 23.64 − 20 = ₹3.64",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 524,
    "question": "A retailer offers the following discount schemes for buyers on an article. Which scheme will be least beneficial to the customer?\ni. A discount of 30%.\nii. A discount of 22% followed by a discount of 8%.\niii. Successive discounts of 25% and 5%.",
    "options": [
      "Scheme ii",
      "Scheme i",
      "Scheme iii",
      "Scheme ii and scheme iii"
    ],
    "correct": 0,
    "answer": "Scheme ii",
    "solution": "i: price paid = 70%\nii: 0.78 × 0.92 = 71.76% (discount 28.24%)\niii: 0.75 × 0.95 = 71.25% (discount 28.75%)\nScheme ii gives the smallest discount, so it is least beneficial.",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 525,
    "question": "A vendor bought candies at ₹5 each. At what price must he sell to make 20% profit?",
    "options": [
      "₹5.75",
      "₹5.25",
      "₹6.00",
      "₹5.50"
    ],
    "correct": 2,
    "answer": "₹6.00",
    "solution": "SP = 5 × 1.20\n= ₹6.00",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 526,
    "question": "The difference between the selling prices with 19% profit and 11% loss is Rs.454.50. What is the cost price of the item?",
    "options": [
      "Rs.1,525",
      "Rs.1,515",
      "Rs.1,520",
      "Rs.1,505"
    ],
    "correct": 1,
    "answer": "Rs.1,515",
    "solution": "Difference = 119% − 89% = 30% of CP\n30% of CP = 454.50\nCP = Rs.1,515",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "Gagandeep marks his goods 50% above the cost price and offers a discount of 25% on the marked price to his customers. What is the percentage gain of Gagandeep?",
    "options": [
      "13.5%",
      "12.5%",
      "13.0%",
      "12.0%"
    ],
    "correct": 1,
    "answer": "12.5%",
    "solution": "Let CP = 100, MP = 150\nSP = 150 × 0.75 = 112.5\nGain = 12.5%",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 528,
    "question": "By selling an article for ₹19.5, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal places) so as to make a profit of 30%?",
    "options": [
      "6.55",
      "3.55",
      "4.55",
      "5.55"
    ],
    "correct": 1,
    "answer": "3.55",
    "solution": "CP = 19.5 ÷ 1.10 = ₹17.727\nNew SP = 17.727 × 1.30 = ₹23.045\nIncrease = 23.045 − 19.5 ≈ ₹3.55",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 529,
    "question": "A shopkeeper sold an article at a profit of 4%. If he had bought the article at 5% less and sold it at ₹30 more, then he would have made a profit of 12%. What is the cost price (in ₹) of the article?",
    "options": [
      "1,250",
      "1,200",
      "1,232",
      "1,260"
    ],
    "correct": 0,
    "answer": "1,250",
    "solution": "Let CP = C, so SP = 1.04C\nNew CP = 0.95C, new SP = 1.12 × 0.95C = 1.064C\n1.064C − 1.04C = 30 → 0.024C = 30\nC = ₹1,250",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 530,
    "question": "A vendor bought a certain number of bananas at 6 for ₹5 and sold them at 4 for ₹3. Find his loss percentage.",
    "options": [
      "15%",
      "12%",
      "10%",
      "8%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "CP per banana = 5/6, SP per banana = 3/4\nLoss = 5/6 − 3/4 = 1/12\nLoss % = (1/12) ÷ (5/6) × 100 = 10%",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "A banner at a garment shop advertises 'Buy 2 and get 5'. The shopkeeper has marked all the shirts at the same amount. Gaurav was his relative and the shopkeeper gave him an additional discount of 2% on the total bill. Gaurav purchased 5 shirts and paid ₹1,274. What is the marked price of each shirt?",
    "options": [
      "₹650",
      "₹260",
      "₹520",
      "₹630"
    ],
    "correct": 0,
    "answer": "₹650",
    "solution": "'Buy 2 and get 5': he pays for 2 shirts and gets 5.\nBill = 2M, after 2% discount = 0.98 × 2M = 1.96M\n1.96M = 1274 → M = ₹650",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 532,
    "question": "By selling an article for ₹19.5, a dealer makes a profit of 25%. By how much should he increase his selling price (in ₹) so as to make a profit of 50%?",
    "options": [
      "6.9",
      "5.9",
      "3.9",
      "4.9"
    ],
    "correct": 2,
    "answer": "3.9",
    "solution": "CP = 19.5 ÷ 1.25 = ₹15.6\nSP for 50% profit = 15.6 × 1.5 = ₹23.4\nIncrease = 23.4 − 19.5 = ₹3.9",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "Rahul sells an article at 8% above its cost price. If he had bought it at 5% less than what he had paid for it and sold it at ₹8 less, he would have gained 12%. Find the cost price of the article.",
    "options": [
      "₹550",
      "₹650",
      "₹700",
      "₹500"
    ],
    "correct": 3,
    "answer": "₹500",
    "solution": "Let CP = C. Original SP = 1.08C.\nNew CP = 0.95C, new SP = 1.12 × 0.95C = 1.064C\n1.08C − 1.064C = 8\n0.016C = 8, so C = ₹500",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 534,
    "question": "The marked price of a washing machine is ₹15,000. A retailer buys it at ₹11,250, after getting two successive discounts of 15% and another rate which is illegible. What is the second discount rate?",
    "options": [
      "10 11/13%",
      "8 3/7%",
      "11 13/17%",
      "12 4/9%"
    ],
    "correct": 2,
    "answer": "11 13/17%",
    "solution": "After 15% discount: 15000 × 0.85 = ₹12,750\nSecond discount = 12750 − 11250 = ₹1,500\nRate = 1500 ÷ 12750 × 100 = 200/17 = 11 13/17%",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 535,
    "question": "Atul sold two sacks of rice for ₹19,200 each. On one, he gained 20% and on the other, he lost 20%. Find his gain or loss percentage in the whole transaction.",
    "options": [
      "7% profit",
      "8% profit",
      "5% loss",
      "4% loss"
    ],
    "correct": 3,
    "answer": "4% loss",
    "solution": "Same SP with equal gain and loss of x% always gives a loss of x²/100 %.\nLoss = 20² ÷ 100 = 4%",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "Riya offers 12% discount on all her goods and offers an additional discount of 6% to those customers who pay in cash. How much will a customer have to pay for a fan marked for ₹2,400 if he pays in cash?",
    "options": [
      "₹2,300.50",
      "₹2,122.50",
      "₹1,985.28",
      "₹1,900"
    ],
    "correct": 2,
    "answer": "₹1,985.28",
    "solution": "Price after 12% off = 2400 × 0.88 = ₹2,112\nAfter further 6% off = 2112 × 0.94 = ₹1,985.28",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 537,
    "question": "A man sells an article at a certain price and suffers a loss of 20%. If he sells the article at ₹100 more, he gets a profit of 30%. Find the cost price of the article (in ₹).",
    "options": [
      "200",
      "400",
      "300",
      "250"
    ],
    "correct": 0,
    "answer": "200",
    "solution": "Going from 20% loss to 30% profit is a change of 50% of CP.\n50% of CP = ₹100\nCP = ₹200",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 538,
    "question": "The marked price of a scooter is ₹1,80,000. The shopkeeper gave a scheme discount of 4% on ₹1,20,000 and 2.5% on the remaining amount. The selling price (in ₹) of the scooter is:",
    "options": [
      "1,37,700",
      "1,73,070",
      "1,73,700",
      "1,77,300"
    ],
    "correct": 2,
    "answer": "1,73,700",
    "solution": "1,20,000 × 0.96 = 1,15,200\n60,000 × 0.975 = 58,500\nSP = 1,15,200 + 58,500 = ₹1,73,700",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "A trader marks his goods at 20% higher than the cost price. Further, he uses a weighing balance which shows 1200 grams for a kilogram. What is his profit percentage?",
    "options": [
      "50%",
      "66%",
      "55%",
      "44%"
    ],
    "correct": 3,
    "answer": "44%",
    "solution": "He charges for 1200 g but gives 1000 g, a 20% gain from weight.\nHe also prices 20% above cost.\nNet factor = 1.2 × 1.2 = 1.44, so profit = 44%",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 540,
    "question": "A dishonest shopkeeper claims to sell rice at the cost price of ₹95 per kg, but the weight he uses has 1 kg written on it, while it actually weighs 950 gm. The profit he thus earns on selling rice having an actual weight of 95 kg is:",
    "options": [
      "₹375",
      "₹275",
      "₹475",
      "₹500"
    ],
    "correct": 2,
    "answer": "₹475",
    "solution": "Each 'kg' he sells is really 0.95 kg.\n95 kg actual = 95 ÷ 0.95 = 100 'kg' charged = ₹9,500\nCost = 95 × 95 = ₹9,025\nProfit = ₹475",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 541,
    "question": "By selling an article for ₹19.5, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal places) so as to make a profit of 50%?",
    "options": [
      "8.09",
      "10.09",
      "7.09",
      "9.09"
    ],
    "correct": 2,
    "answer": "7.09",
    "solution": "CP = 19.5 ÷ 1.1 ≈ ₹17.727\nSP for 50% profit = 17.727 × 1.5 ≈ ₹26.59\nIncrease = 26.59 − 19.5 ≈ ₹7.09",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "Ramani sells her car to Sarla at a loss of 15%. If Sarla pays ₹1,91,250 for it, then what is the cost price of the car for Ramani?",
    "options": [
      "₹2,75,000",
      "₹2,25,000",
      "₹2,25,600",
      "₹3,00,000"
    ],
    "correct": 1,
    "answer": "₹2,25,000",
    "solution": "SP = 85% of CP\nCP = 191250 ÷ 0.85 = ₹2,25,000",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "The marked price of a chair is ₹1,800 and a discount of 18% is offered on the marked price. What additional discount must be offered to the customer now to bring the net price to ₹1,220? (Correct to two places of decimals.)",
    "options": [
      "13.47%",
      "17.34%",
      "14.37%",
      "31.47%"
    ],
    "correct": 1,
    "answer": "17.34%",
    "solution": "Price after 18% off = 1800 × 0.82 = ₹1,476\nExtra discount = 1476 − 1220 = ₹256\nRate = 256 ÷ 1476 × 100 ≈ 17.34%",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 544,
    "question": "A shopkeeper offered the following four different discount schemes for buyers on an item.\nA. Two successive discounts of 8%.\nB. A discount of 11% followed by a discount of 5%.\nC. Successive discounts of 13% and 3%.\nD. A discount of 16%.\nWhich discount scheme should be opted for getting the item at minimum price?",
    "options": [
      "C",
      "B",
      "D",
      "A"
    ],
    "correct": 2,
    "answer": "D",
    "solution": "A: 0.92 × 0.92 = 0.8464 (15.36% off)\nB: 0.89 × 0.95 = 0.8455 (15.45% off)\nC: 0.87 × 0.97 = 0.8439 (15.61% off)\nD: 16% off is the largest, so D gives the minimum price.",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 545,
    "question": "A shopkeeper claims that he sells rock salt at ₹23 per kg, which costs him ₹25 per kg. But he gives 800 g instead of 1,000 g. What is his percentage profit or loss?",
    "options": [
      "Profit of 8%",
      "Loss of 5%",
      "Loss of 3%",
      "Profit of 15%"
    ],
    "correct": 3,
    "answer": "Profit of 15%",
    "solution": "He receives ₹23 for 800 g.\nCost of 800 g = 0.8 × 25 = ₹20\nProfit = 3 ÷ 20 × 100 = 15%",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 546,
    "question": "Riya sold two packets of detergent at ₹96 each. On one packet she gains 20% and on the other, she loses 20%. The net gain or loss in the complete process is:",
    "options": [
      "Loss of ₹4",
      "Profit of ₹8",
      "Loss of ₹8",
      "Profit of ₹4"
    ],
    "correct": 2,
    "answer": "Loss of ₹8",
    "solution": "CP1 = 96 ÷ 1.2 = ₹80, CP2 = 96 ÷ 0.8 = ₹120\nTotal CP = ₹200, total SP = ₹192\nLoss = ₹8",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 547,
    "question": "Ramesh sold a watch to Rahul at a gain of 10%, and Rahul sold it to Arun at a loss of 10%. If Arun paid ₹1,800 to Rahul, then for how much did Ramesh sell it to Rahul?",
    "options": [
      "₹3,000",
      "₹3,500",
      "₹2,500",
      "₹2,000"
    ],
    "correct": 3,
    "answer": "₹2,000",
    "solution": "Rahul sold at 90% of his cost.\nRahul's cost = 1800 ÷ 0.9 = ₹2,000\nThis is the price Ramesh sold it for.",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "A dishonest merchant sells his grocery using weights that are 15% less than the true weights and makes a profit of 20%. Find his total gain percentage.",
    "options": [
      "5%",
      "35%",
      "41.17%",
      "12.8%"
    ],
    "correct": 2,
    "answer": "41.17%",
    "solution": "He gives 0.85 units but charges 1.2 times the cost of 1 unit.\nGain factor = 1.2 ÷ 0.85 ≈ 1.4117\nTotal gain ≈ 41.17%",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 549,
    "question": "Sandeep sold an overcoat for ₹8,784 and made a profit of 22%. Determine the original cost of the overcoat.",
    "options": [
      "₹7,150",
      "₹7,100",
      "₹7,200",
      "₹7,250"
    ],
    "correct": 2,
    "answer": "₹7,200",
    "solution": "CP = SP ÷ 1.22\n= 8784 ÷ 1.22 = ₹7,200",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 550,
    "question": "A trader gains 44% after selling an item at 25% discount on the printed price. What is the ratio of the cost price and the printed price of the item?",
    "options": [
      "35 : 48",
      "48 : 35",
      "48 : 25",
      "25 : 48"
    ],
    "correct": 3,
    "answer": "25 : 48",
    "solution": "SP = 0.75 × MP = 1.44 × CP\nCP/MP = 0.75 ÷ 1.44 = 75/144 = 25/48\nRatio = 25 : 48",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 551,
    "question": "Mr Rao purchased a laptop for ₹45,000. After a few months, as his office provided another laptop, he sold it at a loss of 12% to Mrs Sharma. After one year, she sold it to an engineering student for a profit of 12%. What is the amount the student had to pay?",
    "options": [
      "₹34,848",
      "₹45,000",
      "₹56,448",
      "₹44,352"
    ],
    "correct": 3,
    "answer": "₹44,352",
    "solution": "Mrs Sharma paid 45000 × 0.88 = ₹39,600\nStudent paid 39600 × 1.12 = ₹44,352",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "400 chickooes were bought at ₹1280 per hundred and were sold at a profit of ₹980. Find the selling price (in ₹) per dozen of chickooes.",
    "options": [
      "193",
      "198",
      "173",
      "183"
    ],
    "correct": 3,
    "answer": "183",
    "solution": "CP of 400 = 4 × 1280 = ₹5120\nSP of 400 = 5120 + 980 = ₹6100\nSP of one = 6100/400 = ₹15.25\nSP per dozen = 15.25 × 12 = ₹183",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 553,
    "question": "A clothing store announces a discount scheme 'Buy one shirt and get 40% off on another shirt of the same price'. What is the profit percentage of the store, given that each shirt has a cost price 60% below the marked price?",
    "options": [
      "120%",
      "100%",
      "60%",
      "80%"
    ],
    "correct": 1,
    "answer": "100%",
    "solution": "Let MP = 100, so CP = 40 per shirt\nSP of two shirts = 100 + 60 = 160; CP of two = 80\nProfit % = 80/80 × 100 = 100%",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 554,
    "question": "A person buys a horse for 15 pounds. After one year, he sells it for 20 pounds. After one year, again he buys the same horse for 30 pounds and sells it for 40 pounds. What is the overall profit percentage for that person over both the transactions?",
    "options": [
      "30.33%",
      "33.33%",
      "35.33%",
      "40.33%"
    ],
    "correct": 1,
    "answer": "33.33%",
    "solution": "Total CP = 15 + 30 = 45 pounds\nTotal SP = 20 + 40 = 60 pounds\nProfit % = 15/45 × 100 = 33.33%",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "By selling an article for ₹880, a shopkeeper gains 10%. What would his gain percentage be if he sells the article for ₹900?",
    "options": [
      "20%",
      "10%",
      "16%",
      "12.5%"
    ],
    "correct": 3,
    "answer": "12.5%",
    "solution": "CP = 880/1.1 = ₹800\nNew gain = 900 − 800 = ₹100\nGain % = 100/800 × 100 = 12.5%",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 556,
    "question": "A person marks his goods x% above the cost price and allows a discount of 28% on the marked price. If his profit is 22.4%, then the value of x is:",
    "options": [
      "50",
      "30",
      "70",
      "80"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "Let CP = 100; SP = 122.4\nMP × 0.72 = 122.4 so MP = 170\nx = 70",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 557,
    "question": "Rakesh marks an item for ₹5,400 and offers two successive discounts of 15% and 5%, respectively. What is the selling price of the item?",
    "options": [
      "₹4,500",
      "₹4,400",
      "₹4,300",
      "₹4,360.50"
    ],
    "correct": 3,
    "answer": "₹4,360.50",
    "solution": "After 15% off: 5400 × 0.85 = ₹4,590\nAfter 5% off: 4590 × 0.95 = ₹4,360.50",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "Ramesh Chandra purchased 360 bulbs for ₹18 each. However, 20 bulbs were fused and had to be thrown away. The remaining were sold at ₹20 each. Find the gain or loss per cent.",
    "options": [
      "7 46/81 % Profit",
      "7 46/81 % Loss",
      "4 76/81 % Loss",
      "4 76/81 % Profit"
    ],
    "correct": 3,
    "answer": "4 76/81 % Profit",
    "solution": "CP = 360 × 18 = ₹6480\nSP = 340 × 20 = ₹6800, profit = ₹320\nProfit % = 320/6480 × 100 = 400/81 = 4 76/81 %",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 559,
    "question": "By selling an article for ₹20, a dealer makes a profit of 20%. By how much should he increase his selling price (in ₹, rounded off to two decimal place) so as to make a profit of 30%?",
    "options": [
      "2.67",
      "3.67",
      "4.67",
      "1.67"
    ],
    "correct": 3,
    "answer": "1.67",
    "solution": "CP = 20/1.2 = ₹50/3\nIncrease needed = 10% of CP = 5/3\n≈ ₹1.67",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 560,
    "question": "A shopkeeper sells an article for ₹450.30 with a loss of 21%. What is the cost price (in ₹) of the article?",
    "options": [
      "485",
      "570",
      "521",
      "429"
    ],
    "correct": 1,
    "answer": "570",
    "solution": "SP = 79% of CP\nCP = 450.30/0.79 = ₹570",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "A supermarket gives two successive discounts on a mobile phone marked ₹19,000. The first discount given is 14%. If the customer pays ₹15,048 for the phone, then what was the second discount (rounded up to two decimal points)?",
    "options": [
      "7.91%",
      "8.00%",
      "9.26%",
      "7.51%"
    ],
    "correct": 0,
    "answer": "7.91%",
    "solution": "After first discount: 19000 × 0.86 = ₹16,340\nSecond discount = (16340 − 15048)/16340 × 100\n= 1292/16340 × 100 ≈ 7.91%",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 562,
    "question": "A dealer made some profit by selling a laptop for ₹88,000, which is equal to the amount of loss incurred on selling the same laptop for ₹72,000. If he had sold the laptop for ₹96,000, then his profit percentage would have been:",
    "options": [
      "37.5%",
      "20%",
      "25%",
      "31.7%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "88000 − CP = CP − 72000, so CP = ₹80,000\nProfit at ₹96,000 = ₹16,000\nProfit % = 16000/80000 × 100 = 20%",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 563,
    "question": "Raju sold 4 laptops at a rate of ₹1,54,005 all together and incurred a loss of 25%. At what rate should he sell the laptops to gain a profit of 25%?",
    "options": [
      "₹2,31,007.5",
      "₹2,05,340",
      "₹2,56,675",
      "₹2,25,820"
    ],
    "correct": 2,
    "answer": "₹2,56,675",
    "solution": "CP = 154005/0.75 = ₹2,05,340\nSP for 25% profit = 205340 × 1.25 = ₹2,56,675",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 564,
    "question": "The marked price of a folding bed is ₹18,000. Aman bought it after two successive discounts of 15% and 10%. He spent ₹830 on transportation and sold it for ₹18,440. Find his profit.",
    "options": [
      "₹3,539",
      "₹2,869",
      "₹3,148",
      "₹3,840"
    ],
    "correct": 3,
    "answer": "₹3,840",
    "solution": "Price paid = 18000 × 0.85 × 0.90 = ₹13,770\nTotal cost = 13770 + 830 = ₹14,600\nProfit = 18440 − 14600 = ₹3,840",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 565,
    "question": "Surendra bought an old bicycle for ₹2,500 and spent ₹300 on its repair. He sold it for ₹3,000. Find his profit percentage.",
    "options": [
      "7 5/9%",
      "11 2/3%",
      "7 1/7%",
      "13 4/11%"
    ],
    "correct": 2,
    "answer": "7 1/7%",
    "solution": "Total cost = 2500 + 300 = ₹2800\nProfit = ₹200\nProfit % = 200/2800 × 100 = 7 1/7%",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "If the cash difference between the selling price of an item at a gain of 3% and 6% is ₹9, which of the following options is the correct ratio between the selling prices?",
    "options": [
      "103 : 106",
      "101 : 105",
      "101 : 103",
      "103 : 100"
    ],
    "correct": 0,
    "answer": "103 : 106",
    "solution": "SP at 3% gain = 1.03 × CP, SP at 6% gain = 1.06 × CP\nRatio = 103 : 106 (the ₹9 gives CP = ₹300, but is not needed for the ratio)",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "Trader A gives a single discount of 45% and Trader B gives two successive discounts of 35% and 10% on an identical item of the same marked price. If the discount given by A is ₹539 more than the discount given by Trader B, then what is the marked price (in ₹) of the item?",
    "options": [
      "16,500",
      "15,400",
      "15,600",
      "14,500"
    ],
    "correct": 1,
    "answer": "15,400",
    "solution": "B's single equivalent discount = 1 − 0.65 × 0.90 = 41.5%\nDifference = 45% − 41.5% = 3.5% of MP = 539\nMP = 539/0.035 = ₹15,400",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 568,
    "question": "Anil sells sugar at cost price but uses false weights and thus makes 20% profit. How many grams of sugar does he give in 1 kilogram?",
    "options": [
      "833.33",
      "833.13",
      "833.23",
      "823.33"
    ],
    "correct": 0,
    "answer": "833.33",
    "solution": "He charges for 1000 g but gives w g\n1000/w = 1.2, so w = 1000/1.2\n= 833.33 g",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 569,
    "question": "By selling an article for ₹20, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal place) so as to make a profit of 50%?",
    "options": [
      "8.27",
      "9.27",
      "7.27",
      "10.27"
    ],
    "correct": 2,
    "answer": "7.27",
    "solution": "CP = 20/1.1 = ₹200/11\nSP for 50% profit = 1.5 × 200/11 = 300/11 ≈ ₹27.27\nIncrease = 27.27 − 20 = ₹7.27",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "A man bought a bullock and a cart for ₹10,000. He sold the bullock at a gain of 30% and the cart at a loss of 20%, thereby gaining 2% on the whole. Find the cost of the bullock.",
    "options": [
      "₹4,600",
      "₹4,400",
      "₹5,600",
      "₹5,400"
    ],
    "correct": 1,
    "answer": "₹4,400",
    "solution": "Let bullock cost x; cart costs 10000 − x\n0.3x − 0.2(10000 − x) = 2% of 10000 = 200\n0.5x − 2000 = 200, so x = ₹4,400",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 571,
    "question": "In view of Diwali, Rajnee, an electronics shop owner, offers a discount scheme to her customers that on buying 15 decorative bulbs, they get 5 decorative bulbs free. What is the effective percentage discount given by Rajnee to her customers?",
    "options": [
      "33%",
      "20%",
      "30%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Customer gets 20 bulbs and pays for 15\nFree bulbs = 5 out of 20\nDiscount = 5/20 × 100 = 25%",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 49% less than what is written on it. Find his profit percentage.",
    "options": [
      "97 5/51%",
      "95 4/51%",
      "96 4/51%",
      "98 8/51%"
    ],
    "correct": 2,
    "answer": "96 4/51%",
    "solution": "For a marked 100 g he gives only 51 g\nGain = 49 g on 51 g\nProfit % = 49/51 × 100 = 4900/51 = 96 4/51%",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 573,
    "question": "A flat worth ₹9,50,000 is sold by Lakshman to Bharath at 8% profit. If Bharath sells it back to Lakshman at 3% loss, then find the gain/loss (in ₹) of Lakshman in the entire transaction?",
    "options": [
      "Lakshman gains ₹30,780",
      "Lakshman gains ₹50,200",
      "Lakshman loses ₹45,220",
      "Lakshman gains ₹45,220"
    ],
    "correct": 0,
    "answer": "Lakshman gains ₹30,780",
    "solution": "Lakshman sells at 950000 × 1.08 = ₹10,26,000\nHe buys back at 1026000 × 0.97 = ₹9,95,220\nHe still owns the flat, so gain = 1026000 − 995220 = ₹30,780",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 574,
    "question": "Alfred buys an old scooter for ₹4,700 and spends ₹800 on its repairs. If he sells the scooter for ₹5,800, his gain percentage is:",
    "options": [
      "4.5%",
      "5 4/11%",
      "5 5/11%",
      "6 5/11%"
    ],
    "correct": 2,
    "answer": "5 5/11%",
    "solution": "Total cost = 4700 + 800 = ₹5,500\nGain = 5800 − 5500 = ₹300\nGain % = 300/5500 × 100 = 60/11 = 5 5/11%",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 575,
    "question": "If two successive discounts of 25% and 15%, respectively, are given, then what will be the net discount percentage?",
    "options": [
      "36.15%",
      "36.10%",
      "36.20%",
      "36.25%"
    ],
    "correct": 3,
    "answer": "36.25%",
    "solution": "Net discount = a + b − ab/100\n= 25 + 15 − (25 × 15)/100\n= 40 − 3.75 = 36.25%",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 576,
    "question": "A man sold an article for ₹247.50, thereby gaining 12.5%. The cost of the article (in ₹) was:",
    "options": [
      "210",
      "220",
      "224",
      "225"
    ],
    "correct": 1,
    "answer": "220",
    "solution": "SP = 1.125 × CP\nCP = 247.50 ÷ 1.125 = ₹220",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 577,
    "question": "By selling an article for ₹20, a dealer makes a profit of 10%. By how much should he increase his selling price (in ₹, rounded off to two decimal place) so as to make a profit of 40%?",
    "options": [
      "5.45",
      "6.45",
      "8.45",
      "7.45"
    ],
    "correct": 0,
    "answer": "5.45",
    "solution": "CP = 20 ÷ 1.1 = 200/11\nNew SP = 1.4 × 200/11 = 280/11 ≈ 25.45\nIncrease = 25.45 − 20 = ₹5.45",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 578,
    "question": "Reena sells an article at 12% below its cost price. Had she sold it for ₹540 more, she would have gained 15%. At what price should she sell the article to gain 20%?",
    "options": [
      "₹2,004",
      "₹4,200",
      "₹2,400",
      "₹2,040"
    ],
    "correct": 2,
    "answer": "₹2,400",
    "solution": "Difference between 15% gain and 12% loss = 27% of CP = ₹540\nCP = 540 ÷ 0.27 = ₹2,000\nSP for 20% gain = 1.2 × 2000 = ₹2,400",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 579,
    "question": "A person got an article at 22% discount, if he got no discount, then he had to pay ₹1,760 more. How much did he pay (in ₹) for the article?",
    "options": [
      "5,120",
      "6,360",
      "6,240",
      "5,640"
    ],
    "correct": 2,
    "answer": "6,240",
    "solution": "22% of marked price = ₹1,760\nMarked price = 1760 ÷ 0.22 = ₹8,000\nPaid = 78% of 8000 = ₹6,240",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "By selling 20 cakes, a shopkeeper earns selling price of 4 cakes. Determine the profit percentage.",
    "options": [
      "10%",
      "20%",
      "25%",
      "4%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Profit = SP of 4 cakes, so CP of 20 = SP of 16\nProfit = 4 cakes' SP on CP worth 16 cakes' SP\nProfit % = 4/16 × 100 = 25%",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 581,
    "question": "A person sold an article and got a loss of 9%. If he sold it for ₹51 more he would gain 8%. Find the C.P.",
    "options": [
      "Rs.250",
      "Rs.300",
      "Rs.350",
      "Rs.400"
    ],
    "correct": 1,
    "answer": "Rs.300",
    "solution": "Gap between 8% gain and 9% loss = 17% of CP\n17% of CP = ₹51\nCP = 51 ÷ 0.17 = ₹300",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "The cost price of an article is 76% of its marked price. Find the gain percentage after allowing a discount of 5%.",
    "options": [
      "22.5%",
      "27.5%",
      "24%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Let MP = 100, so CP = 76\nSP after 5% discount = 95\nGain % = 19/76 × 100 = 25%",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "Two vendors calculate their profit percentage on the cost price and selling price, respectively. What will be the difference between the profits (in ₹) if both the vendors declare a profit of 28% on the goods sold for ₹3,200?",
    "options": [
      "196",
      "700",
      "896",
      "548"
    ],
    "correct": 0,
    "answer": "196",
    "solution": "On cost price: CP = 3200 ÷ 1.28 = 2500, profit = ₹700\nOn selling price: profit = 28% of 3200 = ₹896\nDifference = 896 − 700 = ₹196",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 584,
    "question": "A shopkeeper buys two varieties of sugar at ₹120 and ₹80 per kg, respectively, and mixes them in the ratio 2 : 3. He then sets the marked price of each kg of the blended sugar at 50% above the cost he incurred per kg of the same, and then sold it after offering a 25% discount on the marked price. At what price (in ₹) did the shopkeeper sell each kg of the blended sugar?",
    "options": [
      "144",
      "114",
      "108",
      "120"
    ],
    "correct": 2,
    "answer": "108",
    "solution": "Cost per kg = (2 × 120 + 3 × 80) ÷ 5 = 480 ÷ 5 = ₹96\nMarked price = 1.5 × 96 = ₹144\nSelling price = 0.75 × 144 = ₹108",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 585,
    "question": "Find the selling price of an article (in ₹) if the cost price is ₹4,500 and gain is 5%.",
    "options": [
      "5,527",
      "4,657",
      "5,175",
      "4,725"
    ],
    "correct": 3,
    "answer": "4,725",
    "solution": "SP = CP × 1.05\n= 4500 × 1.05 = ₹4,725",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 18% less than what is written on it. Find his profit percentage.",
    "options": [
      "22 40/41%",
      "20 39/41%",
      "23 78/41%",
      "21 39/41%"
    ],
    "correct": 3,
    "answer": "21 39/41%",
    "solution": "For a marked 100 g he gives only 82 g\nGain = 18 g on 82 g\nProfit % = 18/82 × 100 = 900/41 = 21 39/41%",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 587,
    "question": "A shopkeeper bought 10 dozen eggs at the rate of ₹5 per egg. 12 eggs broke in transit. He sold the remaining eggs at the rate of ₹6 per egg. Find his profit percentage.",
    "options": [
      "15%",
      "10%",
      "8%",
      "20%"
    ],
    "correct": 2,
    "answer": "8%",
    "solution": "CP = 120 × 5 = ₹600\nEggs left = 120 − 12 = 108, SP = 108 × 6 = ₹648\nProfit = 48, profit % = 48 ÷ 600 × 100 = 8%",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "A merchant gives 800 g instead of 1000 g to a customer. What is the merchant's percentage profit?",
    "options": [
      "15%",
      "20%",
      "10%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "He charges for 1000 g but gives 800 g\nGain = 200 g on 800 g actually given\nProfit % = 200 ÷ 800 × 100 = 25%",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 589,
    "question": "Each of the two merchants sell an article for ₹1,000. If Merchant A computes his profit on the cost price, while Merchant B computes his profit on the selling price, then they both end up making profits of 25%. By how much is the profit made by Merchant B more than that of Merchant A?",
    "options": [
      "₹40",
      "₹45",
      "₹50",
      "₹35"
    ],
    "correct": 2,
    "answer": "₹50",
    "solution": "A: CP = 1000 ÷ 1.25 = ₹800, profit = ₹200\nB: profit = 25% of 1000 = ₹250\nDifference = 250 − 200 = ₹50",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 590,
    "question": "What is the equivalent discount percentage corresponding to two successive discounts of 9% and 17%?",
    "options": [
      "27.53%",
      "26.47%",
      "26.00%",
      "24.47%"
    ],
    "correct": 3,
    "answer": "24.47%",
    "solution": "Equivalent discount = a + b − ab/100\n= 9 + 17 − (9 × 17)/100 = 26 − 1.53\n= 24.47%",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "A shopkeeper marks his goods in such a way that after allowing a discount of 22% he gains 20%. If the cost price of the article is ₹650, then its marked price is:",
    "options": [
      "₹900",
      "₹1,000",
      "₹850",
      "₹950"
    ],
    "correct": 1,
    "answer": "₹1,000",
    "solution": "SP = 650 × 1.2 = ₹780\nSP = 78% of MP\nMP = 780/0.78 = ₹1,000",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 592,
    "question": "Ramlal marks up his goods by 40% and gives a discount of 10%. What is his net profit percentage?",
    "options": [
      "24%",
      "26%",
      "28%",
      "32%"
    ],
    "correct": 1,
    "answer": "26%",
    "solution": "Let CP = 100; MP = 140\nSP = 90% of 140 = 126\nProfit = 26%",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "A shop provides flat 50% discount on one shirt, while another shop provides two successive discounts of 30% and 30%. If the difference in the bill is ₹43, then find the cost of the shirt.",
    "options": [
      "₹3,580",
      "₹3,850",
      "₹3,260",
      "₹4,300"
    ],
    "correct": 3,
    "answer": "₹4,300",
    "solution": "First shop bill = 50% of price\nSecond shop bill = 0.7 × 0.7 = 49% of price\nDifference = 1% of price = ₹43 → price = ₹4,300",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 594,
    "question": "A shopkeeper bought 20 chairs for ₹18,000. On selling them he had a gain equal to the selling price of four chairs. What is the selling price of each chair?",
    "options": [
      "₹1,125",
      "₹1,200",
      "₹1,250",
      "₹1,175"
    ],
    "correct": 0,
    "answer": "₹1,125",
    "solution": "SP of 20 chairs − CP of 20 chairs = SP of 4 chairs\nSo SP of 16 chairs = CP of 20 chairs = ₹18,000\nSP of each chair = 18000/16 = ₹1,125",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 595,
    "question": "A dealer marks his goods at 20% above the cost price and allows a discount of 15%. What is his gain percentage?",
    "options": [
      "3%",
      "4%",
      "2%",
      "1%"
    ],
    "correct": 2,
    "answer": "2%",
    "solution": "Let CP = 100; MP = 120\nSP = 85% of 120 = 102\nGain = 2%",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 596,
    "question": "Ankita sold her watch at 5% loss. If she had sold it for ₹300 more, she would have gained 5%. Find the selling price of the watch.",
    "options": [
      "₹2,900",
      "₹2,750",
      "₹3,000",
      "₹2,850"
    ],
    "correct": 3,
    "answer": "₹2,850",
    "solution": "From 5% loss to 5% gain = 10% of CP = ₹300\nCP = ₹3,000\nSP = 95% of 3000 = ₹2,850",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 597,
    "question": "A dishonest shopkeeper sells millet at ₹20 per kg which he has bought at ₹16 per kg and he is giving 800 gm instead of 1000 gm. Find his actual profit percentage.",
    "options": [
      "52.12%",
      "58.36%",
      "54.25%",
      "56.25%"
    ],
    "correct": 3,
    "answer": "56.25%",
    "solution": "Cost of 800 g = 0.8 × 16 = ₹12.80\nHe charges ₹20 for it\nProfit % = (20 − 12.8)/12.8 × 100 = 56.25%",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 598,
    "question": "The marked price of a mobile phone is ₹15,000 and the shopkeeper sold it for ₹13,500. What is the rate of discount offered by the shopkeeper?",
    "options": [
      "11%",
      "9%",
      "10%",
      "12%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Discount = 15000 − 13500 = ₹1,500\nRate = 1500/15000 × 100 = 10%",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 599,
    "question": "A shopping mart offers four different discounts schemes on the sale of an object as follows:\n(1) A discount of 30%\n(2) Two successive discounts of 15%\n(3) Buy 2, get 1 free\n(4) Buy 5, get 3 free\nWhich discount scheme offers the maximum discount to a customer?",
    "options": [
      "(1)",
      "(4)",
      "(2)",
      "(3)"
    ],
    "correct": 1,
    "answer": "(4)",
    "solution": "(1) 30%\n(2) 15 + 15 − 2.25 = 27.75%\n(3) 1 free in 3 = 33.33%\n(4) 3 free in 8 = 37.5% → maximum",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "A notebook was sold for Rs.28 with a profit of 12%. If it had been sold for Rs.26.25, then what would have been the profit percentage?",
    "options": [
      "5%",
      "7%",
      "4%",
      "6%"
    ],
    "correct": 0,
    "answer": "5%",
    "solution": "CP = 28/1.12 = Rs.25\nNew profit = 26.25 − 25 = 1.25\nProfit % = 1.25/25 × 100 = 5%",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "A dishonest shopkeeper sells mangoes at ₹30/kg bought at ₹20/kg and he is giving 800 g instead of 1 kg. The shopkeeper's actual profit percentage is:",
    "options": [
      "75%",
      "37.5%",
      "50%",
      "87.5%"
    ],
    "correct": 3,
    "answer": "87.5%",
    "solution": "Cost of 800 g = 0.8 × 20 = ₹16\nHe charges ₹30 for it\nProfit % = (30 − 16)/16 × 100 = 87.5%",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 602,
    "question": "A person marks his goods x% above the cost price and allows a discount of 12% on the marked price. If his profit is 10%, then the difference between x% and the profit percentage is:",
    "options": [
      "15%",
      "18%",
      "13%",
      "10%"
    ],
    "correct": 0,
    "answer": "15%",
    "solution": "0.88 × MP = 1.10 × CP → MP = 1.25 × CP\nSo x = 25\nDifference = 25% − 10% = 15%",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 603,
    "question": "A shopkeeper bought certain number of apples for Rs.3,600. He sold one-fifth of them at a loss of 10%, one-fourth of the remaining apples at a loss of 5%, and two-third of the rest at a profit of 15%. At what price (in Rs.) should he sell the remaining apples to earn a profit of 27% overall?",
    "options": [
      "1,548",
      "1,584",
      "1,845",
      "1,864"
    ],
    "correct": 1,
    "answer": "1,584",
    "solution": "1/5 costs 720, sold for 648; 1/4 of rest costs 720, sold for 684\nRest costs 2160; 2/3 of it costs 1440, sold for 1656; last part costs 720\nRequired total = 3600 × 1.27 = 4572\nSo far = 648 + 684 + 1656 = 2988\nRemaining apples must fetch 4572 − 2988 = Rs. 1,584",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 604,
    "question": "Applied to a bill for ₹50,000, the difference between a discount of 40% and two successive discounts of 36% and 4% is:",
    "options": [
      "₹875",
      "₹1,440",
      "₹1,250",
      "₹720"
    ],
    "correct": 3,
    "answer": "₹720",
    "solution": "Equivalent of 36% and 4% = 36 + 4 − (36 × 4)/100 = 38.56%\nDifference = 40% − 38.56% = 1.44%\n1.44% of 50000 = ₹720",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 605,
    "question": "The marked price of an article is ₹50,000. Of three shopkeepers, the first one allows two successive discounts of 25% and 15%. The second one allows two successive discounts 20% and 20%. The third shopkeeper allows two successive discounts of 30% and 10%. From which shopkeeper does the customer get more profit?",
    "options": [
      "First",
      "Same for all the shopkeepers",
      "Third",
      "Second"
    ],
    "correct": 2,
    "answer": "Third",
    "solution": "First: 1 − 0.75 × 0.85 = 36.25% off\nSecond: 1 − 0.8 × 0.8 = 36% off\nThird: 1 − 0.7 × 0.9 = 37% off\nThird gives the biggest discount",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 606,
    "question": "Mona purchased two sets of jewellery for ₹4,000 each. She sold these sets of jewellery, gaining 8% on one and losing 6% on the other. Calculate her total loss or gain in this whole transaction.",
    "options": [
      "₹120 gain",
      "₹80 gain",
      "₹80 loss",
      "₹120 loss"
    ],
    "correct": 1,
    "answer": "₹80 gain",
    "solution": "Gain on first = 8% of 4000 = ₹320\nLoss on second = 6% of 4000 = ₹240\nNet = 320 − 240 = ₹80 gain",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "The difference between a discount of 40% and two successive discounts of 30% on a certain bill was ₹220. Find the amount of the bill (in ₹).",
    "options": [
      "2200",
      "1100",
      "1000",
      "2000"
    ],
    "correct": 3,
    "answer": "2000",
    "solution": "Two successive 30% discounts = 1 − 0.7 × 0.7 = 51%\nDifference = 51% − 40% = 11% of the bill\n11% = 220 → bill = ₹2000",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 608,
    "question": "A shopkeeper purchased 1600 mangoes at the rate of ₹120 per dozen. Out of these, he sold 900 mangoes at ₹15 per mango and the remaining mangoes at ₹14 per mango. His gain percentage is:",
    "options": [
      "45.625%",
      "38.265%",
      "35.625%",
      "48.765%"
    ],
    "correct": 0,
    "answer": "45.625%",
    "solution": "CP = 1600 × 10 = ₹16000\nSP = 900 × 15 + 700 × 14 = 13500 + 9800 = ₹23300\nGain % = 7300/16000 × 100 = 45.625%",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 609,
    "question": "The marked price of a microwave oven is ₹15,990 and it is sold for ₹12,792. What is the rate of discount offered?",
    "options": [
      "25%",
      "20%",
      "21%",
      "24%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Discount = 15990 − 12792 = ₹3198\nRate = 3198/15990 × 100 = 20%",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 610,
    "question": "A shopkeeper sells his goods by allowing 18% discount and still earns 30% profit. If he sells his goods by allowing 12% discount on the marked price, then what will be his profit percentage (correct to 2 decimal places)?",
    "options": [
      "42.62%",
      "35.45%",
      "40.35%",
      "39.51%"
    ],
    "correct": 3,
    "answer": "39.51%",
    "solution": "0.82 × MP = 1.30 × CP.\nNew SP = 0.88 × MP = 0.88 × 1.30/0.82 × CP ≈ 1.3951 × CP.\nProfit ≈ 39.51%.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 611,
    "question": "R's weighing machine shows 400 gm when the actual weight is 350 gm. The cost price of almonds is ₹880 per kg and packets of 200 gm are made using the faulty machine. What should be the selling price (in ₹) of each packet to get a profit of 25%?",
    "options": [
      "197.50",
      "175.50",
      "182.50",
      "192.50"
    ],
    "correct": 3,
    "answer": "192.50",
    "solution": "A packet showing 200 gm actually holds 200 × 350/400 = 175 gm.\nCost = 0.175 × 880 = ₹154.\nSP = 154 × 1.25 = ₹192.50.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 612,
    "question": "Which of the following will yield maximum discount on ₹7,500?\n1. Two successive discounts of 5% and 5%\n2. Single discount of 10%\n3. Two successive discounts of 8% and 2%",
    "options": [
      "2",
      "1",
      "All will yield the same discount",
      "3"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "5% and 5%: 5 + 5 − 0.25 = 9.75%.\n8% and 2%: 8 + 2 − 0.16 = 9.84%.\nSingle 10% is the largest.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "The marked price of an article is 40% above its cost price. If its selling price is 73 1/2 % of the marked price, then the percentage profit is:",
    "options": [
      "2.9%",
      "2.7%",
      "2.6%",
      "2.5%"
    ],
    "correct": 0,
    "answer": "2.9%",
    "solution": "CP = 100, MP = 140.\nSP = 73.5% of 140 = 102.9.\nProfit = 2.9%.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 614,
    "question": "Sita sold a whiteboard marker set at 10% profit. On selling it for Rs.20 more, she would have earned a profit of 15%. What is the cost price of the whiteboard marker set?",
    "options": [
      "Rs.300",
      "Rs.350",
      "Rs.450",
      "Rs.400"
    ],
    "correct": 3,
    "answer": "Rs.400",
    "solution": "Extra 5% of CP = Rs.20.\nCP = 20 × 100/5 = Rs.400.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 615,
    "question": "Ram bought a cell phone and paid 30% less than its original price. He sold it at 50% profit on the price he had paid. The percentage of profit earned by Ram on the original price was:",
    "options": [
      "25%",
      "50%",
      "15%",
      "5%"
    ],
    "correct": 3,
    "answer": "5%",
    "solution": "Original price = 100; paid = 70.\nSold at 70 × 1.5 = 105.\nProfit on original price = 5%.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 616,
    "question": "Three successive discounts of 10% are available on the sale of a washing machine with a marked price of ₹55,000. Find the final selling price (in ₹) of the washing machine.",
    "options": [
      "40095",
      "44000",
      "40000",
      "42095"
    ],
    "correct": 0,
    "answer": "40095",
    "solution": "SP = 55000 × 0.9 × 0.9 × 0.9.\n= 55000 × 0.729 = ₹40095.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "A watch is purchased for ₹3,200 and sold for ₹2,700. Calculate the percentage loss up to two places of decimal.",
    "options": [
      "15.18%",
      "15.62%",
      "16.12%",
      "16.50%"
    ],
    "correct": 1,
    "answer": "15.62%",
    "solution": "Loss = 3200 − 2700 = ₹500.\nLoss% = 500/3200 × 100 = 15.625%, given as 15.62%.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 618,
    "question": "A shopkeeper gives a 12% additional discount on the discounted price, after giving an initial discount of 25% on the labelled price of a radio. If the final selling price of the radio is ₹792, then what is its labelled price (in ₹)?",
    "options": [
      "1980",
      "2330",
      "1320",
      "1200"
    ],
    "correct": 3,
    "answer": "1200",
    "solution": "Final price = L × 0.75 × 0.88 = 0.66L.\n0.66L = 792, so L = ₹1200.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 619,
    "question": "On selling a painting at Rs.1,498, the gain is 25% more than the loss incurred on selling it at Rs.1,300. In order to gain 25%, the selling price will be:",
    "options": [
      "Rs.1,735",
      "Rs.1,335",
      "Rs.1,755",
      "Rs.1,388"
    ],
    "correct": 0,
    "answer": "Rs.1,735",
    "solution": "Let CP = C: 1498 − C = 1.25(C − 1300).\n1498 + 1625 = 2.25C, so C = 1388.\nSP for 25% gain = 1.25 × 1388 = Rs.1,735.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 620,
    "question": "A laptop is sold for ₹54,000 after giving a discount of 20%. What is the list price (in ₹) of the laptop?",
    "options": [
      "69500",
      "67500",
      "70000",
      "64800"
    ],
    "correct": 1,
    "answer": "67500",
    "solution": "80% of list price = 54000\nList price = 54000 ÷ 0.8 = ₹67,500",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 621,
    "question": "A dishonest dealer sells articles at 15% loss on cost price but uses the weight of 20 g instead of 25 g. What is his profit or loss percentage?",
    "options": [
      "6.25% Profit",
      "6.50% Profit",
      "7.55% Loss",
      "5.25% Loss"
    ],
    "correct": 0,
    "answer": "6.25% Profit",
    "solution": "Let the cost be ₹1 per gram; he gives 20 g costing ₹20\nHe charges for 25 g at 15% loss: 0.85 × 25 = ₹21.25\nProfit = 1.25/20 × 100 = 6.25%",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 622,
    "question": "If the cost price of 28 oranges is equal to selling price of 24 oranges, then the profit percentage is:",
    "options": [
      "16 2/3%",
      "16 1/3%",
      "18 2/3%",
      "18 1/3%"
    ],
    "correct": 0,
    "answer": "16 2/3%",
    "solution": "On selling 24 oranges, the gain equals the cost of 4 oranges\nProfit % = 4/24 × 100 = 16 2/3%",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 623,
    "question": "A person sold two items selling each for ₹42,600. On the first item, he made a loss of 25%, while on the second, he gained 20%. Find his overall percentage gain or loss, giving your answer correct to one place of decimal.",
    "options": [
      "7.7% gain",
      "7.7% loss",
      "8.3% loss",
      "8.2% loss"
    ],
    "correct": 1,
    "answer": "7.7% loss",
    "solution": "CP₁ = 42600 ÷ 0.75 = ₹56,800; CP₂ = 42600 ÷ 1.2 = ₹35,500\nTotal CP = ₹92,300; total SP = ₹85,200\nLoss = 7100/92300 × 100 ≈ 7.7%",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 624,
    "question": "A 45% profit is made when a discount of 45% is given on the marked price of an item. If the discount on the marked price of the same item is 50%, then the profit will be:",
    "options": [
      "31 9/11%",
      "33 2/11%",
      "30 7/11%",
      "31 7/11%"
    ],
    "correct": 0,
    "answer": "31 9/11%",
    "solution": "0.55 × MP = 1.45 × CP → MP = (29/11) CP\nAt 50% discount: SP = (29/22) CP\nProfit = 7/22 × 100 = 31 9/11%",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 625,
    "question": "Dileep purchases 90 articles for ₹13,230 and sells them at a loss equal to the selling price of 8 articles. What will be the selling price of one article?",
    "options": [
      "₹120",
      "₹135",
      "₹130",
      "₹125"
    ],
    "correct": 1,
    "answer": "₹135",
    "solution": "CP of 90 = SP of 90 + SP of 8 = SP of 98 articles\nSP of one = 13230 ÷ 98 = ₹135",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 626,
    "question": "A shopkeeper earns a profit of 20% after offering a discount of 10% on the marked price of an electric mixer. What is the cost price (in ₹) of the electric mixer having marked price ₹6,500?",
    "options": [
      "4,900",
      "4,825",
      "4,850",
      "4,875"
    ],
    "correct": 3,
    "answer": "4,875",
    "solution": "Selling price = 90% of 6500 = ₹5,850\nCost price = 5850 ÷ 1.2 = ₹4,875",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 627,
    "question": "A trader allows a discount of 5% for cash payment. What percentage above the cost price must he mark his goods to make a profit of 14%?",
    "options": [
      "30%",
      "40%",
      "50%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Let CP = 100, so SP = 114\nMP × 0.95 = 114 → MP = 120\nMarked 20% above cost price",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 628,
    "question": "Lakshita purchased a sofa set at a discount of 25%. As per her calculations, she noticed that if she would have not been given this discount, she would have paid ₹22,400 more as the cost of this sofa set. How much did Lakshita pay for the sofa set?",
    "options": [
      "₹22,400",
      "₹33,600",
      "₹67,200",
      "₹67,000"
    ],
    "correct": 2,
    "answer": "₹67,200",
    "solution": "25% of marked price = ₹22,400 → marked price = ₹89,600\nAmount paid = 75% of 89,600 = ₹67,200",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 629,
    "question": "Deepak starts a business with a capital of ₹1,60,000. He incurs a loss of 10% during the first year. But he makes a profit of 5% during the second year on his remaining investment. Finally, he makes a profit of 25% on his new capital during the third year. Find his total profit at the end of three years.",
    "options": [
      "₹29,500",
      "₹29,000",
      "₹28,000",
      "₹28,500"
    ],
    "correct": 1,
    "answer": "₹29,000",
    "solution": "After year 1: 160000 × 0.9 = ₹1,44,000\nAfter year 2: 144000 × 1.05 = ₹1,51,200\nAfter year 3: 151200 × 1.25 = ₹1,89,000\nTotal profit = 189000 − 160000 = ₹29,000",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 630,
    "question": "A manufacturer marked an item at ₹75 and sold it allowing a 14% discount. If his profit was 29%, then the cost price (in ₹) of the item was:",
    "options": [
      "64",
      "57",
      "45",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "SP = 86% of 75 = ₹64.50\nCP = 64.5 ÷ 1.29 = ₹50",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 631,
    "question": "What is a single discount equivalent to the three successive discounts of 20%, 25% and 20%?",
    "options": [
      "38%",
      "42%",
      "52%",
      "58%"
    ],
    "correct": 2,
    "answer": "52%",
    "solution": "Price paid = 0.80 × 0.75 × 0.80 = 0.48 of the original\nSingle discount = 1 − 0.48 = 52%",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "A bookseller gives 7 books free on buying 13 books. Find the percentage of discount given to the customers.",
    "options": [
      "25%",
      "20%",
      "35%",
      "30%"
    ],
    "correct": 2,
    "answer": "35%",
    "solution": "Customer gets 13 + 7 = 20 books and pays for 13\nDiscount = 7/20 × 100 = 35%",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "A shopkeeper marks his goods at 90% more than their cost price and allows a discount of 40% on the marked price. His gain percentage is:",
    "options": [
      "18%",
      "16%",
      "14%",
      "12%"
    ],
    "correct": 2,
    "answer": "14%",
    "solution": "Let CP = 100, MP = 190\nSP = 190 × 0.6 = 114\nGain = 14%",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 634,
    "question": "A sells a television to B for ₹4,860, thereby losing 19%. B sells it to C at a price which would have given A a 17% profit. Find the gain of B.",
    "options": [
      "₹4,160",
      "₹2,160",
      "₹3,160",
      "₹1,160"
    ],
    "correct": 1,
    "answer": "₹2,160",
    "solution": "A's CP = 4860 ÷ 0.81 = 6000\nB's SP = 6000 × 1.17 = 7020\nB's gain = 7020 − 4860 = 2160",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 635,
    "question": "A merchant allows a discount of 20 percent on marked price. If he wants to earn a profit of 20 percent, then marked price will be how much percentage more than the cost price?",
    "options": [
      "50 percent",
      "40 percent",
      "45 percent",
      "37.5 percent"
    ],
    "correct": 0,
    "answer": "50 percent",
    "solution": "Let CP = 100, required SP = 120\nMP × 0.8 = 120 → MP = 150\nMP is 50% more than CP",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 636,
    "question": "Vijay sells bananas at the rate of Rs. 14 per dozen and earns a profit of 40 percent. The cost price of the bananas increases by 30 percent. If the selling price remains the same, then what is his new profit percent?",
    "options": [
      "7.69 percent",
      "9.09 percent",
      "7.14 percent",
      "8.33 percent"
    ],
    "correct": 0,
    "answer": "7.69 percent",
    "solution": "CP = 14 ÷ 1.4 = Rs. 10 per dozen\nNew CP = 10 × 1.3 = Rs. 13\nProfit = 1/13 × 100 = 7.69%",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "What is the equivalent single discount of two successive discounts of 12% and 10%?",
    "options": [
      "18 percent",
      "20 percent",
      "18.5 percent",
      "20.8 percent"
    ],
    "correct": 3,
    "answer": "20.8 percent",
    "solution": "Single discount = a + b − ab/100\n= 12 + 10 − 120/100 = 20.8%",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "Janki purchased 10 dozens of corn at the rate of Rs.180 per dozen. She sold each corn at the rate of Rs.22. What was her percent profit?",
    "options": [
      "46.6 percent",
      "18.8 percent",
      "37.7 percent",
      "25.5 percent"
    ],
    "correct": 0,
    "answer": "46.6 percent",
    "solution": "CP per corn = 180 ÷ 12 = Rs. 15\nProfit per corn = 22 − 15 = 7\nProfit % = 7/15 × 100 ≈ 46.6%",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 639,
    "question": "The marked price of an article is 20 percent more than its cost price. What is the maximum percentage discount the shopkeeper can give on selling the article so that he incurs no loss?",
    "options": [
      "15.33 percent",
      "12.56 percent",
      "13.33 percent",
      "16.66 percent"
    ],
    "correct": 3,
    "answer": "16.66 percent",
    "solution": "Let CP = 100, MP = 120\nMaximum discount = 120 − 100 = 20 on 120\nDiscount % = 20/120 × 100 = 16.66%",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 640,
    "question": "The profit earned on selling a jacket for Rs.9610 is equal to the loss incurred on selling the same jacket for Rs. 7690. What should be the selling price of the jacket to earn a 10 percent profit?",
    "options": [
      "Rs. 9275",
      "Rs. 9416",
      "Rs. 9256",
      "Rs. 9515"
    ],
    "correct": 3,
    "answer": "Rs. 9515",
    "solution": "Equal profit and loss → CP = (9610 + 7690) ÷ 2 = 8650\nSP for 10% profit = 8650 × 1.1 = Rs. 9515",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 641,
    "question": "As a World Cup offer, a company sells a TV set worth Rs.85,000 for Rs.68,000. What percentage discount is given by the company?",
    "options": [
      "20%",
      "35%",
      "40%",
      "30%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Discount = 85000 − 68000 = 17000\n17000/85000 × 100 = 20%",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 642,
    "question": "An article was sold for Rs.4,270 at a loss of 50% of its cost price. If the article is sold at a profit of 40%, find the selling price of the article.",
    "options": [
      "Rs.11,956",
      "Rs.11,788",
      "Rs.13,699",
      "Rs.12,857"
    ],
    "correct": 0,
    "answer": "Rs.11,956",
    "solution": "CP = 4270 ÷ 0.5 = 8540\nSP at 40% profit = 8540 × 1.4 = Rs. 11,956",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "The cost price of an article is 72% of the marked price. The profit percentage after allowing a discount of 6% on the marked price is (rounded off to 2 decimal places):",
    "options": [
      "32.50%",
      "28.23%",
      "30.56%",
      "35.65%"
    ],
    "correct": 2,
    "answer": "30.56%",
    "solution": "Let MP = 100, so CP = 72\nSP = 100 − 6 = 94\nProfit % = 22/72 × 100 = 30.56%",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 644,
    "question": "A shopkeeper does a faulty weighing of an item of 930 gram instead of 1 kg and sells it at its cost price. Find his profit percentage on selling 15 kg of the item.",
    "options": [
      "8 79/93 %",
      "5 21/93 %",
      "7 49/93 %",
      "6 19/93 %"
    ],
    "correct": 2,
    "answer": "7 49/93 %",
    "solution": "He gives 930 g but charges for 1000 g\nGain = 70 g on 930 g\nProfit % = 70/930 × 100 = 700/93 = 7 49/93 %\nThe 15 kg quantity does not change the percentage",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 645,
    "question": "Rohita offers a discount of 20% on the marked price of an object. Due to recession of market, she further offers a discount of 30% on its sale. What is the equivalent single discount percentage corresponding to these two successive discounts offers?",
    "options": [
      "42%",
      "56%",
      "40%",
      "44%"
    ],
    "correct": 3,
    "answer": "44%",
    "solution": "Price paid = 0.8 × 0.7 = 0.56 of MP\nSingle discount = 1 − 0.56 = 44%",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "Upon selling an article at 3/7 of the marked price, a loss of 30% is incurred. What is the ratio between the marked price and the cost price of the article?",
    "options": [
      "48 : 60",
      "49 : 30",
      "25 : 37",
      "50 : 80"
    ],
    "correct": 1,
    "answer": "49 : 30",
    "solution": "(3/7) MP = 0.7 CP\nMP/CP = 0.7 × 7/3 = 4.9/3\nMP : CP = 49 : 30",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 647,
    "question": "A shopkeeper publishes a list of prices which are 60% above the CP. He proposes to give 20% discount. How much profit does he really make?",
    "options": [
      "35%",
      "22%",
      "18%",
      "28%"
    ],
    "correct": 3,
    "answer": "28%",
    "solution": "Let CP = 100, MP = 160\nSP = 160 × 0.8 = 128\nProfit = 28%",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "Ranjeet buys 1 kg potato for ₹20 and sells it for ₹25. He also uses a weight of 800 gm in place of 1 kg. What is Ranjeet's actual profit percentage on the sale of 1 kg potato?",
    "options": [
      "56.75%",
      "56.25%",
      "55.75%",
      "57.25%"
    ],
    "correct": 1,
    "answer": "56.25%",
    "solution": "He gets ₹25 for 800 g, which cost him 0.8 × 20 = ₹16\nProfit = 9 on 16\nProfit % = 9/16 × 100 = 56.25%",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 649,
    "question": "A merchant increases the cost price of an item by 30% and offers a discount of 15% on this marked price. What is his profit percentage?",
    "options": [
      "10.5%",
      "8.2%",
      "9.5%",
      "11.4%"
    ],
    "correct": 0,
    "answer": "10.5%",
    "solution": "Let CP = 100, MP = 130\nSP = 130 × 0.85 = 110.5\nProfit = 10.5%",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "A dealer offers a discount of 10% on the marked price of an article and still makes a profit of 20%. If the cost price of the article is ₹540, then find the marked price (in ₹) of the article.",
    "options": [
      "810",
      "750",
      "720",
      "690"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "SP = 540 × 1.2 = ₹648\nSP = 0.9 × MP, so MP = 648/0.9 = ₹720",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 651,
    "question": "A shopkeeper allows a 10% trade discount and a 10% cash discount. If the marked price is ₹1,000, then the selling price is:",
    "options": [
      "₹900",
      "₹850",
      "₹810",
      "₹920"
    ],
    "correct": 2,
    "answer": "₹810",
    "solution": "After trade discount: 1000 × 0.9 = 900\nAfter cash discount: 900 × 0.9 = ₹810",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "A sold an item to B at a gain of 25% and B sold it to C at a loss of 10%. If C paid ₹6,520 for it, then the cost price of the item for A was:",
    "options": [
      "₹4,355 4/9",
      "₹6,125 1/9",
      "₹4,785 4/9",
      "₹5,795 5/9"
    ],
    "correct": 3,
    "answer": "₹5,795 5/9",
    "solution": "CP × 1.25 × 0.9 = 6520\nCP = 6520/1.125 = 52160/9\n= ₹5,795 5/9",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 653,
    "question": "A fruit seller buys 480 bananas for ₹1,200. Some of these bananas are rotten and hence, they are thrown away. He sells the remaining bananas at ₹3.5 each and makes a profit of ₹396. What is the percentage of bananas thrown away?",
    "options": [
      "6%",
      "4.5%",
      "5%",
      "4%"
    ],
    "correct": 2,
    "answer": "5%",
    "solution": "Total SP = 1200 + 396 = ₹1,596\nBananas sold = 1596/3.5 = 456\nThrown away = 24, which is 24/480 = 5%",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 654,
    "question": "On an item having a marked price of ₹500, Ravi was offered successive discounts of 36% and 5%, respectively, while Prabhat was offered a single discount of 40%. Who paid more for the item and by how much?",
    "options": [
      "Ravi, ₹4",
      "Prabhat, ₹5",
      "Ravi, ₹5",
      "Prabhat, ₹4"
    ],
    "correct": 0,
    "answer": "Ravi, ₹4",
    "solution": "Ravi pays 500 × 0.64 × 0.95 = ₹304\nPrabhat pays 500 × 0.6 = ₹300\nRavi paid ₹4 more",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "An item was sold at ₹5,474 after two successive discounts of 12.5% and 8% were offered on its Marked Price. What was the Marked Price (in ₹) of the item?",
    "options": [
      "6,750",
      "7,000",
      "6,800",
      "6,600"
    ],
    "correct": 2,
    "answer": "6,800",
    "solution": "MP × 0.875 × 0.92 = 5474\nMP × 0.805 = 5474\nMP = ₹6,800",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 656,
    "question": "After allowing a discount of 12.5% on the marked price, an article is sold for ₹2,625. Find its marked price.",
    "options": [
      "₹2,975",
      "₹2,900",
      "₹2,950",
      "₹3,000"
    ],
    "correct": 3,
    "answer": "₹3,000",
    "solution": "SP = 87.5% of MP\nMP = 2625/0.875 = ₹3,000",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 657,
    "question": "A dealer sells two machines at the rate of Rs. 15000 per machine. On one he earns a profit of 20 percent and on the other he loses 40 percent. What is his profit/loss percentage in the whole transaction?",
    "options": [
      "20 percent loss",
      "10 percent loss",
      "10 percent profit",
      "20 percent profit"
    ],
    "correct": 0,
    "answer": "20 percent loss",
    "solution": "CP of first = 15000/1.2 = 12,500; CP of second = 15000/0.6 = 25,000\nTotal CP = 37,500, total SP = 30,000\nLoss = 7500/37500 × 100 = 20%",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 658,
    "question": "A shopkeeper allows 20 percent discount on the marked price of an article and he suffers a loss of 5 percent. If the article is sold at marked price, then what will be the profit percentage?",
    "options": [
      "8.33 percent",
      "16.25 percent",
      "18.75 percent",
      "17.25 percent"
    ],
    "correct": 2,
    "answer": "18.75 percent",
    "solution": "0.8 × MP = 0.95 × CP\nMP = 0.95/0.8 × CP = 1.1875 CP\nProfit at MP = 18.75%",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 659,
    "question": "A milkman buys 30 litres of milk at Rs. 50 per litre and mixes 20 litres of water (water is free) in it. If he sells this mixture at Rs. 48 per litre, what is his profit percentage?",
    "options": [
      "60 percent",
      "40 percent",
      "66.66 percent",
      "50 percent"
    ],
    "correct": 0,
    "answer": "60 percent",
    "solution": "Cost = 30 × 50 = Rs. 1500\nMixture = 30 + 20 = 50 litres\nSale = 50 × 48 = Rs. 2400\nProfit = 900 ⇒ 900/1500 × 100 = 60%",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 660,
    "question": "20 percent of the marked price is equal to 50 percent of the cost price. If no discount is given, what will be the profit percentage?",
    "options": [
      "125 percent",
      "120 percent",
      "150 percent",
      "100 percent"
    ],
    "correct": 2,
    "answer": "150 percent",
    "solution": "0.2 MP = 0.5 CP ⇒ MP = 2.5 CP\nWith no discount, SP = MP = 2.5 CP\nProfit = 1.5 CP = 150%",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "A trader sells an article at a 20 percent profit. If he buys it at half the cost price and sells it at the same selling price as before, what will be the profit percentage?",
    "options": [
      "60 percent",
      "140 percent",
      "40 percent",
      "240 percent"
    ],
    "correct": 1,
    "answer": "140 percent",
    "solution": "Let CP = 100, then SP = 120\nNew CP = 50, SP = 120\nProfit = 70/50 × 100 = 140%",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 662,
    "question": "The cost price of two dozen bananas is Rs. 30. After selling 15 bananas at the rate of Rs. 12 per dozen, the shopkeeper sells the remaining bananas at the rate of Rs. 5 per dozen. What is the loss percentage?",
    "options": [
      "22.5 percent",
      "25 percent",
      "37.5 percent",
      "30 percent"
    ],
    "correct": 2,
    "answer": "37.5 percent",
    "solution": "15 bananas at Rs. 1 each = Rs. 15\nRemaining 9 at 5/12 each = Rs. 3.75\nTotal SP = 18.75; loss = 30 − 18.75 = 11.25\nLoss % = 11.25/30 × 100 = 37.5%",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 663,
    "question": "The marked price of a calculator is Rs. 1200. It is sold at a discount of 25 percent. If the cost price of the calculator is Rs. 800, then what is the profit?",
    "options": [
      "Rs. 100",
      "Rs. 50",
      "Rs. 150",
      "Rs. 200"
    ],
    "correct": 0,
    "answer": "Rs. 100",
    "solution": "SP = 1200 × 75/100 = 900\nProfit = 900 − 800 = Rs. 100",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 664,
    "question": "Arun bought 50 kg of rice at a discount of 15% on the marked price. For purchasing bulk quantity, he was given 5 kg of wheat (the marked price of which was 60% the marked price of rice) free of cost. Had the retailer sold both items at their marked price to his other customers, then approximately what would be the profit percentage that the shopkeeper could earn?",
    "options": [
      "24.7%",
      "25.2%",
      "22.8%",
      "23.5%"
    ],
    "correct": 0,
    "answer": "24.7%",
    "solution": "Let MP of rice = ₹1/kg\nCost to Arun = 50 × 0.85 = 42.5\nValue at MP = 50 × 1 + 5 × 0.6 = 53\nProfit % = (53 − 42.5)/42.5 × 100 ≈ 24.7%",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 665,
    "question": "The marked price of a book is ₹250 and it was sold at a discount of 12%. The selling price of the book is:",
    "options": [
      "₹230",
      "₹234",
      "₹220",
      "₹225"
    ],
    "correct": 2,
    "answer": "₹220",
    "solution": "SP = 250 × (100 − 12)/100\n= 250 × 0.88 = ₹220",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 666,
    "question": "A merchant marked his goods 20% above the cost price and sold the goods at a profit of 8%. The rate of discount is:",
    "options": [
      "15%",
      "10%",
      "12%",
      "8%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "Let CP = 100, MP = 120, SP = 108\nDiscount = 12\nRate = 12/120 × 100 = 10%",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 667,
    "question": "A shopkeeper earns 15% profit on his goods. He loses 10% of his goods during transportation. What is his overall profit/loss percentage?",
    "options": [
      "Profit, 3.5%",
      "Profit, 5%",
      "Loss, 3.5%",
      "Loss, 5%"
    ],
    "correct": 0,
    "answer": "Profit, 3.5%",
    "solution": "Let 100 units cost ₹100\nHe sells 90 units at ₹1.15 each = ₹103.5\nProfit = 3.5%",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 668,
    "question": "The marked price of a fancy item is ₹250 but there is an 18% discount during the festival season. The price of the fancy item after discount is:",
    "options": [
      "₹204",
      "₹205",
      "₹202",
      "₹208"
    ],
    "correct": 1,
    "answer": "₹205",
    "solution": "Price = 250 × (100 − 18)/100\n= 250 × 0.82 = ₹205",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 669,
    "question": "If an article is sold for ₹402, there is a loss of 33%. At what price should it be sold to get 37% profit?",
    "options": [
      "₹911",
      "₹618",
      "₹822",
      "₹781"
    ],
    "correct": 2,
    "answer": "₹822",
    "solution": "CP = 402 ÷ 0.67 = ₹600\nSP for 37% profit = 600 × 1.37 = ₹822",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 670,
    "question": "The marked price of a shirt is ₹2,000. It is sold at a discount of 15%. The shopkeeper has allowed a further discount of 5% due to off season. Find the selling price of the shirt.",
    "options": [
      "₹1,710",
      "₹1,615",
      "₹1,650",
      "₹1,700"
    ],
    "correct": 1,
    "answer": "₹1,615",
    "solution": "SP = 2000 × 0.85 × 0.95\n= 1700 × 0.95 = ₹1615",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 671,
    "question": "A discount of 20% is given on the marked price of a cycle, and still there is a profit of 20%. If the profit is ₹800, find the marked price of the cycle.",
    "options": [
      "₹4,000",
      "₹5,800",
      "₹4,800",
      "₹6,000"
    ],
    "correct": 3,
    "answer": "₹6,000",
    "solution": "20% of CP = 800, so CP = ₹4000\nSP = 4000 + 800 = ₹4800\nMP = 4800 ÷ 0.8 = ₹6000",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 672,
    "question": "A shopkeeper marks his goods 35% above cost price. He then allows some discount on it. If he makes a profit of 14%, then the rate of discount is:",
    "options": [
      "17.77%",
      "15.55%",
      "16.66%",
      "14.44%"
    ],
    "correct": 1,
    "answer": "15.55%",
    "solution": "Let CP = 100: MP = 135, SP = 114\nDiscount = 21 on 135\nRate = 21/135 × 100 = 15.55%",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 673,
    "question": "If oranges are bought at 11 for ₹10 and sold at 10 for ₹11, what is the gain or loss percentage?",
    "options": [
      "Gain = 11%",
      "Loss = 11%",
      "Loss = 21%",
      "Gain = 21%"
    ],
    "correct": 3,
    "answer": "Gain = 21%",
    "solution": "CP of one = 10/11, SP of one = 11/10\nSP/CP = 121/100\nGain = 21%",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 674,
    "question": "The marked price of an article is ₹2,500 and selling price is ₹1,800, then the discount percentage is:",
    "options": [
      "32%",
      "28%",
      "34%",
      "27%"
    ],
    "correct": 1,
    "answer": "28%",
    "solution": "Discount = 2500 − 1800 = 700\nDiscount % = 700/2500 × 100 = 28%",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 675,
    "question": "On selling of 18 pens at Rs.360, there is a loss equal to the cost of 3 pens. What is the cost price of a pen?",
    "options": [
      "Rs.10",
      "Rs.12",
      "Rs.24",
      "Rs.20"
    ],
    "correct": 2,
    "answer": "Rs.24",
    "solution": "SP of 18 pens = CP of 18 − CP of 3 = CP of 15 pens\nCP of 15 pens = 360\nCP of one pen = 360 ÷ 15 = Rs.24",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 676,
    "question": "A cycle listed at Rs.20,000 is sold to a retailer at Rs.14,000 after a discount. What is the percent discount given to retailer?",
    "options": [
      "30 percent",
      "20 percent",
      "40 percent",
      "10 percent"
    ],
    "correct": 0,
    "answer": "30 percent",
    "solution": "Discount = 20000 − 14000 = 6000\nDiscount % = 6000/20000 × 100 = 30 percent",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 677,
    "question": "A chair is marked for Rs.210 and sold for Rs.189. Find the discount rate for this transaction.",
    "options": [
      "10%",
      "12%",
      "15%",
      "8%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Discount = 210 − 189 = 21\nRate = 21/210 × 100 = 10%",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 678,
    "question": "Ritika purchased 'x' kg wheat at Rs.30/kg and sold 8 kg of this at Rs. 'x' per kg and remaining at Rs.45/kg. Overall profit percent earned is 10%, then what quantity of wheat Ritika sold at Rs.45/kg?",
    "options": [
      "18 kg",
      "16 kg",
      "10 kg",
      "14 kg"
    ],
    "correct": 2,
    "answer": "10 kg",
    "solution": "CP = 30x; SP needed = 1.1 × 30x = 33x\n8x + 45(x − 8) = 33x → 53x − 360 = 33x\nx = 18 kg\nSold at Rs.45/kg = 18 − 8 = 10 kg",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 679,
    "question": "A shopkeeper sells a table at a discount of 20 percent and earns a profit of 30 percent. If he sells the same table at 10 percent discount, then what will be his new profit or loss percent?",
    "options": [
      "32.5 percent profit",
      "40.5 percent loss",
      "46.25 percent profit",
      "50.5 percent loss"
    ],
    "correct": 2,
    "answer": "46.25 percent profit",
    "solution": "Let CP = 100: 0.8 × MP = 130 → MP = 162.5\nNew SP = 0.9 × 162.5 = 146.25\nProfit = 46.25 percent",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 680,
    "question": "A trader buys two articles for Rs. 3000 each article. While selling, he earns a profit of 10 percent on one and loses 20 percent on the other. What will be his overall loss percentage?",
    "options": [
      "10 percent",
      "20 percent",
      "15 percent",
      "5 percent"
    ],
    "correct": 3,
    "answer": "5 percent",
    "solution": "Total CP = 6000\nSP = 3300 + 2400 = 5700\nLoss = 300, which is 5 percent of 6000",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "After two successive discounts of 40 percent and 20 percent an article is sold for Rs. 4632. What is the marked price of the article?",
    "options": [
      "Rs. 7650",
      "Rs. 8870",
      "Rs. 9650",
      "Rs. 8050"
    ],
    "correct": 2,
    "answer": "Rs. 9650",
    "solution": "Selling price = MP × 0.6 × 0.8 = 0.48 MP\n0.48 MP = 4632\nMP = 4632 ÷ 0.48 = Rs. 9650",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "Vinay sells an article at a profit of 20 percent. If both the cost price and selling price are reduced by Rs. 20, then the profit becomes 40 percent. What is the initial cost price?",
    "options": [
      "Rs. 80",
      "Rs. 60",
      "Rs. 50",
      "Rs. 40"
    ],
    "correct": 3,
    "answer": "Rs. 40",
    "solution": "Let CP = x, so SP = 1.2x\nNew: 1.2x − 20 = 1.4(x − 20)\n1.2x − 20 = 1.4x − 28\n0.2x = 8, so x = Rs. 40",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 683,
    "question": "If an article is sold at 9/10th of its usual selling price, 20% profit would be made on it. Find the profit percentage which would have been made on it on selling it at its usual selling price.",
    "options": [
      "33.33%",
      "25%",
      "30%",
      "20%"
    ],
    "correct": 0,
    "answer": "33.33%",
    "solution": "0.9 × SP = 1.2 × CP\nSP = (4/3) CP\nProfit % = 1/3 × 100 = 33.33%",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 684,
    "question": "An article is sold for Rs.560 after two successive discounts of 30% and 20%. What is marked price of the article?",
    "options": [
      "Rs.1000",
      "Rs.800",
      "Rs.920",
      "Rs.700"
    ],
    "correct": 0,
    "answer": "Rs.1000",
    "solution": "SP = MP × 0.7 × 0.8 = 0.56 MP\n0.56 MP = 560\nMP = Rs. 1000",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "The marked price of a trouser is four time the cost price. To earn 64 percent profit, what should be the discount percentage?",
    "options": [
      "55 percent",
      "62 percent",
      "65 percent",
      "59 percent"
    ],
    "correct": 3,
    "answer": "59 percent",
    "solution": "Let CP = 100, so MP = 400\nRequired SP = 164\nDiscount = 236/400 × 100 = 59%",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 686,
    "question": "Both A and B sells their watch at the rate of Rs.5,400 per watch. A earned a profit of 10 percent while B incurred a loss of 25 percent. What is the ratio of cost prices of A and B?",
    "options": [
      "19 : 23",
      "15 : 22",
      "15 : 19",
      "18 : 25"
    ],
    "correct": 1,
    "answer": "15 : 22",
    "solution": "CP of A = 5400/1.1, CP of B = 5400/0.75\nRatio = 1/1.1 : 1/0.75 = 0.75 : 1.1\n= 15 : 22",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 687,
    "question": "If 60 chairs are bought for Rs.24,560, then how many chairs must be sold for Rs.24,560 to earn a profit of 20 percent?",
    "options": [
      "50",
      "40",
      "30",
      "60"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Let n chairs be sold for the CP of 60 chairs\nProfit % = (60 − n)/n × 100 = 20\n60 − n = 0.2n, so n = 50",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 688,
    "question": "After giving 10 percent discount on an article there is still a profit of 10 percent. What will be the profit percentage when no discount is given?",
    "options": [
      "22.22 percent",
      "26.88 percent",
      "16.66 percent",
      "25 percent"
    ],
    "correct": 0,
    "answer": "22.22 percent",
    "solution": "0.9 × MP = 1.1 × CP\nMP = (11/9) CP\nProfit % = 2/9 × 100 = 22.22%",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 689,
    "question": "Selling price of a watch is Rs.1056 and profit percentage is 10 percent. If selling price is Rs. 800, then what will be the loss percentage?",
    "options": [
      "16.66 percent",
      "25 percent",
      "12.5 percent",
      "15 percent"
    ],
    "correct": 0,
    "answer": "16.66 percent",
    "solution": "CP = 1056 ÷ 1.1 = Rs. 960\nLoss at SP 800 = 160\nLoss % = 160/960 × 100 = 16.66%",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "The marked price of an article is 150 percent of the cost price. If 20 percent discount is given, then what will be the profit percentage?",
    "options": [
      "20 percent",
      "12.5 percent",
      "25 percent",
      "10 percent"
    ],
    "correct": 0,
    "answer": "20 percent",
    "solution": "Let CP = 100, so MP = 150\nSP = 150 × 0.8 = 120\nProfit = 20%",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 691,
    "question": "The marked price of a trouser and a jacket is in the ratio of 1 : 3. The shopkeeper gives 20 percent discount on the trouser. If the total discount offered on both of them together is 30 percent, then what is the discount percentage offered on the jacket?",
    "options": [
      "28.56 percent",
      "41.25 percent",
      "33.33 percent",
      "16.66 percent"
    ],
    "correct": 2,
    "answer": "33.33 percent",
    "solution": "Let MPs be 100 and 300; total 400.\nTotal discount = 30% of 400 = 120.\nDiscount on trouser = 20.\nDiscount on jacket = 100, i.e. 100/300 × 100 = 33.33%.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 692,
    "question": "Manoj bought two T.V. for Rs.2,280. He sold one at a loss of 20 percent and other at a profit of 10 percent. If each T.V was sold for the same price, then what is the cost price of the T.V which was sold at loss?",
    "options": [
      "Rs.1,380",
      "Rs.1,320",
      "Rs.1,050",
      "Rs.1,440"
    ],
    "correct": 1,
    "answer": "Rs.1,320",
    "solution": "Let CPs be a (loss) and b (profit): 0.8a = 1.1b, so a : b = 11 : 8.\na = 2280 × 11/19 = Rs.1,320.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 693,
    "question": "Nikhil buys a diamond ring for his wife. The marked price of the ring is Rs.20,000 and two successive discounts of 25% and x% are given on it. If Rs.12,000 is paid to buy it after both discounts, then find the value of x.",
    "options": [
      "10%",
      "20%",
      "35%",
      "40%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "After 25% off: 20000 × 0.75 = 15000.\n15000 × (1 − x/100) = 12000, so 1 − x/100 = 0.8.\nx = 20%.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 694,
    "question": "Anil sold an article at a loss of 15%. If he had sold it for Rs.84 more, he would have earned a profit of 13%. At what price should he have sold the article to earn a profit of 20%?",
    "options": [
      "Rs.375",
      "Rs.360",
      "Rs.300",
      "Rs.350"
    ],
    "correct": 1,
    "answer": "Rs.360",
    "solution": "The swing from −15% to +13% is 28% of CP = 84.\nCP = 300.\nFor 20% profit, SP = 300 × 1.2 = Rs.360.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 695,
    "question": "Find the single equivalent discount of 10% and 20%.",
    "options": [
      "28%",
      "30%",
      "26%",
      "32%"
    ],
    "correct": 0,
    "answer": "28%",
    "solution": "Equivalent discount = 10 + 20 − (10 × 20)/100.\n= 30 − 2 = 28%.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 696,
    "question": "A person buys three spectacles at the rate of Rs.4,000 per spectacles. He sells first spectacles at a profit of 30 percent, sells second spectacles at a loss of 10 percent and sells third spectacles at a loss of 10 percent. What is the total percentage of profit earned in the whole transaction?",
    "options": [
      "7.14 percent",
      "2.18 percent",
      "3.33 percent",
      "5.41 percent"
    ],
    "correct": 2,
    "answer": "3.33 percent",
    "solution": "Total CP = 12000.\nSP = 5200 + 3600 + 3600 = 12400.\nProfit % = 400/12000 × 100 = 3.33%.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 697,
    "question": "The marked price of a chair is Rs.1,650. This chair is sold at two successive discounts of 10 percent and 20 percent. What is the selling price of chair?",
    "options": [
      "Rs.1,188",
      "Rs.1,288",
      "Rs.1,166",
      "Rs.1,265"
    ],
    "correct": 0,
    "answer": "Rs.1,188",
    "solution": "SP = 1650 × 0.9 × 0.8.\n= 1485 × 0.8 = Rs.1,188.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 698,
    "question": "Sourabh purchased an article for ₹48,000 and sold it at a loss of 12%. With that amount, she purchased another item and sold it at a gain of 20%. What is the overall gain or loss in ₹?",
    "options": [
      "₹2,688 loss",
      "₹14,208 loss",
      "₹2,688 gain",
      "₹14,208 gain"
    ],
    "correct": 2,
    "answer": "₹2,688 gain",
    "solution": "First sale = 48000 × 0.88 = 42240.\nSecond sale = 42240 × 1.2 = 50688.\nOverall = 50688 − 48000 = ₹2,688 gain.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 699,
    "question": "A shopkeeper sells a chair for ₹2,325 after allowing a discount of 22.5% on the marked price. The discount offered was:",
    "options": [
      "675",
      "1,257",
      "880",
      "1,050"
    ],
    "correct": 0,
    "answer": "675",
    "solution": "SP = 77.5% of MP, so MP = 2325/0.775 = 3000.\nDiscount = 3000 − 2325 = ₹675.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "A man offers a 40% discount on an item which has been marked 50% above the cost price. If the selling price of the item is ₹1,305, then the cost price is:",
    "options": [
      "₹1,360",
      "₹1,450",
      "₹1,680",
      "₹1,560"
    ],
    "correct": 1,
    "answer": "₹1,450",
    "solution": "SP = CP × 1.5 × 0.6 = 0.9 × CP.\nCP = 1305/0.9 = ₹1,450.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 701,
    "question": "A seller sold a bag at a profit of 12%. If he had sold it for ₹900 more, he would have gained 27%. What is the CP of the bag?",
    "options": [
      "₹6,000",
      "₹6,500",
      "₹5,560",
      "₹7,000"
    ],
    "correct": 0,
    "answer": "₹6,000",
    "solution": "Extra gain = 27% − 12% = 15% of CP\n15% of CP = ₹900\nCP = 900 × 100/15 = ₹6,000",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 702,
    "question": "A shopkeeper gives an additional concession of 5% on an item which is already discounted by 15% on the marked price. If the buyer pays ₹3,068.5 for the item, then find the marked price.",
    "options": [
      "₹3,500",
      "₹3,700",
      "₹3,800",
      "₹3,780"
    ],
    "correct": 2,
    "answer": "₹3,800",
    "solution": "Price paid = MP × 0.85 × 0.95 = 0.8075 × MP\n0.8075 × MP = 3068.5\nMP = ₹3,800",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 703,
    "question": "An article is sold for ₹864 after two successive equal discounts of 25% each on its marked price. What is the discount (in ₹)?",
    "options": [
      "698",
      "612",
      "584",
      "672"
    ],
    "correct": 3,
    "answer": "672",
    "solution": "Selling price = MP × 0.75 × 0.75 = 0.5625 × MP\nMP = 864/0.5625 = ₹1536\nDiscount = 1536 − 864 = ₹672",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 704,
    "question": "If the marked price of a camera is ₹28,500 and a discount of 12% is given on it, then what is the selling price (in ₹) of the camera?",
    "options": [
      "25,270",
      "25,080",
      "26,000",
      "22,753"
    ],
    "correct": 1,
    "answer": "25,080",
    "solution": "SP = 88% of 28500\n= 0.88 × 28500 = ₹25,080",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 705,
    "question": "A shopkeeper gives a discount of 15% on the marked price. If the selling price is ₹19,040, then the discount on it will be:",
    "options": [
      "₹3,360",
      "₹3,850",
      "₹3,260",
      "₹3,600"
    ],
    "correct": 0,
    "answer": "₹3,360",
    "solution": "MP = 19040/0.85 = ₹22,400\nDiscount = 22400 − 19040 = ₹3,360",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 706,
    "question": "Shailja allows a discount of 10% to her customer and still gains 20% on the sale of a cosmetic product. What is the marked price (in ₹) of the cosmetic product having cost price ₹450?",
    "options": [
      "580",
      "560",
      "600",
      "540"
    ],
    "correct": 2,
    "answer": "600",
    "solution": "SP = 450 × 1.2 = ₹540\nSP is 90% of MP, so MP = 540/0.9 = ₹600",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "A person bought two goods for ₹19,500. He sold one at a loss of 20% and the other at a profit of 15%. If the selling price of each goods is the same, find the cost price of goods sold at profit.",
    "options": [
      "₹11,475",
      "₹9,750",
      "₹11,500",
      "₹8,000"
    ],
    "correct": 3,
    "answer": "₹8,000",
    "solution": "Let CPs be a (loss) and b (profit): 0.8a = 1.15b\na : b = 115 : 80 = 23 : 16\nb = 19500 × 16/39 = ₹8,000",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 708,
    "question": "Akash sold a motorcycle to Navin at a profit of 10%. Navin sold it to Vinay at a profit of 20%. Vinay sold it to Vishal at a loss of 5%. If Vishal paid ₹62,700 for the motorcycle, then what was the cost of the motorcycle (in ₹) for Akash?",
    "options": [
      "48,000",
      "48,500",
      "52,500",
      "50,000"
    ],
    "correct": 3,
    "answer": "50,000",
    "solution": "CP × 1.1 × 1.2 × 0.95 = 62700\nCP × 1.254 = 62700\nCP = ₹50,000",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "A salesman marks his goods 30% above the cost and gives a discount of 10% on them. Find his gain or loss percentage.",
    "options": [
      "Loss 7%",
      "Gain 7%",
      "Loss 17%",
      "Gain 17%"
    ],
    "correct": 3,
    "answer": "Gain 17%",
    "solution": "SP = CP × 1.3 × 0.9 = 1.17 × CP\nGain = 17%",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "Paras sold his goods for Rs.960 at 33.33% profit. Find the price at which he must sell his goods so that he earns 20% profit.",
    "options": [
      "Rs.792",
      "Rs.720",
      "Rs.854",
      "Rs.864"
    ],
    "correct": 3,
    "answer": "Rs.864",
    "solution": "33.33% = 1/3, so CP = 960 × 3/4 = Rs.720\nSP for 20% profit = 720 × 1.2 = Rs.864",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "Vikram allows two successive discounts of 20% and 10% on the marked price of a book, which is equal to a single discount of Rs.252. Then how much profit will Vikram get, on that book, if the cost price is Rs.600?",
    "options": [
      "Rs.72",
      "Rs.56",
      "Rs.48",
      "Rs.54"
    ],
    "correct": 2,
    "answer": "Rs.48",
    "solution": "Equivalent discount = 20 + 10 − 2 = 28%\n28% of MP = 252, so MP = Rs.900\nSP = 900 − 252 = Rs.648\nProfit = 648 − 600 = Rs.48",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 712,
    "question": "On selling a table for Rs. 210 and Rs. 420 there will be loss of L₁% and L₂% respectively. If L₁ − L₂ = 7, then what is the cost price of table?",
    "options": [
      "Rs.5,000",
      "Rs.3,000",
      "Rs.7,000",
      "Rs.4,000"
    ],
    "correct": 1,
    "answer": "Rs.3,000",
    "solution": "L₁ − L₂ = (420 − 210)/CP × 100\n7 = 21000/CP\nCP = Rs.3,000",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 713,
    "question": "Manoj sold an article on marked price for Rs.13,000. Had he offered a discount of 10% on the marked price he would have earned a profit of 30%. What is the cost price?",
    "options": [
      "Rs.10,000",
      "Rs.9,900",
      "Rs.9,000",
      "Rs.11,000"
    ],
    "correct": 2,
    "answer": "Rs.9,000",
    "solution": "SP after 10% discount = 0.9 × 13000 = Rs.11,700\nThis is 130% of CP\nCP = 11700/1.3 = Rs.9,000",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "Rajiv sells a pen at a profit of 5 percent. If he sells the pen for Rs. 36 more, then he earns a profit of 14 percent. What is the cost price of the pen?",
    "options": [
      "Rs. 600",
      "Rs. 300",
      "Rs. 500",
      "Rs. 400"
    ],
    "correct": 3,
    "answer": "Rs. 400",
    "solution": "Extra profit = 14% − 5% = 9% of CP\n9% of CP = 36\nCP = 36 × 100/9 = Rs. 400",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "Piyush marks the price of his article 30 percent more than its cost price. If he sells the article for Rs. 5720 after allowing a discount of 20 percent, then what will be the cost price of the article?",
    "options": [
      "Rs. 5000",
      "Rs. 5350",
      "Rs. 5200",
      "Rs. 5500"
    ],
    "correct": 3,
    "answer": "Rs. 5500",
    "solution": "SP = CP × 1.30 × 0.80 = 1.04 × CP\n1.04 × CP = 5720\nCP = Rs. 5500",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "A man earns a profit of 20 percent by selling a calculator for a certain price. If he sells that calculator at double the price, then what will be the profit percentage?",
    "options": [
      "140 percent",
      "160 percent",
      "60 percent",
      "120 percent"
    ],
    "correct": 0,
    "answer": "140 percent",
    "solution": "Let CP = 100, SP = 120\nDouble SP = 240\nProfit = 140%",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 717,
    "question": "The marked price of an article is 40 percent more than its cost price. If 20 percent discount is given on the marked price, then what will be the profit percentage?",
    "options": [
      "15 percent",
      "12 percent",
      "10 percent",
      "8 percent"
    ],
    "correct": 1,
    "answer": "12 percent",
    "solution": "SP = CP × 1.4 × 0.8 = 1.12 × CP\nProfit = 12%",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "A shopkeeper sells a book at a loss of 40 percent. Had he sold the book for Rs. 120 more, then he would have suffered a loss of 10 percent. To earn a profit of 10 percent, what should be the selling price of the book?",
    "options": [
      "Rs. 400",
      "Rs. 440",
      "Rs. 500",
      "Rs. 650"
    ],
    "correct": 1,
    "answer": "Rs. 440",
    "solution": "40% − 10% = 30% of CP = 120\nCP = Rs. 400\nSP for 10% profit = 400 × 1.1 = Rs. 440",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "Marked price of a chair is Rs. 1600. After giving two successive discounts of 10 percent and x percent, the chair is sold for Rs. 1368. What is the value of x?",
    "options": [
      "7",
      "4",
      "5",
      "8"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "After 10% discount: 1600 × 0.9 = 1440\n1368/1440 = 0.95\nSecond discount x = 5",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 720,
    "question": "A seller allows a discount of 9% on a watch. If he allows a discount of 6%, he earns Rs 30 more in profit. What is the marked price?",
    "options": [
      "Rs.900",
      "Rs.1,400",
      "Rs.1,000",
      "Rs.1,300"
    ],
    "correct": 2,
    "answer": "Rs.1,000",
    "solution": "Difference in discount = 9% − 6% = 3% of MP\n3% of MP = 30\nMP = Rs. 1,000",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 721,
    "question": "On selling 14 notebooks a seller makes a profit equal to the selling price of 9 notebooks. Find his percent profit. (Selling price of all notebooks is same. Cost price of all notebooks is same.)",
    "options": [
      "210%",
      "180%",
      "140%",
      "130%"
    ],
    "correct": 1,
    "answer": "180%",
    "solution": "SP of 14 − CP of 14 = SP of 9\nCP of 14 = SP of 5\nProfit% = (14 − 5)/5 × 100 = 180%",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 722,
    "question": "Shivam purchased two watches, first for Rs. 12000 and the second for Rs. 20,000. He sold both the watches, first one at the profit of 10 percent and the second at a loss of 20 percent. What is the overall profit or loss?",
    "options": [
      "Profit = Rs. 2600",
      "Loss = Rs. 2800",
      "Loss = Rs. 2400",
      "Profit = Rs. 2200"
    ],
    "correct": 1,
    "answer": "Loss = Rs. 2800",
    "solution": "Profit on first = 10% of 12000 = 1200\nLoss on second = 20% of 20000 = 4000\nNet = 1200 − 4000 = loss of Rs. 2800",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 723,
    "question": "Marked price of a computer is Rs. 80000. It is sold for Rs. 65280 after two successive discounts. If one of the discount is 15 percent, then what is the value of other discount?",
    "options": [
      "7 percent",
      "5 percent",
      "6 percent",
      "4 percent"
    ],
    "correct": 3,
    "answer": "4 percent",
    "solution": "After 15% discount: 80000 × 0.85 = 68000\n65280/68000 = 0.96\nOther discount = 4%",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 724,
    "question": "A cell phone was bought for Rs.18,400 after getting a discount of 8% on its marked price. What is the marked price of the cell phone?",
    "options": [
      "Rs.20,500",
      "Rs.19,000",
      "Rs.19,500",
      "Rs.20,000"
    ],
    "correct": 3,
    "answer": "Rs.20,000",
    "solution": "Selling price = 92% of marked price\nMarked price = 18400 ÷ 0.92 = Rs.20,000",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 725,
    "question": "Amar buys an old washing machine for Rs.4,500 and spends Rs.500 on its repair. If he sells the washing machine for Rs.4,500, then what is his loss percent?",
    "options": [
      "6%",
      "8%",
      "10%",
      "12%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Total cost = 4500 + 500 = Rs.5,000\nLoss = 5000 − 4500 = Rs.500\nLoss% = 500 ÷ 5000 × 100 = 10%",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 726,
    "question": "The marked price of a chair is 30 percent more than its cost price. If the chair is sold for Rs. 200 after a discount of Rs. 40, then what will be the profit percentage?",
    "options": [
      "8.34 percent",
      "7.28 percent",
      "9.66 percent",
      "8.13 percent"
    ],
    "correct": 0,
    "answer": "8.34 percent",
    "solution": "Marked price = 200 + 40 = Rs. 240\nCost price = 240 ÷ 1.3 = Rs. 184.62\nProfit = 200 − 184.62 = 15.38\nProfit% = 15.38 ÷ 184.62 × 100 ≈ 8.33%, closest to 8.34 percent",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 727,
    "question": "If 60 percent of total articles are sold at a loss of 20 percent and remaining articles are sold at a profit of 5 percent, then what will be the overall loss percentage?",
    "options": [
      "10 percent",
      "8 percent",
      "14 percent",
      "5 percent"
    ],
    "correct": 0,
    "answer": "10 percent",
    "solution": "Take total cost = 100\nLoss on 60 = 12, profit on 40 = 2\nNet loss = 10, so loss = 10%",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 728,
    "question": "An article is sold for Rs.1,260 after giving a discount of 40%. What is the marked price of this article?",
    "options": [
      "Rs.2,100",
      "Rs.1,800",
      "Rs.2,200",
      "Rs.2,000"
    ],
    "correct": 0,
    "answer": "Rs.2,100",
    "solution": "Selling price = 60% of marked price\nMarked price = 1260 ÷ 0.6 = Rs.2,100",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "A woman buys a watch for Rs.4,000 and sells it at a loss of 13%. What is the selling price of the watch?",
    "options": [
      "Rs.3,480",
      "Rs.3,500",
      "Rs.3,840",
      "Rs.3,620"
    ],
    "correct": 0,
    "answer": "Rs.3,480",
    "solution": "Selling price = 87% of 4000\n= Rs.3,480",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "A merchant marks the price of his article 20 percent above the cost price. If he allows 10 percent discount, then what is the profit or loss percentage?",
    "options": [
      "8 percent profit",
      "3.33 percent loss",
      "6 percent loss",
      "5 percent profit"
    ],
    "correct": 0,
    "answer": "8 percent profit",
    "solution": "Take CP = 100, MP = 120\nSP = 90% of 120 = 108\nProfit = 8 percent",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 731,
    "question": "P sells a bottle to Q at a profit of 30 percent and Q sells it to R at a profit of 20 percent. What is the ratio of cost prices of P and R?",
    "options": [
      "24 : 35",
      "25 : 39",
      "12 : 17",
      "13 : 19"
    ],
    "correct": 1,
    "answer": "25 : 39",
    "solution": "P's cost = 100\nQ's cost = 130, R's cost = 130 × 1.2 = 156\n100 : 156 = 25 : 39",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "The cost price of 44 items is the same as the selling price of x items. If the profit is 10%, then what is the value of x?",
    "options": [
      "55",
      "40",
      "60",
      "50"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "SP of one item = 1.1 × CP\n44 × CP = x × 1.1 × CP\nx = 44 ÷ 1.1 = 40",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 733,
    "question": "The marked price of an item was Rs.480 but the shopkeeper offered a discount of 5%. At what price does he finally sell the item?",
    "options": [
      "Rs.435",
      "Rs.450",
      "Rs.466",
      "Rs.456"
    ],
    "correct": 3,
    "answer": "Rs.456",
    "solution": "Selling price = 95% of 480\n= Rs.456",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 734,
    "question": "The marked price of a cooler is ₹800. It is sold at a discount of 10%. Due to the festival season, the shopkeeper allowed a further discount of 5%. Find the selling price of the cooler.",
    "options": [
      "₹688",
      "₹684",
      "₹678",
      "₹672"
    ],
    "correct": 1,
    "answer": "₹684",
    "solution": "SP = 800 × 0.90 × 0.95\n= ₹684",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 735,
    "question": "A tradesman marks his goods at such a price that after allowing a discount of 31%, he makes a profit of 15%. What is the marked price of an article whose cost price is ₹3,420?",
    "options": [
      "₹5,700",
      "₹5,200",
      "₹5,475",
      "₹5,550"
    ],
    "correct": 0,
    "answer": "₹5,700",
    "solution": "SP = 3420 × 1.15 = 3933\nMP × 0.69 = 3933\nMP = ₹5,700",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 736,
    "question": "An item is sold for ₹2,744, and the seller earns 12% profit. What should be the selling price (in ₹) to earn only 5% profit?",
    "options": [
      "₹2,572.50",
      "₹2,725.50",
      "₹2,527.50",
      "₹2,275.50"
    ],
    "correct": 0,
    "answer": "₹2,572.50",
    "solution": "CP = 2744/1.12 = 2450\nNew SP = 2450 × 1.05 = ₹2,572.50",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "The selling price of 34 articles is equal to the cost price of 38 articles. What is the gain percentage?",
    "options": [
      "7 6/17 %",
      "10 3/17 %",
      "11 13/17 %",
      "9 8/17 %"
    ],
    "correct": 2,
    "answer": "11 13/17 %",
    "solution": "Gain on 34 articles = CP of 4 articles\nGain% = 4/34 × 100 = 200/17\n= 11 13/17 %",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 738,
    "question": "A shopkeeper offers the following discount schemes for the purchase of his goods. Find the scheme which has the maximum discount.\n(i) Two successive discounts of 20% and 10%\n(ii) Discount of 10%\n(iii) Buy 8 and get 4 free\n(iv) Buy 9 and get 6 free",
    "options": [
      "(iii)",
      "(ii)",
      "(i)",
      "(iv)"
    ],
    "correct": 3,
    "answer": "(iv)",
    "solution": "(i) 20 + 10 − 2 = 28%\n(ii) 10%\n(iii) 4 free out of 12 = 33.3%\n(iv) 6 free out of 15 = 40%, the maximum",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 739,
    "question": "A shopkeeper named Ramesh marks his articles at such a price that, even after allowing a discount of 20% on the marked price, he earns a profit of 15%. What is the marked price of one article, which costs ₹5,600?",
    "options": [
      "₹10,550",
      "₹9,000",
      "₹7,950",
      "₹8,050"
    ],
    "correct": 3,
    "answer": "₹8,050",
    "solution": "SP = 5600 × 1.15 = 6440\nMP = 6440/0.8 = ₹8,050",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "The printed price of a T-shirt is ₹560. Shopkeeper Krishna earns a profit of 12% after giving a discount of 16%. If no discount is given, then what will be Krishna's profit percentage?",
    "options": [
      "31 1/9 %",
      "11 1/9 %",
      "33 1/3 %",
      "16 2/3 %"
    ],
    "correct": 2,
    "answer": "33 1/3 %",
    "solution": "SP = 560 × 0.84 = 470.40\nCP = 470.40/1.12 = 420\nWithout discount, profit = 560 − 420 = 140\nProfit% = 140/420 × 100 = 33 1/3 %",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 741,
    "question": "A famous brand printed a price 40% more than the cost price on its goods. Then, it allowed a discount of 7.5% to customers on paying through UPI. If a customer pays ₹1,813 to buy a shirt using UPI, then what is the actual profit of the brand on the shirt?",
    "options": [
      "₹413",
      "₹378",
      "₹393",
      "₹348"
    ],
    "correct": 0,
    "answer": "₹413",
    "solution": "Printed price = 1813/0.925 = 1960\nCP = 1960/1.4 = 1400\nProfit = 1813 − 1400 = ₹413",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 742,
    "question": "A trader offers different discount schemes to customers on the purchase of his goods. Find the scheme which has the minimum discount.\n(i) Two successive discounts of 12% each\n(ii) A discount of 20%\n(iii) Buy 5 items and get 1 free\n(iv) Buy 6 items and get 2 free",
    "options": [
      "(iii)",
      "(iv)",
      "(ii)",
      "(i)"
    ],
    "correct": 0,
    "answer": "(iii)",
    "solution": "(i) 12 + 12 − 1.44 = 22.56%\n(ii) 20%\n(iii) 1 free out of 6 = 16.67%\n(iv) 2 free out of 8 = 25%\nMinimum is (iii)",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 743,
    "question": "A person purchased ten boxes of grapes at a cost of ₹2,000 per box. Each box contained 20 kgs of grapes. He sold each box at the rate of ₹2,500 per box. But on the whole 10 kgs of grapes were damaged. Further he paid ₹1,000 as transport charges. Find his gain or loss.",
    "options": [
      "Gain ₹2,050",
      "Loss ₹1,000",
      "Gain ₹2,750",
      "Loss ₹1,500"
    ],
    "correct": 2,
    "answer": "Gain ₹2,750",
    "solution": "Total cost = 10 × 2000 + 1000 = 21000\nGood grapes = 200 − 10 = 190 kg\nRate = 2500/20 = ₹125 per kg, so revenue = 190 × 125 = 23750\nGain = ₹2,750",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 744,
    "question": "A toothpaste marked at ₹90 is sold for ₹78. The rate of discount is:",
    "options": [
      "15.23%",
      "14.22%",
      "12.13%",
      "13.33%"
    ],
    "correct": 3,
    "answer": "13.33%",
    "solution": "Discount = 90 − 78 = 12\nRate = 12/90 × 100 = 13.33%",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "A shopkeeper purchased an air conditioner for ₹24,000. He marks it for ₹30,000. He sells it to a customer at a discounted price and still earns a profit of 9%. What is the rate of discount given by the shopkeeper to the customer?",
    "options": [
      "10.8%",
      "12.8%",
      "13.8%",
      "14.8%"
    ],
    "correct": 1,
    "answer": "12.8%",
    "solution": "SP = 24000 × 1.09 = 26160\nDiscount = 30000 − 26160 = 3840\nRate = 3840/30000 × 100 = 12.8%",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "Pawan purchases 70 articles for ₹16,875 and sells them at a loss equal to the selling price of 5 articles. What will be the selling price of one article?",
    "options": [
      "₹220",
      "₹230",
      "₹235",
      "₹225"
    ],
    "correct": 3,
    "answer": "₹225",
    "solution": "CP of 70 = SP of 70 + SP of 5 = SP of 75\nSP of one = 16875/75 = ₹225",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 747,
    "question": "Arun sold his goods at a loss of 10%. If the selling price of the goods had been increased by ₹270, there would have been a gain of 8%. What was the cost price (in ₹) of the goods for Arun?",
    "options": [
      "1,800",
      "1,150",
      "1,650",
      "1,500"
    ],
    "correct": 3,
    "answer": "1,500",
    "solution": "Change from −10% to +8% = 18% of CP\n18% of CP = 270\nCP = ₹1,500",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "At how much per cent above the cost price should a trader mark his goods so that after allowing a discount of 25%, he still gains 5%?",
    "options": [
      "35",
      "32",
      "50",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Let CP = 100; SP = 105\nMP × 0.75 = 105, so MP = 140\nMark-up = 40%",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 749,
    "question": "The company offers the following four types of successive discounts on a computer which is listed at ₹6,000.\ni) 25% and 15%\nii) 30% and 10%\niii) 35% and 5%\niv) 20% and 20%\nWhich of these offers is best for a customer?",
    "options": [
      "Fourth offer",
      "First offer",
      "Third offer",
      "Second offer"
    ],
    "correct": 2,
    "answer": "Third offer",
    "solution": "Net discount = a + b − ab/100\ni) 36.25%, ii) 37%, iii) 38.25%, iv) 36%\nThe third offer gives the largest discount",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 750,
    "question": "A shopkeeper sells a table at 25% discount on the marked price and earns a profit of 70%. If he sells the same table at 50% discount, then his new profit percentage will be:",
    "options": [
      "11 1/3%",
      "12 1/2%",
      "13 1/3%",
      "13 1/2%"
    ],
    "correct": 2,
    "answer": "13 1/3%",
    "solution": "Let MP = 100. SP = 75, so CP = 75 ÷ 1.7 = 750/17\nNew SP = 50\nProfit % = (50 − 750/17) ÷ (750/17) × 100 = (100/750) × 100 = 13 1/3%",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 751,
    "question": "A trader sells two LED sets at the same price. There is a gain of 20% on one LED and 20% loss on the second LED. Which of the following statements is true?",
    "options": [
      "The trader makes a profit of 4%.",
      "The trader makes a profit of 2%.",
      "The trader makes no profit or no loss.",
      "The trader makes a loss of 4%."
    ],
    "correct": 3,
    "answer": "The trader makes a loss of 4%.",
    "solution": "Same SP with equal gain and loss of x% always gives a loss\nLoss % = x²/100 = 20²/100 = 4%",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 752,
    "question": "Shyam purchased a packet of 16 pens and got 4 pens free with it. He marked the price 20% more than the CP. If he did not allow any discount and sold all the 20 pens at this price, then what was his profit percentage?",
    "options": [
      "37 1/2%",
      "50%",
      "36%",
      "48%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "Let the listed CP be ₹1 per pen. He pays 16 for 20 pens\nActual cost per pen = 0.8, selling price per pen = 1.2\nProfit % = 0.4/0.8 × 100 = 50%",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 753,
    "question": "An article is marked at ₹450. If it is sold at a discount of 20%, then the selling price becomes 1.5 times of its cost price. What is the cost price (in ₹)?",
    "options": [
      "360",
      "240",
      "330",
      "270"
    ],
    "correct": 1,
    "answer": "240",
    "solution": "SP = 80% of 450 = ₹360\nCP = 360 ÷ 1.5 = ₹240",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 754,
    "question": "A shopkeeper sells a table at a discount of 25% on the marked price and earns a profit of 80%. If he sells the same table at a 40% discount, then his new profit is:",
    "options": [
      "31%",
      "44%",
      "33%",
      "41%"
    ],
    "correct": 1,
    "answer": "44%",
    "solution": "Let MP = 100. SP = 75, so CP = 75 ÷ 1.8\nNew SP = 60\nNew SP ÷ CP = 60 × 1.8 ÷ 75 = 1.44, so profit = 44%",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 755,
    "question": "Mahima purchased a Saree for ₹792 after successive discounts of 20% and 12%. The marked price of the Saree was:",
    "options": [
      "₹968",
      "₹1,025",
      "₹875",
      "₹1,125"
    ],
    "correct": 3,
    "answer": "₹1,125",
    "solution": "MP × 0.8 × 0.88 = 792\nMP = 792 ÷ 0.704 = ₹1,125",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "By selling a watch for ₹1,600, a person gets profit that is equal to the loss of selling the same watch for ₹1,400. If the person wants to get a profit of 20%, at what price should he sell the watch?",
    "options": [
      "₹1,800",
      "₹1,700",
      "₹1,850",
      "₹1,750"
    ],
    "correct": 0,
    "answer": "₹1,800",
    "solution": "CP = (1600 + 1400) ÷ 2 = ₹1,500\nSP for 20% profit = 1.2 × 1500 = ₹1,800",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "A sells a cycle to B at a profit of 33% and B sells it to C at a loss of 25%. If C bought the cycle for ₹3,059, then the cost price of it for A was:",
    "options": [
      "₹3,066 2/3",
      "₹2,044 1/3",
      "₹4,054 1/3",
      "₹5,014 2/3"
    ],
    "correct": 0,
    "answer": "₹3,066 2/3",
    "solution": "CP × 1.33 × 0.75 = 3059\nCP × 0.9975 = 3059\nCP = 3059 ÷ 0.9975 = ₹3,066 2/3",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 758,
    "question": "A mobile is marked at a price 25% above its cost price. At what discount percentage it should be sold to make a 5% profit?",
    "options": [
      "16%",
      "15%",
      "18%",
      "17%"
    ],
    "correct": 0,
    "answer": "16%",
    "solution": "Let CP = 100, so MP = 125 and required SP = 105\nDiscount = 20/125 × 100 = 16%",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 759,
    "question": "The marked price of an item is 25% more than that of its cost price. If a discount of 10% is given on the marked price, then the gain percentage is:",
    "options": [
      "10 1/2%",
      "9 1/2%",
      "13 1/2%",
      "12 1/2%"
    ],
    "correct": 3,
    "answer": "12 1/2%",
    "solution": "Let CP = 100, MP = 125\nSP = 90% of 125 = 112.5\nGain = 12 1/2%",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 760,
    "question": "A table fan is marked at ₹1,700 and a discount of 15% is given. What is its selling price (in ₹)?",
    "options": [
      "1,454",
      "1,425",
      "1,445",
      "1,554"
    ],
    "correct": 2,
    "answer": "1,445",
    "solution": "SP = 85% of 1700\n= ₹1,445",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 761,
    "question": "A tradesman marks his goods 25% above the cost price and allows his customers a discount of 12% on their bill. How much % profit does the tradesman realize?",
    "options": [
      "13%",
      "11%",
      "12%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "Let CP = 100, MP = 125\nSP = 88% of 125 = 110\nProfit = 10%",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 762,
    "question": "A man sells a good at 5% profit. If he had sold it at a 10% profit, he would have received ₹175 more. What is the selling price of the good?",
    "options": [
      "₹3,750",
      "₹3,850",
      "₹3,675",
      "₹3,500"
    ],
    "correct": 2,
    "answer": "₹3,675",
    "solution": "5% of CP = ₹175, so CP = ₹3,500\nSP at 5% profit = 1.05 × 3500 = ₹3,675",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 763,
    "question": "A shopkeeper allows a 12% additional discount on an initial discount of 20% for a shirt. If he sells the shirt at ₹704, then the marked price is:",
    "options": [
      "₹788.48",
      "₹800",
      "₹1,000",
      "₹844.88"
    ],
    "correct": 2,
    "answer": "₹1,000",
    "solution": "MP × 0.8 × 0.88 = 704\nMP = 704 ÷ 0.704 = ₹1,000",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 764,
    "question": "Sneha fixes the marked price of an item 40% above its cost price. What is the percentage of discount allowed to gain 12%?",
    "options": [
      "34%",
      "40%",
      "20%",
      "25%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Let CP = 100, MP = 140, required SP = 112\nDiscount = 28/140 × 100 = 20%",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "The marked price of a saree is ₹3,800 and it is available for ₹3,230. What is the rate of discount?",
    "options": [
      "10%",
      "18%",
      "12%",
      "15%"
    ],
    "correct": 3,
    "answer": "15%",
    "solution": "Discount = 3800 − 3230 = ₹570\nRate = 570/3800 × 100 = 15%",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 766,
    "question": "The cost price of 240 articles is the same as the selling price of x articles. If profit is 20%, find the value of x.",
    "options": [
      "200",
      "21",
      "180",
      "240"
    ],
    "correct": 0,
    "answer": "200",
    "solution": "SP/CP = 240/x = 1.2\nx = 240 ÷ 1.2 = 200",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 767,
    "question": "On an item having a marked price of ₹1,600, successive discounts of y% and z% were offered. As a result, the item was sold for ₹1,056. Which of the options below CANNOT be a set of values for y and z?",
    "options": [
      "y = 22, z = 15.5",
      "y = 4, z = 31.25",
      "y = 20, z = 17.5",
      "y = 12, z = 25"
    ],
    "correct": 0,
    "answer": "y = 22, z = 15.5",
    "solution": "Required factor = 1056/1600 = 0.66, so (1 − y/100)(1 − z/100) must equal 0.66.\n0.96 × 0.6875 = 0.66, 0.80 × 0.825 = 0.66, 0.88 × 0.75 = 0.66.\n0.78 × 0.845 = 0.6591 ≠ 0.66, so y = 22, z = 15.5 cannot work.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 768,
    "question": "The marked price of a school bag was ₹550. This price was 10% above the cost price. It was sold at a discount of 10% on the marked price. Find the gain or loss percentage.",
    "options": [
      "Loss 1%",
      "Loss 0.1%",
      "Gain 0.1%",
      "Gain 1%"
    ],
    "correct": 0,
    "answer": "Loss 1%",
    "solution": "CP = 550/1.1 = 500.\nSP = 550 × 0.9 = 495.\nLoss = 5, i.e. 5/500 × 100 = 1%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 769,
    "question": "A shopkeeper marked the price 18% more than its cost price. If he allows a discount of 24%, then find his loss per cent.",
    "options": [
      "16.43%",
      "15.75%",
      "10.32%",
      "12.25%"
    ],
    "correct": 2,
    "answer": "10.32%",
    "solution": "Let CP = 100, so MP = 118.\nSP = 118 × 0.76 = 89.68.\nLoss = 100 − 89.68 = 10.32%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "The marked price of 85 items was equal to the cost price of 153 items. The selling price of 104 items was equal to the marked price of 65 items. Calculate the percentage profit or loss from the sale of each item.",
    "options": [
      "12.5% loss",
      "12.5% profit",
      "15% profit",
      "12.25% profit"
    ],
    "correct": 1,
    "answer": "12.5% profit",
    "solution": "85 MP = 153 CP, so MP = 1.8 CP.\n104 SP = 65 MP, so SP = (65/104) × 1.8 CP = 1.125 CP.\nProfit = 12.5%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 771,
    "question": "A man buys an article for ₹80 and marks it at ₹125. He then allows a discount of 40%. What is his percentage of loss or gain?",
    "options": [
      "12% gain",
      "10% gain",
      "6.25% loss",
      "12% loss"
    ],
    "correct": 2,
    "answer": "6.25% loss",
    "solution": "SP = 125 × 0.6 = ₹75.\nLoss = 80 − 75 = ₹5.\nLoss % = 5/80 × 100 = 6.25%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 772,
    "question": "The marked price of a sunglass is ₹1,350. It is sold at ₹1,188 after allowing a certain discount. Find the rate of discount.",
    "options": [
      "14%",
      "12%",
      "16%",
      "10%"
    ],
    "correct": 1,
    "answer": "12%",
    "solution": "Discount = 1350 − 1188 = ₹162.\nRate = 162/1350 × 100 = 12%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 773,
    "question": "A man sells rice at 8% profit and uses weight 25% less than the actual measure. What is his percentage profit?",
    "options": [
      "44%",
      "41%",
      "23%",
      "36%"
    ],
    "correct": 0,
    "answer": "44%",
    "solution": "For 1 kg charged he gives 0.75 kg.\nSP of 0.75 kg = 1.08 × CP of 1 kg.\nProfit factor = 1.08/0.75 = 1.44, so profit = 44%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 774,
    "question": "2/5 of marked price is equal to 5/8 of selling price. What is the discount percent?",
    "options": [
      "40 percent",
      "42 percent",
      "36 percent",
      "50 percent"
    ],
    "correct": 2,
    "answer": "36 percent",
    "solution": "2/5 MP = 5/8 SP, so SP = 16/25 MP = 0.64 MP.\nDiscount = 36%.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 775,
    "question": "A person sells wheat at a profit of 25 percent. If he reduces its selling price by Rs. 40, then he suffers a loss of 25 percent. What was the initial selling price of the wheat?",
    "options": [
      "Rs. 80",
      "Rs. 120",
      "Rs. 60",
      "Rs. 100"
    ],
    "correct": 3,
    "answer": "Rs. 100",
    "solution": "1.25 CP − 0.75 CP = 40, so 0.5 CP = 40 and CP = 80.\nInitial SP = 1.25 × 80 = Rs. 100.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 776,
    "question": "A person bought 80 pens at the rate of Rs. 80 per pen. He sells 40 pens at a loss of 20 percent. If profit of 20 percent is earned on the all pens together, then what will be the profit percentage on the remaining 40 pens?",
    "options": [
      "60 percent",
      "80 percent",
      "70 percent",
      "90 percent"
    ],
    "correct": 0,
    "answer": "60 percent",
    "solution": "Total CP = 6400; required SP = 1.2 × 6400 = 7680.\nFirst 40 pens: 3200 × 0.8 = 2560.\nRemaining 40 must fetch 7680 − 2560 = 5120 on CP 3200, i.e. 60% profit.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 777,
    "question": "Rohit buys a ball for Rs. 700. Rohit gives two successive discount of 20 percent and 40 percent to the customer on this ball. What will be the selling price of the ball?",
    "options": [
      "Rs. 372",
      "Rs. 336",
      "Rs. 442",
      "Rs. 325"
    ],
    "correct": 1,
    "answer": "Rs. 336",
    "solution": "Apply the discounts on 700 one after another.\n700 × 0.8 = 560, then 560 × 0.6 = Rs. 336.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 778,
    "question": "On selling a watch at 4/5 of the marked price there is a loss of 10 percent. What will be the ratio of the marked price and cost price of the watch?",
    "options": [
      "9 : 5",
      "6 : 5",
      "9 : 8",
      "8 : 5"
    ],
    "correct": 2,
    "answer": "9 : 8",
    "solution": "4/5 MP = 0.9 CP.\nMP/CP = 0.9 × 5/4 = 9/8.\nRatio = 9 : 8.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 779,
    "question": "Ram purchases two watches for Rs.3,500. By selling one watch at a profit of 25 percent and the other at a loss of 10 percent he neither earns profit nor suffers loss in the whole transaction. What is the cost price of each watch?",
    "options": [
      "Rs. 1500 and Rs. 2000",
      "Rs. 1500 and Rs. 1720",
      "Rs. 1000 and Rs. 2500",
      "Rs. 1250 and Rs. 2250"
    ],
    "correct": 2,
    "answer": "Rs. 1000 and Rs. 2500",
    "solution": "Profit on one = loss on other: 0.25a = 0.10b, so a : b = 2 : 5.\na = 2/7 × 3500 = 1000, b = 2500.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 780,
    "question": "An article is sold at 10 percent loss. If its cost price is decreased by Rs. 5 and selling price is increased by Rs. 8, then profit of 10 percent is earned on it. What is the original selling price of the article?",
    "options": [
      "Rs. 68.5",
      "Rs. 67.5",
      "Rs. 62.5",
      "Rs. 60.75"
    ],
    "correct": 3,
    "answer": "Rs. 60.75",
    "solution": "Let CP = C, so SP = 0.9C\nNew SP = 1.1 × new CP: 0.9C + 8 = 1.1(C − 5)\n0.9C + 8 = 1.1C − 5.5, so 0.2C = 13.5 and C = 67.5\nOriginal SP = 0.9 × 67.5 = Rs. 60.75",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 781,
    "question": "On selling a book at 8/15 of the marked price there is a loss of 20 percent. What will be the ratio of marked price and cost price of the book?",
    "options": [
      "5 : 2",
      "6 : 5",
      "5 : 3",
      "3 : 2"
    ],
    "correct": 3,
    "answer": "3 : 2",
    "solution": "(8/15) × MP = 0.8 × CP\nMP/CP = 0.8 × 15/8 = 1.5\nMP : CP = 3 : 2",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 782,
    "question": "Sonam bought an old motor bike for Rs. 4675 and spent Rs. 225 on its repair. Then she sold it in Rs. 5390. What is her profit percent?",
    "options": [
      "20%",
      "15%",
      "10%",
      "8%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Total cost = 4675 + 225 = 4900\nProfit = 5390 − 4900 = 490\nProfit % = 490 ÷ 4900 × 100 = 10%",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "A shopkeeper sells an article at 10 percent loss after giving a discount of 20 percent. What is the ratio of cost price and marked price of the article?",
    "options": [
      "5 : 8",
      "8 : 9",
      "7 : 9",
      "4 : 9"
    ],
    "correct": 1,
    "answer": "8 : 9",
    "solution": "SP = 0.8 × MP = 0.9 × CP\nCP : MP = 0.8 : 0.9 = 8 : 9",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 784,
    "question": "By selling a glass for Rs. 1378 a man earns a profit of 6 percent. If he sells it for Rs. 1079, then what will be the loss percent?",
    "options": [
      "11 percent",
      "18 percent",
      "17 percent",
      "15 percent"
    ],
    "correct": 2,
    "answer": "17 percent",
    "solution": "CP = 1378 ÷ 1.06 = 1300\nLoss = 1300 − 1079 = 221\nLoss % = 221 ÷ 1300 × 100 = 17%",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 785,
    "question": "The marked price of an article is 150 percent of the cost price. If 30 percent discount is given, then what will be the profit percentage?",
    "options": [
      "3 percent",
      "5 percent",
      "6 percent",
      "4 percent"
    ],
    "correct": 1,
    "answer": "5 percent",
    "solution": "Let CP = 100, so MP = 150\nSP = 150 × 0.7 = 105\nProfit = 5%",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "Ramesh sells an article at a loss of 20 percent. If he buys it for 30 percent less price and sells it for Rs. 36 less price, then his profit will be 10 percent. What is the cost price of the article?",
    "options": [
      "1000",
      "1200",
      "900",
      "1500"
    ],
    "correct": 1,
    "answer": "1200",
    "solution": "Let CP = C, so SP = 0.8C\nNew CP = 0.7C, new SP = 0.8C − 36 = 1.1 × 0.7C = 0.77C\n0.03C = 36, so C = 1200",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 787,
    "question": "A vendor bought 12 oranges for Rs. 50 and sold them at 12 for Rs. 30. Find the loss percentage.",
    "options": [
      "30%",
      "25%",
      "40%",
      "45%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "CP = 50, SP = 30 for the same 12 oranges\nLoss = 20\nLoss% = 20/50 × 100 = 40%",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 788,
    "question": "A shopkeeper allows a discount of 20% on the marked price and still gains 12% on the whole. Find at what percent above the cost price did he mark his goods?",
    "options": [
      "30%",
      "10%",
      "40%",
      "20%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Let CP = 100, so SP = 112\n0.8 × MP = 112, MP = 140\nMarked 40% above CP",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 789,
    "question": "A shopkeeper sold a book at a marked price of Rs. 1400 at a discount of 28%. Find the selling price of the book.",
    "options": [
      "Rs. 2000",
      "Rs. 1008",
      "Rs. 2500",
      "Rs. 1500"
    ],
    "correct": 1,
    "answer": "Rs. 1008",
    "solution": "SP = 1400 × (100 − 28)/100\n= 1400 × 0.72 = Rs. 1008",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 790,
    "question": "A man sells his bike for Rs. 132000 earning a profit of 10%. If he had sold it for Rs. 126000, then what is his profit or loss percent?",
    "options": [
      "10% profit",
      "5% loss",
      "10% loss",
      "5% profit"
    ],
    "correct": 3,
    "answer": "5% profit",
    "solution": "CP = 132000 ÷ 1.1 = 120000\nAt 126000 profit = 6000\nProfit% = 6000/120000 × 100 = 5% profit",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "The marked price of an article is 20 percent more than its cost price. If 10 percent discount is given on the marked price, then what will be the profit percentage?",
    "options": [
      "8 percent",
      "15 percent",
      "12 percent",
      "10 percent"
    ],
    "correct": 0,
    "answer": "8 percent",
    "solution": "Let CP = 100, MP = 120\nSP = 120 × 0.9 = 108\nProfit = 8%",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 792,
    "question": "While selling an article for Rs. 8442, a person suffered a loss of 30 percent. At what price he should have sold the article to earn a profit of 20 percent?",
    "options": [
      "Rs. 15686",
      "Rs. 14472",
      "Rs. 12806",
      "Rs. 13885"
    ],
    "correct": 1,
    "answer": "Rs. 14472",
    "solution": "CP = 8442 ÷ 0.7 = 12060\nSP for 20% profit = 12060 × 1.2 = Rs. 14472",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 793,
    "question": "The marked price of a chair is 10 percent more than its cost price. If the chair is sold for Rs. 300 after a discount of Rs. 140, then what will be the loss percentage?",
    "options": [
      "20 percent",
      "12.5 percent",
      "25 percent",
      "17 percent"
    ],
    "correct": 2,
    "answer": "25 percent",
    "solution": "MP = 300 + 140 = 440\nCP = 440 ÷ 1.1 = 400\nLoss = 100, loss% = 25%",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 794,
    "question": "Cost price of a cooler is Rs. 4800. If the profit percentage is 26 percent, then what is the selling price of the cooler?",
    "options": [
      "Rs.6248",
      "Rs.6048",
      "Rs.6640",
      "Rs.5628"
    ],
    "correct": 1,
    "answer": "Rs.6048",
    "solution": "SP = 4800 × 1.26\n= Rs. 6048",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 795,
    "question": "A fruit dealer gets the cost price of 60 bananas by selling 40 bananas. What is the profit percent?",
    "options": [
      "45%",
      "50%",
      "55%",
      "30%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "SP of 40 = CP of 60\nProfit on 40 bananas = CP of 20\nProfit% = 20/40 × 100 = 50%",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 796,
    "question": "If the selling price of 9 boxes is equal to cost price of 15 boxes. The gain percent is (Selling price of all boxes is same. Cost price of all boxes is same):",
    "options": [
      "(50/3)%",
      "(200/3)%",
      "(100/3)%",
      "(140/3)%"
    ],
    "correct": 1,
    "answer": "(200/3)%",
    "solution": "SP of 9 = CP of 15\nGain = CP of 6 on CP of 9\nGain% = 6/9 × 100 = 200/3 %",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 797,
    "question": "Allowing 10% and 13% successive discounts, the selling price of an article becomes Rs. 14094. The marked price is:",
    "options": [
      "Rs. 19000",
      "Rs. 20090",
      "Rs. 18000",
      "Rs. 16200"
    ],
    "correct": 2,
    "answer": "Rs. 18000",
    "solution": "SP = MP × 0.9 × 0.87 = 0.783 × MP\nMP = 14094 ÷ 0.783 = Rs. 18000",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 798,
    "question": "If the selling price of 16 bulbs is equal to the cost price of 24 bulbs, what is the profit percentage?",
    "options": [
      "40%",
      "50%",
      "25%",
      "20%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "SP of 16 = CP of 24\nProfit = CP of 8 on CP of 16\nProfit% = 8/16 × 100 = 50%",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 799,
    "question": "If the manufacturer gains 10%, the wholesale dealer gains 12% and the retailer gains 15%, then find the cost of production of a table, the retail price of which is ₹1,771.",
    "options": [
      "₹1,150",
      "₹1,050",
      "₹1,250",
      "₹1,350"
    ],
    "correct": 2,
    "answer": "₹1,250",
    "solution": "Retail price = cost × 1.10 × 1.12 × 1.15 = 1.4168 × cost\nCost = 1771 ÷ 1.4168 = ₹1,250",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 800,
    "question": "Robin purchases a fan for ₹2,000 and later sells it at a loss of 15%. At what price did he sell the fan?",
    "options": [
      "₹1,900",
      "₹1,800",
      "₹1,700",
      "₹2,100"
    ],
    "correct": 2,
    "answer": "₹1,700",
    "solution": "SP = 2000 × 0.85\n= ₹1,700",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 801,
    "question": "By investing ₹12,000 in a scheme, R gets ₹15,500 back in return. What is his percentage of profit?",
    "options": [
      "27.19%",
      "29.17%",
      "17.92%",
      "19.17%"
    ],
    "correct": 1,
    "answer": "29.17%",
    "solution": "Profit = 15500 − 12000 = 3500\nProfit% = 3500/12000 × 100 = 29.17%",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 802,
    "question": "By selling a cycle for ₹5,800, a man gains 45%. What will be the cost price of the cycle?",
    "options": [
      "₹3,000",
      "₹4,500",
      "₹4,000",
      "₹3,500"
    ],
    "correct": 2,
    "answer": "₹4,000",
    "solution": "SP = 145% of CP\nCP = 5800 × 100/145 = ₹4,000",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 803,
    "question": "A company buys raw materials for ₹10,000 and manufactures a product that costs an additional ₹5,000 in labour and overhead. The product is sold to a distributor for ₹25,000, who marks it up by 20% and sells it to a retailer. The retailer then marks it up by another 25% and sells it to the end customer. What is the overall percentage profit made by the company, distributor, and retailer combined?",
    "options": [
      "100%",
      "150%",
      "125%",
      "135%"
    ],
    "correct": 1,
    "answer": "150%",
    "solution": "Total cost = 10000 + 5000 = 15000\nDistributor sells at 25000 × 1.2 = 30000\nRetailer sells at 30000 × 1.25 = 37500\nCombined profit = 37500 − 15000 = 22500 = 150% of 15000",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 804,
    "question": "A shopkeeper buys pencils from a wholesaler at Rs.20 for 40 pencils. He sells those pencils at Rs.20 for 20 pencils. What was his profit or loss percent?",
    "options": [
      "50% Profit",
      "80% Loss",
      "100% Profit",
      "20% loss"
    ],
    "correct": 2,
    "answer": "100% Profit",
    "solution": "CP per pencil = 20/40 = Rs.0.50\nSP per pencil = 20/20 = Rs.1\nProfit = 0.50/0.50 × 100 = 100%",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 805,
    "question": "15 books were sold for Rs. 2200 thereby gaining a cost price of 5 books. Find the cost price of a book.",
    "options": [
      "Rs. 110",
      "Rs. 200",
      "Rs. 210",
      "Rs. 230"
    ],
    "correct": 0,
    "answer": "Rs. 110",
    "solution": "SP of 15 books = CP of 15 + CP of 5 = CP of 20 books\nCP of 20 books = 2200\nCP of one book = Rs. 110",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 806,
    "question": "A person sold 28 articles for Rs. 2800 and incurred a loss of 20%. How many articles should he sell for Rs. 4400 to make a profit of 10%?",
    "options": [
      "16",
      "40",
      "32",
      "24"
    ],
    "correct": 2,
    "answer": "32",
    "solution": "SP per article = 100, which is 80% of CP, so CP = 125\nFor 10% profit, SP = 137.50\nNumber = 4400 ÷ 137.50 = 32",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 807,
    "question": "Vijay sells bananas at the rate of Rs. 13 per dozen and earns a profit of 30 percent. The cost price of the bananas increases by 10 percent. If the selling price remains the same, then what is his new profit percent?",
    "options": [
      "16.66 percent",
      "18.18 percent",
      "14.28 percent",
      "12.5 percent"
    ],
    "correct": 1,
    "answer": "18.18 percent",
    "solution": "SP = 13, so CP = 13/1.3 = 10 per dozen\nNew CP = 11\nProfit = 2/11 × 100 = 18.18%",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 808,
    "question": "A dealer marks his goods at 44% above the cost price. Then he allows 50% discount on it. What would be his loss percentage?",
    "options": [
      "25%",
      "28%",
      "26%",
      "32%"
    ],
    "correct": 1,
    "answer": "28%",
    "solution": "Let CP = 100, so MP = 144\nSP = 50% of 144 = 72\nLoss = 28%",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 809,
    "question": "If two successive discounts of 10 percent and 20 percent are offered, then what is the net discount?",
    "options": [
      "22 percent",
      "28 percent",
      "25 percent",
      "20 percent"
    ],
    "correct": 1,
    "answer": "28 percent",
    "solution": "Net discount = 10 + 20 − (10 × 20)/100\n= 30 − 2 = 28%",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 810,
    "question": "Selling price of an article is Rs. 616. If loss percentage is 30 percent, then what is the cost price of article?",
    "options": [
      "Rs. 850",
      "Rs. 800",
      "Rs. 880",
      "Rs. 900"
    ],
    "correct": 2,
    "answer": "Rs. 880",
    "solution": "SP = 70% of CP\nCP = 616 ÷ 0.7 = Rs. 880",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 811,
    "question": "Harshita went to a clothing store. A dress with a tag price Rs.2999 is sold at a discount of 20%. How much will Harshita pay for the dress, if she will buy it?",
    "options": [
      "Rs.2899.40",
      "Rs.2699.50",
      "Rs.2199.80",
      "Rs.2399.20"
    ],
    "correct": 3,
    "answer": "Rs.2399.20",
    "solution": "Price paid = 80% of 2999\n= 0.8 × 2999 = Rs.2399.20",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 812,
    "question": "A shopkeeper sells a box and earn a profit of 5%. For the next box he decides to charge double the selling price. What is the profit percent on second box?",
    "options": [
      "100%",
      "110%",
      "200%",
      "80%"
    ],
    "correct": 1,
    "answer": "110%",
    "solution": "Let CP = 100, so SP = 105\nNew SP = 210\nProfit = 110%",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 813,
    "question": "Ram purchased a TV for ₹65,500 and sold it for ₹89,080. What is the percentage profit he made on the TV?",
    "options": [
      "34%",
      "36%",
      "42%",
      "40%"
    ],
    "correct": 1,
    "answer": "36%",
    "solution": "Profit = 89080 − 65500 = 23580\nProfit % = 23580/65500 × 100 = 36%",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 814,
    "question": "Anil sells a car to Bina at a profit of 20%. Bina sells it to Karan at a profit of 25%. If Karan pays ₹2,25,000 for it, then, find the CP of the car for Anil.",
    "options": [
      "₹1,75,000",
      "₹2,00,000",
      "₹1,50,000",
      "₹1,25,000"
    ],
    "correct": 2,
    "answer": "₹1,50,000",
    "solution": "Karan's price = CP × 1.2 × 1.25 = 1.5 × CP\nCP = 225000 ÷ 1.5 = ₹1,50,000",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 815,
    "question": "By selling at a loss of 12% instead of a loss of 18% an article sells for ₹120 more. Find its CP.",
    "options": [
      "₹2,100",
      "₹2,000",
      "₹1,500",
      "₹1,800"
    ],
    "correct": 1,
    "answer": "₹2,000",
    "solution": "Difference in SP = 18% − 12% = 6% of CP\n6% of CP = 120\nCP = ₹2,000",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 816,
    "question": "Raman buys an article for ₹1,00,000 and sells it to Mohit for ₹1,20,000. Mohit again sells the same article to Rashmi for ₹1,00,000. What is the percentage loss faced by Mohit?",
    "options": [
      "16 2/3%",
      "18 1/3%",
      "20%",
      "15%"
    ],
    "correct": 0,
    "answer": "16 2/3%",
    "solution": "Mohit's CP = 120000, SP = 100000\nLoss = 20000\nLoss % = 20000/120000 × 100 = 16 2/3%",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 817,
    "question": "A seller marked the price of a sofa 25% more than its cost price. If he allows 12% discount on the marked price to the customer, then what is his gain percentage? If the cost price of the sofa is ₹15,000, then what is his gain money?",
    "options": [
      "9%; ₹1,480",
      "8%; ₹1,350",
      "10%; ₹1,500",
      "9.5%; ₹1,600"
    ],
    "correct": 2,
    "answer": "10%; ₹1,500",
    "solution": "Let CP = 100, so MP = 125.\nSP = 125 × 0.88 = 110, so gain = 10%.\nGain on ₹15,000 = 10% of 15,000 = ₹1,500.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 818,
    "question": "Aditya sold two bags for ₹630 each. On one bag he gains 33% and on the other he losses 33%. Find his gain or loss per cent on the whole transaction.",
    "options": [
      "12.37% gain",
      "10.89% gain",
      "10.89% loss",
      "12.37% loss"
    ],
    "correct": 2,
    "answer": "10.89% loss",
    "solution": "Same SP with equal gain and loss % always gives a loss.\nLoss % = x²/100 = 33²/100 = 1089/100\n= 10.89% loss.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 819,
    "question": "Find a single discount equivalent to a discount series of 10%, 15% and 20%.",
    "options": [
      "39.20%",
      "42.20%",
      "38.80%",
      "40.80%"
    ],
    "correct": 2,
    "answer": "38.80%",
    "solution": "Price left = 0.90 × 0.85 × 0.80 = 0.612.\nSingle discount = 1 − 0.612 = 0.388 = 38.80%.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 820,
    "question": "A shopkeeper sells a book at a loss of 60 percent. Had he sold the book for Rs. 150 more, then he would have suffered a loss of 30 percent. To earn a profit of 20 percent, what should be the selling price of the book?",
    "options": [
      "Rs. 650",
      "Rs. 600",
      "Rs. 700",
      "Rs. 550"
    ],
    "correct": 1,
    "answer": "Rs. 600",
    "solution": "Difference in loss = 60% − 30% = 30% of CP = Rs. 150.\nCP = Rs. 500.\nSP for 20% profit = 500 × 1.2 = Rs. 600.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 821,
    "question": "Cost price of a watch is Rs. 750. If the loss percentage is 40 percent, then what is the value of loss?",
    "options": [
      "Rs. 300",
      "Rs. 280",
      "Rs. 420",
      "Rs. 220"
    ],
    "correct": 0,
    "answer": "Rs. 300",
    "solution": "Loss = 40% of 750 = Rs. 300.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 822,
    "question": "The marked price of a pen is Rs. 5000. The shopkeeper gives two successive discounts of 15 percent and b percent to the customer. If the customer pays Rs. 4080 for the pen, then what is the value of b?",
    "options": [
      "3 percent",
      "5 percent",
      "7.5 percent",
      "4 percent"
    ],
    "correct": 3,
    "answer": "4 percent",
    "solution": "After 15% discount: 5000 × 0.85 = 4250.\n4080 ÷ 4250 = 0.96, so b = 4%.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 823,
    "question": "Selling price of a glass is Rs. 1287 and loss percentage is 22 percent. If selling price is Rs. 1848, then what will be the profit percentage?",
    "options": [
      "12 percent",
      "15 percent",
      "10 percent",
      "8 percent"
    ],
    "correct": 0,
    "answer": "12 percent",
    "solution": "CP = 1287 ÷ 0.78 = Rs. 1650.\nProfit = 1848 − 1650 = 198.\nProfit % = 198/1650 × 100 = 12%.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 824,
    "question": "If 2 times of selling price is equal to 3 times of cost price, then what is the profit percentage?",
    "options": [
      "4 percent",
      "40 percent",
      "25 percent",
      "50 percent"
    ],
    "correct": 3,
    "answer": "50 percent",
    "solution": "2 SP = 3 CP, so SP/CP = 3/2.\nProfit % = (3 − 2)/2 × 100 = 50%.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 825,
    "question": "A single discount of 48 percent is given on Rs. 1080. If two successive discounts of 25 percent and 20 percent are given, then what will be the difference between both the selling prices?",
    "options": [
      "Rs. 72.5",
      "Rs. 65.8",
      "Rs. 80.8",
      "Rs. 86.4"
    ],
    "correct": 3,
    "answer": "Rs. 86.4",
    "solution": "Single discount: 1080 × 0.52 = 561.6.\nSuccessive: 1080 × 0.75 × 0.80 = 648.\nDifference = 648 − 561.6 = Rs. 86.4.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 826,
    "question": "The marked price of one pen is Rs. 20. What will be the total selling price of 5 such pens after the discount of 5%?",
    "options": [
      "Rs. 100",
      "Rs. 90",
      "Rs. 95",
      "Rs. 105"
    ],
    "correct": 2,
    "answer": "Rs. 95",
    "solution": "Marked price of 5 pens = 5 × 20 = Rs. 100.\nAfter 5% discount = 100 × 0.95 = Rs. 95.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 827,
    "question": "If 80 percent of total articles are sold at a loss of 25 percent and remaining articles are sold at a profit of 20 percent, then what will be the overall loss percentage?",
    "options": [
      "20 percent",
      "18 percent",
      "16 percent",
      "22 percent"
    ],
    "correct": 2,
    "answer": "16 percent",
    "solution": "Let total CP = 100.\nLoss on 80 = 25% of 80 = 20; profit on 20 = 20% of 20 = 4.\nNet loss = 16, so 16% loss.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 828,
    "question": "A merchant sold an article at 20% loss. If he had sold it for Rs. 390 more, 6% would have been gained on the cost price. What is the cost price of the article?",
    "options": [
      "Rs.1200",
      "Rs.2600",
      "Rs.1500",
      "Rs.1800"
    ],
    "correct": 2,
    "answer": "Rs.1500",
    "solution": "Change from 20% loss to 6% gain = 26% of CP.\n26% of CP = 390, so CP = Rs. 1500.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 829,
    "question": "By selling a calculator for ₹1,080, there is a loss of 10%, if the article is sold for ₹1,350, the net result in the transaction is:",
    "options": [
      "12 1/2% loss",
      "12% gain",
      "12 1/2% gain",
      "12% loss"
    ],
    "correct": 2,
    "answer": "12 1/2% gain",
    "solution": "CP = 1080 ÷ 0.9 = ₹1,200.\nGain at ₹1,350 = 150.\nGain % = 150/1200 × 100 = 12 1/2%.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 830,
    "question": "Some oranges were purchased at ₹150 per hundred and sold at ₹24 per dozen. It gave a gain of ₹1,000. How many oranges were purchased?",
    "options": [
      "3000",
      "2500",
      "1500",
      "2000"
    ],
    "correct": 3,
    "answer": "2000",
    "solution": "CP per orange = ₹1.50; SP per orange = 24 ÷ 12 = ₹2.\nGain per orange = ₹0.50.\nNumber = 1000 ÷ 0.5 = 2000.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 831,
    "question": "A medical store owner purchased medicines worth ₹18,000 from a company. He sold 2/5 part of the medicine at a 35% loss. On which gain, he should sell the rest of the medicines so that he has neither gain nor loss?",
    "options": [
      "23 2/3%",
      "20 2/3%",
      "20 1/3%",
      "23 1/3%"
    ],
    "correct": 3,
    "answer": "23 1/3%",
    "solution": "2/5 of 18000 = 7200; loss = 35% of 7200 = 2520.\nRest = 10800 must give a gain of 2520.\nGain % = 2520/10800 × 100 = 23 1/3%.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 832,
    "question": "Ramesh purchased a bag for ₹1,275 and sold it at a gain of 15% but calculated on the selling price. Find the selling price of the bag.",
    "options": [
      "₹1,325",
      "₹1,400",
      "₹1,475",
      "₹1,500"
    ],
    "correct": 3,
    "answer": "₹1,500",
    "solution": "Gain is 15% of SP, so CP = 85% of SP.\nSP = 1275 ÷ 0.85 = ₹1,500.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 833,
    "question": "A microwave and a dish washing machine were sold for ₹27,000 each. If the microwave was sold at a gain of 25% and the dish washing machine at a loss of 25%, what is the overall profit% or loss% on the entire transaction?",
    "options": [
      "5.50% loss",
      "7.75% profit",
      "6.25% loss",
      "8.25% profit"
    ],
    "correct": 2,
    "answer": "6.25% loss",
    "solution": "Same SP with equal gain% and loss% always gives a net loss.\nLoss% = (25)²/100 = 6.25%",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 834,
    "question": "A shopkeeper bought an oven for ₹25,000 and sold it for ₹29,500. He spent ₹1,500 as overheads. What is his loss or gain percentage (rounded off to the nearest integer)?",
    "options": [
      "Loss by 11%",
      "Gain by 13%",
      "Loss by 13%",
      "Gain by 11%"
    ],
    "correct": 3,
    "answer": "Gain by 11%",
    "solution": "Total cost = 25000 + 1500 = 26500\nGain = 29500 − 26500 = 3000\nGain% = 3000/26500 × 100 ≈ 11.3% ≈ 11%",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 835,
    "question": "On selling a watch at 5/6 of the marked price there is a loss of 10 percent. What will be the ratio of the marked price and cost price of the watch?",
    "options": [
      "28 : 27",
      "27 : 25",
      "29 : 25",
      "25 : 22"
    ],
    "correct": 1,
    "answer": "27 : 25",
    "solution": "SP = (5/6)MP = 0.9 CP\nMP/CP = 0.9 × 6/5 = 27/25\nMP : CP = 27 : 25",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 836,
    "question": "If the cost price is 40% of the selling price, then what is the profit percent?",
    "options": [
      "50%",
      "200%",
      "100%",
      "150%"
    ],
    "correct": 3,
    "answer": "150%",
    "solution": "Let SP = 100, then CP = 40.\nProfit = 60 → 60/40 × 100 = 150%",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 837,
    "question": "An article is bought for Rs. 600 and sold for Rs. 900. Find the gain percent.",
    "options": [
      "40%",
      "50%",
      "55%",
      "45%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "Gain = 900 − 600 = 300\nGain% = 300/600 × 100 = 50%",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 838,
    "question": "By selling 50 items, a shopkeeper gains the selling price of 10 items. What is his gain percent?",
    "options": [
      "10%",
      "15%",
      "25%",
      "40%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "SP of 50 − CP of 50 = SP of 10 → CP of 50 = SP of 40\nGain = SP of 10 on cost of SP of 40\nGain% = 10/40 × 100 = 25%",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 839,
    "question": "An article is bought for Rs. 1600 and sold for Rs. 3200. Find the gain percent.",
    "options": [
      "100%",
      "90%",
      "50%",
      "75%"
    ],
    "correct": 0,
    "answer": "100%",
    "solution": "Gain = 3200 − 1600 = 1600\nGain% = 1600/1600 × 100 = 100%",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 840,
    "question": "Shopkeeper gave 30% discount on the article having marked price Rs.3500. What will be the selling price of the article?",
    "options": [
      "Rs.1500",
      "Rs.2450",
      "Rs.3000",
      "Rs.2400"
    ],
    "correct": 1,
    "answer": "Rs.2450",
    "solution": "SP = 70% of 3500\n= Rs.2450",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 841,
    "question": "If selling price and cost price of a shirt is Rs. 945 and Rs. 750 respectively, then what is the profit percentage?",
    "options": [
      "25 percent",
      "22 percent",
      "26 percent",
      "28 percent"
    ],
    "correct": 2,
    "answer": "26 percent",
    "solution": "Profit = 945 − 750 = 195\nProfit% = 195/750 × 100 = 26%",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 842,
    "question": "If 80 percent of total articles are sold at a profit of 25 percent and remaining articles are sold at a loss of 20 percent, then what will be the overall profit percentage?",
    "options": [
      "15 percent",
      "12.5 percent",
      "16 percent",
      "20 percent"
    ],
    "correct": 2,
    "answer": "16 percent",
    "solution": "Overall = 0.8 × 25 − 0.2 × 20\n= 20 − 4 = 16% profit",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 843,
    "question": "Marked price of an article is Rs. 1200. A discount of 40 percent is given. If there is a loss of 20 percent, then what is the cost price of the article?",
    "options": [
      "Rs. 780",
      "Rs. 850",
      "Rs. 1020",
      "Rs. 900"
    ],
    "correct": 3,
    "answer": "Rs. 900",
    "solution": "SP = 60% of 1200 = 720\nSP = 80% of CP → CP = 720 ÷ 0.8 = Rs. 900",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 844,
    "question": "Atul sells goods to a customer at a profit of P%. If the cost price of the goods for the customer is ₹1,50,000 and Atul makes a profit of ₹30,000, then what is the value of P?",
    "options": [
      "22",
      "25",
      "20",
      "28"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "The customer's cost is Atul's selling price = 150000.\nAtul's CP = 150000 − 30000 = 120000\nP = 30000/120000 × 100 = 25",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 845,
    "question": "A jewel was sold passing through 3 hands and on the whole, its price is raised by 80%. The first seller earns 20% profit and the second seller earns 25% profit, respectively. Find the percentage of profit earned by the third seller.",
    "options": [
      "20%",
      "10%",
      "15%",
      "5%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "1.2 × 1.25 × x = 1.8\n1.5x = 1.8 → x = 1.2\nThird seller's profit = 20%",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 846,
    "question": "By selling an article for ₹5,280, Geeta lost 12%. For what amount should she sell it to make a profit of 12%?",
    "options": [
      "₹6,820",
      "₹7,150",
      "₹5,780",
      "₹6,720"
    ],
    "correct": 3,
    "answer": "₹6,720",
    "solution": "CP = 5280 ÷ 0.88 = 6000\nSP for 12% profit = 6000 × 1.12 = ₹6,720",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 847,
    "question": "Praveen sells a study table to Zoya at a loss of 10%, and Zoya sells the study table to Aadarsh at a profit of 25%. If Aadarsh purchased the study table for ₹2,250, then what was the cost (in ₹) of the study table for Praveen?",
    "options": [
      "2,000",
      "2,100",
      "1,800",
      "1,900"
    ],
    "correct": 0,
    "answer": "2,000",
    "solution": "Zoya's cost = 2250 ÷ 1.25 = 1800\nPraveen's cost = 1800 ÷ 0.9 = ₹2,000",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 848,
    "question": "A factory owner earns 12% on the product manufactured by him. The shopkeeper earns 10% profit on the same item. If shopkeeper sells the product for ₹98.56, then the cost price of the product for the factory owner is ₹____.",
    "options": [
      "88",
      "90",
      "84",
      "80"
    ],
    "correct": 3,
    "answer": "80",
    "solution": "CP × 1.12 × 1.10 = 98.56.\nCP × 1.232 = 98.56.\nCP = ₹80",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 849,
    "question": "If a loss is 1/8th of the selling price, then the loss percentage is:",
    "options": [
      "11 1/9 %",
      "7 4/9 %",
      "10 1/9 %",
      "8 5/9 %"
    ],
    "correct": 0,
    "answer": "11 1/9 %",
    "solution": "Let SP = 8, so loss = 1 and CP = 9.\nLoss % = 1/9 × 100 = 11 1/9 %",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 850,
    "question": "25 percent of marked price is equal to 40 percent of cost price. If no discount is given, then what will be the profit percentage?",
    "options": [
      "66.66 percent",
      "40 percent",
      "60 percent",
      "50 percent"
    ],
    "correct": 2,
    "answer": "60 percent",
    "solution": "0.25 MP = 0.40 CP → MP/CP = 40/25 = 1.6.\nWith no discount SP = MP.\nProfit = 60%",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 851,
    "question": "Selling price of an article is Rs. 817. If loss percentage is 14 percent, then what is the cost price of the article?",
    "options": [
      "Rs. 850",
      "Rs. 950",
      "Rs. 880",
      "Rs. 900"
    ],
    "correct": 1,
    "answer": "Rs. 950",
    "solution": "SP = 86% of CP.\nCP = 817 ÷ 0.86 = Rs. 950",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 852,
    "question": "Profit after selling a commodity for Rs. 400 is same as loss after selling it for Rs.300. The cost of the commodity is:",
    "options": [
      "Rs.450",
      "Rs.400",
      "Rs.350",
      "Rs.250"
    ],
    "correct": 2,
    "answer": "Rs.350",
    "solution": "400 − CP = CP − 300.\n2 CP = 700 → CP = Rs.350",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 853,
    "question": "The ratio of selling price to the cost price is 8 : 11. What is the loss percentage?",
    "options": [
      "33.33 percent",
      "27.27 percent",
      "26.66 percent",
      "28.56 percent"
    ],
    "correct": 1,
    "answer": "27.27 percent",
    "solution": "Let SP = 8, CP = 11; loss = 3.\nLoss % = 3/11 × 100 = 27.27%",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 854,
    "question": "Two successive discounts of 10 percent and 15 percent are given by Rajat on a shirt. If the marked price of the shirt is Rs. 800, then what is the value of discount?",
    "options": [
      "Rs. 216",
      "Rs. 176",
      "Rs. 195",
      "Rs. 188"
    ],
    "correct": 3,
    "answer": "Rs. 188",
    "solution": "SP = 800 × 0.90 × 0.85 = 612.\nDiscount = 800 − 612 = Rs. 188",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 855,
    "question": "Vyom purchased 40 dozen pens at the rate Rs. 56 per dozen. He sold 15 dozen at 20 percent profit and the remaining 25 dozen at 10 percent profit. What is his profit percentage?",
    "options": [
      "12.5 percent",
      "16.66 percent",
      "11.25 percent",
      "13.75 percent"
    ],
    "correct": 3,
    "answer": "13.75 percent",
    "solution": "Profit % is the weighted average of 20% and 10%.\n= (15 × 20 + 25 × 10) ÷ 40\n= 550 ÷ 40 = 13.75%",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 856,
    "question": "Marked price of a car is Rs. 600000. Rahul buys that car at two successive discounts of 30 percent and 20 percent. If after using the car, he sells the car for Rs. 478000, then what is the profit percentage?",
    "options": [
      "39.87 percent",
      "36.85 percent",
      "33.33 percent",
      "42.26 percent"
    ],
    "correct": 3,
    "answer": "42.26 percent",
    "solution": "CP = 600000 × 0.7 × 0.8 = 336000.\nProfit = 478000 − 336000 = 142000.\nProfit % = 142000/336000 × 100 ≈ 42.26%",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 857,
    "question": "40 percent of selling price of a fan is equal to 4/5 of the cost price of the fan. What is the profit percent?",
    "options": [
      "150 percent",
      "125 percent",
      "100 percent",
      "120 percent"
    ],
    "correct": 2,
    "answer": "100 percent",
    "solution": "0.4 SP = 0.8 CP → SP = 2 CP.\nProfit = CP, so profit % = 100%",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 858,
    "question": "A shopkeeper sells an article at 20 percent profit. If he had bought it at 10 percent less price and sold it for Rs. 48 less, then he would have earned a profit of 20 percent. What is the cost price of the article?",
    "options": [
      "Rs. 460",
      "Rs. 520",
      "Rs. 340",
      "Rs. 400"
    ],
    "correct": 3,
    "answer": "Rs. 400",
    "solution": "Let CP = x; SP = 1.2x.\nNew CP = 0.9x; new SP = 1.2 × 0.9x = 1.08x.\n1.2x − 1.08x = 48 → 0.12x = 48.\nx = Rs. 400",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 859,
    "question": "A dining-set listed at Rs. 5000 is sold to a man at successive discounts of 20% and 10% by the shopkeeper. What is the selling price of the dining set?",
    "options": [
      "Rs. 3600",
      "Rs. 4800",
      "Rs. 1000",
      "Rs. 4000"
    ],
    "correct": 0,
    "answer": "Rs. 3600",
    "solution": "SP = 5000 × 0.8 × 0.9\n= Rs. 3600",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 860,
    "question": "40 percent of the cost price of an article is equal to the 25 percent of its selling price. What is the profit percentage?",
    "options": [
      "150 percent",
      "120 percent",
      "50 percent",
      "60 percent"
    ],
    "correct": 3,
    "answer": "60 percent",
    "solution": "0.4 CP = 0.25 SP → SP/CP = 40/25 = 1.6.\nProfit = 60%",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 861,
    "question": "The difference between cost price and selling price is Rs. 143. If profit percentage is 26 percent, then what is the selling price?",
    "options": [
      "Rs. 603",
      "Rs. 676",
      "Rs. 693",
      "Rs. 713"
    ],
    "correct": 2,
    "answer": "Rs. 693",
    "solution": "26% of CP = 143 → CP = 550.\nSP = 550 + 143 = Rs. 693",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 862,
    "question": "Marked price of a toy is 100 rupees and the selling price is 80 rupees. Calculate the discount percentage.",
    "options": [
      "20%",
      "40%",
      "10%",
      "30%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Discount = 100 − 80 = 20.\nDiscount % = 20/100 × 100 = 20%",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 863,
    "question": "Find the profit if a shopkeeper sells the item for Rs 4673 whose cost price was Rs 3456.",
    "options": [
      "Rs 1345",
      "Rs 1456",
      "Rs 1237",
      "Rs 1217"
    ],
    "correct": 3,
    "answer": "Rs 1217",
    "solution": "Profit = SP − CP\n= 4673 − 3456 = Rs 1217",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 864,
    "question": "Pankaj sells an article and earns a profit of 55 percent. What will be the ratio of cost price and selling price?",
    "options": [
      "20 : 37",
      "17 : 25",
      "18 : 25",
      "20 : 31"
    ],
    "correct": 3,
    "answer": "20 : 31",
    "solution": "CP = 100, SP = 155.\nCP : SP = 100 : 155 = 20 : 31",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 865,
    "question": "A dealer purchased a washing machine for Rs. 6400. After allowing a discount of 20% on its marked price, he still gains 30%. Find the marked price of the washing machine.",
    "options": [
      "Rs. 12,000",
      "Rs. 10,400",
      "Rs. 11,000",
      "Rs. 13,000"
    ],
    "correct": 1,
    "answer": "Rs. 10,400",
    "solution": "SP = 6400 × 1.3 = 8320\nSP = 80% of MP\nMP = 8320 ÷ 0.8 = Rs. 10,400",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 866,
    "question": "Successive discounts of 15% and 30% are equivalent to how much percent of a single discount?",
    "options": [
      "52.8%",
      "20.5%",
      "33.33%",
      "40.5%"
    ],
    "correct": 3,
    "answer": "40.5%",
    "solution": "Single discount = a + b − ab/100\n= 15 + 30 − (15 × 30)/100 = 45 − 4.5 = 40.5%",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 867,
    "question": "If the cost price of an article is 80 percent of its selling price, then what is the profit percentage?",
    "options": [
      "50 percent",
      "33.33 percent",
      "25 percent",
      "30 percent"
    ],
    "correct": 2,
    "answer": "25 percent",
    "solution": "Let SP = 100, then CP = 80\nProfit = 20\nProfit % = 20/80 × 100 = 25%",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 868,
    "question": "An article is sold at 5 percent loss. If its cost price is decreased by Rs. 20 and selling price is increased by Rs. 13, then profit of 10 percent is earned on it. What is the original selling price of the article?",
    "options": [
      "Rs. 266.66",
      "Rs. 221.66",
      "Rs. 283.33",
      "Rs. 250"
    ],
    "correct": 1,
    "answer": "Rs. 221.66",
    "solution": "Let CP = x, SP = 0.95x\n0.95x + 13 = 1.1(x − 20) = 1.1x − 22\n0.15x = 35 → x = 233.33\nSP = 0.95 × 233.33 ≈ Rs. 221.66",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 869,
    "question": "A person bought some pens at the rate of 25 for a rupee and sold them at the rate of 20 for a rupee. What is the profit percentage?",
    "options": [
      "30 percent",
      "10 percent",
      "25 percent",
      "15 percent"
    ],
    "correct": 2,
    "answer": "25 percent",
    "solution": "Take 100 pens: CP = 100/25 = Rs. 4, SP = 100/20 = Rs. 5\nProfit = 1 on 4\nProfit % = 25%",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 870,
    "question": "The marked price of a calculator is Rs.1600. It is sold at a discount of 28 percent. If the cost price of the calculator is Rs.700, then what is the value of profit?",
    "options": [
      "Rs.438",
      "Rs.452",
      "Rs.498",
      "Rs.405"
    ],
    "correct": 1,
    "answer": "Rs.452",
    "solution": "SP = 1600 × 0.72 = 1152\nProfit = 1152 − 700 = Rs. 452",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 871,
    "question": "The ratio of selling price to the cost price is 9 : 8. What is the profit percentage?",
    "options": [
      "15 percent",
      "12.5 percent",
      "20 percent",
      "10.5 percent"
    ],
    "correct": 1,
    "answer": "12.5 percent",
    "solution": "Let SP = 9, CP = 8\nProfit = 1\nProfit % = 1/8 × 100 = 12.5%",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 872,
    "question": "The profit earned by selling a jacket for Rs. 3860 is equal to the loss incurred by selling the same jacket for Rs. 1900. What should be the selling price of the jacket to earn 10 percent profit?",
    "options": [
      "Rs. 3450",
      "Rs. 3168",
      "Rs. 3360",
      "Rs. 3250"
    ],
    "correct": 1,
    "answer": "Rs. 3168",
    "solution": "3860 − CP = CP − 1900\nCP = (3860 + 1900)/2 = 2880\nSP for 10% profit = 2880 × 1.1 = Rs. 3168",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 873,
    "question": "The marked price of an article is 160 percent of the cost price. If 30 percent discount is given, then what will be the profit percentage?",
    "options": [
      "10 percent",
      "15 percent",
      "12 percent",
      "14 percent"
    ],
    "correct": 2,
    "answer": "12 percent",
    "solution": "Let CP = 100, MP = 160\nSP = 160 × 0.7 = 112\nProfit = 12%",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 874,
    "question": "35 percent of marked price is equal to 40 percent of cost price. If no discount is given, then what will be the profit percentage?",
    "options": [
      "12.5 percent",
      "25 percent",
      "14.28 percent",
      "16.66 percent"
    ],
    "correct": 2,
    "answer": "14.28 percent",
    "solution": "0.35 MP = 0.40 CP → MP : CP = 8 : 7\nWith no discount SP = MP\nProfit % = 1/7 × 100 = 14.28%",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 875,
    "question": "The difference between cost price and selling price is Rs.341. If profit percentage is 22 percent, then what is the selling price?",
    "options": [
      "Rs.1972",
      "Rs.1752",
      "Rs.1891",
      "Rs.1858"
    ],
    "correct": 2,
    "answer": "Rs.1891",
    "solution": "Profit = 22% of CP = 341\nCP = 341 ÷ 0.22 = 1550\nSP = 1550 + 341 = Rs. 1891",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 876,
    "question": "A man bought 30 mangoes for a rupee. How many mangoes had he sold for a rupee so that there is a loss of 40 percent?",
    "options": [
      "50",
      "40",
      "45",
      "60"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "CP of one mango = 1/30 rupee\nSP for 40% loss = 0.6 × 1/30 = 1/50 rupee\nSo 50 mangoes for a rupee",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 877,
    "question": "By selling an article at Rs.425, a shopkeeper had a loss of 15%. At what price should he sell the article so as to make a profit of 20%?",
    "options": [
      "Rs.800",
      "Rs.1000",
      "Rs.400",
      "Rs.600"
    ],
    "correct": 3,
    "answer": "Rs.600",
    "solution": "CP = 425 ÷ 0.85 = 500\nSP for 20% profit = 500 × 1.2 = Rs. 600",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 878,
    "question": "A trader allowed a discount of 25 percent on a trolley bag having list price of Rs. 1488 and earns a profit of 20 percent. What is the cost price of the trolley bag?",
    "options": [
      "Rs. 908",
      "Rs. 880",
      "Rs. 930",
      "Rs. 960"
    ],
    "correct": 2,
    "answer": "Rs. 930",
    "solution": "SP = 1488 × 0.75 = 1116\nCP = 1116 ÷ 1.2 = Rs. 930",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 879,
    "question": "The cost price of 50 articles is same as the selling price of x articles. If there is a profit of 25 percent, then what is the value of x? (Selling price of all articles is same. Cost price of all articles is same)",
    "options": [
      "20",
      "40",
      "30",
      "25"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "50 × CP = x × SP → SP/CP = 50/x\nSP/CP = 1.25\nx = 50 ÷ 1.25 = 40",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 880,
    "question": "Successive discounts of 33% and 30% are equivalent to what single discount?",
    "options": [
      "60.4%",
      "50.5%",
      "45.9%",
      "53.1%"
    ],
    "correct": 3,
    "answer": "53.1%",
    "solution": "Single discount = a + b − ab/100\n= 33 + 30 − (33 × 30)/100 = 63 − 9.9 = 53.1%",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 881,
    "question": "By Selling 35 articles, a shopkeeper gains the selling price of 15 articles. Find his gain percentage.",
    "options": [
      "88%",
      "40%",
      "75%",
      "60%"
    ],
    "correct": 2,
    "answer": "75%",
    "solution": "35 SP − 35 CP = 15 SP → 20 SP = 35 CP\nSP/CP = 7/4\nGain % = 3/4 × 100 = 75%",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 882,
    "question": "Rima buys a chair for Rs. 1000 and sells it at a loss of 8%. What is the selling price of the chair?",
    "options": [
      "Rs. 920",
      "Rs. 900",
      "Rs. 980",
      "Rs. 1000"
    ],
    "correct": 0,
    "answer": "Rs. 920",
    "solution": "Loss = 8% of 1000 = Rs. 80\nSP = 1000 − 80 = Rs. 920",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 883,
    "question": "A trader marks his goods at 55% above the cost price and allows a discount of 20%. What is his gain percentage?",
    "options": [
      "24%",
      "18%",
      "22%",
      "16%"
    ],
    "correct": 0,
    "answer": "24%",
    "solution": "Let CP = 100, MP = 155\nSP = 155 × 0.8 = 124\nGain = 24%",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 884,
    "question": "By selling 55 meters of cloth, one gains the selling price of 11 meters. Find the gain percent.",
    "options": [
      "33%",
      "15%",
      "25%",
      "23%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "SP of 55 m − CP of 55 m = SP of 11 m\nSo CP of 55 m = SP of 44 m\nGain = 11/44 × 100 = 25%",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 885,
    "question": "A shopkeeper allows 20 percent discount on the marked price of an article and he suffers a loss of 12 percent. If the article is sold at marked price, then what will be the profit percentage?",
    "options": [
      "10 percent",
      "12.5 percent",
      "9.69 percent",
      "8.33 percent"
    ],
    "correct": 0,
    "answer": "10 percent",
    "solution": "Let CP = 100, then SP = 88\n0.8 × MP = 88, so MP = 110\nProfit at MP = 10%",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 886,
    "question": "A shopkeeper sells 105 m of cloth for Rs. 12600 at the profit of Rs. 20 per meter of cloth. What is the cost price of 20 m cloth?",
    "options": [
      "Rs. 4000",
      "Rs. 2000",
      "Rs. 1000",
      "Rs. 3000"
    ],
    "correct": 1,
    "answer": "Rs. 2000",
    "solution": "SP per metre = 12600 ÷ 105 = Rs. 120\nCP per metre = 120 − 20 = Rs. 100\nCP of 20 m = Rs. 2000",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 887,
    "question": "A person loses 20 percent on selling 80 pens for Rs. 40. What should be the selling price of 80 pens to earn a profit of 10 percent?",
    "options": [
      "Rs. 80",
      "Rs. 60",
      "Rs. 55",
      "Rs. 65"
    ],
    "correct": 2,
    "answer": "Rs. 55",
    "solution": "CP of 80 pens = 40 ÷ 0.8 = Rs. 50\nSP for 10% profit = 50 × 1.1 = Rs. 55",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 888,
    "question": "After allowing 15% discount, a dealer wishes to sell a motor for Rs. 3570. What should be the marked price of the motor?",
    "options": [
      "Rs. 3900",
      "Rs. 4000",
      "Rs. 4200",
      "Rs. 4800"
    ],
    "correct": 2,
    "answer": "Rs. 4200",
    "solution": "SP = 85% of MP\nMP = 3570 ÷ 0.85 = Rs. 4200",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 889,
    "question": "Rakesh incurs 4% loss by selling a TV for Rs. 39216. At what price should the TV be sold to earn 4% profit?",
    "options": [
      "Rs. 48560",
      "Rs. 42484",
      "Rs. 45600",
      "Rs. 49780"
    ],
    "correct": 1,
    "answer": "Rs. 42484",
    "solution": "CP = 39216 ÷ 0.96 = Rs. 40850\nSP for 4% profit = 40850 × 1.04 = Rs. 42484",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 890,
    "question": "Find the loss percentage if: Cost price = Rs 4500 and Selling price = Rs 3900",
    "options": [
      "13.3%",
      "14.5%",
      "14%",
      "13%"
    ],
    "correct": 0,
    "answer": "13.3%",
    "solution": "Loss = 4500 − 3900 = 600\nLoss% = 600/4500 × 100 ≈ 13.3%",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 891,
    "question": "40 percent of the cost price of an article is equal to the 24 percent of its selling price. What is the profit percentage?",
    "options": [
      "60 percent",
      "50 percent",
      "66.66 percent",
      "52.5 percent"
    ],
    "correct": 2,
    "answer": "66.66 percent",
    "solution": "0.4 × CP = 0.24 × SP\nSP/CP = 40/24 = 5/3\nProfit = 2/3 × 100 = 66.66%",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 892,
    "question": "A wholesaler marks his goods at 35% above the cost price but allows a discount of 15% at the time of sale. His gain is:",
    "options": [
      "20.45%",
      "24.85%",
      "14.75%",
      "25.50%"
    ],
    "correct": 2,
    "answer": "14.75%",
    "solution": "Let CP = 100, MP = 135\nSP = 135 × 0.85 = 114.75\nGain = 14.75%",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 893,
    "question": "Reenal bought an AC for Rs. 28500 and paid Rs. 600 for transportation. Then she sold it for Rs. 30264. What is her gain%?",
    "options": [
      "8%",
      "10%",
      "4%",
      "5%"
    ],
    "correct": 2,
    "answer": "4%",
    "solution": "Total CP = 28500 + 600 = 29100\nGain = 30264 − 29100 = 1164\nGain% = 1164/29100 × 100 = 4%",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 894,
    "question": "A purchased two articles for Rs 400 and Rs. 600 respectively and sold at gains of 10% and 20% respectively. What was his overall gain percentage?",
    "options": [
      "16%",
      "20%",
      "18%",
      "15%"
    ],
    "correct": 0,
    "answer": "16%",
    "solution": "Gains = 40 + 120 = Rs. 160\nTotal CP = Rs. 1000\nOverall gain = 16%",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 895,
    "question": "An article was sold at a loss of 14%. If it was sold for Rs. 756 more, then there would have been a gain of 7%. Find the cost price of the article.",
    "options": [
      "Rs. 3600",
      "Rs. 2300",
      "Rs. 5000",
      "Rs. 3000"
    ],
    "correct": 0,
    "answer": "Rs. 3600",
    "solution": "Difference between 7% gain and 14% loss = 21% of CP\n21% of CP = 756\nCP = Rs. 3600",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 896,
    "question": "If the cost price of a refrigerator is Rs. 17200 and the loss percentage is 8%, then what is the selling price (in Rs.) of the refrigerator?",
    "options": [
      "Rs. 15824",
      "Rs. 14564",
      "Rs. 14444",
      "Rs. 15500"
    ],
    "correct": 0,
    "answer": "Rs. 15824",
    "solution": "SP = 92% of 17200\n= 0.92 × 17200 = Rs. 15824",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 897,
    "question": "A vendor expects a gain of 15% on his cost price. If in a month, his sale was of Rs. 138000, then what was his profit?",
    "options": [
      "Rs. 18000",
      "Rs. 15500",
      "Rs. 12000",
      "Rs. 13800"
    ],
    "correct": 0,
    "answer": "Rs. 18000",
    "solution": "CP = 138000 ÷ 1.15 = Rs. 120000\nProfit = 138000 − 120000 = Rs. 18000",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 898,
    "question": "A distributor of an AC company allowed a 5% discount when a shopkeeper book an order of 40 ACs with marked price Rs. 24500 per AC. The total value in the invoice is:",
    "options": [
      "Rs. 931000",
      "Rs. 980000",
      "Rs. 964000",
      "Rs. 890000"
    ],
    "correct": 0,
    "answer": "Rs. 931000",
    "solution": "Total MP = 40 × 24500 = Rs. 980000\nAfter 5% discount = 980000 × 0.95 = Rs. 931000",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 899,
    "question": "Suman incurred a loss of 35% on selling an article for Rs. 41275. What was the cost price of the article?",
    "options": [
      "Rs. 48675",
      "Rs. 63500",
      "Rs. 54020",
      "Rs. 45910"
    ],
    "correct": 1,
    "answer": "Rs. 63500",
    "solution": "SP = 65% of CP\nCP = 41275 ÷ 0.65 = Rs. 63500",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 900,
    "question": "Rohit buys an old bat for Rs. 1280 and spends Rs. 120 on its repairing. If he sells it for Rs. 1050, then what is the loss percentage?",
    "options": [
      "40 percent",
      "25 percent",
      "20 percent",
      "30 percent"
    ],
    "correct": 1,
    "answer": "25 percent",
    "solution": "Total cost = 1280 + 120 = Rs. 1400\nLoss = 1400 − 1050 = Rs. 350\nLoss % = 350/1400 × 100 = 25%",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 901,
    "question": "A refrigerator and a washing machine were sold for Rs. 24000 each. If the refrigerator was sold at a gain of 20% and the washing machine at a loss of 20%. What is the overall profit or loss percent in the whole transaction?",
    "options": [
      "4% profit",
      "5% profit",
      "4% loss",
      "5% loss"
    ],
    "correct": 2,
    "answer": "4% loss",
    "solution": "Same selling price with x% gain and x% loss always gives a loss of x²/100 %\nLoss = 20²/100 = 4%",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 902,
    "question": "Applied to a bill for Rs. 10000 the difference between a discount of 20% and two successive discounts of 16% and 4% is:",
    "options": [
      "Rs. 19.36",
      "Rs. 64",
      "Rs. 72",
      "Rs. 22.32"
    ],
    "correct": 1,
    "answer": "Rs. 64",
    "solution": "Single 20% discount: price = Rs. 8000\nSuccessive: 10000 × 0.84 × 0.96 = Rs. 8064\nDifference = 8064 − 8000 = Rs. 64",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 903,
    "question": "Cost price of an article is Rs. 2650. If the loss percentage is 16 percent, then what is the selling price of the article?",
    "options": [
      "Rs. 2226",
      "Rs. 2048",
      "Rs. 2316",
      "Rs. 2448"
    ],
    "correct": 0,
    "answer": "Rs. 2226",
    "solution": "SP = CP × (100 − 16)/100\n= 2650 × 0.84 = Rs. 2226",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 904,
    "question": "A trader buys two articles for Rs. 4000 each article. If he earns a profit of 10 percent on one and losses 30 percent on the other, then what will be his overall loss percentage?",
    "options": [
      "5 percent",
      "10 percent",
      "20 percent",
      "15 percent"
    ],
    "correct": 1,
    "answer": "10 percent",
    "solution": "Total CP = Rs. 8000\nSP = 4400 + 2800 = Rs. 7200\nLoss = 800, loss % = 800/8000 × 100 = 10%",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 905,
    "question": "An item is sold at two successive discounts of 20 percent and 20 percent. The selling price of article after second discount is Rs. 3616. If it is sold only at one discount of 20 percent, then what will be the selling price of the article?",
    "options": [
      "Rs. 3960",
      "Rs. 4520",
      "Rs. 4080",
      "Rs. 5200"
    ],
    "correct": 1,
    "answer": "Rs. 4520",
    "solution": "MP × 0.8 × 0.8 = 3616, so MP = 3616 ÷ 0.64 = Rs. 5650\nWith one 20% discount: 5650 × 0.8 = Rs. 4520",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 906,
    "question": "A trader marks the price of his goods 20 percent above the cost price. He gives some discount on it and earns 10 percent profit. What percent discount does he give?",
    "options": [
      "12.5 percent",
      "10 percent",
      "8.33 percent",
      "9.09 percent"
    ],
    "correct": 2,
    "answer": "8.33 percent",
    "solution": "Let CP = 100, so MP = 120\nSP with 10% profit = 110\nDiscount = 10/120 × 100 = 8.33%",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 907,
    "question": "A person buys 8 pens for one rupee. How many pens must he sell for one rupee to earn a profit of 60 percent?",
    "options": [
      "6",
      "3",
      "4",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "CP of 1 pen = 1/8 rupee\nSP of 1 pen = 1.6/8 = 1/5 rupee\nHe must sell 5 pens for one rupee",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 908,
    "question": "Mukesh sells two shirts. The cost price of the first shirt is equal to the selling price of the second shirt. The first shirt is sold at a profit of 20 percent and the second at a loss of 20 percent. What is the ratio of the selling price of the first shirt to the cost price of the second shirt?",
    "options": [
      "97 : 100",
      "18 : 25",
      "27 : 50",
      "24 : 25"
    ],
    "correct": 3,
    "answer": "24 : 25",
    "solution": "Let CP of first = SP of second = 100\nSP of first = 120\nCP of second = 100 ÷ 0.8 = 125\nRatio = 120 : 125 = 24 : 25",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 909,
    "question": "A man earns a profit of 35 percent by selling a chair for a certain price. If he sells that chair at double the price, then what will be the profit percentage?",
    "options": [
      "170 percent",
      "70 percent",
      "180 percent",
      "150 percent"
    ],
    "correct": 0,
    "answer": "170 percent",
    "solution": "Let CP = 100, so SP = 135\nDouble price = 270\nProfit = 170 on 100, i.e. 170%",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 910,
    "question": "An item is sold for Rs. 1440 after two successive discounts of 25 percent and 4 percent. What is the marked price of the article?",
    "options": [
      "Rs. 2000",
      "Rs. 2500",
      "Rs. 2100",
      "Rs. 2200"
    ],
    "correct": 0,
    "answer": "Rs. 2000",
    "solution": "MP × 0.75 × 0.96 = 1440\nMP × 0.72 = 1440\nMP = Rs. 2000",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 911,
    "question": "By selling 100 notebooks, a shopkeeper gains the selling price of 20 notebooks. What is his gain percentage?",
    "options": [
      "62.4%",
      "22.5%",
      "50.4%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "SP of 100 − CP of 100 = SP of 20\nCP of 100 = SP of 80\nGain % = 20/80 × 100 = 25%",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 912,
    "question": "Shivam purchased two watches, first for Rs. 12000 and the second for Rs. 10000. He sold both the watches, first one at the profit of 10 percent and the second at a loss of 10 percent. What is the overall profit or loss?",
    "options": [
      "2.25 percent profit",
      "2.25 percent loss",
      "0.909 percent profit",
      "0.909 percent loss"
    ],
    "correct": 2,
    "answer": "0.909 percent profit",
    "solution": "Total CP = Rs. 22000\nSP = 13200 + 9000 = Rs. 22200\nProfit = 200/22000 × 100 = 0.909%",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 913,
    "question": "On selling a car, a person gives a discount of 8 percent. If he gives a discount of 4 percent, then he receives Rs. 7200 more than in the case of 8 percent discount. What is the marked price of car?",
    "options": [
      "Rs. 150000",
      "Rs. 160000",
      "Rs. 180000",
      "Rs. 110000"
    ],
    "correct": 2,
    "answer": "Rs. 180000",
    "solution": "Difference in discount = 8% − 4% = 4% of MP\n4% of MP = 7200\nMP = Rs. 180000",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 914,
    "question": "Ajay buys a scooter for Rs. 7560 and spends Rs. 540 on its repair. He sells it for Rs. 9000. What is his gain percent?",
    "options": [
      "8.33%",
      "9.09%",
      "11.11%",
      "6.25%"
    ],
    "correct": 2,
    "answer": "11.11%",
    "solution": "Total cost = 7560 + 540 = Rs. 8100\nGain = 9000 − 8100 = 900\nGain % = 900/8100 × 100 = 11.11%",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 915,
    "question": "Pawan purchased a shirt whose marked price is Rs. 2200. The offer discount on shirt is 8%. How much amount Pawan need to pay?",
    "options": [
      "Rs. 2120",
      "Rs. 2024",
      "Rs. 2099",
      "Rs. 1999"
    ],
    "correct": 1,
    "answer": "Rs. 2024",
    "solution": "Price paid = 2200 × (100 − 8)/100\n= 2200 × 0.92 = Rs. 2024",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 916,
    "question": "A fruit seller sells 2/5th part of fruits at a profit of 10% and remaining at a loss of 5%. If the total profit is Rs.1850, then what is the total cost price of fruits?",
    "options": [
      "Rs.198000",
      "Rs.205000",
      "Rs.185000",
      "Rs.176000"
    ],
    "correct": 2,
    "answer": "Rs.185000",
    "solution": "Overall profit % = (2/5)(10) − (3/5)(5) = 4 − 3 = 1%\n1% of CP = 1850\nCP = Rs. 185000",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 917,
    "question": "Selling price of an article is Rs. 520. If loss percentage is 20 percent, then what is the cost price of article?",
    "options": [
      "Rs.600",
      "Rs.650",
      "Rs.700",
      "Rs.720"
    ],
    "correct": 1,
    "answer": "Rs.650",
    "solution": "SP = 80% of CP\nCP = 520 ÷ 0.8 = Rs. 650",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 918,
    "question": "A person earns a profit of 30 percent by selling an article for Rs. 325. How much percent should he increase his selling price to earn a profit of 40 percent?",
    "options": [
      "6.66 percent",
      "8.25 percent",
      "7.69 percent",
      "5.25 percent"
    ],
    "correct": 2,
    "answer": "7.69 percent",
    "solution": "CP = 325 ÷ 1.3 = 250\nNew SP for 40% profit = 250 × 1.4 = 350\nIncrease = 25 on 325 = 25/325 × 100 ≈ 7.69%",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 919,
    "question": "A man sold his bike for Rs. 18,600 at 55% profit. At what price would he have sold to incur a loss of 10%?",
    "options": [
      "Rs. 10,800",
      "Rs. 15,000",
      "Rs. 11,200",
      "Rs. 16,600"
    ],
    "correct": 0,
    "answer": "Rs. 10,800",
    "solution": "CP = 18600 ÷ 1.55 = 12000\nSP at 10% loss = 12000 × 0.9 = Rs. 10,800",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 920,
    "question": "A trader allowed a discount of 30 percent on a trolley bag having list price of Rs. 1800 and earns a profit of 20 percent. What is the cost price of the trolley bag?",
    "options": [
      "Rs. 1050",
      "Rs. 1230",
      "Rs. 1440",
      "Rs. 1160"
    ],
    "correct": 0,
    "answer": "Rs. 1050",
    "solution": "SP = 1800 × 0.7 = 1260\nCP = 1260 ÷ 1.2 = Rs. 1050",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 921,
    "question": "The cost price of an item is ₹4,350. What is the profit percentage (rounded off to 1 decimal place) if it is sold at ₹5,680?",
    "options": [
      "28.5%",
      "40.7%",
      "36.8%",
      "30.6%"
    ],
    "correct": 3,
    "answer": "30.6%",
    "solution": "Profit = 5680 − 4350 = 1330\nProfit % = 1330 ÷ 4350 × 100 ≈ 30.6%",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 922,
    "question": "Raju sold an article to Ravi at 10% gain. Ravi sold the article to Ramu at a loss of 10%. If Ramu paid ₹1,485 to Ravi, find the selling price of Raju to Ravi.",
    "options": [
      "₹1,200",
      "₹1,500",
      "₹1,650",
      "₹1,600"
    ],
    "correct": 2,
    "answer": "₹1,650",
    "solution": "Ravi's selling price = 0.9 × Ravi's cost\nRavi's cost = 1485 ÷ 0.9 = ₹1,650\nThis is Raju's selling price to Ravi",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 923,
    "question": "Samridhi sold a gold ring at a loss of 26%. If the cost price of the gold ring is ₹38,500, what is the selling price of the gold ring?",
    "options": [
      "₹28,490",
      "₹30,500",
      "₹29,590",
      "₹38,600"
    ],
    "correct": 0,
    "answer": "₹28,490",
    "solution": "SP = 74% of CP\n= 0.74 × 38500 = ₹28,490",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 924,
    "question": "Shobha purchased a small plot in a residential area for ₹6,00,000 and sold it to Lakshita at a profit of 20%. Lakshita, in turn, sold it to Dinesh at a loss of 10%. How much did Dinesh pay for the plot?",
    "options": [
      "₹6,40,000",
      "₹6,48,000",
      "₹6,08,000",
      "₹6,00,000"
    ],
    "correct": 1,
    "answer": "₹6,48,000",
    "solution": "Lakshita paid 600000 × 1.2 = 7,20,000\nDinesh paid 720000 × 0.9 = ₹6,48,000",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 925,
    "question": "The percentage profit earned by selling an article for ₹1,980 is equal to the percentage loss incurred by selling the same article for ₹1,620. At what price should the article be sold to make a 15% profit?",
    "options": [
      "₹1,863",
      "₹2,277",
      "₹2,070",
      "₹1,800"
    ],
    "correct": 2,
    "answer": "₹2,070",
    "solution": "Equal profit % and loss % means CP is the average\nCP = (1980 + 1620) ÷ 2 = 1800\nSP for 15% profit = 1800 × 1.15 = ₹2,070",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 926,
    "question": "The cost price of an article is ₹1,120. After allowing a discount of ₹205 a gain of 15% was made, then the marked price of the article is:",
    "options": [
      "₹1,760",
      "₹1,493",
      "₹1,350",
      "₹1,580"
    ],
    "correct": 1,
    "answer": "₹1,493",
    "solution": "SP = 1120 × 1.15 = ₹1,288\nMP = SP + discount = 1288 + 205 = ₹1,493",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 927,
    "question": "By selling a water heater for Rs. 320, the shopkeeper incurs a loss of 20%. If he wants to earn a profit of 20%, at what price should he sell the water heater?",
    "options": [
      "Rs. 480",
      "Rs. 105",
      "Rs. 400",
      "Rs. 100"
    ],
    "correct": 0,
    "answer": "Rs. 480",
    "solution": "CP = 320 ÷ 0.8 = 400\nSP for 20% profit = 400 × 1.2 = Rs. 480",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 928,
    "question": "A man bought two flats for Rs. 6075000 each. He sold one flat at 10% gain and other at 15% loss. How much percent he gain or lose in the whole?",
    "options": [
      "5% loss",
      "5% gain",
      "2.5% loss",
      "3% gain"
    ],
    "correct": 2,
    "answer": "2.5% loss",
    "solution": "Equal cost prices, so net % = (10 − 15)/2\n= −2.5%, i.e. 2.5% loss",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 929,
    "question": "Sapna bought book at a sale for Rs. 573.18, she received 18% discount on the MRP. What is the MRP of the book?",
    "options": [
      "Rs. 649",
      "Rs. 699",
      "Rs. 749",
      "Rs. 799"
    ],
    "correct": 1,
    "answer": "Rs. 699",
    "solution": "Price paid = 82% of MRP\nMRP = 573.18 ÷ 0.82 = Rs. 699",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 930,
    "question": "A person bought some pens at the rate of 14 for a rupee and sold them at the rate of 10 for a rupee. What is the profit percentage?",
    "options": [
      "30 percent",
      "50 percent",
      "45 percent",
      "40 percent"
    ],
    "correct": 3,
    "answer": "40 percent",
    "solution": "Take 140 pens: CP = Rs. 10, SP = Rs. 14.\nProfit = 4 on 10.\nProfit % = 4/10 × 100 = 40%.",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 931,
    "question": "A trader allowed a discount of 20 percent on a trolley bag having list price of Rs. 4296 and earns a profit of 20 percent. What is the cost price of the trolley bag?",
    "options": [
      "Rs. 2572",
      "Rs. 2500",
      "Rs. 3026",
      "Rs. 2864"
    ],
    "correct": 3,
    "answer": "Rs. 2864",
    "solution": "SP = 4296 × 0.8 = 3436.8\nCP = 3436.8 ÷ 1.2 = Rs. 2864",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 932,
    "question": "Profit obtained on selling an article for Rs. 600 is equal to the loss incurred on selling the same article for Rs. 400. If selling price is Rs. 750, then what is the profit percentage?",
    "options": [
      "80 percent",
      "50 percent",
      "70 percent",
      "60 percent"
    ],
    "correct": 1,
    "answer": "50 percent",
    "solution": "600 − CP = CP − 400, so CP = 500.\nAt SP 750, profit = 250.\nProfit % = 250/500 × 100 = 50%",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 933,
    "question": "Shivam purchased two watches, first for Rs. 12000 and the second for Rs. 16000. He sold both the watches, first one at the profit of 10 percent and the second at a loss of 10 percent. What is the overall profit or loss?",
    "options": [
      "Profit = Rs. 600",
      "Profit = Rs. 200",
      "Loss = Rs. 800",
      "Loss = Rs. 400"
    ],
    "correct": 3,
    "answer": "Loss = Rs. 400",
    "solution": "Profit on first = 10% of 12000 = 1200\nLoss on second = 10% of 16000 = 1600\nNet = 1200 − 1600 = loss of Rs. 400",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 934,
    "question": "A trader mixes 20 kg of rice at Rs. 30 per kg with 20 kg of rice of other variety at Rs. 30 per kg and sells the mixture at Rs. 33 per kg. His profit percent is:",
    "options": [
      "10%",
      "18%",
      "20%",
      "12%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Cost price of mixture = Rs. 30 per kg\nProfit = 33 − 30 = 3 per kg\nProfit % = 3/30 × 100 = 10%",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 935,
    "question": "Pankaj purchases a watch for Rs. 1000. He sells the watch at a discount of 20 percent and earns a profit of 40 percent. What is the marked price of the watch?",
    "options": [
      "Rs. 1640",
      "Rs. 1880",
      "Rs. 1980",
      "Rs. 1750"
    ],
    "correct": 3,
    "answer": "Rs. 1750",
    "solution": "SP = 1000 × 1.4 = 1400\nSP = 80% of MP, so MP = 1400 ÷ 0.8 = Rs. 1750",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 936,
    "question": "A man earns a profit of 45 percent by selling a bike for a certain price. If he sells that bike at double the price, then what will be the profit percentage?",
    "options": [
      "80 percent",
      "180 percent",
      "90 percent",
      "190 percent"
    ],
    "correct": 3,
    "answer": "190 percent",
    "solution": "Let CP = 100, so SP = 145\nDouble SP = 290\nProfit = 190 on 100 → 190%",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 937,
    "question": "Marked price of a computer is Rs. 10000. Selling price of the computer is Rs. 7650. If two successive discounts of 15 percent and x percent are given, then what is the value of x?",
    "options": [
      "5 percent",
      "15 percent",
      "10 percent",
      "20 percent"
    ],
    "correct": 2,
    "answer": "10 percent",
    "solution": "After 15% discount: 10000 × 0.85 = 8500\n8500 × (1 − x/100) = 7650\n1 − x/100 = 0.9 → x = 10",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 938,
    "question": "A man sold 150 chairs and had a gain equal to the selling price of 25 chairs. Find his profit percentage.",
    "options": [
      "18%",
      "15%",
      "20%",
      "13%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "SP of 150 − CP of 150 = SP of 25\nSo CP of 150 chairs = SP of 125 chairs\nProfit = 25 on CP 125 → 25/125 × 100 = 20%",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 939,
    "question": "The profit percent earned by selling a centre table for Rs.13440 is equal to the loss percent made by selling the same centre table for Rs.10560. At what price should the article be sold to make 20% profit?",
    "options": [
      "Rs.12000",
      "Rs.24000",
      "Rs.14400",
      "Rs.18000"
    ],
    "correct": 2,
    "answer": "Rs.14400",
    "solution": "Equal profit % and loss % means CP is the average of the two prices\nCP = (13440 + 10560) ÷ 2 = Rs. 12000\nSP for 20% profit = 12000 × 1.2 = Rs. 14400",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 940,
    "question": "The marked price is 10% higher than the cost price. A discount of 10% is given on the marked price. What is the gain or loss percent?",
    "options": [
      "5% gain",
      "5% loss",
      "1% loss",
      "1% gain"
    ],
    "correct": 2,
    "answer": "1% loss",
    "solution": "Let CP = 100, so MP = 110\nSP = 110 × 0.9 = 99\nLoss = 1 on 100 → 1% loss",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 941,
    "question": "Akhil bought 13 kg of apples for Rs. 2,400. He sold them at a profit equal to the selling price of 7 kg of apples. Find the selling price of apples per kg.",
    "options": [
      "Rs. 400",
      "Rs. 650",
      "Rs. 350",
      "Rs. 600"
    ],
    "correct": 0,
    "answer": "Rs. 400",
    "solution": "SP of 13 kg = CP + SP of 7 kg\nSo SP of 6 kg = CP = Rs. 2400\nSP per kg = 2400 ÷ 6 = Rs. 400",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 942,
    "question": "A product, whose marked price is Rs. 840, is sold for Rs. 798 by a wholesale shop. What is the percentage discount given by him?",
    "options": [
      "6%",
      "5%",
      "3%",
      "4%"
    ],
    "correct": 1,
    "answer": "5%",
    "solution": "Discount = 840 − 798 = Rs. 42\nDiscount % = 42/840 × 100 = 5%",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 943,
    "question": "Rohit buys an old bat for Rs. 880 and spends Rs. 120 on its repairing. If he sells it for Rs. 800, then what is the loss percentage?",
    "options": [
      "25 percent",
      "30 percent",
      "10 percent",
      "20 percent"
    ],
    "correct": 3,
    "answer": "20 percent",
    "solution": "Total cost = 880 + 120 = Rs. 1000\nLoss = 1000 − 800 = Rs. 200\nLoss % = 200/1000 × 100 = 20%",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 944,
    "question": "A table is bought for Rs. 2450 and sold for Rs. 2940. The gain percent is:",
    "options": [
      "22%",
      "10%",
      "20%",
      "12%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Gain = 2940 − 2450 = Rs. 490\nGain % = 490/2450 × 100 = 20%",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 945,
    "question": "P sells a toy to Q at a profit of 40 percent and Q sells it to R at a profit of 10 percent. If R pays Rs. 539 for the toy, then what was the cost price of toy for P?",
    "options": [
      "Rs. 450",
      "Rs. 300",
      "Rs. 400",
      "Rs. 350"
    ],
    "correct": 3,
    "answer": "Rs. 350",
    "solution": "539 = CP × 1.4 × 1.1 = 1.54 × CP\nCP = 539 ÷ 1.54 = Rs. 350",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 946,
    "question": "30 percent of marked price is equal to 50 percent of cost price. If no discount is given, then what will be the profit percentage?",
    "options": [
      "66.67 percent",
      "33.33 percent",
      "52.5 percent",
      "50 percent"
    ],
    "correct": 0,
    "answer": "66.67 percent",
    "solution": "0.3 MP = 0.5 CP → MP : CP = 5 : 3\nWith no discount SP = MP\nProfit % = 2/3 × 100 = 66.67%",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 947,
    "question": "A trader sells an article at 20 percent profit. If he buys it at half of the cost price and sells at the same selling price as before, then what will be the profit percentage?",
    "options": [
      "50 percent",
      "150 percent",
      "100 percent",
      "140 percent"
    ],
    "correct": 3,
    "answer": "140 percent",
    "solution": "Let CP = 100, SP = 120\nNew CP = 50, SP = 120\nProfit % = 70/50 × 100 = 140%",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 948,
    "question": "Marked price of a computer is Rs. 14000. Selling price of computer is Rs. 9702. If two successive discounts of 23 percent and y percent are given, then what is the value of y?",
    "options": [
      "15 percent",
      "10 percent",
      "12 percent",
      "5 percent"
    ],
    "correct": 1,
    "answer": "10 percent",
    "solution": "After 23% discount: 14000 × 0.77 = 10780\n10780 × (1 − y/100) = 9702\n1 − y/100 = 0.9 → y = 10",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 949,
    "question": "Rajiv sells a book to Mohan at a profit of 9% and Mohan sells it to Gopal at a profit of 13%. If Gopal pays Rs. 12,317 for it. Find the cost price for Rajiv.",
    "options": [
      "Rs. 15,000",
      "Rs. 11,000",
      "Rs. 16,000",
      "Rs. 10,000"
    ],
    "correct": 3,
    "answer": "Rs. 10,000",
    "solution": "12317 = CP × 1.09 × 1.13 = 1.2317 × CP\nCP = 12317 ÷ 1.2317 = Rs. 10,000",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 950,
    "question": "A man bought an old printer for Rs.2200 and spent Rs.800 on its repair. He sold it for Rs.3600. Find his profit percentage.",
    "options": [
      "30%",
      "20%",
      "15%",
      "25%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Total cost = 2200 + 800 = Rs. 3000\nProfit = 3600 − 3000 = Rs. 600\nProfit % = 600/3000 × 100 = 20%",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 951,
    "question": "A man sold an item for Rs. 33750 and incurred a loss of 25%. At what price should he sold the item to have a profit of 25%?",
    "options": [
      "Rs. 45000",
      "Rs. 52450",
      "Rs. 40850",
      "Rs. 56250"
    ],
    "correct": 3,
    "answer": "Rs. 56250",
    "solution": "CP = 33750 ÷ 0.75 = Rs. 45000\nSP for 25% profit = 45000 × 1.25 = Rs. 56250",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 952,
    "question": "On a deal, the car dealer allowed 1% discount to a customer. If the discount allowed was Rs. 4000, then what is the selling price of the car?",
    "options": [
      "Rs. 388500",
      "Rs. 380500",
      "Rs. 395600",
      "Rs. 396000"
    ],
    "correct": 3,
    "answer": "Rs. 396000",
    "solution": "1% of marked price = Rs. 4000\nMarked price = Rs. 400000\nSP = 400000 − 4000 = Rs. 396000",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 953,
    "question": "A manufacturer earns a profit of 10% on selling his products to a wholesale dealer. The wholesale dealer earns a profit of 15% by selling it to a retailer. The retailer, in turn, earns a profit of 25% from the customer. What is the actual cost of production of an article for which the customer pays ₹12,650?",
    "options": [
      "₹8,000",
      "₹8,500",
      "₹9,000",
      "₹7,000"
    ],
    "correct": 0,
    "answer": "₹8,000",
    "solution": "12650 = Cost × 1.10 × 1.15 × 1.25\n= Cost × 1.58125\nCost = 12650 ÷ 1.58125 = ₹8,000",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 954,
    "question": "By selling a TV set for ₹16,800, a salesman gains a profit of 20%. If the production cost is increased by 20%, find the new selling price of the set so as to gain 20%.",
    "options": [
      "₹18,160",
      "₹18,480",
      "₹20,160",
      "₹20,480"
    ],
    "correct": 2,
    "answer": "₹20,160",
    "solution": "CP = 16800 ÷ 1.2 = ₹14,000\nNew CP = 14000 × 1.2 = ₹16,800\nNew SP = 16800 × 1.2 = ₹20,160",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 955,
    "question": "A person buys a table fan for ₹2,800 and sells it at a loss of 12%. What is the selling price of the table fan?",
    "options": [
      "₹2,466",
      "₹2,468",
      "₹2,462",
      "₹2,464"
    ],
    "correct": 3,
    "answer": "₹2,464",
    "solution": "SP = 2800 × (100 − 12)/100\n= 2800 × 0.88 = ₹2,464",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 956,
    "question": "A grocer purchased 50 kg of sugar at ₹40 per kg and mixed with 70 kg of sugar at ₹30 per kg. At what rate should he sell the mixture (per kg) to gain 20%?",
    "options": [
      "₹60",
      "₹20",
      "₹35",
      "₹41"
    ],
    "correct": 3,
    "answer": "₹41",
    "solution": "Total cost = 50 × 40 + 70 × 30 = 2000 + 2100 = ₹4100\nSP for 20% gain = 4100 × 1.2 = ₹4920\nRate = 4920 ÷ 120 = ₹41 per kg",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 957,
    "question": "The marked price of mustard oil is 10% more than its cost price. At what percentage less than the marked price should it be sold to have no profit and no loss?",
    "options": [
      "9 3/11%",
      "9 2/11%",
      "9 1/11%",
      "9 4/11%"
    ],
    "correct": 2,
    "answer": "9 1/11%",
    "solution": "Let CP = 100, MP = 110\nSell at 100, so discount = 10\nDiscount % = 10/110 × 100 = 9 1/11%",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 958,
    "question": "A store sells an item for ₹500, making a profit of 25%. Later, the store reduces the price of the item by 20% to clear out old inventory. What is the new percentage profit or loss for the store?",
    "options": [
      "2% profit",
      "5% profit",
      "5% loss",
      "No profit, no loss"
    ],
    "correct": 3,
    "answer": "No profit, no loss",
    "solution": "CP = 500/1.25 = ₹400\nNew SP = 500 × 0.8 = ₹400\nSP = CP, so no profit, no loss",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 959,
    "question": "Apples are bought at 25 for ₹250 and sold at 30 for ₹390. What is the profit/loss percentage in this transaction?",
    "options": [
      "25% Profit",
      "30% Profit",
      "25% Loss",
      "30% Loss"
    ],
    "correct": 1,
    "answer": "30% Profit",
    "solution": "CP per apple = 250/25 = ₹10\nSP per apple = 390/30 = ₹13\nProfit % = 3/10 × 100 = 30% profit",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 960,
    "question": "Vaishali booked a bus ticket for ₹1,260. Because of her ill health, she had to cancel the ticket. She got a refund of ₹945 in this process. What is the percentage loss that Vaishali had to face?",
    "options": [
      "23%",
      "15%",
      "25%",
      "33%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Loss = 1260 − 945 = ₹315\nLoss % = 315/1260 × 100 = 25%",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 961,
    "question": "Nikita made two investments; she earns 10% on one investment and lost 20% on the second investment. If the investments were in the ratio 2 : 3, then she got a:",
    "options": [
      "loss of 8%",
      "profit of 15%",
      "profit of 8%",
      "loss of 15%"
    ],
    "correct": 0,
    "answer": "loss of 8%",
    "solution": "Let investments be 200 and 300\nGain = 10% of 200 = 20; loss = 20% of 300 = 60\nNet loss = 40 on 500 = 8%",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 962,
    "question": "Divya bought six candies for a rupee. How many candies for a rupee must she sell to gain 50%?",
    "options": [
      "Four",
      "Three",
      "One",
      "Two"
    ],
    "correct": 0,
    "answer": "Four",
    "solution": "CP of 6 candies = ₹1\nFor 50% gain, SP of 6 candies = ₹1.5\nCandies per rupee = 6/1.5 = 4",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 963,
    "question": "By selling 8 items, a shopkeeper gains the selling price of 2 items. The gain percentage of the shopkeeper is:",
    "options": [
      "25%",
      "16 2/3%",
      "33 1/3%",
      "30%"
    ],
    "correct": 2,
    "answer": "33 1/3%",
    "solution": "SP of 8 − CP of 8 = SP of 2\nSo CP of 8 = SP of 6\nGain = 2 on 6 = 33 1/3%",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 964,
    "question": "Zeenat earns 20% on an investment, but she loses 10% on another investment. If the two investments are respectively in the ratio of 3 : 5, then what is the percentage gain or loss for Zeenat on the two investments taken together?",
    "options": [
      "1.25% Gain",
      "2.25% Loss",
      "1.25% Loss",
      "2.25% Gain"
    ],
    "correct": 0,
    "answer": "1.25% Gain",
    "solution": "Let investments be 300 and 500\nGain = 60, loss = 50, net gain = 10\n10/800 × 100 = 1.25% gain",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 965,
    "question": "The profit obtained by a vendor on selling goods at ₹3,200 is equal to 7/5th of the profit obtained by selling the same goods at ₹3,000. What is the cost price (in ₹) of the goods?",
    "options": [
      "2,500",
      "2,700",
      "2,400",
      "2,900"
    ],
    "correct": 0,
    "answer": "2,500",
    "solution": "3200 − C = 7/5 × (3000 − C)\n16000 − 5C = 21000 − 7C\n2C = 5000, so C = ₹2,500",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 966,
    "question": "By selling a book at some price, Ankita gains 10%. If the book is sold at twice the price, then what will be the gain percentage for Ankita?",
    "options": [
      "140%",
      "100%",
      "120%",
      "125%"
    ],
    "correct": 2,
    "answer": "120%",
    "solution": "Let CP = 100, SP = 110\nTwice the price = 220\nGain = 120 on 100 = 120%",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 967,
    "question": "The selling price of 10 articles is equal to the cost price of 13 articles. What is the gain percentage?",
    "options": [
      "30%",
      "25%",
      "20%",
      "40%"
    ],
    "correct": 0,
    "answer": "30%",
    "solution": "SP of 10 = CP of 13\nGain = 3 on 10 = 30%",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 968,
    "question": "If there is a profit of 25% on the cost price of an article, the percentage of profit calculated on its selling price will be:",
    "options": [
      "20%",
      "15%",
      "18%",
      "22%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Let CP = 100, SP = 125, profit = 25\nProfit on SP = 25/125 × 100 = 20%",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 969,
    "question": "The ratio of cost price to selling price of an article is 186 : 206. The profit per cent on it is:",
    "options": [
      "12 50/93",
      "12 70/93",
      "10 70/93",
      "10 50/93"
    ],
    "correct": 2,
    "answer": "10 70/93",
    "solution": "Profit = 206 − 186 = 20 on CP 186\nProfit % = 20/186 × 100 = 1000/93\n= 10 70/93 %",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 970,
    "question": "Kavita bought a table at 30% discount on its original price. She sold it with 48% increase on the price she bought it. What is the percentage difference between the new sale price and original price? If the original price is ₹8,000, then how much extra money did Kavita get as profit?",
    "options": [
      "5.6%; ₹280",
      "3.6%; ₹288",
      "6%; ₹360",
      "4.5%; ₹308"
    ],
    "correct": 1,
    "answer": "3.6%; ₹288",
    "solution": "Sale price = 0.70 × 1.48 = 1.036 of original\nDifference = 3.6% of original price\nExtra money = 3.6% of 8000 = ₹288",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 971,
    "question": "A person bought some pens at the rate of 30 for a rupee and sold them at the rate of 20 for a rupee. What is the profit percentage?",
    "options": [
      "50 percent",
      "66.66 percent",
      "75 percent",
      "33.33 percent"
    ],
    "correct": 0,
    "answer": "50 percent",
    "solution": "CP of 1 pen = 1/30, SP of 1 pen = 1/20\nProfit % = (1/20 − 1/30) ÷ (1/30) × 100\n= (30 − 20)/20 × 100 = 50%",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 972,
    "question": "A water purifier is on sale for 10% discount on the original price. A store-wide sale results in an additional discount of 15%. What is the total discount on the original price?",
    "options": [
      "18.50%",
      "19.50%",
      "22.50%",
      "23.50%"
    ],
    "correct": 3,
    "answer": "23.50%",
    "solution": "Price paid = 0.90 × 0.85 = 0.765 of original\nTotal discount = 1 − 0.765 = 23.5%",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 973,
    "question": "Cost price of an article is Rs.350. If the profit percentage is 35 percent, then what is the value of profit?",
    "options": [
      "Rs.145.6",
      "Rs.122.5",
      "Rs.135.6",
      "Rs.112.8"
    ],
    "correct": 1,
    "answer": "Rs.122.5",
    "solution": "Profit = 35% of 350\n= 0.35 × 350 = Rs.122.5",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 974,
    "question": "A single discount equivalent to the series of discounts 15%, 10% and 5% is equal to:",
    "options": [
      "26.5%",
      "31.5%",
      "32%",
      "27.325%"
    ],
    "correct": 3,
    "answer": "27.325%",
    "solution": "Price paid = 0.85 × 0.90 × 0.95 = 0.72675\nSingle discount = 1 − 0.72675 = 27.325%",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 975,
    "question": "A dishonest shopkeeper sells sugar at a rate of Rs.45 per kg. The cost price of the sugar is Rs.40 per kg. Even after doing this, he tries to increase his profit by removing 100 gm from each packet of 1 kg. What is the gain percent of the shopkeeper?",
    "options": [
      "30%",
      "35%",
      "20%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "He gives 900 g for Rs.45\nCP of 900 g = 0.9 × 40 = Rs.36\nGain % = (45 − 36)/36 × 100 = 25%",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 976,
    "question": "A boy buys candies at 6 for a rupee. How many candies should he sell for a rupee to earn a profit of 20%?",
    "options": [
      "4",
      "3",
      "7",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "CP of 6 candies = Re 1, so with 20% profit SP of 6 candies = Rs 1.20\nCandies for Re 1 = 6 ÷ 1.2 = 5",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 977,
    "question": "After getting a discount of 8%, Rashmi bought a cycle for Rs. 7912. What was the original price of the cycle?",
    "options": [
      "Rs. 7800",
      "Rs. 8600",
      "Rs. 9200",
      "Rs. 8800"
    ],
    "correct": 1,
    "answer": "Rs. 8600",
    "solution": "Price paid = 92% of original\nOriginal = 7912 ÷ 0.92 = Rs. 8600",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 978,
    "question": "When a laptop is sold at Rs.55,000, a person earns a 25% gain. Find the cost price of the laptop.",
    "options": [
      "Rs.30,000",
      "Rs.44,000",
      "Rs.33,000",
      "Rs.45,000"
    ],
    "correct": 1,
    "answer": "Rs.44,000",
    "solution": "SP = 125% of CP\nCP = 55000 ÷ 1.25 = Rs.44,000",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 979,
    "question": "If the cost price of 12 mangoes is equal to the selling price of 16 mangoes, then the loss percentage is:",
    "options": [
      "25%",
      "4%",
      "20%",
      "33%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "CP of 12 = SP of 16; take this value as 48\nCP of 1 = 4, SP of 1 = 3\nLoss % = 1/4 × 100 = 25%",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 980,
    "question": "The cost price of an item is ₹4,850. What is the profit percentage (rounded off to 1 decimal place) if it is sold at ₹6,680?",
    "options": [
      "44.6%",
      "37.7%",
      "39.5%",
      "35.5%"
    ],
    "correct": 1,
    "answer": "37.7%",
    "solution": "Profit = 6680 − 4850 = ₹1,830\nProfit % = 1830/4850 × 100 ≈ 37.7%",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 981,
    "question": "A dealer buys some goods for ₹3,600. If the overhead expenses be 5% of the cost price, then at what price should it be sold to earn 15%?",
    "options": [
      "₹4,347",
      "₹4,734",
      "₹4,437",
      "₹4,743"
    ],
    "correct": 0,
    "answer": "₹4,347",
    "solution": "Total cost = 3600 × 1.05 = ₹3,780\nSP for 15% gain = 3780 × 1.15 = ₹4,347",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 982,
    "question": "A man sold his cycle at 17% loss. If he had sold it for ₹1,056 more, he would have made 5% profit. The cost price of the cycle is:",
    "options": [
      "₹4,700",
      "₹3,800",
      "₹5,100",
      "₹4,800"
    ],
    "correct": 3,
    "answer": "₹4,800",
    "solution": "Difference between 5% profit and 17% loss = 22% of CP\n22% of CP = 1056\nCP = ₹4,800",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 983,
    "question": "The percentage profit earned by selling an article for ₹955 is equal to the percentage loss incurred by selling the same article for ₹845. At what price should the article be sold to make a 6% profit?",
    "options": [
      "₹955",
      "₹954",
      "₹925",
      "₹1,014"
    ],
    "correct": 1,
    "answer": "₹954",
    "solution": "Equal % profit and loss means CP is the midpoint\nCP = (955 + 845)/2 = 900\nSP for 6% profit = 900 × 1.06 = ₹954",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 984,
    "question": "Ravi sells a laptop bag to Reeta for ₹1,920 and he sells another similar laptop bag to Vinay for ₹1,280. The percentage profit earned in selling the laptop bag to Reeta is equal to the percentage loss in selling the laptop bag to Vinay. At what price (in ₹) should Ravi sell the laptop bag to make a profit of 25%?",
    "options": [
      "1,650",
      "1,600",
      "1,800",
      "2,000"
    ],
    "correct": 3,
    "answer": "2,000",
    "solution": "Equal % profit and loss, so CP = (1920 + 1280)/2 = 1600\nSP for 25% profit = 1600 × 1.25 = 2,000",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 985,
    "question": "The marked price of an article is 160 percent of the cost price. If 20 percent discount is given, then what will be the profit percentage?",
    "options": [
      "28 percent",
      "25 percent",
      "22 percent",
      "32 percent"
    ],
    "correct": 0,
    "answer": "28 percent",
    "solution": "Let CP = 100, so MP = 160\nSP = 160 × 0.8 = 128\nProfit = 28%",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 986,
    "question": "A person bought an article and sold it at a loss of 10 percent. If he had bought it for 30 percent less price and sold it for Rs. 90 more, then he would earn a profit of 35 percent. What is the cost price of the article?",
    "options": [
      "Rs. 2400",
      "Rs. 2000",
      "Rs. 2100",
      "Rs. 2200"
    ],
    "correct": 1,
    "answer": "Rs. 2000",
    "solution": "Let CP = x, so SP = 0.9x\nNew CP = 0.7x, new SP = 0.9x + 90 = 1.35 × 0.7x = 0.945x\n0.045x = 90, so x = Rs. 2000",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 987,
    "question": "Asha bought a saree for Rs. 4000 and sold it for Rs. 4400. Her profit percent is:",
    "options": [
      "5%",
      "80%",
      "10%",
      "40%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Profit = 4400 − 4000 = 400\nProfit % = 400/4000 × 100 = 10%",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 988,
    "question": "A person bought 8 articles for 2 rupees. Find at what price should he be able to sell 120 articles to get a profit of 10%.",
    "options": [
      "Rs. 22",
      "Rs. 33",
      "Rs. 20",
      "Rs. 44"
    ],
    "correct": 1,
    "answer": "Rs. 33",
    "solution": "CP of 1 article = 2/8 = Rs. 0.25\nCP of 120 articles = Rs. 30\nSP for 10% profit = 30 × 1.1 = Rs. 33",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 989,
    "question": "The marked price of a speaker is Rs. 1000. A man buys it at Rs. 873 after getting two successive discounts of 10% and x%. What is the value of x?",
    "options": [
      "5%",
      "8%",
      "4%",
      "3%"
    ],
    "correct": 3,
    "answer": "3%",
    "solution": "After 10% discount: 1000 × 0.9 = 900\n900 × (1 − x/100) = 873\nx/100 = 27/900, so x = 3%",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 990,
    "question": "A dishonest shopkeeper pretends to sell his goods at cost price but uses false weights and gain 10%. How much false weight he is using instead 1 kg weight?",
    "options": [
      "909.09 gm",
      "900 gm",
      "920.30 gm",
      "911.12 gm"
    ],
    "correct": 0,
    "answer": "909.09 gm",
    "solution": "Gain % = (true − false)/false × 100 = 10\n1000/false = 1.1\nFalse weight = 1000/1.1 ≈ 909.09 gm",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 991,
    "question": "After selling the article for Rs. 430, a person had a loss of 14%. For earning a gain of 14% how much amount an article will be sold?",
    "options": [
      "Rs. 480",
      "Rs. 490",
      "Rs. 570",
      "Rs. 600"
    ],
    "correct": 2,
    "answer": "Rs. 570",
    "solution": "CP = 430 ÷ 0.86 = 500\nSP for 14% gain = 500 × 1.14 = Rs. 570",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 992,
    "question": "A man buys 15 pens for a rupee. How many pens should he sell for a rupee to earn a profit of 50 percent?",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "CP of 15 pens = Re 1, so SP of 15 pens = Rs. 1.50\nPens for Re 1 = 15 ÷ 1.5 = 10",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 993,
    "question": "A man gets a discount of 15% and then 35% on his food bill of Rs. 400. How much discount, in rupees, did he get?",
    "options": [
      "Rs. 255",
      "Rs. 300",
      "Rs. 250",
      "Rs. 179"
    ],
    "correct": 3,
    "answer": "Rs. 179",
    "solution": "After 15% off: 400 × 0.85 = 340\nAfter 35% off: 340 × 0.65 = 221\nTotal discount = 400 − 221 = Rs. 179",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 994,
    "question": "A man sells an article at a loss of 10%. If he had bought it for 20% less and sold it for ₹55 more, he would have gained 40%. What is the cost price of the article?",
    "options": [
      "₹250",
      "₹280",
      "₹200",
      "₹260"
    ],
    "correct": 0,
    "answer": "₹250",
    "solution": "Let CP = x; SP = 0.9x\nNew CP = 0.8x; new SP = 1.4 × 0.8x = 1.12x\n1.12x − 0.9x = 55 → 0.22x = 55\nx = ₹250",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 995,
    "question": "A manufacturer earns a profit of 15% by selling a product to a wholesaler. The wholesaler sells it to a retailer and earns a profit of 10%. The retailer sells it to a consumer for ₹12,903 and earns a profit of 2%. Find the manufacturer's cost of production.",
    "options": [
      "₹20,000",
      "₹40,000",
      "₹10,000",
      "₹60,000"
    ],
    "correct": 2,
    "answer": "₹10,000",
    "solution": "Cost × 1.15 × 1.10 × 1.02 = 12903\n1.15 × 1.10 × 1.02 = 1.2903\nCost = 12903 ÷ 1.2903 = ₹10,000",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 996,
    "question": "A manufacturer sells a product at a profit of 40%. If the cost of raw materials increases by 30% and the manufacturer increases the selling price by 20%, what will be the new approximate profit percentage?",
    "options": [
      "15%",
      "29%",
      "24%",
      "12%"
    ],
    "correct": 1,
    "answer": "29%",
    "solution": "Let CP = 100, SP = 140\nNew CP = 130, new SP = 140 × 1.2 = 168\nProfit = 38/130 × 100 ≈ 29%",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 997,
    "question": "The marked price of an article is ₹800. It is sold for ₹612.50 after two successive discounts of x% each. If instead a single discount of 2x% is given on the same marked price, find the selling price.",
    "options": [
      "₹540",
      "₹600",
      "₹660",
      "₹700"
    ],
    "correct": 1,
    "answer": "₹600",
    "solution": "800(1 − x/100)² = 612.50 → (1 − x/100)² = 0.765625\n1 − x/100 = 0.875 → x = 12.5\nSingle discount 25%: SP = 800 × 0.75 = ₹600",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 998,
    "question": "A trader earns a profit of ₹100 by selling an article after giving a discount of 20%. If the profit is 25%, find the marked price of the article.",
    "options": [
      "₹475",
      "₹530",
      "₹710",
      "₹625"
    ],
    "correct": 3,
    "answer": "₹625",
    "solution": "25% of CP = 100 → CP = ₹400\nSP = 400 + 100 = ₹500\nMP = 500 ÷ 0.8 = ₹625",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 999,
    "question": "A man bought a watch at a discount of 10%. If he had got a discount of 20% instead, he would have paid ₹125 less. What is the marked price of the watch?",
    "options": [
      "₹1340",
      "₹1250",
      "₹1430",
      "₹1520"
    ],
    "correct": 1,
    "answer": "₹1250",
    "solution": "Extra 10% discount = ₹125\nMarked price = 125 × 10 = ₹1250",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1000,
    "question": "Arvind bought an article for ₹x. He sold it to Biru at a loss of 19%. Biru spent ₹166 on its transportation and sold it to Minu at a profit of 35%. If Minu bought it for ₹1,755, then what is the value of x?",
    "options": [
      "1,450",
      "1,350",
      "1,400",
      "1,500"
    ],
    "correct": 2,
    "answer": "1,400",
    "solution": "Biru's total cost = 1755/1.35 = 1300\n0.81x + 166 = 1300 → 0.81x = 1134\nx = 1400",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1001,
    "question": "Given that the cost price of 15 pens equals the selling price of 20 pens, find the loss percentage.",
    "options": [
      "45%",
      "35%",
      "25%",
      "55%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Let CP of 1 pen = 1; CP of 20 pens = 20, SP of 20 pens = 15\nLoss = 5 on 20\nLoss% = 5/20 × 100 = 25%",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1002,
    "question": "An article is sold for ₹880 after a 20% discount. Without the discount, the seller would have made a 10% profit. Find the cost price of the article.",
    "options": [
      "₹1600",
      "₹1400",
      "₹1200",
      "₹1000"
    ],
    "correct": 3,
    "answer": "₹1000",
    "solution": "Marked price = 880/0.8 = ₹1100\nAt MP profit is 10%, so CP = 1100/1.1 = ₹1000",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1003,
    "question": "A person sells two articles for $5000 each, making neither a profit nor a loss overall. If one article is sold at a 25% profit, what is the approximate loss percentage on the other article?",
    "options": [
      "14.56%",
      "16.67%",
      "12.28%",
      "11.42%"
    ],
    "correct": 1,
    "answer": "16.67%",
    "solution": "CP of first = 5000 ÷ 1.25 = $4000\nTotal SP = $10,000 = total CP, so CP of second = $6000\nLoss = 1000/6000 × 100 ≈ 16.67%",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1004,
    "question": "Suman purchased 25 litres of milk at ₹45 per litre and another 15 litres of milk at ₹50 per litre. She combined both quantities and then sold the entire mixture at ₹48 per litre. What was her total profit or loss?",
    "options": [
      "Loss of ₹45",
      "Profit of ₹45",
      "Profit of ₹90",
      "Loss of ₹90"
    ],
    "correct": 1,
    "answer": "Profit of ₹45",
    "solution": "Cost = 25 × 45 + 15 × 50 = 1125 + 750 = ₹1875\nSale = 40 × 48 = ₹1920\nProfit = ₹45",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1005,
    "question": "A toy manufacturer produced 1200 toy cars at a total cost of ₹90,000. He donated 200 cars to a charity event. For the rest, he announced a 10% discount on the market price of ₹120 per car. He also offered 2 toy cars free for every 8 toy cars purchased. If all 1200 toy cars were distributed, what is his overall gain or loss percentage?",
    "options": [
      "4% loss",
      "4% profit",
      "5% loss",
      "5% profit"
    ],
    "correct": 0,
    "answer": "4% loss",
    "solution": "1000 cars go to buyers; in every 10, 8 are paid for → 800 paid cars\nPrice per car = 120 × 0.9 = ₹108\nRevenue = 800 × 108 = ₹86,400\nLoss = 3600/90000 × 100 = 4%",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 1006,
    "question": "A retailer marks an air conditioner 80% above its cost price. He offers a first discount of 25% on the marked price. During a festive offer, an additional discount of 10% is applied on the already discounted price. If the final selling price is ₹15,552, what is the approximate cost price of the air conditioner?",
    "options": [
      "₹9,000",
      "₹9,200",
      "₹12,800",
      "₹10,000"
    ],
    "correct": 2,
    "answer": "₹12,800",
    "solution": "SP = CP × 1.8 × 0.75 × 0.9 = 1.215 × CP\nCP = 15552 ÷ 1.215 = ₹12,800",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1007,
    "question": "A candy shop owner buys three kinds of candies: red, blue and green. Red candies are purchased at 3 for ₹15, blue candies at 4 for ₹18, and green candies at 5 for ₹22. He mixes them in the ratio 1 : 1 : 2. He sells all the mixed candies at 2 for ₹10. What is his approximate gain or loss percentage?",
    "options": [
      "Loss of 9.2%",
      "Profit of 9.29%",
      "Profit of 10%",
      "Loss of 10%"
    ],
    "correct": 1,
    "answer": "Profit of 9.29%",
    "solution": "Cost per candy: red ₹5, blue ₹4.50, green ₹4.40\nAverage cost = (5 + 4.5 + 2 × 4.4)/4 = 18.3/4 = ₹4.575\nSP = ₹5 per candy\nProfit % = 0.425/4.575 × 100 ≈ 9.29%",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1008,
    "question": "A fruit seller sells apples at a loss of 5% on the cost price but uses a weight that is 20% less than the actual weight. Find his total profit percentage.",
    "options": [
      "20.62%",
      "19.25%",
      "16.28%",
      "18.75%"
    ],
    "correct": 3,
    "answer": "18.75%",
    "solution": "For 800 g of goods he charges the price of 1 kg at 95% of cost\nRevenue/cost = 0.95/0.8 = 1.1875\nProfit = 18.75%",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1009,
    "question": "The profit made on an item sold for ₹2200 is equal to the loss incurred when it is sold for ₹1800. What will be the profit or loss percentage if the item is sold for ₹2050?",
    "options": [
      "Profit of 2.25%",
      "Loss of 3.5%",
      "Profit of 2.5%",
      "Loss of 4.25%"
    ],
    "correct": 2,
    "answer": "Profit of 2.5%",
    "solution": "CP = (2200 + 1800)/2 = ₹2000\nAt ₹2050, profit = ₹50\nProfit % = 50/2000 × 100 = 2.5%",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1010,
    "question": "A mobile phone retailer sells a phone for ₹P and earns a profit of 20%. For a special festive offer, he marks the same phone at ₹1.5P. At the offer, he gives a discount of 10%. What percentage profit will he make during the festive offer?",
    "options": [
      "26%",
      "56%",
      "62%",
      "60%"
    ],
    "correct": 2,
    "answer": "62%",
    "solution": "CP = P/1.2\nOffer SP = 1.5P × 0.9 = 1.35P\nSP/CP = 1.35 × 1.2 = 1.62 → profit 62%",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1011,
    "question": "A shopkeeper marked an item 25% above its cost price. During a sale, he offered a discount of 10%. What was his profit percentage?",
    "options": [
      "10%",
      "12.50%",
      "15%",
      "17.5%"
    ],
    "correct": 1,
    "answer": "12.50%",
    "solution": "SP = CP × 1.25 × 0.9 = 1.125 CP\nProfit = 12.5%",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1012,
    "question": "A shopkeeper marks his goods 60% above the cost price. He allows a discount of 25% on the marked price. If he also gives an additional cash discount of ₹150 and still makes a profit of 14% on the cost price, what is the cost price of the goods?",
    "options": [
      "₹2000",
      "₹2500",
      "₹3000",
      "₹3500"
    ],
    "correct": 1,
    "answer": "₹2500",
    "solution": "After 25% off: SP = 1.6 × 0.75 × CP = 1.2 CP\n1.2 CP − 150 = 1.14 CP\n0.06 CP = 150 → CP = ₹2500",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1013,
    "question": "Chitra gets a discount of 40% on a water cooler whose marked price is ₹2,200. Since she pays by credit card, she gets an additional 20% discount. How much does she pay (in ₹)?",
    "options": [
      "1,055",
      "1,059",
      "1,058",
      "1,056"
    ],
    "correct": 3,
    "answer": "1,056",
    "solution": "After 40% off: 2200 × 0.6 = 1320.\nAfter a further 20% off: 1320 × 0.8 = 1056.\nShe pays ₹1,056.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1014,
    "question": "A dishonest shopkeeper publicly guarantees to his loyal customers that he is selling his fresh produce at exactly his original cost price to clear out inventory. However, behind the counter, he secretly utilizes a faulty physical weighing stone that reads 1 kilogram but actually dispenses only 800 grams of product. Additionally, he marks up the display price by 10% before applying the \"cost price\" logic. Factoring in this extensive deceit, what is his actual overall profit percentage?",
    "options": [
      "25%",
      "30%",
      "37.5%",
      "40%"
    ],
    "correct": 2,
    "answer": "37.5%",
    "solution": "Let CP of 1 kg = ₹100, so 800 g costs him ₹80.\nHe charges the 10% marked-up price for '1 kg': ₹110.\nProfit = 110 − 80 = 30 on a cost of 80.\nProfit % = 30/80 × 100 = 37.5%.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1015,
    "question": "An article is sold at 20% profit. If its cost price and selling price are both reduced by ₹100, the profit would be 4% more. Find the original cost price.",
    "options": [
      "₹200",
      "₹400",
      "₹800",
      "₹600"
    ],
    "correct": 3,
    "answer": "₹600",
    "solution": "Let CP = x, so SP = 1.2x. The new profit is 24%.\n1.2x − 100 = 1.24(x − 100).\n1.2x − 100 = 1.24x − 124, so 0.04x = 24.\nx = ₹600.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1016,
    "question": "By selling 45 apples for ₹160, a vendor loses 20%. How many apples should he sell for ₹112 to gain 20% in the entire transaction?",
    "options": [
      "24",
      "21",
      "26",
      "28"
    ],
    "correct": 1,
    "answer": "21",
    "solution": "CP of 45 apples = 160 ÷ 0.8 = ₹200.\nFor a 20% gain, 45 apples must sell for ₹240, i.e. ₹16/3 each.\nApples for ₹112 = 112 ÷ (16/3) = 21.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1017,
    "question": "The cost price of two articles is the same. One is sold at a profit of 15% and the other is sold at a profit of 12%. If the difference between their selling prices is $18, what is the cost price of each article?",
    "options": [
      "$400",
      "$600",
      "$300",
      "$200"
    ],
    "correct": 1,
    "answer": "$600",
    "solution": "Difference in profit = 15% − 12% = 3% of CP.\n3% of CP = 18 ⇒ CP = 18 × 100/3 = $600",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1018,
    "question": "A person buys a bag at a 20% discount. If the discount were 30%, the price paid would decrease by ₹150. What is the marked price of the bag?",
    "options": [
      "₹1200",
      "₹1500",
      "₹2100",
      "₹2500"
    ],
    "correct": 1,
    "answer": "₹1500",
    "solution": "Extra 10% discount saves ₹150.\n10% of MP = 150 ⇒ MP = ₹1500",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1019,
    "question": "The marked price of an article is ₹1200. It is sold for ₹768 after two successive discounts of x% each. If instead a single discount of 2x% is applied on the same marked price, what will be the selling price of the article?",
    "options": [
      "₹660",
      "₹700",
      "₹720",
      "₹680"
    ],
    "correct": 2,
    "answer": "₹720",
    "solution": "1200 × (1 − x/100)² = 768 ⇒ (1 − x/100)² = 0.64 ⇒ x = 20\nSingle discount = 40%\nSP = 1200 × 0.6 = ₹720",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1020,
    "question": "A shopkeeper gives a 25% discount on the marked price of a product and still makes a 20% profit, amounting to ₹80. Find the marked price of the product.",
    "options": [
      "₹490",
      "₹720",
      "₹530",
      "₹640"
    ],
    "correct": 3,
    "answer": "₹640",
    "solution": "20% of CP = 80 ⇒ CP = 400, SP = 480\nSP = 75% of MP ⇒ MP = 480 ÷ 0.75 = ₹640",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1021,
    "question": "A vendor sold 18 pens for ₹1,440 and gained a profit of 20%. How many pens must he sell for ₹1,408 to make a profit of 12% (to the nearest integer)?",
    "options": [
      "17",
      "18",
      "19",
      "20"
    ],
    "correct": 2,
    "answer": "19",
    "solution": "CP of 18 pens = 1440 ÷ 1.2 = 1200 ⇒ CP per pen = 200/3\nSP per pen for 12% profit = 200/3 × 1.12 ≈ 74.67\nPens = 1408 ÷ 74.67 ≈ 18.86 ≈ 19",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1022,
    "question": "A trader sells one variety of sugar at ₹36 per kg, incurring a 10% loss, and another variety at ₹48 per kg, incurring a 20% loss. If he mixes the two varieties in equal quantities and sells the mixture at ₹42 per kg, what is his overall profit or loss percentage?",
    "options": [
      "Loss of 16%",
      "Loss of 15%",
      "Profit of 12.5%",
      "Profit of 15%"
    ],
    "correct": 0,
    "answer": "Loss of 16%",
    "solution": "CP₁ = 36 ÷ 0.9 = ₹40, CP₂ = 48 ÷ 0.8 = ₹60\nCP of mixture (equal parts) = ₹50 per kg\nLoss = (50 − 42)/50 × 100 = 16%",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1023,
    "question": "A spice merchant bought 18 kg of Turmeric at ₹320/kg and 28 kg of Coriander at ₹260/kg. He mixed them. Due to market conditions, he had to sell the mixture at ₹290/kg. Calculate the loss or gain.",
    "options": [
      "Loss of ₹240",
      "Profit of ₹240",
      "Loss of ₹480",
      "Profit of ₹300"
    ],
    "correct": 3,
    "answer": "Profit of ₹300",
    "solution": "Cost = 18 × 320 + 28 × 260 = 5,760 + 7,280 = ₹13,040.\nSelling price = 46 × 290 = ₹13,340.\nProfit = ₹300.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1024,
    "question": "A retailer sold three products X, Y, and Z with selling prices in the ratio 3:5:7. He incurred a 12% loss on X, a 40% profit on Y, and broke even on Z. What was his overall profit or loss percentage?",
    "options": [
      "Loss of 7.29%",
      "Profit of 7.29%",
      "Profit of 8.33%",
      "Loss of 8.33%"
    ],
    "correct": 1,
    "answer": "Profit of 7.29%",
    "solution": "Take SPs 3, 5, 7 (total 15).\nCPs: X = 3/0.88 ≈ 3.409, Y = 5/1.4 ≈ 3.571, Z = 7; total ≈ 13.981.\nProfit ≈ 1.019, so profit % ≈ 1.019/13.981 × 100 ≈ 7.29%.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 1025,
    "question": "A supplier buys items at ₹P with a 60% markup. The retailer gets a 25% discount and sells at ₹2.8P. The customer pays ₹19,040 after a 15% discount. What is the original cost P per item?",
    "options": [
      "₹10,000",
      "₹8,000",
      "₹14,000",
      "₹16,000"
    ],
    "correct": 1,
    "answer": "₹8,000",
    "solution": "The retailer's price is ₹2.8P; the customer gets 15% off it.\n2.8P × 0.85 = 2.38P = 19,040.\nP = ₹8,000.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1026,
    "question": "A retailer sells an item for ₹Z with a loss of 12%. He then marks it at 0.9Z and gives a 10% discount. What is the overall loss percentage?",
    "options": [
      "19.6%",
      "28.7%",
      "21.2%",
      "26.4%"
    ],
    "correct": 1,
    "answer": "28.7%",
    "solution": "CP = Z/0.88.\nNew SP = 0.9Z × 0.9 = 0.81Z.\nSP/CP = 0.81 × 0.88 = 0.7128.\nLoss = 1 − 0.7128 = 28.72% ≈ 28.7%.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1027,
    "question": "A merchant incurred a loss of ₹200 on an item. If the loss percentage was 8%, what was the cost price?",
    "options": [
      "₹2,250",
      "₹2,500",
      "₹2,750",
      "₹3,000"
    ],
    "correct": 1,
    "answer": "₹2,500",
    "solution": "8% of CP = 200.\nCP = 200 ÷ 0.08 = ₹2,500.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1028,
    "question": "An item is marked at ₹850. A dealer allows 20% discount and still makes 12% profit. What is the cost price (approximate)?",
    "options": [
      "₹580",
      "₹610",
      "₹607",
      "₹604"
    ],
    "correct": 2,
    "answer": "₹607",
    "solution": "SP = 850 × 0.8 = ₹680.\nCP = 680 ÷ 1.12 ≈ ₹607.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1029,
    "question": "A manufacturer sells goods to a wholesaler at a 20% discount on marked price plus a 5% surcharge. The wholesaler then sells the goods at ₹3,150 more than his cost price, making a profit of 25%. What was the marked price?",
    "options": [
      "₹15,000",
      "₹17,500",
      "₹19,200",
      "₹20,480"
    ],
    "correct": 0,
    "answer": "₹15,000",
    "solution": "Wholesaler's cost = 25% profit base: 3,150 ÷ 0.25 = ₹12,600.\nCost = MP × 0.8 × 1.05 = 0.84 MP.\nMP = 12,600 ÷ 0.84 = ₹15,000.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1030,
    "question": "A trader claims to sell his goods at cost price, but he uses a 950 gm weight for 1 kg. Find his profit percentage.",
    "options": [
      "4 4/19%",
      "2 4/7%",
      "5 5/19%",
      "3 5/19%"
    ],
    "correct": 2,
    "answer": "5 5/19%",
    "solution": "He gains 50 g on every 950 g given.\nProfit % = 50/950 × 100 = 100/19 = 5 5/19%",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1031,
    "question": "The printed price of a TV set is 10,000. After two consecutive discounts, it is sold for 8,100. What is the second discount if the first one is 10%?",
    "options": [
      "8%",
      "10%",
      "12%",
      "20%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "After 10% discount: 10,000 × 0.9 = 9,000\nSecond discount = (9,000 − 8,100)/9,000 × 100 = 10%",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1032,
    "question": "A product is marked at ₹25,000. It is sold at a discount of 10% and then at a further discount such that its final selling price becomes ₹20,250. What is the percentage of the second discount?",
    "options": [
      "12.25%",
      "10%",
      "14.40%",
      "16%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "After 10% discount: 25,000 × 0.9 = 22,500\nSecond discount = (22,500 − 20,250)/22,500 × 100 = 10%",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1033,
    "question": "An article was sold at a 15% loss. If the selling price had been increased by $30.60, a profit of 9% would have been achieved. Determine the selling price required to achieve a 10% profit.",
    "options": [
      "$180.25",
      "$140.25",
      "$250.25",
      "$280.25"
    ],
    "correct": 1,
    "answer": "$140.25",
    "solution": "From −15% to +9% is 24% of CP\n24% of CP = 30.60 → CP = 127.50\nSP for 10% profit = 1.10 × 127.50 = $140.25",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1034,
    "question": "A wholesaler marks up goods by 50% and gives 12% trade discount. Retailer marks up by 20% and offers 8% discount. Customer pays ₹12,216. What is wholesaler's cost price approximately?",
    "options": [
      "₹8,000",
      "₹8,383",
      "₹9,070",
      "₹9,500"
    ],
    "correct": 1,
    "answer": "₹8,383",
    "solution": "Wholesaler's SP = C × 1.5 × 0.88 = 1.32C\nCustomer pays 1.32C × 1.2 × 0.92 = 1.45728C\n1.45728C = 12216 → C ≈ ₹8,383",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1035,
    "question": "One grain is sold for ₹84/kg at 20% profit. Another is sold for ₹72/kg at 20% profit. Mixed in ratio 3:2 and sold at ₹78/kg, what is the profit/loss percentage?",
    "options": [
      "10% profit",
      "15.15% loss",
      "18.18% profit",
      "20% profit"
    ],
    "correct": 2,
    "answer": "18.18% profit",
    "solution": "CP of first = 84 ÷ 1.2 = ₹70; CP of second = 72 ÷ 1.2 = ₹60\nCP of mixture = (3×70 + 2×60)/5 = ₹66/kg\nProfit = (78 − 66)/66 × 100 = 18.18%",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1036,
    "question": "A store sold 3 items with selling prices in ratio 4:5:6. Profit/loss: 25% profit, 15% loss, 20% profit respectively. What is approximate total profit/loss percentage?",
    "options": [
      "6.5% profit",
      "8.52% loss",
      "10% profit",
      "10% loss"
    ],
    "correct": 0,
    "answer": "6.5% profit",
    "solution": "CPs: 4/1.25 = 3.2, 5/0.85 ≈ 5.882, 6/1.2 = 5\nTotal CP ≈ 14.082, total SP = 15\nProfit ≈ 0.918/14.082 × 100 ≈ 6.5%",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 1037,
    "question": "An item is marked at ₹4,000. A discount offer changes from 12% to 18%. How much extra discount does a customer get?",
    "options": [
      "₹240",
      "₹360",
      "₹480",
      "₹600"
    ],
    "correct": 0,
    "answer": "₹240",
    "solution": "Extra discount = (18% − 12%) of 4,000\n= 6% of 4,000 = ₹240",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1038,
    "question": "A shopkeeper sells 8 items for ₹240, but incurs a loss equal to the cost price of 2 items. What is the loss percent?",
    "options": [
      "20%",
      "25%",
      "40%",
      "50%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "Loss on 8 items = CP of 2 items\nLoss% = 2/8 × 100 = 25%",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1039,
    "question": "A shopkeeper marks an item 25% above cost price. He gives 12% discount and makes ₹240 profit. What is the cost price?",
    "options": [
      "₹800",
      "₹1,200",
      "₹2,400",
      "₹1,500"
    ],
    "correct": 2,
    "answer": "₹2,400",
    "solution": "SP = CP × 1.25 × 0.88 = 1.1 × CP\nProfit = 0.1 × CP = 240\nCP = ₹2,400",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1040,
    "question": "A trader marked an article 30% above cost price. He gave two consecutive discounts of 15% and 10%. Loss was ₹220. What is the marked price?",
    "options": [
      "₹52,000",
      "₹52,600",
      "₹53,000",
      "₹53,250"
    ],
    "correct": 0,
    "answer": "₹52,000",
    "solution": "SP = CP × 1.3 × 0.85 × 0.9 = 0.9945 × CP\nLoss = 0.0055 × CP = 220 → CP = 40,000\nMP = 1.3 × 40,000 = ₹52,000",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1041,
    "question": "A merchant bought 150 flowers for ₹600. 18 flowers withered. To earn 25% profit on total cost, selling price per flower?",
    "options": [
      "₹5.26",
      "₹5.56",
      "₹5.68",
      "₹6.25"
    ],
    "correct": 2,
    "answer": "₹5.68",
    "solution": "Required SP = 1.25 × 600 = ₹750\nFlowers left = 150 − 18 = 132\nSP per flower = 750 ÷ 132 ≈ ₹5.68",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1042,
    "question": "A store sells item for ₹W at 20% profit. During sale, marked price becomes ₹1.5W, discount 15%. Profit % during sale?",
    "options": [
      "27.5%",
      "32.5%",
      "42.5%",
      "53%"
    ],
    "correct": 3,
    "answer": "53%",
    "solution": "CP = W/1.2\nSale price = 1.5W × 0.85 = 1.275W\nProfit% = (1.275 × 1.2 − 1) × 100 = 53%",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1043,
    "question": "A prominent global logistics corporation liquidates two surplus GPS tracking modules to a secondary technology buyer. The final sales contract indicates that both modules were sold for exactly Rs.990 each. The corporate accounting ledger reveals that one module yielded a 10% financial profit on its original cost, while the other module resulted in a 10% financial loss. Calculating across the entirety of this dual transaction, what is the corporation's overall net profit or loss percentage?",
    "options": [
      "2% loss",
      "1% profit",
      "0% (No profit, no loss)",
      "1% loss"
    ],
    "correct": 3,
    "answer": "1% loss",
    "solution": "Same SP with x% profit and x% loss always gives a loss of x²/100 %\nLoss = 10²/100 = 1%",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1044,
    "question": "A pen is priced at ₹47. A scheme offers \"Buy 4, Get 1 at 50% off\". What is the effective price per pen?",
    "options": [
      "₹42.30",
      "₹40.30",
      "₹38.30",
      "₹39.30"
    ],
    "correct": 0,
    "answer": "₹42.30",
    "solution": "Cost of 5 pens = 4 × 47 + 23.50 = ₹211.50\nPer pen = 211.50 ÷ 5 = ₹42.30",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1045,
    "question": "Surjeet buys 20 kg of sugar for ₹900. He sells 18 kg of sugar for ₹918. What is the percentage profit made by Surjeet?",
    "options": [
      "13 1/9 %",
      "11 1/9 %",
      "13 1/3 %",
      "11 1/3 %"
    ],
    "correct": 2,
    "answer": "13 1/3 %",
    "solution": "CP per kg = 900/20 = ₹45\nSP per kg = 918/18 = ₹51\nProfit% = 6/45 × 100 = 13 1/3 %",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1046,
    "question": "Two wristwatches were sold for ₹1,980 each. One was sold at a 10% profit and the other at a 10% loss. What was the total loss in the transaction?",
    "options": [
      "₹20",
      "₹40",
      "₹60",
      "₹80"
    ],
    "correct": 1,
    "answer": "₹40",
    "solution": "CP1 = 1980/1.1 = 1800, CP2 = 1980/0.9 = 2200\nTotal CP = 4000, total SP = 3960\nLoss = ₹40",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1047,
    "question": "A shopkeeper allows a 20% discount on the marked price. What should be the marked price of an article costing ₹4000 to earn 25% profit?",
    "options": [
      "₹6250",
      "₹4990",
      "₹7400",
      "₹5870"
    ],
    "correct": 0,
    "answer": "₹6250",
    "solution": "SP = 4000 × 1.25 = 5000\nMP × 0.8 = 5000 → MP = ₹6250",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1048,
    "question": "A shopkeeper earns a profit of ₹60 after giving a discount of 10% on an article. If his profit percentage is 20%, what is the marked price of the article?",
    "options": [
      "₹320",
      "₹440",
      "₹400",
      "₹350"
    ],
    "correct": 2,
    "answer": "₹400",
    "solution": "20% of CP = 60 → CP = 300, SP = 360\nMP × 0.9 = 360 → MP = ₹400",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1049,
    "question": "During a festive sale, a shop advertises a scheme: \"Buy 11 items while paying only for 8.\" Calculate the percentage discount offered in this deal.",
    "options": [
      "32%",
      "27.27%",
      "36.04%",
      "25%"
    ],
    "correct": 1,
    "answer": "27.27%",
    "solution": "Free items = 3 out of 11\nDiscount = 3/11 × 100 ≈ 27.27%",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1050,
    "question": "A manufacturer offers a product to a retailer at a 25% discount on the marked price. An additional shipping charge of 8% is applied. The retailer sells for Rs. 2400 more, earning a 35% profit. What was the original marked price?",
    "options": [
      "Rs. 8,465.60",
      "Rs. 9,127.45",
      "Rs. 10,050.76",
      "Rs. 11,254.90"
    ],
    "correct": 0,
    "answer": "Rs. 8,465.60",
    "solution": "Let marked price = M\nRetailer's cost = 0.75M × 1.08 = 0.81M\nProfit of Rs. 2400 is 35% of cost: 0.35 × 0.81M = 2400\n0.2835M = 2400, so M = 8465.60",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 1051,
    "question": "A trader buys 8 items for the price of 5 items. If he sells each item at a 5% discount on its marked price, what is his profit percentage?",
    "options": [
      "56%",
      "58%",
      "60%",
      "52%"
    ],
    "correct": 3,
    "answer": "52%",
    "solution": "Let marked price of one item = 1\nCost of 8 items = 5\nSelling price of 8 items = 8 × 0.95 = 7.6\nProfit % = (7.6 − 5)/5 × 100 = 52%",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1052,
    "question": "The ratio of profit to the cost price of an item is 3 : 8. What is the ratio of selling price to profit?",
    "options": [
      "11 : 3",
      "9 : 4",
      "7 : 5",
      "12 : 7"
    ],
    "correct": 0,
    "answer": "11 : 3",
    "solution": "Let profit = 3, cost = 8\nSelling price = 8 + 3 = 11\nSP : profit = 11 : 3",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1053,
    "question": "A retailer marked a product 40% above its cost price. She then offered two successive discounts of 12% and 15% to a buyer. If she made a profit of ₹50, at what price did she sell the product?",
    "options": [
      "₹850",
      "₹1109",
      "₹950",
      "₹1020"
    ],
    "correct": 1,
    "answer": "₹1109",
    "solution": "Let cost = C; SP = 1.4 × 0.88 × 0.85 × C = 1.0472C\nProfit = 0.0472C = 50, so C ≈ 1059.3\nSP = 1059.3 + 50 ≈ ₹1109",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1054,
    "question": "A shop sells a watch for ₹ B, incurring a loss of 8%. During a clearance sale, they mark it up to ₹1.3B. At the sale, they offer a discount of 15% on this marked price. What will be the percentage profit or loss during the sale?",
    "options": [
      "3.8% Profit",
      "1.8% Loss",
      "1.6% Profit",
      "3.8% Loss"
    ],
    "correct": 2,
    "answer": "1.6% Profit",
    "solution": "Cost = B/0.92\nSale price = 1.3B × 0.85 = 1.105B\nSP/CP = 1.105 × 0.92 = 1.0166\nProfit ≈ 1.6%",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1055,
    "question": "A shopkeeper buys three types of pens. The first type costs him 6 pens for ₹35, the second 4 pens for ₹24, and the third 12 pens for ₹75. He mixes them in the ratio 4:3:5. If he sells all the pens at 5 for ₹32, what is his approximate gain or loss percentage?",
    "options": [
      "Loss of 6.5%",
      "Profit of 5.8%",
      "Profit of 10.5%",
      "Loss of 8.2%"
    ],
    "correct": 1,
    "answer": "Profit of 5.8%",
    "solution": "Cost per pen: 35/6, 6 and 6.25\nCost of 12 pens (4:3:5) = 23.33 + 18 + 31.25 = ₹72.58\nSP of 12 pens = 12 × 32/5 = ₹76.80\nProfit % = 4.22/72.58 × 100 ≈ 5.8%",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 1056,
    "question": "A retailer bought three different types of bags, B1, B2, and B3. The ratio of their cost prices was 4:5:6. He made a profit of 35% on B1, 18% on B2, but incurred a loss of 15% on B3. What was his approximate percent gain or loss in the entire transaction?",
    "options": [
      "Profit of 12.6%",
      "Loss of 4.8%",
      "Profit of 9.3%",
      "Loss of 6.4%"
    ],
    "correct": 2,
    "answer": "Profit of 9.3%",
    "solution": "Take CPs as 4, 5, 6 (total 15)\nSPs = 4 × 1.35 + 5 × 1.18 + 6 × 0.85 = 5.4 + 5.9 + 5.1 = 16.4\nProfit % = 1.4/15 × 100 ≈ 9.3%",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1057,
    "question": "A wholesale bookseller observes an interesting fact about a particular title of books: the total cost price of 20 copies of that book is exactly equal to the total selling price at which he sells 16 copies of the same book. He wonders what his exact percentage of profit or loss per book is, given that he buys and sells every copy of the book at uniform rates. What is his profit percentage?",
    "options": [
      "20%",
      "30%",
      "25%",
      "16%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "SP of 16 = CP of 20\nProfit on 16 copies = CP of 4 copies\nProfit % = 4/16 × 100 = 25%",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1058,
    "question": "A shopkeeper increases the marked price by 25% above cost and then gives a 20% discount. What is his profit percentage?",
    "options": [
      "0%",
      "2%",
      "3%",
      "5%"
    ],
    "correct": 0,
    "answer": "0%",
    "solution": "SP = CP × 1.25 × 0.80 = CP × 1\nSo there is no profit: 0%",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1059,
    "question": "A fruit vendor sold 3/4 of his apples at a profit of 20% and the rest at a loss of 10%. If he gained Rs. 90 on the whole, find the cost price of all apples.",
    "options": [
      "Rs. 680",
      "Rs. 800",
      "Rs. 750",
      "Rs. 720"
    ],
    "correct": 3,
    "answer": "Rs. 720",
    "solution": "Let total CP = x\nGain = 3/4 × 0.2x − 1/4 × 0.1x = 0.15x − 0.025x = 0.125x\n0.125x = 90, so x = Rs. 720",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1060,
    "question": "A shopkeeper reduces the price from ₹12.75 to ₹9.6. What is the exact discount in rupees?",
    "options": [
      "₹3.05",
      "₹3.15",
      "₹3.25",
      "₹3.1"
    ],
    "correct": 1,
    "answer": "₹3.15",
    "solution": "Discount = 12.75 − 9.60\n= ₹3.15",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1061,
    "question": "A trader marked a jacket 35% above its cost price. He allowed a discount to a customer, resulting in a profit of 20%. What was the rate of discount given by the trader?",
    "options": [
      "11.11%",
      "15%",
      "20%",
      "25%"
    ],
    "correct": 0,
    "answer": "11.11%",
    "solution": "Let CP = 100, so MP = 135 and SP = 120\nDiscount = 15 on 135\nRate = 15/135 × 100 = 11.11%",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1062,
    "question": "A shopkeeper purchased 40 kg of sugar at ₹36 per kg and 30 kg of another variety at ₹48 per kg. He mixed them and sold the mixture at ₹42 per kg. Find his total profit or loss in this transaction.",
    "options": [
      "Profit of ₹120",
      "Loss of ₹60",
      "Profit of ₹60",
      "Loss of ₹120"
    ],
    "correct": 2,
    "answer": "Profit of ₹60",
    "solution": "Cost = 40 × 36 + 30 × 48 = 1440 + 1440 = ₹2880\nSale = 70 × 42 = ₹2940\nProfit = 2940 − 2880 = ₹60",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1063,
    "question": "A camera is sold at an 18% discount on its marked price. This sale leads to a profit of 25% on its cost price. If the profit earned is ₹600, what would have been the selling price if the camera was sold at a 30% discount on its marked price?",
    "options": [
      "₹2,628.85",
      "₹2,560.90",
      "₹2,844.80",
      "₹2,920.50"
    ],
    "correct": 1,
    "answer": "₹2,560.90",
    "solution": "25% of CP = 600, so CP = 2400 and SP = 3000\n0.82 × MP = 3000, so MP ≈ 3658.5\nAt 30% off: 0.7 × 3658.5 ≈ ₹2,561, closest to ₹2,560.90",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1064,
    "question": "A clothing retailer sells a shirt for ₹Q and earns a profit of 25%. For a clearance sale, he marks the same shirt at ₹1.6Q. At the sale, he provides a discount of 15%. What will be the percentage profit during the clearance sale?",
    "options": [
      "68%",
      "70%",
      "72%",
      "75%"
    ],
    "correct": 1,
    "answer": "70%",
    "solution": "CP = Q ÷ 1.25 = 0.8Q\nSale price = 1.6Q × 0.85 = 1.36Q\nProfit = 0.56Q/0.8Q × 100 = 70%",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1065,
    "question": "The marked price of a cycle is ₹8,000. After two successive discounts, it is sold for ₹5,760. If the first discount is 10%, find the second discount rate.",
    "options": [
      "15%",
      "20%",
      "25%",
      "18%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "After 10% discount: 8000 × 0.9 = ₹7,200\nSecond discount = 7200 − 5760 = ₹1,440\nRate = 1440/7200 × 100 = 20%",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1066,
    "question": "A trader bought 40 kg of wheat at ₹25/kg and 30 kg at ₹35/kg. He mixed them and sold the mixture at ₹32/kg. Find his net gain or loss.",
    "options": [
      "Profit of ₹180",
      "Loss of ₹190",
      "Profit of ₹190",
      "Loss of ₹180"
    ],
    "correct": 2,
    "answer": "Profit of ₹190",
    "solution": "Cost = 40 × 25 + 30 × 35 = 1000 + 1050 = ₹2,050\nSale = 70 × 32 = ₹2,240\nProfit = 2240 − 2050 = ₹190",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1067,
    "question": "A retailer marks his goods 40% above the cost price. He allows a discount and still gains 19%. What was the discount percentage?",
    "options": [
      "12%",
      "15%",
      "18%",
      "10%"
    ],
    "correct": 1,
    "answer": "15%",
    "solution": "Let CP = 100, so MP = 140 and SP = 119\nDiscount = 140 − 119 = 21\nDiscount % = 21/140 × 100 = 15%",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1068,
    "question": "A shopkeeper buys 9 pens for the marked price of 8 pens. He sells each pen after allowing a discount of 5% on the marked price. Find his profit percentage.",
    "options": [
      "10%",
      "11.25%",
      "6.875%",
      "15%"
    ],
    "correct": 2,
    "answer": "6.875%",
    "solution": "Let MP of a pen = ₹1; CP of one pen = 8/9\nSP = 0.95\nProfit % = (0.95 ÷ 8/9 − 1) × 100 = (8.55/8 − 1) × 100\n= 6.875%",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1069,
    "question": "A retailer marks up his goods by 60% above the cost price. He allows a discount of 25% on the marked price. If he gives a further cash discount of ₹150 and still earns a profit of 10%, what is the cost price?",
    "options": [
      "₹1,200",
      "₹1,500",
      "₹1,800",
      "₹2,000"
    ],
    "correct": 1,
    "answer": "₹1,500",
    "solution": "Let CP = C; MP = 1.6C\nAfter 25% off: 1.2C\n1.2C − 150 = 1.1C\n0.1C = 150, so C = ₹1,500",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1070,
    "question": "A shopkeeper sells 20 units of an item for ₹1200, thereby gaining the cost price of 4 units. Find his gain percentage.",
    "options": [
      "16.66%",
      "20%",
      "25%",
      "15%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Gain on 20 units = CP of 4 units\nGain % = 4/20 × 100 = 20%",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1071,
    "question": "The marked price of a microwave is ₹15,000. It is sold after two successive discounts. If the second discount is 10% and the final selling price is ₹10,800, find the first discount percentage.",
    "options": [
      "15%",
      "20%",
      "18%",
      "25%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Price before second discount = 10800 ÷ 0.9 = ₹12,000\nFirst discount = 15000 − 12000 = ₹3,000\nRate = 3000/15000 × 100 = 20%",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1072,
    "question": "A dealer mixes two types of tea—one costing ₹120 per kg and the other ₹150 per kg, in the ratio 2 : 3. If he sells the blend at ₹151.80 per kg, find his profit or loss percent.",
    "options": [
      "10% Gain",
      "12% Loss",
      "10% Loss",
      "15% Gain"
    ],
    "correct": 0,
    "answer": "10% Gain",
    "solution": "Cost per kg = (2 × 120 + 3 × 150)/5 = 690/5 = ₹138\nGain = 151.80 − 138 = ₹13.80\nGain % = 13.8/138 × 100 = 10%",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1073,
    "question": "A retailer buys a gadget for ₹1200. He offers a 15% discount on the marked price. If the marked price is set at ₹1500, what is his overall profit or loss percentage?",
    "options": [
      "5.25% Profit",
      "6.25% Profit",
      "4.5% Loss",
      "8% Profit"
    ],
    "correct": 1,
    "answer": "6.25% Profit",
    "solution": "SP = 1500 × 0.85 = ₹1275.\nProfit = 1275 − 1200 = ₹75.\nProfit % = 75/1200 × 100 = 6.25%.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1074,
    "question": "A shopkeeper marked a shirt at ₹1500. He sold it after allowing a 10% discount. If his profit on the sale was 25%, what was the cost price of the shirt?",
    "options": [
      "₹1050",
      "₹1100",
      "₹1080",
      "₹1120"
    ],
    "correct": 2,
    "answer": "₹1080",
    "solution": "SP = 1500 × 0.9 = ₹1350.\nCP = 1350 ÷ 1.25 = ₹1080.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1075,
    "question": "A product is sold at a 25% discount on its marked price. This transaction results in a profit of 20% on its cost price. If the profit earned is ₹240, what would have been the selling price if the product was sold at a 10% discount on its marked price?",
    "options": [
      "₹1728",
      "₹1850",
      "₹1920",
      "₹1640"
    ],
    "correct": 0,
    "answer": "₹1728",
    "solution": "20% of CP = 240 → CP = ₹1200, SP = ₹1440.\n0.75 × MP = 1440 → MP = ₹1920.\nAt 10% discount: 0.9 × 1920 = ₹1728.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1076,
    "question": "A bookseller purchases 10 notebooks at the marked price of 8 notebooks from a distributor. If he then sells these notebooks to customers, offering a discount of 10% on the marked price, what is his profit percentage?",
    "options": [
      "10%",
      "20%",
      "15%",
      "12.5%"
    ],
    "correct": 3,
    "answer": "12.5%",
    "solution": "Let MP of one notebook = ₹10; cost of 10 = ₹80\nSP of 10 = 10 × 9 = ₹90\nProfit % = 10/80 × 100 = 12.5%",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1077,
    "question": "A trader marked a product 50% above its cost price. He provided two successive discounts of 20% and 5%. If he earned a profit of ₹280, what was the cost price of the product?",
    "options": [
      "₹2000",
      "₹2500",
      "₹1800",
      "₹2200"
    ],
    "correct": 0,
    "answer": "₹2000",
    "solution": "Let CP = C; MP = 1.5C\nSP = 1.5C × 0.8 × 0.95 = 1.14C\nProfit = 0.14C = 280\nC = ₹2000",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1078,
    "question": "A watch is listed at ₹1200. After two successive discounts, it is sold for ₹816. If the first discount offered was 20%, what was the second discount percentage?",
    "options": [
      "18%",
      "12%",
      "15%",
      "25%"
    ],
    "correct": 2,
    "answer": "15%",
    "solution": "After 20% off: 1200 × 0.8 = ₹960\nSecond discount = 960 − 816 = ₹144\nRate = 144/960 × 100 = 15%",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1079,
    "question": "A refrigerator is priced at ₹45,000. A customer gets a discount of ₹5,000 on it. After the discount, the customer buys a voltage stabilizer for ₹2,000 at a 15% discount. What is the total amount the customer spends on both items?",
    "options": [
      "₹42,000",
      "₹41,500",
      "₹42,700",
      "₹41,700"
    ],
    "correct": 3,
    "answer": "₹41,700",
    "solution": "Refrigerator = 45000 − 5000 = ₹40,000.\nStabilizer = 2000 × 0.85 = ₹1,700.\nTotal = 40000 + 1700 = ₹41,700.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1080,
    "question": "A shopkeeper mixes two types of pulses – one costing ₹80 per kg and the other costing ₹120 per kg, in the ratio 3 : 2. If he sells the mixture at ₹105.60 per kg, find his profit or loss percent.",
    "options": [
      "10% Profit",
      "10% Loss",
      "12% Profit",
      "12% Loss"
    ],
    "correct": 0,
    "answer": "10% Profit",
    "solution": "Cost of mixture = (3 × 80 + 2 × 120) ÷ 5 = 480 ÷ 5 = ₹96 per kg\nProfit = 105.60 − 96 = ₹9.60\nProfit % = 9.60 ÷ 96 × 100 = 10%",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1081,
    "question": "A laptop, originally priced at ₹40,000, is sold after two successive discounts of 15% and 10%. Find the final selling price.",
    "options": [
      "₹30,600",
      "₹31,200",
      "₹34,000",
      "₹30,000"
    ],
    "correct": 0,
    "answer": "₹30,600",
    "solution": "After 15% off: 40000 × 0.85 = 34000\nAfter 10% off: 34000 × 0.90 = ₹30,600",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1082,
    "question": "A dealer marks his goods 30% above the cost price and then allows a discount. If he still makes a profit of 4% on the cost price, what was the discount percentage?",
    "options": [
      "10%",
      "15%",
      "20%",
      "26%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Let CP = 100, so MP = 130 and SP = 104\nDiscount = 130 − 104 = 26\nDiscount % = 26 ÷ 130 × 100 = 20%",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1083,
    "question": "A shopkeeper marked an item 50% above the cost price and gave a 10% discount on the marked price. If the final selling price was ₹540, find the cost price.",
    "options": [
      "₹350",
      "₹400",
      "₹450",
      "₹380"
    ],
    "correct": 1,
    "answer": "₹400",
    "solution": "SP = CP × 1.5 × 0.9 = 1.35 × CP\nCP = 540 ÷ 1.35 = ₹400",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1084,
    "question": "A dealer buys an article at a discount of 25% on its list price and marks it at 35% above the list price. If he allows a discount of 20% on the new marked price, find his profit percent.",
    "options": [
      "44%",
      "34%",
      "36%",
      "42%"
    ],
    "correct": 0,
    "answer": "44%",
    "solution": "Let list price = 100, so CP = 75\nMarked price = 135, SP = 135 × 0.8 = 108\nProfit = 33, profit% = 33/75 × 100 = 44%",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1085,
    "question": "Arvind bought an article for ₹x. He sold it to Biru at a loss of 20%. Biru spent ₹140 on its transportation and sold it to Minu at a profit of 46%. If Minu bought it for ₹1,752, then what is the value of x?",
    "options": [
      "1,356",
      "1,357",
      "1,344",
      "1,325"
    ],
    "correct": 3,
    "answer": "1,325",
    "solution": "Biru's total cost = 1752 ÷ 1.46 = 1200\nBiru paid Arvind 1200 − 140 = 1060\n0.8x = 1060, so x = 1325",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1086,
    "question": "The cost price of two articles, A and B, is in the ratio 4 : 5. Article A is sold at a profit of 20% and Article B is sold at a loss of 10%. If the difference between their selling prices is ₹560, find the total cost price of both articles.",
    "options": [
      "₹16,500",
      "₹16,800",
      "₹18,200",
      "₹12,700"
    ],
    "correct": 1,
    "answer": "₹16,800",
    "solution": "Let CPs be 4x and 5x.\nSPs: 4x × 1.2 = 4.8x and 5x × 0.9 = 4.5x\n0.3x = 560 → x = 5600/3\nTotal CP = 9x = ₹16,800",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1087,
    "question": "If the selling price of an article is tripled, the profit becomes five times the original profit. Find the original profit percentage.",
    "options": [
      "80%",
      "100%",
      "60%",
      "90%"
    ],
    "correct": 1,
    "answer": "100%",
    "solution": "Let CP = C, SP = S.\n3S − C = 5(S − C) → 4C = 2S → S = 2C\nProfit = C, so profit% = 100%",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1088,
    "question": "An item is sold at 25% profit. If the cost price decreases by 10% and the selling price also decreases by 10%, the new profit percentage will be:",
    "options": [
      "45%",
      "25%",
      "35%",
      "65%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "Let CP = 100, SP = 125.\nNew CP = 90, new SP = 112.5\nProfit = 22.5/90 × 100 = 25%",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1089,
    "question": "A trader marked an article 50% above its cost price. He then allowed a discount of 10% on the marked price. If the selling price of the article was ₹810, what was its cost price?",
    "options": [
      "₹500",
      "₹600",
      "₹700",
      "₹800"
    ],
    "correct": 1,
    "answer": "₹600",
    "solution": "SP = CP × 1.5 × 0.9 = 1.35 × CP\nCP = 810 ÷ 1.35 = ₹600",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1090,
    "question": "A T-shaped floor is made of two rectangles (10 m × 4 m and 6 m × 5 m). Tiles cost ₹500/m², but a 15% discount is given if more than 60 m² is tiled. What is the total cost after discount?",
    "options": [
      "₹29,750",
      "₹30,500",
      "₹31,250",
      "₹35,000"
    ],
    "correct": 0,
    "answer": "₹29,750",
    "solution": "Area = 40 + 30 = 70 m², which is above 60 m².\nCost before discount = 70 × 500 = ₹35,000.\nAfter 15% discount = 35000 × 0.85 = ₹29,750.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1091,
    "question": "A software company developed 1000 licenses for a new application at a total cost of ₹5,000,000. They provided 100 licenses free to their top beta testers. For the remaining licenses, they offered a 20% discount on the market price of ₹8000 per license. Additionally, they gave 1 license free for every 8 licenses bought. If all 1000 licenses were distributed, what is the company's overall gain or loss percentage?",
    "options": [
      "2.4% profit",
      "3.2% profit",
      "2.4% loss",
      "4.0% profit"
    ],
    "correct": 0,
    "answer": "2.4% profit",
    "solution": "Selling price per license = 8000 × 0.8 = ₹6400.\nOf the remaining 900, every 9 contain 8 paid, so 800 are paid.\nRevenue = 800 × 6400 = ₹5,120,000.\nProfit = 120000/5000000 × 100 = 2.4% profit.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 1092,
    "question": "A businessman invests Rs. 60,000 in buying items and spends Rs. 4,000 on transportation and Rs. 2,000 on storage. If he sells the items for Rs. 74,250, what is the profit or loss percentage?",
    "options": [
      "10.5% profit",
      "12.5% loss",
      "12.5% profit",
      "15.0% profit"
    ],
    "correct": 2,
    "answer": "12.5% profit",
    "solution": "Total cost = 60000 + 4000 + 2000 = Rs. 66,000.\nProfit = 74250 − 66000 = Rs. 8,250.\nProfit % = 8250/66000 × 100 = 12.5% profit.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1093,
    "question": "A factory manufactured 4000 electronic gadgets at a total cost of ₹200,000. They gave away 400 gadgets for free as part of a promotional campaign. For the remaining items, they offered a 20% discount on the market price of ₹100 per gadget. Additionally, they introduced a scheme giving one gadget free with every 8 gadgets bought. If all 4000 gadgets were distributed, what is their overall gain or loss percentage?",
    "options": [
      "28% profit",
      "25% profit",
      "28% loss",
      "25% loss"
    ],
    "correct": 0,
    "answer": "28% profit",
    "solution": "Remaining after promotion = 4000 − 400 = 3600\nWith 1 free per 8 bought, every 9 gadgets bring payment for 8: sold = 3600 × 8/9 = 3200\nSelling price each = 100 × 0.8 = ₹80, revenue = 3200 × 80 = ₹256,000\nProfit = 56,000/200,000 × 100 = 28%",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 1094,
    "question": "A person invested in two items – one gave a 15% profit and the other a 10% loss. If the total investment was Rs. 8,000 and the net result was a Rs. 200 profit, what was the investment in the profit-making item?",
    "options": [
      "Rs. 3,000",
      "Rs. 4,000",
      "Rs. 4,500",
      "Rs. 5,000"
    ],
    "correct": 1,
    "answer": "Rs. 4,000",
    "solution": "Let profit item = x, loss item = 8000 − x\n0.15x − 0.10(8000 − x) = 200\n0.25x − 800 = 200, so x = Rs. 4,000",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1095,
    "question": "A manufacturer sells an item to a distributor at a profit of 10%. The distributor sells it to a shopkeeper at 20% profit. The shopkeeper marks it up by 25% and gives no discount. If the final price is Rs. 1,650, find the original cost for the manufacturer.",
    "options": [
      "Rs. 1,000",
      "Rs. 1,100",
      "Rs. 1,200",
      "Rs. 1,050"
    ],
    "correct": 0,
    "answer": "Rs. 1,000",
    "solution": "Cost × 1.1 × 1.2 × 1.25 = 1650\nCost × 1.65 = 1650\nCost = Rs. 1,000",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1096,
    "question": "A shopkeeper gains 25% by selling an item at a 37.5% discount on its marked price. If the cost price increases by 20% and the shopkeeper wishes to maintain the same profit percentage, what discount should he offer?",
    "options": [
      "24%",
      "25%",
      "23%",
      "22%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "SP = 0.625M = 1.25C, so C = 0.5M.\nNew CP = 1.2 × 0.5M = 0.6M; new SP = 1.25 × 0.6M = 0.75M.\nDiscount = 25%.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1097,
    "question": "A man buys a set of 4 identical items at a total cost of Rs. 8,000. He sells them at Rs. 2,200, Rs. 2,000, Rs. 1,900, and Rs. 1,800, respectively. What is the overall profit or loss?",
    "options": [
      "Rs. 100 profit",
      "Rs. 200 loss",
      "Rs. 200 profit",
      "Rs. 100 loss"
    ],
    "correct": 3,
    "answer": "Rs. 100 loss",
    "solution": "Total SP = 2200 + 2000 + 1900 + 1800 = 7900.\nCP = 8000.\nLoss = 8000 − 7900 = Rs. 100.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1098,
    "question": "A furniture dealer marks a table 50% above cost and offers a discount of 20%, plus an additional instant discount of Rs. 400 on the final selling price. If he still makes a 12% profit, what is the cost price?",
    "options": [
      "Rs. 4500",
      "Rs. 5000",
      "Rs. 5500",
      "Rs. 6000"
    ],
    "correct": 1,
    "answer": "Rs. 5000",
    "solution": "Let CP = x. MP = 1.5x; after 20% off = 1.2x.\nSP = 1.2x − 400 = 1.12x.\n0.08x = 400 → x = Rs. 5000.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1099,
    "question": "A person bought a scooter at a discount of 20% on the marked price. He spent Rs. 600 on repairs and sold it for Rs. 7,200, gaining 20%. What was the marked price?",
    "options": [
      "Rs. 6,500",
      "Rs. 7,000",
      "Rs. 6,750",
      "Rs. 7,250"
    ],
    "correct": 2,
    "answer": "Rs. 6,750",
    "solution": "Total cost = 7200 ÷ 1.2 = 6000.\nPurchase price = 6000 − 600 = 5400.\n0.8 × MP = 5400 → MP = Rs. 6,750.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1100,
    "question": "Arvind bought an article for ₹x. He sold it to Biru at a loss of 10%. Biru spent ₹135 on its transportation and sold it to Minu at a profit of 50%. If Minu bought it for ₹1,728, then what is the value of x?",
    "options": [
      "1,130",
      "1,140",
      "1,080",
      "1,150"
    ],
    "correct": 0,
    "answer": "1,130",
    "solution": "Biru's total cost = 1728 ÷ 1.5 = 1152\nBiru paid Arvind 1152 − 135 = 1017\n0.9x = 1017, so x = 1130",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1101,
    "question": "The marked price of a cooker is same at four shops I, II, III and IV. Shop I allows two successive discounts of 74% and 72%, shop II allows successive discounts of 12% and 70%, shop III allows successive discounts of 51% and 92% and shop IV allows successive discounts of 29%, 78% and 56% on the marked price of the cooker. Which shop is selling the cooker at the lowest price?",
    "options": [
      "III",
      "IV",
      "I",
      "II"
    ],
    "correct": 0,
    "answer": "III",
    "solution": "Price as a fraction of MP:\nI: 0.26 × 0.28 = 0.0728\nII: 0.88 × 0.30 = 0.264\nIII: 0.49 × 0.08 = 0.0392\nIV: 0.71 × 0.22 × 0.44 ≈ 0.0687\nLowest is shop III",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1102,
    "question": "By selling a toy at a certain price, a merchant gains 10%. If he increases the price by Rs. 4, his gain becomes 12.5%. Find the cost price of the toy.",
    "options": [
      "₹180",
      "₹140",
      "₹160",
      "₹120"
    ],
    "correct": 2,
    "answer": "₹160",
    "solution": "Extra gain = 12.5% − 10% = 2.5% of CP\n2.5% of CP = 4\nCP = 4 × 40 = ₹160",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1103,
    "question": "A trader sells a cabinet at a profit of 15%. If he had purchased it for 20% less and sold it for ₹40 less, he would have gained 30%. Calculate the approximate cost price.",
    "options": [
      "₹545",
      "₹364",
      "₹234",
      "₹654"
    ],
    "correct": 1,
    "answer": "₹364",
    "solution": "Let CP = x, so SP = 1.15x.\nNew CP = 0.8x, new SP = 1.3 × 0.8x = 1.04x.\n1.15x − 40 = 1.04x → 0.11x = 40.\nx ≈ ₹364.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1104,
    "question": "An item is marked at 80% above its cost price. If it is sold at a 30% discount, what is the profit percentage?",
    "options": [
      "22%",
      "26%",
      "30%",
      "32%"
    ],
    "correct": 1,
    "answer": "26%",
    "solution": "Take CP = 100, so MP = 180.\nSP = 180 × 0.7 = 126.\nProfit = 26%.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1105,
    "question": "A merchant prices an item such that after offering two successive discounts of x% and 2x% on the marked price, they secure a net profit percentage equal to x% of the cost price. If the ratio of the marked price to the cost price is exactly 5 : 2, what is the value of x?",
    "options": [
      "25%",
      "20%",
      "40%",
      "16%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Take CP = 2, MP = 5. SP = 5(1 − x)(1 − 2x) = 2(1 + x), with x as a decimal.\nTry x = 0.2: 5 × 0.8 × 0.6 = 2.4 and 2 × 1.2 = 2.4. ✓\nSo x = 20%.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 1106,
    "question": "A seller offers a 30% discount on an item whose cost price is Rs. 840. Despite the discount, the seller earns a profit of 10%. What must be the marked price?",
    "options": [
      "Rs. 1,200",
      "Rs. 1,320",
      "Rs. 1,400",
      "Rs. 1,500"
    ],
    "correct": 1,
    "answer": "Rs. 1,320",
    "solution": "SP = 840 × 1.10 = Rs. 924\nSP = 70% of MP\nMP = 924 ÷ 0.7 = Rs. 1,320",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1107,
    "question": "An electronics retailer orders 200 wireless headphones at a cost of ₹500 each. The owner plans to price them so that selling only 160 headphones would guarantee a 30% profit on the total investment. However, due to high demand, 180 headphones are sold. If the remaining headphones have no resale value, calculate the store's actual profit percentage on the total investment.",
    "options": [
      "46.25%",
      "45.5%",
      "48.2%",
      "42.5%"
    ],
    "correct": 0,
    "answer": "46.25%",
    "solution": "Investment = 200 × 500 = ₹1,00,000\nTarget revenue = ₹1,30,000 from 160 units, so price = ₹812.50\nRevenue from 180 = 180 × 812.5 = ₹1,46,250\nProfit = 46250/100000 = 46.25%",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1108,
    "question": "If the selling price of an item is increased by 25% and the profit also increases from 20% to 30%, what is the percentage increase in the cost price?",
    "options": [
      "4.5%",
      "5.6%",
      "10.28%",
      "15.38%"
    ],
    "correct": 3,
    "answer": "15.38%",
    "solution": "Let old CP = 100, so old SP = 120.\nNew SP = 120 × 1.25 = 150.\nNew profit is 30%, so new CP = 150 ÷ 1.3 = 115.38.\nIncrease in CP = 15.38%.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1109,
    "question": "A computer is sold at Rs. 7650 after applying a 15% discount. What was its market price?",
    "options": [
      "Rs. 8500",
      "Rs. 8800",
      "Rs. 9000",
      "Rs. 9500"
    ],
    "correct": 2,
    "answer": "Rs. 9000",
    "solution": "SP = 85% of MP.\nMP = 7650 ÷ 0.85 = Rs. 9000.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1110,
    "question": "A store announces a festive deal: \"Get 30% off on purchases above Rs. 10,000, and an additional Rs. 1,000 off if the total after discount exceeds Rs. 15,000.\" A customer buys items worth Rs. 25,000. How much does the customer finally pay?",
    "options": [
      "Rs. 16,500",
      "Rs. 17,500",
      "Rs. 16,000",
      "Rs. 17,000"
    ],
    "correct": 0,
    "answer": "Rs. 16,500",
    "solution": "After 30% off: 25,000 × 0.7 = Rs. 17,500.\nThis exceeds Rs. 15,000, so a further Rs. 1,000 is taken off.\nFinal payment = Rs. 16,500.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1111,
    "question": "A wholesaler offers a bulk order deal where a 10% discount is applied to orders above Rs. 15,000, and a 5% additional seasonal discount is available. What is the effective price paid for an order worth Rs. 20,000?",
    "options": [
      "Rs. 17,100",
      "Rs. 17,500",
      "Rs. 17,000",
      "Rs. 16,800"
    ],
    "correct": 0,
    "answer": "Rs. 17,100",
    "solution": "After 10% off: 20,000 × 0.9 = 18,000.\nAfter a further 5% off: 18,000 × 0.95 = Rs. 17,100.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1112,
    "question": "By selling an article at 23/40 of its selling price, a shopkeeper loses 8%. If it is sold at 90% of its original selling price, then the profit percentage is:",
    "options": [
      "35%",
      "38%",
      "40%",
      "44%"
    ],
    "correct": 3,
    "answer": "44%",
    "solution": "(23/40) × SP = 0.92 × CP\nSP = 0.92 × 40/23 × CP = 1.6 CP\n90% of SP = 1.44 CP\nProfit = 44%",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1113,
    "question": "A vendor buys 22 laptop bags for ₹43,670 and sells them at 20 for ₹39,760. How many laptop bags should be bought and sold at this rate, to earn a total profit of ₹1,227?",
    "options": [
      "397",
      "388",
      "417",
      "409"
    ],
    "correct": 3,
    "answer": "409",
    "solution": "CP per bag = 43670 ÷ 22 = ₹1,985\nSP per bag = 39760 ÷ 20 = ₹1,988\nProfit per bag = ₹3\nBags = 1227 ÷ 3 = 409",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1114,
    "question": "A shopkeeper marks an article's price 30% above its cost price. He then offers a 10% discount on the marked price when selling it. What is his overall profit percentage?",
    "options": [
      "19%",
      "20%",
      "17%",
      "22%"
    ],
    "correct": 2,
    "answer": "17%",
    "solution": "Take CP = 100; MP = 130\nSP = 130 × 0.9 = 117\nProfit = 17%",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1115,
    "question": "A trader gave a 20% discount on the market price but still earned a 10% profit. What percentage was the market price above the cost price?",
    "options": [
      "25.5%",
      "35%",
      "37.5%",
      "40%"
    ],
    "correct": 2,
    "answer": "37.5%",
    "solution": "Let CP = 100, so SP = 110\n0.8 × MP = 110 ⇒ MP = 137.5\nMP is 37.5% above CP",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1116,
    "question": "A combo offer says, \"Buy 2 shirts at Rs. 1200 each, get a third shirt free.\" What is the effective price per shirt?",
    "options": [
      "Rs. 850",
      "Rs. 800",
      "Rs. 1000",
      "Rs. 900"
    ],
    "correct": 1,
    "answer": "Rs. 800",
    "solution": "Amount paid = 2 × 1200 = Rs. 2400 for 3 shirts\nEffective price = 2400 ÷ 3 = Rs. 800",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1117,
    "question": "A wholesaler marks up a batch of 100 identical clocks by 80% on cost and offers a trade discount of 25% to retailers. A retailer purchases all the clocks and spends Rs. 48,000. What is the cost price per clock for the wholesaler?",
    "options": [
      "Rs. 355.56",
      "Rs. 426.56",
      "Rs. 385.56",
      "Rs. 435.56"
    ],
    "correct": 0,
    "answer": "Rs. 355.56",
    "solution": "Let cost per clock = C\nSelling price = C × 1.8 × 0.75 = 1.35C\n100 × 1.35C = 48,000 ⇒ C = 48,000 ÷ 135\nC ≈ Rs. 355.56",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1118,
    "question": "A dealer sells a packet of cookies at Rs. 120 after giving a 25% discount on the marked price. If the profit earned is 20%, find the cost price.",
    "options": [
      "Rs. 96",
      "Rs. 90",
      "Rs. 100",
      "Rs. 80"
    ],
    "correct": 2,
    "answer": "Rs. 100",
    "solution": "Selling price = Rs. 120 with 20% profit\nCost price = 120 ÷ 1.2 = Rs. 100",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1119,
    "question": "A shopkeeper bought 100 pens at Rs 10 each. He sold 60 pens at 20% profit and the rest at 10% loss. What is the overall profit or loss percentage?",
    "options": [
      "2% profit",
      "1% loss",
      "3% loss",
      "8% profit"
    ],
    "correct": 3,
    "answer": "8% profit",
    "solution": "Cost = 100 × 10 = Rs. 1000\n60 pens at Rs. 12 = 720; 40 pens at Rs. 9 = 360\nSale = 1080 ⇒ profit = 80\nProfit % = 80/1000 = 8%",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1120,
    "question": "A seller gives a 20% discount and charges 18% GST on the discounted price. On a Rs. 2000 item, how much is payable?",
    "options": [
      "Rs. 1888",
      "Rs. 1892",
      "Rs. 1896",
      "Rs. 1900"
    ],
    "correct": 0,
    "answer": "Rs. 1888",
    "solution": "Discounted price = 2000 × 0.8 = 1600\nWith GST = 1600 × 1.18 = Rs. 1888",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1121,
    "question": "A shopkeeper offers a festival deal, \"Flat Rs. 150 off on every purchase above Rs. 1000.\" What is the effective discount percentage if a buyer purchases an item marked Rs. 1200?",
    "options": [
      "12.5%",
      "15.5%",
      "10.25%",
      "11.25%"
    ],
    "correct": 0,
    "answer": "12.5%",
    "solution": "Discount = 150 on 1200\nDiscount % = 150/1200 × 100 = 12.5%",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1122,
    "question": "If the price tag of a microwave is Rs. 5000 and the shopkeeper offers a discount of 18%, what is the selling price?",
    "options": [
      "Rs. 4100",
      "Rs. 4200",
      "Rs. 4300",
      "Rs. 4500"
    ],
    "correct": 0,
    "answer": "Rs. 4100",
    "solution": "Discount = 18% of 5000 = 900\nSelling price = 5000 − 900 = Rs. 4100",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1123,
    "question": "A man buys 8 shirts for Rs. 4,000 and sells 6 of them for Rs. 3,900. If he discards the remaining 2 shirts, what is his overall gain or loss?",
    "options": [
      "Rs. 100 loss",
      "Rs. 50 loss",
      "Rs. 100 profit",
      "Rs. 50 profit"
    ],
    "correct": 0,
    "answer": "Rs. 100 loss",
    "solution": "Total cost = Rs. 4,000\nTotal revenue = Rs. 3,900\nLoss = 4000 − 3900 = Rs. 100",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1124,
    "question": "A departmental store marked up the price of an electronic gadget by 60% above its cost price. During a clearance sale, it offered two successive discounts of 25% and 10%. If the final selling price was Rs. 2,430, what was the cost price of the gadget?",
    "options": [
      "Rs. 2,000",
      "Rs. 2,250",
      "Rs. 2,180",
      "Rs. 2,400"
    ],
    "correct": 1,
    "answer": "Rs. 2,250",
    "solution": "SP = CP × 1.6 × 0.75 × 0.9 = 1.08 × CP\nCP = 2430 ÷ 1.08 = Rs. 2,250",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1125,
    "question": "If the selling price of an article is 90% of its marked price and the cost price is 80% of the marked price, what is the profit percentage?",
    "options": [
      "10%",
      "12.5%",
      "15%",
      "20.5%"
    ],
    "correct": 1,
    "answer": "12.5%",
    "solution": "Take MP = 100: SP = 90, CP = 80\nProfit = 10, profit % = 10/80 × 100 = 12.5%",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1126,
    "question": "A shopkeeper sells two shirts at Rs. 500 each. On one, he gains 25%, and on the other, he loses 25%. What is his net gain or loss?",
    "options": [
      "Rs. 31.25 loss",
      "Rs. 31.25 gain",
      "Rs. 66.67 gain",
      "Rs. 66.67 loss"
    ],
    "correct": 3,
    "answer": "Rs. 66.67 loss",
    "solution": "CP of first = 500/1.25 = 400\nCP of second = 500/0.75 ≈ 666.67\nTotal CP ≈ 1066.67, total SP = 1000\nLoss ≈ Rs. 66.67",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1127,
    "question": "A bookshop advertises: \"Buy 4 books and get the 5th at 50% discount.\" If the marked price of each book is Rs. 480 and all books are priced the same, what is the effective percentage discount the customer receives on the total purchase?",
    "options": [
      "5%",
      "10%",
      "15%",
      "20%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "Marked price of 5 books = 5 × 480 = 2400\nDiscount = 50% of 480 = 240\nEffective discount = 240/2400 × 100 = 10%",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1128,
    "question": "A buyer gets two successive discounts of 20% and 10% on a Rs. 1000 item. What is the price paid?",
    "options": [
      "Rs. 700",
      "Rs. 720",
      "Rs. 740",
      "Rs. 750"
    ],
    "correct": 1,
    "answer": "Rs. 720",
    "solution": "After 20% off: 1000 × 0.8 = 800\nAfter 10% off: 800 × 0.9 = Rs. 720",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1129,
    "question": "A store offers a \"25% off\" discount but charges 5% VAT on the discounted price. If the marked price is Rs. 1600, what is the final amount paid?",
    "options": [
      "Rs. 1200",
      "Rs. 1260",
      "Rs. 1275",
      "Rs. 1320"
    ],
    "correct": 1,
    "answer": "Rs. 1260",
    "solution": "Discounted price = 1600 × 0.75 = 1200\nWith 5% VAT = 1200 × 1.05 = Rs. 1260",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1130,
    "question": "A man buys a shirt at a discount of 15%. If he had received a discount of 25%, he would have paid ₹200 less. What is the marked price of the shirt?",
    "options": [
      "₹1500",
      "₹1700",
      "₹2000",
      "₹2800"
    ],
    "correct": 2,
    "answer": "₹2000",
    "solution": "Extra discount = 25% − 15% = 10% of marked price\n10% of MP = ₹200\nMP = ₹2000",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1131,
    "question": "A dealer sold two sets of headphones for ₹990 each. On one he gained 10% and on the other he lost 10%. Find the total loss or gain percentage.",
    "options": [
      "1% gain",
      "1% loss",
      "2% loss",
      "No loss or gain"
    ],
    "correct": 1,
    "answer": "1% loss",
    "solution": "Same selling price with equal gain and loss % always gives a loss\nLoss % = (10)²/100 = 1%",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1132,
    "question": "A laptop has a marked price of ₹80,000. It is sold after giving successive discounts of 15%, 20% and 10%. Find the selling price.",
    "options": [
      "₹54,400",
      "₹47,620",
      "₹50,240",
      "₹48,960"
    ],
    "correct": 3,
    "answer": "₹48,960",
    "solution": "SP = 80000 × 0.85 × 0.80 × 0.90\n= 68000 × 0.72 = ₹48,960",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1133,
    "question": "A shopkeeper marks the price of an article 25% above its cost price. He gives a discount of 10% on the marked price. Find his profit percentage.",
    "options": [
      "10.5%",
      "15%",
      "12.5%",
      "17%"
    ],
    "correct": 2,
    "answer": "12.5%",
    "solution": "Let CP = 100; MP = 125\nSP = 125 × 0.9 = 112.5\nProfit = 12.5%",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1134,
    "question": "By selling an article for ₹720, a person incurs a loss of 10%. At what price should he sell it to gain 5%?",
    "options": [
      "₹750",
      "₹640",
      "₹840",
      "₹650"
    ],
    "correct": 2,
    "answer": "₹840",
    "solution": "CP = 720 ÷ 0.9 = ₹800\nSP for 5% gain = 800 × 1.05 = ₹840",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1135,
    "question": "A shopkeeper marks his goods 40% above the cost price and offers a 15% discount on the marked price. Find the actual profit percentage.",
    "options": [
      "15%",
      "27%",
      "23%",
      "19%"
    ],
    "correct": 3,
    "answer": "19%",
    "solution": "Let CP = 100; MP = 140\nSP = 140 × 0.85 = 119\nProfit = 19%",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1136,
    "question": "A shopkeeper makes 15% profit by selling a book at a certain price. If he charges ₹12 more, he would gain 20%. What was the original selling price of the book?",
    "options": [
      "₹296",
      "₹250",
      "₹280",
      "₹276"
    ],
    "correct": 3,
    "answer": "₹276",
    "solution": "Extra 5% of CP = ₹12, so CP = ₹240\nOriginal SP = 1.15 × 240 = ₹276",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1137,
    "question": "A shopkeeper marks up his goods by 60%. He sells 25% of the stock at the marked price, 50% of the stock at a 20% discount on the marked price, and the remaining stock at a 50% discount on the marked price. Find his overall profit percentage.",
    "options": [
      "28%",
      "24%",
      "32%",
      "45%"
    ],
    "correct": 1,
    "answer": "24%",
    "solution": "Let CP = 100, MP = 160\nRevenue = 0.25 × 160 + 0.5 × 128 + 0.25 × 80 = 40 + 64 + 20 = 124\nProfit = 24%",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1138,
    "question": "A shopkeeper marks an article 35% above its cost price. If he sells it after allowing a discount of 15%, what is his gain percentage?",
    "options": [
      "18.35%",
      "16.25%",
      "14.75%",
      "19.55%"
    ],
    "correct": 2,
    "answer": "14.75%",
    "solution": "Let CP = 100; MP = 135\nSP = 135 × 0.85 = 114.75\nGain = 14.75%",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1139,
    "question": "A shopkeeper gains 25% after allowing a 20% discount on the marked price. By what percentage is the marked price higher than the cost price?",
    "options": [
      "42.5%",
      "59.66%",
      "56.25%",
      "62.2%"
    ],
    "correct": 2,
    "answer": "56.25%",
    "solution": "Let CP = 100, so SP = 125\n0.8 × MP = 125, so MP = 156.25\nMP is 56.25% above CP",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1140,
    "question": "A trader marks up his goods by 50%. If the cost price increases by 20% and he gives a discount of 10% on the original selling price, find his new approximate profit percentage.",
    "options": [
      "10.5%",
      "15.5%",
      "12.5%",
      "18.5%"
    ],
    "correct": 2,
    "answer": "12.5%",
    "solution": "Let original CP = 100, so marked price = 150\nNew CP = 120; selling price = 150 × 0.9 = 135\nProfit % = 15/120 × 100 = 12.5%",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1141,
    "question": "A man sold two articles for ₹850 each. On one article, he earns a profit of 25% and on the other article, he suffers a loss of 15%. What is his overall profit?",
    "options": [
      "₹30",
      "₹25",
      "₹20",
      "₹22"
    ],
    "correct": 2,
    "answer": "₹20",
    "solution": "CP of first = 850/1.25 = ₹680 (profit ₹170)\nCP of second = 850/0.85 = ₹1000 (loss ₹150)\nOverall profit = 170 − 150 = ₹20",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1142,
    "question": "During a sale, 52% of the goods are sold at 32% profit, 25% of the remaining goods are sold at 42% profit and the still remaining goods are sold at a loss of 11%. If there is an overall profit of x%, then what is the value of x?",
    "options": [
      "17.72",
      "16",
      "17",
      "16.52"
    ],
    "correct": 0,
    "answer": "17.72",
    "solution": "Shares of goods: 52%, 25% of 48% = 12%, rest = 36%\nProfit = 0.52 × 32 + 0.12 × 42 − 0.36 × 11\n= 16.64 + 5.04 − 3.96 = 17.72",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1143,
    "question": "A manufacturer sells an article to a wholesaler at a profit of 10%. The wholesaler then sells it to a retailer at a profit of 20%. The retailer sells the article to a customer for ₹56,100 at a loss of 15%. Find the cost price of the article for the manufacturer.",
    "options": [
      "₹60,000",
      "₹70,000",
      "₹50,000",
      "₹80,000"
    ],
    "correct": 2,
    "answer": "₹50,000",
    "solution": "CP × 1.1 × 1.2 × 0.85 = 56100\nCP × 1.122 = 56100\nCP = ₹50,000",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1144,
    "question": "A wholesaler gives a retailer a discount of 20% on the marked price. The retailer sells the article at a discount of 5% on the marked price. If, while selling, the retailer uses a faulty weight that weighs only 900 g for 1 kg, what is his overall approximate profit percentage?",
    "options": [
      "42%",
      "56%",
      "74%",
      "32%"
    ],
    "correct": 3,
    "answer": "32%",
    "solution": "Let MP = ₹100 per kg; retailer's cost = ₹80 per kg\nHe gives 900 g (cost ₹72) and charges ₹95\nProfit = 23/72 × 100 ≈ 31.9% ≈ 32%",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1145,
    "question": "A fruit seller sells apples at a profit of 5%. If he had bought them for 5% less and sold them for ₹1 less, he would have made a profit of 10%. Find the cost price of the apples.",
    "options": [
      "₹400",
      "₹200",
      "₹600",
      "₹800"
    ],
    "correct": 1,
    "answer": "₹200",
    "solution": "Let CP = x, so SP = 1.05x\nNew CP = 0.95x, new SP = 1.05x − 1\n1.05x − 1 = 1.10 × 0.95x = 1.045x\n0.005x = 1, so x = ₹200",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1146,
    "question": "A shopkeeper sells an article for ₹480 after giving a discount of 20%. If he had sold it at the full price, he would have made a profit of 25%. Find the cost price of the article.",
    "options": [
      "₹360",
      "₹400",
      "₹540",
      "₹480"
    ],
    "correct": 3,
    "answer": "₹480",
    "solution": "Marked price = 480 ÷ 0.8 = ₹600\nAt ₹600 the profit is 25%\nCP = 600 ÷ 1.25 = ₹480",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1147,
    "question": "A shopkeeper sells 21 chocolates for ₹1 and makes a profit of 100%. How many chocolates did he purchase for ₹1?",
    "options": [
      "42",
      "63",
      "69",
      "43"
    ],
    "correct": 0,
    "answer": "42",
    "solution": "100% profit means SP = 2 × CP\nCP of 21 chocolates = ₹0.50\nSo ₹1 buys 42 chocolates",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1148,
    "question": "The marked price of a cooker is the same at four shops I, II, III and IV. Shop I allows two successive discounts of 73% and 79%, shop II allows successive discounts of 49% and 32%, shop III allows successive discounts of 14% and 92%, and shop IV allows successive discounts of 76%, 49% and 55% on the marked price. Which shop is selling the cooker at the lowest price?",
    "options": [
      "III",
      "II",
      "I",
      "IV"
    ],
    "correct": 3,
    "answer": "IV",
    "solution": "Fraction of MP paid:\nI: 0.27 × 0.21 = 0.0567\nII: 0.51 × 0.68 = 0.3468\nIII: 0.86 × 0.08 = 0.0688\nIV: 0.24 × 0.51 × 0.45 = 0.05508 (lowest)",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1149,
    "question": "A shopkeeper sells his goods at a 25% profit. If the cost price increases by 15% and he wants to keep a 20% profit on the new cost, by what percentage should he increase his original selling price?",
    "options": [
      "15.4%",
      "10.4%",
      "12.6%",
      "18.5%"
    ],
    "correct": 1,
    "answer": "10.4%",
    "solution": "Let CP = 100, so SP = 125\nNew CP = 115, new SP = 115 × 1.2 = 138\nIncrease = 13/125 × 100 = 10.4%",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1150,
    "question": "A seller sells two car stereos for ₹9,900 each, making a 10% profit on one and a 10% loss on the other. Determine the seller's total profit or loss.",
    "options": [
      "Loss of ₹200",
      "Profit of ₹200",
      "Loss of ₹100",
      "Profit of ₹100"
    ],
    "correct": 0,
    "answer": "Loss of ₹200",
    "solution": "CP of first = 9900 ÷ 1.1 = 9000\nCP of second = 9900 ÷ 0.9 = 11000\nTotal CP = 20000, total SP = 19800\nLoss = ₹200",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1151,
    "question": "A dealer gives a 7% discount on the marked price of an article. In addition, he gives 1 article free on every 25 articles bought. Even so, he earns a 25% profit. Find by what percentage the marked price is above the cost price. (Round to two decimal places.)",
    "options": [
      "38.80%",
      "39.78%",
      "41.41%",
      "43.56%"
    ],
    "correct": 1,
    "answer": "39.78%",
    "solution": "Let CP = 1 per article and MP = M\nHe gets 25 × 0.93M for 26 articles\n23.25M = 1.25 × 26 = 32.5\nM = 1.3978, so MP is 39.78% above CP",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 1152,
    "question": "A trader earns a profit of ₹120 by selling an article after giving a 20% discount. If the profit is 20%, find the marked price of the article.",
    "options": [
      "₹780",
      "₹900",
      "₹830",
      "₹970"
    ],
    "correct": 1,
    "answer": "₹900",
    "solution": "20% of CP = 120, so CP = 600\nSP = 720\nMP = 720 ÷ 0.8 = ₹900",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1153,
    "question": "A shopkeeper marks the price of his goods 30% above the cost price. If the cost price increases by 15% and he increases the selling price by 10%, what will be his new estimated profit percentage?",
    "options": [
      "17.35%",
      "24.35%",
      "12.35%",
      "28.35%"
    ],
    "correct": 1,
    "answer": "24.35%",
    "solution": "Let CP = 100, so price = 130\nNew CP = 115, new price = 143\nProfit = 28/115 × 100 ≈ 24.35%",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1154,
    "question": "A shopkeeper marks an article at 25% above its cost price and allows a discount of Rs. 200 on the marked price. If the article is sold for Rs. 1800, find the cost price of the article.",
    "options": [
      "Rs. 1400",
      "Rs. 1500",
      "Rs. 1600",
      "Rs. 1700"
    ],
    "correct": 2,
    "answer": "Rs. 1600",
    "solution": "MP = 1800 + 200 = 2000\nMP = 1.25 × CP\nCP = 2000/1.25 = 1600",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1155,
    "question": "A shopkeeper marks an article 30% above its cost price and gives a discount of 10% on the marked price. Find his profit percentage.",
    "options": [
      "15%",
      "17%",
      "18%",
      "20%"
    ],
    "correct": 1,
    "answer": "17%",
    "solution": "Let CP = 100, MP = 130\nSP = 130 × 0.9 = 117\nProfit = 17%",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1156,
    "question": "Equal quantities of two varieties of rice are mixed. The first variety is sold at ₹48/kg with a gain of 20%, while the second is sold at ₹32/kg with a loss of 20%. If the mixture is sold at ₹40/kg, find the percentage gain or loss.",
    "options": [
      "5% gain",
      "No gain, no loss",
      "10% loss",
      "5% loss"
    ],
    "correct": 1,
    "answer": "No gain, no loss",
    "solution": "CP of first = 48/1.2 = ₹40\nCP of second = 32/0.8 = ₹40\nMixture CP = ₹40 = SP, so no gain, no loss",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1157,
    "question": "A trader sells 10 books for Rs. 500 and suffers a loss equal to the selling price of 2 books. What is the cost price of one book?",
    "options": [
      "Rs. 60",
      "Rs. 55",
      "Rs. 50",
      "Rs. 65"
    ],
    "correct": 0,
    "answer": "Rs. 60",
    "solution": "SP of one book = 500/10 = Rs. 50\nLoss = SP of 2 books = Rs. 100\nCP of 10 books = 600 → CP of one = Rs. 60",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1158,
    "question": "A set of 10 chairs, each marked at Rs. 500, is sold for Rs. 4200. What is the percentage discount allowed?",
    "options": [
      "14%",
      "15%",
      "16%",
      "18%"
    ],
    "correct": 2,
    "answer": "16%",
    "solution": "Marked price of set = 10 × 500 = 5000\nDiscount = 800\nDiscount % = 800/5000 × 100 = 16%",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1159,
    "question": "A trader purchased two electronic gadgets. He earned 20% profit on the first gadget and incurred 15% loss on the second gadget. The cost price of the first gadget was 50% more than that of the second. If the net gain on the transaction was Rs. 75, find the cost price of each gadget.",
    "options": [
      "Rs. 800 and Rs. 520",
      "Rs. 700 and Rs. 480",
      "Rs. 750 and Rs. 500",
      "Rs. 900 and Rs. 600"
    ],
    "correct": 2,
    "answer": "Rs. 750 and Rs. 500",
    "solution": "Let CP of second = x, first = 1.5x\nNet gain = 0.2 × 1.5x − 0.15x = 0.15x = 75\nx = 500, first = 750",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1160,
    "question": "A painting was purchased for Rs. 12,500. It was marked at a price 32% higher than its cost price and then sold at a discount of 15% on the marked price. What was the percentage profit or loss in the transaction?",
    "options": [
      "10% Profit",
      "12.2% Profit",
      "8.8% Loss",
      "6% Profit"
    ],
    "correct": 1,
    "answer": "12.2% Profit",
    "solution": "SP/CP = 1.32 × 0.85 = 1.122\nProfit = 12.2%",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1161,
    "question": "A shopkeeper buys 40 bags of rice at Rs. 600 per bag. He sells 25 bags at a profit of 12% and the remaining bags at a loss of 8%. Find the overall percentage profit or loss.",
    "options": [
      "4.5% Profit",
      "5% Loss",
      "6% Profit",
      "8% Profit"
    ],
    "correct": 0,
    "answer": "4.5% Profit",
    "solution": "Total cost = 24000\nProfit on 25 bags = 12% of 15000 = 1800\nLoss on 15 bags = 8% of 9000 = 720\nNet profit = 1080 → 1080/24000 = 4.5%",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1162,
    "question": "A ceramic manufacturer produces solid blocks with a rectangular base of 12 cm × 8 cm and height 20 cm. If the selling price is ₹0.80 per cm³ and the cost price is ₹0.50 per cm³, what is the total profit earned on selling 10 such blocks?",
    "options": [
      "₹4800",
      "₹5760",
      "₹6400",
      "₹7200"
    ],
    "correct": 1,
    "answer": "₹5760",
    "solution": "Volume of one block = 12 × 8 × 20 = 1920 cm³.\nProfit per cm³ = 0.80 − 0.50 = ₹0.30.\nTotal = 1920 × 0.30 × 10 = ₹5760.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1163,
    "question": "A laptop is marked at Rs. 40,000. A customer gets a discount of 20%. Since he makes full payment in cash, he gets an additional 5% discount. How much does he pay?",
    "options": [
      "Rs. 30,400",
      "Rs. 30,800",
      "Rs. 31,000",
      "Rs. 32,000"
    ],
    "correct": 0,
    "answer": "Rs. 30,400",
    "solution": "After 20% off: 40000 × 0.8 = 32000.\nAfter a further 5% off: 32000 × 0.95 = Rs. 30,400.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1164,
    "question": "The selling price of a wall clock is Rs. 1,710, after allowing a discount of 5%. What is the marked price of the clock?",
    "options": [
      "Rs. 1,760",
      "Rs. 1,780",
      "Rs. 1,800",
      "Rs. 1,820"
    ],
    "correct": 2,
    "answer": "Rs. 1,800",
    "solution": "SP = 95% of MP.\nMP = 1710 × 100/95 = Rs. 1,800.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1165,
    "question": "A shopkeeper bought 5 identical chairs for a total cost of Rs. 7,500. He sold three chairs at a gain of 20% each and the remaining two chairs at a loss of 10% each. What is his overall profit or loss percentage?",
    "options": [
      "8% Profit",
      "10% Profit",
      "12% Profit",
      "14% Profit"
    ],
    "correct": 0,
    "answer": "8% Profit",
    "solution": "CP per chair = 1500.\nSP = 3 × 1800 + 2 × 1350 = 5400 + 2700 = 8100.\nProfit = 600 on 7500 = 8%.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1166,
    "question": "A shopkeeper offers two successive discounts of 15% and 25% on a refrigerator priced at Rs. 32,000. What is the final selling price after both discounts?",
    "options": [
      "Rs. 20,400",
      "Rs. 21,200",
      "Rs. 22,400",
      "Rs. 23,200"
    ],
    "correct": 0,
    "answer": "Rs. 20,400",
    "solution": "SP = 32000 × 0.85 × 0.75\n= 27200 × 0.75 = Rs. 20,400.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1167,
    "question": "A shopkeeper offers a 25% discount on the marked price of a product. If the marked price of the product is Rs. 3,200 and the shopkeeper further gives a 15% discount on the already reduced price, what is the final selling price of the product?",
    "options": [
      "Rs. 2,040",
      "Rs. 2,080",
      "Rs. 2,120",
      "Rs. 2,160"
    ],
    "correct": 0,
    "answer": "Rs. 2,040",
    "solution": "After 25% off: 3200 × 0.75 = 2400.\nAfter 15% off: 2400 × 0.85 = Rs. 2,040.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1168,
    "question": "A shopkeeper sells 12 kg of rice for ₹360 and earns a profit equal to the selling price of 2 kg of rice. What is the profit percentage?",
    "options": [
      "20%",
      "25%",
      "28%",
      "30%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Profit = SP of 2 kg, so CP = SP of 10 kg\nProfit % = 2/10 × 100 = 20%",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1169,
    "question": "A person sells two items for Rs. 250 each. He gains 20% on one and loses 20% on the other. What is his total loss percentage in the entire transaction?",
    "options": [
      "2.00%",
      "3.00%",
      "4.00%",
      "5.00%"
    ],
    "correct": 2,
    "answer": "4.00%",
    "solution": "Equal SP with x% gain and x% loss gives loss = x²/100 %\nLoss = 20²/100 = 4%",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1170,
    "question": "A shopkeeper offers two successive discounts of 18% and 12% on an item. If the marked price of the item is Rs. 1,500, what is its final selling price (to the nearest integer)?",
    "options": [
      "Rs. 1,065",
      "Rs. 1,082",
      "Rs. 1,095",
      "Rs. 1,110"
    ],
    "correct": 1,
    "answer": "Rs. 1,082",
    "solution": "SP = 1500 × 0.82 × 0.88\n= 1230 × 0.88 = 1082.4 ≈ Rs. 1,082",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1171,
    "question": "A shopkeeper offers two successive discounts of 30% and 20% on an item with a marked price of Rs. 1,600. What is the effective discount percentage offered to the customer?",
    "options": [
      "44%",
      "46%",
      "50%",
      "52%"
    ],
    "correct": 0,
    "answer": "44%",
    "solution": "Price factor = 0.7 × 0.8 = 0.56\nEffective discount = 44%",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1172,
    "question": "A laptop was sold for Rs. 44,000 at a profit of 10%. At what price should it be sold to earn a profit of 25%?",
    "options": [
      "Rs. 48,000",
      "Rs. 50,000",
      "Rs. 55,000",
      "Rs. 56,250"
    ],
    "correct": 1,
    "answer": "Rs. 50,000",
    "solution": "CP = 44000 ÷ 1.10 = Rs. 40,000\nRequired SP = 40000 × 1.25 = Rs. 50,000",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1173,
    "question": "One article is sold at a profit of 25% and another article is sold at a loss of 10%. Find the ratio of their cost prices if there is no overall profit or loss.",
    "options": [
      "2:5",
      "5:2",
      "3:2",
      "1:4"
    ],
    "correct": 0,
    "answer": "2:5",
    "solution": "Let cost prices be a and b\nProfit = loss → 0.25a = 0.10b\na : b = 0.10 : 0.25 = 2 : 5",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1174,
    "question": "An article is sold for Rs. 1,920 after giving a discount of 20% on the marked price. What will be the selling price if a discount of 25% is given on the same marked price?",
    "options": [
      "Rs. 1,800",
      "Rs. 1,850",
      "Rs. 1,600",
      "Rs. 1,920"
    ],
    "correct": 0,
    "answer": "Rs. 1,800",
    "solution": "MP = 1920 ÷ 0.8 = Rs. 2400\nNew SP = 2400 × 0.75 = Rs. 1,800",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1175,
    "question": "A shopkeeper purchases a certain number of identical pens at a rate of Rs. 840 per dozen. He sells them at Rs. 75 per piece. Find how many pens he bought if his total profit is Rs. 240.",
    "options": [
      "12",
      "18",
      "48",
      "30"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "Cost per pen = 840 ÷ 12 = Rs. 70\nProfit per pen = 75 − 70 = Rs. 5\nNumber of pens = 240 ÷ 5 = 48",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1176,
    "question": "The marked price of a table is Rs. 2,400, which is 20% above the cost price. It is sold at a discount of 15% on the marked price. Find the profit percentage.",
    "options": [
      "2%",
      "3%",
      "4%",
      "5%"
    ],
    "correct": 0,
    "answer": "2%",
    "solution": "CP = 2400 ÷ 1.2 = Rs. 2000\nSP = 2400 × 0.85 = Rs. 2040\nProfit % = 40/2000 × 100 = 2%",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1177,
    "question": "A laptop is marked at Rs. 50,000. A discount of 12% is offered. Find the selling price.",
    "options": [
      "Rs. 43,000",
      "Rs. 44,000",
      "Rs. 45,000",
      "Rs. 46,000"
    ],
    "correct": 1,
    "answer": "Rs. 44,000",
    "solution": "Discount = 12% of 50000 = 6000\nSP = 50000 − 6000 = Rs. 44,000",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1178,
    "question": "Marked price of a mobile is Rs. 20,000. If a discount of 30% is given, what is the selling price?",
    "options": [
      "Rs. 12,000",
      "Rs. 13,000",
      "Rs. 14,000",
      "Rs. 15,000"
    ],
    "correct": 2,
    "answer": "Rs. 14,000",
    "solution": "SP = 20000 × 0.70\n= Rs. 14,000",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1179,
    "question": "A product is marked at Rs. 5,000 and sold at a discount of 18%. What is the selling price?",
    "options": [
      "Rs. 4,000",
      "Rs. 4,100",
      "Rs. 4,200",
      "Rs. 4,300"
    ],
    "correct": 1,
    "answer": "Rs. 4,100",
    "solution": "SP = 5000 × 0.82\n= Rs. 4,100",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1180,
    "question": "An article is marked at ₹2,400. A shopkeeper allows successive discounts of 25% and 10%. What is the final selling price?",
    "options": [
      "₹1,500",
      "₹1,620",
      "₹1,680",
      "₹1,800"
    ],
    "correct": 1,
    "answer": "₹1,620",
    "solution": "After 25% off: 2400 × 0.75 = 1800\nAfter 10% off: 1800 × 0.9 = ₹1,620",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1181,
    "question": "A seller marks up his product by 50% and offers two consecutive discounts of 10% each. What is his profit percentage?",
    "options": [
      "20.5%",
      "21.5%",
      "22.5%",
      "23.5%"
    ],
    "correct": 1,
    "answer": "21.5%",
    "solution": "Let CP = 100, MP = 150\nSP = 150 × 0.9 × 0.9 = 121.5\nProfit = 21.5%",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1182,
    "question": "A retailer offers 2 successive discounts of 15% and 10% on a product marked at Rs. 1,000. If his cost price is Rs. 700, what is his profit or loss percentage?",
    "options": [
      "10.29% profit",
      "9.29% loss",
      "10.29% loss",
      "9.29% profit"
    ],
    "correct": 3,
    "answer": "9.29% profit",
    "solution": "SP = 1000 × 0.85 × 0.90 = Rs. 765\nProfit = 765 − 700 = Rs. 65\nProfit % = 65/700 × 100 ≈ 9.29%",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1183,
    "question": "An item is sold at a 20% profit. If the cost price and selling price are increased by Rs. 50 and Rs. 30 respectively, the profit percent becomes 10%. What is the original cost price?",
    "options": [
      "Rs. 100",
      "Rs. 450",
      "Rs. 600",
      "Rs. 250"
    ],
    "correct": 3,
    "answer": "Rs. 250",
    "solution": "Let CP = x, SP = 1.2x\n1.2x + 30 = 1.1(x + 50) = 1.1x + 55\n0.1x = 25, so x = Rs. 250",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1184,
    "question": "An article bought for ₹150 is sold for ₹135. Find the loss percentage.",
    "options": [
      "8%",
      "12%",
      "15%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "Loss = 150 − 135 = ₹15\nLoss % = 15/150 × 100 = 10%",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1185,
    "question": "A shopkeeper bought an article for ₹2500 and sold it at a profit of 12%. What is the selling price?",
    "options": [
      "₹2700",
      "₹2805",
      "₹2800",
      "₹2850"
    ],
    "correct": 2,
    "answer": "₹2800",
    "solution": "SP = 2500 × 1.12\n= ₹2800",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1186,
    "question": "A laptop is listed at Rs. 60,000. If a seller offers a festival discount of 20% followed by a cashback of Rs. 2,000, what is the effective price paid?",
    "options": [
      "Rs. 46,000",
      "Rs. 48,000",
      "Rs. 48,800",
      "Rs. 47,000"
    ],
    "correct": 0,
    "answer": "Rs. 46,000",
    "solution": "After 20% discount: 60000 × 0.8 = 48,000\nAfter cashback: 48000 − 2000 = Rs. 46,000",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1187,
    "question": "A retailer marked a jacket 60% above its cost price. During an off-season clearance, he offered a flat discount of Rs. 1800 and still made a profit of 20%. What was the cost price of the jacket?",
    "options": [
      "Rs. 3000",
      "Rs. 4000",
      "Rs. 3600",
      "Rs. 4500"
    ],
    "correct": 3,
    "answer": "Rs. 4500",
    "solution": "MP = 1.6C, SP = 1.6C − 1800 = 1.2C\n0.4C = 1800\nC = Rs. 4500",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1188,
    "question": "A shopkeeper buys an article for ₹500 and sells it for ₹600. What is the profit percentage?",
    "options": [
      "10%",
      "15%",
      "20%",
      "25%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Profit = 600 − 500 = 100\nProfit % = 100/500 × 100 = 20%",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1189,
    "question": "A trader sells an article at 15% profit. Had he sold it for ₹150 less, he would have incurred a 5% loss. Find the cost price.",
    "options": [
      "₹1000",
      "₹1200",
      "₹1300",
      "₹750"
    ],
    "correct": 3,
    "answer": "₹750",
    "solution": "Difference between 115% and 95% of CP = 20% of CP\n20% of CP = 150\nCP = 150 × 5 = ₹750",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1190,
    "question": "A trader buys an item at Rs. 500 and marks it up by 60%. If he then offers a 25% discount on the marked price, what is his profit percentage?",
    "options": [
      "20%",
      "25%",
      "30%",
      "35%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Marked price = 500 × 1.6 = 800\nSelling price = 800 × 0.75 = 600\nProfit = 100/500 × 100 = 20%",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1191,
    "question": "A trader offers a 30% discount on the marked price and still makes a 5% profit. If the item costs him Rs. 2100, what is the marked price?",
    "options": [
      "Rs. 3150",
      "Rs. 2850",
      "Rs. 3000",
      "Rs. 2800"
    ],
    "correct": 0,
    "answer": "Rs. 3150",
    "solution": "SP = 2100 × 1.05 = 2205\nSP = 0.7 × MP\nMP = 2205/0.7 = Rs. 3150",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1192,
    "question": "A man bought 30 pens at ₹12 each and 20 pens at ₹15 each. He sold all pens at ₹18 each. What is his total profit?",
    "options": [
      "₹240",
      "₹280",
      "₹360",
      "₹310"
    ],
    "correct": 0,
    "answer": "₹240",
    "solution": "Cost = 30 × 12 + 20 × 15 = 360 + 300 = ₹660\nSelling price = 50 × 18 = ₹900\nProfit = 900 − 660 = ₹240",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1193,
    "question": "A product is sold at 25% profit. If the cost price is ₹240, find the selling price.",
    "options": [
      "₹300",
      "₹280",
      "₹320",
      "₹290"
    ],
    "correct": 0,
    "answer": "₹300",
    "solution": "SP = 240 × 1.25\n= ₹300",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1194,
    "question": "A person bought an item for ₹1200 and sold it for ₹1320. Find the profit percentage.",
    "options": [
      "8%",
      "12%",
      "10%",
      "15%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Profit = 1320 − 1200 = ₹120\nProfit % = 120/1200 × 100 = 10%",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1195,
    "question": "If a customer gets a discount of Rs. 144 on a product originally priced at Rs. 960, and is later charged 18% GST on the discounted price, what is the final bill amount?",
    "options": [
      "Rs. 742.88",
      "Rs. 834.88",
      "Rs. 882.88",
      "Rs. 962.88"
    ],
    "correct": 3,
    "answer": "Rs. 962.88",
    "solution": "Discounted price = 960 − 144 = Rs. 816\nGST = 18% of 816 = 146.88\nBill = 816 + 146.88 = Rs. 962.88",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1196,
    "question": "A store advertises, \"Buy items worth Rs. 3000, get Rs. 500 off instantly.\" What is the effective discount percentage?",
    "options": [
      "16.67%",
      "15.67%",
      "14.67%",
      "13.67%"
    ],
    "correct": 0,
    "answer": "16.67%",
    "solution": "Discount % = 500/3000 × 100\n= 16.67%",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1197,
    "question": "An art dealer sells a painting for Rs. 6,600, making a profit of 10% after paying Rs. 600 in restoration charges. What was the original purchase price?",
    "options": [
      "Rs. 5,000",
      "Rs. 5,400",
      "Rs. 6,000",
      "Rs. 6,200"
    ],
    "correct": 1,
    "answer": "Rs. 5,400",
    "solution": "Total cost = 6600 ÷ 1.1 = Rs. 6,000\nPurchase price = 6000 − 600 = Rs. 5,400",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1198,
    "question": "A mobile phone was sold for Rs. 12,600 after allowing a 10% discount on the marked price. If the profit was 20%, what was the cost price?",
    "options": [
      "Rs. 10,000",
      "Rs. 10,500",
      "Rs. 9,800",
      "Rs. 11,000"
    ],
    "correct": 1,
    "answer": "Rs. 10,500",
    "solution": "SP = Rs. 12,600 at 20% profit\nCP = 12600 ÷ 1.2 = Rs. 10,500\n(The discount only fixes the marked price at Rs. 14,000.)",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1199,
    "question": "A trader purchases 100 smartphones at Rs. 12,000 each. He spends Rs. 30,000 on transportation and Rs. 20,000 on advertising. 10 phones are damaged in transit and sold at 50% loss. The remaining are sold at a 25% profit. What is his net profit or loss?",
    "options": [
      "Rs. 1,60,000 profit",
      "Rs. 2,20,000 profit",
      "Rs. 1,90,000 loss",
      "Rs. 2,30,000 loss"
    ],
    "correct": 0,
    "answer": "Rs. 1,60,000 profit",
    "solution": "Total cost = 12,00,000 + 30,000 + 20,000 = Rs. 12,50,000\nDamaged: 10 × 6,000 = 60,000\nRest: 90 × 15,000 = 13,50,000\nRevenue = 14,10,000 → profit Rs. 1,60,000",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 1200,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 24% less than what is written on it. Find his profit percentage.",
    "options": [
      "32 12/19%",
      "31 11/19%",
      "30 11/19%",
      "33 22/19%"
    ],
    "correct": 1,
    "answer": "31 11/19%",
    "solution": "He gives 76 g but charges for 100 g\nProfit = 24/76 × 100 = 31 11/19%",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1201,
    "question": "By selling an article for ₹1,500, a man gains ₹150. At what price (in ₹) should he sell the article to gain 24%?",
    "options": [
      "1,560",
      "1,870",
      "1,493",
      "1,674"
    ],
    "correct": 3,
    "answer": "1,674",
    "solution": "CP = 1500 − 150 = 1350\nSP for 24% gain = 1350 × 1.24 = ₹1,674",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1202,
    "question": "A shopkeeper offers a festive offer: buy any three shirts, get two free. Find the equivalent percentage discount for the offer.",
    "options": [
      "20%",
      "60%",
      "30%",
      "40%"
    ],
    "correct": 3,
    "answer": "40%",
    "solution": "Pay for 3, get 5\nDiscount = 2/5 × 100 = 40%",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1203,
    "question": "Applied to a bill of ₹600, the difference between a single discount of 25% and two successive discounts of 10% and 15% is:",
    "options": [
      "₹1.5",
      "₹11",
      "₹10",
      "₹9"
    ],
    "correct": 3,
    "answer": "₹9",
    "solution": "Single discount = 25% of 600 = 150\nSuccessive: 600 × 0.9 × 0.85 = 459, discount = 141\nDifference = 150 − 141 = ₹9",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1204,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 39% less than what is written on it. Find his profit percentage.",
    "options": [
      "62 57/61%",
      "65 114/61%",
      "63 57/61%",
      "64 58/61%"
    ],
    "correct": 2,
    "answer": "63 57/61%",
    "solution": "He gives 61 g but charges for 100 g\nProfit = 39/61 × 100 = 63 57/61%",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1205,
    "question": "The cost price of a calculator is ₹315. If the profit percentage is 20%, then what is the value (in ₹) of the profit?",
    "options": [
      "71",
      "63",
      "60",
      "68"
    ],
    "correct": 1,
    "answer": "63",
    "solution": "Profit = 20% of 315 = ₹63",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1206,
    "question": "400 chickooes were bought at ₹1250 per hundred and were sold at a profit of ₹800. Find the selling price (in ₹) per dozen of chickooes.",
    "options": [
      "174",
      "189",
      "184",
      "164"
    ],
    "correct": 0,
    "answer": "174",
    "solution": "CP = 4 × 1250 = 5000\nSP = 5000 + 800 = 5800, so ₹14.50 each\nPer dozen = 14.5 × 12 = ₹174",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1207,
    "question": "A shopkeeper bought an article for ₹500. At what price (in ₹) should he sell the article to make 30% profit?",
    "options": [
      "650",
      "350",
      "638",
      "662"
    ],
    "correct": 0,
    "answer": "650",
    "solution": "SP = 500 × 1.30 = ₹650",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1208,
    "question": "A shopkeeper offers 3 schemes of discounts to his customers. Which of the following schemes will fetch the minimum discount percentage?\nA. Two successive discounts of 25% and 32%.\nB. Buy 8 get two free.\nC. Buy 8 and get 10.",
    "options": [
      "B only",
      "A only",
      "Both B and C",
      "C only"
    ],
    "correct": 2,
    "answer": "Both B and C",
    "solution": "A: 1 − 0.75 × 0.68 = 0.49, so 49%\nB: pay for 8, get 10, so 2/10 = 20%\nC: same as B, 20%\nMinimum: both B and C",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1209,
    "question": "A shopkeeper marks a table at 40% above the cost price and gives a discount of 25%. If he still makes a profit of ₹450, what is the cost price (in ₹) of the table?",
    "options": [
      "8,500",
      "8,000",
      "9,500",
      "9,000"
    ],
    "correct": 3,
    "answer": "9,000",
    "solution": "SP = CP × 1.40 × 0.75 = 1.05 × CP.\nProfit = 0.05 × CP = 450.\nCP = ₹9,000.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1210,
    "question": "By selling an article for ₹4,824, a man gains 20%. What will be his profit percentage (rounded off to the nearest integer) if he sells it for ₹6,000?",
    "options": [
      "49%",
      "53%",
      "40%",
      "32%"
    ],
    "correct": 0,
    "answer": "49%",
    "solution": "CP = 4824 ÷ 1.2 = ₹4020.\nProfit at ₹6000 = 1980.\nProfit % = 1980 ÷ 4020 × 100 ≈ 49.25% ≈ 49%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1211,
    "question": "Kanchan sold 153 chairs and had a gain equal to the selling price of 78 chairs. What is his profit percentage?",
    "options": [
      "104%",
      "114%",
      "109%",
      "99%"
    ],
    "correct": 0,
    "answer": "104%",
    "solution": "SP of 153 − CP of 153 = SP of 78.\nSo CP of 153 = SP of 75.\nProfit % = 78 ÷ 75 × 100 = 104%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1212,
    "question": "Rakesh sold 154 chairs and had a gain equal to the selling price of 66 chairs. What is his profit percentage?",
    "options": [
      "80%",
      "75%",
      "70%",
      "85%"
    ],
    "correct": 1,
    "answer": "75%",
    "solution": "SP of 154 − CP of 154 = SP of 66.\nSo CP of 154 = SP of 88.\nProfit % = 66 ÷ 88 × 100 = 75%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1213,
    "question": "What is the effective discount per cent (rounded off to 2 decimal places) if a shopkeeper offers a scheme, \"buy five and get one free\"?",
    "options": [
      "16.33%",
      "24.67%",
      "24.33%",
      "16.67%"
    ],
    "correct": 3,
    "answer": "16.67%",
    "solution": "Customer gets 6 items for the price of 5.\nDiscount = 1 item out of 6.\n= 1/6 × 100 = 16.67%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1214,
    "question": "If the selling price of 30 toys is equal to the cost price of 50 toys, then find the gain percentage (round up to two decimal places).",
    "options": [
      "33.33%",
      "83.33%",
      "66.67%",
      "25.55%"
    ],
    "correct": 2,
    "answer": "66.67%",
    "solution": "SP of 30 = CP of 50, so SP/CP = 50/30.\nGain = 20/30 × 100 = 66.67%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1215,
    "question": "A shopkeeper bought an article for ₹520. At what price (in ₹) should he sell the article to make 30% profit?",
    "options": [
      "364",
      "688",
      "676",
      "664"
    ],
    "correct": 2,
    "answer": "676",
    "solution": "SP = 520 × 1.30.\n= ₹676.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1216,
    "question": "The marked price of an electronic watch in a store is ₹45,880 and it is available at a discount of 25%. What is the price (in ₹) that a customer pays if he buys it from the store?",
    "options": [
      "31,440",
      "34,410",
      "31,400",
      "34,140"
    ],
    "correct": 1,
    "answer": "34,410",
    "solution": "Price paid = 45880 × 0.75.\n= ₹34,410.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1217,
    "question": "400 mangoes were bought at ₹1210 per hundred and were sold at a profit of ₹960. Find the selling price (in ₹) per dozen of mangoes.",
    "options": [
      "164",
      "174",
      "184",
      "189"
    ],
    "correct": 1,
    "answer": "174",
    "solution": "CP = 4 × 1210 = ₹4840; SP = 4840 + 960 = ₹5800.\nSP per mango = 5800 ÷ 400 = ₹14.50.\nPer dozen = 14.5 × 12 = ₹174.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1218,
    "question": "A man sold an article for ₹35,400 and made a profit of 18% in the process. What would have been his profit or loss percentage, had he sold it for ₹33,000?",
    "options": [
      "Gain 15%",
      "Loss 10%",
      "Loss 15%",
      "Gain 10%"
    ],
    "correct": 3,
    "answer": "Gain 10%",
    "solution": "CP = 35400 ÷ 1.18 = 30000\nAt ₹33000, gain = 3000\nGain % = 3000/30000 × 100 = 10%",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1219,
    "question": "The marked price of a table is ₹8,980. If the shopkeeper offers a discount of 19%, what is its selling price (in ₹, to the nearest rupee)?",
    "options": [
      "₹7,427",
      "₹7,472",
      "₹7,247",
      "₹7,274"
    ],
    "correct": 3,
    "answer": "₹7,274",
    "solution": "SP = 8980 × 0.81 = 7273.8\n≈ ₹7,274",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1220,
    "question": "400 guavas were bought at ₹1240 per hundred and were sold at a profit of ₹940. Find the selling price (in ₹) per dozen of guavas.",
    "options": [
      "167",
      "192",
      "177",
      "187"
    ],
    "correct": 2,
    "answer": "177",
    "solution": "CP = 4 × 1240 = 4960; SP = 4960 + 940 = 5900\nSP per guava = 5900 ÷ 400 = 14.75\nPer dozen = 14.75 × 12 = 177",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1221,
    "question": "The single discount equivalent to three successive discounts of 16%, 10% and 25% is:",
    "options": [
      "38.7%",
      "43.3%",
      "53.6%",
      "49.5%"
    ],
    "correct": 1,
    "answer": "43.3%",
    "solution": "Net multiplier = 0.84 × 0.90 × 0.75 = 0.567\nSingle discount = 1 − 0.567 = 43.3%",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1222,
    "question": "400 guavas were bought at ₹1230 per hundred and were sold at a profit of ₹880. Find the selling price (in ₹) per dozen of guavas.",
    "options": [
      "164",
      "184",
      "174",
      "189"
    ],
    "correct": 2,
    "answer": "174",
    "solution": "CP = 4 × 1230 = 4920; SP = 4920 + 880 = 5800\nPer guava = 5800 ÷ 400 = 14.5\nPer dozen = 14.5 × 12 = 174",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1223,
    "question": "15 mangoes are bought for ₹250, and 9 mangoes are bought for ₹200. If all the mangoes are sold at ₹240 per dozen, then what is the profit percentage in the entire transaction (round up to two decimal places)?",
    "options": [
      "106.67%",
      "6.67%",
      "93.37%",
      "66.67%"
    ],
    "correct": 1,
    "answer": "6.67%",
    "solution": "CP of 24 mangoes = 250 + 200 = 450\nSP of 2 dozen = 480\nProfit % = 30/450 × 100 = 6.67%",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1224,
    "question": "A profit earned when an item is sold for ₹4,000 is ten times the loss incurred when it is sold for ₹2,790. At what price should the item be sold if it is desired to make a profit of 20%?",
    "options": [
      "₹3,075",
      "₹3,860",
      "₹3,480",
      "₹2,900"
    ],
    "correct": 2,
    "answer": "₹3,480",
    "solution": "4000 − C = 10(C − 2790)\n31900 = 11C, so C = 2900\nSP for 20% profit = 2900 × 1.2 = ₹3,480",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1225,
    "question": "A merchant fixes the marked price of his goods at 60% above the cost price. He sells his goods at 25% discount. His percentage of profit is:",
    "options": [
      "25%",
      "15%",
      "10%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "SP = 1.60 × 0.75 = 1.20 times CP\nProfit = 20%",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1226,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 37% less than what is written on it. Find his profit percentage.",
    "options": [
      "60 92/63%",
      "59 47/63%",
      "57 46/63%",
      "58 46/63%"
    ],
    "correct": 3,
    "answer": "58 46/63%",
    "solution": "For 100 g charged he gives 63 g.\nProfit % = 37/63 × 100 = 3700/63\n= 58 46/63%",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1227,
    "question": "400 apples were bought at ₹1210 per hundred and were sold at a profit of ₹860. Find the selling price (in ₹) per dozen of apples.",
    "options": [
      "181",
      "161",
      "171",
      "186"
    ],
    "correct": 2,
    "answer": "171",
    "solution": "Cost = 4 × 1210 = ₹4840\nSP = 4840 + 860 = ₹5700\nSP per apple = 5700 ÷ 400 = ₹14.25\nPer dozen = 14.25 × 12 = ₹171",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1228,
    "question": "Which of the following schemes provide the highest discount?",
    "options": [
      "Two successive discounts of 10% and 3%",
      "Two successive discounts of 10% each",
      "Two successive discounts of 7% and 10%",
      "Two successive discounts of 5% and 10%."
    ],
    "correct": 1,
    "answer": "Two successive discounts of 10% each",
    "solution": "Net discount = a + b − ab/100\n10, 3 → 12.7%; 10, 10 → 19%\n7, 10 → 16.3%; 5, 10 → 14.5%\nHighest is two discounts of 10% each.",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1229,
    "question": "Rajesh bought 5 kg of apples for ₹875 and sold it for ₹220 per kg. How much is the profit gained by him?",
    "options": [
      "₹220",
      "₹215",
      "₹225",
      "₹200"
    ],
    "correct": 2,
    "answer": "₹225",
    "solution": "SP = 5 × 220 = ₹1100\nProfit = 1100 − 875 = ₹225",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1230,
    "question": "Tushar sold 150 chairs and had a gain equal to the selling price of 50 chairs. What is his profit percentage?",
    "options": [
      "60%",
      "50%",
      "55%",
      "45%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "SP of 150 − CP of 150 = SP of 50\nSo CP of 150 = SP of 100\nProfit = 50 on cost 100 → 50%",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1231,
    "question": "A shopkeeper bought an article for ₹500. At what price (in ₹) should he sell the article to make 24% profit?",
    "options": [
      "632",
      "608",
      "380",
      "620"
    ],
    "correct": 3,
    "answer": "620",
    "solution": "SP = 500 × 1.24 = ₹620",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1232,
    "question": "A pair of articles was bought for ₹1,820 at a discount of 20%, and marked price of each article is same. What is the marked price (in ₹) of an article?",
    "options": [
      "₹1,137.50",
      "₹1,371.50",
      "₹1,173.50",
      "₹1,731.50"
    ],
    "correct": 0,
    "answer": "₹1,137.50",
    "solution": "MP of pair = 1820 ÷ 0.8 = ₹2275\nMP of one article = 2275 ÷ 2 = ₹1137.50",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1233,
    "question": "An article is bought for ₹5,000 and sold for ₹6,200. Find the profit percentage.",
    "options": [
      "20%",
      "24%",
      "22%",
      "18%"
    ],
    "correct": 1,
    "answer": "24%",
    "solution": "Profit = 6200 − 5000 = ₹1200\nProfit % = 1200 ÷ 5000 × 100 = 24%",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1234,
    "question": "The marked price of a chair was ₹19,200. The shopkeeper was offering it for a discount of 20%, but on further bargaining agreed to offer a successive discount and finally sold the chair for ₹13,824. What was the second discount offered by the shopkeeper?",
    "options": [
      "15%",
      "10%",
      "20%",
      "5%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "After 20% off: 19200 × 0.8 = ₹15360\n13824 ÷ 15360 = 0.9\nSecond discount = 10%",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1235,
    "question": "400 mangoes were bought at ₹1220 per hundred and were sold at a profit of ₹820. Find the selling price (in ₹) per dozen of mangoes.",
    "options": [
      "171",
      "186",
      "161",
      "181"
    ],
    "correct": 0,
    "answer": "171",
    "solution": "Cost = 4 × 1220 = ₹4880\nSP = 4880 + 820 = ₹5700\nSP per mango = 5700 ÷ 400 = ₹14.25\nPer dozen = 14.25 × 12 = ₹171",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1236,
    "question": "Mohan sold 153 chairs and had a gain equal to the selling price of 68 chairs. What is his profit percentage?",
    "options": [
      "80%",
      "90%",
      "85%",
      "75%"
    ],
    "correct": 0,
    "answer": "80%",
    "solution": "SP of 153 − CP of 153 = SP of 68\nSo CP of 153 chairs = SP of 85 chairs\nProfit % = 68/85 × 100 = 80%",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1237,
    "question": "A shopkeeper bought an article for ₹540. At what price (in ₹) should he sell the article to make 20% profit?",
    "options": [
      "648",
      "636",
      "432",
      "660"
    ],
    "correct": 0,
    "answer": "648",
    "solution": "SP = 540 × 1.2 = ₹648",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1238,
    "question": "A store offers two successive discounts of 12% and 18% on an item. What is the equivalent single discount that a customer would receive if these two discounts were applied together?",
    "options": [
      "26.46%",
      "27.84%",
      "30%",
      "28.64%"
    ],
    "correct": 1,
    "answer": "27.84%",
    "solution": "Equivalent discount = a + b − ab/100\n= 12 + 18 − 216/100 = 27.84%",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1239,
    "question": "Which scheme provides the highest discount among the options given?",
    "options": [
      "Two successive discounts of 8% each",
      "Two successive discounts of 10% each",
      "Two successive discounts of 5% each",
      "Two successive discounts of 8% and 11%"
    ],
    "correct": 1,
    "answer": "Two successive discounts of 10% each",
    "solution": "Use a + b − ab/100\n8%, 8% → 15.36%; 10%, 10% → 19%; 5%, 5% → 9.75%; 8%, 11% → 18.12%\nHighest is two discounts of 10%",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1240,
    "question": "A man sold an article for ₹219, thereby gaining 9.5%. The cost of the article (in ₹) was:",
    "options": [
      "239",
      "198",
      "241",
      "200"
    ],
    "correct": 3,
    "answer": "200",
    "solution": "CP = 219 ÷ 1.095 = ₹200",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1241,
    "question": "Baban sold 150 chairs and had a gain equal to the selling price of 90 chairs. What is his profit percentage?",
    "options": [
      "145%",
      "150%",
      "155%",
      "160%"
    ],
    "correct": 1,
    "answer": "150%",
    "solution": "CP of 150 chairs = SP of 150 − SP of 90 = SP of 60 chairs\nProfit % = 90/60 × 100 = 150%",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1242,
    "question": "Rodney sold 153 chairs and had a gain equal to the selling price of 63 chairs. What is his profit percentage?",
    "options": [
      "80%",
      "75%",
      "70%",
      "65%"
    ],
    "correct": 2,
    "answer": "70%",
    "solution": "CP of 153 chairs = SP of 153 − SP of 63 = SP of 90 chairs\nProfit % = 63/90 × 100 = 70%",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1243,
    "question": "The marked price of a platinum ring is ₹52,300 and it is available for sale at two successive discounts of 20% and 4%. What is the selling price (in ₹) of the platinum ring? (Round off to the nearest rupee.)",
    "options": [
      "40,200",
      "40,033",
      "40,166",
      "40,233"
    ],
    "correct": 2,
    "answer": "40,166",
    "solution": "SP = 52300 × 0.80 × 0.96\n= 41840 × 0.96 = 40166.4 ≈ ₹40,166",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1244,
    "question": "A shopkeeper bought an article for ₹540. At what price (in ₹) should he sell the article to make 10% profit?",
    "options": [
      "606",
      "594",
      "582",
      "486"
    ],
    "correct": 1,
    "answer": "594",
    "solution": "SP = 540 × 1.1 = ₹594",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1245,
    "question": "Asha bought a mixer for ₹2,160 and sold it for ₹1,998. Find the loss percentage.",
    "options": [
      "8.5%",
      "7.5%",
      "8.15%",
      "7.85%"
    ],
    "correct": 1,
    "answer": "7.5%",
    "solution": "Loss = 2160 − 1998 = 162\nLoss% = 162 ÷ 2160 × 100 = 7.5%",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1246,
    "question": "The marked price of an electronic watch in a store is ₹25,960, and it is available at a discount of 20%. What is the price (in ₹) that a customer pays if he buys it from the store?",
    "options": [
      "₹20,876",
      "₹20,867",
      "₹20,768",
      "₹20,786"
    ],
    "correct": 2,
    "answer": "₹20,768",
    "solution": "Price = 25960 × 0.8 = 20768",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1247,
    "question": "400 apples were bought at ₹1240 per hundred and were sold at a profit of ₹840. Find the selling price (in ₹) per dozen of apples.",
    "options": [
      "184",
      "189",
      "174",
      "164"
    ],
    "correct": 2,
    "answer": "174",
    "solution": "Cost = 4 × 1240 = 4960\nSP = 4960 + 840 = 5800 → ₹14.5 per apple\nPer dozen = 14.5 × 12 = 174",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1248,
    "question": "A shopkeeper marks his jackets at 18.8% above the cost price and allows the purchaser a discount of 12.5% for online payment. What profit percentage does the shopkeeper make (correct to two places of decimals)?",
    "options": [
      "5.27%",
      "2.58%",
      "3.95%",
      "4.06%"
    ],
    "correct": 2,
    "answer": "3.95%",
    "solution": "Take CP = 100, MP = 118.8\nSP = 118.8 × 0.875 = 103.95\nProfit = 3.95%",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1249,
    "question": "Two televisions are sold for ₹7,980 each, gaining 5% from one and losing 5% from the other. Find the gain or loss percentage in the whole transaction.",
    "options": [
      "0.5% loss",
      "0.25% loss",
      "0.25% gain",
      "0.5% gain"
    ],
    "correct": 1,
    "answer": "0.25% loss",
    "solution": "Same SP with x% gain and x% loss always gives a loss\nLoss% = x²/100 = 25/100 = 0.25%",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1250,
    "question": "Sachin sold 153 chairs and had a gain equal to the selling price of 85 chairs. What is his profit percentage?",
    "options": [
      "135%",
      "125%",
      "120%",
      "130%"
    ],
    "correct": 1,
    "answer": "125%",
    "solution": "SP of 153 − CP of 153 = SP of 85\nCP of 153 = SP of 68\nProfit = 85/68 × 100 = 125%",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1251,
    "question": "A man sold an article for ₹222, there by gaining 20%. The cost of the article (in ₹) was:",
    "options": [
      "266",
      "178",
      "185",
      "278"
    ],
    "correct": 2,
    "answer": "185",
    "solution": "CP = 222 ÷ 1.2 = 185",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1252,
    "question": "The marked price of an article is ₹60,000. It is sold at successive discounts of 10%, 15% and 20%. Find the selling price of the article.",
    "options": [
      "₹36,720",
      "₹36,710",
      "₹36,750",
      "₹36,700"
    ],
    "correct": 0,
    "answer": "₹36,720",
    "solution": "SP = 60000 × 0.9 × 0.85 × 0.8\n= 36720",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1253,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 32% less than what is written on it. Find his profit percentage.",
    "options": [
      "48 2/17%",
      "46 1/17%",
      "47 1/17%",
      "49 2/17%"
    ],
    "correct": 2,
    "answer": "47 1/17%",
    "solution": "He gives 68 g for the price of 100 g\nProfit% = 32/68 × 100 = 800/17 = 47 1/17%",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1254,
    "question": "The ratio of the cost price to the selling price of an article is 2 : 5. The profit is ₹210. What is the selling price of the article?",
    "options": [
      "₹350",
      "₹380",
      "₹420",
      "₹450"
    ],
    "correct": 0,
    "answer": "₹350",
    "solution": "Profit = 5 − 2 = 3 parts = ₹210, so 1 part = ₹70\nSP = 5 × 70 = ₹350",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1255,
    "question": "The selling price of an article is ₹4200. If the profit is ₹200, then what is the profit percentage?",
    "options": [
      "8%",
      "5%",
      "10%",
      "15%"
    ],
    "correct": 1,
    "answer": "5%",
    "solution": "CP = 4200 − 200 = ₹4000\nProfit % = 200/4000 × 100 = 5%",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1256,
    "question": "Ketan bought a shirt and sold it to Mahesh at a profit of 5%. Mahesh sold it to David at a loss of 24%. If David paid ₹3990, then the cost price (in ₹) of the shirt Ketan bought is",
    "options": [
      "5150",
      "4800",
      "5000",
      "4750"
    ],
    "correct": 2,
    "answer": "5000",
    "solution": "CP × 1.05 × 0.76 = 3990\nCP × 0.798 = 3990\nCP = ₹5000",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1257,
    "question": "What is the single per cent discount equivalent to two successive discounts of 18.5% and 11.5%?",
    "options": [
      "30%",
      "27%",
      "27.8725%",
      "32.1275%"
    ],
    "correct": 2,
    "answer": "27.8725%",
    "solution": "Equivalent = a + b − ab/100\n= 18.5 + 11.5 − 2.1275 = 27.8725%",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1258,
    "question": "A man sold an article for ₹217, thereby gaining 8.5%. The cost of the article (in ₹) was:",
    "options": [
      "198",
      "238",
      "235",
      "200"
    ],
    "correct": 3,
    "answer": "200",
    "solution": "CP = 217 ÷ 1.085 = ₹200",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1259,
    "question": "100 guavas were bought at ₹1210 per hundred and were sold at a profit of ₹965. Find the selling price (in ₹) per dozen of guavas.",
    "options": [
      "256",
      "266",
      "261",
      "271"
    ],
    "correct": 2,
    "answer": "261",
    "solution": "SP of 100 guavas = 1210 + 965 = ₹2175\nSP per dozen = 2175 × 12 ÷ 100 = ₹261",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1260,
    "question": "The cost price of 12 pens is equal to the selling price of 9 pens. Find the profit percentage.",
    "options": [
      "21%",
      "31%",
      "33 1/3%",
      "27 1/4%"
    ],
    "correct": 2,
    "answer": "33 1/3%",
    "solution": "Selling 9 pens recovers the cost of 12, so profit = 3 pens on cost of 9\nProfit % = 3/9 × 100 = 33 1/3%",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1261,
    "question": "An article is marked at ₹950. If it is sold at a discount of 20%, then the selling price becomes 2.5 times of its cost price. What is the cost price?",
    "options": [
      "₹318",
      "₹304",
      "₹312",
      "₹299"
    ],
    "correct": 1,
    "answer": "₹304",
    "solution": "SP = 950 × 0.8 = ₹760\nCP = 760 ÷ 2.5 = ₹304",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1262,
    "question": "A man sold an article for ₹216, there by gaining 12.5%. The cost of the article (in ₹) was:",
    "options": [
      "189",
      "243",
      "246",
      "192"
    ],
    "correct": 3,
    "answer": "192",
    "solution": "CP = SP ÷ 1.125\n= 216 ÷ 1.125 = 192",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1263,
    "question": "400 pears were bought at ₹1250 per hundred and were sold at a profit of ₹900. Find the selling price (in ₹) per dozen of pears.",
    "options": [
      "192",
      "177",
      "187",
      "167"
    ],
    "correct": 1,
    "answer": "177",
    "solution": "CP = 4 × 1250 = 5000\nSP = 5000 + 900 = 5900\nSP per pear = 5900 ÷ 400 = 14.75\nPer dozen = 14.75 × 12 = 177",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1264,
    "question": "The marked price of an article is ₹3,500. If the selling price is ₹2,800, then the discount percent is:",
    "options": [
      "20%",
      "17.9%",
      "18.5%",
      "15%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Discount = 3500 − 2800 = 700\nDiscount % = 700/3500 × 100 = 20%",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1265,
    "question": "An article is sold at a profit of ₹120. The profit percentage is 30 percent. What is the selling price of the article?",
    "options": [
      "₹520",
      "₹500",
      "₹480",
      "₹450"
    ],
    "correct": 0,
    "answer": "₹520",
    "solution": "30% of CP = 120, so CP = 400\nSP = 400 + 120 = ₹520",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1266,
    "question": "A person makes a profit of 25 percent on the selling price. What is the ratio of the profit on the article to its cost price?",
    "options": [
      "1 : 3",
      "3 : 1",
      "3 : 2",
      "2 : 3"
    ],
    "correct": 0,
    "answer": "1 : 3",
    "solution": "Let SP = 100, profit = 25\nCP = 100 − 25 = 75\nProfit : CP = 25 : 75 = 1 : 3",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1267,
    "question": "The selling price of an article is ₹4400. If the profit is ₹400, then what is the profit percentage?",
    "options": [
      "12 percent",
      "10 percent",
      "15 percent",
      "20 percent"
    ],
    "correct": 1,
    "answer": "10 percent",
    "solution": "CP = 4400 − 400 = 4000\nProfit % = 400/4000 × 100 = 10%",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1268,
    "question": "The marked price of an article is 30% above the cost price, and the article is sold at 10% less than the marked price. The profit percentage is:",
    "options": [
      "15%",
      "19%",
      "13%",
      "17%"
    ],
    "correct": 3,
    "answer": "17%",
    "solution": "Let CP = 100, so MP = 130\nSP = 130 × 0.9 = 117\nProfit = 17%",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1269,
    "question": "Kanchan bought a ring and sold it to Mohan at a profit of 5%. Mohan sold it to Pramod at a loss of 25%. If Pramod paid ₹3150, then the cost price (in ₹) of the ring Kanchan bought is",
    "options": [
      "4000",
      "3750",
      "3800",
      "4150"
    ],
    "correct": 0,
    "answer": "4000",
    "solution": "CP × 1.05 × 0.75 = 3150\nCP × 0.7875 = 3150\nCP = ₹4000",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1270,
    "question": "A retailer offers a discount scheme where customers receive a 10% discount on purchases between ₹1,000 and ₹5,000, and a 20% discount on purchases above ₹5,000. If a customer buys goods worth ₹6,000, how much will they save (in ₹) compared to the original price?",
    "options": [
      "1,000",
      "1,100",
      "1,200",
      "1,300"
    ],
    "correct": 2,
    "answer": "1,200",
    "solution": "₹6,000 is above ₹5,000, so the discount is 20%\nSaving = 20% of 6000 = ₹1,200",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1271,
    "question": "If the cost price of 28 cricket bats is the same as the selling price of 32 cricket bats, then the loss percentage is:",
    "options": [
      "14.3%",
      "32%",
      "12.5%",
      "28%"
    ],
    "correct": 2,
    "answer": "12.5%",
    "solution": "28 × CP = 32 × SP, so SP/CP = 28/32\nLoss on 32 bats = 4 bats' CP\nLoss % = 4/32 × 100 = 12.5%",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1272,
    "question": "400 apples were bought at ₹1220 per hundred and were sold at a profit of ₹920. Find the selling price (in ₹) per dozen of apples.",
    "options": [
      "184",
      "164",
      "174",
      "189"
    ],
    "correct": 2,
    "answer": "174",
    "solution": "Cost of 400 apples = 4 × 1220 = ₹4880\nSP = 4880 + 920 = ₹5800\nSP per apple = 5800 ÷ 400 = ₹14.50\nSP per dozen = 12 × 14.50 = ₹174",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1273,
    "question": "In a medical store, the marked price of an injection is ₹6,490. The medical store owner gives a discount of 18% on its sale. What is the sale price (in ₹) of the injection? (Rounded off to the nearest rupee.)",
    "options": [
      "5,112",
      "5,421",
      "5,322",
      "5,233"
    ],
    "correct": 2,
    "answer": "5,322",
    "solution": "Sale price = 6490 × 0.82\n= 5321.8 ≈ ₹5,322",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1274,
    "question": "100 chickooes were bought at ₹1210 per hundred and were sold at a profit of ₹940. Find the selling price (in ₹) per dozen of chickooes.",
    "options": [
      "268",
      "258",
      "253",
      "263"
    ],
    "correct": 1,
    "answer": "258",
    "solution": "Cost of 100 = ₹1210\nSP = 1210 + 940 = ₹2150\nSP per chickoo = ₹21.50\nSP per dozen = 12 × 21.50 = ₹258",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1275,
    "question": "A company offers a buy 2 get 1 free scheme on pens priced at ₹10 each. What is the effective discount percentage?",
    "options": [
      "27 2/3%",
      "27 1/3%",
      "33 2/3%",
      "33 1/3%"
    ],
    "correct": 3,
    "answer": "33 1/3%",
    "solution": "Customer gets 3 pens worth ₹30 for ₹20\nDiscount = 10/30 × 100\n= 33 1/3%",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1276,
    "question": "A person buys a ceiling fan for ₹2,200 and sells it at a loss of 35%. What is the selling price of the ceiling fan?",
    "options": [
      "₹1,410",
      "₹1,430",
      "₹1,420",
      "₹1,440"
    ],
    "correct": 1,
    "answer": "₹1,430",
    "solution": "SP = 2200 × (100 − 35)/100\n= 2200 × 0.65 = ₹1,430",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1277,
    "question": "If 50 bananas be sold for ₹160 at a loss of 20%. How many bananas should he sell for ₹1,540 so as to make 10% profit?",
    "options": [
      "320",
      "300",
      "360",
      "350"
    ],
    "correct": 3,
    "answer": "350",
    "solution": "CP of 50 bananas = 160 ÷ 0.8 = 200, so CP of one = ₹4\nSP of one at 10% profit = ₹4.40\nNumber = 1540 ÷ 4.4 = 350",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1278,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 48% less than what is written on it. Find his profit percentage.",
    "options": [
      "91 4/13%",
      "94 8/13%",
      "93 5/13%",
      "92 4/13%"
    ],
    "correct": 3,
    "answer": "92 4/13%",
    "solution": "For a marked 100 g he gives only 52 g but charges for 100 g\nProfit = 48/52 × 100 = 1200/13 = 92 4/13%",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1279,
    "question": "What percentage above the cost price of an article should be marked so as to gain 25% after allowing a discount of 20%?",
    "options": [
      "65.25%",
      "36.25%",
      "63.25%",
      "56.25%"
    ],
    "correct": 3,
    "answer": "56.25%",
    "solution": "Let CP = 100, so SP = 125\nMP × 0.8 = 125, so MP = 156.25\nMark-up = 56.25%",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1280,
    "question": "400 custard apples were bought at ₹1200 per hundred and were sold at a profit of ₹900. Find the selling price (in ₹) per dozen of custard apples.",
    "options": [
      "171",
      "181",
      "161",
      "186"
    ],
    "correct": 0,
    "answer": "171",
    "solution": "CP = 4 × 1200 = 4800, SP = 4800 + 900 = 5700\nSP of one = 5700 ÷ 400 = 14.25\nSP per dozen = 14.25 × 12 = 171",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1281,
    "question": "A man sold an article for ₹221, there by gaining 10.5%. The cost of the article (in ₹) was:",
    "options": [
      "247",
      "244",
      "200",
      "198"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "CP = 221 ÷ 1.105\nCP = ₹200",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1282,
    "question": "The marked price of a wrist watch is ₹1,200. It is sold at two successive discounts of 5% and 8%, respectively. Find its selling price.",
    "options": [
      "₹1,048.80",
      "₹1,052.60",
      "₹1,070.85",
      "₹1,085.65"
    ],
    "correct": 0,
    "answer": "₹1,048.80",
    "solution": "SP = 1200 × 0.95 × 0.92\n= 1140 × 0.92 = ₹1,048.80",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1283,
    "question": "Bipin offers a discount scheme that on buying 7 notebooks, get 3 for free. What will be the sale price (in ₹) of a notebook with a marked price ₹185, if the equivalent percentage discount is applied?",
    "options": [
      "129.50",
      "130",
      "130.50",
      "129"
    ],
    "correct": 0,
    "answer": "129.50",
    "solution": "Pay for 7, get 10: discount = 3/10 = 30%\nSale price = 185 × 0.7 = ₹129.50",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1284,
    "question": "400 oranges were bought at ₹1250 per hundred and were sold at a profit of ₹1000. Find the selling price (in ₹) per dozen of oranges.",
    "options": [
      "180",
      "190",
      "195",
      "170"
    ],
    "correct": 0,
    "answer": "180",
    "solution": "CP = 4 × 1250 = 5000, SP = 6000\nSP of one = 6000 ÷ 400 = 15\nSP per dozen = 15 × 12 = 180",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1285,
    "question": "A shopkeeper bought an article for ₹500. At what price (in ₹) should he sell the article to make 22% profit?",
    "options": [
      "390",
      "598",
      "610",
      "622"
    ],
    "correct": 2,
    "answer": "610",
    "solution": "SP = 500 × 1.22\n= ₹610",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1286,
    "question": "While selling 15 balls for ₹1,220, there is loss equal to the cost price of 5 balls. The cost price (in ₹) of one ball is:",
    "options": [
      "145",
      "122",
      "112",
      "120"
    ],
    "correct": 1,
    "answer": "122",
    "solution": "SP of 15 balls = CP of 15 − CP of 5 = CP of 10 balls\nCP of 10 balls = 1220\nCP of one ball = ₹122",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1287,
    "question": "A merchant fixes the marked price of his goods at 50% above the cost price. He sells his goods at 12% discount. His percentage of profit is:",
    "options": [
      "37%",
      "32%",
      "43%",
      "35%"
    ],
    "correct": 1,
    "answer": "32%",
    "solution": "Let CP = 100, MP = 150\nSP = 150 × 0.88 = 132\nProfit = 32%",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1288,
    "question": "Rakesh sold 150 chairs and had a gain equal to the selling price of 75 chairs. What is his profit percentage?",
    "options": [
      "110%",
      "95%",
      "100%",
      "105%"
    ],
    "correct": 2,
    "answer": "100%",
    "solution": "CP of 150 = SP of 150 − SP of 75 = SP of 75\nGain = SP of 75 = CP of 150\nProfit = 100%",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1289,
    "question": "A vendor bought 120 shirts at the rate of ₹375 per shirt and sold them for ₹48,600. What is his gain/loss percentage?",
    "options": [
      "Gain 8%",
      "Loss 12%",
      "Loss 8%",
      "Gain 12%"
    ],
    "correct": 0,
    "answer": "Gain 8%",
    "solution": "CP = 120 × 375 = ₹45,000\nGain = 48600 − 45000 = ₹3,600\nGain % = 3600/45000 × 100 = 8%",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1290,
    "question": "Mandar bought a calculator and sold it to Ketan at a profit of 5%. Ketan sold it to Tushar at a loss of 25%. If Tushar paid ₹3780, then the cost price (in ₹) of the calculator Mandar bought is",
    "options": [
      "4800",
      "4550",
      "4600",
      "4950"
    ],
    "correct": 0,
    "answer": "4800",
    "solution": "CP × 1.05 × 0.75 = 3780\nCP × 0.7875 = 3780\nCP = ₹4800",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1291,
    "question": "Find the effective discount for the scheme 'buy 10, get 6 free'.",
    "options": [
      "60%",
      "37.5%",
      "73.5%",
      "62.5%"
    ],
    "correct": 1,
    "answer": "37.5%",
    "solution": "Customer gets 16 items for the price of 10\nDiscount = 6/16 × 100 = 37.5%",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1292,
    "question": "A book was purchased for ₹1,020 and sold for ₹1,224. Find the profit percentage.",
    "options": [
      "18%",
      "19%",
      "21%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Profit = 1224 − 1020 = ₹204\nProfit % = 204/1020 × 100 = 20%",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1293,
    "question": "Rupesh sold 153 chairs and had a gain equal to the selling price of 53 chairs. What is his profit percentage?",
    "options": [
      "53%",
      "63%",
      "58%",
      "48%"
    ],
    "correct": 0,
    "answer": "53%",
    "solution": "CP of 153 chairs = SP of 153 − SP of 53 = SP of 100 chairs\nGain = SP of 53 chairs\nProfit % = 53/100 × 100 = 53%",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1294,
    "question": "What is the effective discount per cent if a shopkeeper offers a scheme, \"Buy five and get three free\"?",
    "options": [
      "37.5%",
      "41.5%",
      "33.8%",
      "35.5%"
    ],
    "correct": 0,
    "answer": "37.5%",
    "solution": "Customer gets 8 items for the price of 5\nDiscount = 3/8 × 100 = 37.5%",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1295,
    "question": "The selling price of an article is ₹336. The loss percentage is 30%. What is the cost price of the article?",
    "options": [
      "₹450",
      "₹480",
      "₹460",
      "₹520"
    ],
    "correct": 1,
    "answer": "₹480",
    "solution": "SP = 70% of CP\nCP = 336 ÷ 0.7 = ₹480",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1296,
    "question": "An article is sold at a loss of 25 percent. The discount given is equal to 5/11 of the selling price. What is the ratio of the marked price of the article to its cost price?",
    "options": [
      "11 : 12",
      "5 : 7",
      "12 : 11",
      "9 : 15"
    ],
    "correct": 2,
    "answer": "12 : 11",
    "solution": "Let CP = 100, so SP = 75\nDiscount = 5/11 × 75 = 375/11\nMP = 75 + 375/11 = 1200/11\nMP : CP = 1200/11 : 100 = 12 : 11",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1297,
    "question": "A person sells 20 articles at ₹50 per article after giving a 30 percent discount. He earns a profit of 25 percent. If no discount had been given, what would the profit percentage be?",
    "options": [
      "78.57%",
      "78.46%",
      "70%",
      "72%"
    ],
    "correct": 0,
    "answer": "78.57%",
    "solution": "CP per article = 50 ÷ 1.25 = ₹40\nMP = 50 ÷ 0.7 = 500/7 ≈ ₹71.43\nProfit without discount = 71.43 − 40 = 31.43\nProfit % = 31.43/40 × 100 ≈ 78.57%",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1298,
    "question": "The marked price of an article is 120 percent of its cost price. Its selling price is 90 percent of the marked price. What is the profit percentage?",
    "options": [
      "10 percent",
      "8 percent",
      "5 percent",
      "12 percent"
    ],
    "correct": 1,
    "answer": "8 percent",
    "solution": "Let CP = 100, then MP = 120\nSP = 90% of 120 = 108\nProfit = 8%",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1299,
    "question": "Which of the following will have the highest selling price?",
    "options": [
      "Marked price = Rs. 9000 and Discount = 40 percent",
      "Marked price = Rs. 8000 and Discount = 50 percent",
      "Marked price = Rs. 5000 and Discount = 25 percent",
      "Marked price = Rs. 4000 and Discount = 10 percent"
    ],
    "correct": 0,
    "answer": "Marked price = Rs. 9000 and Discount = 40 percent",
    "solution": "SP = MP × (100 − discount)%\n9000 × 0.6 = 5400; 8000 × 0.5 = 4000\n5000 × 0.75 = 3750; 4000 × 0.9 = 3600\nHighest is Rs. 5400",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1300,
    "question": "Which of the following will have marked price Rs. 5000?",
    "options": [
      "Selling price = Rs. 4800 and Discount = 10 percent",
      "Selling price = Rs. 4000 and Discount = 20 percent",
      "Selling price = Rs. 4500 and Discount = 12 percent",
      "Selling price = Rs. 3000 and Discount = 30 percent"
    ],
    "correct": 1,
    "answer": "Selling price = Rs. 4000 and Discount = 20 percent",
    "solution": "MP = SP ÷ (1 − discount)\n4000 ÷ 0.8 = 5000\nOthers: 4800 ÷ 0.9 ≈ 5333, 4500 ÷ 0.88 ≈ 5114, 3000 ÷ 0.7 ≈ 4286",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1301,
    "question": "The cost price of 120 articles is same as the selling price of y articles. If there is a loss of 4 percent, then what is the value of y? (Cost price of all the articles is same. Selling price of all the articles is same)",
    "options": [
      "125",
      "100",
      "130",
      "90"
    ],
    "correct": 0,
    "answer": "125",
    "solution": "Loss 4% means SP = 0.96 × CP for each article\ny × 0.96 CP = 120 CP\ny = 120 ÷ 0.96 = 125",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1302,
    "question": "An article is sold for 30 percent profit. The value of discount given is equal to the (2/5) of the selling price. What is the cost price of the article?",
    "options": [
      "(91/50) of marked price",
      "(50/91) of marked price",
      "(20/41) of marked price",
      "(41/20) of marked price"
    ],
    "correct": 1,
    "answer": "(50/91) of marked price",
    "solution": "SP = 1.3 × CP\nMP = SP + (2/5)SP = 1.4 × SP = 1.82 × CP\nCP = MP ÷ 1.82 = (50/91) of MP",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 1303,
    "question": "Which of the following will have selling price Rs. 3500?",
    "options": [
      "Marked price = Rs. 4000 and Discount = 15 percent",
      "Marked price = Rs. 4500 and Discount = 10 percent",
      "Marked price = Rs. 5500 and Discount = 40 percent",
      "Marked price = Rs. 5000 and Discount = 30 percent"
    ],
    "correct": 3,
    "answer": "Marked price = Rs. 5000 and Discount = 30 percent",
    "solution": "SP = MP × (100 − discount)%\n4000 × 0.85 = 3400; 4500 × 0.9 = 4050\n5500 × 0.6 = 3300; 5000 × 0.7 = 3500",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1304,
    "question": "Marked price of an article is 20 percent more than its cost price. It is sold at a profit of 10 percent. Marked price of article is Rs. 1200. What is the selling price of the article?",
    "options": [
      "Rs. 1200",
      "Rs. 1100",
      "Rs. 1500",
      "Rs. 1800"
    ],
    "correct": 1,
    "answer": "Rs. 1100",
    "solution": "CP = 1200 ÷ 1.2 = Rs. 1000\nSP = 1000 × 1.1 = Rs. 1100",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1305,
    "question": "Cost price of an article is Rs. 480. The profit percentage is 10 percent. What is the value of profit?",
    "options": [
      "Rs. 50",
      "Rs. 45",
      "Rs. 48",
      "Rs. 52"
    ],
    "correct": 2,
    "answer": "Rs. 48",
    "solution": "Profit = 10% of 480\n= Rs. 48",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1306,
    "question": "A person has a loss of 25 percent on selling price. What will be his loss percentage on the cost price?",
    "options": [
      "15 percent",
      "10 percent",
      "20 percent",
      "12 percent"
    ],
    "correct": 2,
    "answer": "20 percent",
    "solution": "Let SP = 100, then loss = 25 and CP = 125\nLoss % on CP = 25 ÷ 125 × 100 = 20%",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1307,
    "question": "When an article is sold for a discount of 40 percent, then there is a profit 50 percent. If the cost price of article is Rs. 1000, then what is the marked price?",
    "options": [
      "Rs. 2500",
      "Rs. 2000",
      "Rs. 2800",
      "Rs. 1500"
    ],
    "correct": 0,
    "answer": "Rs. 2500",
    "solution": "SP = 1000 × 1.5 = Rs. 1500\nSP = 60% of MP\nMP = 1500 ÷ 0.6 = Rs. 2500",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1308,
    "question": "An article is sold for 25 percent loss. The value of discount given is (5/9) of the selling price. What is the marked price of the article?",
    "options": [
      "(6/7) of cost price",
      "(7/6) of cost price",
      "(9/7) of cost price",
      "(7/9) of cost price"
    ],
    "correct": 1,
    "answer": "(7/6) of cost price",
    "solution": "SP = (3/4) × CP\nMP = SP + (5/9)SP = (14/9) × SP\nMP = (14/9) × (3/4) × CP = (7/6) of CP",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 1309,
    "question": "The marked price of an article is Rs. 1000. It is sold at a discount of 30 percent. If the cost price of the article is Rs. 520, then what is the value of profit?",
    "options": [
      "Rs. 180",
      "Rs. 290",
      "Rs. 210",
      "Rs. 240"
    ],
    "correct": 0,
    "answer": "Rs. 180",
    "solution": "SP = 1000 × 0.7 = Rs. 700\nProfit = 700 − 520 = Rs. 180",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1310,
    "question": "Cost price of an article is Rs. 5000. The loss percentage is 30 percent. What is the selling price of the article?",
    "options": [
      "Rs. 3800",
      "Rs. 3500",
      "Rs. 4200",
      "Rs. 4000"
    ],
    "correct": 1,
    "answer": "Rs. 3500",
    "solution": "SP = 5000 × (100 − 30)/100\n= 5000 × 0.7 = Rs. 3500",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1311,
    "question": "A person has a loss of 20 percent on selling price. What will be his loss percentage on the cost price?",
    "options": [
      "37.5 percent",
      "25 percent",
      "16.67 percent",
      "18 percent"
    ],
    "correct": 2,
    "answer": "16.67 percent",
    "solution": "Let SP = 100; loss = 20, so CP = 120\nLoss % on CP = 20/120 × 100\n= 16.67%",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1312,
    "question": "Marked price of an article is Rs. X. A person purchased it for Rs. Y after a discount of 30 percent on marked price. He then sold it for Rs. Z. If Z is 25 percent more than X, then Z is how much percent more/less than Y?",
    "options": [
      "70 percent less",
      "78.57 percent more",
      "42.5 percent more",
      "48.75 percent less"
    ],
    "correct": 1,
    "answer": "78.57 percent more",
    "solution": "Let X = 100; Y = 70; Z = 125\nZ − Y = 55\n55/70 × 100 = 78.57% more",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1313,
    "question": "Two successive discounts of 25 percent and 20 percent are given on an article. What is the net discount?",
    "options": [
      "50 percent",
      "45 percent",
      "40 percent",
      "35 percent"
    ],
    "correct": 2,
    "answer": "40 percent",
    "solution": "Net = 25 + 20 − (25 × 20)/100\n= 45 − 5 = 40%",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1314,
    "question": "Two successive discounts of 50 percent and 30 percent are given on an article. What is the net discount?",
    "options": [
      "70 percent",
      "75 percent",
      "65 percent",
      "80 percent"
    ],
    "correct": 2,
    "answer": "65 percent",
    "solution": "Net = 50 + 30 − (50 × 30)/100\n= 80 − 15 = 65%",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1315,
    "question": "A person sells an article at the profit of 10 percent. Cost price and selling price both are decreased by 20 percent. What will be the new profit percentage?",
    "options": [
      "10 percent",
      "15 percent",
      "18 percent",
      "12 percent"
    ],
    "correct": 0,
    "answer": "10 percent",
    "solution": "Let CP = 100, SP = 110\nNew CP = 80, new SP = 88\nProfit % = 8/80 × 100 = 10%",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1316,
    "question": "Cost price of 20 articles is Rs. 260. Selling price of 25 articles is Rs. 260. What is the profit/loss percentage? (Cost price of all the articles is same. Selling price of all the articles is same.)",
    "options": [
      "20 percent loss",
      "22 percent profit",
      "25 percent loss",
      "30 percent profit"
    ],
    "correct": 0,
    "answer": "20 percent loss",
    "solution": "CP of one = 260/20 = 13\nSP of one = 260/25 = 10.4\nLoss % = 2.6/13 × 100 = 20% loss",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1317,
    "question": "The marked price of an article is Rs. 5000. The cost price of the article is Rs. 3000. It is sold at a profit of 25 percent. What is the discount percentage?",
    "options": [
      "20 percent",
      "25 percent",
      "30 percent",
      "15 percent"
    ],
    "correct": 1,
    "answer": "25 percent",
    "solution": "SP = 3000 × 1.25 = 3750\nDiscount = 5000 − 3750 = 1250\nDiscount % = 1250/5000 × 100 = 25%",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1318,
    "question": "The marked price of an article is 25 percent more than its cost price. What maximum discount percentage can be offered on this article so that there is no loss?",
    "options": [
      "30 percent",
      "25 percent",
      "40 percent",
      "20 percent"
    ],
    "correct": 3,
    "answer": "20 percent",
    "solution": "Let CP = 100, MP = 125\nMax discount = 25 (sell at CP)\n25/125 × 100 = 20%",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1319,
    "question": "Ratio of the value of loss incurred on an article to the selling price of the article is 7 : 11. What is the loss percentage?",
    "options": [
      "40.80 percent",
      "38.89 percent",
      "35.57 percent",
      "45 percent"
    ],
    "correct": 1,
    "answer": "38.89 percent",
    "solution": "Loss = 7k, SP = 11k, so CP = 18k\nLoss % = 7/18 × 100 ≈ 38.89%",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1320,
    "question": "Ratio of the value of loss incurred on an article to the selling price of the article is 5 : 7. What is the loss percentage?",
    "options": [
      "45 percent",
      "42.75 percent",
      "38.11 percent",
      "41.67 percent"
    ],
    "correct": 3,
    "answer": "41.67 percent",
    "solution": "Loss = 5k, SP = 7k, so CP = 12k\nLoss % = 5/12 × 100 ≈ 41.67%",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1321,
    "question": "An article is sold for 25 percent loss. The value of discount given is equal to the (5/9) of the selling price. Cost price of the article is what percent of its marked price?",
    "options": [
      "85.71 percent",
      "80.12 percent",
      "82 percent",
      "84 percent"
    ],
    "correct": 0,
    "answer": "85.71 percent",
    "solution": "Let CP = 100, then SP = 75\nDiscount = 5/9 × 75 = 125/3, so MP = 75 + 125/3 = 350/3\nCP/MP = 100 × 3/350 = 6/7 ≈ 85.71%",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1322,
    "question": "Total marked price of 600 articles is Rs. 450. 40 percent discount is given. What will be the selling price for 18000 such articles? (marked price of each article is same)",
    "options": [
      "Rs. 7600",
      "Rs. 8100",
      "Rs. 8600",
      "Rs. 7800"
    ],
    "correct": 1,
    "answer": "Rs. 8100",
    "solution": "MP of 18000 articles = 450 × 18000/600 = Rs. 13500\nSP = 60% of 13500 = Rs. 8100",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1323,
    "question": "The difference between cost price and selling price of an article is Rs. 504. Loss percentage is 18 percent. What is the selling price of the article?",
    "options": [
      "Rs. 2296",
      "Rs. 2476",
      "Rs. 2350",
      "Rs. 2380"
    ],
    "correct": 0,
    "answer": "Rs. 2296",
    "solution": "18% of CP = 504 → CP = Rs. 2800\nSP = 2800 − 504 = Rs. 2296",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1324,
    "question": "The marked price of an article is Rs. 3000. The cost price of the article is Rs. 2000. It is sold at a profit of 30 percent. What is the discount percentage?",
    "options": [
      "12 percentage",
      "15 percentage",
      "13.33 percentage",
      "18 percentage"
    ],
    "correct": 2,
    "answer": "13.33 percentage",
    "solution": "SP = 2000 × 1.3 = Rs. 2600\nDiscount = 3000 − 2600 = 400\nDiscount % = 400/3000 × 100 ≈ 13.33%",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1325,
    "question": "The marked price of an article is 45 percent more than its cost price. What maximum discount percentage can be offered on this article so that there is no loss?",
    "options": [
      "32 percent",
      "31.03 percent",
      "35 percent",
      "34.57 percent"
    ],
    "correct": 1,
    "answer": "31.03 percent",
    "solution": "Let CP = 100, MP = 145\nMaximum discount = 45 (so that SP = CP)\nDiscount % = 45/145 × 100 ≈ 31.03%",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1326,
    "question": "Cost price of an article is Rs. 4800. The loss percentage is 40 percent. What is the selling price of the article?",
    "options": [
      "Rs. 2880",
      "Rs. 2500",
      "Rs. 2750",
      "Rs. 2875"
    ],
    "correct": 0,
    "answer": "Rs. 2880",
    "solution": "SP = 60% of CP\n0.6 × 4800 = Rs. 2880",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1327,
    "question": "The ratio of selling price of an article to the cost price of the article is 5 : 4. What is the profit percentage?",
    "options": [
      "25 percent",
      "20 percent",
      "15 percent",
      "10 percent"
    ],
    "correct": 0,
    "answer": "25 percent",
    "solution": "SP = 5k, CP = 4k, profit = k\nProfit % = 1/4 × 100 = 25%",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1328,
    "question": "The marked price of an article is 450 percent of its cost price. Its cost price is 25 percent of its selling price. What is the discount percentage?",
    "options": [
      "11.11 percent",
      "22.22 percent",
      "9.09 percent",
      "10 percent"
    ],
    "correct": 0,
    "answer": "11.11 percent",
    "solution": "Let CP = 100: MP = 450, SP = 4 × 100 = 400\nDiscount = 50\nDiscount % = 50/450 × 100 ≈ 11.11%",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1329,
    "question": "After two successive discounts of 20 percent and 25 percent an article is sold for Rs. 18000. What is the marked price of the article?",
    "options": [
      "Rs. 30000",
      "Rs. 27000",
      "Rs. 35200",
      "Rs. 38250"
    ],
    "correct": 0,
    "answer": "Rs. 30000",
    "solution": "SP = MP × 0.8 × 0.75 = 0.6 × MP\nMP = 18000 ÷ 0.6 = Rs. 30000",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1330,
    "question": "Marked price of an article is Rs. 4000. After giving two successive discounts of 25 percent and A percent, the article is sold for Rs. 2400. What is the value of A?",
    "options": [
      "15",
      "20",
      "10",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "After 25% discount: 4000 × 0.75 = 3000\n2400/3000 = 0.8, so second discount = 20%\nA = 20",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1331,
    "question": "What is the cost price of an article which is sold for ₹1,566 with 8% profit?",
    "options": [
      "₹1,420",
      "₹1,390",
      "₹1,450",
      "₹1,400"
    ],
    "correct": 2,
    "answer": "₹1,450",
    "solution": "CP = 1566 ÷ 1.08\n= ₹1,450",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1332,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 46% less than what is written on it. Find his profit percentage.",
    "options": [
      "87 10/27%",
      "85 5/27%",
      "84 5/27%",
      "86 6/27%"
    ],
    "correct": 1,
    "answer": "85 5/27%",
    "solution": "For a marked 100 g he gives 54 g but charges for 100 g\nProfit = 46 on 54\n46/54 × 100 = 85 5/27%",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1333,
    "question": "A student was getting the following four offers on the purchase of a book:\nI - Two successive discounts of 20% and 20%\nII - Two successive discounts of 25% and 15%\nIII - Two successive discounts of 30% and 10%\nIV - Two successive discounts of 5% and 35%\nWhich scheme offers the most discount to the student?",
    "options": [
      "III",
      "II",
      "IV",
      "I"
    ],
    "correct": 2,
    "answer": "IV",
    "solution": "Net = a + b − ab/100\nI: 36%, II: 36.25%, III: 37%\nIV: 40 − 1.75 = 38.25%, the largest",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1334,
    "question": "A shopkeeper bought an article for ₹520. At what price (in ₹) should he sell the article to make 10% profit?",
    "options": [
      "560",
      "572",
      "468",
      "584"
    ],
    "correct": 1,
    "answer": "572",
    "solution": "SP = 520 × 1.1\n= 572",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1335,
    "question": "A customer could not decide between a discount of 40% or two successive discounts of 25% and 15% to buy a certain article. What is the difference between both the discounts?",
    "options": [
      "3.25%",
      "2.75%",
      "2.25%",
      "3.75%"
    ],
    "correct": 3,
    "answer": "3.75%",
    "solution": "Successive: 25 + 15 − (25 × 15)/100 = 36.25%\nDifference = 40 − 36.25 = 3.75%",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1336,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 26% less than what is written on it. Find his profit percentage.",
    "options": [
      "37 10/37%",
      "34 5/37%",
      "35 5/37%",
      "36 6/37%"
    ],
    "correct": 2,
    "answer": "35 5/37%",
    "solution": "For a marked 100 g he gives 74 g\nProfit = 26 on 74\n26/74 × 100 = 35 5/37%",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1337,
    "question": "If the marked price of an article is ₹7,895 and the discount offered is 4.2%, then the selling price (in ₹) is:",
    "options": [
      "7,563.41",
      "7,635.41",
      "7,456.31",
      "7,364.51"
    ],
    "correct": 0,
    "answer": "7,563.41",
    "solution": "SP = 7895 × (100 − 4.2)/100\n= 7895 × 0.958 = 7,563.41",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1338,
    "question": "If the cost price of a camera is 75% of its selling price, then the profit per cent is:",
    "options": [
      "33 1/3%",
      "25%",
      "16 2/3%",
      "24%"
    ],
    "correct": 0,
    "answer": "33 1/3%",
    "solution": "Let SP = 100, CP = 75\nProfit = 25 on 75\n25/75 × 100 = 33 1/3%",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1339,
    "question": "400 apples were bought at ₹1200 per hundred and were sold at a profit of ₹800. Find the selling price (in ₹) per dozen of apples.",
    "options": [
      "158",
      "168",
      "183",
      "178"
    ],
    "correct": 1,
    "answer": "168",
    "solution": "CP of 400 = 4 × 1200 = 4800\nSP = 4800 + 800 = 5600 → ₹14 per apple\nPer dozen = 14 × 12 = 168",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1340,
    "question": "The difference between cost price and selling price of an article is Rs. 520. Loss percentage is 20 percent. What is the cost price of the article?",
    "options": [
      "Rs. 2600",
      "Rs. 2800",
      "Rs. 2200",
      "Rs. 2400"
    ],
    "correct": 0,
    "answer": "Rs. 2600",
    "solution": "Loss = 20% of CP = 520\nCP = 520 × 5 = Rs. 2600",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1341,
    "question": "The difference between cost price and selling price of an article is Rs. 420. Loss percentage is 16 percent. What is the cost price of the article?",
    "options": [
      "Rs. 2625",
      "Rs. 2548",
      "Rs. 2678",
      "Rs. 2545"
    ],
    "correct": 0,
    "answer": "Rs. 2625",
    "solution": "Loss = 16% of CP = 420\nCP = 420/0.16 = Rs. 2625",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1342,
    "question": "An article is sold for 20 percent profit. The value of discount given is equal to the (9/11) of the selling price. What is the ratio of the marked price of the article to its cost price?",
    "options": [
      "11 : 24",
      "24 : 11",
      "17 : 5",
      "8 : 15"
    ],
    "correct": 1,
    "answer": "24 : 11",
    "solution": "Let CP = 100, SP = 120\nDiscount = 9/11 × 120 = 1080/11\nMP = 120 + 1080/11 = 2400/11\nMP : CP = 2400/11 : 100 = 24 : 11",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 1343,
    "question": "Marked price of an article is Rs. 3000. After giving two successive discounts of 10 percent and A percent, the article is sold for Rs. 1890. What is the value of A?",
    "options": [
      "35",
      "25",
      "20",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "After 10% off: 3000 × 0.9 = 2700\n2700 × (1 − A/100) = 1890 → 1 − A/100 = 0.7\nA = 30",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1344,
    "question": "The selling price of a fan is ₹7,392. If profit percentage is 32%, then what is the cost price (in ₹) of the fan?",
    "options": [
      "5,200",
      "5,400",
      "5,600",
      "4,800"
    ],
    "correct": 2,
    "answer": "5,600",
    "solution": "CP = SP ÷ 1.32\nCP = 7392 ÷ 1.32 = ₹5,600",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1345,
    "question": "What will be the difference between the sale price (in ₹) of a book with a marked price ₹1,500 under the following discount schemes?\n(i) Two successive discounts of 20% each\n(ii) Two successive discounts of 30% and 10%",
    "options": [
      "12",
      "15",
      "18",
      "20"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "(i) 1500 × 0.8 × 0.8 = ₹960\n(ii) 1500 × 0.7 × 0.9 = ₹945\nDifference = 960 − 945 = ₹15",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1346,
    "question": "Sachin sold 152 chairs and had a gain equal to the selling price of 52 chairs. What is his profit percentage?",
    "options": [
      "47%",
      "62%",
      "52%",
      "57%"
    ],
    "correct": 2,
    "answer": "52%",
    "solution": "Gain = SP of 52 chairs, so CP of 152 chairs = SP of 100 chairs\nGain on SP of 100 chairs is SP of 52 chairs\nProfit % = 52/100 × 100 = 52%",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1347,
    "question": "A dishonest shopkeeper promises to sell his goods at cost price. However, he uses a weight that actually weighs 21% less than what is written on it. Find his profit percentage.",
    "options": [
      "27 47/79%",
      "26 46/79%",
      "25 46/79%",
      "28 92/79%"
    ],
    "correct": 1,
    "answer": "26 46/79%",
    "solution": "For every 100 units charged, he gives only 79 units\nProfit % = 21/79 × 100 = 2100/79\n= 26 46/79%",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1348,
    "question": "A shopkeeper bought an article for ₹500. At what price (in ₹) should he sell the article to make 28% profit?",
    "options": [
      "628",
      "652",
      "640",
      "360"
    ],
    "correct": 2,
    "answer": "640",
    "solution": "SP = 500 × 1.28\n= ₹640",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1349,
    "question": "A dealer marks 20% above the cost price and allows a 20% discount. What is the profit or loss per cent?",
    "options": [
      "Loss of 4%",
      "Profit of 1%",
      "Loss of 1%",
      "Profit of 4%"
    ],
    "correct": 0,
    "answer": "Loss of 4%",
    "solution": "Take CP = 100, so MP = 120\nSP = 120 × 0.8 = 96\nLoss = 4%",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1350,
    "question": "A retailer buys 12 pairs of shoes for ₹22,400. His overhead expenses are ₹1,600. If he earns ₹28,500 from the sale of these 12 pair of shoes, determine his profit percentage.",
    "options": [
      "20%",
      "17.5%",
      "19.25%",
      "18.75%"
    ],
    "correct": 3,
    "answer": "18.75%",
    "solution": "Total cost = 22400 + 1600 = ₹24,000\nProfit = 28500 − 24000 = ₹4,500\nProfit % = 4500/24000 × 100 = 18.75%",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1351,
    "question": "If the selling price of five Bluetooth devices is ₹14,430 after allowing a discount of 26% on the marked price, then the marked price of one device is:",
    "options": [
      "₹3,000",
      "₹3,900",
      "₹3,365",
      "₹2,886"
    ],
    "correct": 1,
    "answer": "₹3,900",
    "solution": "SP of one device = 14430 ÷ 5 = ₹2,886\nMP = 2886 ÷ 0.74 = ₹3,900",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1352,
    "question": "Ketan sold 151 chairs and had a gain equal to the selling price of 51 chairs. What is his profit percentage?",
    "options": [
      "56%",
      "46%",
      "61%",
      "51%"
    ],
    "correct": 3,
    "answer": "51%",
    "solution": "Gain = SP of 51 chairs, so CP of 151 chairs = SP of 100 chairs\nProfit % = 51/100 × 100 = 51%",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1353,
    "question": "The marked price of an article is (7/5) of the cost price. Its selling price is (6/7) of the marked price. What is the profit percentage?",
    "options": [
      "20 percent",
      "25 percent",
      "30 percent",
      "40 percent"
    ],
    "correct": 0,
    "answer": "20 percent",
    "solution": "SP = 6/7 × 7/5 × CP = 6/5 × CP\nProfit = 1/5 of CP = 20%",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1354,
    "question": "Which of the following will have marked price Rs. 4000?",
    "options": [
      "Selling price = Rs. 3000 and Discount = 25 percent",
      "Selling price = Rs. 2500 and Discount = 15 percent",
      "Selling price = Rs. 3800 and Discount = 12 percent",
      "Selling price = Rs. 3200 and Discount = 15 percent"
    ],
    "correct": 0,
    "answer": "Selling price = Rs. 3000 and Discount = 25 percent",
    "solution": "MP = SP ÷ (1 − discount)\n3000 ÷ 0.75 = 4000\nThe others give about 2941, 4318 and 3765",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1355,
    "question": "What is a single discount equivalent to the three successive discounts of 30%, 25% and 40%?",
    "options": [
      "60.1%",
      "64.2%",
      "68.5%",
      "65.8%"
    ],
    "correct": 2,
    "answer": "68.5%",
    "solution": "Price left = 0.7 × 0.75 × 0.6 = 0.315 of the original\nSingle discount = 1 − 0.315 = 0.685 = 68.5%",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1356,
    "question": "Amit bought a piano and sold it to Gopal at a profit of 5%. Gopal sold it to Akshay at a loss of 25%. If Akshay paid ₹1890, then the cost price (in ₹) of the piano Amit bought is",
    "options": [
      "2550",
      "2200",
      "2400",
      "2150"
    ],
    "correct": 2,
    "answer": "2400",
    "solution": "CP × 1.05 × 0.75 = 1890\nCP × 0.7875 = 1890\nCP = ₹2400",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1357,
    "question": "Gill sold two dogs at the same price. In one, he gets a profit of 22% and in the other, he gets a loss of 22%. What is Gill's profit or loss percentage?",
    "options": [
      "4.4% profit",
      "4.84% loss",
      "4.84% profit",
      "4.4% loss"
    ],
    "correct": 1,
    "answer": "4.84% loss",
    "solution": "Same SP with equal profit and loss % always gives a loss\nLoss % = x²/100 = 22²/100 = 4.84%",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1358,
    "question": "Two successive discounts of 30% and 20% was offered on food items. A man paid ₹840 for the food item. The bill amount of food item (in ₹) is:",
    "options": [
      "2,000",
      "1,200",
      "1,800",
      "1,500"
    ],
    "correct": 3,
    "answer": "1,500",
    "solution": "Amount paid = Bill × 0.7 × 0.8 = 0.56 × Bill\nBill = 840 ÷ 0.56 = ₹1,500",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1359,
    "question": "Gopal sold 152 chairs and had a gain equal to the selling price of 76 chairs. What is his profit percentage?",
    "options": [
      "100%",
      "105%",
      "110%",
      "95%"
    ],
    "correct": 0,
    "answer": "100%",
    "solution": "Gain = SP of 152 − CP of 152 = SP of 76\nSo CP of 152 = SP of 76, i.e. SP = 2 × CP\nProfit = 100%",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1360,
    "question": "A shopkeeper bought an article for ₹500. At what price (in ₹) should he sell the article to make 26% profit?",
    "options": [
      "618",
      "630",
      "370",
      "642"
    ],
    "correct": 1,
    "answer": "630",
    "solution": "SP = 500 × 1.26 = ₹630",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1361,
    "question": "A sales man offers the following scheme discount on the sale of pencils in his shop: 'Buy 20 and get 5 free'. What is the percentage of his scheme discount?",
    "options": [
      "15%",
      "10%",
      "20%",
      "25%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Customer gets 25 pencils for the price of 20\nDiscount = 5/25 × 100 = 20%",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1362,
    "question": "The cost price of a laptop is ₹78,200. If the loss percentage is 44%, then what is the selling price (in ₹) of the laptop?",
    "options": [
      "45,362",
      "40,230",
      "43,792",
      "48,200"
    ],
    "correct": 2,
    "answer": "43,792",
    "solution": "SP = 78200 × (100 − 44)/100 = 78200 × 0.56 = ₹43,792",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1363,
    "question": "400 pears were bought at ₹1230 per hundred and were sold at a profit of ₹980. Find the selling price (in ₹) per dozen of pears.",
    "options": [
      "192",
      "187",
      "167",
      "177"
    ],
    "correct": 3,
    "answer": "177",
    "solution": "CP of 400 = 4 × 1230 = ₹4920\nSP of 400 = 4920 + 980 = ₹5900\nSP per pear = 14.75, per dozen = 14.75 × 12 = ₹177",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1364,
    "question": "The difference between cost price and selling price of an article is Rs. 720. Loss percentage is 30 percent. What is the selling price of the article?",
    "options": [
      "Rs. 1680",
      "Rs. 1620",
      "Rs. 1890",
      "Rs. 1780"
    ],
    "correct": 0,
    "answer": "Rs. 1680",
    "solution": "Loss = 30% of CP = 720, so CP = 2400\nSP = 2400 − 720 = Rs. 1680",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1365,
    "question": "An article is sold for a profit of 50 percent. What is the ratio of the selling price of the article to the cost price of the article?",
    "options": [
      "13 : 11",
      "11 : 13",
      "3 : 2",
      "2 : 3"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "SP = 1.5 × CP\nSP : CP = 3 : 2",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1366,
    "question": "400 chickooes were bought at ₹1260 per hundred and were sold at a profit of ₹860. Find the selling price (in ₹) per dozen of chickooes.",
    "options": [
      "167",
      "177",
      "187",
      "192"
    ],
    "correct": 1,
    "answer": "177",
    "solution": "CP of 400 = 4 × 1260 = ₹5040\nSP of 400 = 5040 + 860 = ₹5900\nPer chickoo = 14.75; per dozen = 14.75 × 12 = ₹177",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1367,
    "question": "A man sold an article for ₹216, there by gaining 20%. The cost of the article (in ₹) was:",
    "options": [
      "172",
      "180",
      "270",
      "260"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "CP = 216 ÷ 1.2 = ₹180",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1368,
    "question": "A washing machine is marked at ₹30,000. A customer gets two successive discounts of 20% and 10%. What is the final price (in ₹) that the customer has to pay?",
    "options": [
      "23,400",
      "22,800",
      "22,900",
      "21,600"
    ],
    "correct": 3,
    "answer": "21,600",
    "solution": "Price = 30000 × 0.8 × 0.9 = ₹21,600",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1369,
    "question": "A salesman offers a discount scheme of 'Buy 25 and get 5 free' on the purchase of notebooks in his shop. He professes that a notebook costs him ₹10, but in reality, it costs him ₹5. Find the difference between his profit percentage and scheme discount.",
    "options": [
      "42%",
      "48%",
      "50%",
      "56%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "Customer pays for 25 at ₹10 = ₹250 and gets 30 notebooks\nReal cost of 30 = 30 × 5 = ₹150, profit = 100/150 = 66.67%\nScheme discount = 5/30 = 16.67%\nDifference = 66.67 − 16.67 = 50%",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 1370,
    "question": "Pramod sold 154 chairs and had a gain equal to the selling price of 54 chairs. What is his profit percentage?",
    "options": [
      "64%",
      "59%",
      "49%",
      "54%"
    ],
    "correct": 3,
    "answer": "54%",
    "solution": "SP of 154 − CP of 154 = SP of 54\nCP of 154 = SP of 100\nProfit = 54 on 100 = 54%",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1371,
    "question": "A shopkeeper bought an article for ₹520. At what price (in ₹) should he sell the article to make 20% profit?",
    "options": [
      "612",
      "636",
      "624",
      "416"
    ],
    "correct": 2,
    "answer": "624",
    "solution": "SP = 520 × 1.2 = ₹624",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1372,
    "question": "If the selling price is ₹2,886 after allowing a discount of 26% on the marked price, then the amount of discount is:",
    "options": [
      "₹1,625",
      "₹2,190",
      "₹1,014",
      "₹2,000"
    ],
    "correct": 2,
    "answer": "₹1,014",
    "solution": "MP = 2886 ÷ 0.74 = ₹3900\nDiscount = 3900 − 2886 = ₹1014",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1373,
    "question": "400 pears were bought at the rate of ₹1200 per hundred and sold at a profit of ₹1000. Find the selling price (in ₹) per dozen pears.",
    "options": [
      "174",
      "184",
      "164",
      "189"
    ],
    "correct": 0,
    "answer": "174",
    "solution": "CP = 4 × 1200 = ₹4800, SP = ₹5800\nSP per pear = 5800 ÷ 400 = ₹14.5\nPer dozen = 14.5 × 12 = ₹174",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1374,
    "question": "By selling an article for ₹20,240, a shopkeeper loses 8%. For what price (in ₹) should he sell it to make a profit of 12%?",
    "options": [
      "24,460",
      "26,440",
      "24,640",
      "26,044"
    ],
    "correct": 2,
    "answer": "24,640",
    "solution": "CP = 20240 ÷ 0.92 = ₹22000\nSP for 12% profit = 22000 × 1.12 = ₹24640",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1375,
    "question": "Cost price of an article is Rs. 6800. The profit percentage is 30 percent. What is the selling price of the article?",
    "options": [
      "Rs. 7320",
      "Rs. 8200",
      "Rs. 7250",
      "Rs. 8840"
    ],
    "correct": 3,
    "answer": "Rs. 8840",
    "solution": "SP = 6800 × 130/100\n= Rs. 8840",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1376,
    "question": "20 percent of the cost price of an article is equal to the 25 percent of its selling price. What is the loss percentage?",
    "options": [
      "10 percent",
      "20 percent",
      "30 percent",
      "15 percent"
    ],
    "correct": 1,
    "answer": "20 percent",
    "solution": "0.20 CP = 0.25 SP, so SP = 0.8 CP\nLoss = 20% of CP",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1377,
    "question": "Cost price of an article is Rs. 500. The profit percentage is 25 percent. What is the value of profit?",
    "options": [
      "Rs. 100",
      "Rs. 125",
      "Rs. 220",
      "Rs. 175"
    ],
    "correct": 1,
    "answer": "Rs. 125",
    "solution": "Profit = 25% of 500\n= Rs. 125",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1378,
    "question": "30 percent of the cost price of an article is equal to the 25 percent of its selling price. What is the profit percentage?",
    "options": [
      "10 percent",
      "25 percent",
      "20 percent",
      "30 percent"
    ],
    "correct": 2,
    "answer": "20 percent",
    "solution": "0.30 CP = 0.25 SP, so SP = 1.2 CP\nProfit = 20%",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1379,
    "question": "Marked price of an article is Rs. X. A person purchased it at a discount of 25 percent. He then sold it a price of 30 percent more than X. What is his profit percentage?",
    "options": [
      "70 percent",
      "73.33 percent",
      "78.26 percent",
      "73.45 percent"
    ],
    "correct": 1,
    "answer": "73.33 percent",
    "solution": "CP = 0.75X and SP = 1.30X\nProfit = 0.55X\nProfit % = 0.55/0.75 × 100 ≈ 73.33%",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1380,
    "question": "An article is sold for a profit of Rs. 50. Profit percentage is 20 percent. What is the cost price of the article?",
    "options": [
      "Rs. 300",
      "Rs. 250",
      "Rs. 350",
      "Rs. 240"
    ],
    "correct": 1,
    "answer": "Rs. 250",
    "solution": "20% of CP = 50\nCP = 50 × 100/20 = Rs. 250",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1381,
    "question": "A person sells an article at the profit of 60 percent. Cost price and selling price are increased by 30 percent and 'y' percent respectively. If the new profit percentage is 40 percent, then what is the value of 'y'?",
    "options": [
      "13.75",
      "40.17",
      "18.55",
      "20"
    ],
    "correct": 0,
    "answer": "13.75",
    "solution": "Let CP = 100, SP = 160\nNew CP = 130, new SP = 130 × 1.4 = 182\ny = (182 − 160)/160 × 100 = 13.75",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 1382,
    "question": "Selling price of an article is Rs. 2400. Profit percentage is 20 percent. What is the cost price of the article?",
    "options": [
      "Rs. 2000",
      "Rs. 2100",
      "Rs. 2300",
      "Rs. 1800"
    ],
    "correct": 0,
    "answer": "Rs. 2000",
    "solution": "CP = 2400 × 100/120\n= Rs. 2000",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1383,
    "question": "40 percent of the cost price of an article is equal to the 30 percent of its selling price. What is the profit percentage?",
    "options": [
      "33.33 percent",
      "37.5 percent",
      "38 percent",
      "30 percent"
    ],
    "correct": 0,
    "answer": "33.33 percent",
    "solution": "0.4 CP = 0.3 SP, so SP = 4/3 CP\nProfit = 1/3 of CP ≈ 33.33%",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1384,
    "question": "Marked price of an article is Rs. X. A person purchased it for Rs. Y after a discount of 40 percent on marked price. He then sold it for Rs. Z. If Z is 30 percent more than Y, then what is the ratio of Z to X?",
    "options": [
      "50 : 39",
      "39 : 50",
      "52 : 23",
      "23 : 52"
    ],
    "correct": 1,
    "answer": "39 : 50",
    "solution": "Y = 0.6X\nZ = 1.3 × 0.6X = 0.78X\nZ : X = 78 : 100 = 39 : 50",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1385,
    "question": "A man sells 36 bags for Rs 3600, which results in a 20% loss. How many bags must he sell for Rs 3200 to make a 60% profit?",
    "options": [
      "17",
      "16",
      "18",
      "19"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "SP per bag = 3600 ÷ 36 = Rs 100 at 20% loss\nCP per bag = 100 ÷ 0.8 = Rs 125\nSP for 60% profit = 125 × 1.6 = Rs 200\nBags = 3200 ÷ 200 = 16",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1386,
    "question": "Sanjay sells a book to Harshit, making an 11% profit. Harshit then sells the book to Anil for a 12% profit. If Anil paid Rs.12,432 for the book, what was the original price Sanjay paid for it?",
    "options": [
      "Rs. 10000",
      "Rs. 11000",
      "Rs. 12000",
      "Rs. 10500"
    ],
    "correct": 0,
    "answer": "Rs. 10000",
    "solution": "Cost × 1.11 × 1.12 = 12432\nCost = 12432 ÷ 1.2432 = Rs. 10000",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1387,
    "question": "A dealer makes a profit equal to the selling price of 4 pens when he sells a total of 12 pens. What is his profit percentage?",
    "options": [
      "60%",
      "45%",
      "50%",
      "65%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "SP of 12 − CP of 12 = SP of 4, so CP of 12 = SP of 8.\nProfit = SP of 4 on cost SP of 8.\nProfit % = 4/8 × 100 = 50%.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1388,
    "question": "A merchant sells two watches at the same price. On one, he gains 15%, and on the other, he loses 15%. What is his net gain or loss percentage?",
    "options": [
      "2.25% gain",
      "3% loss",
      "2.25% loss",
      "No profit no loss"
    ],
    "correct": 2,
    "answer": "2.25% loss",
    "solution": "Same SP with equal gain and loss % always gives a loss.\nLoss % = x²/100 = 15²/100 = 2.25%.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1389,
    "question": "A shopkeeper sells a bag for Rs. 1500 and incurs a loss of 25%. At what price should he sell the bag to gain 20%?",
    "options": [
      "Rs. 2100",
      "Rs. 2200",
      "Rs. 2400",
      "Rs. 2500"
    ],
    "correct": 2,
    "answer": "Rs. 2400",
    "solution": "CP = 1500 ÷ 0.75 = 2000\nSP for 20% gain = 2000 × 1.2 = Rs. 2400",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1390,
    "question": "A dishonest dealer professes to sell his goods at a loss of 15%, but he uses a false weight of 800 g instead of 1 kg. What is his actual gain or loss percentage?",
    "options": [
      "5.25% profit",
      "6.25% profit",
      "5% loss",
      "6.25% loss"
    ],
    "correct": 1,
    "answer": "6.25% profit",
    "solution": "Let CP of 1000 g = 1000, so CP of 800 g = 800\nHe charges 85% of 1000 = 850 for 800 g\nGain = 50 on 800\nGain % = 50/800 × 100 = 6.25% profit",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1391,
    "question": "An electronics store sells a laptop by giving a 55% discount on its marked price. If instead, they had given only a 45% discount, the selling price would have been Rs. 8,000 more. What is the original marked price of the laptop?",
    "options": [
      "Rs. 60,000",
      "Rs. 70,000",
      "Rs. 80,000",
      "Rs. 90,000"
    ],
    "correct": 2,
    "answer": "Rs. 80,000",
    "solution": "Difference in discount = 55% − 45% = 10% of marked price\n10% of MP = 8000\nMP = Rs. 80,000",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1392,
    "question": "A dealer sells a luxury watch for Rs. 3,60,000 after giving a rebate of 28% on its original listed price. What was the original listed price of the watch before the rebate was applied?",
    "options": [
      "Rs. 4,50,000",
      "Rs. 4,80,000",
      "Rs. 5,00,000",
      "Rs. 5,20,000"
    ],
    "correct": 2,
    "answer": "Rs. 5,00,000",
    "solution": "Selling price = 72% of listed price\nListed price = 3,60,000 ÷ 0.72 = Rs. 5,00,000",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1393,
    "question": "Rajesh sold a television with a tagged price of Rs. 1,50,000. After applying a trade concession, the final transaction value became Rs. 90,000. Calculate the percentage discount given on the marked price.",
    "options": [
      "35%",
      "40%",
      "45%",
      "50%"
    ],
    "correct": 1,
    "answer": "40%",
    "solution": "Discount = 1,50,000 − 90,000 = 60,000\nDiscount % = 60000/150000 × 100 = 40%",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1394,
    "question": "A trader buys an article at Rs. 4,000 and marks it up by 40%. He gives two successive discounts of 20% and 15%. What is his net profit or loss percentage?",
    "options": [
      "Profit of 4.8%",
      "Profit of 5.2%",
      "Loss of 4.8%",
      "Loss of 5.2%"
    ],
    "correct": 2,
    "answer": "Loss of 4.8%",
    "solution": "MP = 4000 × 1.4 = 5600\nSP = 5600 × 0.8 × 0.85 = 3808\nLoss = 4000 − 3808 = 192\nLoss % = 192/4000 × 100 = 4.8%",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1395,
    "question": "Cost price of an article is Rs. 750. The profit percentage is 24 percent. What is the value of the profit?",
    "options": [
      "Rs. 150",
      "Rs. 160",
      "Rs. 180",
      "Rs. 200"
    ],
    "correct": 2,
    "answer": "Rs. 180",
    "solution": "Profit = 24% of 750\n= 750 × 24/100 = 180\nProfit = Rs. 180",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1396,
    "question": "A watch dealer marks the price of a luxury watch 35% above its cost price. During an annual sale, the dealer offers a primary discount of 20% on the marked price. To attract more buyers, a second successive discount of y% is given. If the dealer's overall profit on the transaction is 8% of the cost price, find the value of the second discount y.",
    "options": [
      "1.3%",
      "2%",
      "1%",
      "0%"
    ],
    "correct": 3,
    "answer": "0%",
    "solution": "Let CP = 100, MP = 135\nAfter 20% off: 135 × 0.8 = 108\nRequired SP = 108 (8% profit)\nSo the second discount y = 0%",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1397,
    "question": "A dealer gives a 20% discount on the marked price of a book. If the selling price of the book is Rs. 840, what is its marked price?",
    "options": [
      "Rs. 950",
      "Rs. 980",
      "Rs. 1050",
      "Rs. 1080"
    ],
    "correct": 2,
    "answer": "Rs. 1050",
    "solution": "SP = 80% of MP\nMP = 840 ÷ 0.8 = Rs. 1050",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1398,
    "question": "Rajesh purchases 30 dozen pens at a rate of Rs 475 per dozen. He sells each pen for Rs 66. What is his total profit or loss percentage?",
    "options": [
      "66.73%",
      "65.78%",
      "64.73%",
      "56.64%"
    ],
    "correct": 0,
    "answer": "66.73%",
    "solution": "CP per dozen = 475; SP per dozen = 66 × 12 = 792\nProfit per dozen = 317\nProfit % = 317/475 × 100 ≈ 66.73%",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
