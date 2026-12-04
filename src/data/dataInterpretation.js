export const theory = [
  {
    title: "Types of Data Representation",
    content: `Data Interpretation (DI) is the process of analyzing data presented in various formats and drawing conclusions from it. DI is a critical section in SSC, Bank PO, IBPS, and CAT exams.

**Common data formats:**
1. **Tables** — Data arranged in rows and columns
2. **Bar Graphs** — Rectangular bars representing values
3. **Line Graphs** — Points connected by lines showing trends
4. **Pie Charts** — Circular charts divided into sectors
5. **Mixed/Caselets** — Data embedded in paragraphs

**Approach to solving DI problems:**
• Read the title, headings, labels, and units carefully
• Identify what is being asked — ratio, percentage, average, difference
• Use approximation wherever possible to save time
• Avoid lengthy calculations; competitive exams reward smart estimation
• Watch for units — thousands, lakhs, crores, millions

**Exam insight:** DI questions often come in sets of 5. Read all 5 questions first before solving — some questions are easier than others and should be attempted first.`
  },
  {
    title: "Tables",
    content: `Tables present data in a structured grid of rows and columns. They are the most fundamental form of data representation in competitive exams.

**How to read a table:**
• Row headers indicate categories (e.g., companies, cities, products)
• Column headers indicate parameters (e.g., years, months, metrics)
• Units are usually specified in the title or header (e.g., in crores, in thousands)

**Common question types from tables:**
1. Find the total/sum of a row or column
2. Calculate percentage contribution of a value to a total
3. Find percentage change between two values
4. Identify the highest/lowest value
5. Calculate ratios between two values
6. Find the average of a row or column

**Exam tip:** In tables with large numbers, focus on the last two digits or use rounding. For example, 45,672 + 38,491 can be approximated as 46,000 + 38,500 = 84,500. The actual answer is 84,163 — close enough to eliminate wrong options.`
  },
  {
    title: "Bar Graphs",
    content: `Bar graphs use rectangular bars to represent data values. The length or height of each bar is proportional to the value it represents.

**Types of bar graphs:**
1. **Simple bar graph** — One bar per category, easiest to read
2. **Grouped (clustered) bar graph** — Multiple bars per category, used to compare sub-categories
3. **Stacked bar graph** — Bars divided into segments, shows composition of each category

**Reading bar graphs:**
• Check the scale on the Y-axis carefully — it may not start from 0
• For stacked bars, find individual segment values by subtraction
• For grouped bars, compare bars within a group and across groups

**Key operations:**
• Value of a bar = read from Y-axis (or X-axis for horizontal bars)
• Difference = taller bar value − shorter bar value
• Percentage change = [(New − Old) / Old] × 100
• Ratio = Value A : Value B (simplify to lowest terms)

**Exam trap:** In stacked bar graphs, the value of a middle segment is NOT the value at its top — it is the difference between the top and bottom of that segment.`
  },
  {
    title: "Line Graphs",
    content: `Line graphs display data points connected by straight lines, emphasizing trends and changes over time.

**Types of line graphs:**
1. **Single line graph** — One data series over time
2. **Multiple line graph** — Two or more data series on the same axes for comparison

**Trend analysis:**
• **Upward trend** — values consistently increasing over time
• **Downward trend** — values consistently decreasing
• **Fluctuating** — values going up and down with no clear pattern
• **Steeper slope** — faster rate of change
• **Flatter slope** — slower rate of change

**Common question types:**
1. In which period was the increase/decrease the maximum?
2. What is the percentage change between two time periods?
3. In how many years did the value increase compared to the previous year?
4. What is the ratio of value in year X to year Y?
5. What is the average value over the given period?

**Exam shortcut:** For "maximum percentage increase" questions, look for the smallest base with a large jump — a change from 20 to 40 (100% increase) is greater in percentage terms than 100 to 150 (50% increase), even though the absolute increase is smaller.`
  },
  {
    title: "Pie Charts",
    content: `A pie chart is a circular graph divided into sectors, where each sector represents a proportion of the whole.

**Key relationships:**
• Total angle of a pie chart = 360 degrees
• A sector's angle = (Value / Total) × 360
• A sector's percentage = (Sector Angle / 360) × 100
• Value represented = (Percentage / 100) × Total OR (Angle / 360) × Total

**Angle-Percentage conversion:**
• 1% = 3.6 degrees
• 10% = 36 degrees
• 25% = 90 degrees
• 50% = 180 degrees

**Common question types:**
1. What is the value represented by a sector if total is given?
2. What is the ratio of two sectors?
3. What is the difference between two sectors in absolute terms?
4. By what percentage is one sector more/less than another?
5. What is the central angle of a given sector?

**Exam tip:** When comparing two pie charts, never compare sectors directly unless the totals are the same. Always convert to absolute values first. If Pie Chart 1 total = 500 and Pie Chart 2 total = 800, a 30% sector in Chart 1 (=150) is less than a 20% sector in Chart 2 (=160).`
  },
  {
    title: "Mixed Data and Caselets",
    content: `Caselets present data in paragraph form rather than in charts or tables. Mixed DI combines two or more formats (e.g., a table with a pie chart, or a bar graph with a line graph).

**Approach to caselets:**
1. Read the paragraph carefully and underline key numbers
2. Organize the data into a rough table on scratch paper
3. Identify relationships between variables
4. Solve questions using the organized data

**Approach to mixed DI:**
1. Understand what each chart/table represents
2. Identify which data source is needed for each question
3. Some questions require combining data from multiple sources
4. Cross-reference values between the two representations

**Example caselet:** "A company had 500 employees in 2020. The number of employees increased by 20% in 2021 and then decreased by 10% in 2022. The ratio of male to female employees was 3:2 in 2020, 7:3 in 2021, and 5:4 in 2022."
From this, you can derive: 2020 = 500 (M=300, F=200), 2021 = 600 (M=420, F=180), 2022 = 540 (M=300, F=240).

**Exam insight:** Caselets are often skipped by students due to the reading involved, but they are usually computationally simpler. Organizing data neatly is the key skill here.`
  }
];

export const formulas = [
  {
    title: "Percentage Change",
    formula: "% Change = [(New Value - Old Value) / Old Value] x 100",
    description: "Used to find the increase or decrease in a value relative to the original. Positive result means increase, negative means decrease. This is the single most important formula in DI."
  },
  {
    title: "Average (Arithmetic Mean)",
    formula: "Average = Sum of all values / Number of values",
    description: "Used to find the central tendency of a data set. In DI, you often calculate the average production, average revenue, average score, etc., over multiple years or categories."
  },
  {
    title: "Ratio",
    formula: "Ratio of A to B = A / B (expressed as A : B in simplest form)",
    description: "Used to compare two quantities. Always simplify to the lowest terms by dividing both sides by their HCF. For example, 150 : 200 = 3 : 4."
  },
  {
    title: "Percentage Contribution",
    formula: "% Contribution = (Individual Value / Total Value) x 100",
    description: "Determines what fraction (as a percentage) a particular category contributes to the total. Very common in pie chart and table-based questions."
  },
  {
    title: "Sector Angle from Percentage (Pie Chart)",
    formula: "Sector Angle = (Percentage / 100) x 360 degrees",
    description: "Converts a percentage share into the central angle of a pie chart sector. Conversely, Percentage = (Angle / 360) x 100."
  },
  {
    title: "Value from Pie Chart Sector",
    formula: "Value = (Sector Angle / 360) x Total Value  OR  (Percentage / 100) x Total Value",
    description: "Calculates the actual value represented by a pie chart sector when the total is known."
  },
  {
    title: "CAGR (Compound Annual Growth Rate)",
    formula: "CAGR = [(Final Value / Initial Value)^(1/n) - 1] x 100, where n = number of years",
    description: "Measures the mean annual growth rate over a specified period. Useful for comparing growth rates of different companies or sectors over the same period."
  },
  {
    title: "Weighted Average",
    formula: "Weighted Average = (w1*x1 + w2*x2 + ... + wn*xn) / (w1 + w2 + ... + wn)",
    description: "Used when different values have different importance (weights). Common in questions combining data from groups of different sizes."
  },
  {
    title: "Per Capita Value",
    formula: "Per Capita = Total Value / Total Population (or number of people)",
    description: "Finds the average value per person. Commonly used in questions about per capita income, per capita expenditure, or per capita production."
  },
  {
    title: "Percentage Difference Between Two Values",
    formula: "% Difference of A over B = [(A - B) / B] x 100",
    description: "Measures how much more or less A is compared to B in percentage terms. Note: the base matters — 'A is what % more than B' uses B as base, and 'B is what % less than A' uses A as base."
  },
  {
    title: "Index Number",
    formula: "Index Number = (Value in Given Year / Value in Base Year) x 100",
    description: "Expresses a value relative to a base year value (which is set to 100). If the index is 125, the value has increased by 25% from the base year."
  },
  {
    title: "Profit Percentage (in DI context)",
    formula: "Profit % = [(Revenue - Expenditure) / Expenditure] x 100",
    description: "Commonly appears in DI sets that provide revenue and expenditure data for companies across years. Profit = Revenue - Expenditure."
  },
  {
    title: "Successive Percentage Change",
    formula: "Net Change = a + b + (a x b) / 100 (for two successive changes of a% and b%)",
    description: "When a value changes by a% and then by b% successively, the net percentage change is not simply a + b. Use negative values for decreases."
  },
  {
    title: "Percentage Point vs Percentage Change",
    formula: "Percentage Point Difference = Value1% - Value2% (simple subtraction of percentages)",
    description: "Percentage points measure the arithmetic difference between two percentages. If market share rises from 20% to 25%, the increase is 5 percentage points but a 25% increase in terms of percentage change."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "The following table shows the number of students (in hundreds) enrolled in 5 different colleges in the years 2018-2022:\n\nCollege | 2018 | 2019 | 2020 | 2021 | 2022\nA      | 25   | 30   | 28   | 35   | 40\nB      | 18   | 22   | 24   | 20   | 26\nC      | 30   | 35   | 32   | 38   | 42\nD      | 15   | 18   | 20   | 22   | 25\nE      | 22   | 25   | 27   | 30   | 32\n\nQuestion: What is the percentage increase in total enrollment across all colleges from 2018 to 2022?",
    solution: "Step 1: Calculate total enrollment in 2018 = 25 + 18 + 30 + 15 + 22 = 110 (in hundreds)\n\nStep 2: Calculate total enrollment in 2022 = 40 + 26 + 42 + 25 + 32 = 165 (in hundreds)\n\nStep 3: Increase = 165 - 110 = 55 (in hundreds)\n\nStep 4: Percentage increase = (55 / 110) x 100 = 50%\n\nAnswer: The total enrollment across all colleges increased by 50% from 2018 to 2022."
  },
  {
    id: 2,
    question: "A company's total expenditure in 2022 was Rs. 50 lakhs, distributed as follows:\nSalaries: 35%, Raw Materials: 25%, Rent: 15%, Marketing: 12%, Miscellaneous: 13%\n\nIn 2023, the total expenditure increased to Rs. 60 lakhs with distribution:\nSalaries: 30%, Raw Materials: 28%, Rent: 18%, Marketing: 10%, Miscellaneous: 14%\n\nQuestion: What is the percentage change in expenditure on Salaries from 2022 to 2023?",
    solution: "Step 1: Salary expenditure in 2022 = 35% of 50 lakhs = (35/100) x 50 = Rs. 17.5 lakhs\n\nStep 2: Salary expenditure in 2023 = 30% of 60 lakhs = (30/100) x 60 = Rs. 18 lakhs\n\nStep 3: Change in salary expenditure = 18 - 17.5 = Rs. 0.5 lakhs (increase)\n\nStep 4: Percentage change = (0.5 / 17.5) x 100 = 2.857% increase\n\nAnswer: The expenditure on Salaries increased by approximately 2.86% from 2022 to 2023. Note: Even though the percentage share of Salaries decreased from 35% to 30%, the actual expenditure increased because the total expenditure went up significantly."
  },
  {
    id: 3,
    question: "The following table shows the production (in thousand units) and sales (in thousand units) of a company over 5 years:\n\nYear | Production | Sales\n2018 | 120        | 100\n2019 | 150        | 130\n2020 | 140        | 145\n2021 | 180        | 160\n2022 | 200        | 190\n\nQuestion: In which year was the percentage of unsold stock (relative to production) the highest?",
    solution: "Step 1: Calculate unsold stock for each year:\n2018: 120 - 100 = 20 thousand\n2019: 150 - 130 = 20 thousand\n2020: 140 - 145 = -5 thousand (sales exceeded production, so old stock was sold)\n2021: 180 - 160 = 20 thousand\n2022: 200 - 190 = 10 thousand\n\nStep 2: Calculate percentage of unsold stock relative to production:\n2018: (20/120) x 100 = 16.67%\n2019: (20/150) x 100 = 13.33%\n2020: Not applicable (no unsold stock in this year)\n2021: (20/180) x 100 = 11.11%\n2022: (10/200) x 100 = 5%\n\nStep 3: Compare the percentages:\n2018 (16.67%) > 2019 (13.33%) > 2021 (11.11%) > 2022 (5%)\n\nAnswer: The percentage of unsold stock relative to production was highest in 2018 at 16.67%."
  },
  {
    id: 4,
    question: "The total revenue of a company in 2022 was Rs. 360 crores. The revenue was distributed among 6 departments with the following central angles in a pie chart:\nDepartment P: 90 degrees\nDepartment Q: 72 degrees\nDepartment R: 60 degrees\nDepartment S: 54 degrees\nDepartment T: 48 degrees\nDepartment U: 36 degrees\n\nQuestion: What is the ratio of revenue of Department P to the combined revenue of Departments T and U?",
    solution: "Step 1: Revenue of Department P = (90/360) x 360 = Rs. 90 crores\n\nStep 2: Revenue of Department T = (48/360) x 360 = Rs. 48 crores\n\nStep 3: Revenue of Department U = (36/360) x 360 = Rs. 36 crores\n\nStep 4: Combined revenue of T and U = 48 + 36 = Rs. 84 crores\n\nStep 5: Ratio of P to (T + U) = 90 : 84\n\nStep 6: Simplify by dividing both by 6 = 15 : 14\n\nAnswer: The ratio of revenue of Department P to the combined revenue of Departments T and U is 15 : 14.\n\nAlternative method: Since total revenue cancels out, we can directly use angles. Ratio = 90 : (48 + 36) = 90 : 84 = 15 : 14."
  },
  {
    id: 5,
    question: "Study the following data about the number of cars sold (in thousands) by three companies:\n\nCompany | Q1  | Q2  | Q3  | Q4\nX       | 45  | 52  | 48  | 55\nY       | 38  | 40  | 50  | 42\nZ       | 30  | 35  | 32  | 43\n\nThe profit per car for each company is: X = Rs. 50,000, Y = Rs. 60,000, Z = Rs. 45,000.\n\nQuestion: Which company earned the highest total profit in the year, and by how much (in crores) did it exceed the company with the lowest total profit?",
    solution: "Step 1: Calculate total cars sold by each company (in thousands):\nX: 45 + 52 + 48 + 55 = 200 thousand\nY: 38 + 40 + 50 + 42 = 170 thousand\nZ: 30 + 35 + 32 + 43 = 140 thousand\n\nStep 2: Calculate total profit for each company:\nX: 200,000 x 50,000 = Rs. 10,000,000,000 = Rs. 1000 crores\nY: 170,000 x 60,000 = Rs. 10,200,000,000 = Rs. 1020 crores\nZ: 140,000 x 45,000 = Rs. 6,300,000,000 = Rs. 630 crores\n\nStep 3: Identify highest and lowest:\nHighest profit: Company Y with Rs. 1020 crores\nLowest profit: Company Z with Rs. 630 crores\n\nStep 4: Difference = 1020 - 630 = Rs. 390 crores\n\nAnswer: Company Y earned the highest total profit, exceeding Company Z (the lowest) by Rs. 390 crores. Note: Even though Company X sold the most cars, Company Y earned more total profit due to its higher profit per car."
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "Data — Percentage of marks obtained by 5 students in different subjects (maximum marks in brackets):\nStudent | Physics (300) | Maths (300) | Music (100) | Hindi (100) | Botany (200)\nRam | 60 | 80 | 90 | 60 | 95\nShyam | 90 | 70 | 80 | 70 | 40\nSoha | 70 | 90 | 95 | 80 | 75\nMohan | 80 | 60 | 70 | 95 | 80\nKarn | 90 | 50 | 85 | 85 | 80\n\nWhat are the marks (in percentage) obtained by Mohan?",
    "options": [
      "77.5%",
      "76.5%",
      "74.5%",
      "75.5%"
    ],
    "correct": 2,
    "answer": "74.5%",
    "solution": "Marks of Mohan: Physics 80% of 300 = 240, Maths 60% of 300 = 180.\nMusic = 70, Hindi 95% of 100 = 95, Botany 80% of 200 = 160.\nTotal obtained = 240 + 180 + 70 + 95 + 160 = 745 out of 1000.\nPercentage = 745/1000 × 100 = 74.5%.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "Data — Sales of fruits in different months (amount):\nMonth | Apple | Pear | Peach | Orange | Kiwi | Melon\nApril | 82 | 73 | 67 | 85 | 54 | 33\nMay | 70 | 50 | 45 | 65 | 47 | 58\nJune | 20 | 33 | 28 | 17 | 24 | 20\n\nIn which month was the sale of Melons the lowest and by how much was it more than the sale of Oranges in that month?",
    "options": [
      "June, 4",
      "June, 3",
      "April, 3",
      "May, 3"
    ],
    "correct": 1,
    "answer": "June, 3",
    "solution": "Melon sales: April 33, May 58, June 20, so melons are lowest in June.\nOrange sales in June = 17.\nDifference = 20 − 17 = 3.\nAnswer: June, 3.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "Data — Number of students who appeared (App) and qualified (Qual) (in thousands) district-wise in the EMCET examination in a state, shown as App/Qual:\nYear | A | B | C | D | E | F\n2014 | 40/21 | 50/35 | 60/29 | 50/37 | 45/22 | 48/32\n2015 | 50/26 | 60/38 | 60/42 | 40/26 | 35/22 | 45/19\n2016 | 55/42 | 35/22 | 48/26 | 50/30 | 55/27 | 60/19\n\nThe total percentage of students who qualified in the year 2016 (correct up to two decimals) is:",
    "options": [
      "55.18%",
      "44.72%",
      "54.78%",
      "52.82%"
    ],
    "correct": 2,
    "answer": "54.78%",
    "solution": "Qualified in 2016: 42 + 22 + 26 + 30 + 27 + 19 = 166.\nAppeared in 2016: 55 + 35 + 48 + 50 + 55 + 60 = 303.\nPercentage qualified = 166/303 × 100 ≈ 54.78%.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "Data — Production (in lakh) of kitchen appliances manufactured by three companies A, B and C from 2012 to 2017:\nYear | A | B | C\n2012 | 100 | 130 | 70\n2013 | 90 | 80 | 90\n2014 | 160 | 70 | 120\n2015 | 150 | 90 | 80\n2016 | 70 | 180 | 110\n2017 | 110 | 80 | 140\n\n80% of the combined average production of companies B and C is what percentage (to the nearest integer) more/less than 90% of the average production of company A, for the given period of 2012 to 2017?",
    "options": [
      "21% less",
      "21% more",
      "19% more",
      "19% less"
    ],
    "correct": 3,
    "answer": "19% less",
    "solution": "Average of B and C each year: 100, 85, 95, 85, 145, 110; sum = 620.\nOverall average = 620/6 ≈ 103.33; 80% of it ≈ 82.67.\nCompany A total = 100 + 90 + 160 + 150 + 70 + 110 = 680; average ≈ 113.33; 90% of it = 102.\nRequired = (102 − 82.67)/102 × 100 ≈ 19% less.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 5,
    "question": "Data — Distribution of Graduate and Post-Graduate level students in five colleges A, B, C, D and E:\nTotal Graduate level students = 18,900: A 18%, B 19%, C 17%, D 26%, E 20%\nTotal Post-Graduate level students = 16,800: A 17%, B 20%, C 18%, D 23%, E 22%\n\nHow many students of colleges A and B are studying at Graduate level?",
    "options": [
      "7,052",
      "4,520",
      "5,987",
      "6,993"
    ],
    "correct": 3,
    "answer": "6,993",
    "solution": "Total graduate-level students = 18900.\nShares of colleges A and B = 18% + 19% = 37%.\nStudents in A and B = 37/100 × 18900 = 6993.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "Data — Percentage of students enrolled in different activities in a school (total students = 5000): Singing 21%, Dancing 25%, Craft 24%, Drawing 14%, Swimming 16%.\nPercentage of girls enrolled in these activities (total girls = 1550): Singing 28%, Dancing 20%, Craft 22%, Drawing 16%, Swimming 14%.\n\nThe number of girls enrolled in Craft is what percent of the total number of students in the school?",
    "options": [
      "6.82%",
      "5.81%",
      "5.82%",
      "7.11%"
    ],
    "correct": 0,
    "answer": "6.82%",
    "solution": "Total students = 5000, total girls = 1550.\nGirls in Craft = 22% of 1550 = 341.\nRequired percentage = 341/5000 × 100 = 6.82%.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "Data — Pie chart based on the data of students: PG 39%, M.Phil 4%, Ph.D. 9%, Other 48%. The 'Other' 48% is further split into Other 1 = 34% and Entrepreneur = 14% (of all students).\n\nWhich two combined have the same number of students as the other?",
    "options": [
      "P.G. + M.Phil.",
      "Entrepreneur + Ph.D.",
      "Entrepreneur + P.G.",
      "P.G. + Ph.D."
    ],
    "correct": 3,
    "answer": "P.G. + Ph.D.",
    "solution": "Share of 'Others' = 48%.\nPh.D. = 9% and P.G. = 39%, so together 9 + 39 = 48%.\nHence P.G. + Ph.D. equals Others.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "Data — Sales (in thousands) of magazines from six branches of a publishing company:\nBranch | 2021 | 2022\nA | 80 | 105\nB | 75 | 65\nC | 95 | 110\nD | 85 | 95\nE | 75 | 95\nF | 70 | 80\n\nThe average sales of branches A, B, and C in 2022 is what percent of the average sales of branches A, C, and F in 2021?",
    "options": [
      "86.2%",
      "88.4%",
      "87.5%",
      "82.3%"
    ],
    "correct": 2,
    "answer": "87.5%",
    "solution": "2022 sales of A, B, C = 105 + 65 + 110 = 280; average = 280/3.\n2021 sales of A, C, F = 80 + 95 + 70 = 245; average = 245/3.\nAs printed, 280/245 × 100 ≈ 114.29%, which is not an option.\nThe intended comparison is the reverse: 245/280 × 100 = 87.5%.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "Data — Production (in thousands) of two types of cars by a company:\nYear | Type A | Type B\n2016 | 150 | 100\n2017 | 200 | 125\n2018 | 150 | 200\n2019 | 200 | 250\n2020 | 250 | 300\n2021 | 300 | 400\n\nIn how many of the given years was the production of type A cars more than the average production of this type of car in the given years?",
    "options": [
      "2",
      "3",
      "1",
      "4"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Type A production 2016–2021: 150, 200, 150, 200, 250, 300.\nTotal = 1250, so average = 1250/6 ≈ 208.33.\nYears above the average: 2020 (250) and 2021 (300).\nAnswer: 2 years.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "Data — Distribution of Graduate and Post-Graduate level students in five colleges A, B, C, D and E:\nTotal Graduate level students = 18,900: A 18%, B 19%, C 17%, D 26%, E 20%\nTotal Post-Graduate level students = 16,800: A 17%, B 20%, C 18%, D 23%, E 22%\n\nWhat is the ratio between the number of students studying at Post-Graduate and Graduate levels, respectively, from college E?",
    "options": [
      "32 : 43",
      "16 : 17",
      "44 : 45",
      "48 : 37"
    ],
    "correct": 2,
    "answer": "44 : 45",
    "solution": "Graduate students of college E = 20% of 18900 = 3780.\nPost-graduate students of college E = 22% of 16800 = 3696.\nRatio PG : Graduate = 3696 : 3780 = 44 : 45.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "Data — Observed ages of various children:\nAge in years | Number of children\n6 | 8\n7 | 3\n8 | 7\n9 | 2\n10 | 20\n\nWhat is the difference between the mean and mode of the ages?",
    "options": [
      "4.425 years",
      "2.425 years",
      "1.425 years",
      "3.425 years"
    ],
    "correct": 2,
    "answer": "1.425 years",
    "solution": "Sum of age × children = 6×8 + 7×3 + 8×7 + 9×2 + 10×20 = 48 + 21 + 56 + 18 + 200 = 343.\nNumber of children = 8 + 3 + 7 + 2 + 20 = 40, so mean = 343/40 = 8.575.\nMode = age with highest frequency = 10.\nMode − Mean = 10 − 8.575 = 1.425 years.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 13,
    "question": "Data — Revenue (Rupees in lakh) obtained by a publisher:\nYear | Journals | Magazines | Books\n1989 | 48 | 31 | 73\n1990 | 47 | 39 | 77\n1991 | 45 | 45 | 80\n1992 | 44 | 50 | 80\n\nWhich year shows the highest change in the revenue obtained from magazines?",
    "options": [
      "1991",
      "1992",
      "1990",
      "1989"
    ],
    "correct": 2,
    "answer": "1990",
    "solution": "Percentage change = (new − old)/old × 100.\n1990: (39 − 31)/31 × 100 ≈ 25.8%.\n1991: (45 − 39)/39 × 100 ≈ 15.4%.\n1992: (50 − 45)/45 × 100 ≈ 11.1%.\nThe highest change is in 1990.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "Data — Production of milk (in thousand tonnes) in 4 states:\nState | 2010 | 2011\n1st | 30 | 40\n2nd | 25 | 50\n3rd | 50 | 45\n4th | 55 | 50\n\nFind the difference between the average production (in thousand tonnes) for all states in both years.",
    "options": [
      "6.25",
      "6.75",
      "7.75",
      "7.25"
    ],
    "correct": 0,
    "answer": "6.25",
    "solution": "Average 2010 production of the four states = (30 + 25 + 50 + 55)/4 = 160/4 = 40.\nAverage 2011 production = (40 + 50 + 45 + 50)/4 = 185/4 = 46.25.\nDifference = 46.25 − 40 = 6.25.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "Data — Results of half-yearly and annual examinations of three sections A, B and C of class X (number of students):\nResult | Section A | Section B | Section C\nFailed in both exams | 39 | 20 | 12\nFailed in half-yearly but passed in annual exam | 16 | 14 | 6\nPassed in half-yearly but failed in annual exam | 10 | 12 | 8\nPassed both exams | 65 | 45 | 35\n\nFind the failed percentage of section C in at least one of the two examinations.",
    "options": [
      "30.81%",
      "10.42%",
      "38.23%",
      "42.62%"
    ],
    "correct": 3,
    "answer": "42.62%",
    "solution": "Total students in section C = 12 + 6 + 8 + 35 = 61.\nStudents failing at least one exam = 12 + 6 + 8 = 26.\nPercentage = 26/61 × 100 ≈ 42.62%.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "Data — Production (in thousands) of two types of cars by a company:\nYear | Type A | Type B\n2016 | 150 | 100\n2017 | 200 | 125\n2018 | 150 | 200\n2019 | 200 | 250\n2020 | 250 | 300\n2021 | 300 | 400\n\nThe ratio of the total production of type A cars to type B cars over the years is:",
    "options": [
      "11 : 10",
      "21 : 10",
      "10 : 21",
      "10 : 11"
    ],
    "correct": 3,
    "answer": "10 : 11",
    "solution": "Type A total = 150 + 200 + 150 + 200 + 250 + 300 = 1250.\nType B total = 100 + 125 + 200 + 250 + 300 + 400 = 1375.\nRatio = 1250 : 1375 = 10 : 11 (divide both by 125).",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "Data — Production of scooters of Type X, Y, Z and T by a company during the first half of 1992:\nType | Jan | Feb | Mar | Apr | May | June\nX | 25 | 25 | 18 | 40 | 20 | 15\nY | 25 | 27 | 50 | 45 | 30 | 20\nZ | 25 | 27 | 15 | 25 | 30 | 20\nT | 25 | 26 | 25 | 0 | 30 | 35\nTotal | 100 | 105 | 108 | 110 | 110 | 90\n\nIn which month did the company produce an equal number of all types of scooters?",
    "options": [
      "January",
      "Mar",
      "June",
      "May"
    ],
    "correct": 0,
    "answer": "January",
    "solution": "Check each month for equal production of all scooter types.\nIn January every type shows 25 scooters.\nSo the equal-production month is January.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "Data — Yearly production (in thousands) of scooters in five factories:\nFactory | 1985 | 1986 | 1987 | 1988 | 1989\nP | 20 | 15 | 24 | 13 | 17\nQ | 16 | 23 | 41 | 20 | 15\nR | 14 | 21 | 30 | 16 | 12\nS | 25 | 17 | 15 | 12 | 22\nT | 40 | 32 | 39 | 41 | 35\nTotal | 115 | 108 | 149 | 102 | 101\n\nIn which year was the production of scooters in all factories equal to the yearly average number of scooters produced from 1985 to 1989?",
    "options": [
      "1986",
      "1987",
      "1985",
      "1988"
    ],
    "correct": 2,
    "answer": "1985",
    "solution": "Total scooters (thousands) 1985–1989 = 115 + 108 + 149 + 102 + 101 = 575.\nYearly average = 575/5 = 115.\nThe year with production equal to 115 thousand is 1985.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "Data — Marks obtained by students in five subjects (maximum marks 100 each):\nStudent | English | Math | Physics | Chemistry | Information Technology\nA | 94 | 100 | 97 | 100 | 100\nB | 87 | 93 | 85 | 96 | 95\nC | 92 | 100 | 98 | 95 | 100\nD | 79 | 92 | 91 | 76 | 97\nE | 77 | 85 | 94 | 99 | 98\n\nIn how many subjects have the students scored 100% marks?",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "A got 100% in Maths, Chemistry and Information Technology.\nC got 100% in Maths and Information Technology.\nDistinct subjects with a 100% score = Maths, Chemistry, IT = 3.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 20,
    "question": "Data — Monthly expenditure and savings of a family (central angles): Food 120°, Infrastructure 105°, Savings 60°, Education 30°, Other 45°. The family saves Rs. 8000 per month.\n\nFind the expenditure (in Rs.) on education.",
    "options": [
      "2500",
      "4000",
      "3500",
      "30000"
    ],
    "correct": 1,
    "answer": "4000",
    "solution": "Savings sector = 60° and equals 8000.\nSo 1° = 8000/60 ≈ 133.33.\nEducation sector = 30°, so amount = 30 × 133.33 ≈ 4000.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 21,
    "question": "Data — Percentage distribution of a mathematics book in 5 different stores (total number of books = 6500): P 25%, Q 14%, R 16%, S 34%, T 11%.\n\nFind the central angle for the book in store S.",
    "options": [
      "107.3°",
      "122.4°",
      "118.9°",
      "117.5°"
    ],
    "correct": 1,
    "answer": "122.4°",
    "solution": "Central angle = (percentage/100) × 360°.\nStore S has 34% of the books.\nAngle = 34 × 360/100 = 122.4°.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "Data — Sales of XYZ phones over the years:\nYear | Sales\n2015 | 48\n2016 | 40\n2017 | 30\n2018 | 20\n2019 | 18\n2020 | 40\n\nFind the percentage increase of sales of XYZ phones from 2019 to 2020? (Rounded up to 2 decimal places)",
    "options": [
      "122.22 Percent",
      "110.11 Percent",
      "119.19 Percent",
      "121.89 Percent"
    ],
    "correct": 0,
    "answer": "122.22 Percent",
    "solution": "XYZ sales: 2019 = 18, 2020 = 40.\nIncrease = 40 − 18 = 22.\nPercentage increase = 22/18 × 100 ≈ 122.22%.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "Data — Classification of 100 students based on marks (out of 50) obtained in History and Geography:\nSubject | 40 and above | 30 and above | 20 and above | 10 and above | 0 and above\nHistory | 9 | 32 | 80 | 92 | 100\nGeography | 4 | 21 | 66 | 81 | 100\nAverage (Aggregate) | 7 | 27 | 73 | 87 | 100\n\nBased on the table, what is the number of students scoring less than 20% marks in aggregate?",
    "options": [
      "13",
      "11",
      "10",
      "12"
    ],
    "correct": 0,
    "answer": "13",
    "solution": "20% of 50 marks = 10 marks, so count students with aggregate below 10.\nStudents with aggregate 10 and above = 87.\nStudents below 10 = 100 − 87 = 13.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "Data — Gross amount and total cost of a firm (in Rs. crores):\nYear | Total cost | Gross amount\n2016-17 | 3500 | 4000\n2017-18 | 4500 | 5000\n2018-19 | 5500 | 6000\n2019-20 | 6500 | 7500\n\nThe bar chart represents the gross amount and total cost (in Rs. crores) of a firm. In order to make a profit of 25%, what should the gross amount have been (in Rs. crores) in 2019-2020, if the total cost remained the same?",
    "options": [
      "7800",
      "8000",
      "8250",
      "8125"
    ],
    "correct": 3,
    "answer": "8125",
    "solution": "Total cost in 2019-20 = Rs 6500 crores.\nFor a 25% profit, gross amount = 6500 × 125/100.\n= Rs 8125 crores.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 25,
    "question": "Data — Population of six villages in 2020 (total = 100%): A 12%, B 12%, C 32%, D 8%, E 17%, F 18%.\n\nThe population of Village D in 2020 was 10,500. What was the population of village A in 2020?",
    "options": [
      "15,570",
      "15,750",
      "17,500",
      "7,875"
    ],
    "correct": 1,
    "answer": "15,750",
    "solution": "Village D is 8% of the total and had 10,500 people.\n1% = 10500/8 = 1312.5.\nVillage A is 12%, so population = 1312.5 × 12 = 15,750.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "Data — Industrial growth of different countries (in crores of Rs.):\nCountry | Growth\nIndia | 30\nPakistan | 20\nChina | 50\nEngland | 40\nUSA | 60\n\nHow many countries' industrial growth is more than the average industrial growth?",
    "options": [
      "3",
      "4",
      "2",
      "1"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Growth: India 30, Pakistan 20, China 50, England 40, USA 60.\nAverage = (30 + 20 + 50 + 40 + 60)/5 = 200/5 = 40.\nCountries above 40: China and USA, i.e. 2.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "Data — Amount spent on various expenses: Electricity 5000, Entertainment 2000, Education 8000, Rent 20000, Health 15000.\n\nWhat is the central angle corresponding to the sector indicating the expenses incurred on Health?",
    "options": [
      "72°",
      "54°",
      "110°",
      "108°"
    ],
    "correct": 3,
    "answer": "108°",
    "solution": "Total expenses = 5000 + 20000 + 15000 + 8000 + 2000 = 50000.\nHealth expenses = 15000.\nCentral angle = 15000/50000 × 360° = 108°.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "Data — Percentage of students of four departments (each student in only one department) and number of students in five colleges, total number of students = 2080 ('-' = not given):\nCollege | Number of Students | Mechanical | Civil | Computer Science | Applied\nIIT Delhi | 430 | - | 20% | - | 10%\nIIT Kanpur | 350 | 20% | - | 25% | -\nIIT Bombay | - | 20% | 18% | - | 32%\nIIT Madras | - | - | 25% | 18% | 35%\nIIT Guwahati | 400 | 20% | 22% | - | 20%\n\nIf the number of students in IIT Bombay is 20% less than the number of students in IIT Madras, then the number of students in IIT Bombay is:",
    "options": [
      "300",
      "500",
      "200",
      "400"
    ],
    "correct": 3,
    "answer": "400",
    "solution": "Total students in five colleges = 2080.\nDelhi + Kanpur + Guwahati = 430 + 350 + 400 = 1180, so Bombay + Madras = 900.\nLet Madras = x; Bombay = 0.8x, so 1.8x = 900 and x = 500.\nIIT Bombay = 0.8 × 500 = 400.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "Data — Monthly sales of laptops by five companies in a store: A 40%, B 15%, C 8%, D 25%, E 12%.\n\nIf 2,500 laptops were sold by the store in a month, then what is the difference between the number of laptops sold by Company A and that of Company C?",
    "options": [
      "750",
      "650",
      "800",
      "700"
    ],
    "correct": 2,
    "answer": "800",
    "solution": "Total laptops sold = 2500.\nCompany A (40%) = 0.40 × 2500 = 1000.\nCompany C (8%) = 0.08 × 2500 = 200.\nDifference = 1000 − 200 = 800.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 31,
    "question": "Data — Number of candidates who appeared (App), qualified (Qual) and were selected (Sel) in a competitive examination, shown as App/Qual/Sel:\nYear | Delhi | Goa | Karnataka | Maharashtra\n2012 | 8000/850/94 | 7800/810/82 | 7500/720/78 | 8200/680/85\n2013 | 4800/500/48 | 7500/800/65 | 5600/620/85 | 6800/600/70\n2014 | 9500/850/90 | 8800/920/86 | 7000/650/70 | 7500/720/84\n2015 | 9000/800/70 | 7200/850/75 | 8500/950/80 | 5700/485/60\n2016 | 7500/640/82 | 7400/560/70 | 4000/400/48 | 6500/525/65\n\nThe number of candidates selected from Maharashtra during the period under review is approximately what percentage of the number selected from Delhi during this period?",
    "options": [
      "96.79%",
      "92.79%",
      "93.39%",
      "94.79%"
    ],
    "correct": 3,
    "answer": "94.79%",
    "solution": "Selected from Delhi = 94 + 48 + 90 + 70 + 82 = 384.\nSelected from Maharashtra = 85 + 70 + 84 + 60 + 65 = 364.\nRequired percentage = 364/384 × 100 ≈ 94.79%.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "Data — Expenditure in book publishing: Binding 30%, Printing 25%, Paper 20%, Royalty 15%, Miscellaneous 10%.\n\nThe pie-chart shows the expenditure incurred in the preparation of a book by a publisher, under various heads. What is the difference between the angle of the pie chart showing the expenditure incurred on binding and printing?",
    "options": [
      "15°",
      "20°",
      "18°",
      "22°"
    ],
    "correct": 2,
    "answer": "18°",
    "solution": "Binding = 30%, printing = 25%.\nDifference = 5% of 360°.\n= 5 × 3.6° = 18°.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 33,
    "question": "Data — Sales of cycles (in 1000 numbers) from four companies in 2018:\nCompany | Sales\nA | 25\nB | 30\nC | 55\nD | 70\n\nWhat is the average sales of all the companies (in 1000 numbers) for the year 2018?",
    "options": [
      "45,000",
      "34,000",
      "54,000",
      "24,000"
    ],
    "correct": 0,
    "answer": "45,000",
    "solution": "Sales: A = 25000, B = 30000, C = 55000, D = 70000.\nTotal = 180000.\nAverage = 180000/4 = 45,000.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "Data — Number of sweets manufactured by six factories:\nYear | P | Q | R | S | T | U\n1996 | 196 | 145 | 254 | 169 | 291 | 220\n1997 | 172 | 233 | 141 | 125 | 167 | 189\n1998 | 178 | 240 | 150 | 130 | 177 | 192\n1999 | 180 | 260 | 160 | 140 | 188 | 195\n\nWhat is the respective ratio of sweets manufactured by factories P, Q and R together in the year 1998, to the sweets manufactured by factories S, T and U together in the same year?",
    "options": [
      "568 : 499",
      "61 : 72",
      "61 : 42",
      "40 : 51"
    ],
    "correct": 0,
    "answer": "568 : 499",
    "solution": "P + Q + R in 1998 = 178 + 240 + 150 = 568.\nS + T + U in 1998 = 130 + 177 + 192 = 499.\nRatio = 568 : 499.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 35,
    "question": "Data —\nSchool | Total students enrolled | % of enrolled students who opted for Biology | Ratio of male to female students who opted for Biology\nA | 900 | 30% | 7 : 8\nB | 400 | 38% | 9 : 10\nC | 1000 | 24% | 5 : 19\nD | 800 | 18% | 5 : 7\n\nWhat is the ratio of the total number of male students to that of female students who opted for Biology in schools A and D together?",
    "options": [
      "38 : 31",
      "21 : 38",
      "31 : 28",
      "31 : 38"
    ],
    "correct": 3,
    "answer": "31 : 38",
    "solution": "School A: biology students = 30% of 900 = 270; males = 7/15 × 270 = 126; females = 144.\nSchool D: biology students = 18% of 800 = 144; males = 5/12 × 144 = 60; females = 84.\nTotal males = 126 + 60 = 186; total females = 144 + 84 = 228.\nRatio = 186 : 228 = 31 : 38.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "Data — Number of sport bicycles sold by a shopkeeper:\nYear | Sold\n2018 | 223\n2019 | 250\n2020 | 200\n2021 | 145\n2022 | 260\n\nWhat is the percentage of decrease in the sale of sport bicycles in the year 2021 over that in the previous year?",
    "options": [
      "27.0%",
      "26.5%",
      "26.0%",
      "27.5%"
    ],
    "correct": 3,
    "answer": "27.5%",
    "solution": "Bicycle sales: 2020 = 200, 2021 = 145.\nDecrease = 200 − 145 = 55.\nPercentage decrease = 55/200 × 100 = 27.5%.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 37,
    "question": "Data — Production of two toffee flavours (in 1000 packs):\nYear | X | Y\n2017 | 20 | 25\n2018 | 20 | 20\n2019 | 30 | 32\n2020 | 20 | 20\n\nWhat is the difference between the average production of flavour X in 2017 and 2018 and the average production of flavour Y in 2019 and 2020?",
    "options": [
      "6000 packs",
      "6400 packs",
      "7500 packs",
      "7000 packs"
    ],
    "correct": 0,
    "answer": "6000 packs",
    "solution": "Flavour X: 2017 + 2018 = 20000 + 20000 = 40000, average = 20000.\nFlavour Y: 2019 + 2020 = 32000 + 20000 = 52000, average = 26000.\nDifference = 26000 − 20000 = 6000 packs.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 38,
    "question": "Data — Percentage of marks obtained by five students in five subjects (maximum marks in brackets):\nStudent | English (100) | Science (150) | Mathematics (100) | Hindi (100) | Computer (100)\nHitansh | 67 | 70 | 64 | 55 | 75\nAkshara | 75 | 88 | 95 | 60 | 75\nPihu | 69 | 72 | 89 | 64 | 77\nShreya | 71 | 66 | 80 | 68 | 72\nRahul | 59 | 64 | 59 | 67 | 90\n\nWhat is Hitansh overall percentage (rounded up to 2 decimal places) in the examination?",
    "options": [
      "66.2%",
      "64.89%",
      "65.31%",
      "75.11%"
    ],
    "correct": 0,
    "answer": "66.2%",
    "solution": "Hitansh's percentages: 67, 70, 64, 55, 75.\nWeighted by maximum marks: 67 + 105 + 64 + 55 + 75 = 366 out of 550 ≈ 66.55%, which is not an option.\nThe intended reading averages the five subject percentages: (67 + 70 + 64 + 55 + 75)/5 = 331/5.\n= 66.2%.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "Data — Classification of 100 students based on marks obtained in an examination out of 50:\nSubject | 40 and above | 30 and above | 20 and above | 10 and above | 0 and above\nMathematics | 8 | 33 | 90 | 82 | 100\nStatistics | 5 | 22 | 60 | 87 | 100\n\nIf at least 60% marks in Mathematics are required for pursuing higher studies in Mathematics, then how many students will be eligible to pursue higher studies in Mathematics?",
    "options": [
      "33",
      "27",
      "90",
      "10"
    ],
    "correct": 0,
    "answer": "33",
    "solution": "Maximum marks = 50, so 60% = 30 marks are needed in mathematics.\nCount students with 30 or more marks from the data.\nThat count is 33.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 40,
    "question": "Data — Number of students (in thousands) placed in five companies:\nYear | A | G | Y | T | F\n2010 | 9.6 | 10.4 | 9.3 | 9.8 | 8.7\n2011 | 10.4 | 12.6 | 7.2 | 13.8 | 6.2\n2012 | 12.6 | 9.8 | 10.4 | 14.9 | 9.8\n2013 | 16.8 | 15.4 | 11.4 | 16.3 | 11.3\n2014 | 19.3 | 13.4 | 13.4 | 11.8 | 7.8\n2015 | 18.7 | 16.7 | 12.7 | 15.7 | 13.7\n\nWhat is the difference (in thousands) between the students placed in all companies in the year 2014 and 2012?",
    "options": [
      "9000",
      "7800",
      "8200",
      "7500"
    ],
    "correct": 2,
    "answer": "8200",
    "solution": "Placed in 2012 = 12.6 + 9.8 + 10.4 + 14.9 + 9.8 = 57.5 (thousand).\nPlaced in 2014 = 19.3 + 13.4 + 13.4 + 11.8 + 7.8 = 65.7 (thousand).\nDifference = 8.2 thousand = 8200.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "Data — The entire fund that the school gets from different sources is equal to Rs. 10 lakh.\nSource of funds: Government agencies 12%, Internal sources 15%, MGO's 38%, Donation 35%.\nUses of funds: Payment 11%, School maintenance 30%, Reserved 33%, Scholarship 26%.\n\nIf the scholarship has to be paid out of the donation fund, then what is the percentage of the donation fund used for this purpose (rounded off to two decimal places)?",
    "options": [
      "74.29%",
      "72.15%",
      "80.25%",
      "75.25%"
    ],
    "correct": 0,
    "answer": "74.29%",
    "solution": "Donations = 35% of the fund; scholarships = 26% of the fund.\nShare of donation fund used = 26/35 × 100.\n≈ 74.29%.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 42,
    "question": "The following table shows the scores of three attempts of Archery players in a tournament.\nPlayer | Score 1 | Score 2 | Score 3\nAngela | 62.50 | 65.00 | 64.50\nMaria | 69.56 | 70.00 | 67.32\nSareena | 73.81 | 72.50 | 74.20\nPreeti | 71.30 | 75.00 | 77.50\nDeepika | 64.29 | 87.50 | 63.28\n\nThe player scoring the highest average score was declared the best player. Who was the best player?",
    "options": [
      "Angela",
      "Maria",
      "Sareena",
      "Preeti"
    ],
    "correct": 3,
    "answer": "Preeti",
    "solution": "Angela: (62.50 + 65.00 + 64.50)/3 = 64.\nMaria: (69.56 + 70.00 + 67.32)/3 = 68.96.\nSareena: (73.81 + 72.50 + 74.20)/3 = 73.50.\nPreeti: (71.30 + 75 + 77.50)/3 = 74.6.\nDeepika: (64.29 + 87.50 + 63.28)/3 = 71.69.\nHighest average is Preeti.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "Data — The entire fund that the school gets from different sources is equal to Rs. 10 lakh.\nSource of funds in school: NGO's 38% | Donation 35% | Internal Sources 15% | Government agencies 12%\nUses of funds by school: Reserved 33% | School Maintenance 30% | Scholarship 26% | Payment 11%\n\nStudy the given pie chart carefully and answer the following question. What is the difference between the funds (in Rs.) acquired by the school from donations and those from government agencies?",
    "options": [
      "2,30,000",
      "2,50,000",
      "2,80,000",
      "2,40,000"
    ],
    "correct": 0,
    "answer": "2,30,000",
    "solution": "Total fund = Rs 10,00,000.\nDonations (35%) = Rs 3,50,000; government agencies (12%) = Rs 1,20,000.\nDifference = 3,50,000 − 1,20,000 = Rs 2,30,000.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 44,
    "question": "Data — Demand and Production of Washing Machines of Two Companies for January 2022:\nCompany | Demand | Production\nP | 3276 | 1520\nQ | 4550 | 2630\n\nStudy the given bar graph carefully and answer the following question. The demand of Company P is what percentage of the demand of Company Q?",
    "options": [
      "68%",
      "65%",
      "70%",
      "72%"
    ],
    "correct": 3,
    "answer": "72%",
    "solution": "Demand of P = 3276, demand of Q = 4550.\nRequired percentage = 3276/4550 × 100.\n= 72%.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "Data — Sale of Bluetooth earphones on online marketplaces (in lakhs):\nYear | Sales\n2016 | 42\n2017 | 49.7\n2018 | 64.75\n2019 | 73.5\n2020 | 84\n2021 | 94.5\n\nStudy the bar graph carefully and answer the question that follows. Find the approx. percentage increase in the sale of earphones from 2017 to 2020.",
    "options": [
      "69%",
      "57%",
      "78%",
      "71%"
    ],
    "correct": 0,
    "answer": "69%",
    "solution": "Earphone sales: 2017 = 49.7, 2020 = 84.\nIncrease = 84 − 49.7 = 34.3.\nPercentage = 34.3/49.7 × 100 ≈ 69.01% ≈ 69%.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "Data — Number of candidates who appeared (App), qualified (Qual) and were selected (Sel) in a competitive examination:\nYear | Delhi App | Delhi Qual | Delhi Sel | Goa App | Goa Qual | Goa Sel | Karnataka App | Karnataka Qual | Karnataka Sel | Maharashtra App | Maharashtra Qual | Maharashtra Sel\n2012 | 8000 | 850 | 94 | 7800 | 810 | 82 | 7500 | 720 | 78 | 8200 | 680 | 85\n2013 | 4800 | 500 | 48 | 7500 | 800 | 65 | 5600 | 620 | 85 | 6800 | 600 | 70\n2014 | 9500 | 850 | 90 | 8800 | 920 | 86 | 7000 | 650 | 70 | 7800 | 720 | 84\n2015 | 9000 | 800 | 70 | 7200 | 850 | 75 | 5500 | 950 | 80 | 5700 | 485 | 60\n2016 | 7500 | 640 | 82 | 7400 | 560 | 70 | 4800 | 400 | 48 | 6500 | 525 | 65\n\nStudy the given table and answer the question that follows. The table shows the number of candidates who appeared (App), qualified (Qual) and were selected (Sel) in a competitive examination from four states Delhi, Goa, Karnataka, and Maharashtra over the years 2012 to 2016. The percentage of candidates that qualified from Goa over those that appeared from Goa is the highest in the year:",
    "options": [
      "2013",
      "2014",
      "2012",
      "2015"
    ],
    "correct": 3,
    "answer": "2015",
    "solution": "Qualified/appeared from Goa: 2012 = 810/7800 ≈ 10.38%.\n2013 = 800/7500 ≈ 10.67%; 2014 = 920/8800 ≈ 10.45%.\n2015 = 850/7200 ≈ 11.81%.\nHighest is 2015.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "Data — % share in total expenditure on manufacturing toys:\nMaterial cost 15% | Labour cost 12% | Assembling cost 20% | Packaging 25% | Selling Expenses 28%\n\nThe following figure shows the different expenses that are incurred in manufacturing toys. If the total expenditure is Rs 3,00,000, then how much expenditure was incurred on Material Cost and Selling Expenses (in Rs)?",
    "options": [
      "1,20,000",
      "1,15,000",
      "1,29,000",
      "84000"
    ],
    "correct": 2,
    "answer": "1,29,000",
    "solution": "Material cost + selling expenses = 15% + 28% = 43%.\nTotal expenditure = Rs 3,00,000.\nRequired amount = 0.43 × 300000 = Rs 1,29,000.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "Data — Demand and Production of Washing Machines of Five Companies for December:\nCompany | Demand | Production\nP | 5000 | 4600\nQ | 6000 | 3600\nR | 3000 | 2800\nS | 4000 | 4800\nT | 2300 | 2900\n\nStudy the given bar graph carefully and answer the following question. What is the ratio of the number of companies with more demand than production to the number of companies with more production than demand?",
    "options": [
      "3 : 2",
      "4 : 3",
      "3 : 5",
      "2 : 3"
    ],
    "correct": 0,
    "answer": "3 : 2",
    "solution": "Demand exceeds production for P, Q and R: 3 companies.\nProduction exceeds demand for S and T: 2 companies.\nRatio = 3 : 2.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "The following pie chart shows the different coloured dresses worn by 60 students in a college party (sectors of 40%, 30%, 20% and 10%). Study the pie chart and answer the question that follows. The degrees (central angle) for the blue coloured dress (sector which represents 40%) is:",
    "options": [
      "180°",
      "60°",
      "120°",
      "144°"
    ],
    "correct": 3,
    "answer": "144°",
    "solution": "Blue dresses make up 40% of the total.\n1% = 360°/100 = 3.6°.\nCentral angle = 40 × 3.6° = 144°.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "Data — Sales of different products during 2019 (in 1000 number of packs):\nProduct | Sales\nA | 20\nB | 25\nC | 30\nD | 35\nE | 40\n\nStudy the given bar graph and answer the question that follows. A company provides five different products. The sales of these five products (in 1000 number of packs) during 2019 are shown in the bar-graph. What is the approximate ratio of sales of product A to product E in 2019?",
    "options": [
      "1 : 2",
      "1 : 3",
      "2 : 3",
      "2 : 1"
    ],
    "correct": 0,
    "answer": "1 : 2",
    "solution": "Sales of product A in 2019 = 20 thousand.\nSales of product E in 2019 = 40 thousand.\nRatio = 20 : 40 = 1 : 2.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 51,
    "question": "Data — Demand and production of five companies:\nCompany | Demand | Production\nV | 2400 | 1200\nW | 400 | 1600\nX | 2000 | 800\nY | 1200 | 2000\nZ | 2800 | 2400\n\nThe following bar graph represents the demand and production for five companies, V, W, X, Y and Z. On the basis of the bar graph, answer the question. If K% of the production for company X equals the demand for company W, then K equals:",
    "options": [
      "40",
      "45",
      "35",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Production of X = 800; demand of W = 400.\nK% of 800 = 400, so K/100 = 400/800 = 1/2.\nK = 50.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 52,
    "question": "Data — Rainfall (in mm):\nMonth | 2021 | 2022\nJanuary | 35 | 55\nMarch | 25 | 45\nMay | 45 | 75\nJuly | 20 | 35\nSeptember | 15 | 25\nNovember | 35 | 55\n\nThe following bar graph shows the rainfall (in mm) over two years, 2021 and 2022, for the months January, March, May, July, September and November. Which of the following months shows the highest percentage change in rainfall?",
    "options": [
      "January",
      "September",
      "May",
      "March"
    ],
    "correct": 3,
    "answer": "March",
    "solution": "Percentage change = (2022 − 2021)/2021 × 100.\nJanuary: 20/35 × 100 ≈ 57.14%; March: 20/25 × 100 = 80%.\nMay: 30/45 × 100 ≈ 66.67%; July: 15/20 × 100 = 75%.\nSeptember: 10/15 × 100 ≈ 66.67%; November: 20/35 × 100 ≈ 57.14%.\nHighest percentage change is in March.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 53,
    "question": "Quantity of various food items used by a restaurant during 4 months of a year (in kg).\nFood Item | March | April | May | June\nA | 220 | 180 | 270 | 320\nB | 255 | 320 | 390 | 420\nC | 280 | 295 | 280 | 315\nD | 350 | 310 | 250 | 280\nE | 308 | 340 | 350 | 365\n\nWhat is the average quantity of food item C used during all the 4 months together?",
    "options": [
      "303.7 kg",
      "292.5 kg",
      "211.8 kg",
      "253.6 kg"
    ],
    "correct": 1,
    "answer": "292.5 kg",
    "solution": "Food item C over the four periods = 280 + 295 + 280 + 315 = 1170 kg.\nAverage = 1170/4.\n= 292.5 kg.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "Data — Percentage of fruits sold (in kg) by a fruit seller in one month:\nMangoes 22.98% | Grapes 31.07% | Berries 5.76% | Oranges 8.11% | Cherries 8.11% | Pomegranates 22.97%\n\nStudy the given pie-chart and answer the question that follows. The pie-chart displays the percentage of fruits sold (in kg) by a fruit seller in one month. If the total fruits sold by a fruit seller in one month was 50,000 kg, find the approximate difference of the quantity (in kg) of Grapes and that of oranges.",
    "options": [
      "11,480",
      "13,535",
      "21,408",
      "12,4665"
    ],
    "correct": 0,
    "answer": "11,480",
    "solution": "Total fruit sold = 50,000 kg.\nGrapes = 31.07%, oranges = 8.11%; difference = 22.96%.\nRequired quantity = 22.96% × 50000 = 11,480 kg.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 55,
    "question": "Data — Scores in different tests:\nStudent | Test 1 | Test 2 | Test 3\nA | 84 | 71 | 95\nB | 93 | 76 | 101\nC | 99 | 79 | 71\nD | 80 | 90 | 94\nE | 88 | 93 | 90\n\nThe following figure shows the scores of students in three tests organised by a coaching institution. Whose average score is best?",
    "options": [
      "D",
      "C",
      "E",
      "B"
    ],
    "correct": 2,
    "answer": "E",
    "solution": "Totals: A = 84 + 71 + 95 = 250; B = 93 + 76 + 101 = 270.\nC = 99 + 79 + 71 = 249; D = 80 + 90 + 94 = 264.\nE = 88 + 93 + 90 = 271.\nE has the highest total, hence the highest average.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "Data — Class 12 students by section (pie charts):\nAppeared students = 1800; central angles: A 42°, B 50°, C 100°, D 110°, E 58°\nPassed students = 800; A 20%, B 30%, C 25%, D 15%, E 10%\n\nThe following pie charts show the data of the number of appeared and passed students of class 12 in sections A, B, C, D and E. What is the percentage of students who appeared for the exam in section E (correct to one decimal place)?",
    "options": [
      "29.1%",
      "16.8%",
      "18.2%",
      "16.1%"
    ],
    "correct": 3,
    "answer": "16.1%",
    "solution": "Total students appeared = 1800.\nSection E sector = 58°, so appeared from E = 58/360 × 1800 = 290.\nPercentage = 290/1800 × 100 ≈ 16.1%.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "Study the given table carefully and answer the following question.\nThe table shows the percentage of students in four departments - Mechanical, Civil, Computer Science, and Applied - with each student being in only one department. The table also shows the number of students in these four departments in five different colleges, with the total number of students being 2080.\nCollege | Students | Mechanical | Civil | Computer Science | Applied\nIIT Delhi | 430 | – | 20% | – | 10%\nIIT Kanpur | 350 | 20% | – | 25% | –\nIIT Bombay | – | 20% | 18% | – | 32%\nIIT Madras | – | – | 25% | 18% | 35%\nIIT Guwahati | 400 | 20% | 22% | – | 20%\n\nIf the number of students in IIT Bombay is 20% less than the number of students in IIT Madras, then what is the difference between the total number of students who study in the Applied department in these two colleges and that of the students who study in the Civil department in these two colleges?",
    "options": [
      "106",
      "206",
      "116",
      "126"
    ],
    "correct": 0,
    "answer": "106",
    "solution": "Let IIT Madras = 100x; IIT Bombay (20% less) = 80x.\nBombay + Madras = 2080 − (430 + 350 + 400) = 900, so 180x = 900 and x = 5.\nBombay = 400, Madras = 500.\nApplied: 32% of 400 + 35% of 500 = 128 + 175 = 303.\nCivil: 18% of 400 + 25% of 500 = 72 + 125 = 197.\nDifference = 303 − 197 = 106.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 58,
    "question": "Data — Annual expenditure on different items:\nMeal 30% | Medicines 12.5% | Entertainment 10% | Clothes 12.5% | Children's education 25% | Housing Maintenance 10%\n\nThe following pie chart shows the annual expenditure on different items. What is the minimum angle in the given pie chart?",
    "options": [
      "36°",
      "45°",
      "32°",
      "30°"
    ],
    "correct": 0,
    "answer": "36°",
    "solution": "The smaller of housing maintenance and entertainment is 10% of annual expenditure.\n100% corresponds to 360°.\n10% = 360° × 10/100 = 36°.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "Data — No. of mobile sim card owners (in lakhs):\nState | Jio | BSNL | Airtel\nBihar | 20 | 15 | 25\nU.P. | 25 | 20 | 15\nDelhi | 15 | 10 | 20\nPunjab | 10 | 25 | 25\n\nThe number of mobile sim-cards in 4 states/UT are given in the bar diagram. Study the diagram and answer the question. In Delhi, the ratio of BSNL Sim-cards and Airtel Sim-cards sold is:",
    "options": [
      "1 : 2",
      "2 : 1",
      "3 : 2",
      "2 : 3"
    ],
    "correct": 0,
    "answer": "1 : 2",
    "solution": "BSNL SIM cards in Delhi = 10.\nAirtel SIM cards in Delhi = 20.\nRatio = 10 : 20 = 1 : 2.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "Data — Population of seven districts of the National Capital Territory of Delhi:\nA 13% | B 16% | C 8% | D 17% | E 18% | F 13% | G 15%\n\nThe following pie chart shows the population of seven districts of the National Capital Territory of Delhi. If the total population of the seven districts is 150 crore, find the total population of A and D.",
    "options": [
      "45 Crore",
      "46 Crore",
      "40 Crore",
      "42 Crore"
    ],
    "correct": 0,
    "answer": "45 Crore",
    "solution": "Total population of seven districts = 150 crore.\nA = 13% and D = 17%, together 30%.\nA + D = 30% × 150 = 45 crore.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 61,
    "question": "Data — Number of students who opted for different subjects:\nSubject | 2020 | 2021\nEconomics | 75 | 85\nBiology | 100 | 90\nComputer Science | 60 | 65\nPhysical Education | 125 | 110\nGeography | 75 | 75\n\nThe following bar diagram shows the number of students who opted for the different subjects in the year 2020 and 2021. Out of all 5 subjects, what percentage (rounded up to two decimals) of students opted for Biology in 2021?",
    "options": [
      "23.14%",
      "22.34%",
      "21.18%",
      "24.31%"
    ],
    "correct": 2,
    "answer": "21.18%",
    "solution": "Biology students in 2021 = 90.\nAll subjects in 2021 = 85 + 90 + 65 + 110 + 75 = 425.\nPercentage = 90/425 × 100 ≈ 21.18%.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "Data — Percentage growth rate in sales (%):\nYear | Coolers sold | Fans sold\n2018 | 45 | 20\n2019 | 54 | 30\n2020 | 72 | 18\n2021 | 60 | 27\n\nThe following figure shows the percentage growth in units of fans and coolers sold in some years. What is the difference between the averages of the growth rate in coolers and fans?",
    "options": [
      "34",
      "30",
      "32",
      "42"
    ],
    "correct": 0,
    "answer": "34",
    "solution": "Coolers growth total = 60 + 72 + 54 + 45 = 231, average = 231/4.\nFans growth total = 27 + 18 + 30 + 20 = 95, average = 95/4.\nDifference = (231 − 95)/4 = 136/4 = 34.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 63,
    "question": "Data — Production (in mn units):\nMaterial | Company A | Company B | Company C\nJute | 110 | 116 | 111\nCotton | 114 | 120 | 121\nSilk | 110 | 118 | 119\nPolyster | 112 | 109 | 105\nKhadi | 118 | 120 | 125\n\nWhat is the difference between the total production of Cotton and Khadi?\nNote: Ignore negative signs, if any.",
    "options": [
      "10",
      "11",
      "8",
      "7"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Cotton total = 114 + 120 + 121 = 355.\nKhadi total = 118 + 120 + 125 = 363.\nDifference = 363 − 355 = 8.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "Data — Number of boys and girls:\nClass | Boys | Girls\nClass V | 65 | 58\nClass VI | 59 | 57\nClass VII | 60 | 62\nClass VIII | 61 | 59\n\nThe below data gives the number of boys and girls in class V, class VI, class VII and class VIII. Which class has maximum number of students?",
    "options": [
      "VIII",
      "V",
      "VI",
      "VII"
    ],
    "correct": 1,
    "answer": "V",
    "solution": "Class V = 65 + 58 = 123; Class VI = 59 + 57 = 116.\nClass VII = 60 + 62 = 122; Class VIII = 61 + 59 = 120.\nMaximum is Class V.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 65,
    "question": "Study the table given below and answer the question that follows. The table below shows the total number of students studying different subjects in a college and the percentage of boys and girls.\nSubject | Number of students | Percentage of Girls | Percentage of Boys\nHindi | 110 | 60 | 40\nEnglish | 70 | 50 | 50\nPhysics | 50 | 30 | 70\nChemistry | 40 | 80 | 20\nMathematics | 80 | 20 | 80\nComputers | 90 | 40 | 60\n\nWhat is the respective ratio of the number of girls studying English to that of girls studying computers?",
    "options": [
      "22 : 23",
      "33 : 35",
      "36 : 23",
      "35 : 36"
    ],
    "correct": 3,
    "answer": "35 : 36",
    "solution": "Girls studying English = 50% of 70 = 35.\nGirls studying computers = 40% of 90 = 36.\nRatio = 35 : 36.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "Study the given table and answer the question that follows. The table indicates the number of students studying in three disciplines in four different colleges.\nDiscipline | A | B | C | D\nCommerce | 520 | 550 | 515 | 690\nManagement | 212 | 234 | 289 | 390\nAgriculture | 234 | 567 | 456 | 876\n\nWhich college has the minimum number of students in Commerce?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correct": 2,
    "answer": "C",
    "solution": "Commerce students: A = 520, B = 550, C = 515, D = 690.\nThe smallest value is 515.\nSo college C has the fewest.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "Data — Sales of various items in a shop for one day:\nItem | Sale\nOnions | 5\nSugar | 5\nRice | 20\nWheat | 10\n\nThe following bar graph indicates the sales of various items in a shop for one day. Study the bar graph carefully and answer the question that follows. Find the ratio between the sale of wheat and rice and also the ratio between the sale of sugar and onions, respectively.",
    "options": [
      "1 : 2 and 1 : 1",
      "1 : 1 and 2 : 1",
      "2 : 1 and 1 : 2",
      "1 : 1 and 1 : 1"
    ],
    "correct": 0,
    "answer": "1 : 2 and 1 : 1",
    "solution": "Wheat = 10, rice = 20, so wheat : rice = 1 : 2.\nSugar = 5, onions = 5, so sugar : onions = 1 : 1.\nAnswer: 1 : 2 and 1 : 1.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "The following table gives the percentage of marks obtained by seven students in six different subjects in an examination. The number in the brackets gives the maximum marks in each subject.\nStudent | Maths (150) | Chemistry (130) | Physics (120) | Geography (100) | History (60) | Computer Science (40)\nAyush | 90 | 50 | 90 | 60 | 70 | 80\nAman | 100 | 80 | 80 | 40 | 80 | 70\nSajal | 90 | 60 | 70 | 70 | 90 | 70\nRohit | 80 | 65 | 80 | 80 | 60 | 60\nMuskan | 80 | 65 | 85 | 95 | 50 | 90\nTanvi | 70 | 75 | 65 | 85 | 40 | 60\nTarun | 65 | 35 | 50 | 77 | 80 | 80\n\nIf a student secures 80% or more in a subject, the student is considered to have received a distinction in the subject. Who among the students below received a distinction in exactly one of the six subjects?",
    "options": [
      "Rohit",
      "Sajal",
      "Tanvi",
      "Tarun"
    ],
    "correct": 2,
    "answer": "Tanvi",
    "solution": "Distinction = 80% or more in a subject.\nRohit: Maths 80, Physics 80, Geography 80 → 3 distinctions.\nSajal: Maths 90, History 90 → 2 distinctions.\nTarun: History 80, Computer Science 80 → 2 distinctions.\nTanvi: only Geography 85 → exactly 1 distinction.\nAnswer: Tanvi.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "Data — Percentage of money spent by a family on various items during 1999:\nSaving 15% | Food 23% | Clothing 10% | Housing 15% | Education 12% | Transport 5% | Others 20%\n\nThe pie chart given here shows the spending by a family on various items during the year 1999. Study the graph and answer these questions. If the total amount spent during the year 1999 was Rs 46,000, the amount spent on food was:",
    "options": [
      "₹ 10,580",
      "₹ 23,450",
      "₹ 23,000",
      "₹ 2,000"
    ],
    "correct": 0,
    "answer": "₹ 10,580",
    "solution": "Total spent in 1999 = Rs 46,000.\nFood share = 23%.\nFood amount = 46000 × 23/100 = Rs 10,580.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "The following table represents the number of five different types of cars A, B, C, D, and E manufactured by a company over five years. Read the table carefully and answer the question given below:\nYear | A | B | C | D | E\n2018 | 2550 | 2675 | 2400 | 2000 | 450\n2019 | 2600 | 2800 | 2550 | 1900 | 375\n2020 | 2775 | 2600 | 2600 | 2000 | 400\n2021 | 2800 | 2750 | 2500 | 1975 | 475\n2022 | 3000 | 2800 | 2650 | 2100 | 500\n\nWhat is the percentage increment in the production of D-type cars in the year 2022 in comparison to the previous year? (correct up to two decimal places)",
    "options": [
      "6.95%",
      "5.95%",
      "6.13%",
      "6.33%"
    ],
    "correct": 3,
    "answer": "6.33%",
    "solution": "D-type cars: 2021 = 1975, 2022 = 2100.\nIncrease = 125.\nPercentage increase = 125/1975 × 100 ≈ 6.33%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "The following table gives the marks scored by 4 students in 4 unit tests of English. Read the table carefully and answer the question that follows.\nName | Unit Test 1 | Unit Test 2 | Unit Test 3 | Unit Test 4\nRani | 20 | 22 | 23 | 24\nRaju | 22 | 18 | 24 | 20\nRavi | 24 | 22 | 20 | 24\nRekha | 20 | 21 | 22 | 23\n\nWhose average marks are the highest among the 4 students?",
    "options": [
      "Rani",
      "Ravi",
      "Raju",
      "Rekha"
    ],
    "correct": 1,
    "answer": "Ravi",
    "solution": "Rani: (20 + 22 + 23 + 24)/4 = 89/4.\nRavi: (24 + 22 + 24 + 20)/4 = 90/4.\nRaju: (22 + 18 + 24 + 20)/4 = 84/4; Rekha: (20 + 21 + 22 + 23)/4 = 86/4.\nRavi has the highest average.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 72,
    "question": "Data — Marks obtained by a student:\nSubject | Marks\nEnglish | 70\nMaths | 60\nScience | 40\nSocial Studies | 50\nComputers | 80\n\nThe below bar graph shows the marks obtained by a student in an examination. What is the average mark obtained by the student?",
    "options": [
      "50",
      "60",
      "80",
      "30"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Marks in all subjects = 70 + 60 + 40 + 50 + 80 = 300.\nNumber of subjects = 5.\nAverage = 300/5 = 60.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "The data given in the following table shows the number of boys and girls enrolled for different games in an academy over 5 years.\nYear | Basketball Boys | Basketball Girls | Football Boys | Football Girls | Cricket Boys | Cricket Girls\n2018 | 46 | 34 | 42 | 37 | 45 | 35\n2019 | 40 | 41 | 44 | 34 | 42 | 32\n2020 | 43 | 40 | 40 | 32 | 38 | 36\n2021 | 37 | 44 | 43 | 25 | 34 | 28\n2022 | 34 | 41 | 41 | 32 | 41 | 39\n\nIn which year did the academy have the highest enrollment?",
    "options": [
      "2019",
      "2022",
      "2020",
      "2018"
    ],
    "correct": 3,
    "answer": "2018",
    "solution": "2018: 46 + 34 + 42 + 37 + 45 + 35 = 239.\n2019: 40 + 41 + 44 + 34 + 42 + 32 = 233.\n2020: 43 + 40 + 40 + 32 + 38 + 36 = 229.\n2021: 37 + 44 + 43 + 25 + 34 + 28 = 211.\n2022: 34 + 41 + 41 + 32 + 41 + 39 = 228.\nHighest enrolment is in 2018.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "Study the given table and answer the question that follows. The table shows the percentage of female employees in various departments of a company.\nDepartment | Percentage of Female Employees\nProduction | 55\nR & D | 60\nPurchase | 40\nAccounts | 10\nAdministration | 50\nTotal | 41.51\n\nIf accounts department has 198 and R & D has 100 male employees, then the total number of female employees in these two departments will be:",
    "options": [
      "144",
      "185",
      "168",
      "172"
    ],
    "correct": 3,
    "answer": "172",
    "solution": "Accounts: females 10%, males 90% = 198, so females = 198/90 × 10 = 22.\nR&D: females 60%, males 40% = 100, so females = 100/40 × 60 = 150.\nTotal females = 22 + 150 = 172.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "The given table shows the number of berths reserved in trains A, B, and C on a particular day under different classes. Study the given table and answer the question that follows.\nTrain | AC-1st class (capacity 200) | AC-sleeper (capacity 200) | AC-chair car (capacity 400) | First class (capacity 300) | 2nd class (capacity 500)\nA | 186 | 201 | 3013 | 282 | 487\nB | 190 | 183 | 348 | 215 | 414\nC | 198 | 191 | 364 | 291 | 484\n\nHow many berths in all the classes together are vacant in Trains B and C?",
    "options": [
      "534",
      "612",
      "322",
      "278"
    ],
    "correct": 2,
    "answer": "322",
    "solution": "Capacity of each train = 200 + 200 + 400 + 300 + 500 = 1600.\nTrain B passengers = 190 + 183 + 348 + 215 + 414 = 1350, vacant = 250.\nTrain C passengers = 198 + 191 + 364 + 291 + 484 = 1528, vacant = 72.\nTotal vacant seats = 250 + 72 = 322.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "Data — Percentage distribution of different fruits in a market:\nMango 25% | Watermelon 20% | Orange 15% | Apple 10% | Muskmelon 5% | Others 25%\n\nThe following pie-chart shows the percentage distribution of different fruits in a market. There are 15,000 kg of oranges in the market. Find the quantity of muskmelon and watermelon together.",
    "options": [
      "25,000 kg",
      "5,000 kg",
      "20,000 kg",
      "10,000 kg"
    ],
    "correct": 0,
    "answer": "25,000 kg",
    "solution": "Oranges = 15% = 15000 kg, so 1% = 1000 kg.\nMuskmelon + watermelon = 20% + 5% = 25%.\nQuantity = 25 × 1000 = 25,000 kg.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "The following table represents the number of candidates who appeared (A) and passed (P) in a screening test over four years from four different states. Read the table carefully and answer the question given below.\nYear | Assam A | Assam P | Bihar A | Bihar P | Kerala A | Kerala P | Uttar Pradesh A | Uttar Pradesh P\n2019 | 2500 | 1400 | 4200 | 3200 | 2800 | 2200 | 4500 | 3600\n2020 | 2700 | 1500 | 4500 | 3400 | 3000 | 2400 | 4600 | 3700\n2021 | 2900 | 1800 | 4700 | 3800 | 3400 | 2500 | 4800 | 3800\n2022 | 3000 | 1900 | 5000 | 3900 | 3500 | 2600 | 5200 | 4100\n\nWhat is the average number of appearing candidates in the screening test from all four states in the year 2021?",
    "options": [
      "4000",
      "3900",
      "3850",
      "3950"
    ],
    "correct": 3,
    "answer": "3950",
    "solution": "Appeared in 2021 from four states = 2900 + 4700 + 3400 + 4800 = 15800.\nAverage = 15800/4.\n= 3950.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "Data — Modes of transport used by different employees in a university:\nTrain 36% | Bus 20% | Car 21% | Two Wheeler 15% | Metro 8%\n\nPie chart represents the modes of transport used by different employees in a university. The central angle of the sector for officers using two-wheelers is:",
    "options": [
      "72°",
      "46°",
      "36°",
      "54°"
    ],
    "correct": 3,
    "answer": "54°",
    "solution": "Two-wheeler users = 15%.\n1% = 3.6°.\nCentral angle = 15 × 3.6° = 54°.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 79,
    "question": "Study the given pie-chart and answer the question that follows. Percentage-wise distribution of teachers in six different subjects (English, Sanskrit, Hindi, Mathematics, Biology, Social Studies) in a school is given in the pie-chart. The total number of teachers is 600. The ratio of male to female teachers is 3 : 1. What is the total number of male teachers in the school?",
    "options": [
      "500",
      "420",
      "450",
      "400"
    ],
    "correct": 2,
    "answer": "450",
    "solution": "Total teachers = 600.\nMale : female = 3 : 1, so males are 3/4 of the total.\nMale teachers = 600 × 3/4 = 450.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "The data of production (in million) of three types of medicines by three different companies is given below.\nCompany | P | Q | R\nA | 1.125 | 2.220 | 2.100\nB | 2.225 | 1.175 | 2.500\nC | 1.550 | 1.750 | 1.950\n\nWhich of the following gives the minimum production of a medicine by any company?",
    "options": [
      "Medicine P, Company A",
      "Medicine Q, Company C",
      "Medicine P, Company C",
      "Medicine Q, Company B"
    ],
    "correct": 0,
    "answer": "Medicine P, Company A",
    "solution": "Find the lowest production value in the data.\nThe minimum is 1.125 mn, for medicine P.\nMedicine P belongs to company A.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "Data — Number of students admitted (in thousands):\nSchool | Students\nA | 40\nB | 60\nC | 35\nD | 50\nE | 45\n\nThe graph shows the number of students (in thousands) admitted to five schools A, B, C, D and E. The ratio between the total number of students admitted in schools B and D to the total number of students admitted in schools A, C and E is:",
    "options": [
      "11 : 10",
      "10 : 11",
      "12 : 11",
      "11 : 12"
    ],
    "correct": 3,
    "answer": "11 : 12",
    "solution": "Schools B and D = 60 + 50 = 110.\nSchools A, C and E = 40 + 35 + 45 = 120.\nRatio = 110 : 120 = 11 : 12.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "Data — Number of cars sold:\nMonth | Cars sold\nApril | 600\nMay | 700\nJune | 700\nJuly | 500\nAugust | 450\nSeptember | 800\n\nBar graph showing the number of cars sold by a reputed company during different months of the year. Look at the following bar graph and answer the question that follows: In which month was the sale highest and what percent of the total sale of 6 months was it?",
    "options": [
      "September 21.3% nearly",
      "September 18.7% nearly",
      "July 21.3% nearly",
      "May 18.7% nearly"
    ],
    "correct": 0,
    "answer": "September 21.3% nearly",
    "solution": "Total sales of 6 months = 600 + 700 + 700 + 500 + 450 + 800 = 3750.\nHighest sale is September = 800.\nShare = 800/3750 × 100 ≈ 21.33%.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "The number of various types of vehicles (in thousands) in three cities is given below.\nCity | B | C | K\nCar | 4.5 | 3.0 | 3.0\nBus | 2.5 | 3.0 | 4.5\nTruck | 3.4 | 3.5 | 3.5\nBike | 3.2 | 3.3 | 3.4\n\nWhich type of vehicle is the maximum number combining the three cities?",
    "options": [
      "Truck",
      "Car",
      "Bus",
      "Bike"
    ],
    "correct": 1,
    "answer": "Car",
    "solution": "Add each vehicle type over the three cities.\nCar = 4.5 + 3.0 + 3.0 = 10.5\nBus = 2.5 + 3.0 + 4.5 = 10\nTruck = 3.4 + 3.5 + 3.5 = 10.4\nBike = 3.2 + 3.3 + 3.4 = 9.9\nThe largest total is Car (10.5).",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 84,
    "question": "Data — Cars rejected and percentage of cars accepted by quality control, out of the total cars assembled by each machine:\nMachine | Number of cars rejected | Percentage of acceptance of cars\nA | 840 | 86\nB | 600 | 90\nC | 550 | 90\nD | 1000 | 80\n\nHow many cars assembled by machine C were accepted?",
    "options": [
      "5400",
      "7560",
      "4950",
      "5160"
    ],
    "correct": 2,
    "answer": "4950",
    "solution": "Machine C accepts 90%, so it rejects 10% of its cars.\n10% of total = 550, so total = 550 × 10 = 5500\nAccepted = 90% of 5500 = 4950",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "Data — Total number of students in different standards of a school:\nStandard | Number of students\nV | 65\nVI | 75\nVII | 95\nVIII | 85\nIX | 80\nX | 60\n\nThe number of students in the Xth standard is what percent less than the number of students in the VIIth standard? (correct up to two decimal places).",
    "options": [
      "36.84%",
      "58.33%",
      "28.33%",
      "46.84%"
    ],
    "correct": 0,
    "answer": "36.84%",
    "solution": "Students in VIIth standard = 95, in Xth standard = 60\nDifference = 95 − 60 = 35\nRequired % = 35/95 × 100 = 36.84%",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "Data — Percentage distribution of population of six states in 2020 (pie chart):\nState | % of total population\nA | 19\nB | 18\nC | 19\nD | 13\nE | 14\nF | 17\n\nPercentage of the population employed in government jobs:\nState | % of population doing government jobs\nA | 42\nB | 32\nC | 12\nD | 30\nE | 28\nF | 35\n\nWhat is the ratio of the population doing government jobs in state E to the population doing government jobs in state A?",
    "options": [
      "23 : 96",
      "13 : 37",
      "28 : 57",
      "29 : 39"
    ],
    "correct": 2,
    "answer": "28 : 57",
    "solution": "Government-job population of state E = 14 × 28\nGovernment-job population of state A = 19 × 42\nRatio = (14 × 28) : (19 × 42) = 392 : 798\nDivide by 14: 28 : 57",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "Data — Number of students who went abroad during 1994-1998:\nYear / State | 1994 | 1995 | 1996 | 1997 | 1998\nMaharashtra | 723 | 840 | 900 | 920 | 925\nKerala | 1035 | 940 | 1200 | 1400 | 1500\nKarnataka | 750 | 600 | 830 | 575 | 900\nWest Bengal | 500 | 550 | 450 | 600 | 525\nDelhi | 1500 | 1625 | 1700 | 1475 | 1800\nAndhra Pradesh | 800 | 840 | 875 | 925 | 785\nTotal | 5308 | 5395 | 5955 | 5895 | 6435\n\nFrom which state/U.T. did the least number of students go abroad over the years among the given States/U.T.s?",
    "options": [
      "Maharashtra",
      "Karnataka",
      "Kerala",
      "West Bengal"
    ],
    "correct": 3,
    "answer": "West Bengal",
    "solution": "Total over the years for each state:\nMaharashtra = 723 + 840 + 900 + 920 + 925 = 4308\nKarnataka = 750 + 600 + 830 + 575 + 900 = 3655\nKerala = 1035 + 940 + 1200 + 1400 + 1500 = 6075\nWest Bengal = 500 + 550 + 450 + 600 + 525 = 2625\nThe smallest total is West Bengal.",
    "exam": "CHSL - 04 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "Data — Cost of construction of a house (pie chart, in degrees):\nItem | Central angle\nTimber | 36°\nLabour | 90°\nCement | 72°\nBricks | 54°\nSteel | 54°\nSupervision | 54°\n\nWhat is the average expenditure on timber, supervision, and cement?",
    "options": [
      "20%",
      "21%",
      "10%",
      "15%"
    ],
    "correct": 3,
    "answer": "15%",
    "solution": "Angles: timber 36°, supervision 54°, cement 72°; sum = 162°\nAverage angle = 162°/3 = 54°\nAs a percentage of the whole = 54/360 × 100 = 15%",
    "exam": "CHSL - 04 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 89,
    "question": "Data — Number of students in three streams in different colleges:\nCollege | Science | Arts | Commerce\n1 | 1550 | 1900 | 2200\n2 | 1800 | 1700 | 2400\n3 | 1630 | 1850 | 2250\n4 | 1700 | 1250 | 3250\n\nThe difference between the average number of students per college in commerce and the average number of students per stream in college 2 (Correct to 2 decimal places) is:",
    "options": [
      "558.33",
      "819.67",
      "891.67",
      "981.67"
    ],
    "correct": 0,
    "answer": "558.33",
    "solution": "Commerce students in the four colleges = 2200 + 2400 + 2250 + 3250 = 10100\nAverage per college = 10100/4 = 2525\nCollege 2 students over three streams = 1800 + 1700 + 2400 = 5900\nAverage per stream = 5900/3 = 1966.67\nDifference = 2525 − 1966.67 = 558.33",
    "exam": "CHSL - 04 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "Data — Population of four areas and the percentage of males, females and children among them:\nArea | Population | Males | Females | Children\nP | 10,000 | 40% | 40% | 20%\nQ | 20,000 | 30% | 40% | 30%\nR | 16,000 | 50% | 30% | 20%\nS | 18,000 | 45% | 35% | 20%\n\nWhat is the total number of children in areas P and Q together?",
    "options": [
      "7000",
      "9000",
      "6000",
      "8000"
    ],
    "correct": 3,
    "answer": "8000",
    "solution": "Children in P = 20% of 10000 = 2000\nChildren in Q = 30% of 20000 = 6000\nTotal = 2000 + 6000 = 8000",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "Data — Amount spent on different expenditures (pie chart):\nHead | Amount\nHealth | 5250\nClothing | 6125\nTravelling | 7525\nFood | 6475\nRent | 4200\nEducation | 5425\n\nWhat is the central angle corresponding to the expenditure spent on Education?",
    "options": [
      "55.8°",
      "55.02°",
      "52°",
      "42°"
    ],
    "correct": 0,
    "answer": "55.8°",
    "solution": "Total expenditure = 5250 + 6125 + 7525 + 6475 + 4200 + 5425 = 35000\nEducation = 5425\nCentral angle = 5425/35000 × 360 = 55.8°",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 92,
    "question": "Data — Number of candidates (in thousands) appearing for civil service (CS) and engineering service (ES) examinations in the USA:\nYear | CS: total candidates appeared | CS: graduates out of total appeared (%) | ES: total candidates appeared | ES: graduates out of total appeared (%)\n2020 | 75 | 60 | 89 | 57\n2021 | 110 | 64 | 118 | 65\n2022 | 120 | 80 | 135 | 78\n\nWhat is the total number of graduates who appeared for both CS and ES together in the year 2022?",
    "options": [
      "2,01,000",
      "2,01,100",
      "2,01,300",
      "2,01,200"
    ],
    "correct": 2,
    "answer": "2,01,300",
    "solution": "Graduates appearing in CS in 2022 = 80% of 120000 = 96000\nGraduates appearing in ES in 2022 = 78% of 135000 = 105300\nTotal = 96000 + 105300 = 201300",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "Data — Export of apples (in lakhs of rupees):\nYear | Export\n2002 | 5.2\n2003 | 6.5\n2004 | 7.8\n2005 | 9.9\n2006 | 10.8\n2007 | 9.5\n2008 | 11.4\n\nIn which year was there maximum percentage increase in the export of apples to that of the previous years?",
    "options": [
      "2003",
      "2005",
      "2006",
      "2008"
    ],
    "correct": 1,
    "answer": "2005",
    "solution": "Percentage increase over the previous year:\n2003: (6.5 − 5.2)/5.2 × 100 = 25%\n2004: (7.8 − 6.5)/6.5 × 100 = 20%\n2005: (9.9 − 7.8)/7.8 × 100 = 26.92%\n2006: (10.8 − 9.9)/9.9 × 100 = 9.09%; 2007: (9.5 − 10.8)/10.8 × 100 = −12.03%; 2008: (11.4 − 9.5)/9.5 × 100 = 20%\nThe maximum is in 2005.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 94,
    "question": "Data — Year-wise outlay (in lakhs of rupees) in a 4-year plan (2018-2022) of a state:\nYear | Health | Housing | Transport | Education\n2018-2019 | 6200 | 6500 | 7100 | 8000\n2019-2020 | 7000 | 6600 | 7200 | 8100\n2020-2021 | 7300 | 6800 | 7400 | 8200\n2021-2022 | 7400 | 7000 | 7500 | 8400\n\nWhat was the percentage increase during 2020-2021 over 2018-2019 in Education outley?",
    "options": [
      "2.8%",
      "3.2%",
      "2.0%",
      "2.5%"
    ],
    "correct": 3,
    "answer": "2.5%",
    "solution": "Outlay on education in 2018-19 = 8000\nOutlay on education in 2020-21 = 8200\nIncrease = 200\nRequired % = 200/8000 × 100 = 2.5%",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "Data — Darjeeling gets tourists from two countries A and B. Total number of tourists in the first six months = 60000.\nPercentage distribution of tourists by month (pie chart):\nMonth | % of total | Ratio (A : B)\nJan | 5% | 5 : 7\nFeb | 10% | 6 : 7\nMar | 20% | 3 : 2\nApril | 25% | 8 : 7\nMay | 30% | 4 : 5\nJune | 10% | 3 : 4\n\nFind the ratio of tourists from the country A coming in during March and April.",
    "options": [
      "4 : 7",
      "3 : 7",
      "7 : 10",
      "9 : 10"
    ],
    "correct": 3,
    "answer": "9 : 10",
    "solution": "Tourists in March = 20% of 60000 = 12000\nCountry A in March (A : B = 3 : 2) = 3/5 × 12000 = 7200\nTourists in April = 25% of 60000 = 15000\nCountry A in April (A : B = 8 : 7) = 8/15 × 15000 = 8000\nRatio = 7200 : 8000 = 9 : 10",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "Data — Number of mobile phones sold by four stores in four years:\nStores | 2012 | 2013 | 2014 | 2015\nP | 178 | 183 | 205 | 225\nQ | 133 | 198 | 220 | 235\nR | 284 | 250 | 220 | 198\nS | 225 | 243 | 199 | 205\n\nFind the difference between the number of mobile phones sold by store Q in 2013 and store S in 2015.",
    "options": [
      "12",
      "7",
      "10",
      "8"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Phones sold by store Q in 2013 = 198\nPhones sold by store S in 2015 = 205\nDifference = 205 − 198 = 7",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 97,
    "question": "Data — Production of jute fabric (in lakh metre) by two companies P and Q during 2001 to 2005:\nYear | Company P | Company Q\n2001 | 100 | 96\n2002 | 120 | 130\n2003 | 108 | 100\n2004 | 190 | 180\n2005 | 240 | 275\n\nIn which year/years, did Company Q produce more fabric than Company P?",
    "options": [
      "2002",
      "2005",
      "2003, 2005",
      "2002, 2005"
    ],
    "correct": 3,
    "answer": "2002, 2005",
    "solution": "Compare Q's production with P's each year.\n2002: Q = 130 > P = 120\n2005: Q = 275 > P = 240\nIn the other years Q does not exceed P, so the years are 2002 and 2005.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "Data — Number of girls and boys studying in class 5 in four schools:\nSchool | Girls | Boys\nP | 350 | 280\nQ | 260 | 365\nR | 153 | 250\nS | 165 | 195\n\nWhat is the difference between the total number of boys studying in schools P and Q together and the total number of girls in the same schools together?",
    "options": [
      "36",
      "45",
      "40",
      "35"
    ],
    "correct": 3,
    "answer": "35",
    "solution": "Boys in schools P and Q = 280 + 365 = 645\nGirls in schools P and Q = 350 + 260 = 610\nDifference = 645 − 610 = 35",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 99,
    "question": "Data — Total estimated yearly expenses: 300000. Distribution (pie chart):\nHead | % of expenses\nFood items | 25%\nTravel | 8%\nEducation | 17%\nRent | 20%\nSavings | 20%\nOthers | 10%\n\nHow much percent is more expense on rent than the expense on others?",
    "options": [
      "10%",
      "150%",
      "50%",
      "100%"
    ],
    "correct": 3,
    "answer": "100%",
    "solution": "Total yearly expenses = Rs 300000\nRent = 20% of 300000 = Rs 60000\nOthers = 10% of 300000 = Rs 30000\nRent exceeds others by (60000 − 30000)/30000 × 100 = 100%",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 100,
    "question": "Data — Number of different types of batteries sold by a company (numbers in hundreds):\nType of battery/Year | 7AH | 32AH | 35AH | 55AH\n2018 | 20 | 30 | 40 | 50\n2019 | 40 | 35 | 45 | 45\n2020 | 50 | 40 | 40 | 40\n2021 | 40 | 50 | 50 | 45\n2022 | 45 | 45 | 35 | 55\n\nWhat is the difference in the number of 7AH batteries sold in 2021 and 2022?",
    "options": [
      "200",
      "400",
      "300",
      "500"
    ],
    "correct": 3,
    "answer": "500",
    "solution": "Figures are in hundreds.\n7AH sold in 2021 = 40 × 100 = 4000.\n7AH sold in 2022 = 45 × 100 = 4500.\nDifference = 4500 − 4000 = 500.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "Data — Spending of a state on various sports during a particular year (pie chart):\nSport | %\nCricket | 20%\nTennis | 15%\nFootball | 10%\nBasketball | 12%\nHockey | 13%\nOthers | 30%\n\nIf the total amount spent on sports during the year was Rs. 75,00,000 then how much (in Rs.) was spent on cricket and hockey together?",
    "options": [
      "₹18,75,000",
      "₹26,80,000",
      "₹24,75,000",
      "₹21,55,000"
    ],
    "correct": 2,
    "answer": "₹24,75,000",
    "solution": "Total spent on sports = Rs 75,00,000\nCricket = 20% of 7500000 = 1500000\nHockey = 13% of 7500000 = 975000\nTogether = 1500000 + 975000 = Rs 24,75,000",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "Data — Earnings of different firms (in ₹ crore) in different years:\nYear/Firm | 2012 | 2013 | 2014 | 2015 | 2016\nP | 50 | 45 | 49 | 56 | 57\nQ | 46 | 48 | 50 | 55 | 62\nR | 70 | 65 | 63 | 68 | 73\nS | 38 | 47 | 56 | 60 | 69\n\nThe earning (in crore Rs) of which firm was highest in the year 2015?",
    "options": [
      "P",
      "S",
      "R",
      "Q"
    ],
    "correct": 2,
    "answer": "R",
    "solution": "Earnings in 2015 (Rs crore): P = 56, Q = 55, R = 68, S = 60\nThe highest is 68, which belongs to firm R.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "Data — Expenditure of a family on different items and their savings in 2021 (pie chart):\nItem | %\nSaving | 15%\nTransport | 5%\nEducation of children | 12%\nHousing | 15%\nClothing | 10%\nFood | 23%\nOther | 20%\n\nIf the total income of the family was Rs 1,00,000, how much money (in Rs) was spent on the education of the children?",
    "options": [
      "12,500",
      "12,000",
      "13,500",
      "13,000"
    ],
    "correct": 1,
    "answer": "12,000",
    "solution": "Total income = Rs 1,00,000\nShare on children's education = 12%\nAmount = 100000 × 12/100 = Rs 12,000",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "Data — Percentage of students passing out of four colleges over four years:\nYears | College A | College B | College C | College D\n2019 | 68 | 78 | 56 | 78\n2020 | 72 | 86 | 78 | 82\n2021 | 78 | 91 | 82 | 85\n2022 | 80 | 87 | 84 | 87\n\nIn which college is the average percentage of passing students over the given four years the least?",
    "options": [
      "College D",
      "College C",
      "College B",
      "College A"
    ],
    "correct": 3,
    "answer": "College A",
    "solution": "Each college's average over four years is lowest when its total is lowest.\nA = 68 + 72 + 78 + 80 = 298\nB = 78 + 86 + 91 + 87 = 342\nC = 56 + 78 + 82 + 84 = 300\nD = 78 + 82 + 85 + 87 = 332\nThe minimum total (hence average) is College A.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 105,
    "question": "Data — Number of boy and girl students in sections B and E (from a bar chart):\nSection | Boys | Girls\nB | 30 | 35\nE | 60 | 55\n\nThe number of boy students in section B is approximately what percentage of the number of girl students in section E?",
    "options": [
      "25%",
      "55%",
      "45%",
      "15%"
    ],
    "correct": 1,
    "answer": "55%",
    "solution": "Boys in section B = 30\nGirls in section E = 55\nRequired % = 30/55 × 100 = 54.54% ≈ 55%",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 106,
    "question": "Data — Consumption of food grains per day (in grams):\nYear | Rice | Wheat | Coarse grains | Pulses\n1960-62 | 161 | 62 | 131 | 61\n1970-72 | 197 | 81 | 116 | 64\n1980-82 | 187 | 116 | 103 | 46\n1990-92 | 189 | 124 | 101 | 44\n2000-02 | 201 | 137 | 86 | 64\n\nFor which food grain consumption was there a successive increase over the given set of years?",
    "options": [
      "Rice",
      "Pulses",
      "Coarse grains",
      "Wheat"
    ],
    "correct": 3,
    "answer": "Wheat",
    "solution": "Wheat consumption over the periods: 62, 81, 116, 124, 137\nEach value is larger than the previous one.\nRice (197 → 187), coarse grains (131 → 116) and pulses (64 → 46) each fall at some point.\nSo only wheat shows a successive increase.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 107,
    "question": "Data — Number of employees in five organizations A, B, C, D and E in different departments:\nDept | A | B | C | D | E\nHR | 1050 | 1015 | 976 | 888 | 1004\nFinance | 1017 | 960 | 786 | 1025 | 963\nMarketing | 1382 | 1384 | 1275 | 1300 | 1290\nProduction | 1542 | 1545 | 1550 | 1570 | 1580\nAccounts | 786 | 745 | 801 | 800 | 735\nLegal | 48 | 54 | 36 | 30 | 53\nTotal | 5825 | 5703 | 5424 | 5613 | 5625\n\nWhich organisation has minimum number of employees?",
    "options": [
      "C",
      "B",
      "D",
      "E"
    ],
    "correct": 0,
    "answer": "C",
    "solution": "Total employees in each organization:\nA = 5825, B = 5703, C = 976 + 786 + 1275 + 1550 + 801 + 36 = 5424, D = 5613, E = 5625\nThe smallest total is 5424, so organization C has the minimum.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 108,
    "question": "Data — Sales of different items in a stationery shop (in thousands):\nItem | 2020 | 2021\nPen | 15 | 18\nPencil | 16 | 21\nNotebook | 25 | 35\nPages | 20 | 26\nErasers | 18 | 24\nCharts | 27 | 37\nGeometry | 32 | 44\n\nWhich product recorded the highest percentage change from 2020 to 2021?",
    "options": [
      "Geometry",
      "Notebook",
      "Charts",
      "Pages"
    ],
    "correct": 1,
    "answer": "Notebook",
    "solution": "Percentage change from 2020 to 2021:\nGeometry: (44 − 32)/32 × 100 = 37.5%\nNotebook: (35 − 25)/25 × 100 = 40%\nCharts: (37 − 27)/27 × 100 = 37.04%\nPages: (26 − 20)/20 × 100 = 30%\nThe highest change is for Notebook.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "Data — Country-wise global exports (pie chart, central angles). Total export = Rs. 14400 billion.\nCountry | Central angle\nUSA | 96°\nIndia | 55°\nUK | 125°\nAustralia | 75°\nSpain | 9°\n\nBy how much does the value of the exports of the UK exceed that of Australia (in billion Rs)?",
    "options": [
      "1,500",
      "2,000",
      "1,440",
      "2,550"
    ],
    "correct": 1,
    "answer": "2,000",
    "solution": "Total exports = Rs 14400 billion (360°)\nUK = 14400 × 125/360 = Rs 5000 billion\nAustralia = 14400 × 75/360 = Rs 3000 billion\nDifference = 5000 − 3000 = Rs 2000 billion",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "Data — Number of pages printed by four printers in three days:\nDays | A | B | C | D\nFriday | 350 | 451 | 412 | 206\nSaturday | 420 | 325 | 365 | 251\nSunday | 238 | 198 | 258 | 326\n\nWhat is the respective ratio between total number of pages printed by printer D on Friday and Sunday together and total number of pages printed by printer A on Friday and Saturday together?",
    "options": [
      "34 : 51",
      "38 : 55",
      "51 : 34",
      "55 : 38"
    ],
    "correct": 1,
    "answer": "38 : 55",
    "solution": "Printer D on Friday and Sunday = 206 + 326 = 532\nPrinter A on Friday and Saturday = 350 + 420 = 770\nRatio = 532 : 770; divide by 14 to get 38 : 55",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 111,
    "question": "Data — Number of hours spent by a child on different activities in a working day:\nActivity | Hours\nSchool | 8\nPlay | 3\nSleep | 8\nEat | 2\nMusic | 3\nTotal | 24\n\nHow much percent of time did he spend in sleep?",
    "options": [
      "48.11%",
      "33.33%",
      "37.22%",
      "41.12%"
    ],
    "correct": 1,
    "answer": "33.33%",
    "solution": "Sleep time in a working day = 8 hours\nWhole day = 24 hours\nRequired % = 8/24 × 100 = 33.33%",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 112,
    "question": "Data — Total population, number of males and number of females of four villages (Total population = Males + Females + Children):\nVillage | Total population | Males | Females\nA | 1500 | 820 | 400\nB | 1600 | 1040 | 220\nC | 1400 | 760 | 420\nD | 1000 | 580 | 300\n\nFind the total number of children in the four villages.",
    "options": [
      "990",
      "940",
      "960",
      "760"
    ],
    "correct": 2,
    "answer": "960",
    "solution": "Children = total population − (males + females)\nA = 1500 − (820 + 400) = 280\nB = 1600 − (1040 + 220) = 340\nC = 1400 − (760 + 420) = 220\nD = 1000 − (580 + 300) = 120\nTotal = 280 + 340 + 220 + 120 = 960",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "Data — Marks of 4 students (all marks out of 100):\nStudent | Hindi | English | Social Science | Science | Mathematics | Computer\nKavita | 84 | 82 | 74 | 90 | 94 | 90\nAnuradha | 62 | 74 | 70 | 60 | 80 | 55\nAnchal | 56 | 60 | 64 | 55 | 68 | 62\nRavina | 80 | 78 | 84 | 70 | 85 | 70\n\nTaking all the six subjects together, approximately how much total percentage has been scored by Ravina?",
    "options": [
      "74%",
      "71%",
      "75%",
      "78%"
    ],
    "correct": 3,
    "answer": "78%",
    "solution": "Maximum marks in six subjects = 600\nRavina's total = 80 + 78 + 84 + 70 + 85 + 70 = 467\nPercentage = 467/600 × 100 = 77.83% ≈ 78%",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "Data — Percentage of money spent on various sports for one year (pie chart):\nSport | %\nFootball | 15%\nHockey | 20%\nCricket | 20%\nBasket Ball | 12.5%\nGolf | 12.5%\nTennis | 12%\nOthers | 8%\n\nIf the total amount spent on sports during the year was Rs. 1,50,00,000, then the amount spent on Cricket and hockey together was:",
    "options": [
      "Rs 60,00,000",
      "Rs 75,00,000",
      "Rs 50,00,000",
      "Rs 37,50,000"
    ],
    "correct": 0,
    "answer": "Rs 60,00,000",
    "solution": "Total spent on sports = Rs 1,50,00,000\nCricket + hockey share = 20% + 20% = 40%\nAmount = 15000000 × 40/100 = Rs 60,00,000",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "Data — Percentage of magazine users in five cities of India (pie chart):\nCity | %\nAgra | 20%\nBhopal | 35%\nGwalior | 15%\nLucknow | 12%\nSurat | 18%\n\nWhat is the central angle made by Bhopal city in the pie chart?",
    "options": [
      "128°",
      "126°",
      "122°",
      "124°"
    ],
    "correct": 1,
    "answer": "126°",
    "solution": "Magazine users in Bhopal = 35% of all users\n100% corresponds to 360°\nCentral angle = 35/100 × 360 = 126°",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "Data — Survey report on the favourite games of a group of young people (pie chart):\nGame | %\nFootball | 30%\nCricket | 36%\nHockey | 12%\nVolleyball | 17%\nOthers | 5%\n\nIf a total of 4980 people were surveyed, then what is the central angle produced by the sector indicating football?",
    "options": [
      "108°",
      "105°",
      "100°",
      "90°"
    ],
    "correct": 0,
    "answer": "108°",
    "solution": "People surveyed = 4980\nFootball players = 30% of 4980 = 1494\nCentral angle = 1494/4980 × 360 = 30% of 360 = 108°",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 117,
    "question": "Data — Percentage of expenditure under various heads in book publishing (pie chart):\nHead | %\nRoyalty | 10.0%\nPaper cost | 15%\nEditing | 7.5%\nPrinting | 12.5%\nBinding | 10.0%\nPromotion | 12.5%\nTransportation | 10.0%\nRetailer's Margin | 22.5%\n\nThe pie chart gives the expenses under different heads that a publisher of books has to incur towards the cost of selling a book. All figures are given as percentages of the total expenditure incurred. If the retailer's margin is 3,55,500, which of the options given below provides correct information?",
    "options": [
      "The difference between the retailer's margin and the cost of editing is ₹2,33,050.",
      "The sum of the cost incurred towards payment of royalty and the cost of editing is ₹2,76,500.",
      "The difference between the cost of promotion and the cost of editing is ₹80,500.",
      "The sum of the cost of printing and the cost of editing is ₹3,15,000."
    ],
    "correct": 1,
    "answer": "The sum of the cost incurred towards payment of royalty and the cost of editing is ₹2,76,500.",
    "solution": "Retailer's margin is 22.5% and equals ₹3,55,500\nSo 1% = 355500/22.5 = ₹15,800\nRoyalty + editing = 10% + 7.5% = 17.5%\n17.5% = 17.5 × 15800 = ₹2,76,500, which matches option 2.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 118,
    "question": "Data — Number of students of class 6 to class 10 in schools A, B and C:\nSchool | Class 6 | Class 7 | Class 8 | Class 9 | Class 10\nSchool A | 25 | 45 | 55 | 55 | 80\nSchool B | 65 | 45 | 45 | 45 | 20\nSchool C | 35 | 65 | 25 | 25 | 30\n\nWhat is the total number of students in class 9 and class 10, taken together, in school B?",
    "options": [
      "55",
      "100",
      "135",
      "65"
    ],
    "correct": 3,
    "answer": "65",
    "solution": "School B, class 9th = 45 students\nSchool B, class 10th = 20 students\nSum = 45 + 20 = 65",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "Data — Number of kids who like different fruits:\nFruit | Number of kids\nGuava | 10\nBanana | 80\nApple | 40\nPear | 20\nMango | 50\n\nWhat percentage of kids like bananas and apples?",
    "options": [
      "40",
      "50",
      "30",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "Kids who like bananas and apples = 80 + 40 = 120\nTotal kids = 10 + 80 + 40 + 20 + 50 = 200\nRequired % = 120/200 × 100 = 60%",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 120,
    "question": "Data — Expenditure of a family (percentage wise, pie chart):\nHead | %\nChildren's education | 15%\nMedical Expenses | 20%\nHouse Rent | 25%\nFood | 40%\n\nIf the total expenditure of the family during that period was Rs 2,00,000 then find the amount spent on medical expenses (in Rs).",
    "options": [
      "5,000",
      "20,000",
      "10,000",
      "40,000"
    ],
    "correct": 3,
    "answer": "40,000",
    "solution": "Total expenditure = Rs 2,00,000\nMedical share from the pie chart = 20%\nMedical expenses = 20% of 200000 = Rs 40,000",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 121,
    "question": "Data — Monthly expenses (in Rs) of three persons:\nExpense | Person A | Person B | Person C\nHousing or Rent | 15,000 | 10,000 | 12,000\nTravel | 2,000 | 2,500 | 3,000\nFood | 5,000 | 4,500 | 6,000\nBills | 5,000 | 4,000 | 4,500\nEntertainment | 3,000 | 4,000 | 4,000\nSavings | 10,000 | 15,000 | 10,500\n\nWhat is the total expenses of all three persons on Food (in Rs)?",
    "options": [
      "15,000",
      "14,500",
      "20,500",
      "15,500"
    ],
    "correct": 3,
    "answer": "15,500",
    "solution": "Read the food expenses from the table: 5,000, 4,500 and 6,000\nTotal = 5000 + 4500 + 6000 = Rs 15,500",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "Data — Income (in Rs) of five persons over four years:\nPerson | 2015 | 2016 | 2017 | 2018\nA | 12000 | 12500 | 13000 | 13500\nB | 10000 | 11000 | 12000 | 13000\nC | 5000 | 6000 | 7000 | 8000\nD | 20000 | 25000 | 30000 | 35000\nE | 15000 | 16000 | 17000 | 18000\n\nFind the average income of the five persons in year 2015 (in Rs).",
    "options": [
      "12,600",
      "12,400",
      "12,700",
      "12,500"
    ],
    "correct": 1,
    "answer": "12,400",
    "solution": "Incomes in 2015: 12000, 10000, 5000, 20000, 15000\nSum = 62000\nAverage = 62000/5 = Rs 12,400",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 123,
    "question": "Data — Number of cups and bottles sold by five shops during a given week:\nShop | Cups | Bottles\nS1 | 68 | 81\nS2 | 72 | 39\nS3 | 93 | 63\nS4 | 87 | 77\nS5 | 60 | 90\n\nThe total number of bottles sold during the given week by the five shops taken together is approximately what percentage of the total number of cups sold during the given week by the five shops taken together?",
    "options": [
      "96.43%",
      "92.11%",
      "87.22%",
      "89.07%"
    ],
    "correct": 1,
    "answer": "92.11%",
    "solution": "Bottles sold by the 5 shops = 350\nCups sold by the 5 shops = 380\nRequired % = 350/380 × 100 = 92.11%",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 125,
    "question": "Data — Sales of two-wheelers from three company branches:\nBranch | 2018 | 2019\nBranch 1 | 2000 | 1900\nBranch 2 | 1800 | 2100\nBranch 3 | 2200 | 1100\n\nThe following bar graph shows the sales of two-wheelers from three different company branches during two consecutive years 2018 and 2019. What is the average sale of all the branches in the year 2019?",
    "options": [
      "1900",
      "2000",
      "1500",
      "1700"
    ],
    "correct": 3,
    "answer": "1700",
    "solution": "Two-wheelers sold in 2019 = 1900 + 2100 + 1100 = 5100\nAverage = 5100/3 = 1700",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "Data — Distribution of the monthly income of a man (monthly income = Rs 84,000):\nItem | Share\nBills | 10%\nFood | 25%\nChildren | 10%\nEntertainment | 5%\nRent | 30%\nSaving | 20%\n\nThe following pie chart shows the distribution of the monthly income of a man. The monthly income of the man is Rs 84,000. How much does he spend on children's fees in a year (in Rs)?",
    "options": [
      "80,500",
      "98,000",
      "1,01,800",
      "1,00,800"
    ],
    "correct": 3,
    "answer": "1,00,800",
    "solution": "Monthly income = Rs 84,000\nChildren's fees = 10% of 84000 = Rs 8,400 per month\nYearly fees = 8400 × 12 = Rs 1,00,800",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "Data — Share of lights manufactured by six factories (central angles):\nFactory | Angle\nF1 | 27°\nF2 | 96°\nF3 | 54°\nF4 | 108°\nF5 | 45°\nF6 | 30°\n\nThe following pie chart shows the sectors representing the shares of the number of lights manufactured in a given year by each of six different factories in terms of the central angles (in degrees) with respect to the total number of lights manufactured in that year by all the six factories taken together. If the total number of lights manufactured in that year by the 6 factories taken together is 1840, then what is the difference between the numbers of lights manufactured by F5 and F1?",
    "options": [
      "96",
      "94",
      "90",
      "92"
    ],
    "correct": 3,
    "answer": "92",
    "solution": "Angle difference between F5 and F1 = 45° − 27° = 18°\nTotal lights 1840 correspond to 360°\nDifference = 1840/360 × 18 = 92",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "Data — Number of pages read by five friends in a library:\nFriend | Pages\nShruti | 40\nRuchi | 20\nRishi | 60\nSanket | 30\nNeha | 50\n\nThe following bar graph shows the number of pages read by five friends when they went to a library. In percentage terms, how many more pages did Rishi read than Neha?",
    "options": [
      "10%",
      "15%",
      "5%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "From the graph, Rishi reads 60 pages and Neha reads 50 pages.\nDifference = 60 − 50 = 10\nRequired % = 10/50 × 100 = 20%",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "Data — Number of parks in four cities in India:\nCity | Number of parks\nDelhi | 346\nJaipur | 247\nMumbai | 326\nKolkata | 421\n\nThe number of parks in Delhi is what percentage of the total number of parks in all the four cities taken together? (Give your answer correct to 1 decimal place)",
    "options": [
      "32.2",
      "25.8",
      "28.7",
      "26.4"
    ],
    "correct": 1,
    "answer": "25.8",
    "solution": "Parks in all cities = 346 + 247 + 326 + 421 = 1340\nParks in Delhi = 346\nRequired % = 346/1340 × 100 = 25.8%",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 131,
    "question": "Data — Monthly incomes (in thousand rupees):\nYear | Aman | Suman | Jyoti\n2005 | 14 | 11 | 9\n2006 | 18 | 17 | 11\n2007 | 23 | 15 | 18\n2008 | 21 | 24 | 27\n2009 | 27 | 29 | 26\n2010 | 26 | 22 | 35\n\nThe following bar graph shows the monthly incomes (in thousand rupees) of Aman, Suman, and Jyoti in six consecutive years. What was the difference between the average monthly income of Jyoti over all the six years taken together and Aman's monthly income in the year 2006 (in Rs)?",
    "options": [
      "3000",
      "3500",
      "4000",
      "4500"
    ],
    "correct": 0,
    "answer": "3000",
    "solution": "Jyoti's income over 6 years = (9 + 11 + 18 + 27 + 26 + 35) × 1000 = Rs 126000\nAverage = 126000/6 = Rs 21000\nAman's income in 2006 = Rs 18000\nDifference = 21000 − 18000 = Rs 3000",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "Data — Number of books (in thousands) printed in a year by 6 publishers:\nPublisher | Books (thousands)\nP1 | 24\nP2 | 36\nP3 | 60\nP4 | 56\nP5 | 62\nP6 | 42\n\nThe following pie chart shows the number (in thousands) of books printed in a year by 6 different publishers. What is the sum of the central angles made by sector P4 and sector P6?",
    "options": [
      "108°",
      "90°",
      "126°",
      "144°"
    ],
    "correct": 2,
    "answer": "126°",
    "solution": "Total books = 24 + 36 + 60 + 56 + 62 + 42 = 280\nBooks by P4 and P6 = 56 + 42 = 98\nCentral angle = 98/280 × 360 = 126°",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "Data — Population of cities P, Q, R as % of the total of the three cities (total = 3,00,000), % of population above 60 years, and male : female ratio below 60 years:\nCity | Population | Above 60 | M : F (below 60)\nP | 45% | 30% | 3 : 7\nQ | 30% | 70% | 3 : 1\nR | 25% | 40% | 12 : 13\n\nStudy the given table and answer the following question. Find the male population of city R that is below 60 years old.",
    "options": [
      "19800",
      "24600",
      "21600",
      "30000"
    ],
    "correct": 2,
    "answer": "21600",
    "solution": "Population of city R = 25% of 300000 = 75000\nAbove 60 years = 40%, so below 60 years = 60% of 75000 = 45000\nMale : female = 12 : 13\nMales below 60 = 12/25 × 45000 = 21600",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 134,
    "question": "Data — Distribution of 5,00,040 employed people of a city by occupation (central angles):\nOccupation | Angle\nTransport | 36°\nBusiness | 24°\nIndustry | 108°\nService | 42°\nAgriculture | 150°\n\nThe pie chart shows the distribution of the 5,00,040 employed people of a city according to their occupations in terms of the central angles of the sectors representing people engaged in the different occupations mentioned. How many more people work in the service sector when compared to the number of people who engage themselves in business?",
    "options": [
      "24,492",
      "25,684",
      "25,000",
      "25,002"
    ],
    "correct": 3,
    "answer": "25,002",
    "solution": "Total people = 5,00,040 (360°)\nService sector (42°) = 42/360 × 500040 = 58,338\nBusiness (24°) = 24/360 × 500040 = 33,336\nDifference = 58338 − 33336 = 25,002",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 135,
    "question": "Data — Sales of four companies (in millions):\nCompany | 2012 | 2013 | 2014\nC1 | 95 | 85 | 100\nC2 | 150 | 140 | 155\nC3 | 125 | 130 | 135\nC4 | 100 | 110 | 110\n\nThe bar graph represents the sales of four companies C1, C2, C3, and C4 (in millions) for the years 2012, 2013, and 2014. The ratio of combined sales of C1 and C4 in the year 2013 in comparison to 2012 is:",
    "options": [
      "1 : 1",
      "1 : 2",
      "3 : 2",
      "2 : 3"
    ],
    "correct": 0,
    "answer": "1 : 1",
    "solution": "C1 + C4 sales in 2013 = 85 + 110 = 195\nC1 + C4 sales in 2012 = 95 + 100 = 195\nRatio = 195 : 195 = 1 : 1",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 136,
    "question": "Data — Number of books sold by 5 cities during 5 months:\nMonth | City A | City B | City C | City D | City E\nJune | 213 | 200 | 195 | 253 | 229\nJuly | 156 | 208 | 216 | 187 | 175\nAugust | 177 | 197 | 185 | 181 | 215\nSeptember | 220 | 145 | 235 | 265 | 231\nOctober | 253 | 188 | 278 | 243 | 249\n\nIf 30% of the total number of books sold by City B, D and E together in July were academic books, how many non-academic books were sold by the cities together in the same month?",
    "options": [
      "379",
      "389",
      "399",
      "309"
    ],
    "correct": 2,
    "answer": "399",
    "solution": "Books of B, D and E in July = 208 + 187 + 175 = 570\nAcademic books = 30%, so non-academic = 70%\nNon-academic = 70% of 570 = 399",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 137,
    "question": "Data — Number of books sold by 5 cities during 5 months:\nMonth | City A | City B | City C | City D | City E\nJune | 213 | 200 | 195 | 253 | 229\nJuly | 156 | 208 | 216 | 187 | 175\nAugust | 177 | 197 | 185 | 181 | 215\nSeptember | 220 | 145 | 235 | 265 | 231\nOctober | 253 | 188 | 278 | 243 | 249\n\nWhat is the respective ratio between the total number of books sold by City A in July and September together and the total number of books sold by City E in August and October together?",
    "options": [
      "57 : 49",
      "49 : 57",
      "58 : 47",
      "47 : 58"
    ],
    "correct": 3,
    "answer": "47 : 58",
    "solution": "A in July + September = 156 + 220 = 376\nE in August + October = 215 + 249 = 464\nRatio = 376 : 464; divide by 8 to get 47 : 58",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "Data — Number of books sold by 5 cities during 5 months:\nMonth | City A | City B | City C | City D | City E\nJune | 213 | 200 | 195 | 253 | 229\nJuly | 156 | 208 | 216 | 187 | 175\nAugust | 177 | 197 | 185 | 181 | 215\nSeptember | 220 | 145 | 235 | 265 | 231\nOctober | 253 | 188 | 278 | 243 | 249\n\nWhat is the average number of books sold by City C in July, September and October together?",
    "options": [
      "243",
      "242",
      "234",
      "224"
    ],
    "correct": 0,
    "answer": "243",
    "solution": "C in July = 216, September = 235, October = 278\nSum = 729\nAverage = 729/3 = 243",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "Data — Expenditures of a company (in lakh rupees) per annum:\nYear | Salary | Fuel and Transport | Bonus | Interest on loans | Taxes\n1998 | 288 | 98 | 3.00 | 23.4 | 83\n1999 | 342 | 112 | 2.52 | 32.5 | 108\n2000 | 324 | 101 | 3.84 | 41.6 | 74\n2001 | 336 | 133 | 3.68 | 36.4 | 88\n2002 | 420 | 142 | 3.96 | 49.4 | 98\n\nThe ratio between the total expenditure on taxes for all the years to the total Bonus for all the years respectively is?",
    "options": [
      "9 : 40",
      "25 : 13",
      "451 : 17",
      "1 : 25"
    ],
    "correct": 2,
    "answer": "451 : 17",
    "solution": "Total taxes = 83 + 108 + 74 + 88 + 98 = 451\nTotal bonus = 3 + 2.52 + 3.84 + 3.68 + 3.96 = 17\nRatio = 451 : 17",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "Data — Expenditures of a company (in lakh rupees) per annum:\nYear | Salary | Fuel and Transport | Bonus | Interest on loans | Taxes\n1998 | 288 | 98 | 3.00 | 23.4 | 83\n1999 | 342 | 112 | 2.52 | 32.5 | 108\n2000 | 324 | 101 | 3.84 | 41.6 | 74\n2001 | 336 | 133 | 3.68 | 36.4 | 88\n2002 | 420 | 142 | 3.96 | 49.4 | 98\n\nExpenditure on Fuel and Transport forms what percentage of expenditure on salary for the year 2001?",
    "options": [
      "34.54%",
      "39.58%",
      "33.57%",
      "37.58%"
    ],
    "correct": 1,
    "answer": "39.58%",
    "solution": "In 2001, fuel and transport = 133, salary = 336\nRequired % = 133/336 × 100 = 39.58%",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 141,
    "question": "Data — Investment, turnover and profit of four companies (in lakhs):\nCompany | Investment | Turnover | Profit\nA | 5 | 8 | 3\nB | 2 | 10 | 8\nC | 4 | 12 | 8\nD | 3 | 9 | 6\n\nDirections: Study the following bar chart and the data provided to answer the questions that follow. Investment, Turnover, and profit of four different companies A, B, C, and D are given. (in Lakhs). The profit of company B is what percentage of the investment of company B?",
    "options": [
      "250%",
      "300%",
      "400%",
      "150%"
    ],
    "correct": 2,
    "answer": "400%",
    "solution": "Investment of company B = 2 lakh\nProfit of company B = 8 lakh\nRequired % = 8/2 × 100 = 400%",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "Data — Investment, turnover and profit of four companies (in lakhs):\nCompany | Investment | Turnover | Profit\nA | 5 | 8 | 3\nB | 2 | 10 | 8\nC | 4 | 12 | 8\nD | 3 | 9 | 6\n\nDirections: Study the following bar chart and the data provided to answer the questions that follow. Investment, Turnover, and profit of four different companies A, B, C, and D are given. (in Lakhs). What percentage of turnover of company D is the profit of company C. (up to two decimals)",
    "options": [
      "76.76%",
      "88.88%",
      "96.96%",
      "77.77%"
    ],
    "correct": 1,
    "answer": "88.88%",
    "solution": "Turnover of company D = 9 lakh\nProfit of company C = 8 lakh\nRequired % = 8/9 × 100 = 88.88%",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 143,
    "question": "Data — Sales of Brand X T-shirts (from the bar chart):\nYear | Brand X\n2006 | 1000\n2007 | 1150\n2009 | 950\n(The 2008 bar for Brand X is not labelled.)\n\nStudy the following Bar-chart and the data provided to answer the questions that follow: Sales of 3 different companies selling T-Shirts for the years from 2006 to 2009 are given. How much percentage of sales decreased for Brand X Tshirt in 2009 compared with 2007?",
    "options": [
      "15.65%",
      "11.11%",
      "36.34%",
      "17.39%"
    ],
    "correct": 3,
    "answer": "17.39%",
    "solution": "Sales in 2007 = 1150, sales in 2009 = 950\nDecrease = 200\nPercentage decrease = 200/1150 × 100 = 17.39%",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "Data — Number of players (in hundreds) from four states in a National Championship sports event:\nEvent | Madhya Pradesh | Uttar Pradesh | Maharashtra | Gujarat\n200m race | 23 | 24 | 30 | 32\nSwimming | 14 | 18 | 29 | 25\nArchery | 10 | 9 | 7 | 6\nBoxing | 8 | 13 | 14 | 19\nLong-jump | 12 | 15 | 20 | 22\n\nWhat is the average number of players who participated in Boxing from all states together?",
    "options": [
      "1350",
      "1250",
      "1345",
      "1245"
    ],
    "correct": 0,
    "answer": "1350",
    "solution": "Boxing players: MP = 800, UP = 1300, Maharashtra = 1400, Gujarat = 1900\nTotal = 5400\nAverage = 5400/4 = 1350",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 145,
    "question": "Data — Number of players (in hundreds) from four states in a National Championship sports event:\nEvent | Madhya Pradesh | Uttar Pradesh | Maharashtra | Gujarat\n200m race | 23 | 24 | 30 | 32\nSwimming | 14 | 18 | 29 | 25\nArchery | 10 | 9 | 7 | 6\nBoxing | 8 | 13 | 14 | 19\nLong-jump | 12 | 15 | 20 | 22\n\nFind the total number of players (in hundreds) who participated in all the events from the state of Maharashtra.",
    "options": [
      "87",
      "98",
      "105",
      "100"
    ],
    "correct": 3,
    "answer": "100",
    "solution": "Add Maharashtra's players across all events.\nTotal = 30 + 29 + 7 + 14 + 20 = 100",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 146,
    "question": "Data — Sales of T-shirts of 3 brands:\nYear | Brand X | Brand Y | Brand Z\n2006 | 990 | 1020 | 740\n2007 | 1050 | 890 | 780\n2008 | 1080 | 1180 | 860\n2009 | 780 | 980 | 1120\n\nWhat is the difference between half of the total sale of brand X T-Shirt and the total sale of brand Z T-Shirt?",
    "options": [
      "1865.5",
      "1570",
      "1253.6",
      "1550"
    ],
    "correct": 3,
    "answer": "1550",
    "solution": "Brand X total = 990 + 1050 + 1080 + 780 = 3900\nBrand Z total = 740 + 780 + 860 + 1120 = 3500\nRequired difference = 3500 − 3900/2 = 3500 − 1950 = 1550",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 147,
    "question": "Data — Sales of T-shirts of 3 brands:\nYear | Brand X | Brand Y | Brand Z\n2006 | 990 | 1020 | 740\n2007 | 1050 | 890 | 780\n2008 | 1080 | 1180 | 860\n2009 | 780 | 980 | 1120\n\nWhat percent of the total T-shirts sold by brand Y were T-shirts of brand Z in 2009? (correct to two decimal places)",
    "options": [
      "29.27%",
      "52.54%",
      "27.56%",
      "36.34%"
    ],
    "correct": 2,
    "answer": "27.56%",
    "solution": "Brand Y total = 1020 + 890 + 1180 + 980 = 4070\nBrand Z in 2009 = 1120\nRequired % = 1120/4070 × 100 ≈ 27.52%, closest to the option 27.56%",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 148,
    "question": "Data — Ratio of Imports : Exports of companies A and B:\nYear | A (Import : Export) | B (Import : Export)\n2011 | 3 : 2 | 1 : 1\n2012 | 5 : 4 | 3 : 3\n2013 | 5 : 1 | 5 : 4\n2014 | 3 : 2 | 1 : 1\n2015 | 7 : 1 | 7 : 3\n\nThe line graph represents ratio of Imports and Exports of two companies A and B over the years. In how many years, the export is more than the import of Company A?",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "Import : export ratios of company A: 2011 3:2, 2012 5:4, 2013 5:1, 2014 3:2, 2015 7:1\nIn every year the import part is larger than the export part.\nSo exports exceed imports in 0 years.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 149,
    "question": "Data — Ratio of Imports : Exports of companies A and B:\nYear | A (Import : Export) | B (Import : Export)\n2011 | 3 : 2 | 1 : 1\n2012 | 5 : 4 | 3 : 3\n2013 | 5 : 1 | 5 : 4\n2014 | 3 : 2 | 1 : 1\n2015 | 7 : 1 | 7 : 3\n\nThe line graph represents ratio of Imports and Exports of two companies A and B over the years. In how many years, the import is more than the export of Company B?",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Import : export ratios of company B: 2011 1:1, 2012 3:3, 2013 5:4, 2014 1:1, 2015 7:3\nImports exceed exports only in 2013 and 2015.\nSo the number of years is 2.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 150,
    "question": "Data — Sales of T-shirts of 3 brands:\nYear | Brand X | Brand Y | Brand Z\n2006 | 990 | 1020 | 740\n2007 | 1050 | 890 | 780\n2008 | 1080 | 1180 | 860\n2009 | 780 | 980 | 1120\n\nHow much percentage of sales decreased for Brand X T-shirt in 2009 compared with 2007?",
    "options": [
      "25.71%",
      "24%",
      "11.11%",
      "25%"
    ],
    "correct": 0,
    "answer": "25.71%",
    "solution": "Brand X sales: 2007 = 1050, 2009 = 780\nDecrease = 270\nPercentage decrease = 270/1050 × 100 = 25.71%",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
