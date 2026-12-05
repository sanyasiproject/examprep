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
  },
  {
    "id": 151,
    "question": "Data — Sales of books (in thousands) from six schools:\nSchool | 2013 | 2014\nA | 50 | 70\nB | 40 | 35\nC | 60 | 80\nD | 55 | 70\nE | 45 | 65\nF | 40 | 60\n\nWhat percentage of the average sales of the schools A, B, and C in 2014 is the average sales of schools A, C, and F in 2013?",
    "options": [
      "81.08%",
      "81%",
      "80%",
      "80.08%"
    ],
    "correct": 0,
    "answer": "81.08%",
    "solution": "2014 A + B + C = 70 + 35 + 80 = 185\n2013 A + C + F = 50 + 60 + 40 = 150\nBoth averages divide by 3, so ratio = 150 ÷ 185\n= 81.08%",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 152,
    "question": "Data — Research scholars in departments of a university:\nDepartment | Total research scholars | Female research scholars\nPhysics | 35 | 12\nChemistry | 40 | 28\nMathematics | 18 | 4\nStatistics | 12 | 3\n\nWhat is the ratio of male research scholars in Mathematics to Statistics?",
    "options": [
      "9 : 14",
      "14 : 9",
      "6 : 7",
      "7 : 6"
    ],
    "correct": 1,
    "answer": "14 : 9",
    "solution": "Male in Mathematics = 18 − 4 = 14\nMale in Statistics = 12 − 3 = 9\nRatio = 14 : 9",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 153,
    "question": "Data — Production of cars (in thousands) by an automobile company:\nYear | A | B | C\n2015 | 840 | 680 | 890\n2016 | 900 | 750 | 960\n2017 | 760 | 620 | 1000\n2018 | 800 | 540 | 1200\n\nFor all the years from 2015 to 2018, the average production of B-type cars is how much less (in thousands) than that of the combined average production of A-type and C-type cars?",
    "options": [
      "271.25",
      "284.55",
      "238.5",
      "314.75"
    ],
    "correct": 0,
    "answer": "271.25",
    "solution": "B total = 2590, average = 647.5\nA total = 3300, C total = 4050\nCombined A and C average = 7350 ÷ 8 = 918.75\nDifference = 918.75 − 647.5 = 271.25",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 154,
    "question": "Data — Akshay's purchase:\nItems | Price per unit (in ₹) | Quantity\nPens | 10 | X\nNotebooks | 20 | 6\n\nAkshay purchased pens and notebooks from a shop for a total sum of ₹180. What is the value of 'X'?",
    "options": [
      "6",
      "4",
      "5",
      "7"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Notebooks cost 20 × 6 = 120\nPens cost 180 − 120 = 60\nX = 60 ÷ 10 = 6",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 155,
    "question": "Data — Number of books on different subjects:\nSubject | Number of books\nB1 | 120\nB2 | 150\nB3 | 150\nB4 | 120\nB5 | 120\n\nWhat is the ratio of the number of books for subject B1 to the average number of books per subject?",
    "options": [
      "3 : 5",
      "2 : 5",
      "10 : 11",
      "4 : 5"
    ],
    "correct": 2,
    "answer": "10 : 11",
    "solution": "Total = 660, average = 660 ÷ 5 = 132\nB1 : average = 120 : 132 = 10 : 11",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 156,
    "question": "Data — Sales of books (in thousands) from six branches of a publishing company:\nBranch | 2000 | 2001\nB1 | 80 | 105\nB2 | 75 | 65\nB3 | 95 | 110\nB4 | 85 | 95\nB5 | 75 | 95\nB6 | 70 | 80\n\nThe total sales of branch B6 for both the years is what percentage of the total sales of branch B3 for both the years (correct up to two decimal places)?",
    "options": [
      "69.25%",
      "73.17%",
      "70.69%",
      "82.26%"
    ],
    "correct": 1,
    "answer": "73.17%",
    "solution": "B6 total = 70 + 80 = 150\nB3 total = 95 + 110 = 205\n150 ÷ 205 × 100 = 73.17%",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 157,
    "question": "Data — Production of bikes by a company (in thousands):\nYear | Production\n2008 | 35\n2009 | 50\n2010 | 70\n2011 | 90\n2012 | 40\n2013 | 60\n2014 | 30\n\nIn how many of the given years was the production of bikes more than the average production of bikes over the years?",
    "options": [
      "2 years",
      "1 year",
      "4 years",
      "3 years"
    ],
    "correct": 3,
    "answer": "3 years",
    "solution": "Total = 375, average = 375 ÷ 7 ≈ 53.6\nAbove average: 2010, 2011, 2013\nSo 3 years",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "Data — Incomes (in rupees) earned by five employees of a company in March 2019, by source:\nSource | Reeta | Seeta | Geeta | Neeta | Aneeta\nOvertime | 2,500 | 2,800 | 2,300 | 2,200 | 2,600\nArrears | 4,500 | 4,800 | 4,900 | 5,300 | 5,600\nBonus | 2,300 | 2,100 | 2,500 | 2,700 | 2,800\nSalary | 24,000 | 30,000 | 29,000 | 32,000 | 34,000\n\nThe total amount of arrears paid by the company during the given period is what percentage of the total amount of bonus paid during the given period?",
    "options": [
      "102.42%",
      "402.42%",
      "202.42%",
      "302.42%"
    ],
    "correct": 2,
    "answer": "202.42%",
    "solution": "Total arrears = 25,100\nTotal bonus = 12,400\n25100 ÷ 12400 × 100 ≈ 202.42%",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "Data — Population of a city at the end of each year:\nYear | Population\n2012 | 64.5\n2013 | 68.4\n2014 | 72.6\n2015 | 83.8\n2016 | 100.6\n2017 | 112.8\n2018 | 128.4\n2019 | 134.6\n2020 | 156.8\n2021 | 176.4\n\nWhich of the following years has the highest rate of increase compared to the previous year?",
    "options": [
      "2016",
      "2015",
      "2018",
      "2019"
    ],
    "correct": 0,
    "answer": "2016",
    "solution": "2015: 11.2 ÷ 72.6 ≈ 15.4%\n2016: 16.8 ÷ 83.8 ≈ 20.0%\n2018: 15.6 ÷ 112.8 ≈ 13.8%\n2019: 6.2 ÷ 128.4 ≈ 4.8%\nHighest is 2016",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 160,
    "question": "Data — Hours spent by a student on a working day:\nActivity | Hours\nSleep | 8\nSchool | 6\nHomework | 4\nPlay | 2\nOther | 4\n\nThe percentage of hours spent at school in a day is _____.",
    "options": [
      "30%",
      "35%",
      "40%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Total = 24 hours\nSchool = 6 ÷ 24 × 100 = 25%",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "Data — Foreign direct investment in Country A (in million dollars):\nYear | Investment\n2014 | 45\n2015 | 60\n2016 | 70\n2017 | 50\n2018 | 65\n2019 | 90\n\nWhat was the ratio of investment in 2018 to that in 2015?",
    "options": [
      "11 : 12",
      "13 : 12",
      "12 : 11",
      "13 : 11"
    ],
    "correct": 1,
    "answer": "13 : 12",
    "solution": "2018 : 2015 = 65 : 60\n= 13 : 12",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 162,
    "question": "Data — Production of coffee (in lakh tons) by four companies:\nYear | A | B | C | D\n2010 | 60 | 70 | 50 | 120\n2011 | 90 | 100 | 190 | 170\n2012 | 140 | 150 | 180 | 200\n2013 | 220 | 210 | 250 | 260\n\nThe combined average production for four years of companies A and C is what percentage (rounded off to 2 decimal places) more/less than the combined average production for four years of companies B and D?",
    "options": [
      "More, 10.51%",
      "Less, 10.51%",
      "More, 7.81%",
      "Less, 7.81%"
    ],
    "correct": 3,
    "answer": "Less, 7.81%",
    "solution": "A + C total = 510 + 670 = 1180\nB + D total = 530 + 750 = 1280\nSame number of years, so compare totals\n(1280 − 1180) ÷ 1280 × 100 ≈ 7.81% less",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "Data — Percentage of students in various courses (total 7000 students):\nCourse | Percentage\nB.Sc Maths | 20%\nB.Sc Physics | 10%\nB.Sc Chem | 12%\nB.Sc C.Sci | 25%\nB.Com | 20%\nBBA | 13%\n\nIn B.Com, there are 60% girls and in B.Sc. C.Sci, there are 40% boys. The total number of girls who took admission in B.Sc C.Sci and B.Com courses is what percentage of the total students admitted to the university?",
    "options": [
      "25%",
      "27%",
      "29%",
      "23%"
    ],
    "correct": 1,
    "answer": "27%",
    "solution": "Girls in B.Com = 60% of 20% = 12% of all students\nGirls in C.Sci = 60% of 25% = 15% of all students\nTotal = 27%",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "Data — Candidates who appeared and percentage qualified in a public examination (-- means missing):\nYear | X appeared | X qualified % | Z appeared | Z qualified %\n2008 | 480 | 70% | -- | 70%\n2009 | 560 | 75% | 500 | 80%\n2010 | -- | 60% | 650 | 50%\n2011 | 450 | 89% | 720 | 72%\n2012 | 790 | -- | 660 | --\n\nOut of the number of qualified candidates from State X in 2010, the ratio of male to female candidates is 5 : 7. If the number of female qualified candidates from State X in 2010 is 168, what is the number of appeared candidates (both male and female) from State X in 2010?",
    "options": [
      "480",
      "640",
      "540",
      "360"
    ],
    "correct": 0,
    "answer": "480",
    "solution": "Females are 7/12 of qualified: qualified = 168 × 12/7 = 288\n288 is 60% of appeared\nAppeared = 288 ÷ 0.6 = 480",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 165,
    "question": "Data — Marks out of 100 obtained by five students:\nStudent | Mathematics | Physics | Biology | English\nSuresh | 70 | 80 | 65 | 60\nRamesh | 85 | 70 | 70 | 55\nAnkith | 90 | 80 | 60 | 65\nRanjith | 95 | 70 | 65 | 60\nAryan | 75 | 65 | 65 | 70\n\nWhat are the average marks obtained by all five students in Mathematics?",
    "options": [
      "85",
      "83",
      "84",
      "80"
    ],
    "correct": 1,
    "answer": "83",
    "solution": "70 + 85 + 90 + 95 + 75 = 415\nAverage = 415 ÷ 5 = 83",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "Data — Akshay's scores in school:\nSubject | Marks obtained | Total marks\nEnglish | 73 | 100\nHindi | 56 | 80\nScience | 45 | 75\nMathematics | 90 | 125\nIT | 45 | 60\n\nIn which subject did he score the highest marks (in %)?",
    "options": [
      "Mathematics",
      "IT",
      "English",
      "Hindi"
    ],
    "correct": 1,
    "answer": "IT",
    "solution": "English 73%, Hindi 70%, Science 60%\nMathematics 72%, IT 75%\nHighest is IT",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "Data — Circulation of magazine ABC in 2022:\nMonth | Circulation\nJuly | 173182\nAugust | 175395\nSeptember | 189277\nOctober | 200180\nNovember | 204933\nDecember | 211885\n\nDuring October to December there was an even growth rate, the average of which, is (correct up to one decimal place):",
    "options": [
      "3.2%",
      "2.4%",
      "3.8%",
      "2.9%"
    ],
    "correct": 3,
    "answer": "2.9%",
    "solution": "Oct to Nov: 4753 ÷ 200180 ≈ 2.37%\nNov to Dec: 6952 ÷ 204933 ≈ 3.39%\nAverage ≈ (2.37 + 3.39) ÷ 2 ≈ 2.9%",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 168,
    "question": "Data — Bats made by five companies (each makes 1,00,000 bats; the rest are plastic):\nCompany | Wooden bats | Plastic Brand A : Brand B\nP | 65% | 3 : 7\nQ | 70% | 7 : 8\nR | 60% | 19 : 6\nS | 70% | 7 : 8\nT | 50% | 2 : 3\n\nTaking all companies together, how many plastic bats of Brand B have been manufactured?",
    "options": [
      "96,100",
      "86,100",
      "80,500",
      "90,500"
    ],
    "correct": 0,
    "answer": "96,100",
    "solution": "P: 35000 × 7/10 = 24500\nQ: 30000 × 8/15 = 16000; S: same = 16000\nR: 40000 × 6/25 = 9600\nT: 50000 × 3/5 = 30000\nTotal = 96,100",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 169,
    "question": "Data — Sales of cars of five manufacturers (in hundreds):\nManufacturer | 2016 | 2017 | 2018 | 2019 | 2020\nM1 | 180 | 190 | 200 | 210 | 220\nM2 | 160 | 170 | 180 | 190 | 200\nM3 | 190 | 200 | 210 | 220 | 230\nM4 | 200 | 210 | 220 | 230 | 240\nM5 | 210 | 220 | 230 | 240 | 250\n\nWhat is the difference between the total number of sales of manufacturer M2 and the total number of sales of manufacturer M4 during the years 2016 to 2019?",
    "options": [
      "12000",
      "16000",
      "18000",
      "14000"
    ],
    "correct": 1,
    "answer": "16000",
    "solution": "M2 (2016–2019) = 700 hundred\nM4 (2016–2019) = 860 hundred\nDifference = 160 hundred = 16000",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "Data — Number of bananas produced by five farms over 4 years:\nYear | L | M | N | O | P\n2020 | 17500 | 14180 | 16300 | 17405 | 15805\n2021 | 11200 | 13900 | 14600 | 15304 | 16207\n2022 | 12300 | 17652 | 14800 | 15150 | 16404\n2023 | 14650 | 15558 | 17465 | 14185 | 15450\n\nWhat is the respective ratio of the dozens of bananas produced by farm M to farm P in the year 2022?",
    "options": [
      "1331 : 1230",
      "1367 : 1471",
      "1471 : 1367",
      "1230 : 1331"
    ],
    "correct": 2,
    "answer": "1471 : 1367",
    "solution": "2022: M = 17652, P = 16404\nDozens: 17652 ÷ 12 = 1471, 16404 ÷ 12 = 1367\nRatio = 1471 : 1367",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 171,
    "question": "Data — Distance (in km) travelled by two athletes X and Y in the same direction:\nHour | X | Y\n1st | 25 | 30\n2nd | 35 | 45\n3rd | 25 | 40\n4th | 20 | 30\n5th | 25 | 20\n6th | 20 | 15\n\nY's average speed (km/hour) during the first five hours is:",
    "options": [
      "31",
      "34",
      "32",
      "33"
    ],
    "correct": 3,
    "answer": "33",
    "solution": "Y's distance in first 5 hours = 30 + 45 + 40 + 30 + 20 = 165 km\nAverage speed = 165 ÷ 5 = 33 km/h",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 172,
    "question": "Data — Total imports of goods of 5 companies over 5 years (in ₹ lakh):\nYear | R | S | T | U | V\n2012 | 60 | 40 | 15 | 45 | 25\n2013 | 30 | 60 | 70 | 15 | 90\n2014 | 51 | 25 | 55 | 100 | 110\n2015 | 45 | 51 | 20 | 70 | 65\n2016 | 24 | 35 | 60 | 55 | 125\n\nIf the total exports of all companies together in the year 2013 is ₹300 lakh, then the profit/loss of all companies together in year 2013 is: (Assume: Profit = Exports − Imports)",
    "options": [
      "loss of ₹27 lakh",
      "loss of ₹18 lakh",
      "profit of ₹35 lakh",
      "profit of ₹30 lakh"
    ],
    "correct": 2,
    "answer": "profit of ₹35 lakh",
    "solution": "Imports in 2013 = 30 + 60 + 70 + 15 + 90 = 265 lakh\nProfit = 300 − 265 = ₹35 lakh",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "Data — Percentage distribution of Saloni's monthly expenditure:\nItem | Rent | Food | Education | Bills | Miscellaneous\nPercentage | 30% | 20% | 25% | 20% | 5%\n\nIf Saloni's monthly income is ₹75,000, how much money (in ₹) does she spend on Rent and Education?",
    "options": [
      "43,250",
      "41,250",
      "40,150",
      "42,150"
    ],
    "correct": 1,
    "answer": "41,250",
    "solution": "Rent + Education = 30% + 25% = 55%\n55% of 75000 = ₹41,250",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 174,
    "question": "Data — Share of successful start-ups by sector in a particular year:\nSector | Share\nHealth and Pharmaceutical | 30%\nTransport | 9%\nCommunication | 10%\nEducation | 24%\nInfrastructure | 15%\nAgriculture | 12%\n\nIf the total number of successful start-ups is 2910, then find the number of start-ups in the education and agriculture sectors. (Neglect the decimal part.)",
    "options": [
      "1074",
      "698",
      "1048",
      "1047"
    ],
    "correct": 3,
    "answer": "1047",
    "solution": "Education + Agriculture = 24% + 12% = 36%\n36% of 2910 = 1047.6\nNeglecting the decimal part: 1047",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 175,
    "question": "Data — Number of students (out of 100) by marks out of 50:\nSubject | 40 and above | 30 and above | 20 and above | 10 and above | 0 and above\nEnglish | 10 | 31 | 80 | 92 | 100\nMathematics | 3 | 23 | 65 | 81 | 100\nAggregate | 7 | 27 | 73 | 87 | 100\n\nIf at least 40% marks in Mathematics are required for pursuing higher studies in Mathematics, how many students will be eligible to pursue higher studies in Mathematics?",
    "options": [
      "65",
      "70",
      "55",
      "50"
    ],
    "correct": 0,
    "answer": "65",
    "solution": "40% of 50 = 20 marks\nMathematics, 20 and above = 65 students",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 176,
    "question": "Data — Production of different types of refrigerators in a company:\nYear | A | B | C\n2011 | 2018 | 1800 | 1932\n2012 | 2040 | 1890 | 1800\n2013 | 2035 | 1910 | 1890\n2014 | 2020 | 1940 | 1978\n2015 | 1997 | 1960 | 1900\n\nIn which of the given year(s) was the production of B type refrigerator closest to its average production over the given years?",
    "options": [
      "Both 2012 and 2013",
      "Both 2013 and 2015",
      "Only 2012",
      "2014"
    ],
    "correct": 0,
    "answer": "Both 2012 and 2013",
    "solution": "B total = 1800 + 1890 + 1910 + 1940 + 1960 = 9500\nAverage = 1900\n2012 (1890) and 2013 (1910) are both 10 away, the closest",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 177,
    "question": "Data — Number of soaps sold by four companies in 4 months:\nCompany | May | June | July | August\nP | 1924 | 1780 | 1820 | 1490\nQ | 1540 | 1245 | 1648 | 2450\nR | 2035 | 1485 | 1350 | 1650\nS | 1736 | 1855 | 1470 | 1180\n\nThe total number of soaps sold by companies Q and S together in May, is what percentage more than the number of soaps sold by company P in July?",
    "options": [
      "65%",
      "90%",
      "80%",
      "75%"
    ],
    "correct": 2,
    "answer": "80%",
    "solution": "Q + S in May = 1540 + 1736 = 3276\nP in July = 1820\n(3276 − 1820)/1820 × 100 = 1456/1820 × 100 = 80%",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 178,
    "question": "Data — Percentage distribution of 20,000 employees in different departments of a company:\nDepartment | Share\nA | 20%\nB | 20%\nC | 10%\nD | 30%\nE | 20%\n\nIf 30% of the employees in department D are females, then how many male employees are there in that department?",
    "options": [
      "4500",
      "4000",
      "5000",
      "4200"
    ],
    "correct": 3,
    "answer": "4200",
    "solution": "D = 30% of 20000 = 6000 employees\nMales = 70% of 6000 = 4200",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 179,
    "question": "Data — Expenditure by a state government on various sports in a year:\nSport | Share\nCricket | 22%\nBasketball | 17%\nTennis | 14%\nGolf | 10%\nHockey | 11%\nChess | 11%\nFootball | 15%\n\nIf the total amount spent on tennis and football is ₹1,45,000, then the total amount (in ₹) spent on all the given sports is:",
    "options": [
      "3,10,000",
      "5,00,000",
      "4,50,000",
      "4,10,000"
    ],
    "correct": 1,
    "answer": "5,00,000",
    "solution": "Tennis + Football = 14% + 15% = 29%\n29% = 145000, so 100% = 145000 × 100/29 = ₹5,00,000",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 180,
    "question": "Data — Percentage distribution of a student's daily study time:\nSubject | Share\nMathematics | 35%\nPhysics | 12%\nChemistry | 20%\nEnglish | 15%\nHindi | 18%\n\nIf the student studied English for 3 hours, then he studied Mathematics for:",
    "options": [
      "5 hours",
      "1 hour",
      "2 hours",
      "7 hours"
    ],
    "correct": 3,
    "answer": "7 hours",
    "solution": "15% = 3 hours, so 1% = 0.2 hour\nMathematics = 35 × 0.2 = 7 hours",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "Data — Production of iron rods by a company:\nMonth | January | March | May | July | September | November\nProduction | 60 | 75 | 45 | 85 | 90 | 108\n\nWhat is the ratio of the month having the highest production to the month having the least production?",
    "options": [
      "12 : 5",
      "1 : 2",
      "5 : 12",
      "9 : 5"
    ],
    "correct": 0,
    "answer": "12 : 5",
    "solution": "Highest = November (108), least = May (45)\n108 : 45 = 12 : 5",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 182,
    "question": "Data — Production of textbooks (in thousands) by print houses:\nPrint house | 2018 | 2020 | 2022\nA | 6 | 14 | 21\nB | 12 | 18 | 18\nC | 5 | 9 | 15\n\nThe ratio of textbooks produced by Print house B in the year 2018 to the textbooks produced by Print house C in the year 2020 is ______.",
    "options": [
      "4 : 5",
      "3 : 4",
      "4 : 3",
      "2 : 3"
    ],
    "correct": 2,
    "answer": "4 : 3",
    "solution": "B in 2018 = 12, C in 2020 = 9\n12 : 9 = 4 : 3",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 183,
    "question": "Data — Distribution of 1600 employees by department, with male : female ratio:\nDepartment | Share | Male : Female\nHR | 8% | 3 : 5\nIT | 15% | 2 : 3\nAccounts | 25% | 3 : 7\nMarketing | 22% | 7 : 4\nProduction | 30% | 5 : 3\n\nWhat is the percentage of the number of employees in production department to the number of female employees of all the departments taken together? (correct to one decimal place)",
    "options": [
      "64.3%",
      "50.7%",
      "44.9%",
      "59.1%"
    ],
    "correct": 3,
    "answer": "59.1%",
    "solution": "Employees: HR 128, IT 240, Accounts 400, Marketing 352, Production 480\nFemales: 80 + 144 + 280 + 128 + 180 = 812\n480/812 × 100 = 59.1%",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 184,
    "question": "Data — Percentage distribution of a company's total expenditure in 2010:\nHead | Share\nInfrastructure | 20%\nTransport | 12.5%\nAdvertisement | 15%\nTaxes | 10%\nR & D | 5%\nSalary | 20%\nInterest on loans | 17.5%\n\nThe total amount of expenditure of the company is ________ times that of expenditure on R & D.",
    "options": [
      "20",
      "38",
      "32",
      "28"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "R & D = 5% of total\nTotal ÷ R & D = 100 ÷ 5 = 20 times",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "Data — Production of three types of cars (in thousands):\nYear | A | B | C\n2012 | 1750 | 1880 | 1900\n2013 | 1800 | 2950 | 2070\n2014 | 2950 | 3020 | 3150\n2015 | 3100 | 3240 | 3290\n\nThe average number of A-type cars produced by the company during 2012 to 2014 is what percent (rounded off to the 1 decimal place) less than the combined average number of B-type and C-type cars produced by the company from 2013 to 2015?",
    "options": [
      "36.6%",
      "26.6%",
      "28.4%",
      "25.5%"
    ],
    "correct": 1,
    "answer": "26.6%",
    "solution": "A average (2012–14) = (1750 + 1800 + 2950) ÷ 3 = 2166.67\nB + C (2013–15) = 9210 + 8510 = 17720 over 6 values, average = 2953.33\nLess by (2953.33 − 2166.67)/2953.33 × 100 = 26.6%",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 186,
    "question": "Data — Marks obtained by a student in class 9 (each out of 100):\nSubject | Marks\nSocial Science | 93\nScience | 90\nHindi | 90\nEnglish | 95\nMathematics | 78\n\nWhat is the percentage of marks obtained by the student?",
    "options": [
      "88%",
      "90%",
      "88.8%",
      "89.2%"
    ],
    "correct": 3,
    "answer": "89.2%",
    "solution": "Total = 93 + 90 + 90 + 95 + 78 = 446 out of 500\nPercentage = 446/500 × 100 = 89.2%",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 187,
    "question": "Data — Turnover of five companies (in ₹ crore):\nCompany | 2017-18 | 2018-19 | 2019-20\nHDFC | 250 | 250 | 300\nGM | 300 | 350 | 250\nHERO | 400 | 275 | 300\nLG | 250 | 200 | 300\nBPL | 300 | 400 | 350\n\nWhat is the difference between the average sales turnover of all the companies put together between the years 2018-2019 and 2019-2020?",
    "options": [
      "₹5 crore",
      "₹2 crore",
      "₹3.5 crore",
      "₹6.5 crore"
    ],
    "correct": 0,
    "answer": "₹5 crore",
    "solution": "2018-19 total = 250 + 350 + 275 + 200 + 400 = 1475, average = 295\n2019-20 total = 300 + 250 + 300 + 300 + 350 = 1500, average = 300\nDifference = ₹5 crore",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 188,
    "question": "Data — Sale (in ₹ lakh) of six commodities in a provision store:\nMonth | Dry Fruits | Tea | Pulses | Sugar | Flour | Rice\nAugust | 27 | 24 | 45 | 48 | 55 | 42\nSeptember | 32 | 15 | 34 | 42 | 33 | 23\nOctober | 25 | 30 | 42 | 47 | 49 | 27\n\nThe total combined sale of dry fruits, sugar and rice for the period from August 2012 to October 2012 is what percentage (rounded off to the nearest whole number) of the total combined sale of tea, pulses and flour?",
    "options": [
      "94%",
      "98%",
      "96%",
      "95%"
    ],
    "correct": 2,
    "answer": "96%",
    "solution": "Dry fruits + sugar + rice = 84 + 137 + 92 = 313\nTea + pulses + flour = 69 + 121 + 137 = 327\n313/327 × 100 ≈ 95.7% ≈ 96%",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 189,
    "question": "Data — Per cent sale of different fruits in a day:\nFruit | Share\nApples | 20%\nBananas | 40%\nOranges | 30%\nSweet lime | 10%\n\nIf the total number of fruits sold by a fruit seller in a day is 1200, what is the combined central angle in the pie chart for oranges and apples?",
    "options": [
      "90°",
      "180°",
      "220°",
      "160°"
    ],
    "correct": 1,
    "answer": "180°",
    "solution": "Oranges + apples = 30% + 20% = 50%\nAngle = 50% of 360° = 180°",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "Data — Age distribution of children:\nAge (in years) | Number of children\n1 | 20\n2 | 50\n3 | 70\n4 | 50\n5 | 20\n\nWhat is the difference between the mean and mode of the ages?",
    "options": [
      "0.5",
      "1",
      "0",
      "2"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "Total children = 20 + 50 + 70 + 50 + 20 = 210\nSum of ages = 20 + 100 + 210 + 200 + 100 = 630\nMean = 630 ÷ 210 = 3\nMode = 3 (highest frequency 70)\nDifference = 3 − 3 = 0",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 191,
    "question": "Data — Number of students studying three subjects in four colleges:\nSubject | W | X | Y | Z\nPhysics | 420 | 435 | 412 | 285\nChemistry | 380 | 340 | 315 | 420\nMathematics | 256 | 310 | 295 | 345\n\nWhat is the ratio of the total number of students studying in the Physics to that of studying in Mathematics in all four colleges taken together?",
    "options": [
      "576 : 731",
      "776 : 603",
      "781 : 585",
      "775 : 601"
    ],
    "correct": 1,
    "answer": "776 : 603",
    "solution": "Physics = 420 + 435 + 412 + 285 = 1552\nMathematics = 256 + 310 + 295 + 345 = 1206\nRatio = 1552 : 1206 = 776 : 603",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 192,
    "question": "Data — Percentage distribution of runs scored by a batsman in a test innings:\nType | Share of runs\nOnes | 25%\nTwos | 20%\nThrees | 15%\nFours | 30%\nSixes | 10%\n\nIf the batsman has scored a total of 440 runs, how many runs did he score by hitting fours?",
    "options": [
      "224",
      "172",
      "132",
      "88"
    ],
    "correct": 2,
    "answer": "132",
    "solution": "Runs from fours = 30% of 440\n= 0.3 × 440 = 132",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 193,
    "question": "Data — Runs scored in IPL matches by four Indian batsmen in a year:\nPlayer | Runs scored\nP | 800\nQ | 620\nR | 1200\nS | 650\n\nWhat is the total number of runs scored by all four batsmen?",
    "options": [
      "3300",
      "3270",
      "2900",
      "3760"
    ],
    "correct": 1,
    "answer": "3270",
    "solution": "Total = 800 + 620 + 1200 + 650\n= 3270",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 194,
    "question": "Data — Percentage of population below poverty line and male : female ratios in four states:\nState | % below poverty line | Below line M : F | Above line M : F\nP | 13 | 1 : 2 | 1 : 4\nQ | 19 | 2 : 5 | 3 : 5\nR | 11 | 3 : 4 | 2 : 9\nS | 15 | 1 : 6 | 7 : 4\n\nIf the population of states Q and S is 14,700 each, then what is the total number of males below poverty line in these states?",
    "options": [
      "1479",
      "1276",
      "1364",
      "1113"
    ],
    "correct": 3,
    "answer": "1113",
    "solution": "Q below line = 19% of 14700 = 2793; males = 2/7 × 2793 = 798\nS below line = 15% of 14700 = 2205; males = 1/7 × 2205 = 315\nTotal = 798 + 315 = 1113",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 195,
    "question": "Data — Male and female volunteers for helping handicapped people in four districts:\nDistrict | Male | Female\nA | 40 | 30\nB | 25 | 35\nC | 20 | 30\nD | 45 | 25\n\nFind the number of volunteers altogether.",
    "options": [
      "230",
      "250",
      "260",
      "240"
    ],
    "correct": 1,
    "answer": "250",
    "solution": "A = 70, B = 60, C = 50, D = 70\nTotal = 70 + 60 + 50 + 70 = 250",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "Data — Cars produced (in lakhs) by six brands:\nBrand | 2018 | 2019 | 2020 | 2021 | 2022 | 2023\nA | 36 | 40 | 42 | 45 | 47 | 42\nB | 23 | 37 | 28 | 32 | 34 | 26\nC | 45 | 47 | 51 | 54 | 56 | 48\nD | 35 | 37 | 42 | 32 | 36 | 28\nE | 57 | 56 | 52 | 38 | 48 | 42\nF | 43 | 45 | 56 | 41 | 52 | 40\n\nWhich brand production is the highest, and in which year?",
    "options": [
      "C and 2022",
      "E and 2019",
      "F and 2020",
      "E and 2018"
    ],
    "correct": 3,
    "answer": "E and 2018",
    "solution": "The largest value in the table is 57 lakh\nIt belongs to brand E in 2018",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 197,
    "question": "Data — Literacy and gender ratios of the population (only male and female):\nState | % literate | Literate M : F | Illiterate M : F\nA | 55 | 5 : 6 | 4 : 5\nB | 72 | 1 : 1 | 3 : 2\nC | 78 | 4 : 3 | 3 : 2\n\nIf the literate male population of state A is 5,00,000, then the total population of the state is:",
    "options": [
      "20,00,000",
      "16,00,000",
      "30,00,000",
      "40,00,000"
    ],
    "correct": 0,
    "answer": "20,00,000",
    "solution": "Literate males = 5/11 of literates = 5/11 × 55% of P = 25% of P\n0.25P = 5,00,000\nP = 20,00,000",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 198,
    "question": "Data — Annual agricultural production in a region (total 8600 tonnes):\nCrop | Share\nRice | 25%\nWheat | 23%\nPulses | 21%\nGrams | 17%\nMaize | 14%\n\nWhat is the annual production of rice in the region?",
    "options": [
      "5012 tonnes",
      "1052 tonnes",
      "2150 tonnes",
      "2051 tonnes"
    ],
    "correct": 2,
    "answer": "2150 tonnes",
    "solution": "Rice = 25% of 8600\n= 8600 ÷ 4 = 2150 tonnes",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 199,
    "question": "Data — Cars of three types manufactured by a company:\nCar | 2020 | 2021 | 2022\nX | 2560 | 3201 | 3551\nY | 2250 | 2802 | 3020\nZ | 2750 | 2550 | 2600\n\nWhat is the average number of cars manufactured by the company in the year 2022?",
    "options": [
      "3227",
      "2851",
      "3057",
      "2720"
    ],
    "correct": 2,
    "answer": "3057",
    "solution": "2022 total = 3551 + 3020 + 2600 = 9171\nAverage = 9171 ÷ 3 = 3057",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 200,
    "question": "Data — Sales of three products by four companies:\nCompany | P | Q | R\nA | 8 | 6 | 9\nB | 5 | 7 | 8\nC | 6 | 9 | 8\nD | 7 | 5 | 8\n\nWhat percentage is the total production by company C, of the total production by company A?",
    "options": [
      "110%",
      "90%",
      "105%",
      "100%"
    ],
    "correct": 3,
    "answer": "100%",
    "solution": "A = 8 + 6 + 9 = 23\nC = 6 + 9 + 8 = 23\nC as % of A = 23/23 × 100 = 100%",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "Data — Production of bikes (in thousands):\nBike | 2015 | 2016 | 2017 | 2018\nA | 157 | 194 | 271 | 290\nB | 138 | 225 | 146 | 206\nC | 255 | 227 | 213 | 239\nD | 196 | 304 | 162 | 224\n\nThe number of years in which the production of bikes of type C is less than the average production of type A bikes over the years is:",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Average of A = (157 + 194 + 271 + 290)/4 = 912/4 = 228\nC values below 228: 227 (2016) and 213 (2017)\nNumber of years = 2",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "Data — Expenditures of a company (in lakh rupees) per annum:\nYear | Salary | Fuel and Transport | Bonus | Interest on Loans | Taxes\n2010 | 310 | 98 | 3.84 | 23.4 | 83\n2011 | 324 | 112 | 3.68 | 32.5 | 108\n2012 | 338 | 101 | 3.00 | 41.6 | 74\n2013 | 346 | 133 | 2.52 | 36.4 | 88\n2014 | 410 | 142 | 3.96 | 49.4 | 98\n\nThe total amount of bonus paid by the company during the given period is approximately what percentage of the total amount of salary paid during this period? (Rounded off to the nearest integer.)",
    "options": [
      "1.5%",
      "1%",
      "2.5%",
      "2%"
    ],
    "correct": 1,
    "answer": "1%",
    "solution": "Total bonus = 3.84 + 3.68 + 3.00 + 2.52 + 3.96 = 17\nTotal salary = 310 + 324 + 338 + 346 + 410 = 1728\n17/1728 × 100 ≈ 0.98% ≈ 1%",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 203,
    "question": "Data — Actual and targeted production of electric cars:\nYear | Actual | Targeted\n2019 | 36 | 40\n2020 | 32 | 44\n2021 | 59 | 70\n2022 | 65 | 80\n\nWhat is the ratio of the total targeted production of cars in 2021 and 2022 to the actual production of cars from 2019 to 2022 taken together?",
    "options": [
      "25 : 36",
      "36 : 25",
      "25 : 32",
      "32 : 25"
    ],
    "correct": 2,
    "answer": "25 : 32",
    "solution": "Targeted 2021 + 2022 = 70 + 80 = 150\nActual 2019–2022 = 36 + 32 + 59 + 65 = 192\n150 : 192 = 25 : 32",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 204,
    "question": "Data — Number of students (out of 100) by marks out of 50:\nSubject | 40 and above | 30 and above | 20 and above | 10 and above | 0 and above\nPhysics | 9 | 32 | 80 | 92 | 100\nChemistry | 4 | 21 | 66 | 81 | 100\n\nIf a minimum of 40% marks in Chemistry is required to pursue higher studies in Chemistry, how many students will be eligible to pursue higher studies in Chemistry?",
    "options": [
      "25",
      "21",
      "45",
      "66"
    ],
    "correct": 3,
    "answer": "66",
    "solution": "40% of 50 = 20 marks\nChemistry students with 20 and above = 66",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "Data — Number of students who passed the GATE exam:\nYear | Students\n2018 | 140\n2019 | 180\n2020 | 130\n\nWhat was the percentage increase in the number of students in 2019 over 2018 (rounded off to two decimal places)?",
    "options": [
      "29.52%",
      "35.79%",
      "28.57%",
      "32.25%"
    ],
    "correct": 2,
    "answer": "28.57%",
    "solution": "Increase = 180 − 140 = 40\n% increase = 40/140 × 100\n≈ 28.57%",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 206,
    "question": "Data — Share prices (in ₹) on three stock exchanges:\nCompany | Hyderabad High | Hyderabad Low | Mumbai High | Mumbai Low | Bengaluru High | Bengaluru Low\nA | 150 | 140 | 180 | 165 | 160 | 155\nB | 250 | 225 | 325 | 315 | 300 | 290\nC | 180 | 175 | 195 | 180 | 190 | 185\nD | 350 | 325 | 410 | 395 | 390 | 375\n\nFor C, the low rates of shares are less than the average of the low rates of shares of the same company in the stock exchange(s) at ____.",
    "options": [
      "Hyderabad",
      "Bengaluru",
      "Mumbai",
      "Hyderabad and Mumbai"
    ],
    "correct": 0,
    "answer": "Hyderabad",
    "solution": "C's low rates: 175, 180, 185\nAverage = 540/3 = 180\nOnly Hyderabad (175) is below 180",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 207,
    "question": "Data — Sales of motorbikes (in thousands):\nManufacturer | 2016 | 2017 | 2018 | 2019 | 2020\nP | 220 | 225 | 235 | 240 | 260\nQ | 280 | 290 | 310 | 310 | 330\nR | 350 | 375 | 385 | 390 | 400\nS | 400 | 420 | 430 | 440 | 450\n\nFind the ratio of the total number of sales of the motorbikes of manufacturer Q to the total number of sales of the motorbikes of manufacturer S from 2016 to 2020.",
    "options": [
      "74 : 103",
      "76 : 107",
      "72 : 105",
      "78 : 107"
    ],
    "correct": 1,
    "answer": "76 : 107",
    "solution": "Q total = 280 + 290 + 310 + 310 + 330 = 1520\nS total = 400 + 420 + 430 + 440 + 450 = 2140\n1520 : 2140 = 76 : 107",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "Data — Expenditure of a factory (in ₹ lakh) per annum:\nYear | Salary | Transport | Bonus | Loan Interest\n1998 | 125 | 38 | 8 | 25\n1999 | 135 | 45 | 18 | 37\n2000 | 149 | 57 | 37 | 39\n2001 | 153 | 63 | 50 | 43\n\nWhat was the average expenditure (in ₹ lakh) on transport per year that the factory had to pay during the given period?",
    "options": [
      "50.75",
      "45.58",
      "48.75",
      "56.63"
    ],
    "correct": 0,
    "answer": "50.75",
    "solution": "Transport total = 38 + 45 + 57 + 63 = 203\nAverage = 203 ÷ 4 = 50.75",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 209,
    "question": "Data — expenditures of a company (in thousands of rupees), 2015 to 2019:\nYear | Salary | Fuel and Transport | Bonus | Interest on loans | Taxes\n2015 | 288 | 98 | 3 | 23.4 | 83\n2016 | 343 | 112 | 2.52 | 32.5 | 108\n2017 | 324 | 101 | 3.84 | 41.6 | 74\n2018 | 336 | 133 | 3.68 | 36.4 | 88\n2019 | 420 | 142 | 3.96 | 49.6 | 98\n\nWhat is the average amount (in ₹) paid by the company on fuel and transport per year from 2015 to 2019?",
    "options": [
      "1,15,200",
      "1,17,200",
      "1,16,500",
      "1,18,200"
    ],
    "correct": 1,
    "answer": "1,17,200",
    "solution": "Fuel and transport total = 98 + 112 + 101 + 133 + 142 = 586 thousand\nAverage = 586 ÷ 5 = 117.2 thousand = ₹1,17,200",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "Data — televisions sold by different showrooms, 2015 to 2019:\nYear | A | B | C | D\n2015 | 212 | 200 | 205 | 208\n2016 | 210 | 215 | 225 | 220\n2017 | 190 | 204 | 212 | 205\n2018 | 198 | 212 | 222 | 224\n2019 | 218 | 192 | 205 | 203\n\nFind the difference between the sale of televisions from showrooms A, B and C in 2017 and the sale of televisions from showrooms B, C and D in 2019.",
    "options": [
      "3",
      "6",
      "8",
      "5"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "A + B + C in 2017 = 190 + 204 + 212 = 606\nB + C + D in 2019 = 192 + 205 + 203 = 600\nDifference = 606 − 600 = 6",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "Data — sale of fruits in a day at a shop (share of total):\nFruit | Share\nApples | 20%\nBananas | 40%\nOranges | 30%\nSweet lime | 10%\n\nIf the total number of fruits sold by a fruit seller in a day is 1200, then the number of bananas sold is ___.",
    "options": [
      "520",
      "360",
      "480",
      "240"
    ],
    "correct": 2,
    "answer": "480",
    "solution": "Bananas = 40% of 1200\n= 0.4 × 1200 = 480",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 212,
    "question": "Data — percentage distribution of a company's total expenditure in 2010:\nExpense head | Share (%)\nInfrastructure | 20\nTransport | 12.5\nAdvertisement | 15\nTaxes | 10\nR&D | 5\nSalary | 20\nInterest on loans | 17.5\n\nIf the expenditure on advertisement is ₹2.1 crore, then the difference between the expenditure on transport and taxes is?",
    "options": [
      "₹32 lakh",
      "₹42 lakh",
      "₹35 lakh",
      "₹30 lakh"
    ],
    "correct": 2,
    "answer": "₹35 lakh",
    "solution": "15% = ₹2.1 crore = ₹210 lakh, so 1% = ₹14 lakh\nTransport − Taxes = 12.5% − 10% = 2.5%\n2.5 × 14 = ₹35 lakh",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 213,
    "question": "Data — students choosing each discipline:\nDiscipline | Boys | Girls\nEngineering | 120 | 80\nMedical | 80 | 120\n\nWhat percentage of students who chose medical are boys?",
    "options": [
      "40%",
      "50%",
      "45%",
      "30%"
    ],
    "correct": 0,
    "answer": "40%",
    "solution": "Medical students = 80 + 120 = 200\nBoys = 80/200 × 100 = 40%",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 214,
    "question": "Data — money spent (in degrees of a pie chart) on various sports by a sports academy in a year:\nSport | Degrees\nCricket | 100°\nSwimming | 60°\nBadminton | 45°\nTennis | 65°\nSoccer | 35°\nRugby | 25°\nHockey | 30°\n\nIf ₹42,000 were spent on Soccer, then the money spent on Badminton, Tennis and Rugby taken together is what percentage (rounded off to 2 decimal places) more/less than the money spent on Cricket, Swimming and Hockey taken together?",
    "options": [
      "Less, 28.95%",
      "Less, 34.87%",
      "More, 34.87%",
      "More, 28.95%"
    ],
    "correct": 0,
    "answer": "Less, 28.95%",
    "solution": "Badminton + Tennis + Rugby = 45 + 65 + 25 = 135°\nCricket + Swimming + Hockey = 100 + 60 + 30 = 190°\n(190 − 135)/190 × 100 = 28.95% less\nThe ₹42,000 figure is not needed for a percentage",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "Data — expenditure in book publishing by a publisher under various heads:\nHead | Share\nPrinting | 30%\nPaper | 25%\nBinding | 15%\nRoyalty | 20%\nOthers | 10%\n\nGiven that marked price of a book is ₹270, what is the cost of paper to publish a single copy of the book if the marked price of a book is 20% more than its cost price?",
    "options": [
      "₹56.25",
      "₹58.45",
      "₹68.75",
      "₹62.15"
    ],
    "correct": 0,
    "answer": "₹56.25",
    "solution": "Cost price = 270 ÷ 1.2 = ₹225\nPaper = 25% of 225 = ₹56.25",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 216,
    "question": "Data — scooters manufactured (in thousands) by four companies, 2012 to 2015:\nYear | A | B | C | D\n2012 | 360 | 420 | 380 | 520\n2013 | 580 | 940 | 570 | 980\n2014 | 1000 | 780 | 1020 | 1090\n2015 | 1240 | 950 | 1180 | 1660\n\nThe average number of scooters produced by company D is what per cent (rounded off to 2 decimal places) more than the combined average number of scooters produced by the three companies A, B, and C?",
    "options": [
      "52.75%",
      "35.35%",
      "44.66%",
      "27.25%"
    ],
    "correct": 1,
    "answer": "35.35%",
    "solution": "D total = 4250, average = 4250 ÷ 4 = 1062.5\nA + B + C total = 3180 + 3090 + 3150 = 9420, average = 9420 ÷ 12 = 785\n(1062.5 − 785)/785 × 100 = 35.35%",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 217,
    "question": "Data — employees in five companies with percentage of males and females:\nCompany | Total employees | Males (%) | Females (%)\nA | 600 | 75 | 25\nB | 570 | 65 | 35\nC | 700 | 70 | 30\nD | 800 | 55 | 45\nE | 850 | 60 | 40\n\nFind the number of females in companies A, C and E put together.",
    "options": [
      "650",
      "675",
      "725",
      "700"
    ],
    "correct": 3,
    "answer": "700",
    "solution": "A: 25% of 600 = 150\nC: 30% of 700 = 210\nE: 40% of 850 = 340\nTotal = 700",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 218,
    "question": "Data — expenditure of a company (in ₹ lakh) per annum:\nYear | Salary | Bonus | Interest on loans | Fuel and transport | Taxes\n2005 | 348 | 3.00 | 25.0 | 110 | 75\n2006 | 405 | 4.25 | 28.5 | 145 | 90\n2007 | 458 | 4.50 | 30.5 | 120 | 120\n2008 | 389 | 4.85 | 38.0 | 168 | 100\n2009 | 425 | 4.90 | 48.5 | 190 | 140\n\nThe total amount of bonus paid by the company during the given period is what percentage of the total amount of fuels and transport paid during this period (correct to two places of decimals)?",
    "options": [
      "2.93%",
      "3.29%",
      "2.39%",
      "3.92%"
    ],
    "correct": 0,
    "answer": "2.93%",
    "solution": "Bonus total = 3 + 4.25 + 4.5 + 4.85 + 4.9 = 21.5\nFuel and transport total = 110 + 145 + 120 + 168 + 190 = 733\n21.5/733 × 100 ≈ 2.93%",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 219,
    "question": "Data — sales of a company in two seasons (in ₹):\nSeason | Month | Sales\nSummer | May | 25,000\nSummer | June | 24,000\nSummer | July | 18,000\nWinter | November | 35,000\nWinter | December | 26,000\nWinter | January | 22,000\n\nWhat is the percentage share of sales during months of June and July to the total sales?",
    "options": [
      "30%",
      "24%",
      "28%",
      "33%"
    ],
    "correct": 2,
    "answer": "28%",
    "solution": "Total = 25 + 24 + 18 + 35 + 26 + 22 = 150 thousand\nJune + July = 42 thousand\n42/150 × 100 = 28%",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 220,
    "question": "Data — marks of 6 students (each subject out of 100):\nStudent | English | Hindi | Maths | Physics | Chemistry | Biology\nA | 70 | 60 | 99 | 80 | 80 | 75\nB | 75 | 65 | 85 | 75 | 75 | 70\nC | 80 | 80 | 70 | 60 | 70 | 60\nD | 72 | 63 | 65 | 70 | 60 | 60\nE | 70 | 60 | 60 | 60 | 55 | 55\nF | 60 | 60 | 70 | 70 | 60 | 50\n\nFind the percentage scored by C.",
    "options": [
      "70%",
      "68%",
      "75%",
      "65%"
    ],
    "correct": 0,
    "answer": "70%",
    "solution": "C's total = 80 + 80 + 70 + 60 + 70 + 60 = 420\nOut of 600: 420/600 × 100 = 70%",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "Data — marks obtained by four students (maximum 175 per subject):\nStudent | Mathematics | Physics | Chemistry | English\nAmit | 105 | 98 | 109 | 86\nGunja | 112 | 119 | 99 | 97\nArpit | 103 | 121 | 94 | 100\nKavya | 108 | 102 | 104 | 120\n\nWhat is the aggregate percentage of marks obtained by Gunja in all the four subjects?",
    "options": [
      "58",
      "61",
      "67",
      "71"
    ],
    "correct": 1,
    "answer": "61",
    "solution": "Gunja's total = 112 + 119 + 99 + 97 = 427\nMaximum = 4 × 175 = 700\n427/700 × 100 = 61%",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 222,
    "question": "Data — quarterly profit (in ₹ lakh) of a departmental store, 1997 to 2000:\nQuarter | 1997 | 1998 | 1999 | 2000\nQuarter 1 | 135 | 65 | 120 | 150\nQuarter 2 | 115 | 75 | 160 | 180\nQuarter 3 | 90 | 100 | 170 | 210\nQuarter 4 | 70 | 120 | 190 | 230\n\nWhat was the percentage increase in annual profit of the departmental store from 1997 to 2000?",
    "options": [
      "87 33/41%",
      "84 33/41%",
      "83 33/41%",
      "85 33/41%"
    ],
    "correct": 0,
    "answer": "87 33/41%",
    "solution": "1997 total = 135 + 115 + 90 + 70 = 410\n2000 total = 150 + 180 + 210 + 230 = 770\nIncrease = 360/410 × 100 = 3600/41 = 87 33/41%",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 223,
    "question": "Data — students admitted to different classes of a school in 2022-23 (share of total):\nClass | Share\nVIII | 15%\nIX | 24%\nX | 25%\nXI | 18%\nXII | 18%\n\nHow many students were more in Class 10 than in Class 12 if 600 students were admitted in to Class 8?",
    "options": [
      "298",
      "240",
      "295",
      "280"
    ],
    "correct": 3,
    "answer": "280",
    "solution": "15% = 600, so 1% = 40 students\nClass 10 − Class 12 = 25% − 18% = 7%\n7 × 40 = 280",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 224,
    "question": "Data — sales of ball pens (in thousands) from six shops:\nShop | 2011 | 2012\nS1 | 80 | 110\nS2 | 70 | 90\nS3 | 90 | 120\nS4 | 60 | 70\nS5 | 80 | 60\nS6 | 90 | 80\n\nWhat is the ratio of the total sales of shop S2 for both years to the total sales of shop S5 for both years?",
    "options": [
      "5 : 8",
      "3 : 7",
      "7 : 5",
      "8 : 7"
    ],
    "correct": 3,
    "answer": "8 : 7",
    "solution": "S2 = 70 + 90 = 160\nS5 = 80 + 60 = 140\nRatio = 160 : 140 = 8 : 7",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 225,
    "question": "Data — sales of a company (in ₹ crore):\nYear | Sales\n2017 | 512\n2018 | 205\n2019 | 345\n2020 | 457\n2021 | 365\n2022 | 584\n\nThe mean of the highest and lowest sales (in ₹ crore) is:",
    "options": [
      "394.5",
      "326.7",
      "484.2",
      "412.3"
    ],
    "correct": 0,
    "answer": "394.5",
    "solution": "Highest = 584 (2022), lowest = 205 (2018)\nMean = (584 + 205)/2 = 394.5",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "Data — number of candidates appearing in an interview for different posts:\nPost | Candidates appearing\nA | 5500\nB | 8200\nC | 8600\nD | 9900\nE | 5300\nF | 5100\n\nWhat is the average number of candidates appearing for the posts C, D, E and F?",
    "options": [
      "7600",
      "8000",
      "7500",
      "7225"
    ],
    "correct": 3,
    "answer": "7225",
    "solution": "Sum for C, D, E, F = 8600 + 9900 + 5300 + 5100 = 28900\nAverage = 28900 ÷ 4 = 7225",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 227,
    "question": "Data — expenditure (₹ crore) and profit % of three companies, where Income = Expenditure + Expenditure × Profit%/100:\nYear | A Expenditure | A Profit | B Expenditure | B Profit | C Expenditure | C Profit\n2002 | 24 | 50% | 20 | 40% | 40 | 45%\n2003 | 30 | 45% | 15 | 25% | 50 | 55%\n2004 | 36 | 40% | 25 | 35% | 60 | 65%\n2005 | 40 | 60% | 35 | 48% | 80 | 75%\n\nWhat is the income (in ₹ crore) of Company C in the year 2003?",
    "options": [
      "77.5",
      "75.7",
      "69.8",
      "105"
    ],
    "correct": 0,
    "answer": "77.5",
    "solution": "Company C, 2003: expenditure 50, profit 55%\nIncome = 50 + 50 × 55/100 = 50 + 27.5 = 77.5",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 228,
    "question": "Data — central angles of a pie chart of a country's expenditure (₹ lakh) on sports in a year:\nSport | Angle\nTennis | 85°\nFootball | 78°\nGolf | 48°\nSwimming | 45°\nCricket | 60°\nBasketball | 52°\n\nWhat is the average expenditure (in ₹ lakh) on tennis, golf, swimming and basketball, if the expenditure on cricket is ₹72 lakh?",
    "options": [
      "138",
      "44",
      "69",
      "120"
    ],
    "correct": 2,
    "answer": "69",
    "solution": "60° = ₹72 lakh, so 1° = ₹1.2 lakh\nTennis + golf + swimming + basketball = 85 + 48 + 45 + 52 = 230°\nAverage = 230 ÷ 4 = 57.5°\n57.5 × 1.2 = ₹69 lakh",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 229,
    "question": "Data — candidates appeared and percentage qualified in a public examination (---- = missing):\nYear | X Appeared | X Qualified % | Z Appeared | Z Qualified %\n2008 | 480 | 70% | ---- | 70%\n2009 | 560 | 75% | ---- | 80%\n2010 | ---- | 60% | 650 | 50%\n2011 | 450 | 89% | 720 | 72%\n2012 | 790 | ---- | 660 | ----\n\nThe number of appeared candidates from State Z increased by 100% from 2008 to 2009. If the total number of qualified candidates from State Z in 2008 and 2009 together is 552, what is the number of appeared candidates from State Z in 2009?",
    "options": [
      "600",
      "240",
      "480",
      "360"
    ],
    "correct": 2,
    "answer": "480",
    "solution": "Let Z's 2008 appeared = x; then 2009 = 2x\nQualified: 0.7x + 0.8 × 2x = 2.3x = 552\nx = 240\n2009 appeared = 2 × 240 = 480",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 230,
    "question": "Data — production of printers (in thousands) by four plants:\nYear | Plant 1 | Plant 2 | Plant 3 | Plant 4\n2018 | 35 | 25 | 40 | 45\n2019 | 43 | 44 | 44 | 40\n2020 | 48 | 39 | 36 | 30\n2021 | 32 | 40 | 35 | 48\n2022 | 42 | 44 | 30 | 42\n\nWhat is the difference between the average production of plant 1 and plant 2 during five years?",
    "options": [
      "1400",
      "1600",
      "3000",
      "3840"
    ],
    "correct": 1,
    "answer": "1600",
    "solution": "Plant 1 total = 200 → average 40 thousand\nPlant 2 total = 192 → average 38.4 thousand\nDifference = 1.6 thousand = 1600",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 231,
    "question": "Data — sales of books (in thousands) by branch:\nBranch | 2000 | 2001\nB1 | 80 | 105\nB2 | 75 | 65\nB3 | 95 | 110\nB4 | 85 | 95\nB5 | 75 | 95\nB6 | 70 | 80\n\nWhat is the ratio of the total sales of branch B2 for both years to the total sales of branch B4 for both years?",
    "options": [
      "3 : 5",
      "7 : 9",
      "2 : 3",
      "6 : 7"
    ],
    "correct": 1,
    "answer": "7 : 9",
    "solution": "B2 = 75 + 65 = 140\nB4 = 85 + 95 = 180\nRatio = 140 : 180 = 7 : 9",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "Data — number of students present in a class:\nDay | Students\nMonday | 25\nTuesday | 30\nWednesday | 20\nThursday | 35\n\nThe average number of students present on Monday, Tuesday and Wednesday is:",
    "options": [
      "24",
      "20",
      "25",
      "30"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "Total = 25 + 30 + 20 = 75\nAverage = 75 ÷ 3 = 25",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "Data — distance jogged in a week:\nDay | Distance (km)\nMonday | 6\nTuesday | 5.5\nWednesday | 5.5\nThursday | 7\nFriday | 5\nSaturday | 3.5\nSunday | 7.5\n\nIf 300 calories are burned by jogging 6 km, then how many calories were burnt in the given week?",
    "options": [
      "1600",
      "2000",
      "2200",
      "1800"
    ],
    "correct": 1,
    "answer": "2000",
    "solution": "Total distance = 6 + 5.5 + 5.5 + 7 + 5 + 3.5 + 7.5 = 40 km\nCalories per km = 300 ÷ 6 = 50\nTotal = 40 × 50 = 2000",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 234,
    "question": "Data — percentage distribution of the expenditure incurred in publishing a book:\nItem | Share\nPaper cost | 25%\nRoyalty | 15%\nTransport cost | 17%\nPrinting cost | 20%\nBinding | 23%\n\nWhat is the central angle of the sector corresponding to the expenditure incurred on binding?",
    "options": [
      "82.8°",
      "48.8°",
      "78.8°",
      "61.8°"
    ],
    "correct": 0,
    "answer": "82.8°",
    "solution": "Central angle = 23% of 360°\n= 0.23 × 360 = 82.8°",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "Data — year-wise percentage hike in the fuel price with respect to the previous year:\nYear | Hike (%)\n2015 | 8\n2016 | 10.5\n2017 | 6\n2018 | 7\n2019 | 8\n2020 | 10\n2021 | 11\n\nIn how many years did the fuel prices NOT rise?",
    "options": [
      "1",
      "5",
      "2",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "Every year shows a positive hike over the previous year.\nSo the price rose every year; years with no rise = 0",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 236,
    "question": "Data — percentage distribution of the expenditure incurred in publishing a book:\nItem | Share\nPrinting cost | 25%\nPromotion cost | 14%\nBinding | 16%\nPaper cost | 20%\nTransportation cost | 10%\nRoyalty | 15%\n\nIf the expenditure on royalty in publishing certain number of books be ₹43,500, then what is the combined expenditure (in ₹) on transportation, binding and printing?",
    "options": [
      "1,79,900",
      "1,97,900",
      "1,79,400",
      "1,47,900"
    ],
    "correct": 3,
    "answer": "1,47,900",
    "solution": "15% = ₹43,500 → 1% = ₹2,900\nTransportation + binding + printing = 10 + 16 + 25 = 51%\n51 × 2900 = ₹1,47,900",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 237,
    "question": "Data — monthly production of electric bulbs in the second half of 2021:\nMonth | Bulbs\nJuly | 550\nAugust | 450\nSeptember | 400\nOctober | 375\nNovember | 500\nDecember | 650\n\nWhat is the percentage decrement in the production of electric bulbs in October as compared to the production in July? (Correct up to two decimal places.)",
    "options": [
      "30.28%",
      "29.82%",
      "31.82%",
      "32.28%"
    ],
    "correct": 2,
    "answer": "31.82%",
    "solution": "Decrease = 550 − 375 = 175\nPercentage = 175/550 × 100 ≈ 31.82%",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "Data — total students and vegetarian students by class:\nClass | Total students | Vegetarian students\nXII | 150 | 105\nXI | 165 | 100\nX | 125 | 80\nIX | 140 | 90\n\nWhat is the percentage of non-vegetarian students in class XII?",
    "options": [
      "30%",
      "35%",
      "25%",
      "40%"
    ],
    "correct": 0,
    "answer": "30%",
    "solution": "Non-vegetarian in XII = 150 − 105 = 45\nPercentage = 45/150 × 100 = 30%",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "Data — sale of bicycles (in lakhs):\nYear | B1 | B2\n2001 | 95 | 184\n2002 | 130 | 200\n2003 | 150 | 216\n\nFrom 2001 to 2003, the total sale of bicycles B1 is what percent of the total sale of bicycles B2?",
    "options": [
      "56.7%",
      "68.2%",
      "62.5%",
      "70.6%"
    ],
    "correct": 2,
    "answer": "62.5%",
    "solution": "B1 total = 95 + 130 + 150 = 375\nB2 total = 184 + 200 + 216 = 600\n375/600 × 100 = 62.5%",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "Data — students admitted to a university for higher education:\nYear | Students\n2010 | 450\n2011 | 540\n2012 | 370\n2013 | 680\n\nWhat is the average number of students admitted into the university from 2010 to 2013?",
    "options": [
      "495",
      "499",
      "522",
      "510"
    ],
    "correct": 3,
    "answer": "510",
    "solution": "Total = 450 + 540 + 370 + 680 = 2040\nAverage = 2040 ÷ 4 = 510",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 241,
    "question": "Data — percentage share of estimated expenses of a family (total estimated expenditure ₹2,50,000):\nItem | Share (%)\nRent | 18\nEducation | 16\nTransport | 18\nFood | 17\nElectricity | 11\nInternet | 20\n\nIt was found that the actual expenditure on electricity was 10% more than the estimated expenditure, and the actual expenditure on rent was 20% less than estimated. All other expenses were same as that of the estimates. What was the total actual expenditure?",
    "options": [
      "₹2,40,750",
      "₹2,52,500",
      "₹2,48,750",
      "₹2,43,750"
    ],
    "correct": 3,
    "answer": "₹2,43,750",
    "solution": "Electricity change = +10% of 11% = +1.1% of total\nRent change = −20% of 18% = −3.6% of total\nNet change = −2.5% of 2,50,000 = −6,250\nActual = ₹2,43,750",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 242,
    "question": "Data — daily consumption (grams per day):\nYear | Rice | Wheat | Pulses | Vegetables\n2019 | 450 | 55 | 160 | 280\n2020 | 430 | 60 | 150 | 300\n2021 | 380 | 65 | 140 | 320\n2022 | 350 | 70 | 125 | 400\n2023 | 350 | 80 | 120 | 350\n\nFor which year is the daily consumption equal to that of another given year?",
    "options": [
      "2021 and 2023",
      "2019 and 2023",
      "2019 and 2022",
      "2020 and 2022"
    ],
    "correct": 2,
    "answer": "2019 and 2022",
    "solution": "Totals: 2019 = 945, 2020 = 940, 2021 = 905\n2022 = 945, 2023 = 900\n2019 and 2022 both total 945 g/day",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 243,
    "question": "Data — percentage of students passing out of college M:\nYear | College M\n2018 | 68\n2019 | 72\n2020 | 40\n2021 | 80\n2022 | 92\n\nWhat is the percentage increase in the number of students passing out of college M in the year 2022 as compared to the previous year?",
    "options": [
      "10%",
      "25%",
      "15%",
      "20%"
    ],
    "correct": 2,
    "answer": "15%",
    "solution": "2021 = 80, 2022 = 92\nIncrease = 12\n12/80 × 100 = 15%",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "Data — zone-wise survey of people of a country who take tea:\nTake tea | East | West | North | South\nMore than 3 times a day | 1732 | 1842 | 6045 | 2741\n1 to 3 times a day | 1462 | 2328 | 2584 | 4264\nTwice a week | 2280 | 2529 | 1123 | 3598\nOnly once a week | 4059 | 1874 | 3169 | 7051\nNever | 317 | 127 | 223 | 293\n\nThe ratio of the total number of people surveyed who take tea more than 3 times a day to the number of people who do not take tea at all is:",
    "options": [
      "5 : 107",
      "8 : 103",
      "101 : 5",
      "103 : 8"
    ],
    "correct": 3,
    "answer": "103 : 8",
    "solution": "More than 3 times = 1732 + 1842 + 6045 + 2741 = 12360\nNever = 317 + 127 + 223 + 293 = 960\n12360 : 960 = 103 : 8",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 245,
    "question": "Data — sales (in units) of a company in different cities, 2022:\nCity | June | July\nDelhi | 252 | 332\nMumbai | 325 | 248\nChennai | 362 | 247\nKolkata | 245 | 195\nPune | 218 | 284\n\nWhat is the difference between Delhi's sales for the month of June and Chennai's sales for the month of July?",
    "options": [
      "155",
      "5",
      "30",
      "80"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Delhi June = 252\nChennai July = 247\nDifference = 5",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 246,
    "question": "Data — money spent (₹) and number of advertisements given by a company in newspapers:\nYear | Money NY Times | Money The Telegraph | Money Others | Ads NY Times | Ads The Telegraph | Ads Others\n2018 | 350000 | 360000 | 210000 | 10 | 12 | 15\n2019 | 480000 | 345000 | 289000 | 12 | 15 | 17\n2020 | 615000 | 400000 | 576000 | 15 | 20 | 36\n2021 | 760000 | 480000 | 440000 | 19 | 24 | 22\n2022 | 1400000 | 350000 | 309000 | 38 | 18 | 30\n\nWhat is the ratio of the money spent on each of the advertisements taken one from each of NY Times, The Telegraph and Others for the year 2021 to that for the year 2018?",
    "options": [
      "80 : 71",
      "71 : 80",
      "80 : 79",
      "79 : 80"
    ],
    "correct": 2,
    "answer": "80 : 79",
    "solution": "2021 per ad: 40000 + 20000 + 20000 = 80000\n2018 per ad: 35000 + 30000 + 14000 = 79000\nRatio = 80 : 79",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 247,
    "question": "Data — higher secondary students of a school by result:\nYear | 1st division | 2nd division | 3rd division | Fail\n2008 | 20 | 60 | 60 | 30\n2009 | 30 | 60 | 50 | 50\n2010 | 40 | 60 | 70 | 30\n\nWhat was the percentage of students who passed in the first division in 2009?",
    "options": [
      "16 15/19%",
      "15 13/19%",
      "16 13/19%",
      "15 15/19%"
    ],
    "correct": 3,
    "answer": "15 15/19%",
    "solution": "Total in 2009 = 30 + 60 + 50 + 50 = 190\n30 ÷ 190 × 100 = 300/19 = 15 15/19%",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "Data — expenditure on hobby classes of an institute (share of total):\nClass | Share\nDance | 5%\nMusic | 6%\nGuitar | 34%\nKeyboard | 22%\nDrama | 14%\nDrawing | 19%\n\nIf the total expenditure is ₹10,70,000, then find the central angle of the sector representing 'drawing'.",
    "options": [
      "70°",
      "68.4°",
      "19°",
      "90°"
    ],
    "correct": 1,
    "answer": "68.4°",
    "solution": "Central angle = 19% of 360°\n= 0.19 × 360 = 68.4°",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 249,
    "question": "Data — students in a class who answered each question correctly, incorrectly or did not attempt it (no negative or partial marking):\nQ. No | Marks | Answered correctly | Answered incorrectly | Not attempted\n1 | 1 | 20 | 10 | 10\n2 | 2 | 15 | 15 | 10\n3 | 5 | 20 | 20 | 0\n4 | 10 | 12 | 15 | 13\n\nFind the average of the marks obtained by the class in the examination.",
    "options": [
      "5.75",
      "5.25",
      "6.75",
      "6.25"
    ],
    "correct": 2,
    "answer": "6.75",
    "solution": "Class size = 20 + 10 + 10 = 40\nTotal marks = 20×1 + 15×2 + 20×5 + 12×10 = 270\nAverage = 270 ÷ 40 = 6.75",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 250,
    "question": "Data — blood groups of 240 donors (central angles of the pie chart):\nBlood group | Angle\nA | 90°\nB | 120°\nO | 80°\nAB | 70°\n\nWhat is the ratio of the average donors of blood groups 'A', 'O', and 'AB' to the donors of blood group 'B'?",
    "options": [
      "4 : 3",
      "3 : 4",
      "1 : 3",
      "2 : 3"
    ],
    "correct": 3,
    "answer": "2 : 3",
    "solution": "Donors are proportional to angles\nAverage of A, O, AB = (90 + 80 + 70) ÷ 3 = 80°\nRatio = 80 : 120 = 2 : 3",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 251,
    "question": "Data — India's exports in 2020:\nItem | Value in million US $\nElectronics | 720\nCotton | 680\nJewellery | 500\nSteel | 450\nSoftware | 850\n\nJewellery was what percentage of the total exports? (Rounded to two decimal places)",
    "options": [
      "14.63%",
      "15.78%",
      "15.63%",
      "14.34%"
    ],
    "correct": 2,
    "answer": "15.63%",
    "solution": "Total = 720 + 680 + 500 + 450 + 850 = 3200\n500 ÷ 3200 × 100 = 15.625 ≈ 15.63%",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "Data — production of three types of cars (in thousands) by an automobile company:\nYear | A | B | C\n2015 | 840 | 680 | 890\n2016 | 900 | 750 | 960\n2017 | 760 | 620 | 1000\n2018 | 800 | 540 | 1200\n\nThe total number of A-type cars produced by the company from 2015 to 2017 is what percentage (rounded off to the nearest integer) more or less than the total number of C-type cars produced by the company from 2016 to 2018?",
    "options": [
      "More, 21%",
      "More, 24%",
      "Less, 24%",
      "Less, 21%"
    ],
    "correct": 3,
    "answer": "Less, 21%",
    "solution": "A (2015–17) = 840 + 900 + 760 = 2500\nC (2016–18) = 960 + 1000 + 1200 = 3160\nLess by 660 ÷ 3160 × 100 ≈ 21%",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 253,
    "question": "Data — cars produced (in lakhs) by six brands:\nType | 2018 | 2019 | 2020 | 2021 | 2022 | 2023\nA | 36 | 40 | 42 | 45 | 47 | 42\nB | 23 | 37 | 28 | 32 | 34 | 26\nC | 45 | 47 | 51 | 54 | 56 | 48\nD | 35 | 37 | 42 | 32 | 36 | 28\nE | 57 | 56 | 52 | 38 | 48 | 42\nF | 43 | 45 | 56 | 41 | 52 | 40\n\nFind the difference in the average production of B and D during 2018-2023.",
    "options": [
      "5.5 lakhs",
      "6 lakhs",
      "5 lakhs",
      "4 lakhs"
    ],
    "correct": 2,
    "answer": "5 lakhs",
    "solution": "B total = 180 → average 30\nD total = 210 → average 35\nDifference = 5 lakhs",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "Data — pages printed by 3 printers over 3 days:\nDay | P | Q | R\nMonday | 100 | 130 | 200\nTuesday | 120 | 145 | 160\nWednesday | 180 | 85 | 120\n\nWhat is the ratio of the total number of pages printed by printer P over the course of three days to the total number of pages printed by printer Q during the same three days?",
    "options": [
      "11 : 10",
      "10 : 9",
      "10 : 11",
      "9 : 10"
    ],
    "correct": 1,
    "answer": "10 : 9",
    "solution": "P = 100 + 120 + 180 = 400\nQ = 130 + 145 + 85 = 360\n400 : 360 = 10 : 9",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "Data — sugar imports of a country (in thousand tonnes):\nYear | Imports\n2010 | 5325\n2011 | 4521\n2012 | 6231\n2013 | 8542\n2014 | 7456\n2015 | 6523\n2016 | 5544\n\nThe average imports (in thousand tonnes) of all the years is:",
    "options": [
      "6469",
      "6603",
      "6433",
      "6306"
    ],
    "correct": 3,
    "answer": "6306",
    "solution": "Total = 44142\nAverage = 44142 ÷ 7 = 6306",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "Data — students enrolled in different faculties of an institution:\nYear | Science | Commerce | Humanities\n2016 | 550 | 457 | 699\n2017 | 584 | 554 | 574\n2018 | 625 | 332 | 743\n2019 | 676 | 444 | 1223\n\nFrom 2016 to 2019, what is the difference between the total number of students enrolled in science and that of students enrolled in humanities?",
    "options": [
      "930",
      "804",
      "870",
      "912"
    ],
    "correct": 1,
    "answer": "804",
    "solution": "Science = 550 + 584 + 625 + 676 = 2435\nHumanities = 699 + 574 + 743 + 1223 = 3239\nDifference = 804",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "Data — total exports of goods of 5 companies (in ₹ lakhs):\nYear | R | S | T | U | V\n2012 | 60 | 40 | 15 | 45 | 25\n2013 | 30 | 60 | 70 | 15 | 90\n2014 | 51 | 25 | 55 | 100 | 110\n2015 | 45 | 51 | 20 | 70 | 65\n2016 | 24 | 35 | 60 | 55 | 125\n\nIf the ratio of exports to the imports of companies S and U in the year 2015 is 3 : 2 and 1 : 2, respectively, then the total imports (in ₹ lakhs) of companies S and U together in the year 2015 is:",
    "options": [
      "121",
      "174",
      "157",
      "187"
    ],
    "correct": 1,
    "answer": "174",
    "solution": "S imports = 51 × 2/3 = 34\nU imports = 70 × 2 = 140\nTotal = 174",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 258,
    "question": "Data — clerical and officer cadre employees recruited by four banks:\nYear | A Officer | A Clerk | B Officer | B Clerk | C Officer | C Clerk | D Officer | D Clerk\n2011 | 260 | 458 | 255 | 460 | 205 | 428 | 265 | 470\n2012 | 310 | 569 | 286 | 584 | 230 | 539 | 246 | 554\n2013 | 350 | 730 | 321 | 725 | 340 | 740 | 361 | 725\n2014 | 400 | 890 | 452 | 845 | 380 | 850 | 482 | 860\n\nCompute the ratio of the number of officer cadre employees of bank A to the number of officer cadre employees of bank C.",
    "options": [
      "8 : 7",
      "5 : 6",
      "7 : 8",
      "6 : 5"
    ],
    "correct": 0,
    "answer": "8 : 7",
    "solution": "A officers = 260 + 310 + 350 + 400 = 1320\nC officers = 205 + 230 + 340 + 380 = 1155\n1320 : 1155 = 8 : 7",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 259,
    "question": "Data — income of a person (in thousand rupees) per annum:\nYear | School Salary | Coaching | Home tuition\n2018 | 132 | 42 | 12\n2019 | 148 | 55 | 18\n2020 | 166 | 68 | 24\n2021 | 178 | 74 | 28\n2022 | 196 | 88 | 35\n\nWhat is the average income from school as a salary per year earned by the person over the given years?",
    "options": [
      "₹1,58,000",
      "₹1,74,000",
      "₹1,48,000",
      "₹1,64,000"
    ],
    "correct": 3,
    "answer": "₹1,64,000",
    "solution": "Total = 132 + 148 + 166 + 178 + 196 = 820 thousand\nAverage = 820 ÷ 5 = 164 thousand = ₹1,64,000",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "Data — sales of two kinds of bicycles (in lakhs) manufactured by a company:\nYear | B1 | B2\n2004 | 195 | 284\n2005 | 230 | 300\n2006 | 250 | 416\n\nFrom 2004 to 2006, what is the ratio of the total sales of bicycles B1 to the total sales of bicycles B2?",
    "options": [
      "9 : 10",
      "27 : 40",
      "40 : 27",
      "10 : 9"
    ],
    "correct": 1,
    "answer": "27 : 40",
    "solution": "B1 = 195 + 230 + 250 = 675\nB2 = 284 + 300 + 416 = 1000\n675 : 1000 = 27 : 40",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "Data — 1 litre bottles of soft drink produced by three companies (in lakhs):\nYear | A | B | C\n2016 | 38,000 | 43,000 | 51,000\n2017 | 41,000 | 52,000 | 57,000\n2018 | 53,000 | 65,000 | 63,000\n2019 | 30,000 | 35,000 | 32,000\n2020 | 20,000 | 25,000 | 28,000\n\nWhat is the difference in average production of A and C during 2016-2018 (in lakhs)?",
    "options": [
      "14,000",
      "13,000",
      "9500",
      "7800"
    ],
    "correct": 1,
    "answer": "13,000",
    "solution": "A average = (38000 + 41000 + 53000) ÷ 3 = 44000\nC average = (51000 + 57000 + 63000) ÷ 3 = 57000\nDifference = 13,000",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "Data — sales of books (in thousands) from six branches of a publishing company:\nBranch | 2000 | 2001\nB1 | 80 | 105\nB2 | 75 | 65\nB3 | 95 | 110\nB4 | 85 | 95\nB5 | 75 | 95\nB6 | 70 | 80\n\nWhat percentage of the average sales of branches B1, B2 and B3 in 2001 is the average sales of branches B1, B3 and B6 in 2000?",
    "options": [
      "87.5%",
      "80.25%",
      "78.5%",
      "65.25%"
    ],
    "correct": 0,
    "answer": "87.5%",
    "solution": "Both are averages of 3 branches, so compare totals\n2000 (B1, B3, B6) = 80 + 95 + 70 = 245\n2001 (B1, B2, B3) = 105 + 65 + 110 = 280\n245 ÷ 280 × 100 = 87.5%",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 263,
    "question": "Data — pages printed by two printers over three days:\nDay | P1 | P2\nMonday | 200 | 250\nTuesday | 150 | 300\nWednesday | 225 | 210\n\nWhat is the difference between the total number of pages printed by the two printers during these three days?",
    "options": [
      "185",
      "180",
      "170",
      "175"
    ],
    "correct": 0,
    "answer": "185",
    "solution": "P1 = 200 + 150 + 225 = 575\nP2 = 250 + 300 + 210 = 760\nDifference = 185",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "Data — production of mobiles (in lakh units) in two cities:\nYear | Delhi | Kolkata\n2019 | 600 | 500\n2020 | 450 | 400\n2021 | 350 | 250\n2022 | 800 | 650\n\nWhat is the ratio between the average production in Delhi and Kolkata during the period of 2019 to 2022?",
    "options": [
      "11 : 9",
      "13 : 7",
      "11 : 7",
      "13 : 9"
    ],
    "correct": 0,
    "answer": "11 : 9",
    "solution": "Delhi total = 600 + 450 + 350 + 800 = 2200\nKolkata total = 500 + 400 + 250 + 650 = 1800\nSame number of years, so ratio of averages = 2200 : 1800 = 11 : 9",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "Data — exports of three companies:\nCompany | 2017 | 2018 | 2019 | 2020 | 2021\nCompany P | 2000 | 4000 | 2000 | 3000 | 4000\nCompany Q | 1500 | 3000 | 1500 | 3000 | 3000\nCompany R | 1400 | 2000 | 2000 | 3000 | 3000\n\nFor which of the following pairs of years are the total exports from the three companies together equal?",
    "options": [
      "2018 and 2019",
      "2017 and 2018",
      "2018 and 2020",
      "2020 and 2021"
    ],
    "correct": 2,
    "answer": "2018 and 2020",
    "solution": "Totals: 2017 = 4900, 2018 = 9000, 2019 = 5500, 2020 = 9000, 2021 = 10000\n2018 and 2020 both total 9000",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "Data — annual income of five schools (in lakhs):\nSource of Income | X | Y | Z | U | V\nTuition Fee | 13 | 26 | 15 | 17 | 16\nSemester Fee | 43 | 56 | 39 | 89 | 59\nDonation | 14 | 17 | 14 | 50 | 19\nMiscellaneous | 25 | 18 | 29 | 13 | 23\nTotal | 95 | 117 | 97 | 169 | 117\n\nIn case of how many schools is the income by semester fee less than three times the donation?",
    "options": [
      "4",
      "2",
      "3",
      "5"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "3 × donation: X 42, Y 51, Z 42, U 150, V 57\nSemester fee less than that: Z (39 < 42) and U (89 < 150)\nSo 2 schools",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 267,
    "question": "Data — percentage distribution of students in four schools:\nYear | School 1 | School 2 | School 3 | School 4\n2021 | 28 | 25 | 24 | 23\n2022 | 27 | 28 | 23 | 22\n\nIf there was a total number of 16,000 and 18,000 students during the years 2021 and 2022 respectively, then the difference in number of students in school 4 in 2022 with respect to 2021 is:",
    "options": [
      "380",
      "180",
      "240",
      "280"
    ],
    "correct": 3,
    "answer": "280",
    "solution": "School 4 in 2021 = 23% of 16000 = 3680\nSchool 4 in 2022 = 22% of 18000 = 3960\nDifference = 3960 − 3680 = 280",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "Data — distribution of employees in four companies in 2022:\nCompany | Number of zones | Average employees per zone | Male : Female\nA | 30 | 300 | 3:5\nB | 35 | 400 | 5:3\nC | 27 | 500 | 4:5\nD | 25 | 450 | 5:4\n\nFind the total number of male employees working in company D in 2022.",
    "options": [
      "6000",
      "6750",
      "6500",
      "6250"
    ],
    "correct": 3,
    "answer": "6250",
    "solution": "Employees in D = 25 × 450 = 11250\nMale share = 5/9\nMales = 5/9 × 11250 = 6250",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "Data — number of deaths in four cities by month:\nCity | January | February | March | April | May | June\nCity 1 | 1080 | 1145 | 980 | 860 | 1458 | 1600\nCity 2 | 869 | 1100 | 1356 | 765 | 1268 | 900\nCity 3 | 765 | 1260 | 862 | 960 | 748 | 1386\nCity 4 | 965 | 1288 | 1498 | 1148 | 1545 | 966\n\nThe average number of deaths that occurred during April across all the cities (rounded off to the next integer) is:",
    "options": [
      "953",
      "965",
      "928",
      "934"
    ],
    "correct": 3,
    "answer": "934",
    "solution": "April total = 860 + 765 + 960 + 1148 = 3733\nAverage = 3733 ÷ 4 = 933.25\nRounded to the next integer = 934",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 270,
    "question": "Data — percentage of shares held by partners:\nPartner | Percentage of shares\nJeevan | 10%\nKiran | 15%\nLokesh | 8%\nRasool | 22%\nMeera | 45%\n\nThe company has issued 10 lakh shares between its five partners. If Jeevan offers to sell 20,000 of his shares to Meera, how many shares will Meera have?",
    "options": [
      "4,60,000",
      "4,80,000",
      "4,70,000",
      "5,10,000"
    ],
    "correct": 2,
    "answer": "4,70,000",
    "solution": "Meera's shares = 45% of 10,00,000 = 4,50,000\nAfter buying 20,000 from Jeevan = 4,70,000",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 271,
    "question": "Data — turnover of five companies (in crores):\nCompany | 2017-18 | 2018-19 | 2019-20\nHDFC | 250 | 250 | 300\nGM | 300 | 350 | 250\nHERO | 400 | 275 | 300\nLG | 250 | 200 | 300\nBPL | 300 | 400 | 350\n\nWhat is the difference between the average sales turnover of all the companies put together between the years 2018-2019 and 2019-2020?",
    "options": [
      "₹2 crore",
      "₹5 crore",
      "₹6.5 crore",
      "₹3.5 crore"
    ],
    "correct": 1,
    "answer": "₹5 crore",
    "solution": "2018-19 total = 250 + 350 + 275 + 200 + 400 = 1475, average = 295\n2019-20 total = 300 + 250 + 300 + 300 + 350 = 1500, average = 300\nDifference = ₹5 crore",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 272,
    "question": "Data — distribution of students at graduate level institutes:\nInstitute | Share\nA | 17%\nB | 14%\nN | 12%\nP | 12%\nQ | 13%\nR | 17%\nT | 15%\n\nIf the total number of students at the graduate level is 2,46,000, then how many students of institutes A and B are studying at graduate level?",
    "options": [
      "76,260",
      "86,190",
      "78,370",
      "74,580"
    ],
    "correct": 0,
    "answer": "76,260",
    "solution": "A + B = 17% + 14% = 31%\n31% of 2,46,000 = 76,260",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "Data — expenditure of a company (in lakh rupees) per annum:\nYear | Salary | Fuel and transport | Bonus | Interest on loan | Taxes\n2005 | 212 | 78 | 4.00 | 24.6 | 88\n2006 | 225 | 98 | 4.25 | 29.7 | 110\n2007 | 236 | 105 | 4.75 | 36.8 | 125\n2008 | 247 | 125 | 5.55 | 42.3 | 103\n2009 | 295 | 145 | 6.25 | 49.6 | 118\n2010 | 325 | 155 | 6.85 | 58.4 | 135\n\nThe total expenditure on all these categories in 2006 is what percentage (rounded off to two places of decimals) of the total expenditure in 2009?",
    "options": [
      "66.07%",
      "76.07%",
      "76.09%",
      "66.09%"
    ],
    "correct": 1,
    "answer": "76.07%",
    "solution": "2006 total = 225 + 98 + 4.25 + 29.7 + 110 = 466.95\n2009 total = 295 + 145 + 6.25 + 49.6 + 118 = 613.85\n466.95 ÷ 613.85 × 100 = 76.07%",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 274,
    "question": "Data — applicants in a 4-wheeler driving licence test in 2022:\nMonth | Appeared applicants | Qualified applicants\nSeptember | 2500 | 1200\nOctober | 2000 | 1100\nNovember | 2100 | 900\nDecember | 3000 | 1500\n\nWhat is the percentage of disqualified applicants for the driving licence test in September?",
    "options": [
      "48%",
      "50%",
      "52%",
      "54%"
    ],
    "correct": 2,
    "answer": "52%",
    "solution": "Disqualified in September = 2500 − 1200 = 1300\n1300 ÷ 2500 × 100 = 52%",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 275,
    "question": "Data — production and sales (in units) of items of a steel company:\nItem | Production | Sales\nPlate | 252 | 190\nBowl | 356 | 307\nSpoon | 185 | 133\nPipe | 220 | 155\nHolder | 458 | 419\n\nIn which item is there the least number of unsold items?",
    "options": [
      "Plate",
      "Holder",
      "Spoon",
      "Pipe"
    ],
    "correct": 1,
    "answer": "Holder",
    "solution": "Unsold: Plate 62, Bowl 49, Spoon 52, Pipe 65, Holder 39\nLeast is Holder",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "Data — percentage of marks obtained by three students (maximum marks in brackets):\nStudent | History (175) | Geography (200) | Botany (125)\nRam | 54 | 87 | 71\nMohan | 51 | 79 | 78\nShyam | 75 | 49 | 76\n\nIf in order to pass the exam, a minimum of 105 marks are needed in History, how many students pass in the exam?",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "105 out of 175 = 60%\nHistory %: Ram 54, Mohan 51, Shyam 75\nOnly Shyam reaches 60% → 1 student",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "Data — marks (out of 100) obtained by five students in five subjects:\nStudent | Maths | Physics | Chemistry | English | Physical Education\nTarun | 65 | 80 | 75 | 85 | 90\nRohit | 69 | 76 | 80 | 88 | 94\nMohit | 73 | 84 | 77 | 90 | 95\nShobhit | 76 | 85 | 76 | 86 | 78\nSumit | 90 | 88 | 78 | 82 | 68\n\nWho obtained 79% marks in all the subjects taken together?",
    "options": [
      "Rohit",
      "Tarun",
      "Mohit",
      "Sumit"
    ],
    "correct": 1,
    "answer": "Tarun",
    "solution": "79% of 500 = 395 marks\nTarun: 65 + 80 + 75 + 85 + 90 = 395 ✓\n(Rohit 407, Mohit 419, Sumit 406)",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "Data — candidates applied ('Total') and candidates appeared ('Present') at exam centres P, Q and R:\nYear | P Total | P Present | Q Total | Q Present | R Total | R Present\n2016 | 45 | 42 | 56 | 45 | 55 | 50\n2017 | 50 | 45 | 75 | 55 | 45 | 40\n2018 | 64 | 60 | 65 | 45 | 65 | 55\n2019 | 80 | 69 | 84 | 72 | 70 | 62\n2020 | 55 | 44 | 80 | 66 | 90 | 85\n\nIn which year was the number of absentees the second highest in total of all centres?",
    "options": [
      "2018",
      "2019",
      "2020",
      "2017"
    ],
    "correct": 1,
    "answer": "2019",
    "solution": "Absentees = Total − Present, summed over P, Q, R\n2016: 3+11+5 = 19; 2017: 5+20+5 = 30\n2018: 4+20+10 = 34; 2019: 11+12+8 = 31; 2020: 11+14+5 = 30\nHighest 2018, second highest 2019",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "Data — percentage of marks obtained by seven students in six subjects (maximum marks in brackets):\nStudent | Maths (150) | Chemistry (130) | Physics (120) | Geography (100) | History (60) | Computer Science (40)\nAyush | 90 | 50 | 90 | 60 | 70 | 80\nAman | 100 | 80 | 80 | 40 | 80 | 70\nSajal | 90 | 60 | 70 | 70 | 90 | 70\nRohit | 80 | 65 | 80 | 80 | 60 | 60\nMuskan | 80 | 65 | 85 | 95 | 50 | 90\nTanvi | 70 | 75 | 65 | 85 | 40 | 60\nTarun | 65 | 35 | 50 | 77 | 80 | 80\n\nIf someone secured all the highest scores that have been obtained by some student or the other in the six subjects as given in the table above, what would be the exact overall percentage score obtained by that student?",
    "options": [
      "90 5/6%",
      "91 1/6%",
      "95.16%",
      "91%"
    ],
    "correct": 1,
    "answer": "91 1/6%",
    "solution": "Highest %: Maths 100, Chem 80, Physics 90, Geog 95, History 90, CS 90\nMarks: 150 + 104 + 108 + 95 + 54 + 36 = 547\nMaximum = 600\n547 ÷ 600 × 100 = 91 1/6%",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 280,
    "question": "Data — Aditya's expenditure (in percentage); monthly income ₹54,000:\nItem | Share\nRent | 27%\nTransport | 15%\nFood | 23%\nFuel | 15%\nMiscellaneous | 20%\n\nHow much does he spend (in ₹) on Food?",
    "options": [
      "12,420",
      "13,420",
      "12,240",
      "11,240"
    ],
    "correct": 0,
    "answer": "12,420",
    "solution": "Food = 23% of 54,000\n= 0.23 × 54,000 = ₹12,420",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 281,
    "question": "Data — monthly wages (in ₹) of three mess workers:\nWorker | October | November | December\nRahul | 10800 | 11500 | 12000\nSunil | 10000 | 10500 | 11500\nVipin | 10400 | 11600 | 12200\n\nIn November, the wages of Sunil is what percentage of the wages of Rahul? (Correct up to two decimal places.)",
    "options": [
      "91.30%",
      "90.23%",
      "89.30%",
      "88.23%"
    ],
    "correct": 0,
    "answer": "91.30%",
    "solution": "November: Sunil = 10500, Rahul = 11500\n10500 ÷ 11500 × 100 = 91.30%",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "Data — number of students enrolled in Institutes A and B:\nYear | A | B\n2018 | 150 | 210\n2019 | 275 | 350\n2020 | 300 | 375\n2021 | 250 | 300\n2022 | 225 | 200\n\nWhat is the ratio of the total students enrolled in Institute B in 2019, 2020 and 2022 to that of the total students enrolled in Institute A in 2018, 2020 and 2021?",
    "options": [
      "11 : 28",
      "28 : 37",
      "37 : 28",
      "28 : 11"
    ],
    "correct": 2,
    "answer": "37 : 28",
    "solution": "B (2019, 2020, 2022) = 350 + 375 + 200 = 925\nA (2018, 2020, 2021) = 150 + 300 + 250 = 700\nRatio = 925 : 700 = 37 : 28",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 283,
    "question": "Data — distribution of production of cars in 2021:\nType | Share\nA | 10%\nB | 20%\nC | 10%\nD | 20%\nE | 40%\n\nIf the total production in the year 2021 was 2,00,00,000, then what will be the central angle of the sector representing the production of type D cars in 2021?",
    "options": [
      "50°",
      "42°",
      "36°",
      "72°"
    ],
    "correct": 3,
    "answer": "72°",
    "solution": "Central angle = share × 360°\n= 20% × 360° = 72°",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 284,
    "question": "Data — number of pages printed by four printers:\nDay | L | M | N | O\nFriday | 10230 | 9580 | 7560 | 9600\nSaturday | 8540 | 11230 | 6580 | 7890\nSunday | 9235 | 8264 | 7546 | 10325\n\nIf the total number of pages printed by all the given printers together on Wednesday was 15% more than the total number of pages printed by all the given printers together on Saturday, what was the total number of pages printed by all the given printers together on Wednesday?",
    "options": [
      "42,577",
      "38,450",
      "39,376",
      "40,263"
    ],
    "correct": 2,
    "answer": "39,376",
    "solution": "Saturday total = 8540 + 11230 + 6580 + 7890 = 34,240\nWednesday = 34,240 × 1.15 = 39,376",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 285,
    "question": "Data — refrigerators (in thousands) of three companies in 2018:\nCompany | Production capacity | Production in 2018\nA | 170 | 140\nB | 200 | 190\nC | 180 | 150\n\nThe refrigerators produced by company C form what percentage of the total production?",
    "options": [
      "34.35%",
      "31.25%",
      "32.56%",
      "30.25%"
    ],
    "correct": 1,
    "answer": "31.25%",
    "solution": "Total production = 140 + 190 + 150 = 480\nC's share = 150 ÷ 480 × 100 = 31.25%",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "Data — production of T-shirts (in thousands):\nYear | C1 | C2 | C3 | C4\n2019 | 243 | 244 | 244 | 240\n2020 | 248 | 239 | 236 | 230\n2021 | 232 | 240 | 235 | 248\n2022 | 242 | 244 | 230 | 242\n\nWhich company had the maximum average production of T-shirts during these four years?",
    "options": [
      "C4",
      "C1",
      "C2",
      "C3"
    ],
    "correct": 2,
    "answer": "C2",
    "solution": "Totals: C1 = 965, C2 = 967, C3 = 945, C4 = 960\nSame number of years, so highest total = highest average\nC2 has the maximum",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "Data — sale (in thousands) of helmets by a shop:\nType | 1998 | 1999 | 2000 | 2001 | 2002\nA | 78 | 45 | 56 | 63 | 88\nB | 58 | 64 | 78 | 60 | 68\nC | 46 | 54 | 58 | 64 | 68\nD | 76 | 65 | 72 | 78 | 82\nE | 87 | 66 | 74 | 80 | 84\n\nWhat was the percentage increase in the sale of Helmets C in 2002 as compared to that in 1999?",
    "options": [
      "25.93%",
      "27.62%",
      "26.39%",
      "28.26%"
    ],
    "correct": 0,
    "answer": "25.93%",
    "solution": "C: 1999 = 54, 2002 = 68\nIncrease = 14\n14 ÷ 54 × 100 = 25.93%",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "Data — frequency distribution:\nClass interval | 0-5 | 5-10 | 10-15 | 15-20 | 20-25 | 25-30 | 30-35\nFrequency | 3 | 5 | 4 | 2 | 7 | 6 | 5\n\nFind the median of the data. (Rounded off to 2 decimal places.)",
    "options": [
      "18.64",
      "20.53",
      "21.43",
      "23.40"
    ],
    "correct": 2,
    "answer": "21.43",
    "solution": "N = 32, N/2 = 16\nCumulative frequencies: 3, 8, 12, 14, 21, … so the median class is 20-25\nMedian = 20 + (16 − 14) ÷ 7 × 5 = 20 + 1.43 = 21.43",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 289,
    "question": "Data — frequency distribution:\nClass interval | 0-20 | 20-40 | 40-60 | 60-80 | 80-100\nFrequency | 9 | 16 | 24 | 15 | 4\n\nFind the median of the data.",
    "options": [
      "55",
      "50",
      "58",
      "47.5"
    ],
    "correct": 3,
    "answer": "47.5",
    "solution": "N = 68, N/2 = 34\nCumulative frequencies: 9, 25, 49, … so the median class is 40-60\nMedian = 40 + (34 − 25) ÷ 24 × 20 = 40 + 7.5 = 47.5",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 290,
    "question": "Data — monthly expenditure of a family (central angles of a pie chart):\nItem | Angle\nFood | 120°\nInfrastructure | 105°\nSavings | 60°\nEducation | 30°\nOther | 45°\n\nThe family saves ₹8,000 per month. Find the ratio of the expenditure on food to the savings.",
    "options": [
      "3 : 1",
      "4 : 1",
      "2 : 1",
      "5 : 1"
    ],
    "correct": 2,
    "answer": "2 : 1",
    "solution": "Amounts are proportional to the angles.\nFood : Savings = 120° : 60° = 2 : 1",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "Data — income of companies (in ₹ crores):\nYear | Company A | Company B\n2011 | 20 | 25\n2012 | 30 | 30\n2013 | 25 | 35\n2014 | 40 | 30\n\nIf company A earns 25% of its income as profit in 2014, what will be its expenditure in that year?",
    "options": [
      "₹40 crore",
      "₹30 crore",
      "₹32 crore",
      "₹35 crore"
    ],
    "correct": 1,
    "answer": "₹30 crore",
    "solution": "Income of A in 2014 = ₹40 crore\nProfit = 25% of 40 = ₹10 crore\nExpenditure = 40 − 10 = ₹30 crore",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "Data — distribution of overseas tourists:\nPlace | Share\nAgra | 15%\nAmritsar | 30%\nKonark | 35%\nKashi | 20%\n\nWhat percentage of tourists went to Agra and Kashi?",
    "options": [
      "15%",
      "20%",
      "35%",
      "17.5%"
    ],
    "correct": 2,
    "answer": "35%",
    "solution": "Agra + Kashi = 15% + 20% = 35%",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "Data — number of students in different subjects of a college with the percentage of girls and boys (no student has taken more than one subject):\nSubject | Students | Girls % | Boys %\nMathematics | 840 | 40 | 60\nChemistry | 220 | 70 | 30\nPhysics | 450 | 30 | 70\nBiology | 200 | 80 | 20\n\nWhat is the percentage of girl students in the college?",
    "options": [
      "42.9",
      "45.2",
      "45.9",
      "46.9"
    ],
    "correct": 2,
    "answer": "45.9",
    "solution": "Girls = 336 + 154 + 135 + 160 = 785\nTotal students = 840 + 220 + 450 + 200 = 1710\nPercentage = 785 ÷ 1710 × 100 ≈ 45.9%",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 294,
    "question": "Data — profit percentage earned by two companies (read from a line graph):\nYear | Company A | Company B\n2011 | 40 | 35\n2012 | 45 | 37.5\n2013 | 35 | 44\n2014 | 48 | 50\n2015 | 49 | 60\n2016 | 55 | 53\n\nIf the income of company A in 2012 was ₹6.425 lakh, what was the expenditure of the company in that year?",
    "options": [
      "₹4.43 lakh",
      "₹4.5 lakh",
      "₹5.2 lakh",
      "₹4.7 lakh"
    ],
    "correct": 0,
    "answer": "₹4.43 lakh",
    "solution": "Profit % of A in 2012 = 45%, so income = 1.45 × expenditure\nExpenditure = 6.425 ÷ 1.45 ≈ ₹4.43 lakh",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 295,
    "question": "Data — production of food grains in a country (in million tonnes):\nYear | Wheat | Rice | Maize | Other grains\n2016-17 | 650 | 250 | 200 | 450\n2017-18 | 800 | 440 | 240 | 400\n2018-19 | 680 | 390 | 220 | 500\n2019-20 | 700 | 400 | 260 | 480\n2020-21 | 640 | 440 | 300 | 520\n\nBy what percentage did the production of rice increase in 2020-21 compared to the previous year?",
    "options": [
      "25%",
      "40%",
      "20%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "Rice: 400 in 2019-20, 440 in 2020-21\nIncrease = 40 ÷ 400 × 100 = 10%",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "Data — distribution of components in the human body:\nComponent | Share\nProtein | 16%\nOther components | 14%\nWater | 70%\n\nWhat is the central angle of the sector showing the distribution of protein and other components?",
    "options": [
      "108°",
      "45°",
      "34°",
      "120°"
    ],
    "correct": 0,
    "answer": "108°",
    "solution": "Protein + other components = 16% + 14% = 30%\nCentral angle = 30% of 360° = 108°",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "Data — total students in each subject of a college and the percentage of girls and boys (no student takes more than one subject):\nSubject | Students | Girls % | Boys %\nMathematics | 840 | 40 | 60\nChemistry | 220 | 70 | 30\nPhysics | 450 | 30 | 70\nBiology | 200 | 80 | 20\n\nWhat is the ratio of the number of girl students in Mathematics and Chemistry together to the number of boy students in Physics and Biology together?",
    "options": [
      "61 : 98",
      "98 : 71",
      "49 : 39",
      "36 : 49"
    ],
    "correct": 1,
    "answer": "98 : 71",
    "solution": "Girls: Maths 40% of 840 = 336, Chemistry 70% of 220 = 154 → 490\nBoys: Physics 70% of 450 = 315, Biology 20% of 200 = 40 → 355\nRatio = 490 : 355 = 98 : 71",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 298,
    "question": "Data — a student's share of 16 hours of daily hard work across 5 subjects, and share of the 400 marks obtained out of 500:\nSubject | Hard work % | Marks %\nEnglish | 5 | 20\nMath | 40 | 21\nScience | 20 | 18\nEconomics | 10 | 19\nSociology | 25 | 22\n\nIn which subject did the student get the best result for the hard work (highest ratio of marks to hard work)?",
    "options": [
      "Math",
      "Economics",
      "Science",
      "English"
    ],
    "correct": 3,
    "answer": "English",
    "solution": "Marks % ÷ hard work %:\nEnglish 20/5 = 4, Math 21/40 = 0.53, Science 18/20 = 0.9\nEconomics 19/10 = 1.9, Sociology 22/25 = 0.88\nHighest is English.",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "Data — automobile sales in India by type (million units):\nYear | Two-wheelers | Passenger vehicles | Commercial vehicles\n2011 | 11.8 | 2.5 | 0.68\n2012 | 13.4 | 2.6 | 0.8\n2013 | 13.8 | 2.7 | 0.79\n2014 | 14.8 | 2.5 | 0.63\n\nThe number of commercial vehicles sold in 2012 was approximately what percentage of the total number of vehicles sold in 2011? (correct to two decimal places)",
    "options": [
      "4.56%",
      "6.12%",
      "3.88%",
      "5.34%"
    ],
    "correct": 3,
    "answer": "5.34%",
    "solution": "Total in 2011 = 11.8 + 2.5 + 0.68 = 14.98 million\nCommercial in 2012 = 0.8 million\n0.8/14.98 × 100 ≈ 5.34%",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "Data — number of books of 6 subjects on the first floor of a college library:\nSubject | Number of books\nEnglish | 7532\nFrench | 308\nComputer | 14,308\nCircuit Theory | 9948\nMathematics | 17,462\nGraph Theory | 642\n\nWhat is the ratio of Mathematics and Computer books together to Circuit Theory and Graph Theory books together?",
    "options": [
      "2 : 1",
      "2 : 3",
      "1 : 3",
      "3 : 1"
    ],
    "correct": 3,
    "answer": "3 : 1",
    "solution": "Mathematics + Computer = 17462 + 14308 = 31770\nCircuit Theory + Graph Theory = 9948 + 642 = 10590\n31770 : 10590 = 3 : 1",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "Data — expenditure on various items in publishing a book (percent):\nItem | Share %\nA - Paper | 20\nB - Printing | 25\nC - Binding | 30\nD - Royalty | 15\nE - Miscellaneous | 10\n\nWhich two expenditures together make an angle of 108° at the centre of the pie chart?",
    "options": [
      "B and E",
      "A and D",
      "D and E",
      "A and E"
    ],
    "correct": 3,
    "answer": "A and E",
    "solution": "108° = 108/360 × 100 = 30% of the total.\nA + E = 20% + 10% = 30%.\nThe other pairs give 35%, 35% and 25%.",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "Data — percentage of marks obtained by six students in five subjects (maximum marks in brackets):\nStudent | Maths (150) | English (130) | Hindi (120) | Physics (100) | Chemistry (60)\nAanya | 90 | 100 | 90 | 90 | 80\nAarav | 100 | 80 | 90 | 70 | 70\nLavi | 90 | 90 | 80 | 60 | 50\nMonika | 80 | 70 | 100 | 50 | 100\nDevyansh | 50 | 60 | 100 | 100 | 90\nTanmay | 60 | 80 | 70 | 70 | 80\n\nWhat are the average marks obtained by all six students in Hindi?",
    "options": [
      "172",
      "127",
      "106",
      "610"
    ],
    "correct": 2,
    "answer": "106",
    "solution": "Hindi percentages: 90 + 90 + 80 + 100 + 100 + 70 = 530\nAverage = 530/6 % of 120\n= 530 × 120/600 = 106",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 303,
    "question": "Data — units manufactured by a company:\nMonth | Units\nMay | 252\nJune | 350\nJuly | 380\nAugust | 425\nSeptember | 525\nOctober | 650\n\nIn which month did the company record the highest increase (in %) in production compared with the previous month?",
    "options": [
      "September",
      "June",
      "October",
      "July"
    ],
    "correct": 1,
    "answer": "June",
    "solution": "June: 98/252 ≈ 38.9%\nJuly: 30/350 ≈ 8.6%; August: 45/380 ≈ 11.8%\nSeptember: 100/425 ≈ 23.5%; October: 125/525 ≈ 23.8%\nHighest is June.",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 304,
    "question": "Data — loans disbursed by four banks (₹ crore):\nBank | 2016 | 2017 | 2018 | 2019\nA | 10 | 15 | 20 | 22\nB | 5 | 10 | 15 | 18\nC | 20 | 25 | 15 | 20\nD | 5 | 10 | 25 | 20\n\nIn which year was the total loan disbursement of banks A and B exactly equal to that of banks C and D?",
    "options": [
      "2019",
      "2018",
      "2016",
      "2017"
    ],
    "correct": 0,
    "answer": "2019",
    "solution": "2016: 15 vs 25; 2017: 25 vs 35\n2018: 35 vs 40; 2019: 40 vs 40\nThey are equal in 2019.",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 305,
    "question": "Data — percentage marks of three students in three subjects:\nStudent | Geography | History | Economics\nRohan | 78 | 77 | 74\nSohan | 84 | 80 | 82\nMohan | 87 | 83 | 86\n\nFind the average marks obtained by the students in History and Economics respectively (to the nearest integer).",
    "options": [
      "81 and 80",
      "78 and 80",
      "80 and 78",
      "80 and 81"
    ],
    "correct": 3,
    "answer": "80 and 81",
    "solution": "History: (77 + 80 + 83)/3 = 240/3 = 80\nEconomics: (74 + 82 + 86)/3 = 242/3 ≈ 80.67 ≈ 81",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 306,
    "question": "Data — half-yearly and annual exam results of three sections of class X:\nResult | Section A | Section B | Section C\nFailed in both exams | 39 | 20 | 12\nFailed half-yearly, passed annual | 16 | 14 | 6\nPassed half-yearly, failed annual | 10 | 12 | 8\nPassed in both exams | 65 | 45 | 35\n\nFind the percentage of students in Section A who passed in at least one of the two exams.",
    "options": [
      "75%",
      "70%",
      "65%",
      "80%"
    ],
    "correct": 1,
    "answer": "70%",
    "solution": "Section A total = 39 + 16 + 10 + 65 = 130\nPassed at least one = 16 + 10 + 65 = 91\n91/130 × 100 = 70%",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 307,
    "question": "Data — number of trees cut in 2016-2020:\nYear | Neem | Banyan | Teak\n2016 | 15,000 | 20,000 | 25,000\n2017 | 18,000 | 28,000 | 28,000\n2018 | 22,000 | 32,000 | 32,000\n2019 | 25,000 | 35,000 | 35,000\n2020 | 28,000 | 38,000 | 38,000\n\nWhat is the percentage increase in the number of Banyan trees cut in 2020 compared with 2016?",
    "options": [
      "47.4%",
      "9%",
      "60%",
      "90%"
    ],
    "correct": 3,
    "answer": "90%",
    "solution": "Increase = 38000 − 20000 = 18000\n18000/20000 × 100 = 90%",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 308,
    "question": "Data — profit percentage earned by Company B:\nYear | Profit %\n2013 | 44\n2014 | 50\n\nBy what percentage did the profit percentage of Company B increase in 2014 compared with the previous year?",
    "options": [
      "5.75%",
      "6.55%",
      "13.63%",
      "7.5%"
    ],
    "correct": 2,
    "answer": "13.63%",
    "solution": "Increase = 50 − 44 = 6\n6/44 × 100 ≈ 13.63%",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "Data — valid votes obtained by four students contesting a school leadership election (total valid votes cast = 720), as central angles of a pie chart:\nCandidate | Angle\nSiva Raman | 120°\nVishwanath | 100°\nParamjit Kaur | 80°\nYasin | 60°\n\nBy how many votes did the winning candidate defeat the nearest rival?",
    "options": [
      "10",
      "20",
      "40",
      "30"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "Winner Siva Raman (120°), nearest rival Vishwanath (100°).\nDifference = 20° = 20/360 × 720\n= 40 votes",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 310,
    "question": "Data — percentage profit earned by two companies A and B:\nYear | Company A | Company B\n2002 | 40 | 45\n2003 | 45 | 35\n2004 | 55 | 50\n2005 | 50 | 60\n2006 | 65 | 50\n2007 | 50 | 55\n\nIn 2006 the incomes of companies A and B were in the ratio 3 : 4 respectively. What was the ratio of their expenditures in 2006?",
    "options": [
      "14 : 19",
      "7 : 22",
      "15 : 22",
      "27 : 35"
    ],
    "correct": 2,
    "answer": "15 : 22",
    "solution": "Expenditure = income ÷ (1 + profit%).\nA: 3 ÷ 1.65 = 20/11; B: 4 ÷ 1.50 = 8/3\nRatio = 20/11 : 8/3 = 60 : 88 = 15 : 22",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 311,
    "question": "Data — population (only men and women) by literacy and gender:\nState | Literate % | Literate men : women | Illiterate men : women\nA | 55 | 5 : 6 | 4 : 5\nB | 72 | 1 : 1 | 3 : 2\nC | 78 | 4 : 3 | 3 : 2\n\nIf state B has 7 crore people, find the number of illiterate women in the state.",
    "options": [
      "201.6 lakh",
      "117.6 lakh",
      "130.67 lakh",
      "78.4 lakh"
    ],
    "correct": 3,
    "answer": "78.4 lakh",
    "solution": "Illiterate in B = 28% of 7 crore = 1.96 crore = 196 lakh\nWomen share = 2/5\nIlliterate women = 196 × 2/5 = 78.4 lakh",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 312,
    "question": "Data — wheat imports (thousand tonnes):\nYear | Imports\n2018 | 36\n2019 | 32\n2020 | 34\n2021 | 37\n2022 | 35\n\nWhat is the ratio of the number of years with below-average imports to the number of years with above-average imports?",
    "options": [
      "2 : 3",
      "1 : 3",
      "3 : 2",
      "3 : 1"
    ],
    "correct": 0,
    "answer": "2 : 3",
    "solution": "Average = (36 + 32 + 34 + 37 + 35)/5 = 174/5 = 34.8\nBelow average: 2019, 2020 → 2 years\nAbove average: 2018, 2021, 2022 → 3 years\nRatio = 2 : 3",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "Data — refrigerator production (thousands) by five companies:\nCompany | 2004-2005 | 2005-2006 | 2006-2007\nA | 110 | 250 | 390\nB | 160 | 340 | 200\nC | 360 | 370 | 450\nD | 220 | 490 | 240\nE | 300 | 430 | 360\n\nWhat is the difference between 60% of the average refrigerator production of all companies in 2005-2006 and 70% of the average production of all companies in 2006-2007?",
    "options": [
      "400",
      "4000",
      "4",
      "40"
    ],
    "correct": 1,
    "answer": "4000",
    "solution": "2005-06 average = 1880/5 = 376 thousand; 60% = 225.6 thousand\n2006-07 average = 1640/5 = 328 thousand; 70% = 229.6 thousand\nDifference = 4 thousand = 4000",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 314,
    "question": "Data — automobile sales in India by type (million units):\nType | 2011 | 2012 | 2013 | 2014\nTwo-wheelers | 11.8 | 13.4 | 13.8 | 14.8\nPassenger vehicles | 2.5 | 2.6 | 2.7 | 2.5\nCommercial vehicles | 0.68 | 0.8 | 0.79 | 0.63\n\nFor which category of vehicles was the percentage growth in sales in 2013 over the previous year the maximum?",
    "options": [
      "Two-wheelers and passenger vehicles",
      "Passenger vehicles",
      "Two-wheelers",
      "Commercial vehicles"
    ],
    "correct": 1,
    "answer": "Passenger vehicles",
    "solution": "Two-wheelers: (13.8 − 13.4)/13.4 × 100 ≈ 2.99%\nPassenger vehicles: (2.7 − 2.6)/2.6 × 100 ≈ 3.85%\nCommercial vehicles: 0.79 < 0.8, a decrease\nMaximum growth: passenger vehicles",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 315,
    "question": "Data — percentage of marks scored by seven students in six subjects (maximum marks in brackets):\nStudent | Maths (150) | Chemistry (130) | Physics (120) | Geography (100) | History (60) | Computer Science (40)\nAyush | 90 | 50 | 90 | 60 | 70 | 80\nAman | 100 | 80 | 80 | 40 | 80 | 70\nSajal | 90 | 60 | 70 | 70 | 90 | 70\nRohit | 80 | 65 | 80 | 80 | 60 | 60\nMuskan | 80 | 65 | 85 | 95 | 50 | 90\nTanvi | 70 | 75 | 65 | 85 | 40 | 60\nTarun | 65 | 35 | 50 | 77 | 80 | 80\n\nHow many students scored a raw score of 135 in Maths?",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "135 out of 150 = 135/150 × 100 = 90%\nStudents with 90% in Maths: Ayush and Sajal\nNumber of students = 2",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 316,
    "question": "Data — students enrolled and students placed in six engineering colleges:\nCollege | Enrolled | Placed\nA | 800 | 625\nB | 850 | 700\nC | 425 | 325\nD | 600 | 500\nE | 775 | 620\nF | 350 | 275\n\nWhat percentage (correct to two decimal places) of the total enrolled students got campus placement in colleges A, C and F?",
    "options": [
      "82.78%",
      "86.67%",
      "79.67%",
      "77.78%"
    ],
    "correct": 3,
    "answer": "77.78%",
    "solution": "Enrolled in A, C, F = 800 + 425 + 350 = 1575\nPlaced in A, C, F = 625 + 325 + 275 = 1225\nPercentage = 1225/1575 × 100 = 77.78%",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "Data — number of students enrolled in institutes A and B:\nYear | A | B\n2015 | 150 | 240\n2016 | 80 | 160\n2017 | 350 | 270\n2018 | 150 | 50\n2019 | 450 | 250\n\nWhat is the difference between the number of students enrolled in institute A in 2015 and 2017 together and the number of students enrolled in institute B in 2016, 2018 and 2019 together?",
    "options": [
      "100",
      "150",
      "75",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "A in 2015 and 2017 = 150 + 350 = 500\nB in 2016, 2018 and 2019 = 160 + 50 + 250 = 460\nDifference = 500 − 460 = 40",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 318,
    "question": "Data — percentage of workers in three categories in four companies:\nCompany | Skilled | Semi-skilled | Unskilled\nA | 30 | 40 | 30\nB | 25 | 30 | 45\nC | 40 | 40 | 20\nD | 40 | 25 | 35\n\nIf the total number of workers is the same in all companies, then company ________ has the highest number of unskilled workers and company ________ has the lowest number of skilled workers.",
    "options": [
      "C; B",
      "B; C",
      "C; C",
      "B; B"
    ],
    "correct": 3,
    "answer": "B; B",
    "solution": "Totals are equal, so compare percentages directly\nHighest unskilled: B (45%)\nLowest skilled: B (25%)\nAnswer: B; B",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "Data — export of pearls (₹ crore):\nYear | Export\n2013 | 9.9\n2014 | 10.8\n2015 | 7.8\n2016 | 5.2\n2017 | 6.5\n2018 | 9.5\n2019 | 11.4\n\nIn which year was the percentage increase in the export of pearls over the previous year the maximum?",
    "options": [
      "2014",
      "2017",
      "2018",
      "2019"
    ],
    "correct": 2,
    "answer": "2018",
    "solution": "2014: 0.9/9.9 ≈ 9.1%\n2017: 1.3/5.2 = 25%\n2018: 3.0/6.5 ≈ 46.2%\n2019: 1.9/9.5 = 20%\nMaximum in 2018",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "Data — marks scored by Riya and Rida in CBSE Class 12 (maximum 140 in Maths, Physics and Chemistry; 180 in English, IP and Biology):\nSubject | Riya | Rida\nMaths | 80 | 70\nPhysics | 100 | 110\nChemistry | 130 | 120\nEnglish | 110 | 140\nIP | 150 | 130\nBiology | 170 | 160\n\nWhat is the percentage of marks obtained by Rida in PCM (Physics, Chemistry and Maths)?",
    "options": [
      "71.43%",
      "78.57%",
      "50%",
      "81.32%"
    ],
    "correct": 0,
    "answer": "71.43%",
    "solution": "Rida's PCM total = 70 + 110 + 120 = 300\nMaximum = 3 × 140 = 420\nPercentage = 300/420 × 100 = 71.43%",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "Data — production of cars of types A to D in a company:\nType | 2016 | 2017 | 2018 | 2019 | 2020\nA | 30 | 23 | 39 | 25 | 18\nB | 16 | 10 | 14 | 12 | 8\nC | 15 | 18 | 19 | 25 | 30\nD | 31 | 12 | 21 | 19 | 20\n\nDuring the period 2018 to 2020, the production of which types of cars decreased continuously?",
    "options": [
      "B, C",
      "B, D",
      "A, B",
      "C, D"
    ],
    "correct": 2,
    "answer": "A, B",
    "solution": "A: 39 → 25 → 18, falls each year\nB: 14 → 12 → 8, falls each year\nC rises; D: 21 → 19 → 20 rises in 2020\nAnswer: A, B",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "Data — marks obtained by students of a class:\nMarks | Number of students\n125 | 1\n130 | 3\n135 | 2\n140 | 8\n145 | 5\n150 | 4\n160 | 1\n\nHow many students scored less than the class average?",
    "options": [
      "11",
      "14",
      "6",
      "10"
    ],
    "correct": 1,
    "answer": "14",
    "solution": "Total students = 24\nTotal marks = 125 + 390 + 270 + 1120 + 725 + 600 + 160 = 3390\nAverage = 3390/24 = 141.25\nBelow average (125 to 140): 1 + 3 + 2 + 8 = 14",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 323,
    "question": "Data — monthly expenditure and savings of a family (% share):\nItem | Share\nEducation | 28%\nClothes | 12%\nFood | 35%\nHouse | 15%\nSavings | 10%\n\nIf the total expenditure is ₹84,000, what is the expenditure (in ₹) on food?",
    "options": [
      "19400",
      "29400",
      "23500",
      "27400"
    ],
    "correct": 1,
    "answer": "29400",
    "solution": "Expenditure on food = 35% of 84,000\n= 0.35 × 84,000 = ₹29,400",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 324,
    "question": "Data — production of three electric car models by a company (in lakhs):\nYear | A | B | C\n2019 | 5 | 5.5 | 4.5\n2020 | 4 | 6 | 5\n2021 | 5.5 | 5 | 6\n2022 | 4.5 | 5.5 | 5\n\nWhat is the difference between the average production of model A in 2019, 2021 and 2022 and the average production of model B in 2020, 2021 and 2022?",
    "options": [
      "50,000 cars",
      "45,000 cars",
      "80,000 cars",
      "95,000 cars"
    ],
    "correct": 0,
    "answer": "50,000 cars",
    "solution": "Average of A = (5 + 5.5 + 4.5)/3 = 5 lakh\nAverage of B = (6 + 5 + 5.5)/3 = 5.5 lakh\nDifference = 0.5 lakh = 50,000 cars",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "Data — number of cars (in thousands) of 5 types made by Maruti:\nYear | Swift | Sx4 | Ertiga | Zen | Eco\n2007 | 250 | 200 | 128 | 140 | 115\n2008 | 200 | 230 | 150 | 155 | 120\n2009 | 230 | 225 | 142 | 160 | 135\n2010 | 245 | 210 | 170 | 175 | 125\n2011 | 260 | 135 | 180 | 185 | 130\n2012 | 275 | 155 | 230 | 220 | 120\n\nWhich type of car was manufactured the least by Maruti during 2007 to 2012?",
    "options": [
      "Swift",
      "Sx4",
      "Eco",
      "Zen"
    ],
    "correct": 2,
    "answer": "Eco",
    "solution": "Totals: Swift 1460, Sx4 1155, Ertiga 1000, Zen 1035\nEco = 115 + 120 + 135 + 125 + 130 + 120 = 745\nEco is the least",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "Data — production of three electric car models by a company (in lakhs):\nYear | A | B | C\n2019 | 5 | 5.5 | 4.5\n2020 | 4 | 6 | 5\n2021 | 5.5 | 5 | 6\n2022 | 4.5 | 5.5 | 5\n\nThe total production of model C in 2021 and 2022 is what percentage of the total production of model A in 2019 and 2020?",
    "options": [
      "105.22%",
      "102.26%",
      "122.22%",
      "115.57%"
    ],
    "correct": 2,
    "answer": "122.22%",
    "solution": "C in 2021 and 2022 = 6 + 5 = 11 lakh\nA in 2019 and 2020 = 5 + 4 = 9 lakh\nPercentage = 11/9 × 100 = 122.22%",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "Data — marks obtained by students of a class:\nMarks | Number of students\n125 | 1\n130 | 3\n135 | 2\n140 | 8\n145 | 5\n150 | 4\n160 | 1\n\nHow many students scored more than the class average?",
    "options": [
      "6",
      "10",
      "11",
      "8"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Total students = 24\nTotal marks = 125 + 390 + 270 + 1120 + 725 + 600 + 160 = 3390\nAverage = 3390/24 = 141.25\nAbove average (145, 150, 160): 5 + 4 + 1 = 10",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 328,
    "question": "Data — turnover and profitability of company X by product:\nProduct | Turnover (₹ lakh) | Profitability (%)\nA | 30 | 25\nB | 40 | 7.5\nC | 20 | 20\nD | 50 | 7.5\nE | 60 | 25\n\nApproximately what percentage of the total profit is obtained from A and E together?",
    "options": [
      "80%",
      "70%",
      "50%",
      "60%"
    ],
    "correct": 1,
    "answer": "70%",
    "solution": "Profits: A 7.5, B 3, C 4, D 3.75, E 15 (₹ lakh)\nTotal profit = 33.25\nA + E = 22.5\nShare = 22.5/33.25 × 100 ≈ 68% ≈ 70%",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 329,
    "question": "Data — people using different types of transport in cities (population in lakhs; no person uses more than one type):\nCity | Car | Cycle | Public transport\nPune | 4 | 3 | 2\nNasik | 2.5 | 4.5 | 2\nNagpur | 3.5 | 2 | 3\nMumbai | 4.5 | 3 | 5\n\nOut of the total number of people using all types of transport in all cities, what percentage use all types of transport in Pune?",
    "options": [
      "28.08%",
      "33.08%",
      "22.08%",
      "23.08%"
    ],
    "correct": 3,
    "answer": "23.08%",
    "solution": "City totals: Pune 9, Nasik 9, Nagpur 8.5, Mumbai 12.5\nGrand total = 39 lakh\nPune share = 9/39 × 100 ≈ 23.08%",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "Data — valid votes received by four students contesting the school leadership election (central angles of a pie chart; total valid votes = 720):\nCandidate | Angle\nSiva Raman | 120°\nVishwanath | 100°\nParamjit Kaur | 80°\nYasin | 60°\n\nWhat is the minimum number of votes received by any candidate?",
    "options": [
      "120",
      "160",
      "200",
      "240"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "Smallest angle = 60° (Yasin)\nVotes = 60/360 × 720 = 120",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 331,
    "question": "Data — number of scooters manufactured (in thousands) by companies X and Z:\nYear | X | Z\n2016 | 128 | 141\n2017 | 110 | 192\n2018 | 102 | 145\n2019 | 80 | 130\n2020 | 109 | 122\n2021 | 170 | 161\n\nWhat is the approximate difference between the total production of X and Z over the given years?",
    "options": [
      "192000",
      "292000",
      "210000",
      "205000"
    ],
    "correct": 0,
    "answer": "192000",
    "solution": "Total X = 128 + 110 + 102 + 80 + 109 + 170 = 699 thousand\nTotal Z = 141 + 192 + 145 + 130 + 122 + 161 = 891 thousand\nDifference = 192 thousand = 192000",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "Data — production of cars of types A to D in a company:\nType | 2016 | 2017 | 2018 | 2019 | 2020\nA | 30 | 23 | 39 | 25 | 18\nB | 16 | 10 | 14 | 12 | 8\nC | 15 | 18 | 19 | 25 | 30\nD | 31 | 12 | 21 | 19 | 20\n\nDuring the period 2016 to 2020, the production of which type of cars increased continuously?",
    "options": [
      "D",
      "A",
      "C",
      "B"
    ],
    "correct": 2,
    "answer": "C",
    "solution": "C: 15 → 18 → 19 → 25 → 30, rises every year\nA, B and D each fall in at least one year\nAnswer: C",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 333,
    "question": "Data — Income and expenditure of a company (in ₹ lakh):\nYear | Income | Expenditure\n2000 | 60 | 35\n2001 | 60 | 40\n2002 | 40 | 30\n2003 | 50 | 30\n2004 | 30 | 20\n\nWhat is the difference between the profits in the years 2001 and 2002?",
    "options": [
      "15 lakh",
      "2 lakh",
      "10 lakh",
      "5 lakh"
    ],
    "correct": 2,
    "answer": "10 lakh",
    "solution": "Profit 2001 = 60 − 40 = 20 lakh\nProfit 2002 = 40 − 30 = 10 lakh\nDifference = 10 lakh",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "Data — Students admitted to different courses in an institute, 2015 to 2020:\nYear | Engineering | Science | Arts | Management\n2015 | 1200 | 850 | 450 | 240\n2016 | 1362 | 821 | 525 | 275\n2017 | 1351 | 870 | 624 | 286\n2018 | 1409 | 921 | 615 | 293\n2019 | 1421 | 931 | 795 | 300\n2020 | 1400 | 950 | 750 | 320\n\nWhich course had the highest percentage growth during the period 2015 to 2020?",
    "options": [
      "Management",
      "Arts",
      "Engineering",
      "Science"
    ],
    "correct": 1,
    "answer": "Arts",
    "solution": "Engineering: 200/1200 ≈ 16.7%\nScience: 100/850 ≈ 11.8%\nArts: 300/450 ≈ 66.7%\nManagement: 80/240 ≈ 33.3%\nArts grew the most",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 335,
    "question": "Data — Monthly expenditure of Sushma (in ₹) and Preeti (in %) on various items; both spend the same amount every month:\nItem | Sushma (₹) | Preeti (%)\nFood | 6000 | 15\nEducation | 7200 | 24\nClothing | 2500 | 7\nHealth | 7500 | 20\nElectricity | 1800 | 9\nTravelling | 5000 | 25\n\nWhat is the ratio of the central angles of the expenditure on education by Sushma and Preeti?",
    "options": [
      "1:2",
      "1:1",
      "2:3",
      "2:1"
    ],
    "correct": 1,
    "answer": "1:1",
    "solution": "Sushma's total = 30000, education share = 7200/30000 = 24%\nPreeti's education share = 24%\nEqual shares give equal central angles, ratio 1:1",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 336,
    "question": "Data — Production (in lakh) of kitchen appliances by three companies:\nYear | A | B | C\n2012 | 100 | 130 | 70\n2013 | 90 | 80 | 90\n2014 | 160 | 70 | 120\n2015 | 150 | 90 | 80\n2016 | 70 | 180 | 110\n2017 | 110 | 80 | 140\n\nWhat is the difference (in lakh) between the average production of company B during 2012 to 2017 and the combined average of the production of company A in 2012, 2014, 2015 and the production of company C in 2014, 2016 and 2017?",
    "options": [
      "25",
      "50",
      "40",
      "30"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Average of B = (130 + 80 + 70 + 90 + 180 + 80) ÷ 6 = 630 ÷ 6 = 105\nA: 100 + 160 + 150 = 410; C: 120 + 110 + 140 = 370\nCombined average = 780 ÷ 6 = 130\nDifference = 130 − 105 = 25",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 337,
    "question": "Data — Number of computers (in thousands) made by companies during 2010 to 2014:\nYear | A | B | C | D\n2010 | 240 | 120 | 270 | 280\n2011 | 300 | 530 | 490 | 650\n2012 | 1250 | 650 | 430 | 710\n2013 | 470 | 320 | 1180 | 890\n2014 | 320 | 1070 | 550 | 480\n\nWhich company had the lowest average production of computers (in thousands) from 2010 to 2014?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": 0,
    "answer": "A",
    "solution": "Same number of years, so compare totals\nA = 2580, B = 2690, C = 2920, D = 3010\nA has the lowest total and so the lowest average",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 338,
    "question": "Data — Monthly sales (in mn units) of some items of a garment company:\nItem | January | March | May\nShirt | 3 | 8 | 12\nTrousers | 5 | 9 | 14\nCoat | 7 | 10 | 11\nT-shirt | 4 | 6 | 10\nJacket | 6 | 7 | 13\n\nWhat is the percentage of the sales of the least-sold item in the three months compared to the total sales of the company?",
    "options": [
      "16%",
      "20%",
      "25%",
      "28%"
    ],
    "correct": 0,
    "answer": "16%",
    "solution": "Totals: Shirt 23, Trousers 28, Coat 28, T-shirt 20, Jacket 26\nGrand total = 125\nLeast sold = T-shirt with 20\n20/125 × 100 = 16%",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 339,
    "question": "Data — Expenditure (in %) on various items in publishing a book:\nItem | Share (%)\nPaper | 20\nPrinting | 25\nBinding | 30\nRoyalty | 15\nMiscellaneous | 10\n\nWhat is the central angle of the pie chart showing the expenditure on royalty?",
    "options": [
      "48°",
      "54°",
      "24°",
      "15°"
    ],
    "correct": 1,
    "answer": "54°",
    "solution": "Central angle = 15% of 360°\n= 0.15 × 360° = 54°",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "Data — Distribution of 1500 students of a school among sports:\nSport | Share (%)\nTennis | 20\nKabaddi | 30\nCricket | 35\nHockey | 15\n\nFind the total number of students selected for cricket and tennis.",
    "options": [
      "625",
      "525",
      "415",
      "825"
    ],
    "correct": 3,
    "answer": "825",
    "solution": "Cricket + Tennis = 35% + 20% = 55%\n55% of 1500 = 825",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 341,
    "question": "Data — Production (in lakh) of kitchen appliances by three companies:\nYear | A | B | C\n2012 | 100 | 130 | 70\n2013 | 90 | 80 | 90\n2014 | 160 | 70 | 120\n2015 | 150 | 90 | 80\n2016 | 70 | 180 | 110\n2017 | 110 | 80 | 140\n\nFor company C, in which year was the percentage increase/decrease in production over the previous year the maximum?",
    "options": [
      "2013",
      "2017",
      "2015",
      "2016"
    ],
    "correct": 3,
    "answer": "2016",
    "solution": "2013: 20/70 ≈ 28.6%\n2014: 30/90 ≈ 33.3%\n2015: 40/120 ≈ 33.3% (fall)\n2016: 30/80 = 37.5%\n2017: 30/110 ≈ 27.3%\nMaximum change in 2016",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 342,
    "question": "Data — Daily ice-cream sales by flavour:\nFlavour | Share (%)\nVanilla | 35\nChocolate | 40\nStrawberry | 15\nMango | 10\n\nIf 400 chocolate ice-creams are sold in a day, how many vanilla ice-creams are sold?",
    "options": [
      "100",
      "400",
      "300",
      "350"
    ],
    "correct": 3,
    "answer": "350",
    "solution": "40% = 400, so 1% = 10\nVanilla = 35 × 10 = 350",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 343,
    "question": "Data — Exports (in ₹ crore) of three companies:\nYear | A | B | C\n1995 | 60 | 125 | 140\n1996 | 72 | 138 | 158\n1997 | 80 | 145 | 160\n1998 | 95 | 152 | 166\n1999 | 102 | 172 | 178\n\nIn which year was the difference between the exports of companies A and B the minimum?",
    "options": [
      "1995",
      "1997",
      "1998",
      "1994"
    ],
    "correct": 2,
    "answer": "1998",
    "solution": "B − A: 1995: 65, 1996: 66, 1997: 65, 1998: 57, 1999: 70\nMinimum difference in 1998",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "Data — Number of accidents in a city in the first 6 months of a year:\nMonth | Accidents\nJanuary | 25\nFebruary | 19\nMarch | 30\nApril | 43\nMay | 35\nJune | 27\n\nWhat is the percentage of accidents in April relative to the total accidents in the city during the six months? (Rounded to the nearest integer)",
    "options": [
      "20%",
      "15%",
      "24%",
      "22%"
    ],
    "correct": 2,
    "answer": "24%",
    "solution": "Total = 25 + 19 + 30 + 43 + 35 + 27 = 179\nApril share = 43/179 × 100 ≈ 24%",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 345,
    "question": "Data — Population of a city (in lakh) by census year:\nYear | Population\n1951 | 25\n1961 | 32\n1971 | 36\n1981 | 45\n1991 | 56\n2001 | 61\n\nBy what percentage did the population increase from 1951 to 2001?",
    "options": [
      "22%",
      "35%",
      "144%",
      "120%"
    ],
    "correct": 2,
    "answer": "144%",
    "solution": "Increase = 61 − 25 = 36 lakh\n36/25 × 100 = 144%",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 346,
    "question": "Data — Expenditure of a publisher in preparing a magazine:\nItem | Share (%)\nBinding Charges | 18\nPrinting Charges | 35\nPaper Cost | 10\nRoyalty | 15\nAdvertisement Charges | 18\nMiscellaneous Expenses | 4\n\nWhat is the difference between the central angles of the sectors for binding charges and paper cost?",
    "options": [
      "28.6°",
      "28.8°",
      "27.6°",
      "27.2°"
    ],
    "correct": 1,
    "answer": "28.8°",
    "solution": "Difference in share = 18% − 10% = 8%\n8% of 360° = 28.8°",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "Data — Candidates appeared, qualified and selected in an exam from states A and B:\nYear | A Appeared | A Qualified | A Selected | B Appeared | B Qualified | B Selected\n2001 | 8000 | 850 | 94 | 8200 | 680 | 85\n2002 | 4800 | 500 | 48 | 6800 | 600 | 70\n2003 | 7500 | 640 | 82 | 6500 | 525 | 65\n2004 | 9500 | 850 | 90 | 7800 | 720 | 84\n2005 | 9000 | 800 | 70 | 5700 | 485 | 60\n\nIn 2001, the percentage of candidates selected compared to candidates appeared in state A is:",
    "options": [
      "1.155%",
      "1.175%",
      "1.165%",
      "1.185%"
    ],
    "correct": 1,
    "answer": "1.175%",
    "solution": "State A, 2001: selected 94, appeared 8000\n94/8000 × 100 = 1.175%",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 348,
    "question": "Data — A company is building college buildings in 4 stages (proposals, approval of proposals, construction implemented, buildings completed). Progress (in %) added each year:\nStage | 2015 | 2016 | 2017 | 2018\nProposal | 20 | 40 | 10 | 10\nApproval | 20 | 20 | 10 | 10\nImplemented | 20 | 20 | 10 | 10\nCompleted | 20 | 10 | 10 | 10\n\nFind the total percentage of buildings completed during the whole period from 2015 to 2018.",
    "options": [
      "50%",
      "30%",
      "60%",
      "40%"
    ],
    "correct": 0,
    "answer": "50%",
    "solution": "Add the completed row: 20 + 10 + 10 + 10\nTotal completed = 50%",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 349,
    "question": "Data — Sales of products A, B and C by three companies X, Y and Z:\nCompany | A | B | C\nX | 2750 | 3250 | 2250\nY | 2500 | 3000 | 1750\nZ | 3500 | 3150 | 2400\n\nThe highest average sales per company is for product ______ and the lowest average sales per product is for company ______.",
    "options": [
      "A; X",
      "A; Y",
      "B; Z",
      "B; Y"
    ],
    "correct": 3,
    "answer": "B; Y",
    "solution": "Product totals: A = 8750, B = 9400, C = 6400 → highest is B\nCompany totals: X = 8250, Y = 7250, Z = 9050 → lowest is Y\nAnswer: B; Y",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 350,
    "question": "Data — Production of refrigerators (in thousands) by five companies:\nCompany | 2004-2005 | 2005-2006 | 2006-2007\nA | 110 | 250 | 390\nB | 160 | 340 | 200\nC | 360 | 370 | 450\nD | 220 | 490 | 240\nE | 300 | 430 | 360\n\nWhat is the ratio of the average production of refrigerators by companies A, B and E together in 2004-2005 to the average production of refrigerators by companies C and D together in 2005-2006?",
    "options": [
      "41:19",
      "19:41",
      "19:43",
      "43:19"
    ],
    "correct": 2,
    "answer": "19:43",
    "solution": "A, B, E in 2004-05: (110 + 160 + 300) ÷ 3 = 190\nC, D in 2005-06: (370 + 490) ÷ 2 = 430\nRatio = 190 : 430 = 19 : 43",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 351,
    "question": "Data — Ratio of imports to exports of two companies over the years:\nYear | M | N\n2005 | 0.8 | 1.0\n2006 | 1.2 | 1.1\n2007 | 1.0 | 1.3\n2008 | 1.4 | 1.1\n2009 | 1.3 | 1.5\n2010 | 1.0 | 1.0\n\nIn how many of the given years were the imports more than the exports for company N?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Imports > exports when the ratio is greater than 1\nFor N: 2006 (1.1), 2007 (1.3), 2008 (1.1), 2009 (1.5)\nSo 4 years",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "Data — Number of scooters manufactured (in thousands) by companies X and Z:\nYear | X | Z\n2016 | 128 | 141\n2017 | 110 | 192\n2018 | 102 | 145\n2019 | 80 | 130\n2020 | 109 | 122\n2021 | 170 | 161\n\nIn which of the following years was the difference between the production of companies X and Z the maximum?",
    "options": [
      "2017",
      "2018",
      "2019",
      "2020"
    ],
    "correct": 0,
    "answer": "2017",
    "solution": "Differences: 2017 = 82, 2018 = 43, 2019 = 50, 2020 = 13\nMaximum is in 2017",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 353,
    "question": "Data — Production of three types of buses (in thousands) by a company:\nYear | A | B | C\n2012 | 25 | 20 | 30\n2013 | 20 | 30 | 25\n2014 | 30 | 27.5 | 22.5\n2015 | 27.5 | 35 | 22.5\n2016 | 12.5 | 22.5 | 30\n\nIn which of the following years was the production of type B buses more than the production of type C buses by the maximum percentage?",
    "options": [
      "2015",
      "2014",
      "2016",
      "2013"
    ],
    "correct": 0,
    "answer": "2015",
    "solution": "B exceeds C only in 2013, 2014, 2015\n2013: 5/25 = 20%, 2014: 5/22.5 ≈ 22.2%\n2015: 12.5/22.5 ≈ 55.6%\nMaximum in 2015",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 354,
    "question": "A student has 5 subjects in an exam. The distribution of 16 hours of hard work per day across the 5 subjects and the 400 marks obtained out of 500 are given below.\nData — Share of hard work time and marks obtained:\nSubject | Hard work time (%) | Marks obtained (%)\nEnglish | 5 | 20\nMath | 40 | 21\nScience | 20 | 18\nEconomics | 10 | 19\nSociology | 25 | 22\n\nHow much time did the student spend on Math and how many marks did he obtain in Math?",
    "options": [
      "6.4 hours and 84 marks",
      "6.4 hours and 90 marks",
      "9.6 hours and 84 marks",
      "40 hours and 21 marks"
    ],
    "correct": 0,
    "answer": "6.4 hours and 84 marks",
    "solution": "Time on Math = 40% of 16 = 6.4 hours\nMarks in Math = 21% of 400 = 84",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "The data shows the marks obtained by Riya and Rida in six subjects in the CBSE Class 12 exam. The maximum marks in Maths, Physics and Chemistry are 140, and in English, IP and Biology are 180.\nData — Marks obtained:\nSubject | Riya | Rida\nMaths | 80 | 70\nPhysics | 100 | 110\nChemistry | 130 | 120\nEnglish | 110 | 140\nIP | 150 | 130\nBiology | 170 | 160\n\nWhat is the percentage of marks obtained by Riya in Chemistry?",
    "options": [
      "99.38%",
      "92.68%",
      "95.87%",
      "92.86%"
    ],
    "correct": 3,
    "answer": "92.86%",
    "solution": "Riya's Chemistry marks = 130 out of 140\n130/140 × 100 ≈ 92.86%",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "Data — Production of food grains (in million tonnes) in a country over five years:\nYear | Wheat | Rice | Maize | Other grains\n2016-17 | 650 | 250 | 200 | 450\n2017-18 | 800 | 440 | 240 | 400\n2018-19 | 680 | 390 | 220 | 500\n2019-20 | 700 | 400 | 260 | 480\n2020-21 | 640 | 440 | 300 | 520\n\nFind the difference between the average production of wheat and maize (in million tonnes) over these years.",
    "options": [
      "224",
      "310",
      "140",
      "450"
    ],
    "correct": 3,
    "answer": "450",
    "solution": "Average wheat = 3470/5 = 694\nAverage maize = 1220/5 = 244\nDifference = 694 − 244 = 450",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 357,
    "question": "Data — Sales of two-wheelers in India (million units):\nYear | Two-wheelers\n2011 | 11.8\n2012 | 13.4\n2013 | 13.8\n2014 | 14.8\n\nIf the percentage increase in the number of two-wheelers in 2014 compared to 2013 is expected again in 2015, then approximately how many two-wheelers will be sold in 2015?",
    "options": [
      "17.8 million",
      "14.8 million",
      "15.8 million",
      "16.8 million"
    ],
    "correct": 2,
    "answer": "15.8 million",
    "solution": "Growth from 2013 to 2014 = 1/13.8 ≈ 7.25%\n2015 sales = 14.8 × 1.0725 ≈ 15.87\nApproximately 15.8 million",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 358,
    "question": "Data — Candidates appeared (A), qualified (Q) and selected (S) in a national level exam from four schools:\nYear | M-A | M-Q | M-S | N-A | N-Q | N-S | O-A | O-Q | O-S | P-A | P-Q | P-S\n2012 | 7000 | 750 | 84 | 3000 | 400 | 34 | 2000 | 250 | 27 | 1500 | 160 | 23\n2013 | 5500 | 500 | 55 | 3500 | 420 | 56 | 2500 | 340 | 36 | 2500 | 290 | 56\n2014 | 6500 | 455 | 42 | 3800 | 460 | 66 | 3500 | 380 | 48 | 2700 | 480 | 67\n2015 | 8500 | 854 | 89 | 4500 | 485 | 72 | 4500 | 560 | 57 | 3400 | 540 | 87\n2016 | 9000 | 922 | 92 | 4690 | 678 | 86 | 5670 | 660 | 68 | 3700 | 650 | 89\n2017 | 9200 | 942 | 94 | 6700 | 700 | 92 | 6780 | 680 | 89 | 4500 | 670 | 93\n\nFor which school is the average number of selected candidates over the given years the maximum?",
    "options": [
      "M",
      "N",
      "O",
      "P"
    ],
    "correct": 0,
    "answer": "M",
    "solution": "Compare totals of S (same number of years)\nM = 456, N = 406, O = 325, P = 415\nM has the maximum average",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 359,
    "question": "Data — Ratio of imports to exports of two companies over the years:\nYear | M | N\n2005 | 0.8 | 1.0\n2006 | 1.2 | 1.1\n2007 | 1.0 | 1.3\n2008 | 1.4 | 1.1\n2009 | 1.3 | 1.5\n2010 | 1.0 | 1.0\n\nIf the exports of company M in 2008 were ₹210 crore, then what were the imports of the company in the same year?",
    "options": [
      "₹294 crore",
      "₹186 crore",
      "₹268 crore",
      "₹150 crore"
    ],
    "correct": 0,
    "answer": "₹294 crore",
    "solution": "Imports/Exports for M in 2008 = 1.4\nImports = 1.4 × 210 = ₹294 crore",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 360,
    "question": "Data — Percentage of valid votes obtained by five candidates in an election:\nCandidate | Valid votes (%)\nA | 45\nQ | 13\nC | (rest)\nD | 16\nE | 8\n\nIf candidate C received 270 valid votes, then which two candidates have a difference of 45 in the valid votes received?",
    "options": [
      "C and D",
      "D and Q",
      "A and Q",
      "Q and C"
    ],
    "correct": 1,
    "answer": "D and Q",
    "solution": "C = 100 − 45 − 13 − 16 − 8 = 18%\n18% = 270, so 1% = 15 votes\nDifference of 45 votes = 3%\nD − Q = 16 − 13 = 3%, so D and Q",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 361,
    "question": "Data — Higher secondary results (number of students) of a school:\nResult | 2019 | 2020 | 2021\nFirst Division | 20 | 70 | 85\nSecond Division | 60 | 80 | 90\nThird Division | 60 | 95 | 95\nFailed | 30 | 5 | 0\n\nWhat is the percentage of students who passed in the year 2020?",
    "options": [
      "28%",
      "98%",
      "70%",
      "30%"
    ],
    "correct": 1,
    "answer": "98%",
    "solution": "Total in 2020 = 70 + 80 + 95 + 5 = 250\nPassed = 245\nPass % = 245/250 × 100 = 98%",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "Data — Number of pizzas sold by four bakeries:\nBakery | October | November | December | January | February\nX | 102 | 120 | 105 | 130 | 140\nY | 98 | 104 | 115 | 120 | 136\nZ | 89 | 106 | 112 | 118 | 126\nW | 96 | 105 | 97 | 110 | 122\n\nWhat is the ratio of the total number of pizzas sold by bakeries Y and Z together in November to the total number sold by bakeries X and W together in the same month?",
    "options": [
      "34 : 37",
      "32 : 45",
      "42 : 49",
      "42 : 45"
    ],
    "correct": 3,
    "answer": "42 : 45",
    "solution": "Y + Z in November = 104 + 106 = 210\nX + W in November = 120 + 105 = 225\n210 : 225 = 14 : 15 = 42 : 45",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "Data — Exports (₹ crore) of three companies:\nYear | A | B | C\n1995 | 60 | 125 | 140\n1996 | 72 | 138 | 158\n1997 | 80 | 145 | 160\n1998 | 95 | 152 | 166\n1999 | 102 | 172 | 178\n\nIn how many of the given years were the exports of company C less than its average annual exports over the given years?",
    "options": [
      "5",
      "3",
      "4",
      "2"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Average of C = (140 + 158 + 160 + 166 + 178)/5 = 802/5 = 160.4\nYears below 160.4: 1995, 1996, 1997\nSo 3 years",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "Sushma and Preeti spend the same amount every month.\nData — Monthly expenditure on various items:\nItem | Sushma (₹) | Preeti (%)\nFood | 6000 | 15\nEducation | 7200 | 24\nClothing | 2500 | 7\nHealth | 7500 | 20\nElectricity | 1800 | 9\nTravelling | 5000 | 25\n\nWhat is the difference between the central angles corresponding to the expenditure on Health by Sushma and Preeti?",
    "options": [
      "112°",
      "18°",
      "12°",
      "102°"
    ],
    "correct": 1,
    "answer": "18°",
    "solution": "Sushma's total = ₹30,000; Health = 7500/30000 = 25%\nSushma's angle = 25% of 360° = 90°\nPreeti's angle = 20% of 360° = 72°\nDifference = 18°",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 365,
    "question": "Data — Loan amount (₹ crore) disbursed by five banks:\nBank | 2016 | 2017 | 2018 | 2019\nA | 15 | 20 | 10 | 12\nB | 15 | 20 | 15 | 20\nC | 20 | 25 | 15 | 20\nD | 15 | 20 | 35 | 10\nE | 10 | 20 | 25 | 30\n\nWhich two banks disbursed the same loan amount over all four years?",
    "options": [
      "A and B",
      "C and D",
      "B and D",
      "B and C"
    ],
    "correct": 1,
    "answer": "C and D",
    "solution": "Totals: A = 57, B = 70, C = 80, D = 80, E = 85\nC and D are equal",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "Data — Number of computers (in thousands) manufactured by companies during 2010 to 2014:\nYear | A | B | C | D\n2010 | 240 | 120 | 270 | 280\n2011 | 300 | 530 | 490 | 650\n2012 | 1250 | 650 | 430 | 710\n2013 | 470 | 320 | 1180 | 890\n2014 | 320 | 1070 | 550 | 480\n\nFind the difference (in thousands) between the number of computers manufactured by companies A and C during the period 2010 to 2014.",
    "options": [
      "230",
      "340",
      "320",
      "430"
    ],
    "correct": 1,
    "answer": "340",
    "solution": "A total = 240 + 300 + 1250 + 470 + 320 = 2580\nC total = 270 + 490 + 430 + 1180 + 550 = 2920\nDifference = 340",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "Data — exports (in ₹ crore) by year:\nYear | Exports\n2013 | 9.9\n2014 | 10.8\n2015 | 7.8\n2016 | 5.2\n2017 | 6.5\n2018 | 9.5\n2019 | 11.4\n\nFor how many years in the period 2013–2019 were the exports above the average?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Total = 9.9 + 10.8 + 7.8 + 5.2 + 6.5 + 9.5 + 11.4 = 61.1\nAverage = 61.1 ÷ 7 ≈ 8.73\nAbove average: 2013, 2014, 2018, 2019 = 4 years",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 368,
    "question": "Data — production of cloth (in lakh tonnes) by three companies:\nYear | A | B | C\n2010 | 30 | 25 | 35\n2011 | 45 | 35 | 40\n2012 | 25 | 35 | 45\n2013 | 50 | 40 | 35\n2014 | 40 | 50 | 35\n\nWhat is the ratio of the average production of company A in the period 2012–2014 to the average production of company B in the same period?",
    "options": [
      "3 : 5",
      "25 : 23",
      "5 : 3",
      "23 : 25"
    ],
    "correct": 3,
    "answer": "23 : 25",
    "solution": "A (2012–2014) = 25 + 50 + 40 = 115\nB (2012–2014) = 35 + 40 + 50 = 125\nRatio of averages = 115 : 125 = 23 : 25",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "Data — number of students in a class by number of subjects failed:\nSubjects failed | 0 | 1 | 2 | 3 | 4 | 5\nStudents | 10 | 18 | 5 | 6 | 7 | 4\n\nFind the total number of students who failed in more than 3 subjects.",
    "options": [
      "11",
      "17",
      "12",
      "10"
    ],
    "correct": 0,
    "answer": "11",
    "solution": "More than 3 subjects means 4 or 5 subjects.\nStudents = 7 + 4 = 11",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "Data — Raman's household expenditure as a percentage of his total monthly income of ₹45,000:\nItem | Share\nHouse rent | 25%\nFood | 20%\nChildren education | 20%\nMedical | 10%\nTravelling | 10%\nMiscellaneous | 15%\n\nAfter paying the house rent and spending on food and children's education, what is Raman's remaining monthly income (in ₹)?",
    "options": [
      "20,250",
      "15,750",
      "12,750",
      "29,250"
    ],
    "correct": 1,
    "answer": "15,750",
    "solution": "Rent + food + education = 25 + 20 + 20 = 65%\nRemaining = 35% of 45000 = ₹15,750",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "Data — expenditure on publishing a book (in percent):\nItem | Share\nPaper | 20%\nPrinting | 25%\nBinding | 30%\nRoyalty | 15%\nMiscellaneous | 10%\n\nThe marked price of a book is 20% more than its cost price (CP). If the marked price of the book is ₹30, what is the cost of paper used in one copy of the book?",
    "options": [
      "₹5",
      "₹6.50",
      "₹6",
      "₹4.50"
    ],
    "correct": 0,
    "answer": "₹5",
    "solution": "CP = 30 ÷ 1.2 = ₹25\nPaper = 20% of 25 = ₹5",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 372,
    "question": "Data — number of entertainment programmes (in hundreds) held in different cities:\nCity | A | B | C | D | E\nM | 15 | 21 | 24 | 0.8 | 0.9\nN | 12.4 | 13 | 26 | 2 | 0.5\nO | 5.7 | 8 | 12 | 0.3 | 0.2\nP | 11.3 | 6 | 18 | 1 | 1.5\nQ | 17 | 12.4 | 11 | 3 | 0.4\nR | 14 | 10.5 | 9.8 | 0.7 | 0.1\n\nFind the average number of entertainment programmes held in city P.",
    "options": [
      "750",
      "756",
      "700",
      "766"
    ],
    "correct": 1,
    "answer": "756",
    "solution": "City P total = 11.3 + 6 + 18 + 1 + 1.5 = 37.8 hundred\nAverage = 37.8 ÷ 5 = 7.56 hundred = 756",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "Data — foreign tourists arriving in India in a given year.\nCountry-wise distribution:\nCountry | Share\nAmerican | 40%\nBritish | 25%\nRussian | 15%\nOthers | 20%\nAge-wise distribution:\nAge group | Share\nBelow 10 years | 15%\n10–30 years | 25%\n31–50 years | 50%\nAbove 50 years | 10%\n\nIf 2,50,000 tourists visited India in the year and the age-wise distribution applies to all countries, the number of Russian tourists above 50 years of age who visited India during the year is ______.",
    "options": [
      "3,850",
      "3,750",
      "385",
      "375"
    ],
    "correct": 1,
    "answer": "3,750",
    "solution": "Russian tourists = 15% of 250000 = 37500\nAbove 50 years = 10% of 37500 = 3750",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "Data — demand and production of six companies:\nCompany | Demand | Production\n1 | 2100 | 1450\n2 | 3150 | 3660\n3 | 2600 | 3100\n4 | 5000 | 4200\n5 | 2800 | 3700\n6 | 3300 | 4500\n\nWhat is the ratio of the number of companies with production more than demand to the number of companies with demand more than production?",
    "options": [
      "2 : 1",
      "4 : 1",
      "1 : 2",
      "1 : 4"
    ],
    "correct": 0,
    "answer": "2 : 1",
    "solution": "Production > demand: companies 2, 3, 5, 6 = 4\nDemand > production: companies 1, 4 = 2\nRatio = 4 : 2 = 2 : 1",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 375,
    "question": "Data — ratio of imports to exports of two companies:\nYear | M | N\n2005 | 0.8 | 1.0\n2006 | 1.2 | 1.1\n2007 | 1.0 | 1.3\n2008 | 1.4 | 1.1\n2009 | 1.3 | 1.5\n2010 | 1.0 | 1.0\n\nIn which of the following years were the exports of company M the maximum in relation to its imports?",
    "options": [
      "2009",
      "2008",
      "2005",
      "2006"
    ],
    "correct": 2,
    "answer": "2005",
    "solution": "Exports are highest relative to imports when the import : export ratio is lowest.\nLowest ratio for M = 0.8 in 2005",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "Data — value of a car (in ₹) by year:\nYear | Value\n2001 | 24,000\n2002 | 22,500\n2003 | 19,700\n2004 | 17,500\n2005 | 14,500\n2006 | 10,000\n2007 | 5,800\n\nBy what percentage did the car depreciate from 2001 to 2007?",
    "options": [
      "58%",
      "75.83%",
      "62%",
      "81.32%"
    ],
    "correct": 1,
    "answer": "75.83%",
    "solution": "Depreciation = 24000 − 5800 = 18200\nPercentage = 18200 ÷ 24000 × 100\n≈ 75.83%",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "Data — valid votes received by four students contesting the school leadership election (total valid votes cast = 720), shown as central angles:\nCandidate | Angle\nSiva Raman | 120°\nVishwanath | 100°\nParamjit Kaur | 80°\nYasin | 60°\n\nWho won the election?",
    "options": [
      "Siva Raman",
      "Vishwanath",
      "Paramjit Kaur",
      "Yasin"
    ],
    "correct": 0,
    "answer": "Siva Raman",
    "solution": "The largest angle gets the most votes.\nSiva Raman has 120° → 720 × 120/360 = 240 votes, the highest",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "Data — percentage marks of three students in three subjects:\nStudent | Geography | History | Economics\nRohan | 78 | 77 | 74\nSohan | 84 | 80 | 82\nMohan | 87 | 83 | 86\n\nThe average marks obtained by Sohan in all three subjects is equal to ______.",
    "options": [
      "80",
      "78",
      "84",
      "82"
    ],
    "correct": 3,
    "answer": "82",
    "solution": "Sohan's total = 84 + 80 + 82 = 246\nAverage = 246 ÷ 3 = 82",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "Data — number of books in a school library:\nYear | Science | Literature | Maths | History\n2019 | 2000 | 2000 | 2000 | 2000\n2020 | 4000 | 5000 | 7000 | 0\n2021 | 3000 | 6000 | 8000 | 1000\n2022 | 5000 | 6000 | 7000 | 3000\n2023 | 2000 | 3000 | 5000 | 1000\n\nBased on this data, what was the change in the number of Literature books from 2020 to 2023?",
    "options": [
      "1000 more",
      "2000 less",
      "No change",
      "2000 more"
    ],
    "correct": 1,
    "answer": "2000 less",
    "solution": "Literature 2020 = 5000, 2023 = 3000\nChange = 3000 − 5000 = −2000\nSo 2000 less",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "Data — number of people by age group (approximate):\nAge group | People\n<18 | 1000\n18–29 | 7000\n30–39 | 8500\n40–49 | 7500\n50–59 | 3800\n60–69 | 2100\n70–79 | 2150\n80+ | 1200\n\nWhich age group has the least number of people?",
    "options": [
      "50-59",
      "<18",
      "80+",
      "30-39"
    ],
    "correct": 1,
    "answer": "<18",
    "solution": "Compare the smallest values: <18 has about 1000 and 80+ about 1200\nLeast = <18",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "Data — demand and production of six companies:\nCompany | Demand | Production\n1 | 2100 | 1450\n2 | 3150 | 3660\n3 | 2600 | 3100\n4 | 5000 | 4200\n5 | 2800 | 3700\n6 | 3300 | 4500\n\nThe lowest production is what percentage of the highest demand?",
    "options": [
      "30%",
      "70%",
      "71%",
      "29%"
    ],
    "correct": 3,
    "answer": "29%",
    "solution": "Lowest production = 1450; highest demand = 5000\n1450 ÷ 5000 × 100 = 29%",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "Data — a battery maker's 2020 exports (20,000 units) and revenue (₹25,00,000) by battery type:\nType | Units share | Revenue share\nLi-ion | 30% | 35%\nSodium | 2% | 5%\nM-air | 20% | 20%\nLead acid | 35% | 25%\nS-capacitor | 13% | 15%\n\nWhich type of battery gives the least revenue per unit?",
    "options": [
      "M-air",
      "Li-ion",
      "Sodium",
      "Lead acid"
    ],
    "correct": 3,
    "answer": "Lead acid",
    "solution": "Revenue per unit ∝ revenue share ÷ units share\nLi-ion 35/30 ≈ 1.17, Sodium 5/2 = 2.5, M-air 20/20 = 1, Lead acid 25/35 ≈ 0.71, S-capacitor 15/13 ≈ 1.15\nLeast = Lead acid",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 383,
    "question": "Data — histogram of marks obtained by 115 students in a college (class width 10):\nMarks | Frequency density\n20.5–30.5 | 0.5\n30.5–40.5 | 1.5\n40.5–50.5 | 2.5\n50.5–60.5 | 3.0\n60.5–70.5 | 2.0\n70.5–80.5 | 1.0\n80.5–90.5 | 1.0\n\nIf a student scores more than 40.5 marks, he/she is marked as qualified. What is the ratio of the number of qualified students to the number of students who did not qualify?",
    "options": [
      "19 : 4",
      "17 : 4",
      "9 : 2",
      "5 : 1"
    ],
    "correct": 0,
    "answer": "19 : 4",
    "solution": "Frequency = density × 10: 5, 15, 25, 30, 20, 10, 10 (total 115)\nNot qualified = 5 + 15 = 20; qualified = 95\nRatio = 95 : 20 = 19 : 4",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 384,
    "question": "Data — students admitted to different courses in an institute:\nYear | Engineering | Science | Arts | Management\n2015 | 1200 | 850 | 450 | 240\n2016 | 1362 | 821 | 525 | 275\n2017 | 1351 | 870 | 624 | 286\n2018 | 1409 | 921 | 615 | 293\n2019 | 1421 | 931 | 795 | 300\n2020 | 1400 | 950 | 750 | 320\n\nIn which of the following courses did admissions either increase continuously or decrease continuously from 2015 to 2020?",
    "options": [
      "Arts",
      "Management",
      "Science",
      "Engineering"
    ],
    "correct": 1,
    "answer": "Management",
    "solution": "Arts falls in 2018, Science falls in 2016, Engineering falls in 2017\nManagement: 240, 275, 286, 293, 300, 320 rises every year",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "Data — higher secondary results of a school (number of students):\nResult | 2019 | 2020 | 2021\nFirst Division | 20 | 70 | 85\nSecond Division | 60 | 80 | 90\nThird Division | 60 | 95 | 95\nFailed | 30 | 5 | 0\n\nWhat is the ratio of the number of students who passed with first division in all 3 years to the total number of students in 2020?",
    "options": [
      "7 : 15",
      "17 : 10",
      "7 : 13",
      "7 : 10"
    ],
    "correct": 3,
    "answer": "7 : 10",
    "solution": "First division total = 20 + 70 + 85 = 175\nTotal in 2020 = 70 + 80 + 95 + 5 = 250\nRatio = 175 : 250 = 7 : 10",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "Data — percentage share of export units (total 20,000 units) and revenue (total ₹25,00,000) in 2020 for five battery types:\nBattery | Export units % | Revenue %\nLi-ion | 30 | 35\nSodium | 2 | 5\nM-air | 20 | 20\nLead acid | 35 | 25\nS-capacitor | 13 | 15\n\nWhich type of battery gives the highest revenue per unit exported?",
    "options": [
      "M-air",
      "Lead acid",
      "Li-ion",
      "Sodium"
    ],
    "correct": 3,
    "answer": "Sodium",
    "solution": "Revenue per unit is proportional to revenue % ÷ export %.\nLi-ion 35/30 ≈ 1.17, Sodium 5/2 = 2.5, M-air 20/20 = 1\nLead acid 25/35 ≈ 0.71, S-capacitor 15/13 ≈ 1.15\nSodium is highest.",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 387,
    "question": "Data — demand and production of buses (in thousands) of five companies in 2022:\nCompany | Demand | Production\nA | 150 | 155\nB | 145 | 138\nC | 160 | 172\nD | 165 | 175\nE | 155 | 140\n\nFind the number of companies whose production of buses is equal to or more than the average demand of buses of all five companies.",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Average demand = (150+145+160+165+155) ÷ 5 = 775 ÷ 5 = 155\nProduction ≥ 155: A (155), C (172), D (175)\nCount = 3",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "Data — percentage of literate population and male : female ratios (only males and females) in three states:\nState | % Literate | Literate M : F | Illiterate M : F\nA | 55 | 5 : 6 | 4 : 5\nB | 72 | 1 : 1 | 3 : 2\nC | 78 | 4 : 3 | 3 : 2\n\nIf the number of illiterate females in state C is 4,40,000, find the total population of state C.",
    "options": [
      "6000000",
      "4600000",
      "5000000",
      "3600000"
    ],
    "correct": 2,
    "answer": "5000000",
    "solution": "Illiterate in C = 100 − 78 = 22% of population\nIlliterate females = 2/5 × 22% = 8.8%\nPopulation = 440000 ÷ 0.088 = 50,00,000",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 389,
    "question": "Data — number of employees working in four organisations during six years:\nOrganisation | 2010 | 2011 | 2012 | 2013 | 2014 | 2015\nX | 52 | 82 | 62 | 34 | 68 | 76\nY | 105 | 80 | 120 | 160 | 95 | 100\nZ | 103 | 86 | 88 | 212 | 180 | 129\nT | 153 | 221 | 128 | 126 | 97 | 106\n\nWhat is the average number of employees in organisations Y, Z and T in 2013?",
    "options": [
      "168",
      "172",
      "170",
      "166"
    ],
    "correct": 3,
    "answer": "166",
    "solution": "2013 values: Y 160, Z 212, T 126\nSum = 498\nAverage = 498 ÷ 3 = 166",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "Data — number of girls and boys in different sections of class XII:\nSection | Girls | Boys\nXII A | 34 | 42\nXII B | 41 | 35\nXII C | 40 | 40\nXII D | 39 | 42\nXII E | 45 | 32\nXII F | 41 | 32\n\nWhat is the average number of girls in each section?",
    "options": [
      "43",
      "40",
      "42",
      "37"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Total girls = 34 + 41 + 40 + 39 + 45 + 41 = 240\nAverage = 240 ÷ 6 = 40",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "Data — percentage distribution of the costs of publishing a book:\nCost item | Share (%)\nPaper cost | 25\nPrinting cost | 20\nBinding | 20\nRoyalty | 15\nPromotion cost | 10\nTransportation cost | 10\n\nWhat will be the royalty amount for these books if the publisher has to pay Rs. 30,600 as printing cost for a certain number of copies?",
    "options": [
      "Rs. 26,150",
      "Rs. 21,200",
      "Rs. 22,950",
      "Rs. 19,450"
    ],
    "correct": 2,
    "answer": "Rs. 22,950",
    "solution": "Printing 20% = Rs. 30,600, so 1% = Rs. 1,530\nRoyalty 15% = 15 × 1530 = Rs. 22,950",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "Data — number of students by marks obtained:\nMarks obtained | No. of students\n125 | 1\n130 | 3\n135 | 2\n140 | 8\n145 | 5\n150 | 4\n160 | 1\n\nHow many students obtained more than 135 marks?",
    "options": [
      "17",
      "18",
      "19",
      "13"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Marks above 135: 140, 145, 150, 160\nStudents = 8 + 5 + 4 + 1 = 18",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "Data — percentage production of three companies in five years:\nYear | C1 | C2 | C3\n2019 | 57.5 | 25 | 17.5\n2020 | 45 | 40 | 15\n2021 | 35 | 45 | 20\n2022 | 27.5 | 42.5 | 30\n2023 | 20 | 30 | 50\n\nIf the ratio of total production in 2019 and 2022 is 3 : 5 and the total production of C1 in 2022 is 4125, find the total production of C3 in 2019.",
    "options": [
      "2250",
      "1575",
      "9000",
      "5175"
    ],
    "correct": 1,
    "answer": "1575",
    "solution": "Total 2022 = 4125 ÷ 0.275 = 15000\nTotal 2019 = 15000 × 3/5 = 9000\nC3 in 2019 = 17.5% of 9000 = 1575",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 394,
    "question": "Data — a company building a college has 4 stages: proposals, approval of proposals, implementation of construction, and buildings constructed. The stacked bar shows the status in each year from 2015 to 2018 (each segment in % of the total scale):\nStage | 2015 | 2016 | 2017 | 2018\nProposals | 20 | 40 | 10 | 10\nApproval | 20 | 20 | 10 | 10\nImplementation | 20 | 20 | 10 | 10\nBuildings constructed | 20 | 10 | 10 | 10\n\nFind the ratio of proposals to buildings constructed for the year 2016.",
    "options": [
      "2 : 1",
      "4 : 1",
      "2 : 3",
      "3 : 1"
    ],
    "correct": 1,
    "answer": "4 : 1",
    "solution": "2016 proposals = 40%, buildings constructed = 10%\nRatio = 40 : 10 = 4 : 1",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "Data — income and expenditure of a company:\nYear | Income | Expenditure\n2000 | 60 | 35\n2001 | 60 | 40\n2002 | 40 | 30\n2003 | 50 | 30\n2004 | 30 | 20\n\nIn how many years was the income of the company less than the average income?",
    "options": [
      "5",
      "4",
      "2",
      "3"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Average income = (60 + 60 + 40 + 50 + 30) ÷ 5 = 48\nBelow 48: 2002 (40) and 2004 (30)\nCount = 2",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "Data — a pie chart shows Sanya's marks in Physics, Chemistry, Biology, Hindi and English in class 12 (total marks 450). Total central angles of some subject pairs:\nSubject pair | Total central angle\nPhysics + Hindi | 156°\nChemistry + Physics | 144°\nHindi + Chemistry | 140°\n\nFind the total marks she obtained in English and Biology together.",
    "options": [
      "160",
      "175",
      "190",
      "180"
    ],
    "correct": 1,
    "answer": "175",
    "solution": "Adding the pairs: 2(P + C + H) = 440° → P + C + H = 220°\nEnglish + Biology = 360° − 220° = 140°\nMarks = 140/360 × 450 = 175",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 397,
    "question": "Data — monthly expenditure of a family on different items and its savings:\nItem | Share (%)\nEducation | 28\nClothes | 12\nFood | 35\nHousing | 15\nSavings | 10\n\nIf the total expenditure on education is ₹23,520, what is the expenditure (in ₹) on clothes?",
    "options": [
      "10080",
      "11000",
      "12300",
      "10000"
    ],
    "correct": 0,
    "answer": "10080",
    "solution": "28% = ₹23,520, so 1% = ₹840\nClothes = 12 × 840 = ₹10,080",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "Data — percentage marks obtained by students of grades 9, 10, 11 and 12 in Economics, English and History:\nGrade | Economics | English | History\nGrade 9 | 95 | 70 | 85\nGrade 10 | 90 | 75 | 80\nGrade 11 | 70 | 90 | 95\nGrade 12 | 85 | 90 | 80\n\nIf the full marks in Economics are 100, in English 80 and in History 50, find the total marks obtained by the grade 10 students.",
    "options": [
      "190",
      "220",
      "245",
      "200"
    ],
    "correct": 0,
    "answer": "190",
    "solution": "Economics = 90% of 100 = 90\nEnglish = 75% of 80 = 60\nHistory = 80% of 50 = 40\nTotal = 190",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "Data — percentage of marks obtained by 5 students in different subjects (maximum marks given beside each subject):\nStudent | Physics 300 | Maths 300 | Music 100 | Hindi 100 | Botany 200\nRam | 60 | 80 | 90 | 60 | 95\nShyam | 90 | 70 | 80 | 70 | 40\nSohan | 70 | 90 | 95 | 80 | 75\nMohan | 80 | 60 | 70 | 95 | 80\nKaran | 90 | 50 | 85 | 85 | 80\n\nBy how much are the marks obtained by Ram in Botany less/more than Karan's marks in Botany?",
    "options": [
      "30 more",
      "25 less",
      "25 more",
      "30 less"
    ],
    "correct": 0,
    "answer": "30 more",
    "solution": "Ram = 95% of 200 = 190\nKaran = 80% of 200 = 160\nRam has 30 more",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "Data — distribution of overseas tourists by place visited:\nPlace | Share (%)\nAgra | 15\nAmritsar | 30\nKonark | 35\nKashi | 20\n\nData — age of tourists:\nAge group | Share (%)\nAbove 50 years | 50\n40 to 50 years | 25\n20 to 40 years | 20\n2 to 20 years | 5\n\nIf A = percentage of tourists visiting Agra, Amritsar and Kashi, and B = percentage of tourists aged between 2 and 50 years, then what is A : B?",
    "options": [
      "10 : 7",
      "11 : 13",
      "10 : 13",
      "13 : 10"
    ],
    "correct": 3,
    "answer": "13 : 10",
    "solution": "A = 15 + 30 + 20 = 65\nB = 25 + 20 + 5 = 50\nA : B = 65 : 50 = 13 : 10",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "Data — number of postgraduates working in a company:\nStream | Postgraduates\nCommerce | 40\nScience | 80\nArts | 60\n\nIf these figures are represented by a pie chart, what is the angle corresponding to Commerce postgraduates?",
    "options": [
      "50°",
      "60°",
      "80°",
      "70°"
    ],
    "correct": 2,
    "answer": "80°",
    "solution": "Total = 40 + 80 + 60 = 180\nAngle = 40/180 × 360° = 80°",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "Data — percentage of marks obtained by six students in five subjects (maximum marks in brackets):\nStudent | Hindi (150) | English (100) | Geography (175) | Mathematics (120) | Physics (75)\nP | 85 | 56 | 65 | 82 | 90\nQ | 76 | 84 | 52 | 84 | 76\nR | 89 | 98 | 67 | 60 | 56\nS | 82 | 64 | 56 | 70 | 80\nT | 58 | 68 | 78 | 68 | 71\nU | 64 | 75 | 94 | 64 | 60\n\nWhat was the aggregate of marks obtained by S in all the five subjects?",
    "options": [
      "324",
      "429",
      "356",
      "405"
    ],
    "correct": 1,
    "answer": "429",
    "solution": "Hindi: 82% of 150 = 123; English: 64% of 100 = 64\nGeography: 56% of 175 = 98; Maths: 70% of 120 = 84\nPhysics: 80% of 75 = 60\nTotal = 123 + 64 + 98 + 84 + 60 = 429",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 403,
    "question": "Data — employees of a company in 5 towns over 5 years:\nYear | Hyderabad | Punjab | Pune | Kolkata | Delhi\n2016 | 520 | 325 | 152 | 425 | 545\n2017 | 680 | 475 | 250 | 765 | 645\n2018 | 874 | 850 | 179 | 857 | 820\n2019 | 745 | 780 | 375 | 856 | 765\n2020 | 954 | 822 | 425 | 880 | 923\n\nEmployees from Pune in 2018 are what per cent of the total employees of all towns together in that year?",
    "options": [
      "3%",
      "6%",
      "4%",
      "5%"
    ],
    "correct": 3,
    "answer": "5%",
    "solution": "Total in 2018 = 874 + 850 + 179 + 857 + 820 = 3580\nPune share = 179/3580 × 100 = 5%",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "Data — registered voters and percentage who voted in different centres:\nCentre | Total registered voters | Percentage who voted\nCentre 1 | 26000 | 70%\nCentre 2 | 28000 | 60%\nCentre 3 | 25000 | 80%\nCentre 4 | 30000 | 76%\n\nWhich centre has the maximum number of voting?",
    "options": [
      "Centre 1",
      "Centre 3",
      "Centre 2",
      "Centre 4"
    ],
    "correct": 3,
    "answer": "Centre 4",
    "solution": "Centre 1: 70% of 26000 = 18200\nCentre 2: 60% of 28000 = 16800\nCentre 3: 80% of 25000 = 20000\nCentre 4: 76% of 30000 = 22800, the maximum",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "Data — results of class X students in four sections:\nResult | Section A | Section B | Section C | Section D\nFailed in both exams | 25 | 22 | 18 | 20\nFailed in half yearly but passed in annual | 20 | 25 | 24 | 12\nPassed in half yearly but failed in annual | 12 | 15 | 8 | 10\nPassed in both exams | 15 | 20 | 22 | 18\n\nHow many students are there in class X in the school?",
    "options": [
      "286",
      "256",
      "206",
      "226"
    ],
    "correct": 0,
    "answer": "286",
    "solution": "A: 25 + 20 + 12 + 15 = 72\nB: 22 + 25 + 15 + 20 = 82\nC: 18 + 24 + 8 + 22 = 72\nD: 20 + 12 + 10 + 18 = 60\nTotal = 286",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "Data — activities of type P, Q and R as a percentage of total activities in cities:\nActivity | B | C | D | K\nP | 45 | 30 | 25 | 35\nQ | 25 | 30 | 35 | 30\nR | 30 | 40 | 40 | 35\n\nIf the total activities of B and C are 500 and 400, respectively, then what is the difference in activity R of B and C?",
    "options": [
      "15",
      "10",
      "30",
      "20"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "R in B = 30% of 500 = 150\nR in C = 40% of 400 = 160\nDifference = 10",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "Data — new employees added (New) and employees who left (Left) each year in a university:\nYear | Professor New | Professor Left | Asst Professor New | Asst Professor Left | Assoc Professor New | Assoc Professor Left | Peon New | Peon Left\n2018 | 80 | - | 100 | - | 90 | - | 60 | -\n2019 | 100 | 60 | 150 | 40 | 110 | 30 | 80 | 10\n2020 | 150 | 40 | 160 | 30 | 140 | 40 | 70 | 20\n2021 | 180 | 60 | 200 | 50 | 190 | 50 | 80 | 30\n2022 | 200 | 80 | 220 | 60 | 220 | 60 | 90 | 40\n\nWhat is the difference between the total number of professors added to the university and the total number of associate professors added to the university during the years 2019 to 2022?",
    "options": [
      "30",
      "40",
      "50",
      "120"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Professors added 2019–2022 = 100 + 150 + 180 + 200 = 630\nAssociate professors added = 110 + 140 + 190 + 220 = 660\nDifference = 30",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "Data — marks of a student in 5 tests (out of 100 in each subject):\nTest | Maths | Physics | Chemistry\n1 | 80 | 69 | 91\n2 | 94 | 79 | 85\n3 | 88 | 81 | 95\n4 | 92 | 76 | 90\n5 | 96 | 90 | 84\n\nThe ratio of the average marks obtained by the student in test 2 to the average marks he got in Maths in all tests, is:",
    "options": [
      "21 : 25",
      "4 : 7",
      "4 : 3",
      "43 : 45"
    ],
    "correct": 3,
    "answer": "43 : 45",
    "solution": "Test 2 average = (94 + 79 + 85)/3 = 86\nMaths average = (80 + 94 + 88 + 92 + 96)/5 = 90\nRatio = 86 : 90 = 43 : 45",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "Data — yearly production of bags (in thousands) by companies:\nCompany | 2012 | 2013 | 2014 | 2015\nA | 29 | 37 | 38 | 42\nB | 30 | 38 | 40 | 39\nC | 35 | 30 | 45 | 43\nD | 37 | 35 | 42 | 45\n\nThe total production of company A over the given years is what percentage of the total production of company D over the given years?",
    "options": [
      "91.82%",
      "98.21%",
      "82.91%",
      "89.21%"
    ],
    "correct": 0,
    "answer": "91.82%",
    "solution": "A total = 29 + 37 + 38 + 42 = 146\nD total = 37 + 35 + 42 + 45 = 159\n146/159 × 100 ≈ 91.82%",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 410,
    "question": "Data — achievement of 10 boys and 10 girls in Maths:\nBoys | Girls\n56 | 35\n75 | 88\n34 | 95\n49 | 99\n89 | 67\n99 | 82\n94 | 97\n59 | 63\n82 | 79\n79 | 81\n\nSelect the correct statement.",
    "options": [
      "The average achievement of the boys and girls is same.",
      "The given data is insufficient to draw any meaningful conclusion.",
      "The average achievement of the girls is more than that of the boys.",
      "The average achievement of the boys is more than that of the girls."
    ],
    "correct": 2,
    "answer": "The average achievement of the girls is more than that of the boys.",
    "solution": "Boys total = 716, average 71.6\nGirls total = 786, average 78.6\nGirls have the higher average",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 411,
    "question": "Data — marks out of 100 obtained by four students:\nStudent | Hindi | Maths | Science | Social\nArnav | 83 | 87 | 90 | 92\nRonak | 75 | 89 | 79 | 82\nShivam | 88 | 95 | 90 | 87\nSonu | 92 | 85 | 90 | 88\n\nThe total marks scored by Ronak in all the subjects is what percentage of the total marks scored by Shivam, Sonu, Arnav together in all the subjects?",
    "options": [
      "44.46%",
      "34.63%",
      "40.63%",
      "30.46%"
    ],
    "correct": 3,
    "answer": "30.46%",
    "solution": "Ronak = 75 + 89 + 79 + 82 = 325\nArnav 352, Shivam 360, Sonu 355; together 1067\n325/1067 × 100 ≈ 30.46%",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 412,
    "question": "Data — percentage of marks obtained by 5 students (maximum marks under each subject):\nStudent | History (250) | Maths (200) | Economics (250) | Hindi (150) | English (150)\nVikas | 60 | 80 | 90 | 60 | 95\nShyam | 90 | 70 | 80 | 70 | 40\nSohan | 70 | 90 | 95 | 80 | 75\nMohan | 80 | 60 | 70 | 95 | 80\nMohit | 90 | 50 | 85 | 85 | 80\n\nThe marks obtained by Sohan in maths are ______ than that obtained by Shyam in maths.",
    "options": [
      "40 more",
      "30 less",
      "40 less",
      "30 more"
    ],
    "correct": 0,
    "answer": "40 more",
    "solution": "Sohan: 90% of 200 = 180\nShyam: 70% of 200 = 140\nSohan has 40 more",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 413,
    "question": "Data — number of students in 6 classes of 6 schools:\nSchool | V | VI | VII | VIII | IX | X\nP | 152 | 160 | 145 | 156 | 147 | 144\nQ | 148 | 166 | 150 | 155 | 157 | 143\nR | 161 | 152 | 140 | 145 | 143 | 165\nS | 159 | 142 | 149 | 140 | 142 | 168\nT | 147 | 144 | 158 | 163 | 154 | 150\nU | 150 | 160 | 162 | 160 | 161 | 140\n\nThe number of students studying in class VII from school U forms approximately what percentage of the total number of students from all the classes together from that school?",
    "options": [
      "19%",
      "15%",
      "21%",
      "17%"
    ],
    "correct": 3,
    "answer": "17%",
    "solution": "School U total = 150 + 160 + 162 + 160 + 161 + 140 = 933\nClass VII = 162\n162/933 × 100 ≈ 17%",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "Data — strength of employees (in lakhs) of a company:\nYear | Employees (lakhs)\n2018 | 36\n2019 | 32\n2020 | 34\n2021 | 37\n\nWhat was the percentage increase in employees in 2020 over 2019?",
    "options": [
      "6 1/4%",
      "6 3/4%",
      "5 1/4%",
      "4 3/4%"
    ],
    "correct": 0,
    "answer": "6 1/4%",
    "solution": "Increase = 34 − 32 = 2 lakh\n2/32 × 100 = 6.25% = 6 1/4%",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "Data — production of five types of cars by a company:\nType | 1989 | 1990 | 1991 | 1992 | 1993 | 1994 | Total\nP | 8 | 20 | 16 | 17 | 21 | 6 | 88\nQ | 16 | 10 | 14 | 12 | 12 | 14 | 78\nR | 21 | 17 | 16 | 15 | 13 | 8 | 90\nS | 4 | 6 | 10 | 16 | 20 | 31 | 87\nT | 25 | 18 | 19 | 30 | 14 | 27 | 133\nTotal | 74 | 71 | 75 | 90 | 80 | 86 | 476\n\nWhich type of car constituted 25% of the total production of all types of cars in 1993?",
    "options": [
      "R",
      "Q",
      "P",
      "S"
    ],
    "correct": 3,
    "answer": "S",
    "solution": "Total in 1993 = 80\n25% of 80 = 20\nType S produced 20 in 1993",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "Data — voters at three centres:\nCentre | Total registered voters | Percentage who voted\nA | 4600 | 78\nB | 5400 | 70\nC | 6500 | 85\n\nNumber of people who did not vote at centre B is what percentage more than those who did not vote at centre C?",
    "options": [
      "66 3/13%",
      "66 1/13%",
      "66 2/13%",
      "66 5/13%"
    ],
    "correct": 2,
    "answer": "66 2/13%",
    "solution": "Not voted at B = 30% of 5400 = 1620\nNot voted at C = 15% of 6500 = 975\n(1620 − 975)/975 × 100 = 645/975 × 100 = 66 2/13%",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 417,
    "question": "Data — males, females, educated males and educated females in a village:\nCategory | 2016 | 2017 | 2018 | 2019 | 2020\nMales | 1050 | 1200 | 1250 | 1300 | 1400\nFemales | 900 | 1000 | 1020 | 1100 | 1200\nEducated males | 850 | 1000 | 1100 | 1150 | 1200\nEducated females | 600 | 820 | 950 | 980 | 1000\n\nFind the ratio of the total number of educated females to the total number of females over all the years (as a decimal).",
    "options": [
      "0.9233",
      "0.8623",
      "0.8333",
      "0.8923"
    ],
    "correct": 2,
    "answer": "0.8333",
    "solution": "Educated females = 600 + 820 + 950 + 980 + 1000 = 4350\nFemales = 900 + 1000 + 1020 + 1100 + 1200 = 5220\n4350/5220 ≈ 0.8333 (i.e. 83.33%)",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "Data — allocation of a company's yearly budget of ₹7,200 crores (pie chart, central angles):\nSector | Angle\nHealth | 95°\nSalaries | 79.2°\nInfrastructure | 84.7°\nOthers | 65.3°\nInterest on loans | 35.8°\n\nThe expenditure (in ₹) on Infrastructure is:",
    "options": [
      "₹6,098 crores",
      "₹1,649 crores",
      "₹6,089 crores",
      "₹1,694 crores"
    ],
    "correct": 3,
    "answer": "₹1,694 crores",
    "solution": "Infrastructure share = 84.7/360 of the budget\n84.7/360 × 7200 = 84.7 × 20 = ₹1,694 crores",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "Data — share prices traded on four stock exchanges:\nCompany | Mumbai High | Mumbai Low | Uttarakhand High | Uttarakhand Low | Rajasthan High | Rajasthan Low | Uttar Pradesh High | Uttar Pradesh Low\nAata tea | 540 | 395 | 450 | 4255 | 320 | 510 | 440 | 310\nKolgate | 34 | 57 | 60 | 42 | 25 | 60 | 20 | 70\nJmbuja cement | 150 | 155 | 120 | 125 | 160 | 135 | 145 | 170\n\nFor Jmbuja cement, the ratio of the high rate of share to the low rate is maximum in the stock exchange at:",
    "options": [
      "Rajasthan",
      "Mumbai",
      "Uttar Pradesh",
      "Uttarakhand"
    ],
    "correct": 0,
    "answer": "Rajasthan",
    "solution": "Mumbai 150/155 < 1; Uttarakhand 120/125 < 1; UP 145/170 < 1\nRajasthan 160/135 > 1\nMaximum ratio is at Rajasthan",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "Data — gross turnover (in crores) of a company:\nYear | Gross Turnover\n2015 | 13\n2016 | 20\n2017 | 15\n2018 | 23\n2019 | 25\n\nThe Gross Turnover for 2017 is what per cent of the Gross Turnover for 2019?",
    "options": [
      "16",
      "60",
      "6",
      "0.06"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "15/25 × 100 = 60%",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "Data — yearly production (in thousands) of scooters in five factories:\nFactory | 1985 | 1986 | 1987 | 1988 | 1989\nP | 20 | 15 | 24 | 13 | 17\nQ | 16 | 23 | 41 | 20 | 15\nR | 14 | 21 | 30 | 16 | 12\nS | 25 | 17 | 15 | 12 | 22\nT | 40 | 32 | 39 | 41 | 35\nTotal | 115 | 108 | 149 | 102 | 101\n\nThe ratio of the production of scooters by factory P to that by factory T in 1985 is:",
    "options": [
      "3 : 2",
      "1 : 2",
      "2 : 3",
      "2 : 1"
    ],
    "correct": 1,
    "answer": "1 : 2",
    "solution": "P in 1985 = 20, T in 1985 = 40\nRatio = 20 : 40 = 1 : 2",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "Data — Movies released in a city in a year (pie chart):\nQuarter | Movies\nJan-Mar | 150\nApr-Jun | 210\nJul-Sep | 170\nOct-Dec | 190\n\nThe combined angle made by Jan-Mar and Jul-Sep is ____________ than the combined angle made by Apr-Jun and Oct-Dec.",
    "options": [
      "40° more",
      "80° more",
      "80° less",
      "40° less"
    ],
    "correct": 3,
    "answer": "40° less",
    "solution": "Total = 720 movies, so 1 movie = 360/720 = 0.5°\nJan-Mar + Jul-Sep = 320, Apr-Jun + Oct-Dec = 400\nDifference = 80 movies × 0.5° = 40° less",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "Data — Panchayat elections in four villages:\nVillage | Total available votes (thousands) | Votes polled (%) | Valid votes (%)\nP | 40 | 80 | 90\nQ | 50 | 90 | 80\nR | 60 | 75 | 80\nS | 80 | 80 | 85\n\nFind the ratio of invalid votes of village P to that of village S.",
    "options": [
      "1 : 3",
      "2 : 3",
      "1 : 2",
      "3 : 4"
    ],
    "correct": 0,
    "answer": "1 : 3",
    "solution": "P invalid = 40 × 0.8 × 0.1 = 3.2 thousand\nS invalid = 80 × 0.8 × 0.15 = 9.6 thousand\nRatio = 3.2 : 9.6 = 1 : 3",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 424,
    "question": "Data — Per month expenditure of a family (pie chart):\nItem | Share (%)\nRent | 15\nGroceries | 20\nEducation | 25\nMedicines | 12\nElectricity | 10\nSavings | 18\n\nThe expenditure on rent, medicines and electricity together is what percentage of the expenditure on groceries and education together?",
    "options": [
      "82.22%",
      "80.22%",
      "70.82%",
      "76.52%"
    ],
    "correct": 0,
    "answer": "82.22%",
    "solution": "Rent + medicines + electricity = 15 + 12 + 10 = 37\nGroceries + education = 20 + 25 = 45\n37/45 × 100 ≈ 82.22%",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 425,
    "question": "Data — Production of cement (lakh tonnes) by four companies:\nCompany | 2020 | 2021 | 2022\nW | 40 | 25 | 15\nX | 30 | 45 | 5\nY | 35 | 30 | 35\nZ | 45 | 20 | 25\n\nThe production of cement by company X in 2020 and production of cement by company Z in 2022 together is what percentage of the production by company W in 2021?",
    "options": [
      "275",
      "180",
      "250",
      "220"
    ],
    "correct": 3,
    "answer": "220",
    "solution": "X 2020 + Z 2022 = 30 + 25 = 55\nW 2021 = 25\n55/25 × 100 = 220%",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 426,
    "question": "Data — Mobile phones sold by show rooms:\nYear | P | Q | R | S | T | U\n2016 | 220 | 230 | 250 | 280 | 240 | 260\n2017 | 310 | 300 | 320 | 340 | 330 | 350\n2018 | 400 | 380 | 410 | 420 | 440 | 430\n2019 | 450 | 350 | 380 | 420 | 410 | 430\n2020 | 420 | 430 | 410 | 440 | 400 | 420\n\nWhat will be the average number of mobile phones sold by all the show rooms in the year 2020?",
    "options": [
      "410",
      "405",
      "420",
      "415"
    ],
    "correct": 2,
    "answer": "420",
    "solution": "2020 total = 420 + 430 + 410 + 440 + 400 + 420 = 2520\nAverage = 2520 ÷ 6 = 420",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 427,
    "question": "Data — Marks obtained by five students in Exam I and Exam II:\nStudent | Exam-I | Exam-II\nSurya | 130 | 90\nKiran | 120 | 110\nMukesh | 75 | 100\nNaveen | 70 | 120\nSuresh | 50 | 60\n\nThe marks obtained by Naveen in Exam-II are what per cent of the total marks obtained by all five students in Exam-II?",
    "options": [
      "28.5%",
      "31.5%",
      "35%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Exam-II total = 90 + 110 + 100 + 120 + 60 = 480\nNaveen = 120\n120/480 × 100 = 25%",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "Data — Population and men to women ratio of cities:\nCity | Population | Men : Women\nChandigarh | 1090 | 1 : 1\nKalka | 900 | 3 : 1\nLudhiana | 1510 | 3 : 2\nAmbala | 2015 | 2 : 3\nJalandhar | 1500 | 4 : 3\n\nWhat is the difference between the number of men in Chandigarh and Ambala?",
    "options": [
      "262",
      "260",
      "259",
      "261"
    ],
    "correct": 3,
    "answer": "261",
    "solution": "Men in Chandigarh = 1090 × 1/2 = 545\nMen in Ambala = 2015 × 2/5 = 806\nDifference = 806 − 545 = 261",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 429,
    "question": "Data — Height of a child measured on birthdays:\nBirthday | Height (in cm)\n5 | 130\n6 | 145\n7 | 162\n8 | 170\n\nWhat was the increase in the height (in cm) of the child from the 7th birthday to the 8th birthday?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Height at 8th birthday = 170 cm\nHeight at 7th birthday = 162 cm\nIncrease = 170 − 162 = 8 cm",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 430,
    "question": "Data — Demand and production of five companies:\nCompany | Demand | Production\nV | 2400 | 1200\nW | 400 | 1600\nX | 2000 | 800\nY | 1200 | 2000\nZ | 2800 | 2400\n\nIf the demand of company Z is k times than that of company W, then find the value of k.",
    "options": [
      "5",
      "7",
      "8",
      "6"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Demand of Z = 2800, demand of W = 400\nk = 2800 ÷ 400 = 7",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 431,
    "question": "Data — number of people who chose each favourite style of music, by age group:\nStyle | 18-35 | 36-50 | 51+\nClassical | 75 | 51 | 54\nPop | 54 | 67 | 65\nHip-Hop | 60 | 82 | 78\nRock | 72 | 78 | 49\nTotal | 261 | 278 | 246\n\nWhat percentage of the total sample indicated that Classical is their favourite style of music? (Rounded off to 2 decimal places)",
    "options": [
      "22.93%",
      "19.25%",
      "26.32%",
      "21.15%"
    ],
    "correct": 0,
    "answer": "22.93%",
    "solution": "Classical = 75 + 51 + 54 = 180.\nTotal sample = 261 + 278 + 246 = 785.\n180 ÷ 785 × 100 ≈ 22.93%.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 432,
    "question": "Data — marks scored by six students (maximum 100 per subject):\nStudent | Maths | Physics | Chemistry\nA | 78 | 88 | 94\nB | 80 | 85 | 90\nC | 95 | 82 | 89\nD | 98 | 89 | 92\nE | 88 | 80 | 95\nF | 92 | 88 | 96\n\nFind the difference between the total marks scored by B in Mathematics, Physics and Chemistry to the total marks scored by F in Mathematics, Physics and Chemistry.",
    "options": [
      "24",
      "21",
      "42",
      "12"
    ],
    "correct": 1,
    "answer": "21",
    "solution": "B total = 80 + 85 + 90 = 255.\nF total = 92 + 88 + 96 = 276.\nDifference = 276 − 255 = 21.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 433,
    "question": "Data — marks of four students (maximum 100 per subject):\nStudent | Mathematics | Hindi\nP | 84 | 88\nQ | 90 | 74\nR | 92 | 70\nS | 70 | 68\n\nWhat is the product of the average marks obtained by all the four students in Mathematics and those in Hindi?",
    "options": [
      "8400",
      "7500",
      "6800",
      "6300"
    ],
    "correct": 3,
    "answer": "6300",
    "solution": "Maths average = (84 + 90 + 92 + 70) ÷ 4 = 336 ÷ 4 = 84.\nHindi average = (88 + 74 + 70 + 68) ÷ 4 = 300 ÷ 4 = 75.\nProduct = 84 × 75 = 6300.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "Data — number of accidents by vehicle type in four cities:\nCity | X | Y | Z\nP | 5 | 4 | 6\nQ | 6 | 5 | 3\nR | 5 | 2 | 7\nS | 6 | 3 | 7\n\nThe maximum number of accidents in all cities are due to vehicles of type:",
    "options": [
      "X",
      "Y",
      "X and Z both",
      "Z"
    ],
    "correct": 3,
    "answer": "Z",
    "solution": "X total = 5 + 6 + 5 + 6 = 22.\nY total = 4 + 5 + 2 + 3 = 14.\nZ total = 6 + 3 + 7 + 7 = 23.\nZ has the most accidents.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "Data — production of scooters by type over four months:\nType | January | February | March | April\nX | 45 | 55 | 28 | 35\nY | 75 | 47 | 58 | 26\nZ | 86 | 27 | 73 | 51\nT | 74 | 32 | 29 | 69\nTotal | 280 | 161 | 188 | 181\n\nIn which month did the company produce the minimum number of scooters?",
    "options": [
      "February",
      "January",
      "April",
      "March"
    ],
    "correct": 0,
    "answer": "February",
    "solution": "Monthly totals: January 280, February 161, March 188, April 181.\nThe smallest total is February (161).",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "Data — sale of toys (in thousands) from five branches:\nBranch | 2021 | 2022\nB1 | 75 | 85\nB2 | 80 | 90\nB3 | 70 | 110\nB4 | 90 | 95\nB5 | 88 | 110\n\nWhat is the difference between the average sales (in thousands) of all the five branches in 2021 and 2022?",
    "options": [
      "18.4",
      "17.4",
      "15.4",
      "16.4"
    ],
    "correct": 1,
    "answer": "17.4",
    "solution": "2021 total = 75 + 80 + 70 + 90 + 88 = 403, average = 80.6.\n2022 total = 85 + 90 + 110 + 95 + 110 = 490, average = 98.\nDifference = 98 − 80.6 = 17.4.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 437,
    "question": "Data — production of paper (in lakh tonnes) by three companies:\nYear | X | Y | Z\n2015 | 30 | 40 | 45\n2016 | 40 | 50 | 40\n2017 | 40 | 45 | 35\n2018 | 50 | 35 | 25\n\nIn which year was the percentage of production of company Y to the production of company Z the maximum?",
    "options": [
      "2017",
      "2016",
      "2015",
      "2018"
    ],
    "correct": 3,
    "answer": "2018",
    "solution": "Y ÷ Z: 2015 = 40/45 ≈ 89%, 2016 = 50/40 = 125%.\n2017 = 45/35 ≈ 129%, 2018 = 35/25 = 140%.\nMaximum in 2018.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 438,
    "question": "Data — number of pastries sold by four bakeries:\nBakery | April | May | June | July\nX | 640 | 665 | 962 | 748\nY | 584 | 782 | 456 | 698\nZ | 612 | 498 | 729 | 621\nT | 771 | 630 | 568 | 777\n\nWhat is the difference between the total number of pastries sold by bakeries X and T together in June, and the total number of pastries sold by bakeries Y and Z together in April?",
    "options": [
      "334",
      "314",
      "354",
      "374"
    ],
    "correct": 0,
    "answer": "334",
    "solution": "X + T in June = 962 + 568 = 1530.\nY + Z in April = 584 + 612 = 1196.\nDifference = 1530 − 1196 = 334.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 439,
    "question": "Data — number of accidents by vehicle type in four cities:\nCity | X | Y | Z\nP | 5 | 4 | 6\nQ | 6 | 5 | 3\nR | 5 | 2 | 7\nS | 6 | 3 | 7\n\nThe correct increasing order of the cities as per the total number of accidents by all types of vehicles is:",
    "options": [
      "R, P, Q, S",
      "S, R, Q, P",
      "R, Q, P, S",
      "S, R, P, Q"
    ],
    "correct": 2,
    "answer": "R, Q, P, S",
    "solution": "Totals: P = 15, Q = 14, R = 14, S = 16.\nR and Q are lowest (14 each), then P (15), then S (16).\nOnly the order R, Q, P, S fits.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "Data — employees in May 2023:\nCompany | Total employees | Female employees\nE | 22,456 | 10,230\nF | 25,320 | 11,256\nG | 21,250 | 10,985\nH | 23,548 | 12,320\n\nThe total number of female employees in companies G and H together is what percentage of the total number of employees in company F? (Rounded off to 2 decimal places)",
    "options": [
      "90.25%",
      "85.36%",
      "92.04%",
      "82.07%"
    ],
    "correct": 2,
    "answer": "92.04%",
    "solution": "Females in G and H = 10,985 + 12,320 = 23,305.\nPercentage of F's total = 23,305 ÷ 25,320 × 100 ≈ 92.04%.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 441,
    "question": "Data — production of items W, R and T as a percentage of each company's total production:\nCompany | W | R | T\nS | 30% | 30% | 40%\nD | 20% | 40% | 40%\nF | 35% | 35% | 30%\nG | 45% | 15% | 40%\n\nIf the total productions of F and S are 2000 and 3000, respectively, the difference in the productions of R by these companies is:",
    "options": [
      "200",
      "250",
      "150",
      "100"
    ],
    "correct": 0,
    "answer": "200",
    "solution": "R by F = 35% of 2000 = 700.\nR by S = 30% of 3000 = 900.\nDifference = 900 − 700 = 200.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "Data — students admitted to a university:\nYear | Architecture | Computer Science | Pure Sciences\n2002 | 370 | 450 | 300\n2003 | 650 | 600 | 550\n2004 | 800 | 980 | 1020\n2005 | 450 | 990 | 1400\n\nFor which programme and in which year were a lesser number of students admitted in to the university as compared to the number of students admitted in the previous year?",
    "options": [
      "Pure Sciences Programme, 2003",
      "Architecture Programme, 2005",
      "Architecture Programme, 2004",
      "Computer Science Programme, 2004"
    ],
    "correct": 1,
    "answer": "Architecture Programme, 2005",
    "solution": "Computer Science and Pure Sciences rise every year.\nArchitecture rises until 2004, then falls from 800 to 450 in 2005.\nAnswer: Architecture Programme, 2005.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 443,
    "question": "Data — marks obtained by three students (maximum 100 per subject):\nStudent | Mathematics | Chemistry | Physics\nA | 80 | 74 | 72\nB | 82 | 79 | 70\nC | 77 | 71 | 73\n\nWhat is the difference in the average marks per student in Mathematics and Physics, respectively?",
    "options": [
      "8.5",
      "6.5",
      "8",
      "6"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Mathematics total = 80 + 82 + 77 = 239, average = 239/3\nPhysics total = 72 + 70 + 73 = 215, average = 215/3\nDifference = (239 − 215)/3 = 24/3 = 8",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "Data — expenditure of a school (in hundreds) under various heads in 2022:\nExpense head | Expenditure\nInfrastructure | 45\nTransport | 37.5\nTaxes | 20\nSalary | 27.5\nInterest on loan | 32.5\nAdvertisement | 35\n\nThe total amount of expenditure of the school is how many times of its expenditure on advertisement?",
    "options": [
      "97/14 times",
      "79/14 times",
      "18 times",
      "20 times"
    ],
    "correct": 1,
    "answer": "79/14 times",
    "solution": "Total = 45 + 37.5 + 20 + 27.5 + 32.5 + 35 = 197.5\nRatio = 197.5 ÷ 35 = 395/70 = 79/14",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 445,
    "question": "Data — monthly incentives (in ₹) of three employees:\nEmployee | May | June | July\nRohit | 25,500 | 20,000 | 22,250\nJuli | 15,000 | 12,000 | 18,000\nAnkit | 10,000 | 11,500 | 9,600\n\nWhat is the ratio of incentives received by Juli and Rohit in May?",
    "options": [
      "60 : 89",
      "17 : 10",
      "10 : 17",
      "89 : 60"
    ],
    "correct": 2,
    "answer": "10 : 17",
    "solution": "Juli : Rohit in May = 15000 : 25500\nDivide by 1500: 10 : 17",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 446,
    "question": "Data — production of food grains by a state (in 1000 tons):\nYear | Production\n1989 | 25\n1990 | 40\n1991 | 60\n1992 | 45\n1993 | 65\n1994 | 50\n1995 | 75\n1996 | 80\n\nIn how many of the given years was the production of food grains more than the average production of the given years?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Total = 25 + 40 + 60 + 45 + 65 + 50 + 75 + 80 = 440\nAverage = 440 ÷ 8 = 55\nAbove 55: 1991, 1993, 1995, 1996 → 4 years",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 447,
    "question": "Data — marks (out of 100) of four students:\nStudent | Hindi | English | Mathematics\nMukesh | 75 | 80 | 95\nShivam | 80 | 75 | 90\nSoumya | 70 | 65 | 85\nShilpee | 80 | 70 | 81\n\nWhat is the overall percentage marks obtained by Shilpee in the given three subjects?",
    "options": [
      "80%",
      "79%",
      "77%",
      "78%"
    ],
    "correct": 2,
    "answer": "77%",
    "solution": "Shilpee's total = 80 + 70 + 81 = 231 out of 300\nPercentage = 231/300 × 100 = 77%",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 448,
    "question": "Data — production of electric scooters (in thousands):\nManufacturer | 2020 | 2021\nP | 6 | 16\nQ | 12 | 17\nR | 14 | 14\nS | 20 | 15\nT | 13 | 23\n\nWhat is the percentage by which the total production of all manufacturers in the year 2021 exceeds the total production of manufacturers in the year 2020? (Round to the nearest integer)",
    "options": [
      "38%",
      "42%",
      "31%",
      "29%"
    ],
    "correct": 2,
    "answer": "31%",
    "solution": "2020 total = 6 + 12 + 14 + 20 + 13 = 65\n2021 total = 16 + 17 + 14 + 15 + 23 = 85\nIncrease = 20/65 × 100 ≈ 30.8% ≈ 31%",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 449,
    "question": "Data — number of bicycles produced by a company:\nYear | Bicycles\n1996 | 900\n1997 | 750\n1998 | 1050\n1999 | 875\n2000 | 1250\n\nThe combined number of bicycles produced between 1998 and 2000 is what percentage (rounded off to one decimal place) of the combined number of bicycles produced in 1996, 1997 and 1999?",
    "options": [
      "88.9%",
      "91.1%",
      "93.6%",
      "90.3%"
    ],
    "correct": 1,
    "answer": "91.1%",
    "solution": "Intended reading: the years 1998 and 2000 together = 1050 + 1250 = 2300\n1996, 1997 and 1999 together = 900 + 750 + 875 = 2525\nPercentage = 2300/2525 × 100 ≈ 91.1%",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 450,
    "question": "Data — candidates who appeared and percentage who qualified in two states (— means missing):\nYear | M appeared | M qualified % | N appeared | N qualified %\n2002 | 540 | 80 | — | 60\n2003 | 660 | 70 | — | 65\n2004 | — | 90 | 850 | 70\n2005 | 550 | 60 | 780 | 95\n2006 | 980 | — | 860 | —\n\nIf the total number of candidates appeared from State M is 3500 from 2002 to 2006, then what was the number of candidates who qualified from State M in 2004?",
    "options": [
      "558",
      "693",
      "782",
      "957"
    ],
    "correct": 1,
    "answer": "693",
    "solution": "Known M appeared = 540 + 660 + 550 + 980 = 2730\nM appeared in 2004 = 3500 − 2730 = 770\nQualified = 90% of 770 = 693",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 451,
    "question": "Data — production of four products by four cities:\nProduct | A | B | C | D\nP | 1500 | 1200 | 1100 | 1450\nQ | 1250 | 1400 | 1250 | 1500\nR | 1600 | 1150 | 1150 | 1300\nS | 1750 | 1050 | 1000 | 1250\n\nWhich product has the highest total production by all cities?",
    "options": [
      "R",
      "Q",
      "P",
      "S"
    ],
    "correct": 1,
    "answer": "Q",
    "solution": "P = 5250, Q = 5400\nR = 5200, S = 5050\nHighest is Q",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "Data — profit (in ₹ lakhs) made by a company:\nYear | Profit\n2001-02 | 650\n2002-03 | 730\n2003-04 | 520\n2004-05 | 680\n2005-06 | 740\n2006-07 | 490\n2007-08 | 660\n2008-09 | 810\n\nThe profit in 2005-06 was approximately what percentage of the average profit over the entire period?",
    "options": [
      "121.21%",
      "118.18%",
      "124.24%",
      "112.12%"
    ],
    "correct": 3,
    "answer": "112.12%",
    "solution": "Total = 650 + 730 + 520 + 680 + 740 + 490 + 660 + 810 = 5280\nAverage = 5280 ÷ 8 = 660\n740/660 × 100 ≈ 112.12%",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 453,
    "question": "Data — percentage of marks obtained by four students:\nStudent | Maths | Science | English\nA | 95% | 70% | 80%\nB | 90% | 75% | 85%\nC | 70% | 90% | 95%\nD | 85% | 90% | 80%\n\nIf the full marks in Maths are 150, Science are 100 and English are 140, then find the total marks obtained by Student B in Maths and Student A in English.",
    "options": [
      "275",
      "257",
      "247",
      "250"
    ],
    "correct": 2,
    "answer": "247",
    "solution": "B in Maths = 90% of 150 = 135\nA in English = 80% of 140 = 112\nTotal = 135 + 112 = 247",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 454,
    "question": "Data — height of a child measured on each birthday:\nBirthday | Height (cm)\n3rd | 90\n4th | 100\n5th | 108\n6th | 115\n7th | 125\n8th | 130\n9th | 140\n10th | 150\n11th | 162\n12th | 170\n13th | 178\n14th | 184\n15th | 190\n\nWhat was the percentage increase in the height of the child from the 7th birthday to the 10th birthday?",
    "options": [
      "25%",
      "10%",
      "20%",
      "15%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "7th birthday = 125 cm, 10th birthday = 150 cm\nIncrease = 25 cm\n25/125 × 100 = 20%",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "Data — new employees added and employees who left, by category and year:\nYear | Managers New | Managers Left | Technicians New | Technicians Left | Accountants New | Accountants Left\n2001 | 280 | 120 | 260 | 50 | 200 | 100\n2002 | 300 | 92 | 340 | 160 | 228 | 95\n2003 | 310 | 150 | 450 | 200 | 254 | 125\n2004 | 420 | 120 | 480 | 180 | 260 | 120\n\nWhat is the difference between the total number of Managers who joined the Company and the total number of newly added Accountants in the Company during the period 2001 to 2004?",
    "options": [
      "368",
      "259",
      "332",
      "300"
    ],
    "correct": 0,
    "answer": "368",
    "solution": "Managers joined = 280 + 300 + 310 + 420 = 1310\nAccountants joined = 200 + 228 + 254 + 260 = 942\nDifference = 1310 − 942 = 368",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "Data — income and expenditure of a family (in thousand ₹):\nYear | Income | Expenditure\n2017 | 30 | 26\n2018 | 28 | 24\n2019 | 34 | 28\n2020 | 36 | 33\n\nWhat percentage, more or less, is the total savings of the family in the last two years (2019 and 2020) when compared to the total savings of the family in the initial two years (2017 and 2018)? (Savings = Income − Expenditure)",
    "options": [
      "10.5% more",
      "13.5% less",
      "12.5% more",
      "11.5% less"
    ],
    "correct": 2,
    "answer": "12.5% more",
    "solution": "Savings 2017 + 2018 = 4 + 4 = 8\nSavings 2019 + 2020 = 6 + 3 = 9\nChange = (9 − 8) ÷ 8 × 100 = 12.5% more",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 457,
    "question": "Data — number of students in various classes in a school:\nClass | Students\n6 | 36\n7 | 48\n8 | 39\n9 | 45\n10 | 56\n11 | 50\n12 | 67\n\nWhat is the ratio of the average number of students in classes 8, 9, 11, and 12 to the average number of students in classes 6, 7, 8, 9, 10 and 12?",
    "options": [
      "201 : 194",
      "121 : 291",
      "194 : 201",
      "291 : 101"
    ],
    "correct": 0,
    "answer": "201 : 194",
    "solution": "Classes 8, 9, 11, 12: 39 + 45 + 50 + 67 = 201, average = 201/4\nClasses 6, 7, 8, 9, 10, 12: 36 + 48 + 39 + 45 + 56 + 67 = 291, average = 291/6 = 97/2\nRatio = 201/4 : 97/2 = 201 : 194",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 458,
    "question": "Data — cost of services A and B by companies:\nCompany | A | B\nC | 100 | 120\nD | 90 | 110\nE | 88 | 115\nF | 104 | 108\n\nHow much more percentage cost is charged for service B as compared to the cost of service A by company E?",
    "options": [
      "36.08%",
      "38.06%",
      "30.68%",
      "30.33%"
    ],
    "correct": 2,
    "answer": "30.68%",
    "solution": "Company E: A = 88, B = 115\nDifference = 27\nPercentage = 27 ÷ 88 × 100 = 30.68%",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 459,
    "question": "Data — distance of a body moving in a straight line at various instants:\nTime (in seconds) | 0 | 1 | 2 | 3 | 4 | 5 | 6\nDistance (in m) | 0 | 5 | 14 | 14 | 14 | 20 | 24\n\nDuring which interval of time (in s) is the body NOT moving?",
    "options": [
      "2 to 4",
      "5 to 6",
      "0 to 1",
      "1 to 3"
    ],
    "correct": 0,
    "answer": "2 to 4",
    "solution": "The body is not moving when its distance stays the same\nDistance is 14 m at t = 2, 3 and 4 s\nSo it is at rest from 2 s to 4 s",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "Data — number of scooters manufactured by 4 companies:\nCompany | 2015 | 2016 | 2017\nP | 500 | 400 | 500\nQ | 600 | 500 | 600\nR | 500 | 600 | 700\nS | 700 | 600 | 800\n\nIn which year(s) was the percentage increase in the manufacturing of scooters as compared to the previous year the maximum for the company R?",
    "options": [
      "2016 and 2017",
      "Only 2017",
      "Only 2016",
      "2015 and 2017"
    ],
    "correct": 2,
    "answer": "Only 2016",
    "solution": "R: 2015 = 500, 2016 = 600, 2017 = 700\nIncrease in 2016 = 100/500 = 20%\nIncrease in 2017 = 100/600 ≈ 16.7%\nMaximum in 2016 only",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 461,
    "question": "Data — number of people watching their favourite film genres:\nGenre | People\nAction | 36\nSci-fi | 25\nDrama | 65\nHorror | 83\nAnimation | 72\n\nThe number of people watching Action, Sci-fi and Animation films is what percentage (rounded off to the nearest integer) of the number of people watching Drama and Horror films?",
    "options": [
      "90%",
      "87%",
      "93%",
      "89%"
    ],
    "correct": 0,
    "answer": "90%",
    "solution": "Action + Sci-fi + Animation = 36 + 25 + 72 = 133\nDrama + Horror = 65 + 83 = 148\n133 ÷ 148 × 100 ≈ 89.9% ≈ 90%",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "Data — batteries sold by a company (in lakhs):\nYear | 7AH | 32AH | 35AH | 55AH\n2010 | 75 | 112 | 110 | 90\n2011 | 82 | 100 | 130 | 120\n2012 | 60 | 135 | 128 | 145\n2013 | 85 | 165 | 112 | 162\n\nThe total number of all types of batteries sold in 2013 is what percentage more or less (rounded off to the nearest integer) than the total number of all types of batteries sold in 2011?",
    "options": [
      "Less, 21%",
      "Less, 24%",
      "More, 21%",
      "More, 24%"
    ],
    "correct": 2,
    "answer": "More, 21%",
    "solution": "Total 2011 = 82 + 100 + 130 + 120 = 432\nTotal 2013 = 85 + 165 + 112 + 162 = 524\nIncrease = 92 ÷ 432 × 100 ≈ 21% more",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 463,
    "question": "Data — students admitted to a university by programme:\nYear | Engineering | Medical Sciences | Other Career Programmes\n2012 | 570 | 350 | 300\n2013 | 850 | 600 | 500\n2014 | 700 | 980 | 1000\n2015 | 450 | 900 | 1200\n\nIn which year was the maximum number of students admitted for the medical sciences programme?",
    "options": [
      "2015",
      "2014",
      "2012",
      "2013"
    ],
    "correct": 1,
    "answer": "2014",
    "solution": "Medical sciences: 350, 600, 980, 900\nThe highest is 980, in 2014",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 464,
    "question": "Data — fruit consumption of 85 sixteen-year-old boys:\nServings per day | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8\nNumber of boys | 18 | 12 | 17 | 11 | 9 | 7 | 5 | 4 | 2\n\nWhat percentage of these boys ate five or more servings per day? (Rounded off to 2 decimal places)",
    "options": [
      "17.13%",
      "21.18%",
      "20.04%",
      "14.32%"
    ],
    "correct": 1,
    "answer": "21.18%",
    "solution": "Five or more servings = 7 + 5 + 4 + 2 = 18 boys\nPercentage = 18 ÷ 85 × 100 = 21.18%",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "Data — annual income of five schools (in lakhs):\nSource of Income | P | Q | R | S | T\nTuition Fee | 3 | 6 | 5 | 7 | 6\nSemester Fee | 8 | 4 | 3 | 9 | 2\nDonation | 4 | 7 | 4 | 5 | 9\nGrants | 1 | 2 | 5 | 1 | 5\nMiscellaneous | 5 | 8 | 9 | 10 | 3\nTotal | 21 | 27 | 26 | 32 | 25\n\nFor school R, income from Miscellaneous is what percentage (in %) of income from Donation?",
    "options": [
      "75",
      "250",
      "225",
      "125"
    ],
    "correct": 2,
    "answer": "225",
    "solution": "School R: Miscellaneous = 9, Donation = 4\n9 ÷ 4 × 100 = 225%",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "Data — actual and targeted production of shoes (in thousands):\nYear | Actual | Targeted\n2018 | 25 | 28\n2019 | 26 | 25\n2020 | 17 | 25\n2021 | 19 | 20\n2022 | 32 | 31\n\nThe total actual production in 2020 and 2021 is what per cent of the total targeted production in 2021 and 2022? (correct up to two decimal places)",
    "options": [
      "70.59%",
      "77.67%",
      "80.95%",
      "67.59%"
    ],
    "correct": 0,
    "answer": "70.59%",
    "solution": "Actual 2020 + 2021 = 17 + 19 = 36\nTargeted 2021 + 2022 = 20 + 31 = 51\n36 ÷ 51 × 100 = 70.59%",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 467,
    "question": "Data — number of voters at 4 centres W, X, Y and Z:\nCentre | Total registered voters | Percentage who voted\nW | 10,260 | 67\nX | 15,320 | 70\nY | 11,450 | 56\nZ | 13,394 | 75\n\nWhat percentage of the total number of registered voters at centre X cast invalid votes, if the number of invalid votes cast at centre X was 25% of the number of votes cast?",
    "options": [
      "20.3%",
      "17.5%",
      "18.2%",
      "24.5%"
    ],
    "correct": 1,
    "answer": "17.5%",
    "solution": "At X, 70% of registered voters voted\nInvalid votes = 25% of 70% of registered voters\n= 0.25 × 70 = 17.5%",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 468,
    "question": "Data — production of food grains by a state (1000 tons):\nYear | Production\n1989 | 25\n1990 | 40\n1991 | 60\n1992 | 45\n1993 | 65\n1994 | 50\n1995 | 75\n1996 | 80\n\nWhat was the percentage (in %) drop in the production of food grains from 1991 to 1992?",
    "options": [
      "25",
      "20",
      "30",
      "15"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Drop = 60 − 45 = 15\nPercentage drop = 15 ÷ 60 × 100 = 25%",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 469,
    "question": "Data — average percentage marks obtained by students of four centres:\nCentre | English | Hindi | General Knowledge\nA | 90% | 60% | 80%\nB | 60% | 75% | 85%\nC | 75% | 95% | 65%\nD | 85% | 90% | 90%\n\nIf the full marks in English is 150, Hindi is 50 and General Knowledge is 200, then find the difference between the total marks of the centre A and D.",
    "options": [
      "28.25",
      "29.5",
      "27.5",
      "25"
    ],
    "correct": 2,
    "answer": "27.5",
    "solution": "A = 0.90 × 150 + 0.60 × 50 + 0.80 × 200 = 135 + 30 + 160 = 325\nD = 0.85 × 150 + 0.90 × 50 + 0.90 × 200 = 127.5 + 45 + 180 = 352.5\nDifference = 352.5 − 325 = 27.5",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 470,
    "question": "Data — population and literacy in three cities:\nCity | Ratio of males to females | Percentage of literates | Number of illiterates\nX | 7 : 9 | 78 | 2560\nY | 3 : 7 | 83 | 2780\nZ | 5 : 2 | 92 | 3540\n\nThe number of illiterates in city Y is what percentage less than that in city Z? (Rounded off to 2 decimal places.)",
    "options": [
      "21.47%",
      "18.27%",
      "20.36%",
      "23.25%"
    ],
    "correct": 0,
    "answer": "21.47%",
    "solution": "Difference = 3540 − 2780 = 760\nPercentage less = 760 ÷ 3540 × 100\n≈ 21.47%",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 471,
    "question": "Data — production of electric scooters (in thousands) by five manufacturers:\nManufacturer | 2020 | 2021\nP | 6 | 16\nQ | 12 | 17\nR | 14 | 14\nS | 20 | 15\nT | 13 | 23\n\nThe ratio of the average production by all manufacturers in 2021 to the average production by all manufacturers in 2020 is:",
    "options": [
      "14 : 15",
      "13 : 14",
      "17 : 13",
      "15 : 17"
    ],
    "correct": 2,
    "answer": "17 : 13",
    "solution": "2021 total = 16 + 17 + 14 + 15 + 23 = 85\n2020 total = 6 + 12 + 14 + 20 + 13 = 65\nSame number of manufacturers, so ratio of averages = 85 : 65 = 17 : 13",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "Data — students from five schools participating in football and cricket:\nSchool | Total students | Football | Cricket\nA | 660 | 15% | 35%\nB | 800 | 23% | 37%\nC | 600 | 30% | 50%\nD | 500 | 35% | 35%\nE | 1000 | 25% | 30%\n\nFrom which two schools have an equal percentage of students participated in cricket?",
    "options": [
      "B and D",
      "A and D",
      "B and C",
      "C and E"
    ],
    "correct": 1,
    "answer": "A and D",
    "solution": "Cricket percentages: A 35%, B 37%, C 50%, D 35%, E 30%\nA and D both have 35%",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "Data — production of food grains by a state (in 1000 tons):\nYear | Production\n1989 | 25\n1990 | 40\n1991 | 60\n1992 | 45\n1993 | 65\n1994 | 50\n1995 | 75\n1996 | 80\n\nIn which of the following years was the percentage increase in production from the previous year the maximum among the given years?",
    "options": [
      "1995",
      "1993",
      "1990",
      "1991"
    ],
    "correct": 2,
    "answer": "1990",
    "solution": "1990: 15/25 = 60%\n1991: 20/40 = 50%\n1993: 20/45 ≈ 44.4%; 1995: 25/50 = 50%\nMaximum is 1990",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 474,
    "question": "Data — distance jogged in a week:\nDay | Distance (km)\nMonday | 3.5\nTuesday | 4\nWednesday | 4.2\nThursday | 5.3\nFriday | 6.1\nSaturday | 3\nSunday | 5.9\n\nIf 750 calories are burnt by jogging 6 km, how many calories were burnt in the given week?",
    "options": [
      "4000",
      "3000",
      "2500",
      "3500"
    ],
    "correct": 0,
    "answer": "4000",
    "solution": "Total distance = 3.5 + 4 + 4.2 + 5.3 + 6.1 + 3 + 5.9 = 32 km\nCalories per km = 750 ÷ 6 = 125\nTotal = 32 × 125 = 4000",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 475,
    "question": "Data — sale of toys (in thousands) from five branches:\nBranch | 2021 | 2022\nB1 | 75 | 85\nB2 | 80 | 90\nB3 | 70 | 110\nB4 | 90 | 95\nB5 | 88 | 110\n\nTotal sales of branch B4 for both years is what percentage of the total sales of branch B2 for both years? (up to two decimal places)",
    "options": [
      "85.85%",
      "91.89%",
      "108.82%",
      "116.47%"
    ],
    "correct": 2,
    "answer": "108.82%",
    "solution": "B4 total = 90 + 95 = 185\nB2 total = 80 + 90 = 170\nPercentage = 185 ÷ 170 × 100 ≈ 108.82%",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 476,
    "question": "Data — production of three products by three companies:\nCompany | A | B | C\nX | 100 | 115 | 95\nY | 120 | 80 | 90\nZ | 70 | 110 | 120\n\nProductions of how many products by company Y are more than the average production of all the products by company Y?",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Y's average = (120 + 80 + 90) ÷ 3 ≈ 96.67\nOnly product A (120) is above it\nAnswer = 1",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "Data — percentage distribution of a company's total expenditure in 2016:\nExpense head | Percentage\nSalary | 26\nAdvertisement | 12\nTaxes | 15\nTransport | 13\nCorporate Social Responsibility | 10\nInfrastructure | 24\n\nIf the expenditure on advertisement is ₹3.6 crore, then what is the difference (in ₹ crore) between the expenditure on salary and that on corporate social responsibility?",
    "options": [
      "3",
      "4.4",
      "3.7",
      "4.8"
    ],
    "correct": 3,
    "answer": "4.8",
    "solution": "12% = 3.6 crore, so 1% = 0.3 crore\nSalary − CSR = 26% − 10% = 16%\n16 × 0.3 = ₹4.8 crore",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "Data — candidates who applied for a course in four colleges:\nCollege | Candidates applied | Percentage of female candidates\nA | 540 | 30\nB | 360 | 50\nC | 684 | 80\nD | 724 | 50\n\nFind the difference between the number of male and female candidates who applied to College A.",
    "options": [
      "265",
      "162",
      "216",
      "378"
    ],
    "correct": 2,
    "answer": "216",
    "solution": "Females in A = 30% of 540 = 162\nMales = 540 − 162 = 378\nDifference = 378 − 162 = 216",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 479,
    "question": "Data — Monthly profits (in lakhs ₹) of companies in 2021 and 2022:\nCompany | 2021 | 2022\nA | 210 | 234\nB | 212 | 314\nC | 450 | 450\nD | 340 | 490\nE | 112 | 512\nF | 234 | 398\nG | 324 | 290\n\nWhat is the ratio of the average profit earned by companies A, B, C and D in the year 2021 to the average profit earned by the companies C, D, E and F in the year 2022?",
    "options": [
      "925 : 605",
      "606 : 925",
      "892 : 731",
      "995 : 761"
    ],
    "correct": 1,
    "answer": "606 : 925",
    "solution": "2021 average (A–D) = (210 + 212 + 450 + 340) ÷ 4 = 1212 ÷ 4 = 303\n2022 average (C–F) = (450 + 490 + 512 + 398) ÷ 4 = 1850 ÷ 4 = 462.5\nRatio = 303 : 462.5 = 606 : 925",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 480,
    "question": "Data — Units manufactured (M) and sold (S), in thousand, by three companies:\nYear | X M | X S | Y M | Y S | Z M | Z S\n2017 | 16.5 | 11.2 | 19.6 | 11.3 | 13.9 | 12.0\n2018 | 15.6 | 12.9 | 13.2 | 10.1 | 15.5 | 13.6\n2019 | 12.8 | 10.5 | 12.1 | 11.2 | 17.4 | 12.2\n\nWhat is the average number of units manufactured by company Z over all the years together?",
    "options": [
      "16,100",
      "16,300",
      "15,600",
      "15,400"
    ],
    "correct": 2,
    "answer": "15,600",
    "solution": "Z manufactured = 13.9 + 15.5 + 17.4 = 46.8 thousand\nAverage = 46.8 ÷ 3 = 15.6 thousand = 15,600",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 481,
    "question": "Data — production of onions (in quintals), 2018 to 2022:\nYear | Production\n2018 | 632\n2019 | 876\n2020 | 531\n2021 | 426\n2022 | 785\n\nConsidering the average production during this period, the number of years in which the production is above the average is:",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Total = 632 + 876 + 531 + 426 + 785 = 3250\nAverage = 3250 ÷ 5 = 650\nYears above 650: 2019 (876) and 2022 (785) = 2",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "Data — company's % profit by year:\nYear | Company's % profit\n2017 | 30\n2018 | 10\n2019 | 20\n2020 | 15\n2021 | 25\n\nWhat was the revenue of the company if its expenditure was ₹600 crores in the year when its percentage profit was the maximum?",
    "options": [
      "₹800 crores",
      "₹820 crores",
      "₹780 crores",
      "₹760 crores"
    ],
    "correct": 2,
    "answer": "₹780 crores",
    "solution": "Maximum profit % = 30% (2017)\nRevenue = 600 × 130/100 = ₹780 crores",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 483,
    "question": "Data — Motor bikes manufactured by a company in three months:\nBike | October | November | December\nB1 | 107 | 121 | 145\nB2 | 95 | 100 | 80\nB3 | 43 | 40 | 20\n\nWhat is the average number of motor bikes manufactured by the company in the month of November?",
    "options": [
      "87",
      "86",
      "88",
      "89"
    ],
    "correct": 0,
    "answer": "87",
    "solution": "November total = 121 + 100 + 40 = 261\nAverage = 261 ÷ 3 = 87",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "Data — Sales of three products P, Q and R by four companies:\nCompany | P | Q | R\nA | 8 | 6 | 9\nB | 5 | 7 | 8\nC | 6 | 9 | 8\nD | 7 | 5 | 8\n\nHow much more in percentage is the total sales of R than total sales of P (rounded off to one decimal place)?",
    "options": [
      "26.9%",
      "26.2%",
      "29.6%",
      "22.9%"
    ],
    "correct": 0,
    "answer": "26.9%",
    "solution": "Total P = 8 + 5 + 6 + 7 = 26\nTotal R = 9 + 8 + 8 + 8 = 33\nMore by = 7/26 × 100 ≈ 26.9%",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 485,
    "question": "Data — Production of 1 L soft drink bottles (in lakhs) of three companies:\nYear | A | B | C\n2016 | 38000 | 43000 | 52000\n2017 | 42000 | 52000 | 58000\n2018 | 53000 | 65000 | 63000\n2019 | 30000 | 35000 | 32000\n2020 | 20000 | 25000 | 28000\n\nWhat was the percentage decrease in B's production in 2020 as compared to B's production in 2018 (approximate to two decimals)?",
    "options": [
      "60%",
      "61.54%",
      "85.56%",
      "75.50%"
    ],
    "correct": 1,
    "answer": "61.54%",
    "solution": "Decrease = 65000 − 25000 = 40000\n% decrease = 40000/65000 × 100\n≈ 61.54%",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "Data — Registration of cars and total vehicles (in thousands):\nMonth | Cars | Total vehicles\nJan | 21 | 27\nMarch | 15 | 22\nMay | 15 | 25\nJune | 20 | 36\nAugust | 24 | 40\n\nWhat was the total number of vehicles other than cars registered in the given months?",
    "options": [
      "52000",
      "55000",
      "54000",
      "48000"
    ],
    "correct": 1,
    "answer": "55000",
    "solution": "Total vehicles = 27 + 22 + 25 + 36 + 40 = 150 thousand\nCars = 21 + 15 + 15 + 20 + 24 = 95 thousand\nOther vehicles = 150 − 95 = 55 thousand = 55000",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 487,
    "question": "Data — Distance (in km) travelled and time (in hours) taken by 4 vehicles on 2 days:\nVehicle | Day 1 distance | Day 2 distance | Day 1 time | Day 2 time\nA | 480 | 600 | 8 | 10\nB | 360 | 420 | 5 | 6\nC | 720 | 780 | 12 | 13\nD | 630 | 720 | 9 | 12\n\nWhich of the following vehicles travelled at the same speed on both the days?",
    "options": [
      "Only C and D",
      "Only A and C",
      "A, C and D",
      "Only A and D"
    ],
    "correct": 1,
    "answer": "Only A and C",
    "solution": "A: 480/8 = 60, 600/10 = 60 (same)\nB: 360/5 = 72, 420/6 = 70\nC: 720/12 = 60, 780/13 = 60 (same)\nD: 630/9 = 70, 720/12 = 60\nOnly A and C",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 488,
    "question": "Data — Production of different types of cars (in thousands):\nCar | 2019 | 2020 | 2021 | 2022\nP | 57 | 94 | 71 | 91\nQ | 23 | 25 | 46 | 26\nR | 15 | 67 | 13 | 39\nS | 69 | 34 | 62 | 24\n\nWhat is the ratio of the total production of cars of type Q in 2020 and type R in 2022 taken together to the total production of cars of type S in 2019 and type P in 2021 taken together?",
    "options": [
      "17 : 22",
      "22 : 17",
      "35 : 16",
      "16 : 35"
    ],
    "correct": 3,
    "answer": "16 : 35",
    "solution": "Q 2020 + R 2022 = 25 + 39 = 64\nS 2019 + P 2021 = 69 + 71 = 140\nRatio = 64 : 140 = 16 : 35",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 489,
    "question": "Data — Quantity of grains produced in a state (in kg):\nYear | Bajra | Jowar | Rice | Wheat | Total\n2014 | 20 | 60 | 60 | 30 | 170\n2015 | 30 | 60 | 60 | 30 | 180\n2016 | 40 | 60 | 60 | 40 | 200\n\nWhat is the difference in the percentage of wheat production in the year 2014 to the percentage of wheat production in the year 2016? (Round up to two decimal places)",
    "options": [
      "3.45%",
      "2.35%",
      "1.92%",
      "4.23%"
    ],
    "correct": 1,
    "answer": "2.35%",
    "solution": "2014 wheat share = 30/170 × 100 ≈ 17.65%\n2016 wheat share = 40/200 × 100 = 20%\nDifference ≈ 2.35%",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 490,
    "question": "Data — Production of water bottles (in thousands):\nType | 2009 | 2010 | 2011 | 2012 | 2013\nA | 896 | 636 | 587 | 473 | 576\nB | 573 | 753 | 637 | 560 | 884\nC | 678 | 287 | 586 | 780 | 986\n\nThe production of which type of water bottles was highest in the year 2012?",
    "options": [
      "A",
      "Both B and C",
      "C",
      "B"
    ],
    "correct": 2,
    "answer": "C",
    "solution": "2012: A = 473, B = 560, C = 780\nHighest is C",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "Data — Number of employees in four organisations:\nCompany | 2021 | 2022 | 2023\nA | 1560 | 1698 | 2285\nB | 1965 | 1281 | 1172\nC | 1385 | 1563 | 2190\nD | 1204 | 2146 | 2035\n\nWhat is the average number of employees in organisations B, C and D in 2023?",
    "options": [
      "1898",
      "1678",
      "1520",
      "1799"
    ],
    "correct": 3,
    "answer": "1799",
    "solution": "2023 total for B, C, D = 1172 + 2190 + 2035 = 5397\nAverage = 5397 ÷ 3 = 1799",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 492,
    "question": "Data — Income and expenditure (in ₹ lakh) of 5 companies in 2022:\nCompany | Expenditure | Income\nA | 45 | 35\nB | 40 | 50\nC | 45 | 40\nD | 30 | 40\nE | 45 | 50\n\nWhich company earned the maximum percentage profit in the year 2022?",
    "options": [
      "D",
      "C",
      "B",
      "E"
    ],
    "correct": 0,
    "answer": "D",
    "solution": "Profit % = (Income − Expenditure)/Expenditure × 100\nB: 10/40 = 25%; D: 10/30 ≈ 33.3%; E: 5/45 ≈ 11.1%\nA and C make a loss, so D is highest",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "Data — Biscuit exports:\nYear | Quantity (lakh tons) | Value (crore ₹)\n1983 | 100 | 150\n1984 | 75 | 165\n1985 | 165 | 330\n1986 | 160 | 380\n1987 | 200 | 490\n\nWhat was the percentage increase in value of the biscuits exported from 1985 to 1987 (correct to 2 decimal places)?",
    "options": [
      "44.22%",
      "48.48%",
      "44.25%",
      "44.36%"
    ],
    "correct": 1,
    "answer": "48.48%",
    "solution": "Increase in value = 490 − 330 = 160\n% increase = 160/330 × 100 ≈ 48.48%",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 494,
    "question": "Data — Class IX students present (class strength 40):\nDay | Monday | Tuesday | Wednesday | Thursday | Friday\nStudents present | 38 | 24 | 35 | 29 | 23\n\nOn which day have the maximum number of students remained absent?",
    "options": [
      "Friday",
      "Monday",
      "Tuesday",
      "Wednesday"
    ],
    "correct": 0,
    "answer": "Friday",
    "solution": "Absent = 40 − present: Mon 2, Tue 16, Wed 5, Thu 11, Fri 17\nMaximum absent is on Friday",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 495,
    "question": "Data — employees in four companies, April 2023:\nCompany | Total employees | Female employees\nW | 16258 | 7580\nX | 12350 | 6950\nY | 13090 | 7850\nZ | 14780 | 8590\n\nWhat is the difference between the number of male employees in company Z and that in company X?",
    "options": [
      "975",
      "820",
      "680",
      "790"
    ],
    "correct": 3,
    "answer": "790",
    "solution": "Male in Z = 14780 − 8590 = 6190\nMale in X = 12350 − 6950 = 5400\nDifference = 6190 − 5400 = 790",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "Data — gender-wise number of visitors in a library over 6 days:\nDay | Male | Female\nMonday | 270 | 256\nTuesday | 325 | 210\nWednesday | 360 | 200\nThursday | 305 | 258\nFriday | 290 | 275\nSaturday | 340 | 260\n\nFind the ratio of the number of male and female visitors on the day having maximum visitors.",
    "options": [
      "17 : 13",
      "9 : 5",
      "58 : 55",
      "65 : 42"
    ],
    "correct": 0,
    "answer": "17 : 13",
    "solution": "Totals: Mon 526, Tue 535, Wed 560, Thu 563, Fri 565, Sat 600\nMaximum is Saturday\nRatio = 340 : 260 = 17 : 13",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 497,
    "question": "Data — sale of five cosmetic products (in lakh) in 2006 and 2012:\nProduct | 2006 | 2012\nLipsticks | 36 | 42\nNail art | 44 | 58\nCompact Powder | 59 | 66\nEye shadow | 40 | 78\nMascara | 57 | 84\n\nThe combined sale of all the five cosmetic products in 2012 increased by what percentage (rounded off to the nearest integer) of the combined sale of all the five cosmetic products in 2006?",
    "options": [
      "42%",
      "33%",
      "39%",
      "28%"
    ],
    "correct": 2,
    "answer": "39%",
    "solution": "Total 2006 = 36 + 44 + 59 + 40 + 57 = 236\nTotal 2012 = 42 + 58 + 66 + 78 + 84 = 328\nIncrease = 92 ÷ 236 × 100 ≈ 39%",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 498,
    "question": "Data — percentage marks obtained by students of classes X, XI and XII:\nYear | X | XI | XII\n2020 | 90 | 80 | 94\n2021 | 80 | 85 | 96\n2022 | 70 | 90 | 98\n\nWhat is the difference between the average percentage marks of class X and XII during 2020-2022?",
    "options": [
      "96%",
      "16%",
      "80%",
      "18%"
    ],
    "correct": 1,
    "answer": "16%",
    "solution": "Average of X = (90 + 80 + 70)/3 = 80%\nAverage of XII = (94 + 96 + 98)/3 = 96%\nDifference = 16%",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "Data — imports and exports (in ₹ crores) of steel of a country:\nYear | Imports | Exports\n2013 | 330 | 400\n2014 | 360 | 450\n2015 | 450 | 600\n2016 | 500 | 440\n2017 | 550 | 650\n\nWhat is the percentage of the total imports for the years 2013, 2015 and 2017 to the exports for all the years taken together (correct to one decimal place)?",
    "options": [
      "51.6%",
      "53.8%",
      "52.4%",
      "54.7%"
    ],
    "correct": 2,
    "answer": "52.4%",
    "solution": "Imports (2013, 2015, 2017) = 330 + 450 + 550 = 1330\nExports (all years) = 400 + 450 + 600 + 440 + 650 = 2540\nPercentage = 1330 ÷ 2540 × 100 ≈ 52.4%",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 500,
    "question": "Data — number of employees in three organisations:\nOrganisation | 2015 | 2016 | 2017\nL | 1421 | 1230 | 1652\nM | 1459 | 1825 | 1740\nN | 1620 | 1125 | 1235\n\nWhat is the respective ratio between the total number of employees in organisations L and M together in 2015, and the total number of employees in organisations M and N together in 2017?",
    "options": [
      "295 : 376",
      "376 : 295",
      "576 : 595",
      "595 : 576"
    ],
    "correct": 2,
    "answer": "576 : 595",
    "solution": "L + M in 2015 = 1421 + 1459 = 2880\nM + N in 2017 = 1740 + 1235 = 2975\nRatio = 2880 : 2975 = 576 : 595",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 501,
    "question": "Data — number of chocolates produced by five factories:\nYear | P | Q | R | S | T\n2020 | 15230 | 10250 | 12390 | 16250 | 15840\n2021 | 12110 | 13256 | 17820 | 14561 | 13258\n2022 | 18450 | 14235 | 12350 | 10259 | 16575\n\nWhat is the average number of chocolates produced by factory S over the years?",
    "options": [
      "10290",
      "12320",
      "13690",
      "11230"
    ],
    "correct": 2,
    "answer": "13690",
    "solution": "Total for S = 16250 + 14561 + 10259 = 41070\nAverage = 41070 ÷ 3 = 13690",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 502,
    "question": "Data — production of food grains (in thousand tonnes):\nYear | Production\n2007 | 75\n2008 | 62\n2009 | 81\n2010 | 67\n2011 | 72\n2012 | 79\n\nThe percentage increase in production from 2010 to 2011 was (Rounded off to 2 decimal places):",
    "options": [
      "7.46%",
      "5.12%",
      "6.38%",
      "4.23%"
    ],
    "correct": 0,
    "answer": "7.46%",
    "solution": "Increase = 72 − 67 = 5\nPercentage = 5 ÷ 67 × 100 ≈ 7.46%",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "Data — number of residents living in a society:\nYear | Residents\n2019 | 270\n2020 | 292\n2021 | 156\n2022 | 210\n2023 | 350\n\nWhat is the per cent decrement in the number of residents in 2021 as compared to the previous year? (correct up to two decimal places)",
    "options": [
      "50.24%",
      "44.58%",
      "53.42%",
      "46.58%"
    ],
    "correct": 3,
    "answer": "46.58%",
    "solution": "Decrease = 292 − 156 = 136\nPercentage = 136 ÷ 292 × 100 ≈ 46.58%",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 504,
    "question": "Data — sale of readymade garments (in million) from four branches:\nBranch | 2010 | 2011\nA1 | 97 | 123\nA2 | 105 | 77\nA3 | 122 | 148\nA4 | 114 | 132\n\nThe sale of which branch of the garment company (in 2010 and 2011 combined) was the minimum?",
    "options": [
      "A2",
      "A4",
      "A1",
      "A3"
    ],
    "correct": 0,
    "answer": "A2",
    "solution": "A1 = 97 + 123 = 220\nA2 = 105 + 77 = 182\nA3 = 122 + 148 = 270, A4 = 114 + 132 = 246\nMinimum is A2",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "Data — earnings of three LIC agents (in ₹ lakh) from LIC commission:\nYear | A | B | C\n2018 | 60 | 50 | 55\n2019 | 55 | 60 | 60\n2020 | 60 | 55 | 70\n2021 | 70 | 60 | 65\n2022 | 75 | 70 | 85\n\nThe total earnings of agent A is what per cent of the total earnings of agent C during the year 2020 to 2022? (Rounded off to 2 decimal places)",
    "options": [
      "98.13%",
      "93.18%",
      "96.98%",
      "91.38%"
    ],
    "correct": 1,
    "answer": "93.18%",
    "solution": "A (2020–2022) = 60 + 70 + 75 = 205\nC (2020–2022) = 70 + 65 + 85 = 220\nPercentage = 205 ÷ 220 × 100 ≈ 93.18%",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 506,
    "question": "Data — marks obtained by five students in five subjects (maximum 100 each):\nStudent | A | B | C | D | E\nJacob | 56 | 44 | 40 | 33 | 35\nArjun | 90 | 94 | 62 | 86 | 74\nAshwin | 66 | 72 | 64 | 84 | 92\nRashad | 78 | 42 | 66 | 48 | 76\nNeha | 58 | 54 | 48 | 72 | 88\n\nWhat is the difference between the total marks obtained by Ashwin in all subjects together and that of the total marks obtained by Neha in all subjects together?",
    "options": [
      "58",
      "62",
      "52",
      "78"
    ],
    "correct": 0,
    "answer": "58",
    "solution": "Ashwin = 66 + 72 + 64 + 84 + 92 = 378\nNeha = 58 + 54 + 48 + 72 + 88 = 320\nDifference = 378 − 320 = 58",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "Data — number of students studying Computer Science Engineering (CSE) and Data Structures (DS) in six colleges:\nCollege | CSE | DS\nA1 | 245 | 320\nA2 | 325 | 435\nA3 | 235 | 410\nA4 | 251 | 290\nA5 | 243 | 207\nA6 | 280 | 315\n\nWhat percentage of the students in college A5 study Data Structures out of the students studying CSE and DS?",
    "options": [
      "54%",
      "42%",
      "46%",
      "52%"
    ],
    "correct": 2,
    "answer": "46%",
    "solution": "A5 total = 243 + 207 = 450\nDS share = 207 ÷ 450 × 100 = 46%",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "Data — number of books published by a company:\nYear | Books\n2012 | 30000\n2014 | 32000\n2016 | 34500\n2018 | 36800\n2020 | 40000\n\nIn which year(s) is the number of books published more than the average number of books published in the mentioned years?",
    "options": [
      "2014, 2016, 2018 and 2020",
      "2018 and 2020",
      "Only 2020",
      "2016, 2018 and 2020"
    ],
    "correct": 1,
    "answer": "2018 and 2020",
    "solution": "Total = 30000 + 32000 + 34500 + 36800 + 40000 = 173300\nAverage = 173300 ÷ 5 = 34660\nAbove average: 2018 (36800) and 2020 (40000)",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 509,
    "question": "Data — production of four types of cars by a company:\nType | 2015 | 2016 | 2017 | 2018 | 2019\nA | 90 | 110 | 96 | 114 | 120\nB | 94 | 104 | 91 | 118 | 130\nC | 86 | 100 | 87 | 104 | 110\nD | 70 | 86 | 76 | 94 | 100\n\nThe difference between the average production of all cars in 2015 and 2019 is equal to:",
    "options": [
      "25",
      "35",
      "40",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "2015 total = 90 + 94 + 86 + 70 = 340, average = 85\n2019 total = 120 + 130 + 110 + 100 = 460, average = 115\nDifference = 115 − 85 = 30",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 510,
    "question": "Data — failure rates per thousand for different electric components:\nComponent | Failure rate\nHybrid Micro Circuits | 40\nPrinted Circuit Boards | 33\nIntegrated Circuits | 30\nCapacitors | 20\nSignal Devices | 16\nPicture Tubes | 15\n\nFailure rate of Printed circuit board is what percentage of Capacitors?",
    "options": [
      "65%",
      "61%",
      "154%",
      "165%"
    ],
    "correct": 3,
    "answer": "165%",
    "solution": "Required % = 33 ÷ 20 × 100\n= 165%",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 511,
    "question": "Data — export and import of goods (in lakh numbers) of a company:\nYear | Export | Import\n2018 | 70 | 60\n2019 | 90 | 80\n2020 | 110 | 130\n2021 | 100 | 110\n2022 | 140 | 100\n\nWhat will be the growth percentage for imports from 2018 to 2021? (Rounded off to 2 decimal places)",
    "options": [
      "94.63%",
      "88.53%",
      "76.53%",
      "83.33%"
    ],
    "correct": 3,
    "answer": "83.33%",
    "solution": "Imports: 60 (2018) → 110 (2021)\nGrowth = (110 − 60) ÷ 60 × 100 = 83.33%",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "Data — percentage of marks obtained by two students (maximum marks in brackets):\nStudent | Physics (175) | Chemistry (130) | Mathematics (150)\nAnil | 52 | 85 | 73\nVidya | 72 | 78 | 92\n\nFind the total marks obtained by Anil and Vidya together in Physics.",
    "options": [
      "287",
      "217",
      "317",
      "267"
    ],
    "correct": 1,
    "answer": "217",
    "solution": "Anil: 52% of 175 = 91\nVidya: 72% of 175 = 126\nTotal = 91 + 126 = 217",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 513,
    "question": "Data — flow of funds of XYZ India Pvt. Ltd (in ₹ crore):\nYear | Fund\n2015 | 22.37\n2016 | 25.98\n2017 | 29.52\n2018 | 39.89\n2019 | 38.5\n2020 | 46.11\n\nCalculate the percentage of average rate (approx.) of the increase in funds from 2015-2017.",
    "options": [
      "32%",
      "15%",
      "16%",
      "30%"
    ],
    "correct": 2,
    "answer": "16%",
    "solution": "Increase from 2015 to 2017 = 29.52 − 22.37 = 7.15\nTotal increase % = 7.15 ÷ 22.37 × 100 ≈ 32%\nOver 2 years, average rate ≈ 32 ÷ 2 = 16% per year",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 514,
    "question": "Data — marks scored by a student (maximum 100 in each subject):\nSubject | Marks\nMath | 83\nScience | 51\nHindi | 68\nEnglish | 62\nSanskrit | 71\n\nSeven marks are to be deducted from each subject because of poor attendance. What will be the net average marks scored by the student?",
    "options": [
      "67",
      "65",
      "60",
      "56"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "Total = 83 + 51 + 68 + 62 + 71 = 335\nAverage = 335 ÷ 5 = 67\nAfter deducting 7 from each: 67 − 7 = 60",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 515,
    "question": "Data — percentage of population below poverty line in 4 states and male : female ratio:\nState | % below poverty line | Male : Female (below) | Male : Female (above)\nA | 36 | 1 : 4 | 5 : 7\nB | 21 | 5 : 3 | 7 : 11\nC | 10 | 2 : 7 | 5 : 9\nD | 28 | 3 : 9 | 1 : 5\n\nIf the total population of state D is 85,400, then what is the number of females above poverty line in state D?",
    "options": [
      "45,230",
      "48,250",
      "51,240",
      "41,360"
    ],
    "correct": 2,
    "answer": "51,240",
    "solution": "Above poverty line in D = 72% of 85400 = 61488\nFemales = 5/6 of 61488 = 51,240",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 516,
    "question": "Data — number of girls and boys of a locality by hours per week spent playing video games:\nHours | Girls | Boys\n8 | 36 | 55\n9 | 48 | 40\n10 | 39 | 85\n11 | 45 | 79\n12 | 56 | 33\n13 | 50 | 94\n14 | 67 | 76\n\nThe number of boys spending more than 10 hours per week on playing video games is what percentage (rounded off to the nearest integer) more/less than the number of girls spending less than 13 hours per week on playing video games?",
    "options": [
      "34% more",
      "34% less",
      "26% less",
      "26% more"
    ],
    "correct": 3,
    "answer": "26% more",
    "solution": "Boys > 10 hours = 79 + 33 + 94 + 76 = 282\nGirls < 13 hours = 36 + 48 + 39 + 45 + 56 = 224\n(282 − 224) ÷ 224 × 100 ≈ 25.9% ≈ 26% more",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 517,
    "question": "Data — marks obtained by five students:\nStudent | Exam-I | Exam-II\nSurya | 130 | 90\nKiran | 120 | 110\nMukesh | 75 | 100\nNaveen | 70 | 120\nSuresh | 50 | 60\n\nIf the marks obtained by Suresh in Exam-I were increased by 14% of the original marks, what would be his new approximate percentage in Exam-I if the maximum marks in Exam-I were 140?",
    "options": [
      "38%",
      "57%",
      "41%",
      "47%"
    ],
    "correct": 2,
    "answer": "41%",
    "solution": "Suresh Exam-I = 50\nNew marks = 50 × 1.14 = 57\nPercentage = 57 ÷ 140 × 100 ≈ 40.7% ≈ 41%",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 518,
    "question": "Data — percentage of marks obtained by five students (maximum marks 200 in each subject):\nStudent | Urdu | Sanskrit | Music | Hindi | English\nA | 60 | 80 | 90 | 60 | 90\nB | 90 | 70 | 80 | 70 | 40\nC | 70 | 90 | 90 | 80 | 70\nD | 80 | 60 | 70 | 90 | 80\nE | 90 | 50 | 80 | 80 | 80\n\nHow many more or fewer marks did Student A obtain in English, as compared to the marks obtained by Student E in the same subject?",
    "options": [
      "20 less",
      "15 less",
      "20 more",
      "15 more"
    ],
    "correct": 2,
    "answer": "20 more",
    "solution": "A in English = 90% of 200 = 180\nE in English = 80% of 200 = 160\nA got 20 more",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "Data — distance travelled by a man from Town A to Town B:\nTime | Up to 1 hour | Up to 2 hours | Up to 3 hours | Up to 4 hours\nDistance (km) | 45 | 82 | 122 | 157\n\nDuring his journey from Town A to Town B, in which hour does the man cover the maximum distance?",
    "options": [
      "2nd hour",
      "1st hour",
      "4th hour",
      "3rd hour"
    ],
    "correct": 1,
    "answer": "1st hour",
    "solution": "Distance in each hour: 45, 82 − 45 = 37, 122 − 82 = 40, 157 − 122 = 35\nMaximum is 45 km, in the 1st hour.",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 520,
    "question": "Data — Diesel price (in ₹) per metric tonne:\nMonth | Jan | Feb | Mar | Apr | May | Jun | Jul\nPrice | 7000 | 6900 | 12180 | 7150 | 8932 | 10330 | 13500\n\nWhat is the percentage increase in the price of Diesel from April to July (rounded off to one digit after decimal)?",
    "options": [
      "76.5%",
      "88.8%",
      "69.5%",
      "89.3%"
    ],
    "correct": 1,
    "answer": "88.8%",
    "solution": "Increase = 13500 − 7150 = 6350\n% increase = 6350 ÷ 7150 × 100\n≈ 88.8%",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 521,
    "question": "Data — production of cement (in 10,000 tonnes) by 4 companies:\nYear | X | Y | Z | W\n2018 | 5.2 | 6.5 | 7 | 6.8\n2019 | 8 | 6.6 | 7.2 | 6.9\n2020 | 8.1 | 7.6 | 6.2 | 7\n\nWhich company has the maximum average production over the course of 3 years?",
    "options": [
      "X",
      "W",
      "Z",
      "Y"
    ],
    "correct": 0,
    "answer": "X",
    "solution": "Totals: X = 21.3, Y = 20.7, Z = 20.4, W = 20.7\nHighest total means highest average: X",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 522,
    "question": "Data — new employees added and employees who left, by category:\nYear | Managers New | Managers Left | Technicians New | Technicians Left | Accountants New | Accountants Left\n2001 | 280 | 120 | 260 | 50 | 200 | 100\n2002 | 300 | 92 | 340 | 160 | 228 | 95\n2003 | 310 | 150 | 450 | 200 | 254 | 125\n2004 | 420 | 120 | 480 | 180 | 260 | 120\n\nDuring the period between 2001 and 2004, the total number of Technicians who left the company is what percentage (rounded off to the nearest integer) of the total number of Technicians who joined the company?",
    "options": [
      "35%",
      "24%",
      "29%",
      "39%"
    ],
    "correct": 3,
    "answer": "39%",
    "solution": "Technicians left = 50 + 160 + 200 + 180 = 590\nTechnicians joined = 260 + 340 + 450 + 480 = 1530\n590 ÷ 1530 × 100 ≈ 38.6% ≈ 39%",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 523,
    "question": "Data — suitcases sold by different showrooms:\nYear | A | B | C | D | E\n2018 | 219 | 225 | 227 | 228 | 240\n2019 | 203 | 212 | 215 | 204 | 202\n2020 | 190 | 194 | 196 | 195 | 198\n2021 | 220 | 224 | 202 | 225 | 231\n2022 | 230 | 212 | 208 | 210 | 220\n\nThe suitcases sold by showroom D in 2019 is what percentage (rounded off to two places of decimals) less than that sold by showroom B in 2021?",
    "options": [
      "8.93%",
      "9.93%",
      "8.02%",
      "7.93%"
    ],
    "correct": 0,
    "answer": "8.93%",
    "solution": "D in 2019 = 204, B in 2021 = 224\nDifference = 20\n20 ÷ 224 × 100 ≈ 8.93%",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 524,
    "question": "Data — number of students (in thousands) who opted for three subjects:\nYear | History | Mathematics | Science\n2020 | 5 | 10 | 35\n2021 | 35 | 15 | 20\n2022 | 15 | 20 | 35\n2023 | 40 | 25 | 25\n\nOut of the total number of students who opted for the given three subjects in the year 2022, 42% were girls. How many boys chose the given three subjects?",
    "options": [
      "40,600",
      "38,900",
      "31,500",
      "29,300"
    ],
    "correct": 0,
    "answer": "40,600",
    "solution": "Total in 2022 = 15 + 20 + 35 = 70 thousand\nBoys = 58% of 70,000\n= 40,600",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 525,
    "question": "Data — cumulative production of cars:\nMonth | Cumulative production\nJuly | 350\nAugust | 600\nSeptember | 1220\nOctober | 1450\nNovember | 2080\nDecember | 2470\n\nHow many cars were manufactured in October and November?",
    "options": [
      "840",
      "880",
      "860",
      "900"
    ],
    "correct": 2,
    "answer": "860",
    "solution": "October = 1450 − 1220 = 230\nNovember = 2080 − 1450 = 630\nTotal = 860 (or simply 2080 − 1220)",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 526,
    "question": "Data — sale of books (in thousands) from five branches of a publishing company:\nBranch | 2008 | 2009\nB1 | 97 | 85\nB2 | 83 | 99\nB3 | 108 | 117\nB4 | 135 | 78\nB5 | 124 | 136\n\nWhat is the ratio of the total sale of books from the branches B1, B2 and B5 in 2009 to the total sale of books from the branches B2, B3, B4 and B5 in 2008?",
    "options": [
      "32 : 45",
      "47 : 39",
      "45 : 32",
      "39 : 47"
    ],
    "correct": 0,
    "answer": "32 : 45",
    "solution": "2009 (B1, B2, B5) = 85 + 99 + 136 = 320\n2008 (B2, B3, B4, B5) = 83 + 108 + 135 + 124 = 450\nRatio = 320 : 450 = 32 : 45",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "Data — marks obtained by three students (maximum 100 in each subject):\nStudent | Physics | Chemistry | Mathematics | Computer Science\nA | 98 | 95 | 99 | 86\nB | 88 | 100 | 95 | 84\nC | 90 | 93 | 100 | 90\n\nWhat is the difference between the aggregate marks of A and C?",
    "options": [
      "5",
      "3",
      "2",
      "4"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "A = 98 + 95 + 99 + 86 = 378\nC = 90 + 93 + 100 + 90 = 373\nDifference = 5",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 528,
    "question": "Data — teachers in 4 districts (total 4500 teachers):\nDistrict | % of all teachers | Male teachers\nA | 20% | 600\nB | 25% | 800\nC | 25% | 600\nD | 30% | 800\n\nThe total number of female teachers in all the districts is what percentage of the total number of male teachers in all the districts?",
    "options": [
      "50.71%",
      "60.71%",
      "67.10%",
      "61.71%"
    ],
    "correct": 1,
    "answer": "60.71%",
    "solution": "Males = 600 + 800 + 600 + 800 = 2800\nFemales = 4500 − 2800 = 1700\n1700 ÷ 2800 × 100 ≈ 60.71%",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 529,
    "question": "Data — students who appeared and passed in class XII final exams:\nYear | Appeared | Passed\n2019 | 81 | 75\n2020 | 76 | 71\n2021 | 79 | 74\n2022 | 82 | 77\n\nIn which year is the percentage of students passed with respect to students appeared the highest?",
    "options": [
      "2019",
      "2020",
      "2022",
      "2021"
    ],
    "correct": 2,
    "answer": "2022",
    "solution": "2019: 75/81 ≈ 92.6%\n2020: 71/76 ≈ 93.4%\n2021: 74/79 ≈ 93.7%\n2022: 77/82 ≈ 93.9%, the highest",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 530,
    "question": "Data — marks obtained by five students (maximum 100 per subject):\nStudent | U | V | W | X\nRoshan | 68 | 64 | 60 | 72\nSameer | 74 | 76 | 68 | 64\nAryan | 61 | 64 | 59 | 81\nMonika | 87 | 71 | 84 | 56\nAnshika | 92 | 69 | 52 | 77\n\nWhat is the average of total marks obtained by all five students in subject V?",
    "options": [
      "68.8",
      "72.7",
      "69.2",
      "65.3"
    ],
    "correct": 0,
    "answer": "68.8",
    "solution": "Total in V = 64 + 76 + 64 + 71 + 69 = 344\nAverage = 344 ÷ 5 = 68.8",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "Data — x and y co-ordinates of six points:\nPoint | X-co-ordinate | Y-co-ordinate\nA | 15 | 42\nB | 20 | 46\nC | 18 | 44\nD | 16 | 48\nE | 21 | 50\nF | 22 | 52\n\nFind the distance between F and C.",
    "options": [
      "√8 units",
      "√80 units",
      "√42 units",
      "√13 units"
    ],
    "correct": 1,
    "answer": "√80 units",
    "solution": "F = (22, 52), C = (18, 44)\nDistance = √((22 − 18)² + (52 − 44)²) = √(16 + 64)\n= √80 units",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 532,
    "question": "Data — demand and production of five businesses:\nBusiness | Demand | Production\nV | 2400 | 1200\nW | 400 | 1600\nX | 2000 | 800\nY | 1200 | 2000\nZ | 2800 | 2400\n\nThe difference between average demand and average production of the four companies (V, W, X, Y) taken together, is:",
    "options": [
      "125",
      "75",
      "50",
      "100"
    ],
    "correct": 3,
    "answer": "100",
    "solution": "Total demand (V, W, X, Y) = 2400 + 400 + 2000 + 1200 = 6000\nTotal production = 1200 + 1600 + 800 + 2000 = 5600\nDifference of averages = (6000 − 5600)/4 = 100",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "Data — number of students in five branches of an engineering college:\nBranch | Male | Female\nCivil | 100 | 60\nMechanical | 80 | 20\nElectrical | 120 | 60\nElectronics | 180 | 150\nComputer Science | 150 | 200\n\nWhat is the total percentage of females in the college?",
    "options": [
      "56.25%",
      "46.75%",
      "43.75%",
      "43.25%"
    ],
    "correct": 2,
    "answer": "43.75%",
    "solution": "Females = 60 + 20 + 60 + 150 + 200 = 490\nMales = 100 + 80 + 120 + 180 + 150 = 630\nFemale % = 490/1120 × 100 = 43.75%",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 534,
    "question": "Data — classification of 100 students by marks (out of 50):\nSubject | 40 and above | 30 and above | 20 and above | 10 and above | 0 and above\nMaths | 8 | 28 | 63 | 84 | 100\nScience | 9 | 32 | 82 | 90 | 100\nAverage (aggregate) | 8 | 26 | 72 | 88 | 100\n\nFind the difference between the number of students passed with 30 as cut off marks in science and those who passed with 30 as cut off marks in maths.",
    "options": [
      "6",
      "4",
      "5",
      "3"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Science, 30 and above = 32\nMaths, 30 and above = 28\nDifference = 4",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "Data — sale of different types of batteries (in lakh) by a company, 1991 to 1995:\nYear | AA | 2AA | 3AA | 5AA\n1991 | 85 | 64 | 102 | 118\n1992 | 68 | 78 | 92 | 213\n1993 | 99 | 53 | 88 | 109\n1994 | 120 | 89 | 70 | 125\n1995 | 75 | 110 | 132 | 98\n\nThe sale of which type of battery was the highest during the period from 1991 to 1995?",
    "options": [
      "2AA",
      "AA",
      "5AA",
      "3AA"
    ],
    "correct": 2,
    "answer": "5AA",
    "solution": "AA = 447, 2AA = 394\n3AA = 484, 5AA = 663\nHighest total sale is of 5AA",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "Data — number of students enrolled in institutes A and B, 2018 to 2022:\nYear | A | B\n2018 | 150 | 210\n2019 | 275 | 350\n2020 | 300 | 375\n2021 | 250 | 300\n2022 | 225 | 200\n\nThe total number of students enrolled in institute A in 2019 and 2020 is what percentage of the total number of students enrolled in institute B? (Round off to one decimal place.)",
    "options": [
      "40.1%",
      "43.5%",
      "41.2%",
      "38.6%"
    ],
    "correct": 0,
    "answer": "40.1%",
    "solution": "A in 2019 and 2020 = 275 + 300 = 575\nB over all five years = 210 + 350 + 375 + 300 + 200 = 1435\nPercentage = 575/1435 × 100 ≈ 40.1%",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 537,
    "question": "Data — monthly expenses (in thousands):\nItem | Monthly expenses\nLabour | 30\nRaw materials | 60\nInterest | 50\nRent | 40\n\nRaw materials and labour are what percent of the total expenses?",
    "options": [
      "50%",
      "55%",
      "45%",
      "40%"
    ],
    "correct": 0,
    "answer": "50%",
    "solution": "Raw materials + labour = 60 + 30 = 90\nTotal = 30 + 60 + 50 + 40 = 180\nPercentage = 90/180 × 100 = 50%",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 538,
    "question": "Data — annual exam average marks (out of 100) of five sections of class XI:\nSection | Biology | Maths | Chemistry\nA | 95 | 84 | 88\nB | 90 | 92 | 95\nC | 94 | 96 | 90\nD | 88 | 89 | 94\nE | 92 | 95 | 90\n\nFind the ratio between the average marks of five sections scored in Biology to the average marks scored in Chemistry.",
    "options": [
      "59 : 37",
      "2 : 5",
      "459 : 457",
      "1 : 3"
    ],
    "correct": 2,
    "answer": "459 : 457",
    "solution": "Biology total = 95 + 90 + 94 + 88 + 92 = 459\nChemistry total = 88 + 95 + 90 + 94 + 90 = 457\nRatio of averages = 459 : 457",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "Data — mobile phones manufactured (in thousands) by three companies, 2007 to 2011:\nYear | A | B | C\n2007 | 450 | 650 | 540\n2008 | 310 | 820 | 950\n2009 | 1090 | 1080 | 1150\n2010 | 1675 | 1700 | 1500\n2011 | 2532 | 2120 | 2420\n\nWhich company manufactured the maximum number of mobile phones as compared to all other companies, and in which year?",
    "options": [
      "Company A, in 2010",
      "Company B, in 2009",
      "Company A, in 2011",
      "Company C, in 2011"
    ],
    "correct": 2,
    "answer": "Company A, in 2011",
    "solution": "The largest single value in the table is 2532\nIt belongs to Company A in 2011",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 540,
    "question": "Data — actual and target revenue (in ₹ crore) of an industry in five branches:\nBranch | Actual | Target\nNagpur | 20 | 15\nPunjab | 25 | 30\nHyderabad | 30 | 30\nBhubaneswar | 45 | 35\nNashik | 40 | 60\n\nThe ratio of total actual revenue to the total target revenue over all the branches is:",
    "options": [
      "17 : 16",
      "13 : 14",
      "16 : 17",
      "14 : 13"
    ],
    "correct": 2,
    "answer": "16 : 17",
    "solution": "Total actual = 20 + 25 + 30 + 45 + 40 = 160\nTotal target = 15 + 30 + 30 + 35 + 60 = 170\nRatio = 160 : 170 = 16 : 17",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 541,
    "question": "Data — number of tablets sold (in lakhs) by five dealers in 2022:\nDealer | Tablets sold\nA | 12\nB | 15\nC | 10\nD | 25\nE | 22\n\nWhat is the difference of total number of tablets (in lakhs) sold by A, B and D, E?",
    "options": [
      "18",
      "22",
      "25",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "A + B = 12 + 15 = 27\nD + E = 25 + 22 = 47\nDifference = 47 − 27 = 20 lakhs",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "Data — income and expenditure (in ₹ crores) of a company, 2018 to 2022:\nYear | Income | Expenditure\n2018 | 225 | 175\n2019 | 300 | 250\n2020 | 300 | 225\n2021 | 250 | 150\n2022 | 225 | 200\n\nIn which year is the ratio of income to expenditure 2nd highest?",
    "options": [
      "2022",
      "2019",
      "2020",
      "2018"
    ],
    "correct": 2,
    "answer": "2020",
    "solution": "Ratios: 2018 = 1.29, 2019 = 1.20, 2020 = 1.33\n2021 = 1.67, 2022 = 1.125\nHighest is 2021, second highest is 2020",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 543,
    "question": "Data — Income and expenditure (in lakhs) of five companies in 2020:\nCompany | Income | Expenditure\nP | 84 | 80\nQ | 86 | 80\nR | 88 | 90\nS | 80 | 70\nT | 90 | 95\n\n(Profit or loss) % = (I − E)/E × 100, where I = income, E = expenditure. If the income of company R in 2020 was 10% more than its income in 2019 and the company had earned a profit of 30% in 2019, then its approximate expenditure in 2019 (in lakhs) was:",
    "options": [
      "₹61.54",
      "₹51.23",
      "₹63.14",
      "₹58.37"
    ],
    "correct": 0,
    "answer": "₹61.54",
    "solution": "Income of R in 2019 = 88 ÷ 1.1 = 80 lakhs\nProfit 30%, so income = 1.3 × expenditure\nExpenditure = 80 ÷ 1.3 ≈ 61.54 lakhs",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 544,
    "question": "Data — Population and men : women ratio of five cities:\nCity | Population | Men : Women\nKanpur | 4500 | 5:4\nBangalore | 1547 | 4:3\nPune | 1818 | 5:1\nMumbai | 1547 | 3:4\nJabalpur | 1089 | 4:5\n\nWhat is the difference between the total number of men of Mumbai and Pune together and number of women in Jabalpur and Bangalore together?",
    "options": [
      "747",
      "572",
      "910",
      "760"
    ],
    "correct": 2,
    "answer": "910",
    "solution": "Men: Mumbai = 3/7 × 1547 = 663; Pune = 5/6 × 1818 = 1515; total 2178\nWomen: Jabalpur = 5/9 × 1089 = 605; Bangalore = 3/7 × 1547 = 663; total 1268\nDifference = 2178 − 1268 = 910",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 545,
    "question": "Data — Annual result of five classes of a school:\nClass | Pass | Fail\nVI | 45 | 6\nVII | 35 | 7\nVIII | 40 | 10\nIX | 50 | 8\nX | 50 | 14\n\nWhat is the average number of students in the given five classes?",
    "options": [
      "44",
      "57",
      "53",
      "47"
    ],
    "correct": 2,
    "answer": "53",
    "solution": "Students per class: 51, 42, 50, 58, 64\nTotal = 265\nAverage = 265 ÷ 5 = 53",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "Data — Heights of girls (cumulative):\nHeight (in cm) | Number of girls\nless than and equal to 110 | 15\nless than and equal to 115 | 24\nless than and equal to 120 | 31\nless than and equal to 125 | 43\nless than and equal to 130 | 54\nless than and equal to 135 | 68\n\nThe number of girls whose height is above 125 cm is",
    "options": [
      "14",
      "23",
      "25",
      "19"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "Total girls = 68\nGirls up to 125 cm = 43\nAbove 125 cm = 68 − 43 = 25",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 547,
    "question": "Data — Bicycles produced by a company:\nYear | Bicycles\n1996 | 900\n1997 | 750\n1998 | 1050\n1999 | 875\n2000 | 1250\n\nThe combined number of bicycles produced during 1996, 1997 and 2000 is what percentage (rounded off to 1 decimal place) of the combined bicycles produced from 1996 to 2000?",
    "options": [
      "60.1%",
      "66.6%",
      "57.8%",
      "72.3%"
    ],
    "correct": 0,
    "answer": "60.1%",
    "solution": "1996 + 1997 + 2000 = 900 + 750 + 1250 = 2900\nAll years = 4825\n2900/4825 × 100 ≈ 60.1%",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "Data — Pages printed by four printers in three days:\nDay | W | X | Y | Z\nMonday | 1450 | 1521 | 1612 | 1206\nTuesday | 1270 | 1225 | 1605 | 1531\nWednesday | 1385 | 1982 | 1589 | 1260\n\nWhat is the difference between the total number of pages printed by printer X on Monday and Wednesday together, and the total number of pages printed by printer Z on Tuesday and Wednesday together?",
    "options": [
      "956",
      "789",
      "826",
      "712"
    ],
    "correct": 3,
    "answer": "712",
    "solution": "X (Mon + Wed) = 1521 + 1982 = 3503\nZ (Tue + Wed) = 1531 + 1260 = 2791\nDifference = 3503 − 2791 = 712",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 549,
    "question": "Data — Students enrolled in four colleges:\nYear | P | Q | R | S\n2019 | 520 | 578 | 298 | 416\n2020 | 625 | 603 | 365 | 254\n2021 | 715 | 476 | 548 | 325\n2022 | 539 | 235 | 258 | 842\n\nWhat is the average number of students studying per year in college Q over the given years?",
    "options": [
      "505",
      "473",
      "455",
      "548"
    ],
    "correct": 1,
    "answer": "473",
    "solution": "Q total = 578 + 603 + 476 + 235 = 1892\nAverage = 1892 ÷ 4 = 473",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 550,
    "question": "Data — Production of food grains by a State (in 1000 tons):\nYear | Production\n1989 | 25\n1990 | 40\n1991 | 60\n1992 | 45\n1993 | 65\n1994 | 50\n1995 | 75\n1996 | 80\n\nWhat was the difference in the production of food grains between 1991 and 1994?",
    "options": [
      "15000 tons",
      "5000 tons",
      "10000 tons",
      "500 tons"
    ],
    "correct": 2,
    "answer": "10000 tons",
    "solution": "1991 = 60 thousand tons, 1994 = 50 thousand tons\nDifference = 10 × 1000 = 10000 tons",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "Data — Employees in four categories from cities B, C and D:\nCategory | C | B | D\nCategory 1 | 2500 | 1600 | 2000\nCategory 2 | 3000 | 1750 | 1800\nCategory 3 | 2750 | 1800 | 2250\nCategory 4 | 2400 | 2000 | 2000\n\nIn which category is the difference between the numbers of employees from any two different cities maximum?",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Largest gap in each category (max − min):\nCategory 1: 900; Category 2: 1250; Category 3: 950; Category 4: 400\nMaximum is in Category 2",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "Data — Population and men : women ratio of five cities:\nCity | Population | Men : Women\nChandigarh | 1090 | 1:1\nKalka | 900 | 3:1\nLudhiana | 1510 | 3:2\nAmbala | 2015 | 2:3\nJalandhar | 1500 | 4:3\n\nWhat is the average population of all the cities taken together?",
    "options": [
      "1404",
      "1401",
      "1402",
      "1403"
    ],
    "correct": 3,
    "answer": "1403",
    "solution": "Total = 1090 + 900 + 1510 + 2015 + 1500 = 7015\nAverage = 7015 ÷ 5 = 1403",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "Data — Students (in thousands) who opted for three specializations in a University:\nYear | History | Mathematics | Science\n2020 | 5 | 10 | 35\n2021 | 35 | 15 | 20\n2022 | 15 | 20 | 35\n2023 | 40 | 25 | 25\n\nThe total number of students in the university in 2021 was 1,60,000; find the percentage of the students who opted for the given three subjects.",
    "options": [
      "73.45%",
      "47.35%",
      "45.73%",
      "43.75%"
    ],
    "correct": 3,
    "answer": "43.75%",
    "solution": "Students in the three subjects in 2021 = 35 + 15 + 20 = 70 thousand\nPercentage = 70000/160000 × 100 = 43.75%",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "Data — Marks of six students in four subjects in 2016 (maximum 100 each):\nStudent | English | Hindi | Mathematics | Science\nA | 84 | 80 | 100 | 100\nB | 86 | 85 | 92 | 90\nC | 75 | 79 | 100 | 99\nD | 88 | 83 | 99 | 93\nE | 77 | 74 | 95 | 75\nF | 72 | 88 | 100 | 72\n\nIn which subject did the students show the best performance?",
    "options": [
      "English",
      "Science",
      "Hindi",
      "Mathematics"
    ],
    "correct": 3,
    "answer": "Mathematics",
    "solution": "Subject totals: English 482, Hindi 489\nMathematics 586, Science 529\nHighest total is Mathematics",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "Data — Centre and post-wise number of candidates:\nCentre | Clerk | Officer | Field Officer | Supervisor | Field Supervisor\nDelhi | 50 | 20 | 50 | 20 | 70\nMumbai | 170 | 15 | 25 | 30 | 60\nKolkata | 195 | 17 | 70 | 50 | 80\nChennai | 200 | 13 | 30 | 60 | 90\nLucknow | 153 | 14 | 40 | 20 | 40\nPatna | 110 | 11 | 20 | 40 | 30\n\nWhich centre has the least number of candidates?",
    "options": [
      "Patna",
      "Delhi",
      "Mumbai",
      "Lucknow"
    ],
    "correct": 1,
    "answer": "Delhi",
    "solution": "Delhi = 50 + 20 + 50 + 20 + 70 = 210\nPatna = 110 + 11 + 20 + 40 + 30 = 211\nLucknow = 267, Mumbai = 300\nLeast is Delhi with 210",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 556,
    "question": "Data — Number of students from different branches of an engineering college:\nBranch | Male | Female\nCivil | 100 | 60\nMechanical | 80 | 20\nElectrical | 120 | 60\nElectronics | 180 | 150\nComputer Science | 150 | 200\n\nWhich branch has a minimum ratio of males to females?",
    "options": [
      "Computer Science",
      "Mechanical",
      "Civil",
      "Electrical"
    ],
    "correct": 0,
    "answer": "Computer Science",
    "solution": "Civil = 100/60 ≈ 1.67, Mechanical = 80/20 = 4\nElectrical = 120/60 = 2, Computer Science = 150/200 = 0.75\nMinimum is Computer Science",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 557,
    "question": "Data — Graduate students enrolled and passed in colleges A, B, C, D (2010–2014):\nCollege | 2010 Enrolled | 2010 Pass | 2011 Enrolled | 2011 Pass | 2012 Enrolled | 2012 Pass | 2013 Enrolled | 2013 Pass | 2014 Enrolled | 2014 Pass\nA | 680 | 620 | 600 | 560 | 720 | 700 | 800 | 760 | 750 | 700\nB | 550 | 530 | 450 | 420 | 600 | 550 | 650 | 620 | 700 | 680\nC | 480 | 450 | 520 | 500 | 580 | 550 | 620 | 600 | 720 | 700\nD | 710 | 650 | 750 | 710 | 680 | 640 | 720 | 690 | 740 | 710\n\nFind the ratio of the average of students enrolled from college D to the average of students who passed from college D over all the years.",
    "options": [
      "19 : 17",
      "18 : 17",
      "21 : 17",
      "20 : 17"
    ],
    "correct": 1,
    "answer": "18 : 17",
    "solution": "D enrolled total = 710 + 750 + 680 + 720 + 740 = 3600\nD passed total = 650 + 710 + 640 + 690 + 710 = 3400\nBoth averages are over 5 years, so ratio = 3600 : 3400 = 18 : 17",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "Data — Population share of states in 2015 and sex/literacy ratios:\nState | Share of population | M : F | Literate : Illiterate\nA.P | 25% | 5 : 3 | 2 : 7\nM.P | 20% | 3 : 1 | 1 : 4\nDelhi | 8% | 2 : 3 | 2 : 1\nGoa | 12% | 3 : 5 | 3 : 2\nBihar | 11% | 3 : 4 | 4 : 1\nU.P. | 15% | 3 : 2 | 7 : 2\nT.N. | 9% | 3 : 4 | 9 : 4\n\nIf the total population of the given states is 3,15,000, then what was the total number of illiterate people in Goa and M.P.?",
    "options": [
      "65,520",
      "81,900",
      "1,20,500",
      "90,870"
    ],
    "correct": 0,
    "answer": "65,520",
    "solution": "Goa = 12% of 315000 = 37800; illiterate = 2/5 × 37800 = 15120\nM.P = 20% of 315000 = 63000; illiterate = 4/5 × 63000 = 50400\nTotal = 15120 + 50400 = 65520",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 559,
    "question": "Data — Marks scored by a student in different skills (pie-chart, in degrees):\nSkill | Degrees\nMathematics | 100°\nVerbal | 65°\nReasoning | 75°\nCoding | 45°\nPuzzle | 75°\n\nIf total marks were 3000, then what would be the marks in reasoning?",
    "options": [
      "375",
      "833",
      "625",
      "541"
    ],
    "correct": 2,
    "answer": "625",
    "solution": "Reasoning share = 75°/360°\nMarks = 75/360 × 3000 = 625",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 560,
    "question": "Data — Wheat imports (in thousand tonnes):\nYear | Imports\n1970 | 3465\n1971 | 1600\n1972 | 2413\n1973 | 4400\n1974 | 6000\n1975 | 5200\n1976 | 2700\n1977 | 3600\n\nThe decrease in imports in 1971 was what percentage of the imports in 1970 (rounded off to the nearest integer)?",
    "options": [
      "54%",
      "56%",
      "52%",
      "53%"
    ],
    "correct": 0,
    "answer": "54%",
    "solution": "Decrease = 3465 − 1600 = 1865\nPercentage = 1865/3465 × 100 ≈ 53.8%\nRounded = 54%",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "Data — Percentage distribution of girls in five girls' colleges (total 2,500 girls):\nCollege | Share\nA | 18%\nB | 21%\nC | 20%\nD | 15%\nE | 26%\n\nWhat is the average number of girls in the colleges C and E?",
    "options": [
      "500",
      "650",
      "700",
      "575"
    ],
    "correct": 3,
    "answer": "575",
    "solution": "C = 20% of 2500 = 500\nE = 26% of 2500 = 650\nAverage = (500 + 650)/2 = 575",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "Data — Number of students in different classes of a school:\nClass | Students\n1 | 45\n2 | 55\n3 | 50\n4 | 65\n5 | 58\n6 | 52\n7 | 68\n8 | 54\n9 | 51\n10 | 44\n\nThe maximum difference in the number of students in any two classes is what percentage of the number of students in Class 7 (correct to two decimal places)?",
    "options": [
      "35.29%",
      "34.29%",
      "33.48%",
      "36.48%"
    ],
    "correct": 0,
    "answer": "35.29%",
    "solution": "Maximum = 68 (Class 7), minimum = 44 (Class 10)\nDifference = 24\n24/68 × 100 ≈ 35.29%",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 563,
    "question": "Data — Marks distribution among the students in a class:\nMarks | No. of Students\nLess than 10 | 2\nLess than 20 | 5\nLess than 30 | 6\nLess than 40 | 8\nLess than 50 | 10\n\nHow many students scored less than 20 marks?",
    "options": [
      "5",
      "7",
      "2",
      "6"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "The table is cumulative ('less than')\nThe row 'Less than 20' gives 5 students directly",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 564,
    "question": "Data — Number of students in six classes of six schools:\nSchool | Class V | Class VI | Class VII | Class VIII | Class IX | Class X\nP | 152 | 160 | 145 | 156 | 147 | 144\nQ | 148 | 166 | 150 | 155 | 157 | 143\nR | 161 | 152 | 140 | 145 | 143 | 165\nS | 159 | 142 | 149 | 140 | 142 | 168\nT | 147 | 144 | 158 | 163 | 154 | 150\nU | 150 | 160 | 162 | 160 | 161 | 140\nTotal | 917 | 924 | 904 | 919 | 904 | 910\n\nWhat is the respective ratio of students studying in class IX of schools Q and R together to those studying in class VI of schools S and T together?",
    "options": [
      "181 : 127",
      "143 : 150",
      "150 : 143",
      "127 : 181"
    ],
    "correct": 2,
    "answer": "150 : 143",
    "solution": "Class IX, Q + R = 157 + 143 = 300\nClass VI, S + T = 142 + 144 = 286\nRatio = 300 : 286 = 150 : 143",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "Data — Distribution of 36 marbles among 3 persons (pie-chart, in degrees):\nPerson | Degrees\nJitendra | 60°\nMadhuri | 180°\nJohn | 120°\n\nIf the pie-chart shows the distribution of 36 marbles among 3 persons, then the number of marbles Madhuri has is:",
    "options": [
      "12",
      "8",
      "16",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Madhuri's share = 180°/360° = 1/2\nMarbles = 1/2 × 36 = 18",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "Data — Demand and production of washing machines of three companies, January 2022:\nCompany | Demand | Production\nP | 3800 | 3620\nQ | 4532 | 2829\nR | 5318 | 2833\n\nWhat is the difference between the average demand and the average production of the three companies taken together?",
    "options": [
      "1,272",
      "1,530",
      "1,850",
      "1,456"
    ],
    "correct": 3,
    "answer": "1,456",
    "solution": "Total demand = 3800 + 4532 + 5318 = 13650\nTotal production = 3620 + 2829 + 2833 = 9282\nDifference of averages = (13650 − 9282)/3 = 4368/3 = 1456",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "Data — Marks of a Class X student by subject (shown as degrees of a pie chart):\nSubject | Degrees\nEnglish | 60°\nHindi | 62°\nSocial Science | 72°\nMathematics | 84°\nScience | 82°\n\nIf the total marks are 1800, then find the marks in social science.",
    "options": [
      "350",
      "306",
      "360",
      "72"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "Social Science share = 72/360 = 1/5\nMarks = 1800 × 1/5 = 360",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "Data — Uses of funds by a school (entire fund = Rs. 10 lakh):\nUse | Share\nSchool Maintenance | 30%\nReserved | 33%\nScholarship | 26%\nPayment | 11%\n\nWhat is the total amount (in Rs.) used by the school for the payment?",
    "options": [
      "1,20,000",
      "3,10,000",
      "1,10,000",
      "2,10,000"
    ],
    "correct": 2,
    "answer": "1,10,000",
    "solution": "Payment = 11% of Rs. 10,00,000\n= Rs. 1,10,000",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 569,
    "question": "Data — Sales of books (in thousands) from six branches of a publishing company:\nBranch | 2018 | 2019\n1 | 80 | 105\n2 | 75 | 65\n3 | 95 | 110\n4 | 85 | 95\n5 | 75 | 95\n6 | 70 | 80\n\nTotal sales of 6th branch for both the years is what percentage of the total sales of 3rd branch for both the years? (rounded off to two decimal places)",
    "options": [
      "73.17%",
      "65.29%",
      "68.25%",
      "62.23%"
    ],
    "correct": 0,
    "answer": "73.17%",
    "solution": "Branch 6 total = 70 + 80 = 150\nBranch 3 total = 95 + 110 = 205\nPercentage = 150/205 × 100 ≈ 73.17%",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "Data — Wheat imports (in thousand tonnes):\nYear | Imports\n1970 | 3465\n1971 | 1600\n1973 | 4400\n1974 | 6000\n1975 | 5200\n1976 | 2700\n1977 | 3600\n\nThe imports in 1977 were approximately how many times that of the year 1976?",
    "options": [
      "1.11",
      "1.22",
      "1.33",
      "1.44"
    ],
    "correct": 2,
    "answer": "1.33",
    "solution": "Ratio = 3600 ÷ 2700\n= 4/3 ≈ 1.33",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 571,
    "question": "Data — Appeared students of class 12 by section (total appeared = 1800; shown as degrees of a pie chart):\nSection | Degrees\nA | 42°\nB | 50°\nC | 100°\nD | 110°\nE | 58°\n\nFind the difference between the number of students who appeared for the exam in sections A and B.",
    "options": [
      "60",
      "30",
      "50",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Difference in angle = 50° − 42° = 8°\nStudents = 8/360 × 1800 = 40",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "Data — Monthly income of 100 families of a locality:\nMonthly income range (in ₹) | Number of families\nIncome more than ₹10,000 | 100\nIncome more than ₹13,000 | 85\nIncome more than ₹16,000 | 69\nIncome more than ₹19,000 | 50\nIncome more than ₹22,000 | 33\nIncome more than ₹25,000 | 15\n\nThe number of families having income range (in ₹) 19000 − 22000 is:",
    "options": [
      "17",
      "19",
      "22",
      "24"
    ],
    "correct": 0,
    "answer": "17",
    "solution": "Families above ₹19,000 = 50\nFamilies above ₹22,000 = 33\nIn the range 19000–22000 = 50 − 33 = 17",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "Data — Distribution of female employees of a company in five districts (total = 136000):\nDistrict | Share\nA | 22%\nB | 20%\nC | 30%\nD | 15%\nE | 13%\n\nWhat is the total number of female employees working in a company in district C and district D?",
    "options": [
      "61200",
      "62000",
      "62290",
      "61000"
    ],
    "correct": 0,
    "answer": "61200",
    "solution": "C + D = 30% + 15% = 45%\n45% of 136000 = 61200",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 574,
    "question": "Data — Population below poverty line and male : female proportion in four states:\nState | % below poverty line | Males : Females (below) | Males : Females (above)\nA | 10% | 2 : 3 | 4 : 5\nB | 25% | 3 : 5 | 3 : 2\nC | 28% | 1 : 4 | 5 : 3\nD | 38% | 7 : 1 | 7 : 4\n\nIf the total population of State B is 7,200, then what is the number of females below poverty line in that state?",
    "options": [
      "1,025",
      "1,125",
      "1,075",
      "1,250"
    ],
    "correct": 1,
    "answer": "1,125",
    "solution": "Below poverty line in B = 25% of 7200 = 1800\nFemales = 5/8 × 1800 = 1125",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 575,
    "question": "Data — Expenditure of a company (in thousand rupees) per annum:\nYear | Salary | Transport | Interest | Tax\n2018 | 200 | 90 | 3 | 80\n2019 | 250 | 100 | 2.5 | 100\n2020 | 300 | 120 | 3 | 70\n2021 | 350 | 130 | 3.5 | 80\n\nWhat is the average amount of salary per year, which the company has to pay during these four years?",
    "options": [
      "₹2,80,000",
      "₹3,00,000",
      "₹2,00,000",
      "₹2,75,000"
    ],
    "correct": 3,
    "answer": "₹2,75,000",
    "solution": "Total salary = 200 + 250 + 300 + 350 = 1100 thousand\nAverage = 1100 ÷ 4 = 275 thousand = ₹2,75,000",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 576,
    "question": "Data — India's FDI (millions of euros):\nYear | FDI\n1992 | 5.7\n1993 | 10.15\n1994 | 12.16\n1995 | 10.22\n1996 | 24.23\n1997 | 31.36\n\nWhat was the average of India's FDI over the years 1992 − 1997?",
    "options": [
      "15.2",
      "15.7",
      "15.6",
      "15.5"
    ],
    "correct": 2,
    "answer": "15.6",
    "solution": "Total = 5.7 + 10.15 + 12.16 + 10.22 + 24.23 + 31.36 = 93.82\nAverage = 93.82 ÷ 6 ≈ 15.6",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 577,
    "question": "Data — India's FDI (in millions of Euros):\nYear | FDI\n1992 | 5.7\n1993 | 10.15\n1994 | 12.16\n1995 | 10.22\n1996 | 24.23\n1997 | 31.36\n\nWhat was the average of India's FDI over the years 1992-1995 (rounded off to the nearest integer)?",
    "options": [
      "7",
      "8",
      "10",
      "9"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Sum for 1992-1995 = 5.7 + 10.15 + 12.16 + 10.22 = 38.23.\nAverage = 38.23 ÷ 4 ≈ 9.56 ≈ 10.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 578,
    "question": "Data — Percentage of population below poverty line and male : female proportion below and above poverty line:\nState | % below poverty line | Below line (M : F) | Above line (M : F)\nA | 25% | 7 : 3 | 1 : 5\nB | 13% | 8 : 5 | 1 : 7\nC | 26% | 9 : 4 | 2 : 11\nD | 11% | 4 : 3 | 13 : 4\nE | 17% | 5 : 9 | 3 : 2\n\nIf the population of State B and State C is 6,000 each, then what is the total number of females below poverty line in these two states?",
    "options": [
      "720",
      "780",
      "740",
      "750"
    ],
    "correct": 1,
    "answer": "780",
    "solution": "B: below line = 13% of 6000 = 780; females = 5/13 × 780 = 300.\nC: below line = 26% of 6000 = 1560; females = 4/13 × 1560 = 480.\nTotal = 300 + 480 = 780.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 579,
    "question": "Data — Graduate students enrolled and passed in colleges A to D, 2010-2014:\nCollege | 2010 Enrolled | 2010 Pass | 2011 Enrolled | 2011 Pass | 2012 Enrolled | 2012 Pass | 2013 Enrolled | 2013 Pass | 2014 Enrolled | 2014 Pass\nA | 680 | 620 | 600 | 560 | 720 | 700 | 800 | 760 | 750 | 700\nB | 550 | 530 | 450 | 420 | 600 | 550 | 650 | 620 | 700 | 680\nC | 480 | 450 | 520 | 500 | 580 | 550 | 620 | 600 | 720 | 700\nD | 710 | 650 | 750 | 710 | 680 | 640 | 720 | 690 | 740 | 710\n\nFind the percentage of students who passed from college B for all the years put together to the number of students from college B during all the years (rounded to 2 decimals).",
    "options": [
      "94.92%",
      "94.98%",
      "94.95%",
      "94.96%"
    ],
    "correct": 0,
    "answer": "94.92%",
    "solution": "B enrolled total = 550 + 450 + 600 + 650 + 700 = 2950.\nB passed total = 530 + 420 + 550 + 620 + 680 = 2800.\n2800/2950 × 100 ≈ 94.92%.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 580,
    "question": "Data — Percentage distribution of employees in five departments (total employees: 1200 in 2020, 1600 in 2021):\nYear | Dept 1 | Dept 2 | Dept 3 | Dept 4 | Dept 5\n2020 | 24 | 21 | 20 | 19 | 16\n2021 | 21 | 22 | 18 | 19 | 20\n\nIn which department is the variation in strength of employees maximum in 2021 in comparison to that in 2020?",
    "options": [
      "Department 1",
      "Department 4",
      "Department 5",
      "Department 2"
    ],
    "correct": 2,
    "answer": "Department 5",
    "solution": "2020 counts: 288, 252, 240, 228, 192.\n2021 counts: 336, 352, 288, 304, 320.\nChanges: 48, 100, 48, 76, 128.\nMaximum change is in Department 5.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 581,
    "question": "Data — Share of illiterates in four states in 2021 (total illiterates = 4,50,000):\nState | Share\nA | 22%\nB | 14%\nC | 20%\nD | 44%\n\nWhat is the percentage of the total number of illiterates in A, B and C to the illiterates in D in 2021?",
    "options": [
      "126.78%",
      "127.27%",
      "150.57%",
      "110.24%"
    ],
    "correct": 1,
    "answer": "127.27%",
    "solution": "A + B + C = 22 + 14 + 20 = 56%.\n56/44 × 100 ≈ 127.27%.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "Data — Production of maize by a state (in 1000 tonnes):\nYear | Production\n2017 | 20\n2018 | 35\n2019 | 65\n2020 | 44\n2021 | 50\n\nWhat was the percentage increase in the production of maize in 2019 compared to that in 2017?",
    "options": [
      "220%",
      "225%",
      "230%",
      "200%"
    ],
    "correct": 1,
    "answer": "225%",
    "solution": "Increase = 65 − 20 = 45.\n45/20 × 100 = 225%.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "Data — Wheat imports (in thousand tonnes):\nYear | Imports\n1970 | 3465\n1971 | 1600\n1972 | 2413\n1973 | 4400\n1974 | 6000\n1975 | 5200\n1976 | 2700\n1977 | 3600\n\nThe decrease in imports in 1976 was what percent of the imports in 1975?",
    "options": [
      "48.07%",
      "49%",
      "48%",
      "50%"
    ],
    "correct": 0,
    "answer": "48.07%",
    "solution": "Decrease = 5200 − 2700 = 2500.\n2500/5200 × 100 ≈ 48.07%.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 584,
    "question": "Data — Marks distribution among the students in a class:\nMarks | No. of students\nLess than 10 | 2\nLess than 20 | 5\nLess than 30 | 6\nLess than 40 | 8\nLess than 50 | 10\n\nHow many students scored more than 40 marks?",
    "options": [
      "2",
      "4",
      "5",
      "3"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "All 10 students scored less than 50.\n8 scored less than 40.\nSo 10 − 8 = 2 scored 40 or more.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "Data — Wheat imports (in thousand tonnes):\nYear | Imports\n1970 | 3465\n1971 | 1600\n1972 | 2413\n1973 | 4400\n1974 | 6000\n1975 | 5200\n1976 | 2700\n1977 | 3600\n\nThe imports in 1974 were approximately how many times that of the year 1971?",
    "options": [
      "3.75",
      "3",
      "2.5",
      "3.5"
    ],
    "correct": 0,
    "answer": "3.75",
    "solution": "1974 imports = 6000; 1971 imports = 1600.\n6000 ÷ 1600 = 3.75.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "Data — Number of boys and girls in classes of a school:\nClass | Boys | Girls\nVII | 65 | 58\nVIII | 59 | 57\nIX | 60 | 62\nX | 61 | 59\n\nWhich class has the maximum number of students?",
    "options": [
      "Class VII",
      "Class IX",
      "Class X",
      "Class VIII"
    ],
    "correct": 0,
    "answer": "Class VII",
    "solution": "Totals: VII = 123, VIII = 116, IX = 122, X = 120.\nClass VII has the most students.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 587,
    "question": "Data — sources of the school's entire fund of Rs. 10 lakh:\nSource | Share\nNGO's | 38%\nDonation | 35%\nInternal sources | 15%\nGovernment agencies | 12%\n\nWhat amount (in Rs.) of the fund is acquired by the school from internal sources?",
    "options": [
      "1,45,000",
      "1,50,000",
      "1,32,000",
      "1,60,000"
    ],
    "correct": 1,
    "answer": "1,50,000",
    "solution": "Internal sources = 15% of 10,00,000\n= Rs. 1,50,000",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "Data — delivery partners (in thousands) who joined five companies:\nYear | Emazon | Clipkart | Twiggy | Tomato | Pyntra\n2016 | 2.4 | 4.5 | 1.2 | 0.9 | 4.2\n2017 | 1.8 | 5.4 | 1.5 | 1.2 | 5.6\n2018 | 3.2 | 7.2 | 2.4 | 2.1 | 6.3\n2019 | 3.9 | 5.6 | 2.8 | 2.7 | 6.5\n2020 | 4.2 | 6.4 | 3.2 | 3.3 | 7.0\n2021 | 5.0 | 7.2 | 3.6 | 3.6 | 7.2\n\nFind the ratio of the number of delivery partners who joined Clipkart (in 2019 and 2020) to the number of delivery partners who joined Tomato (in 2019 and 2020).",
    "options": [
      "4 : 3",
      "3 : 2",
      "1 : 2",
      "2 : 1"
    ],
    "correct": 3,
    "answer": "2 : 1",
    "solution": "Clipkart: 5.6 + 6.4 = 12.0\nTomato: 2.7 + 3.3 = 6.0\nRatio = 12 : 6 = 2 : 1",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 589,
    "question": "Data — distribution of Ramesh's monthly expenditure:\nItem | Share\nHousing | 25%\nEducation | 30%\nTransportation | 10%\nFood | 20%\nEntertainment | 15%\n\nIf the monthly income of Ramesh is ₹45,000, then find his total monthly expenditure (in ₹) on housing and transportation.",
    "options": [
      "16,800",
      "15,750",
      "11,250",
      "13,500"
    ],
    "correct": 1,
    "answer": "15,750",
    "solution": "Housing + transportation = 25% + 10% = 35%\n35% of 45000 = ₹15,750",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "Data — class 12 students by section (appeared: pie angles of 1800 total; passed: % of 800 total):\nSection | Appeared (angle) | Passed (%)\nA | 42° | 20%\nB | 50° | 30%\nC | 100° | 25%\nD | 110° | 15%\nE | 58° | 10%\n\nHow many students failed in Section C?",
    "options": [
      "250",
      "200",
      "300",
      "400"
    ],
    "correct": 2,
    "answer": "300",
    "solution": "Appeared in C = 1800 × 100/360 = 500\nPassed in C = 25% of 800 = 200\nFailed = 500 − 200 = 300",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 591,
    "question": "Data — annual income of 5 schools (in lakh rupees):\nSource | P | Q | R | S | T\nDonation | 140 | 250 | 200 | 300 | 220\nTuition fees | 280 | 310 | 340 | 200 | 200\nGrants | 110 | 110 | 120 | 125 | 130\nExam fees | 102 | 104 | 110 | 120 | 130\nMisc | 160 | 180 | 190 | 200 | 250\n\nWhich school has the highest percentage of income from donations out of its total income?",
    "options": [
      "Q",
      "P",
      "S",
      "R"
    ],
    "correct": 2,
    "answer": "S",
    "solution": "Totals: P 792, Q 954, R 960, S 945, T 930\nDonation share: P 17.7%, Q 26.2%, R 20.8%, S 31.7%, T 23.7%\nHighest is S",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 592,
    "question": "Data — production of three products by three companies:\nProduct | Company 1 | Company 2 | Company 3\nA | 25 | 35 | 10\nB | 30 | 15 | 20\nC | 20 | 20 | 40\n\nWhich of the following gives maximum production of a product by any company?",
    "options": [
      "Product C, Company 3",
      "Product B, Company 1",
      "Product A, Company 3",
      "Product A, Company 2"
    ],
    "correct": 0,
    "answer": "Product C, Company 3",
    "solution": "The largest entry in the table is 40\nIt belongs to Product C, Company 3",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "Data — laptops (Dell and HP) sold by six stores in March; total = 11200:\nStore | Share of total | Dell : HP\nA | 18% | 5 : 4\nB | 26% | 7 : 6\nC | 20% | 1 : 4\nD | 12% | 11 : 10\nE | 14% | 4 : 3\nF | 10% | 3 : 1\n\nThe number of Dell laptops sold by store B is what per cent more than that of HP laptops sold by stores E and F? (correct to two decimal places)",
    "options": [
      "70.43%",
      "27.64%",
      "57.64%",
      "64.70%"
    ],
    "correct": 3,
    "answer": "64.70%",
    "solution": "B total = 26% of 11200 = 2912; Dell = 2912 × 7/13 = 1568\nE total = 1568; HP = 1568 × 3/7 = 672\nF total = 1120; HP = 1120 × 1/4 = 280\nHP in E + F = 952\n(1568 − 952)/952 × 100 ≈ 64.70%",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 594,
    "question": "Data — number of students by state/UT, 1994 to 1998:\nState / Year | 1994 | 1995 | 1996 | 1997 | 1998\nMaharashtra | 723 | 840 | 900 | 920 | 925\nKerala | 1035 | 940 | 1200 | 1400 | 1500\nKarnataka | 750 | 600 | 830 | 575 | 900\nWest Bengal | 500 | 550 | 450 | 600 | 525\nDelhi | 1500 | 1625 | 1700 | 1475 | 1800\nAndhra Pradesh | 800 | 840 | 875 | 925 | 785\nTotal | 5308 | 5395 | 5955 | 5895 | 6435\n\nIn the case of which state/UT was there a continuous increase in the number of students over the given years?",
    "options": [
      "Andhra Pradesh",
      "Maharashtra",
      "Karnataka",
      "West Bengal"
    ],
    "correct": 1,
    "answer": "Maharashtra",
    "solution": "Maharashtra: 723 → 840 → 900 → 920 → 925, rising every year\nAndhra Pradesh falls in 1998; Karnataka and West Bengal rise and fall",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 595,
    "question": "Data — income and expenditure of five companies (in ₹ crore):\nCompany | Income | Expenditure\nA | 148 | 122\nB | 166 | 135\nC | 240 | 186\nD | 220 | 170\nE | 188 | 166\n\nThe profit percentage ((Income − Expenditure)/Expenditure × 100) is highest for the company:",
    "options": [
      "D",
      "E",
      "A",
      "C"
    ],
    "correct": 0,
    "answer": "D",
    "solution": "A: 26/122 ≈ 21.3%; B: 31/135 ≈ 23.0%\nC: 54/186 ≈ 29.0%; D: 50/170 ≈ 29.4%\nE: 22/166 ≈ 13.3%\nHighest is D",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 596,
    "question": "Data — annual agricultural production of an Indian state (pie chart angles; total 12960 tonnes):\nCrop | Angle\nMaize | 95°\nRice | 90°\nSugar | 60°\nWheat | 115°\n\nWhat is the annual production of Maize?",
    "options": [
      "3240 tonnes",
      "4140 tonnes",
      "3420 tonnes",
      "2160 tonnes"
    ],
    "correct": 2,
    "answer": "3420 tonnes",
    "solution": "Maize = (95/360) × 12960\n12960 ÷ 360 = 36, so 36 × 95 = 3420 tonnes",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 597,
    "question": "Data — sales of TVs of different brands (in thousands):\nYear | Brand 1 | Brand 2 | Brand 3 | Brand 4\n2015 | 80 | 150 | 116 | 112\n2016 | 84 | 130 | 108 | 70\n2017 | 98 | 124 | 80 | 110\n2018 | 110 | 100 | 160 | 95\n2019 | 196 | 180 | 159 | 190\n2020 | 124 | 70 | 174 | 54\n2021 | 128 | 90 | 180 | 150\n\nWhich TV brand is the highest sold in the year 2019?",
    "options": [
      "Brand 1",
      "Brand 4",
      "Brand 3",
      "Brand 2"
    ],
    "correct": 0,
    "answer": "Brand 1",
    "solution": "2019 sales: Brand 1 = 196, Brand 2 = 180, Brand 3 = 159, Brand 4 = 190\nHighest is Brand 1",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "Data — Ravi's house renovation spending (total cost ₹2,00,000):\nItem | Share\nWhitewash | 22%\nFurniture | 17%\nAC | 25%\nInterior Decoration | 13%\nElectric items | 15%\nMiscellaneous | 8%\n\nRavi gets a discount of 10% and 8% on the cash payment for Furniture and Electric items, respectively. What is the total amount (in ₹) paid by him for Furniture and Electric items?",
    "options": [
      "56,000",
      "58,200",
      "30,200",
      "28,000"
    ],
    "correct": 1,
    "answer": "58,200",
    "solution": "Furniture = 17% of 200000 = 34,000; after 10% off = 30,600\nElectric items = 15% of 200000 = 30,000; after 8% off = 27,600\nTotal = ₹58,200",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 599,
    "question": "Data — heights of six students:\nName | Height (in cm)\nVanaja | 117\nSailaja | 125\nUma | 133\nSudha | 140\nAmala | 132\nLeela | 121\n\nHow many students are there whose height is between that of Vanaja and Uma?",
    "options": [
      "One",
      "Two",
      "Three",
      "Four"
    ],
    "correct": 2,
    "answer": "Three",
    "solution": "Heights strictly between 117 cm and 133 cm: Sailaja 125, Amala 132, Leela 121\nThat is three students",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 600,
    "question": "Data — number of athletes who participated in a sports event from 4 countries:\nYear | India Male | India Female | England Male | England Female | France Male | France Female | Australia Male | Australia Female\n2016 | 460 | 180 | 740 | 480 | 480 | 280 | 320 | 100\n2017 | 430 | 330 | 630 | 420 | 840 | 120 | 220 | 80\n2018 | 200 | 150 | 400 | 130 | 350 | 160 | 100 | 90\n2019 | 360 | 120 | 550 | 250 | 900 | 600 | 600 | 300\n\nWhat is the ratio of the average number of female athletes who participated from England over all the years together to the average number of female athletes who participated from France over all the years together?",
    "options": [
      "45 : 49",
      "57 : 32",
      "49 : 32",
      "32 : 29"
    ],
    "correct": 3,
    "answer": "32 : 29",
    "solution": "England females = 480 + 420 + 130 + 250 = 1280\nFrance females = 280 + 120 + 160 + 600 = 1160\nSame number of years, so ratio = 1280 : 1160 = 32 : 29",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "Data — runs scored by Team A in the first six overs of a cricket match:\nOver | Runs\nOver 1 | 4\nOver 2 | 15\nOver 3 | 8\nOver 4 | 7\nOver 5 | 10\nOver 6 | 3\n\nThe runs scored by Team A in the 7th over was 5 more than the runs scored by them in the 8th over, but 6 less than the runs scored by them in the 9th over. If the average runs scored per over by Team A in the first nine overs of the match was 9, how many runs did the team score in the 8th over?",
    "options": [
      "5",
      "7",
      "6",
      "8"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "First 6 overs = 4 + 15 + 8 + 7 + 10 + 3 = 47\nNine overs total = 9 × 9 = 81, so overs 7–9 = 34\nLet 8th over = x: 7th = x + 5, 9th = x + 11\n3x + 16 = 34 → x = 6",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 602,
    "question": "Data — total score of 8 batsmen in the year 2022:\nBatsman | A | B | C | D | E | F | G | H\nTotal Score | 1356 | 1301 | 1278 | 1156 | 1380 | 1281 | 1129 | 1365\n\nWho is the second-highest scorer in the year 2022?",
    "options": [
      "E",
      "B",
      "A",
      "H"
    ],
    "correct": 3,
    "answer": "H",
    "solution": "Highest = E with 1380\nNext = H with 1365, then A with 1356\nSecond-highest is H",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 603,
    "question": "Data — cost price and selling price of four articles:\nArticle | Cost price | Selling price\nM | 500 | 400\nN | 700 | 650\nP | 600 | 400\nQ | 900 | 600\n\nWhat is the ratio of average selling price of M and N to the average cost price of P and Q?",
    "options": [
      "19 : 29",
      "10 : 7",
      "7 : 10",
      "31 : 18"
    ],
    "correct": 2,
    "answer": "7 : 10",
    "solution": "Average SP of M and N = (400 + 650) ÷ 2 = 525\nAverage CP of P and Q = (600 + 900) ÷ 2 = 750\nRatio = 525 : 750 = 7 : 10",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 604,
    "question": "Data — expenditure of two companies L and M in different years:\nYear | L | M\nY1 | 500 | 1100\nY2 | 400 | 800\nY3 | 700 | 600\nY4 | 300 | 400\nY5 | 900 | 300\n\nWhich of the following statement is correct?\nI. The expenditure of company L in Y2 is 33.33 percent of the expenditure of M in year Y3.\nII. The expenditure of company M in year Y5 is 100 percent of the expenditure of L in year Y4.",
    "options": [
      "Both I and II",
      "Neither I nor II",
      "Only II",
      "Only I"
    ],
    "correct": 2,
    "answer": "Only II",
    "solution": "I: 400/600 × 100 = 66.67%, so I is false\nII: 300/300 × 100 = 100%, so II is true\nOnly II is correct",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 605,
    "question": "Data — expenditure (in Rs.) of a family from 2020 to 2022:\nItems | Year 2020 | Year 2021 | Year 2022\nFood | 98000 | 76500 | 70000\nTransportation | 20000 | 22000 | 18000\nFees | 100000 | 115000 | 120000\nInterest on loans | 86000 | 96000 | 100000\n\nWhat is the average amount of expenses on interest on loans in this period of time?",
    "options": [
      "Rs.94,000",
      "Rs.90,000",
      "Rs.96,000",
      "Rs.1,00,000"
    ],
    "correct": 0,
    "answer": "Rs.94,000",
    "solution": "Total = 86000 + 96000 + 100000 = 282000\nAverage = 282000 ÷ 3 = Rs. 94,000",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 606,
    "question": "Data — expenditure of two companies A and B in different years:\nYear | A | B\nY1 | 800 | 2000\nY2 | 600 | 1400\nY3 | 1200 | 1000\nY4 | 400 | 600\nY5 | 1600 | 400\n\nT1 = The average expenditure of company A and B in year Y1.\nT2 = The average expenditure of company A and B in year Y5.\nWhat is the value of (T1 − T2)?",
    "options": [
      "200",
      "600",
      "400",
      "500"
    ],
    "correct": 2,
    "answer": "400",
    "solution": "T1 = (800 + 2000) ÷ 2 = 1400\nT2 = (1600 + 400) ÷ 2 = 1000\nT1 − T2 = 400",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "Data — number of toys manufactured by ABC Pvt Ltd. in 3 consecutive years:\nToy | 2016 | 2017 | 2018\nBicycle | 1500 | 2000 | 2500\nTrain | 1600 | 1800 | 2000\nCar | 1800 | 1600 | 2600\nBus | 2000 | 1600 | 3000\n\nWhat is the ratio between the sum of cars and trains manufactured in 2017 and 2018 to the total number of buses manufactured in 2016, 2017 and 2018 together?",
    "options": [
      "30 : 41",
      "33 : 40",
      "35 : 41",
      "40 : 33"
    ],
    "correct": 3,
    "answer": "40 : 33",
    "solution": "Cars and trains in 2017–2018 = 1600 + 2600 + 1800 + 2000 = 8000\nBuses in all three years = 2000 + 1600 + 3000 = 6600\nRatio = 8000 : 6600 = 40 : 33",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 608,
    "question": "Data — annual profit percentage earned by a company:\nYear | 2016 | 2017 | 2018 | 2019 | 2020\nProfit % | 45 | 70 | 60 | 40 | 55\n\nWhat is the average profit percent earned by the company during the years 2016 to 2020?",
    "options": [
      "55%",
      "44%",
      "48%",
      "54%"
    ],
    "correct": 3,
    "answer": "54%",
    "solution": "Sum = 45 + 70 + 60 + 40 + 55 = 270\nAverage = 270 ÷ 5 = 54%",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 609,
    "question": "Data — number of male and female teachers in 5 schools:\nSchool | Male teachers | Female teachers\nL | 160 | 180\nM | 180 | 170\nN | 170 | 120\nP | 150 | 110\nQ | 130 | 130\n\nWhich of the following statement is correct?\nI. The number of male teachers in school L is 135.44 percent of the number of female teachers in school P.\nII. The ratio of number of female teachers in M and N together to the number of male teachers in N and P together is 29 : 32.",
    "options": [
      "Only II",
      "Neither I nor II",
      "Both I and II",
      "Only I"
    ],
    "correct": 0,
    "answer": "Only II",
    "solution": "I: 160/110 × 100 = 145.45%, so I is false\nII: (170 + 120) : (170 + 150) = 290 : 320 = 29 : 32, so II is true\nOnly II is correct",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 610,
    "question": "Data — cost price and profit of 6 articles:\nArticle | Cost price | Profit\nD | 700 | 200\nE | 600 | 150\nF | 400 | 300\nG | 500 | 400\nH | 300 | 250\nI | 800 | 350\n\nWhich of the following statement is NOT correct?\nI. The profit of D, E and F is 30.63 percent of the cost price of G, H and I.\nII. The ratio of total cost price to the total profit is 1 : 2.",
    "options": [
      "Both I and II",
      "Only II",
      "Only I",
      "Neither I nor II"
    ],
    "correct": 0,
    "answer": "Both I and II",
    "solution": "I: profit of D, E, F = 650; CP of G, H, I = 1600 → 650/1600 = 40.625%, so I is wrong\nII: total CP = 3300, total profit = 1650 → ratio 2 : 1, so II is wrong\nBoth statements are not correct",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 611,
    "question": "Data — distribution (in kg) of sugar, suji and wheat sold by four shops on 1 September 2021:\nShop | Sugar | Suji | Wheat\nShop 1 | 12.5 | 11 | 16.5\nShop 2 | 15.3 | 14.7 | 30\nShop 3 | 20 | 16 | 24\nShop 4 | 32.2 | 28.3 | 19.5\n\nThe total quantity of wheat sold by shop 1, shop 3 and shop 4 is what percentage of the total sugar sold by all 4 shops?",
    "options": [
      "65%",
      "68%",
      "75%",
      "72%"
    ],
    "correct": 2,
    "answer": "75%",
    "solution": "Wheat (shops 1, 3, 4) = 16.5 + 24 + 19.5 = 60\nSugar (all shops) = 12.5 + 15.3 + 20 + 32.2 = 80\n60/80 × 100 = 75%",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "Data — salary of 6 employees of a company:\nEmployee | L | M | N | O | P | Q\nSalary | 350 | 800 | 500 | 400 | 600 | 450\n\nWhat is the ratio of the combined salary of L and M to the combined salary of P and Q?",
    "options": [
      "23 : 19",
      "4 : 23",
      "17 : 18",
      "23 : 21"
    ],
    "correct": 3,
    "answer": "23 : 21",
    "solution": "L + M = 350 + 800 = 1150\nP + Q = 600 + 450 = 1050\nRatio = 1150 : 1050 = 23 : 21",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "Data — number of male and female teachers in 5 schools:\nSchool | Male teachers | Female teachers\nA | 120 | 160\nB | 160 | 140\nC | 140 | 40\nD | 100 | 20\nE | 60 | 60\n\nK1 = Total number of male teachers in all 5 schools.\nK2 = Total number of female teachers in all 5 schools.\nWhat is the value of (K1 − K2)?",
    "options": [
      "160",
      "200",
      "140",
      "180"
    ],
    "correct": 0,
    "answer": "160",
    "solution": "K1 = 120 + 160 + 140 + 100 + 60 = 580\nK2 = 160 + 140 + 40 + 20 + 60 = 420\nK1 − K2 = 160",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 614,
    "question": "Data — cost price and profit of 6 articles:\nArticle | Cost price | Profit\nA | 750 | 250\nB | 650 | 200\nC | 450 | 350\nD | 550 | 450\nE | 350 | 300\nF | 850 | 400\n\nSelling price = Cost price + Profit\nP1 = Difference between the total cost price and the total profit.\nP2 = Difference between the total cost price of A and B and the total selling price of E and F.\nWhat is the value of (P1 − P2)?",
    "options": [
      "1150",
      "1360",
      "1650",
      "1050"
    ],
    "correct": 0,
    "answer": "1150",
    "solution": "Total CP = 3600, total profit = 1950 → P1 = 1650\nCP of A + B = 1400; SP of E + F = 650 + 1250 = 1900 → P2 = 500\nP1 − P2 = 1150",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 615,
    "question": "Data — population of two states P and Q over 5 years:\nYear | P | Q\nJ | 400 | 700\nK | 600 | 500\nL | 450 | 350\nM | 300 | 250\nN | 200 | 400\n\nBy what percent is the population of P in years M and N together less than the population of Q in years K and L together?",
    "options": [
      "70 percent",
      "90 percent",
      "31.56 percent",
      "41.17 percent"
    ],
    "correct": 3,
    "answer": "41.17 percent",
    "solution": "P in M and N = 300 + 200 = 500\nQ in K and L = 500 + 350 = 850\nLess by (850 − 500)/850 × 100 = 41.17%",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 616,
    "question": "Data — number of patients visiting a hospital on different days of the week:\nDay | Number of patients\nMonday | 146\nWednesday | 138\nThursday | 152\nFriday | 228\n\nFind the ratio of the total number of patients on Monday and Wednesday to the number of patients on Thursday.",
    "options": [
      "82 : 79",
      "28 : 17",
      "81 : 52",
      "71 : 38"
    ],
    "correct": 3,
    "answer": "71 : 38",
    "solution": "Monday + Wednesday = 146 + 138 = 284\nRatio = 284 : 152 = 71 : 38",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "Data — sales of books (in thousand) from 5 branches of a company:\nBranch | 2020 | 2021\nA | 117 | 97\nB | 113 | 87\nC | 83 | 99\nD | 65 | 74\nE | 107 | 101\n\nThe average sales of branches C, D and E in 2021 is what percentage of the average sales of branches A, B and C in 2020?",
    "options": [
      "110.6 %",
      "87.53 %",
      "97.5 %",
      "122.4%"
    ],
    "correct": 1,
    "answer": "87.53 %",
    "solution": "2021 C + D + E = 99 + 74 + 101 = 274\n2020 A + B + C = 117 + 113 + 83 = 313\nBoth averages are over 3 branches: 274/313 × 100 ≈ 87.53%",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 618,
    "question": "Data — Modes of transport used by employees in a university (pie chart):\nMode | Share\nTrain | 36%\nBus | 20%\nCar | 21%\nTwo wheeler | 15%\nMetro | 8%\n\nThe number of employees who use the bus if there are total of 150 employees is:",
    "options": [
      "25",
      "20",
      "18",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "Bus users = 20% of 150\n= 0.2 × 150 = 30",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 619,
    "question": "Data — Percentage-wise distribution of 600 teachers in six subjects in a school (male : female = 3 : 1):\nSubject | Share\nEnglish | 20%\nSanskrit | 10%\nHindi | 10%\nMathematics | 20%\nBiology | 20%\nSocial Studies | 20%\n\nFind the total number of teachers in Mathematics, Biology and Social Studies.",
    "options": [
      "320",
      "420",
      "360",
      "400"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "Mathematics + Biology + Social Studies = 20% + 20% + 20% = 60%\n60% of 600 = 360",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 620,
    "question": "Data — Students from universities A, B, C: Applied (App), Qualified (Qual), Selected (Sel) in competitive examinations:\nYear | A App | A Qual | A Sel | B App | B Qual | B Sel | C App | C Qual | C Sel\n2016 | 6500 | 1000 | 190 | 7500 | 720 | 182 | 6800 | 900 | 178\n2017 | 5000 | 450 | 148 | 8400 | 900 | 114 | 5500 | 830 | 185\n2018 | 8000 | 1200 | 128 | 6500 | 600 | 128 | 6000 | 500 | 148\n2019 | 10000 | 1800 | 190 | 7200 | 1000 | 155 | 7500 | 750 | 154\n2020 | 8500 | 1500 | 170 | 9000 | 1200 | 110 | 9000 | 1000 | 180\n\nThe percentage of students qualified over the applied number of students, from University B, is highest in the year:",
    "options": [
      "2016",
      "2020",
      "2018",
      "2019"
    ],
    "correct": 3,
    "answer": "2019",
    "solution": "University B, Qual/App:\n2016: 720/7500 = 9.6%, 2017: 900/8400 ≈ 10.7%, 2018: 600/6500 ≈ 9.2%\n2019: 1000/7200 ≈ 13.9%, 2020: 1200/9000 ≈ 13.3%\nHighest is 2019",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 621,
    "question": "Data — Percentage of money spent by a family on various items during 2000:\nItem | Share\nSavings | 18%\nFood | 20%\nClothing | 10%\nHousing | 15%\nEducation | 12%\nTransport | 10%\nOthers | 15%\n\nThe ratio of the total amount of money spent on housing to that spent on education was:",
    "options": [
      "2 : 5",
      "5 : 4",
      "4 : 5",
      "5 : 2"
    ],
    "correct": 1,
    "answer": "5 : 4",
    "solution": "Housing : Education = 15 : 12\n= 5 : 4",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 622,
    "question": "Data — Production of cookers (in thousands) by four plants of a company:\nYear | Plant 1 | Plant 2 | Plant 3 | Plant 4\n2018 | 35 | 25 | 40 | 45\n2019 | 43 | 44 | 44 | 40\n2020 | 48 | 39 | 36 | 30\n2021 | 32 | 40 | 35 | 48\n2022 | 42 | 44 | 30 | 42\n\nWhich plant had the maximum average production in these five years?",
    "options": [
      "Plant 3",
      "Plant 4",
      "Plant 2",
      "Plant 1"
    ],
    "correct": 1,
    "answer": "Plant 4",
    "solution": "Five-year totals: Plant 1 = 200, Plant 2 = 192, Plant 3 = 185, Plant 4 = 205\nHighest total means highest average: Plant 4",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 623,
    "question": "Data — Observed ages of various boys:\nAge in years | Number of boys\n5 | 8\n6 | 3\n7 | 7\n8 | 2\n9 | 20\n\nCalculate the mean age of the boys.",
    "options": [
      "6.57",
      "9.57",
      "7.57",
      "8.57"
    ],
    "correct": 2,
    "answer": "7.57",
    "solution": "Σfx = 40 + 18 + 49 + 16 + 180 = 303\nΣf = 40\nMean = 303/40 ≈ 7.57 years",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 624,
    "question": "Data — Distribution of respondents' level of IQ:\nIQ | Percent\nExtremely High | 3.4\nHigh | 12.6\nModerate | 67.1\nLow | 13.0\nVery Low | 3.9\n\nThe ratio of the number of respondents lies in high to the number of respondents lies in low is (if the total number of respondents is 208):",
    "options": [
      "63 : 65",
      "45 : 31",
      "27 : 26",
      "53 : 44"
    ],
    "correct": 0,
    "answer": "63 : 65",
    "solution": "The total cancels in a ratio\nHigh : Low = 12.6 : 13.0 = 126 : 130\n= 63 : 65",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 625,
    "question": "Data — Production of bikes by a company during the second half of 2021:\nType | July | August | September | October | November | December\nP | 58 | 38 | 56 | 15 | 45 | 33\nQ | 89 | 46 | 45 | 26 | 36 | 40\nR | 54 | 64 | 76 | 80 | 54 | 41\nS | 72 | 53 | 65 | 37 | 21 | 44\n\nIn which month was the production of all types of bikes the lowest?",
    "options": [
      "September",
      "December",
      "November",
      "October"
    ],
    "correct": 2,
    "answer": "November",
    "solution": "Monthly totals: Sep = 242, Oct = 158, Nov = 156, Dec = 158 (Jul = 273, Aug = 201)\nLowest is November with 156",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 626,
    "question": "Data — Laptops (Dell and HP) sold by six stores in March (total 11200), share of total and Dell : HP ratio:\nStore | Share | Dell : HP\nA | 18% | 5 : 4\nB | 26% | 7 : 6\nC | 20% | 1 : 4\nD | 12% | 11 : 10\nE | 14% | 4 : 3\nF | 10% | 3 : 1\n\nWhat is the average of Dell laptops sold by stores A, C, D and E together?",
    "options": [
      "896",
      "280",
      "792",
      "448"
    ],
    "correct": 2,
    "answer": "792",
    "solution": "A: 2016 × 5/9 = 1120; C: 2240 × 1/5 = 448\nD: 1344 × 11/21 = 704; E: 1568 × 4/7 = 896\nTotal = 3168, average = 3168/4 = 792",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 627,
    "question": "Data — Boys and girls enrolled for different games in an academy:\nYear | Basketball Boys | Basketball Girls | Football Boys | Football Girls | Cricket Boys | Cricket Girls\n2018 | 46 | 34 | 42 | 37 | 45 | 35\n2019 | 40 | 41 | 44 | 38 | 42 | 32\n2020 | 43 | 40 | 40 | 32 | 44 | 38\n2021 | 37 | 44 | 43 | 25 | 34 | 28\n2022 | 34 | 41 | 41 | 32 | 41 | 39\n\nWhich game has the maximum enrollment and during which year?",
    "options": [
      "Cricket in 2020",
      "Basketball in 2019",
      "Football in 2019",
      "Basketball in 2020"
    ],
    "correct": 3,
    "answer": "Basketball in 2020",
    "solution": "Basketball totals: 80, 81, 83, 81, 75\nFootball totals: 79, 82, 72, 68, 73; Cricket totals: 80, 74, 82, 62, 80\nMaximum is 83: Basketball in 2020",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 628,
    "question": "Data — Demand and production of five companies:\nCompany | Demand | Production\nA | 3000 | 1500\nB | 600 | 1800\nC | 2500 | 1000\nD | 1200 | 2700\nE | 3300 | 2200\n\nThe demand for company B is approximately what per cent of the demand for company C?",
    "options": [
      "25%",
      "23%",
      "20%",
      "24%"
    ],
    "correct": 3,
    "answer": "24%",
    "solution": "Demand B = 600, demand C = 2500\n600/2500 × 100 = 24%",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 629,
    "question": "Data — Marks obtained by two students A and B in 6 subjects:\nSubject | A | B\nD | 100 | 70\nE | 120 | 180\nF | 160 | 170\nG | 140 | 110\nH | 60 | 130\nI | 150 | 80\n\nThe marks obtained by A in all the subjects is what percent of the marks obtained by B in all the subjects?",
    "options": [
      "82.16 percent",
      "92.44 percent",
      "98.64 percent",
      "86.32 percent"
    ],
    "correct": 2,
    "answer": "98.64 percent",
    "solution": "Total of A = 100 + 120 + 160 + 140 + 60 + 150 = 730\nTotal of B = 70 + 180 + 170 + 110 + 130 + 80 = 740\n730/740 × 100 ≈ 98.64%",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 630,
    "question": "Data — Sales of two companies C1 and C2 in 5 years:\nYear | C1 | C2\nY1 | 200 | 1000\nY2 | 400 | 700\nY3 | 600 | 800\nY4 | 500 | 200\nY5 | 300 | 100\n\nJ1 = The average sale of company C1 in year Y1, Y2 and Y3.\nJ2 = The difference between total sale of company C1 and C2 in all the 5 years.\nWhat is the value of (J2/J1)?",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "J1 = (200 + 400 + 600)/3 = 400\nTotal C1 = 2000, total C2 = 2800, so J2 = 800\nJ2/J1 = 800/400 = 2",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 631,
    "question": "Data — Salary of 6 employees of a company:\nEmployee | Salary\nP | 200\nQ | 650\nR | 350\nS | 250\nT | 450\nU | 300\n\nWhat is the total salary of all the employees?",
    "options": [
      "1800",
      "2400",
      "1600",
      "2200"
    ],
    "correct": 3,
    "answer": "2200",
    "solution": "Total = 200 + 650 + 350 + 250 + 450 + 300\n= 2200",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "Data — Expenditure of a family during a certain year (total Rs. 3,00,000):\nItem | Share\nSavings | 20%\nTransport | 10%\nClothing | 10%\nFood | 10%\nEducation | 25%\nOthers | 15%\nHousing | 10%\n\nOn which of the following items, amount spent together is equal to Rs. 1,50,000?",
    "options": [
      "Education, Others, Savings",
      "Transport, Others, Education",
      "Savings, Housing, Education",
      "Savings, Clothing, Education"
    ],
    "correct": 1,
    "answer": "Transport, Others, Education",
    "solution": "Rs. 1,50,000 is 50% of Rs. 3,00,000\nTransport + Others + Education = 10% + 15% + 25% = 50%\nThe other options give 60%, 55% and 55%",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "Data — sales of bikes and cars by five companies:\nCompany | Bikes | Cars\nJ | 50 | 300\nK | 25 | 75\nL | 125 | 175\nM | 150 | 250\nN | 200 | 200\n\nP1 = total sales of bikes of all 5 companies.\nP2 = total sales of cars of all 5 companies.\nWhat is the value of (P2 − P1)?",
    "options": [
      "400",
      "450",
      "550",
      "350"
    ],
    "correct": 1,
    "answer": "450",
    "solution": "P1 = 50 + 25 + 125 + 150 + 200 = 550\nP2 = 300 + 75 + 175 + 250 + 200 = 1000\nP2 − P1 = 450",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 634,
    "question": "Data — share of sales of different vegetables at a shop in one day:\nVegetable | Share of sales\nPotato | 25%\nTomato | 40%\nLady finger | 15%\nCabbage | 10%\nBottle gourd | 5%\nRidge gourd | 4%\nPumpkin | 1%\n\nIf a total of 1000 kg of vegetables was sold in a day, what is the quantity (in kg) of tomatoes sold?",
    "options": [
      "150",
      "100",
      "400",
      "250"
    ],
    "correct": 2,
    "answer": "400",
    "solution": "Tomato share = 40%\n40% of 1000 kg = 400 kg",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 635,
    "question": "Data — number of pencils sold by two shopkeepers A and B in 5 months:\nMonth | A | B\nP | 150 | 105\nQ | 140 | 110\nR | 120 | 160\nS | 115 | 130\nT | 105 | 125\n\nWhich of the following statements is correct?\nI. The total number of pencils sold by A in P and Q is 31.72 percent more than the total number of pencils sold by B in S and T.\nII. The total number of pencils sold by B in Q and R is 105.88% of the total number of pencils sold by A in P and T.",
    "options": [
      "Only I",
      "Both I and II",
      "Neither I nor II",
      "Only II"
    ],
    "correct": 3,
    "answer": "Only II",
    "solution": "I: A in P, Q = 290; B in S, T = 255\n290/255 = 1.137, i.e. 13.7% more, so I is false\nII: B in Q, R = 270; A in P, T = 255\n270/255 × 100 = 105.88%, so II is true",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 636,
    "question": "Data — cost price and selling price of four articles:\nArticle | Cost price | Selling price\nL | 600 | 500\nM | 800 | 750\nN | 700 | 500\nO | 1000 | 700\n\nLoss = cost price − selling price.\nWhich of the following orders of loss is correct?",
    "options": [
      "O > N > L > M",
      "O > L > N > M",
      "N > O > L > M",
      "O > N > M > L"
    ],
    "correct": 0,
    "answer": "O > N > L > M",
    "solution": "Loss: L = 100, M = 50, N = 200, O = 300\nOrder: O > N > L > M",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "Data — sales of tractors by a showroom in different months:\nMonth | Tractors sold\nJune | 1743\nJuly | 2027\nAugust | 3475\nSeptember | 1875\nOctober | 1947\n\nWhat was the approximate percentage decrease in sales from August to September?",
    "options": [
      "33%",
      "55%",
      "46%",
      "51%"
    ],
    "correct": 2,
    "answer": "46%",
    "solution": "Decrease = 3475 − 1875 = 1600\n% decrease = 1600/3475 × 100 ≈ 46%",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "Data — number of girls in 7 schools:\nSchool | Girls\nJ | 450\nK | 1050\nL | 550\nM | 850\nN | 650\nP | 250\nQ | 150\n\nWhat is the total number of girls in all the schools?",
    "options": [
      "3850",
      "3950",
      "3750",
      "3620"
    ],
    "correct": 1,
    "answer": "3950",
    "solution": "450 + 1050 + 550 + 850 + 650 + 250 + 150\n= 3950",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 639,
    "question": "Data — sales of two companies J and K over 5 years:\nYear | J | K\nD | 400 | 1200\nE | 600 | 900\nF | 800 | 1000\nG | 700 | 400\nH | 500 | 300\n\nP1 = difference between the average sales of J in years D and E and the average sales of K in years G and H.\nP2 = average sales of K over all the years.\nWhat is the value of (P2 − P1)?",
    "options": [
      "610",
      "760",
      "670",
      "520"
    ],
    "correct": 0,
    "answer": "610",
    "solution": "Average of J in D, E = (400 + 600)/2 = 500\nAverage of K in G, H = (400 + 300)/2 = 350\nP1 = 150\nP2 = (1200 + 900 + 1000 + 400 + 300)/5 = 760\nP2 − P1 = 610",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 640,
    "question": "Data — savings and expenditure of 5 companies:\nCompany | Savings | Expenditure\nP | 150 | 50\nQ | 400 | 200\nR | 300 | 150\nS | 150 | 100\nT | 200 | 500\n\nIncome = expenditure + savings.\nWhat is the average income of all 5 companies?",
    "options": [
      "480",
      "390",
      "440",
      "360"
    ],
    "correct": 2,
    "answer": "440",
    "solution": "Incomes: P 200, Q 600, R 450, S 250, T 700\nTotal = 2200\nAverage = 2200/5 = 440",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 641,
    "question": "Data — marks obtained by two students P and Q in 6 subjects:\nSubject | P | Q\nS1 | 60 | 30\nS2 | 80 | 140\nS3 | 120 | 130\nS4 | 100 | 70\nS5 | 20 | 90\nS6 | 110 | 40\n\nWhich of the following statements is correct?\nI. The average of marks obtained by P in S1 and S2 is 70.\nII. The ratio of marks obtained by Q in S3 to the marks obtained in S4 is 13 : 7.",
    "options": [
      "Only II",
      "Both I and II",
      "Only I",
      "Neither I nor II"
    ],
    "correct": 1,
    "answer": "Both I and II",
    "solution": "I: (60 + 80)/2 = 70, true\nII: Q in S3 : S4 = 130 : 70 = 13 : 7, true\nBoth are correct",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 642,
    "question": "Data — production of rice by two companies A and B in 5 years:\nYear | A | B\nL | 100 | 65\nM | 80 | 70\nN | 60 | 100\nP | 55 | 90\nQ | 50 | 75\n\nJ1 = the average production of rice by A in years L, M and N.\nJ2 = the production of rice by B in years N, P and Q.\nWhat is the value of (J2/J1)?",
    "options": [
      "1.23",
      "3.31",
      "6.53",
      "7.15"
    ],
    "correct": 1,
    "answer": "3.31",
    "solution": "J1 = (100 + 80 + 60)/3 = 80\nJ2 = 100 + 90 + 75 = 265\nJ2/J1 = 265/80 ≈ 3.31",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "Data — marked price and selling price of 7 articles:\nArticle | Marked price | Selling price\nH | 1300 | 700\nI | 900 | 400\nJ | 1100 | 700\nK | 800 | 600\nL | 600 | 500\nM | 700 | 400\nN | 1200 | 400\n\nThe total marked price of all the articles is how much percent more than the total selling price of all the articles?",
    "options": [
      "82.21 percent",
      "58.68 percent",
      "78.37 percent",
      "89.26 percent"
    ],
    "correct": 2,
    "answer": "78.37 percent",
    "solution": "Total MP = 6600\nTotal SP = 3700\n% more = (6600 − 3700)/3700 × 100 ≈ 78.37%",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 644,
    "question": "Data — favourite sport of the students of a school:\nSport | Number of students\nFootball | 122\nHockey | 58\nCricket | 115\nKabaddi | 50\nTennis | 105\n\nWhich sport is the favourite sport of the maximum number of students?",
    "options": [
      "Football",
      "Cricket",
      "Tennis",
      "Hockey"
    ],
    "correct": 0,
    "answer": "Football",
    "solution": "The highest count is 122\nFootball is the favourite of the most students",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "Data — number of patients in four categories in three hospitals:\nCategory | A | B | C\nCategory 1 | 4 | 2 | 2\nCategory 2 | 2 | 5 | 2\nCategory 3 | 3 | 2 | 3\nCategory 4 | 5 | 3 | 5\n\nThe total number of patients in the three hospitals A, B and C, respectively, are:",
    "options": [
      "12, 14, 12",
      "12, 12, 14",
      "14, 12, 12",
      "14, 13, 12"
    ],
    "correct": 2,
    "answer": "14, 12, 12",
    "solution": "A = 4 + 2 + 3 + 5 = 14\nB = 2 + 5 + 2 + 3 = 12\nC = 2 + 2 + 3 + 5 = 12",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "Data — share of sales of an item of a company in 4 quarters:\nQuarter | Share of sales\n1st Qtr | 44%\n2nd Qtr | 28%\n3rd Qtr | 17%\n4th Qtr | 11%\n\nIf the difference in sales of the item in the 3rd quarter and 4th quarter is 36, then the total sale of the 1st quarter is ______.",
    "options": [
      "250",
      "256",
      "264",
      "260"
    ],
    "correct": 2,
    "answer": "264",
    "solution": "17% − 11% = 6% = 36 ⇒ 1% = 6\n1st quarter = 44 × 6 = 264",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 647,
    "question": "Data — students studying different subjects in a college:\nSubject | Number of students | Percentage of girls | Percentage of boys\nHindi | 110 | 60 | 40\nEnglish | 70 | 50 | 50\nPhysics | 50 | 30 | 70\nChemistry | 40 | 80 | 20\nMathematics | 80 | 20 | 80\nComputers | 90 | 40 | 60\n\nWhat is the total number of students in all the subjects?",
    "options": [
      "240",
      "200",
      "420",
      "440"
    ],
    "correct": 3,
    "answer": "440",
    "solution": "110 + 70 + 50 + 40 + 80 + 90\n= 440",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "Data — number of aerated drinks A, B, C, D manufactured (in thousands) by a company:\nYear | A | B | C | D\n2019 | 250 | 200 | 140 | 115\n2020 | 200 | 230 | 170 | 120\n2021 | 260 | 210 | 195 | 135\n2022 | 275 | 175 | 190 | 155\n\nThe manufacturing numbers of which aerated drink saw a continuous decrease from 2020 to 2022?",
    "options": [
      "C",
      "B",
      "D",
      "A"
    ],
    "correct": 1,
    "answer": "B",
    "solution": "B: 230 → 210 → 175, a continuous decrease\nA and D rise; C rises in 2021 before falling",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 649,
    "question": "Data — marks obtained in mathematics and English in four unit tests:\nUnit test | Maths | English\nI | 35 | 40\nII | 25 | 50\nIII | 50 | 45\nIV | 50 | 55\n\nThe difference between the average marks obtained for all unit tests in both subjects is:",
    "options": [
      "7.25",
      "7.50",
      "7.40",
      "7.75"
    ],
    "correct": 1,
    "answer": "7.50",
    "solution": "Maths average = (35 + 25 + 50 + 50)/4 = 40\nEnglish average = (40 + 50 + 45 + 55)/4 = 47.5\nDifference = 7.5",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "Data — break-up of the cost of construction of a house (central angles):\nItem | Angle\nSteel | 64°\nCement | 43°\nLabour | 95°\nOthers | 158°\n\nThe total cost of the construction of the house is ₹3,79,800. What is the amount spent on steel?",
    "options": [
      "₹1,36,728",
      "₹67,520",
      "₹6,75,200",
      "₹67,52,000"
    ],
    "correct": 1,
    "answer": "₹67,520",
    "solution": "Steel = 64/360 × 379800\n= 379800/360 × 64 = 1055 × 64\n= ₹67,520",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 651,
    "question": "Data — Percentage distribution of laptops (Dell and HP) sold by six stores in March (total = 11200):\nStore | A | B | C | D | E | F\nShare (%) | 18 | 26 | 20 | 12 | 14 | 10\nRatio Dell : HP | 5 : 4 | 7 : 6 | 1 : 4 | 11 : 10 | 4 : 3 | 3 : 1\n\nWhat is the central angle corresponding to the total number of laptops (both Dell and HP) sold by store E? (correct to one decimal place)",
    "options": [
      "43.2°",
      "64.8°",
      "50.4°",
      "63.2°"
    ],
    "correct": 2,
    "answer": "50.4°",
    "solution": "Store E has 14% of the total.\nCentral angle = 14% of 360° = 50.4°",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "Data — Aerated drinks manufactured by a company (in thousands):\nYear | A | B | C | D\n2019 | 250 | 200 | 140 | 115\n2020 | 200 | 230 | 170 | 120\n2021 | 260 | 210 | 195 | 135\n2022 | 275 | 175 | 190 | 155\n\nIn which year was the cumulative manufacturing of aerated drinks B and C the highest?",
    "options": [
      "2021",
      "2019",
      "2020",
      "2022"
    ],
    "correct": 0,
    "answer": "2021",
    "solution": "B + C: 2019 = 340, 2020 = 400, 2021 = 405, 2022 = 365\nHighest is 2021",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 653,
    "question": "Data — Number of theses submitted in six months:\nMonth | Apr-21 | May-21 | Jun-21 | Jul-21 | Aug-21 | Sep-21\nTheses | 4673 | 3796 | 4151 | 3844 | 4412 | 6562\n\nThe total submission of thesis in April 21, May 21 and June 21 is what percentage of the total submission of thesis in July 21, August 21 and Sept 21? (Rounded off to two decimal places)",
    "options": [
      "85.17%",
      "79.12%",
      "70.21%",
      "102.34%"
    ],
    "correct": 0,
    "answer": "85.17%",
    "solution": "Apr–Jun = 4673 + 3796 + 4151 = 12620\nJul–Sep = 3844 + 4412 + 6562 = 14818\n12620 ÷ 14818 × 100 = 85.17%",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 654,
    "question": "Data — Heights of boys (cumulative):\nHeight (in cm) | No. of Boys\nLess than 150 | 20\nLess than 155 | 38\nLess than 160 | 52\nLess than 165 | 67\nLess than 170 | 82\nLess than 175 | 98\n\nWhat is the number of boys whose height is less than 170?",
    "options": [
      "67",
      "98",
      "82",
      "52"
    ],
    "correct": 2,
    "answer": "82",
    "solution": "The table is cumulative, so read the row 'Less than 170' directly.\nNumber of boys = 82",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "Data — Percentage distribution of six types of trucks manufactured by a company:\nYear | P | Q | R | S | T | U | Total trucks\n2022 | 30 | 15 | 20 | 10 | 15 | 10 | 3,50,000\n2023 | 40 | 20 | 15 | 10 | 10 | 5 | 3,75,000\n\nHow much more is the actual distribution of Truck Q in the year 2023 as compared to 2022?",
    "options": [
      "23,500",
      "22,500",
      "20,400",
      "19,800"
    ],
    "correct": 1,
    "answer": "22,500",
    "solution": "Q in 2023 = 20% of 375000 = 75000\nQ in 2022 = 15% of 350000 = 52500\nDifference = 22500",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 656,
    "question": "Data — Percentage of expenditure under various heads in book publishing:\nHead | Paper cost | Editing | Printing | Binding | Promotion | Transportation | Retailer's margin | Royalty\nShare (%) | 15 | 7.5 | 12.5 | 10 | 12.5 | 10 | 22.5 | 10\n\nIf the amount spent on printing is ₹1,40,000, which of the options given below does NOT give correct information?",
    "options": [
      "Cost of paper is ₹1,68,000",
      "Cost of editing is ₹84,000",
      "Retailer's margin is ₹2,54,000",
      "Cost of transportation is ₹1,12,000"
    ],
    "correct": 2,
    "answer": "Retailer's margin is ₹2,54,000",
    "solution": "12.5% = 140000, so 1% = 11200\nPaper = 15 × 11200 = 168000; Editing = 7.5 × 11200 = 84000\nTransportation = 10 × 11200 = 112000\nRetailer's margin = 22.5 × 11200 = 252000, not 254000",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 657,
    "question": "Data — Number of calculators sold by two shopkeepers L and M in 5 months:\nMonth | D | E | F | G | H\nL | 350 | 340 | 320 | 315 | 305\nM | 305 | 310 | 360 | 330 | 325\n\nJ1 = The value of average number of calculators sold by L in all the months.\nJ2 = The difference between the total number of calculators sold by L and M.\nWhat is the value of (J2/J1)?",
    "options": [
      "1",
      "326",
      "125",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "Total of L = 350 + 340 + 320 + 315 + 305 = 1630\nTotal of M = 305 + 310 + 360 + 330 + 325 = 1630\nJ2 = 0, so J2/J1 = 0",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 658,
    "question": "Data — Body temperature of a patient every hour in a hospital (in °C):\nTime | 10:00 am | 11:00 am | 12:00 noon | 1:00 pm | 2:00 pm | 3:00 pm\nTemperature | 34.5 | 35 | 38 | 38.5 | 34 | 34\n\nAt what time the body temperature of the patient is the highest?",
    "options": [
      "12 noon",
      "1 pm",
      "10 am",
      "11 am"
    ],
    "correct": 1,
    "answer": "1 pm",
    "solution": "The highest reading is 38.5 °C.\nIt occurs at 1:00 pm.",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 659,
    "question": "Data — Sale of books (in thousand) by five branches of a publishing company:\nBranch | C1 | C2 | C3 | C4 | C5\n2010 | 67 | 79 | 85 | 66 | 83\n2011 | 75 | 91 | 76 | 86 | 72\n\nFind the ratio of total sales in the two years of branch C2 to the total sales in both years of branch C4.",
    "options": [
      "169 : 153",
      "85 : 76",
      "153 : 169",
      "76 : 85"
    ],
    "correct": 1,
    "answer": "85 : 76",
    "solution": "C2 total = 79 + 91 = 170\nC4 total = 66 + 86 = 152\nRatio = 170 : 152 = 85 : 76",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 660,
    "question": "Data — Income and expenditure of a company in five years:\nYear | Y1 | Y2 | Y3 | Y4 | Y5\nIncome | 700 | 500 | 400 | 800 | 300\nExpenditure | 300 | 200 | 300 | 200 | 150\n\nSaving = Income − Expenditure. In which of the year savings are minimum?",
    "options": [
      "Y5",
      "Y4",
      "Y3",
      "Y2"
    ],
    "correct": 2,
    "answer": "Y3",
    "solution": "Savings: Y1 = 400, Y2 = 300, Y3 = 100, Y4 = 600, Y5 = 150\nMinimum is in Y3",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "Data — Expenditure of two companies R and S in different years:\nYear | Y1 | Y2 | Y3 | Y4 | Y5\nR | 600 | 500 | 800 | 400 | 1000\nS | 1200 | 900 | 700 | 500 | 400\n\nWhich of the following statements is NOT correct?\nI. The expenditure of R in year Y1 and Y2 together is (approximately) 81.66 percent of the expenditure of S in year Y3 and Y4 together.\nII. The total expenditure of company S is (approximately) 112.12 percent of the total expenditure of company R.",
    "options": [
      "Both I and II",
      "Only I",
      "Neither I nor II",
      "Only II"
    ],
    "correct": 1,
    "answer": "Only I",
    "solution": "I: R(Y1+Y2) = 1100, S(Y3+Y4) = 1200 → 91.67%, so I is not correct.\nII: S total = 3700, R total = 3300 → 3700/3300 = 112.12%, so II is correct.\nOnly I is not correct.",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 662,
    "question": "Data — Receipts and expenditure of a business firm over 5 years:\nYear | 2016 | 2017 | 2018 | 2019 | 2020\nReceipts | 54 | 64 | 80 | 82 | 93\nExpenditure | 51 | 60 | 75 | 80 | 87\n\nGain = Receipts − Expenditure. In which year did the company gain the minimum amount?",
    "options": [
      "2016",
      "2017",
      "2019",
      "2018"
    ],
    "correct": 2,
    "answer": "2019",
    "solution": "Gains: 2016 = 3, 2017 = 4, 2018 = 5, 2019 = 2, 2020 = 6\nMinimum gain is in 2019",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 663,
    "question": "Data — Income and expenditure of a company in five years:\nYear | C | D | E | F | G\nIncome | 600 | 400 | 300 | 700 | 200\nExpenditure | 200 | 100 | 200 | 100 | 50\n\nSaving = Income − Expenditure. What is the difference between the average income and average saving in year C and D together?",
    "options": [
      "450",
      "250",
      "150",
      "350"
    ],
    "correct": 2,
    "answer": "150",
    "solution": "Average income (C, D) = (600 + 400)/2 = 500\nSavings: C = 400, D = 300 → average = 350\nDifference = 500 − 350 = 150",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 664,
    "question": "Data — Number of students studying in different streams of a college:\nYear | Arts | Science | History | Social Science\n2018 | 65 | 78 | 43 | 24\n2019 | 93 | 69 | 36 | 24\n2020 | 67 | 83 | 25 | 30\n2021 | 75 | 55 | 35 | 15\n2022 | 76 | 65 | 48 | 31\n\nFind the ratio of the average number of students studying science in the given years to the total strength of students studying in the year 2022.",
    "options": [
      "7 : 22",
      "35 : 22",
      "22 : 7",
      "22 : 35"
    ],
    "correct": 0,
    "answer": "7 : 22",
    "solution": "Science total = 78 + 69 + 83 + 55 + 65 = 350, average = 70\n2022 total = 76 + 65 + 48 + 31 = 220\nRatio = 70 : 220 = 7 : 22",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 665,
    "question": "Data — Monthly income range of families staying in an apartment:\nIncome (Rs.) | 10000-15000 | 15001-20000 | 20001-25000 | 25001-30000 | 30001-35000 | 35001-40000 | 40001-45000 | 45001-50000\nNumber of families | 3 | 4 | 8 | 6 | 10 | 10 | 4 | 5\n\nWhat is the difference between the total number of families whose income is more than or equal to 10000 but less than or equal to 25000 and the total number of families whose income is more than 35000 but less than or equal to 50000?",
    "options": [
      "4",
      "3",
      "0",
      "11"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "10000 to 25000: 3 + 4 + 8 = 15\nAbove 35000 up to 50000: 10 + 4 + 5 = 19\nDifference = 19 − 15 = 4",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 666,
    "question": "Data — Number of sharpeners sold by two shopkeepers A and B in 5 months:\nMonth | R | S | T | U | V\nA | 200 | 190 | 170 | 165 | 155\nB | 155 | 160 | 210 | 180 | 175\n\nP1 = The total number of sharpeners sold by A.\nP2 = The total number of sharpeners sold by B.\nWhat is the value of (P1/P2)?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "P1 = 200 + 190 + 170 + 165 + 155 = 880\nP2 = 155 + 160 + 210 + 180 + 175 = 880\nP1/P2 = 1",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 667,
    "question": "Data — Sales of two companies in 5 years:\nYear | A | B | C | D | E\nP | 100 | 200 | 300 | 250 | 150\nQ | 500 | 350 | 400 | 100 | 50\n\nWhich of the following statements is correct?\nI. The ratio of combined sales of P in years A and B to that of combined sales of Q in years D and E is 1 : 2.\nII. The sales of P in year C is 300% of the sales of Q in year D.",
    "options": [
      "Only I",
      "Both I and II",
      "Only II",
      "Neither I nor II"
    ],
    "correct": 2,
    "answer": "Only II",
    "solution": "I: P(A + B) = 300, Q(D + E) = 150 → ratio 2 : 1, so I is wrong.\nII: P in C = 300, Q in D = 100 → 300%, so II is correct.\nOnly II",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 668,
    "question": "Data — Foreign trade by two countries A and B in 5 different years:\nYear | Y1 | Y2 | Y3 | Y4 | Y5\nA | 170 | 150 | 75 | 65 | 35\nB | 45 | 105 | 195 | 175 | 90\n\nJ1 = The total foreign trade by country A in all the 5 years.\nJ2 = The total foreign trade by country B in all the 5 years.\nWhat is the value of (J2 − J1)?",
    "options": [
      "125",
      "115",
      "95",
      "75"
    ],
    "correct": 1,
    "answer": "115",
    "solution": "J1 = 170 + 150 + 75 + 65 + 35 = 495\nJ2 = 45 + 105 + 195 + 175 + 90 = 610\nJ2 − J1 = 115",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 669,
    "question": "Data — GDP of two countries P and Q in five years:\nYear | P | Q\nY1 | 225 | 335\nY2 | 250 | 350\nY3 | 200 | 175\nY4 | 125 | 135\nY5 | 100 | 145\n\nL1 = The total GDP of country P in all the 5 years.\nL2 = The total GDP of country Q in all the 5 years.\nWhat is the value of (L2 − L1)?",
    "options": [
      "180",
      "240",
      "280",
      "160"
    ],
    "correct": 1,
    "answer": "240",
    "solution": "L1 = 225 + 250 + 200 + 125 + 100 = 900\nL2 = 335 + 350 + 175 + 135 + 145 = 1140\nL2 − L1 = 1140 − 900 = 240",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 670,
    "question": "Data — Income and expenditure (in lakh Rs.) of five families in 2021:\nFamily | Income | Expenditure\nA | 25 | 12\nB | 15 | 10\nC | 18 | 10\nD | 28 | 15\nE | 10 | 9\n\nWhat is the savings of families A, C and E together?",
    "options": [
      "Rs.32 lakhs",
      "Rs.30 lakhs",
      "Rs.22 lakhs",
      "Rs.21 lakhs"
    ],
    "correct": 2,
    "answer": "Rs.22 lakhs",
    "solution": "Savings = Income − Expenditure\nA = 13, C = 8, E = 1\nTotal = 13 + 8 + 1 = Rs. 22 lakhs",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 671,
    "question": "Data — Number of male and female teachers in 5 schools:\nSchool | Male teachers | Female teachers\nJ | 180 | 240\nK | 240 | 210\nL | 210 | 60\nM | 150 | 30\nN | 90 | 90\n\nA1 = The average number of female teachers in all the 5 schools.\nA2 = The average number of male teachers in all the 5 schools.\nWhat is the value of (A1 + A2)?",
    "options": [
      "300",
      "48",
      "126",
      "174"
    ],
    "correct": 0,
    "answer": "300",
    "solution": "Female total = 630, A1 = 630 ÷ 5 = 126\nMale total = 870, A2 = 870 ÷ 5 = 174\nA1 + A2 = 300",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "Data — Sales of two companies A and B in 5 years:\nYear | A | B\nP | 150 | 950\nQ | 350 | 650\nR | 550 | 750\nS | 450 | 150\nT | 250 | 50\n\nJ1 = The total sales of A in all years.\nJ2 = The total sales of B in all years.\nWhat is the value of (J2 − J1)?",
    "options": [
      "600",
      "400",
      "1000",
      "800"
    ],
    "correct": 3,
    "answer": "800",
    "solution": "J1 = 150 + 350 + 550 + 450 + 250 = 1750\nJ2 = 950 + 650 + 750 + 150 + 50 = 2550\nJ2 − J1 = 800",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 673,
    "question": "Data — Marks of a student in 5 subjects in 2015 and 2016:\nSubject | 2015 | 2016\nMathematics | 40 | 56\nHistory | 45 | 40\nScience | 67 | 68\nHindi | 34 | 90\nCivics | 40 | 60\n\nTotal marks scored in History for 2016 is what per cent of the total marks of Civics for both years?",
    "options": [
      "55%",
      "40%",
      "60%",
      "50%"
    ],
    "correct": 1,
    "answer": "40%",
    "solution": "History 2016 = 40\nCivics both years = 40 + 60 = 100\nRequired % = 40/100 × 100 = 40%",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 674,
    "question": "Data — Income and expenditure (Rs. in thousands) of five companies in 2021:\nCompany | Expenditure | Income\nA | 45 | 35\nB | 40 | 50\nC | 45 | 40\nD | 30 | 40\nE | 45 | 50\n\nWhich company suffered the maximum percentage of loss in the year 2021?",
    "options": [
      "B",
      "E",
      "C",
      "A"
    ],
    "correct": 3,
    "answer": "A",
    "solution": "Loss occurs only where expenditure > income: A and C\nA: loss = 10, loss % = 10/45 × 100 ≈ 22.2%\nC: loss = 5, loss % = 5/45 × 100 ≈ 11.1%\nMaximum loss % is for A",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 675,
    "question": "Data — Cost price and profit of 6 articles:\nArticle | Cost price | Profit\nJ | 650 | 150\nK | 550 | 100\nL | 350 | 250\nM | 450 | 350\nN | 250 | 200\nP | 750 | 300\n\nWhich of the following statement is correct?\nI. The combined cost price of J and K is 100 percent more than the combined profit of L and M.\nII. The ratio of combined profit of N and P to the combined cost price of K and M is 2 : 1.",
    "options": [
      "Only I",
      "Neither I nor II",
      "Both I and II",
      "Only II"
    ],
    "correct": 0,
    "answer": "Only I",
    "solution": "I: CP of J + K = 1200, profit of L + M = 600; 1200 is 100% more than 600, so I is true\nII: profit of N + P = 500, CP of K + M = 1000; ratio = 1 : 2, so II is false\nOnly I is correct",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 676,
    "question": "Data — Population of two states P and Q in 5 years:\nYear | P | Q\nA | 150 | 300\nB | 250 | 200\nC | 175 | 125\nD | 100 | 75\nE | 50 | 150\n\nWhat is the difference between the total population of P and Q in all the years?",
    "options": [
      "75",
      "125",
      "150",
      "275"
    ],
    "correct": 1,
    "answer": "125",
    "solution": "Total P = 150 + 250 + 175 + 100 + 50 = 725\nTotal Q = 300 + 200 + 125 + 75 + 150 = 850\nDifference = 850 − 725 = 125",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 677,
    "question": "Data — Marks obtained by 5 students of a class:\nStudent | Marks\nAmit | 45\nPratik | 50\nArpit | 60\nHerry | 35\nJohn | 40\n\nWhat is the difference between the highest and the lowest marks?",
    "options": [
      "25",
      "60",
      "35",
      "15"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Highest = 60 (Arpit), lowest = 35 (Herry)\nDifference = 60 − 35 = 25",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 678,
    "question": "Data — Production of refrigerators by 6 companies:\nCompany | Production\nE | 500\nF | 470\nG | 460\nH | 440\nI | 420\nJ | 450\n\nWhat is the difference between production of refrigerator by company E, F and G together and the production of refrigerator by company H, I and J together?",
    "options": [
      "80",
      "160",
      "120",
      "190"
    ],
    "correct": 2,
    "answer": "120",
    "solution": "E + F + G = 500 + 470 + 460 = 1430\nH + I + J = 440 + 420 + 450 = 1310\nDifference = 1430 − 1310 = 120",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "Data — Quantity of stocks and their average cost:\nItem | Quantity of stock | Average cost (Rs.)\nMobile Phones | 25 | 15000\nCameras | 80 | 16000\nTVs | 54 | 55000\nRefrigerators | 41 | 27000\nACs | 64 | 24000\n\nWhat is the value of the total stock? (in lakh rupees)",
    "options": [
      "264",
      "137",
      "72.68",
      "726.8"
    ],
    "correct": 2,
    "answer": "72.68",
    "solution": "Values (in lakh Rs.): 3.75 + 12.8 + 29.7 + 11.07 + 15.36\nTotal = 72.68 lakh",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 680,
    "question": "Data — Number of male and female teachers in 5 schools:\nSchool | Male teachers | Female teachers\nD | 240 | 320\nE | 320 | 280\nF | 280 | 80\nG | 200 | 40\nH | 120 | 120\n\nL1 = The difference between the total number of male and female teachers in all the 5 schools.\nL2 = Total number of male and female teachers in school H.\nWhat is the value of (L1/L2)?",
    "options": [
      "2.66",
      "1.33",
      "0.55",
      "4.66"
    ],
    "correct": 1,
    "answer": "1.33",
    "solution": "Male total = 1160, female total = 840, so L1 = 320\nL2 = 120 + 120 = 240\nL1/L2 = 320/240 = 1.33",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "Data — Export (in Rs. crores) by company A and company B, 2010 to 2014:\nYear | Company A | Company B\n2010 | 100 | 150\n2011 | 80 | 120\n2012 | 120 | 100\n2013 | 150 | 200\n2014 | 100 | 170\n\nIn which year, the difference between the export from company A and company B was maximum?",
    "options": [
      "2014",
      "2011",
      "2012",
      "2013"
    ],
    "correct": 0,
    "answer": "2014",
    "solution": "Differences: 2010 = 50, 2011 = 40, 2012 = 20, 2013 = 50, 2014 = 70\nMaximum difference is in 2014",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "Data — Salary of 6 employees of a company:\nEmployee | Salary\nJ | 75\nK | 300\nL | 150\nM | 100\nN | 200\nP | 125\n\nWhat is the ratio of the salary of J to the salary of M?",
    "options": [
      "4 : 3",
      "3 : 4",
      "5 : 7",
      "2 : 5"
    ],
    "correct": 1,
    "answer": "3 : 4",
    "solution": "J : M = 75 : 100\n= 3 : 4",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 683,
    "question": "Data — Marks obtained by two students X and Y in 6 subjects:\nSubject | X | Y\nJ | 120 | 60\nK | 160 | 280\nL | 240 | 260\nM | 200 | 140\nN | 40 | 180\nP | 220 | 80\n\nWhat is the ratio of total marks obtained by X in all the subjects to the total marks obtained by Y in all the subjects?",
    "options": [
      "50 : 49",
      "41 : 51",
      "51 : 41",
      "49 : 50"
    ],
    "correct": 3,
    "answer": "49 : 50",
    "solution": "Total X = 120 + 160 + 240 + 200 + 40 + 220 = 980\nTotal Y = 60 + 280 + 260 + 140 + 180 + 80 = 1000\nRatio = 980 : 1000 = 49 : 50",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 684,
    "question": "Data — Saving and expenditure of 5 companies:\nCompany | Saving | Expenditure\nJ | 400 | 200\nK | 900 | 500\nL | 700 | 400\nM | 400 | 300\nN | 500 | 1100\n\nThe total expenditure of all the companies is how much percent less than the total savings?",
    "options": [
      "9.09 percent",
      "16.67 percent",
      "10.56 percent",
      "13.79 percent"
    ],
    "correct": 3,
    "answer": "13.79 percent",
    "solution": "Total saving = 2900, total expenditure = 2500\nDifference = 400\nRequired % = 400/2900 × 100 ≈ 13.79%",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "Data — Income and expenditure of a company in five years:\nYear | Income | Expenditure\nL | 800 | 400\nM | 600 | 300\nN | 500 | 400\nP | 900 | 300\nQ | 400 | 250\n\nWhat is the difference between total income and total expenditure of the company for these five years?",
    "options": [
      "1260",
      "1650",
      "2040",
      "1550"
    ],
    "correct": 3,
    "answer": "1550",
    "solution": "Total income = 800 + 600 + 500 + 900 + 400 = 3200\nTotal expenditure = 400 + 300 + 400 + 300 + 250 = 1650\nDifference = 3200 − 1650 = 1550",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 686,
    "question": "Data — Marked price and discount of 7 articles:\nArticle | Marked price | Discount\nL | 1200 | 600\nM | 800 | 300\nN | 1000 | 600\nP | 700 | 500\nQ | 500 | 400\nR | 600 | 300\nS | 1100 | 300\n\nThe total discount on all the articles is what percent of the total marked price of all the articles?",
    "options": [
      "32.64 percent",
      "50.84 percent",
      "60.32 percent",
      "72.72 percent"
    ],
    "correct": 1,
    "answer": "50.84 percent",
    "solution": "Total marked price = 5900\nTotal discount = 3000\nRequired % = 3000/5900 × 100 ≈ 50.84%",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 687,
    "question": "Data — Number of girls in six schools as a percentage of the total (total girls = 5000):\nSchool | Percentage\nA | 20%\nB | 8%\nC | 32%\nD | 12%\nE | 18%\nF | 10%\n\nWhat is the ratio of number of girls in school A to the number of girls in school E?",
    "options": [
      "5 : 8",
      "10 : 9",
      "6 : 7",
      "9 : 10"
    ],
    "correct": 1,
    "answer": "10 : 9",
    "solution": "Both are shares of the same total, so compare percentages\nA : E = 20 : 18 = 10 : 9",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 688,
    "question": "Data — Runs scored by 5 batsmen as a percentage of total runs (total runs = 300):\nBatsman | Percentage\nF | 18%\nG | 42%\nH | 10%\nI | 24%\nJ | 6%\n\nWhat is the average runs scored in F, I and J?",
    "options": [
      "48",
      "36",
      "42",
      "58"
    ],
    "correct": 0,
    "answer": "48",
    "solution": "F + I + J = 18 + 24 + 6 = 48% of 300 = 144 runs\nAverage = 144 ÷ 3 = 48",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 689,
    "question": "Data — GDP of countries L and M in five years:\nYear | L | M\nY1 | 205 | 315\nY2 | 220 | 330\nY3 | 180 | 135\nY4 | 105 | 115\nY5 | 80 | 125\n\nJ1 = The value of average GDP of countries L and M in year Y1.\nJ2 = The value of average GDP of countries L and M in year Y4.\nWhat is the value of (J1/J2)?",
    "options": [
      "4.42",
      "2.36",
      "3.48",
      "1.56"
    ],
    "correct": 1,
    "answer": "2.36",
    "solution": "J1 = (205 + 315)/2 = 260.\nJ2 = (105 + 115)/2 = 110.\nJ1/J2 = 260/110 ≈ 2.36.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "Data — Hours a teacher spends on daily activities:\nActivity | Hours\nTeaching | 8\nReading | 6\nSleeping | 7\nPlaying | 1\nOther activities | 2\n\nWhat is the ratio between sum of time invested by the teacher on 'teaching and reading' & 'sleep and play'?",
    "options": [
      "4 : 7",
      "5 : 7",
      "7 : 4",
      "7 : 5"
    ],
    "correct": 2,
    "answer": "7 : 4",
    "solution": "Teaching + reading = 8 + 6 = 14 hours.\nSleeping + playing = 7 + 1 = 8 hours.\nRatio = 14 : 8 = 7 : 4.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 691,
    "question": "Data — Saving and expenditure of 5 companies:\nCompany | Saving | Expenditure\nA | 300 | 100\nB | 800 | 400\nC | 600 | 300\nD | 300 | 200\nE | 400 | 1000\n\nIncome = Saving + Expenditure. Which of the following sequence is correct about the income of company A, B, C, D and E?",
    "options": [
      "B > E > C > A > D",
      "E > B > C > D > A",
      "B > E > C > D > A",
      "E > B > C > A > D"
    ],
    "correct": 1,
    "answer": "E > B > C > D > A",
    "solution": "Incomes: A = 400, B = 1200, C = 900, D = 500, E = 1400.\nOrder: E > B > C > D > A.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 692,
    "question": "Data — Production of tablets and mobiles (in lakhs):\nYear | Tablets | Mobiles\n2015 | 23 | 23\n2016 | 23 | 33\n2017 | 31 | 32\n2018 | 23 | 18\n\nCalculate the ratio of mobiles in 2015 to tablets in 2018.",
    "options": [
      "2 : 5",
      "2 : 1",
      "1 : 2",
      "1 : 1"
    ],
    "correct": 3,
    "answer": "1 : 1",
    "solution": "Mobiles in 2015 = 23 lakh.\nTablets in 2018 = 23 lakh.\nRatio = 23 : 23 = 1 : 1.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 693,
    "question": "Data — Number of workers and their daily wages:\nNumber of workers | Daily wages (in Rs.)\n30 | 400\n45 | 450\n65 | 500\n60 | 550\n55 | 600\n35 | 650\n\nWhat is the ratio of the total number of workers with daily wages less than Rs.450 to the total number of workers with daily wages of Rs.650?",
    "options": [
      "1 : 4",
      "6 : 7",
      "3 : 5",
      "5 : 7"
    ],
    "correct": 1,
    "answer": "6 : 7",
    "solution": "Workers earning less than Rs.450 = 30 (wage 400).\nWorkers earning Rs.650 = 35.\nRatio = 30 : 35 = 6 : 7.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 694,
    "question": "Data — Population of two states A and B in 5 years:\nYear | A | B\nM | 500 | 800\nN | 700 | 600\nP | 550 | 450\nQ | 400 | 350\nR | 300 | 500\n\nWhat will be the difference between the average population of A and B over all the years?",
    "options": [
      "50",
      "40",
      "60",
      "30"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Average of A = 2450/5 = 490.\nAverage of B = 2700/5 = 540.\nDifference = 540 − 490 = 50.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 695,
    "question": "Data — Percentage distribution of male teachers in six schools (share of total male teachers):\nSchool | Male teachers\nA | 10%\nB | 20%\nC | 24%\nD | 16%\nE | 12%\nF | 18%\n\nTotal male teachers in all schools = 8400. If the ratio of male teachers to female teachers in school A and school B is 2 : 5 and 4 : 3 respectively, then find the difference between the total female teachers in school A and school B.",
    "options": [
      "1500",
      "920",
      "840",
      "760"
    ],
    "correct": 2,
    "answer": "840",
    "solution": "Males in A = 840, so females = 840 × 5/2 = 2100.\nMales in B = 1680, so females = 1680 × 3/4 = 1260.\nDifference = 2100 − 1260 = 840.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 696,
    "question": "Data — Cost price and profit of 6 items:\nItem | Cost price | Profit\nL | 800 | 300\nM | 700 | 250\nN | 500 | 400\nO | 600 | 500\nP | 400 | 350\nQ | 900 | 450\n\nSelling price = Cost price + Profit.\nA1 = Average selling price of all the items.\nA2 = Average cost price of L, M, N and O.\nWhat is the value of (A1 + A2)?",
    "options": [
      "1875",
      "1675",
      "1425",
      "1025"
    ],
    "correct": 1,
    "answer": "1675",
    "solution": "Total CP = 3900 and total profit = 2250, so total SP = 6150.\nA1 = 6150/6 = 1025.\nA2 = (800 + 700 + 500 + 600)/4 = 650.\nA1 + A2 = 1675.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 697,
    "question": "Data — Income and expenditure of a company in five years:\nYear | Income | Expenditure\nP | 650 | 250\nQ | 450 | 150\nR | 350 | 250\nS | 750 | 150\nT | 250 | 100\n\nBy what percent is the total income in years P and Q more than the total expenditure in years S and T?",
    "options": [
      "380 percent",
      "220 percent",
      "29 percent",
      "340 percent"
    ],
    "correct": 3,
    "answer": "340 percent",
    "solution": "Income in P and Q = 650 + 450 = 1100.\nExpenditure in S and T = 150 + 100 = 250.\nPercent more = (1100 − 250)/250 × 100 = 340%.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 698,
    "question": "Data — Expenditure of two companies J and K in five years:\nYear | J | K\nA | 400 | 1000\nB | 300 | 700\nC | 600 | 500\nD | 200 | 300\nE | 800 | 200\n\nL1 = Difference between the average expenditure of company J in years A and B and the average expenditure of company K in years C and D.\nL2 = Average expenditure of company K over all 5 years.\nWhat is the value of (L2 − L1)?",
    "options": [
      "490",
      "350",
      "420",
      "540"
    ],
    "correct": 0,
    "answer": "490",
    "solution": "Average of J in A, B = 350; average of K in C, D = 400; L1 = 50.\nL2 = (1000 + 700 + 500 + 300 + 200)/5 = 540.\nL2 − L1 = 490.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 699,
    "question": "Data — Percentage distribution of teachers of different subjects in a school (total teachers = 1800):\nSubject | Share\nEnglish | 18%\nMaths | 15%\nSocial Science | 20%\nScience | 35%\nHindi | 12%\n\nWhat is the ratio of the number of teachers in Hindi to the total number of teachers in English and Maths?",
    "options": [
      "4 : 11",
      "12 : 11",
      "5 : 3",
      "15 : 11"
    ],
    "correct": 0,
    "answer": "4 : 11",
    "solution": "Hindi = 12%; English + Maths = 18% + 15% = 33%.\nRatio = 12 : 33 = 4 : 11.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "Data — Bikes sold (in hundreds) by Hero and Bajaj in the first six months of 2022:\nMonth | Hero | Bajaj\nJanuary | 620 | 642\nFebruary | 655 | 430\nMarch | 540 | 740\nApril | 740 | 650\nMay | 650 | 740\nJune | 740 | 635\n\nIn July, the sales for the number of bikes for Hero company decreased with respect to the previous month by the same percentage as the sales of Hero company decreased in the month of March with respect to February, then find the approximate number of bikes sold by Hero in the month of July.",
    "options": [
      "58240",
      "89759",
      "61000",
      "90240"
    ],
    "correct": 2,
    "answer": "61000",
    "solution": "March/February ratio for Hero = 540/655.\nJuly = 740 × 540/655 ≈ 610.1 hundred.\n≈ 61000 bikes.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 701,
    "question": "Data — Temperature recorded every day in a certain week:\nDay | Temperature\nMonday | 10\nTuesday | 35\nWednesday | 20\nThursday | 40\nFriday | 15\nSaturday | 45\nSunday | 50\n\nWhat is the sum of the temperatures recorded on all the days?",
    "options": [
      "240 degree",
      "215 degree",
      "235 degree",
      "205 degree"
    ],
    "correct": 1,
    "answer": "215 degree",
    "solution": "Sum = 10 + 35 + 20 + 40 + 15 + 45 + 50 = 215 degree.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 702,
    "question": "Data — Income and expenditure of a company in five years:\nYear | Income | Expenditure\nA | 350 | 150\nB | 250 | 100\nC | 200 | 150\nD | 400 | 100\nE | 150 | 75\n\nSaving = Income − Expenditure. What is the average saving in all years?",
    "options": [
      "245",
      "145",
      "175",
      "155"
    ],
    "correct": 3,
    "answer": "155",
    "solution": "Savings: 200, 150, 50, 300, 75; total = 775.\nAverage = 775/5 = 155.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 703,
    "question": "Data — Production of bike and truck by five companies:\nCompany | Bike | Truck\nL | 600 | 400\nM | 350 | 200\nN | 400 | 100\nO | 150 | 500\nP | 200 | 550\n\nWhich of the following statement is correct?\nI. The ratio of production of bike to the production of truck by company M is 7 : 4.\nII. The difference between average of production of bike and truck by all companies is 10.",
    "options": [
      "Neither I nor II",
      "Only II",
      "Only I",
      "Both I and II"
    ],
    "correct": 3,
    "answer": "Both I and II",
    "solution": "I: M has 350 : 200 = 7 : 4, true.\nII: Average bike = 1700/5 = 340; average truck = 1750/5 = 350; difference = 10, true.\nBoth are correct.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 704,
    "question": "Data — Budget allocation for various sports (percentage of total):\nSport | Share\nFootball | 13%\nHockey | 22%\nTennis | 34%\nKabaddi | 10%\nGymnastics | 8%\nBasketball | 5%\nGolf | 5%\nOthers | 3%\n\nIf the total amount for all the sports is ₹42,76,80,000 then the allocation for Hockey, Basketball, and Gymnastics together exceeds the amount allocated to Football, Kabaddi, and Golf together by:",
    "options": [
      "9524000",
      "7453000",
      "29937600",
      "8316000"
    ],
    "correct": 2,
    "answer": "29937600",
    "solution": "Hockey + Basketball + Gymnastics = 22 + 5 + 8 = 35%.\nFootball + Kabaddi + Golf = 13 + 10 + 5 = 28%.\nDifference = 7% of 427680000 = 29937600.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 705,
    "question": "Data — Classification of 100 students by marks (out of 50) in Mathematics and Physics:\nSubject | 40 and above | 30 and above | 20 and above | 10 and above | 0 and above\nMathematics | 9 | 32 | 80 | 92 | 100\nPhysics | 4 | 21 | 66 | 81 | 100\n\nHow many students have got marks less than 10 in Mathematics?",
    "options": [
      "8",
      "19",
      "12",
      "20"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Students with 10 and above in Mathematics = 92.\nLess than 10 = 100 − 92 = 8.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 706,
    "question": "Data — Number of boys and girls in each course:\nCourse | Boys | Girls\nB. Sc. | 82 | 90\nB. A. | 48 | 102\nB. Com. | 84 | 96\nB. Ag. | 58 | 48\nB. Tech. | 58 | 42\n\nWhat percentage of students who are pursuing B. Ag. are girls?",
    "options": [
      "47.92%",
      "54.71%",
      "52.28%",
      "45.28%"
    ],
    "correct": 3,
    "answer": "45.28%",
    "solution": "B. Ag. total = 58 + 48 = 106.\nGirls % = 48/106 × 100 ≈ 45.28%.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "Data — central angles (in degrees) of the shares of students in different streams of a college:\nStream | 2021 | 2022\nMathematical Sciences | 68.4 | 61.2\nHumanities | 86.4 | 93.6\nCommerce | 75.6 | 75.6\nExperimental Sciences | 54 | 57.6\nAgriculture | 21.6 | 25.2\nPharmaceutical Sciences | 32.4 | 25.2\nPerforming Arts | 21.6 | 21.6\n\nThe number of students opting for the pharmaceutical sciences in the college in 2022 was 180 more than the number of students opting for the pharmaceutical sciences in the college in 2021. The number of students opting for agriculture in the college in 2022 was 1380 more than the number of students opting for agriculture in the college in 2021. What was the positive difference between the total number of students in the college in the years 2021 and 2022?",
    "options": [
      "14000",
      "13000",
      "13600",
      "15000"
    ],
    "correct": 0,
    "answer": "14000",
    "solution": "Let totals be T1 (2021) and T2 (2022)\nPharma: 25.2T2/360 − 32.4T1/360 = 180\nAgriculture: 25.2T2/360 − 21.6T1/360 = 1380\nSubtract: 10.8T1/360 = 1200, so T1 = 40000\nThen 25.2T2/360 = 180 + 3600 = 3780, so T2 = 54000\nDifference = 54000 − 40000 = 14000",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 708,
    "question": "Data — percentage of employees in various departments of a company having a total workforce of 7,200:\nDepartment | Percentage\nSales | 20%\nMarketing | 24%\nIT | 30%\nHR | 8%\nFinance | 18%\n\nIf out of the total salary budget, 30% is used to give salaries to the sales department and the average salary of an employee from the sales department is ₹48,000, then find the total salary budget (in crores).",
    "options": [
      "23.04",
      "22.95",
      "23.55",
      "23.40"
    ],
    "correct": 0,
    "answer": "23.04",
    "solution": "Sales employees = 20% of 7200 = 1440\nSales salaries = 1440 × 48000 = ₹6.912 crore\nThis is 30% of the budget, so budget = 6.912/0.3 = ₹23.04 crore",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "Data — number of challans in 9 states of India:\nState | Without license | Red light jump\nMaharashtra | 1600 | 1400\nUttar Pradesh | 1800 | 1200\nHaryana | 1000 | 900\nDelhi | 1200 | 1000\nPunjab | 500 | 700\nOdisha | 100 | 300\nUttarakhand | 300 | 200\nHimachal Pradesh | 200 | 400\nGujarat | 400 | 500\n\nWhat per cent is the number of challans in Maharashtra of the total number of challans with Himachal Pradesh and Odisha?",
    "options": [
      "280%",
      "400%",
      "350%",
      "300%"
    ],
    "correct": 3,
    "answer": "300%",
    "solution": "Maharashtra = 1600 + 1400 = 3000\nHimachal Pradesh + Odisha = (200 + 400) + (100 + 300) = 1000\nRequired % = 3000/1000 × 100 = 300%",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "Data — production of different types of motorcycles (in thousand) in four years:\nMotorcycle | 2018 | 2019 | 2020 | 2021\nP | 92 | 98 | 102 | 128\nQ | 42 | 48 | 58 | 97\nR | 65 | 37 | 50 | 28\nS | 32 | 35 | 27 | 28\n\nIf the data related to the production of type R motorcycles is represented by Pie-Chart, then the central angle of the sector representing the production of motorcycles in 2020 will be:",
    "options": [
      "108°",
      "120°",
      "100°",
      "90°"
    ],
    "correct": 2,
    "answer": "100°",
    "solution": "Total R = 65 + 37 + 50 + 28 = 180\nAngle for 2020 = 50/180 × 360° = 100°",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "Data — production of different varieties of rice (in quintals) from 2018-2021:\nVariety | 2018 | 2019 | 2020 | 2021\nA | 20 | 35 | 55 | 67\nB | 45 | 45 | 89 | 87\nC | 67 | 89 | 67 | 98\nD | 34 | 65 | 76 | 78\n\nIn which year was rice of variety C produced the maximum?",
    "options": [
      "2018",
      "2021",
      "2020",
      "2019"
    ],
    "correct": 1,
    "answer": "2021",
    "solution": "Variety C: 67, 89, 67, 98\nMaximum is 98 in 2021",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 712,
    "question": "Data — break-up of Piyush's monthly expenses:\nItem | Share\nFood | 15%\nTransport | 12%\nEducation | 30%\nHousing | 20%\nSavings | 10%\nOthers | 13%\n\nIf Piyush spent ₹3,780 more on education than he spent on housing, then find his monthly expenses (in ₹).",
    "options": [
      "₹7,560",
      "₹18,900",
      "₹37,800",
      "₹12,600"
    ],
    "correct": 2,
    "answer": "₹37,800",
    "solution": "Education − Housing = 30% − 20% = 10%\n10% of expenses = ₹3,780\nTotal = ₹37,800",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "Data — laptops sold on different days by different wholesalers:\nWholesaler | Monday | Tuesday | Wednesday | Thursday | Friday\nWholesaler 1 | 22 | 20 | 14 | 24 | 10\nWholesaler 2 | 46 | 45 | 06 | 14 | 8\nWholesaler 3 | 18 | 40 | 07 | 15 | 19\nWholesaler 4 | 23 | 30 | 32 | 06 | 26\n\nLaptops sold by wholesaler 1 and wholesaler 2 together on Thursday is what per cent of laptops sold by wholesaler 3 on Friday?",
    "options": [
      "200%",
      "150%",
      "100%",
      "50%"
    ],
    "correct": 0,
    "answer": "200%",
    "solution": "Thursday, W1 + W2 = 24 + 14 = 38\nFriday, W3 = 19\nRequired % = 38/19 × 100 = 200%",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "Data — number of students studying different subjects in a college and the percentage of girls and boys:\nSubject | Number of Students | Percentage of Girls | Percentage of Boys\nHindi | 110 | 60 | 40\nEnglish | 70 | 50 | 50\nPhysics | 50 | 30 | 70\nChemistry | 40 | 80 | 20\nMathematics | 80 | 20 | 80\nComputers | 90 | 40 | 60\n\nWhat is the ratio of the total number of girls in all the subjects to that of boys in all the subjects?",
    "options": [
      "5 : 6",
      "7 : 9",
      "6 : 7",
      "2 : 3"
    ],
    "correct": 0,
    "answer": "5 : 6",
    "solution": "Girls = 66 + 35 + 15 + 32 + 16 + 36 = 200\nTotal students = 440, so boys = 240\nRatio = 200 : 240 = 5 : 6",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 715,
    "question": "Data — percentage-wise distribution of teachers in six different subjects in a school (total teachers 600; ratio of male to female teachers 3 : 1):\nSubject | Percentage\nEnglish | 20%\nSanskrit | 10%\nHindi | 10%\nMathematics | 20%\nBiology | 20%\nSocial Studies | 20%\n\nFind the ratio of teachers in English, Sanskrit and Hindi to teachers in Mathematics, Biology and Social Studies.",
    "options": [
      "2 : 5",
      "1 : 2",
      "2 : 3",
      "1 : 5"
    ],
    "correct": 2,
    "answer": "2 : 3",
    "solution": "English + Sanskrit + Hindi = 20 + 10 + 10 = 40%\nMathematics + Biology + Social Studies = 60%\nRatio = 40 : 60 = 2 : 3",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "Data — production of trucks by two companies L and M in 5 years:\nYear | L | M\nY1 | 60 | 25\nY2 | 40 | 30\nY3 | 20 | 60\nY4 | 15 | 50\nY5 | 10 | 35\n\nWhich of the following statement is NOT correct?\nI. The production of truck by company L in year Y1 is 24 percent of the production of company M in year Y1.\nII. The ratio of production of truck by company L in year Y4 to the production of truck by company M in year Y4 are 10 : 3.\nIII. The average production of truck by company L in year Y2 and Y3 are 30.",
    "options": [
      "Only III",
      "Only I",
      "II and III",
      "I and II"
    ],
    "correct": 3,
    "answer": "I and II",
    "solution": "I: 60/25 × 100 = 240%, not 24%, so I is wrong\nII: 15 : 50 = 3 : 10, not 10 : 3, so II is wrong\nIII: (40 + 20)/2 = 30, so III is right\nNot correct: I and II",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 717,
    "question": "Data — population of two states A and B in 5 years:\nYear | A | B\nP | 250 | 550\nQ | 450 | 350\nR | 300 | 200\nS | 150 | 100\nT | 50 | 250\n\nWhat is the ratio of total population of B in year R, S and T to the total population of A in year P, Q and R?",
    "options": [
      "13 : 19",
      "21 : 14",
      "11 : 20",
      "20 : 11"
    ],
    "correct": 2,
    "answer": "11 : 20",
    "solution": "B in R, S, T = 200 + 100 + 250 = 550\nA in P, Q, R = 250 + 450 + 300 = 1000\nRatio = 550 : 1000 = 11 : 20",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "Data — production of rice (in tonnes) in 5 consecutive years:\nYear | Production\n2017 | 2000\n2018 | 3500\n2019 | 4000\n2020 | 2500\n2021 | 1500\n\nIn which year the production of rice is maximum?",
    "options": [
      "2017",
      "2018",
      "2020",
      "2019"
    ],
    "correct": 3,
    "answer": "2019",
    "solution": "Highest value is 4000 tonnes\nThat is in 2019",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "Data — number of N95, N98 and N99 masks produced (in thousand) by Wild Craft Pvt. Ltd. in five months:\nMonth | N95 | N98 | N99\nJanuary 2021 | 2.5 | 6.2 | 8.5\nFebruary 2021 | 2.4 | 7.5 | 9.1\nMarch 2021 | 3.2 | 5.8 | 9\nApril 2021 | 4.5 | 6.8 | 7.7\nMay 2021 | 5.5 | 8 | 7.5\n\nWhat is the ratio between the number of N98 masks produced in January 2021 and April 2021 together to the number of N95 masks produced in January 2021, March 2021 and May 2021 together?",
    "options": [
      "56 : 65",
      "65 : 56",
      "65 : 74",
      "55 : 64"
    ],
    "correct": 1,
    "answer": "65 : 56",
    "solution": "N98 (Jan + Apr) = 6.2 + 6.8 = 13\nN95 (Jan + Mar + May) = 2.5 + 3.2 + 5.5 = 11.2\nRatio = 13 : 11.2 = 65 : 56",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 720,
    "question": "Data — quantity (in million kg) of grains exported by India:\nYear | Export\n2018 | 47000\n2019 | 59000\n2020 | 99000\n2021 | 20000\n2022 | 85000\n\nBy how much percentage is the minimum export less than the average export in the given period?",
    "options": [
      "67.74%",
      "77.25%",
      "88.25%",
      "38.44%"
    ],
    "correct": 0,
    "answer": "67.74%",
    "solution": "Average = (47000 + 59000 + 99000 + 20000 + 85000)/5 = 62000\nMinimum = 20000\nLess by (62000 − 20000)/62000 × 100 = 67.74%",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 721,
    "question": "Data — cost price and selling price (in Rs.) of four articles:\nArticle | Cost price | Selling price\nJ | 700 | 600\nK | 900 | 850\nL | 800 | 600\nM | 1100 | 800\n\nThe average cost price of J and K together is how much percent more than the average selling price of L and M together?",
    "options": [
      "12.5 percent",
      "14.28 percent",
      "20 percent",
      "7.28 percent"
    ],
    "correct": 1,
    "answer": "14.28 percent",
    "solution": "Average CP of J and K = (700 + 900)/2 = 800\nAverage SP of L and M = (600 + 800)/2 = 700\nMore by 100/700 × 100 = 14.28%",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 722,
    "question": "Data — number of jobs held by Indians over different years in Canada:\nYear | Jobs\n2010 | 30\n2011 | 50\n2012 | 70\n2013 | 60\n2014 | 80\n\nIn which of these years minimum jobs are held by Indians?",
    "options": [
      "2011",
      "2010",
      "2012",
      "2013"
    ],
    "correct": 1,
    "answer": "2010",
    "solution": "Smallest value is 30\nThat is in 2010",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 723,
    "question": "Data — production of taxi by two companies J and K in 5 years:\nYear | J | K\nP | 90 | 55\nQ | 70 | 60\nR | 50 | 90\nS | 45 | 80\nT | 40 | 65\n\nWhich of the following statement is NOT correct?\nI. The difference between the total production of taxi by J and K in all years is 35.\nII. The production of taxi by J in year P and Q together is 92.11 percent of the production of taxi by K in years R and S together.",
    "options": [
      "Only II",
      "Both I and II",
      "Neither I nor II",
      "Only I"
    ],
    "correct": 1,
    "answer": "Both I and II",
    "solution": "Total J = 295, total K = 350, difference = 55, so I is wrong\nJ (P + Q) = 160, K (R + S) = 170\n160/170 × 100 = 94.12%, so II is wrong\nBoth I and II are not correct",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 724,
    "question": "Data — cost price and profit of 6 articles:\nArticles | Cost price | Profit\nA | 300 | 50\nB | 250 | 25\nC | 150 | 100\nD | 200 | 150\nE | 100 | 75\nF | 350 | 125\n\nJ1 = The value of average cost price of A, B, C and D.\nJ2 = The total profit of all articles.\nWhat is the value of (J1 : J2)?",
    "options": [
      "9 : 7",
      "7 : 3",
      "3 : 11",
      "3 : 7"
    ],
    "correct": 3,
    "answer": "3 : 7",
    "solution": "J1 = (300 + 250 + 150 + 200)/4 = 900/4 = 225\nJ2 = 50 + 25 + 100 + 150 + 75 + 125 = 525\nJ1 : J2 = 225 : 525 = 3 : 7",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 725,
    "question": "Data — number of male and female teachers in 5 schools:\nSchool | Male teachers | Female teachers\nP | 60 | 80\nQ | 80 | 70\nR | 70 | 20\nS | 50 | 10\nT | 30 | 30\n\nJ1 = Total number of male and female teachers in school P.\nJ2 = The difference between the total number of male and the total number of female teachers in all the 5 schools.\nWhat is the value of (J1 : J2)?",
    "options": [
      "4 : 7",
      "9 : 7",
      "5 : 7",
      "7 : 4"
    ],
    "correct": 3,
    "answer": "7 : 4",
    "solution": "J1 = 60 + 80 = 140\nTotal male = 290, total female = 210, so J2 = 80\nJ1 : J2 = 140 : 80 = 7 : 4",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 726,
    "question": "Data — runs scored by 5 batsmen as a percentage of the total 400 runs:\nBatsman | Share of runs\nD | 15%\nE | 23%\nF | 47%\nG | 10%\nH | 5%\n\nWhat is the ratio of runs scored by D to the runs scored by H?",
    "options": [
      "1 : 5",
      "4 : 1",
      "1 : 3",
      "3 : 1"
    ],
    "correct": 3,
    "answer": "3 : 1",
    "solution": "Both are shares of the same total\nD : H = 15 : 5 = 3 : 1",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 727,
    "question": "Data — investment (in lakh Rs.) by a company in raw materials:\nYear | Investment\n2015 | 330\n2016 | 375\n2017 | 400\n2018 | 425\n2019 | 550\n\nBy how much percent the company increase its investment on raw materials in 2019, as compared to 2015?",
    "options": [
      "33.33%",
      "66.66%",
      "11.66%",
      "20%"
    ],
    "correct": 1,
    "answer": "66.66%",
    "solution": "Increase = 550 − 330 = 220\nPercent = 220/330 × 100 = 66.66%",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 728,
    "question": "Data — production of bike and truck by five companies:\nCompany | Bike | Truck\nR | 900 | 700\nS | 650 | 500\nT | 700 | 400\nU | 450 | 800\nV | 500 | 850\n\nWhich of the following statement is NOT correct?\nI. The total production of truck by all the 5 companies is 201.50 percent of the total production of bike by all the 5 companies.\nII. The average production of bike and truck by company R is 800.",
    "options": [
      "Only I",
      "Both I and II",
      "Only II",
      "Neither I nor II"
    ],
    "correct": 0,
    "answer": "Only I",
    "solution": "Total truck = 3250, total bike = 3200\n3250/3200 × 100 ≈ 101.56%, so I is not correct\nR: (900 + 700)/2 = 800, so II is correct",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 729,
    "question": "Data — production of refrigerator by 6 companies:\nCompany | Production\nP | 200\nQ | 140\nR | 120\nS | 80\nT | 40\nU | 100\n\nWhat is the average production of refrigerator by all six companies?",
    "options": [
      "132.44",
      "113.33",
      "93.33",
      "156.44"
    ],
    "correct": 1,
    "answer": "113.33",
    "solution": "Total = 200 + 140 + 120 + 80 + 40 + 100 = 680\nAverage = 680/6 = 113.33",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "Data — income and expenditure of a company in five years:\nYear | Income | Expenditure\nJ | 750 | 350\nK | 550 | 250\nL | 450 | 350\nM | 850 | 250\nN | 350 | 200\n\nWhat is the ratio of total income in year M and N to the total expenditure in year J, K and L?",
    "options": [
      "19 : 24",
      "19 : 25",
      "24 : 19",
      "21 : 17"
    ],
    "correct": 2,
    "answer": "24 : 19",
    "solution": "Income in M and N = 850 + 350 = 1200\nExpenditure in J, K and L = 350 + 250 + 350 = 950\nRatio = 1200 : 950 = 24 : 19",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 731,
    "question": "Data — production of bike and truck by five companies:\nCompany | Bike | Truck\nA | 300 | 200\nB | 175 | 100\nC | 200 | 50\nD | 75 | 250\nE | 100 | 275\n\nJ1 = The average production of bike by all the 5 companies.\nJ2 = The average production of truck by all the 5 companies.\nWhat is the value of (J1 : J2)?",
    "options": [
      "35 : 34",
      "37 : 33",
      "34 : 35",
      "31 : 37"
    ],
    "correct": 2,
    "answer": "34 : 35",
    "solution": "Total bikes = 850, total trucks = 875\nSame number of companies, so J1 : J2 = 850 : 875 = 34 : 35",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "Data — production of chocolates X, Y and Z by a company over five years:\nYear | X | Y | Z\n2017 | 120250 | 157157 | 50579\n2018 | 125000 | 82456 | 44456\n2019 | 99357 | 75754 | 63000\n2020 | 175123 | 92249 | 75000\n2021 | 157279 | 85348 | 90000\n\nThe total production of Z in 2017 and 2018 is what percentage of the total production of X in 2020 and 2021?",
    "options": [
      "32.82%",
      "86.67%",
      "28.59%",
      "45.68%"
    ],
    "correct": 2,
    "answer": "28.59%",
    "solution": "Z in 2017 and 2018 = 50579 + 44456 = 95035\nX in 2020 and 2021 = 175123 + 157279 = 332402\n95035/332402 × 100 ≈ 28.59%",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 733,
    "question": "Data — percent users of an app, state wise:\nState | Users\nBihar | 30%\nGujarat | 10%\nUP | 25%\nRajasthan | 12%\nKerala | 18%\nOther | 5%\n\nWhat is the central angle for Rajasthan?",
    "options": [
      "53.2°",
      "63.5°",
      "43.2°",
      "44.2°"
    ],
    "correct": 2,
    "answer": "43.2°",
    "solution": "Central angle = 12% of 360°\n= 0.12 × 360 = 43.2°",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 734,
    "question": "Data — marked price and discount of 7 articles:\nArticle | Marked price | Discount\nA | 1000 | 400\nB | 600 | 100\nC | 800 | 400\nD | 500 | 300\nE | 300 | 200\nF | 400 | 100\nG | 900 | 100\n\nSelling price = Marked price − Discount\nWhich of the following sequence is correct about the selling price of article A, B, C, D, E, F and G?",
    "options": [
      "G > A > B > C > F > E > D",
      "A > G > B > C > F > D > E",
      "G > A > B > C > F > D > E",
      "A > G > B > C > F > E > D"
    ],
    "correct": 2,
    "answer": "G > A > B > C > F > D > E",
    "solution": "SP: A 600, B 500, C 400, D 200, E 100, F 300, G 800\nOrder: G > A > B > C > F > D > E",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 735,
    "question": "Data — number of girls in six schools as a percentage of the total 9000 girls:\nSchool | Share\nD | 39%\nE | 21%\nF | 7%\nG | 17%\nH | 6%\nI | 10%\n\nNumber of girls in school D is what percent of the number of girls in school I?",
    "options": [
      "29 percent",
      "39 percent",
      "390 percent",
      "290 percent"
    ],
    "correct": 2,
    "answer": "390 percent",
    "solution": "Both are shares of the same total\nD/I = 39/10 = 3.9\n= 390 percent",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 736,
    "question": "Data — population of two states S1 and S2 in 5 years:\nYear | S1 | S2\nY1 | 300 | 600\nY2 | 500 | 400\nY3 | 350 | 250\nY4 | 200 | 150\nY5 | 100 | 300\n\nWhich of the following statement is correct?\nI. The ratio of population of S1 to the population of S2 in the year Y1 are 3 : 1.\nII. The population of S1 is 140 percent of the population of S2 in the year Y3.",
    "options": [
      "Both I and II",
      "Neither I nor II",
      "Only II",
      "Only I"
    ],
    "correct": 2,
    "answer": "Only II",
    "solution": "Y1: 300 : 600 = 1 : 2, so I is wrong\nY3: 350/250 × 100 = 140%, so II is correct",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "Data — production (in crores) of three companies over years:\nYear | Company X | Company Y | Company Z\n2017 | 80 | 80 | 77\n2018 | 45 | 76 | 65\n2019 | 67 | 75 | 45\n2020 | 50 | 80 | 65\n2021 | 86 | 95 | 70\n2022 | 96 | 45 | 80\n\nFind the year in which total production in company Z is 30 percent more than that of company X.",
    "options": [
      "2021",
      "2019",
      "2020",
      "2018"
    ],
    "correct": 2,
    "answer": "2020",
    "solution": "Z should equal 1.3 × X\n2020: 1.3 × 50 = 65 = Z\nNo other year fits (2018: 65/45 ≈ 1.44)",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 738,
    "question": "Data — production of pens (in lakhs) by three companies:\nYear | M | N | O\n2019 | 21 | 17 | 15\n2020 | 33 | 23 | 18\n2021 | 19 | 35 | 31\n2022 | 29 | 11 | 24\n\nWhat is the ratio of the average production of Company O in the period 2019-2021 to the average production of Company M in the same period?",
    "options": [
      "55 : 46",
      "66 : 79",
      "64 : 73",
      "64 : 65"
    ],
    "correct": 2,
    "answer": "64 : 73",
    "solution": "O (2019–2021) = 15 + 18 + 31 = 64\nM (2019–2021) = 21 + 33 + 19 = 73\nSame number of years, so ratio = 64 : 73",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "Data — number of male and female teachers in 5 schools:\nSchool | Male teachers | Female teachers\nE | 260 | 280\nF | 280 | 270\nG | 270 | 220\nH | 250 | 210\nI | 230 | 230\n\nWhich of the following statement is NOT correct?\nI. The total number of male teachers in all the 5 schools is 106.61 percent of the total number of females teachers in the 5 schools.\nII. The number of female teachers in school E is 11.73 percent more the number of male teachers in school I.",
    "options": [
      "Only II",
      "Only I",
      "Both I and II",
      "Neither I nor II"
    ],
    "correct": 0,
    "answer": "Only II",
    "solution": "Total male = 1290, total female = 1210\n1290/1210 × 100 ≈ 106.61%, so I is correct\nFemale E = 280, male I = 230: (50/230) × 100 ≈ 21.74%, so II is not correct",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 740,
    "question": "Data — runs scored by a batsman in five innings as a percentage of the total 600 runs:\nInning | Share\nA | 30%\nB | 20%\nC | 15%\nD | 25%\nE | 10%\n\nRuns scored in inning A is how much percent of runs scored in inning D?",
    "options": [
      "120 percent",
      "90 percent",
      "70 percent",
      "150 percent"
    ],
    "correct": 0,
    "answer": "120 percent",
    "solution": "Both are shares of the same total\nA/D = 30/25 = 1.2\n= 120 percent",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 741,
    "question": "Data — number of girls in six schools as a percentage of the total 8000 girls:\nSchool | Share\nL | 27%\nM | 37%\nN | 11%\nP | 5%\nQ | 14%\nR | 6%\n\nWhat is the difference between the central angle formed by sector M and Q?",
    "options": [
      "64.3 degree",
      "82.8 degree",
      "74.3 degree",
      "93.5 degree"
    ],
    "correct": 1,
    "answer": "82.8 degree",
    "solution": "Difference in share = 37% − 14% = 23%\nCentral angle = 0.23 × 360°\n= 82.8°",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 742,
    "question": "Data — number of girls in six schools as a percentage of the total 6000 girls:\nSchool | Share\nJ | 21%\nK | 13%\nL | 34%\nM | 7%\nN | 5%\nP | 20%\n\nWhat is the average number of girls in school K and M?",
    "options": [
      "800",
      "600",
      "300",
      "400"
    ],
    "correct": 1,
    "answer": "600",
    "solution": "K + M = 13% + 7% = 20% of 6000 = 1200\nAverage = 1200/2 = 600",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 743,
    "question": "Data — runs scored by a batsman in five innings as a percentage of the total 800 runs:\nInnings | Share\nR | 29%\nS | 31%\nT | 8%\nU | 12%\nV | 20%\n\nWhat is the difference between runs scored in S and U?",
    "options": [
      "174",
      "184",
      "142",
      "152"
    ],
    "correct": 3,
    "answer": "152",
    "solution": "Difference in share = 31% − 12% = 19%\n19% of 800 = 152",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 744,
    "question": "Data — production of refrigerators by 6 companies:\nCompany | Production\nC1 | 100\nC2 | 70\nC3 | 60\nC4 | 40\nC5 | 20\nC6 | 50\n\nWhat is the ratio of production of refrigerator by company C1 to the production of refrigerator by company C6?",
    "options": [
      "4 : 1",
      "2 : 1",
      "1 : 3",
      "1 : 2"
    ],
    "correct": 1,
    "answer": "2 : 1",
    "solution": "C1 = 100, C6 = 50\nRatio = 100 : 50 = 2 : 1",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "Data — cost price and selling price of four articles:\nArticle | Cost price | Selling price\nD | 550 | 450\nE | 750 | 700\nF | 650 | 450\nG | 950 | 650\n\nThe total cost price of D, E and F is what percent of the total selling price of E, F and G?",
    "options": [
      "118.37 percent",
      "105.37 percent",
      "101.33 percent",
      "108.33 percent"
    ],
    "correct": 3,
    "answer": "108.33 percent",
    "solution": "CP of D, E, F = 550 + 750 + 650 = 1950\nSP of E, F, G = 700 + 450 + 650 = 1800\nPercentage = 1950 ÷ 1800 × 100 = 108.33%",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "Data — production of wheat (in tonnes) in five states in 2020:\nState | Production\nRajasthan | 60\nUP | 80\nBihar | 62\nMP | 50\nPunjab | 48\n\nWhat is the average production of wheat in these five states in the year 2020?",
    "options": [
      "60 tonnes",
      "70 tonnes",
      "57 tonnes",
      "50 tonnes"
    ],
    "correct": 0,
    "answer": "60 tonnes",
    "solution": "Total = 60 + 80 + 62 + 50 + 48 = 300\nAverage = 300 ÷ 5 = 60 tonnes",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "Data — share of total cars sold by a company during five months (total = 5400):\nMonth | Share\nJanuary | 24%\nFebruary | 21%\nMarch | 15%\nApril | 28%\nMay | 12%\n\nTotal number of cars sold in January and April is how many more than the number of cars sold in May?",
    "options": [
      "2258",
      "2160",
      "2200",
      "2100"
    ],
    "correct": 1,
    "answer": "2160",
    "solution": "January + April = 24% + 28% = 52%\nDifference from May = 52% − 12% = 40%\n40% of 5400 = 2160",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "Data — saving and expenditure of 5 companies:\nCompany | Saving | Expenditure\nD | 500 | 300\nE | 1000 | 600\nF | 800 | 500\nG | 500 | 400\nH | 600 | 1200\n\nIncome = Expenditure + Savings. The total income of all the companies is what percent of the total expenditures?",
    "options": [
      "213.33 percent",
      "166.73 percent",
      "233.33 percent",
      "199.66 percent"
    ],
    "correct": 0,
    "answer": "213.33 percent",
    "solution": "Total savings = 3400, total expenditure = 3000\nTotal income = 3400 + 3000 = 6400\nPercentage = 6400 ÷ 3000 × 100 = 213.33%",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 749,
    "question": "Data — runs scored by 5 batsmen as a percentage of the total (total runs = 700):\nBatsman | Share\nL | 29%\nM | 27%\nN | 13%\nP | 19%\nR | 12%\n\nWhat are total runs scored by L, N and R?",
    "options": [
      "328",
      "297",
      "284",
      "378"
    ],
    "correct": 3,
    "answer": "378",
    "solution": "L + N + R = 29% + 13% + 12% = 54%\n54% of 700 = 378",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "Data — runs scored by 5 batsmen as a percentage of the total (total runs = 500):\nBatsman | Share\nP | 9%\nQ | 11%\nR | 32%\nS | 38%\nT | 10%\n\nHow many runs are scored by the batsman R?",
    "options": [
      "120",
      "160",
      "200",
      "90"
    ],
    "correct": 1,
    "answer": "160",
    "solution": "R = 32% of 500\n= 160 runs",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 751,
    "question": "Data — salary of 6 employees of a company:\nEmployee | Salary\nA | 150\nB | 600\nC | 300\nD | 200\nE | 400\nF | 250\n\nWhat is the average of salary of employees C, D and E?",
    "options": [
      "150",
      "300",
      "100",
      "200"
    ],
    "correct": 1,
    "answer": "300",
    "solution": "C + D + E = 300 + 200 + 400 = 900\nAverage = 900 ÷ 3 = 300",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 752,
    "question": "Data — production of sugar by two companies A and B in 5 years:\nYear | A | B\nJ | 70 | 35\nK | 50 | 40\nL | 30 | 70\nM | 25 | 60\nN | 20 | 45\n\nWhich of the following statement is correct?\nI. The production of sugar by A in years J and K together is 7.69 percent more the production of sugar by B in year L and M together.\nII. The ratio of combined production of sugar by B in years M and N to the combined production of sugar by A in years K and L is 21 : 16.",
    "options": [
      "Only II",
      "Neither I nor II",
      "Both I and II",
      "Only I"
    ],
    "correct": 0,
    "answer": "Only II",
    "solution": "I: A in J + K = 120, B in L + M = 130; 120 is less than 130, so I is false\nII: B in M + N = 105, A in K + L = 80\n105 : 80 = 21 : 16, so II is true",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 753,
    "question": "Data — cost price and selling price of four articles:\nArticle | Cost price | Selling price\nP | 300 | 250\nQ | 400 | 375\nR | 350 | 250\nS | 500 | 350\n\nWhat is the average value of loss of all articles?",
    "options": [
      "60.75",
      "95.55",
      "81.25",
      "72.24"
    ],
    "correct": 2,
    "answer": "81.25",
    "solution": "Losses: 50, 25, 100, 150\nTotal = 325\nAverage = 325 ÷ 4 = 81.25",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 754,
    "question": "Data — number of passports issued in a country in 6 consecutive years:\nYear | Passports\nY1 | 7000\nY2 | 9000\nY3 | 7500\nY4 | 9500\nY5 | 6500\nY6 | 8500\n\nWhat is the average number of passports issued per year?",
    "options": [
      "11200",
      "7600",
      "8000",
      "12000"
    ],
    "correct": 2,
    "answer": "8000",
    "solution": "Total = 7000 + 9000 + 7500 + 9500 + 6500 + 8500 = 48000\nAverage = 48000 ÷ 6 = 8000",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 755,
    "question": "Data — height of players of a basketball team of a school:\nHeight (cm) | Number of players\n125-130 | 1\n131-135 | 3\n136-140 | 2\n141-145 | 3\n146-150 | 2\n151-155 | 1\n\nHow many players have height less than 141 cm?",
    "options": [
      "7",
      "4",
      "6",
      "5"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Groups below 141 cm: 125-130, 131-135, 136-140\n1 + 3 + 2 = 6 players",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "Data — sales of books (in thousand number) from six branches of a publishing company:\nBranch | 2000 | 2001\nB1 | 80 | 105\nB2 | 75 | 65\nB3 | 95 | 110\nB4 | 85 | 95\nB5 | 75 | 95\nB6 | 70 | 80\n\nFind the percentage (approximate) of the average sales of branches B2, B4 and B6 in the year 2001 to the average sales of branches B1, B3 and B5 in the year 2001.",
    "options": [
      "97.95%",
      "82.26%",
      "77.42%",
      "92%"
    ],
    "correct": 2,
    "answer": "77.42%",
    "solution": "2001: B2 + B4 + B6 = 65 + 95 + 80 = 240\n2001: B1 + B3 + B5 = 105 + 110 + 95 = 310\nBoth averages are over 3 branches, so ratio = 240/310 × 100 ≈ 77.42%",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 757,
    "question": "Data — number of girls in 7 schools:\nSchool | Girls\nA | 200\nB | 500\nC | 250\nD | 400\nE | 300\nF | 100\nG | 50\n\nThe number of girls in A is what percent of the number of girls in F?",
    "options": [
      "100 percent",
      "200 percent",
      "150 percent",
      "50 percent"
    ],
    "correct": 1,
    "answer": "200 percent",
    "solution": "A = 200, F = 100\n200 ÷ 100 × 100 = 200 percent",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 758,
    "question": "Data — number of girls in 7 schools:\nSchool | Girls\nG | 700\nH | 1300\nI | 800\nJ | 1100\nK | 900\nL | 500\nM | 400\n\nWhat is the difference between number of girls in school G, H and I together and the number of girls in school J, K, L and M together?",
    "options": [
      "400",
      "50",
      "100",
      "200"
    ],
    "correct": 2,
    "answer": "100",
    "solution": "G + H + I = 700 + 1300 + 800 = 2800\nJ + K + L + M = 1100 + 900 + 500 + 400 = 2900\nDifference = 100",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 759,
    "question": "Data — number of girls in six schools as a percentage of the total (total = 4000):\nSchool | Share\nE | 23%\nF | 17%\nG | 5%\nH | 16%\nI | 19%\nJ | 20%\n\nWhat is the value of central angle formed by sector F?",
    "options": [
      "48.4 degree",
      "72.3 degree",
      "31.4 degree",
      "61.2 degree"
    ],
    "correct": 3,
    "answer": "61.2 degree",
    "solution": "Central angle = 17% of 360°\n= 0.17 × 360 = 61.2°",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 760,
    "question": "Data — sales of bikes and cars of five companies:\nCompany | Bike | Car\nF | 400 | 900\nG | 350 | 450\nH | 550 | 650\nI | 600 | 800\nJ | 700 | 700\n\nP1 = The difference between the average sales of bikes and average sales of cars of all 5 companies.\nP2 = The total value of the sales of bikes and cars of all 5 companies.\nWhat is the value of (P2 − P1)?",
    "options": [
      "5320",
      "4926",
      "6100",
      "5920"
    ],
    "correct": 3,
    "answer": "5920",
    "solution": "Total bikes = 2600, total cars = 3500\nP1 = (3500 − 2600)/5 = 180\nP2 = 2600 + 3500 = 6100\nP2 − P1 = 5920",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 761,
    "question": "Data — weekly wages of workers at a factory:\nWages (Rs.) | Number of workers\n100-200 | 10\n201-300 | 20\n301-400 | 50\n401-500 | 15\n\nHow many workers get wages of more than Rs.200?",
    "options": [
      "95",
      "85",
      "70",
      "80"
    ],
    "correct": 1,
    "answer": "85",
    "solution": "Groups above Rs.200: 201-300, 301-400, 401-500\n20 + 50 + 15 = 85 workers",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 762,
    "question": "Data — number of toys sold by five shops in the first and second week:\nShop | Week 1 | Week 2\nA | 20 | 30\nB | 40 | 30\nC | 30 | 20\nD | 40 | 60\nE | 80 | 50\n\nFind the ratio of the total number of toys sold by shops A, B and C in the first week to the number of toys sold by shops C, D and E in the second week.",
    "options": [
      "1 : 13",
      "9 : 1",
      "13 : 9",
      "9 : 13"
    ],
    "correct": 3,
    "answer": "9 : 13",
    "solution": "Week 1, A + B + C = 20 + 40 + 30 = 90\nWeek 2, C + D + E = 20 + 60 + 50 = 130\nRatio = 90 : 130 = 9 : 13",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 763,
    "question": "Study the given table and answer the question that follows. The table indicates the number of products sold by four different companies.\nData — products sold by four companies:\nProducts | A | B | C | D\nTop quality | 330 | 230 | 221 | 230\nMedium quality | 340 | 345 | 450 | 320\nLow quality | 488 | 550 | 580 | 220\n\nWhich company produces the maximum low-quality products?",
    "options": [
      "B",
      "A",
      "C",
      "D"
    ],
    "correct": 2,
    "answer": "C",
    "solution": "Low quality: A 488, B 550, C 580, D 220\nThe largest is 580, company C",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 764,
    "question": "The following bar graph represents the number of CCTV cameras manufactured by a company over six years.\nData — CCTV cameras manufactured:\nYear | Cameras\n2016 | 2750\n2017 | 4750\n2018 | 5700\n2019 | 4225\n2020 | 5050\n2021 | 6050\n\nWhat is the ratio of the total number of CCTV cameras manufactured in the years 2016 and 2017 to the total number of CCTV cameras manufactured in the years 2020 and 2021?",
    "options": [
      "37 : 25",
      "39 : 25",
      "25 : 39",
      "25 : 37"
    ],
    "correct": 3,
    "answer": "25 : 37",
    "solution": "2016 + 2017 = 2750 + 4750 = 7500\n2020 + 2021 = 5050 + 6050 = 11100\n7500 : 11100 = 25 : 37",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "The following pie chart shows the percentage distribution of trees in a forest.\nData — distribution of trees:\nTree | Percentage\nSandal | 10%\nTeak | 20%\nBanyan | 15%\nTamarind | 12%\nSal | 18%\nPine | 25%\n\nIf the forest has 7500 pine trees, then find how many trees are there in the forest?",
    "options": [
      "22,500",
      "30,000",
      "27,000",
      "7,500"
    ],
    "correct": 1,
    "answer": "30,000",
    "solution": "Pine trees are 25% of the total\nTotal = 7500 × 100/25 = 30,000",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 766,
    "question": "Study the given pie-chart and answer the question that follows. Percentage-wise distribution of teachers in six different subjects in a school is given in the pie-chart. The total number of teachers is 600. The ratio of male and female teachers is 3 : 1.\nData — distribution of teachers by subject:\nSubject | Percentage\nEnglish | 20%\nSanskrit | 10%\nHindi | 10%\nMathematics | 20%\nBiology | 20%\nSocial Studies | 20%\n\nFind the ratio of teachers in Sanskrit and Hindi to teachers in Mathematics and Biology.",
    "options": [
      "1 : 2",
      "3 : 1",
      "2 : 1",
      "1 : 3"
    ],
    "correct": 0,
    "answer": "1 : 2",
    "solution": "Sanskrit + Hindi = 10% + 10% = 20%\nMathematics + Biology = 20% + 20% = 40%\nRatio = 20 : 40 = 1 : 2",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 767,
    "question": "Data — annual income of 5 schools (in thousands):\nSource of income | P | Q | R | S | T\nTuition fee | 120 | 60 | 210 | 90 | 120\nActivity fee | 24 | 12 | 45 | 24 | 30\nGrants | 54 | 21 | 60 | 51 | 60\n\nIn how many schools is the tuition fee less than four times the activity fee?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "4 × activity fee: P 96, Q 48, R 180, S 96, T 120\nTuition fee is less only in S (90 < 96)\nT is equal (120), not less\nAnswer: 1 school",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "The table given below shows the number of television sets that were sold by the showrooms X, Y, Z, L, M, N from the year 2016 to 2019.\nData — television sets sold:\nYear | X | Y | Z | L | M | N\n2016 | 234 | 167 | 179 | 176 | 187 | 273\n2017 | 180 | 274 | 269 | 98 | 370 | 195\n2018 | 130 | 151 | 236 | 176 | 239 | 277\n2019 | 264 | 107 | 237 | 225 | 282 | 237\n\nHow many more television sets were sold by all the showrooms in the year 2017 as compared to 2019?",
    "options": [
      "67",
      "43",
      "93",
      "34"
    ],
    "correct": 3,
    "answer": "34",
    "solution": "2017 total = 180 + 274 + 269 + 98 + 370 + 195 = 1386\n2019 total = 264 + 107 + 237 + 225 + 282 + 237 = 1352\nDifference = 34",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 769,
    "question": "The pie chart below shows the percentage-wise distribution of research scholars in Ph.D. in Physics by specialisation. The total number of research scholars is 8000.\nData — research scholars by specialisation:\nSpecialisation | Percentage\nNuclear Physics | 5%\nSolid-state Physics | 18%\nQuantum Physics | 12%\nNanotechnology | 25%\nAstrophysics | 23%\nMeteorology | 17%\n\nThe number of research scholars specialising in Meteorology is approximately (up to two decimal places) what percentage of the number of research scholars specialising in Astrophysics?",
    "options": [
      "70.41%",
      "72.41%",
      "73.91%",
      "71.91%"
    ],
    "correct": 2,
    "answer": "73.91%",
    "solution": "Required % = 17/23 × 100\n= 73.91%",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "The table below gives the percentage of marks obtained by seven students in six different subjects in an examination. The number in brackets shows the maximum marks in each subject.\nData — percentage of marks (maximum marks in brackets):\nStudent | Maths (150) | Chemistry (130) | Physics (120) | Geography (100) | History (60) | Computer Science (40)\nAyush | 90 | 50 | 90 | 60 | 70 | 80\nAman | 100 | 80 | 80 | 40 | 80 | 70\nSajal | 90 | 60 | 70 | 70 | 90 | 70\nRohit | 80 | 65 | 80 | 80 | 60 | 60\nMuskan | 80 | 65 | 85 | 95 | 50 | 90\nTanvi | 70 | 75 | 65 | 85 | 40 | 60\nTarun | 65 | 35 | 50 | 77 | 80 | 80\n\nIf a student gets 80% or more marks in a subject, the student is considered to have got distinction in that subject. What is the maximum number of subjects in which any one student has got distinction?",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Count of scores ≥ 80 per student:\nAyush 3, Aman 4, Sajal 2, Rohit 3\nMuskan 4, Tanvi 1, Tarun 2\nMaximum = 4",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 771,
    "question": "The bar graph below shows the monthly profits of six different companies.\nData — monthly profit (in lakhs):\nCompany | Profit\nP | 800\nQ | 200\nR | 220\nS | 480\nT | 300\nU | 320\n\nWhat is the ratio of the monthly profits of company P and company U?",
    "options": [
      "2 : 5",
      "3 : 2",
      "2 : 3",
      "5 : 2"
    ],
    "correct": 3,
    "answer": "5 : 2",
    "solution": "P : U = 800 : 320\n= 5 : 2",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 772,
    "question": "The pie chart given below shows the percentage of employees in various departments of a company having a total workforce of 7200.\nData — percentage of employees by department:\nDepartment | Percentage\nSales | 20%\nMarketing | 24%\nIT | 30%\nHR | 8%\nFinance | 18%\n\nSuppose the company plans to hire 324 more employees in the upcoming recruitment drive, of which 25% will be for the IT department, what would be the percentage increase in the number of employees in the IT department after the recruitment drive?",
    "options": [
      "3.75%",
      "9%",
      "12.5%",
      "5%"
    ],
    "correct": 0,
    "answer": "3.75%",
    "solution": "IT employees = 30% of 7200 = 2160\nNew IT hires = 25% of 324 = 81\nIncrease = 81/2160 × 100 = 3.75%",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 773,
    "question": "Refer to the given table and answer the following question:\nData — weight and height of students:\nStudent | Weight (kg) | Height (m)\nA | 60 | 1.23\nB | 70 | 1.80\nC | 52 | 1.52\nD | 50 | 1.68\nE | 48 | 1.12\n\nWhich student has the least weight and least height among all?",
    "options": [
      "C",
      "D",
      "E",
      "B"
    ],
    "correct": 2,
    "answer": "E",
    "solution": "Least weight: E (48 kg)\nLeast height: E (1.12 m)\nAnswer: E",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 774,
    "question": "Table shows year wise productions of four crops (in tons) in a village during 2018-2019 to 2021-2022.\nData — crop production (tons):\nYear | Pulses | Wheat | Rice | Others\n2018-19 | 410 | 720 | 400 | 600\n2019-20 | 380 | 680 | 350 | 580\n2020-21 | 320 | 790 | 420 | 510\n2021-22 | 250 | 690 | 270 | 490\n\nThe difference between the average production of wheat and the average production of pulses (in tons) over the year is:",
    "options": [
      "380",
      "360",
      "370",
      "350"
    ],
    "correct": 0,
    "answer": "380",
    "solution": "Wheat average = (720 + 680 + 790 + 690)/4 = 720\nPulses average = (410 + 380 + 320 + 250)/4 = 340\nDifference = 380",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 775,
    "question": "The following table gives the marks obtained by six students in five different subjects in an examination. The numbers in the bracket give the maximum marks in each subject.\nData — marks obtained (maximum marks in brackets):\nStudent | English (100) | Hindi (100) | Mathematics (150) | Chemistry (60) | Physics (60)\nA | 82 | 54 | 101 | 43 | 60\nB | 75 | 48 | 126 | 35 | 52\nC | 66 | 68 | 150 | 22 | 48\nD | 68 | 73 | 135 | 40 | 55\nE | 92 | 69 | 140 | 52 | 32\nF | 73 | 54 | 98 | 48 | 41\n\nWhat are the average marks obtained by all six students in chemistry?",
    "options": [
      "35",
      "45",
      "50",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Chemistry total = 43 + 35 + 22 + 40 + 52 + 48 = 240\nAverage = 240/6 = 40",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 776,
    "question": "The pie chart shows the percentage distribution of the total number of laptops (both Dell and HP) sold by six stores in March. Total number = 11200. The table gives the ratio of the numbers of Dell and HP sold.\nData — share of laptops sold and Dell : HP ratio:\nStore | Share | Dell : HP\nA | 18% | 5 : 4\nB | 26% | 7 : 6\nC | 20% | 1 : 4\nD | 12% | 11 : 10\nE | 14% | 4 : 3\nF | 10% | 3 : 1\n\nWhat is the ratio of the number of Dell laptops sold by A to that of the HP laptops sold by stores C and D together?",
    "options": [
      "49 : 72",
      "35 : 76",
      "49 : 76",
      "43 : 76"
    ],
    "correct": 1,
    "answer": "35 : 76",
    "solution": "A total = 2016, Dell = 2016 × 5/9 = 1120\nC total = 2240, HP = 2240 × 4/5 = 1792\nD total = 1344, HP = 1344 × 10/21 = 640\n1120 : (1792 + 640) = 1120 : 2432 = 35 : 76",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 777,
    "question": "Study the following graph carefully and answer the question given below it.\nData — demand and production of five companies:\nCompany | Demand | Production\nA | 3000 | 1500\nB | 600 | 1800\nC | 2500 | 1000\nD | 1200 | 2700\nE | 3300 | 2200\n\nWhat is the ratio of companies having more demand than production to those having more production than demand?",
    "options": [
      "1 : 1",
      "3 : 2",
      "4 : 1",
      "2 : 3"
    ],
    "correct": 1,
    "answer": "3 : 2",
    "solution": "Demand > production: A, C, E (3 companies)\nProduction > demand: B, D (2 companies)\nRatio = 3 : 2",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 778,
    "question": "Data — sales of shirts manufactured by companies C1, C2, C3 and C4 over five weeks:\nWeek | C1 | C2 | C3 | C4\nWeek 1 | 190 | 226 | 184 | 202\nWeek 2 | 225 | 244 | 214 | 202\nWeek 3 | 240 | 175 | 235 | 275\nWeek 4 | 215 | 235 | 260 | 200\nWeek 5 | 205 | 210 | 265 | 245\n\nWhich company sold the most shirts in these five weeks?",
    "options": [
      "C1",
      "C4",
      "C2",
      "C3"
    ],
    "correct": 3,
    "answer": "C3",
    "solution": "C1 = 1075, C2 = 1090\nC3 = 1158, C4 = 1124\nC3 sold the most",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 779,
    "question": "Data — number of students in each class and the percentage of students who like each game:\nClass | Number of Students | Hockey | Tennis | Chess | Golf\nA | 260 | 70% | 65% | 70% | 60%\nB | 180 | 90% | 52% | 85% | 40%\nC | 240 | 90% | 80% | 60% | 80%\nD | 60 | 80% | 70% | 50% | 30%\n\nHow many students in all the given classes like Hockey?",
    "options": [
      "596",
      "608",
      "740",
      "614"
    ],
    "correct": 1,
    "answer": "608",
    "solution": "A: 70% of 260 = 182\nB: 90% of 180 = 162\nC: 90% of 240 = 216\nD: 80% of 60 = 48\nTotal = 608",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 780,
    "question": "Data — percentage distribution of the expenditure incurred in publishing a book:\nItem | Share\nRoyalty | 15%\nPrinting | 22%\nBinding | 20%\nPaper Cost | 25%\nOthers | 18%\n\nFind the paper cost, if the royalty is ₹22,500.",
    "options": [
      "₹32,500",
      "₹37,500",
      "₹30,000",
      "₹33,000"
    ],
    "correct": 1,
    "answer": "₹37,500",
    "solution": "15% = ₹22,500, so 1% = ₹1,500\nPaper cost = 25 × 1,500 = ₹37,500",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 781,
    "question": "Data — incomes and expenditures (in million rupees) of three companies in the year 2020:\nCompany | Expenditure | Income\nA | 45 | 35\nB | 40 | 50\nC | 45 | 40\n\nWhich company earned the maximum percentage profit (Profit is calculated on expenditure) in the year 2020, and by what percentage?",
    "options": [
      "Company A, by 18%",
      "Company B, by 20%",
      "Company B, by 25%",
      "Company C, by 15%"
    ],
    "correct": 2,
    "answer": "Company B, by 25%",
    "solution": "Only B has income above expenditure\nProfit of B = 50 − 40 = 10\nProfit % = 10/40 × 100 = 25%",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "Data — month-wise temperature (°C) of four cities from January to May 2022:\nMonth | Hyderabad | Bangalore | Pune | Kolkata\nJanuary | 26 | 22 | 24 | 25\nFebruary | 27 | 24 | 25 | 26\nMarch | 34 | 30 | 32 | 32\nApril | 37 | 32 | 35 | 34\nMay | 42 | 36 | 40 | 40\n\nWhich city recorded the maximum temperature in all five months compared with the other cities?",
    "options": [
      "Pune",
      "Bangalore",
      "Hyderabad",
      "Kolkata"
    ],
    "correct": 2,
    "answer": "Hyderabad",
    "solution": "Compare each month's row\nHyderabad has the highest value in every month (26, 27, 34, 37, 42)",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "Data — marks (out of 100) obtained by Shweta in different subjects in her class-X examination:\nSubject | Marks\nHindi | 72\nEnglish | 52\nMaths | 88\nScience | 71\nSocial Science (S.S.) | 59\nCommerce | 64\n\nThe marks obtained in English and S.S. are what per cent less than the marks obtained in Hindi and Maths?",
    "options": [
      "30 1/8%",
      "31 5/8%",
      "30 5/8%",
      "31 1/8%"
    ],
    "correct": 2,
    "answer": "30 5/8%",
    "solution": "English + S.S. = 52 + 59 = 111\nHindi + Maths = 72 + 88 = 160\nLess by 49/160 × 100 = 30.625% = 30 5/8%",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 784,
    "question": "Data — sales of books from a school cooperative store on week days:\nDay | No. of books\nMon | 100\nTue | 200\nWed | 550\nThu | 800\nFri | 450\nSat | 600\n\nIn how many days are the sales of books below the average sale?",
    "options": [
      "2",
      "3",
      "1",
      "4"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Total = 100 + 200 + 550 + 800 + 450 + 600 = 2700\nAverage = 2700 ÷ 6 = 450\nBelow 450: Mon and Tue (Fri equals the average) = 2 days",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 785,
    "question": "Data — marks obtained (out of 100) by four students in four subjects:\nSubject | P | Q | R | S\nMathematics | 80 | 56 | 45 | 78\nStatistics | 78 | 60 | 54 | 70\nPhysics | 70 | 50 | 40 | 60\nGeology | 65 | 52 | 49 | 57\n\nWhich student has scored the marks in the ratio of 10 : 13 in Physics and Mathematics?",
    "options": [
      "S",
      "Q",
      "P",
      "R"
    ],
    "correct": 0,
    "answer": "S",
    "solution": "Physics : Maths for each student\nP 70 : 80, Q 50 : 56, R 40 : 45\nS 60 : 78 = 10 : 13",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "Data — year-wise road accidents registered in a city during 2015–2018:\nYear | Minor | Injury | Serious | Casualties\n2015 | 160 | 125 | 55 | 30\n2016 | 150 | 120 | 50 | 35\n2017 | 210 | 170 | 30 | 25\n2018 | 190 | 130 | 60 | 40\n\nWhat is the percentage reduction in serious from the year 2016 to 2017?",
    "options": [
      "35%",
      "20%",
      "25%",
      "40%"
    ],
    "correct": 3,
    "answer": "40%",
    "solution": "Serious: 50 in 2016, 30 in 2017\nReduction = 20/50 × 100 = 40%",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 787,
    "question": "Data — number of aerated drinks A, B, C, D manufactured (in thousands) by a company over the years:\nYear | A | B | C | D\n2019 | 250 | 200 | 140 | 115\n2020 | 200 | 230 | 170 | 120\n2021 | 260 | 210 | 195 | 135\n2022 | 275 | 175 | 190 | 155\n\nWhich aerated drink has the highest manufacturing number from 2019 to 2022?",
    "options": [
      "D",
      "B",
      "A",
      "C"
    ],
    "correct": 2,
    "answer": "A",
    "solution": "Totals: A = 985, B = 815\nC = 695, D = 525\nA is the highest",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 788,
    "question": "Data — percentage distribution of school expenditure:\nItem | Share\nRent | 15%\nFurnitures | 22%\nOthers | 20%\nTeachers Salary | 25%\nSavings | 18%\n\nIf the teacher's salary and rent together is ₹45 lakhs, then find the savings.",
    "options": [
      "₹22,53,000",
      "₹24,75,000",
      "₹16,87,500",
      "₹20,25,000"
    ],
    "correct": 3,
    "answer": "₹20,25,000",
    "solution": "Teachers salary + rent = 25% + 15% = 40% = ₹45 lakh\n1% = ₹1.125 lakh\nSavings = 18 × 1.125 = ₹20.25 lakh = ₹20,25,000",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 789,
    "question": "Data — distance jogged in a week:\nWeek day | Distance jogged (km)\nSunday | 2.5\nMonday | 4.0\nTuesday | 2.5\nWednesday | 3.5\nThursday | 1.5\nFriday | 2.5\nSaturday | 1.5\n\nIf 300 calories are burnt in every 5 km, how many calories were burnt in the whole week?",
    "options": [
      "1080 calories",
      "1410 calories",
      "5400 calories",
      "1310 calories"
    ],
    "correct": 0,
    "answer": "1080 calories",
    "solution": "Total distance = 2.5 + 4 + 2.5 + 3.5 + 1.5 + 2.5 + 1.5 = 18 km\nCalories = 18/5 × 300 = 1080",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 790,
    "question": "Data — angular representation (in degrees) of placement data in five different courses:\nCourse | Angle\nP | 35\nQ | 75\nR | 80\nS | 110\nT | 60\n\nIf the total number of candidates qualified is 1,44,000, then the number of candidates in Q is what per cent of candidates in S? (Rounded off to 2 decimal places)",
    "options": [
      "68.16%",
      "68.12%",
      "68.18%",
      "68.15%"
    ],
    "correct": 2,
    "answer": "68.18%",
    "solution": "Candidates are proportional to the angles\nQ/S = 75/110 × 100\n= 68.18%",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "Data — performance of students of class-10 according to NAS survey in Delhi:\nSubject | Below Basic | Basic | Proficient | Advance\nMIL | 40 | 35 | 20 | 5\nMaths | 19 | 45 | 25 | 11\nScience | 41 | 29 | 25 | 5\nSocial Science | 34 | 21 | 33 | 12\nEnglish | 8 | 5 | 34 | 52\n\nThe highest average performance is for ______.",
    "options": [
      "Proficient",
      "Below Basic",
      "Basic",
      "Advanced"
    ],
    "correct": 1,
    "answer": "Below Basic",
    "solution": "Column totals: Below Basic = 142, Basic = 135\nProficient = 137, Advance = 85\nBelow Basic has the highest average",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 792,
    "question": "Data — cost of construction of a house (central angle in degrees):\nItem | Degrees\nLabour | 90\nCement | 72\nBricks | 54\nSteel | 54\nSupervision | 54\nTimber | 36\n\nThe amount spent on labour exceeds the amount spent on cement by:",
    "options": [
      "18% of the total cost",
      "5% of the total cost",
      "12% of the total cost",
      "10% of the total cost"
    ],
    "correct": 1,
    "answer": "5% of the total cost",
    "solution": "Difference = 90° − 72° = 18°.\nAs a share of the total: 18/360 × 100 = 5%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 793,
    "question": "Data — percentage of households using various household utilities in USA, 1997:\nUtility | % of households\nAC | 25\nBike | 75\nMixer machine | 50\nRO | 40\nCooler | 30\n\nIn 1997, if the total number of households was 830 million, then what would be the number of households (in million) having RO?",
    "options": [
      "332",
      "525",
      "209",
      "419"
    ],
    "correct": 0,
    "answer": "332",
    "solution": "RO households = 40% of 830 million.\n= 0.4 × 830 = 332 million.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 794,
    "question": "Data — number of students studying in three disciplines in four colleges:\nDiscipline | A | B | C | D\nMathematics | 200 | 300 | 300 | 350\nStatistics | 250 | 320 | 400 | 250\nHome Science | 320 | 340 | 300 | 450\n\nWhich college has the maximum number of students in Statistics?",
    "options": [
      "D",
      "A",
      "C",
      "B"
    ],
    "correct": 2,
    "answer": "C",
    "solution": "Statistics row: A 250, B 320, C 400, D 250.\nThe maximum is 400, in college C.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 795,
    "question": "Data — mathematics marks of five students:\nName | Marks\nAjay | 85\nPronoy | 72\nMahendra | 70\nJharna | 84\nDipti | 94\n\nWhat is the average marks?",
    "options": [
      "77",
      "80",
      "81",
      "78"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "Total = 85 + 72 + 70 + 84 + 94 = 405.\nAverage = 405/5 = 81.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 796,
    "question": "Data — distribution (central angles) of 600 professors in six departments of a college:\nDepartment | Angle\nBotany | 57.6°\nEconomics | 86.4°\nEnglish | 50.4°\nMathematics | 72.0°\nStatistics | 43.2°\nZoology | 50.4°\n\nThe number of professors in Economics and Mathematics is approximately (correct up to two decimal places) what per cent more than the number of professors in English and Statistics?",
    "options": [
      "69.23%",
      "59.09%",
      "40.91%",
      "70.91%"
    ],
    "correct": 0,
    "answer": "69.23%",
    "solution": "Economics + Mathematics = 86.4 + 72 = 158.4°.\nEnglish + Statistics = 50.4 + 43.2 = 93.6°.\n(158.4 − 93.6)/93.6 × 100 = 64.8/93.6 × 100 ≈ 69.23%.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 797,
    "question": "Data — production of cement (in lakh tonnes) by a company:\nYear | Production\n2017 | 35\n2018 | 40\n2019 | 45\n2020 | 35\n2021 | 35\n2022 | 47\n\nWhat is the average cement production (in lakh tonnes) during the given six years?",
    "options": [
      "40.0",
      "39.0",
      "39.5",
      "40.5"
    ],
    "correct": 2,
    "answer": "39.5",
    "solution": "Total = 35 + 40 + 45 + 35 + 35 + 47 = 237.\nAverage = 237/6 = 39.5 lakh tonnes.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 798,
    "question": "Data — girls in six schools as a percentage of the total of 3000 girls:\nSchool | Share\nP | 17%\nQ | 12%\nR | 31%\nS | 8%\nT | 22%\nU | 10%\n\nWhat is the total number of girls in school P and R?",
    "options": [
      "1440",
      "870",
      "1620",
      "930"
    ],
    "correct": 0,
    "answer": "1440",
    "solution": "P + R = 17% + 31% = 48%.\n48% of 3000 = 1440.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 799,
    "question": "Data — scores of the students of grade 10:\nScore (in %) | Number of students\n0-20 | 2\n21-40 | 2\n41-60 | 12\n61-80 | 25\n81-100 | 9\n\nWhat percent of total students scored more than 60%?",
    "options": [
      "50%",
      "25%",
      "68%",
      "34%"
    ],
    "correct": 2,
    "answer": "68%",
    "solution": "Total = 2 + 2 + 12 + 25 + 9 = 50.\nAbove 60% = 25 + 9 = 34.\n34/50 × 100 = 68%.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 800,
    "question": "Data — saving and expenditure of 5 companies:\nCompany | Saving | Expenditure\nJ | 600 | 200\nK | 1600 | 800\nL | 1200 | 600\nM | 600 | 400\nN | 800 | 2000\n\nThe average savings of all companies is what percent of the average expenditure of all companies?",
    "options": [
      "100 percent",
      "90 percent",
      "120 percent",
      "150 percent"
    ],
    "correct": 2,
    "answer": "120 percent",
    "solution": "Total savings = 4800; total expenditure = 4000.\nRatio of averages = ratio of totals = 4800/4000 = 1.2.\nSo 120 percent.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 801,
    "question": "Data — number of pens sold by two shopkeepers P and Q in 5 months:\nMonth | P | Q\nA | 100 | 10\nB | 80 | 20\nC | 40 | 120\nD | 30 | 60\nE | 10 | 50\n\nJ1 = The value of average number of pens sold by P in all five months.\nJ2 = The value of average number of pens sold by Q in all five months.\nWhat is the value of (J1/J2)?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "P total = 100 + 80 + 40 + 30 + 10 = 260.\nQ total = 10 + 20 + 120 + 60 + 50 = 260.\nJ1/J2 = 260/260 = 1.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 802,
    "question": "Data — favourite colour of a group of people:\nColour | Number of people\nRed | 8\nGreen | 2\nOrange | 1\nPink | 6\nBlack | 10\nBlue | 8\nWhite | 12\nYellow | 3\n\nWhat percent of the total number of people like black colour?",
    "options": [
      "50%",
      "20%",
      "10%",
      "33.3%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Total = 8 + 2 + 1 + 6 + 10 + 8 + 12 + 3 = 50.\nBlack = 10, so 10/50 × 100 = 20%.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 803,
    "question": "Data — share of the total marks (800) of 5 boys in an exam:\nBoy | Share\nAmal | 26%\nBimal | 22%\nRam | 17%\nRaju | 20%\nRohit | 15%\n\nThe marks of Rohit is how much percentage less than that of Raju?",
    "options": [
      "20%",
      "30%",
      "25%",
      "33.33%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Rohit 15%, Raju 20% of the same total.\nLess by (20 − 15)/20 × 100 = 25%.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 804,
    "question": "Data — sales of bikes and cars of five companies:\nCompany | Bikes | Cars\nL | 500 | 1000\nM | 450 | 550\nN | 650 | 750\nP | 700 | 900\nQ | 800 | 800\n\nWhich of the following statement is correct?\nI. The sales of bikes of company L and M together is 45.88 percent of the sales of cars of company P and Q together.\nII. The total sales of bikes is 77.5 percent of the total sales of cars.",
    "options": [
      "Both I and II",
      "Only I",
      "Neither I nor II",
      "Only II"
    ],
    "correct": 3,
    "answer": "Only II",
    "solution": "I: (500 + 450)/(900 + 800) = 950/1700 ≈ 55.88%, not 45.88%, so I is false.\nII: bikes = 3100, cars = 4000, 3100/4000 = 77.5%, so II is true.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 805,
    "question": "Data — production of cars by two companies J and K in 5 years:\nYear | J | K\nA | 120 | 50\nB | 80 | 60\nC | 40 | 120\nD | 30 | 100\nE | 20 | 70\n\nL1 = The total production of car by J in all years.\nL2 = The total production of car by K in all years.\nWhat is the value of (L2 − L1)?",
    "options": [
      "110",
      "90",
      "70",
      "140"
    ],
    "correct": 0,
    "answer": "110",
    "solution": "L1 = 120 + 80 + 40 + 30 + 20 = 290.\nL2 = 50 + 60 + 120 + 100 + 70 = 400.\nL2 − L1 = 110.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 806,
    "question": "Data — production of bikes and trucks by five companies:\nCompany | Bike | Truck\nD | 700 | 500\nE | 450 | 300\nF | 500 | 200\nG | 250 | 600\nH | 300 | 650\n\nA1 = The difference between the total production of bikes and trucks by all the 5 companies.\nA2 = The average production of bike by company D, F and H.\nWhat is the value of (A2/A1)?",
    "options": [
      "50",
      "10",
      "5",
      "1"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Bikes = 2200, trucks = 2250, so A1 = 50.\nA2 = (700 + 500 + 300)/3 = 500.\nA2/A1 = 500/50 = 10.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 807,
    "question": "Data — salary of 6 employees of a company:\nEmployee | Salary\nD | 250\nE | 700\nF | 400\nG | 300\nH | 500\nI | 350\n\nWhat is the ratio of salary of F to the salary of H?",
    "options": [
      "5 : 4",
      "4 : 5",
      "5 : 6",
      "3 : 2"
    ],
    "correct": 1,
    "answer": "4 : 5",
    "solution": "F = 400, H = 500.\nRatio = 400 : 500 = 4 : 5.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 808,
    "question": "Data — number of girls in 7 schools:\nSchool | Girls\nS1 | 400\nS2 | 1000\nS3 | 500\nS4 | 800\nS5 | 600\nS6 | 200\nS7 | 100\n\nNumber of girls in S1 is how much percent less than the number of girls in S2?",
    "options": [
      "60 percent",
      "150 percent",
      "80 percent",
      "100 percent"
    ],
    "correct": 0,
    "answer": "60 percent",
    "solution": "S1 = 400, S2 = 1000.\nLess by (1000 − 400)/1000 × 100 = 60 percent.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 809,
    "question": "Data — sales of books (in thousands) from 3 branches of a company:\nBranch | 2018 | 2019 | 2020\nA | 14 | 48 | 50\nB | 18 | 52 | 60\nC | 22 | 50 | 70\n\nWhat is the ratio of the total sales of branch A for the year 2018 to the total sales of branch C for the year 2020?",
    "options": [
      "1 : 1",
      "5 : 1",
      "4 : 3",
      "1 : 5"
    ],
    "correct": 3,
    "answer": "1 : 5",
    "solution": "A in 2018 = 14; C in 2020 = 70.\nRatio = 14 : 70 = 1 : 5.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 810,
    "question": "Data — number of books sold by two shopkeepers S1 and S2 in 5 months:\nMonth | S1 | S2\nM1 | 50 | 5\nM2 | 40 | 10\nM3 | 20 | 60\nM4 | 15 | 30\nM5 | 5 | 25\n\nJ1 = The total number of books sold by S1 and S2 in all 5 months.\nJ2 = The difference between the total number of books sold by S1 in all 5 months and total number of books sold by S2 in all 5 months.\nWhat is the value of (J1 + J2)?",
    "options": [
      "160",
      "200",
      "130",
      "260"
    ],
    "correct": 3,
    "answer": "260",
    "solution": "S1 total = 50 + 40 + 20 + 15 + 5 = 130\nS2 total = 5 + 10 + 60 + 30 + 25 = 130\nJ1 = 260, J2 = 130 − 130 = 0\nJ1 + J2 = 260",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 811,
    "question": "Data — number of players participating in two games D and E in six schools:\nSchool | D | E\nL | 92 | 146\nM | 78 | 102\nN | 66 | 82\nP | 88 | 104\nQ | 54 | 96\nR | 110 | 118\n\nTotal number of players participating in game D from all schools is what percentage of the total number of players participating in game E from all schools?",
    "options": [
      "75.3 percent",
      "142.56 percent",
      "99.68 percent",
      "132.78 percent"
    ],
    "correct": 0,
    "answer": "75.3 percent",
    "solution": "Total D = 92 + 78 + 66 + 88 + 54 + 110 = 488\nTotal E = 146 + 102 + 82 + 104 + 96 + 118 = 648\n488 ÷ 648 × 100 ≈ 75.3%",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 812,
    "question": "Data — production of refrigerators by 6 companies:\nCompany | Production\nA | 300\nB | 210\nC | 180\nD | 120\nE | 60\nF | 150\n\nThe production of refrigerator by A is what percent of the production of refrigerator by E?",
    "options": [
      "600 percent",
      "500 percent",
      "400 percent",
      "200 percent"
    ],
    "correct": 1,
    "answer": "500 percent",
    "solution": "A = 300, E = 60\n300 ÷ 60 × 100 = 500%",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 813,
    "question": "Data — sales of two companies in 5 years:\nYear | A | B\nP | 350 | 1150\nQ | 550 | 850\nR | 750 | 950\nS | 650 | 350\nT | 450 | 250\n\nL1 = The difference between the total sales of A and B in all years.\nL2 = The value of average sales of A in all years.\nWhat is the value of (L1 : L2)?",
    "options": [
      "11 : 17",
      "11 : 16",
      "16 : 11",
      "13 : 12"
    ],
    "correct": 2,
    "answer": "16 : 11",
    "solution": "Total A = 2750, total B = 3550\nL1 = 3550 − 2750 = 800\nL2 = 2750 ÷ 5 = 550\nL1 : L2 = 800 : 550 = 16 : 11",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 814,
    "question": "Data — marks obtained by five students in six subjects:\nStudent | Hindi (out of 100) | English (out of 100) | Maths (out of 150) | S.St (out of 150) | Science (out of 150) | Computer (out of 50)\nAnchal | 84 | 62 | 100 | 140 | 112 | 40\nBhavana | 92 | 80 | 132 | 148 | 145 | 42\nIsha | 80 | 60 | 104 | 132 | 105 | 45\nAnuradha | 81 | 71 | 110 | 140 | 125 | 48\nManjari | 78 | 70 | 108 | 135 | 130 | 40\n\nHow much percent marks are scored by Isha in aggregate?",
    "options": [
      "84.66%",
      "72.56%",
      "75.14%",
      "80.42%"
    ],
    "correct": 2,
    "answer": "75.14%",
    "solution": "Isha's total = 80 + 60 + 104 + 132 + 105 + 45 = 526\nMaximum = 100 + 100 + 150 + 150 + 150 + 50 = 700\n526 ÷ 700 × 100 ≈ 75.14%",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 815,
    "question": "Data — number of boys in 8 schools as a percent of the total (total boys = 8000):\nSchool | Percentage\nP | 7%\nQ | 37%\nR | 8%\nS | 21%\nT | 17%\nU | 2%\nV | 5%\nW | 3%\n\nWhat is the sum of average number of boys in P, R, T and W and the average number of boys in Q and V?",
    "options": [
      "2580",
      "2180",
      "2380",
      "1980"
    ],
    "correct": 2,
    "answer": "2380",
    "solution": "P, R, T, W = 7 + 8 + 17 + 3 = 35% of 8000 = 2800; average = 700\nQ, V = 37 + 5 = 42% of 8000 = 3360; average = 1680\nSum = 700 + 1680 = 2380",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 816,
    "question": "Data — clothes sold by a shopping app in 3 years:\nProduct | 2019 | 2020 | 2021\nCloth | 824 | 476 | 500\n\nFind the average number of clothes sold by the app in all three years.",
    "options": [
      "450",
      "740",
      "530",
      "600"
    ],
    "correct": 3,
    "answer": "600",
    "solution": "Total = 824 + 476 + 500 = 1800\nAverage = 1800 ÷ 3 = 600",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 817,
    "question": "Data — mobile phones sold by six companies as a percent of the total (total = 300):\nCompany | Percentage\nP | 40%\nQ | 25%\nR | 10%\nS | 15%\nT | 6%\nU | 4%\n\nWhat is the average number of mobile phones sold by Q and S?",
    "options": [
      "45",
      "60",
      "75",
      "80"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Q + S = 25% + 15% = 40% of 300 = 120\nAverage = 120 ÷ 2 = 60",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 818,
    "question": "Data — number of males and females in different states:\nState | Male | Female\nA | 50 | 100\nB | 200 | 150\nC | 300 | 25\nD | 25 | 50\nE | 125 | 75\nF | 150 | 250\n\nJ1 = The value of average number of males in A and B.\nJ2 = The value of average number of females in E and F.\nWhat is the value of (J2 − J1)?",
    "options": [
      "56.5",
      "25.5",
      "42.5",
      "37.5"
    ],
    "correct": 3,
    "answer": "37.5",
    "solution": "J1 = (50 + 200) ÷ 2 = 125\nJ2 = (75 + 250) ÷ 2 = 162.5\nJ2 − J1 = 37.5",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 819,
    "question": "Data — number of employees in company A and company B:\nYear | Company A | Company B\n2018 | 820 | 440\n2019 | 920 | 560\n2020 | 960 | 660\n2021 | 980 | 720\n2022 | 1000 | 810\n\nFind the total number of employees in company A and company B in 2018 and 2019.",
    "options": [
      "2860",
      "2740",
      "2820",
      "3210"
    ],
    "correct": 1,
    "answer": "2740",
    "solution": "2018: 820 + 440 = 1260\n2019: 920 + 560 = 1480\nTotal = 1260 + 1480 = 2740",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 820,
    "question": "Data — number of unemployed people (in thousand) in 5 states of India:\nState | 2019 | 2020 | 2021 | 2022\nBihar | 25 | 40 | 50 | 42\nUP | 84 | 70 | 60 | 58\nKarnataka | 12 | 10 | 9 | 10\nMaharashtra | 40 | 48 | 30 | 32\nPunjab | 20 | 25 | 18 | 15\n\nWhat is the average number of unemployed people in Karnataka, Maharashtra and Punjab in 2021?",
    "options": [
      "9 thousand",
      "18 thousand",
      "30 thousand",
      "19 thousand"
    ],
    "correct": 3,
    "answer": "19 thousand",
    "solution": "2021 values: 9 + 30 + 18 = 57 thousand\nAverage = 57 ÷ 3 = 19 thousand",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 821,
    "question": "Data — share of students in six schools (total 8000 students):\nSchool | Share of students\nS1 | 35%\nS2 | 37%\nS3 | 14%\nS4 | 6%\nS5 | 3%\nS6 | 5%\n\nTotal number of students studying in school S2 and S4 are what percent of the total number of students studying in school S3 and S6?",
    "options": [
      "226.31 percent",
      "190.46 percent",
      "171.22 percent",
      "265.22 percent"
    ],
    "correct": 0,
    "answer": "226.31 percent",
    "solution": "S2 + S4 = 37 + 6 = 43%\nS3 + S6 = 14 + 5 = 19%\n43/19 × 100 = 226.31%",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 822,
    "question": "Data — present share of 5 partners of a company:\nPartner | Present share (in %)\nBala | 5\nShankar | 15\nRaju | 45\nRamesh | 25\nPradeep | 10\n\nIf the company has issued its 100000 shares between its five partners and Raju sells 15200 of his shares to Ramesh, then how many shares will Ramesh have?",
    "options": [
      "29800",
      "45000",
      "25000",
      "40200"
    ],
    "correct": 3,
    "answer": "40200",
    "solution": "Ramesh now has 25% of 100000 = 25000 shares\nAfter buying 15200: 25000 + 15200 = 40200",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 823,
    "question": "Data — trucks manufactured by six companies in a year (total 1440), shown as central angles:\nCompany | Angle\nJ | 55°\nK | 108°\nL | 44°\nM | 18°\nN | 90°\nP | 45°\n\nWhat is the difference between the average number of trucks manufactured by K and P and the average number of trucks manufactured by J and M?",
    "options": [
      "160",
      "176",
      "190",
      "162"
    ],
    "correct": 0,
    "answer": "160",
    "solution": "1° = 1440 ÷ 360 = 4 trucks\nAverage of K and P = (108 + 45)/2 = 76.5°\nAverage of J and M = (55 + 18)/2 = 36.5°\nDifference = 40° × 4 = 160",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 824,
    "question": "Data — account holders in 5 banks:\nBank | Total account holders | Men (%) | Women (%) | Children (%)\nP | 35690 | 45 | 50 | 5\nQ | 40800 | 38 | 46 | 16\nR | 47600 | 52 | 42 | 6\nS | 54280 | 64 | 22 | 14\nT | 38920 | 20 | 60 | 20\n\nHow many women account holders are there in Bank R?",
    "options": [
      "19992",
      "20480",
      "30500",
      "47600"
    ],
    "correct": 0,
    "answer": "19992",
    "solution": "Women in R = 42% of 47600\n= 0.42 × 47600 = 19992",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 825,
    "question": "Data — mode of transport used by the employees of a company:\nMode | Number of employees\nMetro | 4\nAuto | 28\nCar | 35\nTwo-wheeler | 84\nBus | 105\nWalking | 144\n\nHow much percent of total employees use two-wheelers as a mode of transport?",
    "options": [
      "25%",
      "21%",
      "12%",
      "42%"
    ],
    "correct": 1,
    "answer": "21%",
    "solution": "Total = 4 + 28 + 35 + 84 + 105 + 144 = 400\nTwo-wheeler share = 84/400 × 100 = 21%",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 826,
    "question": "Data — distribution of students according to professional courses:\nCourse | Arts Girls | Arts Boys | Science Girls | Science Boys\nBusiness Management | 25 | 45 | 25 | 65\nType-writing | 23 | 186 | 20 | 32\nCosting | 25 | 120 | 12 | 58\nTypewriting & Costing | 12 | 100 | 3 | 5\n\nThe percentage of students of Arts faculty doing costing only is (round to the nearest integer):",
    "options": [
      "18",
      "15",
      "10",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "Arts costing only = 25 + 120 = 145\nTotal Arts = 85 girls + 451 boys = 536\n145/536 × 100 ≈ 27%",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 827,
    "question": "Data — average marks in Mathematics (out of 100) by students of 6 divisions of class 12:\nDivision | Average marks\nA | 92\nB | 45\nC | 78\nD | 65\nE | 47\nF | 89\n\nWhat is the ratio of the average marks scored by Division B to Division D?",
    "options": [
      "9 : 13",
      "1 : 3",
      "13 : 9",
      "1 : 9"
    ],
    "correct": 0,
    "answer": "9 : 13",
    "solution": "B : D = 45 : 65\nDivide by 5: 9 : 13",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 828,
    "question": "Data — percentage distribution of money generated for a country's stocks from different categories of investors:\nInvestor category | Share\nNRIs | 27%\nCorporate Houses | 18%\nForeign Investors | 23%\nOffshore funds | 10%\nNational banks | 12%\nIndividuals | 10%\n\nIf the total investment other than by NRIs, foreign investors and corporate houses is ₹456 crore, then the investment by National banks and offshore funds (in crore ₹) will be:",
    "options": [
      "231.5",
      "331.5",
      "213.5",
      "313.5"
    ],
    "correct": 3,
    "answer": "313.5",
    "solution": "Others = 10 + 12 + 10 = 32% = 456 crore, so 1% = 14.25\nBanks + offshore = 22%\n22 × 14.25 = 313.5 crore",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 829,
    "question": "Data — distance jogged daily (in km):\nDay | Distance\nMonday | 4.5\nTuesday | 3.5\nWednesday | 2.5\nThursday | 3.0\nFriday | 2.0\nSaturday | 4.0\nSunday | 1.5\n\nWhat is the mean distance jogged by the person in a week?",
    "options": [
      "2",
      "3.5",
      "2.5",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Total = 4.5 + 3.5 + 2.5 + 3 + 2 + 4 + 1.5 = 21 km\nMean = 21 ÷ 7 = 3 km",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 830,
    "question": "Data — export of different types of fabrics from India during 2015 (in degrees of a pie chart):\nFabric | Degrees\nA | 72\nB | 45\nC | 18\nD | 99\nE | 36\nOthers | 90\n\nOut of the total export, what is the percentage of fabric B?",
    "options": [
      "45%",
      "25%",
      "12.5%",
      "18%"
    ],
    "correct": 2,
    "answer": "12.5%",
    "solution": "Whole pie = 360°\nB = 45/360 × 100 = 12.5%",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 831,
    "question": "Data — annual expenditure of five families (in ₹ thousands):\nFamily | 2017 | 2018 | 2019 | 2020 | 2021\nF1 | 35 | 50 | 55 | 60 | 45\nF2 | 45 | 35 | 60 | 55 | 40\nF3 | 53 | 40 | 45 | 65 | 50\nF4 | 40 | 30 | 35 | 50 | 45\nF5 | 35 | 45 | 55 | 50 | 45\n\nWhich family had the highest expense throughout the years?",
    "options": [
      "F5",
      "F4",
      "F3",
      "F1"
    ],
    "correct": 2,
    "answer": "F3",
    "solution": "Five-year totals: F1 = 245, F2 = 235, F3 = 253, F4 = 200, F5 = 230\nHighest is F3",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 832,
    "question": "Data — runs scored and balls played by 5 batsmen:\nBatsman | Runs scored | Balls played\nJ | 80 | 35\nK | 90 | 70\nL | 100 | 60\nM | 120 | 170\nN | 50 | 50\n\nStrike rate = (Number of runs scored / Number of balls played) × 100. Strike rate of J is what percent of strike rate of N?",
    "options": [
      "242.24 percent",
      "228.57 percent",
      "182.36 percent",
      "196.44 percent"
    ],
    "correct": 1,
    "answer": "228.57 percent",
    "solution": "Strike rate of J = 80/35 × 100 = 228.57\nStrike rate of N = 50/50 × 100 = 100\nJ as a percent of N = 228.57%",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 833,
    "question": "Data — marks of a student in different subjects (out of 100):\nSubject | Marks\nEnglish | 88\nPhysics | 54\nMathematics | 40\nHistory | 67\nEconomics | 65\nHindi | 90\n\nHis marks in physics is what percent more than that in mathematics?",
    "options": [
      "44%",
      "35%",
      "33%",
      "28%"
    ],
    "correct": 1,
    "answer": "35%",
    "solution": "Difference = 54 − 40 = 14\nPercent more = 14/40 × 100 = 35%",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 834,
    "question": "Data — production of 6 factories as a percent of their total production of 17000:\nFactory | Share\nP | 19%\nQ | 41%\nR | 30%\nS | 2%\nT | 3%\nU | 5%\n\nWhich of the following statement is NOT correct?\nI. The ratio of the production of P and R together to the production of Q and U together is 49 : 46.\nII. The production of S and T together is 91.66 percent more than the production of P and Q together.",
    "options": [
      "Neither I nor II",
      "Only I",
      "Both I and II",
      "Only II"
    ],
    "correct": 3,
    "answer": "Only II",
    "solution": "I: (19 + 30) : (41 + 5) = 49 : 46, so I is correct\nII: S + T = 5% while P + Q = 60%, so S and T are far less, not more\nOnly II is not correct",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 835,
    "question": "Data — production of television and fridge by different companies:\nCompany | Television | Fridge\nA | 60 | 80\nB | 50 | 30\nC | 40 | 20\nD | 30 | 50\nE | 70 | 35\n\nJ1 = The value of average production of fridge by D and E.\nJ2 = The total production of television and fridge by all companies.\nWhat is the value of (J2 − J1)?",
    "options": [
      "456.2",
      "314.5",
      "465",
      "422.5"
    ],
    "correct": 3,
    "answer": "422.5",
    "solution": "J1 = (50 + 35)/2 = 42.5\nJ2 = 250 televisions + 215 fridges = 465\nJ2 − J1 = 465 − 42.5 = 422.5",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 836,
    "question": "Data — sales of comic and fiction books in different shops:\nShop | Comic Books | Fiction Books\nA | 200 | 150\nB | 250 | 200\nC | 350 | 300\nD | 400 | 200\nE | 450 | 500\n\nFind the ratio of total books sold from shop C to that of shop A.",
    "options": [
      "13:5",
      "13:7",
      "11:7",
      "11:13"
    ],
    "correct": 1,
    "answer": "13:7",
    "solution": "Shop C = 350 + 300 = 650\nShop A = 200 + 150 = 350\n650 : 350 = 13 : 7",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 837,
    "question": "Data — number of COVID cases in four states of India in 2022:\nState | Cases\nKerala | 120000\nRajasthan | 92000\nMaharashtra | 19000\nKarnataka | 156000\n\nHow much percent cases are more in Karnataka than Kerala?",
    "options": [
      "20%",
      "40%",
      "30%",
      "50%"
    ],
    "correct": 2,
    "answer": "30%",
    "solution": "Difference = 156000 − 120000 = 36000\nPercent more = 36000/120000 × 100 = 30%",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 838,
    "question": "Data — production of fertilizers by a company (in tonnes):\nYear | Production\n2005 | 55\n2006 | 45\n2007 | 70\n2008 | 90\n2009 | 100\n\nWhat was the percentage increase (rounded off to the nearest integer) in the production of fertilizers in 2009 compared to that in 2006?",
    "options": [
      "124%",
      "118%",
      "122%",
      "120%"
    ],
    "correct": 2,
    "answer": "122%",
    "solution": "Increase = 100 − 45 = 55\nPercent = 55/45 × 100 = 122.2%, about 122%",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 839,
    "question": "Data — annual expenditure of five families (in ₹ thousand):\nFamily | 2017 | 2018 | 2019 | 2020 | 2021\nF1 | 35 | 50 | 55 | 60 | 45\nF2 | 45 | 35 | 60 | 55 | 40\nF3 | 53 | 40 | 45 | 65 | 50\nF4 | 40 | 30 | 35 | 50 | 45\nF5 | 35 | 45 | 55 | 50 | 45\n\nIn which year did the family F4 have the annual expenditure equal to the average expenditure of family F4 from 2017 to 2021?",
    "options": [
      "2017",
      "2021",
      "2019",
      "2020"
    ],
    "correct": 0,
    "answer": "2017",
    "solution": "F4 total = 40 + 30 + 35 + 50 + 45 = 200\nAverage = 200 ÷ 5 = 40\nF4 spent 40 in 2017",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 840,
    "question": "Data — sales (in lakh number of packs) of five products of a cosmetic company:\nProduct | 2004 | 2009\nLipstics | 50 | 75\nNail Art | 40 | 80\nHair Color | 65 | 75\nEye-liners | 90 | 98\nMascara | 80 | 95\n\nWhat is the percentage increase (rounded off to the nearest integer) in the average sales of all the cosmetic products together in 2009 compared to 2004?",
    "options": [
      "36%",
      "30%",
      "28%",
      "33%"
    ],
    "correct": 1,
    "answer": "30%",
    "solution": "2004 total = 50 + 40 + 65 + 90 + 80 = 325\n2009 total = 75 + 80 + 75 + 98 + 95 = 423\nAverages change in the same ratio as totals\nIncrease = 98/325 × 100 ≈ 30%",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 841,
    "question": "Data — total production (in thousands) of four companies:\nYear | Company 1 | Company 2 | Company 3 | Company 4\n2019 | 65 | 76 | 64 | 76\n2020 | 88 | 85 | 72 | 68\n2021 | 84 | 75 | 68 | 96\n2022 | 71 | 84 | 76 | 72\n\nWhich company has the maximum average of production from the year 2019 to 2022?",
    "options": [
      "Company 2",
      "Company 4",
      "Company 1",
      "Company 3"
    ],
    "correct": 0,
    "answer": "Company 2",
    "solution": "Totals: Company 1 = 308, Company 2 = 320, Company 3 = 280, Company 4 = 312\nHighest total means highest average: Company 2",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 842,
    "question": "Data — pages printed by four printers in three days:\nDay | M | N | O | P\nFriday | 880 | 885 | 877 | 898\nSaturday | 972 | 989 | 990 | 786\nSunday | 980 | 790 | 782 | 690\n\nIf the total number of pages printed by all the given printers together on Monday was 15% more than the total number of pages printed by all the given printers together on Friday, then what was the total number of pages printed by all the given printers together on Monday?",
    "options": [
      "4071",
      "4026",
      "4580",
      "4128"
    ],
    "correct": 0,
    "answer": "4071",
    "solution": "Friday total = 880 + 885 + 877 + 898 = 3540.\nMonday = 3540 × 1.15 = 4071.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 843,
    "question": "Data — percentage of failed students by class in four schools:\nSchool | Class 10 | Class 11 | Class 12\n1 | 7 | 5 | 8\n2 | 5 | 6 | 4\n3 | 4 | 3 | 3\n4 | 5 | 4 | 5\n\nThe difference in the average percentage of failed students per class in school 1 and school 3 is ________.",
    "options": [
      "11/3",
      "8/3",
      "13/3",
      "10/3"
    ],
    "correct": 3,
    "answer": "10/3",
    "solution": "School 1 average = (7 + 5 + 8)/3 = 20/3.\nSchool 3 average = (4 + 3 + 3)/3 = 10/3.\nDifference = 10/3.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 844,
    "question": "Data — teachers in five universities (total 720), shown as degrees of a pie chart:\nUniversity | Degrees\nA | 40°\nB | 30°\nC | 120°\nD | 70°\nE | 100°\n\nJ1 = The value of average number of teachers in B and C.\nJ2 = The value of average number of teachers in A and E.\nWhat is the value of (J2 + J1)?",
    "options": [
      "210",
      "290",
      "250",
      "240"
    ],
    "correct": 1,
    "answer": "290",
    "solution": "Each degree = 720 ÷ 360 = 2 teachers.\nJ1 = (60 + 240) ÷ 2 = 150.\nJ2 = (80 + 200) ÷ 2 = 140.\nJ2 + J1 = 290.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 845,
    "question": "Data — number of boys and girls in a school in 6 years:\nYear | Boys | Girls\nY1 | 90 | 80\nY2 | 70 | 60\nY3 | 130 | 110\nY4 | 110 | 150\nY5 | 170 | 50\nY6 | 100 | 90\n\nWhich of the following statement is NOT correct?\nI. The number of girls in year Y6 is 9 percent of the number of boys in year Y6.\nII. The average number of boys in year Y1 and Y2 are 80.",
    "options": [
      "Only I",
      "Both I and II",
      "Only II",
      "Neither I nor II"
    ],
    "correct": 0,
    "answer": "Only I",
    "solution": "I: 90 is 90% of 100, not 9%, so I is wrong.\nII: (90 + 70) ÷ 2 = 80, so II is correct.\nOnly I is not correct.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 846,
    "question": "Data — taxes paid by a company (in lakh):\nYear | Taxes\n2018 | 100\n2019 | 105\n2020 | 102\n2021 | 98\n2022 | 92\n\nWhat is the average amount of tax per year which the company had to pay during this period?",
    "options": [
      "90.2 lakh",
      "99.4 lakh",
      "91.4 lakh",
      "92.5 lakh"
    ],
    "correct": 1,
    "answer": "99.4 lakh",
    "solution": "Total = 100 + 105 + 102 + 98 + 92 = 497.\nAverage = 497 ÷ 5 = 99.4 lakh.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 847,
    "question": "Data — savings of seven companies in a year (total 12000), as percentage of total:\nCompany | Share\nP | 12%\nQ | 18%\nR | 10%\nS | 20%\nT | 7%\nU | 16%\nV | 17%\n\nWhich of the following statement is correct?\nI. The ratio of saving of Q to the savings of U are 8 : 9.\nII. Central angle formed by sector R is 36°.\nIII. The savings of P is 60 percent of the savings of S.",
    "options": [
      "II and III",
      "I, II and III",
      "I and III",
      "I and II"
    ],
    "correct": 0,
    "answer": "II and III",
    "solution": "I: Q : U = 18 : 16 = 9 : 8, so I is false.\nII: 10% of 360° = 36°, so II is true.\nIII: 12/20 = 60%, so III is true.\nCorrect: II and III.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 848,
    "question": "Data — marks obtained by a student in 6 subjects (total 500), as percentage of total:\nSubject | Share\nS1 | 30%\nS2 | 12%\nS3 | 24%\nS4 | 14%\nS5 | 15%\nS6 | 5%\n\nWhat is the ratio of marks obtained in S3 to the marks obtained in S4?",
    "options": [
      "12 : 5",
      "2 : 1",
      "5 : 6",
      "12 : 7"
    ],
    "correct": 3,
    "answer": "12 : 7",
    "solution": "Both are shares of the same total.\nS3 : S4 = 24 : 14 = 12 : 7.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 849,
    "question": "Data — income and expenditure of five companies:\nCompany | Income | Expenditure\nA | 55 | 50\nB | 50 | 40\nC | 35 | 32\nD | 40 | 35\nE | 60 | 50\n\nWhat is the difference between average income and average expenditure of all the companies?",
    "options": [
      "4.2",
      "6.6",
      "2.6",
      "8.4"
    ],
    "correct": 1,
    "answer": "6.6",
    "solution": "Total income = 240, total expenditure = 207.\nDifference of averages = (240 − 207) ÷ 5 = 33 ÷ 5 = 6.6.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 850,
    "question": "Data — books sold by a bookseller per month (in thousands):\nMonth | Books\nJan | 223\nFeb | 320\nMar | 334\nApr | 210\nMay | 230\nJun | 250\nJul | 660\nAug | 345\nSep | 410\nOct | 224\nNov | 220\nDec | 210\n\nThe number of books sold in the month of December is how much less than the average number of books sold per month?",
    "options": [
      "120",
      "93",
      "39",
      "95"
    ],
    "correct": 1,
    "answer": "93",
    "solution": "Total for 12 months = 3636.\nAverage = 3636 ÷ 12 = 303.\nDifference = 303 − 210 = 93.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 851,
    "question": "Data — milk exported from India:\nYear | Quantity (lakh litres) | Value (₹ crores)\n2011 | 130 | 240\n2012 | 115 | 220\n2013 | 142 | 420\n2014 | 165 | 550\n2015 | 195 | 610\n\nIn which year is the value per litre the maximum?",
    "options": [
      "2012",
      "2014",
      "2015",
      "2013"
    ],
    "correct": 1,
    "answer": "2014",
    "solution": "Value ÷ quantity: 2011 ≈ 1.85, 2012 ≈ 1.91, 2013 ≈ 2.96.\n2014 ≈ 3.33, 2015 ≈ 3.13.\nMaximum in 2014.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 852,
    "question": "Data — population of a town by age group in 2016 (per cent of total):\nAge group (years) | Per cent\nUp to 15 | 35\n16-30 | 18.5\n30-40 | 12.5\n40-50 | 25.77\n51 and above | 8.23\n\nOut of every 1920 persons, the number of persons below 16 years is:",
    "options": [
      "672",
      "355",
      "312",
      "1027"
    ],
    "correct": 0,
    "answer": "672",
    "solution": "Below 16 years = 'up to 15' group = 35%.\n35% of 1920 = 672.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 853,
    "question": "Data — production of tyres (in lakhs) by three companies:\nYear | X | Y | Z\n2010 | 50 | 55 | 45\n2011 | 40 | 60 | 50\n2012 | 55 | 50 | 60\n2013 | 45 | 55 | 60\n2014 | 60 | 50 | 45\n\nWhat is the difference between the production of company Z in 2010 and the production of company X in 2014?",
    "options": [
      "20 lakhs",
      "15 lakhs",
      "10 lakhs",
      "5 lakhs"
    ],
    "correct": 1,
    "answer": "15 lakhs",
    "solution": "Z in 2010 = 45 lakhs; X in 2014 = 60 lakhs.\nDifference = 15 lakhs.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 854,
    "question": "Data — national income and population of a country, 1984-85 to 1989-90:\nYear | National Income (in crores) | Population (in crore)\n1984-85 | ₹229.225 | 74.0\n1985-86 | ₹261.174 | 75.0\n1986-87 | ₹291.556 | 77.0\n1987-88 | ₹329.200 | 78.5\n1988-89 | ₹389.500 | 80.0\n1989-90 | ₹434.500 | 81.5\n\nWhat was the average national income (in crores) for the years 1987-88, 1988-89 and 1989-90?",
    "options": [
      "₹392.4",
      "₹384.4",
      "₹398.2",
      "₹396.2"
    ],
    "correct": 1,
    "answer": "₹384.4",
    "solution": "Sum = 329.2 + 389.5 + 434.5 = 1153.2\nAverage = 1153.2 ÷ 3 = ₹384.4 crores",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 855,
    "question": "Data — percentage distribution of runs scored by a batsman in a test innings:\nRun type | Share of runs\nOnes | 25%\nTwos | 20%\nThrees | 15%\nFours | 30%\nSixes | 10%\n\nIf the batsman has scored a total of 360 runs, how many 4's and 6's did he hit?",
    "options": [
      "30 and 3",
      "31 and 2",
      "27 and 6",
      "25 and 8"
    ],
    "correct": 2,
    "answer": "27 and 6",
    "solution": "Runs from fours = 30% of 360 = 108 → 108 ÷ 4 = 27 fours\nRuns from sixes = 10% of 360 = 36 → 36 ÷ 6 = 6 sixes",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 856,
    "question": "Data — bikes sold by 8 companies, as a percent of the total of 15000 bikes:\nCompany | Share of bikes sold\nA | 7%\nB | 8%\nC | 32%\nD | 9%\nE | 14%\nF | 10%\nG | 5%\nH | 15%\n\nWhich of the following statement is NOT correct?\nI. The value of central angle formed by sector A, C and D together is 170.8°.\nII. The value of central angle formed by sector B, E, F and H together is 169.2°.",
    "options": [
      "Only I",
      "Only II",
      "Neither I nor II",
      "Both I and II"
    ],
    "correct": 0,
    "answer": "Only I",
    "solution": "A + C + D = 7 + 32 + 9 = 48% → 48 × 3.6 = 172.8°, so I is wrong.\nB + E + F + H = 8 + 14 + 10 + 15 = 47% → 47 × 3.6 = 169.2°, so II is right.\nOnly I is not correct.",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 857,
    "question": "Data — marks obtained by five students in an examination:\nStudent | Marks\nA | 400\nB | 300\nC | 150\nD | 350\nE | 200\n\nWhat is the ratio of marks obtained by D to the marks obtained by E?",
    "options": [
      "5 : 3",
      "7 : 4",
      "5 : 4",
      "7 : 3"
    ],
    "correct": 1,
    "answer": "7 : 4",
    "solution": "D : E = 350 : 200\nDivide by 50 → 7 : 4",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 858,
    "question": "Data — production of bikes by two companies in 6 years:\nYear | A | B\nP | 300 | 550\nQ | 150 | 400\nR | 250 | 300\nS | 500 | 100\nT | 350 | 50\nU | 200 | 150\n\nJ1 = The value of average production of bike by A in year P, Q, R and S.\nJ2 = The value of average production of bike by B in year T and U.\nWhat is the value of (J1/J2)?",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "J1 = (300 + 150 + 250 + 500) ÷ 4 = 1200 ÷ 4 = 300\nJ2 = (50 + 150) ÷ 2 = 100\nJ1/J2 = 3",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 859,
    "question": "Data — marks scored by Reena:\nSubject | Marks\nEnglish | 46\nHindi | 35\nMaths | 37\nScience | 37\nSocial Studies | 42\n\nCalculate how much more marks she scored in science, than hindi?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Science = 37, Hindi = 35\nDifference = 37 − 35 = 2",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 860,
    "question": "Data — production of five companies in two years:\nCompany | L | M\nP | 150 | 200\nQ | 190 | 220\nR | 130 | 180\nS | 180 | 150\nT | 120 | 140\n\nWhich of the following statement is NOT correct?\nI. The average production of P, Q, R and S in year L are 172.5.\nII. The ratio of production of T in year L to the production of T in year M are 6 : 7.",
    "options": [
      "Only I",
      "Both I and II",
      "Neither I nor II",
      "Only II"
    ],
    "correct": 0,
    "answer": "Only I",
    "solution": "Average in L = (150 + 190 + 130 + 180) ÷ 4 = 650 ÷ 4 = 162.5, so I is wrong.\nT: 120 : 140 = 6 : 7, so II is right.\nOnly I is not correct.",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 861,
    "question": "Data — production of wheat by six states (total 3600), shown as central angles:\nState | Angle\nP | 110°\nQ | 70°\nR | 80°\nS | 30°\nT | 20°\nU | 50°\n\nWhat is the difference between average production of wheat by P and Q and the average production of wheat by R and T?",
    "options": [
      "500",
      "200",
      "400",
      "300"
    ],
    "correct": 2,
    "answer": "400",
    "solution": "Each degree = 3600 ÷ 360 = 10 units\nAverage of P, Q = (110 + 70)/2 = 90° → 900\nAverage of R, T = (80 + 20)/2 = 50° → 500\nDifference = 400",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 862,
    "question": "Data — students appeared and passed in different fields in a University:\nYear | Medical Appeared | Medical Passed | Engineering Appeared | Engineering Passed | Commerce Appeared | Commerce Passed | Management Appeared | Management Passed\n2010 | 300 | 250 | 460 | 256 | 380 | 352 | 365 | 322\n2011 | 345 | 320 | 440 | 365 | 401 | 354 | 314 | 314\n2012 | 280 | 240 | 384 | 327 | 460 | 400 | 378 | 344\n2013 | 310 | 230 | 390 | 290 | 430 | 392 | 387 | 353\n2014 | 450 | 380 | 415 | 358 | 388 | 352 | 270 | 227\n2015 | 380 | 286 | 486 | 456 | 366 | 315 | 290 | 257\n\nWhat percentage of total students appearing in 2011, appeared in the medical field?",
    "options": [
      "23%",
      "21%",
      "20%",
      "25%"
    ],
    "correct": 0,
    "answer": "23%",
    "solution": "Total appeared in 2011 = 345 + 440 + 401 + 314 = 1500\nMedical = 345\n345/1500 × 100 = 23%",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 863,
    "question": "Data — percentage distribution of students in five institutes (graduate total = 284000, post-graduate total = 240000):\nInstitute | Graduate | Post-graduate\nA | 35% | 30%\nB | 20% | 18%\nC | 25% | 20%\nD | 5% | 22%\nE | 15% | 10%\n\nWhat is the total number of students from institutes A, C and E at the graduate level and from institutes B and D at the post-graduate level?",
    "options": [
      "390000",
      "300900",
      "300090",
      "309000"
    ],
    "correct": 3,
    "answer": "309000",
    "solution": "Graduate A + C + E = 75% of 284000 = 213000\nPost-graduate B + D = 40% of 240000 = 96000\nTotal = 213000 + 96000 = 309000",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 864,
    "question": "Data — percentage of marks obtained by five students (max marks 100 each):\nStudent | Mathematics | Physics | Chemistry | English | Hindi\nRahul | 60 | 80 | 75 | 70 | 80\nVijay | 80 | 90 | 80 | 75 | 85\nNani | 70 | 80 | 70 | 70 | 80\nGanesh | 80 | 75 | 60 | 60 | 65\nRohit | 70 | 70 | 50 | 50 | 75\n\nWhat is the average marks obtained by all the five students in Mathematics?",
    "options": [
      "70",
      "75",
      "72",
      "65"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Sum = 60 + 80 + 70 + 80 + 70 = 360\nAverage = 360 ÷ 5 = 72",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 865,
    "question": "Data — enrolment of boys and girls in a school, 2006-2009:\nYear | Boys | Girls\n2006 | 400 | 300\n2007 | 600 | 600\n2008 | 700 | 500\n2009 | 800 | 600\n\nFind the ratio of the total number of boys to girls enrolled in all the years 2006 to 2009.",
    "options": [
      "3 : 4",
      "3 : 5",
      "5 : 3",
      "5 : 4"
    ],
    "correct": 3,
    "answer": "5 : 4",
    "solution": "Boys = 400 + 600 + 700 + 800 = 2500\nGirls = 300 + 600 + 500 + 600 = 2000\nRatio = 2500 : 2000 = 5 : 4",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 866,
    "question": "Data — demand and production of five articles:\nArticles | Demand | Production\nA | 175 | 225\nB | 200 | 300\nC | 100 | 250\nD | 50 | 400\nE | 400 | 500\n\nJ1 = The difference between total demand and total production of A, B and C.\nJ2 = The value of average of demand and production of E.\nWhat is the value of (J1 − J2)?",
    "options": [
      "100",
      "−150",
      "150",
      "−100"
    ],
    "correct": 1,
    "answer": "−150",
    "solution": "Demand of A, B, C = 475; production = 775.\nJ1 = 775 − 475 = 300.\nJ2 = (400 + 500) ÷ 2 = 450.\nJ1 − J2 = 300 − 450 = −150",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 867,
    "question": "Data — share of cars sold by 8 companies (total 1000 cars):\nCompany | Share (%)\nA | 13\nB | 24\nC | 18\nD | 16\nE | 7\nF | 15\nG | 4\nH | 3\n\nWhat is the difference between the central angle formed by sectors A, B and C together and the central angle formed by sectors E, F and G together?",
    "options": [
      "72.8°",
      "88.4°",
      "104.4°",
      "102.6°"
    ],
    "correct": 2,
    "answer": "104.4°",
    "solution": "A + B + C = 13 + 24 + 18 = 55%.\nE + F + G = 7 + 15 + 4 = 26%.\nDifference = 29% of 360° = 104.4°",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 868,
    "question": "Data — production of tea by two companies A and B in 6 years:\nYear | A | B\nY1 | 60 | 75\nY2 | 80 | 90\nY3 | 70 | 50\nY4 | 50 | 40\nY5 | 45 | 35\nY6 | 55 | 45\n\nWhat is the sum of average production of tea by B in year Y1 and Y2 and the average production of tea by A in year Y3 and Y4?",
    "options": [
      "136.5",
      "132.5",
      "142.5",
      "149.5"
    ],
    "correct": 2,
    "answer": "142.5",
    "solution": "Average of B in Y1, Y2 = (75 + 90)/2 = 82.5.\nAverage of A in Y3, Y4 = (70 + 50)/2 = 60.\nSum = 142.5",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 869,
    "question": "Data — expenditure on 7 articles shown as central angles (total expenditure 720):\nArticle | Angle\nA1 | 50°\nA2 | 15°\nA3 | 160°\nA4 | 75°\nA5 | 10°\nA6 | 30°\nA7 | 20°\n\nWhat is the ratio of expenditure incurred on article A2 to expenditure incurred on article A7?",
    "options": [
      "2 : 3",
      "3 : 4",
      "4 : 3",
      "5 : 3"
    ],
    "correct": 1,
    "answer": "3 : 4",
    "solution": "Expenditure is proportional to the angle.\nA2 : A7 = 15 : 20 = 3 : 4",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 870,
    "question": "Data — price of 6 articles shown as central angles (total price 5040):\nArticle | Angle\nA1 | 32°\nA2 | 46°\nA3 | 132°\nA4 | 50°\nA5 | 30°\nA6 | 70°\n\nWhich of the following statement is NOT correct?\nI. The total price of A1, A2, A4 and A6 is 2772.\nII. The difference between the total price of A3 and A5 together and the total price of A4 and A6 together is 488.",
    "options": [
      "Only I",
      "Both I and II",
      "Only II",
      "Neither I nor II"
    ],
    "correct": 2,
    "answer": "Only II",
    "solution": "1° = 5040 ÷ 360 = 14.\nI: 32 + 46 + 50 + 70 = 198°, 198 × 14 = 2772 (correct).\nII: (132 + 30) − (50 + 70) = 42°, 42 × 14 = 588, not 488.\nOnly II is not correct",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 871,
    "question": "Data — medals won by four countries in Asian games in the year 2016:\nCountry | Gold | Silver | Bronze\nChina | 31 | 36 | 36\nIndia | 18 | 22 | 28\nRussia | 26 | 16 | 25\nJapan | 10 | 18 | 15\n\nThe ratio of number of silver medals won by China to the number of gold medals won by India is:",
    "options": [
      "2:1",
      "3:2",
      "4:9",
      "5:9"
    ],
    "correct": 0,
    "answer": "2:1",
    "solution": "China silver = 36, India gold = 18.\nRatio = 36 : 18 = 2 : 1",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 872,
    "question": "Data — export of products by a company (in hundreds) in different countries:\nCountry | 2018 | 2019\nChina | 440 | 400\nIndia | 320 | 280\nJapan | 340 | 330\nAustralia | 480 | 460\nKorea | 210 | 260\nRussia | 180 | 190\n\nFind the total export of products in Russia and India for both the years together.",
    "options": [
      "97,000",
      "99,000",
      "88,000",
      "96,000"
    ],
    "correct": 0,
    "answer": "97,000",
    "solution": "India = 320 + 280 = 600; Russia = 180 + 190 = 370.\nTotal = 970 hundreds = 97,000",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 873,
    "question": "Data — number of cycles produced in a factory during 4 consecutive weeks:\nWeek | Cycles\n1st week | 1050\n2nd week | 1200\n3rd week | 950\n4th week | 1100\n\nWhat is the average number of cycles produced per week in these weeks?",
    "options": [
      "1120",
      "1015",
      "1075",
      "1085"
    ],
    "correct": 2,
    "answer": "1075",
    "solution": "Total = 1050 + 1200 + 950 + 1100 = 4300.\nAverage = 4300 ÷ 4 = 1075",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 874,
    "question": "Data — number of students of five classes playing different games:\nClass | A | B | C\n6th | 30 | 50 | 70\n7th | 60 | 20 | 35\n8th | 40 | 10 | 90\n9th | 38 | 26 | 50\n10th | 25 | 32 | 20\n\nWhich of the following statement is correct?\nI. The average number of students playing A and B in 9th class are 32.\nII. The average number of students playing A and C in 8th class are 75.\nIII. The total number of students playing all the three games in 10th class are 77.",
    "options": [
      "II and III",
      "I, II and III",
      "I and III",
      "I and II"
    ],
    "correct": 2,
    "answer": "I and III",
    "solution": "I: (38 + 26) ÷ 2 = 32, correct.\nII: (40 + 90) ÷ 2 = 65, not 75.\nIII: 25 + 32 + 20 = 77, correct.\nSo I and III",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 875,
    "question": "Data — production of Raggi (in tonnes) in 4 consecutive years:\nYear | Production\n2017 | 4000\n2018 | 4500\n2019 | 3000\n2020 | 2500\n\nIn which year the production of Raggi is maximum?",
    "options": [
      "2020",
      "2017",
      "2019",
      "2018"
    ],
    "correct": 3,
    "answer": "2018",
    "solution": "The largest value is 4500 tonnes.\nThat is in 2018",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 876,
    "question": "Data — number of employed and unemployed people in 5 countries:\nCountry | Employed | Unemployed\nRussia | 200 | 500\nIndia | 330 | 400\nAmerica | 600 | 300\nKorea | 430 | 200\nChina | 250 | 150\n\nFind the ratio of unemployed people in India to employed people in Russia.",
    "options": [
      "2 : 3",
      "3 : 4",
      "1 : 4",
      "2 : 1"
    ],
    "correct": 3,
    "answer": "2 : 1",
    "solution": "Unemployed in India = 400\nEmployed in Russia = 200\nRatio = 400 : 200 = 2 : 1",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 877,
    "question": "Data — number of students from 4 schools playing different games:\nSchool | Basketball | Football | Tennis | Cricket | Hockey\nA | 125 | 75 | 28 | 100 | 22\nB | 90 | 50 | 12 | 50 | 13\nC | 145 | 80 | 45 | 70 | 40\nD | 100 | 40 | 20 | 45 | 55\n\nWhat is the ratio of the total students who played Basketball in School A and C together to the total students who played Football in school B and D together?",
    "options": [
      "4:5",
      "2:5",
      "3:1",
      "2:3"
    ],
    "correct": 2,
    "answer": "3:1",
    "solution": "Basketball in A and C = 125 + 145 = 270\nFootball in B and D = 50 + 40 = 90\nRatio = 270 : 90 = 3 : 1",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 878,
    "question": "Data — sales of 7 companies as degrees of a pie chart (total sales = 1440):\nCompany | Degrees\nA | 18°\nB | 45°\nC | 49°\nD | 120°\nE | 68°\nF | 40°\nG | 20°\n\nWhat is the ratio of average sale of A and B to the average sale of D and E?",
    "options": [
      "59 : 177",
      "63 : 188",
      "51 : 186",
      "169 : 49"
    ],
    "correct": 1,
    "answer": "63 : 188",
    "solution": "Sales are proportional to the angles\nA + B = 18 + 45 = 63°; D + E = 120 + 68 = 188°\nBoth averages divide by 2, so ratio = 63 : 188",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 879,
    "question": "Data — expenditure of a company by item:\nYear | Salary | Fuel and Transport | Bonus | Interest on Loans | Taxes\n2001 | 288 | 198 | 3 | 23.4 | 83\n2002 | 342 | 112 | 2.52 | 32.5 | 108\n2003 | 324 | 91 | 3.84 | 41.6 | 74\n2004 | 336 | 98 | 3.68 | 36.4 | 88\n2005 | 420 | 142 | 3.96 | 49.4 | 98\n\nIn which year did the company spent maximum on fuel and transport?",
    "options": [
      "2002",
      "2001",
      "2003",
      "2004"
    ],
    "correct": 1,
    "answer": "2001",
    "solution": "Fuel and Transport: 198, 112, 91, 98, 142\nMaximum = 198 in 2001",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 880,
    "question": "Data — production of taxis by two companies in 6 years:\nYear | A | B\nY1 | 800 | 1300\nY2 | 500 | 1000\nY3 | 700 | 800\nY4 | 1200 | 400\nY5 | 900 | 300\nY6 | 600 | 500\n\nWhich of the following statement is NOT correct?\nI. The production of taxi by A in year Y1 is 20 percent more than production of taxi by B in year Y2.\nII. The ratio of total production of taxi by A in year Y3 and Y4 to the total production of taxi by B in year Y5 and Y6 is 8 : 19.",
    "options": [
      "Both I and II",
      "Only I",
      "Neither I nor II",
      "Only II"
    ],
    "correct": 0,
    "answer": "Both I and II",
    "solution": "I: A in Y1 = 800, B in Y2 = 1000; 800 is 20% less, not more → I is wrong\nII: A (Y3 + Y4) = 700 + 1200 = 1900; B (Y5 + Y6) = 300 + 500 = 800\nRatio = 19 : 8, not 8 : 19 → II is wrong\nSo both are not correct",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 881,
    "question": "Data — sale of geometry boxes in a stationery shop:\nDay | Boxes sold\nMonday | 18\nTuesday | 15\nWednesday | 26\nThursday | 8\nFriday | 16\nSaturday | 13\n\nWhat is the average sale per day?",
    "options": [
      "16",
      "20",
      "18",
      "15"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Total = 18 + 15 + 26 + 8 + 16 + 13 = 96\nAverage = 96 ÷ 6 = 16",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 882,
    "question": "Data — expenditure on 7 articles as degrees of a pie chart (total expenditure = 1800):\nArticle | Degrees\nJ | 25°\nK | 110°\nL | 15°\nM | 18°\nN | 52°\nO | 130°\nP | 10°\n\nExpenditure incurred on article L is what percent of expenditure incurred on article P?",
    "options": [
      "125 percent",
      "100 percent",
      "75 percent",
      "150 percent"
    ],
    "correct": 3,
    "answer": "150 percent",
    "solution": "Expenditure is proportional to angle\nL : P = 15 : 10\nL is 15/10 × 100 = 150% of P",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 883,
    "question": "Data — marks obtained by boys and girls in different subjects:\nSubject | Boys | Girls\nA | 60 | 120\nB | 80 | 100\nC | 140 | 40\nD | 120 | 60\nE | 100 | 40\n\nL1 = The difference between marks obtained by boys and girls in all subjects.\nL2 = The value of average of marks obtained by boys in C, D and E.\nWhat is the value of (L1 − L2)?",
    "options": [
      "40",
      "20",
      "10",
      "50"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Boys total = 60 + 80 + 140 + 120 + 100 = 500\nGirls total = 120 + 100 + 40 + 60 + 40 = 360\nL1 = 500 − 360 = 140\nL2 = (140 + 120 + 100)/3 = 120\nL1 − L2 = 20",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 884,
    "question": "Data — students in six schools as percentage of total (total students = 7000):\nSchool | Percentage\nJ | 9%\nK | 15%\nL | 24%\nM | 36%\nN | 6%\nP | 10%\n\nWhat is the difference between the average number of students studying in school K and L and average number of students studying in school M and N?",
    "options": [
      "85",
      "90",
      "105",
      "115"
    ],
    "correct": 2,
    "answer": "105",
    "solution": "Average of K and L = (15 + 24)/2 = 19.5%\nAverage of M and N = (36 + 6)/2 = 21%\nDifference = 1.5% of 7000 = 105",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 885,
    "question": "Data — mobiles manufactured (in thousands) by four companies:\nCompany | 2018 | 2019 | 2020\nC1 | 44 | 33 | 70\nC2 | 32 | 54 | 50\nC3 | 72 | 63 | 82\nC4 | 84 | 71 | 49\n\nWhich company manufactured the least number of mobiles in total across all the years?",
    "options": [
      "C3",
      "C2",
      "C4",
      "C1"
    ],
    "correct": 1,
    "answer": "C2",
    "solution": "C1 = 147, C2 = 136, C3 = 217, C4 = 204\nLeast total = C2",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 886,
    "question": "Data — manufacturing and sales of products (in thousands):\nProduct | Manufacturing | Sales\nMobile | 55 | 50\nSpeaker | 44 | 42\nEarphone | 88 | 78\nLaptop | 33 | 25\nTablet | 66 | 50\n\nFind the number of unsold laptops.",
    "options": [
      "9000",
      "4000",
      "8000",
      "5000"
    ],
    "correct": 2,
    "answer": "8000",
    "solution": "Laptops manufactured = 33 thousand, sold = 25 thousand\nUnsold = 8 thousand = 8000",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 887,
    "question": "Data — marked price and discount of five articles:\nArticle | Marked price | Discount percent\nP | 300 | 20\nQ | 600 | 25\nR | 400 | 16\nS | 700 | 22\nT | 800 | 30\n\nSelling Price = Marked Price − (Marked Price × Discount)/100\nJ1 = Total selling price of article P and R.\nJ2 = Total selling price of Q and T.\nWhat is the value of (J2 − J1)?",
    "options": [
      "530",
      "434",
      "448",
      "532"
    ],
    "correct": 1,
    "answer": "434",
    "solution": "P: 300 × 0.8 = 240; R: 400 × 0.84 = 336 → J1 = 576\nQ: 600 × 0.75 = 450; T: 800 × 0.7 = 560 → J2 = 1010\nJ2 − J1 = 1010 − 576 = 434",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 888,
    "question": "Data — number of girls and boys in different classes:\nClass | Number of girls | Number of boys\n5 | 88 | 76\n6 | 140 | 92\n7 | 54 | 80\n8 | 84 | 68\n9 | 90 | 70\n\nThe table shows the number of girls and boys in different classes. Find the sum of total number of students in all class.",
    "options": [
      "840",
      "842",
      "800",
      "760"
    ],
    "correct": 1,
    "answer": "842",
    "solution": "Girls = 88 + 140 + 54 + 84 + 90 = 456\nBoys = 76 + 92 + 80 + 68 + 70 = 386\nTotal = 456 + 386 = 842",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 889,
    "question": "Data — candidates recruited in banks M and N:\nYear | Bank M | Bank N\n2019 | 980 | 900\n2020 | 850 | 810\n2021 | 930 | 760\n2022 | 860 | 890\n\nThe bar graph shows the candidates recruited in the 2 different banks M and N in different years. What is the average number of candidates in bank N in all the years together?",
    "options": [
      "720",
      "700",
      "850",
      "840"
    ],
    "correct": 3,
    "answer": "840",
    "solution": "Total for N = 900 + 810 + 760 + 890 = 3360\nAverage = 3360 ÷ 4 = 840",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 890,
    "question": "Data — bikes of 5 types sold by two companies:\nBikes | C1 | C2\nA | 50 | 80\nB | 30 | 40\nC | 70 | 90\nD | 80 | 110\nE | 100 | 140\n\nWhich of the following statement is correct?\nI. Ratio of number of bike A sold by C1 to the number of bike D sold by C2 is 5 : 11.\nII. The average number of bikes A, B, D and E sold by C1 are 75.",
    "options": [
      "Neither I nor II",
      "Only I",
      "Only II",
      "Both I and II"
    ],
    "correct": 1,
    "answer": "Only I",
    "solution": "I: 50 : 110 = 5 : 11, true\nII: (50 + 30 + 80 + 100) ÷ 4 = 260 ÷ 4 = 65, not 75\nOnly I is correct",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 891,
    "question": "Data — students in six schools as a percentage of the total (9000):\nSchool | Share\nA | 5%\nB | 35%\nC | 16%\nD | 21%\nE | 13%\nF | 10%\n\nWhat is the difference between the number of students studying in school A and B together and school D and F together?",
    "options": [
      "790",
      "810",
      "770",
      "840"
    ],
    "correct": 1,
    "answer": "810",
    "solution": "A + B = 40%, D + F = 31%\nDifference = 9% of 9000 = 810",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 892,
    "question": "Data — yearly production of scooters (in thousands):\nFactory | 2015 | 2016 | 2017 | 2018 | 2019\nA | 25 | 30 | 15 | 23 | 16\nB | 14 | 24 | 12 | 17 | 20\nC | 20 | 41 | 17 | 21 | 13\nD | 40 | 39 | 35 | 32 | 41\nE | 16 | 15 | 22 | 15 | 12\nTotal | 115 | 149 | 101 | 108 | 102\n\nIn which year the total production of scooters of all factories was equal to the yearly average number of scooters produced during 2015-2019?",
    "options": [
      "2015",
      "2017",
      "2016",
      "2018"
    ],
    "correct": 0,
    "answer": "2015",
    "solution": "Sum of totals = 115 + 149 + 101 + 108 + 102 = 575\nYearly average = 575 ÷ 5 = 115\nThat matches 2015",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 893,
    "question": "Data — tickets sold by six students during a fair:\nStudent | Tickets\nP | 18\nQ | 14\nR | 5\nS | 16\nT | 15\nU | 8\n\nWhat percent of the total tickets were sold by Q, S and U?",
    "options": [
      "40%",
      "20%",
      "30%",
      "50%"
    ],
    "correct": 3,
    "answer": "50%",
    "solution": "Total = 18 + 14 + 5 + 16 + 15 + 8 = 76\nQ + S + U = 14 + 16 + 8 = 38\nPercent = 38/76 × 100 = 50%",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 894,
    "question": "Data — employees in 5 companies, 2012 to 2018:\nYear | A | B | C | D | E\n2012 | 242 | 215 | 223 | 211 | 177\n2013 | 245 | 163 | 165 | 213 | 211\n2014 | 231 | 191 | 221 | 241 | 215\n2015 | 198 | 188 | 222 | 223 | 250\n2016 | 197 | 240 | 175 | 221 | 254\n2017 | 177 | 245 | 268 | 198 | 268\n2018 | 158 | 230 | 213 | 215 | 218\n\nIn the year 2015, the number of employees in company C is how much percent less than company E?",
    "options": [
      "16%",
      "28%",
      "11.2%",
      "18.8%"
    ],
    "correct": 2,
    "answer": "11.2%",
    "solution": "In 2015: C = 222, E = 250\nDifference = 28\nPercent less = 28/250 × 100 = 11.2%",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 895,
    "question": "Data — sales of cell phones (in thousands) from five stores:\nStore | 2018 | 2019\nS1 | 40 | 60\nS2 | 80 | 50\nS3 | 60 | 100\nS4 | 75 | 80\nS5 | 105 | 120\n\nWhat is the ratio of the total sale of store S3 for both years to the total sale of store S1 for both years?",
    "options": [
      "8:5",
      "3:7",
      "7:4",
      "4:5"
    ],
    "correct": 0,
    "answer": "8:5",
    "solution": "S3 = 60 + 100 = 160\nS1 = 40 + 60 = 100\nRatio = 160 : 100 = 8 : 5",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 896,
    "question": "Data — marks of a student in 5 subjects:\nSubject | 2018 | 2019\nMathematics | 33 | 68\nEnglish | 60 | 35\nScience | 70 | 40\nHindi | 55 | 45\nSocial Science | 46 | 20\n\nFind the ratio of total marks of 2018 to the total marks of 2019.",
    "options": [
      "66 : 23",
      "80 : 3",
      "44 : 15",
      "33 : 26"
    ],
    "correct": 3,
    "answer": "33 : 26",
    "solution": "2018 total = 33 + 60 + 70 + 55 + 46 = 264\n2019 total = 68 + 35 + 40 + 45 + 20 = 208\nRatio = 264 : 208 = 33 : 26",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 897,
    "question": "Data — production of television and fridge by companies:\nCompany | Television | Fridge\nP | 80 | 100\nQ | 70 | 50\nR | 60 | 40\nS | 50 | 70\nT | 90 | 55\n\nWhich of the following statement is NOT correct?\nI. The difference between average production of television and fridge by R and the average production of television and fridge by S are 10.\nII. The production of television and fridge by P is 20 percent of the production of television by T.",
    "options": [
      "Both I and II",
      "Neither I nor II",
      "Only I",
      "Only II"
    ],
    "correct": 3,
    "answer": "Only II",
    "solution": "I: R average = 50, S average = 60, difference = 10, so I is correct\nII: P total = 180, while 20% of 90 = 18, so II is wrong\nOnly II is not correct",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 898,
    "question": "Data — sales (in crores) of computers and smart phones:\nYear | Computers | Smart phones\n2018 | 30 | 20\n2019 | 50 | 36\n2020 | 55 | 60\n2021 | 56 | 68\n2022 | 64 | 70\n\nWhat is the difference between the average sale of computer and average sale of smart phones during these years?",
    "options": [
      "1 crores",
      "0.5 crores",
      "0.2 crores",
      "0.8 crores"
    ],
    "correct": 2,
    "answer": "0.2 crores",
    "solution": "Computers total = 255, average = 51\nSmart phones total = 254, average = 50.8\nDifference = 0.2 crores",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 899,
    "question": "Data — ACs sold by showrooms, 2013 to 2016:\nShowroom | 2013 | 2014 | 2015 | 2016\nA | 100 | 54 | 98 | 72\nB | 180 | 92 | 105 | 88\nC | 120 | 122 | 100 | 140\nD | 60 | 152 | 80 | 100\n\nHow much percent of AC sold by showroom B in 2014 is less than that of showroom D in 2016?",
    "options": [
      "10%",
      "14%",
      "8%",
      "12%"
    ],
    "correct": 2,
    "answer": "8%",
    "solution": "B in 2014 = 92; D in 2016 = 100\nLess by 8 out of 100\n= 8%",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 900,
    "question": "Data — income of two companies P and Q in seven years:\nYears | P | Q\nY1 | 200 | 250\nY2 | 350 | 150\nY3 | 500 | 650\nY4 | 650 | 450\nY5 | 600 | 550\nY6 | 450 | 700\nY7 | 400 | 500\n\nWhich of the following statement is NOT correct?\nI. The income of P in year Y1 is 20 percent less than the income of Q in the year Y1.\nII. The ratio of total income of P to the total income of Q in all years is 63 : 64.",
    "options": [
      "Only I",
      "Only II",
      "Both I and II",
      "Neither I nor II"
    ],
    "correct": 1,
    "answer": "Only II",
    "solution": "I: (250 − 200)/250 × 100 = 20% less, so I is correct\nTotal P = 3150, total Q = 3250\nRatio = 3150 : 3250 = 63 : 65, so II is not correct\nAnswer: Only II",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 901,
    "question": "Data — foreign trade by countries for 2015-2016 (in millions):\nCountry | Trade\nA | 98\nB | 145\nC | 286\nD | 432\nE | 496\nF | 590\nG | 625\nH | 696\nI | 788\nJ | 1078\n\nWhat was the ratio of minimum trade and maximum trade?",
    "options": [
      "8:5",
      "1:11",
      "4:11",
      "3:14"
    ],
    "correct": 1,
    "answer": "1:11",
    "solution": "Minimum = 98 (A), maximum = 1078 (J)\n98 : 1078 = 1 : 11",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 902,
    "question": "Data — marked price and selling price of 6 articles:\nArticles | Marked price | Selling price\nA | 750 | 650\nB | 600 | 450\nC | 650 | 500\nD | 450 | 400\nE | 850 | 650\nF | 350 | 300\n\nDiscount Percentage = [(Marked price − Selling price)/Marked price] × 100\nWhich of the following sequence is correct of discount percentage?",
    "options": [
      "E > C > B > F > A > D",
      "B > E > C > F > A > D",
      "D > A > F > C > E > B",
      "B > E > C > F > D > A"
    ],
    "correct": 1,
    "answer": "B > E > C > F > A > D",
    "solution": "A = 100/750 = 13.3%, B = 150/600 = 25%\nC = 150/650 = 23.1%, D = 50/450 = 11.1%\nE = 200/850 = 23.5%, F = 50/350 = 14.3%\nOrder: B > E > C > F > A > D",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 903,
    "question": "Data — number of boys in 8 schools as a percent of the total (total = 10000):\nSchool | Percent\nA | 19%\nB | 29%\nC | 12%\nD | 2%\nE | 8%\nF | 6%\nG | 14%\nH | 10%\n\nWhat is the ratio of central angle formed by sector C, D and F together to the central angle formed by sector A, G and H together?",
    "options": [
      "19 : 44",
      "17 : 39",
      "20 : 43",
      "44 : 21"
    ],
    "correct": 2,
    "answer": "20 : 43",
    "solution": "Central angles are in the ratio of the percentages\nC + D + F = 12 + 2 + 6 = 20\nA + G + H = 19 + 14 + 10 = 43\nRatio = 20 : 43",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 904,
    "question": "Data — students in six schools as a percent of the total (total = 4000):\nSchool | Percent\nE | 4%\nF | 16%\nG | 18%\nH | 23%\nI | 25%\nJ | 14%\n\nWhat is the difference between the central angle formed by sectors F and H together and the central angle formed by sectors I and G together?",
    "options": [
      "9.6 degree",
      "14.4 degree",
      "17.4 degree",
      "18.7 degree"
    ],
    "correct": 1,
    "answer": "14.4 degree",
    "solution": "F + H = 16 + 23 = 39%\nI + G = 25 + 18 = 43%\nDifference = 4% of 360° = 14.4°",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 905,
    "question": "Data — number of boys and girls in the schools:\nSchool | Number of boys | Number of girls\n1 | 44 | 56\n2 | 34 | 45\n3 | 47 | 34\n4 | 65 | 54\n5 | 45 | 32\n\nWhich school has minimum number of students?",
    "options": [
      "2",
      "3",
      "5",
      "1"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Totals: 1 = 100, 2 = 79, 3 = 81, 4 = 119, 5 = 77\nMinimum is school 5",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 906,
    "question": "Data — expenditure of a company (in lakh rupees) per annum:\nYear | Fuel | Transport | Salary | Tax\n2011 | 100 | 150 | 400 | 60\n2012 | 92 | 140 | 380 | 64\n2013 | 84 | 145 | 420 | 74\n2014 | 102 | 155 | 450 | 78\n2015 | 110 | 158 | 490 | 84\n\nWhat is the difference between the total expenditure on transport and total expenditure on salary in the given years?",
    "options": [
      "Rs.1392 lakh",
      "Rs.896 lakh",
      "Rs.2140 lakh",
      "Rs.748 lakh"
    ],
    "correct": 0,
    "answer": "Rs.1392 lakh",
    "solution": "Transport total = 150 + 140 + 145 + 155 + 158 = 748\nSalary total = 400 + 380 + 420 + 450 + 490 = 2140\nDifference = 2140 − 748 = Rs. 1392 lakh",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 907,
    "question": "Data — sales of 7 companies in degrees of a pie chart (total sales = 1080):\nCompany | Degrees\nJ | 33\nK | 41\nL | 152\nM | 24\nN | 39\nO | 57\nP | 14\n\nWhat is the ratio of the total sales of J, L, M and N to the total sales of K, N, O and P?",
    "options": [
      "151 : 248",
      "129 : 252",
      "248 : 151",
      "231 : 149"
    ],
    "correct": 2,
    "answer": "248 : 151",
    "solution": "Sales are in the ratio of the angles\nJ + L + M + N = 33 + 152 + 24 + 39 = 248\nK + N + O + P = 41 + 39 + 57 + 14 = 151\nRatio = 248 : 151",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 908,
    "question": "Data — number of engineers (in hundreds) in different countries:\nYear | China | Canada | India\n2019 | 210 | 120 | 240\n2020 | 420 | 320 | 360\n2021 | 540 | 180 | 540\n2022 | 620 | 280 | 340\n\nFind the average number of engineers in Canada in the given years.",
    "options": [
      "25000",
      "22500",
      "23000",
      "24500"
    ],
    "correct": 1,
    "answer": "22500",
    "solution": "Canada total = 120 + 320 + 180 + 280 = 900 hundred\nAverage = 900 ÷ 4 = 225 hundred = 22500",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 909,
    "question": "Data — students who appeared and passed in an exam from five schools:\nSchool | No. of students | Passed students\nA | 680 | 320\nB | 720 | 400\nC | 428 | 312\nD | 920 | 480\nE | 1100 | 640\n\nApproximately how much percent of total students who appeared in the exam are failed?",
    "options": [
      "57%",
      "47%",
      "44%",
      "54%"
    ],
    "correct": 2,
    "answer": "44%",
    "solution": "Total appeared = 3848, total passed = 2152\nFailed = 3848 − 2152 = 1696\nPercentage = 1696/3848 × 100 ≈ 44%",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 910,
    "question": "Data — demand and production of five articles:\nArticles | Demand | Production\nP | 400 | 500\nQ | 450 | 650\nR | 250 | 550\nS | 150 | 850\nT | 850 | 1050\n\nWhich of the following statement is correct?\nI. The value of average demand of all articles are 420.\nII. The production of P and Q together is 52.60 percent of the production of S and T together.",
    "options": [
      "Neither I nor II",
      "Only II",
      "Both I and II",
      "Only I"
    ],
    "correct": 3,
    "answer": "Only I",
    "solution": "Total demand = 400 + 450 + 250 + 150 + 850 = 2100; average = 420, so I is true\nP + Q production = 1150; S + T = 1900\n1150/1900 × 100 ≈ 60.5%, so II is false\nOnly I is correct",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 911,
    "question": "Data — price of 6 articles in degrees of a pie chart (total price of all 6 articles = Rs. 5760):\nArticle | Degrees\nJ | 100\nK | 42\nL | 116\nM | 33\nN | 15\nO | 54\n\nP1 = The difference between the average price of K and L and the average price of J and N.\nP2 = The total price of J, M, N and O.\nWhat is the value of (P1 + P2)?",
    "options": [
      "2426",
      "3576",
      "5426",
      "3232"
    ],
    "correct": 1,
    "answer": "3576",
    "solution": "1° = 5760 ÷ 360 = Rs. 16\nP1 = (42 + 116)/2 − (100 + 15)/2 = 79 − 57.5 = 21.5° = 344\nP2 = (100 + 33 + 15 + 54) = 202° = 3232\nP1 + P2 = 3576",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 912,
    "question": "Data — candidates who appeared in an entrance examination from four cities, and the ratio of passing to failing:\nCity | Candidates appeared | Ratio of passing and failing\nA | 660 | 5 : 6\nB | 650 | 2 : 3\nC | 500 | 3 : 2\nD | 630 | 4 : 5\n\nWhich city has the highest number of candidates who failed in the entrance examination and find its rate of per cent in that city, respectively?",
    "options": [
      "A, 50%",
      "B, 60%",
      "D, 60%",
      "C, 50%"
    ],
    "correct": 1,
    "answer": "B, 60%",
    "solution": "Failed: A = 660 × 6/11 = 360, B = 650 × 3/5 = 390\nC = 500 × 2/5 = 200, D = 630 × 5/9 = 350\nB has the most failures\nFail rate in B = 3/5 = 60%",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 913,
    "question": "Data — production of tyres (in lakhs) by three companies X, Y and Z:\nYear | X | Y | Z\n2010 | 50 | 55 | 45\n2011 | 40 | 60 | 50\n2012 | 55 | 50 | 60\n2013 | 45 | 55 | 60\n2014 | 60 | 50 | 45\n\nWhat is the difference between the average production per year of the company with the highest average production and that of the company with the lowest average production in lakhs?",
    "options": [
      "2",
      "6",
      "8",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "X total = 250, average 50\nY total = 270, average 54\nZ total = 260, average 52\nDifference = 54 − 50 = 4 lakhs",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 914,
    "question": "Data — percentage of the population in five villages in a year (total population of five villages = 50,000):\nVillage | Percentage\nA | 15%\nB | 20%\nC | 25%\nD | 30%\nE | 10%\n\nFind the ratio of population in villages B and D.",
    "options": [
      "1 : 3",
      "3 : 1",
      "2 : 3",
      "3 : 2"
    ],
    "correct": 2,
    "answer": "2 : 3",
    "solution": "B : D = 20% : 30%\n= 2 : 3",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 915,
    "question": "Data — export of fabrics from India during 2015 (central angle in degrees), fabrics A and C:\nFabric | Angle\nA | 72°\nC | 18°\n\nIf the income from one ton of fabric A is three times that from the fabric C, then the ratio between the income from A to C is:",
    "options": [
      "1 : 3",
      "3 : 1",
      "12 : 1",
      "6 : 1"
    ],
    "correct": 2,
    "answer": "12 : 1",
    "solution": "Quantity A : C = 72 : 18 = 4 : 1\nIncome per ton A : C = 3 : 1\nIncome A : C = 4 × 3 : 1 × 1 = 12 : 1",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 916,
    "question": "Data — number of students enrolled in a university for higher education:\nYear | Liberal Arts | Engineering\n2015 | 345 | 650\n2016 | 549 | 521\n2017 | 477 | 846\n2018 | 781 | 695\n\nThe average number of students enrolled per year in Liberal Arts is how much more or less than that in Engineering from 2015 to 2018?",
    "options": [
      "Less, 140",
      "Less, 127",
      "More, 140",
      "More, 127"
    ],
    "correct": 0,
    "answer": "Less, 140",
    "solution": "Liberal Arts total = 2152, average = 538\nEngineering total = 2712, average = 678\n538 is less than 678 by 140",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 917,
    "question": "Data — number of E-Cycles parking in a metro station from 12:00 P.M. to 6:00 P.M.:\nTime | Number of E-Cycles\n12 Noon | 35\n1 PM | 65\n2 PM | 45\n3 PM | 25\n4 PM | 45\n5 PM | 55\n6 PM | 45\n\nWhat will be the total collection from 2:00 P.M. to 6:00 P.M. when the parking charge is ₹3 per hour?",
    "options": [
      "₹625",
      "₹655",
      "₹645",
      "₹695"
    ],
    "correct": 2,
    "answer": "₹645",
    "solution": "E-Cycles from 2 PM to 6 PM = 45 + 25 + 45 + 55 + 45 = 215\nCollection = 215 × 3 = ₹645",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 918,
    "question": "Data — percentage share of cars sold by 8 companies (total 2,000 cars):\nCompany | Share\nC1 | 8%\nC2 | 22%\nC3 | 9%\nC4 | 11%\nC5 | 6%\nC6 | 4%\nC7 | 30%\nC8 | 10%\n\nThe average number of cars sold by C1 and C2 is how much percent less than the average number of cars sold by C7 and C8?",
    "options": [
      "66.66 percent",
      "33.33 percent",
      "16.66 percent",
      "25 percent"
    ],
    "correct": 3,
    "answer": "25 percent",
    "solution": "Average share of C1, C2 = (8 + 22)/2 = 15%\nAverage share of C7, C8 = (30 + 10)/2 = 20%\nPercent less = (20 − 15)/20 × 100 = 25%",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 919,
    "question": "Data — cost price and selling price of 5 articles:\nArticle | Cost price | Selling price\nA | 500 | 600\nB | 700 | 750\nC | 600 | 800\nD | 400 | 700\nE | 300 | 800\n\nWhat is the ratio of total cost price to total selling price of all articles?",
    "options": [
      "50 : 39",
      "49 : 72",
      "37 : 50",
      "50 : 73"
    ],
    "correct": 3,
    "answer": "50 : 73",
    "solution": "Total CP = 500 + 700 + 600 + 400 + 300 = 2500\nTotal SP = 600 + 750 + 800 + 700 + 800 = 3650\nRatio = 2500 : 3650 = 50 : 73",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 920,
    "question": "Data — sales of different sweets in the festive season (in thousands):\nSweet | Sale\nLaddu | 34\nGulab Jamun | 31\nRasmalai | 38\nShrikhand | 28\n\nWhich sweet had the maximum sale?",
    "options": [
      "Shrikhand",
      "Gulab Jamun",
      "Rasmalai",
      "Laddu"
    ],
    "correct": 2,
    "answer": "Rasmalai",
    "solution": "Compare the sales: 34, 31, 38, 28 thousand.\nThe highest is 38 thousand, for Rasmalai.",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 921,
    "question": "Data — marked price and selling price of 6 articles:\nArticle | Marked price | Selling price\nA1 | 650 | 550\nA2 | 500 | 350\nA3 | 550 | 400\nA4 | 350 | 300\nA5 | 750 | 550\nA6 | 250 | 200\n\nDiscount = Marked price − Selling price.\nJ1 = The value of average of discount of article A1, A2, A3 and A4.\nJ2 = The difference between marked price and selling price of all articles.\nWhat is the value of (J2 − J1)?",
    "options": [
      "592.5",
      "576.5",
      "587.5",
      "552.5"
    ],
    "correct": 2,
    "answer": "587.5",
    "solution": "Discounts: 100, 150, 150, 50, 200, 50\nJ1 = (100 + 150 + 150 + 50) ÷ 4 = 112.5\nJ2 = 3050 − 2350 = 700\nJ2 − J1 = 587.5",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 922,
    "question": "Data — runs scored and balls played by 5 batsmen:\nBatsman | No. of runs scored | No. of balls played\nP | 70 | 25\nQ | 80 | 60\nR | 90 | 50\nS | 110 | 160\nT | 40 | 40\n\nStrike rate = (Number of runs scored ÷ Number of balls played) × 100. Which of the batsman has the highest strike rate?",
    "options": [
      "P",
      "Q",
      "S",
      "R"
    ],
    "correct": 0,
    "answer": "P",
    "solution": "P = 70/25 × 100 = 280\nQ = 133.3, R = 180, S = 68.75, T = 100\nHighest strike rate is P",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 923,
    "question": "Data — production of 6 factories as a percent of total production (total = 1400):\nFactory | Share of production\nA | 16%\nB | 24%\nC | 30%\nD | 5%\nE | 4%\nF | 21%\n\nWhich of the following statement is correct?\nI. The central angle formed by sectors A and C together is 156.6°.\nII. The central angle formed by sector B, D and together F is 180°.",
    "options": [
      "Neither I nor II",
      "Only I",
      "Both I and II",
      "Only II"
    ],
    "correct": 3,
    "answer": "Only II",
    "solution": "A + C = 46%, angle = 0.46 × 360 = 165.6°, so I is false\nB + D + F = 24 + 5 + 21 = 50%, angle = 180°, so II is true\nOnly II is correct",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 924,
    "question": "Data — Trucks manufactured by six companies in a year (degrees of a pie chart; total trucks = 1800):\nCompany | Degrees\nD | 150°\nE | 25°\nF | 46°\nG | 22°\nH | 50°\nI | 67°\n\nNumber of trucks manufactured by D and F together is what percent of the number of trucks manufactured by G and I together?",
    "options": [
      "140.2 percent",
      "220.2 percent",
      "260.4 percent",
      "234.3 percent"
    ],
    "correct": 1,
    "answer": "220.2 percent",
    "solution": "D + F = 150° + 46° = 196°\nG + I = 22° + 67° = 89°\nRequired % = 196/89 × 100 ≈ 220.2%",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 925,
    "question": "Data — Marked price and discount of five articles:\nArticle | Marked price | Discount\nA | Rs. 350 | Rs. 70\nB | Rs. 650 | Rs. 75\nC | Rs. 450 | Rs. 66\nD | Rs. 750 | Rs. 72\nE | Rs. 850 | Rs. 80\n\nSelling price = Marked price − Discount.\nL1 = The value of average of discount of article C and D.\nL2 = Sum of the selling price of all articles.\nWhat is the value of (L1 + L2)?",
    "options": [
      "2756",
      "2687",
      "2816",
      "2618"
    ],
    "correct": 0,
    "answer": "2756",
    "solution": "L1 = (66 + 72)/2 = 69\nSelling prices: 280, 575, 384, 678, 770\nL2 = 2687\nL1 + L2 = 2756",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 926,
    "question": "Data — number of music systems sold by two companies, 2014 to 2017:\nYear | Company A | Company B\n2014 | 5640 | 6980\n2015 | 8412 | 10512\n2016 | 7148 | 8620\n2017 | 8424 | 10020\n\nWhat is the difference between the average sale of company A and company B?",
    "options": [
      "7406",
      "1627",
      "2016",
      "9033"
    ],
    "correct": 1,
    "answer": "1627",
    "solution": "Total A = 5640 + 8412 + 7148 + 8424 = 29624, average = 7406\nTotal B = 6980 + 10512 + 8620 + 10020 = 36132, average = 9033\nDifference = 9033 − 7406 = 1627",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 927,
    "question": "Data — number of accidents in a city during 2021, by vehicle:\nVehicle | Accidents\nThree wheelers | 220\nBuses | 180\nCars | 200\nTwo wheelers | 330\nTanker lorry | 70\n\nB = difference in accidents of two wheelers and buses. B is what percent of the total number of accidents?",
    "options": [
      "33%",
      "15%",
      "18%",
      "10%"
    ],
    "correct": 1,
    "answer": "15%",
    "solution": "B = 330 − 180 = 150\nTotal = 220 + 180 + 200 + 330 + 70 = 1000\nB as percent = 150/1000 × 100 = 15%",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 928,
    "question": "Data — Number of students who passed and failed in different classes:\nClass | Passed | Failed\n6 | 85 | 15\n7 | 60 | 40\n8 | 55 | 45\n9 | 40 | 60\n\nThe bar graph shows the number of students who passed and failed in different classes in a school. If the total number of students in each class is 100, find the percentage of students who passed the exam.",
    "options": [
      "25%",
      "65%",
      "60%",
      "55%"
    ],
    "correct": 2,
    "answer": "60%",
    "solution": "Total passed = 85 + 60 + 55 + 40 = 240\nTotal students = 4 × 100 = 400\nPercentage = 240/400 × 100 = 60%",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 929,
    "question": "Data — Number of buyers visiting four brand stores in a week:\nBrand | Number of buyers\nP | 400\nQ | 530\nR | 415\nS | 310\n\nThe following table shows the number of buyers visiting in four different brand stores in a week. The number of buyers in Brand R is how much percent more than the number of buyers in Brand P during this week?",
    "options": [
      "5.50%",
      "2.25%",
      "4.25%",
      "3.75%"
    ],
    "correct": 3,
    "answer": "3.75%",
    "solution": "Difference = 415 − 400 = 15\nPercent more = 15/400 × 100 = 3.75%",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 930,
    "question": "Data — Number of employees in 6 companies (central angle of pie chart):\nCompany | Degree\nP | 77°\nQ | 103°\nR | 39°\nS | 81°\nT | 40°\nU | 20°\n\nThe pie chart shows the number of employees in 6 different companies. The total number of employees in all these 6 companies is 15840. The number of employees in a particular company is shown in terms of degree with respect to the total number of employees in all these 6 companies.\nJ1 = The total number of employees in P, Q, S, T and U.\nJ2 = The difference between the total number of employees in P and Q and the total number of employees in T and U.\nWhat is the value of (J1 + J2)?",
    "options": [
      "19404",
      "6600",
      "16302",
      "12804"
    ],
    "correct": 0,
    "answer": "19404",
    "solution": "1° = 15840 ÷ 360 = 44 employees\nJ1 = 77 + 103 + 81 + 40 + 20 = 321°\nJ2 = (77 + 103) − (40 + 20) = 120°\nJ1 + J2 = 441° = 441 × 44 = 19404",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 931,
    "question": "Data — Expenditure of a family (in Rs.):\nArticles | 2018 | 2019\nEducation | 24000 | 30000\nHousing | 40000 | 48000\nEntertainment | 4000 | 3600\nFood | 15000 | 15500\nClothing | 5600 | 3800\n\nThe table shows the expenditure of a family in the year 2018 and 2019. What is the percent increase or decrease in the total expenditure in 2019 from 2018?",
    "options": [
      "20.33% increase",
      "11.44% decrease",
      "13.88% increase",
      "12.11% decrease"
    ],
    "correct": 2,
    "answer": "13.88% increase",
    "solution": "Total 2018 = 88600, total 2019 = 100900\nIncrease = 12300\n12300/88600 × 100 ≈ 13.88% increase",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 932,
    "question": "Data — Number of men and women in five societies:\nSocieties | Men | Women\nP | 440 | 320\nQ | 600 | 550\nR | 380 | 120\nS | 250 | 400\nT | 440 | 300\n\nThe table shows the number of Men and Women in five different societies. What is the difference between the total population of Society R and Women in Society P?",
    "options": [
      "180",
      "300",
      "210",
      "320"
    ],
    "correct": 0,
    "answer": "180",
    "solution": "Total population of R = 380 + 120 = 500\nWomen in P = 320\nDifference = 500 − 320 = 180",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 933,
    "question": "Data — Trucks manufactured by six companies (central angle of pie chart):\nCompany | Degree\nL | 180°\nM | 36°\nN | 72°\nP | 24°\nQ | 15°\nR | 33°\n\nThe pie chart shows the number of trucks manufactured by six companies in a year. Total trucks manufactured by all these six companies are 2160. Number of trucks manufactured by a particular company is shown in terms of degree with respect to the total number of trucks manufactured by all these six companies. Total number of trucks manufactured by L, N and Q is how much percent more than the total number of trucks manufactured by M and R?",
    "options": [
      "286.95 percent",
      "274.56 percent",
      "188.24 percent",
      "192.85 percent"
    ],
    "correct": 0,
    "answer": "286.95 percent",
    "solution": "L + N + Q = 180 + 72 + 15 = 267°\nM + R = 36 + 33 = 69°\nPercent more = (267 − 69)/69 × 100 = 198/69 × 100 = 286.9…%, which matches 286.95%",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 934,
    "question": "Data — Distance (in km) travelled by vehicles:\nVehicle | Monday | Tuesday | Wednesday\nA | 100 | 274 | 320\nB | 210 | 330 | 410\nC | 140 | 450 | 500\nD | 220 | 156 | 180\nE | 242 | 188 | 190\n\nThe table shows the distance (in km) travelled by different vehicles on Monday, Tuesday and Wednesday. Find the total distance travelled by vehicle A.",
    "options": [
      "694 km",
      "688 km",
      "710 km",
      "880 km"
    ],
    "correct": 0,
    "answer": "694 km",
    "solution": "Vehicle A: 100 + 274 + 320\n= 694 km",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 935,
    "question": "Data — Birthday months of 30 students of a class:\nMonth | Students\nJan | 5\nFeb | 4\nMar | 1\nApr | 1\nMay | 3\nJun | 2\nJul | 3\nAug | 6\nSep | 1\nOct | 2\nNov | 1\nDec | 1\n\nThe bar graph shows the birthday months of 30 students of a class. How many students have their birthday during Jul-Nov?",
    "options": [
      "15",
      "13",
      "8",
      "10"
    ],
    "correct": 1,
    "answer": "13",
    "solution": "Jul to Nov: 3 + 6 + 1 + 2 + 1\n= 13 students",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 936,
    "question": "Data — Number of eggs produced by five farms:\nYear | L | M | N | O | P\n2019 | 825 | 925 | 670 | 740 | 480\n2020 | 928 | 768 | 781 | 530 | 864\n2021 | 765 | 635 | 922 | 515 | 940\n2022 | 832 | 526 | 623 | 618 | 745\n\nWhat is the respective ratio of the dozens of eggs produced by farm M to farm P in the year 2020?",
    "options": [
      "8 : 9",
      "9 : 8",
      "7 : 8",
      "4 : 3"
    ],
    "correct": 0,
    "answer": "8 : 9",
    "solution": "2020: M = 768, P = 864\nRatio of dozens = ratio of eggs = 768 : 864\nDivide by 96: 8 : 9",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 937,
    "question": "Data — Number of players of a college taking part in football and cricket:\nYear | Cricket | Football\n2018 | 82 | 89\n2019 | 90 | 32\n2020 | 29 | 34\n2021 | 28 | 43\n2022 | 89 | 99\n\nThe bar graph shows the number of players of a college taking part in two games for five years. What is the total number of players playing cricket and football in 2019 and 2020?",
    "options": [
      "190",
      "195",
      "185",
      "180"
    ],
    "correct": 2,
    "answer": "185",
    "solution": "2019: 90 + 32 = 122\n2020: 29 + 34 = 63\nTotal = 185",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 938,
    "question": "Data — Number of voters in four villages:\nVillage | Total registered voters | People who voted (% of registered voters)\nP | 1100 | 68\nQ | 1450 | 62\nR | 1200 | 73\nS | 1124 | 87\n\nThe number of people who did not vote in village P is what percentage more than that who did not vote in village R?",
    "options": [
      "6 52/81%",
      "8 52/81%",
      "7 52/81%",
      "9 52/81%"
    ],
    "correct": 1,
    "answer": "8 52/81%",
    "solution": "Did not vote in P = 32% of 1100 = 352\nDid not vote in R = 27% of 1200 = 324\nPercent more = 28/324 × 100 = 700/81 = 8 52/81%",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 939,
    "question": "Data — Production of cement (in lakh bags):\nCompany | 2000 | 2001 | 2002 | 2003\nX | 30 | 50 | 50 | 40\nY | 40 | 40 | 50 | 30\nZ | 20 | 30 | 40 | 50\n\nThe bar graph indicates the production of cement by 3 companies X, Y and Z during the years 2000 − 2003. What is the ratio of the average production of company X during the period 2000 − 2003 to the production of company Y during the same period (in lakh bags)?",
    "options": [
      "17 : 16",
      "8 : 7",
      "12 : 17",
      "10 : 7"
    ],
    "correct": 0,
    "answer": "17 : 16",
    "solution": "X total = 30 + 50 + 50 + 40 = 170\nY total = 40 + 40 + 50 + 30 = 160\nSame number of years, so ratio of averages = 170 : 160 = 17 : 16",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 940,
    "question": "Data — production of tyres (in lakhs) by companies X, Y and Z:\nYear | X | Y | Z\n2010 | 50 | 55 | 45\n2011 | 40 | 60 | 50\n2012 | 55 | 50 | 60\n2013 | 45 | 55 | 60\n2014 | 60 | 50 | 45\n\nThe total production of company Z in 2012 and 2013 is what percentage of the total production of company X in 2010 and 2011?",
    "options": [
      "126.3%",
      "133.3%",
      "75%",
      "111.1%"
    ],
    "correct": 1,
    "answer": "133.3%",
    "solution": "Z in 2012 + 2013 = 60 + 60 = 120\nX in 2010 + 2011 = 50 + 40 = 90\n120/90 × 100 = 133.3%",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 941,
    "question": "Data — distance jogged by a woman each month in 2022:\nMonth | Distance (km)\nJan | 90\nFeb | 60\nMarch | 30\nApril | 30\nMay | 30\nJune | 60\nJuly | 60\nAug | 90\nSept | 30\nOct | 60\nNov | 90\nDec | 30\n\nWhat is the mean distance jogged by the woman in the year 2022?",
    "options": [
      "52.5 km",
      "55 km",
      "50 km",
      "60 km"
    ],
    "correct": 1,
    "answer": "55 km",
    "solution": "Total = 90+60+30+30+30+60+60+90+30+60+90+30 = 660 km\nMean = 660/12 = 55 km",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 942,
    "question": "Data — distance jogged (in km) by A and B:\nDay | A | B\nMonday | 3.5 | 2\nTuesday | 2.5 | 2.5\nWednesday | 3.5 | 3.5\nThursday | 4 | 4.5\nFriday | 4.5 | 4\nSaturday | 2 | 3.5\nSunday | 2.5 | 2\n\nIf 100 calories are burnt by jogging 1 km, what is the difference between the calories burnt by A and B in the given week?",
    "options": [
      "150 calories",
      "10 calories",
      "100 calories",
      "50 calories"
    ],
    "correct": 3,
    "answer": "50 calories",
    "solution": "A total = 3.5+2.5+3.5+4+4.5+2+2.5 = 22.5 km\nB total = 2+2.5+3.5+4.5+4+3.5+2 = 22 km\nDifference = 0.5 km × 100 = 50 calories",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 943,
    "question": "Data — employees in departments of an organisation:\nDepartment | Total employees | % females | % males\nIT | 640 | 45 | 55\nAccounts | 220 | 40 | 60\nProduction | 800 | 30 | 70\nHR | 360 | 65 | 35\nMarketing | 400 | 40 | 60\n\nFind the ratio of the number of females in production and HR departments together to the number of males in the IT and Accounts departments together.",
    "options": [
      "237 : 242",
      "227 : 323",
      "235 : 330",
      "235 : 340"
    ],
    "correct": 0,
    "answer": "237 : 242",
    "solution": "Females: 30% of 800 + 65% of 360 = 240 + 234 = 474\nMales: 55% of 640 + 60% of 220 = 352 + 132 = 484\n474 : 484 = 237 : 242",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 944,
    "question": "Data — marks (out of 100) of four students:\nStudent | English | Hindi | Math | Science\nA | 90 | 89 | 100 | 93\nB | 85 | 86 | 88 | 95\nC | 94 | 92 | 96 | 89\nD | 87 | 90 | 97 | 82\n\nThe average marks of Math and Hindi taken together of the four students is what per cent more/less (rounded off to 1 decimal place) than the average marks of English and Science taken together?",
    "options": [
      "More, 3.2%",
      "More, 2.4%",
      "Less, 2.4%",
      "Less, 3.2%"
    ],
    "correct": 0,
    "answer": "More, 3.2%",
    "solution": "Math + Hindi = 381 + 357 = 738\nEnglish + Science = 356 + 359 = 715\nSame count, so compare totals: (738 − 715)/715 × 100 ≈ 3.2%\nMath and Hindi is more by 3.2%",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 945,
    "question": "Data — favourite colours of 380 students in a class:\nColour | Number of students\nBlue | 45\nOrange | 20\nMagenta | 75\nRed | 58\nYellow | 97\nGreen | 85\n\nThe total number of students whose favourite colours are blue, magenta, red and yellow is what per cent (rounded off to the nearest integer) of the total number of students in the class?",
    "options": [
      "77%",
      "69%",
      "64%",
      "72%"
    ],
    "correct": 3,
    "answer": "72%",
    "solution": "Blue + Magenta + Red + Yellow = 45 + 75 + 58 + 97 = 275\n275/380 × 100 ≈ 72.4% ≈ 72%",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 946,
    "question": "Data — production of tyres (in lakhs) by companies X, Y and Z:\nYear | X | Y | Z\n2010 | 50 | 55 | 45\n2011 | 40 | 60 | 50\n2012 | 55 | 50 | 60\n2013 | 45 | 55 | 60\n2014 | 60 | 50 | 45\n\nWhat is the percentage increase in production of company X from 2011 to 2012?",
    "options": [
      "37.5%",
      "32.5%",
      "38.25%",
      "35%"
    ],
    "correct": 0,
    "answer": "37.5%",
    "solution": "X: 2011 = 40, 2012 = 55\nIncrease = 15/40 × 100 = 37.5%",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 947,
    "question": "Data — marks (out of 100) obtained by students in French and Geography:\nStudent | French | Geography\nA | 98 | 100\nB | 89 | 98\nC | 92 | 99\n\nWhat is the ratio of the average marks of the three students in Geography to that in French?",
    "options": [
      "32 : 28",
      "28 : 32",
      "33 : 31",
      "31 : 33"
    ],
    "correct": 2,
    "answer": "33 : 31",
    "solution": "Geography total = 297, French total = 279\nRatio of averages = 297 : 279 = 33 : 31",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 948,
    "question": "Data — percentage of students studying different courses in a college:\nCourse | Percentage\nBA | 25%\nBBA | 8%\nBCA | 12%\nB.Com | 21%\nB.Sc | 18%\nB.Tech | 16%\n\nThe ratio between the number of students studying in BCA and B.Sc, if the total number of students is 1200, is:",
    "options": [
      "14 : 27",
      "32 : 63",
      "7 : 9",
      "2 : 3"
    ],
    "correct": 3,
    "answer": "2 : 3",
    "solution": "BCA : B.Sc = 12% : 18% of the same total\n= 12 : 18 = 2 : 3",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 949,
    "question": "Data — centre and post-wise number of candidates:\nCentre | Officer | Clerk | Supervisor | Field Officer\nMumbai | 12000 | 18000 | 8000 | 200\nChennai | 8000 | 10000 | 6000 | 100\nHyderabad | 10000 | 12000 | 7000 | 150\nBengaluru | 9000 | 6000 | 5000 | 80\nKolkata | 14000 | 18000 | 6500 | 120\n\nWhich centre has the highest number of candidates?",
    "options": [
      "Mumbai",
      "Kolkata",
      "Chennai",
      "Hyderabad"
    ],
    "correct": 1,
    "answer": "Kolkata",
    "solution": "Mumbai = 38200, Chennai = 24100\nHyderabad = 29150, Bengaluru = 20080\nKolkata = 38620, the highest",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 950,
    "question": "Data — percentage of the total population of a town by age group, 2016:\nAge group (years) | Per cent\nup to 15 | 35\n16-30 | 18.5\n30-40 | 12.5\n40-50 | 25.77\n51 and above | 8.23\n\nThere are 2200 billion people below 40 years. How many billion people are in the age group 40-50?",
    "options": [
      "417",
      "1167",
      "274",
      "859"
    ],
    "correct": 3,
    "answer": "859",
    "solution": "Below 40 = 35 + 18.5 + 12.5 = 66%\n66% = 2200, so 1% = 33.33\n40-50 = 25.77 × 33.33 ≈ 859 billion",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 951,
    "question": "Data — monthly budget of a family (total income ₹9,000):\nHead | Share\nFood | 20%\nRent | 30%\nEducation | 20%\nCharity | 10%\nSavings | 20%\n\nWhat is the total expenditure on the heads - rent, savings, food and education?",
    "options": [
      "₹8,200",
      "₹8,100",
      "₹6,300",
      "₹6,500"
    ],
    "correct": 1,
    "answer": "₹8,100",
    "solution": "Rent + Savings + Food + Education = 30 + 20 + 20 + 20 = 90%\n90% of 9000 = ₹8,100",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 952,
    "question": "Data — percentage of students studying in different courses in a college:\nCourse | Percentage\nBA | 25%\nBBA | 8%\nBCA | 12%\nB.Com | 21%\nB.Sc | 18%\nB.Tech | 16%\n\nThe degree measure of angle for students studying in BBA is:",
    "options": [
      "32°",
      "36°",
      "48.8°",
      "28.8°"
    ],
    "correct": 3,
    "answer": "28.8°",
    "solution": "Angle = 8% of 360°\n= 0.08 × 360 = 28.8°",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 953,
    "question": "Data — production of transformers by five companies in 2022, January to June:\nMonth | P | Q | R | S | T\nJanuary | 145 | 140 | 177 | 163 | 140\nFebruary | 178 | 122 | 179 | 188 | 187\nMarch | 185 | 135 | 160 | 130 | 145\nApril | 150 | 130 | 169 | 148 | 172\nMay | 146 | 128 | 180 | 137 | 153\nJune | 128 | 145 | 195 | 148 | 170\n\nWhat is the difference between the total production of companies Q and R from the month January to June?",
    "options": [
      "260",
      "263",
      "280",
      "283"
    ],
    "correct": 0,
    "answer": "260",
    "solution": "Q total = 140 + 122 + 135 + 130 + 128 + 145 = 800\nR total = 177 + 179 + 160 + 169 + 180 + 195 = 1060\nDifference = 1060 − 800 = 260",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 954,
    "question": "Data — expenditure on six articles by two families A and B:\nArticles | A | B\nP | 40 | 120\nQ | 60 | 70\nR | 80 | 90\nS | 100 | 50\nT | 110 | 40\nU | 90 | 80\n\nWhich of the following statement is NOT correct?\nI. The expenditure on article R by A is 28.56 percent more than the expenditure on Q by B.\nII. The difference between average expenditure on article P and Q by A and the average expenditure on R and S by B is 20.",
    "options": [
      "Only II",
      "Both I and II",
      "Only I",
      "Neither I nor II"
    ],
    "correct": 2,
    "answer": "Only I",
    "solution": "I: R by A = 80, Q by B = 70; (80 − 70)/70 × 100 = 14.29%, so I is not correct\nII: average of P, Q by A = 50; average of R, S by B = 70; difference = 20, so II is correct\nOnly I is not correct",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 955,
    "question": "Data — total and male employees in 4 companies:\nCompany | Total employees | Male employees\nP | 1080 | 495\nQ | 1240 | 350\nR | 980 | 400\nS | 825 | 340\n\nWhat is the sum of female employees of company Q and company S?",
    "options": [
      "485",
      "890",
      "1240",
      "1375"
    ],
    "correct": 3,
    "answer": "1375",
    "solution": "Female in Q = 1240 − 350 = 890\nFemale in S = 825 − 340 = 485\nSum = 890 + 485 = 1375",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 956,
    "question": "Data — number of students in 6 different schools:\nSchools | Students\nA | 120\nB | 60\nC | 70\nD | 80\nE | 30\nF | 50\n\nThe number of students in school A is what percentage of number of students in school F?",
    "options": [
      "41.66 percent",
      "200 percent",
      "240 percent",
      "120 percent"
    ],
    "correct": 2,
    "answer": "240 percent",
    "solution": "Required % = 120/50 × 100\n= 240 percent",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 957,
    "question": "Data — amount spent on various sports by a school (in thousand):\nSport | Amount\nBasketball | 150\nCricket | 120\nHockey | 80\nTennis | 50\nFootball | 100\n\nThe amount spent on Hockey and Football is what percent of the amount spent on Basketball and Tennis?",
    "options": [
      "20%",
      "70%",
      "90%",
      "50%"
    ],
    "correct": 2,
    "answer": "90%",
    "solution": "Hockey + Football = 80 + 100 = 180\nBasketball + Tennis = 150 + 50 = 200\nRequired % = 180/200 × 100 = 90%",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 958,
    "question": "Data — number of jobs held by boys in 7 different cities:\nCity | Jobs\nDelhi | 230\nMumbai | 420\nRaipur | 340\nKolkata | 245\nPune | 654\nBhopal | 234\nKanpur | 321\n\nIn which of these city jobs held by boys is minimum?",
    "options": [
      "Raipur",
      "Pune",
      "Mumbai",
      "Delhi"
    ],
    "correct": 3,
    "answer": "Delhi",
    "solution": "Smallest values: Delhi 230, Bhopal 234, Kolkata 245\nMinimum is Delhi (230)",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 959,
    "question": "Data — number of students in five coaching centers:\nCenter | Students\nD | 600\nE | 524\nF | 315\nG | 816\nH | 625\n\nIn how many coaching centers the number of students is more than the average number of students of these centers?",
    "options": [
      "2",
      "3",
      "1",
      "4"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Total = 600 + 524 + 315 + 816 + 625 = 2880\nAverage = 2880 ÷ 5 = 576\nAbove average: D, G, H = 3 centers",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 960,
    "question": "Data — marks obtained by a student in five subjects (out of 50 each):\nSubject | Marks\nCS | 49\nHistory | 41\nEnglish | 49\nScience | 44\nSocial Science | 47\n\nWhat is the percentage of marks scored by the student?",
    "options": [
      "92.5%",
      "45%",
      "93%",
      "92%"
    ],
    "correct": 3,
    "answer": "92%",
    "solution": "Total = 49 + 41 + 49 + 44 + 47 = 230 out of 250\nPercentage = 230/250 × 100 = 92%",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 961,
    "question": "Data — sales of a company (pie chart values):\nYear | Sales\n2019 | 9\n2020 | 4\n2021 | 7\n2022 | 16\n\nThe difference in angles at the centre by sales in 2022 and 2019 is ______ degrees.",
    "options": [
      "50",
      "80",
      "60",
      "70"
    ],
    "correct": 3,
    "answer": "70",
    "solution": "Total = 9 + 4 + 7 + 16 = 36\nDifference = (16 − 9)/36 × 360°\n= 7 × 10 = 70°",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 962,
    "question": "Data — marks obtained by a student in five subjects:\nSubject | Marks\nGeography | 42\nHistory | 43\nCivics | 51\nHindi | 54\nCS | 50\n\nWhat is the difference between the minimum and maximum marks scored by the student?",
    "options": [
      "10",
      "4",
      "2",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Maximum = 54 (Hindi), minimum = 42 (Geography)\nDifference = 54 − 42 = 12",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 963,
    "question": "Data — sale of tickets in days of a week (share of total):\nDay | Share\nSunday | 22%\nMonday | 8%\nTuesday | 6%\nWednesday | 6%\nThursday | 8%\nFriday | 14%\nSaturday | 36%\n\nThe combined angle made at the centre by which days is equal to the angle made by Saturday?",
    "options": [
      "Sunday, Monday and Tuesday",
      "Tuesday, Wednesday and Thursday",
      "Monday, Tuesday and Wednesday",
      "Wednesday, Thursday and Friday"
    ],
    "correct": 0,
    "answer": "Sunday, Monday and Tuesday",
    "solution": "Equal angles means equal percentages; Saturday = 36%\nSunday + Monday + Tuesday = 22 + 8 + 6 = 36%\nOther options give 20%, 20% and 28%",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 964,
    "question": "Data — number of E-Cycles parked at a metro station from 12:00 P.M. to 6:00 P.M.:\nTime | 12 Noon | 1 PM | 2 PM | 3 PM | 4 PM | 5 PM | 6 PM\nNumber | 35 | 65 | 45 | 25 | 45 | 55 | 45\n\nHow many times the number of E-Cycles parked is more than average?",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Total = 35 + 65 + 45 + 25 + 45 + 55 + 45 = 315\nAverage = 315 ÷ 7 = 45\nValues above 45: 65 (1 PM) and 55 (5 PM)\nSo 2 times",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 965,
    "question": "Data — earnings of different schools (in ₹ crores) in different years:\nSchool | 2018 | 2019 | 2020 | 2021 | 2022\nP | 50 | 45 | 49 | 56 | 57\nQ | 46 | 48 | 50 | 55 | 62\nR | 70 | 65 | 63 | 68 | 63\nS | 38 | 47 | 56 | 60 | 69\nT | 48 | 37 | 52 | 69 | 77\n\nFind the ratio between the total earnings of schools P and R taken together in year 2020 to the total earnings of schools Q, S and T taken together in the year 2022.",
    "options": [
      "7 : 13",
      "7 : 19",
      "12 : 7",
      "12 : 13"
    ],
    "correct": 0,
    "answer": "7 : 13",
    "solution": "P + R in 2020 = 49 + 63 = 112\nQ + S + T in 2022 = 62 + 69 + 77 = 208\n112 : 208 = 7 : 13",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 966,
    "question": "Data — share of mobile phones sold by six companies in a year (total 500 phones):\nCompany | A | B | C | D | E | F\nShare | 13% | 57% | 6% | 4% | 5% | 15%\n\nWhat is the ratio of number of mobile phones sold by C to number of mobile phones sold by F?",
    "options": [
      "2 : 7",
      "5 : 2",
      "3 : 2",
      "2 : 5"
    ],
    "correct": 3,
    "answer": "2 : 5",
    "solution": "Both are shares of the same total, so compare percentages\nC : F = 6 : 15 = 2 : 5",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 967,
    "question": "Data — units of a product manufactured and sold by a company (in hundred):\nYear | Manufactured | Sold\n2018 | 440 | 350\n2019 | 500 | 450\n2020 | 320 | 300\n2021 | 450 | 400\n2022 | 290 | 200\n\nCalculate the total number of unsold products.",
    "options": [
      "30,000",
      "40,000",
      "50,000",
      "20,000"
    ],
    "correct": 0,
    "answer": "30,000",
    "solution": "Total manufactured = 440 + 500 + 320 + 450 + 290 = 2000 hundred\nTotal sold = 350 + 450 + 300 + 400 + 200 = 1700 hundred\nUnsold = 300 hundred = 30,000",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 968,
    "question": "Data — number of students in 6 different schools:\nSchool | J | K | L | M | N | P\nStudents | 360 | 180 | 210 | 240 | 90 | 150\n\nWhat is the total number of students in all schools?",
    "options": [
      "1340",
      "1020",
      "1230",
      "1180"
    ],
    "correct": 2,
    "answer": "1230",
    "solution": "360 + 180 + 210 + 240 + 90 + 150\n= 1230",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 969,
    "question": "Data — production of wheat in India (in thousand tonnes):\nYear | 2010 | 2011 | 2012 | 2013 | 2014 | 2015 | 2016 | 2017\nProduction | 55 | 70 | 80 | 100 | 75 | 90 | 90 | 70\n\nWhat was the percentage decline in the production of wheat from 2013 to 2014?",
    "options": [
      "25%",
      "5%",
      "15%",
      "35%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Decline = 100 − 75 = 25\n% decline = 25/100 × 100 = 25%",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 970,
    "question": "Data — production of raggi in 4 consecutive years (in tonnes):\nYear | 2017 | 2018 | 2019 | 2020\nProduction | 4000 | 4500 | 3000 | 2500\n\nIn which year the production of raggi is minimum?",
    "options": [
      "2020",
      "2017",
      "2019",
      "2018"
    ],
    "correct": 0,
    "answer": "2020",
    "solution": "Compare the values: 4000, 4500, 3000, 2500\nThe smallest is 2500, in 2020",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 971,
    "question": "Data — annual production of coffee of a country (in 1000 tonnes):\nYear | 2018 | 2019 | 2020 | 2021 | 2022\nProduction | 700 | 550 | 670 | 800 | 420\n\nWhat is the average production (in 1000 tonnes) of coffee for years 2018, 2019 and 2020?",
    "options": [
      "530",
      "810",
      "720",
      "640"
    ],
    "correct": 3,
    "answer": "640",
    "solution": "Sum = 700 + 550 + 670 = 1920\nAverage = 1920 ÷ 3 = 640",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 972,
    "question": "Data — Players in 6 tournaments (central angle of pie chart):\nTournament | Angle\nA | 54°\nB | 36°\nC | 108°\nD | 72°\nE | 60°\nF | 30°\n\nAverage number of players participated in A, B and F = 80. Total number of players participated in C and D are what percent of total number of players participated in the given 6 tournaments?",
    "options": [
      "40%",
      "30%",
      "25%",
      "50%"
    ],
    "correct": 3,
    "answer": "50%",
    "solution": "C + D = 108° + 72° = 180°\nShare = 180/360 × 100 = 50%\n(The average for A, B, F is not needed for a percentage.)",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 973,
    "question": "Data — Hours of study in a month:\nStudent | Hours\nST1 | 65\nST2 | 126\nST3 | 135\nST4 | 148\nST5 | 165\nST6 | 95\n\nFor the given 6 students, what is average hours of study per student in the given month?",
    "options": [
      "112.67",
      "122.33",
      "116.67",
      "128.33"
    ],
    "correct": 1,
    "answer": "122.33",
    "solution": "Total = 65 + 126 + 135 + 148 + 165 + 95 = 734\nAverage = 734/6 ≈ 122.33",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 974,
    "question": "Data — Accident claims from a region:\nAmount of claim (₹ thousand) | Frequency\n1–4 | 7\n4–7 | 53\n7–10 | 87\n10–13 | 56\n13–16 | 24\n16–19 | 16\n19–22 | 6\n22–25 | 5\n\nObtain the median (in thousand rupees) from this data. (Round off to two decimal places)",
    "options": [
      "9.31",
      "6.11",
      "8.65",
      "4.21"
    ],
    "correct": 0,
    "answer": "9.31",
    "solution": "N = 254, N/2 = 127\nCumulative: 7, 60, 147 → median class 7–10\nMedian = 7 + (127 − 60)/87 × 3 = 7 + 2.31 = 9.31",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 975,
    "question": "Data — number of plants in a garden by height (in cm), from a frequency polygon:\nHeight (cm) | Number of plants\n0-10 | 8\n10-20 | 15\n20-30 | 25\n30-40 | 17\n40-50 | 10\n50-60 | 5\n\nWhat is the total number of plants recorded?",
    "options": [
      "75",
      "80",
      "90",
      "85"
    ],
    "correct": 1,
    "answer": "80",
    "solution": "Total = 8 + 15 + 25 + 17 + 10 + 5\n= 80",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 976,
    "question": "Data — number of customers by spending (USD), from a histogram:\nSpending (USD) | Customers\n0-49 | 30\n50-99 | 45\n100-149 | 7\n150-199 | 3\n200-249 | 15\n\nThe number of customers spending more than USD 150 is what percentage of the number of customers spending less than USD 50? (Correct to one decimal place)",
    "options": [
      "40%",
      "55%",
      "60%",
      "75%"
    ],
    "correct": 2,
    "answer": "60%",
    "solution": "More than 150: 3 + 15 = 18\nLess than 50: 30\n18/30 × 100 = 60%",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 977,
    "question": "Data — market share (%) of five brands, from a pie chart:\nBrand | Share (%)\nA | 30\nB | 25\nC | 20\nD | 15\nE | 10\n\nIf the total annual revenue of the market is ₹50,00,000, what is the difference between the revenue of Brand A and the combined revenue of Brands D and E?",
    "options": [
      "₹5,00,000",
      "₹2,50,000",
      "₹5,50,000",
      "₹2,00,000"
    ],
    "correct": 1,
    "answer": "₹2,50,000",
    "solution": "A − (D + E) = 30% − 25% = 5%\n5% of 50,00,000 = ₹2,50,000",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 978,
    "question": "Data — sales (units) of two smartphone brands in the first four months of a year:\nMonth | Brand A | Brand B\nJanuary | 120 | 90\nFebruary | 150 | 110\nMarch | 130 | 140\nApril | 170 | 160\n\nWhat is the average monthly sales of Brand B over the four months?",
    "options": [
      "120 units",
      "125 units",
      "130 units",
      "135 units"
    ],
    "correct": 1,
    "answer": "125 units",
    "solution": "Brand B total = 90 + 110 + 140 + 160 = 500\nAverage = 500 ÷ 4 = 125 units",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 979,
    "question": "Data — Employee commute times (minutes) and number of employees:\nTime (minutes) | Employees\n20–30 | 35\n30–40 | 18\n40–50 | 11\n50–60 | 6\n60–70 | 0\n70–80 | 25\n80–90 | 15\n\nWhat is the total number of employees whose commute takes less than 50 minutes?",
    "options": [
      "38",
      "67",
      "42",
      "64"
    ],
    "correct": 3,
    "answer": "64",
    "solution": "Less than 50 minutes: 20–30, 30–40, 40–50\n35 + 18 + 11 = 64",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 980,
    "question": "Data — Number of sessions by duration (seconds):\nClass interval | Sessions\n1.0–1.4 | 2900\n1.5–1.9 | 4500\n2.0–2.4 | 2600\n2.5–2.9 | 4200\n3.0–3.4 | 3400\n\nIf the number of sessions in the interval 3.0–3.4 is reduced by 1000, what will be the approximate new percentage of this class?",
    "options": [
      "17.2%",
      "14.5%",
      "19.1%",
      "18.3%"
    ],
    "correct": 1,
    "answer": "14.5%",
    "solution": "Original total = 17600\nNew 3.0–3.4 count = 2400; new total = 16600\n2400/16600 × 100 ≈ 14.5%",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 981,
    "question": "Data — Percentage distribution of literate persons by age group in a survey sample:\nAge group | Share\n15–25 years | 40%\n26–35 years | 30%\n36–45 years | 15%\n46–55 years | 10%\n55+ years | 5%\n\nWhat is the ratio of the combined literacy share of the youngest and oldest age groups (15–25 years and 55+ years) to the combined literacy share of the remaining middle age groups (26–35, 36–45 and 46–55 years)?",
    "options": [
      "11:13",
      "8:11",
      "9:11",
      "13:17"
    ],
    "correct": 2,
    "answer": "9:11",
    "solution": "Youngest + oldest = 40 + 5 = 45%\nMiddle groups = 30 + 15 + 10 = 55%\nRatio = 45 : 55 = 9 : 11",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 982,
    "question": "Data — Coordination errors made by participants in a flight simulator:\nCoordination errors | Participants\n0 | 8\n1 | 15\n2 | 22\n3 | 30\n4 | 17\n5 | 8\n\nFind the total number of participants whose recorded errors lie outside the closed interval [a − 1, a + 1], where 'a' is the nearest integer to the arithmetic mean of the distribution.",
    "options": [
      "31",
      "33",
      "48",
      "70"
    ],
    "correct": 0,
    "answer": "31",
    "solution": "Total = 100; sum of errors = 0 + 15 + 44 + 90 + 68 + 40 = 257\nMean = 2.57, so a = 3; interval [2, 4]\nInside = 22 + 30 + 17 = 69\nOutside = 100 − 69 = 31",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 983,
    "question": "Data — Hourly wages of 3,000 workers in a manufacturing plant:\nWage range (₹ per hour) | Workers\nLess than 3.00 | 150\n3.01–4.50 | 580\n4.51–6.00 | 900\n6.01–7.50 | 500\n7.51–9.00 | 600\nMore than 9.00 | 270\nTotal | 3000\n\nUsing the data above, determine the median hourly wage of the employees. (Round off your answer to two decimal places.)",
    "options": [
      "₹6.23",
      "₹4.74",
      "₹5.98",
      "₹5.79"
    ],
    "correct": 3,
    "answer": "₹5.79",
    "solution": "N/2 = 1500\nCumulative: 150, 730, 1630 → median class 4.51–6.00\nMedian = 4.51 + (1500 − 730)/900 × 1.5\n= 4.51 + 1.28 ≈ ₹5.79",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 984,
    "question": "Data — Seats reserved in different classes of a train (capacity in brackets):\nDay | 2nd Class Non-AC (900) | 1st Class Non-AC (500) | III Tier AC (500) | II Tier AC (250) | I Tier AC (150)\nMonday | 750 | 410 | 390 | 240 | 145\nTuesday | 820 | 400 | 450 | 230 | 120\nWednesday | 730 | 360 | 480 | 220 | 130\nThursday | 640 | 480 | 490 | 190 | 122\nFriday | 700 | 490 | 495 | 210 | 140\n\nWhat is the ratio of the number of vacant seats in AC classes on Monday to the number of reservations in non-AC classes on Friday?",
    "options": [
      "238 : 17",
      "25 : 238",
      "343 : 9",
      "9 : 343"
    ],
    "correct": 1,
    "answer": "25 : 238",
    "solution": "Vacant AC seats on Monday = 110 + 10 + 5 = 125\nNon-AC reservations on Friday = 700 + 490 = 1190\nRatio = 125 : 1190 = 25 : 238",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 985,
    "question": "Data — Percentage-wise distribution of total sales of four products:\nProduct | 2023 | 2024\nMobiles | 40% | 35%\nLaptops | 20% | 30%\nTablets | 25% | 20%\nAccessories | 15% | 15%\n\nThe total sales in 2023 were ₹8 lakh and in 2024 were ₹10 lakh. By how much (in ₹) did the sales of laptops increase from 2023 to 2024?",
    "options": [
      "₹0.5 lakh",
      "₹1.5 lakh",
      "₹1 lakh",
      "₹1.4 lakh"
    ],
    "correct": 3,
    "answer": "₹1.4 lakh",
    "solution": "Laptops 2023 = 20% of 8 = ₹1.6 lakh\nLaptops 2024 = 30% of 10 = ₹3 lakh\nIncrease = ₹1.4 lakh",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 986,
    "question": "Data — Frequency of maths exam scores (out of 100) for Batch A and Batch B:\nScore | Batch A | Batch B\n0-20 | 5 | 10\n20-40 | 12 | 18\n40-60 | 25 | 22\n60-80 | 18 | 15\n80-100 | 10 | 5\n\nAssuming the class mid-points represent the marks of each class, which batch has the higher (estimated) average score?",
    "options": [
      "Batch A",
      "Batch B",
      "Both averages are equal",
      "Cannot be determined"
    ],
    "correct": 0,
    "answer": "Batch A",
    "solution": "Mid-points: 10, 30, 50, 70, 90; both batches have 70 students\nBatch A: 50 + 360 + 1250 + 1260 + 900 = 3820 → mean ≈ 54.6\nBatch B: 100 + 540 + 1100 + 1050 + 450 = 3240 → mean ≈ 46.3\nBatch A is higher",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 987,
    "question": "Data — Quantity of fruit sold (kg):\nFruit | Quantity (kg)\nApples | 120\nBananas | 150\nOranges | 90\nGrapes | 60\nMangoes | 100\n\nIf the fruits are ranked in descending order of quantity sold, what is the ratio of the combined sales of the top two fruits to the combined sales of the bottom two fruits?",
    "options": [
      "9:5",
      "11:5",
      "7:3",
      "5:2"
    ],
    "correct": 0,
    "answer": "9:5",
    "solution": "Top two: Bananas 150 + Apples 120 = 270\nBottom two: Oranges 90 + Grapes 60 = 150\nRatio = 270 : 150 = 9 : 5",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 988,
    "question": "Data — Literacy rate (%) by state:\nState | Male (%) | Female (%)\nKerala | 98 | 96\nRajasthan | 80 | 60\nBihar | 75 | 55\nTamil Nadu | 91 | 88\nGujarat | 89 | 82\n\nWhat is the average female literacy rate across the five listed states?",
    "options": [
      "76.2%",
      "75.8%",
      "77.4%",
      "78.0%"
    ],
    "correct": 0,
    "answer": "76.2%",
    "solution": "Sum of female rates = 96 + 60 + 55 + 88 + 82 = 381\nAverage = 381 ÷ 5 = 76.2%",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 989,
    "question": "Data — Distribution of favourite colours:\nColour | Share (%)\nBlue | 30\nGreen | 25\nRed | 20\nYellow | 15\nOther | 10\n\nSuppose the total number of respondents shown in the chart is 1,000. If 10% of the people who like red start liking yellow, and 20% of the people who like other colours start liking blue, what will be the new percentage of people who like blue?",
    "options": [
      "32%",
      "34%",
      "36%",
      "38%"
    ],
    "correct": 0,
    "answer": "32%",
    "solution": "Blue = 300 people; Other = 100 people\n20% of Other = 20 move to blue (the red to yellow shift does not affect blue)\nNew blue = 320 out of 1000 = 32%",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 990,
    "question": "Data — Number of cars observed in different time intervals (hours) of the day:\nTime | Cars\n6-7 | 70\n7-8 | 105\n8-9 | 128\n9-10 | 109\n10-11 | 97\n11-12 | 51\n\nFind the time interval in which more than 20% of the total cars passed.",
    "options": [
      "9-10",
      "7-8",
      "10-11",
      "8-9"
    ],
    "correct": 3,
    "answer": "8-9",
    "solution": "Total = 70 + 105 + 128 + 109 + 97 + 51 = 560\n20% of 560 = 112\nOnly 8-9 (128) exceeds 112",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 991,
    "question": "Data — Percentage distribution of study time:\nActivity | Time (%)\nMathematics | 35\nEnglish | 25\nGeneral Awareness | 20\nReasoning | 10\nRevision | 10\n\nSuppose a student's total study time is 40 hours per week. The student decides to improve efficiency in Mathematics by 20% (that is, gets the same learning outcome in 20% less time) and splits the time saved equally between Reasoning and Revision. What will be the new actual time spent on Reasoning (in minutes)?",
    "options": [
      "324 minutes",
      "244 minutes",
      "240 minutes",
      "304 minutes"
    ],
    "correct": 0,
    "answer": "324 minutes",
    "solution": "Maths = 35% of 40 h = 14 h = 840 min\nTime saved = 20% of 840 = 168 min; Reasoning gets 84 min\nReasoning = 10% of 40 h = 240 min\nNew Reasoning time = 240 + 84 = 324 min",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 992,
    "question": "Data — Skills of a sample of 200 software engineers:\nCategory | Number\nProficient in Python and Java | 50\nProficient in Python only | 70\nProficient in Java only | 60\nProficient in neither language | 20\n\nDetermine the ratio of those proficient in Python to those proficient in Java.",
    "options": [
      "11:12",
      "12:11",
      "7:6",
      "6:7"
    ],
    "correct": 1,
    "answer": "12:11",
    "solution": "Python = 50 + 70 = 120\nJava = 50 + 60 = 110\nRatio = 120 : 110 = 12 : 11",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 993,
    "question": "Examine the frequency polygon below to answer the following question.\nData — Number of participants by age group:\nAge group | Participants\n20-30 | 15\n30-40 | 28\n40-50 | 20\n50-60 | 12\n60-70 | 7\n70-80 | 3\n\nWhat is the total number of participants?",
    "options": [
      "75",
      "85",
      "90",
      "80"
    ],
    "correct": 1,
    "answer": "85",
    "solution": "Add all frequencies.\n15 + 28 + 20 + 12 + 7 + 3 = 85",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 994,
    "question": "Study the given histogram that shows the height (in cm) of 100 students in an athletic team and answer the question that follows.\nData — Number of students by height (cm):\nHeight | Frequency\n140-150 | 6\n150-160 | 12\n160-170 | 20\n170-180 | 24\n180-190 | 18\n190-200 | 16\n200-210 | 4\n\nExpress the number of students with height less than 170 cm as the percentage (correct to one decimal place) of the number of students with height more than 160 cm.",
    "options": [
      "53.7%",
      "29.1%",
      "46.3%",
      "73.5%"
    ],
    "correct": 2,
    "answer": "46.3%",
    "solution": "Less than 170 cm = 6 + 12 + 20 = 38\nMore than 160 cm = 20 + 24 + 18 + 16 + 4 = 82\nPercentage = 38/82 × 100 ≈ 46.3%",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 995,
    "question": "The pie chart shows the percentage distribution of literate individuals across different age groups in a survey sample.\nData — Literacy (%) by age group:\nAge group | Share\n15-25 years | 40%\n26-35 years | 30%\n36-45 years | 15%\n46-55 years | 10%\n55+ years | 5%\n\nWhat is the difference between the central angles (in degrees) formed at the center of the pie chart by the (26-35) years age group and the (36-45) years age group?",
    "options": [
      "62°",
      "54°",
      "48°",
      "37°"
    ],
    "correct": 1,
    "answer": "54°",
    "solution": "Difference in share = 30% − 15% = 15%\nAngle = 15% of 360° = 54°",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 996,
    "question": "An electronics store compared the sales of two brands of smartphones, Brand A and Brand B, over the first four months of a calendar year.\nData — Sales (units) of Brand A and Brand B:\nMonth | Brand A | Brand B\nJanuary | 120 | 90\nFebruary | 150 | 110\nMarch | 130 | 140\nApril | 170 | 160\n\nWhat is the total difference in sales between the two brands across the four months? Month-wise, in which month is the sales difference between the two brands the highest? (Answer respectively).",
    "options": [
      "70 units; January",
      "60 units; January",
      "60 units; February",
      "70 units; February"
    ],
    "correct": 3,
    "answer": "70 units; February",
    "solution": "Total A = 570, total B = 500 ⇒ difference = 70 units\nMonthly differences: Jan 30, Feb 40, Mar 10, Apr 10\nHighest in February",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 997,
    "question": "Read the following histogram which represents the time in minutes and the number of employees.\nData — Number of employees by time (minutes):\nTime | Employees\n8-9 | 16\n9-13 | 18\n13-18 | 23\n18-24 | 20\n24-31 | 11\n31-40 | 12\n40-50 | 10\n\nWhat percentage of employees spend more than 31 minutes?",
    "options": [
      "15%",
      "20%",
      "10%",
      "22%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Total = 16 + 18 + 23 + 20 + 11 + 12 + 10 = 110\nMore than 31 minutes = 12 + 10 = 22\n22/110 × 100 = 20%",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 998,
    "question": "Read the following frequency polygon which represents class interval (marks) and frequency (number of students).\nData — Exam scores out of 100:\nMarks | Students\n30-40 | 0\n40-50 | 5\n50-60 | 12\n60-70 | 25\n70-80 | 30\n80-90 | 18\n90-100 | 10\n\nIf the pass mark is fixed at 50, how many students failed the exam?",
    "options": [
      "2",
      "5",
      "12",
      "20"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Students scoring below 50 = 0 + 5 = 5",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 999,
    "question": "A psychological research study analyzes the frequency distribution of spatial-coordination errors made by participants using a complex flight simulator layout.\nData — Coordination errors vs number of participants:\nErrors | Participants\n0 | 8\n1 | 15\n2 | 22\n3 | 30\n4 | 17\n5 | 8\n\nIdentify the error category that has the highest frequency and the error categories that have the lowest non-zero frequency. What is the minimum absolute numerical difference between the numerical value of the highest-frequency category and the numerical value of any of the lowest non-zero frequency categories?",
    "options": [
      "5",
      "4",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Highest frequency (30) is at 3 errors.\nLowest non-zero frequency (8) is at 0 and 5 errors.\nDifferences: |3 − 0| = 3, |3 − 5| = 2\nMinimum = 2",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1000,
    "question": "Data — Daily production (in units) of 5 machines over 4 days:\nDay | M1 | M2 | M3 | M4 | M5\nDay 1 | 150 | 140 | 180 | 130 | 160\nDay 2 | 160 | 135 | 190 | 135 | 165\nDay 3 | 155 | 145 | 185 | 140 | 170\nDay 4 | 165 | 150 | 195 | 145 | 175\n\nWhat is the average daily production of Machine M3?",
    "options": [
      "187.5",
      "185",
      "190",
      "182.5"
    ],
    "correct": 0,
    "answer": "187.5",
    "solution": "M3 total = 180 + 190 + 185 + 195 = 750\nAverage = 750 ÷ 4 = 187.5",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1001,
    "question": "Data — Test scores (out of 100):\nStudent | Test 1 | Test 2 | Test 3\nStudent X | 82 | 78 | 85\nStudent Y | 88 | 86 | 90\n\nWhich student had a higher average score?",
    "options": [
      "Student X",
      "Student Y",
      "Both are equal",
      "Cannot be determined"
    ],
    "correct": 1,
    "answer": "Student Y",
    "solution": "X: (82 + 78 + 85) ÷ 3 = 245 ÷ 3 ≈ 81.7.\nY: (88 + 86 + 90) ÷ 3 = 264 ÷ 3 = 88.\nStudent Y has the higher average.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1002,
    "question": "Data — Imports and exports of a company (in units):\nYear | Imports | Exports\n2017 | 265 | 400\n2018 | 450 | 540\n2019 | 500 | 575\n2020 | 550 | 640\n\nThe ratio of the average exports of the company in 2018 and 2020 to the total imports in 2017 and 2019 is:",
    "options": [
      "118:153",
      "31:39",
      "41:51",
      "115:151"
    ],
    "correct": 0,
    "answer": "118:153",
    "solution": "Average exports (2018, 2020) = (540 + 640)/2 = 590\nTotal imports (2017, 2019) = 265 + 500 = 765\n590 : 765 = 118 : 153",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1003,
    "question": "The following graph represents the number distribution of all the directors in the film industry of country X by their birth origin.\nData — Number of directors by birth origin:\nOrigin | Directors\nChina | 27\nIndia | 57\nContinent of Europe | 51\nContinent of America | 54\nContinent of Africa | 81\n\nWhat is the ratio of the number of directors from the continent of America to the total number of directors?",
    "options": [
      "1:6",
      "1:5",
      "1:3",
      "1:4"
    ],
    "correct": 1,
    "answer": "1:5",
    "solution": "Total = 27 + 57 + 51 + 54 + 81 = 270\nAmerica : total = 54 : 270 = 1 : 5",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1004,
    "question": "Data — Price of cabbage (₹ per kg) over 12 months:\nMonth | Price\nJan | 40\nFeb | 30\nMar | 40\nApr | 80\nMay | 80\nJun | 80\nJul | 80\nAug | 50\nSep | 50\nOct | 50\nNov | 40\nDec | 40\n\nWhat is the median price?",
    "options": [
      "55",
      "60",
      "50",
      "40"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "Sorted: 30, 40, 40, 40, 40, 50, 50, 50, 80, 80, 80, 80\nMedian = average of 6th and 7th values = (50 + 50)/2 = 50",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1005,
    "question": "Study the given histogram, which shows the battery life of cycles (in hours) and the number of cycles (frequency).\nData — Number of cycles by battery life (hours):\nBattery life | Cycles\n5.0-5.9 | 3\n6.0-6.9 | 10\n7.0-7.9 | 18\n8.0-8.9 | 16\n9.0-9.9 | 3\n\nWhat percentage of cycles have battery life less than 7 hours?",
    "options": [
      "64%",
      "62%",
      "32%",
      "26%"
    ],
    "correct": 3,
    "answer": "26%",
    "solution": "Total = 3 + 10 + 18 + 16 + 3 = 50\nLess than 7 hours = 3 + 10 = 13\n13/50 × 100 = 26%",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1006,
    "question": "The following pie-chart presents the percentage distribution of the population across five different regions.\nData — Population share (%) by region:\nRegion | Share\nRegion A | 28%\nRegion B | 22%\nRegion C | 20%\nRegion D | 18%\nRegion E | 12%\n\nIf the population of Region A is 70,000, what is the population of Region E?",
    "options": [
      "25,000",
      "30,000",
      "35,000",
      "40,000"
    ],
    "correct": 1,
    "answer": "30,000",
    "solution": "28% = 70,000 ⇒ 1% = 2,500\nRegion E = 12 × 2,500 = 30,000",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1007,
    "question": "Read the following frequency polygon of mall store footfall, with time spent in the mall (minutes) and number of visitors.\nData — Number of visitors by time spent (minutes):\nTime | Weekday | Weekend\n0-30 | 0 | 0\n30-60 | 34 | 20\n60-90 | 100 | 65\n90-120 | 85 | 120\n120-150 | 30 | 95\n150-180 | 22 | 31\n180-210 | 0 | 0\n\nUsing the standard continuous distribution formula for estimating statistical parameters, what is the approximate median time (in minutes) spent by a visitor on weekdays?",
    "options": [
      "65.5 minutes",
      "90.5 minutes",
      "71.5 minutes",
      "83.5 minutes"
    ],
    "correct": 1,
    "answer": "90.5 minutes",
    "solution": "Weekday total N = 271 ⇒ N/2 = 135.5\nCumulative: 0, 34, 134, 219 ⇒ median class 90-120 (L = 90, cf = 134, f = 85, h = 30)\nMedian = 90 + (135.5 − 134)/85 × 30 ≈ 90.5 minutes",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 1008,
    "question": "A regional network operator measures the data recovery success speed of two distinct server nodes (Node A and Node B) across four testing scenarios.\nData — Data recovery (terabytes/hr):\nScenario | Node A | Node B\nScenario 1 | 40 | 35\nScenario 2 | 55 | 60\nScenario 3 | 30 | 45\nScenario 4 | 65 | 50\n\nFind the absolute numerical difference between the maximum recovery speed recorded by Node A and the minimum recovery speed recorded by Node B, and also that between the minimum recovery speed recorded by Node A and the maximum recovery speed recorded by Node B, respectively.",
    "options": [
      "35 terabytes/hr, 25 terabytes/hr",
      "25 terabytes/hr, 35 terabytes/hr",
      "35 terabytes/hr, 30 terabytes/hr",
      "30 terabytes/hr, 30 terabytes/hr"
    ],
    "correct": 3,
    "answer": "30 terabytes/hr, 30 terabytes/hr",
    "solution": "Max of A = 65, min of B = 35 ⇒ difference = 30\nMin of A = 30, max of B = 60 ⇒ difference = 30",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1009,
    "question": "Data — number of days (frequency) by units sold per day, Product X vs Product Y, over a month:\nUnits sold | Product X | Product Y\n0-10 | 5 | 5\n11-20 | 10 | 5\n21-30 | 15 | 15\n31-40 | 5 | 10\n41-50 | 0 | 5\n\nWhat is the modal class (interval with the highest frequency) for Product X and Product Y respectively?",
    "options": [
      "Product X: 11-20, Product Y: 31-40",
      "Product X: 21-30, Product Y: 21-30",
      "Product X: 21-30, Product Y: 31-40",
      "Product X: 11-20, Product Y: 21-30"
    ],
    "correct": 1,
    "answer": "Product X: 21-30, Product Y: 21-30",
    "solution": "Product X: highest frequency 15 in 21-30\nProduct Y: highest frequency 15 in 21-30",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1010,
    "question": "Data — number of students in each class:\nClass | Students\nClass I | 45\nClass II | 50\nClass III | 40\nClass IV | 60\nClass V | 40\n\nSuppose the average score of students in each class is as follows: Class I − 60, Class II − 70, Class III − 55, Class IV − 65, Class V − 75. What is the overall average score of all students combined?",
    "options": [
      "65.1",
      "64.6",
      "64.2",
      "63.8"
    ],
    "correct": 0,
    "answer": "65.1",
    "solution": "Total marks = 45×60 + 50×70 + 40×55 + 60×65 + 40×75\n= 2700 + 3500 + 2200 + 3900 + 3000 = 15300\nTotal students = 235\nAverage = 15300 ÷ 235 ≈ 65.1",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1011,
    "question": "Data — fuel consumption (litres) by vehicle type:\nVehicle | Petrol (L) | Diesel (L)\nCar | 45 | 60\nBus | 10 | 90\nBike | 50 | 5\nTruck | 15 | 100\nVan | 30 | 60\n\nWhat is the total fuel consumption (petrol + diesel) for all vehicle types combined, and which vehicle type contributes the least to it?",
    "options": [
      "465 L; Bus",
      "465 L; Bike",
      "470 L; Van",
      "475 L; Bike"
    ],
    "correct": 1,
    "answer": "465 L; Bike",
    "solution": "Car 105, Bus 100, Bike 55, Truck 115, Van 90\nTotal = 105 + 100 + 55 + 115 + 90 = 465 L\nLeast is Bike (55 L)",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1012,
    "question": "Data — daily wages (in ₹) of workers and number of workers:\nWages (₹) | Workers\n150-160 | 55\n160-170 | 80\n170-180 | 108\n180-190 | 117\n190-200 | 150\n200-210 | 105\n210-220 | 70\n\nFind the probability of selecting a worker whose wage lies in the modal class. (round to two decimal places)",
    "options": [
      "0.14",
      "0.22",
      "0.31",
      "0.43"
    ],
    "correct": 1,
    "answer": "0.22",
    "solution": "Total workers = 55+80+108+117+150+105+70 = 685\nModal class 190-200 has 150 workers\nProbability = 150 ÷ 685 ≈ 0.22",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1013,
    "question": "Data — percentage distribution of employees by department:\nDepartment | Percentage\nEngineering | 35%\nSales | 25%\nMarketing | 15%\nHR | 10%\nOperations | 15%\n\nIf one employee is selected at random, what is the probability that the employee works in either HR or Operations?",
    "options": [
      "0.50",
      "0.18",
      "0.25",
      "0.36"
    ],
    "correct": 2,
    "answer": "0.25",
    "solution": "HR + Operations = 10% + 15% = 25%\nProbability = 0.25",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1014,
    "question": "Data — percentage distribution of water sources used for irrigation:\nSource | Percentage\nCanal | 45%\nTube Well | 30%\nTank | 15%\nRainwater Harvesting | 10%\n\nIf the total volume of water used from Canals is 14,000 litres more than the volume of water used from Tube Wells, calculate the approximate total combined volume of water used from Tanks and Rainwater Harvesting combined.",
    "options": [
      "31,300 litres",
      "36,220 litres",
      "23,333 litres",
      "26,233 litres"
    ],
    "correct": 2,
    "answer": "23,333 litres",
    "solution": "Canal − Tube Well = 15% = 14,000 litres\nTank + Rainwater = 25%\n= 14,000 × 25/15 ≈ 23,333 litres",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1015,
    "question": "Data — number of workers by experience level in two departments:\nExperience Level | Dept X | Dept Y\n< 5 years | 8 | 6\n5-10 years | 12 | 10\n> 10 years | 5 | 4\n\nWhat is the ratio of workers with < 10 years experience in Dept X to Dept Y?",
    "options": [
      "2:1",
      "20:6",
      "4:3",
      "5:4"
    ],
    "correct": 3,
    "answer": "5:4",
    "solution": "Dept X: 8 + 12 = 20\nDept Y: 6 + 10 = 16\nRatio = 20 : 16 = 5 : 4",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1016,
    "question": "Data — sales of 3 items over 3 months:\nItem | Jan | Feb | Mar\nX | 150 | 180 | 170\nY | 120 | 110 | 130\nZ | 200 | 210 | 190\n\nWhich item had the highest average sales?",
    "options": [
      "X",
      "Y",
      "Z",
      "X and Z equal"
    ],
    "correct": 2,
    "answer": "Z",
    "solution": "Totals: X = 500, Y = 360, Z = 600\nZ has the highest total, so the highest average (200)",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1017,
    "question": "Data — number of students by height class (cm):\nHeight class | Number of students\n150-155 | 15\n155-160 | 13\n160-165 | 10\n165-170 | 14\n170-175 | 12\n175-180 | 6\n\nWhich class is the median class?",
    "options": [
      "150-155",
      "155-160",
      "160-165",
      "165-175"
    ],
    "correct": 2,
    "answer": "160-165",
    "solution": "Total = 70, so N/2 = 35\nCumulative: 15, 28, 38, …\nThe 35th value falls in 160-165",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1018,
    "question": "Data — percentage share of transport modes used in a city:\nMode | Share (%)\nPublic Bus | 40\nMetro Rail | 20\nPersonal Car | 15\nTwo-Wheeler | 15\nWalking/Cycling | 10\n\nSuppose the city intends to increase the share of 'Metro Rail' by 5% while decreasing the share of 'Public Bus' by 5%, keeping all other modes of transport unchanged. What will be the resulting ratio of 'Metro Rail' users to 'Walking/Cycling' users?",
    "options": [
      "2:1",
      "5:2",
      "4:1",
      "3:2"
    ],
    "correct": 1,
    "answer": "5:2",
    "solution": "New Metro Rail share = 20 + 5 = 25%\nWalking/Cycling stays 10%\nRatio = 25 : 10 = 5 : 2",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1019,
    "question": "Data — number of mall visitors by time spent (minutes):\nTime (min) | Weekday | Weekend\n0-30 | 0 | 0\n30-60 | 34 | 20\n60-90 | 100 | 65\n90-120 | 85 | 120\n120-150 | 30 | 95\n150-180 | 22 | 31\n180-210 | 0 | 0\n\nSuppose the mall management charges a dynamic parking fee based on the time spent by visitors: ₹50 for under 60 minutes, ₹100 for 60–120 minutes, and ₹200 for over 120 minutes. What is the ratio of the total revenue collected on the Weekend compared to Weekdays from these mapped cohorts?",
    "options": [
      "139/102",
      "149/102",
      "149/155",
      "139/155"
    ],
    "correct": 1,
    "answer": "149/102",
    "solution": "Weekday: 34 × 50 + 185 × 100 + 52 × 200 = 1700 + 18500 + 10400 = 30600\nWeekend: 20 × 50 + 185 × 100 + 126 × 200 = 1000 + 18500 + 25200 = 44700\nRatio = 44700/30600 = 149/102",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 1020,
    "question": "Data — daily mobile usage of 100 students:\nHours per day | Students\n0-1 | 8\n1-2 | 15\n2-3 | 22\n3-4 | 25\n4-5 | 18\n5-6 | 9\n6-7 | 3\n\nA school counsellor randomly selects 1 student from this surveyed group of 100 to discuss screen time habits. What is the probability that the chosen student is a heavy user (spending 4 or more hours daily)?",
    "options": [
      "9/100",
      "3/10",
      "7/10",
      "18/100"
    ],
    "correct": 1,
    "answer": "3/10",
    "solution": "4 or more hours: 18 + 9 + 3 = 30 students\nProbability = 30/100 = 3/10",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1021,
    "question": "Data — number of car components produced by shift:\nShift | Components\nShift 1 | 60\nShift 2 | 75\nShift 3 | 60\nShift 4 | 101\nShift 5 | 83\nShift 6 | 61\n\nThe factory operates under a strict optimization baseline target requiring exactly 80 individual components to be produced during each shift. Shorter tallies introduce a deficit, while output above 80 introduces a surplus that can mitigate existing deficits. Find the net final component deficit remaining at the end of all six shifts, expressed as a percentage of the total baseline target for all six shifts combined, rounded to two decimal places.",
    "options": [
      "7.66%",
      "8.33%",
      "9.09%",
      "12.50%"
    ],
    "correct": 1,
    "answer": "8.33%",
    "solution": "Total produced = 60 + 75 + 60 + 101 + 83 + 61 = 440\nTarget = 6 × 80 = 480, net deficit = 40\n40/480 × 100 = 8.33%",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1022,
    "question": "Data — daily steps walked (class interval in hundreds of steps) and number of people:\nSteps (hundreds) | Number of people\n0-20 | 0\n20-40 | 3\n40-60 | 7\n60-80 | 14\n80-100 | 20\n100-120 | 11\n120-140 | 5\n140-160 | 0\n\nIf the minimum requirement for \"active walkers\" is 80 hundreds of steps, how many people qualify?",
    "options": [
      "25",
      "36",
      "49",
      "55"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "Classes from 80 hundreds upward: 80-100, 100-120, 120-140, 140-160\n20 + 11 + 5 + 0 = 36",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1023,
    "question": "Data — percentage distribution of an investor's portfolio:\nAsset class | Allocation (%)\nEquity | 40\nDebt Funds | 30\nGold | 15\nReal Estate | 10\nCash | 5\n\nAn investor decides that the combined valuation of their investment in Equity and Gold must be at least ₹2,20,000. What must be the minimum total value (in ₹) of the entire portfolio to satisfy this condition?",
    "options": [
      "₹4,00,000",
      "₹4,50,000",
      "₹5,00,000",
      "₹5,50,000"
    ],
    "correct": 0,
    "answer": "₹4,00,000",
    "solution": "Equity + Gold = 40% + 15% = 55%\n55% of total ≥ 2,20,000\nTotal ≥ 2,20,000 ÷ 0.55 = ₹4,00,000",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1024,
    "question": "Data — data recovery speed (Terabytes/hr) of two server nodes:\nScenario | Node A | Node B\nScenario 1 | 40 | 35\nScenario 2 | 55 | 60\nScenario 3 | 30 | 45\nScenario 4 | 65 | 50\n\nThe operational baseline requires a server node to maintain a data recovery speed strictly greater than 45 Terabytes/hr. Find the total number of individual node-instances across all scenarios that failed to meet this baseline.",
    "options": [
      "6",
      "5",
      "4",
      "3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Values not above 45: Node A 40, 30; Node B 35, 45\nTotal = 4",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1025,
    "question": "Data — Quarterly revenue:\nItem | Q1 | Q2 | Q3 | Q4\nProduct A | 45 | 55 | 50 | 60\nProduct B | 70 | 72 | 68 | 75\n\nWhat is the average quarterly revenue of Product B?",
    "options": [
      "Rs. 71.25 lakhs",
      "Rs. 71.5 lakhs",
      "Rs. 72 lakhs",
      "Rs. 72.5 lakhs"
    ],
    "correct": 0,
    "answer": "Rs. 71.25 lakhs",
    "solution": "Sum for Product B = 70 + 72 + 68 + 75 = 285\nAverage = 285 ÷ 4 = 71.25",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1026,
    "question": "Data — frequency of each class interval:\nClass interval | Frequency\n20-25 | 13\n25-30 | 17\n30-35 | 5\n35-40 | 15\n40-45 | 6\n45-50 | 4\n\nFind the median class of the data.",
    "options": [
      "30-35",
      "35-40",
      "25-30",
      "40-45"
    ],
    "correct": 2,
    "answer": "25-30",
    "solution": "Total N = 60, so N/2 = 30\nCumulative frequencies: 13, 30, 35, 50, 56, 60\nThe first class whose cumulative frequency reaches 30 is 25-30",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1027,
    "question": "Data — share of total population of seven villages in 2002, and % of each village's population below the poverty line:\nVillage | % of total population | % below poverty line\nX | 16 | 38\nY | 15 | 52\nZ | 11 | 42\nR | 16 | 51\nS | 11 | 49\nT | 21 | 46\nV | 10 | 58\n\nFind the population of village V if the population of village R living below the poverty line in 2002 is 11220.",
    "options": [
      "12750",
      "13750",
      "13000",
      "12000"
    ],
    "correct": 1,
    "answer": "13750",
    "solution": "Population of R = 11220 ÷ 0.51 = 22000\nR is 16% of the total, so total = 22000 ÷ 0.16 = 137500\nV = 10% of 137500 = 13750",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1028,
    "question": "Data — cost of three fruits (₹ per kg) in four cities of Uttar Pradesh:\nCity | Mango | Apple | Orange\nLucknow | 100 | 140 | 40\nKanpur | 80 | 120 | 60\nPrayagraj | 60 | 100 | 50\nAgra | 90 | 160 | 30\n\nIn which city is the difference between the cost of 1 kg of apple and cost of 1 kg of orange second highest?",
    "options": [
      "Agra",
      "Kanpur",
      "Lucknow",
      "Prayagraj"
    ],
    "correct": 2,
    "answer": "Lucknow",
    "solution": "Apple − Orange: Lucknow 100, Kanpur 60, Prayagraj 50, Agra 130\nHighest is Agra, second highest is Lucknow",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1029,
    "question": "Data — Frequency polygon of number of days:\nClass | Number of days\n0-50 | 4\n50-100 | 10\n100-150 | 18\n150-200 | 12\n200-250 | 6\n\nWhat are the x-axis values (class midpoints) used to plot the frequency polygon?",
    "options": [
      "0, 50, 100, 150, 200",
      "25, 75, 125, 175, 225",
      "50, 100, 150, 200, 250",
      "10, 30, 50, 70, 90"
    ],
    "correct": 1,
    "answer": "25, 75, 125, 175, 225",
    "solution": "A frequency polygon plots each frequency at the class midpoint\nMidpoint = (lower + upper)/2, e.g. (0 + 50)/2 = 25\nMidpoints: 25, 75, 125, 175, 225",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1030,
    "question": "Data — City-wise zone data:\nCity | Zone A | Zone B | Zone C\nDelhi | 320 | 310 | 330\nMumbai | 220 | 210 | 215\nKolkata | 290 | 280 | 275\nChennai | 250 | 240 | 245\nLucknow | 310 | 305 | 315\n\nWhich city has the lowest average value across all three zones?",
    "options": [
      "Mumbai",
      "Chennai",
      "Kolkata",
      "Lucknow"
    ],
    "correct": 0,
    "answer": "Mumbai",
    "solution": "Totals: Mumbai 645, Chennai 735, Kolkata 845, Lucknow 930, Delhi 960\nLowest total means lowest average\nMumbai (average 215)",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1031,
    "question": "Data — Annual budget allocation by department (%):\nDepartment | Share (%)\nSalaries | 25\nMarketing | 25\nResearch & Development | 20\nInfrastructure | 20\nMiscellaneous | 10\n\nIf the company decides to double the budget for 'Research & Development' by reducing the budget for 'Miscellaneous' and 'Infrastructure' equally, what will be the new percentage share of 'Miscellaneous' in the budget?",
    "options": [
      "0%",
      "5%",
      "2.5%",
      "4.5%"
    ],
    "correct": 0,
    "answer": "0%",
    "solution": "R&D goes from 20% to 40%, an extra 20%\nThis is taken equally: 10% from each of Miscellaneous and Infrastructure\nMiscellaneous = 10% − 10% = 0%",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1032,
    "question": "Data — Annual salaries of 105 employees (INR '000s):\nSalary range | Employees\n200-299 | 10\n300-399 | 25\n400-499 | 35\n500-599 | 20\n600-699 | 10\n700-799 | 5\n\nWhat percentage of employees earn between ₹300,000 and ₹499,999?",
    "options": [
      "50%",
      "60%",
      "57.14%",
      "80.67%"
    ],
    "correct": 2,
    "answer": "57.14%",
    "solution": "Employees in 300-399 and 400-499 = 25 + 35 = 60\nPercentage = 60 ÷ 105 × 100 ≈ 57.14%",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1033,
    "question": "A pie chart represents the sales of 4 different crops in a village. If the angle for wheat is 108°, what fraction of total sales does wheat represent?",
    "options": [
      "3/10",
      "3/8",
      "3/7",
      "3/5"
    ],
    "correct": 0,
    "answer": "3/10",
    "solution": "Fraction = angle ÷ 360°\n108/360 = 3/10",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1034,
    "question": "Data — Weekly electricity usage (kWh):\nApartment | Mon | Tue | Wed | Thu | Fri\nFlat 1 | 12 | 14 | 13 | 15 | 16\nFlat 2 | 18 | 17 | 19 | 16 | 18\n\nWhat is the overall average daily electricity usage for both flats?",
    "options": [
      "16 kWh",
      "15.8 kWh",
      "17 kWh",
      "14.5 kWh"
    ],
    "correct": 1,
    "answer": "15.8 kWh",
    "solution": "Flat 1 total = 70, Flat 2 total = 88\nTotal = 158 over 10 readings\nAverage = 158 ÷ 10 = 15.8 kWh",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1035,
    "question": "Data — production of vegetable oil (in lakh tonnes) by five factories, 1990 to 1994:\nFactory | 1990 | 1991 | 1992 | 1993 | 1994\nAlmond | 9.0 | 10.7 | 8.9 | 11.6 | 8.4\nCoco-Queen | 14.5 | 16.3 | 16.2 | 16.4 | 16.7\nNut-Megalo | 14.9 | 15.7 | 16.8 | 16.9 | 17.8\nVegeol | 7.6 | 8.4 | 7.4 | 7.9 | 8.7\nAppella | 21.0 | 22.6 | 23.1 | 22.2 | 23.9\n\nDuring which year was the total annual production of all five factories together the highest?",
    "options": [
      "1993",
      "1994",
      "1991",
      "1992"
    ],
    "correct": 1,
    "answer": "1994",
    "solution": "Totals: 1990 = 67.0, 1991 = 73.7, 1992 = 72.4\n1993 = 75.0, 1994 = 75.5\nHighest total is in 1994",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1036,
    "question": "Data — Frequency of maths exam scores (out of 100) for Batch A and Batch B:\nScore interval | Batch A | Batch B\n0–20 | 5 | 10\n20–40 | 12 | 18\n40–60 | 25 | 22\n60–80 | 18 | 15\n80–100 | 10 | 5\n\nIn the frequency polygon comparison of Batch A and Batch B, at which score interval is the difference in frequencies between the two batches the greatest?",
    "options": [
      "0–20",
      "20–40",
      "80–100",
      "40–60"
    ],
    "correct": 1,
    "answer": "20–40",
    "solution": "Differences: 0–20: 5, 20–40: 6, 40–60: 3, 60–80: 3, 80–100: 5\nThe greatest difference is 6, at 20–40.",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1037,
    "question": "Data — Number of students in each class:\nClass | Students\nClass I | 45\nClass II | 50\nClass III | 40\nClass IV | 60\nClass V | 40\n\nIf Class IV is split into two sections with an equal number of students, and Class III merges with one of these sections, what percentage of the total students would be in that merged section?",
    "options": [
      "30%",
      "32%",
      "34%",
      "36%"
    ],
    "correct": 0,
    "answer": "30%",
    "solution": "Total = 45 + 50 + 40 + 60 + 40 = 235\nMerged section = 30 + 40 = 70\n70/235 × 100 ≈ 29.8% ≈ 30%",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1038,
    "question": "Data — Internet users (in million):\nState | Urban | Rural\nUP | 40 | 25\nMaharashtra | 50 | 30\nTamil Nadu | 35 | 28\nBihar | 25 | 18\nKerala | 38 | 20\n\nWhat is the total number of internet users across all five states, and what approximate percentage of them are urban users?",
    "options": [
      "309 million total; 61% urban",
      "309 million total; 59% urban",
      "314 million total; 60% urban",
      "307 million total; 63% urban"
    ],
    "correct": 0,
    "answer": "309 million total; 61% urban",
    "solution": "Urban = 40 + 50 + 35 + 25 + 38 = 188\nRural = 25 + 30 + 28 + 18 + 20 = 121\nTotal = 309 million\nUrban share = 188/309 × 100 ≈ 61%",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1039,
    "question": "Data — Monthly household budget allocation:\nCategory | Share\nRent | 35%\nGroceries | 20%\nUtilities | 10%\nTransportation | 10%\nEntertainment | 10%\nSavings | 15%\n\nWhich three categories combined account for the same percentage as Rent?",
    "options": [
      "Utilities, Transportation, Entertainment",
      "Groceries, Entertainment, Savings",
      "Transportation, Entertainment, Savings",
      "Rent, Transportation, Savings"
    ],
    "correct": 2,
    "answer": "Transportation, Entertainment, Savings",
    "solution": "Rent = 35%\nTransportation + Entertainment + Savings = 10 + 10 + 15 = 35%",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1040,
    "question": "Data — Salary distribution in ABC Corporation (salary in thousand $):\nSalary range | Employees\n0–10 | 100\n10–20 | 200\n20–30 | 200\n30–40 | 300\n40–50 | 450\n50–60 | 400\n60–70 | 300\n70–80 | 200\n80–90 | 100\n90–100 | 0\n\nWhich of the following salary ranges has no employees?",
    "options": [
      "80–90 thousand",
      "0–10 thousand",
      "90–100 thousand",
      "60–70 thousand"
    ],
    "correct": 2,
    "answer": "90–100 thousand",
    "solution": "Only the 90–100 thousand range has 0 employees.",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1041,
    "question": "Data — Percentage distribution of energy consumption:\nSource | Share\nCoal | 30%\nNatural Gas | 20%\nPetroleum | 20%\nHydroelectric | 15%\nSolar & Wind | 15%\n\nThe total energy consumed is 10,000 units. The contribution from 'Coal' is reduced by one-fifth of its current amount. To keep the total energy consumption unchanged, the usage of 'Natural Gas' must be increased. Determine the percentage by which 'Natural Gas' consumption should be raised to compensate for the reduction in 'Coal'.",
    "options": [
      "45%",
      "40%",
      "30%",
      "35%"
    ],
    "correct": 2,
    "answer": "30%",
    "solution": "Coal = 3000 units; reduction = 3000/5 = 600\nNatural Gas = 2000 units, must rise by 600\nIncrease = 600/2000 × 100 = 30%",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1042,
    "question": "Data — Number of students by score interval on a Math Test (out of 100):\nScore interval | Number of students\n0-15 | 2\n15-30 | 5\n30-45 | 10\n45-60 | 18\n60-75 | 15\n75-90 | 7\n90-100 | 3\n\nWhat is the midpoint of the class interval with the highest frequency in this data set?",
    "options": [
      "52.5",
      "52",
      "45.2",
      "60.5"
    ],
    "correct": 0,
    "answer": "52.5",
    "solution": "Highest frequency is 18, for the interval 45-60.\nMidpoint = (45 + 60) ÷ 2 = 52.5",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1043,
    "question": "Data — Percentage distribution of staff across departments:\nDepartment | Staff share (%)\nEngineering | 35\nSales | 25\nMarketing | 15\nOperations | 15\nHR | 10\n\nIf the total number of employees in the HR department is 120, what is the difference between the combined number of employees in the Engineering and Sales departments and the combined number of employees in the Marketing and Operations departments?",
    "options": [
      "240",
      "360",
      "480",
      "560"
    ],
    "correct": 1,
    "answer": "360",
    "solution": "10% = 120, so 1% = 12.\nDifference = (35 + 25) − (15 + 15) = 30%\n30 × 12 = 360",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1044,
    "question": "Data — Coordination errors vs number of participants:\nCoordination errors | Number of participants\n0 | 8\n1 | 15\n2 | 22\n3 | 30\n4 | 17\n5 | 8\n\nFind the absolute difference between the median value and the arithmetic (weighted) mean of the given distribution.",
    "options": [
      "0.36",
      "0.43",
      "0.55",
      "0.60"
    ],
    "correct": 1,
    "answer": "0.43",
    "solution": "N = 100; Σfx = 0 + 15 + 44 + 90 + 68 + 40 = 257, so mean = 2.57\nCumulative: 8, 23, 45, 75 → 50th and 51st values are 3, so median = 3\nDifference = 3 − 2.57 = 0.43",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1045,
    "question": "Data — marks obtained by Riya and Rida in six subjects in the CBSE 12th exam (maximum marks: Maths, Physics, Chemistry 140 each; English, IP, Biology 180 each):\nSubject | Riya | Rida\nMaths | 80 | 50\nPhysics | 100 | 110\nChemistry | 130 | 120\nEnglish | 110 | 140\nIP | 150 | 130\nBiology | 170 | 160\n\nWhat is the difference between the percentage of marks obtained by Riya and Rida in IP?",
    "options": [
      "11.11%",
      "19%",
      "20%",
      "31%"
    ],
    "correct": 0,
    "answer": "11.11%",
    "solution": "IP maximum = 180\nDifference in marks = 150 − 130 = 20\nDifference in percentage = 20/180 × 100 = 11.11%",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1046,
    "question": "Data — units manufactured by a company:\nMonth | Units\nMay | 252\nJune | 350\nJuly | 380\nAugust | 425\nSeptember | 525\nOctober | 650\n\nIn which month did the company report the highest growth (in %) in production as compared with the respective previous month's production?",
    "options": [
      "July",
      "October",
      "June",
      "September"
    ],
    "correct": 2,
    "answer": "June",
    "solution": "June: 98/252 ≈ 38.9%\nJuly: 30/350 ≈ 8.6%; August: 45/380 ≈ 11.8%\nSeptember: 100/425 ≈ 23.5%; October: 125/525 ≈ 23.8%\nHighest growth is in June",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1047,
    "question": "Data — students enrolled and students placed in six engineering colleges:\nCollege | Enrolled | Placed\nA | 800 | 625\nB | 850 | 700\nC | 425 | 325\nD | 600 | 500\nE | 775 | 620\nF | 350 | 275\n\nWhat percent (correct up to two decimal places) of total enrolled students have got campus placements in colleges A, C, and F?",
    "options": [
      "86.67%",
      "77.78%",
      "82.78%",
      "79.67%"
    ],
    "correct": 1,
    "answer": "77.78%",
    "solution": "Placed in A, C, F = 625 + 325 + 275 = 1225\nEnrolled in A, C, F = 800 + 425 + 350 = 1575\n1225/1575 × 100 = 77.78%",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1048,
    "question": "Data — loan disbursed by four banks (in crores):\nBank | 2016 | 2017 | 2018 | 2019\nA | 10 | 15 | 20 | 22\nB | 5 | 10 | 15 | 18\nC | 20 | 25 | 15 | 20\nD | 5 | 10 | 25 | 20\n\nIn which year total disbursement of loans of banks A and B is exactly equal to the total disbursement of loans of banks C and D?",
    "options": [
      "2017",
      "2019",
      "2016",
      "2018"
    ],
    "correct": 1,
    "answer": "2019",
    "solution": "A + B: 15, 25, 35, 40\nC + D: 25, 35, 40, 40\nThey are equal only in 2019 (40 each)",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1049,
    "question": "Data — Number of participants by age group (frequency polygon):\nAge Group | Participants\n20-30 | 15\n30-40 | 25\n40-50 | 20\n50-60 | 10\n60-70 | 5\n70-80 | 0\n\nWhat is the total number of participants?",
    "options": [
      "75",
      "85",
      "90",
      "73"
    ],
    "correct": 0,
    "answer": "75",
    "solution": "Add all frequencies.\n15 + 25 + 20 + 10 + 5 + 0 = 75.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1050,
    "question": "Data — Number of employees by time taken (minutes), histogram:\nTime (minutes) | Employees\n6-9 | 20\n9-13 | 28\n13-18 | 15\n18-24 | 20\n24-31 | 8\n31-40 | 15\n40-50 | 14\n\nThe difference between the employees in the 9–13 and 24–31 intervals is approximately what percentage of the total number of employees?",
    "options": [
      "15%",
      "17%",
      "18%",
      "22%"
    ],
    "correct": 1,
    "answer": "17%",
    "solution": "Total = 20 + 28 + 15 + 20 + 8 + 15 + 14 = 120.\nDifference = 28 − 8 = 20.\n20/120 × 100 ≈ 16.7% ≈ 17%.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1051,
    "question": "Data — Percentage share of forest types in a region (pie chart):\nForest type | Share (%)\nTropical Evergreen | 30\nDeciduous | 35\nMangrove | 10\nAlpine | 15\nScrub | 10\n\nIf the region plans to consolidate the 'Tropical Evergreen' sector, which is 30%, with the 'Scrub' sector, which is 10%, and designate all the 'Alpine' forests, which make up 15%, under the 'Deciduous' category, then what will be the percentage of the 'Deciduous' category?",
    "options": [
      "35%",
      "40%",
      "45%",
      "50%"
    ],
    "correct": 3,
    "answer": "50%",
    "solution": "Merging Tropical Evergreen with Scrub does not change Deciduous.\nAlpine moves into Deciduous: 35% + 15%.\n= 50%.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1052,
    "question": "Data — Production of EVs and ICE vehicles (in thousands):\nYear | EV | ICE\n2023 | 40 | 160\n2024 | 70 | 140\n2025 | 112 | 120\n\nWhat is the percentage increase in EV production from the year 2023 to 2025, and what is the percentage decrease in ICE production from the year 2023 to 2024, respectively?",
    "options": [
      "180%, 25%",
      "75%, 25%",
      "75%, 12.5%",
      "180%, 12.5%"
    ],
    "correct": 3,
    "answer": "180%, 12.5%",
    "solution": "EV increase = (112 − 40)/40 × 100 = 180%.\nICE decrease = (160 − 140)/160 × 100 = 12.5%.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1053,
    "question": "Data — Technology in education sector, share of investment:\nSector | Percentage\nEdTech | 40%\nAR/VR Learning | 25%\nOnline Tutors | 15%\nExam Portals | 10%\nSkill Platforms | 10%\n\nAn investor initially allocated ₹12,00,000 based on the sector-wise percentages shown. In the next year, he decided to increase his investment in Online Tutors by 20% and decrease investment in AR/VR Learning by 10%, while keeping all other sector allocations the same. What is the new amount invested in Online Tutors?",
    "options": [
      "₹2,00,000",
      "₹2,16,000",
      "₹2,10,000",
      "₹2,25,000"
    ],
    "correct": 1,
    "answer": "₹2,16,000",
    "solution": "Online Tutors = 15% of 12,00,000 = ₹1,80,000\nIncrease by 20%: 180000 × 1.2 = ₹2,16,000",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1054,
    "question": "Data — Website traffic sources (visitors in thousands):\nSource | Desktop | Mobile\nOrganic Search | 250 | 350\nSocial Media | 75 | 170\nPaid Ads | 120 | 90\nDirect Traffic | 100 | 70\nReferral | 50 | 75\n\nThe website's total visitors from all sources (desktop + mobile) is 1,230,000. Given the data in the table, calculate the exact number of visitors from Organic Search (both desktop and mobile). If 5% of the Organic Search visitors bounce off the website immediately, how many visitors remain engaged? Round your answer to the nearest whole number.",
    "options": [
      "558000",
      "561000",
      "570000",
      "579000"
    ],
    "correct": 2,
    "answer": "570000",
    "solution": "Organic Search = 250 + 350 = 600 thousand = 6,00,000\nEngaged = 95% of 600000 = 5,70,000",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1055,
    "question": "Data — Weights of 45 people in a fitness club:\nWeight (kg) | Number of people\n40–45 | 5\n45–50 | 8\n50–55 | 12\n55–60 | 10\n60–65 | 7\n65–70 | 3\n\nWhat percentage of people weigh between 55 and 65 kg?",
    "options": [
      "37.8%",
      "40%",
      "44.5%",
      "50%"
    ],
    "correct": 0,
    "answer": "37.8%",
    "solution": "People in 55–60 and 60–65 = 10 + 7 = 17\nPercentage = 17/45 × 100 ≈ 37.8%",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1056,
    "question": "Data — Weights of 45 people in a fitness club:\nWeight (kg) | Number of people\n40–45 | 5\n45–50 | 8\n50–55 | 12\n55–60 | 10\n60–65 | 7\n65–70 | 3\n\nWhat is the approximate mid-point of the class interval with the least number of people?",
    "options": [
      "42.5",
      "67.5",
      "62.5",
      "72.5"
    ],
    "correct": 1,
    "answer": "67.5",
    "solution": "Least frequency is 3, in class 65–70\nMid-point = (65 + 70)/2 = 67.5",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1057,
    "question": "Data — number of students by height in two sections:\nHeight (m) | Section A | Section B\n1.55 | 6 | 5\n1.60 | 10 | 0\n1.62 | 14 | 15\n1.65 | 16 | 11\n1.68 | 9 | 8\n1.71 | 7 | 6\n1.75 | 5 | 4\n\nWhat is the ratio of the number of students with a height of 1.62 metres in Section A to the total number of students in Section A?",
    "options": [
      "14 : 67",
      "14 : 62",
      "1 : 4",
      "7 : 33"
    ],
    "correct": 0,
    "answer": "14 : 67",
    "solution": "Total in Section A = 6 + 10 + 14 + 16 + 9 + 7 + 5 = 67.\nStudents of height 1.62 m in A = 14.\nRatio = 14 : 67.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1058,
    "question": "Data — Percentage of 200 surveyed students by daily home-to-school commute distance:\nDistance (km) | Students (%)\n0–5 | 20\n5–10 | 35\n10–15 | 25\n15–20 | 12.5\n20–25 | 7.5\n\nHow many students travel 10 km or more to reach school?",
    "options": [
      "45",
      "70",
      "50",
      "90"
    ],
    "correct": 3,
    "answer": "90",
    "solution": "10 km or more = 25 + 12.5 + 7.5 = 45%\n45% of 200 = 90 students",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1059,
    "question": "Data — Video Lecture Completion Rate (%) and Average Assignment Quiz Score (%) for four certification paths:\nPath | Completion Rate (%) | Quiz Score (%)\nData Science | 75 | 82\nCybersecurity | 60 | 88\nCloud Computing | 80 | 74\nAI Engineering | 65 | 90\n\nA platform calculates an Engagement Efficiency Score (EES) for each path using the formula: EES = (Video Lecture Completion Rate × Average Assignment Quiz Score) / 100. What is the absolute difference in the EES between the certification path with the highest score and the certification path with the lowest score?",
    "options": [
      "2.30",
      "3.00",
      "6.40",
      "8.70"
    ],
    "correct": 3,
    "answer": "8.70",
    "solution": "EES: Data Science 61.5, Cybersecurity 52.8, Cloud 59.2, AI 58.5\nHighest 61.5, lowest 52.8\nDifference = 8.70",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1060,
    "question": "Data — Number of households by class interval (frequency polygon):\nClass | Households\n0-20 | 12\n20-40 | 28\n40-60 | 35\n60-80 | 20\n80-100 | 10\n\nWhat is the total number of households represented in this data?",
    "options": [
      "100",
      "105",
      "110",
      "115"
    ],
    "correct": 1,
    "answer": "105",
    "solution": "Total = 12 + 28 + 35 + 20 + 10\n= 105",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1061,
    "question": "Data — Percentage of students in each sport at a school academy:\nSport | Participation (%)\nCricket | 30\nFootball | 25\nBadminton | 20\nBasketball | 15\nOthers | 10\n\nThe academy suspends the Basketball programme. 2/3 of the Basketball students are moved to Cricket and the rest to Badminton. What will be the new ratio of the number of students in Cricket to the number in Badminton?",
    "options": [
      "7:8",
      "8:5",
      "4:9",
      "9:7"
    ],
    "correct": 1,
    "answer": "8:5",
    "solution": "Cricket = 30 + (2/3 × 15) = 40%\nBadminton = 20 + 5 = 25%\nRatio = 40 : 25 = 8 : 5",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1062,
    "question": "Data — Annualized return by asset class:\nAsset | Return (%)\nA | 18\nB | 14\nC | 28\nD | 9\nE | 19\n\nNayana invests a total of Rs. 50,000 across the five assets. She puts exactly 36% of the total into Asset A, and the remaining money is divided equally among the other four assets. Calculate the total profit Nayana makes at the end of the year across her entire portfolio.",
    "options": [
      "Rs. 8400",
      "Rs. 8480",
      "Rs. 8800",
      "Rs. 8840"
    ],
    "correct": 3,
    "answer": "Rs. 8840",
    "solution": "A: 18000 × 18% = 3240\nOthers: 32000 ÷ 4 = 8000 each\n8000 × (14 + 28 + 9 + 19)% = 8000 × 70% = 5600\nTotal = 3240 + 5600 = Rs. 8840",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1063,
    "question": "Data — Weights of 45 people in a fitness club:\nWeight (kg) | Number of people\n40–45 | 5\n45–50 | 8\n50–55 | 12\n55–60 | 10\n60–65 | 7\n65–70 | 3\n\nIf the club wants to create two groups, light (below 55 kg) and heavy (55 kg and above), how many people fall into each group?",
    "options": [
      "Light: 25, Heavy: 20",
      "Light: 20, Heavy: 25",
      "Light: 30, Heavy: 15",
      "Light: 15, Heavy: 30"
    ],
    "correct": 0,
    "answer": "Light: 25, Heavy: 20",
    "solution": "Light = 5 + 8 + 12 = 25\nHeavy = 10 + 7 + 3 = 20",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1064,
    "question": "Data — Weights of 45 people in a fitness club:\nWeight (kg) | Number of people\n40–45 | 5\n45–50 | 8\n50–55 | 12\n55–60 | 10\n60–65 | 7\n65–70 | 3\n\nIf the club decides to award a prize to the weight interval with people closest to the average weight of the group, which class interval is most likely to receive the prize?",
    "options": [
      "45–50 kg",
      "50–55 kg",
      "55–60 kg",
      "60–65 kg"
    ],
    "correct": 1,
    "answer": "50–55 kg",
    "solution": "Using mid-values: 42.5×5 + 47.5×8 + 52.5×12 + 57.5×10 + 62.5×7 + 67.5×3 = 2437.5\nMean = 2437.5 ÷ 45 ≈ 54.2 kg\nThis lies in the 50–55 kg interval.",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1065,
    "question": "Data — Number of graduates by department, 2024, Zenith National University:\nDepartment | Graduates\nEngineering | 320\nMedicine | 210\nLaw | 160\nArts | 280\nCommerce | 230\n\nIf each graduate from Commerce contributes ₹5,000 to the alumni fund, and graduates from other departments contribute ₹4,000 each, what is the total fund collected?",
    "options": [
      "₹50,00,000",
      "₹50,30,000",
      "₹49,50,000",
      "₹51,00,000"
    ],
    "correct": 1,
    "answer": "₹50,30,000",
    "solution": "Commerce: 230 × 5,000 = ₹11,50,000\nOthers: (320 + 210 + 160 + 280) × 4,000 = 970 × 4,000 = ₹38,80,000\nTotal = ₹50,30,000",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1066,
    "question": "Data — Production share (%) of five crops:\nCrop | Share (%)\nWheat | 32\nRice | 28\nMaize | 15\nPulses | 15\nOthers | 10\n\nA market analyst wants to re-cluster the chart into three primary economic sectors: Sector I (Cereals): Wheat + Rice + Maize; Sector II (Proteins): Pulses; Sector III (Miscellaneous): Others. What is the difference between the central angle of Sector I and the combined central angles of Sector II and Sector III?",
    "options": [
      "90°",
      "180°",
      "120°",
      "45°"
    ],
    "correct": 1,
    "answer": "180°",
    "solution": "Sector I = 32 + 28 + 15 = 75% = 270°\nSectors II + III = 15 + 10 = 25% = 90°\nDifference = 180°",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1067,
    "question": "Data — Frequency polygon: number of students in each class interval:\nClass interval | Number of students\n0-2 | 10\n2-4 | 22\n4-6 | 18\n6-8 | 15\n8-10 | 8\n10-12 | 5\n\nWhat is the total number of students represented in this data?",
    "options": [
      "78",
      "80",
      "75",
      "88"
    ],
    "correct": 0,
    "answer": "78",
    "solution": "Add the frequencies: 10 + 22 + 18 + 15 + 8 + 5\nTotal = 78",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1068,
    "question": "Data — Percentage distribution of energy consumption by source:\nSource | Consumption (%)\nCoal | 30\nNatural Gas | 20\nPetroleum | 20\nHydroelectric | 15\nSolar & Wind | 15\n\nIf the government mandates a transition where 50% of the 'Coal' consumption is replaced by 'Solar & Wind', what will be the new percentage share of 'Solar & Wind' in the total energy mix?",
    "options": [
      "25%",
      "35%",
      "20%",
      "30%"
    ],
    "correct": 3,
    "answer": "30%",
    "solution": "50% of coal's 30% = 15% shifts to Solar & Wind\nNew share = 15% + 15% = 30%",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1069,
    "question": "Data — Data recovery speed (terabytes/hr) of two server nodes across four scenarios:\nScenario | Node A | Node B\nScenario 1 | 40 | 35\nScenario 2 | 55 | 60\nScenario 3 | 30 | 45\nScenario 4 | 65 | 50\n\nIn how many scenarios did Node A outperform Node B by a margin equivalent to more than 15% of Node B's performance in that specific scenario?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "A beats B only in Scenarios 1 and 4\nScenario 1: margin 5, 15% of 35 = 5.25 → not more\nScenario 4: margin 15, 15% of 50 = 7.5 → yes\nAnswer: 1 scenario",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1070,
    "question": "Data — EV battery lifespan distribution:\nLifespan (hours) | Battery units\n200–250 | 10\n250–300 | 25\n300–350 | 40\n350–400 | 20\n400–450 | 5\n\nOne battery is chosen at random from the group of all prototype batteries that lasted less than 350 hours. What is the probability that this chosen battery failed within the first 250 hours?",
    "options": [
      "1/10",
      "2/15",
      "1/5",
      "2/5"
    ],
    "correct": 1,
    "answer": "2/15",
    "solution": "Batteries under 350 hours = 10 + 25 + 40 = 75\nBatteries under 250 hours = 10\nProbability = 10/75 = 2/15",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1071,
    "question": "Data — Freelancers hired by a startup and flat payment per freelancer, by quarter:\nQuarter | Freelancers hired | Payment per freelancer (Rs.)\nQ1 | 12 | 4000\nQ2 | 18 | 3500\nQ3 | 25 | 4500\nQ4 | 15 | 5000\n\nWhat is the approximate weighted average payment made per freelancer hired across the entire year?",
    "options": [
      "Rs. 4156.92",
      "Rs. 4210.75",
      "Rs. 4225.50",
      "Rs. 4264.29"
    ],
    "correct": 3,
    "answer": "Rs. 4264.29",
    "solution": "Total paid = 48000 + 63000 + 112500 + 75000 = 298500\nTotal freelancers = 12 + 18 + 25 + 15 = 70\nAverage = 298500/70 ≈ Rs. 4264.29",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1072,
    "question": "Data — Sizes of apartments sold (frequency polygon):\nLiving area (sq m) | Units sold\n20-40 | 0\n40-60 | 22\n60-80 | 42\n80-100 | 60\n100-120 | 37\n120-140 | 21\n140-160 | 7\n160-180 | 0\n\nIf the median apartment size is defined as the interval containing the middle unit, which interval is the median class?",
    "options": [
      "60–80 sq m",
      "100–120 sq m",
      "80–100 sq m",
      "120–140 sq m"
    ],
    "correct": 2,
    "answer": "80–100 sq m",
    "solution": "Total units = 22 + 42 + 60 + 37 + 21 + 7 = 189; middle unit ≈ 95th\nCumulative: 22, 64, 124, …\nThe 95th unit falls in 80–100 sq m",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1073,
    "question": "Data — Heights of 100 students in an athletic team (histogram):\nHeight (cm) | Number of students\n140-150 | 4\n150-160 | 8\n160-170 | 16\n170-180 | 30\n180-190 | 22\n190-200 | 14\n200-210 | 6\n\nIf 10 students from the 170–180 group shift to 150–160, which becomes the new modal class?",
    "options": [
      "150-160",
      "160-170",
      "170-180",
      "180-190"
    ],
    "correct": 3,
    "answer": "180-190",
    "solution": "New counts: 170–180 = 20, 150–160 = 18\nOthers unchanged; the largest is now 180–190 with 22\nNew modal class = 180–190",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1074,
    "question": "Data — Percentage distribution of forest types in an area:\nForest type | Share (%)\nTropical Evergreen | 30\nDeciduous | 35\nMangrove | 10\nAlpine | 15\nScrub | 10\n\nWhat is the total combined central angle (in degrees) formed at the center for the Tropical Evergreen and Alpine sectors?",
    "options": [
      "162°",
      "174°",
      "150°",
      "148°"
    ],
    "correct": 0,
    "answer": "162°",
    "solution": "Combined share = 30% + 15% = 45%\nAngle = 45 × 3.6 = 162°",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1075,
    "question": "Data — Vehicle production (in thousands):\nYear | EV | ICE\n2023 | 40 | 160\n2024 | 70 | 140\n2025 | 112 | 120\n\nIn which year did the production of EVs make up more than 35% of the total vehicle production (EV + ICE vehicles), and what is the percentage value rounded to two decimal places?",
    "options": [
      "2024, 33.33%",
      "2025, 46.32%",
      "2025, 48.28%",
      "2023, 36.25%"
    ],
    "correct": 2,
    "answer": "2025, 48.28%",
    "solution": "2023: 40/200 = 20%\n2024: 70/210 = 33.33%\n2025: 112/232 = 48.28% (only year above 35%)",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1076,
    "question": "Data — Technology in education sector percentage:\nSector | Share\nEdTech | 40%\nAR/VR Learning | 25%\nOnline Tutors | 15%\nExam Portals | 10%\nSkill Platforms | 10%\n\nIf a total of ₹12,00,000 was invested across all sectors shown, how much more was spent on EdTech than on AR/VR Learning?",
    "options": [
      "₹1,20,000",
      "₹1,50,000",
      "₹1,80,000",
      "₹2,00,000"
    ],
    "correct": 2,
    "answer": "₹1,80,000",
    "solution": "Difference = 40% − 25% = 15%\n15% of ₹12,00,000 = ₹1,80,000",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1077,
    "question": "When comparing unemployment rates across five states using a bar diagram, what is important to maintain for accuracy?",
    "options": [
      "Different scales for clarity",
      "Varying bar widths",
      "Same scale on the y-axis and equal bar width",
      "Use different bar colours only"
    ],
    "correct": 2,
    "answer": "Same scale on the y-axis and equal bar width",
    "solution": "Bars are compared by their heights.\nThat comparison is fair only if every bar uses the same y-axis scale and the same width.",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1078,
    "question": "In a histogram, what does the height of each bar represent?",
    "options": [
      "Class width",
      "Frequency density",
      "Class midpoint",
      "None of these"
    ],
    "correct": 1,
    "answer": "Frequency density",
    "solution": "In a histogram the area of a bar shows the class frequency.\nSo height = frequency ÷ class width = frequency density (equal to frequency when widths are equal).",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1079,
    "question": "Data — Weights (kg) of 45 people in a fitness club:\nWeight (kg) | Number of people\n40-45 | 5\n45-50 | 8\n50-55 | 12\n55-60 | 10\n60-65 | 7\n65-70 | 3\n\nWhich weight interval represents approximately one-fourth of the total people?",
    "options": [
      "40-45 kg",
      "50-55 kg",
      "55-60 kg",
      "60-65 kg"
    ],
    "correct": 1,
    "answer": "50-55 kg",
    "solution": "One-fourth of 45 = 11.25\nThe closest frequency is 12, for 50-55 kg",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1080,
    "question": "Data — Daily website visitors: number of days per daily traffic class (hundreds of unique users):\nClass | Number of days\n30–50 | 0\n50–70 | 40\n70–90 | 110\n90–110 | 72\n110–130 | 30\n130–150 | 15\n150–170 | 0\n\nWhich interval shows the sharpest decline in number of days compared to the previous interval?",
    "options": [
      "70–90 to 90–110",
      "110–130 to 130–150",
      "90–110 to 110–130",
      "130–150 to 150–170"
    ],
    "correct": 2,
    "answer": "90–110 to 110–130",
    "solution": "Declines: 110 → 72 = 38; 72 → 30 = 42; 30 → 15 = 15; 15 → 0 = 15\nLargest decline is 42, from 90–110 to 110–130",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1081,
    "question": "Data — Daily wages (in ₹) of workers and number of workers:\nWages (₹) | Number of workers\n150–160 | 55\n160–170 | 80\n170–180 | 108\n180–190 | 117\n190–200 | 150\n200–210 | 105\n210–220 | 70\n\nDetermine the median class of wages.",
    "options": [
      "190-200",
      "200-210",
      "170-180",
      "180-190"
    ],
    "correct": 3,
    "answer": "180-190",
    "solution": "Total N = 685, so N/2 = 342.5\nCumulative: 55, 135, 243, 360, ...\nThe cumulative total first passes 342.5 at 180–190",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1082,
    "question": "Data — Percentage share of forest types in a region:\nForest type | Share (%)\nTropical Evergreen | 30\nDeciduous | 35\nMangrove | 10\nAlpine | 15\nScrub | 10\n\nLet us assume that the 'Combined High Growth Zone' is made up of 'Tropical Evergreen' and 'Deciduous' forests, while the 'Sparse Zone' is made up of 'Scrub' and 'Mangrove' forests. By how many percentage points is the 'High Growth Zone' greater than the 'Sparse Zone'?",
    "options": [
      "35",
      "40",
      "45",
      "50"
    ],
    "correct": 2,
    "answer": "45",
    "solution": "High Growth Zone = 30 + 35 = 65%\nSparse Zone = 10 + 10 = 20%\nDifference = 45 percentage points",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1083,
    "question": "Data — Number of customer disputes by resolution attempts:\nResolution attempts | Number of cases\n1 | 14\n2 | 26\n3 | 35\n4 | 15\n5 | 7\n6 | 3\n\nFind the absolute difference between the mode and the median of this distribution.",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Mode = 3 (highest count, 35)\nTotal = 100; cumulative 14, 40, 75 → the 50th and 51st values are 3, so median = 3\nDifference = 0",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1084,
    "question": "Data — Monthly electricity consumption (frequency polygon), number of residential households vs small businesses:\nConsumption (kWh) | Residential | Businesses\n0–100 | 40 | 10\n100–200 | 30 | 25\n200–300 | 15 | 35\n300–400 | 8 | 20\n400–500 | 2 | 10\n\nWhat is the total electricity consumption group (kWh) where residential usage dominates the most compared to businesses?",
    "options": [
      "0 – 100",
      "100 – 200",
      "300 – 400",
      "400 – 500"
    ],
    "correct": 0,
    "answer": "0 – 100",
    "solution": "Residential exceeds businesses only in 0–100 (40 − 10 = 30) and 100–200 (30 − 25 = 5).\nThe largest lead is in 0–100.",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1085,
    "question": "Data — Quantity of fruit sold (kg):\nFruit | Quantity (kg)\nApples | 120\nBananas | 150\nOranges | 90\nGrapes | 60\nMangoes | 100\n\nIf Apples and Bananas were excluded from the data, what percentage of the remaining total sales does Mangoes account for? (Round to the nearest whole number)",
    "options": [
      "33%",
      "38%",
      "40%",
      "45%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Remaining total = 90 + 60 + 100 = 250 kg\nMangoes share = 100/250 × 100 = 40%",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1086,
    "question": "Data — Employee distribution by department and shift:\nDepartment | Morning | Evening\nSales | 45 | 38\nHR | 30 | 25\nIT | 50 | 40\nFinance | 35 | 28\nSupport | 42 | 36\n\nIf each morning shift employee earns ₹500 per day and each evening shift employee earns ₹550 per day, which department incurs the highest total daily wage cost?",
    "options": [
      "IT",
      "Sales",
      "Support",
      "Finance"
    ],
    "correct": 0,
    "answer": "IT",
    "solution": "IT = 50 × 500 + 40 × 550 = 25000 + 22000 = ₹47,000\nSales = 22500 + 20900 = ₹43,400\nSupport = 21000 + 19800 = ₹40,800; Finance = 17500 + 15400 = ₹32,900\nIT is the highest.",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1087,
    "question": "Data — Favourite colours of a group of people (% share):\nColour | Share (%)\nBlue | 35\nRed | 20\nGreen | 15\nOrange | 10\nPurple | 10\nYellow | 10\n\nBased on the pie chart showing the favourite colours of a group of people, which of the following two colours together account for the same percentage as Blue?",
    "options": [
      "Green and Red",
      "Purple and Yellow",
      "Green and Orange",
      "Red and Orange"
    ],
    "correct": 0,
    "answer": "Green and Red",
    "solution": "Blue = 35%\nGreen + Red = 15 + 20 = 35%\nOthers: Purple + Yellow = 20, Green + Orange = 25, Red + Orange = 30",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1088,
    "question": "Data — Salary distribution in DEF Corporation (histogram):\nSalary (thousand $) | Number of employees\n0–10 | 120\n10–20 | 200\n20–30 | 300\n30–40 | 400\n40–50 | 500\n50–60 | 400\n60–70 | 320\n70–80 | 200\n80–90 | 100\n\nWhich salary range has the second highest number of employees?",
    "options": [
      "20–30 thousand",
      "50–60 thousand",
      "40–50 thousand",
      "70–80 thousand"
    ],
    "correct": 1,
    "answer": "50–60 thousand",
    "solution": "Highest: 40–50 thousand (500)\nNext: 30–40 and 50–60 thousand (400 each); of the options, only 50–60 thousand appears.",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1089,
    "question": "Data — Percentage distribution of staff across departments:\nDepartment | Staff share (%)\nEngineering | 35\nSales | 25\nOperations | 15\nMarketing | 15\nHR | 10\n\nThe total number of people employed by the firm is 4800. The ratio of men to women employed by the Engineering department is 4:3, while that of men to women employed by the Sales department is 3:2. Given that 60% of the total employees employed by the Operations department are men, determine the number of women employed by all three departments.",
    "options": [
      "1340",
      "1488",
      "1290",
      "1580"
    ],
    "correct": 1,
    "answer": "1488",
    "solution": "Engineering = 35% of 4800 = 1680; women = 3/7 × 1680 = 720\nSales = 1200; women = 2/5 × 1200 = 480\nOperations = 720; women = 40% × 720 = 288\nTotal women = 720 + 480 + 288 = 1488",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1090,
    "question": "A bar graph shows the number of tourists visiting 5 tourist places during 4 months. How many bars will there be in the graph?",
    "options": [
      "15",
      "20",
      "9",
      "10"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "One bar for each place in each month\n5 × 4 = 20 bars",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1091,
    "question": "Data — Weekly editorial time allocation of a publishing house (720 hours total):\nDepartment | Share\nContent Editing | 30%\nProofreading | 18%\nFact-checking | 12%\nCoordination & Meetings | 18%\nDesign & Formatting | 22%\n\nIf the company merges Proofreading and Fact-checking into one department, what will be its total share and angle in the pie chart?",
    "options": [
      "3/10 and 108°",
      "5/12 and 115°",
      "2/5 and 120°",
      "3/8 and 135°"
    ],
    "correct": 0,
    "answer": "3/10 and 108°",
    "solution": "Merged share = 18% + 12% = 30% = 3/10\nAngle = 3/10 × 360° = 108°",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1092,
    "question": "Data — Number of boys and girls in different classes:\nClass | Boys | Girls\nVI | 30 | 25\nVII | 35 | 30\nVIII | 40 | 32\nIX | 45 | 38\n\nIf 20% of the boys and 25% of the girls from Class VIII participate in a competition, how many students from Class VIII participate?",
    "options": [
      "17",
      "14",
      "16",
      "15"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "Boys: 20% of 40 = 8\nGirls: 25% of 32 = 8\nTotal = 16",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1093,
    "question": "Data — Average marks (out of 100) of Boys and Girls of Class 8 in five subjects:\nSubject | Boys | Girls\nMathematics | 72 | 78\nGeneral Science | 68 | 74\nEnglish | 75 | 80\nSocial Science | 70 | 76\nComputer Science | 82 | 88\n\nCompute the difference between the overall average score of Girls and Boys (to one decimal place).",
    "options": [
      "5.4",
      "5.6",
      "5.8",
      "5.5"
    ],
    "correct": 2,
    "answer": "5.8",
    "solution": "Boys total = 367, average = 73.4\nGirls total = 396, average = 79.2\nDifference = 79.2 − 73.4 = 5.8",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1094,
    "question": "Data — Cost price and profit percentage of products sold by an electronic superstore in 2021:\nProduct | Cost Price (in thousands) | Profit Percentage\nRefrigerators | 48 | 22\nAir Conditioners | 39 | 17\nWashing Machines | 13 | 12\nTelevisions | 59 | 23\nMusic Systems | 65 | 18\n\nIf the cost price of all the products increased by 10% in the next year and the profit percentage remained the same, which product will record the maximum increase in the selling price?",
    "options": [
      "Televisions",
      "Air conditioners",
      "Refrigerators",
      "Music systems"
    ],
    "correct": 3,
    "answer": "Music systems",
    "solution": "Increase in SP = 10% of CP × (1 + profit%)\nTelevisions: 5.9 × 1.23 = 7.257\nMusic systems: 6.5 × 1.18 = 7.67\nRefrigerators: 4.8 × 1.22 = 5.856; AC: 3.9 × 1.17 = 4.563\nMaximum: Music systems",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1095,
    "question": "Data — Number of accidents on different days of a week:\nDay | Accidents\nSunday | 16\nMonday | 22\nTuesday | 14\nWednesday | 30\nThursday | 45\nFriday | 23\nSaturday | 30\n\nIf the data of Thursday is dropped and the rest of the data is plotted on a pie chart, what is the difference in the angles (in degrees) made at the centre by Wednesday earlier and now?",
    "options": [
      "20",
      "45",
      "30",
      "25"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Total = 180, so Wednesday earlier = 30/180 × 360 = 60°\nWithout Thursday total = 135\nWednesday now = 30/135 × 360 = 80°\nDifference = 20°",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1096,
    "question": "Data — Frequency polygon of the battery life (in hours) of mobile phones:\nBattery life (hours) | Number of phones\n0-5 | 5\n5-10 | 12\n10-15 | 20\n15-20 | 18\n20-25 | 10\n25-30 | 5\n\nWhat is the total number of phones recorded in this data?",
    "options": [
      "65",
      "70",
      "75",
      "80"
    ],
    "correct": 1,
    "answer": "70",
    "solution": "Add all frequencies\n5 + 12 + 20 + 18 + 10 + 5 = 70",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1097,
    "question": "Data — Number of employees by time taken (in minutes) to finish a task:\nTime (minutes) | Number of employees\n8-9 | 20\n9-13 | 28\n13-18 | 15\n18-24 | 20\n24-31 | 8\n31-40 | 15\n40-50 | 14\n\nSuppose the company gives a bonus to employees who complete their task in less than 18 minutes. Find the percentage of employees eligible for the bonus.",
    "options": [
      "48.5%",
      "57%",
      "52.5%",
      "43%"
    ],
    "correct": 2,
    "answer": "52.5%",
    "solution": "Total = 20 + 28 + 15 + 20 + 8 + 15 + 14 = 120\nLess than 18 minutes = 20 + 28 + 15 = 63\nPercentage = 63/120 × 100 = 52.5%",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1098,
    "question": "Data — Percentage budget allocation to five major sectors:\nSector | Allocation (%)\nInfrastructure | 30\nEducation | 25\nHealthcare | 20\nDefense | 15\nAgriculture | 10\n\nThe Education sector corresponds to 25% of the total and makes an angle of 90°. If the combined share of Defense and Agriculture forms a sector of the same size as Education, what is the ratio of the central angle of Education to the combined central angle of Defense and Agriculture?",
    "options": [
      "1:1",
      "2:1",
      "2:5",
      "5:3"
    ],
    "correct": 0,
    "answer": "1:1",
    "solution": "Defense + Agriculture = 15% + 10% = 25%\nThis equals Education's 25%, so both angles are 90°\nRatio = 1 : 1",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1099,
    "question": "Data — Number of detective novels borrowed from a library, Monday to Friday:\nDay | Novels borrowed\nMonday | 15\nTuesday | 25\nWednesday | 20\nThursday | 30\nFriday | 40\n\nThe combined number of novels issued on Thursday and Friday is what percentage of the total number of novels issued in the whole week?",
    "options": [
      "53.85%",
      "52.60%",
      "51.75%",
      "50.90%"
    ],
    "correct": 0,
    "answer": "53.85%",
    "solution": "Total = 15 + 25 + 20 + 30 + 40 = 130\nThursday + Friday = 70\n70/130 × 100 ≈ 53.85%",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1100,
    "question": "Data — Frequency polygon of students' scores in a maths test for Section A and Section B:\nScore | Section A | Section B\n0-20 | 5 | 0\n21-40 | 10 | 5\n41-60 | 15 | 10\n61-80 | 10 | 20\n81-100 | 5 | 10\n\nWhat is the modal class for Section B?",
    "options": [
      "21–40",
      "41–60",
      "61–80",
      "81–100"
    ],
    "correct": 2,
    "answer": "61–80",
    "solution": "The modal class has the highest frequency\nSection B's highest frequency is 20, in class 61–80",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1101,
    "question": "Data — Rainfall (mm) in five cities:\nCity | Rainfall (mm)\nDelhi | 90\nMumbai | 320\nKolkata | 270\nChennai | 190\nJaipur | 120\n\nIf rainfall in Kolkata increases by 20% and rainfall in Jaipur decreases by 25%, what will be the simplified ratio of the maximum to the minimum rainfall among all the cities?",
    "options": [
      "18:5",
      "17:4",
      "16:5",
      "15:4"
    ],
    "correct": 0,
    "answer": "18:5",
    "solution": "Kolkata = 270 × 1.2 = 324 (now the maximum, above Mumbai's 320)\nJaipur = 120 × 0.75 = 90; minimum = 90 (Delhi and Jaipur)\nRatio = 324 : 90 = 18 : 5",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1102,
    "question": "Data — Fuel consumption (litres) by vehicle type:\nVehicle | Petrol (L) | Diesel (L)\nCar | 45 | 60\nBus | 10 | 90\nBike | 50 | 5\nTruck | 15 | 100\nVan | 30 | 60\n\nWhich vehicle type has the highest diesel-to-petrol consumption ratio, and what is that ratio?",
    "options": [
      "Bus – 9:1",
      "Truck – 20:3",
      "Car – 4:3",
      "Van – 2:1"
    ],
    "correct": 0,
    "answer": "Bus – 9:1",
    "solution": "Bus: 90/10 = 9\nTruck: 100/15 ≈ 6.67; Van: 2; Car: 1.33; Bike: 0.1\nHighest is Bus, 9 : 1",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1103,
    "question": "Data — Monthly household budget allocation:\nCategory | Share (%)\nRent | 35\nGroceries | 20\nUtilities | 10\nTransportation | 10\nEntertainment | 10\nSavings | 15\n\nIf the total monthly income is $4,000, how much money is spent on groceries?",
    "options": [
      "$700",
      "$800",
      "$900",
      "$1,000"
    ],
    "correct": 1,
    "answer": "$800",
    "solution": "Groceries = 20% of 4,000\n= $800",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1104,
    "question": "Data — Distribution of salaries in XYZ Corporation:\nSalary (thousand $) | Number of employees\n0-10 | 100\n10-20 | 300\n20-30 | 300\n30-40 | 400\n40-50 | 550\n50-60 | 450\n60-70 | 300\n70-80 | 250\n80-90 | 100\n90-100 | 100\n\nBased on the histogram, which salary range has the highest number of employees?",
    "options": [
      "20–30 thousand",
      "30–40 thousand",
      "40–50 thousand",
      "60–70 thousand"
    ],
    "correct": 2,
    "answer": "40–50 thousand",
    "solution": "The tallest bar is 550 employees\nIt is the 40–50 thousand range",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1105,
    "question": "Data — Percentage share of population in five regions:\nRegion | Population share (%)\nA | 28\nB | 22\nC | 20\nD | 18\nE | 12\n\nIf the population of all regions grows at 5% a year, except Region D, whose population grows at 15% a year, what will be Region D's approximate percentage share of the total population after one year?",
    "options": [
      "18.5%",
      "19.4%",
      "22.8%",
      "24.6%"
    ],
    "correct": 1,
    "answer": "19.4%",
    "solution": "Take total = 100\nD becomes 18 × 1.15 = 20.7; others become 82 × 1.05 = 86.1\nNew total = 106.8\nD's share = 20.7/106.8 × 100 ≈ 19.4%",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1106,
    "question": "Data — marks scored by students in a class test out of 50:\nMarks | Frequency\n0-10 | 5\n10-20 | 8\n20-30 | 6\n30-40 | 6\n40-50 | 5\n\nFind the median of the given data.",
    "options": [
      "14.1",
      "38.9",
      "18.8",
      "23.3"
    ],
    "correct": 3,
    "answer": "23.3",
    "solution": "N = 30, so N/2 = 15.\nCumulative frequencies: 5, 13, 19, 25, 30 → median class is 20-30.\nMedian = L + ((N/2 − cf)/f) × h = 20 + ((15 − 13)/6) × 10\n= 20 + 3.33 = 23.3",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1107,
    "question": "Data — number of people in different age groups:\nAge (years) | Number of people\n25-29 | 10\n30-34 | 12\n35-39 | 8\n40-44 | 5\n45-49 | 15\n50-54 | 10\n55-59 | 15\n\nFind the mean age of the given number of people.",
    "options": [
      "32.4 years",
      "43.2 years",
      "38.6 years",
      "54.2 years"
    ],
    "correct": 1,
    "answer": "43.2 years",
    "solution": "Class marks: 27, 32, 37, 42, 47, 52, 57; total people = 75.\nΣfx = 270 + 384 + 296 + 210 + 705 + 520 + 855 = 3240\nMean = 3240/75 = 43.2 years",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1108,
    "question": "Data — number of tiffins sold by 6 shops:\nShop | Tiffins\nM1 | 100\nM2 | 120\nM3 | 180\nM4 | 240\nM5 | 200\nM6 | 160\n\nTotal number of tiffins sold by M1 and M2 is how much less than the total number of tiffins sold by M5 and M6?",
    "options": [
      "140",
      "160",
      "120",
      "110"
    ],
    "correct": 0,
    "answer": "140",
    "solution": "M1 + M2 = 100 + 120 = 220\nM5 + M6 = 200 + 160 = 360\nDifference = 140",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1109,
    "question": "Data — number of bottles of each type manufactured by companies P and Q:\nCompany | B1 | B2 | B3 | B4 | B5\nP | 100 | 130 | 200 | 60 | 100\nQ | 20 | 140 | 220 | 140 | 200\n\nR1 = Average number of B1 bottles manufactured by P and Q.\nR2 = Average number of B4 bottles manufactured by P and Q.\nWhat is the value of R2 − R1?",
    "options": [
      "40",
      "30",
      "25",
      "35"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "R1 = (100 + 20) ÷ 2 = 60\nR2 = (60 + 140) ÷ 2 = 100\nR2 − R1 = 40",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1110,
    "question": "Data — number of laptops sold by 5 shops:\nShop | Laptops\nA | 120\nB | 150\nC | 110\nD | 180\nE | 140\n\nWhat is the total number of laptops sold by these 5 shops?",
    "options": [
      "690",
      "720",
      "840",
      "700"
    ],
    "correct": 3,
    "answer": "700",
    "solution": "120 + 150 + 110 + 180 + 140 = 700",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1111,
    "question": "Data — share of milk shops in 6 towns (percent of total):\nTown | Share\nA | 12%\nB | 10%\nC | 15%\nD | 14%\nE | 31%\nF | 18%\n\nNumber of milk shops in town A is what percent of the number of milk shops in town F?",
    "options": [
      "33.33%",
      "50%",
      "66.67%",
      "83.33%"
    ],
    "correct": 2,
    "answer": "66.67%",
    "solution": "A ÷ F = 12 ÷ 18 = 2/3\n= 66.67%",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1112,
    "question": "Data — selling price (in Rs.) of 6 articles:\nArticle | Selling price\nA | 660\nB | 960\nC | 770\nD | 1125\nE | 990\nF | 600\n\nSelling price = Cost price × [1 + (Profit%/100)]. Profit earned on article F is 30 percent. What is the cost price of article F?",
    "options": [
      "482.36",
      "461.54",
      "448.67",
      "474.32"
    ],
    "correct": 1,
    "answer": "461.54",
    "solution": "CP = 600 ÷ 1.30\n= 461.54",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1113,
    "question": "Data — monthly petrol consumption (in litres) of 6 cars:\nCar | Litres\nCR1 | 74\nCR2 | 96\nCR3 | 79\nCR4 | 60\nCR5 | 76\nCR6 | 75\n\nThe price per litre of petrol is Rs. 105.\nP = Total monthly expenditure (in Rs.) on petrol for CR1 and CR4.\nQ = Total monthly expenditure (in Rs.) on petrol for CR3 and CR6.\nWhat is the value (in Rs.) of Q − P?",
    "options": [
      "1575",
      "2310",
      "1680",
      "2100"
    ],
    "correct": 3,
    "answer": "2100",
    "solution": "CR1 + CR4 = 134 L; CR3 + CR6 = 154 L\nDifference = 20 L\nQ − P = 20 × 105 = Rs. 2100",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1114,
    "question": "Data — sales of 5 items in a month:\nItem | Sales\nI1 | 45\nI2 | 42\nI3 | 56\nI4 | 50\nI5 | 38\n\nSales of I3 are what percent of the combined sales of I1 and I4?",
    "options": [
      "58.95%",
      "55.61%",
      "62.43%",
      "65.45%"
    ],
    "correct": 0,
    "answer": "58.95%",
    "solution": "I1 + I4 = 45 + 50 = 95\n56 ÷ 95 × 100 ≈ 58.95%",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1115,
    "question": "Data — quantity of milk sold by 6 shops (percent of total):\nShop | Share\nP | 10%\nQ | 20%\nR | 18%\nS | 12%\nT | 30%\nU | 10%\n\nWhat is the total central angle (in degrees) formed by the sectors of P and T?",
    "options": [
      "216°",
      "108°",
      "144°",
      "272°"
    ],
    "correct": 2,
    "answer": "144°",
    "solution": "P + T = 10% + 30% = 40%\nAngle = 40% of 360° = 144°",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1116,
    "question": "Data — number of players in 6 tournaments (central angle in degrees):\nTournament | Angle\nA | 54°\nB | 36°\nC | 108°\nD | 72°\nE | 60°\nF | 30°\n\nAverage number of players participated in A, B and F = 80.\nTotal number of players participated in C and D are what percent of total number of players participated in the given 6 tournaments?",
    "options": [
      "40%",
      "30%",
      "25%",
      "50%"
    ],
    "correct": 3,
    "answer": "50%",
    "solution": "C + D = 108° + 72° = 180°\nPercentage = 180/360 × 100 = 50%",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1117,
    "question": "Data — hours of study by 6 students in a month:\nStudent | Hours\nST1 | 65\nST2 | 126\nST3 | 135\nST4 | 148\nST5 | 165\nST6 | 95\n\nFor the given 6 students, what is average hours of study per student in the given month?",
    "options": [
      "112.67",
      "122.33",
      "116.67",
      "128.33"
    ],
    "correct": 1,
    "answer": "122.33",
    "solution": "Total = 65 + 126 + 135 + 148 + 165 + 95 = 734\nAverage = 734 ÷ 6 ≈ 122.33",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1118,
    "question": "Data — rainfall (in mm) received by 5 cities in a month:\nCity | Rainfall\nA | 60\nB | 90\nC | 75\nD | 65\nE | 80\n\nWhat is the total rainfall (in mm) received by the B, D and E?",
    "options": [
      "215",
      "235",
      "195",
      "205"
    ],
    "correct": 1,
    "answer": "235",
    "solution": "B + D + E = 90 + 65 + 80 = 235 mm",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1119,
    "question": "Data — sales of 5 items in a month:\nItem | Sales\nI1 | 45\nI2 | 42\nI3 | 56\nI4 | 50\nI5 | 38\n\nSales of I4 are what percent of total sales of these 5 items?",
    "options": [
      "29.43%",
      "17.55%",
      "25.43%",
      "21.65%"
    ],
    "correct": 3,
    "answer": "21.65%",
    "solution": "Total = 45 + 42 + 56 + 50 + 38 = 231\nI4 share = 50/231 × 100 ≈ 21.65%",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1120,
    "question": "Data — Instagram followers (in '000) of a person in 6 consecutive months:\nMonth | Followers ('000)\nMT1 | 132\nMT2 | 176\nMT3 | 214\nMT4 | 246\nMT5 | 298\nMT6 | 321\n\nWhat is the average monthly increase in the number of followers of the person on the Instagram from MT1 to MT6?",
    "options": [
      "29200",
      "33400",
      "37800",
      "32600"
    ],
    "correct": 2,
    "answer": "37800",
    "solution": "Total increase = 321 − 132 = 189 thousand over 5 months\nAverage = 189 ÷ 5 = 37.8 thousand = 37800",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1121,
    "question": "Data — number of milk shops in 6 towns (percent of total):\nTown | Share\nA | 12%\nB | 10%\nC | 15%\nD | 14%\nE | 31%\nF | 18%\n\nWhat is the total central angle (in degrees) formed by the sectors of B, C, D and F?",
    "options": [
      "168.4",
      "214.8",
      "205.2",
      "184.5"
    ],
    "correct": 2,
    "answer": "205.2",
    "solution": "B + C + D + F = 10 + 15 + 14 + 18 = 57%\nAngle = 57% of 360° = 205.2°",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1122,
    "question": "Data — number of cars produced in 5 years:\nYear | Cars\nY1 | 78\nY2 | 85\nY3 | 69\nY4 | 74\nY5 | 90\n\nR = Average number of cars produced in the given 5 years\nA = Total number of cars produced in Y2, Y3 and Y4.\nWhat is the value of A − R?",
    "options": [
      "106.2",
      "128.4",
      "148.8",
      "180.2"
    ],
    "correct": 2,
    "answer": "148.8",
    "solution": "Total = 78 + 85 + 69 + 74 + 90 = 396, so R = 79.2\nA = 85 + 69 + 74 = 228\nA − R = 228 − 79.2 = 148.8",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1123,
    "question": "Data — number of T1 banks and T2 banks in 4 states:\nState | T1 | T2\nS1 | 100 | 120\nS2 | 200 | 140\nS3 | 80 | 60\nS4 | 120 | 140\n\nWhat is respective ratio of number of T1 bank and number of T2 bank in state S2?",
    "options": [
      "9 : 7",
      "10 : 7",
      "10 : 3",
      "9 : 2"
    ],
    "correct": 1,
    "answer": "10 : 7",
    "solution": "S2: T1 = 200, T2 = 140\n200 : 140 = 10 : 7",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1124,
    "question": "Data — number of dogs in 8 towns:\nTown | Dogs\nA | 140\nB | 100\nC | 80\nD | 120\nE | 60\nF | 110\nG | 70\nH | 110\n\nIn how many towns, number of dogs are more than 115?",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Towns above 115: A (140) and D (120)\nSo 2 towns",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1125,
    "question": "Data — marks of 3 students in 3 subjects:\nStudent | S1 | S2 | S3\nA | 50 | 90 | 80\nB | 60 | 75 | 40\nC | 80 | 30 | 70\n\nMarks scored by A in S3 are how much more than the marks scored by B in S2?",
    "options": [
      "5",
      "20",
      "10",
      "15"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "A in S3 = 80, B in S2 = 75\nDifference = 80 − 75 = 5",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1126,
    "question": "Data — average marks per student in 6 classes of a school:\nClass | Average marks\nC1 | 86\nC2 | 89\nC3 | 74\nC4 | 89\nC5 | 73\nC6 | 95\n\nAverage marks of each students of which class is 100% of the average marks of each student of class C2?",
    "options": [
      "C3",
      "C4",
      "C5",
      "C1"
    ],
    "correct": 1,
    "answer": "C4",
    "solution": "100% of C2 means equal to C2 = 89\nC4 also has 89",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1127,
    "question": "Data — number of books of 6 subjects in a bookstore (central angle in degrees):\nSubject | Angle\nS1 | 54°\nS2 | 126°\nS3 | 72°\nS4 | 36°\nS5 | 48°\nS6 | 24°\n\nNumber of books of S2 are 252. What are the total number of books of S1 and S5?",
    "options": [
      "284",
      "192",
      "204",
      "188"
    ],
    "correct": 2,
    "answer": "204",
    "solution": "126° = 252 books, so 1° = 2 books\nS1 + S5 = 54° + 48° = 102°\nBooks = 102 × 2 = 204",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1128,
    "question": "Data — number of keys manufactured by 5 machines (central angle in degrees):\nMachine | Angle\nM1 | 54°\nM2 | 120°\nM3 | 72°\nM4 | 36°\nM5 | 78°\n\nAverage number of keys manufactured by M3 and M5 = 1500.\nWhat are the total number of keys manufactured by the given 5 machines?",
    "options": [
      "4800",
      "6000",
      "8400",
      "7200"
    ],
    "correct": 3,
    "answer": "7200",
    "solution": "M3 + M5 = 2 × 1500 = 3000 keys for 72° + 78° = 150°\n1° = 20 keys\nTotal = 360 × 20 = 7200",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1129,
    "question": "Data — number of cars produced in 5 years:\nYear | Cars\nY1 | 78\nY2 | 85\nY3 | 69\nY4 | 74\nY5 | 90\n\nNumber of cars produced in Y4 are what percent more than number of cars produced in Y3?",
    "options": [
      "6%",
      "6.5%",
      "7.25%",
      "5%"
    ],
    "correct": 2,
    "answer": "7.25%",
    "solution": "Increase = 74 − 69 = 5\nPercent = 5/69 × 100 ≈ 7.25%",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1130,
    "question": "Data — number of tickets sold (in '000) for 5 cricket matches:\nMatch | Tickets ('000)\nTM1 | 55\nTM2 | 45\nTM3 | 32\nTM4 | 47\nTM5 | 51\n\nFor the given 5 matches, what is the average number of tickets sold per match?",
    "options": [
      "54000",
      "52000",
      "46000",
      "48000"
    ],
    "correct": 2,
    "answer": "46000",
    "solution": "Total = 55 + 45 + 32 + 47 + 51 = 230 thousand\nAverage = 230 ÷ 5 = 46 thousand = 46000",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1131,
    "question": "Data — monthly petrol consumption (in litres) by 6 cars:\nCar | Litres\nCR1 | 74\nCR2 | 96\nCR3 | 79\nCR4 | 60\nCR5 | 76\nCR6 | 75\n\nWhat is the average monthly consumption (in litres) of petrol per car for these 6 cars?",
    "options": [
      "80.33",
      "76.67",
      "71.33",
      "78.67"
    ],
    "correct": 1,
    "answer": "76.67",
    "solution": "Total = 74 + 96 + 79 + 60 + 76 + 75 = 460\nAverage = 460 ÷ 6 = 76.67 litres",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1132,
    "question": "Data — runs scored by a batsman in 6 matches (central angle in degrees):\nMatch | Degrees\nM1 | 72\nM2 | 54\nM3 | 36\nM4 | 18\nM5 | 54\nM6 | 126\n\nTotal runs scored by the batsman in M6 and M5 are 240. What are the total runs scored by the batsman in M2 and M3?",
    "options": [
      "120",
      "200",
      "80",
      "100"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "M6 + M5 = 126° + 54° = 180° ↔ 240 runs\nM2 + M3 = 54° + 36° = 90°\nRuns = 240 × 90/180 = 120",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1133,
    "question": "Data — income of a person on 6 days:\nDay | Income\nD1 | 60\nD2 | 75\nD3 | 50\nD4 | 90\nD5 | 85\nD6 | 40\n\nWhat is the average income of the person on the given 6 days?",
    "options": [
      "66.67",
      "63.33",
      "64.33",
      "65.33"
    ],
    "correct": 0,
    "answer": "66.67",
    "solution": "Total = 60 + 75 + 50 + 90 + 85 + 40 = 400\nAverage = 400 ÷ 6 = 66.67",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1134,
    "question": "Data — number of male voters (P) and female voters (Q) in 5 states:\nState | P | Q\nS1 | 200 | 160\nS2 | 120 | 200\nS3 | 380 | 260\nS4 | 350 | 300\nS5 | 420 | 200\n\nWhich of the following statement is correct?\nI. In state S2, female voters are 80 more than male voters.\nII. In state S4, male voters are 50 more than female voters.",
    "options": [
      "Only I",
      "Only II",
      "Both I and II",
      "Neither I nor II"
    ],
    "correct": 2,
    "answer": "Both I and II",
    "solution": "S2: female − male = 200 − 120 = 80, so I is true\nS4: male − female = 350 − 300 = 50, so II is true\nBoth statements are correct",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1135,
    "question": "Data — number of pens in 8 shops:\nShop | Pens\nA | 100\nB | 800\nC | 200\nD | 450\nE | 500\nF | 600\nG | 750\nH | 700\n\nS1 = Total number of pens in B, C and D.\nS2 = Total number of pens in F, G and H.\nWhat is the value of S1 : S2?",
    "options": [
      "23 : 31",
      "29 : 41",
      "30 : 31",
      "25 : 71"
    ],
    "correct": 1,
    "answer": "29 : 41",
    "solution": "S1 = 800 + 200 + 450 = 1450\nS2 = 600 + 750 + 700 = 2050\nS1 : S2 = 1450 : 2050 = 29 : 41 (divide by 50)",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1136,
    "question": "Data — number of bottles of each type manufactured by companies P and Q:\nCompany | B1 | B2 | B3 | B4 | B5\nP | 100 | 130 | 200 | 60 | 100\nQ | 20 | 140 | 220 | 140 | 200\n\nWhat is the ratio of the total number of bottles manufactured by P and the total number of bottles manufactured by Q respectively?",
    "options": [
      "59 : 71",
      "59 : 72",
      "41 : 57",
      "39 : 43"
    ],
    "correct": 1,
    "answer": "59 : 72",
    "solution": "P total = 100 + 130 + 200 + 60 + 100 = 590\nQ total = 20 + 140 + 220 + 140 + 200 = 720\nRatio = 590 : 720 = 59 : 72",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1137,
    "question": "Data — calories burnt by a person on 6 consecutive days:\nDay | Calories\nDY1 | 698\nDY2 | 596\nDY3 | 266\nDY4 | 621\nDY5 | 690\nDY6 | 702\n\nWhat is the average number of calories burnt by the person each day in the given 6 days?",
    "options": [
      "591.5",
      "595.5",
      "601.5",
      "585.5"
    ],
    "correct": 1,
    "answer": "595.5",
    "solution": "Total = 698 + 596 + 266 + 621 + 690 + 702 = 3573.\nAverage = 3573 ÷ 6 = 595.5.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1138,
    "question": "Data — percentage distribution of milk shops in 6 towns:\nTown | Share (%)\nA | 12\nB | 10\nC | 15\nD | 14\nE | 31\nF | 18\n\nCentral angle formed by sector of which town is 21.6 degrees more than the central angle formed by the sector of town A?",
    "options": [
      "F",
      "E",
      "D",
      "C"
    ],
    "correct": 0,
    "answer": "F",
    "solution": "1% = 3.6°, so 21.6° = 6%.\nRequired share = 12% + 6% = 18%, which is town F.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1139,
    "question": "Data — percentage distribution of banks in 5 cities:\nCity | Share (%)\nL | 10\nM | 20\nN | 30\nP | 15\nQ | 25\n\nDifference between the total number of banks in N and Q and total number of banks in L and M = 2500. What is the ratio of number of banks in N to the total number of banks in P and Q?",
    "options": [
      "3 : 4",
      "2 : 3",
      "1 : 2",
      "1 : 3"
    ],
    "correct": 0,
    "answer": "3 : 4",
    "solution": "N + Q = 55%, L + M = 30%; difference 25% = 2500, so total = 10000.\nN = 30%, P + Q = 40%.\nRatio = 30 : 40 = 3 : 4.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1140,
    "question": "Data — mobile phones sold by 5 brands in a month:\nBrand | Phones sold\nX | 320\nY | 290\nZ | 410\nU | 350\nV | 270\n\nA = Total number of mobile phones sold by brand X and Y.\nB = Total number of mobile phones sold by brand Z and U.\nWhat is the value of A : B?",
    "options": [
      "61 : 76",
      "63 : 67",
      "64 : 77",
      "65 : 76"
    ],
    "correct": 0,
    "answer": "61 : 76",
    "solution": "A = 320 + 290 = 610.\nB = 410 + 350 = 760.\nA : B = 610 : 760 = 61 : 76.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1141,
    "question": "Data — fuel consumption of 5 trucks:\nTruck | Fuel (L)\nTruck 1 | 180\nTruck 2 | 200\nTruck 3 | 300\nTruck 4 | 250\nTruck 5 | 150\n\nWhat is the average fuel consumption (in Litres) by the given 5 trucks?",
    "options": [
      "175",
      "216",
      "185",
      "170"
    ],
    "correct": 1,
    "answer": "216",
    "solution": "Total = 180 + 200 + 300 + 250 + 150 = 1080 L.\nAverage = 1080 ÷ 5 = 216 L.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1142,
    "question": "Data — goals scored in different seasons:\nSeason | Goals\nS1 | 12\nS2 | 18\nS3 | 21\nS4 | 24\nS5 | 27\nS6 | 30\nS7 | 33\n\nThe average goals in seasons S2, S3, and S4 is equal to the goals scored in which season?",
    "options": [
      "S2",
      "S3",
      "S5",
      "S6"
    ],
    "correct": 1,
    "answer": "S3",
    "solution": "Average = (18 + 21 + 24) ÷ 3 = 63 ÷ 3 = 21.\nS3 has 21 goals.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1143,
    "question": "Data — percentage of employees in 5 branches:\nBranch | Share (%)\nB1 | 25\nB2 | 20\nB3 | 15\nB4 | 30\nB5 | 10\n\nTotal employees in B1 = 5000. In which of the following sets of branches is the average number of employees 4000?",
    "options": [
      "B3, and B5",
      "B2, and B4",
      "B4, and B3",
      "B1, and B3"
    ],
    "correct": 3,
    "answer": "B1, and B3",
    "solution": "Total = 5000 ÷ 25% = 20000.\nAn average of 4000 for two branches means 8000 = 40% together.\nB1 + B3 = 25% + 15% = 40%.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1144,
    "question": "Data — distribution of books by subject in a library:\nSubject | Books\nScience | 80\nHistory | 50\nMathematics | 70\nEnglish | 60\n\nWhat is the difference between the number of books in Science and History?",
    "options": [
      "50",
      "75",
      "30",
      "25"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "Science − History = 80 − 50 = 30.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1145,
    "question": "Data — production of 5 laptop brands (percentage distribution):\nBrand | Share (%)\nP | 25\nQ | 10\nR | 15\nS | 20\nT | 30\n\nWhat is the ratio of the total production of brands P and Q to the total production of brands S and T?",
    "options": [
      "5 : 7",
      "7 : 10",
      "3 : 5",
      "4 : 5"
    ],
    "correct": 1,
    "answer": "7 : 10",
    "solution": "P + Q = 25 + 10 = 35%\nS + T = 20 + 30 = 50%\nRatio = 35 : 50 = 7 : 10",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1146,
    "question": "Data — number of male teachers (M1) and female teachers (F1) in 5 schools:\nSchool | M1 | F1\nA | 120 | 100\nB | 90 | 150\nC | 80 | 110\nD | 130 | 140\nE | 100 | 120\n\nWhat is the difference between the number of female teachers and male teachers in School B?",
    "options": [
      "40",
      "50",
      "60",
      "70"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "School B: female = 150, male = 90\nDifference = 150 − 90 = 60",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1147,
    "question": "Data — number of students in 5 sections of a class (central angle in degrees):\nSection | Degrees\nA | 72\nB | 144\nC | 108\nD | 12\nE | 24\n\nTotal number of students studying in section D and E = 300. Number of students studying in C are what percent of number of students studying in E?",
    "options": [
      "150%",
      "450%",
      "250%",
      "300%"
    ],
    "correct": 1,
    "answer": "450%",
    "solution": "Students are proportional to the angles\nC : E = 108 : 24\nC as % of E = 108/24 × 100 = 450%",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1148,
    "question": "Data — number of books sold by five shops:\nShop | Books\nA | 120\nB | 150\nC | 100\nD | 180\nE | 130\n\nWhich shop sold the least number of books?",
    "options": [
      "E",
      "C",
      "A",
      "B"
    ],
    "correct": 1,
    "answer": "C",
    "solution": "Compare the values: the smallest is 100\nShop C sold the least",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1149,
    "question": "The pie chart given below shows the number of nurses in the 5 hospitals. The data is presented in the terms of degrees. Total number of nurses in H5 and H1 = 3240\nData — central angle of each hospital's share of nurses:\nHospital | Angle\nH1 | 54°\nH2 | 144°\nH3 | 36°\nH4 | 72°\nH5 | 54°\n\nNumber of nurses in H1 are what percent less than the number of nurses in H4?",
    "options": [
      "30%",
      "20%",
      "15%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Nurses are proportional to the angles\nH1 : H4 = 54 : 72\nPercent less = (72 − 54)/72 × 100 = 25%",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1150,
    "question": "The table given below shows the number of tenants in 6 towns.\nData — number of tenants in each town:\nTown | Tenants\nT1 | 120\nT2 | 100\nT3 | 80\nT4 | 120\nT5 | 100\nT6 | 140\n\nWhat are the total number of tenants in the given 6 towns?",
    "options": [
      "660",
      "580",
      "720",
      "700"
    ],
    "correct": 0,
    "answer": "660",
    "solution": "Total = 120 + 100 + 80 + 120 + 100 + 140\n= 660",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1151,
    "question": "The line chart given below shows the number of new users signing up on an app on 6 consecutive days DY1, DY2, DY3, DY4, DY5 and DY6.\nData — new users per day:\nDay | New users\nDY1 | 180\nDY2 | 150\nDY3 | 135\nDY4 | 190\nDY5 | 65\nDY6 | 115\n\nWhat is the average number of new users on these 6 days?",
    "options": [
      "139.17",
      "134.27",
      "143.31",
      "129.61"
    ],
    "correct": 0,
    "answer": "139.17",
    "solution": "Total = 180 + 150 + 135 + 190 + 65 + 115 = 835\nAverage = 835 ÷ 6 ≈ 139.17",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1152,
    "question": "The pie chart given below shows the number of hotels in 5 states. The data is presented in the terms of percent. Number of hotels in S1 = 4400.\nData — share of hotels in each state:\nState | Share\nS1 | 22%\nS2 | 12%\nS3 | 18%\nS4 | 28%\nS5 | 20%\n\nIn which state hotels are 2400?",
    "options": [
      "S3",
      "S1",
      "S5",
      "S2"
    ],
    "correct": 3,
    "answer": "S2",
    "solution": "22% = 4400, so 1% = 200 hotels\n2400 ÷ 200 = 12%\nS2 has 12%",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1153,
    "question": "The pie chart given below shows the number of soldiers in 5 barracks. The data is presented in the terms of percent. Number of soldiers in B1 = 2340\nData — share of soldiers in each barrack:\nBarrack | Share\nB1 | 20%\nB2 | 12%\nB3 | 15%\nB4 | 18%\nB5 | 35%\n\nNumber of soldiers in another barrack B6 are 30 percent more than the total number of soldiers in B2 and B4. What are the number of soldiers in B6?",
    "options": [
      "4387",
      "4563",
      "4184",
      "4279"
    ],
    "correct": 1,
    "answer": "4563",
    "solution": "20% = 2340, so 1% = 117\nB2 + B4 = 30% = 3510\nB6 = 3510 × 1.3 = 4563",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1154,
    "question": "The bar graph given below shows the number of males (M) and females (F) working in 5 departments of a company.\nData — employees by department:\nDepartment | M | F\nD1 | 100 | 120\nD2 | 200 | 180\nD3 | 140 | 160\nD4 | 80 | 120\nD5 | 120 | 140\n\nIn which department total number of males and females together are maximum?",
    "options": [
      "D1",
      "D4",
      "D5",
      "D2"
    ],
    "correct": 3,
    "answer": "D2",
    "solution": "Totals: D1 = 220, D2 = 380, D3 = 300, D4 = 200, D5 = 260\nMaximum is D2",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1155,
    "question": "The pie chart given below shows the production of wheat by 5 factories. The data is presented in the terms of percent.\nData — share of wheat production by factory:\nFactory | Share\nP | 15%\nQ | 25%\nR | 12%\nS | 25%\nT | 23%\n\nWhat is the ratio of production of wheat by P to the total production of wheat by Q and S?",
    "options": [
      "2 : 7",
      "3 : 10",
      "5 : 11",
      "6 : 11"
    ],
    "correct": 1,
    "answer": "3 : 10",
    "solution": "P = 15%, Q + S = 25% + 25% = 50%\nRatio = 15 : 50 = 3 : 10",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1156,
    "question": "The bar graph given below shows the number of buses in the given 5 cities.\nData — number of buses in each city:\nCity | Buses\nC1 | 80\nC2 | 100\nC3 | 90\nC4 | 70\nC5 | 110\n\nWhat is the difference between the maximum number of buses in a city among the given cities and the minimum number of buses in a city among the given cities?",
    "options": [
      "30",
      "40",
      "50",
      "60"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Maximum = 110 (C5), minimum = 70 (C4)\nDifference = 40",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1157,
    "question": "Data — total number of athletes representing a country in 5 consecutive Asian Games:\nGames | Athletes\nAG1 | 254\nAG2 | 268\nAG3 | 302\nAG4 | 356\nAG5 | 384\n\nWhich Asian games shows highest increase in number of athletes over the just previous games?",
    "options": [
      "AG3",
      "AG2",
      "AG5",
      "AG4"
    ],
    "correct": 3,
    "answer": "AG4",
    "solution": "Increases: AG2 = 14, AG3 = 34, AG4 = 54, AG5 = 28\nHighest increase is at AG4",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1158,
    "question": "Data — number of pens of each type manufactured by factories F and G:\nFactory | P1 | P2 | P3 | P4\nF | 80 | 120 | 140 | 60\nG | 100 | 200 | 100 | 40\n\nWhat are the average number of P3 type pens manufactured by F and G?",
    "options": [
      "110",
      "120",
      "105",
      "130"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "P3: F = 140, G = 100\nAverage = (140 + 100) ÷ 2 = 120",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1159,
    "question": "Data — number of boys (B) and girls (G) in 5 schools:\nSchool | B | G\nS1 | 100 | 80\nS2 | 120 | 160\nS3 | 180 | 100\nS4 | 60 | 120\nS5 | 140 | 200\n\nR = Total number of boys in the given 5 schools\nT = Average number of girls in the given 5 schools.\nWhat is the value of R − T?",
    "options": [
      "460",
      "468",
      "470",
      "465"
    ],
    "correct": 1,
    "answer": "468",
    "solution": "R = 100 + 120 + 180 + 60 + 140 = 600\nGirls total = 80 + 160 + 100 + 120 + 200 = 660, so T = 132\nR − T = 600 − 132 = 468",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1160,
    "question": "Data — monthly petrol consumption (in litres) by 6 cars:\nCar | Litres\nCR1 | 74\nCR2 | 96\nCR3 | 79\nCR4 | 60\nCR5 | 76\nCR6 | 75\n\nThe price of petrol is Rs. 95 per litre. What is the total monthly expenditure (in Rs) on petrol for cars CR4, CR5 and CR6 together?",
    "options": [
      "20045",
      "21185",
      "19465",
      "18005"
    ],
    "correct": 0,
    "answer": "20045",
    "solution": "CR4 + CR5 + CR6 = 60 + 76 + 75 = 211 litres\nExpenditure = 211 × 95 = Rs. 20045",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1161,
    "question": "Data — marks obtained by a student in 6 subjects (central angle in degrees):\nSubject | Degrees\nA | 90\nB | 72\nC | 54\nD | 36\nE | 54\nF | 54\n\nTotal marks obtained by the student in the given 6 subjects = 600.\nMarks obtained in A are what percent of marks obtained in C?",
    "options": [
      "133.33%",
      "150%",
      "180%",
      "166.67%"
    ],
    "correct": 3,
    "answer": "166.67%",
    "solution": "Marks are proportional to the angles\nA as % of C = 90/54 × 100 = 166.67%",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1162,
    "question": "Data — number of pens in 8 shops:\nShop | Pens\nA | 100\nB | 800\nC | 200\nD | 450\nE | 500\nF | 600\nG | 750\nH | 700\n\nWhat are the total number of pens in A, B, C and H?",
    "options": [
      "1800",
      "1600",
      "1400",
      "1900"
    ],
    "correct": 0,
    "answer": "1800",
    "solution": "A + B + C + H = 100 + 800 + 200 + 700\n= 1800",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1163,
    "question": "Data — marks obtained by 5 students in English:\nStudent | Marks\nP | 70\nQ | 65\nR | 80\nS | 60\nT | 75\n\nMarks obtained by T are what percent more than the marks obtained by S?",
    "options": [
      "25%",
      "23%",
      "15%",
      "20%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "T − S = 75 − 60 = 15\n% more = 15/60 × 100 = 25%",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1164,
    "question": "Data — Number of books of 6 subjects in a bookstore (in degrees of a pie chart):\nSubject | Degrees\nS1 | 54\nS2 | 126\nS3 | 72\nS4 | 36\nS5 | 48\nS6 | 24\n\nTotal number of books of S3 and S5 are what percent of total number of books of the given 6 subjects?",
    "options": [
      "16.67%",
      "25%",
      "30%",
      "33.33%"
    ],
    "correct": 3,
    "answer": "33.33%",
    "solution": "S3 + S5 = 72° + 48° = 120°\nPercent = 120/360 × 100 = 33.33%",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1165,
    "question": "Data — Number of hours studied in a month by 6 students:\nStudent | Hours\nST1 | 65\nST2 | 126\nST3 | 135\nST4 | 148\nST5 | 165\nST6 | 95\n\nNumber of hours of ST5 is how much percent more than the number of hours of ST2?",
    "options": [
      "25.47%",
      "27.13%",
      "33.43%",
      "30.95%"
    ],
    "correct": 3,
    "answer": "30.95%",
    "solution": "Difference = 165 − 126 = 39\nPercent more = 39/126 × 100\n= 30.95%",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1166,
    "question": "Data — Number of visitors to 5 museums:\nMuseum | Visitors\nM1 | 800\nM2 | 950\nM3 | 600\nM4 | 700\nM5 | 850\n\nNumber of visitors to which museum is minimum?",
    "options": [
      "M2",
      "M3",
      "M4",
      "M1"
    ],
    "correct": 1,
    "answer": "M3",
    "solution": "Smallest value in the table is 600.\nIt belongs to M3.",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1167,
    "question": "Data — Production of 5 articles by a company (percent of total):\nArticle | Percent\nP1 | 20\nP2 | 10\nP3 | 15\nP4 | 12\nP5 | 43\n\nTotal production of P1, P2 and P3 = 9000. How much is the production of P5?",
    "options": [
      "8600",
      "7800",
      "8200",
      "7400"
    ],
    "correct": 0,
    "answer": "8600",
    "solution": "P1 + P2 + P3 = 20 + 10 + 15 = 45% = 9000\n1% = 200\nP5 = 43 × 200 = 8600",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
