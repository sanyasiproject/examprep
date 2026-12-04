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
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
