export const theory = [
  {
    title: "Types of Mixtures",
    content: `A **mixture** is formed when two or more ingredients are combined together. In quantitative aptitude, mixture problems deal with combining substances of different qualities, prices, or concentrations.

**Simple Mixture:** When two or more different ingredients are mixed together, a simple mixture is formed.
Example: Mixing two types of rice priced at Rs.40/kg and Rs.60/kg.

**Compound Mixture:** When two or more simple mixtures are mixed together to form a new mixture, it is called a compound mixture.
Example: Two solutions of milk and water (with different ratios) are mixed.

**Key Terms:**
- **Ingredient/Component:** Individual substances that form the mixture
- **Concentration:** The proportion of a specific ingredient in the mixture (usually expressed as %)
- **Ratio of Mixture:** The proportion in which ingredients are mixed
- **Mean Price/Value:** The price or value of the resultant mixture per unit

**Exam Tip:** Always clearly identify what is being mixed and what quantity/quality attribute (price, concentration, percentage) is involved. Setting up the problem correctly is half the battle.`
  },
  {
    title: "Alligation Rule (Weighted Average & Cross Method)",
    content: `**Alligation** is a rule that enables us to find the ratio in which two or more ingredients at different prices (or concentrations) must be mixed to produce a mixture of a desired price (or concentration).

**The Alligation Rule (Cross Method):**
If two ingredients are mixed, one at price/concentration C1 (cheaper) and another at C2 (dearer), and the mean price/concentration is Cm, then:

Quantity of Cheaper / Quantity of Dearer = (C2 - Cm) / (Cm - C1)

**Visual Cross Method:**
     C1 (Cheaper)          C2 (Dearer)
              \\               /
               \\             /
                Cm (Mean)
               /             \\
              /               \\
     (C2 - Cm)           (Cm - C1)

Ratio = (C2 - Cm) : (Cm - C1)

**Important Points:**
1. This rule works for prices, concentrations, percentages, ratios, speeds, interest rates, or any quantity that follows weighted averaging.
2. The mean value always lies between C1 and C2.
3. This method gives only the RATIO, not the actual quantities.

**Example:** Mix rice at Rs.40/kg with rice at Rs.60/kg to get mixture worth Rs.45/kg.
Ratio = (60 - 45) : (45 - 40) = 15 : 5 = 3 : 1
So 3 parts of cheaper rice with 1 part of dearer rice.

**Weighted Average Formula:**
Mean Price = (C1 x Q1 + C2 x Q2) / (Q1 + Q2)
where Q1 and Q2 are quantities of the two ingredients.`
  },
  {
    title: "Replacement Problems (Repeated Replacement Formula)",
    content: `**Replacement problems** involve removing a portion of a mixture and replacing it with one of the ingredients (usually the cheaper or pure one), and this process may be repeated multiple times.

**Single Replacement:**
If from a vessel containing Q litres of pure liquid, R litres are withdrawn and replaced with another liquid, then:
Amount of original liquid left = Q - R
Concentration of original liquid = (Q - R) / Q

**Repeated Replacement Formula (Most Important):**
If the process is repeated n times (each time R litres are removed and replaced), then:
**Amount of original liquid left = Q x (1 - R/Q)^n**

where:
Q = Total quantity of the vessel
R = Quantity replaced each time
n = Number of operations

**Concentration after n operations = (1 - R/Q)^n x 100%**

**Example:** A 20-litre vessel is full of milk. 4 litres are removed and replaced with water. This is done 3 times. Find milk remaining.
Milk left = 20 x (1 - 4/20)^3 = 20 x (4/5)^3 = 20 x 64/125 = 10.24 litres

**Special Cases:**
1. If different quantities are replaced each time (R1, R2, R3,...):
   Amount left = Q x (1 - R1/Q) x (1 - R2/Q) x (1 - R3/Q)...
2. If the vessel is not full initially and contains Q1 of liquid A and Q2 of liquid B (total = Q1 + Q2), apply the formula separately.

**Exam Tip:** The repeated replacement formula is heavily tested in SSC CGL, Bank PO, and CAT. Memorize it and practice recognizing when to apply it.`
  },
  {
    title: "Mixing Two or More Solutions",
    content: `When two or more solutions (each with known concentrations of a particular ingredient) are mixed, we need to find the concentration of the resultant mixture.

**Two Solutions:**
If Solution 1 has concentration C1% in quantity Q1, and Solution 2 has concentration C2% in quantity Q2, then:
Resultant concentration = (C1 x Q1 + C2 x Q2) / (Q1 + Q2) %

**Three or More Solutions:**
Resultant concentration = (C1 x Q1 + C2 x Q2 + C3 x Q3 + ...) / (Q1 + Q2 + Q3 + ...) %

**Mixing with Pure Ingredients:**
- Adding pure ingredient (100% concentration): increases concentration
- Adding pure solvent (0% concentration, e.g., water): decreases concentration

**Finding Quantity to Add:**
To change concentration from C1% to C2% in a mixture of Q litres:
If C2 < C1 (diluting with solvent): Quantity of solvent to add = Q x (C1 - C2) / C2
If C2 > C1 (adding pure ingredient): Quantity of pure ingredient to add = Q x (C2 - C1) / (100 - C2)

**Example:** 50 litres of a 40% acid solution. How much water to add to make it 25%?
Water = 50 x (40 - 25) / 25 = 50 x 15/25 = 30 litres

**Exam Tip:** When water is added, only the total volume changes. The amount of the solute (acid, milk, etc.) remains the same. Use this principle: Amount of solute before = Amount of solute after.`
  },
  {
    title: "Mean Price Concept",
    content: `**Mean Price** is the cost price of a unit quantity of the mixture. It is the weighted average of the prices of individual components.

**Formula:**
Mean Price = (P1 x Q1 + P2 x Q2 + ... + Pn x Qn) / (Q1 + Q2 + ... + Qn)

where Pi = price per unit of the i-th component and Qi = quantity of the i-th component.

**Using Alligation for Mean Price:**
When the ratio of quantities is given and mean price is to be found:
If Q1 : Q2 = m : n, then Mean Price = (m x P1 + n x P2) / (m + n)

**Inverse Application:**
When the mean price is given and the ratio of quantities is needed:
Q1 : Q2 = (P2 - Mean) : (Mean - P1)

**Important Properties:**
1. Mean price always lies between the individual prices.
2. If more of the cheaper variety is used, mean price is closer to the cheaper price.
3. If equal quantities are mixed, mean price = arithmetic mean of individual prices.
4. Mean price is independent of the actual quantities — it depends only on the ratio.

**Example:** Tea at Rs.120/kg and Rs.180/kg mixed in ratio 2:3. Find mean price.
Mean Price = (2 x 120 + 3 x 180) / (2 + 3) = (240 + 540) / 5 = 780/5 = Rs.156/kg

**Verification by Alligation:**
Ratio = (180 - 156) : (156 - 120) = 24 : 36 = 2 : 3. Correct!`
  },
  {
    title: "Applications: Profit/Loss, Interest Rates & Percentage Mixing",
    content: `**1. Profit/Loss on Mixing:**
A shopkeeper mixes two varieties and sells at a certain price. To find the overall profit/loss:
Step 1: Find the mean CP using alligation or weighted average.
Step 2: Compare mean CP with SP to find profit/loss.

Example: A grocer mixes 20 kg sugar at Rs.30/kg with 30 kg at Rs.40/kg and sells at Rs.42/kg.
Mean CP = (20 x 30 + 30 x 40) / 50 = (600 + 1200) / 50 = Rs.36/kg
Profit% = (42 - 36)/36 x 100 = 16.67%

**2. Interest Rate Problems:**
When money is invested at different interest rates, alligation can find the ratio of investments or the effective rate.
Example: Rs.10,000 invested partly at 8% and partly at 12%. Overall return is 9%. Find the split.
Ratio at 8% : at 12% = (12 - 9) : (9 - 8) = 3 : 1
At 8% = Rs.7,500; at 12% = Rs.2,500

**3. Percentage Mixing (Population, Marks, etc.):**
Used when groups with different percentage attributes are combined.
Example: Class A has 30 students with 60% pass rate, Class B has 50 students with 80% pass rate.
Overall pass% = (30 x 60 + 50 x 80) / (30 + 50) = (1800 + 4000) / 80 = 72.5%

**4. Speed & Time:**
Average speed = alligation of two speeds when equal distances are covered (harmonic mean) or equal times (arithmetic mean).

**5. Mixing with Profit Margin (Common in SSC):**
If a shopkeeper buys at CP and mixes with a cheaper substance and sells at CP, find profit%.
Profit comes entirely from the mixing — the cheaper substance effectively reduces the cost.

**Exam Tip:** Alligation is a universal tool. Whenever you see two groups being combined and need the overall average/rate/percentage, think alligation first.`
  }
];

export const formulas = [
  {
    title: "Alligation Rule (Cross Method)",
    formula: `Quantity of Cheaper / Quantity of Dearer = (C2 - Cm) / (Cm - C1)
where C1 = cheaper price, C2 = dearer price, Cm = mean price`,
    description: "The fundamental alligation formula to find the ratio in which two ingredients must be mixed to get a desired mean price/concentration. Works for prices, concentrations, percentages, and any weighted average scenario."
  },
  {
    title: "Mean Price of Mixture",
    formula: `Mean Price = (P1 x Q1 + P2 x Q2) / (Q1 + Q2)
For n components: Mean = (Sum of Pi x Qi) / (Sum of Qi)`,
    description: "Calculates the cost price per unit of a mixture formed by combining ingredients of different prices. This is the weighted average of individual prices."
  },
  {
    title: "Repeated Replacement Formula",
    formula: `Quantity of original liquid left = Q x (1 - R/Q)^n
where Q = total volume, R = quantity replaced each time, n = number of operations`,
    description: "Used when a portion of a solution is repeatedly removed and replaced with another liquid. This is one of the most frequently tested formulas in competitive exams."
  },
  {
    title: "Concentration After Repeated Replacement",
    formula: `Concentration = (1 - R/Q)^n x 100%
or equivalently, fraction remaining = (1 - R/Q)^n`,
    description: "Gives the percentage concentration of the original liquid remaining after n replacement operations."
  },
  {
    title: "Mixing Two Solutions (Resultant Concentration)",
    formula: `Resultant Concentration = (C1 x Q1 + C2 x Q2) / (Q1 + Q2)
where C1, C2 = concentrations and Q1, Q2 = quantities`,
    description: "When two solutions of known concentrations are mixed, this formula gives the concentration of the resulting mixture."
  },
  {
    title: "Quantity of Water to Add (Dilution)",
    formula: `Water to add = Q x (C1 - C2) / C2
where Q = original quantity, C1 = original concentration, C2 = desired concentration`,
    description: "Calculates how much water (or pure solvent) must be added to dilute a solution from concentration C1% to C2%."
  },
  {
    title: "Quantity of Pure Ingredient to Add",
    formula: `Quantity = Q x (C2 - C1) / (100 - C2)
where Q = original quantity, C1 = original concentration, C2 = desired concentration (C2 > C1)`,
    description: "Calculates how much pure ingredient must be added to increase the concentration from C1% to C2%."
  },
  {
    title: "Weighted Average Formula",
    formula: `Weighted Average = (w1.x1 + w2.x2 + ... + wn.xn) / (w1 + w2 + ... + wn)
where wi = weight/quantity and xi = value of the i-th component`,
    description: "General weighted average formula applicable to any mixture problem. Alligation is essentially a shortcut derived from this formula."
  },
  {
    title: "Ratio from Alligation (Two Components)",
    formula: `Q1 : Q2 = (C2 - Cm) : (Cm - C1)
where Cm lies between C1 and C2`,
    description: "Directly gives the ratio of quantities when the mean value and individual values are known. The cheaper component's quantity corresponds to the difference (Dearer - Mean)."
  },
  {
    title: "Repeated Replacement with Different Quantities",
    formula: `Amount left = Q x (1 - R1/Q) x (1 - R2/Q) x (1 - R3/Q) x ...
where R1, R2, R3, ... are quantities replaced in successive operations`,
    description: "Extension of the repeated replacement formula when different amounts are removed and replaced in each operation."
  },
  {
    title: "Selling Price of Mixture for Desired Profit",
    formula: `SP per unit = Mean CP x (100 + Profit%) / 100
Mean CP = (P1 x Q1 + P2 x Q2) / (Q1 + Q2)`,
    description: "When ingredients are mixed and sold at a profit, first find the mean CP, then apply the profit percentage to get SP."
  },
  {
    title: "Effective Rate (Investment at Two Rates)",
    formula: `Effective Rate = (R1 x A1 + R2 x A2) / (A1 + A2)
Ratio: A1/A2 = (R2 - Reff) / (Reff - R1)`,
    description: "Uses alligation to find the effective interest rate or the split of investment between two different rates."
  },
  {
    title: "Amount of Ingredient in Mixture",
    formula: `Amount of ingredient = Concentration% x Total Volume / 100
After adding x litres of pure ingredient to Q litres at C%:
New concentration = (C x Q/100 + x) / (Q + x) x 100`,
    description: "Tracks the absolute amount of a specific ingredient through mixing operations. Useful when the total volume changes."
  },
  {
    title: "Three-Component Alligation",
    formula: `For three components at C1 < C2 < C3 with mean Cm:
Pair C1 with C3: ratio = (C3 - Cm) : (Cm - C1)
Pair C2 with C3: ratio = (C3 - Cm) : (Cm - C2)
Combine results to find the overall ratio Q1 : Q2 : Q3`,
    description: "Alligation can be extended to three or more components by pairing them strategically. Multiple valid ratios may exist."
  },
  {
    title: "Replacement to Achieve Target Concentration",
    formula: `Number of operations n = log(Cf/Ci) / log(1 - R/Q)
where Ci = initial concentration, Cf = final concentration`,
    description: "Finds the number of replacement operations needed to reduce the concentration from Ci to Cf. Useful for 'how many times' type questions."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "In what ratio must rice at Rs.32/kg be mixed with rice at Rs.40/kg so that the cost of the mixture is Rs.35/kg?",
    solution: `Step 1: Identify the values.
Cheaper (C1) = Rs.32/kg, Dearer (C2) = Rs.40/kg, Mean (Cm) = Rs.35/kg

Step 2: Apply the Alligation Rule.
Ratio of Cheaper to Dearer = (C2 - Cm) : (Cm - C1)
= (40 - 35) : (35 - 32)
= 5 : 3

Step 3: Verify using weighted average.
Mean = (32 x 5 + 40 x 3) / (5 + 3) = (160 + 120) / 8 = 280/8 = Rs.35/kg. Correct!

Answer: The two types of rice must be mixed in the ratio 5 : 3.`
  },
  {
    id: 2,
    question: "A container has 80 litres of milk. 8 litres of milk are drawn out and replaced with water. This process is repeated two more times. How much milk is now left in the container?",
    solution: `Step 1: Identify the values.
Q (total volume) = 80 litres
R (quantity replaced each time) = 8 litres
n (number of operations) = 3

Step 2: Apply the Repeated Replacement Formula.
Milk left = Q x (1 - R/Q)^n
= 80 x (1 - 8/80)^3
= 80 x (1 - 1/10)^3
= 80 x (9/10)^3
= 80 x 729/1000
= 58.32 litres

Step 3: Verify step by step.
After 1st operation: 80 - 8 = 72 litres milk (+ 8 water)
After 2nd: Remove 8 litres (contains 72/80 x 8 = 7.2 litres milk). Milk = 72 - 7.2 = 64.8 litres.
After 3rd: Remove 8 litres (contains 64.8/80 x 8 = 6.48 litres milk). Milk = 64.8 - 6.48 = 58.32 litres. Correct!

Answer: 58.32 litres of milk remain in the container.`
  },
  {
    id: 3,
    question: "A solution of 60 litres contains milk and water in the ratio 7:3. How much water must be added to make the ratio 3:7?",
    solution: `Step 1: Find the current quantities.
Milk = 7/10 x 60 = 42 litres
Water = 3/10 x 60 = 18 litres

Step 2: Set up the equation. Let x litres of water be added.
After adding water: Milk = 42 litres (unchanged), Water = 18 + x litres
Total = 60 + x litres

Step 3: Apply the new ratio condition.
Milk : Water = 3 : 7
42 / (18 + x) = 3/7
7 x 42 = 3 x (18 + x)
294 = 54 + 3x
3x = 240
x = 80

Step 4: Verify.
After adding 80 litres water: Milk = 42, Water = 98, Total = 140
Ratio = 42 : 98 = 3 : 7. Correct!

Answer: 80 litres of water must be added.`
  },
  {
    id: 4,
    question: "A shopkeeper has 50 kg of rice, part of which he sells at 10% profit and the rest at 20% loss. On the whole he incurs a loss of 4%. How much rice did he sell at 10% profit?",
    solution: `Step 1: Apply alligation on profit/loss percentages.
This is an alligation problem where:
Value 1 (profit) = +10%
Value 2 (loss) = -20%
Mean = -4% (overall loss)

Step 2: Apply the cross method.
Ratio of Quantity at 10% profit : Quantity at 20% loss
= (Value 2 - Mean) : (Mean - Value 1)
= (-20 - (-4)) : (-4 - 10)
= (-16) : (-14)
= 16 : 14
= 8 : 7

Step 3: Calculate actual quantities.
Total parts = 8 + 7 = 15
Quantity at 10% profit = 8/15 x 50 = 80/3 = 26.67 kg
Quantity at 20% loss = 7/15 x 50 = 70/3 = 23.33 kg

Step 4: Verify.
Let CP = Rs.100/kg for simplicity.
Revenue = 26.67 x 110 + 23.33 x 80 = 2933.33 + 1866.67 = Rs.4800
Total CP = 50 x 100 = Rs.5000
Loss = 200, Loss% = 200/5000 x 100 = 4%. Correct!

Answer: 26.67 kg (or 80/3 kg) of rice was sold at 10% profit.`
  },
  {
    id: 5,
    question: "Two vessels A and B contain milk and water in the ratios 5:3 and 2:3 respectively. In what ratio should the contents of A and B be mixed to get a mixture containing milk and water in the ratio 1:1?",
    solution: `Step 1: Find the concentration of milk in each vessel.
Vessel A: Milk concentration = 5/(5+3) = 5/8
Vessel B: Milk concentration = 2/(2+3) = 2/5
Desired: Milk concentration = 1/(1+1) = 1/2

Step 2: Apply alligation on milk concentrations.
Ratio of A : B = (Milk in B - Desired) : (Desired - Milk in A)
Wait — we need to check: 2/5 < 1/2 < 5/8, so A is dearer and B is cheaper in terms of milk.

Ratio of A : B = (Desired - Concentration of B) : (Concentration of A - Desired)
= (1/2 - 2/5) : (5/8 - 1/2)
= (5/10 - 4/10) : (5/8 - 4/8)
= (1/10) : (1/8)
= 8 : 10
= 4 : 5

Step 3: Verify.
Mix 4 parts of A and 5 parts of B. Let each part = 40 units (LCM of 8 and 5).
From A (4 x 40 = 160 units): Milk = 5/8 x 160 = 100, Water = 60
From B (5 x 40 = 200 units): Milk = 2/5 x 200 = 80, Water = 120
Total: Milk = 180, Water = 180. Ratio = 1:1. Correct!

Answer: Contents of A and B should be mixed in the ratio 4 : 5.`
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "A mixture of 750 kg of alloy of copper and tin contains 25% tin. How much tin must be added so that it becomes 70% of the mixture?",
    "options": [
      "956 kg",
      "1125 kg",
      "1097 kg",
      "895 kg"
    ],
    "correct": 1,
    "answer": "1125 kg",
    "solution": "Tin in the alloy = 25% of 750 = 187.5 kg.\nLet x kg of tin be added: tin = 187.5 + x, alloy = 750 + x.\n(187.5 + x)/(750 + x) = 70/100.\n18750 + 100x = 52500 + 70x, so 30x = 33750.\nx = 1125 kg.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "A 12 litre solution of acid and water contains 30% acid. How much water (in litres) must be added to get a solution having 20% acid?",
    "options": [
      "3",
      "6",
      "5",
      "4"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "Acid = 30% of 12 = 3.6 L; it does not change when water is added.\nLet x L of water be added: 3.6/(12 + x) = 20/100.\n12 + x = 18.\nx = 6 L.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "In the mixture water and wine are in the ratio of 7 : 19. If it contains 12 liters more wine than water, then what will be the quantity of wine in the mixture?",
    "options": [
      "16 litres",
      "7 litres",
      "12 litres",
      "19 litres"
    ],
    "correct": 3,
    "answer": "19 litres",
    "solution": "Water : wine = 7 : 19, so water = 7k, wine = 19k.\nWine exceeds water by 19k - 7k = 12k = 12 L, so k = 1.\nWine = 19 × 1 = 19 litres.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "32 kg of sugar costing Rs. 24 per kg is mixed with 24 kg of sugar costing Rs. 31 per kg. What is the cost of the mixture?",
    "options": [
      "Rs. 26/kg",
      "Rs. 31/kg",
      "Rs. 29/kg",
      "Rs. 27/kg"
    ],
    "correct": 3,
    "answer": "Rs. 27/kg",
    "solution": "Cost of first lot = 32 × 24 = Rs. 768.\nCost of second lot = 24 × 31 = Rs. 744.\nTotal cost = 1512 for 32 + 24 = 56 kg.\nCost per kg = 1512 ÷ 56 = Rs. 27.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 5,
    "question": "If the sum of two quantities is equal to six times their difference, then find the ratio of the two quantities.",
    "options": [
      "7 : 5",
      "3 : 7",
      "4 : 9",
      "5 : 2"
    ],
    "correct": 0,
    "answer": "7 : 5",
    "solution": "Let the quantities be x and y with x + y = 6(x - y).\nx + y = 6x - 6y, so 7y = 5x.\nx/y = 7/5.\nRatio = 7 : 5.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "In a mixture, milk and water are in ratio of 2 : 3. Some milk is added to the mixture because of which ratio of milk and water becomes 10 : 3. How much milk was added as a percentage of initial mixture?",
    "options": [
      "160 percent",
      "140 percent",
      "100 percent",
      "120 percent"
    ],
    "correct": 0,
    "answer": "160 percent",
    "solution": "Take milk = 2x, water = 3x; initial mixture = 5x.\nAdd m of milk: (2x + m)/3x = 10/3.\n2x + m = 10x, so m = 8x.\nMilk added as % of initial mixture = 8x/5x × 100 = 160%.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "80 litres of a mixture of spirit and water in the ratio 7 : 9 is present in a container A. 20 litres of the mixture is transferred to another container B. Then the container A is filled with 20 litres of water. Then 32 litres of the mixture is again transferred to container B. The ratio of water to spirit of the mixture in container B is equal to:",
    "options": [
      "41 : 87",
      "87 : 41",
      "131 : 77",
      "77 : 131"
    ],
    "correct": 2,
    "answer": "131 : 77",
    "solution": "Container A: spirit = 7/16 × 80 = 35 L, water = 45 L.\nFirst transfer of 20 L (1/4 of A): spirit 8.75 L, water 11.25 L go to B.\nA now has spirit 26.25 L, water 33.75 L; adding 20 L water makes water 53.75 L, total 80 L.\nSecond transfer of 32 L (32/80 = 2/5 of A): spirit 2/5 × 26.25 = 10.5 L, water 2/5 × 53.75 = 21.5 L.\nB: water = 11.25 + 21.5 = 32.75 L, spirit = 8.75 + 10.5 = 19.25 L.\nWater : spirit = 32.75 : 19.25 = 131 : 77.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 8,
    "question": "At a certain time in a park, the number of heads and the number of legs of monkeys and human visitors were counted, and it was found that there were 54 heads and 148 legs. Find the number of monkeys in the park.",
    "options": [
      "20",
      "16",
      "18",
      "14"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Let monkeys = x, humans = y; x + y = 54.\nLegs: 4x + 2y = 148.\nSubtract 2(x + y) = 108: 2x = 40.\nx = 20 monkeys.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "If two qualities of pulses 'X' and 'Y' of prices ₹100 and ₹150 per kg are mixed in the ratio 7 : 20, then what is the price (in ₹) of this mixture of pulses (correct to the nearest Rupees)?",
    "options": [
      "137",
      "135",
      "134",
      "136"
    ],
    "correct": 0,
    "answer": "137",
    "solution": "Mixture price = (100 × 7 + 150 × 20)/(7 + 20).\n= (700 + 3000)/27 = 3700/27.\n≈ 137.04, so about ₹137 per kg.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "One quality of rice at 45 per kg is mixed with another quality at a certain rate in the ratio of 3 : 2. If the mixture so formed is worth ₹50 per kg, what is the rate per kg of the second quality of rice?",
    "options": [
      "Rs. 57",
      "Rs. 57.5",
      "Rs. 58",
      "Rs. 58.5"
    ],
    "correct": 1,
    "answer": "Rs. 57.5",
    "solution": "Take 3 kg of the first rice and 2 kg of the second; let its rate be P.\n45 × 3 + 2P = 50 × 5.\n135 + 2P = 250, so 2P = 115.\nP = ₹57.5 per kg.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "Rice worth 126 per kg and 135 per kg are mixed with a third variety in the ratio of 1 : 1 : 2. If the mixture is worth 153 per kg, then the price of the third variety per kg (in Rs.) is:",
    "options": [
      "182.5",
      "195.5",
      "133.5",
      "175.5"
    ],
    "correct": 3,
    "answer": "175.5",
    "solution": "Take 1 kg, 1 kg and 2 kg; let the third variety cost C per kg.\nTotal cost of 4 kg at 153 = 612.\n126 + 135 + 2C = 612, so 2C = 351.\nC = 175.5.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "In a solution of water and milk, the quantity of milk is double the quantity of water. To pass the quality standards, the solution must contain 90% milk in it. If the volume of solution is v, then how much pure milk in litre is to be added to the solution to pass the quality standard.",
    "options": [
      "4/3 V",
      "3/4 V",
      "7/4 V",
      "7/3 V"
    ],
    "correct": 3,
    "answer": "7/3 V",
    "solution": "Milk = 2/3 v, water = 1/3 v.\nAdd m of pure milk so that milk is 90%: water stays 1/3 v and must be 10% of the new volume.\nNew volume = 10 × (1/3 v) = 10/3 v.\nm = 10/3 v - v = 7/3 v.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 13,
    "question": "A bottle is filled with liquid of which 4 parts are water and 5 parts are fruit extract. How much of the mixture must be drawn off and replaced with water so that the mixture may by half water and half fruit extract?",
    "options": [
      "1/10",
      "9/10",
      "4/9",
      "5/9"
    ],
    "correct": 0,
    "answer": "1/10",
    "solution": "Fruit extract is 5/9 of the bottle; water 4/9.\nDraw off fraction f and replace it with water: extract left = 5/9 × (1 - f).\nFor half-and-half: 5/9 × (1 - f) = 1/2.\n1 - f = 9/10, so f = 1/10.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "In what ratio must a shopkeeper mix two types of rice worth ₹55 per kg and ₹70 per kg, so that the average cost of the mixture is ₹65 per kg?",
    "options": [
      "1 : 2",
      "2 : 3",
      "3 : 2",
      "1 : 3"
    ],
    "correct": 0,
    "answer": "1 : 2",
    "solution": "Alligation with mean 65:\nCheaper (55) : dearer (70) = (70 - 65) : (65 - 55).\n= 5 : 10 = 1 : 2.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "In what proportion should a grocer mix wheat at ₹12 per kg and ₹25 per kg so as to make a mixture of worth ₹20 per kg?",
    "options": [
      "8 : 3",
      "3 : 5",
      "5 : 8",
      "5 : 7"
    ],
    "correct": 2,
    "answer": "5 : 8",
    "solution": "Alligation with mean 20:\n₹12 wheat : ₹25 wheat = (25 - 20) : (20 - 12).\n= 5 : 8.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "Two mixtures A and B have the following compositions:\nMixture A has copper and tin in a ratio of 1 : 2\nMixture B has copper and tin in a ratio of 1 : 3\nIf equal quantities of mixtures A and B are used for producing mixture C, then find the ratio of copper and tin in mixture C.",
    "options": [
      "2 : 5",
      "1 : 5",
      "7 : 17",
      "7 : 12"
    ],
    "correct": 2,
    "answer": "7 : 17",
    "solution": "Take 12 units of each mixture (LCM of 3 and 4).\nA: copper 4, tin 8. B: copper 3, tin 9.\nC: copper 4 + 3 = 7, tin 8 + 9 = 17.\nCopper : tin = 7 : 17.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "Arbind has 650 kg of wheat. A part of which he sells at 9% profit and the rest at 19% profit to get 15% profit on the whole. What is the quantity (in kg) of wheat sold by Arbind at 9% profit?",
    "options": [
      "260",
      "195",
      "455",
      "390"
    ],
    "correct": 0,
    "answer": "260",
    "solution": "Alligation on profit %, mean 15%:\n9% part : 19% part = (19 - 15) : (15 - 9) = 4 : 6 = 2 : 3.\nWheat sold at 9% = 2/5 × 650.\n= 260 kg.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "If 60 litres of a milk solution has 40% milk in it, then how much milk should be added to make the milk 60% in the solution?",
    "options": [
      "30 litres",
      "25 litres",
      "20 litres",
      "35 litres"
    ],
    "correct": 0,
    "answer": "30 litres",
    "solution": "Milk = 40% of 60 = 24 L, water = 60 - 24 = 36 L.\nOnly milk is added, so water stays 36 L.\nFor 60% milk, water must be 40% of the new total: new total = 36 ÷ 0.4 = 90 L.\nNew milk = 90 - 36 = 54 L (i.e. 36 × 60/40).\nMilk to add = 54 - 24 = 30 L.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "The ratios of copper and gold in the first and second alloys are 3 : 4 and 2 : 5 respectively. 14 kg of the first alloy are mixed with 21 kg of the second alloy. Find the ratio of copper and gold, respectively, in the new mixture.",
    "options": [
      "23 : 12",
      "17 : 13",
      "5 : 9",
      "12 : 23"
    ],
    "correct": 3,
    "answer": "12 : 23",
    "solution": "Alloy 1 (14 kg), copper : gold = 3 : 4 → copper = 14 × 3/7 = 6 kg, gold = 8 kg.\nAlloy 2 (21 kg), copper : gold = 2 : 5 → copper = 21 × 2/7 = 6 kg, gold = 15 kg.\nCopper = 6 + 6 = 12 kg, gold = 8 + 15 = 23 kg.\nRequired ratio = 12 : 23.",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "In a mixture of 624 litres, the ratio of milk to water is 5 : 3. The amount of water to be further added to the mixture so as to make the ratio of the milk to water 5 : 4 will be:",
    "options": [
      "84 litres",
      "78 litres",
      "64 litres",
      "54 litres"
    ],
    "correct": 1,
    "answer": "78 litres",
    "solution": "Mixture = 624 L with milk : water = 5 : 3, so 1 part = 624/8 = 78 L.\nMilk stays 5 parts; for milk : water = 5 : 4, water must rise from 3 parts to 4 parts.\nWater to add = (4 - 3) × 78 = 78 L.",
    "exam": "GD Con - 16 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "In a bag of rice of Rs. 70 per kg, two different types are mixed. First type of rice is 8 kg in quantity of Rs. 60 per kg, while the second type of rice is 4 kg in quantity. What is the price per kg of the second type of rice?",
    "options": [
      "Rs.75",
      "Rs.65",
      "Rs.80",
      "Rs.90"
    ],
    "correct": 3,
    "answer": "Rs.90",
    "solution": "8 kg at Rs 60/kg is mixed with 4 kg of the second rice at Rs x/kg.\nMixture price = (8×60 + 4x)/(8 + 4) = 70.\n480 + 4x = 840, so 4x = 360.\nx = Rs 90 per kg.",
    "exam": "GD Con - 16 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "In an alloy of 60 grams, the ratio of gold and copper is 2 : 1. How much more of copper should be added to make the ratio 1 : 2?",
    "options": [
      "80 grams",
      "54 grams",
      "40 grams",
      "60 grams"
    ],
    "correct": 3,
    "answer": "60 grams",
    "solution": "Gold = 60 × 2/3 = 40 g, copper = 60 × 1/3 = 20 g.\nLet x g copper be added so gold : copper = 1 : 2.\n40/(20 + x) = 1/2 → 20 + x = 80.\nx = 60 g.",
    "exam": "GD Con - 17 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "In what ratio must a grocer mix two varieties of tea worth Rs.120 per kg and Rs.130 per kg, so that by selling the mixture at Rs.136.40 per kg, he may gain 10%?",
    "options": [
      "1 : 2",
      "3 : 4",
      "3 : 2",
      "2 : 5"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "SP of mixture = Rs 136.40 with 10% gain.\nCP of mixture = 136.40 × 100/110 = Rs 124 per kg.\nMix x kg at Rs 120 with y kg at Rs 130: 120x + 130y = 124(x + y).\n4x = 6y, so x : y = 3 : 2.",
    "exam": "GD Con - 17 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "40 litres of a mixture has 10% alcohol and the rest water. If 4 litres of water be mixed in it, the percentage of alcohol in the new mixture will be:",
    "options": [
      "9 1/11 %",
      "9 2/11 %",
      "11 1/9 %",
      "11 1/11 %"
    ],
    "correct": 0,
    "answer": "9 1/11 %",
    "solution": "Alcohol = 10% of 40 = 4 L, water = 36 L.\nAdding 4 L of water: total = 44 L; alcohol stays 4 L.\nAlcohol % = 4/44 × 100 = 100/11 = 9 1/11 %.",
    "exam": "GD Con - 17 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "In a chemistry laboratory, there are two varieties of some acid. Variety A costs Rs.80 per litre, while variety B costs Rs.100 per litre. In what proportion must a scientist mix both the varieties A and B, so that the mixture becomes worth Rs.92 per litre?",
    "options": [
      "5 : 6",
      "4 : 7",
      "5 : 4",
      "2 : 3"
    ],
    "correct": 3,
    "answer": "2 : 3",
    "solution": "Alligation with A = 80, B = 100, mean = 92.\nA share = 100 - 92 = 8, B share = 92 - 80 = 12.\nRatio A : B = 8 : 12 = 2 : 3.",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "Two buckets are filled with milk and water in the ratios of 4:1 and 7:2. If these mixtures are mixed in the ratio of 1:5, respectively, then the resulting mixture will have water and milk in the ratio of:",
    "options": [
      "59 : 111",
      "59 : 211",
      "211 : 59",
      "34 : 211"
    ],
    "correct": 1,
    "answer": "59 : 211",
    "solution": "Bucket 1 milk : water = 4 : 1 → milk 4/5, water 1/5 of its volume.\nBucket 2 = 7 : 2 → milk 7/9, water 2/9.\nMix them in volume ratio 1 : 5.\nWater = 1×1/5 + 5×2/9 = 9/45 + 50/45 = 59/45.\nMilk = 1×4/5 + 5×7/9 = 36/45 + 175/45 = 211/45.\nWater : milk = 59 : 211.",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 27,
    "question": "Find the ratio in which rice at Rs. 120 per kg is mixed with rice at Rs. 155 per kg to get a mixture worth Rs. 135 per kg.",
    "options": [
      "3 : 4",
      "2 : 3",
      "1 : 3",
      "4 : 3"
    ],
    "correct": 3,
    "answer": "4 : 3",
    "solution": "Alligation with A = 120, B = 155, mean = 135.\nA share = 155 - 135 = 20, B share = 135 - 120 = 15.\nA : B = 20 : 15 = 4 : 3.",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "In which ratio a trader must mix two quantities of ₹18 per kg and ₹27 per kg, so that the price of the mixture becomes ₹25 per kg ?",
    "options": [
      "1 : 7",
      "3 : 7",
      "2 : 7",
      "2 : 5"
    ],
    "correct": 2,
    "answer": "2 : 7",
    "solution": "Alligation with prices 18 and 27, mean 25.\nShare of Rs 18 mixture = 27 - 25 = 2.\nShare of Rs 27 mixture = 25 - 18 = 7.\nRequired ratio = 2 : 7.",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "A mixture of milk and water contains 18 parts of milk and 8 parts of water. How much fraction of the mixture should be removed and replaced by water so the ratio of water and milk are equal?",
    "options": [
      "1/18",
      "12/18",
      "10/18",
      "5/18"
    ],
    "correct": 3,
    "answer": "5/18",
    "solution": "Milk : water = 18 : 8, total 26 parts.\nA fraction f of the mixture is taken out and replaced with water; milk becomes 18(1 - f).\nFor milk = water, milk must be half of 26, i.e. 13.\n18(1 - f) = 13 → 1 - f = 13/18.\nf = 5/18.",
    "exam": "GD Con - 7 Feb 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "In 90 litres of a mixture of milk and water, the ratio of milk and water is 4 : 1. How much water should be added in the mixture so that the ratio of milk to water becomes 3 : 1 ?",
    "options": [
      "5.5 litres",
      "6.5 litres",
      "7 litres",
      "6 litres"
    ],
    "correct": 3,
    "answer": "6 litres",
    "solution": "Milk : water = 4 : 1 in 90 L → milk = 72 L, water = 18 L.\nAdd x L water so milk : water = 3 : 1.\n72/(18 + x) = 3 → 18 + x = 24.\nx = 6 L.",
    "exam": "GD Con - 7 Feb 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "A container contains 36 litres of water. From this container, 6 litres of the content were taken out and replaced by oil. This process was repeated two times. How much water is inside the container?",
    "options": [
      "30 litres",
      "28 litres",
      "25 litres",
      "20 litres"
    ],
    "correct": 2,
    "answer": "25 litres",
    "solution": "36 L of water; 6 L taken out and replaced by oil, done twice.\nWater left = 36 × (1 - 6/36)².\n= 36 × 5/6 × 5/6 = 25 L.",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "In what ratio must a grocer mix two varieties of pulses costing ₹15 and ₹20 per kg, respectively, so as to get a mixture worth ₹18 per kg?",
    "options": [
      "3 : 2",
      "3 : 4",
      "2 : 3",
      "2 : 5"
    ],
    "correct": 2,
    "answer": "2 : 3",
    "solution": "Alligation with prices 15 and 20, mean 18.\nShare of Rs 15 pulse = 20 - 18 = 2.\nShare of Rs 20 pulse = 18 - 15 = 3.\nRatio = 2 : 3.",
    "exam": "CHSL - 31 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 33,
    "question": "There are two types of milk. The price of one type of milk is Rs. 70/litre and the price of other type of milk is Rs. 50/litre. If the two types of milk are mixed, the price of new mixture will be Rs. 55/litre. Find the ratio of the two types of milk in this new mixture.",
    "options": [
      "1 : 1",
      "1 : 2",
      "1 : 4",
      "1 : 3"
    ],
    "correct": 3,
    "answer": "1 : 3",
    "solution": "Alligation with prices 70 and 50, mean 55.\nShare of Rs 70 milk = 55 - 50 = 5.\nShare of Rs 50 milk = 70 - 55 = 15.\nRatio = 5 : 15 = 1 : 3.",
    "exam": "CHSL - 25 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "5 kg of Rs.18 per kg wheat is mixed with 2 kg of another type of wheat to get a mixture costing Rs.20 per kg. Find the price (per kg) of the costlier wheat.",
    "options": [
      "Rs. 27",
      "Rs. 25",
      "Rs. 29",
      "Rs. 30"
    ],
    "correct": 1,
    "answer": "Rs. 25",
    "solution": "5 kg at Rs 18/kg mixed with 2 kg at Rs x/kg gives Rs 20/kg.\n5×18 + 2x = 7×20 → 90 + 2x = 140.\n2x = 50, so x = Rs 25 per kg.",
    "exam": "CHSL - 24 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "Shovik purchases two types of sugar: the first type at Rs. 45 per kg and the second type at Rs. 80 per kg. In what ratio should Shovik blend the first type of sugar with the second type so that, by selling each kg of the blended sugar at Rs.72 per kg, he makes a profit of 20%?",
    "options": [
      "4 : 3",
      "5 : 4",
      "3 : 4",
      "3 : 2"
    ],
    "correct": 0,
    "answer": "4 : 3",
    "solution": "SP of mixture = Rs 72 at 20% profit, so CP = 72/1.2 = Rs 60 per kg.\nAlligation with 45 and 80, mean 60.\nShare of Rs 45 sugar = 80 - 60 = 20; share of Rs 80 sugar = 60 - 45 = 15.\nRatio = 20 : 15 = 4 : 3.",
    "exam": "CHSL - 24 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "A beaker contains a mixture of two liquids X and Y in the ratio 5 : 3. When 6 litres of the mixture is drawn off and then replaced with Y, the ratio of X and Y becomes 5 : 7. How many litres of liquid X was contained in the beaker initially?",
    "options": [
      "18.25",
      "22.5",
      "11.25",
      "15.5"
    ],
    "correct": 2,
    "answer": "11.25",
    "solution": "Let total = T litres with X : Y = 5 : 3, so X = 5T/8.\n6 L of mixture is removed and replaced by Y; X becomes 5(T - 6)/8 while total stays T.\nNew ratio 5 : 7 means X = 5T/12.\n5(T - 6)/8 = 5T/12 → 12(T - 6) = 8T → T = 18 L.\nInitial X = 18 × 5/8 = 11.25 L.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 37,
    "question": "A shopkeeper mixes two qualities of rice, which cost him ₹40 per kg and ₹47.50 per kg respectively, in such a way that he has 15 kg of the blended rice costing him a total of ₹645. What is the weight (in kg) of the rice that cost him ₹47.50 per kg?",
    "options": [
      "5",
      "6",
      "10",
      "9"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "Let type 1 = X kg (Rs 40) and type 2 = Y kg (Rs 47.50).\nX + Y = 15 and 40X + 47.5Y = 645.\nSubstitute X = 15 - Y: 600 + 7.5Y = 645.\n7.5Y = 45, so Y = 6 kg (and X = 9 kg).\nAnswer = 6 kg.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "Find the ratio in which a grocer should mix two varieties of pulses costing Rs.75 and Rs.90 per kg, respectively, so as to get a mixture costing Rs.80 per kg.",
    "options": [
      "2 : 3",
      "3 : 2",
      "1 : 2",
      "2 : 1"
    ],
    "correct": 3,
    "answer": "2 : 1",
    "solution": "Take x kg at Rs 75 and y kg at Rs 90 to get Rs 80 per kg.\n75x + 90y = 80(x + y).\n10y = 5x, so x : y = 2 : 1.",
    "exam": "CHSL - 2 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "A beaker is filled with a liquid, 3 parts of which are water and 7 parts of some medicine. What part of the mixture should be replaced with water so that the resultant mixture has water and medicine in a ratio 1 : 1?",
    "options": [
      "2/7",
      "1/7",
      "2/5",
      "1/5"
    ],
    "correct": 0,
    "answer": "2/7",
    "solution": "Take 10 L of liquid: water 3 L, medicine 7 L.\nReplace x L of liquid with water: water = 3 - 3x/10 + x, medicine = 7 - 7x/10.\nFor equal parts: 3 + 7x/10 = 7 - 7x/10.\n7x/5 = 4 → x = 20/7 L.\nFraction replaced = (20/7)/10 = 2/7.",
    "exam": "CHSL - 2 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "There is 10% water in a 40-litre solution of milk and water. If 10 litres of water are added to this solution, then what percentage of the new solution will be water?",
    "options": [
      "25%",
      "20%",
      "35%",
      "28%"
    ],
    "correct": 3,
    "answer": "28%",
    "solution": "Solution = 40 L with water = 10% = 4 L, milk = 36 L.\nAdd 10 L water: water = 14 L, total = 50 L.\nWater % = 14/50 × 100 = 28%.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "4 litres are drawn from a cask full of wine and is then filled with water. This operation is performed once more. The ratio of the quantity of wine now left to that of the water is 16:9. How much wine the cask hold originally? (In litres)",
    "options": [
      "20",
      "16",
      "14",
      "18"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Let the cask hold x L of wine; 4 L is drawn and replaced by water, twice.\nWine : water = 16 : 9, so wine is 16/25 of the cask.\n((x - 4)/x)² = 16/25 → (x - 4)/x = 4/5.\n5x - 20 = 4x → x = 20 L.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "A 460 litres of mixture contains milk and water in the ratio 11 : 12. How much milk must be added to the mixture so that it contains milk and water in the proportion of 3 : 2. (In litres)",
    "options": [
      "160",
      "150",
      "130",
      "140"
    ],
    "correct": 3,
    "answer": "140",
    "solution": "460 L with milk : water = 11 : 12 → milk = 220 L, water = 240 L.\nAdd x L milk so milk : water = 3 : 2.\n(220 + x)/240 = 3/2 → 220 + x = 360.\nx = 140 L.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "A bucket contains liquids A and B in the ratio 16 : 17. 132 liters of the mixture are taken out and filled with 132 liters of B. Now the ratio changes to 5:6. Find the quantity of liquid B initially.",
    "options": [
      "1288",
      "988",
      "1088",
      "1188"
    ],
    "correct": 2,
    "answer": "1088",
    "solution": "Let A = 16x, B = 17x litres.\n132 L removed: A out = 16/33 × 132 = 64 L, B out = 17/33 × 132 = 68 L; then 132 L of B added.\nNew ratio A : B = 5 : 6: (16x - 64)/(17x - 68 + 132) = 5/6.\n6(16x - 64) = 5(17x + 64) → 96x - 384 = 85x + 320.\n11x = 704 → x = 64.\nInitial B = 17 × 64 = 1088 L.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 44,
    "question": "6 litres are drawn from a cask full of wine and are then filled with water. This operation is performed once more. The ratio of the quantity of wine now left in the cask to that of water is 49 : 15. How much wine did the cask hold originally? (In litres)",
    "options": [
      "26",
      "48",
      "28",
      "24"
    ],
    "correct": 1,
    "answer": "48",
    "solution": "Let the cask hold x L of wine; 6 L replaced with water twice.\nWine : water = 49 : 15, so wine fraction = 49/64.\n(1 - 6/x)² = 49/64 → 1 - 6/x = 7/8.\n6/x = 1/8 → x = 48 L.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "A 645 litre of mixture contains milk and water in a ratio 21 : 22. How much milk must be added to the mixture so that it contains milk and water in the proportion of 3 : 2 (in Litres)?",
    "options": [
      "160",
      "180",
      "190",
      "170"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "645 L with milk : water = 21 : 22 → milk = 21 × 645/43 = 315 L, water = 330 L.\nWater stays 330 L = 2 units, so 1 unit = 165 L.\nNew milk = 3 units = 495 L.\nMilk to add = 495 - 315 = 180 L.",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "A bucket contains liquid A and B in the ratio 11 : 12. 92 litre of the mixture is taken out and filled with 92 litre of B. Now the ratio changes to 9 : 10. Find the quantity of liquid B intially? (In litres)",
    "options": [
      "5216",
      "5116",
      "4916",
      "5016"
    ],
    "correct": 3,
    "answer": "5016",
    "solution": "Let A = 11x, B = 12x.\n92 L removed in ratio 11 : 12 → 44 L of A and 48 L of B; then 92 L of B added.\n(11x - 44)/(12x - 48 + 92) = 9/10.\n110x - 440 = 108x + 396 → 2x = 836 → x = 418.\nInitial B = 12 × 418 = 5016 L.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 47,
    "question": "A 558 litre of mixture contains milk and water in the ratio 15:16. How much milk must be added to the mixture so that it contains milk and water in the proportion of 3:2?",
    "options": [
      "162",
      "152",
      "172",
      "182"
    ],
    "correct": 0,
    "answer": "162",
    "solution": "558 L with milk : water = 15 : 16 → milk = 270 L, water = 288 L.\nAdd X L milk so milk : water = 3 : 2.\n(270 + X)/288 = 3/2 → 270 + X = 432.\nX = 162 L.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "2/3 of a milk-water mixture was milk. There was 21 litres of the mixture. If 4 litres of water is added to it, the percentage of milk in the new mixture will be:",
    "options": [
      "44",
      "56",
      "14",
      "11"
    ],
    "correct": 1,
    "answer": "56",
    "solution": "Milk = 2/3 × 21 = 14 L, water = 7 L.\nAfter adding 4 L water: water = 11 L, total = 25 L.\nMilk % = 14/25 × 100 = 56%.",
    "exam": "ALP - 9 Aug 2018 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "The initial ratio of sugar to flour in the dough was 2 : 7. To 9 kg of the dough, John added more sugar to make the sugar to flour ratio 2 : 5. Find the sugar later added by John.",
    "options": [
      "800 g",
      "1.2 kg",
      "750 g",
      "1 kg"
    ],
    "correct": 0,
    "answer": "800 g",
    "solution": "Dough = 9 kg with sugar : flour = 2 : 7 → sugar 2 kg, flour 7 kg.\nAdd x kg sugar so sugar : flour = 2 : 5.\n(2 + x)/7 = 2/5 → 10 + 5x = 14.\nx = 0.8 kg = 800 g.",
    "exam": "ALP - 13 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "15% of an alloy was silver. If in a quantity of alloy there was 51 g of silver, what was the quantity of the other elements in the alloy?",
    "options": [
      "204 g",
      "340 g",
      "300 g",
      "289 g"
    ],
    "correct": 3,
    "answer": "289 g",
    "solution": "Silver is 15% of the alloy and equals 51 g.\nTotal alloy = 51/0.15 = 340 g.\nOther element = 85% of 340 = 289 g (or 340 - 51).",
    "exam": "ALP - 17 Aug 2018 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 51,
    "question": "The concentrations of three acids, A, B, and C, are specified as 20%, 30%, and 40%, respectively. They are blended in a ratio of 3 : 5 : a, yielding a solution with a concentration of 30%. What is the value of 'a'?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "3 × 20 + 5 × 30 + 40a = 30(3 + 5 + a)\n210 + 40a = 240 + 30a\n10a = 30, so a = 3",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 52,
    "question": "If one man adds 6 litres of water to 10 litres of milk and another man adds 4 litres of water to 8 litres of milk. Find the ratio of milk in the two mixtures.",
    "options": [
      "15 : 16",
      "16 : 15",
      "12 : 11",
      "16 : 17"
    ],
    "correct": 0,
    "answer": "15 : 16",
    "solution": "Milk share in first = 10/16 = 5/8\nMilk share in second = 8/12 = 2/3\n5/8 : 2/3 = 15 : 16",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "A merchant mixes two varieties of sugar of 5 kg and 3 kg, which costs him ₹4 and ₹6 per kg, respectively. What is the cost price (in ₹) of the mixture per kg?",
    "options": [
      "4.35",
      "4.45",
      "4.75",
      "4.21"
    ],
    "correct": 2,
    "answer": "4.75",
    "solution": "Total cost = 5 × 4 + 3 × 6 = 38\nTotal weight = 8 kg\nCost per kg = 38 ÷ 8 = ₹4.75",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "A shopkeeper mixes two types of rice costing ₹250/5 kg and ₹280/5 kg in the ratio 7 : 8. Find the net cost of the resultant mixture (per kg).",
    "options": [
      "₹53.20",
      "₹32.50",
      "₹52.30",
      "₹25.30"
    ],
    "correct": 0,
    "answer": "₹53.20",
    "solution": "Prices: ₹50/kg and ₹56/kg\nMixture = (7 × 50 + 8 × 56)/15 = (350 + 448)/15\n= 798/15 = ₹53.20 per kg",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 55,
    "question": "2 varieties of tea powders worth ₹250/kg and ₹300/kg are mixed with a third variety of tea powder in the ratio 1 : 1 : 2. If the mixture is worth ₹350/kg, find the price of the third variety tea powder.",
    "options": [
      "₹500/kg",
      "₹450/kg",
      "₹400/kg",
      "₹425/kg"
    ],
    "correct": 3,
    "answer": "₹425/kg",
    "solution": "Let the third variety cost ₹x/kg\n(250 + 300 + 2x)/4 = 350\n550 + 2x = 1400, so x = 425\nPrice = ₹425/kg",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 56,
    "question": "42 litres of milk at ₹25 per litre is mixed with 28 litres of milk at ₹40 per litre. Find the average price of the mixture.",
    "options": [
      "₹31",
      "₹32",
      "₹31.5",
      "₹32.5"
    ],
    "correct": 0,
    "answer": "₹31",
    "solution": "Total cost = 42 × 25 + 28 × 40 = 1050 + 1120 = ₹2170\nAverage = 2170 ÷ 70 = ₹31 per litre",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "15 kg of ₹10 per kg wheat is mixed with 5 kg of another type of wheat to get a mixture costing ₹30 per kg. Find the price (per kg) of the costlier wheat.",
    "options": [
      "₹90",
      "₹70",
      "₹60",
      "₹80"
    ],
    "correct": 0,
    "answer": "₹90",
    "solution": "Mixture value = 20 × 30 = ₹600\nCheaper wheat = 15 × 10 = ₹150\nCostlier = (600 − 150) ÷ 5 = ₹90 per kg",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "There is a 32 l mixture of milk and water. The ratio of milk and water in this mixture is 5 : 3. How many litres of water should be added to this mixture so that the resultant mixture has 50% water in it?",
    "options": [
      "4",
      "8",
      "6",
      "5"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Milk = 20 l, water = 12 l\nFor 50% water, water must equal milk = 20 l\nWater to add = 20 − 12 = 8 l",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "A mango juice is made by mixing water and mango concentrate in the ratio 9 : 7. If x litres of water and 3x litres of mango concentrate is mixed in 160 litres of mango juice, then the new ratio becomes 13 : 14. What is the quantity of the new mango juice (in litres)?",
    "options": [
      "206",
      "216",
      "197",
      "212"
    ],
    "correct": 1,
    "answer": "216",
    "solution": "Water = 90 l, concentrate = 70 l\n(90 + x)/(70 + 3x) = 13/14 → 1260 + 14x = 910 + 39x\n25x = 350 → x = 14\nNew quantity = 160 + 14 + 42 = 216 l",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 60,
    "question": "In what ratio, sugar costing ₹78 per kg be mixed with sugar costing ₹46 per kg such that by selling the mixture at ₹75 per kg there is a gain of 20%?",
    "options": [
      "37 : 31",
      "33 : 31",
      "31 : 29",
      "33 : 37"
    ],
    "correct": 1,
    "answer": "33 : 31",
    "solution": "Cost of mixture = 75 ÷ 1.2 = ₹62.5 per kg\nAlligation: (62.5 − 46) : (78 − 62.5) = 16.5 : 15.5\nRatio = 33 : 31",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "A man buys 10 kg of wheat at a rate of ₹26/kg. The wheat is mixed with 6 kg of other good quality of wheat to get a mixture at a price of ₹35/kg. The price of good quality wheat per kg (in ₹) is:",
    "options": [
      "46",
      "38",
      "42",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Mixture value = 16 × 35 = ₹560\nCheap wheat = 10 × 26 = ₹260\nGood wheat = 560 − 260 = ₹300 for 6 kg\nPrice = 300 ÷ 6 = ₹50/kg",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 62,
    "question": "Half litre of a solution contains 15% of alcohol. To change the alcohol concentration to 50%, find the quantity of alcohol to be mixed.",
    "options": [
      "400 ml",
      "350 ml",
      "175 ml",
      "250 ml"
    ],
    "correct": 1,
    "answer": "350 ml",
    "solution": "Alcohol in 500 ml = 75 ml\n(75 + x)/(500 + x) = 1/2\n150 + 2x = 500 + x, so x = 350 ml",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 63,
    "question": "How much rice of ₹4 per kg should be mixed to 15 kg of rice of ₹10 per kg, so as to make a mixture worth ₹6.50 per kg?",
    "options": [
      "40 kg",
      "21 kg",
      "30 kg",
      "15 kg"
    ],
    "correct": 1,
    "answer": "21 kg",
    "solution": "Alligation: cheap : dear = (10 − 6.5) : (6.5 − 4) = 3.5 : 2.5 = 7 : 5\nDear rice = 15 kg, so cheap rice = 15 × 7/5 = 21 kg",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "Vessel A contains milk and water in the ratio 4 : 5. Vessel B contains milk and water in the ratio 2 : 1. If x litres mixture of A is mixed with y litres mixture of B, then the ratio of milk to water in the mixture becomes 8 : 5. Find the ratio x : y.",
    "options": [
      "5 : 6",
      "3 : 10",
      "2 : 5",
      "3 : 4"
    ],
    "correct": 1,
    "answer": "3 : 10",
    "solution": "Milk fractions: A = 4/9, B = 2/3, mixture = 8/13\nAlligation: x : y = (2/3 − 8/13) : (8/13 − 4/9)\n= 2/39 : 20/117 = 6 : 20 = 3 : 10",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "8 kg of maize costing ₹51 per kg, is mixed with 9 kg of maize costing ₹68 per kg. The average per kg price of mixed maize is:",
    "options": [
      "₹60",
      "₹61",
      "₹59",
      "₹58"
    ],
    "correct": 0,
    "answer": "₹60",
    "solution": "Total cost = 8 × 51 + 9 × 68 = 408 + 612 = ₹1020\nTotal quantity = 17 kg\nAverage price = 1020 ÷ 17 = ₹60 per kg",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "Ram bought 10 kg of rice at ₹88 per kg and 20 kg of rice at ₹187 per kg. What is the price per kg (in ₹) of the total mixture of rice for him?",
    "options": [
      "154",
      "158",
      "150",
      "148"
    ],
    "correct": 0,
    "answer": "154",
    "solution": "Total cost = 10 × 88 + 20 × 187 = 880 + 3740 = ₹4620\nTotal quantity = 30 kg\nPrice per kg = 4620 ÷ 30 = ₹154",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "A bucket contains a mixture of milk and water in the ratio 7 : 5. If 9 litres of milk is replaced by water, the ratio becomes 7 : 9. How much milk was in the bucket initially?",
    "options": [
      "30 litres",
      "35 litres",
      "25 litres",
      "36 litres"
    ],
    "correct": 3,
    "answer": "36 litres",
    "solution": "Let milk = 7x and water = 5x.\n(7x − 9)/(5x + 9) = 7/9\n63x − 81 = 35x + 63 → 28x = 144 → x = 36/7\nMilk = 7x = 36 litres",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 68,
    "question": "Pomegranate juice contains 10% dissolved sugar and orange juice contains 30% dissolved sugar. What is the percentage of dissolved sugar in a mixture of two litres of pomegranate juice and three litres of orange juice?",
    "options": [
      "25%",
      "40%",
      "22%",
      "20%"
    ],
    "correct": 2,
    "answer": "22%",
    "solution": "Sugar = 2 × 0.10 + 3 × 0.30 = 0.2 + 0.9 = 1.1 litres\nPercentage = 1.1/5 × 100 = 22%",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 69,
    "question": "How much water should be added to 60 litres of milk costing 1 1/2 litres per rupee so that the mixture is available at 1 7/8 litres per rupee?",
    "options": [
      "27 litres",
      "15 litres",
      "12 litres",
      "20 litres"
    ],
    "correct": 1,
    "answer": "15 litres",
    "solution": "Cost of 60 L milk = 60 ÷ 3/2 = ₹40\nFor the same ₹40, the mixture quantity = 40 × 15/8 = 75 L\nWater added = 75 − 60 = 15 litres",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "In a mixture, the ratio of alcohol and water is 12 : 5. On adding 14 litres of water to this mixture, the ratio of alcohol and water becomes 4 : 3. What is the quantity of alcohol in the mixture?",
    "options": [
      "42 litres",
      "18 litres",
      "28 litres",
      "30 litres"
    ],
    "correct": 0,
    "answer": "42 litres",
    "solution": "Alcohol = 12k, water = 5k\n12k/(5k + 14) = 4/3\n36k = 20k + 56, so k = 3.5\nAlcohol = 12 × 3.5 = 42 litres",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "Ramu mixes 2 litres of water at 100°C with 18 litres of water at 32°C. What will be the temperature of the water after mixing?",
    "options": [
      "20°C",
      "40°C",
      "66°C",
      "38.8°C"
    ],
    "correct": 3,
    "answer": "38.8°C",
    "solution": "Weighted average = (2 × 100 + 18 × 32) ÷ 20\n= (200 + 576) ÷ 20 = 38.8°C",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 72,
    "question": "In what ratio should tea costing ₹27 per kg and ₹31 per kg be mixed so that selling the mixture at ₹36 per kg gives a profit of 25%?",
    "options": [
      "2 : 11",
      "3 : 7",
      "11 : 9",
      "9 : 11"
    ],
    "correct": 2,
    "answer": "11 : 9",
    "solution": "Cost price of mixture = 36 ÷ 1.25 = ₹28.80 per kg\nAlligation: (31 − 28.8) : (28.8 − 27) = 2.2 : 1.8\nRatio = 11 : 9",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "A vessel contains 18 litres mixture of milk and water in the ratio 5 : 1. If 3 litres of milk is added to the vessel, then how much water (in litres) should be added to the vessel to have milk and water in the ratio 9 : 2?",
    "options": [
      "2",
      "1.5",
      "1",
      "0.5"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "Milk = 15 L, water = 3 L\nAfter adding milk: 18 L milk\nFor 9 : 2, water = 18 × 2/9 = 4 L\nWater to add = 4 − 3 = 1 L",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 74,
    "question": "If two kinds of rice which cost ₹25 a kg and ₹40 a kg are mixed in the ratio of 3 : 2, then find the cost of the mixture per kg.",
    "options": [
      "₹31",
      "₹30",
      "₹32",
      "₹33"
    ],
    "correct": 0,
    "answer": "₹31",
    "solution": "Cost = (3 × 25 + 2 × 40)/5\n= 155/5 = ₹31 per kg",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 75,
    "question": "A drink is made by mixing water and juice in the ratio 9 : 7. If x litres of water and 2x litres of juice are mixed in 160 litres of drink, then the new ratio becomes 13 : 15. The quantity of drink (in litres) is:",
    "options": [
      "240",
      "280",
      "300",
      "260"
    ],
    "correct": 1,
    "answer": "280",
    "solution": "Water = 90 L, juice = 70 L\n(90 + x)/(70 + 2x) = 13/15 gives 1350 + 15x = 910 + 26x, x = 40\nNew quantity = 160 + 3 × 40 = 280 L",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "An alloy contains the metals A, B and C in the ratio 2 : 3 : 1 and another contains the metals B, C and D in the ratio 5 : 4 : 3. If equal weights of both alloys are mixed together to form a third alloy, then how much part of the metal B is in the new alloy?",
    "options": [
      "1/8",
      "1/6",
      "3/24",
      "11/24"
    ],
    "correct": 3,
    "answer": "11/24",
    "solution": "B in first alloy = 3/6 = 1/2\nB in second alloy = 5/12\nEqual weights: (1/2 + 5/12) ÷ 2 = (11/12) ÷ 2 = 11/24",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "The quantity of milk in a mixture of milk and water is 4/5 of the volume of the mixture. After adding 1 litre of milk to 5 litres of the mixture, the percentage of water in the mixture is:",
    "options": [
      "200/6 %",
      "15%",
      "100/6 %",
      "17.5%"
    ],
    "correct": 2,
    "answer": "100/6 %",
    "solution": "5 L mixture: milk 4 L, water 1 L\nAfter adding 1 L milk: 6 L total, water 1 L\nWater % = 1/6 × 100 = 100/6 %",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "In a mixture, milk and water are in the ratio of 7 : 9. Some milk is added to the mixture because of which the ratio of milk and water becomes 11 : 9. How much milk was added as a percentage of the initial mixture?",
    "options": [
      "10 percent",
      "60 percent",
      "25 percent",
      "30 percent"
    ],
    "correct": 2,
    "answer": "25 percent",
    "solution": "Water stays 9 units; milk goes from 7 to 11 units, so 4 units added.\nInitial mixture = 16 units\n4/16 × 100 = 25%",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "There are 20 cricket balls in the showroom. Among these 20 balls, some are yellow and some are white. The average cost of all the balls is ₹75. If the average cost of yellow balls is ₹80 and that of white is ₹60, then the number of yellow balls is:",
    "options": [
      "5",
      "6",
      "14",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "By alligation, yellow : white = (75 − 60) : (80 − 75) = 15 : 5 = 3 : 1\nYellow = 3/4 × 20 = 15",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 80,
    "question": "If 5 litres of vinegar containing 20% of water is mixed with 10 litres of vinegar containing 5% of water, then what percentage of the new vinegar mixture is water?",
    "options": [
      "10%",
      "15%",
      "20%",
      "11.11%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Water = 20% of 5 + 5% of 10 = 1 + 0.5 = 1.5 litres.\nTotal mixture = 15 litres.\nWater % = 1.5 ÷ 15 × 100 = 10%.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "A shopkeeper of a subsidised canteen mixed three varieties of rice, X, Y and Z, in the ratio of 4 : 1 : 3 to make a packet of 4 kg of rice. The cost prices per kg of X, Y and Z varieties of rice are ₹2, ₹4 and ₹6, respectively. What is the cost price (in ₹) of the packet of rice?",
    "options": [
      "10",
      "15",
      "30",
      "18"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Quantities in 4 kg: X = 2 kg, Y = 0.5 kg, Z = 1.5 kg.\nCost = 2 × 2 + 0.5 × 4 + 1.5 × 6 = 4 + 2 + 9 = ₹15.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "A shopkeeper mixes three types of pulses costing ₹88/kg, ₹72/kg and ₹62/kg in the ratio of 5 : 2 : 3. The average cost (in ₹) of the mixture per kg is:",
    "options": [
      "84",
      "77",
      "89",
      "97"
    ],
    "correct": 1,
    "answer": "77",
    "solution": "Cost of 10 kg = 5 × 88 + 2 × 72 + 3 × 62 = 440 + 144 + 186 = ₹770.\nAverage cost = 770 ÷ 10 = ₹77 per kg.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "A dealer mixes 26 kg of a variety of tea at ₹200 per kg with 30 kg of another variety of tea at ₹360 per kg, and sells the mixture at ₹300 per kg. His profit percentage is:",
    "options": [
      "5%",
      "8%",
      "14%",
      "12%"
    ],
    "correct": 0,
    "answer": "5%",
    "solution": "Cost = 26 × 200 + 30 × 360 = 5200 + 10800 = ₹16000\nSelling price = 56 × 300 = ₹16800\nProfit% = 800/16000 × 100 = 5%",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 84,
    "question": "Rice worth ₹84 per kg and ₹96 per kg is mixed with a third variety of rice in the ratio 1 : 1 : 2. If the mixture is worth ₹99 per kg, the price of the third variety per kg is:",
    "options": [
      "₹112",
      "₹110",
      "₹115",
      "₹108"
    ],
    "correct": 3,
    "answer": "₹108",
    "solution": "Let third variety cost x per kg\n(84 × 1 + 96 × 1 + 2x) ÷ 4 = 99\n180 + 2x = 396 → x = ₹108",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "A mixture contains 8 kg of tea costing ₹295 per kilogram and 10 kg of tea costing ₹250 per kilogram. The average price per kilogram (in ₹) of the mixture is:",
    "options": [
      "270",
      "273",
      "259.60",
      "250.70"
    ],
    "correct": 0,
    "answer": "270",
    "solution": "Total cost = 8 × 295 + 10 × 250 = 2360 + 2500 = 4860\nAverage price = 4860 ÷ 18 = ₹270",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "In what ratio must a shopkeeper mix two types of rice worth ₹60/kg and ₹80/kg, respectively, so that, the average cost of the mixture is ₹75/kg?",
    "options": [
      "2 : 3",
      "1 : 3",
      "3 : 4",
      "1 : 2"
    ],
    "correct": 1,
    "answer": "1 : 3",
    "solution": "By alligation: (80 − 75) : (75 − 60)\n= 5 : 15 = 1 : 3",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 87,
    "question": "In what ratio should wheat at ₹38 per kg be mixed with wheat at ₹26 per kg so that on selling the mixture at ₹39 per kg, there would be a profit of 30%?",
    "options": [
      "1 : 3",
      "1 : 2",
      "2 : 3",
      "3 : 4"
    ],
    "correct": 1,
    "answer": "1 : 2",
    "solution": "Cost of mixture = 39 ÷ 1.3 = ₹30 per kg\nBy alligation: (30 − 26) : (38 − 30) = 4 : 8\nRatio = 1 : 2",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "In what ratio must a shopkeeper mix 2 types of rice worth ₹80/kg and ₹100/kg, so that the average cost of the mixture is ₹95/kg?",
    "options": [
      "1 : 4",
      "1 : 2",
      "1 : 3",
      "2 : 3"
    ],
    "correct": 2,
    "answer": "1 : 3",
    "solution": "By alligation: (100 − 95) : (95 − 80)\n= 5 : 15 = 1 : 3",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 89,
    "question": "Pure ghee costs ₹100 per kg. After adulterating it with vegetable oil costing ₹50 per kg, a shopkeeper sells the mixture at the rate of ₹96 per kg, thereby making a profit of 20%. In what ratio does he mix the two?",
    "options": [
      "3 : 1",
      "1 : 2",
      "4 : 1",
      "3 : 2"
    ],
    "correct": 3,
    "answer": "3 : 2",
    "solution": "Cost price of mixture = 96 ÷ 1.2 = ₹80 per kg\nGhee : oil = (80 − 50) : (100 − 80)\n= 30 : 20 = 3 : 2",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "In what proportion must a man mix milk worth ₹3.3/litre with milk worth ₹1.8/litre so that the mixture may be worth ₹2.4/litre?",
    "options": [
      "4 : 5",
      "2 : 3",
      "3 : 2",
      "1 : 3"
    ],
    "correct": 1,
    "answer": "2 : 3",
    "solution": "Costly : cheap = (2.4 − 1.8) : (3.3 − 2.4)\n= 0.6 : 0.9 = 2 : 3",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "If two kinds of resins costing ₹160 per kg and ₹210 per kg are mixed in the ratio of 2 : 3, then find the cost (in ₹) of the mixture per kg.",
    "options": [
      "185",
      "190",
      "180",
      "200"
    ],
    "correct": 1,
    "answer": "190",
    "solution": "Cost of 5 kg = 2 × 160 + 3 × 210 = 320 + 630 = 950\nCost per kg = 950 ÷ 5 = ₹190",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "A chef has two cans of acid and water mixture. He combines the contents of both cans in a beaker. The resulting mixture has half water and half acid. What is the quantity in which he mixed the contents of can 1 and can 2, given that can 2 has an acid-to-water ratio of 2 : 3 and can 1 has an acid-to-water ratio of 5 : 3?",
    "options": [
      "3 : 7",
      "4 : 7",
      "4 : 5",
      "2 : 3"
    ],
    "correct": 2,
    "answer": "4 : 5",
    "solution": "Acid fraction: can 1 = 5/8, can 2 = 2/5, mixture = 1/2\nCan 1 : can 2 = (1/2 − 2/5) : (5/8 − 1/2)\n= 1/10 : 1/8 = 4 : 5",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "Three different types of pulses costing ₹180, ₹240 and ₹200 per kg, respectively, are mixed in the ratio 1 : 5 : 4. What will be the cost for 1 kg of the mixture?",
    "options": [
      "₹218",
      "₹240",
      "₹206",
      "₹200"
    ],
    "correct": 0,
    "answer": "₹218",
    "solution": "Total cost of 10 kg = 180 × 1 + 240 × 5 + 200 × 4 = 180 + 1200 + 800 = 2180\nCost per kg = 2180 ÷ 10 = ₹218",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 94,
    "question": "In what ratio must tea at ₹82/kg be mixed with tea at ₹92/kg so that the mixture be worth ₹84.50/kg?",
    "options": [
      "3 : 1",
      "2 : 1",
      "2 : 3",
      "3 : 2"
    ],
    "correct": 0,
    "answer": "3 : 1",
    "solution": "By alligation:\nCheaper : dearer = (92 − 84.5) : (84.5 − 82)\n= 7.5 : 2.5 = 3 : 1",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "A grocer mixes two varieties of tea worth ₹120/kg and ₹125/kg in a ratio to produce a new variety worth ₹122/kg. What is the ratio of the varieties to be mixed to obtain the new variety?",
    "options": [
      "2 : 5",
      "1 : 3",
      "3 : 2",
      "4 : 4"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "By alligation:\nCheaper : dearer = (125 − 122) : (122 − 120)\n= 3 : 2",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 96,
    "question": "A merchant has 5000 kg of Basmati rice. He sells some part of this Basmati rice at 20% profit and the rest at 35% profit. He gains 29% in the entire transaction. What is the quantity sold at 20% profit and 35% profit, respectively?",
    "options": [
      "2600 kg, 2400 kg",
      "2200 kg, 2800 kg",
      "2000 kg, 3000 kg",
      "1800 kg, 3200 kg"
    ],
    "correct": 2,
    "answer": "2000 kg, 3000 kg",
    "solution": "By alligation: (35 − 29) : (29 − 20) = 6 : 9 = 2 : 3\nAt 20%: 2/5 × 5000 = 2000 kg\nAt 35%: 3/5 × 5000 = 3000 kg",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "If tea that costs ₹7.50 per kg is mixed with tea that costs ₹10.50 per kg in the proportion of 2 : 1 then, what is the cost (in ₹) of the resultant mixture per kg?",
    "options": [
      "7.50",
      "8.50",
      "9.00",
      "7.00"
    ],
    "correct": 1,
    "answer": "8.50",
    "solution": "Cost of 3 kg = 2 × 7.50 + 1 × 10.50 = 25.50\nPer kg = 25.50 ÷ 3 = ₹8.50",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "A vessel contains 80 litres of a mixture of alcohol and water in the ratio of 3 : 7. If 40 litres of the mixture is taken out from the vessel and replaced with 40 litres of water, then the ratio of alcohol and water becomes:",
    "options": [
      "3 : 23",
      "2 : 15",
      "3 : 17",
      "1 : 11"
    ],
    "correct": 2,
    "answer": "3 : 17",
    "solution": "After removing 40 L, 40 L remains: alcohol 12 L, water 28 L\nAdd 40 L water: water = 68 L\nRatio = 12 : 68 = 3 : 17",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 99,
    "question": "A can contains a mixture of two liquids, grape juice and pineapple juice in the ratio 13 : 11. When 8 litres of the mixture is drawn off, and the can is filled with pineapple juice, the ratio becomes 13 : 14. How many litres of pineapple juice was initially contained in the can?",
    "options": [
      "11 litres",
      "28 litres",
      "33 litres",
      "14 litres"
    ],
    "correct": 2,
    "answer": "33 litres",
    "solution": "Let grape = 13x, pineapple = 11x (total 24x)\nTotal stays 24x; grape becomes 13 parts of 27, so 13x − 13/3 = 13/27 × 24x\nx − 1/3 = 8x/9 → x/9 = 1/3 → x = 3\nPineapple initially = 11 × 3 = 33 litres",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 100,
    "question": "15 kg of superior quality of wheat is mixed with 5 kg of inferior quality of wheat. The price of superior quality and inferior quality wheat is ₹80 and ₹60, respectively. Find the average price per kg of the mixture.",
    "options": [
      "₹70",
      "₹65",
      "₹150",
      "₹75"
    ],
    "correct": 3,
    "answer": "₹75",
    "solution": "Total cost = 15 × 80 + 5 × 60 = 1200 + 300 = 1500\nAverage = 1500 ÷ 20 = ₹75 per kg",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "There are two types of dal. Type 1 dal costs ₹100 per kg and type 2 dal costs ₹120 per kg, respectively. If both the dal are mixed in the ratio 2 : 3, find the cost of the mixed dal per kg.",
    "options": [
      "₹110",
      "₹112",
      "₹115",
      "₹114"
    ],
    "correct": 1,
    "answer": "₹112",
    "solution": "Cost of 5 kg = 2 × 100 + 3 × 120 = 560\nPer kg = 560 ÷ 5 = ₹112",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "A mixture of 85 litres of alcohol and water contains 20% of water. How much water (in litres) must be added to the above mixture to make the water 25% of the resulting mixture?",
    "options": [
      "4 1/3",
      "5 2/3",
      "3 2/3",
      "6 1/3"
    ],
    "correct": 1,
    "answer": "5 2/3",
    "solution": "Alcohol = 80% of 85 = 68 L (unchanged)\nNew mixture: alcohol is 75%, so total = 68 ÷ 0.75 = 272/3 L\nWater added = 272/3 − 85 = 17/3 = 5 2/3 L",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 103,
    "question": "Raj prepares a 60 gm mixture by combining two ingredients X and Y. The cost of ingredient X is ₹80 per 5 gm, and the cost of ingredient Y is ₹80 per 10 gm. Ingredients X and Y are mixed in a manner that the cost of the resulting mixture is ₹14 per gm. What is the quantity of ingredient X (in gm) in the mixture?",
    "options": [
      "30",
      "45",
      "15",
      "60"
    ],
    "correct": 1,
    "answer": "45",
    "solution": "X costs ₹16/gm, Y costs ₹8/gm\nX : Y = (14 − 8) : (16 − 14) = 6 : 2 = 3 : 1\nX = 3/4 × 60 = 45 gm",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 104,
    "question": "15 kg rice costing ₹60 per kg and 8 kg rice costing ₹55 per kg are mixed with 7 kg rice costing ₹40 per kg. Find the average per kg price of mixed rice.",
    "options": [
      "₹48",
      "₹54",
      "₹56",
      "₹45"
    ],
    "correct": 1,
    "answer": "₹54",
    "solution": "Total cost = 15 × 60 + 8 × 55 + 7 × 40 = 900 + 440 + 280 = 1620\nTotal weight = 30 kg\nAverage = 1620 ÷ 30 = ₹54 per kg",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "A farmer mixes two varieties of rice of price ₹60 per kg and ₹30 per kg in the ratio of 1 : 2. He sold the mixture for ₹3,000 to earn a profit of 25%. Find the quantity of rice of cost ₹60 per kg in the mixture.",
    "options": [
      "22 kg",
      "15 kg",
      "18 kg",
      "20 kg"
    ],
    "correct": 3,
    "answer": "20 kg",
    "solution": "Cost of mixture per kg = (60 × 1 + 30 × 2) ÷ 3 = ₹40\nTotal CP = 3000 ÷ 1.25 = ₹2400\nTotal quantity = 2400 ÷ 40 = 60 kg\n₹60 rice = 1/3 × 60 = 20 kg",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 106,
    "question": "In what ratio must a grocer mix two varieties of wheat worth ₹80 per kg and ₹90 per kg so that if he sells the mixture at ₹105 per kg he may gain 25%?",
    "options": [
      "21 : 16",
      "2 : 3",
      "6 : 7",
      "3 : 2"
    ],
    "correct": 3,
    "answer": "3 : 2",
    "solution": "CP of mixture = 105 ÷ 1.25 = ₹84 per kg\nBy alligation: (90 − 84) : (84 − 80) = 6 : 4\nRatio = 3 : 2",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 107,
    "question": "A jar contains a mixture with 45% syrup. A portion of this mixture is replaced by another mixture containing 30% syrup. The new mixture is found to have 34% syrup. What is the ratio in which these mixtures should be mixed to obtain the new mixture?",
    "options": [
      "7 : 10",
      "3 : 14",
      "5 : 13",
      "4 : 11"
    ],
    "correct": 3,
    "answer": "4 : 11",
    "solution": "By alligation, 45% mixture : 30% mixture = (34 − 30) : (45 − 34)\n= 4 : 11",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 108,
    "question": "In what ratio must a shopkeeper mix sugar at ₹30/kg and ₹32.5/kg so that by selling the mixture at ₹34.1/kg, he may get 10% profit?",
    "options": [
      "2 : 1",
      "3 : 2",
      "5 : 4",
      "4 : 3"
    ],
    "correct": 1,
    "answer": "3 : 2",
    "solution": "CP of mixture = 34.1 ÷ 1.1 = ₹31/kg\nBy alligation: (32.5 − 31) : (31 − 30) = 1.5 : 1\nRatio = 3 : 2",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "Find the ratio in which tomatoes worth ₹45/kg can be mixed with tomatoes worth ₹60/kg, so that the mixture will be worth ₹54/kg.",
    "options": [
      "3 : 5",
      "2 : 3",
      "2 : 5",
      "3 : 7"
    ],
    "correct": 1,
    "answer": "2 : 3",
    "solution": "By alligation: (60 − 54) : (54 − 45) = 6 : 9\nRatio = 2 : 3",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "How much water should be added to a 30 l mixture of milk and water, which currently has a ratio of 7 : 3, so that the resultant mixture contains 40% water?",
    "options": [
      "6 l",
      "4.25 l",
      "3 l",
      "5 l"
    ],
    "correct": 3,
    "answer": "5 l",
    "solution": "Milk = 21 l, water = 9 l\nMilk must be 60% of the new mixture: total = 21 ÷ 0.6 = 35 l\nWater to add = 35 − 30 = 5 l",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 111,
    "question": "A container has 72 litre of pure milk. One-third of the milk is replaced by water in the container. Again, one-third of the mixture is extracted and an equal amount of water is added. What is the ratio of milk to water in the new mixture?",
    "options": [
      "2 : 3",
      "1 : 2",
      "3 : 4",
      "4 : 5"
    ],
    "correct": 3,
    "answer": "4 : 5",
    "solution": "Each replacement keeps 2/3 of the milk.\nMilk left = 72 × (2/3)² = 32 l\nWater = 72 − 32 = 40 l\nRatio = 32 : 40 = 4 : 5",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 112,
    "question": "Arjun mixed three different oils to form a mixture costing ₹25 per litre. The ratio of the three varieties of oil was 1 : 5 : 2. What is the cost (per litre in ₹) of the second variety if the cost per litre of the first and third varieties was ₹20 and ₹30, respectively?",
    "options": [
      "26",
      "28",
      "25",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "Total cost of 8 litres = 8 × 25 = 200\n1 × 20 + 5x + 2 × 30 = 200\n5x = 120 → x = ₹24",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "A grocer wishes to sell a mixture of two varieties of rice worth ₹48 per kg. In what ratio must he mix the rice to reach this selling price when the cost of one variety of rice is ₹42 per kg and the other is ₹60 per kg?",
    "options": [
      "1 : 2",
      "2 : 3",
      "3 : 2",
      "2 : 1"
    ],
    "correct": 3,
    "answer": "2 : 1",
    "solution": "By alligation: cheaper : dearer = (60 − 48) : (48 − 42)\n= 12 : 6 = 2 : 1",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 114,
    "question": "Find the ratio in which rice worth ₹7.20/kg should be mixed with rice worth ₹5.70/kg to produce a mixture worth ₹6.30/kg.",
    "options": [
      "2 : 3",
      "1 : 3",
      "3 : 4",
      "4 : 5"
    ],
    "correct": 0,
    "answer": "2 : 3",
    "solution": "By alligation: dearer : cheaper = (6.30 − 5.70) : (7.20 − 6.30)\n= 0.60 : 0.90 = 2 : 3",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "Rice worth ₹43/kg and ₹67/kg are mixed with a third variety in the ratio 2 : 1 : 5. If the mixture is worth ₹96/kg, the price (in ₹) of the third variety of rice per kg will be:",
    "options": [
      "159",
      "123",
      "142",
      "131"
    ],
    "correct": 1,
    "answer": "123",
    "solution": "Let the third variety cost x per kg.\n(2 × 43 + 1 × 67 + 5x) ÷ 8 = 96\n153 + 5x = 768\nx = 123",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 116,
    "question": "A car's radiator should contain a solution of 52% antifreeze. A motorist has 8 litres of 40% antifreeze. How many litres (rounded off to 2 decimal places) of 95% antifreeze liquid should he add to his solution to produce a 52% antifreeze?",
    "options": [
      "3.45",
      "2.23",
      "1.92",
      "4.26"
    ],
    "correct": 1,
    "answer": "2.23",
    "solution": "Antifreeze now = 0.4 × 8 = 3.2 L. Add x L of 95%.\n(3.2 + 0.95x) ÷ (8 + x) = 0.52\n3.2 + 0.95x = 4.16 + 0.52x, so 0.43x = 0.96\nx ≈ 2.23 L",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 117,
    "question": "A shopkeeper mixes three types of seeds worth ₹240, ₹258 and ₹252 in the ratio 3 : 1 : 2. The average cost of the mixture is:",
    "options": [
      "₹248",
      "₹247",
      "₹245",
      "₹246"
    ],
    "correct": 1,
    "answer": "₹247",
    "solution": "Weighted total = 3 × 240 + 1 × 258 + 2 × 252 = 720 + 258 + 504 = 1482\nAverage = 1482 ÷ 6 = ₹247",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 118,
    "question": "What is the ratio in which product A, costing ₹70 per 100 grams, should be mixed with product B, costing ₹100 per 100 grams, so that on selling the mixture at ₹1.20 per gram, a profit of 25% is achieved?",
    "options": [
      "2 : 13",
      "9 : 2",
      "2 : 9",
      "13 : 2"
    ],
    "correct": 0,
    "answer": "2 : 13",
    "solution": "SP = ₹120 per 100 g, so CP of mixture = 120/1.25 = ₹96 per 100 g\nBy alligation, A : B = (100 − 96) : (96 − 70) = 4 : 26\n= 2 : 13",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 119,
    "question": "The milk and water in two buckets P and Q are in the ratio 5 : 3 and 1 : 4, respectively. In what ratio are the liquids in both the buckets mixed to obtain a new mixture in a third bucket R containing 50% milk and 50% water?",
    "options": [
      "4 : 7",
      "7 : 13",
      "7 : 9",
      "12 : 5"
    ],
    "correct": 3,
    "answer": "12 : 5",
    "solution": "Milk fraction: P = 5/8, Q = 1/5, target = 1/2\nP : Q = (1/2 − 1/5) : (5/8 − 1/2) = 3/10 : 1/8\n= 12 : 5",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "A vendor wants to gain 25% by adding water to milk and selling the mixture at the cost price. Find the ratio of water and milk in the mixture.",
    "options": [
      "1 : 5",
      "2 : 7",
      "1 : 4",
      "2 : 5"
    ],
    "correct": 2,
    "answer": "1 : 4",
    "solution": "Selling at cost price, the gain comes only from the water\nFor 25% gain, water = 25% of milk\nWater : milk = 1 : 4",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 121,
    "question": "Two vessels, A and B, contain spirit and water in the ratio 3 : 4 and 5 : 3, respectively. Find the ratio in which these two mixtures be mixed to obtain a new mixture in vessel C containing spirit and water in the ratio 4 : 3.",
    "options": [
      "5 : 8",
      "3 : 7",
      "3 : 8",
      "4 : 7"
    ],
    "correct": 2,
    "answer": "3 : 8",
    "solution": "Spirit fraction: A = 3/7, B = 5/8, C = 4/7\nA : B = (5/8 − 4/7) : (4/7 − 3/7) = 3/56 : 8/56\n= 3 : 8",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 122,
    "question": "2 kg of copper at ₹15 per kg is mixed with 3 kg of zinc at ₹20 per kg. Find the average price of the mixture.",
    "options": [
      "₹18",
      "₹17.5",
      "₹18.5",
      "₹17"
    ],
    "correct": 0,
    "answer": "₹18",
    "solution": "Total cost = 2 × 15 + 3 × 20 = 90\nTotal weight = 5 kg\nAverage price = 90 ÷ 5 = ₹18 per kg",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 123,
    "question": "How many kilograms of tea, costing ₹250 per kg must be mixed with 25 kg of tea costing ₹400 per kg so that there may be a profit of 10% on selling the mixture at ₹330 per kg?",
    "options": [
      "45 kg",
      "50 kg",
      "40 kg",
      "60 kg"
    ],
    "correct": 1,
    "answer": "50 kg",
    "solution": "Cost price of mixture = 330 ÷ 1.1 = ₹300 per kg\nAlligation: (400 − 300) : (300 − 250) = 100 : 50 = 2 : 1\nCheap tea : costly tea = 2 : 1, so cheap tea = 2 × 25 = 50 kg",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 124,
    "question": "There is a 21 litres mixture of milk and water. The ratio of milk and water in the mixture is 4 : 3. Find the amount of water (in litres) that should be added to this mixture so that the resulting mixture has 50% of water in it.",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Milk = 12 L, water = 9 L\nFor 50% water, water must equal milk = 12 L\nWater to add = 12 − 9 = 3 L",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 125,
    "question": "In a mixture of 60 litres, milk and water are in the ratio 7 : 3. If 3 litres of water be added, find the ratio of milk and water in the new mixture.",
    "options": [
      "3:2",
      "1:2",
      "2:1",
      "2:3"
    ],
    "correct": 2,
    "answer": "2:1",
    "solution": "Milk = 42 L, water = 18 L\nAfter adding 3 L water: water = 21 L\nRatio = 42 : 21 = 2 : 1",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 126,
    "question": "A commodity is made of two metals, A and B, which cost ₹35 per kg and ₹40 per kg, respectively, in the ratio of 2 : 3. What is the cost (in ₹) of 12 kilograms of this commodity?",
    "options": [
      "152",
      "228",
      "38",
      "456"
    ],
    "correct": 3,
    "answer": "456",
    "solution": "Cost per kg = (2 × 35 + 3 × 40) ÷ 5 = 190 ÷ 5 = ₹38\n12 kg cost = 12 × 38 = ₹456",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "A chemist prepares 100 grams of medicine by mixing two ingredients X and Y. The rate of X is ₹1,500 per 100 grams and that of Y is ₹50 per 10 grams. X and Y are mixed in such a way that the cost of the resulting medicine is ₹13 per gram. What is the quantity of X (in grams) in the medicine?",
    "options": [
      "10",
      "30",
      "20",
      "80"
    ],
    "correct": 3,
    "answer": "80",
    "solution": "X costs ₹15/g, Y costs ₹5/g, mixture ₹13/g\nAlligation: X : Y = (13 − 5) : (15 − 13) = 8 : 2\nX = 8/10 × 100 = 80 g",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 128,
    "question": "How much sugar at ₹68/kg should be added to 20 kg of tea worth ₹440/kg so that the mixture be worth ₹130/kg?",
    "options": [
      "110 kg",
      "100 kg",
      "80 kg",
      "120 kg"
    ],
    "correct": 1,
    "answer": "100 kg",
    "solution": "Alligation: sugar : tea = (440 − 130) : (130 − 68) = 310 : 62 = 5 : 1\nSugar = 5 × 20 = 100 kg",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 129,
    "question": "A solution of phenyl and water is 28 litres, with phenyl and water in ratio 4 : 3. 21 litres phenyl-water solution which has phenyl to water ratio as 2 : 1 is added to the 28 litres phenyl-water solution. Again 51 litres phenyl-water solution that has phenyl to water ratio as 9 : 8 is added to this. What is ratio of water to phenyl in the final mixture?",
    "options": [
      "57 : 43",
      "43 : 57",
      "41 : 59",
      "59 : 41"
    ],
    "correct": 1,
    "answer": "43 : 57",
    "solution": "28 L (4 : 3): phenyl 16, water 12\n21 L (2 : 1): phenyl 14, water 7\n51 L (9 : 8): phenyl 27, water 24\nPhenyl = 57, water = 43 → water : phenyl = 43 : 57",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 130,
    "question": "Rice worth ₹35 per kilogram and ₹38 per kilogram are mixed with a third variety in the ratio 2 : 1 : 2. If the mixture is worth ₹42 per kilogram, the price of the third variety per kilogram is:",
    "options": [
      "₹52",
      "₹53",
      "₹54",
      "₹51"
    ],
    "correct": 3,
    "answer": "₹51",
    "solution": "(2 × 35 + 1 × 38 + 2x)/5 = 42\n108 + 2x = 210\nx = ₹51",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 131,
    "question": "A 40-litre mixture contains 25% alcohol and 75% water. If 10 litres of water are added to the mixture, the percentage of alcohol in the new mixture is:",
    "options": [
      "27%",
      "18%",
      "20%",
      "25%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Alcohol = 25% of 40 = 10 litres\nNew volume = 50 litres\nAlcohol % = 10/50 × 100 = 20%",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 132,
    "question": "A vessel is filled with liquid, 5 parts of which are water and 11 parts syrup. What part of the mixture must be drawn off and replaced with water so that the mixture may be syrup and water in the ratio 3 : 2?",
    "options": [
      "14/45",
      "27/35",
      "36/65",
      "7/55"
    ],
    "correct": 3,
    "answer": "7/55",
    "solution": "Syrup is 11/16 of the mixture.\nAfter removing a fraction x and refilling with water, syrup = 11/16 × (1 − x).\nRequired syrup share = 3/5, so 11/16 × (1 − x) = 3/5.\n1 − x = 48/55, so x = 7/55.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "Rini has mixed two colours 'C1' and 'C2' in the ratio 2 : 3. If the rate of the colour 'C1' is ₹500 per unit and she is selling the mixture of the two colours at ₹650 per unit at breakeven price, then what is the rate (in ₹) per unit of the second colour, that is, 'C2'?",
    "options": [
      "750",
      "725",
      "760",
      "765"
    ],
    "correct": 0,
    "answer": "750",
    "solution": "Breakeven means the mixture costs ₹650 per unit.\n(2 × 500 + 3x)/5 = 650, so 3x = 2250.\nx = ₹750.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 134,
    "question": "In a mixture of 178 litres, the ratio of water and milk is 5 : 7. How much water should be added to make the ratio of water and milk 3 : 4?",
    "options": [
      "3 17/24 litres",
      "3 13/24 litres",
      "2 11/24 litres",
      "2 23/24 litres"
    ],
    "correct": 0,
    "answer": "3 17/24 litres",
    "solution": "Water = 178 × 5/12 = 445/6 L; milk = 178 × 7/12 = 623/6 L\nRequired water = (3/4) × 623/6 = 623/8 L\nWater to add = 623/8 − 445/6 = (1869 − 1780)/24 = 89/24 = 3 17/24 L",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 135,
    "question": "In a mixture, the ratio of a chemical X and water is 15 : 9. When 48 litres of this mixture is replaced with water, the ratio becomes 11 : 13. Find the quantity of water after replacement.",
    "options": [
      "97.5 litres",
      "99 litres",
      "92 litres",
      "102.5 litres"
    ],
    "correct": 0,
    "answer": "97.5 litres",
    "solution": "Let the total be T litres; the total stays T after replacement\nX left = (15/24)(T − 48) = (11/24)T\n15T − 720 = 11T → T = 180 litres\nWater = (13/24) × 180 = 97.5 litres",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 136,
    "question": "A grocer mixes two varieties of tea priced at ₹80/kg and ₹85/kg in a certain ratio to produce a new variety priced at ₹82/kg. What is the ratio in which the two varieties were mixed to obtain the new variety?",
    "options": [
      "1 : 3",
      "2 : 5",
      "4 : 4",
      "3 : 2"
    ],
    "correct": 3,
    "answer": "3 : 2",
    "solution": "By alligation: cheaper : dearer = (85 − 82) : (82 − 80)\n= 3 : 2",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "A blended tea in a barrel contains Assam, Darjeeling and Nilgiri Hills in the ratio 2 : 3 : 1. Another barrel contains Darjeeling, Nilgiri Hills and Kangra Valley in the ratio 5 : 4 : 3. If equal weights of both blended tea mix together to make a new brand, then the weight of Kangra Valley per kilogram in the new brand is:",
    "options": [
      "500 gm",
      "100 gm",
      "250 gm",
      "125 gm"
    ],
    "correct": 3,
    "answer": "125 gm",
    "solution": "1 kg of the new brand has 500 gm from each barrel\nOnly the second barrel has Kangra Valley: 3/12 of its tea\nKangra = 500 × 3/12 = 125 gm",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "Rice worth ₹504 per kg and ₹540 per kg are mixed with the third variety in the ratio 1 : 1 : 2. If the mixture is worth ₹612 per kg, find the price (per kg in ₹) of the third variety.",
    "options": [
      "630",
      "702",
      "764",
      "522"
    ],
    "correct": 1,
    "answer": "702",
    "solution": "Let third variety cost x per kg\n(504 + 540 + 2x) ÷ 4 = 612\n1044 + 2x = 2448 → x = 702",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "In a mixture, the ratio of milk and water is 1 : 4. Some milk is added to the mixture so that the ratio of milk and water becomes 2 : 1. How much milk, as a percentage of the initial mixture, has been added?",
    "options": [
      "240 percent",
      "140 percent",
      "400 percent",
      "700 percent"
    ],
    "correct": 1,
    "answer": "140 percent",
    "solution": "Take mixture = 5 units: milk 1, water 4\nFor 2 : 1 with water 4, milk must be 8 → add 7 units\n7/5 × 100 = 140% of the initial mixture",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "How many kilograms of rice costing ₹52 per kg must be mixed with 35 kg of rice costing ₹45 per kg so as to get a gain of 10% by selling the resulting mixture of rice at the rate of ₹55 per kg?",
    "options": [
      "87.5 kg",
      "90.0 kg",
      "85.0 kg",
      "82.5 kg"
    ],
    "correct": 0,
    "answer": "87.5 kg",
    "solution": "CP of mixture = 55/1.1 = ₹50 per kg\nLet x kg at ₹52: 52x + 45 × 35 = 50(x + 35)\n2x = 1750 − 1575 = 175, so x = 87.5 kg",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 141,
    "question": "In an experiment, it was observed that metal A is 19 times heavier than water and metal B is 9 times heavier than water. In what ratio metal A and B mixed so that the mixture thus obtained be 15 times heavier than water?",
    "options": [
      "2 : 3",
      "1 : 3",
      "3 : 1",
      "3 : 2"
    ],
    "correct": 3,
    "answer": "3 : 2",
    "solution": "By alligation: A : B = (15 − 9) : (19 − 15)\n= 6 : 4 = 3 : 2",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "Two jars A and B are containing the solutions of two liquids P and Q. The ratio of the liquids P and Q in the jars A and B are 2 : 19 and 1 : 11, respectively. If 7 litres of the solution of jar A and 4 litres of the solution of jar B are mixed, what is the ratio of the solutions P and Q in the new mixture?",
    "options": [
      "10 : 1",
      "1 : 9",
      "9 : 1",
      "1 : 10"
    ],
    "correct": 3,
    "answer": "1 : 10",
    "solution": "From A: P = 7 × 2/21 = 2/3 L, Q = 19/3 L\nFrom B: P = 4 × 1/12 = 1/3 L, Q = 11/3 L\nP = 1 L, Q = 10 L, so P : Q = 1 : 10",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 143,
    "question": "If two qualities of a fruit costing ₹20 per kg and ₹38 per kg are mixed in the ratio of 5 : 4, then find the cost of the mixture per kg (in ₹).",
    "options": [
      "30",
      "31",
      "29",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "Total cost = 5 × 20 + 4 × 38 = 100 + 152 = 252\nTotal quantity = 9 kg\nCost per kg = 252/9 = ₹28",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 144,
    "question": "A 10-litre solution of milk and water contains 8 litres of milk. 2 litres of the solution is replaced by pure milk and mixed. The process is repeated two more times. How much milk (in litres) is present in the mixture so obtained?",
    "options": [
      "8.976",
      "8.597",
      "8.796",
      "8.679"
    ],
    "correct": 0,
    "answer": "8.976",
    "solution": "Water starts at 2 L; each replacement keeps 8/10 of the water.\nAfter 3 operations, water = 2 × (0.8)³ = 1.024 L\nMilk = 10 − 1.024 = 8.976 L",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 145,
    "question": "A mixture of 70 litres of wine and water contains 10% of water. How much water must be added to make the water 12 1/2% of the resulting mixture?",
    "options": [
      "5 litres",
      "3 litres",
      "2 litres",
      "4 litres"
    ],
    "correct": 2,
    "answer": "2 litres",
    "solution": "Water = 7 L, wine = 63 L\nWine must be 87.5% of the new mixture: 63 ÷ 0.875 = 72 L\nWater to add = 72 − 70 = 2 litres",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 146,
    "question": "A 150 litre mixture of milk and water contains 30 percent milk. How much more milk should be added to the mixture to make the percentage of water in the mixture 40 percent?",
    "options": [
      "112.5 litre",
      "132.5 litre",
      "120.5 litre",
      "157.5 litre"
    ],
    "correct": 0,
    "answer": "112.5 litre",
    "solution": "Milk = 45 L, water = 105 L.\nWater stays 105 L and must be 40% of the new total: total = 105/0.4 = 262.5 L.\nMilk to add = 262.5 − 150 = 112.5 L.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 147,
    "question": "A cask having a capacity of 600 litres is initially filled with wine. From this cask y litres of wine are first drawn and replaced with water. From this mixture, 120 litres are drawn and replaced with water. From this further diluted mixture, 120 litres are drawn again and replaced with water. The ratio of wine to water in the cask is now 12 : 13. What is the value of y?",
    "options": [
      "125",
      "150",
      "200",
      "100"
    ],
    "correct": 1,
    "answer": "150",
    "solution": "Final wine fraction = 12/25.\n(1 − y/600) × (1 − 120/600)² = 12/25.\n(1 − y/600) × 16/25 = 12/25, so 1 − y/600 = 3/4.\ny = 150.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 148,
    "question": "A mixture contains liquid A and B in the ratio 5 : 3, respectively. If 3 litres of liquid B is added to it, the ratio of liquid A to liquid B becomes 7 : 6. What is the quantity of liquid A in the mixture?",
    "options": [
      "7 2/3 litres",
      "9 1/3 litres",
      "11 2/3 litres",
      "13 1/3 litres"
    ],
    "correct": 2,
    "answer": "11 2/3 litres",
    "solution": "Let A = 5x, B = 3x\n5x/(3x + 3) = 7/6, so 30x = 21x + 21\nx = 7/3\nA = 5 × 7/3 = 35/3 = 11 2/3 litres",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "A 40-litre mixture of milk and water contains milk and water in the ratio of 7 : 3. How many litres of water should be added to the mixture so that the resulting mixture has 60% of water in it?",
    "options": [
      "30",
      "35",
      "20",
      "25"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Milk = 28 L, water = 12 L\nMilk stays 28 L and must be 40% of the new mixture\nNew total = 28/0.4 = 70 L\nWater to add = 70 − 40 = 30 L",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 150,
    "question": "In what ratio tea of Rs.60 per kg should be mixed with tea of Rs.70 per kg so that on selling the mixture at Rs.80 per kg there is a profit of 25 percent?",
    "options": [
      "3 : 2",
      "2 : 3",
      "5 : 2",
      "4 : 1"
    ],
    "correct": 0,
    "answer": "3 : 2",
    "solution": "Cost price of mixture = 80/1.25 = Rs. 64 per kg\nBy alligation: (70 − 64) : (64 − 60) = 6 : 4\n= 3 : 2",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 151,
    "question": "Two vessels of equal capacity contain juice and water in the ratio of 3 : 5 and 3 : 1 respectively. The mixture of both the vessels are mixed and transferred into a bigger vessel. What is the ratio of juice and water in the new mixture?",
    "options": [
      "13 : 9",
      "9 : 7",
      "8 : 9",
      "7 : 3"
    ],
    "correct": 1,
    "answer": "9 : 7",
    "solution": "Take each vessel as 8 litres\nVessel 1: juice 3, water 5; vessel 2: juice 6, water 2\nTotal juice 9, water 7, ratio 9 : 7",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "A jar contains 35% syrup in the mixture of syrup and water. A part of this mixture is replaced by another mixture containing 20% syrup. Now, in the new mixture, the percentage of syrup is found to be 24%. What is the ratio in which these mixtures were mixed to obtain the new mixture?",
    "options": [
      "3 : 14",
      "4 : 11",
      "5 : 13",
      "7 : 10"
    ],
    "correct": 1,
    "answer": "4 : 11",
    "solution": "By alligation with mean 24%:\nFirst (35%) : second (20%) = (24 − 20) : (35 − 24)\n= 4 : 11",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 153,
    "question": "In two alloys, the ratio of Aluminium to Zinc are 5 : 6 and 3 : 5. If 242 kg of the first alloy and 144 kg of the second alloy are mixed, then the ratio of Aluminium and Zinc in the new alloy will be:",
    "options": [
      "76 : 117",
      "82 : 111",
      "93 : 100",
      "68 : 125"
    ],
    "correct": 1,
    "answer": "82 : 111",
    "solution": "First alloy: Al 110, Zn 132\nSecond alloy: Al 54, Zn 90\nTotal Al : Zn = 164 : 222 = 82 : 111",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 154,
    "question": "In what ratio does a grocer mix tea at ₹26 per kg and ₹32 per kg so that by selling the mixture at ₹30 per kg they may gain 10%?",
    "options": [
      "7 : 26",
      "16 : 7",
      "26 : 7",
      "7 : 16"
    ],
    "correct": 2,
    "answer": "26 : 7",
    "solution": "Cost of mixture = 30 ÷ 1.1 = 300/11 per kg\nRatio = (32 − 300/11) : (300/11 − 26)\n= 52/11 : 14/11 = 26 : 7",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "From a cask filled with wine, 75 litres are first drawn and replaced with water. From this mixture, 60 litres are drawn and replaced with water. The ratio of wine to water in the cask is now 3 : 2. How many litres of wine did the cask initially hold?",
    "options": [
      "225",
      "250",
      "375",
      "300"
    ],
    "correct": 3,
    "answer": "300",
    "solution": "Let capacity = x. Wine left = x(1 − 75/x)(1 − 60/x) = 3x/5\nSo (x − 75)(x − 60) = 3x²/5\nTry x = 300: 225 × 240 = 54000 = 3 × 90000/5 ✓\nThe cask held 300 litres",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 156,
    "question": "In what ratio, wheat at ₹23 per kg should be mixed with wheat at ₹14 per kg so that on selling the mixture at ₹20 per kg there is a profit of 25%?",
    "options": [
      "5:7",
      "3:5",
      "2:3",
      "2:7"
    ],
    "correct": 3,
    "answer": "2:7",
    "solution": "Cost of mixture = 20 ÷ 1.25 = ₹16 per kg\nRatio = (16 − 14) : (23 − 16) = 2 : 7",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 157,
    "question": "From a cask of milk containing 64 litres, 8 litres are drawn out and the cask is filled up with water. If the same process is repeated a second, then a third time, what will be the proportion of milk to water in the resulting mixture?",
    "options": [
      "343 : 179",
      "333 : 169",
      "443 : 179",
      "343 : 169"
    ],
    "correct": 3,
    "answer": "343 : 169",
    "solution": "Milk left = 64 × (1 − 8/64)³ = 64 × 343/512 = 42.875 L\nWater = 64 − 42.875 = 21.125 L\nRatio = 42.875 : 21.125 = 343 : 169",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 158,
    "question": "One litre milk costs ₹40. Water is mixed with milk and the mixture was sold at ₹30 per litre. Find the ratio of water and milk in the mixture.",
    "options": [
      "2 : 5",
      "1 : 3",
      "1 : 2",
      "2 : 3"
    ],
    "correct": 1,
    "answer": "1 : 3",
    "solution": "Water costs ₹0, milk ₹40, mixture ₹30.\nBy alligation, water : milk = (40 − 30) : (30 − 0) = 10 : 30 = 1 : 3.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 159,
    "question": "A jar contains a mixture of milk and water, having 50% water. A part of this mixture is replaced by another mixture having 29% water. The percentage of water in the jar after replacement is 36%. What fraction of the original mixture was replaced?",
    "options": [
      "3/2",
      "4/5",
      "1/3",
      "2/3"
    ],
    "correct": 3,
    "answer": "2/3",
    "solution": "Alligation on water %: original : new = (36 − 29) : (50 − 36) = 7 : 14 = 1 : 2\nSo 2 parts out of 3 are the new mixture\nFraction replaced = 2/3",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 160,
    "question": "There are three cups of mixture of milk and water in ratio 4 : 5, 5 : 6, 9 : 7. 36 liters of first and 44 liters of second cup are taken. How much quantity from third cup is to be taken so that final mixture from the three cups will have milk and water in ratio 1 : 1?",
    "options": [
      "32 litres",
      "64 litres",
      "54 litres",
      "60 litres"
    ],
    "correct": 1,
    "answer": "64 litres",
    "solution": "Cup 1 (36 L): milk 16, water 20; cup 2 (44 L): milk 20, water 24\nTake x L of cup 3: milk 9x/16, water 7x/16\n36 + 9x/16 = 44 + 7x/16, so 2x/16 = 8\nx = 64 litres",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 161,
    "question": "A mixture contains milk and water in a ratio of 9:5. When 6 litres of water is added to this mixture, the ratio of milk and water becomes 9:7. Find the quantity of milk in the mixture.",
    "options": [
      "30 litres",
      "18 litres",
      "27 litres",
      "15 litres"
    ],
    "correct": 2,
    "answer": "27 litres",
    "solution": "Milk stays 9 parts; water goes from 5 to 7 parts\n2 parts = 6 litres, 1 part = 3 litres\nMilk = 9 × 3 = 27 litres",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 162,
    "question": "In some quantity of water, four times the quantity of milk is added and the quantity of the mixture is now 7.5 litres. How much more milk is to be added to the mixture to have 90% milk in the mixture?",
    "options": [
      "9 liters",
      "9.5 liters",
      "6 liters",
      "7.5 liters"
    ],
    "correct": 3,
    "answer": "7.5 liters",
    "solution": "Water = w, milk = 4w, 5w = 7.5, so water 1.5 L, milk 6 L\nWater must be 10% of the new mixture: total = 15 L\nMilk to add = 15 − 7.5 = 7.5 litres",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "A milk vendor mixes water with milk and by selling the mixture at the cost price he gains 16 1/4 %. Find the ratio of milk to water in the mixture.",
    "options": [
      "7 : 40",
      "80 : 13",
      "13 : 80",
      "40 : 7"
    ],
    "correct": 1,
    "answer": "80 : 13",
    "solution": "Gain comes only from the water added\nGain = 16 1/4 % = 13/80 of milk\nMilk : water = 80 : 13",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "135 kg of an alloy A is mixed with 72 kg of alloy B to get a new alloy. If alloy A has zinc and copper in the ratio 4 : 5 and alloy B has zinc and copper in ratio 7 : 5, then what is the weight of zinc in the new alloy?",
    "options": [
      "102 kg",
      "115 kg",
      "85 kg",
      "92 kg"
    ],
    "correct": 0,
    "answer": "102 kg",
    "solution": "Zinc in A = 135 × 4/9 = 60 kg.\nZinc in B = 72 × 7/12 = 42 kg.\nTotal zinc = 102 kg.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "In what ratio must water be mixed with milk worth Rs. 50 per litre so as to produce a mixture worth Rs. 35 per litre? (water is available free of cost)",
    "options": [
      "3:7",
      "7:5",
      "3:5",
      "2:7"
    ],
    "correct": 0,
    "answer": "3:7",
    "solution": "By alligation, water : milk = (50 − 35) : (35 − 0).\n= 15 : 35 = 3 : 7.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "In what ratio must tea worth of Rs.10 per kg be mixed with tea worth Rs.15 per kg, so that the resultant mixture costs Rs.12 per kg?",
    "options": [
      "3 : 5",
      "2 : 3",
      "3 : 2",
      "2 : 5"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "By alligation: cheaper : dearer = (15 − 12) : (12 − 10).\n= 3 : 2.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "Cost of two types of rice is Rs. 60 per kg and Rs. 84 per kg. If both the rice is mixed together in the ratio 1:1, then what should be the price of mixed variety of rice per kg?",
    "options": [
      "Rs. 80 per kg",
      "Rs. 68 per kg",
      "Rs. 76 per kg",
      "Rs. 72 per kg"
    ],
    "correct": 3,
    "answer": "Rs. 72 per kg",
    "solution": "Equal quantities, so price = simple average.\n(60 + 84) ÷ 2 = Rs. 72 per kg.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 168,
    "question": "15 kg of ₹25 per kg wheat is mixed with 10 kg of another type of wheat to get a mixture costing ₹30 per kg. Find the price (per kg) of the costlier wheat.",
    "options": [
      "₹37.5",
      "₹32.5",
      "₹35.5",
      "₹30.5"
    ],
    "correct": 0,
    "answer": "₹37.5",
    "solution": "15 × 25 + 10x = 25 × 30.\n375 + 10x = 750, so x = ₹37.5.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 169,
    "question": "A milk vendor has 2 vessels of milk and water. The first contains 80% milk and the rest is water. The second contains 50% milk. How much mixture (in L) should he mix from each of the vessels so as to get 9 litres of mixture such that the ratio of water to milk is 1 : 2? (Write your answer in the order of vessel 1 and vessel 2)",
    "options": [
      "6, 3",
      "4, 5",
      "3, 6",
      "5, 4"
    ],
    "correct": 3,
    "answer": "5, 4",
    "solution": "Milk fractions: 4/5, 1/2; target 2/3.\nRatio = (2/3 − 1/2) : (4/5 − 2/3) = 1/6 : 2/15 = 5 : 4.\nOf 9 L: 5 L and 4 L.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 170,
    "question": "A mixture contains spirit and water in the ratio 3 : 2. If 2 litres of water is added to the mixture, the ratio becomes 5 : 4. Find the quantity of spirit in the mixture (in litres).",
    "options": [
      "15",
      "20",
      "25",
      "10"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "Spirit = 3x, water = 2x.\n3x/(2x + 2) = 5/4, so 12x = 10x + 10 and x = 5.\nSpirit = 15 litres.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 171,
    "question": "In a mixture of 55 liters, the ratio of acid to base is 7:4, how much base must be added to make the mixture ratio 4:3?",
    "options": [
      "5.50 liters",
      "5.85 liters",
      "6.25 liters",
      "4.45 liters"
    ],
    "correct": 2,
    "answer": "6.25 liters",
    "solution": "Acid = 35 L, base = 20 L\n35/(20 + x) = 4/3 → 20 + x = 26.25\nx = 6.25 liters",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 172,
    "question": "Mixture 1 with a volume of 8 litres has 80% milk and Mixture 2 with a volume of 6 litres has 60% milk. Both the mixtures are mixed. Find the percentage of milk in the final mixture.",
    "options": [
      "600/7",
      "500/9",
      "500/7",
      "800/9"
    ],
    "correct": 2,
    "answer": "500/7",
    "solution": "Milk = 0.8 × 8 + 0.6 × 6 = 6.4 + 3.6 = 10 litres\nTotal = 14 litres\nMilk% = 10/14 × 100 = 500/7",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "In what ratio should rice worth ₹140 per kg and ₹90 per kg be mixed so that a mixture of two qualities of rice may become worth ₹110 per kg?",
    "options": [
      "2 : 3",
      "1 : 3",
      "3 : 2",
      "1 : 2"
    ],
    "correct": 0,
    "answer": "2 : 3",
    "solution": "By alligation: (110 − 90) : (140 − 110)\n= 20 : 30 = 2 : 3",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 174,
    "question": "In what ratio should coffee powder costing ₹500 per kg be mixed with coffee powder costing ₹750 per kg so that the cost of the mixture is ₹600 per kg?",
    "options": [
      "5 : 2",
      "4 : 3",
      "3 : 2",
      "3 : 1"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "By alligation: (750 − 600) : (600 − 500)\n= 150 : 100 = 3 : 2",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 175,
    "question": "One liquid contains 20% of acid the other liquid contain 30% of acid. A can is filled with 7 parts of the first liquid and 3 parts of the second liquid. The percentage of the acid in the new mixture is:",
    "options": [
      "13%",
      "30%",
      "14%",
      "23%"
    ],
    "correct": 3,
    "answer": "23%",
    "solution": "Acid = 7 × 20% + 3 × 30% = 1.4 + 0.9 = 2.3 parts in 10.\nPercentage = 23%",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 176,
    "question": "Mixture of milk and water in three bottles of equal capacity is in the ratio 4 : 1, 4 : 3 and 1 : 2 respectively. These three bottles are emptied into a large bottle. What will be the ratio of milk and water respectively in the large bottle?",
    "options": [
      "179 : 136",
      "152 : 165",
      "198 : 175",
      "133 : 145"
    ],
    "correct": 0,
    "answer": "179 : 136",
    "solution": "Take each bottle as LCM(5, 7, 3) = 105 units.\nMilk = 84 + 60 + 35 = 179.\nWater = 21 + 45 + 70 = 136.\nRatio = 179 : 136",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 177,
    "question": "In what ratio sugar of Rs. 30 per kg should be mixed with sugar of Rs. 40 per kg so that the mixture is worth Rs. 37 per kg?",
    "options": [
      "8 : 9",
      "3 : 7",
      "4 : 3",
      "9 : 5"
    ],
    "correct": 1,
    "answer": "3 : 7",
    "solution": "By alligation: (40 − 37) : (37 − 30)\n= 3 : 7",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 178,
    "question": "In what ratio must a grocer mix two varieties of sweets costing Rs. 30 and Rs. 20 per kg respectively so as to get a mixture worth Rs. 25 per kg?",
    "options": [
      "2:3",
      "1:1",
      "5:4",
      "4:5"
    ],
    "correct": 1,
    "answer": "1:1",
    "solution": "By alligation: (25 − 20) : (30 − 25)\n= 5 : 5 = 1 : 1",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 179,
    "question": "The alcohol and water in a mixture are in the ratio of 4 : 5 respectively. 20 litre water is added to it. If the ratio of alcohol and water in the new mixture is 1 : 3 respectively, then what is the total quantity of the alcohol in the new mixture?",
    "options": [
      "80/7 litres",
      "15 litres",
      "60/7 litres",
      "90/11 litres"
    ],
    "correct": 0,
    "answer": "80/7 litres",
    "solution": "Let alcohol = 4k, water = 5k\n4k/(5k + 20) = 1/3 → 12k = 5k + 20 → k = 20/7\nAlcohol = 4 × 20/7 = 80/7 litres",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 180,
    "question": "A mixture of 500 litres of alcohol and water contains 20 percent water. How much more water should be added to this so that the water will become 50 percent in the new mixture?",
    "options": [
      "300 litres",
      "400 litres",
      "350 litres",
      "450 litres"
    ],
    "correct": 0,
    "answer": "300 litres",
    "solution": "Water = 100 L, alcohol = 400 L\nFor 50% water, water must equal alcohol = 400 L\nWater to add = 400 − 100 = 300 litres",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "A bottle holds 8 litres of a mixture of milk and water in a ratio of 3:1. 3 litres of water is added to the given mixture. Find the new ratio of milk and water in the mixture.",
    "options": [
      "3:2",
      "1:3",
      "2:3",
      "6:5"
    ],
    "correct": 3,
    "answer": "6:5",
    "solution": "Milk = 6 L, water = 2 L\nAfter adding 3 L water: water = 5 L\nRatio = 6 : 5",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 182,
    "question": "The ratio of spirit and water in two mixtures of 46 litres and 50 litres is 11:12 and 2:3 respectively. Both the mixtures are mixed. Find the ratio of the spirit and water in the new mixture.",
    "options": [
      "8:9",
      "7:9",
      "5:6",
      "3:7"
    ],
    "correct": 1,
    "answer": "7:9",
    "solution": "First: spirit = 46 × 11/23 = 22, water = 24\nSecond: spirit = 50 × 2/5 = 20, water = 30\nNew ratio = 42 : 54 = 7 : 9",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "In what ratio must tea at Rs. 58 per kg be mixed with tea at Rs. 64 per kg so that the mixture must be worth Rs. 60 per kg?",
    "options": [
      "2:3",
      "2:1",
      "1:2",
      "3:2"
    ],
    "correct": 1,
    "answer": "2:1",
    "solution": "By alligation: (64 − 60) : (60 − 58)\n= 4 : 2 = 2 : 1",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 184,
    "question": "Alloy X contains 70% copper and 30% zinc. Alloy Y contains 40% copper, 25% zinc and 35% aluminum. Alloy X and Y are mixed in the ratio of 1 : 3. What is the ratio of copper and zinc in the newly formed alloy?",
    "options": [
      "19 : 33",
      "11 : 32",
      "38 : 21",
      "19 : 21"
    ],
    "correct": 2,
    "answer": "38 : 21",
    "solution": "Take 1 kg of X and 3 kg of Y\nCopper = 0.7 + 1.2 = 1.9 kg; Zinc = 0.3 + 0.75 = 1.05 kg\nRatio = 190 : 105 = 38 : 21",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 185,
    "question": "In a 255 L mixture of milk & water, the ratio of milk and water is 4:1. Find the quantity of water required to make the ratio of milk & water 4:3.",
    "options": [
      "94 litres",
      "51 litres",
      "102 litres",
      "55 litres"
    ],
    "correct": 2,
    "answer": "102 litres",
    "solution": "Milk = 204 L, water = 51 L\nFor 4 : 3, water needed = 204 × 3/4 = 153 L\nWater to add = 153 − 51 = 102 L",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 186,
    "question": "A certain quantity of water is mixed with milk priced at Rs. 48 per litre. The price of mixture is Rs. 30 per litre. The ratio of water and milk in the new mixture is (water is available free of cost):",
    "options": [
      "3:2",
      "3:5",
      "2:3",
      "2:5"
    ],
    "correct": 1,
    "answer": "3:5",
    "solution": "By alligation, water : milk = (48 − 30) : (30 − 0)\n= 18 : 30 = 3 : 5",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 187,
    "question": "In a 64 litres mixture the alcohol and water are in the ratio of 1 : 3 respectively. 32 litres of mixture is taken off and replaced with 16 litres of water. What is the new ratio of alcohol and water respectively?",
    "options": [
      "1 : 5",
      "5 : 12",
      "2 : 7",
      "3 : 10"
    ],
    "correct": 0,
    "answer": "1 : 5",
    "solution": "Alcohol = 16 L, water = 48 L\nRemoving 32 L (half) leaves alcohol 8 L, water 24 L\nAdd 16 L water: water = 40 L\nRatio = 8 : 40 = 1 : 5",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "In what ratio must a grocer mix two varieties of rice costing ₹128 and ₹143 per kg, respectively, to get a mixture of rice worth ₹137.75 per kg?",
    "options": [
      "12:5",
      "7:13",
      "5:4",
      "6:7"
    ],
    "correct": 1,
    "answer": "7:13",
    "solution": "By alligation: cheaper : dearer = (143 − 137.75) : (137.75 − 128)\n= 5.25 : 9.75 = 7 : 13",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 189,
    "question": "There is a 25 litre mixture of milk and water, containing milk and water in the ratio 3 : 2. Find the number of litres of water that should be added to the mixture so that the resultant mixture has 50% water in it.",
    "options": [
      "10",
      "8",
      "5",
      "12"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Milk = 15 L, water = 10 L\nFor 50% water, water must equal milk = 15 L\nWater to add = 15 − 10 = 5 L",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "From a container having pure milk, 35% is replaced by water and the process is repeated thrice. At the end of the third operation, the purity of the milk is:",
    "options": [
      "21 23/80%",
      "37 21/80%",
      "23 37/80%",
      "27 37/80%"
    ],
    "correct": 3,
    "answer": "27 37/80%",
    "solution": "Each operation keeps 65% of the milk\nMilk left = 0.65³ = 0.274625\nPurity = 27.4625% = 27 37/80%",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "In what ratio must a grocer mix two varieties of pulses costing ₹18 per kg and ₹22 per kg, respectively, so as to get a mixture worth ₹19.50 per kg?",
    "options": [
      "5 : 3",
      "5 : 1",
      "1 : 5",
      "5 : 2"
    ],
    "correct": 0,
    "answer": "5 : 3",
    "solution": "By alligation: (22 − 19.50) : (19.50 − 18)\n= 2.5 : 1.5 = 5 : 3",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 192,
    "question": "How many kilograms of sugar at ₹3.80 per kg must be mixed with 60 kg of sugar at ₹4.60 per kg, so that by selling the mixture at ₹5.20 per kg there may be a gain of 30%?",
    "options": [
      "170 kg",
      "120 kg",
      "160 kg",
      "180 kg"
    ],
    "correct": 3,
    "answer": "180 kg",
    "solution": "Cost of mixture = 5.20 ÷ 1.3 = ₹4 per kg\nAlligation: cheap : dear = (4.60 − 4) : (4 − 3.80) = 0.6 : 0.2 = 3 : 1\nCheap sugar = 3 × 60 = 180 kg",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 193,
    "question": "Container I and Container II have milk and water in the ratio of 4 : 5 and 8 : 3 respectively. In what ratio Container I and Container II should be mixed to get a new mixture in which milk and water are in the ratio of 9 : 11?",
    "options": [
      "519 : 11",
      "49 : 121",
      "549 : 11",
      "47 : 121"
    ],
    "correct": 2,
    "answer": "549 : 11",
    "solution": "Milk fractions: I = 4/9, II = 8/11, target = 9/20\nI : II = (8/11 − 9/20) : (9/20 − 4/9)\n= 61/220 : 1/180\n= 61 × 180 : 220 = 549 : 11",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 194,
    "question": "In what ratio rice of Rs. 20 per kg be mixed with rice of Rs. 34 per kg, so that the mixture is worth Rs. 28 per kg?",
    "options": [
      "3:4",
      "4:1",
      "1:3",
      "2:3"
    ],
    "correct": 0,
    "answer": "3:4",
    "solution": "Ratio = (34 − 28) : (28 − 20)\n= 6 : 8 = 3 : 4",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 195,
    "question": "An alloy contains copper, zinc and nickel in the ratio of 3:2:5 respectively. What quantity of nickel (in kg) must be added to 100 kg of this alloy to have the new ratio of copper, zinc and nickel 3:2:6 respectively?",
    "options": [
      "20 kg",
      "10 kg",
      "8 kg",
      "15 kg"
    ],
    "correct": 1,
    "answer": "10 kg",
    "solution": "In 100 kg: copper 30, zinc 20, nickel 50.\nFor 3:2:6, nickel must be 30 × 6/3 = 60 kg.\nNickel to add = 60 − 50 = 10 kg",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "A mixture contains milk and water in the ratio 9 : 7. If it contains 4 litres more milk than water, then find the quantity of milk (in litres) in the mixture.",
    "options": [
      "18",
      "15",
      "21",
      "14"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Difference = 9 − 7 = 2 parts = 4 litres\n1 part = 2 litres\nMilk = 9 × 2 = 18 litres",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 197,
    "question": "A grocery seller mixes two varieties of tea costing ₹300 per kg and ₹160 per kg in such a ratio that by selling this mixture at the rate of ₹187 per kg the shopkeeper earns 10% profit. In what respective ratio does the grocery seller mix the two varieties of tea?",
    "options": [
      "2 : 13",
      "13 : 3",
      "13 : 2",
      "1 : 13"
    ],
    "correct": 3,
    "answer": "1 : 13",
    "solution": "Cost of mixture = 187 ÷ 1.1 = ₹170 per kg\n₹300 tea : ₹160 tea = (170 − 160) : (300 − 170)\n= 10 : 130 = 1 : 13",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 198,
    "question": "A vessel contains liquid A and liquid B in the ratio 4 : 9. If 8 litres of liquid A is added to the vessel, the new ratio becomes 8 : 9. Find the quantity of liquid A (in litres) in the original mixture.",
    "options": [
      "12",
      "9",
      "8",
      "6"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Let A = 4x, B = 9x\n(4x + 8) : 9x = 8 : 9 → 36x + 72 = 72x\nx = 2\nOriginal A = 4 × 2 = 8 litres",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 199,
    "question": "If two varieties of a grain worth ₹202 per kg and ₹250 per kg, respectively, are mixed in the ratio of 7 : 5, then what is the cost (in ₹) of the resulting mixture per kg?",
    "options": [
      "225",
      "218",
      "222",
      "220"
    ],
    "correct": 2,
    "answer": "222",
    "solution": "Cost = (7 × 202 + 5 × 250)/12\n= (1414 + 1250)/12 = 2664/12 = ₹222",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 200,
    "question": "Two containers of equal capacity are full of a mixture of milk and water. In the first container, the ratio of milk to water is 3 : 11 and in the second container the ratio is 9 : 11. If both the mixtures are mixed in a container, what is the resulting ratio of milk to water?",
    "options": [
      "87 : 197",
      "21 : 87",
      "93 : 187",
      "93 : 179"
    ],
    "correct": 2,
    "answer": "93 : 187",
    "solution": "Take capacity = 140 (LCM of 14 and 20)\nFirst: milk 30, water 110\nSecond: milk 63, water 77\nMilk : water = 93 : 187",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 201,
    "question": "In what ratio should wheat of ₹34 per kg be mixed with wheat of ₹26 per kg so that on selling the mixture at ₹36 per kg, a profit of 20% is gained?",
    "options": [
      "1 : 1",
      "2 : 3",
      "1 : 2",
      "3 : 4"
    ],
    "correct": 0,
    "answer": "1 : 1",
    "solution": "Cost price of mixture = 36 ÷ 1.2 = ₹30 per kg\nBy alligation: (30 − 26) : (34 − 30) = 4 : 4\nRatio = 1 : 1",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 202,
    "question": "A mixture contains milk and water in the ratio 5:2. If 4 liters of water is added to the mixture, the ratio becomes 5:4. What is the quantity of milk in the given mixture?",
    "options": [
      "2 litres",
      "8 litres",
      "5 litres",
      "10 litres"
    ],
    "correct": 3,
    "answer": "10 litres",
    "solution": "Milk = 5x, water = 2x\nAfter adding water: 2x + 4 = 4x, so x = 2\nMilk = 5 × 2 = 10 litres",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 203,
    "question": "There are two varieties of rice. Variety 1 costs ₹100 per kg and variety 2 costs ₹120 per kg. The vendor mixed both the varieties and sold for ₹121 per kg and gained 10%. Find the ratio of variety 1 to variety 2 rice in the mixture.",
    "options": [
      "1 : 1",
      "3 : 1",
      "2 : 1",
      "1 : 3"
    ],
    "correct": 0,
    "answer": "1 : 1",
    "solution": "CP of mixture = 121 ÷ 1.1 = ₹110 per kg\nBy alligation: (120 − 110) : (110 − 100) = 10 : 10\nRatio = 1 : 1",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 204,
    "question": "In what ratio, rice costing ₹185 per kg be mixed with rice costing ₹95 per kg such that by selling the mixture at ₹140 per kg there is a gain of 40%?",
    "options": [
      "2 : 19",
      "3 : 23",
      "2 : 13",
      "1 : 17"
    ],
    "correct": 3,
    "answer": "1 : 17",
    "solution": "CP of mixture = 140 ÷ 1.4 = ₹100 per kg\nBy alligation: (100 − 95) : (185 − 100) = 5 : 85\nRatio = 1 : 17",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 205,
    "question": "Tea leaves worth ₹108 per kg and ₹120 per kg are mixed with a third variety in the ratio 2 : 3 : 5. If the mixture is worth ₹125 per kg, the price (in ₹, rounded off to the nearest integer) of the third variety of tea leaves per kg will be:",
    "options": [
      "130",
      "128",
      "135",
      "133"
    ],
    "correct": 2,
    "answer": "135",
    "solution": "Total cost of 10 kg mixture = 10 × 125 = 1250\n2 × 108 + 3 × 120 = 216 + 360 = 576\n5x = 1250 − 576 = 674, so x = 134.8 ≈ 135",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "In a mixture, the ratio of milk to water is 5 : 3. What fraction of the mixture should be taken out and replaced with water so that the ratio of milk to water becomes 1 : 1?",
    "options": [
      "1/2",
      "1/7",
      "2/5",
      "1/5"
    ],
    "correct": 3,
    "answer": "1/5",
    "solution": "Milk is 5/8 of the mixture; it must become 1/2.\n5/8 × (1 − f) = 1/2 → 1 − f = 4/5\nf = 1/5",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 207,
    "question": "A vessel contained a certain amount of milk and water. When 20 litres of water were added to it, the new mixture was 40% milk. When 10 litres of milk were further added, the new mixture was 50% milk. The ratio of milk and water in the original mixture was:",
    "options": [
      "3 : 2",
      "2 : 1",
      "2 : 3",
      "3 : 4"
    ],
    "correct": 1,
    "answer": "2 : 1",
    "solution": "Let milk = M, water = W.\nAfter adding milk: M + 10 = W + 20 → M = W + 10\nBefore that: M = 0.4(M + W + 20) → 3M = 2W + 40\n3W + 30 = 2W + 40 → W = 10, M = 20\nRatio = 2 : 1",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 208,
    "question": "A juice manufacturer has a 60-litre tank containing apple juice and water in the ratio 3 : 1. To produce a lighter beverage, the quality control team wants to replace some of the existing mixture with pure water so that the final ratio of apple juice to water becomes 1 : 1. How many litres of the original mixture should be replaced with pure water?",
    "options": [
      "20 litres",
      "25 litres",
      "18 litres",
      "15 litres"
    ],
    "correct": 0,
    "answer": "20 litres",
    "solution": "Juice = 45 L; it must become 30 L\n45 × (1 − x/60) = 30 → x/60 = 1/3\nx = 20 litres",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 209,
    "question": "An artisan in Shantiniketan is preparing a large tank of natural indigo dye for traditional batik fabrics. The tank initially holds 80 litres of a mixture of dye and water in the ratio 3 : 13. To get a deeper, richer colour, the artisan boils the mixture to evaporate part of the water. After the process, the new ratio of dye to water in the tank becomes 1 : 3. How many litres of water evaporated during boiling?",
    "options": [
      "20 litres",
      "21 litres",
      "22 litres",
      "24 litres"
    ],
    "correct": 0,
    "answer": "20 litres",
    "solution": "Dye = 80 × 3/16 = 15 L, water = 65 L\nDye stays 15 L; new water = 3 × 15 = 45 L\nWater evaporated = 65 − 45 = 20 L",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "A tank holds 600 litres of an aqueous solution with 40% salt concentration by volume. Assume the volumes of the components are perfectly additive (no shrinkage on mixing) and the solution is stirred well after each step to keep it uniform. The following operations are done in order:\n• 120 litres of the solution are removed and replaced with the same quantity of pure water.\n• This replacement process is repeated once more.\n• After this, 60 litres of the resulting solution are removed and replaced with the same quantity of pure liquid salt solute.\nWhat will be the final percentage of salt by volume in the resulting mixture?",
    "options": [
      "23.04%",
      "25.60%",
      "33.04%",
      "35.60%"
    ],
    "correct": 2,
    "answer": "33.04%",
    "solution": "Salt = 240 L; each 120 L replacement keeps 4/5 of the salt\nAfter two steps: 240 × (4/5)² = 153.6 L\nRemoving 60 L (1/10) leaves 153.6 × 0.9 = 138.24 L; add 60 L salt → 198.24 L\nSalt % = 198.24/600 × 100 = 33.04%",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 211,
    "question": "A vessel contains a mixture of milk and water in the ratio 7 : 3. If 20 litres of the mixture is taken out and replaced with the same quantity of pure water, the ratio of milk to water becomes 7 : 5. Find the original quantity of the mixture in the vessel.",
    "options": [
      "98 litres",
      "103 litres",
      "120 litres",
      "115 litres"
    ],
    "correct": 2,
    "answer": "120 litres",
    "solution": "Let milk = 7k, water = 3k\nAfter removal and refill: milk = 7k − 14, water = 3k − 6 + 20 = 3k + 14\n(7k − 14)/(3k + 14) = 7/5 → 35k − 70 = 21k + 98 → k = 12\nTotal = 10k = 120 litres",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 212,
    "question": "A dishonest milkman sells his mixture at cost price and makes a profit of 60%. Find the percentage of water in the mixture.",
    "options": [
      "42.5%",
      "35%",
      "37.5%",
      "46%"
    ],
    "correct": 2,
    "answer": "37.5%",
    "solution": "Profit comes from water: for every 100 of milk he adds 60 of water\nMixture = 160\nWater % = 60/160 × 100 = 37.5%",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 213,
    "question": "A 40-litre mixture contains juice and water in the ratio 5 : 3. How much water (in litres) must be added to this mixture to change the ratio of juice to water to 2 : 3?",
    "options": [
      "15.5 litres",
      "22.5 litres",
      "25 litres",
      "30 litres"
    ],
    "correct": 1,
    "answer": "22.5 litres",
    "solution": "Juice = 25 L, water = 15 L\nFor 2 : 3, water = 25 × 3/2 = 37.5 L\nWater to add = 37.5 − 15 = 22.5 L",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 214,
    "question": "Two oils priced at ₹90 per kg and ₹150 per kg are blended and sold at ₹144 per kg, earning a profit of 20%. What is the ratio of the two oils in the mixture?",
    "options": [
      "1 : 1",
      "2 : 1",
      "3 : 2",
      "4 : 1"
    ],
    "correct": 0,
    "answer": "1 : 1",
    "solution": "Cost of mixture = 144 ÷ 1.2 = ₹120 per kg\nAlligation: (150 − 120) : (120 − 90) = 30 : 30\nRatio = 1 : 1",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "A 100-litre solution contains acid and water in the ratio 3 : 2. Some quantity of this solution is removed and replaced with pure acid. If the final ratio of acid to water becomes 7 : 3, how many litres of solution were replaced?",
    "options": [
      "35 litres",
      "25 litres",
      "50 litres",
      "20 litres"
    ],
    "correct": 1,
    "answer": "25 litres",
    "solution": "Water at start = 40 L; at the end = 30% of 100 = 30 L\nRemoving x litres removes 40% of x as water\n0.4x = 10 → x = 25 litres",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 216,
    "question": "Approximately how many kg of sugar costing ₹45 per kg must be mixed with 25 kg of sugar costing ₹32 per kg so that a 15% gain is obtained by selling the mixture at ₹43.70 per kg?",
    "options": [
      "15 kg",
      "25 kg",
      "21 kg",
      "18 kg"
    ],
    "correct": 2,
    "answer": "21 kg",
    "solution": "Cost of mixture = 43.70 ÷ 1.15 = ₹38 per kg\nAlligation: ₹45 sugar : ₹32 sugar = (38 − 32) : (45 − 38) = 6 : 7\nx = 25 × 6/7 ≈ 21.4 ≈ 21 kg",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 217,
    "question": "A 40 kg alloy of German Silver contains Copper and Zinc in some proportion. It has 10% Zinc. How much pure Zinc (in kg) should be added to the alloy so that the new mixture contains 20% Zinc?",
    "options": [
      "4 kg",
      "5 kg",
      "6 kg",
      "8 kg"
    ],
    "correct": 1,
    "answer": "5 kg",
    "solution": "Zinc = 4 kg, copper = 36 kg.\nCopper must become 80% of the new mass: 36 ÷ 0.8 = 45 kg.\nZinc to add = 45 − 40 = 5 kg.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 218,
    "question": "The ratio of milk and water in a vessel is 8:5. If we add 44 liters of milk and 44 liters of water, then the quantity of milk becomes 28.56% more than the quantity of water. Find the initial quantity of water.",
    "options": [
      "40 liters",
      "45 liters",
      "48 liters",
      "50 liters"
    ],
    "correct": 0,
    "answer": "40 liters",
    "solution": "28.56% ≈ 2/7, so new milk : water = 9 : 7.\n7(8x + 44) = 9(5x + 44) ⇒ 56x + 308 = 45x + 396 ⇒ x = 8\nInitial water = 5 × 8 = 40 liters",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 219,
    "question": "From a 54-litre container of pure milk, 9 litres are removed and replaced by water. This process is repeated three times in total. What is the final quantity of milk left in the container?",
    "options": [
      "30.37 litres",
      "31.25 litres",
      "34.29 litres",
      "36.10 litres"
    ],
    "correct": 1,
    "answer": "31.25 litres",
    "solution": "Milk left = 54 × (1 − 9/54)³ = 54 × (5/6)³\n= 54 × 125/216 = 31.25 litres",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 220,
    "question": "A milkman mixes water with pure milk. If he sells the mixture at the cost price of pure milk and makes a profit of 25%, what is the ratio of water to milk in the mixture?",
    "options": [
      "1:3",
      "1:4",
      "1:5",
      "2:5"
    ],
    "correct": 1,
    "answer": "1:4",
    "solution": "Profit comes from free water: water/milk = profit %.\nWater : milk = 25 : 100 = 1 : 4",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "An 84-litre mixture has milk and water in the ratio 5:2. If 21 litres of the mixture is removed and 12 litres of pure milk is added, what is the new ratio of milk to water?",
    "options": [
      "13:8",
      "27:14",
      "19:6",
      "21:11"
    ],
    "correct": 2,
    "answer": "19:6",
    "solution": "Milk = 60 L, water = 24 L.\nRemoving 21 L (a quarter) leaves milk 45 L, water 18 L.\nAdd 12 L milk: 57 : 18 = 19 : 6.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 222,
    "question": "Four varieties of wheat costing ₹30/kg, ₹45/kg, ₹60/kg and an unknown price are mixed in ratio 1:2:3:4. The mixture is sold at ₹46/kg with 15% profit. What is the cost of the fourth variety?",
    "options": [
      "₹50/kg",
      "₹25/kg",
      "₹60/kg",
      "₹65/kg"
    ],
    "correct": 1,
    "answer": "₹25/kg",
    "solution": "Cost of mixture = 46 ÷ 1.15 = ₹40/kg.\n(30 × 1 + 45 × 2 + 60 × 3 + 4x) ÷ 10 = 40.\n300 + 4x = 400, so x = ₹25/kg.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 223,
    "question": "A vendor mixes two types of tea - one costing ₹150 per kg and another costing ₹200 per kg, in the ratio 2 : 3. If he sells the mixture at ₹180 per kg, find his gain or loss percent.",
    "options": [
      "4% Gain",
      "4% Loss",
      "6% Loss",
      "no loss, no gain"
    ],
    "correct": 3,
    "answer": "no loss, no gain",
    "solution": "Cost of mixture = (2 × 150 + 3 × 200) ÷ 5 = 900 ÷ 5 = ₹180/kg.\nSelling price is also ₹180/kg, so no loss, no gain.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 224,
    "question": "Three types of grain costing ₹50/kg, ₹70/kg, and unknown price are mixed in ratio 2:3:2. If sold at ₹64/kg with 20% profit, what is the price of the third variety?",
    "options": [
      "₹31.6/kg",
      "₹32.8/kg",
      "₹24.2/kg",
      "₹36/kg"
    ],
    "correct": 0,
    "answer": "₹31.6/kg",
    "solution": "Cost of mixture = 64 ÷ 1.2 ≈ ₹53.33/kg.\n(2 × 50 + 3 × 70 + 2x) ÷ 7 = 53.33, so 310 + 2x ≈ 373.33.\nx ≈ ₹31.6/kg.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 225,
    "question": "A dairy farmer manages a massive stainless-steel cooling vat currently holding exactly 40 liters of a precisely mixed liquid solution containing raw milk and filtered water blended in a strict 7:1 volumetric ratio. A corporate buyer requests a slightly more diluted shipment, necessitating that the final ratio of milk to water strictly becomes 3:1. How many exact liters of pure filtered water must the farmer meticulously add to the cooling vat to achieve this new ratio?",
    "options": [
      "5.33 liters",
      "7.5 liters",
      "6.67 liters",
      "8 liters"
    ],
    "correct": 2,
    "answer": "6.67 liters",
    "solution": "Milk = 35 L, water = 5 L.\n35/(5 + w) = 3 ⇒ 5 + w = 35/3 ≈ 11.67\nw ≈ 6.67 liters",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "A vessel has 45 liters of a solution of alcohol and water, having 60% alcohol. How many liters of the solution must be withdrawn from the vessel and replaced by the same quantity of water so that the resulting solution would have 35% alcohol?",
    "options": [
      "15.25 liters",
      "18.75 liters",
      "20.50 liters",
      "23.85 liters"
    ],
    "correct": 1,
    "answer": "18.75 liters",
    "solution": "60% × (1 − x/45) = 35%\n1 − x/45 = 7/12 ⇒ x/45 = 5/12\nx = 18.75 liters",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 227,
    "question": "A container holds a mixture of milk and water in the ratio 7:5. A worker draws off 24 liters of this mixture and refills the container with 24 liters of a pre-mixed blend of milk and water in a 1:1 ratio. If the final ratio of milk to water in the container becomes 17:13, what was the initial volume of the mixture (in liters)?",
    "options": [
      "108",
      "120",
      "144",
      "180"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Let milk = 7k, water = 5k; 24 L removed takes 14 L milk, 10 L water\nAfter refill: milk = 7k − 2, water = 5k + 2\n(7k − 2)/(5k + 2) = 17/13 → 6k = 60 → k = 10\nInitial volume = 12k = 120 L",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 228,
    "question": "A trader mixes two grades of dry fruits costing ₹600 per kg and ₹900 per kg, respectively. The resulting mixture is sold at ₹1000 per kg, yielding a profit of 25%. If the quantity of the costlier grade exceeds the quantity of the cheaper grade by 12 kg, find the total quantity of the mixture.",
    "options": [
      "18 kg",
      "24 kg",
      "36 kg",
      "48 kg"
    ],
    "correct": 2,
    "answer": "36 kg",
    "solution": "CP of mixture = 1000/1.25 = ₹800 per kg\nCheaper : costlier = (900 − 800) : (800 − 600) = 1 : 2\nDifference of 1 part = 12 kg, so total = 3 × 12 = 36 kg",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 229,
    "question": "A milkman sells his milk at the cost price but mixes water to earn a 25% profit. What percentage of the final mixture is water?",
    "options": [
      "25%",
      "40%",
      "50%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "25% profit means water = 1/4 of milk\nMilk : water = 4 : 1\nWater = 1/5 = 20% of the mixture",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 230,
    "question": "A merchant mixes 50 kg of rice costing ₹60/kg with another variety costing ₹90/kg. He sells at ₹75/kg with 8% profit. How much of the second variety (approximate) did he mix?",
    "options": [
      "10 kg",
      "15 kg",
      "23 kg",
      "25 kg"
    ],
    "correct": 2,
    "answer": "23 kg",
    "solution": "CP of mixture = 75 ÷ 1.08 ≈ ₹69.44/kg\nRatio first : second = (90 − 69.44) : (69.44 − 60) = 20.56 : 9.44\nSecond variety = 50 × 9.44/20.56 ≈ 23 kg",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 231,
    "question": "A 50-litre mixture of oil and water has 16% water. How many litres of oil must be added to make water content 10%?",
    "options": [
      "10 litres",
      "15 litres",
      "20 litres",
      "30 litres"
    ],
    "correct": 3,
    "answer": "30 litres",
    "solution": "Water = 16% of 50 = 8 litres (stays the same)\n8 litres must be 10% → total = 80 litres\nOil to add = 80 − 50 = 30 litres",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "A container has liquids X, Y, Z in ratio 4 : 6 : 5. 20 liters removed, then 10L of X and 15L of Y added. New Y is 25L more than new X. What was initial total quantity?",
    "options": [
      "100L",
      "120L",
      "170L",
      "150L"
    ],
    "correct": 2,
    "answer": "170L",
    "solution": "Let total = 15k; 20 L removed takes 16/3 L of X and 8 L of Y\nNew X = 4k − 16/3 + 10, New Y = 6k − 8 + 15 = 6k + 7\nY − X = 2k + 7/3 = 25 → k = 34/3\nTotal = 15k = 170 L",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 233,
    "question": "Two containers of same volume are 35% and 60% full of water respectively. Then completely filled with milk. After mixing in larger vessel, what % is milk?",
    "options": [
      "47.5%",
      "50%",
      "52.5%",
      "55%"
    ],
    "correct": 2,
    "answer": "52.5%",
    "solution": "Milk in each = 65% and 40% of V\nTotal milk = 1.05V out of 2V\nMilk % = 1.05/2 × 100 = 52.5%",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 234,
    "question": "Solution has acid:water = 6:4. If 5L water added, new ratio is 6:5. Original acid quantity?",
    "options": [
      "15L",
      "18L",
      "24L",
      "30L"
    ],
    "correct": 3,
    "answer": "30L",
    "solution": "Acid = 6k, water = 4k\n6k/(4k + 5) = 6/5 → 30k = 24k + 30 → k = 5\nAcid = 30 L",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "A tank contains liquids A, B, and C in the ratio 8:6:4. 30 liters of the mixture are drained out, after which 12 liters of A and 8 liters of C are added. In the final mixture, the quantity of A is 20 liters more than the quantity of B. Find the initial total volume of the mixture in the tank.",
    "options": [
      "106L",
      "172L",
      "102L",
      "190L"
    ],
    "correct": 2,
    "answer": "102L",
    "solution": "Let total = 18k; draining 30 L removes 40/3 L of A and 10 L of B\nA = 8k − 40/3 + 12, B = 6k − 10\nA − B = 2k + 26/3 = 20 → k = 17/3\nTotal = 18k = 102 L",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 236,
    "question": "A salt and water mixture, of which 7.5% is salt, costs ₹22.50 per litre. Another salt and water mixture, of which 17.5% is salt, costs ₹z per litre. If the cost of twelve litres of a salt and water mixture, of which 22.5% is salt, is ₹450, find the value of z.",
    "options": [
      "32.50",
      "31.50",
      "30.60",
      "34.50"
    ],
    "correct": 0,
    "answer": "32.50",
    "solution": "22.5% mixture costs 450/12 = ₹37.50 per litre\nCost rises by 37.50 − 22.50 = ₹15 for 15% more salt, i.e. ₹1 per 1% salt\nz = 22.50 + 10 = ₹32.50",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 237,
    "question": "A glass contains 500 cc of milk and a cup contains 500 cc of water. From the glass, 150 cc of milk is transferred to the cup and mixed thoroughly. Next, 150 cc of mixture is transferred from the cup to the glass. The amount of water in glass and the amount of milk in the cup are in the ratio",
    "options": [
      "1 : 1",
      "10 : 13",
      "3 : 10",
      "10 : 3"
    ],
    "correct": 0,
    "answer": "1 : 1",
    "solution": "Both vessels end with 500 cc each\nWhatever water left the cup must be replaced by the same volume of milk\nSo water in glass = milk in cup → 1 : 1",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 238,
    "question": "A tank initially contains 200 litres of a mixture of alcohol and water in the ratio 9:11. A certain volume of the mixture is removed and replaced with an equal volume of pure alcohol, making the new ratio of alcohol to water 3:2. Approximately how many litres of the mixture were replaced (rounded to two decimal places)?",
    "options": [
      "54.55 litres",
      "51.25 litres",
      "67.05 litres",
      "35.55 litres"
    ],
    "correct": 0,
    "answer": "54.55 litres",
    "solution": "Water initially = 110 L; finally water = 2/5 × 200 = 80 L\nWater left = 110 × (1 − x/200) = 80\nx/200 = 30/110 → x = 6000/110 ≈ 54.55 L",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 239,
    "question": "Pratiksha is preparing the soil for a new batch of strawberry planters and uses two different types of organic potting mix: Mix A contains coco peat and vermicompost in the ratio 3:4, while mix B contains coco peat and vermicompost in the ratio 5:9. If Pratiksha takes equal weights of Mixes A and B to blend them together, what will be the new ratio of coco peat to vermicompost in the final blend?",
    "options": [
      "2:3",
      "4:11",
      "11:17",
      "13:19"
    ],
    "correct": 2,
    "answer": "11:17",
    "solution": "Take 14 kg of each mix\nA: coco 6, vermi 8; B: coco 5, vermi 9\nCoco : vermi = 11 : 17",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 240,
    "question": "A mango juice is made by mixing water and mango concentrate in the ratio 9:7. If x liters of water and 3x liters of mango concentrate is mixed in 160 liters of mango juice, then the new ratio becomes 13:14. What is the quantity of the new mango juice (in liters)?",
    "options": [
      "197 liters",
      "201 liters",
      "208 liters",
      "216 liters"
    ],
    "correct": 3,
    "answer": "216 liters",
    "solution": "Water = 90 L, concentrate = 70 L\n(90 + x)/(70 + 3x) = 13/14 → 1260 + 14x = 910 + 39x → x = 14\nNew quantity = 160 + 4 × 14 = 216 L",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 241,
    "question": "A tank contains 120 liters of pure juice. 15 liters are drawn and replaced by water twice. What is the ratio of juice to water in the final mixture?",
    "options": [
      "49 : 15",
      "81 : 39",
      "73 : 47",
      "65 : 55"
    ],
    "correct": 0,
    "answer": "49 : 15",
    "solution": "Juice left = 120 × (105/120)² = 120 × 49/64 = 91.875 L\nWater = 120 − 91.875 = 28.125 L\nRatio = 49/64 : 15/64 = 49 : 15",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 242,
    "question": "A merchant has two types of tea: one costing ₹70/kg and the other costing ₹100/kg. He mixes them and sells the mixture at ₹91/kg, earning a 25% profit. In what ratio did he mix the two types of tea?",
    "options": [
      "1 : 2",
      "68 : 7",
      "23 : 21",
      "1 : 3"
    ],
    "correct": 1,
    "answer": "68 : 7",
    "solution": "Cost of mixture = 91 ÷ 1.25 = ₹72.80/kg\nAlligation: (100 − 72.8) : (72.8 − 70) = 27.2 : 2.8\n= 68 : 7",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 243,
    "question": "A trader mixes two qualities of coffee. The first quality costs ₹240 per kg and is mixed with the second quality in the ratio 5:7. If the mixture is sold at ₹200 per kg (at no profit, no loss), what is the cost per kg of the second quality of coffee (to the nearest integer)?",
    "options": [
      "₹168",
      "₹171",
      "₹175",
      "₹180"
    ],
    "correct": 1,
    "answer": "₹171",
    "solution": "5 × 240 + 7x = 12 × 200\n1200 + 7x = 2400, so 7x = 1200\nx = 171.43 ≈ ₹171",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "A tank holds a mixture of Strawberry, Blueberry, and Raspberry juices in the ratio of 6:9:5 respectively. 40 litres of this mixture is taken out, and then 15 litres of strawberry juice and 10 litres of raspberry juice are added to the tank. If the resultant quantity of blueberry juice is 22 litres more than the resultant quantity of strawberry juice, what was the initial quantity of mixture (approximate) in the tank (in litres)?",
    "options": [
      "287",
      "300",
      "320",
      "340"
    ],
    "correct": 0,
    "answer": "287",
    "solution": "Let the mixture be 6k, 9k, 5k (total 20k)\nRemoving 40 L takes 12 S, 18 B, 10 R\nStrawberry = 6k − 12 + 15 = 6k + 3; Blueberry = 9k − 18\n(9k − 18) − (6k + 3) = 22, so 3k = 43, k = 43/3\nInitial = 20k ≈ 286.7 ≈ 287 litres",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 245,
    "question": "A perfumer blends two perfumes costing ₹900/L and ₹600/L to make 240 L of blend at ₹750/L. Due to poor packaging, 15 L leaks out. How much of the ₹900/L perfume was used?",
    "options": [
      "100",
      "110",
      "120",
      "130"
    ],
    "correct": 2,
    "answer": "120",
    "solution": "By alligation: (750 − 600) : (900 − 750) = 150 : 150 = 1 : 1\nSo ₹900/L perfume used = 240 ÷ 2 = 120 L\nThe leak happens after blending, so it does not change this",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 246,
    "question": "In a 70 liter mixture of milk and water, the ratio of milk to water is 4:3. How much water must be added to make the ratio of milk to water 2:3?",
    "options": [
      "25 liters",
      "20 liters",
      "15 liters",
      "30 liters"
    ],
    "correct": 3,
    "answer": "30 liters",
    "solution": "Milk = 40 L, water = 30 L\nFor 2 : 3, water must be 40 × 3/2 = 60 L\nWater to add = 60 − 30 = 30 L",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "A gold biscuit weighing 11 kg contained only 82% gold and the rest copper. If it was alloyed with another gold biscuit and the resulting alloy had a mass of 28 kg and contained 90% gold, then find the approximate percentage of gold in the second biscuit.",
    "options": [
      "90.5%",
      "92.7%",
      "94.8%",
      "95.2%"
    ],
    "correct": 3,
    "answer": "95.2%",
    "solution": "Gold in alloy = 0.9 × 28 = 25.2 kg\nGold in first = 0.82 × 11 = 9.02 kg\nSecond biscuit = 17 kg with 16.18 kg gold\n16.18 ÷ 17 ≈ 95.2%",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 248,
    "question": "A shopkeeper mixes 20 kg of sugar at Rs. 30/kg with 40 kg at Rs. 50/kg. Find the price per kg of the mixture.",
    "options": [
      "43.33",
      "40",
      "42",
      "44"
    ],
    "correct": 0,
    "answer": "43.33",
    "solution": "Total cost = 20 × 30 + 40 × 50 = 600 + 2000 = 2600\nTotal weight = 60 kg\nPrice = 2600 ÷ 60 ≈ Rs. 43.33/kg",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 249,
    "question": "Two tanks, X and Y, contain mixtures of milk and water. Tank X has them in the ratio 3:1, while Tank Y has them in the ratio 7:3. If 12 litres are taken from X and 18 litres from Y and mixed in a third tank, what is the ratio of milk to water in the new mixture?",
    "options": [
      "18:7",
      "4:1",
      "5:2",
      "11:4"
    ],
    "correct": 0,
    "answer": "18:7",
    "solution": "From X: milk 9 L, water 3 L\nFrom Y: milk 12.6 L, water 5.4 L\nTotal milk 21.6 L, water 8.4 L\nRatio = 216 : 84 = 18 : 7",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 250,
    "question": "Two distinct qualities of wheat, one priced at ₹90 per kilogram and the other at ₹135 per kilogram, are mixed in an undisclosed proportion. The resultant blend is sold at ₹150 per kilogram, securing a profit margin of 25% on the overall cost price. Determine the ratio in which the two wheat varieties were mixed.",
    "options": [
      "1:2",
      "2:3",
      "3:4",
      "1:5"
    ],
    "correct": 0,
    "answer": "1:2",
    "solution": "Cost of mixture = 150 ÷ 1.25 = ₹120 per kg\nAlligation: (135 − 120) : (120 − 90) = 15 : 30\nRatio = 1 : 2",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 251,
    "question": "Alloy X contains copper and zinc in ratio 3:2, and Alloy Y in ratio 4:5. If 15 kg of X and 18 kg of Y are melted together, find the ratio of copper to zinc in the new alloy.",
    "options": [
      "17:16",
      "15:14",
      "19:17",
      "11:9"
    ],
    "correct": 0,
    "answer": "17:16",
    "solution": "X (15 kg): copper 9 kg, zinc 6 kg\nY (18 kg): copper 8 kg, zinc 10 kg\nCopper = 17 kg, zinc = 16 kg\nRatio = 17:16",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "A container has milk and water in the ratio 5:3. If 10 litres of water are added, the ratio becomes 5:4. Find the initial total volume of the mixture.",
    "options": [
      "70 litres",
      "80 litres",
      "90 litres",
      "100 litres"
    ],
    "correct": 1,
    "answer": "80 litres",
    "solution": "Milk = 5x, water = 3x\n5x : (3x + 10) = 5 : 4\n20x = 15x + 50, so x = 10\nInitial volume = 8x = 80 litres",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "Two containers of equal capacity are filled with a mixture of juice and water. The first contains them in the ratio 4 : 1, and the second in the ratio 1 : 4. The mixtures are then combined. What is the ratio of juice to water in the resulting mixture?",
    "options": [
      "1:1",
      "2:3",
      "5:2",
      "4:1"
    ],
    "correct": 0,
    "answer": "1:1",
    "solution": "Take 5 litres in each\nJuice = 4 + 1 = 5, water = 1 + 4 = 5\nRatio = 1 : 1",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "Two containers of equal capacity are each filled with a milk-water mixture. In the first container, the ratio of milk to water is 3:2, while in the second container the ratio is 4:1. If the contents of both containers are combined thoroughly in a larger vessel, what will be the resulting ratio of milk to water in the final mixture?",
    "options": [
      "7:3",
      "31:19",
      "19:31",
      "7:1"
    ],
    "correct": 0,
    "answer": "7:3",
    "solution": "Take 5 litres in each container\nMilk = 3 + 4 = 7, water = 2 + 1 = 3\nRatio = 7:3",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "A merchant has a total of 1000 kg of sugar. He sells part of it at a profit of 8% and the remaining at a profit of 18%. If his overall profit is 14%, how much of the sugar was sold at 18% profit?",
    "options": [
      "400 kg",
      "560 kg",
      "600 kg",
      "640 kg"
    ],
    "correct": 2,
    "answer": "600 kg",
    "solution": "By alligation, 8% part : 18% part = (18 − 14) : (14 − 8) = 4 : 6\nSugar at 18% = 6/10 × 1000 = 600 kg",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "A can contains 30 litres of oil at Rs. 60/litre. Another can contains 20 litres of oil at Rs. 80/litre. They are mixed, and 10 litres are sold at Rs. 90/litre. How much profit or loss does the seller make on this sale?",
    "options": [
      "Rs. 180 profit",
      "Rs. 220 profit",
      "Rs. 220 loss",
      "Rs. 240 profit"
    ],
    "correct": 1,
    "answer": "Rs. 220 profit",
    "solution": "Cost of mixture = (30 × 60 + 20 × 80)/50 = 3400/50 = Rs. 68 per litre.\nProfit on 10 litres = (90 − 68) × 10 = Rs. 220 profit.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 257,
    "question": "In a mixture of 100 litres of mango juice and water, the amount of water is 40 litres. How many litres of water should be added to make the ratio of juice to water 1:2?",
    "options": [
      "60 L",
      "70 L",
      "80 L",
      "90 L"
    ],
    "correct": 2,
    "answer": "80 L",
    "solution": "Juice = 60 L, which stays the same.\nFor 1 : 2, water must be 120 L.\nWater to add = 120 − 40 = 80 L.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "A vendor prepares 50 liters of a mixture by combining two liquids 'X' and 'Y' in the ratio 3:2. If the cost of 'X' is Rs. 60/liter and 'Y' is Rs. 40/liter, what is the average cost per liter of the final solution?",
    "options": [
      "Rs. 48",
      "Rs. 50",
      "Rs. 52",
      "Rs. 54"
    ],
    "correct": 2,
    "answer": "Rs. 52",
    "solution": "Average cost = (3 × 60 + 2 × 40) ÷ (3 + 2)\n= (180 + 80) ÷ 5 = Rs. 52 per liter",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 259,
    "question": "A mixture of 200 litres contains acid and water in the ratio 3:2. If 40 litres of the mixture is replaced with water, what will be the percentage of acid in the final mixture?",
    "options": [
      "42%",
      "45%",
      "48%",
      "50%"
    ],
    "correct": 2,
    "answer": "48%",
    "solution": "Acid = 3/5 × 200 = 120 L\nRemoving 40 L of mixture removes 3/5 × 40 = 24 L acid, leaving 96 L\nVolume is back to 200 L, so acid = 96/200 = 48%",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 260,
    "question": "A grocer mixes two varieties of pulses costing Rs. 80/kg and Rs. 120/kg. He sells the mixture at Rs. 110/kg, making a 10% profit. In what ratio were the varieties mixed?",
    "options": [
      "1:1",
      "2:1",
      "1:2",
      "3:2"
    ],
    "correct": 0,
    "answer": "1:1",
    "solution": "Cost price of mixture = 110 ÷ 1.1 = Rs. 100/kg\nBy alligation: (120 − 100) : (100 − 80) = 20 : 20 = 1 : 1",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 261,
    "question": "Three solutions contain acid and water in the ratios 1:2, 2:3, and 3:2 respectively. Equal quantities of the first two solutions and twice the quantity of the third solution are mixed together. What is the ratio of acid to water in the final mixture?",
    "options": [
      "29:31",
      "11:14",
      "17:23",
      "15:19"
    ],
    "correct": 0,
    "answer": "29:31",
    "solution": "Take 15 L, 15 L and 30 L.\nAcid: 5 + 6 + 18 = 29 L; water: 10 + 9 + 12 = 31 L.\nRatio = 29 : 31.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 262,
    "question": "In a chemistry lab, there are two glass beakers labeled as X and Y. X is filled with a certain volume of chemical 'M' while Y is filled with an equal volume of chemical 'N'. It is known that 'M' and 'N' do not react with one another instantly to form any other compounds. Netra transfers 1/2 of the content of X to Y, at first. She then transfers 7/10 of the content of Y to X. Finally, she transfers 4/5 of the content of X to Y. All these transfers are consecutive. Find the ratio of M to N (by volume) in Y, after the final transfer.",
    "options": [
      "17:14",
      "23:27",
      "41:49",
      "83:86"
    ],
    "correct": 3,
    "answer": "83:86",
    "solution": "Take 100 units each. After step 1: X = 50M; Y = 50M + 100N.\nStep 2 moves 7/10 of Y (35M, 70N): X = 85M + 70N; Y = 15M + 30N.\nStep 3 moves 4/5 of X (68M, 56N) to Y: Y = 83M + 86N.\nRatio = 83 : 86.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 263,
    "question": "Tea costing ₹126 per kg and ₹135 per kg are mixed with a third variety in the ratio 1 : 1 : 2. If the resulting mixture is valued at ₹153 per kg, find the price per kg of the third variety.",
    "options": [
      "₹167.50 per kg",
      "₹170 per kg",
      "₹175.50 per kg",
      "₹180 per kg"
    ],
    "correct": 2,
    "answer": "₹175.50 per kg",
    "solution": "Total value of 4 kg = 153 × 4 = 612\n126 + 135 + 2x = 612\n2x = 351, so x = ₹175.50 per kg",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "A 60-litre mixture of milk and water contains milk and water in the ratio 7:5. How much water must be added to make the ratio 7:8?",
    "options": [
      "10 L",
      "12 L",
      "15 L",
      "18 L"
    ],
    "correct": 2,
    "answer": "15 L",
    "solution": "Milk = 60 × 7/12 = 35 L, water = 25 L.\nFor 7:8, water must be 35 × 8/7 = 40 L.\nWater to add = 40 − 25 = 15 L.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "An alloy contains zinc and copper in the ratio 3:2. A second alloy contains zinc and copper in the ratio 4:1. What quantity of the first alloy must be mixed with 15 kg of the second alloy to produce a new alloy with zinc and copper in the ratio 13:7?",
    "options": [
      "25 kg",
      "35 kg",
      "45 kg",
      "50 kg"
    ],
    "correct": 2,
    "answer": "45 kg",
    "solution": "Take x kg of the first alloy: zinc = 0.6x + 12, copper = 0.4x + 3.\n7(0.6x + 12) = 13(0.4x + 3).\n4.2x + 84 = 5.2x + 39 → x = 45 kg.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 266,
    "question": "A trader bought 4 varieties of coffee whose weights are in the ratio 1:2:3:4. Their respective prices per kg are Rs. 100, Rs. 120, Rs. 150, and Rs. 180. What is the average cost per kg of the mixture?",
    "options": [
      "Rs. 145",
      "Rs. 158",
      "Rs. 155",
      "Rs. 151"
    ],
    "correct": 3,
    "answer": "Rs. 151",
    "solution": "Weighted cost = 1×100 + 2×120 + 3×150 + 4×180 = 100 + 240 + 450 + 720 = 1510.\nTotal weight = 10 parts.\nAverage = 1510 ÷ 10 = Rs. 151 per kg.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 267,
    "question": "A grocer wants to mix two types of wheat priced at Rs. 320/kg and Rs. 250/kg. In what ratio should they be mixed to sell the mixture at Rs. 280/kg without profit or loss?",
    "options": [
      "4:3",
      "3:4",
      "2:3",
      "3:2"
    ],
    "correct": 1,
    "answer": "3:4",
    "solution": "By alligation: (280 − 250) : (320 − 280).\n= 30 : 40 = 3 : 4 (costlier : cheaper).",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "A mixture contains 70% milk. If 40 liters of water is added to the 100-liter mixture, what is the new percentage of milk?",
    "options": [
      "50%",
      "45%",
      "55%",
      "60%"
    ],
    "correct": 0,
    "answer": "50%",
    "solution": "Milk = 70 L.\nNew volume = 100 + 40 = 140 L.\nMilk % = 70/140 × 100 = 50%.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "Three vessels X, Y and Z contain distinct mixtures of absolute alcohol and pure water in the ratios 3:2, 4:1 and 7:3, respectively. Pranita extracts liquid from vessels X, Y and Z in the volume ratio a:b:c and mixes them together in another vessel P. The resulting mixture in P contains alcohol and water in a 3:1 ratio. If the volume of the liquid taken out from Z is exactly 2.5 times that taken from X, determine a:b:c.",
    "options": [
      "2:9:11",
      "2:11:5",
      "3:9:4",
      "3:4:7"
    ],
    "correct": 1,
    "answer": "2:11:5",
    "solution": "Alcohol fractions: X = 3/5, Y = 4/5, Z = 7/10; target 3/4.\nTake a = 2, c = 5: 0.6×2 + 0.8b + 0.7×5 = 0.75(7 + b).\n4.7 + 0.8b = 5.25 + 0.75b → b = 11.\na:b:c = 2:11:5.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 270,
    "question": "Three liquids A, B and C are mixed in a vessel in the ratio 7 : 8 : 11, respectively. 1/3rd of the mixture is then taken out of the vessel and kept aside for an experiment. 1/2 of the remaining quantity in the vessel gets accidentally spilled. Then, some quantity of liquid B is again added to the vessel so that the ratio of the three liquids in this new mixture becomes 7 : 12 : 11, respectively. If the quantity of the new mixture in the vessel is 60 ml, what was the quantity of the original mixture in the vessel at the beginning?",
    "options": [
      "156 ml",
      "160 ml",
      "164 ml",
      "180 ml"
    ],
    "correct": 0,
    "answer": "156 ml",
    "solution": "Let the original be 7k, 8k, 11k (total 26k).\nAfter removing 1/3 and spilling half the rest, 1/3 remains: 7k/3, 8k/3, 11k/3.\nAdding B to make 7 : 12 : 11 gives total 30k/3 = 10k = 60 → k = 6.\nOriginal = 26 × 6 = 156 ml.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 271,
    "question": "A 25-litre solution contains acid and water in the ratio 3:2. How much acid must be added to make the ratio 4:1?",
    "options": [
      "10 litres",
      "15 litres",
      "18 litres",
      "25 litres"
    ],
    "correct": 3,
    "answer": "25 litres",
    "solution": "Acid = 15 L, water = 10 L\nFor 4:1 with 10 L water, acid must be 40 L\nAcid to add = 40 − 15 = 25 L",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 272,
    "question": "A 50-liter solution contains acid and water in the ratio 3:2. How much water must be added to make the ratio 1:1?",
    "options": [
      "5 L",
      "10 L",
      "15 L",
      "20 L"
    ],
    "correct": 1,
    "answer": "10 L",
    "solution": "Acid = 30 L, water = 20 L.\nFor a 1:1 ratio, water must be 30 L.\nWater to add = 10 L.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "A solution of 100 litres has a 60% salt concentration. How many litres of water must be added to reduce the concentration to 40%, and then how much pure salt must be added to bring the concentration back to 50%?",
    "options": [
      "Add 50 L of water, then 30 L of salt",
      "Add 90 L of water, then 70 L of salt",
      "Add 70 L of water, then 30 L of salt",
      "Add 50 L of water, then 10 L of salt"
    ],
    "correct": 0,
    "answer": "Add 50 L of water, then 30 L of salt",
    "solution": "Salt = 60 L. For 40%: 60 ÷ 0.4 = 150 L total, so add 50 L water.\nAdd s L salt: (60 + s)/(150 + s) = 1/2.\n120 + 2s = 150 + s, so s = 30 L.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 274,
    "question": "A vessel contains 60 litres of a milk-water mixture in the ratio 2 : 1. From this mixture, 10 litres are taken out and then replaced with 10 litres of pure water. After this operation, what will be the new ratio of milk to water in the vessel?",
    "options": [
      "1:1",
      "5:4",
      "4:5",
      "2:3"
    ],
    "correct": 1,
    "answer": "5:4",
    "solution": "Milk = 40 L, water = 20 L\n10 L removed takes out 20/3 L milk and 10/3 L water\nMilk = 100/3 L, water = 50/3 + 10 = 80/3 L\nRatio = 100:80 = 5:4",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 275,
    "question": "A mixture of acid and water contains 20 percent acid. When 10 liters of water is added to the mixture, then the percentage of acid becomes 15 percent. What is the original quantity of mixture?",
    "options": [
      "25 liters",
      "30 liters",
      "35 liters",
      "40 liters"
    ],
    "correct": 1,
    "answer": "30 liters",
    "solution": "Let the mixture be x litres; acid = 0.2x stays the same.\n0.2x = 0.15(x + 10)\n0.05x = 1.5, x = 30 litres",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "A container has a 100-litre mixture of acid and water in the ratio 4:1. 20 litres is removed and replaced with water. Then 20 litres is removed again and replaced with pure acid. What is the final percentage of acid?",
    "options": [
      "76.8%",
      "78.4%",
      "81.6%",
      "71.2%"
    ],
    "correct": 3,
    "answer": "71.2%",
    "solution": "Start: acid 80 L, water 20 L\nRemove 20 L (20%): acid 64 L; add water ⇒ acid 64 L, water 36 L\nRemove 20 L (20%): acid 51.2 L; add 20 L acid ⇒ acid 71.2 L\nAcid = 71.2 out of 100 = 71.2%",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 277,
    "question": "A 30-litre mixture of oil and kerosene contains oil and kerosene in the ratio 2:1. Some quantity of kerosene is added, changing the ratio to 1:2. What is the quantity of kerosene added?",
    "options": [
      "30 L",
      "40 L",
      "35 L",
      "45 L"
    ],
    "correct": 0,
    "answer": "30 L",
    "solution": "Oil = 20 L, kerosene = 10 L\nOil stays 20 L, so kerosene must become 40 L for 1:2\nKerosene added = 40 − 10 = 30 L",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "A 30-litre container of pure milk undergoes a 6-litre removal and 6-litre water replacement process, repeated 4 times. Approximately how much original milk remains?",
    "options": [
      "15 78/125 litres",
      "17 28/255 litres",
      "12 36/125 litres",
      "15 68/255 litres"
    ],
    "correct": 2,
    "answer": "12 36/125 litres",
    "solution": "Each step keeps (30 − 6)/30 = 4/5 of the milk.\nMilk left = 30 × (4/5)⁴ = 30 × 256/625\n= 7680/625 = 12.288 = 12 36/125 litres",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "A container has 60 litres of a mixture of acid and water in the ratio 7:3. 20% of the mixture is taken out and replaced with water. This operation is repeated once more. What is the final percentage of acid in the mixture?",
    "options": [
      "44.8%",
      "51.2%",
      "53.7%",
      "56.8%"
    ],
    "correct": 0,
    "answer": "44.8%",
    "solution": "Acid starts at 7/10 = 70%\nEach operation keeps 80% of the acid.\nFinal acid = 70% × 0.8 × 0.8 = 44.8%",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 280,
    "question": "A 40-litre mixture of acid and water contains acid and water in the ratio 3:1. 8 litres of this mixture is removed and replaced with another solution of acid and water in the ratio 1:3. What is the final ratio of acid to water in the resulting mixture?",
    "options": [
      "1:1",
      "13:7",
      "13:5",
      "5:3"
    ],
    "correct": 1,
    "answer": "13:7",
    "solution": "Start: acid 30, water 10\nRemove 8 L (acid 6, water 2): acid 24, water 8\nAdd 8 L at 1:3 (acid 2, water 6): acid 26, water 14\nRatio = 13:7",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 281,
    "question": "Tea worth ₹120 per kg and ₹140 per kg are mixed with a third variety in the ratio 1 : 1 : 2. If the mixture costs ₹150 per kg, find the price per kg of the third variety.",
    "options": [
      "₹135 per kg",
      "₹150 per kg",
      "₹185 per kg",
      "₹170 per kg"
    ],
    "correct": 3,
    "answer": "₹170 per kg",
    "solution": "(120 + 140 + 2x)/4 = 150\n260 + 2x = 600 → x = 170\nThird variety = ₹170 per kg",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "A container holds 12 litres of pure honey. First, 3 litres are removed and replaced with water. Then, again 3 litres of the new mixture are removed and replaced with water. What is the ratio of honey left in the container to the original quantity?",
    "options": [
      "9 : 16",
      "4 : 9",
      "16 : 25",
      "25 : 36"
    ],
    "correct": 0,
    "answer": "9 : 16",
    "solution": "Each step keeps 9/12 = 3/4 of the honey.\nAfter two steps: (3/4)² = 9/16\nRatio = 9 : 16",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 283,
    "question": "An alloy of zinc, copper, and tin contains 70% zinc and 20% copper by weight. A second alloy containing only zinc and tin is melted and mixed with the first alloy. The resulting mixture contains 56% zinc and 14% copper by weight. Find the percentage of zinc in the second alloy.",
    "options": [
      "21.33%",
      "22.33%",
      "23.33%",
      "24.33%"
    ],
    "correct": 2,
    "answer": "23.33%",
    "solution": "Take 1 kg of the first alloy and x kg of the second\nCopper: 0.2 = 0.14(1 + x) → x = 3/7\nZinc: 0.7 + z(3/7) = 0.56 × 10/7 = 0.8 → z(3/7) = 0.1\nz = 0.7/3 = 23.33%",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 284,
    "question": "Liquid A is available in 750 ml containers and contains 9% of a chemical substance. Liquid B is available in 500 ml containers and contains 14% of the same chemical substance. If 2 containers of Liquid A and 3 containers of Liquid B are mixed, what is the percentage of the chemical substance in the resulting mixture?",
    "options": [
      "12.5%",
      "10.5%",
      "13.5%",
      "11.5%"
    ],
    "correct": 3,
    "answer": "11.5%",
    "solution": "A: 1500 ml × 9% = 135 ml\nB: 1500 ml × 14% = 210 ml\nTotal chemical = 345 ml in 3000 ml\n345/3000 = 11.5%",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 285,
    "question": "A vessel contains 90 litres of a mixture of milk and water in the ratio 8:7. How many litres of the mixture should be removed and replaced with pure water so that the ratio of milk to water in the resulting mixture becomes 4:5?",
    "options": [
      "15 litres",
      "12 litres",
      "6 litres",
      "9 litres"
    ],
    "correct": 0,
    "answer": "15 litres",
    "solution": "Milk now = 90 × 8/15 = 48 L; required milk = 90 × 4/9 = 40 L\nRemoving x litres leaves milk = 48(1 − x/90)\n48(1 − x/90) = 40 → x/90 = 1/6\nx = 15 litres",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 286,
    "question": "A can contains a mixture of two liquids P and Q in the ratio 8:7. If 5 liters of the mixture is taken out and the remaining part of the can is filled with Q, then the ratio of P and Q becomes 2:3. Find how many liters of liquid P was there in the can initially?",
    "options": [
      "17/3 liters",
      "22/3 liters",
      "28/3 liters",
      "32/3 liters"
    ],
    "correct": 3,
    "answer": "32/3 liters",
    "solution": "Let the can hold 15k litres (P = 8k)\nP removed with 5 litres = 5 × 8/15 = 8/3\nAfter refilling, P is 2/5 of 15k = 6k\n8k − 8/3 = 6k → k = 4/3\nInitial P = 8k = 32/3 litres",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 287,
    "question": "A container has 160 litres of a mixture of milk and water in the ratio 5:3. First, 32 litres of the mixture are removed and replaced with an equal volume of pure water. Then, 24 litres of the resulting mixture are removed and replaced with an equal volume of pure milk. Find the final ratio of milk to water in the container.",
    "options": [
      "63 : 17",
      "24 : 13",
      "15 : 11",
      "23 : 17"
    ],
    "correct": 3,
    "answer": "23 : 17",
    "solution": "Start: milk 100, water 60\nRemove 32 (1/5): milk 80, water 48; add 32 water → 80 : 80\nRemove 24 (3/20): milk 68, water 68; add 24 milk → 92 : 68\n= 23 : 17",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 288,
    "question": "Two varieties of wheat costing ₹36/kg and ₹54/kg are mixed to obtain a mixture worth ₹45/kg. If 6 kg of the cheaper wheat are added to the mixture, the ratio of cheaper wheat to costlier wheat becomes 3:2. Find the original quantity of costlier wheat.",
    "options": [
      "8 kg",
      "12 kg",
      "14 kg",
      "6 kg"
    ],
    "correct": 1,
    "answer": "12 kg",
    "solution": "₹45 is midway between 36 and 54, so the mix is 1 : 1; let each be x kg\n(x + 6)/x = 3/2 → 2x + 12 = 3x\nx = 12 kg",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 289,
    "question": "A Mumbai grocer has rice at ₹30/kg and ₹50/kg. In what ratio should he mix them so that he can sell the mixture at ₹36/kg with no profit or loss?",
    "options": [
      "4:1",
      "7:3",
      "6:1",
      "9:4"
    ],
    "correct": 1,
    "answer": "7:3",
    "solution": "By alligation: cheaper : dearer = (50 − 36) : (36 − 30)\n= 14 : 6 = 7 : 3",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 290,
    "question": "An alloy contains 35% copper, 25% zinc and 40% nickel. How much copper (in kg) should be added to 20 kg of the alloy so that the new alloy contains 50% copper?",
    "options": [
      "8 kg",
      "6 kg",
      "12 kg",
      "16 kg"
    ],
    "correct": 1,
    "answer": "6 kg",
    "solution": "Copper in 20 kg = 7 kg\n(7 + x)/(20 + x) = 1/2, so 14 + 2x = 20 + x\nx = 6 kg",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "A vessel contains 240 litres of a mixture of milk and water in the ratio 7:5. First, 40 litres of the mixture are removed and replaced with an equal volume of pure water. Then, 60 litres of the resulting mixture are removed and replaced with an equal volume of pure milk. Find the final ratio of milk to water in the vessel.",
    "options": [
      "62 : 41",
      "21 : 17",
      "97 : 83",
      "59 : 37"
    ],
    "correct": 3,
    "answer": "59 : 37",
    "solution": "Start: milk 140, water 100\nRemove 1/6, add 40 water: milk 116.67, water 83.33 + 40 = 123.33\nRemove 1/4, add 60 milk: milk 87.5 + 60 = 147.5, water 92.5\nRatio = 147.5 : 92.5 = 59 : 37",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 292,
    "question": "A dishonest milkman gains 50% by selling diluted milk at the cost price. Find the percentage of water in the mixture.",
    "options": [
      "17 1/5%",
      "25%",
      "20%",
      "33 1/3%"
    ],
    "correct": 3,
    "answer": "33 1/3%",
    "solution": "A 50% gain at cost price means water : milk = 50 : 100 = 1 : 2\nWater share = 1/3 of the mixture = 33 1/3%",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "Alloy A contains metals x and y only in the ratio 3:2, while alloy B contains them in the ratio 5:6. Alloy C is prepared by mixing alloys A and B in the ratio 4:3. The percentage of x in alloy C is:",
    "options": [
      "51%",
      "55%",
      "52%",
      "53.77%"
    ],
    "correct": 3,
    "answer": "53.77%",
    "solution": "x in A = 3/5, x in B = 5/11\nx in C = (4 × 3/5 + 3 × 5/11)/7 = (2.4 + 1.3636)/7\n≈ 0.5377 = 53.77%",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 294,
    "question": "3 liters of lime syrup are mixed with m liters of water. If the lime syrup is 5% of the mixture, find the value of m.",
    "options": [
      "54 litres",
      "60 litres",
      "65 litres",
      "57 litres"
    ],
    "correct": 3,
    "answer": "57 litres",
    "solution": "3 = 5% of (3 + m), so 3 + m = 60\nm = 57 litres",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "A vessel contains 240 litres of a mixture of milk and water in the ratio 7:5. First, 40 litres of the mixture is taken out and replaced with the same quantity of pure water. Then, 60 litres of the resulting mixture is taken out and replaced with the same quantity of pure milk. Finally, what is the quantity of milk in the vessel?",
    "options": [
      "92.5 litres",
      "133.0 litres",
      "140.0 litres",
      "147.5 litres"
    ],
    "correct": 3,
    "answer": "147.5 litres",
    "solution": "Milk at start = 240 × 7/12 = 140 L\nRemoving 40 of 240 L (1/6) leaves milk = 140 × 5/6 = 350/3 L\nRemoving 60 of 240 L (1/4) leaves milk = 350/3 × 3/4 = 87.5 L\nAdding 60 L milk gives 147.5 L",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 296,
    "question": "10 kg of rice at ₹22.50 per kg is mixed with 10 kg of rice at ₹37.50 per kg. What is the price per kg (in ₹) of the mixture?",
    "options": [
      "30",
      "22",
      "25",
      "28"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Equal quantities, so take the simple average\n(22.50 + 37.50) ÷ 2 = ₹30 per kg",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "A vessel has 500 litres of an aqueous solution with a salt concentration of 24% by volume. The following operations are done in order:\n• 100 litres of the solution is taken out and replaced with the same quantity of pure water.\n• 50 litres of the new solution is then taken out and replaced with the same quantity of a 60% salt solution.\nWhat is the final percentage of salt by volume in the resulting mixture?",
    "options": [
      "19.20%",
      "21.12%",
      "23.28%",
      "25.20%"
    ],
    "correct": 2,
    "answer": "23.28%",
    "solution": "Salt at start = 24% of 500 = 120 L\nRemoving 100 L (1/5) leaves 96 L salt; water keeps it at 500 L\nRemoving 50 L (1/10) leaves 86.4 L salt; adding 50 L of 60% adds 30 L\nSalt = 116.4/500 = 23.28%",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 298,
    "question": "A trader bought 25 kg of tea at ₹240 per kg and 15 kg of tea at ₹300 per kg. After mixing the two types, at what price per kg should the mixture be sold to earn a 25% profit?",
    "options": [
      "₹228.225 per kg",
      "₹312.198 per kg",
      "₹250.182 per kg",
      "₹328.125 per kg"
    ],
    "correct": 3,
    "answer": "₹328.125 per kg",
    "solution": "Total cost = 25 × 240 + 15 × 300 = 10500 for 40 kg\nCost per kg = 262.5\nSP = 262.5 × 1.25 = ₹328.125 per kg",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "5 liters of a milk solution containing 20% water is mixed with 7 liters of another milk solution containing 35% water. What will be the percentage of water in the mixture?",
    "options": [
      "28.25%",
      "30.05%",
      "28.75%",
      "32.15%"
    ],
    "correct": 2,
    "answer": "28.75%",
    "solution": "Water = 20% of 5 + 35% of 7 = 1 + 2.45 = 3.45 L\nTotal = 12 L\nWater % = 3.45/12 × 100 = 28.75%",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "A shopkeeper purchases 40 kg of sugar at Rs. 45 per kg and 60 kg of another quality at Rs. 55 per kg. He mixes both qualities and sells the mixture at Rs. 52 per kg. Find his total gain or loss.",
    "options": [
      "Rs. 100 profit",
      "Rs. 100 loss",
      "Rs. 200 profit",
      "Rs. 200 loss"
    ],
    "correct": 0,
    "answer": "Rs. 100 profit",
    "solution": "Cost = 40 × 45 + 60 × 55 = 1800 + 3300 = 5100\nSale = 100 × 52 = 5200\nProfit = Rs. 100",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "A vessel contains 90 liters of a mixture of milk and water in the ratio 4 : 5. If 6 liters of milk is added to the mixture, what will be the new ratio of milk to water?",
    "options": [
      "10 : 9",
      "23 : 25",
      "8 : 9",
      "26 : 25"
    ],
    "correct": 1,
    "answer": "23 : 25",
    "solution": "Milk = 40 L, water = 50 L\nAfter adding milk: 46 : 50\n= 23 : 25",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "A container has 60 litres of a milk–water mixture in which water is 20% of the total. How many litres of pure water should be added so that the proportion of water becomes 40%?",
    "options": [
      "6 litres",
      "8 litres",
      "20 litres",
      "12 litres"
    ],
    "correct": 2,
    "answer": "20 litres",
    "solution": "Milk = 48 L, which stays the same\nMilk must be 60% of the new total → total = 80 L\nWater to add = 80 − 60 = 20 L",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 303,
    "question": "Two containers have mixtures of milk and water in the ratios 5 : 4 and 9 : 5 respectively. In what ratio should these mixtures be mixed to obtain a final mixture with milk and water in the ratio 7 : 5?",
    "options": [
      "2 : 3",
      "3 : 2",
      "15 : 7",
      "5 : 3"
    ],
    "correct": 2,
    "answer": "15 : 7",
    "solution": "Milk fractions: 5/9, 9/14, target 7/12\nFirst : second = (9/14 − 7/12) : (7/12 − 5/9)\n= 5/84 : 1/36 = 180 : 84 = 15 : 7",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 304,
    "question": "8 litres of honey are mixed in y litres of oil. If honey is 25% of the mixture, what is the value of y?",
    "options": [
      "20 litres",
      "24 litres",
      "28 litres",
      "32 litres"
    ],
    "correct": 1,
    "answer": "24 litres",
    "solution": "Honey is 25% = 1/4 of the mixture, so mixture = 8 × 4 = 32 L.\ny = 32 − 8 = 24 L.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 305,
    "question": "The cost of Type A tea is Rs. 120 per kg, and Type B tea is Rs. 80 per kg. If both Type A and Type B are mixed in the ratio of 2:3, then the price per kg of the mixed variety will be:",
    "options": [
      "₹92",
      "₹96",
      "₹100",
      "₹104"
    ],
    "correct": 1,
    "answer": "₹96",
    "solution": "Price = (2 × 120 + 3 × 80) ÷ 5\n= 480 ÷ 5 = ₹96.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 306,
    "question": "An alloy contains silver, gold and copper in the ratio 2:3:5 and another contains copper, gold and platinum in the ratio 3:4:3. If equal weights of both alloys are melted together to form a third alloy, then the weight of platinum per kg in new alloy will be:",
    "options": [
      "0.15 kg",
      "0.20 kg",
      "0.30 kg",
      "0.45 kg"
    ],
    "correct": 0,
    "answer": "0.15 kg",
    "solution": "Take 1 kg of each alloy.\nPlatinum: first alloy 0, second alloy 3/10 = 0.3 kg.\nPer kg of the 2 kg mix = 0.3 ÷ 2 = 0.15 kg.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 307,
    "question": "Ravi started a beverage counter with 200 liters of drink, which had 40% concentrate in it. He sold 50 liters of the drink. Then he added equal amounts of concentrate and water. Now the ratio of water to concentrate became 3:2. How much concentrate was added later?",
    "options": [
      "15.5 litres",
      "18.75 litres",
      "0 litres",
      "25.3 litres"
    ],
    "correct": 2,
    "answer": "0 litres",
    "solution": "Left 150 L: concentrate 60 L, water 90 L.\n(90 + x)/(60 + x) = 3/2 → 180 + 2x = 180 + 3x → x = 0.\nThe ratio 90:60 is already 3:2, so nothing was added.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 308,
    "question": "A container contains a mixture of two liquids, A and B, in the proportion 7 : 5. If 9 liters of the mixture is replaced by 9 liters of Liquid B, then the ratio of the two liquids becomes 7 : 9. How much of liquid A was there in the container initially?",
    "options": [
      "28 litres",
      "25 litres",
      "21 litres",
      "22 litres"
    ],
    "correct": 2,
    "answer": "21 litres",
    "solution": "Let A = 7k, B = 5k. 9 L removed takes 5.25 L of A and 3.75 L of B.\n(7k − 5.25)/(5k + 5.25) = 7/9.\n63k − 47.25 = 35k + 36.75 → 28k = 84 → k = 3.\nInitial A = 21 litres.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 309,
    "question": "An 84-litre container is filled with a solution of milk and water, with the ratio of milk to water being 4:3. If 21 litres of the solution is removed and replaced with 21 litres of pure milk, what is the new ratio of milk to water?",
    "options": [
      "12:11",
      "9:19",
      "19:9",
      "7:3"
    ],
    "correct": 2,
    "answer": "19:9",
    "solution": "Milk 48 L, water 36 L.\nRemoving 21 L takes 12 L milk and 9 L water → 36 milk, 27 water.\nAdd 21 L milk → 57 : 27 = 19 : 9.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 310,
    "question": "4 litres are drawn from a vessel full of juice and are then filled with water. This operation is performed two more times. The ratio of the quantity of juice now left in the vessel to that of water is 27 : 37. How much juice did the vessel hold originally?",
    "options": [
      "8 litres",
      "16 litres",
      "12 litres",
      "15 litres"
    ],
    "correct": 1,
    "answer": "16 litres",
    "solution": "Juice fraction left = 27/64 after 3 operations\n(1 − 4/V)³ = 27/64 → 1 − 4/V = 3/4\nV = 16 litres",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 311,
    "question": "A milk seller claims to sell milk at its actual cost price, yet he secretly adds water to it and thus secures a 20% profit. In what proportion of water to milk must the mixture be prepared to yield this gain?",
    "options": [
      "1 : 4",
      "1 : 5",
      "1 : 6",
      "1 : 7"
    ],
    "correct": 1,
    "answer": "1 : 5",
    "solution": "Profit comes only from the free water\nProfit % = water/milk × 100 = 20%\nWater : milk = 1 : 5",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 312,
    "question": "A shopkeeper mixes two qualities of rice costing Rs. 40 per kg and Rs. 60 per kg. He sells the mixture at Rs. 55 per kg and gains 10% overall. Find the ratio in which the two types of rice are mixed.",
    "options": [
      "1:1",
      "2:1",
      "3:2",
      "2:3"
    ],
    "correct": 0,
    "answer": "1:1",
    "solution": "CP of mixture = 55 ÷ 1.1 = Rs. 50 per kg\nBy alligation: (60 − 50) : (50 − 40) = 10 : 10\nRatio = 1 : 1",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 313,
    "question": "A vessel contains milk and water in the ratio 5:3. After removing 16 litres of the mixture and replacing it with water, the ratio becomes 5:7. Find the initial quantity of milk in the vessel.",
    "options": [
      "30 litres",
      "25 litres",
      "20 litres",
      "35 litres"
    ],
    "correct": 0,
    "answer": "30 litres",
    "solution": "Let total = 8k, milk = 5k\nMilk removed = 16 × 5/8 = 10 L; total stays 8k\n(5k − 10)/8k = 5/12 → 60k − 120 = 40k → k = 6\nInitial milk = 30 litres",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 314,
    "question": "A container holds 60 litres of milk. 12 litres of milk is removed and replaced with water. This process is repeated two more times. How much milk remains in the container?",
    "options": [
      "10.72 litres",
      "20.72 litres",
      "30.72 litres",
      "40.72 litres"
    ],
    "correct": 2,
    "answer": "30.72 litres",
    "solution": "Each operation keeps (60 − 12)/60 = 4/5 of the milk\nAfter 3 operations: 60 × (4/5)³ = 60 × 64/125\n= 30.72 litres",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "Two alloys contain copper and zinc in the ratios 3 : 2 and 5 : 3. If equal masses of both are melted and mixed, what is the ratio of copper to zinc in the final alloy?",
    "options": [
      "18 : 51",
      "18 : 43",
      "49 : 31",
      "49 : 37"
    ],
    "correct": 2,
    "answer": "49 : 31",
    "solution": "Take 40 units of each alloy.\nCopper = 3/5 × 40 + 5/8 × 40 = 24 + 25 = 49\nZinc = 16 + 15 = 31\nRatio = 49 : 31",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 316,
    "question": "A fruit seller mixes mangoes bought at ₹60/kg and ₹40/kg in equal quantity. What is the cost price per kg of the mixture?",
    "options": [
      "₹55",
      "₹52",
      "₹50",
      "₹60"
    ],
    "correct": 2,
    "answer": "₹50",
    "solution": "Equal quantities, so the mixture price is the simple average\n(60 + 40)/2 = ₹50 per kg",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "A tank in a Kolkata laboratory contains a solution of salt and water in the ratio 5:3. If 16 litres of water is added, the ratio becomes 5:4. Find the original quantity of solution.",
    "options": [
      "164 litres",
      "128 litres",
      "110 litres",
      "92 litres"
    ],
    "correct": 1,
    "answer": "128 litres",
    "solution": "Salt = 5k, water = 3k\n5k/(3k + 16) = 5/4 → 20k = 15k + 80 → k = 16\nOriginal solution = 8k = 128 litres",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 318,
    "question": "A mixture contains 2.5 L of milk and 1.75 L of water. What fraction of the mixture is water?",
    "options": [
      "7/18",
      "7/20",
      "1/3",
      "7/17"
    ],
    "correct": 3,
    "answer": "7/17",
    "solution": "Total = 2.5 + 1.75 = 4.25 L\nWater fraction = 1.75/4.25 = 175/425 = 7/17",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "A 60-litre mixture of kerosene and petrol contains 75% kerosene. How much petrol is in the mixture?",
    "options": [
      "20 litres",
      "15 litres",
      "45 litres",
      "10 litres"
    ],
    "correct": 1,
    "answer": "15 litres",
    "solution": "Petrol = 100% − 75% = 25%\n25% of 60 = 15 litres",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "A mixture contains 36 litres of milk and water in the ratio 2:1. How much water must be added to make the ratio 1:1?",
    "options": [
      "12 litres",
      "8 litres",
      "15 litres",
      "10 litres"
    ],
    "correct": 0,
    "answer": "12 litres",
    "solution": "Milk = 24 L, water = 12 L\nFor 1:1, water must be 24 L\nWater to add = 24 − 12 = 12 litres",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "A juice vendor mixes orange juice at ₹30/litre with water (free) to get a mixture worth ₹24/litre. What is the ratio of juice to water?",
    "options": [
      "5:2",
      "3:1",
      "4:1",
      "3:2"
    ],
    "correct": 2,
    "answer": "4:1",
    "solution": "By alligation: juice = 24 − 0 = 24, water = 30 − 24 = 6\nJuice : Water = 24 : 6 = 4 : 1",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "A vendor mixes two rice types costing Rs. 30/kg and Rs. 50/kg in the ratio 3 : 2, but he mistakenly sells it at a loss of 10%. What is the selling price per kg?",
    "options": [
      "Rs. 38.70",
      "Rs. 39.60",
      "Rs. 40.50",
      "Rs. 34.20"
    ],
    "correct": 3,
    "answer": "Rs. 34.20",
    "solution": "Cost per kg = (3 × 30 + 2 × 50)/5 = 190/5 = Rs. 38\nSP = 38 × 0.9 = Rs. 34.20",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 323,
    "question": "A container holds 120 litres of a solution containing milk and water in the ratio 3 : 2. If 24 litres of this solution are taken out and replaced with pure milk, what will be the new ratio of milk to water?",
    "options": [
      "17 : 8",
      "8 : 3",
      "19 : 4",
      "11 : 4"
    ],
    "correct": 0,
    "answer": "17 : 8",
    "solution": "Milk = 72 L, water = 48 L\nRemoving 24 L takes 14.4 L milk and 9.6 L water → 57.6 and 38.4\nAdd 24 L milk → 81.6 : 38.4 = 17 : 8",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 324,
    "question": "Find the ratio in which rice at ₹8.30 per kg be mixed with rice at ₹5.30 per kg to produce a mixture worth ₹6.30 per kg.",
    "options": [
      "2 : 1",
      "1 : 2",
      "1 : 3",
      "2 : 3"
    ],
    "correct": 1,
    "answer": "1 : 2",
    "solution": "By alligation: costly part = 6.30 − 5.30 = 1.00\nCheap part = 8.30 − 6.30 = 2.00\nRatio = 1 : 2",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "In what ratio must a grocer mix two varieties of rice costing ₹165 and ₹285 per kg, respectively, to get a mixture of rice worth ₹195 per kg?",
    "options": [
      "7 : 4",
      "3 : 1",
      "5 : 2",
      "9 : 5"
    ],
    "correct": 1,
    "answer": "3 : 1",
    "solution": "By alligation: (285 − 195) : (195 − 165)\n= 90 : 30 = 3 : 1",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "Nivedita buys 6 kg of coffee powder for ₹2,730 per kg and another 12 kg of coffee powder for ₹1,002 per kg. What is the per kg cost (in ₹) of the mixture of 18 kg of coffee powder for her?",
    "options": [
      "1,612",
      "1,578",
      "1,538",
      "1,563"
    ],
    "correct": 1,
    "answer": "1,578",
    "solution": "Total cost = 6 × 2730 + 12 × 1002 = 16380 + 12024 = ₹28404\nCost per kg = 28404 ÷ 18 = ₹1578",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "How many kilograms of sugar at ₹3.80 per kg should be mixed with 60 kgs of sugar at ₹4.60 per kg, so that by selling the mixture at ₹5 per kg, there may be gain of 25%?",
    "options": [
      "160 kg",
      "180 kg",
      "170 kg",
      "190 kg"
    ],
    "correct": 1,
    "answer": "180 kg",
    "solution": "Cost price of mixture = 5 ÷ 1.25 = ₹4 per kg\nAlligation: (4.60 − 4) : (4 − 3.80) = 0.6 : 0.2 = 3 : 1\nCheaper : dearer = 3 : 1, so cheaper sugar = 3 × 60 = 180 kg",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 328,
    "question": "A refinery produces 3 grades of gasoline: Regular (85% octane), Mid-grade (90% octane), and Premium (95% octane). If 200 barrels of Regular, 100 barrels of Mid-grade, and 100 barrels of Premium are mixed, what is the average octane rating?",
    "options": [
      "88.75%",
      "88.25%",
      "89%",
      "88.5%"
    ],
    "correct": 0,
    "answer": "88.75%",
    "solution": "Weighted total = 200×85 + 100×90 + 100×95 = 35500\nAverage = 35500 ÷ 400 = 88.75%",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "In an alloy, tin and copper are in the ratio 5 : 3. In another alloy, tin and copper are in the ratio 3 : 1. What quantity of the first alloy must be mixed with 20 kg of the second alloy to make a new alloy with tin and copper in the ratio 4 : 2?",
    "options": [
      "10 kg",
      "30 kg",
      "40 kg",
      "60 kg"
    ],
    "correct": 2,
    "answer": "40 kg",
    "solution": "Tin fractions: first 5/8, second 3/4, required 4/6 = 2/3\nLet x kg of first: (5x/8 + 15) = 2/3 × (x + 20)\n15x/8 + 45 = 2x + 40, so x/8 = 5\nx = 40 kg",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 330,
    "question": "There are a total of 30 caps of blue and red colour. The average price of the blue caps is ₹70. The average price of the red caps is ₹50. The average price of all the caps is ₹60. What is the number of red caps?",
    "options": [
      "12",
      "15",
      "18",
      "13"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Blue : Red = (60 − 50) : (70 − 60) = 1 : 1\nRed caps = 30 ÷ 2 = 15",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 331,
    "question": "8 kg of water is mixed in 17 kg of milk. What is the percentage of water in the mixture?",
    "options": [
      "35 percent",
      "32 percent",
      "28 percent",
      "30 percent"
    ],
    "correct": 1,
    "answer": "32 percent",
    "solution": "Total mixture = 8 + 17 = 25 kg\nWater % = 8/25 × 100 = 32%",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "A bucket has 60 litres of a solution with sugar and water in the ratio 5:1. If 12 litres of the solution are replaced with water, what is the new ratio?",
    "options": [
      "2:1",
      "2:3",
      "3:1",
      "3:2"
    ],
    "correct": 0,
    "answer": "2:1",
    "solution": "Sugar = 50 L, water = 10 L\n12 L removed takes out 10 L sugar and 2 L water\nSugar = 40 L, water = 8 + 12 = 20 L\nRatio = 2:1",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 333,
    "question": "A shopkeeper mixes two kinds of sugar: one costing ₹30/kg and the other ₹50/kg. He mixes them in the ratio 3:2 by weight. At what price per kg should he sell the mixture so as to gain 25% profit?",
    "options": [
      "₹42",
      "₹48",
      "₹46.25",
      "₹47.50"
    ],
    "correct": 3,
    "answer": "₹47.50",
    "solution": "Cost of mixture = (3 × 30 + 2 × 50) ÷ 5 = ₹38/kg\nSP = 38 × 1.25 = ₹47.50",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "A 120-litre solution of salt and water contains 25% salt. If 30 litres of water are added, what is the new percentage of salt in the solution?",
    "options": [
      "20%",
      "22%",
      "24%",
      "25%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Salt = 25% of 120 = 30 L\nNew volume = 120 + 30 = 150 L\nSalt % = 30/150 × 100 = 20%",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "From a 50-litre mixture containing alcohol and water in the ratio 3:2, 10 litres are removed and replaced with water. What is the new ratio of alcohol to water?",
    "options": [
      "5:4",
      "19:7",
      "17:5",
      "12:13"
    ],
    "correct": 3,
    "answer": "12:13",
    "solution": "Alcohol = 30 L, water = 20 L\nRemoving 10 L leaves alcohol 24 L, water 16 L\nAdd 10 L water → 24 : 26 = 12 : 13",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 336,
    "question": "Two alloys of gold and copper are mixed in the ratio 2:3. The first alloy has gold and copper in the ratio 4:1, and the second in the ratio 1:4. What is the ratio of gold to copper in the resulting mixture?",
    "options": [
      "11:14",
      "13:12",
      "17:28",
      "19:26"
    ],
    "correct": 0,
    "answer": "11:14",
    "solution": "Take 2 parts of alloy 1 and 3 parts of alloy 2.\nGold = 2 × 4/5 + 3 × 1/5 = 11/5.\nCopper = 2 × 1/5 + 3 × 4/5 = 14/5.\nRatio = 11 : 14.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 337,
    "question": "Jar A has 150 ml of milk and water in ratio 4:1. Jar B has 100 ml in ratio 1:4. How much mixture should be moved from A to B so B has milk and water in ratio 1:1?",
    "options": [
      "50 ml",
      "75 ml",
      "100 ml",
      "60 ml"
    ],
    "correct": 2,
    "answer": "100 ml",
    "solution": "Jar B has 20 ml milk and 80 ml water.\nMoving x ml from A adds 0.8x milk and 0.2x water.\n20 + 0.8x = 80 + 0.2x → 0.6x = 60 → x = 100 ml.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 338,
    "question": "A solution of milk and water contains 65% milk. How many litres of pure milk must be added to 50 litres of this solution to make the milk content 80%?",
    "options": [
      "30.5 L",
      "35.0 L",
      "37.5 L",
      "40.0 L"
    ],
    "correct": 2,
    "answer": "37.5 L",
    "solution": "Water = 35% of 50 = 17.5 L, and it does not change\nIn the new mixture water must be 20%\n20% of (50 + x) = 17.5, so 50 + x = 87.5\nx = 37.5 L",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 339,
    "question": "A tank contains 80 litres of a liquid mixture containing 60% acid. If 20 litres of this mixture is replaced by another liquid containing 40% acid, what is the percentage of acid in the resulting solution?",
    "options": [
      "50%",
      "52%",
      "55%",
      "58%"
    ],
    "correct": 2,
    "answer": "55%",
    "solution": "Acid at start = 60% of 80 = 48 L\nRemoved 20 L takes out 12 L acid: 36 L left\nAdded 20 L brings 8 L acid: 44 L\nAcid % = 44/80 × 100 = 55%",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 340,
    "question": "A container holds a mixture of grape juice and water. The ratio of grape juice to water is initially 5:2. If 15 litres of pure grape juice is added to the mixture, the new ratio of grape juice to water becomes 8:3. What was the initial total volume of the mixture (in litres)?",
    "options": [
      "125 L",
      "115 L",
      "215 L",
      "315 L"
    ],
    "correct": 3,
    "answer": "315 L",
    "solution": "Juice = 5x, water = 2x\n(5x + 15)/2x = 8/3\n15x + 45 = 16x, so x = 45\nInitial volume = 7x = 315 L",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 341,
    "question": "A mixture contains 15% of substance A and 85% of substance B. If you add more of A so that the new mixture contains 35% A, by what percentage did A increase?",
    "options": [
      "155.13%",
      "205.13%",
      "185.13%",
      "125.13%"
    ],
    "correct": 1,
    "answer": "205.13%",
    "solution": "Take 100 units: A = 15, B = 85\nAdd a units of A: (15 + a)/(100 + a) = 0.35\n0.65a = 20, a ≈ 30.77\nIncrease in A = 30.77/15 × 100 ≈ 205.13%",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 342,
    "question": "A chef prepares 100 litres of soup in which the ratio of tomato puree to water is 3 : 2. Later, 20 litres of the soup is removed and replaced with pure tomato puree. What is the new ratio of tomato puree to water?",
    "options": [
      "4 : 1",
      "17 : 8",
      "5 : 2",
      "13 : 7"
    ],
    "correct": 1,
    "answer": "17 : 8",
    "solution": "Start: puree 60 L, water 40 L\nRemoving 20 L leaves 48 L puree, 32 L water\nAdd 20 L puree: 68 L puree\nRatio = 68 : 32 = 17 : 8",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 343,
    "question": "A 40-litres mixture of acid and water contains acid and water in the ratio 3:1. 8 litres of this mixture is removed and replaced with another solution of acid and water in the ratio 1:3. What is the final ratio of acid to water in the resulting mixture?",
    "options": [
      "1:1",
      "13:7",
      "13:5",
      "5:3"
    ],
    "correct": 1,
    "answer": "13:7",
    "solution": "Start: acid 30 L, water 10 L\nRemove 8 L (3:1): acid 24 L, water 8 L left\nAdd 8 L (1:3): acid +2, water +6\nFinal: acid 26, water 14, ratio 13 : 7",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
