export const theory = [
  {
    title: "Lines and Angles",
    content: "Lines and angles form the foundation of geometry. A line extends infinitely in both directions, while a ray has one endpoint. Types of angles include: Acute (less than 90 degrees), Right (exactly 90 degrees), Obtuse (between 90 and 180 degrees), Straight (exactly 180 degrees), and Reflex (between 180 and 360 degrees). Complementary angles sum to 90 degrees, and supplementary angles sum to 180 degrees. When a transversal cuts two parallel lines, it creates several angle pairs: Corresponding angles are equal, Alternate interior angles are equal, Alternate exterior angles are equal, and Co-interior (same-side interior) angles are supplementary (sum to 180 degrees). Vertically opposite angles formed at any intersection are always equal. The sum of angles on a straight line is 180 degrees, and the sum of angles at a point is 360 degrees."
  },
  {
    title: "Triangles",
    content: "A triangle is a polygon with three sides and three angles. By sides: Equilateral (all sides equal, all angles 60 degrees), Isosceles (two sides equal, base angles equal), and Scalene (no sides equal). By angles: Acute (all angles less than 90 degrees), Right (one angle is 90 degrees), and Obtuse (one angle greater than 90 degrees). The angle sum property states that the sum of interior angles of a triangle is 180 degrees. The exterior angle of a triangle equals the sum of the two non-adjacent interior angles. Congruence criteria: SSS (Side-Side-Side), SAS (Side-Angle-Side), ASA (Angle-Side-Angle), AAS (Angle-Angle-Side), and RHS (Right angle-Hypotenuse-Side). Similarity criteria: AA (Angle-Angle), SAS (ratio of two sides and included angle equal), and SSS (ratio of all three sides equal). The Pythagoras theorem states that in a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a squared plus b squared equals c squared. The Basic Proportionality Theorem (Thales) states that a line drawn parallel to one side of a triangle divides the other two sides proportionally."
  },
  {
    title: "Circles",
    content: "A circle is the set of all points equidistant from a fixed point called the center. The radius is the distance from the center to any point on the circle, and the diameter is twice the radius. A chord is a line segment joining two points on the circle. The longest chord is the diameter. A tangent touches the circle at exactly one point and is perpendicular to the radius at the point of contact. A secant intersects the circle at two points. An arc is a part of the circumference; a minor arc is less than a semicircle and a major arc is more. A sector is the region bounded by two radii and an arc. A segment is the region between a chord and its arc. Important theorems: Equal chords are equidistant from the center. The perpendicular from the center to a chord bisects the chord. The angle subtended by an arc at the center is double the angle subtended at any point on the remaining part of the circle. Angles in the same segment are equal. The angle in a semicircle is 90 degrees. The tangent-secant relationship: the square of the tangent length equals the product of the external segment and the whole secant."
  },
  {
    title: "Quadrilaterals",
    content: "A quadrilateral is a polygon with four sides. The sum of interior angles of a quadrilateral is 360 degrees. Parallelogram: Opposite sides are parallel and equal, opposite angles are equal, diagonals bisect each other. Rectangle: A parallelogram with all angles 90 degrees; diagonals are equal and bisect each other. Square: A rectangle with all sides equal; diagonals are equal, bisect each other at right angles, and bisect the vertex angles. Rhombus: A parallelogram with all sides equal; diagonals bisect each other at right angles and bisect the vertex angles. Trapezium: A quadrilateral with exactly one pair of parallel sides (called parallel sides or bases). The area of a trapezium is half the sum of parallel sides multiplied by the height. An isosceles trapezium has equal non-parallel sides and equal base angles. Kite: Two pairs of consecutive sides are equal; diagonals are perpendicular, and one diagonal bisects the other."
  },
  {
    title: "Mensuration 2D",
    content: "Mensuration 2D deals with the area and perimeter of plane figures. Triangle: Area = (1/2) x base x height; using Heron's formula, Area = sqrt[s(s-a)(s-b)(s-c)] where s = (a+b+c)/2. Equilateral triangle: Area = (sqrt(3)/4) x side squared. Rectangle: Area = length x breadth, Perimeter = 2(length + breadth). Square: Area = side squared, Perimeter = 4 x side. Parallelogram: Area = base x height. Rhombus: Area = (1/2) x d1 x d2 where d1 and d2 are diagonals. Trapezium: Area = (1/2) x (sum of parallel sides) x height. Circle: Area = pi x r squared, Circumference = 2 x pi x r. Semicircle: Area = (pi x r squared)/2, Perimeter = pi x r + 2r. Sector: Area = (theta/360) x pi x r squared, Arc length = (theta/360) x 2 x pi x r. Ring (Annulus): Area = pi x (R squared - r squared) where R and r are outer and inner radii."
  },
  {
    title: "Mensuration 3D",
    content: "Mensuration 3D deals with the volume and surface area of solid figures. Cube: Volume = a cubed, Total Surface Area (TSA) = 6a squared, Lateral Surface Area (LSA) = 4a squared, Diagonal = a x sqrt(3), where a is the side. Cuboid: Volume = l x b x h, TSA = 2(lb + bh + lh), LSA = 2h(l + b), Diagonal = sqrt(l squared + b squared + h squared). Cylinder: Volume = pi x r squared x h, Curved Surface Area (CSA) = 2 x pi x r x h, TSA = 2 x pi x r(r + h). Cone: Volume = (1/3) x pi x r squared x h, Slant height l = sqrt(r squared + h squared), CSA = pi x r x l, TSA = pi x r(r + l). Sphere: Volume = (4/3) x pi x r cubed, Surface Area = 4 x pi x r squared. Hemisphere: Volume = (2/3) x pi x r cubed, CSA = 2 x pi x r squared, TSA = 3 x pi x r squared. Frustum of a cone: Volume = (pi x h / 3)(R squared + r squared + Rr), CSA = pi(R + r) x l where l = sqrt[h squared + (R - r) squared]."
  }
];

export const formulas = [
  {
    title: "Area of Triangle (Base-Height)",
    formula: "A = (1/2) x base x height",
    description: "The most basic formula for the area of a triangle, applicable when the base and corresponding height are known."
  },
  {
    title: "Heron's Formula",
    formula: "A = sqrt[s(s-a)(s-b)(s-c)], where s = (a+b+c)/2",
    description: "Used to find the area of a triangle when all three sides a, b, c are known. Here s is the semi-perimeter."
  },
  {
    title: "Area of Equilateral Triangle",
    formula: "A = (sqrt(3)/4) x a^2",
    description: "Area of an equilateral triangle with side length a. Each angle is 60 degrees."
  },
  {
    title: "Pythagoras Theorem",
    formula: "Hypotenuse^2 = Base^2 + Perpendicular^2",
    description: "In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides."
  },
  {
    title: "Angle Sum Property of Triangle",
    formula: "Angle A + Angle B + Angle C = 180 degrees",
    description: "The sum of all interior angles of a triangle is always 180 degrees."
  },
  {
    title: "Exterior Angle Theorem",
    formula: "Exterior Angle = Sum of two non-adjacent interior angles",
    description: "An exterior angle of a triangle is equal to the sum of the two opposite interior angles."
  },
  {
    title: "Area and Circumference of Circle",
    formula: "Area = pi x r^2, Circumference = 2 x pi x r",
    description: "Fundamental formulas for a circle with radius r. Pi is approximately 3.14159."
  },
  {
    title: "Area of Sector and Arc Length",
    formula: "Sector Area = (theta/360) x pi x r^2, Arc Length = (theta/360) x 2 x pi x r",
    description: "Used when a sector of a circle subtends angle theta (in degrees) at the center."
  },
  {
    title: "Volume and SA of Cube",
    formula: "Volume = a^3, TSA = 6a^2, LSA = 4a^2",
    description: "For a cube with side a. TSA is Total Surface Area and LSA is Lateral Surface Area."
  },
  {
    title: "Volume and SA of Cuboid",
    formula: "Volume = l x b x h, TSA = 2(lb + bh + lh), LSA = 2h(l+b)",
    description: "For a cuboid with length l, breadth b, and height h."
  },
  {
    title: "Volume and SA of Cylinder",
    formula: "Volume = pi x r^2 x h, CSA = 2 x pi x r x h, TSA = 2 x pi x r(r+h)",
    description: "For a right circular cylinder with radius r and height h. CSA is Curved Surface Area."
  },
  {
    title: "Volume and SA of Cone",
    formula: "Volume = (1/3) x pi x r^2 x h, CSA = pi x r x l, l = sqrt(r^2 + h^2)",
    description: "For a right circular cone with radius r, height h, and slant height l."
  },
  {
    title: "Volume and SA of Sphere",
    formula: "Volume = (4/3) x pi x r^3, SA = 4 x pi x r^2",
    description: "For a sphere with radius r. The sphere has the smallest surface area for a given volume."
  },
  {
    title: "Area of Trapezium",
    formula: "A = (1/2) x (a + b) x h",
    description: "Area of a trapezium where a and b are the lengths of the parallel sides and h is the perpendicular distance between them."
  },
  {
    title: "Area of Rhombus",
    formula: "A = (1/2) x d1 x d2",
    description: "Area of a rhombus where d1 and d2 are the lengths of the two diagonals."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "The sides of a triangle are 13 cm, 14 cm, and 15 cm. Find its area.",
    solution: "Step 1: Calculate the semi-perimeter s = (13 + 14 + 15) / 2 = 42 / 2 = 21 cm. Step 2: Apply Heron's formula: Area = sqrt[s(s-a)(s-b)(s-c)] = sqrt[21 x (21-13) x (21-14) x (21-15)] = sqrt[21 x 8 x 7 x 6] = sqrt[7056] = 84 sq cm. The area of the triangle is 84 sq cm."
  },
  {
    id: 2,
    question: "A cone has a radius of 7 cm and a height of 24 cm. Find its slant height, curved surface area, and volume. (Use pi = 22/7)",
    solution: "Step 1: Find slant height l = sqrt(r^2 + h^2) = sqrt(49 + 576) = sqrt(625) = 25 cm. Step 2: CSA = pi x r x l = (22/7) x 7 x 25 = 22 x 25 = 550 sq cm. Step 3: Volume = (1/3) x pi x r^2 x h = (1/3) x (22/7) x 49 x 24 = (1/3) x 22 x 7 x 24 = (1/3) x 3696 = 1232 cu cm. The slant height is 25 cm, CSA is 550 sq cm, and volume is 1232 cu cm."
  },
  {
    id: 3,
    question: "In a circle with center O, two chords AB and CD are parallel. If AB = 16 cm, CD = 12 cm, and the radius is 10 cm, find the distance between the two chords if they are on the same side of the center.",
    solution: "Step 1: The perpendicular from the center to a chord bisects it. For chord AB: half-length = 8 cm. Distance from center = sqrt(10^2 - 8^2) = sqrt(100 - 64) = sqrt(36) = 6 cm. Step 2: For chord CD: half-length = 6 cm. Distance from center = sqrt(10^2 - 6^2) = sqrt(100 - 36) = sqrt(64) = 8 cm. Step 3: Since both chords are on the same side, the distance between them = 8 - 6 = 2 cm. The distance between the chords is 2 cm."
  },
  {
    id: 4,
    question: "A rectangular field has a length of 40 m and breadth of 30 m. A path of width 2 m runs along the inside of the field. Find the area of the path.",
    solution: "Step 1: Area of the outer rectangle (full field) = 40 x 30 = 1200 sq m. Step 2: The inner rectangle has dimensions reduced by 2 x 2 = 4 m on each dimension: length = 40 - 4 = 36 m, breadth = 30 - 4 = 26 m. Step 3: Area of inner rectangle = 36 x 26 = 936 sq m. Step 4: Area of the path = Area of outer - Area of inner = 1200 - 936 = 264 sq m. The area of the path is 264 sq m."
  },
  {
    id: 5,
    question: "In triangle ABC, DE is drawn parallel to BC such that AD = 4 cm, DB = 6 cm, and BC = 15 cm. Find the length of DE.",
    solution: "Step 1: By the Basic Proportionality Theorem (Thales), since DE is parallel to BC, triangle ADE is similar to triangle ABC. Step 2: The ratio of corresponding sides = AD / AB = 4 / (4+6) = 4/10 = 2/5. Step 3: Therefore, DE / BC = 2/5, which gives DE = (2/5) x 15 = 6 cm. The length of DE is 6 cm."
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "In △XYZ, if XY = 5 cm, XZ = 7 cm and Q is a point on YZ such that XQ bisects ∠X, then YQ : QZ is:",
    "options": [
      "5 : 7",
      "7 : 12",
      "7 : 5",
      "5 : 12"
    ],
    "correct": 0,
    "answer": "5 : 7",
    "solution": "In △XYZ, XY = 5 cm, XZ = 7 cm and XQ bisects ∠X with Q on YZ.\nAngle bisector theorem: YQ/QZ = XY/XZ.\nSo YQ : QZ = 5 : 7.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "The measures of two angles of a triangle are in the ratio 3 : 7. If the sum of these two measures is equal to the measure of the third angle, then find the smallest angle.",
    "options": [
      "27°",
      "3°",
      "9°",
      "36°"
    ],
    "correct": 0,
    "answer": "27°",
    "solution": "Let the two angles be 3x and 7x; the third angle equals their sum, 10x.\n3x + 7x + 10x = 180° ⇒ 20x = 180° ⇒ x = 9°.\nSmallest angle = 3x = 27°.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "In the right-angled triangle, ABC, ∠B = 90° and angle A and angle C are acute angles. If cosecA = 2√2, then find the value of sinA . cosC + cosA . sinC.",
    "options": [
      "0",
      "2√2",
      "1",
      "√2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "∠B = 90°, so ∠A + ∠C = 90°.\nsinA·cosC + cosA·sinC = sin(A + C).\n= sin 90° = 1.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "A, B and D are points on a circle with centre C. Chords AB and AD and radii CB and CD are drawn, with C lying inside ∠BAD. If ∠BCD = 126° and ∠CDA = 33°, find ∠ABC.",
    "options": [
      "30°",
      "37°",
      "35°",
      "35°"
    ],
    "correct": 0,
    "answer": "30°",
    "solution": "CB = CD (radii), so in △BCD: ∠CBD = ∠CDB = (180° − 126°)/2 = 27°.\nInscribed angle ∠BAD = ½ × ∠BCD = ½ × 126° = 63°.\n∠ADB = ∠CDA + ∠CDB = 33° + 27° = 60°.\nIn △ABD: ∠ABD = 180° − 63° − 60° = 57°.\n∠ABC = ∠ABD − ∠CBD = 57° − 27° = 30°.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 5,
    "question": "The triangle has sides 3 cm, 4 cm, and 5 cm. What is the length of the perpendicular from the opposite vertex to the side whose length is 5 cm?",
    "options": [
      "2.2 cm",
      "2.4 cm",
      "1.4 cm",
      "3.5 cm"
    ],
    "correct": 1,
    "answer": "2.4 cm",
    "solution": "Sides 3, 4, 5 cm: s = (3 + 4 + 5)/2 = 6.\nArea = √(6 × 3 × 2 × 1) = √36 = 6 cm².\nAltitude on side 5: ½ × 5 × h = 6 ⇒ h = 12/5 = 2.4 cm.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "L and M are the mid points of sides AB and AC of a triangle ABC, respectively, and BC = 18 cm. If LM ∥ BC, then find the length of LM (in cm).",
    "options": [
      "3",
      "12",
      "6",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "L and M are midpoints of AB and AC, and BC = 18 cm.\nMidpoint theorem: LM ∥ BC and LM = BC/2.\nLM = 18/2 = 9 cm.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "In ΔABC the straight line parallel to the side BC meets AB and AC at the points P and Q, respectively. If AP = QC, the length of AB is 12 cm and the length of AQ is 2 cm, then the length (in cm) of CQ is:",
    "options": [
      "4",
      "3",
      "6",
      "2"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "PQ ∥ BC, so △APQ ~ △ABC with AB = 12, AQ = 2, and AP = QC = x.\nAP/AB = AQ/AC ⇒ x/12 = 2/(2 + x).\nx² + 2x − 24 = 0 ⇒ (x + 6)(x − 4) = 0.\nLength is positive, so x = 4; CQ = 4 cm.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "In ΔEFG, XY ∥ FG, area of the quadrilateral XFGY = 44 m². If EX : XF = 2 : 3, then find the area of ΔEXY (in m²).",
    "options": [
      "8.10",
      "7.28",
      "8.38",
      "9.46"
    ],
    "correct": 2,
    "answer": "8.38",
    "solution": "XY ∥ FG, so △EXY ~ △EFG with EX : EF = 2 : 5.\nArea ratio = (2/5)² = 4/25.\nLet area(△EXY) = x; area(△EFG) = x + 44 (trapezium XYGF is 44 m²).\nx/(x + 44) = 4/25 ⇒ 25x = 4x + 176 ⇒ 21x = 176.\nx = 176/21 ≈ 8.38 m².",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "Given that the perimeters of two similar triangles, ΔABC and ΔDEF, are 24 cm and 9 cm, respectively, and DE = 3 cm, what is the ratio between the area of ΔABC and that of ΔDEF?",
    "options": [
      "64 : 9",
      "54 : 9",
      "64 : 7",
      "54 : 7"
    ],
    "correct": 0,
    "answer": "64 : 9",
    "solution": "Perimeters of the similar triangles: 24 cm and 9 cm.\nRatio of corresponding sides = ratio of perimeters = 24/9 = 8/3.\nRatio of areas = (8/3)² = 64/9, i.e. 64 : 9.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "In ΔPQR, PR = 10 cm. Find the length of PT, where ST ∥ QR. Given that PS = 6 cm and QS = 14 cm.",
    "options": [
      "2 cm",
      "4 cm",
      "3 cm",
      "1.5 cm"
    ],
    "correct": 2,
    "answer": "3 cm",
    "solution": "ST ∥ QR, so △PST ~ △PQR.\nPQ/PS = PR/PT ⇒ 20/6 = 10/PT.\nPT = 10 × 6/20 = 3 cm.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "If PQ and PR are the two tangents to a circle with center O, and ∠QOR = 150°, then ∠QPR is equal to:",
    "options": [
      "60°",
      "30°",
      "90°",
      "45°"
    ],
    "correct": 1,
    "answer": "30°",
    "solution": "PQ and PR are tangents, so ∠OQP = ∠ORP = 90°.\nAngles of quadrilateral PQOR add to 360°: 90 + 90 + 150 + ∠QPR = 360.\n∠QPR = 360 − 330 = 30°.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "Two parallel chords on the same side of the centre of a circle are 12 cm and 20 cm long and the radius of the circle is 5√13 cm. What is the distance between the chords?",
    "options": [
      "3 cm",
      "5 cm",
      "2 cm",
      "4 cm"
    ],
    "correct": 2,
    "answer": "2 cm",
    "solution": "Radius r = 5√13, so r² = 325; PQ = 12 and RS = 20 are parallel chords on the same side of centre O.\nDistance of PQ from O: √(325 − 6²) = √289 = 17.\nDistance of RS from O: √(325 − 10²) = √225 = 15.\nDistance between chords = 17 − 15 = 2 cm.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 13,
    "question": "In a circle, ABCD is a cyclic quadrilateral in which AE is drawn parallel to CD, and BA is produced to F. If ∠ABC = 85° and ∠FAE = 24°, find the value of ∠BCD.",
    "options": [
      "125°",
      "115°",
      "124°",
      "119°"
    ],
    "correct": 3,
    "answer": "119°",
    "solution": "ABCD is cyclic: ∠CDA = 180° − ∠ABC = 180 − 85 = 95°.\nAE ∥ CD, so ∠DAE = ∠CDA = 95° (alternate angles).\n∠DAF = ∠DAE + ∠EAF = 95 + 24 = 119°.\nBAF is a straight line: ∠BAD = 180 − 119 = 61°.\nOpposite angles of a cyclic quadrilateral: ∠BCD = 180 − 61 = 119°.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 14,
    "question": "In a ΔABC, two medians AD and BE intersect at G at right angles. If AD = 18 cm and BE = 12 cm, then the length of BD is equal to:",
    "options": [
      "10 cm",
      "15 cm",
      "8 cm",
      "20 cm"
    ],
    "correct": 0,
    "answer": "10 cm",
    "solution": "Centroid G divides each median 2 : 1 from the vertex.\nGD = AD/3 = 18/3 = 6 cm; BG = (2/3) × BE = (2/3) × 12 = 8 cm.\n∠BGD = 90°, so BD² = 6² + 8² = 100 ⇒ BD = 10 cm.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "PQ is a diameter of a circle with centre O. The tangents at R meets PQ produced at A. If ∠RPQ = 27°, then measure of ∠RQP is:",
    "options": [
      "63°",
      "54°",
      "153°",
      "27°"
    ],
    "correct": 0,
    "answer": "63°",
    "solution": "PQ is a diameter, so the angle in a semicircle ∠PRQ = 90°.\nIn △PRQ: ∠RPQ + ∠PQR = 90°.\n∠PQR = 90° − 27° = 63°.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "Two circles touch each other at point O. AB is a simple common tangent to both the circles touching at point A and point B. If the radii of the circles are 9 cm and 4 cm, then find AB.",
    "options": [
      "72 cm",
      "144 cm",
      "12 cm",
      "24 cm"
    ],
    "correct": 2,
    "answer": "12 cm",
    "solution": "The circles touch externally at O, so distance between centres d = 9 + 4 = 13 cm.\nDirect common tangent length = √(d² − (r1 − r2)²).\n= √(13² − 5²) = √(169 − 25) = √144 = 12 cm.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "CD is a tangent to a circle of circumference of 88 cm with its centre at O. OC cuts the circle at P while OD cuts circle at V such that ∠COD = 90°. Length of PC is 6 cm. What is half of CD (in cm) if OD exceeds OC by 1 cm?",
    "options": [
      "15.5",
      "14.5",
      "31",
      "16.5"
    ],
    "correct": 1,
    "answer": "14.5",
    "solution": "2πr = 88 ⇒ r = 88 × 7/(2 × 22) = 14 cm, so OP = OV = 14 cm.\nOC = PC + OP = 6 + 14 = 20 cm.\nOD = OC + 1 = 21 cm.\n∠COD = 90°, so CD² = 20² + 21² = 400 + 441 = 841 ⇒ CD = 29 cm.\nHalf of CD = 29/2 = 14.5 cm.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "In a triangle ABC, AB = 6 units, BC = 8 units, and AC = 10 units. Let M be a point on AC such that BM = 5 units. With a point D, a triangle BMD is formed and the triangle BMD is similar to the triangle ABC with BM/AB = BD/AC. What is the length of BD in units?",
    "options": [
      "35/3",
      "40/3",
      "25/3",
      "20/3"
    ],
    "correct": 2,
    "answer": "25/3",
    "solution": "△BMD ∼ △ABC, so corresponding sides are proportional: BM/AB = BD/AC.\n5/6 = BD/10.\nBD = 50/6 = 25/3 units.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "If the radii of two circles are 6 cm and 3 cm and the length of the transverse common tangent is 8 cm, then the distance between the two circles is:",
    "options": [
      "√145",
      "√141",
      "√147",
      "√143"
    ],
    "correct": 0,
    "answer": "√145",
    "solution": "Transverse common tangent = √(d² − (r1 + r2)²).\n8 = √(d² − (6 + 3)²).\n64 = d² − 81 ⇒ d² = 145.\nd = √145 cm.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 20,
    "question": "In an isosceles triangle, the angle between equal sides is 40°. The bisectors of the other two angles will intersect each other at an angle of:",
    "options": [
      "100°",
      "105°",
      "120°",
      "110°"
    ],
    "correct": 3,
    "answer": "110°",
    "solution": "Isosceles triangle with apex A = 40°, so the base angles are equal: B = C.\n40° + 2B = 180° ⇒ B = C = 70°.\nAngle between the bisectors of B and C = 90° + A/2.\n= 90° + 20° = 110°.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "Find the circumference of a circle whose area is 154 m².",
    "options": [
      "44 m",
      "39.5 m",
      "39 m",
      "52 m"
    ],
    "correct": 0,
    "answer": "44 m",
    "solution": "πr² = 154 ⇒ r² = 154 × 7/22 = 49 ⇒ r = 7 m.\nCircumference = 2πr = 2 × 22/7 × 7 = 44 m.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "Which of the following are the sides of a right-angled triangle?",
    "options": [
      "6 cm, 7 cm, 10 cm",
      "5 cm, 11 cm, 13 cm",
      "12 cm, 16 cm, 20 cm",
      "16 cm, 31 cm, 34 cm"
    ],
    "correct": 2,
    "answer": "12 cm, 16 cm, 20 cm",
    "solution": "A right triangle must satisfy hypotenuse² = base² + perpendicular².\nCheck 12, 16, 20: 12² + 16² = 144 + 256 = 400 = 20².\nSo option 3 forms a right-angled triangle.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "Two circles of radius 7 units each, intersect in such a way that the common chord is of length 7 units. What is the common area in square units of the intersection?",
    "options": [
      "98(π/6 − √3/3)",
      "98(π/3 − √3/4)",
      "98(π/6 − √3/6)",
      "98(π/6 − √3/4)"
    ],
    "correct": 3,
    "answer": "98(π/6 − √3/4)",
    "solution": "Each circle has radius 7 and passes through the other's centre, so △AOB is equilateral with side 7 and ∠AOB = 60°.\nArea of △AOB = (√3/4) × 49.\nArea of sector OAB = π × 49 × 60/360 = 49π/6.\nOne segment = 49π/6 − (√3/4) × 49.\nCommon area = 2 segments = 2[49π/6 − 49√3/4] = 98(π/6 − √3/4).",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 24,
    "question": "Two circles with centers B and O have radii OA = 8 cm and BC = x cm, respectively. AC is tangent to both circles. If DB and AC intersect the point E, AE = 12 cm and EC = 18 cm, then find the value of x (in cm).",
    "options": [
      "12",
      "11",
      "10",
      "13"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Here DB is read as OB, the line joining the centres, meeting AC at E.\nA radius is perpendicular to the tangent at its point of contact, so ∠OAE = ∠BCE = 90°.\n∠AEO = ∠CEB (vertically opposite), so △OAE ∼ △BCE (AA).\nOA/BC = AE/EC ⇒ 8/x = 12/18.\nx = 8 × 18/12 = 12 cm.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 25,
    "question": "What is the length of the arc of a circle whose radius is 35 cm and whose arc subtends an angle of 72° at the centre of the circle?",
    "options": [
      "38 cm",
      "56 cm",
      "44 cm",
      "28 cm"
    ],
    "correct": 2,
    "answer": "44 cm",
    "solution": "Arc length = (θ/360) × 2πr.\n= (72/360) × 2 × (22/7) × 35.\n= (1/5) × 220 = 44 cm.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "Find the area of a minor sector of a circle whose circumference is 88 cm and the length of its minor arc is 22 cm (use π = 22/7)",
    "options": [
      "415 cm²",
      "154 cm²",
      "451 cm²",
      "145 cm²"
    ],
    "correct": 1,
    "answer": "154 cm²",
    "solution": "2πr = 88 ⇒ r = 14 cm.\nMinor arc = 2πr × θ/360 = 22 ⇒ 88 × θ/360 = 22 ⇒ θ = 90°.\nSector area = πr² × θ/360 = (22/7) × 14 × 14 × 1/4.\n= 616/4 = 154 cm².",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "Which of the following statements is/are correct?\nA. A triangle can have all angles less than 60°.\nB. A triangle can have one obtuse angle.\nC. A triangle can have two right angles.\nD. A triangle can have two acute angles.",
    "options": [
      "A",
      "B and D",
      "B",
      "A and C"
    ],
    "correct": 1,
    "answer": "B and D",
    "solution": "A: incorrect, the interior angles of a triangle sum to 180°.\nB: correct, an obtuse angle is greater than 90°.\nC: incorrect, again the angle sum of a triangle is 180°.\nD: correct, an acute angle is less than 90°.\nSo only B and D are correct.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 28,
    "question": "In ΔABC, P is a point on AB such that PB : AP = 3 : 4 and PQ is parallel to AC. If AR and QS are perpendicular to PC and QS = 9 cm, what is the length (in cm) of AR?",
    "options": [
      "35",
      "28",
      "21",
      "14"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "PQ ∥ AC (Q on BC), so △BPQ ∼ △BAC and PQ/AC = BP/BA = 3/(3 + 4) = 3/7.\nAR ⊥ PC and QS ⊥ PC, so ∠ARC = ∠QSP = 90°.\nPQ ∥ AC with transversal PC gives ∠ACR = ∠QPS (alternate angles).\nSo △ARC ∼ △QSP (AA) and AR/QS = AC/QP = 7/3.\nAR = 9 × 7/3 = 21 cm.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 29,
    "question": "In ΔABC, AD is the internal bisector of ∠A, meeting the side BC at D. If BD = 5 cm, BC = 7.5 cm, then AB : AC is:",
    "options": [
      "2 : 1",
      "1 : 3",
      "1 : 2",
      "3 : 1"
    ],
    "correct": 0,
    "answer": "2 : 1",
    "solution": "AD bisects ∠A internally, so AB/AC = BD/DC (angle bisector theorem).\nBD/DC = 5/2.5 = 2/1.\nAB : AC = 2 : 1.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "What is the length (in cm) of chord PQ in a circle with a radius of 7 cm, where a diameter AB and non-diameter chord PQ intersect perpendicularly at point C, and the ratio of AC to BC is 4 : 3?",
    "options": [
      "6√3",
      "2√3",
      "4√3",
      "8√3"
    ],
    "correct": 3,
    "answer": "8√3",
    "solution": "Diameter AB = 7 + 7 = 14 and AC : CB = 4 : 3, so 7x = 14 ⇒ x = 2.\nAC = 8, CB = 6, so OC = AC − OA = 8 − 7 = 1.\nThe chord PQ ⊥ AB at C, so in △POC: PC² = PO² − OC² = 49 − 1 = 48 ⇒ PC = √48 = 4√3.\nThe perpendicular from the centre bisects the chord: PQ = 2 × 4√3 = 8√3 cm.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 31,
    "question": "If the areas of two similar triangles are in the ratio 196 : 625, what would be the ratio of the corresponding sides?",
    "options": [
      "14 : 25",
      "13 : 20",
      "14 : 20",
      "13 : 25"
    ],
    "correct": 0,
    "answer": "14 : 25",
    "solution": "For similar triangles, ratio of areas = (ratio of corresponding sides)².\nRatio of sides = √(196/625) = 14/25.\nSo the sides are in the ratio 14 : 25.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "A, B, C are three points such that AB = 9 cm, BC = 11 cm and AC = 20 cm. The number of circles passing through points A, B, C is:",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "For a triangle, the sum of any two sides must exceed the third.\nAB + BC = 9 + 11 = 20 = AC, so A, B, C are collinear.\nThree collinear points cannot lie on a circle.\nSo the number of such circles is 0.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "A circle touches all four sides of a quadrilateral ABCD. If AB = 18 cm, BC = 21 cm and AD = 15 cm, then length CD is:",
    "options": [
      "16 cm",
      "14 cm",
      "12 cm",
      "18 cm"
    ],
    "correct": 3,
    "answer": "18 cm",
    "solution": "A circle touches all four sides, so ABCD is a tangential quadrilateral.\nTangents from each vertex are equal, which gives AB + CD = BC + AD.\n18 + CD = 21 + 15 = 36.\nCD = 36 − 18 = 18 cm.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "In ΔPQR, PQ = QR and O is an interior point of ΔPQR such that ∠OPR = ∠ORP. Consider the following statements:\n(i) ΔPOR is an isosceles triangle.\n(ii) O is the centroid of ΔPQR.\n(iii) ΔPQO is congruent to ΔRQO.\nWhich of the above statements are correct?",
    "options": [
      "Only (i) and (ii)",
      "Only (i) and (iii)",
      "Only (ii) and (iii)",
      "Only (ii)"
    ],
    "correct": 1,
    "answer": "Only (i) and (iii)",
    "solution": "∠OPR = ∠ORP, so OP = OR and △POR is isosceles: (i) is true.\nIn △PQO and △RQO: PQ = RQ, PO = RO and QO is common, so △PQO ≅ △RQO (SSS): (iii) is true.\nThe data only puts O on the perpendicular bisector of PR; any point on it inside the triangle works, so O need not be the centroid: (ii) is not necessarily true.\nHence only (i) and (iii) are correct.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 35,
    "question": "ABCD is a cyclic quadrilateral and BC is the diameter of the related circle on which A and D also lie. ∠BCA = 19° and ∠CAD = 32°. What is the measure of ∠ACD?",
    "options": [
      "41°",
      "38°",
      "40°",
      "39°"
    ],
    "correct": 3,
    "answer": "39°",
    "solution": "ABCD is cyclic, so opposite angles add up to 180°: ∠DCB + ∠BAD = 180°.\n∠BAD = ∠BAC + ∠CAD = 90° + 32° = 122°.\n∠DCB = ∠BCA + ∠ACD = 19° + ∠ACD.\n19° + ∠ACD + 122° = 180° ⇒ ∠ACD = 39°.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "If the external angle of a regular polygon is 18°, then the number of diagonals in this polygon is",
    "options": [
      "180",
      "150",
      "170",
      "140"
    ],
    "correct": 2,
    "answer": "170",
    "solution": "Number of sides = 360°/exterior angle = 360/18 = 20.\nDiagonals = n(n − 3)/2 = 20 × 17/2 = 170.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 37,
    "question": "PQRS is a cyclic quadrilateral. If ∠P is three times of ∠R and ∠S is four times of ∠Q, then the sum of ∠S + ∠R will be:",
    "options": [
      "169°",
      "171°",
      "187°",
      "189°"
    ],
    "correct": 3,
    "answer": "189°",
    "solution": "Opposite angles of a cyclic quadrilateral sum to 180°.\n∠P + ∠R = 180° ⇒ 3∠R + ∠R = 180° ⇒ ∠R = 45°.\n∠Q + ∠S = 180° ⇒ ∠Q + 4∠Q = 180° ⇒ ∠Q = 36°, so ∠S = 144°.\n∠S + ∠R = 144° + 45° = 189°.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "It is given that ΔABC ≅ ΔPQR, AB = 5 cm, ∠B = 40°, and ∠A = 80°. Which of the following options is true?",
    "options": [
      "PQ = 5 cm and ∠R = 60°",
      "QR = 5 cm and ∠R = 60°",
      "QR = 5 cm and ∠Q = 60°",
      "PQ = 5 cm and ∠P = 60°"
    ],
    "correct": 0,
    "answer": "PQ = 5 cm and ∠R = 60°",
    "solution": "△ABC ≅ △PQR, so corresponding parts are equal.\nPQ = AB = 5 cm, ∠Q = ∠B = 40°, ∠P = ∠A = 80°.\n∠R = 180° − 80° − 40° = 60°.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "If one of the interior angles of a regular polygon is 15/16 times of one of the interior angles of a regular decagon, then find the number of diagonals of the polygon.",
    "options": [
      "20",
      "14",
      "2",
      "35"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Interior angle of a regular decagon = (10 − 2) × 180/10 = 144°.\nRequired interior angle = (15/16) × 144° = 135°.\n(n − 2) × 180/n = 135 ⇒ 180n − 360 = 135n ⇒ 45n = 360 ⇒ n = 8.\nDiagonals = 8 × (8 − 3)/2 = 20.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "What is the perimeter of a square inscribed in a circle of radius 5 cm?",
    "options": [
      "20√2 cm",
      "40√2 cm",
      "30√2 cm",
      "10√2 cm"
    ],
    "correct": 0,
    "answer": "20√2 cm",
    "solution": "For a square inscribed in a circle, the diagonal is the diameter, so radius = diagonal/2 = side/√2.\nside/√2 = 5 ⇒ side = 5√2 cm.\nPerimeter = 4 × 5√2 = 20√2 cm.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "If △ABC is right angled at B, AB = 12 cm and ∠CAB = 60°, determine the length of BC.",
    "options": [
      "24√3 cm",
      "12 cm",
      "12√2 cm",
      "12√3 cm"
    ],
    "correct": 3,
    "answer": "12√3 cm",
    "solution": "The right angle is at B, so tan∠CAB = BC/AB.\ntan 60° = BC/12 ⇒ BC = 12 × √3.\nBC = 12√3 cm.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 42,
    "question": "Find the number of diagonals of a regular polygon, sum of whose interior angles is 2700°.",
    "options": [
      "121",
      "119",
      "127",
      "117"
    ],
    "correct": 1,
    "answer": "119",
    "solution": "Sum of interior angles = (n − 2) × 180° = 2700°.\nn − 2 = 15 ⇒ n = 17.\nDiagonals = 17 × (17 − 3)/2 = 17 × 7 = 119.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "The centroid of an equilateral triangle PQR is L. If PQ = 6 cm, the length of PL is:",
    "options": [
      "4√3 cm",
      "3√3 cm",
      "2√3 cm",
      "5√3 cm"
    ],
    "correct": 2,
    "answer": "2√3 cm",
    "solution": "Height of equilateral △PQR = (√3/2) × 6 = 3√3 cm.\nIn an equilateral triangle the centroid divides the median (= height) in the ratio 2 : 1 from the vertex.\nPL = (2/3) × 3√3 = 2√3 cm.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "An equilateral triangle ABC surmounts a square BCDE. The value of ∠EAB + 3∠AEB is",
    "options": [
      "60°",
      "80°",
      "280°",
      "240°"
    ],
    "correct": 0,
    "answer": "60°",
    "solution": "△ABC is equilateral, so ∠ABC = 60°; BCDE is a square, so ∠CBE = 90°.\n∠ABE = 60° + 90° = 150°.\nEB = BC = AB, so △ABE is isosceles: ∠AEB = ∠EAB = x.\n150° + 2x = 180° ⇒ x = 15°.\n∠EAB + 3∠AEB = 15° + 45° = 60°.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "One chord of a circle is given as 20.5 cm. Then the radius (r) of the circle must be:",
    "options": [
      "r = 10 cm",
      "r < 10.25",
      "r > 10.25",
      "r ≥ 10.25"
    ],
    "correct": 3,
    "answer": "r ≥ 10.25",
    "solution": "The diameter is the longest chord, so any chord ≤ diameter.\n20.5 ≤ 2r.\nr ≥ 10.25 cm.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 46,
    "question": "Two chords of a circle AB and CD meet at a point P outside the circle. If AP = 200 mm, AB = 120 mm, and CP = 160 mm, then what is the length of CD?",
    "options": [
      "100 mm",
      "75 mm",
      "60 mm",
      "150 mm"
    ],
    "correct": 2,
    "answer": "60 mm",
    "solution": "BP = AP − AB = 200 − 120 = 80 mm.\nFor two secants from P: PA × PB = PC × PD.\n200 × 80 = 160 × PD ⇒ PD = 16000/160 = 100 mm.\nCD = CP − DP = 160 − 100 = 60 mm.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "Two concentric circles are of radii 10 cm and 6 cm. Find the length of the chord of the larger circle which touches the smaller circle.",
    "options": [
      "8 cm",
      "16 cm",
      "12 cm",
      "9 cm"
    ],
    "correct": 1,
    "answer": "16 cm",
    "solution": "Let O be the common centre and BC the chord of the larger circle touching the smaller circle at D.\nOD ⊥ BC with OD = 6 cm (radius of the smaller circle) and OB = 10 cm.\nBD² = OB² − OD² = 100 − 36 = 64 ⇒ BD = 8 cm.\nThe perpendicular from the centre bisects the chord, so BC = 2 × 8 = 16 cm.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 48,
    "question": "If m∠C = m∠Z and AC = XZ, then which of the following conditions is necessary for ΔABC and ΔXYZ to be congruent?",
    "options": [
      "AB = AC",
      "BC = YZ",
      "AB = XY",
      "BC = AB"
    ],
    "correct": 1,
    "answer": "BC = YZ",
    "solution": "Given ∠C = ∠Z and AC = XZ.\nFor SAS congruence we need the other side enclosing the equal angle.\nThe angle C lies between AC and BC, and Z between XZ and YZ.\nSo BC = YZ makes △ABC ≅ △XYZ by SAS.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "ΔABC ~ ΔDEF and the perimeters of ΔABC and ΔDEF are 40 cm and 12 cm, respectively. If DE = 6 cm, then AB is:",
    "options": [
      "12.6 cm",
      "24 cm",
      "20 cm",
      "10 cm"
    ],
    "correct": 2,
    "answer": "20 cm",
    "solution": "△ABC ∼ △DEF, so the ratio of perimeters equals the ratio of corresponding sides.\n40/12 = AB/DE = x/6.\nx = 6 × 40/12 = 20 cm.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "If the area of the circle is 616 cm² and a chord XY = 10 then find the perpendicular distance from the center of the circle to the chord XY.",
    "options": [
      "√161",
      "√171",
      "√181",
      "√117"
    ],
    "correct": 1,
    "answer": "√171",
    "solution": "πr² = 616 ⇒ r² = 616 × 7/22 = 196 ⇒ r = 14 cm.\nThe perpendicular OZ from the centre bisects the chord XY = 10, so XZ = 5.\nIn right △OZX: OZ² = OX² − XZ² = 196 − 25 = 171.\nOZ = √171 cm.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "AB is the diameter of a circle with the center O. P is a point on it. If ∠AOP = 95° then find ∠OBP?",
    "options": [
      "57.5°",
      "45.5°",
      "47.5°",
      "55.5°"
    ],
    "correct": 2,
    "answer": "47.5°",
    "solution": "AB is a diameter, so ∠BOP = 180° − ∠AOP = 180° − 95° = 85°.\nOP = OB (radii), so △OBP is isosceles: ∠OBP = ∠OPB = x.\n85° + 2x = 180° ⇒ x = 47.5°.\n∠OBP = 47.5°.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "The lengths of the three sides of a triangle are 30 cm, 42 cm and x cm. Which of the following is correct?",
    "options": [
      "12 ≤ x < 72",
      "12 > x > 72",
      "12 < x < 72",
      "12 ≤ x ≤ 72"
    ],
    "correct": 2,
    "answer": "12 < x < 72",
    "solution": "A side must be greater than the difference and less than the sum of the other two sides.\n42 − 30 < x < 42 + 30.\n12 < x < 72.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "Let ABC and PQR be two congruent triangles such that ∠A = ∠P = 90°. If BC = 13 cm and PR = 5 cm, find AB.",
    "options": [
      "12 cm",
      "8 cm",
      "10 cm",
      "5 cm"
    ],
    "correct": 0,
    "answer": "12 cm",
    "solution": "△ABC ≅ △PQR, so AC = PR = 5 cm and BC = 13 cm.\n∠A = 90°, so BC is the hypotenuse.\nAB = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "A 15-cm-long perpendicular is drawn from the center of a circle to its 40-cm-long chord. Find the radius of the circle.",
    "options": [
      "25 cm",
      "27 cm",
      "22 cm",
      "20 cm"
    ],
    "correct": 0,
    "answer": "25 cm",
    "solution": "The perpendicular from the centre bisects the chord, so AP = 40/2 = 20 cm and OP = 15 cm.\nr² = OP² + AP² = 225 + 400 = 625.\nr = 25 cm.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "In the given figure, 'G' is the centre of the circle. Find the angle ACB when ∠AGB = 132° (A, B and C lie on the circle, with C on the major arc AB).",
    "options": [
      "62°",
      "66°",
      "64°",
      "60°"
    ],
    "correct": 1,
    "answer": "66°",
    "solution": "G is the centre, and the angle at the centre is twice the angle at the circumference on the same arc.\n∠ACB = ∠AGB/2.\n= 132°/2 = 66°.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "In a circle, a 14 cm long chord is at 24 cm from the centre of the circle. Find the length of the radius of the circle.",
    "options": [
      "30 cm",
      "25 cm",
      "50 cm",
      "27 cm"
    ],
    "correct": 1,
    "answer": "25 cm",
    "solution": "The perpendicular from the centre bisects the chord, so AP = 14/2 = 7 cm and OP = 24 cm.\nr² = 7² + 24² = 49 + 576 = 625.\nr = 25 cm.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "If △XYZ ≅ △LMR, then m + x + p = ______.\nIn △XYZ: XY = 2m + 1, XZ = 7, YZ = 2p + 2. In △LMR: RM = 8, ML = 5, RL = 2x − 1.",
    "options": [
      "7",
      "7",
      "9",
      "13"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "△XYZ ≅ △LMR, so corresponding sides are equal.\nXY = LM ⇒ 2m + 1 = 5 ⇒ m = 2.\nYZ = MR ⇒ 2p + 2 = 8 ⇒ p = 3.\nZX = RL ⇒ 2x − 1 = 7 ⇒ x = 4.\nm + x + p = 2 + 4 + 3 = 9.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "Let A, B, C be the mid-points of sides PQ, QR, PR, respectively, of △PQR. If the area of △PQR is 32 cm², then find the area of △ABC.",
    "options": [
      "24 cm²",
      "16 cm²",
      "32 cm²",
      "8 cm²"
    ],
    "correct": 3,
    "answer": "8 cm²",
    "solution": "A, B, C are the midpoints of PQ, QR and PR.\nBy the midpoint theorem each side of △ABC is half of a side of △PQR.\nThe three midpoints split △PQR into 4 congruent triangles: △PAC, △AQB, △CBR and △ABC.\nArea of △ABC = 32/4 = 8 cm².",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 59,
    "question": "Two concentric circles of radii 15 cm and 13 cm are given. Find the length of the chord of the larger circle which touches the smaller circle.",
    "options": [
      "22√7",
      "8√14",
      "4√14",
      "12√7"
    ],
    "correct": 2,
    "answer": "4√14",
    "solution": "The chord PQ of the larger circle touches the smaller circle at M, so OM ⊥ PQ and M is the midpoint of PQ.\nOM = 13 (smaller radius), OP = 15 (larger radius).\nPM² = 15² − 13² = 225 − 169 = 56 ⇒ PM = √56 = 2√14.\nPQ = 2 × PM = 4√14 cm.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 60,
    "question": "Two circles of radii 10 cm and 5 cm touch each other externally at point A. PQ is the direct common tangent of those two circles of centers O1 and O2 respectively. The length of PQ is equal to:",
    "options": [
      "10√2 cm",
      "8√2 cm",
      "9√2 cm",
      "6√2 cm"
    ],
    "correct": 0,
    "answer": "10√2 cm",
    "solution": "For circles touching externally, d = r1 + r2 = 15.\nDirect common tangent PQ = √(d² − (r1 − r2)²) = √(15² − 5²) = √200.\nThis equals 2√(r1 × r2) = 2√50.\nPQ = 10√2 cm.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "D and E are points on the sides AB and AC, respectively, of △ABC such that DE is parallel to BC and AD : DB = 7 : 9. If CD and BE intersect each other at F, then find the ratio of areas of △DEF and △CBF.",
    "options": [
      "49 : 144",
      "49 : 81",
      "49 : 256",
      "256 : 49"
    ],
    "correct": 2,
    "answer": "49 : 256",
    "solution": "AD : DB = 7 : 9, so AD : AB = 7 : 16.\nDE ∥ BC, so △ADE ∼ △ABC and DE/BC = AD/AB = 7/16.\nIn △DEF and △CBF, ∠FDE = ∠FCB and ∠FED = ∠FBC (alternate angles), so △DEF ∼ △CBF.\nRatio of areas = (DE/BC)² = (7/16)² = 49/256.\nArea △DEF : Area △CBF = 49 : 256.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 62,
    "question": "If in △XYZ, XY = 4 and XZ = 5 cm, and Q is a point on YZ such that XQ bisects ∠X, then YQ : QZ is:",
    "options": [
      "2 : 3",
      "3 : 2",
      "5 : 4",
      "4 : 5"
    ],
    "correct": 3,
    "answer": "4 : 5",
    "solution": "XQ bisects ∠X, so by the angle bisector theorem YQ/QZ = XY/XZ.\nXY : XZ = 4 : 5.\nYQ : QZ = 4 : 5.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "△PQR is an equilateral triangle inscribed in a circle. S is any point on the arc QR. Find the measure of ∠PSQ.",
    "options": [
      "30°",
      "60°",
      "90°",
      "45°"
    ],
    "correct": 1,
    "answer": "60°",
    "solution": "Each angle of the equilateral △PQR is 60°, so ∠PRQ = 60°.\n∠PRQ and ∠PSQ are subtended by the same chord PQ on the same side.\nAngles in the same segment are equal, so ∠PSQ = 60°.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "What is the radius of the circle that circumscribes the triangle ABC whose sides are 16, 30, and 34 units, respectively?",
    "options": [
      "16 units",
      "17 units",
      "28 units",
      "34 units"
    ],
    "correct": 1,
    "answer": "17 units",
    "solution": "Sides 16, 30, 34: 16² + 30² = 256 + 900 = 1156 = 34².\nSo the triangle is right-angled with hypotenuse 34.\nCircumradius of a right triangle = hypotenuse/2 = 34/2 = 17 units.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "The distance between the centres of two circles having radii 16 cm and 8 cm, is 26 cm. The length (in cm) of the direct common tangent of the two circles is:",
    "options": [
      "2√132",
      "√153",
      "2√153",
      "√132"
    ],
    "correct": 2,
    "answer": "2√153",
    "solution": "Radii are 16 and 8, distance between centres d = 26 cm.\nDirect common tangent AB = √(d² − (r1 − r2)²).\nAB = √(26² − 8²) = √(676 − 64) = √612.\n612 = 4 × 153, so AB = 2√153 cm.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "In the given figure, if AD ⊥ BC, AC = 26 units, CD = 10 units, BC = 42 units, ∠DAC = x and ∠B = y, then the value of 6/cosx − 5/cosy + 8tany is (D lies on BC between C and B).",
    "options": [
      "16/9 units",
      "13/6 units",
      "25/4 units",
      "15/7 units"
    ],
    "correct": 2,
    "answer": "25/4 units",
    "solution": "BD = BC − CD = 42 − 10 = 32.\nIn right △ACD: AD² = 26² − 10² = 576, so AD = 24.\nIn right △ADB: AB² = 24² + 32² = 1600, so AB = 40.\ncos x = AD/AC = 24/26, cos y = BD/AB = 32/40, tan y = AD/BD = 24/32.\n6/cos x = 26/4, 5/cos y = 25/4, 8 tan y = 6 = 24/4.\nValue = 26/4 − 25/4 + 24/4 = 25/4.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 67,
    "question": "Which of the following statements is INCORRECT?",
    "options": [
      "Radius is the longest chord of a circle.",
      "The ratio of the circumference of two circles is equal to the ratio of their radii.",
      "The perpendicular drawn from the center of the circle to the chord of the circle bisects the chord.",
      "Circles are congruent to each other if they have equal radii."
    ],
    "correct": 0,
    "answer": "Radius is the longest chord of a circle.",
    "solution": "Circumference is proportional to radius, so the circumference ratio equals the radius ratio (true).\nThe perpendicular from the centre to a chord bisects it (true).\nCircles with equal radii are congruent (true).\nThe longest chord is the diameter, not the radius, so option 1 is the incorrect statement.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 68,
    "question": "Suppose △PQR and △STU are congruent triangles under ASA. If ∠PQR = 60°, ∠PRQ = 30° and ∠STU = 60°, find ∠TSU.",
    "options": [
      "90°",
      "75°",
      "60°",
      "45°"
    ],
    "correct": 0,
    "answer": "90°",
    "solution": "In △PQR, ∠QPR = 180° − 60° − 30° = 90°.\n△PQR ≅ △STU, with ∠PQR = ∠STU = 60°, so Q ↔ T, P ↔ S and R ↔ U.\nCorresponding angles are equal, so ∠TSU = ∠QPR = 90°.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "C1 and C2 are two concentric circles such that the radius of C2 is less than the radius of C1. If AB is the chord of C1 of length 12 cm, touching C2 at P, find the length of AP.",
    "options": [
      "9 cm",
      "10.5 cm",
      "8 cm",
      "6 cm"
    ],
    "correct": 3,
    "answer": "6 cm",
    "solution": "Both circles share centre O; draw OP ⊥ AB.\nThe perpendicular from the centre bisects the chord AB.\nAB = 12 cm, so AP = 12/2 = 6 cm.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "In the given figure, the length of arc AB is equal to 3 times radius r of the circle. Find the area of sector OAB in terms of radius r. (O is the centre; OA and OB are radii.)",
    "options": [
      "1.5r²",
      "2.5r²",
      "(1/2)r²",
      "32r²"
    ],
    "correct": 0,
    "answer": "1.5r²",
    "solution": "Arc length = 3r, so the central angle θ = arc/radius = 3 radians.\nSector area = (1/2) × r² × θ (θ in radians).\nArea = (1/2) × r² × 3 = 1.5r².",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "PT is a tangent to a circle whose centre is O, and where T is a point on the circle. If PT = 12 cm and PO = 13 cm, then find the radius of the circle.",
    "options": [
      "4 cm",
      "6 cm",
      "4.5 cm",
      "5 cm"
    ],
    "correct": 3,
    "answer": "5 cm",
    "solution": "The radius OT is perpendicular to the tangent PT.\nIn right △PTO: PO² = OT² + PT².\nOT² = 13² − 12² = 169 − 144 = 25.\nRadius OT = 5 cm.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "The mid points of AB and AC of a △ABC are X and Y, respectively. If BC + XY = 18 units, then the value of BC − XY is:",
    "options": [
      "12 cm",
      "6 cm",
      "8 cm",
      "4 cm"
    ],
    "correct": 1,
    "answer": "6 cm",
    "solution": "By the midpoint theorem, XY = BC/2.\nBC + BC/2 = 18, so 3BC/2 = 18 and BC = 12.\nXY = 6, so BC − XY = 12 − 6 = 6 units.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "In a circle with centre O, A, B and C are points on the circle, with B on the major arc AC. BC is a chord and CD is the tangent at C, drawn on the side of the minor arc AC. If ∠AOC = 112°, then find ∠ACD.",
    "options": [
      "63°",
      "59°",
      "65°",
      "56°"
    ],
    "correct": 3,
    "answer": "56°",
    "solution": "The angle at the circumference is half the angle at the centre on the same arc AC.\n∠ABC = 112°/2 = 56°.\nBy the alternate segment theorem, the tangent–chord angle ∠ACD = ∠ABC.\n∠ACD = 56°.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "The distance between the centres of two circles of radii 2 cm and 6 cm is 5 cm. Find the length of the direct common tangent.",
    "options": [
      "6 cm",
      "3 cm",
      "9 cm",
      "5/2 cm"
    ],
    "correct": 1,
    "answer": "3 cm",
    "solution": "r = 2, R = 6, distance between centres D = 5.\nDirect common tangent² = D² − (R − r)².\n= 25 − 16 = 9.\nLength = 3 cm.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 75,
    "question": "Two circles touch each other externally at P. AB is a direct common tangent to the two circles. If A and B are points of contact and ∠PAB = 65°, then ∠ABP is:",
    "options": [
      "35°",
      "15°",
      "5°",
      "25°"
    ],
    "correct": 3,
    "answer": "25°",
    "solution": "For two circles touching externally at P, a direct common tangent AB subtends 90° at P, so ∠APB = 90°.\nIn △APB: ∠ABP = 180° − 90° − 65°.\n∠ABP = 25°.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "In a △ABC, the internal bisectors of ∠B and ∠C meet at O. If ∠BAC = 72°, then the value of ∠BOC is:",
    "options": [
      "110°",
      "126°",
      "136°",
      "146°"
    ],
    "correct": 1,
    "answer": "126°",
    "solution": "∠B + ∠C = 180° − 72° = 108°.\nOB and OC bisect ∠B and ∠C, so ∠OBC + ∠OCB = 108°/2 = 54°.\nIn △OBC: ∠BOC = 180° − 54° = 126°.\n(Shortcut: ∠BOC = 90° + ∠A/2 = 90° + 36° = 126°.)",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "From a point Q, the length of the tangent to a circle is 20 cm and the distance of Q from the centre of the circle is 25 cm. The radius of the circle is:",
    "options": [
      "5 cm",
      "10 cm",
      "15 cm",
      "12.5 cm"
    ],
    "correct": 2,
    "answer": "15 cm",
    "solution": "The radius OP is perpendicular to the tangent QP.\nIn right △OPQ: r² = OQ² − QP².\nr² = 625 − 400 = 225.\nr = 15 cm.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "In a circle with center O, PA and PB are the tangents at A and B, respectively, from an external point P. If ∠APB = 24°, then find ∠AOB.",
    "options": [
      "158°",
      "48°",
      "156°",
      "180°"
    ],
    "correct": 2,
    "answer": "156°",
    "solution": "Radii OA and OB are perpendicular to the tangents PA and PB.\nIn quadrilateral OAPB the angles sum to 360°.\n∠AOB = 360° − 90° − 90° − 24° = 180° − 24° = 156°.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "The three sides of a triangle are 12, 17 and x units. Which of the following options is correct?",
    "options": [
      "5 < x < 29",
      "5 ≤ x < 29",
      "5 ≤ x ≤ 29",
      "5 < x ≤ 29"
    ],
    "correct": 0,
    "answer": "5 < x < 29",
    "solution": "Any two sides of a triangle must add to more than the third side.\nx < 12 + 17 = 29.\nx > 17 − 12 = 5.\nSo 5 < x < 29.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "The area of a sector is 1848 m² and the central angle of the sector is 270°. Find the radius of the circle. (Take π = 22/7)",
    "options": [
      "784 m",
      "22 m",
      "27 m",
      "28 m"
    ],
    "correct": 3,
    "answer": "28 m",
    "solution": "Sector area = (θ/360) × πr².\n1848 = (270/360) × (22/7) × r².\nr² = (1848 × 360 × 7)/(270 × 22) = 784.\nr = 28 m.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "Two circles of the same radius 6 cm, intersect each other at P and Q. If PQ = 10 cm, then what is the distance between the centers of the two circles?",
    "options": [
      "10 cm",
      "2.8 cm",
      "6√11 cm",
      "2√11 cm"
    ],
    "correct": 3,
    "answer": "2√11 cm",
    "solution": "The line of centres OK is the perpendicular bisector of the common chord PQ, meeting it at S.\nPS = 10/2 = 5 cm, OP = PK = 6 cm.\nOS² = 6² − 5² = 11, so OS = √11; similarly SK = √11.\nDistance between centres OK = √11 + √11 = 2√11 cm.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 82,
    "question": "Find the length of the arc of the sector of a circle of diameter 7 cm with a central angle of 108°. [Use π = 22/7]",
    "options": [
      "6.6 cm",
      "5.6 cm",
      "13.2 cm",
      "11.2 cm"
    ],
    "correct": 0,
    "answer": "6.6 cm",
    "solution": "Radius r = 7/2 cm, central angle θ = 108°.\nArc length = (θ/180) × π × r.\n= (108/180) × (22/7) × (7/2) = 0.6 × 11.\n= 6.6 cm.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "A 15 cm long perpendicular is drawn from the centre of a circle to a 40-cm-long chord. Find the diameter of the circle.",
    "options": [
      "52 cm",
      "48 cm",
      "50 cm",
      "45 cm"
    ],
    "correct": 2,
    "answer": "50 cm",
    "solution": "The perpendicular OC from the centre bisects chord AB, so AC = 40/2 = 20 cm.\nIn right △OAC: OA² = 20² + 15² = 400 + 225 = 625.\nRadius OA = 25 cm.\nDiameter = 2 × 25 = 50 cm.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 84,
    "question": "In a ΔABC, DE ∥ BC, where D is a point on AB and E is a point on AC. If DE divides the area of ΔABC into two equal parts, then DB : AB is equal to:",
    "options": [
      "√2 : √3",
      "√2 : √2 + 1",
      "√2 + 1 : √2",
      "√2 − 1 : √2"
    ],
    "correct": 3,
    "answer": "√2 − 1 : √2",
    "solution": "DE ∥ BC, so △ADE ~ △ABC and area ratio = (AB/AD)².\nArea ABC = 2 × area ADE, so (AB/AD)² = 2 and AB = √2 × AD.\nAD = AB − DB, so AB = √2(AB − DB).\n√2 × DB = (√2 − 1) × AB.\nDB : AB = (√2 − 1) : √2.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "If ΔABC ~ ΔPQR, AB = 4 cm, PQ = 6 cm, QR = 9 cm and RP = 12 cm, then find the perimeter of ΔABC.",
    "options": [
      "18 cm",
      "16 cm",
      "20 cm",
      "22 cm"
    ],
    "correct": 0,
    "answer": "18 cm",
    "solution": "△ABC ~ △PQR, so AB/PQ = BC/QR = CA/RP = 4/6.\nBC = (4/6) × 9 = 6 cm.\nCA = (4/6) × 12 = 8 cm.\nPerimeter = 4 + 6 + 8 = 18 cm.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "If in ΔABC and ΔDEF, AB/DE = BC/FD, then they will be similar when:",
    "options": [
      "∠A = ∠D",
      "∠B = ∠E",
      "∠A = ∠F",
      "∠B = ∠D"
    ],
    "correct": 3,
    "answer": "∠B = ∠D",
    "solution": "Given AB/DE = BC/FD.\nIn △ABC the angle between AB and BC is ∠B.\nIn △DEF the angle between DE and FD is ∠D.\nBy SAS similarity the included angles must be equal: ∠B = ∠D.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "If △ABC is right-angled at B, AB = 12 cm, and ∠CAB = 60°, determine the length of BC.",
    "options": [
      "12√2 cm",
      "12 cm",
      "12√3 cm",
      "24√3 cm"
    ],
    "correct": 2,
    "answer": "12√3 cm",
    "solution": "∠B = 90°, ∠A = 60°, so ∠C = 30°.\nSides opposite 30°, 60°, 90° are in ratio 1 : √3 : 2.\nAB (opposite 30°) = 12, so BC (opposite 60°) = 12√3 cm.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "AB = 28 cm and CD = 22 cm are two parallel chords on the same side of the centre of a circle. The distance between them is 4 cm. The radius of the circle is (Consider up to two decimals)",
    "options": [
      "15.20 cm",
      "14.82 cm",
      "15.82 cm",
      "13.20 cm"
    ],
    "correct": 2,
    "answer": "15.82 cm",
    "solution": "Half-chords: AE = 14, CF = 11; let OE = d, then OF = d + 4 (both chords on the same side).\nr² = d² + 14² and r² = (d + 4)² + 11².\nd² + 196 = d² + 8d + 16 + 121, so 8d = 59 and d = 59/8.\nr = √(196 + (59/8)²) = √250.39 ≈ 15.82 cm.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 89,
    "question": "In the given figure, the diameter AB and chord CD of a circle meet at P (outside the circle, with B between A and P and D between C and P). PT is tangent to the circle at T. If CD = 8 cm, PD = 10 cm, and PB = 8 cm, find AB.",
    "options": [
      "14.5 cm",
      "22.5 cm",
      "12 cm",
      "8 cm"
    ],
    "correct": 0,
    "answer": "14.5 cm",
    "solution": "PC = PD + DC = 10 + 8 = 18 cm.\nBy the secant–secant (tangent) theorem: PC × PD = PA × PB.\n18 × 10 = PA × 8, so PA = 22.5 cm.\nAB = PA − PB = 22.5 − 8 = 14.5 cm.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "In the given figure, a circle is inscribed in ΔPQR, such that it touches the sides PQ, QR, and RP at points D, E, and F, respectively. If the lengths of the sides are PQ = 18 cm, QR = 13 cm, and RP = 15 cm, then find the length of PD.",
    "options": [
      "10 cm",
      "8 cm",
      "15 cm",
      "12 cm"
    ],
    "correct": 0,
    "answer": "10 cm",
    "solution": "Tangents from a point are equal: PD = PF, QD = QE, RE = RF.\nSemi-perimeter s = (18 + 13 + 15)/2 = 23 cm.\nPD + QR = PD + QE + RE = s, so PD = s − QR.\nPD = 23 − 13 = 10 cm.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 91,
    "question": "In the given figure, ΔQPS ~ ΔSRQ. Find the measure of ∠PSR. (Quadrilateral PQRS with diagonal QS = 2x + 12; ∠QRS = 106° and ∠SQP = 52°.)",
    "options": [
      "64°",
      "74°",
      "52°",
      "82°"
    ],
    "correct": 1,
    "answer": "74°",
    "solution": "△QPS ~ △SRQ gives Q ↔ S, P ↔ R, S ↔ Q.\nSo ∠QPS = ∠SRQ = 106° and ∠PQS = ∠RSQ = 52°.\nIn △QPS: ∠PSQ = 180° − 106° − 52° = 22°.\n∠PSR = ∠PSQ + ∠QSR = 22° + 52° = 74°.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 92,
    "question": "ΔXYZ and ΔPQR are similar. XY : PQ = 6 : 1. Area of ΔPQR is 6 cm². What is the area of ΔXYZ?",
    "options": [
      "216 cm²",
      "6 cm²",
      "261 cm²",
      "36 cm²"
    ],
    "correct": 0,
    "answer": "216 cm²",
    "solution": "For similar triangles, area ratio = (side ratio)².\nArea XYZ / area PQR = (6/1)² = 36.\nArea XYZ = 36 × 6 = 216 cm².",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "AD is a tangent of a circle, and ABC is the secant. If AB = 8 cm and BC = 10 cm, then find the length of AD.",
    "options": [
      "144 cm",
      "12.5 cm",
      "13.45 cm",
      "12 cm"
    ],
    "correct": 3,
    "answer": "12 cm",
    "solution": "AC = AB + BC = 8 + 10 = 18 cm.\nTangent–secant theorem: AD² = AB × AC.\nAD² = 8 × 18 = 144.\nAD = 12 cm.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 94,
    "question": "Which of the following statements is NOT true?",
    "options": [
      "The area of the triangle with the largest side l always has an area less than l²/2.",
      "If the sides of a triangle are in the ratio 13 : 5 : 12, then two of its angles are acute angles.",
      "The triangle formed by connecting the midpoints of the sides of a triangle has one-fourth area of the bigger triangle.",
      "The area of an isosceles triangle with sides 2a, 2a and 3a is 3√3a²/2."
    ],
    "correct": 3,
    "answer": "The area of an isosceles triangle with sides 2a, 2a and 3a is 3√3a²/2.",
    "solution": "Option 1: height h < l and base b < l, so area = bh/2 < l²/2 (true).\nOption 2: 5² + 12² = 13², so it is right-angled with the other two angles acute (true).\nOption 3: the medial triangle has area 1/4 of the original (true).\nOption 4: base 3a, equal sides 2a; height = √(4a² − 9a²/4) = (√7/2)a.\nArea = (1/2) × 3a × (√7/2)a = (3√7/4)a², not (3√3/2)a², so option 4 is false.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 95,
    "question": "Let ABC and PQR be two congruent triangles, such that ∠A = ∠P = 90°. If BC = 29 cm, PR = 21 cm, find the value (in cm) of AB.",
    "options": [
      "20",
      "23",
      "22",
      "19"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "△ABC ≅ △PQR with ∠A = ∠P = 90°, so AC = PR = 21 cm.\nIn right △ABC (hypotenuse BC = 29): AB² = 29² − 21².\nAB² = 841 − 441 = 400.\nAB = 20 cm.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "If the distance between the centers of two circles is 12 cm and the radii are 5 cm and 4 cm, then the length (in cm) of the transverse common tangent is:",
    "options": [
      "9",
      "√143",
      "√63",
      "7"
    ],
    "correct": 2,
    "answer": "√63",
    "solution": "D = 12, radii 5 and 4.\nTransverse common tangent = √(D² − (R + r)²).\n= √(144 − 81) = √63 cm.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 97,
    "question": "A direct common tangent is drawn to two circles of radius 25 cm and 20 cm. The centers of the two circles are 35 cm apart. What is the length (in cm) of the tangent?",
    "options": [
      "25√2",
      "25√3",
      "20√3",
      "20√2"
    ],
    "correct": 2,
    "answer": "20√3",
    "solution": "Distance between centres = 35, radii 25 and 20.\nDirect common tangent = √(35² − (25 − 20)²).\n= √(1225 − 25) = √1200.\n= 20√3 cm.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "In triangle ABC, the straight line parallel to the side BC meets AB and AC at the points P and Q, respectively. If AP = QC, the length of AB is 16 cm and the length of AQ is 4 cm, the length (in cm) of CQ is:",
    "options": [
      "(2√21 + 2)",
      "(2√18 − 2)",
      "(2√17 − 2)",
      "(2√19 + 2)"
    ],
    "correct": 2,
    "answer": "(2√17 − 2)",
    "solution": "Let AP = QC = x; AB = 16, AQ = 4, so AC = 4 + x.\nPQ ∥ BC, so △APQ ~ △ABC and AP/AB = AQ/AC: x/16 = 4/(4 + x).\nx(x + 4) = 64, so x² + 4x − 64 = 0.\nx = (−4 + √(16 + 256))/2 = −2 + √68 = 2√17 − 2.\nCQ = (2√17 − 2) cm.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 99,
    "question": "Two circles of radii 12 cm and 13 cm are concentric. The length of the chord of the larger circle that touches the smaller circle is:",
    "options": [
      "8 cm",
      "18 cm",
      "10 cm",
      "12 cm"
    ],
    "correct": 2,
    "answer": "10 cm",
    "solution": "The radius OS of the small circle is perpendicular to the chord PQ at its midpoint S.\nIn right △OPS: PS² = 13² − 12² = 25, so PS = 5 cm.\nPQ = 2 × 5 = 10 cm.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "A tangent at point A of a circle of radius 6 cm meets a line through the centre O at point B. If OB = 10 cm, then the length of AB (in cm) is equal to:",
    "options": [
      "5",
      "6",
      "4",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Line through B and O cuts the circle at Q (near) and P (far).\nBQ = OB − r = 10 − 6 = 4; BP = OB + r = 16.\nTangent–secant theorem: AB² = BP × BQ = 16 × 4 = 64.\nAB = 8 cm.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 101,
    "question": "A circle with a center O has a chord AB that is 20 cm in length. If the radius of the circle is 12 cm, then the area of triangle AOB is:",
    "options": [
      "20√15 cm²",
      "22√11 cm²",
      "20√11 cm²",
      "22√15 cm²"
    ],
    "correct": 2,
    "answer": "20√11 cm²",
    "solution": "△OAB has sides 12, 12, 20; s = 44/2 = 22.\nArea = √(22 × 10 × 10 × 2) = √4400.\n√4400 = √(400 × 11) = 20√11 cm².",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "Two triangles, MNO and XYZ are given similar with the ratio of their side as 9 : 4. If the area of the larger triangle is 243 sq. cm, then the area of the smaller triangle will be:",
    "options": [
      "162 sq.cm",
      "28 sq.cm",
      "48 sq.cm",
      "16 sq.cm"
    ],
    "correct": 2,
    "answer": "48 sq.cm",
    "solution": "Area ratio of similar triangles = (side ratio)².\nSmaller area / 243 = (4/9)² = 16/81.\nSmaller area = 243 × 16/81 = 48 cm².",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "In a circle of radius, 14 cm. an arc subtends an angle of 90° at the center. The length of the arc (in cm) is equal to: (Take π = 22/7)",
    "options": [
      "22",
      "18",
      "20",
      "24"
    ],
    "correct": 0,
    "answer": "22",
    "solution": "r = 14 cm, θ = 90°.\nArc length = r × θ × π/180.\n= 14 × 90 × (22/7)/180 = 22 cm.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "In a triangle ABC, side BC is produced to D such that ∠ACD = 127°. If ∠ABC = 35°, then find ∠BAC.",
    "options": [
      "82°",
      "92°",
      "95°",
      "75°"
    ],
    "correct": 1,
    "answer": "92°",
    "solution": "An exterior angle equals the sum of the two opposite interior angles.\n∠ACD = ∠ABC + ∠BAC.\n∠BAC = 127° − 35° = 92°.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "AB = 12 cm and CD = 6 cm are two parallel chords on the same side of the centre of a circle. If the distance between them is 2 cm, then the radius (in cm) of the circle is:",
    "options": [
      "√1105/4",
      "√256/4",
      "√156/4",
      "√198/4"
    ],
    "correct": 0,
    "answer": "√1105/4",
    "solution": "Half-chords: AP = 12/2 = 6 cm, CQ = 6/2 = 3 cm; let OP = d, then OQ = d + 2 (CD is farther from the centre).\nr² = d² + 36 and r² = (d + 2)² + 9.\nd² + 36 = d² + 4d + 13, so 4d = 23 and d = 23/4.\nr² = (23/4)² + 36 = 529/16 + 576/16 = 1105/16.\nr = √1105/4 cm.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 106,
    "question": "AB is the chord of the circle, and AOC is its diameter, such that ACB = 65°. If AT is the tangent to the circle at point A, then angle BAT is equal to:",
    "options": [
      "65°",
      "75°",
      "55°",
      "40°"
    ],
    "correct": 0,
    "answer": "65°",
    "solution": "AC is a diameter, so ∠ABC = 90° (angle in a semicircle).\n∠BAC = 180° − 90° − 65° = 25°.\nThe tangent AT is perpendicular to the radius, so ∠CAT = 90°.\n∠BAT = 90° − 25° = 65° (equals ∠ACB by the alternate segment theorem).",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 107,
    "question": "In a triangle PQR, QR is produced to S. If ∠PRS = (9x − 15)°, ∠QPR = (2x)°, and ∠PQR = (4x + 15)°, what is the value of x?",
    "options": [
      "55",
      "20",
      "10",
      "75"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "∠PRS is an exterior angle of △PQR, so ∠PRS = ∠QPR + ∠PQR.\n9x − 15 = 2x + (4x + 15)\n9x − 15 = 6x + 15\n3x = 30, so x = 10.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 108,
    "question": "Two circles touch each other externally, having a radius of 12 cm and 8 cm, respectively. Find the length of their common tangent, AB with point A on the bigger circle and B on the smaller circle.",
    "options": [
      "8√6 cm",
      "8√3 cm",
      "12√3 cm",
      "12√6 cm"
    ],
    "correct": 0,
    "answer": "8√6 cm",
    "solution": "Circles touch externally, so distance between centres D = R + r = 12 + 8 = 20 cm.\nDirect common tangent = √(D² − (R − r)²)\n= √(20² − 4²) = √(400 − 16) = √384\n= 8√6 cm",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "Minor arc BC subtends angle BAC and BDC at points A and D, respectively, on the circumference in the major sector of the circle with center O. What is the value (in degrees) of (∠ABC + ∠ACB) if ∠BDC = 73°",
    "options": [
      "117°",
      "107°",
      "103°",
      "113°"
    ],
    "correct": 1,
    "answer": "107°",
    "solution": "∠BAC and ∠BDC are angles on the same arc BC in the same segment, so ∠BAC = ∠BDC = 73°.\nIn △ABC: ∠BAC + ∠ABC + ∠ACB = 180°.\n73° + (∠ABC + ∠ACB) = 180°.\n∠ABC + ∠ACB = 107°.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 110,
    "question": "In ΔABC, the internal bisectors of ∠ABC and ∠ACB meet at X and ∠BAC = 30°. The measure of ∠BXC is:",
    "options": [
      "120°",
      "115°",
      "105°",
      "150°"
    ],
    "correct": 2,
    "answer": "105°",
    "solution": "When internal bisectors of ∠B and ∠C meet at X, ∠BXC = 90° + ∠A/2.\n∠BXC = 90° + 30°/2 = 90° + 15°\n= 105°",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 111,
    "question": "The distance between the centers of two circles having radii of 24 cm and 18 cm, respectively, is 48 cm. Find the length (in cm) of a direct common tangent to the two circles.",
    "options": [
      "20√6",
      "18√7",
      "45",
      "22√5"
    ],
    "correct": 1,
    "answer": "18√7",
    "solution": "R = 24 cm, r = 18 cm, distance between centres d = 48 cm.\nDirect common tangent = √(d² − (R − r)²)\n= √(48² − 6²) = √(2304 − 36) = √2268\n2268 = 324 × 7, so length = 18√7 cm",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 112,
    "question": "The radius of a circle is 3 cm and 'O' is its centre. The length of the tangent (in cm) to the circle drawn from a point P, which is at a distance of 5 cm from 'O' is:",
    "options": [
      "4",
      "6",
      "5",
      "3"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Radius OQ = 3 cm is perpendicular to tangent PQ, so △OQP is right-angled at Q.\nOP² = OQ² + PQ²\n25 = 9 + PQ², so PQ² = 16\nPQ = 4 cm",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "In a circle with a radius of 20 cm, X is a point located at a distance of 29 cm from the center of the circle. What will be the length (in cm) of a tangent drawn from point X to the circle?",
    "options": [
      "23",
      "20",
      "21",
      "18"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "Radius OT = 20 cm is perpendicular to tangent XT, and OX = 29 cm.\nXT² = OX² − OT² = 841 − 400 = 441\nXT = 21 cm",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 114,
    "question": "In a triangle DEF, DP is the bisector of ∠D, meeting EF at P. If DE = 14 cm, DF = 21 cm, and EF = 9 cm, find EP.",
    "options": [
      "3.6 cm",
      "5.4 cm",
      "6.3 cm",
      "2.7 cm"
    ],
    "correct": 0,
    "answer": "3.6 cm",
    "solution": "DP bisects ∠D, so it divides EF in the ratio of the adjacent sides: EP/PF = DE/DF.\nLet EP = x, then PF = 9 − x.\nx/(9 − x) = 14/21 = 2/3\n3x = 18 − 2x, so 5x = 18\nx = 3.6 cm",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 115,
    "question": "A circle has a radius of 5 cm and the length of tangent drawn from a point X outside the circle is 12 cm. The distance of the point x from the centre of the circle is:",
    "options": [
      "12 cm",
      "11 cm",
      "10 cm",
      "13 cm"
    ],
    "correct": 3,
    "answer": "13 cm",
    "solution": "Radius OT = 5 cm is perpendicular to tangent XT = 12 cm.\nOX² = OT² + XT² = 25 + 144 = 169\nOX = 13 cm",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "O is the centre of a circle, and A is a point on a major arc BC of the circle. ∠BOC and ∠BAC are the angles made by the minor arc BC on the centre and circumference, respectively. If ∠ABO = 40° and ∠ACO = 30°, then find ∠BOC.",
    "options": [
      "130°",
      "140°",
      "120°",
      "150°"
    ],
    "correct": 1,
    "answer": "140°",
    "solution": "OA = OB = OC (radii), so △OAB and △OAC are isosceles.\n∠OAB = ∠OBA = 40° and ∠OAC = ∠OCA = 30°.\n∠BAC = 40° + 30° = 70°\nAngle at centre is twice the angle at circumference: ∠BOC = 2 × 70° = 140°",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 117,
    "question": "△PQR and △SQR are both isosceles triangles on a common base QR such that P and S lie on the same side of QR. If ∠QSR = 60° and ∠QPR = 100°, then find ∠SRP.",
    "options": [
      "80°",
      "60°",
      "100°",
      "20°"
    ],
    "correct": 3,
    "answer": "20°",
    "solution": "△SQR is isosceles with ∠QSR = 60°, so ∠SRQ = (180° − 60°)/2 = 60°.\n△PQR is isosceles with ∠QPR = 100°, so ∠PRQ = (180° − 100°)/2 = 40°.\nP lies inside △SQR on the same side of QR, so ∠SRP = ∠SRQ − ∠PRQ\n= 60° − 40° = 20°",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 118,
    "question": "A sector of a circle has a central angle of 45° and an arc length of 22 cm. Find the radius of the circle. (Use π = 22/7).",
    "options": [
      "32 cm",
      "35 cm",
      "28 cm",
      "36 cm"
    ],
    "correct": 2,
    "answer": "28 cm",
    "solution": "Arc length = (θ/360) × 2πr, with arc = 22 cm and θ = 45°.\n22 = (45/360) × 2 × (22/7) × r = (11/14) × r\nr = 22 × 14/11 = 28 cm",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "PQR is an equilateral triangle inscribed in a circle. S is any point on the arc QR. The measure of (1/2)∠PSQ is:",
    "options": [
      "20°",
      "15°",
      "30°",
      "60°"
    ],
    "correct": 2,
    "answer": "30°",
    "solution": "△PQR is equilateral, so ∠PRQ = 60°.\n∠PSQ and ∠PRQ stand on the same arc PQ, so ∠PSQ = 60°.\n(1/2)∠PSQ = 30°",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 120,
    "question": "Two circles of radius 12 cm and 15 cm intersect each other at points A and B. If the length of the common chord is 12 cm, then what is the distance between their centres?",
    "options": [
      "√145 + √184",
      "√131 + √181",
      "√145 + √169",
      "√108 + √189"
    ],
    "correct": 3,
    "answer": "√108 + √189",
    "solution": "The line of centres O₁O₂ bisects the common chord AB at right angles at C, so AC = 12/2 = 6 cm.\nIn △O₁AC (radius 15): O₁C² = 15² − 6² = 225 − 36 = 189, so O₁C = √189.\nIn △O₂AC (radius 12): O₂C² = 12² − 6² = 144 − 36 = 108, so O₂C = √108.\nDistance O₁O₂ = O₁C + O₂C = √108 + √189 cm.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 121,
    "question": "If the hypotenuse of a right-angled triangle is 29 cm and the sum of the other two sides is 41 cm, then the difference between the other two sides is:",
    "options": [
      "5 cm",
      "1 cm",
      "2 cm",
      "10 cm"
    ],
    "correct": 1,
    "answer": "1 cm",
    "solution": "Hypotenuse = 29 cm and the other two sides add to 41 cm.\nTry 20 and 21: 20 + 21 = 41 and 20² + 21² = 400 + 441 = 841 = 29².\nSo the sides are 20 cm and 21 cm.\nDifference = 21 − 20 = 1 cm",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 122,
    "question": "What is the length (in cm) of the transverse common tangent between two circles with radii 6 cm and 4 cm, given that the distance between their centres is 14 cm?",
    "options": [
      "2√6",
      "4√6",
      "5√6",
      "3√6"
    ],
    "correct": 1,
    "answer": "4√6",
    "solution": "Radii 6 cm and 4 cm, distance between centres D = 14 cm.\nTransverse common tangent = √(D² − (r₁ + r₂)²)\n= √(196 − 100) = √96\n= 4√6 cm",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "For a triangle, ABC, D, and E are two points on AB and AC such that AD = (1/6)AB, AE = (1/6)AC. If BC = 22 cm, then DE is ______. (Consider up to two decimals)",
    "options": [
      "1.33 cm",
      "1.67 cm",
      "3.67 cm",
      "3.33 cm"
    ],
    "correct": 2,
    "answer": "3.67 cm",
    "solution": "AD/AB = AE/AC = 1/6, so DE ∥ BC and △ADE ~ △ABC.\nDE/BC = 1/6\nDE = 22/6 ≈ 3.67 cm",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "Let C be a circle with a center O and a radius 5 cm. Let PQ be a tangent to the circle and A be the point of tangency. Let B be a point on PQ such that the length of AB is 12 cm. If the line joining O and B intersects the circle at R, find the length of BR (in cm).",
    "options": [
      "2",
      "13",
      "6",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Radius OA = 5 cm is perpendicular to the tangent at A, and AB = 12 cm.\nOB² = OA² + AB² = 25 + 144 = 169, so OB = 13 cm.\nR lies on the circle on segment OB, so OR = 5 cm.\nBR = OB − OR = 13 − 5 = 8 cm",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 125,
    "question": "PQR is a triangle. The bisectors of the internal angle ∠Q and external angle ∠R intersect at S. If ∠QSR = 40°, then ∠P is:",
    "options": [
      "40°",
      "60°",
      "80°",
      "30°"
    ],
    "correct": 2,
    "answer": "80°",
    "solution": "S is where the bisector of internal ∠Q meets the bisector of external ∠R.\nFor this point, ∠QSR = (1/2)∠P, i.e. ∠P = 2∠S.\n∠P = 2 × 40° = 80°",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 126,
    "question": "E, F, G, and H are four points lying on the circumference of a circle to make a cyclic quadrilateral. If ∠FGH = 57°, then what will be the measure of the ∠HEF?",
    "options": [
      "33°",
      "123°",
      "93°",
      "143°"
    ],
    "correct": 1,
    "answer": "123°",
    "solution": "EFGH is a cyclic quadrilateral, so opposite angles add to 180°.\n∠FGH + ∠HEF = 180°\n∠HEF = 180° − 57° = 123°",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "In a triangle LMN, OP is a line segment drawn parallel to the side MN. OP intersects the sides LM and LN at O and P, respectively. If LM = 15 cm, OM = 4 cm, and PN = 5 cm, then what is the length (in cm) of the side LN?",
    "options": [
      "16.25",
      "18.75",
      "20.25",
      "22.75"
    ],
    "correct": 1,
    "answer": "18.75",
    "solution": "OP ∥ MN, so △LOP ~ △LMN and the sides are cut proportionally.\nLM/OM = LN/PN\n15/4 = LN/5\nLN = 75/4 = 18.75 cm",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "Find the area of a triangle whose length of two sides are 4 cm and 5 cm and the angle between them is 45°.",
    "options": [
      "4√2 cm²",
      "7√2 cm²",
      "5√2 cm²",
      "6√2 cm²"
    ],
    "correct": 2,
    "answer": "5√2 cm²",
    "solution": "Area = (1/2) × a × b × sin θ, with a = 4, b = 5, θ = 45°.\nArea = (1/2) × 4 × 5 × (1/√2)\n= 10/√2 = 5√2 cm²",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "In a △PQR, ∠P = 90°, ∠R = 47° and PS ⊥ QR. Find the value of ∠QPS.",
    "options": [
      "43°",
      "47°",
      "45°",
      "40°"
    ],
    "correct": 1,
    "answer": "47°",
    "solution": "In △PQR: ∠Q = 180° − 90° − 47° = 43°.\nIn △QPS, ∠PSQ = 90° (PS ⊥ QR).\n∠QPS = 180° − 90° − 43° = 47°",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "AB is a chord of a circle having a radius 1.7 cm. If the distance of this chord AB from the center of the circle is 0.8 cm, then what is the length (in cm) of the chord AB?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "The perpendicular from the centre bisects the chord AB.\nHalf-chord² = r² − d² = 1.7² − 0.8² = 2.89 − 0.64 = 2.25\nHalf-chord = 1.5 cm\nAB = 2 × 1.5 = 3 cm",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 131,
    "question": "In a circle centered at O, PQ is a tangent at P. Furthermore, AB is the chord of the circle and is extended to Q. If PQ = 12 cm and QB = 8 cm, then the length of AB is equal to:",
    "options": [
      "20 cm",
      "4 cm",
      "10 cm",
      "8 cm"
    ],
    "correct": 2,
    "answer": "10 cm",
    "solution": "Tangent–secant theorem: PQ² = QA × QB.\n12² = (AB + 8) × 8\nAB + 8 = 144/8 = 18\nAB = 10 cm",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 132,
    "question": "In a △PQR, ∠P : ∠Q : ∠R = 3 : 4 : 8. The shortest side and the longest side of the triangle, respectively, are:",
    "options": [
      "PQ and PR",
      "QR and PR",
      "PQ and QR",
      "QR and PQ"
    ],
    "correct": 3,
    "answer": "QR and PQ",
    "solution": "Let the angles be 3x, 4x, 8x: 15x = 180°, so x = 12°.\n∠P = 36°, ∠Q = 48°, ∠R = 96°.\nSmallest side is opposite the smallest angle: QR (opposite ∠P).\nLongest side is opposite the largest angle: PQ (opposite ∠R).\nSo smallest and longest sides are QR and PQ.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 133,
    "question": "Let ABC and PQR be two congruent triangles such that ∠A = ∠P = 90°. If BC = 17 cm, PR = 8 cm, find AB (in cm).",
    "options": [
      "12",
      "15",
      "14",
      "9"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "△ABC ≅ △PQR, so AC = PR = 8 cm and BC = 17 cm, with ∠A = 90°.\nAB = √(BC² − AC²) = √(289 − 64) = √225 = 15 cm\nPQ = AB = 15 cm",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 134,
    "question": "In a circle of radius 42 cm, an arc subtends an angle of 60° at the center. Find the length of the arc. (Take π = 22/7)",
    "options": [
      "44 cm",
      "21 cm",
      "22 cm",
      "42 cm"
    ],
    "correct": 0,
    "answer": "44 cm",
    "solution": "Arc length = (θ/360) × 2πr with r = 42 cm, θ = 60°.\n= (60/360) × 2 × (22/7) × 42\n= (1/6) × 264 = 44 cm",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 135,
    "question": "Two circles with centers P and Q of radii 6 cm and 4 cm, respectively, touch each other internally. If the perpendicular bisector of PQ meets the bigger circle in A and B, then the value of AB is:",
    "options": [
      "√5 cm",
      "2√35 cm",
      "√35 cm",
      "2√5 cm"
    ],
    "correct": 1,
    "answer": "2√35 cm",
    "solution": "The circles touch internally, so PQ = 6 − 4 = 2 cm.\nThe perpendicular bisector of PQ meets PQ at M with PM = 1 cm and is perpendicular to PQ.\nSo AB is a chord of the bigger circle (centre P, radius 6) at distance PM = 1 cm from P, bisected at M.\nAM² = PA² − PM² = 36 − 1 = 35, so AM = √35.\nAB = 2 × AM = 2√35 cm.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 136,
    "question": "Out of two concentric circles, the radius of the outer circle is 6 cm and the chord PQ of the length 10 cm is a tangent to the inner circle. Find the radius (in cm) of the inner circle.",
    "options": [
      "4",
      "√7",
      "√13",
      "√11"
    ],
    "correct": 3,
    "answer": "√11",
    "solution": "Chord PQ = 10 cm of the outer circle touches the inner circle at S, so OS ⊥ PQ and S is the midpoint of PQ.\nPS = 5 cm, OP = 6 cm (outer radius).\nOS² = OP² − PS² = 36 − 25 = 11\nOS = √11 cm (radius of the inner circle)",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 137,
    "question": "Two circles touch each other externally at C. AB is a direct common tangent to the two circles, A and B are points of contact; and ∠CAB = 55°. Then ∠ACB is:",
    "options": [
      "35°",
      "90°",
      "55°",
      "45°"
    ],
    "correct": 1,
    "answer": "90°",
    "solution": "Draw the common tangent at C meeting AB at P. Tangents from P are equal: PA = PC = PB.\nIn △PAC, ∠PCA = ∠PAC = 55°.\nIn △PBC, let ∠PBC = ∠PCB = a.\nAngle sum in △ABC: 55° + 55° + a + a = 180°, so a = 35°.\n∠ACB = 55° + 35° = 90°",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 138,
    "question": "In an equilateral △PQR, S is a point on the side QR such that QR = 3QS. If PQ = 9 cm, then what will be the length (in cm) of PS?",
    "options": [
      "√60",
      "√63",
      "√62",
      "√61"
    ],
    "correct": 1,
    "answer": "√63",
    "solution": "Side of equilateral △PQR = 9 cm, and QR = 3QS, so QS = 3 cm.\nIn △PQS, ∠Q = 60°. Cosine rule: PS² = PQ² + QS² − 2 × PQ × QS × cos 60°.\nPS² = 81 + 9 − 2 × 9 × 3 × (1/2) = 90 − 27 = 63\nPS = √63 cm",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 139,
    "question": "In △ABC with sides 8 cm, 9 cm and 12 cm, the angle bisector of the largest angle divides the opposite sides into two segments. What is the length of the shorter segment?",
    "options": [
      "5 11/17 cm",
      "4 11/17 cm",
      "6 13/17 cm",
      "3 9/17 cm"
    ],
    "correct": 0,
    "answer": "5 11/17 cm",
    "solution": "AD bisects ∠A, so BD/DC = AB/AC = 8/9.\nBD = BC × 8/(8 + 9) = 12 × 8/17\nBD = 96/17 = 5 11/17 cm",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 140,
    "question": "The length of the common chord of two intersecting circles is 24 cm. If the diameter of the circles is 30 cm and 26 cm, then the distance between the centers (in cm) is:",
    "options": [
      "16 cm",
      "14 cm",
      "18 cm",
      "12 cm"
    ],
    "correct": 1,
    "answer": "14 cm",
    "solution": "Radii are 30/2 = 15 cm and 26/2 = 13 cm; the common chord CD = 24 cm is bisected by AB at M, so CM = 12 cm.\nIn △ACM: AM² = 15² − 12² = 81, so AM = 9.\nIn △BCM: MB² = 13² − 12² = 25, so MB = 5.\nAB = AM + MB = 9 + 5 = 14 cm",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 141,
    "question": "If the radius of two circles be 6 cm and 9 cm and the length of the transverse common tangent be 20 cm, then find the distance between the two centres.",
    "options": [
      "25 cm",
      "22 cm",
      "24 cm",
      "27 cm"
    ],
    "correct": 0,
    "answer": "25 cm",
    "solution": "Transverse common tangent = √(d² − (R + r)²), with R = 9, r = 6.\n20² = d² − 15²\nd² = 400 + 225 = 625\nd = 25 cm",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "In △ABC, the bisectors of angle ABC and angle ACB intersect each other at point O. If the angle BOC is 125°, then the angle BAC is equal to:",
    "options": [
      "75°",
      "78°",
      "70°",
      "82°"
    ],
    "correct": 2,
    "answer": "70°",
    "solution": "Internal bisectors of ∠B and ∠C meet at O, so ∠BOC = 90° + ∠A/2.\n125° = 90° + ∠A/2\n∠A/2 = 35°, so ∠BAC = 70°",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 143,
    "question": "In a △PQR and △ABC, ∠P = ∠A and AC = PR. Which of the following conditions is true for triangle PQR and ABC to be congruent?",
    "options": [
      "AB = PQ by SSS",
      "AB = PQ by SAS",
      "BC = QR by ASS",
      "∠Q = ∠B by AAA"
    ],
    "correct": 1,
    "answer": "AB = PQ by SAS",
    "solution": "Given ∠P = ∠A and AC = PR.\n∠A lies between sides AB and AC; ∠P lies between sides PQ and PR.\nFor SAS we also need the other side enclosing the equal angle equal: AB = PQ.\nSo the triangles are congruent by SAS when AB = PQ.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 144,
    "question": "In two circles centered at O and O', the distance between the centres of both circles is 17 cm. The points of contact of a direct common tangent between the circles are P and Q. If the radii of both circles are 7 cm and 15 cm, respectively, then the length of PQ is equal to:",
    "options": [
      "15 cm",
      "17 cm",
      "10 cm",
      "22 cm"
    ],
    "correct": 0,
    "answer": "15 cm",
    "solution": "Direct common tangent = √(d² − (R − r)²), with d = 17, R = 15, r = 7.\n= √(289 − 64) = √225\n= 15 cm",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 145,
    "question": "In a circle, chords AB and CD intersect internally at E. If CD = 18 cm, DE = 5 cm, AE = 13 cm, then the length of BE is:",
    "options": [
      "4 cm",
      "7 cm",
      "3 cm",
      "5 cm"
    ],
    "correct": 3,
    "answer": "5 cm",
    "solution": "Intersecting chords: AE × EB = CE × ED.\nCE = CD − DE = 18 − 5 = 13 cm.\n13 × EB = 13 × 5\nEB = 5 cm",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 146,
    "question": "The midpoints of AB and AC of a △ABC are X and Y, respectively. If BC + XY = 24 units, then the value of BC - XY is:",
    "options": [
      "5 cm",
      "4 cm",
      "6 cm",
      "8 cm"
    ],
    "correct": 3,
    "answer": "8 cm",
    "solution": "By the midpoint theorem, XY = BC/2.\nLet BC = 2x, then XY = x.\n2x + x = 24, so x = 8.\nBC − XY = 16 − 8 = 8 cm",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 147,
    "question": "AD is the median of triangle ABC. P is the centroid of triangle ABC. If AP = 14 cm, then what is the length of PD?",
    "options": [
      "14 cm",
      "28 cm",
      "21 cm",
      "7 cm"
    ],
    "correct": 3,
    "answer": "7 cm",
    "solution": "The centroid divides each median in the ratio 2 : 1 from the vertex.\nAP : PD = 2 : 1, with AP = 14 cm.\nPD = 14/2 = 7 cm",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 148,
    "question": "In the triangle ABC, AB = 12 cm and AC = 10 cm and ∠BAC = 60°. What is the value of the length of side BC?",
    "options": [
      "10 cm",
      "7.13 cm",
      "13.20 cm",
      "11.13 cm"
    ],
    "correct": 3,
    "answer": "11.13 cm",
    "solution": "BC is opposite ∠A = 60°, with AB = 12 cm and AC = 10 cm.\nCosine rule: BC² = AB² + AC² − 2 × AB × AC × cos 60°.\nBC² = 144 + 100 − 2 × 12 × 10 × (1/2) = 244 − 120 = 124.\nBC = √124 ≈ 11.13 cm.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 150,
    "question": "B, C and D lie in that order on a straight line, which is extended beyond D. A is a point above the line, joined to B, C and D. ∠ACD = 110°, and the exterior angle at D (between DA and the extension of BD beyond D) is 120°. If x = ∠BAC, y = ∠CAD and z = ∠ABC, find x + y + z.",
    "options": [
      "100°",
      "130°",
      "120°",
      "110°"
    ],
    "correct": 2,
    "answer": "120°",
    "solution": "In △ABC, ∠ACD is the exterior angle at C, so x + z = 110°.\nIn △ABD, the exterior angle at D equals the sum of the opposite interior angles ∠BAD and ∠ABD.\n∠BAD = x + y and ∠ABD = z, so x + y + z = 120°.\n(Check: y = 120° − 110° = 10°.)",
    "exam": "CGL - 01 Dec 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 151,
    "question": "In triangle ABC, the bisector of angle BAC cuts the line BC at D. If BD = 6 and BC = 14 then what is the value of AB : AC?",
    "options": [
      "3 : 4",
      "7 : 3",
      "3 : 10",
      "4 : 3"
    ],
    "correct": 0,
    "answer": "3 : 4",
    "solution": "The bisector of ∠BAC meets BC at D, with BD = 6 and BC = 14.\nDC = BC − BD = 14 − 6 = 8.\nBy the angle bisector theorem, AB/AC = BD/DC = 6/8.\nSo AB : AC = 3 : 4.",
    "exam": "CGL - 01 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 152,
    "question": "Two circles touch each other externally at P. AB is a direct common tangent to the two circles, A and B are points of contact, and ∠PAB = 40°. The measure of ∠ABP is:",
    "options": [
      "45°",
      "55°",
      "50°",
      "40°"
    ],
    "correct": 2,
    "answer": "50°",
    "solution": "For two circles touching externally with common tangent AB and point of contact P, ∠APB = 90°.\nIn △APB, ∠PAB = 40°.\n∠ABP = 180° − 90° − 40° = 50°.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 153,
    "question": "In a right-angled triangle PQR, right-angled at Q, the length of the side PR is 17 units, length of the base QR is 8 units, and length of the side PQ is 15 units. If ∠RPQ = α, then sinα + cosα is:",
    "options": [
      "19/17",
      "23/17",
      "21/17",
      "15/17"
    ],
    "correct": 1,
    "answer": "23/17",
    "solution": "In the right triangle, PR = 17 (hypotenuse), PQ = 15 and RQ = 8, with ∠RPQ = α.\nsin α = opposite/hypotenuse = 8/17.\ncos α = adjacent/hypotenuse = 15/17.\nsin α + cos α = 8/17 + 15/17 = 23/17.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 154,
    "question": "The circumference of the two circles is 198 cm and 352 cm respectively. What is the difference between their radii?",
    "options": [
      "45 cm",
      "16.5 cm",
      "49.5 cm",
      "24.5 cm"
    ],
    "correct": 3,
    "answer": "24.5 cm",
    "solution": "Let the radii be R1 and R2.\n2πR1 = 198, so R1 = 198 × 7/(2 × 22) = 31.5 cm.\n2πR2 = 352, so R2 = 352 × 7/(2 × 22) = 56 cm.\nDifference of radii = 56 − 31.5 = 24.5 cm.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "The radius of a circle is 10 cm. The angle made by chord AB at the center of this circle is 60 degrees. What is the length of this chord?",
    "options": [
      "40 cm",
      "20 cm",
      "30 cm",
      "10 cm"
    ],
    "correct": 3,
    "answer": "10 cm",
    "solution": "The chord subtends 60° at the centre O, and OA = OB = 10 cm (radii).\nIn isosceles △OAB, ∠OAB = ∠OBA = (180° − 60°)/2 = 60°.\nAll angles are 60°, so △OAB is equilateral.\nChord AB = OA = 10 cm.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 156,
    "question": "In △ABC, AB = AC, O is a point on BC such that BO = CO and OD is perpendicular to AB and OE is perpendicular to AC. If ∠BOD = 60°, then measure of ∠AOE is:",
    "options": [
      "120°",
      "60°",
      "30°",
      "90°"
    ],
    "correct": 2,
    "answer": "30°",
    "solution": "In △ABC, AB = AC and O is the midpoint of BC; OD ⊥ AB, OE ⊥ AC and ∠BOD = 60°.\nIn right △OBD, ∠OBD = 90° − 60° = 30°, so ∠ABC = ∠ACB = 30°.\n∠BAC = 180° − 2 × 30° = 120°.\nAO is the median of an isosceles triangle, so it bisects ∠A: ∠OAE = 60°.\nIn right △OEA, ∠AOE = 90° − 60° = 30°.",
    "exam": "CGL - 02 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 157,
    "question": "In the given triangle ABC, CD is the bisector of ∠BCA, where D lies on AB. CD = DA. If ∠BDC = 76°, what is the degree measure of ∠CBD?",
    "options": [
      "32°",
      "76°",
      "80°",
      "66°"
    ],
    "correct": 3,
    "answer": "66°",
    "solution": "CD = AD, so ∠CAD = ∠ACD = y, and ∠CDA = 104°.\nIn △ACD: 2y + 104° = 180°, so y = 38°.\n∠BCD = ∠ACD = 38°, and ∠BDC = 180° − 104° = 76° (linear pair).\nIn △BCD: ∠CBD = 180° − 38° − 76° = 66°.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 158,
    "question": "In the given figure (quadrilateral ABDC with diagonal BC, A and D on opposite sides of BC), AB = DB and AC = DC. If ∠DBC = (2x - 4)° and ∠ABD = 58°, ∠ACB = (y + 15)° and ∠DCB = 63°, then the value of 2x + 5y is:",
    "options": [
      "325",
      "273",
      "259",
      "268"
    ],
    "correct": 1,
    "answer": "273",
    "solution": "AB = DB, AC = DC and BC is common, so △ABC ≅ △DBC (SSS).\nHence ∠ABC = ∠DBC = 58°/2 = 29°, so 2x − 4 = 29 and 2x = 33.\nAlso ∠ACB = ∠DCB = 63°, so y + 15 = 63 and y = 48.\n2x + 5y = 33 + 240 = 273.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "In the given figure, a square ABCD is inscribed in a quadrant ACPQ (A is the centre of the quadrant, B lies on radius AP, D lies on radius AQ and C lies on the arc PQ). If AB = 16 cm, find the area of the shaded region (the part of the quadrant outside the square) (take π = 3.14) correct to two places of decimal.",
    "options": [
      "155.95 cm²",
      "186.98 cm²",
      "163.85 cm²",
      "145.92 cm²"
    ],
    "correct": 3,
    "answer": "145.92 cm²",
    "solution": "Side of square ABCD = 16 cm; the quadrant APCQ has radius equal to the diagonal AC.\nRadius = 16√2 cm, so r² = 512.\nArea of quadrant = πr²/4 = 3.14 × 512/4 = 3.14 × 128 = 401.92 cm².\nArea of square = 16² = 256 cm².\nShaded area = 401.92 − 256 = 145.92 cm².",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 160,
    "question": "O is the incentre of the triangle PQR. If angle POR = 140 degree, then what is the angle PQR?",
    "options": [
      "40°",
      "140°",
      "100°",
      "70°"
    ],
    "correct": 2,
    "answer": "100°",
    "solution": "For incentre I of △ABC, ∠BIC = 90° + (1/2)∠BAC.\nHere O is the incentre of △PQR and ∠POR = 140°.\n140° = 90° + (1/2)∠PQR, so (1/2)∠PQR = 50°.\n∠PQR = 100°.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 161,
    "question": "From the circumcentre L of triangle △XYZ, perpendicular LM is drawn on side YZ. If ∠YXZ = 60° then the measure of ∠YLM is:",
    "options": [
      "60°",
      "120°",
      "180°",
      "90°"
    ],
    "correct": 0,
    "answer": "60°",
    "solution": "L is the circumcentre and ∠YXZ = 60°.\nAngle at the centre is twice the angle at the circumference: ∠YLZ = 120°.\nLY = LZ (radii), so ∠LYZ = ∠LZY = 30°.\nLM ⊥ YZ, so in △YLM: ∠YLM = 180° − 90° − 30° = 60°.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 162,
    "question": "If the ratio of corresponding sides of two similar triangles is √3 : √2 then what is the ratio of the area of the two triangles?",
    "options": [
      "3 : 2",
      "9 : 4",
      "√3 : √2",
      "27 : 8"
    ],
    "correct": 0,
    "answer": "3 : 2",
    "solution": "Areas of similar triangles are in the ratio of the squares of corresponding sides.\nSides are in ratio √3 : √2.\nArea ratio = (√3)² : (√2)² = 3 : 2.",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "The length of the tangent to a circle from a point P is 15 cm. Point P is 17 cm away from the centre. What is the radius of the circle?",
    "options": [
      "7 cm",
      "9 cm",
      "8 cm",
      "4 cm"
    ],
    "correct": 2,
    "answer": "8 cm",
    "solution": "OP = 17 cm from the centre and the tangent PM = 15 cm.\nRadius OM ⊥ tangent PM, so △OMP is right-angled at M.\nr² = 17² − 15² = 289 − 225 = 64.\nr = 8 cm.",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "The side of an equilateral triangle is 24 cm. What will be the radius of in circle of this equilateral triangle?",
    "options": [
      "6 cm",
      "12 cm",
      "4√3 cm",
      "3 cm"
    ],
    "correct": 2,
    "answer": "4√3 cm",
    "solution": "Inradius of an equilateral triangle = side/(2√3).\nSide = 24 cm, so inradius = 24/(2√3) = 12/√3.\nRationalise: 12√3/3 = 4√3 cm.",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "In an equilateral triangle ABC, D is the midpoint of side BC. If the length of BC is 8 cm, then the height of the triangle is:",
    "options": [
      "5.5 cm",
      "4.5 cm",
      "6√3 cm",
      "4√3 cm"
    ],
    "correct": 3,
    "answer": "4√3 cm",
    "solution": "Height of an equilateral triangle = (√3/2) × side.\nSide = 8, so height = (√3/2) × 8 = 4√3.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "If △ABC ~ △FDE such that AB = 9 cm, AC = 11 cm, DF = 16 cm and DE = 12 cm, then the length of BC is:",
    "options": [
      "5 3/4",
      "4 3/5",
      "3 5/7",
      "6 3/4"
    ],
    "correct": 3,
    "answer": "6 3/4",
    "solution": "△ABC ∼ △FDE, so AB/DF = BC/DE.\n9/16 = BC/12.\nBC = 9 × 12/16 = 27/4 = 6 3/4 cm.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "Three circles of radius 6 cm are kept touching each other. The string is tightly tied around these three circles. What is the length of the string?",
    "options": [
      "36 + 12π cm",
      "36 + 18π cm",
      "24 + 36π cm",
      "36 + 20π cm"
    ],
    "correct": 0,
    "answer": "36 + 12π cm",
    "solution": "Three equal circles of radius r = 6 cm are tied together by a string.\nString length = 2πr + 6r (three arcs make one full circle, plus three straight segments of length 2r each).\n= 2π × 6 + 6 × 6 = 12π + 36 cm.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 168,
    "question": "△XYZ ~ △GST and XY : GS = 2 : 3, XV is the median to the side YZ, and GD is the median to the side ST. The value of (YV/SD)² is ______.",
    "options": [
      "4/9",
      "3/5",
      "1/4",
      "2/3"
    ],
    "correct": 0,
    "answer": "4/9",
    "solution": "XV and GD are medians, so YV = YZ/2 and SD = ST/2.\nSo YV/SD = YZ/ST.\nSince △XYZ ∼ △GST, YZ/ST = XY/GS = 2/3.\nSo YV/SD = 2/3.\n(YV/SD)² = (2/3)² = 4/9.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 169,
    "question": "In a △ABC, the median BE intersects AC at E. If BG = 12 cm, where G is the centroid, then BE is equal to:",
    "options": [
      "16 cm",
      "18 cm",
      "15 cm",
      "13 cm"
    ],
    "correct": 1,
    "answer": "18 cm",
    "solution": "G is the centroid and BE is a median; the centroid divides a median in 2 : 1 from the vertex.\nLet BE = 3x, so BG = 2x and GE = x.\nBG = 12, so 2x = 12 and x = 6.\nBE = 3x = 18 cm.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 170,
    "question": "△ABC is a right-angle triangle at B. If tan A = 5/12, then sin A + sin B + sin C will be equal to:",
    "options": [
      "1 5/13",
      "2 4/13",
      "3 1/13",
      "2 1/13"
    ],
    "correct": 1,
    "answer": "2 4/13",
    "solution": "△ABC is right-angled at B and tan A = BC/AB = 5/12, so take BC = 5 and AB = 12.\nHypotenuse AC = √(5² + 12²) = √169 = 13.\nsin A = BC/AC = 5/13; sin C = AB/AC = 12/13; sin B = sin 90° = 1.\nSum = 5/13 + 1 + 12/13 = 30/13 = 2 4/13.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 171,
    "question": "If △BPQ ≅ △ASR and ∠A = (1/3)∠R = ∠S, then find ∠Q. (All angles are in degrees).",
    "options": [
      "108°",
      "36°",
      "72°",
      "118°"
    ],
    "correct": 0,
    "answer": "108°",
    "solution": "△BPQ ≅ △ASR and ∠A = (1/3)∠R = ∠S.\nLet ∠A = x, so ∠S = x and ∠R = 3x.\nIn △ASR: x + x + 3x = 180°, so x = 36°.\nCorresponding angles of congruent triangles are equal: ∠Q = ∠R = 3 × 36° = 108°.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 172,
    "question": "The area of a sector of a circle is 308 cm², with the central angle measuring 45°. The radius of the circle is:",
    "options": [
      "14 cm",
      "21 cm",
      "7 cm",
      "28 cm"
    ],
    "correct": 3,
    "answer": "28 cm",
    "solution": "Area of sector = (θ/360°) × πr².\n308 = (45/360) × (22/7) × r² = (1/8) × (22/7) × r².\nr² = 308 × 8 × 7/22 = 784.\nr = 28 cm.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "In triangle ABC, AD is the angle bisector of angle A. If AB = 8.4 cm and AC = 5.6 cm and DC = 2.8 cm, then the length of side BC will be:",
    "options": [
      "4.2 cm",
      "5.6 cm",
      "7 cm",
      "2.8 cm"
    ],
    "correct": 2,
    "answer": "7 cm",
    "solution": "AD bisects ∠A, so AB/AC = BD/DC (angle bisector theorem).\nAB = 8.4, AC = 5.6 and DC = 2.8: 8.4/BD = 5.6/2.8 = 2.\nBD = 4.2 cm.\nBC = BD + DC = 4.2 + 2.8 = 7 cm.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 174,
    "question": "The lengths (in cm) of three sides of a triangle are, respectively, 48, 55 and 73. What is the length (in cm) of the median joining the mid-point of the longest side to its opposite vertex?",
    "options": [
      "27.5",
      "73",
      "24",
      "36.5"
    ],
    "correct": 3,
    "answer": "36.5",
    "solution": "48² + 55² = 2304 + 3025 = 5329 = 73², so the triangle is right-angled with hypotenuse 73.\nThe median to the hypotenuse equals half the hypotenuse.\nMedian = 73/2 = 36.5.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 175,
    "question": "If the ratio of area of two similar triangles is √3 : √2, then what is the ratio of the corresponding sides of the two triangles?",
    "options": [
      "9 : 4",
      "3 : 2",
      "∛3 : ∛2",
      "∜3 : ∜2"
    ],
    "correct": 3,
    "answer": "∜3 : ∜2",
    "solution": "For similar triangles, ratio of areas = (ratio of corresponding sides)².\nSo ratio of sides = √(ratio of areas).\nAreas are in ratio √3 : √2.\nSides = (√3)^(1/2) : (√2)^(1/2) = ∜3 : ∜2.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 176,
    "question": "△ABC and △DEF are congruent triangles respectively. If AB = 6 = DE, BC = 8 = EF and m∠B = 30°, then m∠D + m∠C = ______.",
    "options": [
      "160°",
      "120°",
      "130°",
      "150°"
    ],
    "correct": 3,
    "answer": "150°",
    "solution": "The triangles are congruent, so ∠A = ∠D, ∠B = ∠E and ∠C = ∠F, with ∠B = ∠E = 30°.\nIn △ABC: ∠A + ∠C = 180° − 30° = 150°.\nReplace ∠A by the equal angle ∠D.\nSo ∠D + ∠C = 150°.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 177,
    "question": "The perimeter of a triangle with sides of integer values is equal to 13. How many such triangles are possible?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "For an odd perimeter P, the number of triangles with integer sides is the integer nearest to (P + 3)²/48.\nP = 13: (13 + 3)²/48 = 256/48 ≈ 5.33, nearest integer 5.\nCheck by listing: (1,6,6), (2,5,6), (3,4,6), (3,5,5), (4,4,5) — 5 triangles.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 178,
    "question": "In a △ABC, the internal bisectors of the angle B and the angle C intersect at an angle of 105°. What is the value of the angle A?",
    "options": [
      "52.5°",
      "75°",
      "15°",
      "30°"
    ],
    "correct": 3,
    "answer": "30°",
    "solution": "For incentre I of △ABC, ∠BIC = 90° + (1/2)∠A.\n105° = 90° + (1/2)∠A.\n(1/2)∠A = 15°, so ∠A = 30°.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 179,
    "question": "If △ABC ~ △QRP, Ar(△ABC)/Ar(△QRP) = 9/4, AB = 18 cm, BC = 15 cm, then the length of PR is:",
    "options": [
      "16 cm",
      "14 cm",
      "10 cm",
      "12 cm"
    ],
    "correct": 2,
    "answer": "10 cm",
    "solution": "△ABC ∼ △QRP, with BC corresponding to RP.\nRatio of areas = BC²/PR², so 9/4 = 15²/PR² = 225/PR².\nPR² = 225 × 4/9 = 100.\nPR = 10 cm.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 180,
    "question": "The number of parallel tangents of a circle with a given tangent is:",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "A tangent to a circle touches it at one point.\nThe only other tangent parallel to it touches the circle at the diametrically opposite point.\nSo there is exactly 1 tangent parallel to a given tangent.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 181,
    "question": "△ABC ~ △DEF such that AB = 9.1 cm and DE = 6.5 cm. If the perimeter of △DEF = 25 cm, then the perimeter of △ABC is:",
    "options": [
      "40 cm",
      "30 cm",
      "35 cm",
      "45 cm"
    ],
    "correct": 2,
    "answer": "35 cm",
    "solution": "△ABC ∼ △DEF, so the ratio of perimeters equals the ratio of corresponding sides.\nAB/DE = Perimeter(ABC)/Perimeter(DEF): 9.1/6.5 = P/25.\nP = 25 × 9.1/6.5 = 25 × 1.4 = 35 cm.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 182,
    "question": "The ratio of the outer and the inner circumference of a circular path is 5 : 4. If the path is 50 meters wide, then what is the radius of the inner circle?",
    "options": [
      "250 metres",
      "300 metres",
      "200 metres",
      "210 metres"
    ],
    "correct": 2,
    "answer": "200 metres",
    "solution": "Circumferences are in the ratio of the radii, so outer radius : inner radius = 5 : 4.\nLet the radii be 5x and 4x.\nThe width of the track is 50 m: 5x − 4x = 50, so x = 50.\nInner radius = 4x = 200 m.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "A, B, C are three angles of a triangle. If A - B = 45° and B - C = 15° then ∠A = ?",
    "options": [
      "83°",
      "85°",
      "95°",
      "75°"
    ],
    "correct": 2,
    "answer": "95°",
    "solution": "A + B + C = 180°.\nGiven A − B = 45°, so A = B + 45; and B − C = 15°, so C = B − 15.\n(B + 45) + B + (B − 15) = 180, so 3B + 30 = 180 and B = 50°.\nA = 50° + 45° = 95° (the largest angle).",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 184,
    "question": "Let O be the centre of a circle and P be the point outside the circle. If PAB is a secant to the circle intersecting the circle at A and B and PT is the tangent segment drawn from P, find the length of PT, if PA = 3 cm and AB = 9 cm.",
    "options": [
      "3√3 cm",
      "4√3 cm",
      "6 cm",
      "8 cm"
    ],
    "correct": 2,
    "answer": "6 cm",
    "solution": "PT is a tangent and PAB a secant with PA = 3 cm and AB = 9 cm, so PB = 12 cm.\nTangent–secant theorem: PT² = PA × PB.\nPT² = 3 × 12 = 36.\nPT = 6 cm.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 185,
    "question": "Suppose △ABC be a right-angled triangle where ∠A = 90° and AD ⊥ BC. If area (△ABC) = 80 cm² and BC = 16 cm, then the length of AD is:",
    "options": [
      "10 cm",
      "24 cm",
      "18 cm",
      "12 cm"
    ],
    "correct": 0,
    "answer": "10 cm",
    "solution": "Area of △ABC = (1/2) × base × height = 80 cm².\nTake BC = 16 cm as base; the height on it is AD (AD ⊥ BC).\n80 = (1/2) × 16 × AD = 8 × AD.\nAD = 10 cm.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 186,
    "question": "How many circles can be drawn that pass through two fixed points?",
    "options": [
      "Infinite",
      "Only two",
      "One or two",
      "Only one"
    ],
    "correct": 0,
    "answer": "Infinite",
    "solution": "Any circle through two fixed points has its centre on the perpendicular bisector of the segment joining them.\nEvery point on that bisector gives a different circle through both points.\nSo infinitely many circles can be drawn.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 187,
    "question": "A chord of length 40 cm is drawn in a circle having a diameter of 50 cm. What is the minimum distance of the other parallel chord of length 30 cm in the same circle from the 40 cm long chord?",
    "options": [
      "10 cm",
      "15 cm",
      "5 cm",
      "20 cm"
    ],
    "correct": 2,
    "answer": "5 cm",
    "solution": "Radius = 25 cm; chord AB = 40 cm and chord CD = 30 cm are parallel and on the same side of the centre O.\nDistance of AB from O: OM = √(25² − 20²) = √225 = 15 cm.\nDistance of CD from O: ON = √(25² − 15²) = √400 = 20 cm.\nDistance between the chords = 20 − 15 = 5 cm.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 188,
    "question": "A tangent is drawn from point M to a circle, which meets the circle at T such that MT = 12 cm. A secant MAB intersects the circle at points A and B. If MA = 8 cm, what is the length (in cm) of the chord AB?",
    "options": [
      "16",
      "10",
      "12",
      "9"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "MT is a tangent (MT = 12) and MAB a secant with MA = 8.\nMT² = MA × MB, so 144 = 8 × MB.\nMB = 18.\nAB = MB − MA = 18 − 8 = 10 cm.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 189,
    "question": "In triangle ABC, the bisector of angle BAC cuts the side BC at D. If AB = 10 cm, and AC = 14 cm, then what is BD : BC?",
    "options": [
      "10 : 7",
      "5 : 7",
      "7 : 5",
      "7 : 10"
    ],
    "correct": 1,
    "answer": "5 : 7",
    "solution": "AD bisects ∠A, so BD/DC = AB/AC (angle bisector theorem).\nBD : DC = 10 : 14 = 5 : 7.\nStrictly, BD : BC = 5 : (5 + 7) = 5 : 12, which is not among the options; the intended ratio is BD : DC.\nSo the answer is 5 : 7.",
    "exam": "CGL - 03 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "The number of sides of a regular polygon whose exterior angles are each 72° is ?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Exterior angles of a regular polygon add up to 360°.\nNumber of sides = 360°/exterior angle = 360°/72° = 5.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 192,
    "question": "In an equilateral triangle ABC, D, E and F are the mid points of AB, BC and AC respectively. The quadrilateral BEFD is a:",
    "options": [
      "Square",
      "Rectangle",
      "Parallelogram",
      "Rhombus"
    ],
    "correct": 3,
    "answer": "Rhombus",
    "solution": "Let each side of equilateral △ABC be a.\nD and E are midpoints of AB and BC, so BD = BE = a/2.\nBy the midpoint theorem, DF ∥ BC with DF = BC/2 = a/2, and EF ∥ AB with EF = AB/2 = a/2.\nSo BEFD has both pairs of opposite sides parallel and all four sides equal to a/2.\n∠DBE = 60°, not 90°, so it is not a square.\nHence BEFD is a rhombus.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 193,
    "question": "A polygon has 9 sides. What is the value of its every interior angle?",
    "options": [
      "140°",
      "100°",
      "120°",
      "40°"
    ],
    "correct": 0,
    "answer": "140°",
    "solution": "Interior angle of a regular n-sided polygon = (n − 2) × 180°/n.\nFor n = 9: (9 − 2) × 180°/9 = 7 × 20°.\nInterior angle = 140°.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 194,
    "question": "△LMN and △UVW are similar, with L, M, N corresponding to U, V, W respectively. If LM = s, MN = 7, UV = 32 and VW = 28, the value of side s is:",
    "options": [
      "4",
      "6",
      "8",
      "9"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "△LMN ∼ △UVW, so LM/UV = MN/VW.\ns/32 = 7/28 = 1/4.\ns = 32/4 = 8.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 195,
    "question": "An angle is 30° more than one-half of its complement. Find the difference between the greater and the smaller angles.",
    "options": [
      "10°",
      "20°",
      "30°",
      "25°"
    ],
    "correct": 0,
    "answer": "10°",
    "solution": "Let x and y be the complementary angles, x the larger, with x = y/2 + 30°.\nx + y = 90°, so x = 90° − y.\n90 − y = y/2 + 30, so (3/2)y = 60 and y = 40°.\nx = 50°, so the difference = 50° − 40° = 10°.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 196,
    "question": "If two complementary angles are in the ratio of 2 : 3, find the ratio of square of smaller angle to the square of the greater angle.",
    "options": [
      "3 : 2",
      "9 : 11",
      "4 : 5",
      "4 : 9"
    ],
    "correct": 3,
    "answer": "4 : 9",
    "solution": "Complementary angles add to 90°; let them be 2x and 3x.\n5x = 90°, so x = 18° and the angles are 36° and 54°.\nRatio of squares = 36² : 54² = 2² : 3².\n= 4 : 9.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 197,
    "question": "If two complementary angles are in the ratio 4 : 5, find the greater angle.",
    "options": [
      "40°",
      "50°",
      "60°",
      "30°"
    ],
    "correct": 1,
    "answer": "50°",
    "solution": "Complementary angles add to 90°; let them be 4x and 5x.\n9x = 90°, so x = 10°.\nAngles are 40° and 50°; the greater is 50°.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 198,
    "question": "If the angles of a triangle are in the ratio of 2 : 5 : 8, then find the value of the smallest angle.",
    "options": [
      "36°",
      "18°",
      "12°",
      "24°"
    ],
    "correct": 3,
    "answer": "24°",
    "solution": "Angles are in the ratio 2 : 5 : 8; let them be 2x, 5x, 8x.\n15x = 180°, so x = 12°.\nAngles are 24°, 60°, 96°.\nSmallest angle = 24°.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 199,
    "question": "If (7x + 5)° and (x + 5)° are complementary angles, then find the value of x.",
    "options": [
      "10°",
      "20°",
      "30°",
      "40°"
    ],
    "correct": 0,
    "answer": "10°",
    "solution": "The angles (7x + 5)° and (x + 5)° are complementary.\n(7x + 5) + (x + 5) = 90, so 8x + 10 = 90.\n8x = 80, so x = 10°.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 200,
    "question": "If S is the midpoint of a straight line PQ and R is a point different from S, such that PR = PQ, then which of the following is true?",
    "options": [
      "∠PRS = 90°",
      "∠QRS = 90°",
      "∠PSR = 90°",
      "∠QSR = 90°"
    ],
    "correct": 2,
    "answer": "∠PSR = 90°",
    "solution": "As printed, PR = PQ does not force any of the given angles to be 90°; the intended condition is RP = RQ.\nWith RP = RQ, △PRQ is isosceles with apex R.\nS is the midpoint of PQ, so RS is the median from the apex to the base.\nIn an isosceles triangle this median is also perpendicular to the base, so RS ⊥ PQ.\nHence ∠PSR = 90°.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 201,
    "question": "A hollow cube is made of paper and has a volume of 512 cubic units. How much paper in square units will be required to make the cube?",
    "options": [
      "328",
      "348",
      "288",
      "384"
    ],
    "correct": 3,
    "answer": "384",
    "solution": "Volume of cube = side³ = 512\nSo side = ∛512 = 8\nTotal surface area = 6 × side² = 6 × 64\nTSA = 384 square units",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "The base of a right prism is an equilateral triangle with each side measuring 4 cm. If the lateral surface area is 120 cm², find the volume (in cm³) of the prism.",
    "options": [
      "30√3",
      "40√3",
      "10√3",
      "20√3"
    ],
    "correct": 1,
    "answer": "40√3",
    "solution": "Base is an equilateral triangle of side 4 cm, so perimeter = 12 cm\nLateral surface area = perimeter × height ⇒ 120 = 12 × h ⇒ h = 10 cm\nBase area = (√3/4) × 4² = 4√3 cm²\nVolume = base area × height = 4√3 × 10 = 40√3 cm³",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 203,
    "question": "A right rectangular box's measurement are 1.6 m long, 90 cm wide, 60 cm in height. Soap cakes of measurement 6 cm × 5 cm × 40 mm are to be packed in the box, so that no space is left. How many cakes can be packed in the box?",
    "options": [
      "6000",
      "5600",
      "6500",
      "7200"
    ],
    "correct": 3,
    "answer": "7200",
    "solution": "Box: 1.6 m × 90 cm × 60 cm = 160 × 90 × 60 cm³\nSoap cake: 6 cm × 5 cm × 40 mm = 6 × 5 × 4 cm³ = 120 cm³\nNumber of cakes N = (160 × 90 × 60) ÷ 120\nN = 864000 ÷ 120 = 7200",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 204,
    "question": "The outer surface of a sphere having a diameter 10 m is painted at the rate of Rs. 80/π per m². What is the cost of painting?",
    "options": [
      "Rs. 6000",
      "Rs. 4000",
      "Rs. 9000",
      "Rs. 8000"
    ],
    "correct": 3,
    "answer": "Rs. 8000",
    "solution": "Diameter 10 m, so radius r = 5 m\nSurface area = 4πr² = 4π × 25 = 100π m²\nRate = 80/π rupees per m²\nCost = 100π × 80/π = Rs. 8000",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 205,
    "question": "The radius and height of a cylinder are in the ratio 6 : 7 and its volume is 792 cm³. Calculate its curved surface area in cm².",
    "options": [
      "262",
      "226",
      "264",
      "490"
    ],
    "correct": 2,
    "answer": "264",
    "solution": "Let R : H = 6 : 7, so H = 7R/6\nVolume = πR²H = 792 ⇒ (22/7) × R² × 7R/6 = 792\n⇒ 22R³/6 = 792 ⇒ R³ = 216 ⇒ R = 6, H = 7\nCSA = 2πRH = 2 × 22/7 × 6 × 7 = 264 cm²",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "A largest possible sphere is carved from a cube of side 14 cm. What is its volume in cm³?",
    "options": [
      "1600 1/3",
      "1437 1/3",
      "205 1/3",
      "1707 1/3"
    ],
    "correct": 1,
    "answer": "1437 1/3",
    "solution": "Largest sphere in a cube has diameter = side = 14 cm, so r = 7 cm\nV = (4/3)πr³ = (4/3) × (22/7) × 343\nV = 4312/3 = 1437 1/3 cm³",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 207,
    "question": "The ratio of the diameters of two spheres is given as 1 : 4. The larger sphere is melted and 125 identical spheres are made out of the molten material. The smaller sphere is melted and 27 identical spheres are made out of the molten material. If the ratio of the volume of each of the 125 identical spheres to the volume of each of the 27 identical spheres is given as 1 : m, what is the value of m?",
    "options": [
      "1728/125",
      "27/8000",
      "125/1728",
      "64/3375"
    ],
    "correct": 2,
    "answer": "125/1728",
    "solution": "Diameters are in ratio 1 : 4, so volumes are in ratio 1³ : 4³ = 1 : 64\nLet smaller sphere volume = X, larger = 64X\nEach of the 125 spheres (from the larger) = 64X/125\nEach of the 27 spheres (from the smaller) = X/27\n(64X/125) : (X/27) = 1 : m ⇒ m = (X/27) ÷ (64X/125)\nm = 125/1728",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 208,
    "question": "The surface area of a cube is 486 cm². Find the volume.",
    "options": [
      "486 cm³",
      "729 cm³",
      "625 cm³",
      "512 cm³"
    ],
    "correct": 1,
    "answer": "729 cm³",
    "solution": "TSA of cube = 6 × side² = 486\nside² = 81 ⇒ side = 9 cm\nVolume = 9³ = 729 cm³",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 209,
    "question": "The respective ratio between numerical values of the curved surface area and the volume of a right circular cylinder is 2 : 3. If the respective ratio between the radius and the height of the cylinder is 3 : 7, what is the total surface area of the cylinder?",
    "options": [
      "62π cm²",
      "60π cm²",
      "45π cm²",
      "65π cm²"
    ],
    "correct": 1,
    "answer": "60π cm²",
    "solution": "CSA : Volume = 2πrh : πr²h = 2/r\n2/r = 2/3 ⇒ r = 3 cm\nr : h = 3 : 7 ⇒ h = 7 cm\nTSA = 2πr(h + r) = 2π × 3 × 10 = 60π cm²",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "The surface areas of the two spheres are in the ratio 25 : 36. What is the ratio of their volumes?",
    "options": [
      "25/36",
      "36/115",
      "125/216",
      "36/125"
    ],
    "correct": 2,
    "answer": "125/216",
    "solution": "Surface area ratio 4πr₁² : 4πr₂² = 25 : 36\nSo r₁ : r₂ = 5 : 6\nVolume ratio = (r₁/r₂)³ = (5/6)³ = 125/216",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "The sides of a cuboid are in the ratio 3 : 4 : 5 and its surface area is equal to the surface area of the cube with side 6 units. What is the approximate volume of the cuboid?",
    "options": [
      "210",
      "150",
      "240",
      "180"
    ],
    "correct": 0,
    "answer": "210",
    "solution": "Let the cuboid sides be 3x, 4x, 5x\nCuboid surface area = 2(12x² + 20x² + 15x²) = 94x²\nThis equals cube surface area 6 × 6² = 216 ⇒ x² = 216/94 ≈ 2.298, x ≈ 1.516\nVolume = 3x × 4x × 5x = 60x³ ≈ 60 × 3.483 ≈ 209, nearest option 210",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 212,
    "question": "The curved surface area of a cone is 2200 cm² and its radius is 28 cm, what is the slant height (in cm) of the cone? (Use π = 22/7)",
    "options": [
      "25",
      "24",
      "22",
      "23"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "CSA of cone = πrl = 2200 with r = 28\n(22/7) × 28 × l = 2200 ⇒ 88l = 2200\nl = 25 cm",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "The radius of a roller is 49 cm and its length is 200 cm. It takes 700 complete rotations to level a playground once. Find the area of the playground. (Use π = 22/7)",
    "options": [
      "4312 × 10³ cm²",
      "4312 × 10² cm²",
      "4322 × 10⁴ cm²",
      "4312 × 10⁴ cm²"
    ],
    "correct": 3,
    "answer": "4312 × 10⁴ cm²",
    "solution": "Roller is a cylinder: r = 49 cm, length h = 200 cm\nArea covered in one revolution = CSA = 2πrh = 2 × 22/7 × 49 × 200 = 61600 cm²\nIn 700 revolutions: 700 × 61600 = 43120000 cm²\n= 4312 × 10^4 cm² (= 4312 m²)",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 214,
    "question": "The surface area of a sphere is 2464 cm². Find its volume",
    "options": [
      "13121 1/3 cm³",
      "11892 2/3 cm³",
      "11498 2/3 cm³",
      "11621 1/3 cm³"
    ],
    "correct": 2,
    "answer": "11498 2/3 cm³",
    "solution": "Surface area 4πR² = 2464 ⇒ R² = 2464 × 7/88 = 196 ⇒ R = 14 cm\nVolume = (4/3)πR³ = (4/3) × (22/7) × 2744\nVolume = 34496/3 = 11498 2/3 cm³",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "If the side of a cube is 3, which of the following options is equal to the ratio between the surface area and the volume of the cube?",
    "options": [
      "2 : 5",
      "2 : 7",
      "2 : 1",
      "2 : 3"
    ],
    "correct": 2,
    "answer": "2 : 1",
    "solution": "Side of cube a = 3.\nSurface area = 6a² = 6 × 9 = 54.\nVolume = a³ = 27.\nSurface area : volume = 54 : 27 = 2 : 1.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 216,
    "question": "Find the diameter of a spherical ball whose volume is 38.808 cm³. (π = 22/7)",
    "options": [
      "4.2 m",
      "4.8 m",
      "4.6 m",
      "4.4 m"
    ],
    "correct": 0,
    "answer": "4.2 m",
    "solution": "Volume of sphere = (4/3)πr³ = 38.808 cm³\nr³ = (38.808 × 3 × 7)/(4 × 22) = 9.261\nr = ∛9.261 = 2.1 cm\nDiameter = 2 × 2.1 = 4.2 cm (the options print the unit as m; 4.2 is the intended answer)",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 217,
    "question": "Find the total surface area of a hemisphere with a radius of 11 cm?",
    "options": [
      "242π cm²",
      "313π cm²",
      "363π cm²",
      "273π cm²"
    ],
    "correct": 2,
    "answer": "363π cm²",
    "solution": "Radius of hemisphere r = 11 cm.\nTotal surface area of solid hemisphere = 3πr².\n= 3π × 121 = 363π cm².",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 218,
    "question": "The length of the largest possible rod that can be placed in a cubical room is 42√3 m. The surface area (in m²) of the largest possible sphere that fit within the cubical room is: [Use π = 22/7]",
    "options": [
      "5544",
      "2564",
      "3590",
      "4589"
    ],
    "correct": 0,
    "answer": "5544",
    "solution": "Longest rod in a cube = its diagonal = √3 × side.\n√3 × side = 42√3, so side = 42 m.\nLargest sphere inside has diameter 42 m, radius 21 m.\nSurface area = 4πr² = 4 × (22/7) × 21 × 21 = 5544 m².",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 219,
    "question": "The volumes of two spheres are in the ratio of 512 : 3375. The ratio of their surface areas is:",
    "options": [
      "27 : 144",
      "38 : 152",
      "49 : 325",
      "64 : 225"
    ],
    "correct": 3,
    "answer": "64 : 225",
    "solution": "Volumes are in ratio r₁³ : r₂³ = 512 : 3375.\nTaking cube roots, r₁ : r₂ = 8 : 15.\nSurface areas are in ratio r₁² : r₂².\n= 64 : 225.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 220,
    "question": "A copper sphere of diameter 12 cm is drawn into a wire of diameter 4 mm. What is the length (in cm) of the wire?",
    "options": [
      "7823",
      "8342",
      "9000",
      "7200"
    ],
    "correct": 3,
    "answer": "7200",
    "solution": "Sphere radius R = 12/2 = 6 cm.\nWire radius r = 4 mm/2 = 2 mm = 0.2 cm.\nVolume is conserved: πr²x = (4/3)πR³.\nx = 4R³/(3r²) = (4 × 216)/(3 × 0.04) = 864/0.12 = 7200 cm.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 221,
    "question": "The volume of a cube is four times the volume of a cuboid. If the sides of the cuboid are 32 cm, 8 cm and 4 cm, then find the ratio of the total surface area of the cube to that of the cuboid.",
    "options": [
      "24 : 13",
      "22 : 13",
      "21 : 13",
      "23 : 13"
    ],
    "correct": 0,
    "answer": "24 : 13",
    "solution": "Cuboid volume = 32 × 8 × 4 = 1024 cm³.\nCube volume = 4 × 1024 = 4096, so side = 16 cm.\nTSA of cube = 6 × 16² = 1536 cm².\nTSA of cuboid = 2(256 + 32 + 128) = 832 cm².\nRatio = 1536 : 832 = 24 : 13.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 222,
    "question": "If the surface areas of two spheres are in the ratio of 9 : 49, then the ratio of their volumes is: (Where π = 22/7)",
    "options": [
      "27 : 343",
      "16 : 216",
      "25 : 512",
      "49 : 363"
    ],
    "correct": 0,
    "answer": "27 : 343",
    "solution": "Surface areas 4πr² : 4πR² = 9 : 49.\nSo r : R = 3 : 7.\nVolumes are in ratio r³ : R³.\n= 27 : 343.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "The radius of the base and height of a cone are 5 cm and 6 cm, respectively, whereas the radius of the base and height of a cylinder are 2.5 cm and 3 cm, respectively. The ratio of the volume of the cone to that of the cylinder is: (Where π = 22/7)",
    "options": [
      "8 : 5",
      "3 : 5",
      "9 : 4",
      "8 : 3"
    ],
    "correct": 3,
    "answer": "8 : 3",
    "solution": "Cone: r = 5, h = 6; volume = (1/3)π × 25 × 6 = 50π.\nCylinder: R = 2.5, H = 3; volume = π × 6.25 × 3 = 18.75π.\nRatio = 50 : 18.75 = 8 : 3.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 224,
    "question": "A hollow sphere of external and internal diameters of 10 cm and 6 cm respectively, is melted and made into another solid in the shape of a right circular cone of base diameter 10 cm. Find the height of the cone.",
    "options": [
      "13.68 cm",
      "16.68 cm",
      "14.68 cm",
      "15.68 cm"
    ],
    "correct": 3,
    "answer": "15.68 cm",
    "solution": "Hollow sphere radii: outer 5 cm, inner 3 cm.\nMetal volume = (4/3)π(5³ − 3³) = (4/3)π × 98.\nCone radius 5: (1/3)π × 25 × h = (4/3)π × 98.\n25h = 392, so h = 15.68 cm.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 225,
    "question": "A cylinder has a radius of 7 cm and the area of its curved surface is 396 cm². The volume of the cylinder is:",
    "options": [
      "1381 cm³",
      "1381 cm³",
      "1386 cm³",
      "1396 cm³"
    ],
    "correct": 2,
    "answer": "1386 cm³",
    "solution": "Curved surface area = 2πrh = 396, r = 7.\n2 × (22/7) × 7 × h = 396, so 44h = 396, h = 9 cm.\nVolume = πr²h = (22/7) × 49 × 9 = 1386 cm³.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 226,
    "question": "A spherical box has a surface area of 528 cm². Find the radius of the spherical box.",
    "options": [
      "√35 cm",
      "√42 cm",
      "√29 cm",
      "√37 cm"
    ],
    "correct": 1,
    "answer": "√42 cm",
    "solution": "Surface area of sphere 4πR² = 528.\nπR² = 132, so (22/7)R² = 132.\nR² = 42.\nR = √42 cm.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 227,
    "question": "The perimeter of a rectangle is 22 cm and the length is 1 cm. What is the area of the rectangle?",
    "options": [
      "11 cm²",
      "20 cm²",
      "10 cm²",
      "5 cm²"
    ],
    "correct": 2,
    "answer": "10 cm²",
    "solution": "Perimeter 2(l + b) = 22, so l + b = 11.\nWith l = 1 cm, b = 10 cm.\nArea = 1 × 10 = 10 cm².",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 228,
    "question": "The area of a triangle is 1470 cm². If the base of this triangle is (3/5)th of the height corresponding to that base, then what will be the height of the triangle?",
    "options": [
      "69 cm",
      "70 cm",
      "72 cm",
      "63 cm"
    ],
    "correct": 1,
    "answer": "70 cm",
    "solution": "Base = (3/5)h.\nArea = (1/2) × (3h/5) × h = 3h²/10 = 1470.\nh² = 4900.\nh = 70 cm.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "The length of the longest rod that can be placed in a cubical room is 50√3 cm. What is the volume of the cube?",
    "options": [
      "300000 cm³",
      "125000 cm³",
      "175000 cm³",
      "250000 cm³"
    ],
    "correct": 1,
    "answer": "125000 cm³",
    "solution": "Longest rod in a cube = space diagonal = √3a.\n√3a = 50√3, so a = 50 cm.\nVolume = 50³ = 125000 cm³.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 230,
    "question": "If the diameter of a hemisphere is 63 cm, then what is the volume of hemisphere?",
    "options": [
      "61324.5 cm³",
      "65488.5 cm³",
      "72654.5 cm³",
      "69246.5 cm³"
    ],
    "correct": 1,
    "answer": "65488.5 cm³",
    "solution": "Radius = 63/2 = 31.5 cm.\nVolume of hemisphere = (2/3)πr³.\n= (2/3) × (22/7) × 31.5³ = (44/21) × 31255.875.\n= 65488.5 cm³.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 231,
    "question": "Find the height of the triangle whose base is 5/7th of its height and whose area is 18.207 cm².",
    "options": [
      "14.7 cm",
      "7.14 cm",
      "2.25 cm",
      "8 cm"
    ],
    "correct": 1,
    "answer": "7.14 cm",
    "solution": "Base = (5/7) × height.\nArea = (1/2) × (5h/7) × h = 5h²/14 = 18.207.\nh² = 18.207 × 14/5 = 50.9796.\nh ≈ 7.14 cm.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "The difference between the length of two parallel sides of a trapezium is 12 cm. The perpendicular distance between these two parallel sides is 60 cm. If the area of the trapezium is 1380 cm² then find the length of each of the parallel sides (in cm).",
    "options": [
      "27, 15",
      "31, 19",
      "29, 17",
      "24, 12"
    ],
    "correct": 2,
    "answer": "29, 17",
    "solution": "Let the parallel sides be x and y, with x − y = 12.\nArea = (1/2)(x + y) × 60 = 1380, so x + y = 46.\nAdding: 2x = 58, x = 29.\ny = 46 − 29 = 17. Sides are 29 cm and 17 cm.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 233,
    "question": "What is the total surface area of a pyramid whose base is a square with side 8 cm and height of the pyramid is 3 cm?",
    "options": [
      "169 cm²",
      "121 cm²",
      "144 cm²",
      "184 cm²"
    ],
    "correct": 2,
    "answer": "144 cm²",
    "solution": "Square base side 8 cm, height 3 cm.\nSlant height = √(4² + 3²) = 5 cm (4 = half the side).\nLateral area = (1/2) × perimeter × slant = (1/2) × 32 × 5 = 80.\nTSA = 80 + base 64 = 144 cm².",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 234,
    "question": "The breadth 'b' of a room is twice its height and half of its length. Find the length of the longest diagonal of the room.",
    "options": [
      "√20b/2",
      "b/2",
      "√21b/2",
      "√19b/2"
    ],
    "correct": 2,
    "answer": "√21b/2",
    "solution": "b = 2h = l/2, so l = 2b and h = b/2.\nDiagonal = √(l² + b² + h²) = √(4b² + b² + b²/4).\n= √(21b²/4).\n= (√21 × b)/2.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "What is the volume of the largest sphere that can be carved out of a wooden cube of sides 21 cm? (π = 22/7)",
    "options": [
      "3851 cm³",
      "6858 cm³",
      "4851 cm³",
      "5821 cm³"
    ],
    "correct": 2,
    "answer": "4851 cm³",
    "solution": "Largest sphere from a 21 cm cube has diameter 21 cm.\nr = 21/2 cm.\nVolume = (4/3) × (22/7) × (21/2)³ = 4851 cm³.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 236,
    "question": "If radius of a sphere is decreased by 48%, then by what percent does its surface area decrease?",
    "options": [
      "82.91%",
      "72.96%",
      "78.98%",
      "86.26%"
    ],
    "correct": 1,
    "answer": "72.96%",
    "solution": "Surface area ∝ r².\nNew radius = 0.52r, so new area = 0.52² = 0.2704 of the old.\nDecrease = 1 − 0.2704 = 0.7296.\nSo the surface area decreases by 72.96% (same as successive −48%, −48%).",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "A rectangular park is 120 m long and 104 m wide. A 1-m wide path runs along the boundary of the park, remaining completely inside the park area. Thus, the outside edges of the path run along the boundary wall of the park. The inside edges of the path are marked with a white line of negligible thickness. If it costs ₹2.50 to mark each metre with the white line, then how much would it cost (in ₹) to fully mark the inside edges of the path?",
    "options": [
      "1090",
      "1080",
      "1120",
      "1100"
    ],
    "correct": 3,
    "answer": "1100",
    "solution": "The inner edges of the 1 m path form a rectangle 118 m × 102 m.\nPerimeter = 2(118 + 102) = 440 m.\nCost = 440 × 2.5 = Rs 1100.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "A hemispherical bowl of internal radius 18 cm is full of liquid. This liquid is to be filled in cylindrical bottles each of radius 3 cm and height 6 cm. How many bottles are required to empty the bowl?",
    "options": [
      "72",
      "70",
      "68",
      "66"
    ],
    "correct": 0,
    "answer": "72",
    "solution": "Bowl volume = (2/3)π × 18³ = 3888π.\nOne bottle = π × 3² × 6 = 54π.\nNumber of bottles = 3888/54 = 72.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "A prism and a pyramid have the same base and the same height. Find the ratio of the volumes of the prism and the pyramid.",
    "options": [
      "2 : 3",
      "3 : 1",
      "1 : 3",
      "3 : 2"
    ],
    "correct": 1,
    "answer": "3 : 1",
    "solution": "Prism volume = base area × height.\nPyramid volume = (1/3) × base area × height.\nSame base and height, so ratio = 1 : 1/3 = 3 : 1.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 240,
    "question": "What is the volume of a cylinder if the radius of the cylinder is 10 cm and the height is 20 cm? (Take π = 3.14)",
    "options": [
      "6280 cm³",
      "5306 cm³",
      "6260 cm³",
      "5280 cm³"
    ],
    "correct": 0,
    "answer": "6280 cm³",
    "solution": "Volume of cylinder = πr²h.\nr = 10 cm, h = 20 cm.\nV = 3.14 × 100 × 20 = 6280 cm³.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 241,
    "question": "In a trapezium ABCD, AB, and DC are parallel to each other with a perpendicular distance of 8 m between them. Also, (AD) = (BC) = 10 m, and (AB) = 15 m < (DC). What is the perimeter (in m) of the trapezium ABCD?",
    "options": [
      "50",
      "66",
      "62",
      "58"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "Drop perpendiculars from A and B onto DC at P and Q; height = 8 m.\nIn right △APD: DP = √(10² − 8²) = √36 = 6 m; similarly QC = 6 m.\nDC = 6 + 15 + 6 = 27 m.\nPerimeter = 15 + 10 + 27 + 10 = 62 m.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 242,
    "question": "A pyramid has an equilateral triangle as its base, of which each side is 8 cm. Its slant edge is 24 cm. The whole surface area of the pyramid (in cm²) is:",
    "options": [
      "(16√3 + 24√35)",
      "(12√3 + 24√35)",
      "(24√3 + 36√35)",
      "(16√3 + 48√35)"
    ],
    "correct": 3,
    "answer": "(16√3 + 48√35)",
    "solution": "Base is an equilateral triangle of side 8 cm; lateral edge 24 cm.\nBase area = (√3/4) × 64 = 16√3.\nSlant height of each face = √(24² − 4²) = √560 = 4√35.\nLateral area = (1/2) × 24 × 4√35 = 48√35.\nTSA = 16√3 + 48√35.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 243,
    "question": "If the curved surface area of a cylinder is 126π cm² and its height is 14 cm, what is the volume of the cylinder?",
    "options": [
      "283 1/2 π cm³",
      "137 1/2 π cm³",
      "128 1/2 π cm³",
      "125 1/2 π cm³"
    ],
    "correct": 0,
    "answer": "283 1/2 π cm³",
    "solution": "CSA = 2πrh = 126π with h = 14.\n28r = 126, so r = 9/2 cm.\nVolume = πr²h = π × (81/4) × 14 = (567/2)π.\n= 283 1/2 π cm³.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "The ratio of the length, width, and height of a closed cuboid is given as 6 : 3 : 2. The total surface area of this cuboid is given as 1800 cm². Find the volume (in cm³) of this cuboid.",
    "options": [
      "4650",
      "4800",
      "4500",
      "4200"
    ],
    "correct": 2,
    "answer": "4500",
    "solution": "Let sides be 6x, 3x, 2x.\nTSA = 2(18x² + 6x² + 12x²) = 72x² = 1800.\nx² = 25, x = 5, so sides are 30, 15, 10.\nVolume = 30 × 15 × 10 = 4500 cm³.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 245,
    "question": "A solid cube, whose each edge is of length 48 cm, is melted. Identical solid cubes, each of volume 64 cm³, are made out of this molten cube, without any wastage. How many such small cubes are obtained?",
    "options": [
      "1728",
      "1718",
      "1748",
      "1738"
    ],
    "correct": 0,
    "answer": "1728",
    "solution": "Big cube volume = 48³ = 110592 cm³.\nEach small cube = 64 cm³ (side 4 cm).\nNumber = 110592/64 = 1728.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 246,
    "question": "The volume of a sphere of radius 4.2 cm is: Use π = 22/7",
    "options": [
      "278.234 cm³",
      "312.725 cm³",
      "297.824 cm³",
      "310.464 cm³"
    ],
    "correct": 3,
    "answer": "310.464 cm³",
    "solution": "Volume of sphere = (4/3)πr³ with r = 4.2 cm.\n4.2³ = 74.088.\nV = (4/3) × (22/7) × 74.088 = 310.464 cm³.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "The volume of a cone with a height equal to the radius, and a slant height of 5 cm is:",
    "options": [
      "125π/(12√2) cm³",
      "125π/(6√3) cm³",
      "125π/(12√2) cm³",
      "125π/(6√2) cm³"
    ],
    "correct": 3,
    "answer": "125π/(6√2) cm³",
    "solution": "Height = radius = x, slant height = 5.\n√(x² + x²) = 5, so x = 5/√2.\nVolume = (1/3)πx²·x = (1/3)π × (25/2) × (5/√2).\n= 125π/(6√2) cm³.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 248,
    "question": "The volume of a cone is 73920 cm³. If the height of the cone is 160cm, then find the diameter of its base.",
    "options": [
      "21 cm",
      "40 cm",
      "22 cm",
      "42 cm"
    ],
    "correct": 3,
    "answer": "42 cm",
    "solution": "Volume = (1/3)πr²h = 73920, h = 160.\nr² = 73920 × 3 × 7/(22 × 160) = 441.\nr = 21 cm.\nDiameter = 42 cm.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 249,
    "question": "If the total surface area of a cube is 24 square units, then what is the volume of the cube?",
    "options": [
      "8 cu. units",
      "16 cu. units",
      "10 cu. units",
      "4 cu. units"
    ],
    "correct": 0,
    "answer": "8 cu. units",
    "solution": "TSA = 6a² = 24, so a² = 4.\na = 2 units.\nVolume = a³ = 8 cubic units.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 250,
    "question": "Ranu carries water to school in a cylindrical flask with a diameter of 12 cm and a height of 21 cm. Determine the amount of water that she can carry in the flask. (Use π = 22/7)",
    "options": [
      "2372 cm³",
      "2370 cm³",
      "2376 cm³",
      "2374 cm³"
    ],
    "correct": 2,
    "answer": "2376 cm³",
    "solution": "Radius = 12/2 = 6 cm, height = 21 cm.\nWater held = volume of cylinder = πr²h.\n= (22/7) × 36 × 21 = 2376 cm³.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 251,
    "question": "A conical tent of height 10m and base diameter 48m was erected by a company in a park. Find the curved surface area of the tent (in m²).",
    "options": [
      "576π",
      "1248π",
      "1152π",
      "624π"
    ],
    "correct": 3,
    "answer": "624π",
    "solution": "Radius = 48/2 = 24 m, height = 10 m.\nSlant height l = √(24² + 10²) = √676 = 26 m.\nCSA = πrl = π × 24 × 26 = 624π m².",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 252,
    "question": "The ratio of the length of each equal side and the third side of an isosceles triangle is 3 : 5. If the area of the triangle is 30√11 cm², then the length of the third side (in cm) is:",
    "options": [
      "10√6",
      "5√6",
      "13√6",
      "11√6"
    ],
    "correct": 0,
    "answer": "10√6",
    "solution": "Let equal sides be 3x and base 5x.\nHeight to base = √((3x)² − (5x/2)²) = √(11x²/4) = (x√11)/2.\nArea = (1/2) × 5x × (x√11)/2 = (5x²√11)/4 = 30√11.\nx² = 24, x = 2√6.\nThird side = 5x = 10√6 cm.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 253,
    "question": "The perimeter of an equilateral triangle is 48 cm. Find its area (in cm²)",
    "options": [
      "81√3",
      "8√3",
      "25√3",
      "64√3"
    ],
    "correct": 3,
    "answer": "64√3",
    "solution": "Side = 48/3 = 16 cm.\nArea = (√3/4) × side².\n= (√3/4) × 256 = 64√3 cm².",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "What is the volume of a cube if the perimeter of one face of the cube is 40 cm?",
    "options": [
      "1000 cm³",
      "820 cm³",
      "600 cm³",
      "800 cm³"
    ],
    "correct": 0,
    "answer": "1000 cm³",
    "solution": "Perimeter of one face = 4a = 40, so a = 10 cm.\nVolume = a³ = 1000 cm³.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "A spherical ball of lead, 3 cm in diameter, is melted and recast into three spherical balls. The diameters of two of these balls are 3/2 cm and 2 cm, respectively. Find the diameter of the third ball.",
    "options": [
      "2.1 cm",
      "3.3 cm",
      "3 cm",
      "2.5 cm"
    ],
    "correct": 3,
    "answer": "2.5 cm",
    "solution": "Melting conserves volume, so the cubes of the diameters add up.\n3³ = (3/2)³ + 2³ + d³.\n27 = 3.375 + 8 + d³, so d³ = 15.625 = 125/8.\nd = 5/2 = 2.5 cm.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 256,
    "question": "A solid cone with curved surface area twice its base area has slant height of 6√3 cm. Its height is :",
    "options": [
      "9√2 cm",
      "9 cm",
      "6 cm",
      "3√6 cm"
    ],
    "correct": 1,
    "answer": "9 cm",
    "solution": "CSA = 2 × base area: πrl = 2πr², so l = 2r.\nSlant height l = 6√3, so r = 3√3.\nh² = l² − r² = 108 − 27 = 81.\nh = 9 cm.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 257,
    "question": "Find the total surface area (in cm²) of a cuboid having dimensions 5 cm, 7 cm and 11cm.",
    "options": [
      "385",
      "334",
      "343",
      "167"
    ],
    "correct": 1,
    "answer": "334",
    "solution": "Cuboid 5 × 7 × 11.\nTSA = 2(lb + bh + hl) = 2(35 + 77 + 55).\n= 2 × 167 = 334 cm².",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "Three cubes with sides in the ratio of 3 : 4 : 5 are melted to form a single cube whose diagonal is 18√3 cm. The sides of the three cubes are:",
    "options": [
      "21 cm, 28 cm and 35 cm",
      "9 cm, 12 cm and 15 cm",
      "18 cm, 24 cm and 30 cm",
      "12 cm, 16 cm and 20 cm"
    ],
    "correct": 1,
    "answer": "9 cm, 12 cm and 15 cm",
    "solution": "Let the cube sides be 3x, 4x, 5x.\nNew cube volume = 27x³ + 64x³ + 125x³ = 216x³, so its side = 6x.\nDiagonal = √3 × side = 18√3, so side = 18 = 6x.\nx = 3, sides are 9, 12 and 15 cm.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 259,
    "question": "If the surface area of a cube is 5046 cm², then the volume of the cube is:",
    "options": [
      "26189 cm³",
      "25145 cm³",
      "22812 cm³",
      "24389 cm³"
    ],
    "correct": 3,
    "answer": "24389 cm³",
    "solution": "6a² = 5046, so a² = 841.\na = 29 cm.\nVolume = 29³ = 24389 cm³.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 260,
    "question": "The lateral area of a cylinder is 3168 cm² and its height is 48 cm. Find the volume.",
    "options": [
      "5244 cm³",
      "5544 cm³",
      "5644 cm³",
      "16632 cm³"
    ],
    "correct": 3,
    "answer": "16632 cm³",
    "solution": "CSA = 2πrh = 3168 with h = 48.\nr = 3168 × 7/(2 × 22 × 48) = 10.5 cm.\nVolume = (22/7) × 10.5 × 10.5 × 48 = 16632 cm³.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 261,
    "question": "The slant height of a cone is 10 cm, and the radius is 6 cm. What is the total surface area of the cone? Take π = 3.14",
    "options": [
      "292.4 cm²",
      "312.2 cm²",
      "305.4 cm²",
      "301.44 cm²"
    ],
    "correct": 3,
    "answer": "301.44 cm²",
    "solution": "TSA of cone = πr(r + l).\nr = 6, l = 10.\nTSA = 3.14 × 6 × 16 = 301.44 cm².",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "A cone and a cylinder with equal radii have equal volumes. The ratio of their heights is :",
    "options": [
      "2 : 3",
      "3 : 4",
      "1 : 2",
      "3 : 1"
    ],
    "correct": 3,
    "answer": "3 : 1",
    "solution": "Equal radii and equal volumes.\n(1/3)πr²h₁ = πr²h₂.\nh₁/h₂ = 3.\nh₁ : h₂ = 3 : 1.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "A conical tent has a radius of 7 m and a vertical height of 24 m. How many full bags of rice can be emptied in it if the space occupied by the rice in each bag is 2 m³?",
    "options": [
      "566",
      "616",
      "716",
      "650"
    ],
    "correct": 1,
    "answer": "616",
    "solution": "Tent volume = (1/3)πr²h with r = 7, h = 24.\n= (1/3) × (22/7) × 49 × 24 = 1232 m³.\nEach bag holds 2 m³.\nNumber of bags = 1232/2 = 616.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 264,
    "question": "The width of a rectangle is 2 m less than its length. If the perimeter of the rectangle is 68 m, then what is the length (in metres) of the rectangle?",
    "options": [
      "20",
      "18",
      "16",
      "17"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Let length = L, width = L − 2.\nPerimeter 2(L + L − 2) = 68, so 2L − 2 = 34.\nL = 18 m (width 16 m).",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 265,
    "question": "The length, breadth and height of a cuboid are in the ratio 1 : 2 : 3. The length, breadth and height of the cuboid are increased by 200%, 300% and 300%, respectively. Then, compared to the original volume, the increase in the volume of the cuboid will be:",
    "options": [
      "47 times",
      "26 times",
      "17 times",
      "15 times"
    ],
    "correct": 0,
    "answer": "47 times",
    "solution": "Let dimensions be x, 2x, 3x; volume = 6x³.\nIncreases of 200%, 300%, 300% give 3x, 8x, 12x.\nNew volume = 288x³.\nIncrease = (288x³ − 6x³)/6x³ = 282/6 = 47 times.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 266,
    "question": "To have a surface area of 9π square units of a ball, what should be the diameter (in units) of the ball?",
    "options": [
      "2.5",
      "2",
      "1.5",
      "3"
    ],
    "correct": 2,
    "answer": "1.5",
    "solution": "Surface area 4πr² = 9π.\nr² = 9/4.\nr = 3/2 = 1.5 units.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 267,
    "question": "The perimeter of an isosceles triangle is 100 cm. If the base is 36 cm, then find its semi perimeter (in centimetres).",
    "options": [
      "64",
      "60",
      "45",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Semi-perimeter = perimeter/2.\nPerimeter = 100 cm.\ns = 100/2 = 50 cm (the base 36 cm is not needed).",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "The volume of a cuboid is twice that of a cube. If the dimensions of the cuboid are (8 m × 8 m × 16 m), the total surface area of the cube is:",
    "options": [
      "316 m²",
      "288 m²",
      "324 m²",
      "384 m²"
    ],
    "correct": 3,
    "answer": "384 m²",
    "solution": "Cuboid volume = 8 × 8 × 16 = 1024 m³.\nCube volume = 1024/2 = 512, so side = 8 m.\nTSA of cube = 6 × 8² = 384 m².",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 269,
    "question": "The radii of two cylinders are in the ratio 2 : 1 and their heights are in the ratio 5 : 2. The ratio of their volumes is:",
    "options": [
      "20 : 1",
      "15 : 1",
      "10 : 1",
      "5 : 1"
    ],
    "correct": 2,
    "answer": "10 : 1",
    "solution": "Volume ∝ r²h.\nRatio = (2² × 5) : (1² × 2).\n= 20 : 2 = 10 : 1.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 270,
    "question": "The length of a rectangular plot is thrice its breadth. If the area of the rectangular plot is 2700 m², then what is the breadth of the rectangular plot?",
    "options": [
      "20 m",
      "12 m",
      "30 m",
      "28 m"
    ],
    "correct": 2,
    "answer": "30 m",
    "solution": "Let breadth = x, length = 3x.\nArea = 3x² = 2700.\nx² = 900, so x = 30 m.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 271,
    "question": "A cube of side 5 cm, has been assembled using 125 cubes each of 1 cm edge. One cube is removed from the middle of each of the faces of the cube. What is the surface area (in cm²) of the remaining solid?",
    "options": [
      "155",
      "144",
      "150",
      "174"
    ],
    "correct": 3,
    "answer": "174",
    "solution": "Original surface area = 6 × 5² = 150 cm².\nRemoving a 1 cm cube from the middle of a face removes 1 cm² but exposes 5 new faces: net +4 cm².\nFor all 6 faces: +24 cm².\nNew surface area = 150 + 24 = 174 cm².",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 272,
    "question": "The radius and height of a right circular cone is increased by 25%. Find the increase in percentage of the volume of the cone (rounded off to 2 decimal places).",
    "options": [
      "95.31%",
      "94.51%",
      "93.51%",
      "94.31%"
    ],
    "correct": 0,
    "answer": "95.31%",
    "solution": "Volume ∝ r² × h = r × r × h.\nEach factor rises 25%, so volume becomes (5/4)³ = 125/64 times.\nIncrease = (125 − 64)/64 = 61/64.\n= 95.31%.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 273,
    "question": "The diameter of a hemispherical bowl is 21 cm. The volume of the bowl is equal to: (use π = 22/7)",
    "options": [
      "2,624.5 cm³",
      "2,524.5 cm³",
      "2,725.5 cm³",
      "2,425.5 cm³"
    ],
    "correct": 3,
    "answer": "2,425.5 cm³",
    "solution": "r = 21/2 cm.\nVolume of hemisphere = (2/3)πr³.\n= (2/3) × (22/7) × (21/2)³ = 2425.5 cm³.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "Aman wants to get his spherical overhead water tank having a diameter of 7 m, painted. If the cost of painting is Rs 13 per square meter, find the cost of painting Aman's spherical overhead water tank. (Use π = 22/7)",
    "options": [
      "Rs 1872",
      "Rs 1984",
      "Rs 2002",
      "Rs 1926"
    ],
    "correct": 2,
    "answer": "Rs 2002",
    "solution": "r = 7/2.\nSurface area = 4πr² = 4 × (22/7) × (49/4) = 154.\nCost = 154 × 13 = Rs 2002.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 275,
    "question": "If a right circular cone of height 24 cm has the circumference of its base 42π cm, then the volume of the cone is (use π = 22/7)",
    "options": [
      "15211 cm³",
      "11088 cm³",
      "12034 cm³",
      "21011 cm³"
    ],
    "correct": 1,
    "answer": "11088 cm³",
    "solution": "Base circumference 2πr = 42π, so r = 21 cm.\nVolume = (1/3)πr²h = (1/3) × (22/7) × 441 × 24.\n= 11088 cm³.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 276,
    "question": "If the height and slant height of a cone are 21 cm and 29 cm, respectively. Find its volume. (π = 22/7)",
    "options": [
      "8800 cm³",
      "8708 cm³",
      "8440 cm³",
      "8080 cm³"
    ],
    "correct": 0,
    "answer": "8800 cm³",
    "solution": "Height h = 21 cm, slant height l = 29 cm.\nr² = l² − h² = 841 − 441 = 400, so r = 20 cm.\nVolume = (1/3)πr²h = (1/3) × (22/7) × 400 × 21.\n= 8800 cm³.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 277,
    "question": "The sum of the radius of the base and the height of a cylinder is 42 m. If the total surface area of the cylinder is 6336 m², find the curved surface area of the cylinder, (correct to two places of decimals) (use π = 22/7).",
    "options": [
      "2157.43 m²",
      "2571.43 m²",
      "2715.43 m²",
      "2517.43 m²"
    ],
    "correct": 2,
    "answer": "2715.43 m²",
    "solution": "r + h = 42 m and TSA = 2πr(r + h) = 6336 m².\n2 × (22/7) × r × 42 = 6336, so 264r = 6336 and r = 24 m.\nh = 42 − 24 = 18 m.\nCSA = 2πrh = 2 × (22/7) × 24 × 18 = 19008/7 ≈ 2715.43 m².",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 278,
    "question": "The length of each side of an equilateral triangle is 22 cm. Find the area (in cm²) of this triangle.",
    "options": [
      "121",
      "242√3",
      "121√3",
      "242"
    ],
    "correct": 2,
    "answer": "121√3",
    "solution": "Side of the equilateral triangle = 22 cm.\nArea = (√3/4) × side² = (√3/4) × 484.\n= 121√3 cm².",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 279,
    "question": "The perimeter of a parallelogram is 48 cm. If the height of the parallelogram is 6 cm and the length of the adjacent side is 8 cm. find its area.",
    "options": [
      "90 cm²",
      "80 cm²",
      "84 cm²",
      "96 cm²"
    ],
    "correct": 3,
    "answer": "96 cm²",
    "solution": "Perimeter = 2(base + adjacent side) = 48, so base + 8 = 24.\nBase = 16 cm.\nArea = base × height = 16 × 6 = 96 cm².",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 280,
    "question": "The length, breadth, and height of a room are 7 m, 5 m, and 3m, respectively. Find the cost of whitewashing the walls of the room and the ceiling at the rate of Rs. 16 per m²",
    "options": [
      "Rs.1,712",
      "Rs.1,742",
      "Rs.1,698",
      "Rs.1,684"
    ],
    "correct": 0,
    "answer": "Rs.1,712",
    "solution": "Room: l = 7 m, b = 5 m, h = 3 m.\nArea of four walls = 2(l + b) × h = 2 × 12 × 3 = 72 m².\nArea of ceiling = 7 × 5 = 35 m².\nTotal area = 72 + 35 = 107 m².\nCost = 107 × 16 = Rs. 1,712.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 281,
    "question": "The difference between the total surface area and the lateral surface area of a cube of side 12 cm is:",
    "options": [
      "235 cm²",
      "290 cm²",
      "288 cm²",
      "286 cm²"
    ],
    "correct": 2,
    "answer": "288 cm²",
    "solution": "TSA of a cube = 6a², lateral surface area = 4a².\nDifference = 6a² − 4a² = 2a².\nWith a = 12 cm: 2 × 144 = 288 cm².",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "Find the volume of the largest possible sphere circumscribed by a cube with an edge of 7 cm.",
    "options": [
      "179.67 cm³",
      "169.67 cm³",
      "189.67 cm³",
      "199.67 cm³"
    ],
    "correct": 0,
    "answer": "179.67 cm³",
    "solution": "The largest sphere that fits in a cube of edge 7 cm has diameter 7 cm.\nRadius = 3.5 cm.\nVolume = (4/3) × (22/7) × 3.5³ = (4/3) × (22/7) × 42.875.\n= 179.67 cm³.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 283,
    "question": "In an isosceles triangle, if the unequal side is 8 cm and equal side is 5 cm. then the area of the triangle is:",
    "options": [
      "12 cm²",
      "25 cm²",
      "6 cm²",
      "11 cm²"
    ],
    "correct": 0,
    "answer": "12 cm²",
    "solution": "Isosceles triangle: equal sides 5 cm, base 8 cm.\nThe altitude to the base bisects it, so each half is 4 cm.\nHeight = √(5² − 4²) = √9 = 3 cm.\nArea = (1/2) × 8 × 3 = 12 cm².",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 284,
    "question": "If the length and breadth of a cuboid are increased by 7% and 6%, respectively, then the percentage increase in its volume is:",
    "options": [
      "11.20%",
      "13.42%",
      "18.12%",
      "15.25%"
    ],
    "correct": 1,
    "answer": "13.42%",
    "solution": "Two successive percentage increases x% and y% give a net change of x + y + xy/100.\nHere x = 7 and y = 6.\nNet change = 7 + 6 + 42/100 = 13 + 0.42.\n= 13.42% increase.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 285,
    "question": "If a map of a city was drawn on a scale of 0.2 cm to a km, what area would represent a country if it has an area of 22500 km²?",
    "options": [
      "2500 cm²",
      "2250 cm²",
      "5625 cm²",
      "900 cm²"
    ],
    "correct": 3,
    "answer": "900 cm²",
    "solution": "Scale: 1 km on the ground = 0.2 cm on the map.\nSo 1 km² = (0.2 cm)² = 0.04 cm².\nMap area = 22500 × 0.04 = 900 cm².",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 286,
    "question": "The sides of the three cubes of metal are 15 cm, 18 cm, and 25 cm, respectively. Find the side (in cm) of the new cube formed by melting these cubes together.",
    "options": [
      "9∛388",
      "6∛388",
      "7∛388",
      "4∛388"
    ],
    "correct": 3,
    "answer": "4∛388",
    "solution": "The big cube's volume equals the sum of the three small cubes' volumes.\n15³ + 18³ + 25³ = 3375 + 5832 + 15625 = 24832 cm³.\nSide = ∛24832 = ∛(64 × 388).\n= 4∛388 cm.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 287,
    "question": "A shopkeeper usually makes one big besan laddoo (spherical in shape) with a radius of 9 cm. With the same laddoo, how many besan laddoos of radius 3 cm can be made? (Use π = 22/7)",
    "options": [
      "9",
      "18",
      "36",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "Number of small balls = volume of big ball ÷ volume of one small ball.\nBig radius = 9 cm, small radius = 3 cm.\nn = (4/3)π × 9³ ÷ (4/3)π × 3³ = (9/3)³.\n= 27.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 288,
    "question": "How many liters of water can a hemispherical tank of radius 2.1 m contain? (Take π = 22/7).",
    "options": [
      "18984",
      "19324",
      "18404",
      "19404"
    ],
    "correct": 3,
    "answer": "19404",
    "solution": "Radius of the hemispherical tank = 2.1 m.\nVolume = (2/3)πr³ = (2/3) × (22/7) × 9.261 = 19.404 m³.\n1 m³ = 1000 litres.\nCapacity = 19.404 × 1000 = 19404 litres.",
    "exam": "CHSL - 04 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 289,
    "question": "The area of a triangle is half the area of a square. The perimeter of the square is 172 cm. What is the area of the triangle (in cm²)?",
    "options": [
      "924.5",
      "1984",
      "1849",
      "992"
    ],
    "correct": 0,
    "answer": "924.5",
    "solution": "Perimeter of the square = 172 cm, so side = 172/4 = 43 cm.\nArea of the square = 43² = 1849 cm².\nArea of the triangle = half the square's area.\n= 1849/2 = 924.5 cm².",
    "exam": "CHSL - 04 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 290,
    "question": "The radius of the base of a right circular cone is 5 cm. Its slant height is 13 cm. What is its volume (in cm³, rounded off to 1 decimal place)? π = 22/7",
    "options": [
      "328.6",
      "323.4",
      "314.3",
      "340.5"
    ],
    "correct": 2,
    "answer": "314.3",
    "solution": "r = 5 cm, slant height l = 13 cm.\nh = √(l² − r²) = √(169 − 25) = √144 = 12 cm.\nVolume = (1/3) × (22/7) × 25 × 12 = 2200/7.\n≈ 314.3 cm³.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 291,
    "question": "The curved surface area of a cone whose base radius is 7 cm and slant height is 10 cm is:",
    "options": [
      "280 cm²",
      "250 cm²",
      "300 cm²",
      "220 cm²"
    ],
    "correct": 3,
    "answer": "220 cm²",
    "solution": "r = 7 cm, slant height l = 10 cm.\nCSA of cone = πrl = (22/7) × 7 × 10.\n= 220 cm².",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "The radius of a circle is 1.75 cm. What is the circumference of the circle? (π = 22/7)",
    "options": [
      "5.5 cm",
      "11 cm",
      "9.63 cm",
      "4.22 cm"
    ],
    "correct": 1,
    "answer": "11 cm",
    "solution": "Radius = 1.75 cm.\nCircumference = 2πr = 2 × (22/7) × 1.75.\n= 11 cm.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "The radii of two cylinders are in the ratio of 4 : 5 and their heights are in the ratio of 5 : 2. The ratio of their volume is:",
    "options": [
      "9 : 4",
      "2 : 1",
      "9 : 7",
      "8 : 5"
    ],
    "correct": 3,
    "answer": "8 : 5",
    "solution": "Volume of a cylinder = πr²h.\nr₁ : r₂ = 4 : 5 and h₁ : h₂ = 5 : 2.\nV₁ : V₂ = (4² × 5) : (5² × 2) = 80 : 50.\n= 8 : 5.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 294,
    "question": "The areas of the two triangles are in the ratio 4 : 3 and their heights are in the ratio 6 : 5. Find the ratio of their bases.",
    "options": [
      "5 : 6",
      "10 : 9",
      "6 : 5",
      "9 : 10"
    ],
    "correct": 1,
    "answer": "10 : 9",
    "solution": "Area of a triangle = (1/2) × base × height.\nAreas are in ratio 4 : 3 and heights in ratio 6 : 5.\n4/3 = (b₁ × 6)/(b₂ × 5).\nb₁/b₂ = (4/3) × (5/6) = 10/9.\nSo b₁ : b₂ = 10 : 9.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 295,
    "question": "The sides of a triangle are in the ratio 5 : 12 : 13 and its perimeter is 90 cm. Find its area (in cm²).",
    "options": [
      "150",
      "270",
      "30",
      "60"
    ],
    "correct": 1,
    "answer": "270",
    "solution": "Let the sides be 5x, 12x, 13x.\nPerimeter: 30x = 90, so x = 3; sides are 15, 36, 39 cm.\n15² + 36² = 225 + 1296 = 1521 = 39², so it is right-angled.\nArea = (1/2) × 15 × 36 = 270 cm².",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 296,
    "question": "The radii of the ends of a frustum of a solid right-circular cone 45 cm high are 28 cm and 7 cm if this frustum is melted and reconstructed into a solid right circular cylinder whose radius of base and height are in the ratio 3 : 5, find the curved surface area (in cm²) of this cylinder. [use π = 22/7]",
    "options": [
      "4580",
      "4610",
      "4640",
      "4620"
    ],
    "correct": 3,
    "answer": "4620",
    "solution": "Frustum: radii 7 cm and 28 cm, height 45 cm.\nVolume = (1/3)π × 45 × (7² + 28² + 7 × 28) = 15π × 1029.\nCylinder radius 3x, height 5x: volume = π × 9x² × 5x = 45πx³.\n45x³ = 15 × 1029, so x³ = 343 and x = 7.\nCylinder radius = 21 cm, height = 35 cm.\nCSA = 2πrh = 2 × (22/7) × 21 × 35 = 4620 cm².",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 297,
    "question": "What is the area of a triangle whose sides are of lengths 12 cm, 13 cm and 5 cm?",
    "options": [
      "30 cm²",
      "15 cm²",
      "40 cm²",
      "70 cm²"
    ],
    "correct": 0,
    "answer": "30 cm²",
    "solution": "Sides 12, 13 and 5 cm.\ns = (12 + 13 + 5)/2 = 15 cm.\nArea = √[15 × (15 − 5) × (15 − 12) × (15 − 13)] = √(15 × 10 × 3 × 2).\n= √900 = 30 cm².",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "A conical-shaped vessel has a radius of 21 cm and a slant height of 25 cm. If the curved part of the vessel is to be painted white, find the cost (in ₹) of painting at the rate of ₹1.5 per cm².",
    "options": [
      "2475",
      "1650",
      "825",
      "1250"
    ],
    "correct": 0,
    "answer": "2475",
    "solution": "r = 21 cm, slant height l = 25 cm.\nCSA = πrl = (22/7) × 21 × 25 = 1650 cm².\nCost at Rs 1.5 per cm² = 1650 × 1.5 = Rs 2475.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 299,
    "question": "Find the greatest possible length (in meters) that can be used to exactly measure the lengths 6 m, 5 m 25 cm, and 12 m 50 cm.",
    "options": [
      "0.25 m",
      "0.75 m",
      "0.90 m",
      "0.35 m"
    ],
    "correct": 0,
    "answer": "0.25 m",
    "solution": "Convert the lengths to cm: 600, 525 and 1250.\n600 = 2³ × 3 × 5², 525 = 3 × 5² × 7, 1250 = 2 × 5⁴.\nHCF = 5² = 25 cm.\nGreatest possible length = 25 cm = 0.25 m.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 300,
    "question": "What will be the difference between the total surface area and the curved surface area of a hemisphere having 4 cm diameter?",
    "options": [
      "5π cm²",
      "8π cm²",
      "4π cm²",
      "4.4π cm²"
    ],
    "correct": 2,
    "answer": "4π cm²",
    "solution": "Diameter 4 cm, so r = 2 cm.\nTSA of hemisphere = 3πr², CSA = 2πr².\nDifference = πr² = π × 4.\n= 4π cm².",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "The cost of painting the total surface area of a 30 m high solid right circular cylinder at the rate of ₹25 per m² is ₹18,425. What is the volume (in m³) of this cylinder [π = 22/7]?",
    "options": [
      "1145",
      "1210",
      "1155",
      "1122"
    ],
    "correct": 2,
    "answer": "1155",
    "solution": "Total area painted = cost ÷ rate = 18425 ÷ 25 = 737 m² (total surface area).\n2πr(r + h) = 737 with h = 30 m: 2 × (22/7) × r × (r + 30) = 737.\nr(r + 30) = 117.25, which gives r = 3.5 m (3.5 × 33.5 = 117.25).\nVolume = πr²h = (22/7) × 12.25 × 30.\n= 1155 m³.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 302,
    "question": "The volume of a right circular cone having a base diameter of 14 cm is 196π cm³. Find the perpendicular height of this cone",
    "options": [
      "10 cm",
      "12 cm",
      "14 cm",
      "8 cm"
    ],
    "correct": 1,
    "answer": "12 cm",
    "solution": "Diameter 14 cm, so r = 7 cm.\nVolume = (1/3)πr²h = 196π.\n(1/3) × 49 × h = 196, so h = 196 × 3/49.\n= 12 cm.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 303,
    "question": "The total surface area of a square-based right pyramid is 1536 m², of which 37.5% is the area of the base of the pyramid. What is the volume (in m³) of this pyramid?",
    "options": [
      "3048",
      "3072",
      "3144",
      "31058"
    ],
    "correct": 1,
    "answer": "3072",
    "solution": "Base area = 37.5% of 1536 = (3/8) × 1536 = 576, so base side a = 24.\nLateral area = 1536 − 576 = 960.\nLateral area = (1/2) × 4a × l = 2 × 24 × l = 960, so slant height l = 20.\nHeight = √(l² − (a/2)²) = √(400 − 144) = 16.\nVolume = (1/3) × 576 × 16 = 3072.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 304,
    "question": "The volume of a sphere is given by 130977 cm³. Its surface area (in cm²) is:",
    "options": [
      "16847",
      "12474",
      "17424",
      "14274"
    ],
    "correct": 1,
    "answer": "12474",
    "solution": "(4/3) × (22/7) × r³ = 130977.\nr³ = 130977 × 21/88 = 31255.875, so r = 31.5 cm.\nSurface area = 4πr² = 4 × (22/7) × 31.5 × 31.5.\n= 12474 cm².",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 305,
    "question": "Find the total surface area of a sphere whose volume is (256/3)π cm³",
    "options": [
      "48π cm²",
      "64π cm²",
      "38π cm²",
      "56π cm²"
    ],
    "correct": 1,
    "answer": "64π cm²",
    "solution": "Volume = (4/3)πr³ = (256/3)π.\nr³ = 64, so r = 4 cm.\nSurface area = 4πr² = 4π × 16.\n= 64π cm².",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 306,
    "question": "If the radius of a hemispherical balloon increases from 4 cm to 7 cm as air is pumped into it, find the ratio of the surface area of the new balloon to its original.",
    "options": [
      "16 : 21",
      "49 : 16",
      "20 : 49",
      "231 : 12"
    ],
    "correct": 1,
    "answer": "49 : 16",
    "solution": "A hemispherical balloon has only a curved surface: area = 2πr², so area ∝ r².\nRadius changes from 4 cm to 7 cm.\nNew : original = 7² : 4².\n= 49 : 16.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 307,
    "question": "If the volume of a sphere is 38808 cm³, then its surface area is:",
    "options": [
      "5554 cm²",
      "5574 cm²",
      "5564 cm²",
      "5544 cm²"
    ],
    "correct": 3,
    "answer": "5544 cm²",
    "solution": "(4/3) × (22/7) × r³ = 38808.\nr³ = 38808 × 21/88 = 9261, so r = 21 cm.\nSurface area = 4 × (22/7) × 21 × 21.\n= 5544 cm².",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 308,
    "question": "The area of a rhombus having one side measuring 17 cm and one diagonal measuring 16 cm is:",
    "options": [
      "280 cm²",
      "180 cm²",
      "240 cm²",
      "210 cm²"
    ],
    "correct": 2,
    "answer": "240 cm²",
    "solution": "Rhombus side 17 cm, diagonal AC = 16 cm.\nDiagonals bisect at right angles, so AO = 8 cm.\nOD = √(17² − 8²) = √(289 − 64) = √225 = 15 cm, so BD = 30 cm.\nArea = (1/2) × 16 × 30 = 240 cm².",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 309,
    "question": "If the diameter of a sphere is reduced to its half, then the volume would be:",
    "options": [
      "increased by 1/4 of the former volume",
      "reduced by 1/4 of the former volume",
      "increased by 1/8 of the former volume",
      "reduced by 1/8 of the former volume"
    ],
    "correct": 3,
    "answer": "reduced by 1/8 of the former volume",
    "solution": "Volume of a sphere = πd³/6, so volume ∝ d³.\nIf the diameter is halved, new volume = (1/2)³ = 1/8 of the former volume.\nNo option is exact: the volume becomes 1/8 of the former (a decrease of 7/8); option 4 is the intended reading.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 310,
    "question": "A cylindrical metallic rod of diameter 2 cm and length 45 cm is melted and converted into wire of uniform thickness and length 5 m. The diameter of the wire is:",
    "options": [
      "3 mm",
      "2 mm",
      "6 mm",
      "5 mm"
    ],
    "correct": 2,
    "answer": "6 mm",
    "solution": "Rod: radius 1 cm, height 45 cm. Wire length = 5 m = 500 cm, radius x.\nVolumes are equal: π × 1² × 45 = π × x² × 500.\nx² = 45/500 = 9/100, so x = 0.3 cm = 3 mm.\nDiameter = 2 × 3 = 6 mm.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 311,
    "question": "If the base radius and the height of a right circular cone are increased by 10%, then the percentage increase in the volume is:",
    "options": [
      "30.2%",
      "22.1%",
      "33.1%",
      "20.2%"
    ],
    "correct": 2,
    "answer": "33.1%",
    "solution": "Volume of a cone ∝ r²h.\nIf r and h each rise by 10%, the new volume = 1.1² × 1.1 = 1.331 times the old.\nIncrease = 1.331 − 1 = 0.331.\n= 33.1%.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 312,
    "question": "The diameter of a hemisphere is equal to the diagonal of a rectangle of length 4 cm and breadth 3 cm. Find the total surface area (in cm²) of the hemisphere.",
    "options": [
      "25π",
      "75π/4",
      "50π/4",
      "25π/4"
    ],
    "correct": 1,
    "answer": "75π/4",
    "solution": "Diagonal of the 4 cm × 3 cm rectangle = √(16 + 9) = 5 cm.\nThis diagonal is the hemisphere's diameter, so r = 5/2 cm.\nTSA of hemisphere = 3πr² = 3π × 25/4.\n= 75π/4 cm².",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 313,
    "question": "The area of a rectangular field is 480 m². If the length is 20% more than the breadth, then the length of the rectangular field is",
    "options": [
      "30 m",
      "20 m",
      "24 m",
      "27 m"
    ],
    "correct": 2,
    "answer": "24 m",
    "solution": "Let breadth = b; length = 1.2b (20% more).\n1.2b × b = 480, so b² = 400 and b = 20 m.\nLength = 1.2 × 20 = 24 m.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 314,
    "question": "Some medicine in liquid form is prepared in a hemispherical container of diameter 36 cm. When the container is full of medicine, the medicine is transferred to small cylindrical bottles of diameter 6 cm and height 6 cm. How many bottles are required to empty the container?",
    "options": [
      "76",
      "72",
      "70",
      "75"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "Hemisphere radius = 36/2 = 18 cm; bottle radius = 3 cm, height 6 cm.\nVolume of hemisphere = (2/3)π × 18³ = 3888π.\nVolume of one bottle = π × 3² × 6 = 54π.\nNumber of bottles = 3888/54 = 72.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 315,
    "question": "The heights of two cones are in the ratio 7 : 5 and their diameters are in the ratio 10 : 21. What is the ratio of their volumes? (Where π = 22/7)",
    "options": [
      "26 : 47",
      "14 : 19",
      "20 : 63",
      "17 : 21"
    ],
    "correct": 2,
    "answer": "20 : 63",
    "solution": "Volume of a cone = (1/3)πr²h, so V₁/V₂ = (d₁/d₂)² × (h₁/h₂).\nd₁ : d₂ = 10 : 21 and h₁ : h₂ = 7 : 5.\nV₁/V₂ = (100/441) × (7/5) = 700/2205.\n= 20 : 63.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 316,
    "question": "A sphere and another solid hemisphere have the same surface area. The ratio of their volumes is:",
    "options": [
      "2√3 : 8",
      "3√3 : 8",
      "3√3 : 4",
      "√3 : 4"
    ],
    "correct": 2,
    "answer": "3√3 : 4",
    "solution": "Sphere radius R, hemisphere radius r; equal surface areas: 4πR² = 3πr².\nR/r = √3/2.\nVolume ratio = (4/3)πR³ ÷ (2/3)πr³ = 2(R/r)³.\n= 2 × 3√3/8 = 3√3/4, i.e. 3√3 : 4.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 317,
    "question": "The curved surface area of a solid cylinder of height 15 cm is 660 cm². What is the volume (in cm³) of the cylinder? (Take π = 22/7)",
    "options": [
      "2060",
      "2540",
      "2310",
      "3210"
    ],
    "correct": 2,
    "answer": "2310",
    "solution": "CSA = 2πrh = 660 with h = 15 cm.\n2 × (22/7) × r × 15 = 660, so r = 7 cm.\nVolume = πr²h = (22/7) × 49 × 15.\n= 2310 cm³.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 318,
    "question": "The total surface area of a cone whose radius is 3 cm and height is 4 cm is:",
    "options": [
      "425/7 cm²",
      "501/9 cm²",
      "475/8 cm²",
      "528/7 cm²"
    ],
    "correct": 3,
    "answer": "528/7 cm²",
    "solution": "r = 3 cm, h = 4 cm.\nSlant height l = √(9 + 16) = 5 cm.\nTSA = πr(r + l) = (22/7) × 3 × 8.\n= 528/7 cm².",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "The total surface area of a solid hemisphere is 4158 cm². Find its volume (in cm³).",
    "options": [
      "462",
      "9702",
      "1848",
      "19404"
    ],
    "correct": 3,
    "answer": "19404",
    "solution": "TSA of solid hemisphere = 3πr² = 4158.\n3 × (22/7) × r² = 4158, so r² = 4158 × 7/66 = 441 and r = 21 cm.\nVolume = (2/3)πr³ = (2/3) × (22/7) × 9261.\n= 19404 cm³.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 320,
    "question": "Two metallic balls P and Q are such that the diameter of P is four times the diameter of Q. What is the ratio between the volumes of P and Q?",
    "options": [
      "32 : 1",
      "16 : 1",
      "8 : 1",
      "64 : 1"
    ],
    "correct": 3,
    "answer": "64 : 1",
    "solution": "Volume of a sphere = πd³/6, so volume ∝ d³.\nDiameter of P = 4 × diameter of Q.\nVolume of P : volume of Q = 4³ : 1.\n= 64 : 1.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 321,
    "question": "What will be the area of a plot of quadrilateral shape, one of whose diagonals is 20 m and lengths of the perpendiculars from the opposite vertices on it are 12 m and 18 m, respectively?",
    "options": [
      "400 m²",
      "250 m²",
      "200 m²",
      "300 m²"
    ],
    "correct": 3,
    "answer": "300 m²",
    "solution": "Diagonal = 20 m; perpendiculars from the opposite vertices = 12 m and 18 m.\nArea of quadrilateral = (1/2) × diagonal × (sum of perpendiculars).\n= (1/2) × 20 × (12 + 18) = 300 m².",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 322,
    "question": "The radius of a metallic spherical ball is 3 cm. If the metallic ball is melted and recast into x number of hemispheres of radius equal to half the radius of the metallic spherical ball, then find the value of x.",
    "options": [
      "15",
      "14",
      "16",
      "13"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "Sphere radius = 3 cm; each hemisphere radius = 3/2 cm.\n(4/3)π × 3³ = x × (2/3)π × (3/2)³.\n2 × 27 = x × 27/8.\nx = 16.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 323,
    "question": "If the slant height of a cone is 29 cm and its height is 20 cm, find the ratio between the magnitudes of the total surface area and the volume.",
    "options": [
      "5 : 14",
      "7 : 15",
      "3 : 7",
      "3 : 14"
    ],
    "correct": 0,
    "answer": "5 : 14",
    "solution": "l = 29 cm, h = 20 cm, so r = √(841 − 400) = √441 = 21 cm.\nTSA = πr(l + r) = π × 21 × 50 = 1050π.\nVolume = (1/3)π × 441 × 20 = 2940π.\nRatio (numerically) = 1050 : 2940 = 5 : 14.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 324,
    "question": "What is the number of balls of diameter 4 cm that fall from a solid metal sphere of diameter 32 cm?",
    "options": [
      "256",
      "64",
      "512",
      "1024"
    ],
    "correct": 2,
    "answer": "512",
    "solution": "Sphere radius = 32/2 = 16 cm; ball radius = 4/2 = 2 cm.\nNumber of balls = (16/2)³ (volumes ∝ r³).\n= 8³ = 512.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 325,
    "question": "A hollow cylindrical tube made of plastic is 3 cm thick. If the external diameter is 20 cm and length of the tube is 49 cm, find the volume of the plastic.",
    "options": [
      "7238 cm³",
      "7644 cm³",
      "7546 cm³",
      "7854 cm³"
    ],
    "correct": 3,
    "answer": "7854 cm³",
    "solution": "External radius R = 20/2 = 10 cm; thickness 3 cm, so internal radius r = 7 cm.\nVolume of hollow cylinder = πh(R² − r²) = (22/7) × 49 × (100 − 49).\n= 22 × 7 × 51 = 7854 cm³.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 326,
    "question": "A cylinder has some water in it at a height of 16 cm. If a sphere of radius 9 cm is put into it, then find the rise in the height of the water if the radius of the cylinder is 12 cm.",
    "options": [
      "8 cm",
      "6 cm",
      "8.75 cm",
      "6.75 cm"
    ],
    "correct": 3,
    "answer": "6.75 cm",
    "solution": "Sphere radius 9 cm is dropped into a cylinder of radius 12 cm; let the water rise by H.\nVolume of sphere = volume of water displaced: (4/3)π × 9³ = π × 12² × H.\n972 = 144H.\nH = 6.75 cm.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 327,
    "question": "A right square pyramid having lateral surface area is 624 cm². If the length of the diagonal of the square is 24√2, then the volume of the pyramid is:",
    "options": [
      "1150 cm³",
      "780 cm³",
      "1083 cm³",
      "960 cm³"
    ],
    "correct": 3,
    "answer": "960 cm³",
    "solution": "Diagonal of the square base = a√2 = 24√2, so a = 24 cm.\nLateral surface area = (1/2) × 4a × l = 2 × 24 × l = 624, so slant height l = 13 cm.\nHeight = √(13² − 12²) = √25 = 5 cm.\nVolume = (1/3) × 24² × 5 = 960 cm³.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 328,
    "question": "The sides of a rectangle are in the ratio of 3 : 8 and its area is 1944 cm². What is its perimeter?",
    "options": [
      "189 cm",
      "208 cm",
      "198 cm",
      "308 cm"
    ],
    "correct": 2,
    "answer": "198 cm",
    "solution": "Let the sides be 8x and 3x.\n8x × 3x = 1944, so x² = 81 and x = 9.\nPerimeter = 2(8x + 3x) = 22x = 22 × 9.\n= 198 cm.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 329,
    "question": "The area of an equilateral triangle is 4√3 cm². Find the side (in cm) of the triangle.",
    "options": [
      "2",
      "4",
      "√3",
      "2√3"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Area of an equilateral triangle = (√3/4) × side².\n(√3/4) × side² = 4√3, so side² = 16.\nSide = 4 cm.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "The length and breadth of the floor of a rectangular hall are 126 feet and 90 feet, respectively. What will be the area (in square feet) of each of the largest identical square tiles that can be used to tile this floor in a way that no part of the floor remains uncovered?",
    "options": [
      "484",
      "256",
      "324",
      "196"
    ],
    "correct": 2,
    "answer": "324",
    "solution": "Side of the largest square tile = HCF of 126 and 90.\n126 = 2 × 3² × 7, 90 = 2 × 3² × 5, so HCF = 18 feet.\nArea of each tile = 18 × 18 = 324 sq feet.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 331,
    "question": "Find the area of a rhombus if the perimeter of the rhombus is 52 cm, and one of its diagonals is 10 cm long.",
    "options": [
      "120 cm²",
      "164 cm²",
      "160 cm²",
      "144 cm²"
    ],
    "correct": 0,
    "answer": "120 cm²",
    "solution": "Perimeter 52 cm, so each side = 13 cm.\nDiagonals bisect at right angles: half of the given diagonal = 5 cm.\nOther half-diagonal = √(13² − 5²) = 12 cm, so the other diagonal = 24 cm.\nArea = (1/2) × 10 × 24 = 120 cm².",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 332,
    "question": "A solid sphere made of wax of radius 12 cm is melted and cast into solid hemispheres of radius 4 cm each. Find the number of such solid hemispheres.",
    "options": [
      "54",
      "27",
      "14",
      "28"
    ],
    "correct": 0,
    "answer": "54",
    "solution": "Sphere radius R = 12 cm; hemisphere radius r = 4 cm.\n(4/3)πR³ = N × (2/3)πr³.\nN = 2 × (12/4)³ = 2 × 27.\n= 54.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 333,
    "question": "The curved surface area (CSA) and the total surface area (TSA) of a hemisphere whose radius is 7 cm are:",
    "options": [
      "CSA - 350 cm²; TSA - 500 cm²",
      "CSA - 320 cm²; TSA - 480 cm²",
      "CSA - 412 cm²; TSA - 544 cm²",
      "CSA - 308 cm²; TSA - 462 cm²"
    ],
    "correct": 3,
    "answer": "CSA - 308 cm²; TSA - 462 cm²",
    "solution": "Radius of hemisphere r = 7 cm, so r² = 49.\nCSA of hemisphere = 2πr² = 2 × (22/7) × 49 = 308 cm².\nTSA of hemisphere = 3πr² = 3 × (22/7) × 49 = 462 cm².",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 334,
    "question": "If the radius of a sphere is doubled, then its surface area will be increased by:",
    "options": [
      "100%",
      "200%",
      "300%",
      "400%"
    ],
    "correct": 2,
    "answer": "300%",
    "solution": "Doubling the radius is a 100% increase in r.\nSurface area ∝ r², so the new area = 2² = 4 times the old.\nIncrease = 4 − 1 = 3 times = 300%.\n(Check with successive change: 100 + 100 + 100×100/100 = 300%.)",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "The height and the radius of the base of a right circular cone are in the ratio of 12 : 5. If its volume is 314 cm³, then what is the slant height of the cone? (Use π = 3.14)",
    "options": [
      "12 cm",
      "11 cm",
      "13 cm",
      "14 cm"
    ],
    "correct": 2,
    "answer": "13 cm",
    "solution": "Let radius = 5x and height = 12x.\nVolume = (1/3) × 3.14 × 25x² × 12x = 314x³ = 314, so x³ = 1 and x = 1.\nRadius = 5 cm, height = 12 cm.\nSlant height = √(5² + 12²) = √169 = 13 cm.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 336,
    "question": "What will be the length of the longest diagonal of the cuboid having a length of 13 cm width of 11 cm and a height of 20 cm?",
    "options": [
      "23.45 cm",
      "26.27 cm",
      "34.65 cm",
      "22.65 cm"
    ],
    "correct": 1,
    "answer": "26.27 cm",
    "solution": "Diagonal of a cuboid = √(l² + b² + h²).\n= √(13² + 11² + 20²) = √(169 + 121 + 400) = √690.\n√690 ≈ 26.27 cm.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 337,
    "question": "The ratio of the outer and the inner circumference of a circular path is 17 : 15. If the path is 40 metres wide, then what is the radius of the inner circle?",
    "options": [
      "280 metres",
      "340 metres",
      "360 metres",
      "300 metres"
    ],
    "correct": 3,
    "answer": "300 metres",
    "solution": "Circumference ∝ radius, so R : r = 17 : 15.\nWidth of path = R − r = 2 units = 40 m, so 1 unit = 20 m.\nInner radius r = 15 × 20 = 300 m.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 338,
    "question": "The radius of a right circular cylinder is thrice of its height. If the height of the cylinder is 3.5 cm, then what is the volume of the cylinder?",
    "options": [
      "1124.25 cm³",
      "1324.75 cm³",
      "1468.25 cm³",
      "1212.75 cm³"
    ],
    "correct": 3,
    "answer": "1212.75 cm³",
    "solution": "Height h = 3.5 cm, radius r = 3 × 3.5 = 10.5 cm.\nVolume = πr²h = (22/7) × 10.5 × 10.5 × 3.5.\n= 1212.75 cm³.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 339,
    "question": "If the area of a square is 529 cm², then what is the length of its diagonal?",
    "options": [
      "23 cm",
      "26√3 cm",
      "23√2 cm",
      "46 cm"
    ],
    "correct": 2,
    "answer": "23√2 cm",
    "solution": "Area = side² = 529, so side = 23 cm.\nDiagonal of a square = √2 × side.\nDiagonal = 23√2 cm.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "The length of two parallel sides of a trapezium are 15 metre and 20 metre. If its height is 22 metre, then what is the area of the trapezium?",
    "options": [
      "295 metre²",
      "385 metre²",
      "425 metre²",
      "315 metre²"
    ],
    "correct": 1,
    "answer": "385 metre²",
    "solution": "Area of trapezium = (1/2) × (sum of parallel sides) × height.\n= (1/2) × (15 + 20) × 22.\n= 35 × 11 = 385 m².",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 341,
    "question": "If the diameter of the base and the height of a cylinder are 16cm and 20 cm, respectively, then what is the total surface area of the cylinder? (Use π = 22/7)",
    "options": [
      "1408 cm²",
      "1428 cm²",
      "1454 cm²",
      "1488 cm²"
    ],
    "correct": 0,
    "answer": "1408 cm²",
    "solution": "Radius r = 16/2 = 8 cm, height h = 20 cm.\nTSA of cylinder = 2πr(r + h) = 2 × (22/7) × 8 × 28.\n= 352 × 4 = 1408 cm².",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 342,
    "question": "The curved surface area of a right circular cylinder is 90.2 m², and its radius is 70 cm, find its height (in m). (π = 22/7)",
    "options": [
      "24.5 m",
      "21 m",
      "20.5 m",
      "23 m"
    ],
    "correct": 2,
    "answer": "20.5 m",
    "solution": "Radius = 70 cm = 0.7 m; CSA = 2πrh = 90.2 m².\n2 × (22/7) × 0.7 × h = 90.2, i.e. 4.4h = 90.2.\nh = 90.2/4.4 = 20.5 m.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 343,
    "question": "What is the height of a cylinder whose radius of the base is 12 cm and volume is 19008 cm³? [Use π = 22/7]",
    "options": [
      "6 cm",
      "24 cm",
      "38 cm",
      "42 cm"
    ],
    "correct": 3,
    "answer": "42 cm",
    "solution": "Volume of cylinder = πr²h with r = 12 cm.\n(22/7) × 144 × h = 19008.\nh = 19008 × 7/(22 × 144) = 42 cm.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "5 times of the perimeter of a square is 600 cm. What will be the area of this square?",
    "options": [
      "900 cm²",
      "1150 cm²",
      "750 cm²",
      "480 cm²"
    ],
    "correct": 0,
    "answer": "900 cm²",
    "solution": "Perimeter of square = 4a.\n5 × 4a = 600, so 20a = 600 and a = 30 cm.\nArea = 30 × 30 = 900 cm².",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 345,
    "question": "The area of a square is 144 cm². What is the length of each of its diagonals?",
    "options": [
      "6√2 cm",
      "12√2 cm",
      "14√2 cm",
      "12 cm"
    ],
    "correct": 1,
    "answer": "12√2 cm",
    "solution": "side² = 144, so side = 12 cm.\nDiagonal = √2 × side = 12√2 cm.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 346,
    "question": "The length of each side of a cube is 24 cm. The volume of the cube is equal to the volume of a cuboid. If the breadth and the height of the cuboid are 32 cm and 12 cm, respectively, then what will be the length of the cuboid?",
    "options": [
      "36 cm",
      "56 cm",
      "48 cm",
      "42 cm"
    ],
    "correct": 0,
    "answer": "36 cm",
    "solution": "Volume of cube = 24³ = 13824 cm³.\nVolume of cuboid = l × 32 × 12 = 384l.\nEquate: 384l = 13824, so l = 36 cm.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 347,
    "question": "The curved surface area of a right circular cone is 44 cm². If the slant height of the cone is 7 cm, then find the radius of its base. [Use π = 22/7]",
    "options": [
      "2 cm",
      "4 cm",
      "3 cm",
      "5 cm"
    ],
    "correct": 0,
    "answer": "2 cm",
    "solution": "CSA of cone = πrl.\n44 = (22/7) × r × 7 = 22r.\nr = 2 cm.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 348,
    "question": "The surface area of a sphere is 2464 cm². Find the radius of the sphere. [Use π = 22/7]",
    "options": [
      "14 cm",
      "28 cm",
      "42 cm",
      "40 cm"
    ],
    "correct": 0,
    "answer": "14 cm",
    "solution": "Surface area of sphere = 4πr² = 2464 cm².\nr² = 2464 × 7/88 = 196.\nr = 14 cm.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 349,
    "question": "The diameter of a circle is 42 cm. What is the difference between the lengths of the circumference and the radius of the circle? [Use π = 22/7]",
    "options": [
      "98",
      "94",
      "111",
      "105"
    ],
    "correct": 2,
    "answer": "111",
    "solution": "Radius = 42/2 = 21.\nCircumference = 2 × (22/7) × 21 = 132.\nDifference = 132 − 21 = 111.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 350,
    "question": "The surface areas of two spheres are in the ratio of 64 : 81. Find the ratio of their volumes, in the order given.",
    "options": [
      "512 : 729",
      "64 : 729",
      "8 : 81",
      "4 : 9"
    ],
    "correct": 0,
    "answer": "512 : 729",
    "solution": "Surface area ∝ r², so r1 : r2 = √64 : √81 = 8 : 9.\nVolume ∝ r³.\nVolume ratio = 8³ : 9³ = 512 : 729.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 351,
    "question": "The area of a circle is 1386 cm². What is the radius of the circle? [Use π = 22/7]",
    "options": [
      "21 cm",
      "7 cm",
      "14 cm",
      "18 cm"
    ],
    "correct": 0,
    "answer": "21 cm",
    "solution": "Area = πr² = 1386.\nr² = 1386 × 7/22 = 441.\nr = 21 cm.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "Two cylinders have their heights in the ratio 1 : 2 and their radii in the ratio 2 : 1. What is the ratio of their volumes?",
    "options": [
      "3 : 1",
      "1 : 3",
      "2 : 1",
      "1 : 1"
    ],
    "correct": 2,
    "answer": "2 : 1",
    "solution": "Let cylinder 1 have radius 2y and height x; cylinder 2 have radius y and height 2x.\nV1 = π(2y)²x = 4πy²x.\nV2 = πy²(2x) = 2πy²x.\nV1 : V2 = 4 : 2 = 2 : 1.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 353,
    "question": "The area of a circle is 2464 cm². What is the diameter of this circle? [Use π = 22/7]",
    "options": [
      "56 cm",
      "24 cm",
      "48 cm",
      "28 cm"
    ],
    "correct": 0,
    "answer": "56 cm",
    "solution": "Area = πr² = 2464.\nr² = 2464 × 7/22 = 784, so r = 28 cm.\nDiameter = 2 × 28 = 56 cm.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 354,
    "question": "The length of each side of a rhombus is 10 cm. If the length of one of its diagonals is 16 cm, then what is the area of the rhombus?",
    "options": [
      "108 cm²",
      "112 cm²",
      "122 cm²",
      "96 cm²"
    ],
    "correct": 3,
    "answer": "96 cm²",
    "solution": "Diagonals of a rhombus bisect each other at right angles.\nHalf of diagonal AC = 16/2 = 8 cm; side = 10 cm.\nHalf of other diagonal = √(10² − 8²) = √36 = 6 cm, so BD = 12 cm.\nArea = (1/2) × 16 × 12 = 96 cm².",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 355,
    "question": "Two cubes, each having a total surface area of 150 cm², are joined together to form a cuboid. Find the total surface area of the resulting cuboid.",
    "options": [
      "300 cm²",
      "225 cm²",
      "250 cm²",
      "275 cm²"
    ],
    "correct": 2,
    "answer": "250 cm²",
    "solution": "TSA of each cube = 6a² = 150, so a² = 25 and a = 5 cm.\nJoining two cubes gives a cuboid 10 × 5 × 5 cm.\nTSA = 2(lb + bh + hl) = 2(50 + 25 + 50).\n= 2 × 125 = 250 cm².",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 356,
    "question": "The length of a rectangle is 4 times of its breadth. If the area of the rectangle is 576 cm², then what is the perimeter of this rectangle?",
    "options": [
      "56 cm",
      "60 cm",
      "120 cm",
      "112 cm"
    ],
    "correct": 2,
    "answer": "120 cm",
    "solution": "Let breadth = x, length = 4x.\nArea = 4x² = 576, so x² = 144 and x = 12.\nBreadth = 12 cm, length = 48 cm.\nPerimeter = 2(48 + 12) = 120 cm.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 357,
    "question": "The area of a trapezium shaped field is 1785 square feet. The distance between the two parallel sides is 35 feet and one of the parallel sides is 42 feet long. What is the length of the other parallel side?",
    "options": [
      "60 feet",
      "40 feet",
      "35 feet",
      "65 feet"
    ],
    "correct": 0,
    "answer": "60 feet",
    "solution": "Area of trapezium = (1/2) × h × (sum of parallel sides).\n1785 = (1/2) × 35 × (42 + x).\n42 + x = 1785 × 2/35 = 102.\nx = 60 feet.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 358,
    "question": "The volume of a right circular cone is 1848 cm³. If the area of its base is 154 cm², what is the vertical height of the cone? [Use π = 22/7]",
    "options": [
      "10",
      "36",
      "24",
      "16"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "Base area πr² = 154, so (22/7)r² = 154, r² = 49, r = 7 cm.\nVolume = (1/3) × base area × h = (1/3) × 154 × h = 1848.\nh = 1848 × 3/154 = 36 cm.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 359,
    "question": "The area of a circle is 15400 cm². What is the positive difference between the radius and the circumference of the circle? [Use π = 22/7]",
    "options": [
      "410 cm",
      "370 cm",
      "330 cm",
      "420 cm"
    ],
    "correct": 1,
    "answer": "370 cm",
    "solution": "πr² = 15400, so r² = 15400 × 7/22 = 4900 and r = 70 cm.\nCircumference = 2 × (22/7) × 70 = 440 cm.\nDifference = 440 − 70 = 370 cm.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 360,
    "question": "The lengths of the parallel sides of a trapezium are 10 cm and 20 cm. If the distance between these parallel lines is 5 cm, then what is the area of the trapezium?",
    "options": [
      "50 cm²",
      "60 cm²",
      "45 cm²",
      "75 cm²"
    ],
    "correct": 3,
    "answer": "75 cm²",
    "solution": "Area of trapezium = (1/2) × (a + b) × h.\n= (1/2) × (10 + 20) × 5.\n= 15 × 5 = 75 cm².",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 361,
    "question": "The circumference of a circle is equal to the perimeter of an equilateral triangle. If the radius of the circle is 84 cm, then what will be the length of each side of the equilateral triangle? [Use π = 22/7]",
    "options": [
      "192 cm",
      "176 cm",
      "172 cm",
      "184 cm"
    ],
    "correct": 1,
    "answer": "176 cm",
    "solution": "Circumference of the circle = perimeter of the equilateral triangle.\n2 × (22/7) × 84 = 528 cm.\n3 × side = 528, so side = 176 cm.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 362,
    "question": "If the adjacent sides of a rectangle, whose perimeter is 66 m, are in the ratio 5 : 6, then what will be the area of the rectangle?",
    "options": [
      "270",
      "160",
      "230",
      "180"
    ],
    "correct": 0,
    "answer": "270",
    "solution": "Let length = 5x and breadth = 6x.\nPerimeter: 2(5x + 6x) = 22x = 66, so x = 3.\nLength = 15 m, breadth = 18 m.\nArea = 15 × 18 = 270 m².",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 363,
    "question": "The perimeter of an equilateral triangle is equal to the circumference of a circle. If each side of this equilateral triangle is 88 cm long, then what will be the length of the diameter of the circle?",
    "options": [
      "21 cm",
      "63 cm",
      "84 cm",
      "42 cm"
    ],
    "correct": 2,
    "answer": "84 cm",
    "solution": "Perimeter of triangle = 3 × 88 = 264 cm = circumference of circle.\n2 × (22/7) × r = 264, so r = 264 × 7/44 = 42 cm.\nDiameter = 2 × 42 = 84 cm.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 364,
    "question": "The length of a rectangle is 5 times its breadth. If the breadth is 10 cm, then what is the perimeter of the rectangle?",
    "options": [
      "60 cm",
      "110 cm",
      "120 cm",
      "95 cm"
    ],
    "correct": 2,
    "answer": "120 cm",
    "solution": "Breadth b = 10 cm, length l = 5 × 10 = 50 cm.\nPerimeter = 2(l + b) = 2(50 + 10).\n= 120 cm.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 365,
    "question": "Find the length of the diagonal of a closed cube whose total surface area is 96 m².",
    "options": [
      "8√3",
      "4√3",
      "2√3",
      "4"
    ],
    "correct": 1,
    "answer": "4√3",
    "solution": "TSA of cube = 6a² = 96, so a² = 16 and a = 4.\nDiagonal of a cube = √3 × a.\nDiagonal = 4√3.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "The height of a cylinder is 3 cm more than the radius of its base. If the height is 10 cm, then what is the volume of this cylinder? [Use π = 22/7]",
    "options": [
      "1540 cm³",
      "1860 cm³",
      "2160 cm³",
      "1240 cm³"
    ],
    "correct": 0,
    "answer": "1540 cm³",
    "solution": "Height = radius + 3 = 10 cm, so radius = 7 cm.\nVolume = πr²h = (22/7) × 49 × 10.\n= 22 × 7 × 10 = 1540 cm³.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 367,
    "question": "What is the radius of a circular field whose area is equal to the sum of the areas of three smaller circular fields of radii 8 m, 9 m and 12 m, respectively?",
    "options": [
      "20 m",
      "21 m",
      "29 m",
      "17 m"
    ],
    "correct": 3,
    "answer": "17 m",
    "solution": "Area of big circle = sum of the three areas.\nπR² = π × 8² + π × 9² + π × 12².\nR² = 64 + 81 + 144 = 289.\nR = 17 m.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 368,
    "question": "The sum of the radius of the base and the height of a cylinder is 55 cm. If the height of the cylinder mentioned above is 15 cm more than the radius of its base, then what is the curved surface area of this cylinder? [Use π = 22/7]",
    "options": [
      "2200 cm²",
      "3500 cm²",
      "2800 cm²",
      "4400 cm²"
    ],
    "correct": 3,
    "answer": "4400 cm²",
    "solution": "r + h = 55 and h = r + 15.\n2r + 15 = 55, so r = 20 cm and h = 35 cm.\nCSA = 2πrh = 2 × (22/7) × 20 × 35.\n= 4400 cm².",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 369,
    "question": "The area of a trapezium is 100 cm². If the distance between the parallel sides of the trapezium is 10 cm, then what is the sum of the lengths of the two parallel sides?",
    "options": [
      "18 cm",
      "20 cm",
      "15 cm",
      "10 cm"
    ],
    "correct": 1,
    "answer": "20 cm",
    "solution": "Area = (1/2) × (sum of parallel sides) × distance between them.\n100 = (1/2) × S × 10, so 5S = 100.\nSum of parallel sides S = 20 cm.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "Half of the perimeter of a square is 50 cm. What is the length of each side of the square?",
    "options": [
      "15 cm",
      "30 cm",
      "25 cm",
      "20 cm"
    ],
    "correct": 2,
    "answer": "25 cm",
    "solution": "Perimeter of square = 4 × side.\nHalf the perimeter = 2 × side = 50.\nSide = 25 cm.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "If the sum of the diagonals of a rhombus is L and the perimeter is 4P, find the area of the rhombus?",
    "options": [
      "(1/4)(L² − P²)",
      "(1/2)(L² − 4P²)",
      "(1/4)(L² − 3P²)",
      "(1/4)(L² − 4P²)"
    ],
    "correct": 3,
    "answer": "(1/4)(L² − 4P²)",
    "solution": "Let the diagonals be d1 and d2, so d1 + d2 = L; side = 4P/4 = P.\nHalf-diagonals are perpendicular: (d1/2)² + (d2/2)² = P², so d1² + d2² = 4P².\nL² = (d1 + d2)² = d1² + d2² + 2d1d2 = 4P² + 2d1d2.\nd1d2 = (L² − 4P²)/2.\nArea = (1/2)d1d2 = (1/4)(L² − 4P²).",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 372,
    "question": "The length, the breadth, and the height of a cuboidal room are given as 80 m, 70m, and 80 m, respectively. What will be the total cost of painting the four walls of this room, at the rate of 50 paise per square metre?",
    "options": [
      "₹ 1,20,000",
      "₹ 28,000",
      "₹ 48,000",
      "₹ 12,000"
    ],
    "correct": 3,
    "answer": "₹ 12,000",
    "solution": "l = 80 m, b = 70 m, h = 80 m.\nArea of four walls = 2(l + b) × h = 2 × 150 × 80 = 24000 m².\nCost at ₹0.5 per m² = 24000 × 0.5 = ₹12,000.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 373,
    "question": "The area of a square is 1296 cm² and the radius of a circle is 7/6 of the length of a side of the square. What is the ratio of the perimeter of the square and the circumference of the circle? [Use π = 22/7]",
    "options": [
      "13 : 11",
      "8 : 11",
      "6 : 11",
      "3 : 7"
    ],
    "correct": 2,
    "answer": "6 : 11",
    "solution": "Square area = side² = 1296, so side = 36 cm.\nRadius of circle = (7/6) × 36 = 42 cm.\nPerimeter of square = 4 × 36 = 144 cm.\nCircumference = 2 × (22/7) × 42 = 264 cm.\nRatio = 144 : 264 = 6 : 11.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 374,
    "question": "A path of 2.5 m in width surrounds a rectangular garden of length 10 m and breadth 8 m. Area of the garden, inclusive of the path is:",
    "options": [
      "130.25 sq.m",
      "131.25 sq.m",
      "195.00 sq.m",
      "162.50 sq.m"
    ],
    "correct": 2,
    "answer": "195.00 sq.m",
    "solution": "Inner garden is 10 m × 8 m with a 2.5 m path all around.\nOuter length = 10 + 2 × 2.5 = 15 m.\nOuter width = 8 + 2 × 2.5 = 13 m.\nTotal area = 15 × 13 = 195 m².",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 375,
    "question": "What will be the cost of levelling a circular ground of diameter 28 m, if the charges are Rs. 125/m²?",
    "options": [
      "Rs. 76,000",
      "Rs. 76,400",
      "Rs. 76,800",
      "Rs. 77,000"
    ],
    "correct": 3,
    "answer": "Rs. 77,000",
    "solution": "Radius = 28/2 = 14 m.\nArea = (22/7) × 14 × 14 = 616 m².\nCost = 616 × 125 = Rs 77,000.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 376,
    "question": "The length of a diagonal in cms of a rectangle of the length 5 cm and width 3 cm is:",
    "options": [
      "√34",
      "±√34",
      "4",
      "±4"
    ],
    "correct": 0,
    "answer": "√34",
    "solution": "Diagonal of a rectangle = √(L² + W²).\n= √(5² + 3²) = √(25 + 9).\n= √34 cm.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "The perimeter of a rectangle is 28 cm. If the length is 5/2 times its breadth, find the length and breadth of the rectangle (in cm).",
    "options": [
      "9 and 5",
      "10 and 4",
      "6 and 7",
      "11 and 3"
    ],
    "correct": 1,
    "answer": "10 and 4",
    "solution": "Let breadth = x, length = 5x/2.\nPerimeter: 2(x + 5x/2) = 7x = 28, so x = 4.\nBreadth = 4 cm, length = 10 cm.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "The diagonal of a rhombus is 8m and 6m respectively. Find its area.",
    "options": [
      "48 sq.m.",
      "24 sq.m.",
      "12 sq.m.",
      "96 sq.m."
    ],
    "correct": 1,
    "answer": "24 sq.m.",
    "solution": "Area of rhombus = (1/2) × product of diagonals.\n= (1/2) × 8 × 6.\n= 24 m².",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "How many litres of water can be stored in a tank of 1m in length, 1/2 m in breadth, and 1/2 m tall?",
    "options": [
      "25,000",
      "250",
      "25",
      "2,500"
    ],
    "correct": 1,
    "answer": "250",
    "solution": "Tank dimensions: 1 m × 1/2 m × 1/2 m.\nVolume = 1 × 1/2 × 1/2 = 1/4 m³.\n1 m³ = 1000 litres, so capacity = 1000/4 = 250 litres.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 380,
    "question": "The area of a rectangle is 42 sq. cm and its length is 7 cm. Find its perimeter.",
    "options": [
      "14 cm",
      "21 cm",
      "26 cm",
      "24 cm"
    ],
    "correct": 2,
    "answer": "26 cm",
    "solution": "Breadth = area ÷ length = 42/7 = 6 cm.\nPerimeter = 2(7 + 6).\n= 26 cm.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "What is the length of the diagonal, if the area of a rectangle is 168 cm² and the breadth is 7 cm?",
    "options": [
      "24 cm",
      "15 cm",
      "17 cm",
      "25 cm"
    ],
    "correct": 3,
    "answer": "25 cm",
    "solution": "Length = 168/7 = 24 cm.\nDiagonal = √(24² + 7²) = √(576 + 49).\n= √625 = 25 cm.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 382,
    "question": "The area of a circle is 616 sq.m. Find its diameter. (π = 22/7)",
    "options": [
      "7 m",
      "14 m",
      "28 m",
      "56 m"
    ],
    "correct": 2,
    "answer": "28 m",
    "solution": "πr² = 616, so r² = 616 × 7/22 = 196.\nr = 14 m.\nDiameter = 2 × 14 = 28 m.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 383,
    "question": "A rectangular playground of length 125m and width 75 m, has a walking strip of width strip of width 3m in the middle of the ground, along the longer side. What is the area of the ground without the walking strip?",
    "options": [
      "9375 sq.m.",
      "9000 sq.m.",
      "9750 sq.m.",
      "8625 sq.m."
    ],
    "correct": 1,
    "answer": "9000 sq.m.",
    "solution": "Area of ground = 125 × 75 = 9375 m².\nStrip 3 m wide along the longer side = 125 × 3 = 375 m².\nRemaining area = 9375 − 375 = 9000 m².",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 384,
    "question": "If the circumference of a circle is 22 cm, find the area of the semicircle.",
    "options": [
      "38.5 cm²",
      "19.25 cm²",
      "44 cm²",
      "77 cm²"
    ],
    "correct": 1,
    "answer": "19.25 cm²",
    "solution": "Circumference 2πr = 22, so r = 22 × 7/44 = 7/2 cm.\nArea of semicircle = πr²/2 = (22/7) × (7/2) × (7/2) ÷ 2.\n= 38.5/2 = 19.25 cm².",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 385,
    "question": "Find the curved surface area of a cone whose radius is 13 cm and slant height is 21 cm. (use π = 22/7)",
    "options": [
      "888",
      "868",
      "858",
      "878"
    ],
    "correct": 2,
    "answer": "858",
    "solution": "CSA of cone = πrl with r = 13 cm, l = 21 cm.\n= (22/7) × 13 × 21.\n= 22 × 13 × 3 = 858 cm².",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "Find the Total surface area of the hemisphere (in cm²) whose radius is 26cm and π = 3.14.",
    "options": [
      "6347.92",
      "6367.92",
      "6376.92",
      "6357.92"
    ],
    "correct": 1,
    "answer": "6367.92",
    "solution": "TSA of hemisphere = 3πr² with r = 26 cm, π = 3.14.\n= 3 × 3.14 × 676.\n= 6367.92 cm².",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "Find the surface area of the sphere whose radius is 22cm and π = 3.14 (In cm²)",
    "options": [
      "6179.04",
      "6079.04",
      "6279.4",
      "6379.04"
    ],
    "correct": 1,
    "answer": "6079.04",
    "solution": "Surface area of sphere = 4πr² with r = 22, π = 3.14.\n= 4 × 3.14 × 484.\n= 6079.04 cm².",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "Find the total surface area of the hemisphere whose radius is 27cm and π = 3.14 (In cm²).",
    "options": [
      "6567.18",
      "6667.18",
      "6867.18",
      "6767.18"
    ],
    "correct": 2,
    "answer": "6867.18",
    "solution": "TSA of hemisphere = 3πr² with r = 27 cm, π = 3.14.\n= 3 × 3.14 × 729.\n= 6867.18 cm².",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "Find the surface area of the sphere whose radius is 112 cm and π = 22/7 (cm²).",
    "options": [
      "177696",
      "187696",
      "157696",
      "167696"
    ],
    "correct": 2,
    "answer": "157696",
    "solution": "Surface area of sphere = 4πr² with r = 112 cm.\n= 4 × (22/7) × 112 × 112 = 88 × 16 × 112.\n= 157696 cm².",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "Find the volume of the cylinder whose radius is 42 cm and height is 19 cm. (in cm³ and π = 22/7).",
    "options": [
      "107336",
      "105336",
      "108336",
      "106336"
    ],
    "correct": 1,
    "answer": "105336",
    "solution": "Volume of cylinder = πr²h with r = 42 cm, h = 19 cm.\n= (22/7) × 1764 × 19 = 22 × 252 × 19.\n= 105336 cm³.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "Ramu bought a new plot which need to be fenced immediately, due to this the length and the breadth of the rectangular working place is reduced by 18% respectively. Find the % decrease in the area.",
    "options": [
      "28.44%",
      "30.05%",
      "32.76%",
      "35.67%"
    ],
    "correct": 2,
    "answer": "32.76%",
    "solution": "Both length and breadth fall by 18%.\nNet change = −18 − 18 + (−18 × −18)/100 = −36 + 3.24.\n= −32.76%, so the area falls by 32.76%.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 392,
    "question": "Find the total surface area of cone whose radius is 11 cm and slant height is 24 cm. (use π = 22/7 and TSA in cm²)",
    "options": [
      "1240",
      "1230",
      "1210",
      "1220"
    ],
    "correct": 2,
    "answer": "1210",
    "solution": "TSA of cone = πR(L + R) with R = 11 cm, L = 24 cm.\n= (22/7) × 11 × 35.\n= 22 × 11 × 5 = 1210 cm².",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "Find the surface area of the sphere (in cm²) whose radius is 140 cm and π = 22/7",
    "options": [
      "256400",
      "246400",
      "266400",
      "276400"
    ],
    "correct": 1,
    "answer": "246400",
    "solution": "Surface area of sphere = 4πr² with r = 140 cm.\n= 4 × (22/7) × 140 × 140.\n= 88 × 20 × 140 = 246400 cm².",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 394,
    "question": "Find the total surface area of the hemisphere (in sq cm) whose radius is 57cm and π = 3.14.",
    "options": [
      "33605.58",
      "30605.58",
      "31605.58",
      "32605.58"
    ],
    "correct": 1,
    "answer": "30605.58",
    "solution": "TSA of hemisphere = 3πr² with r = 57 cm, π = 3.14.\n= 3 × 3.14 × 3249.\n= 30605.58 cm².",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "Find the curved surface area of the hemisphere whose radius is 30 cm and π = 3.14 (In cm²).",
    "options": [
      "5652",
      "5752",
      "5852",
      "5952"
    ],
    "correct": 0,
    "answer": "5652",
    "solution": "CSA of hemisphere = 2πr² with r = 30 cm, π = 3.14.\n= 2 × 3.14 × 900.\n= 5652 cm².",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "Find the Total surface area of the hemisphere (in cm²) whose radius is 42 cm and π = 3.14",
    "options": [
      "16616.88",
      "17616.88",
      "18616.88",
      "19616.88"
    ],
    "correct": 0,
    "answer": "16616.88",
    "solution": "TSA of hemisphere = 3πr² with r = 42 cm, π = 3.14.\n= 3 × 3.14 × 1764.\n= 16616.88 cm².",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "Louis bought a new plot which need to be fenced immediately. Due to this, the length as well as the breadth of the rectangular decreases by 7%. Find the change in area.",
    "options": [
      "11%",
      "12%",
      "11.84%",
      "13.51%"
    ],
    "correct": 3,
    "answer": "13.51%",
    "solution": "Length and breadth each fall by 7%.\nNet change in area = −7 − 7 + (7 × 7)/100 = −14 + 0.49.\n= −13.51%, a decrease of 13.51%.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 398,
    "question": "Find the Total surface area of the hemisphere (in cm²) whose radius is 45cm and π = 3.14.",
    "options": [
      "19175.5",
      "19075.5",
      "19375.5",
      "19275.5"
    ],
    "correct": 1,
    "answer": "19075.5",
    "solution": "TSA of hemisphere = 3πr² with r = 45 cm, π = 3.14.\n= 3 × 3.14 × 2025.\n= 19075.5 cm².",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "Find the Total surface area of the hemisphere whose radius is 28cm and π = 3.14 (cm²).",
    "options": [
      "7485.28",
      "7585.28",
      "7385.28",
      "7658.28"
    ],
    "correct": 2,
    "answer": "7385.28",
    "solution": "TSA of hemisphere = 3πr² with r = 28 cm, π = 3.14.\n= 3 × 3.14 × 784.\n= 7385.28 cm².",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "Find the surface area of the sphere (in cm²) whose radius is 133 cm and π = 22/7.",
    "options": [
      "252376",
      "242376",
      "222376",
      "232376"
    ],
    "correct": 2,
    "answer": "222376",
    "solution": "Surface area of sphere = 4πr² with r = 133 cm.\n= 4 × (22/7) × 133 × 133 = 88 × 19 × 133.\n= 222376 cm².",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "What is the distance between two points A (17, 19) and B (22, 31)?",
    "options": [
      "10 units",
      "12 units",
      "13 units",
      "15 units"
    ],
    "correct": 2,
    "answer": "13 units",
    "solution": "Distance = √((x2 − x1)² + (y2 − y1)²)\nx-difference = 22 − 17 = 5, y-difference = 31 − 19 = 12\nDistance = √(5² + 12²) = √(25 + 144) = √169\nDistance = 13 units",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "If the point of intersection of lines x + y = 2 and 2x - y = 1 lies on y = kx + 5. What is the value of k?",
    "options": [
      "-3",
      "4",
      "3",
      "-4"
    ],
    "correct": 3,
    "answer": "-4",
    "solution": "From x + y = 2, x = 2 − y\nSubstitute in 2x − y = 1: 2(2 − y) − y = 1 ⇒ 4 − 3y = 1 ⇒ y = 1\nSo x = 1; intersection point is (1, 1)\nPut (1, 1) in y = kx + 5: 1 = k + 5\nk = −4",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 403,
    "question": "If the equation of line p is x + y = 5 and that of line q is x - y = 3, what are the coordinates of the point common to both the lines?",
    "options": [
      "(2, 1)",
      "(2, 3)",
      "(4, 1)",
      "(1, 4)"
    ],
    "correct": 2,
    "answer": "(4, 1)",
    "solution": "Add the equations: (x + y) + (x − y) = 5 + 3 ⇒ 2x = 8 ⇒ x = 4\nPut x = 4 in x + y = 5 ⇒ y = 1\nCommon point = (4, 1)",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "The graphs of the equations 7x + 11y = 3 and 8x + y = 15 intersect at the point P, which also lies on the graph of the equation:",
    "options": [
      "2x + y = 2",
      "2x - y = 1",
      "3x + 5y = 1",
      "3x + 2y = 3"
    ],
    "correct": 2,
    "answer": "3x + 5y = 1",
    "solution": "From 8x + y = 15, y = 15 − 8x\nSubstitute in 7x + 11y = 3: 7x + 165 − 88x = 3 ⇒ 81x = 162 ⇒ x = 2\ny = 15 − 16 = −1, so P = (2, −1)\nCheck options: 3(2) + 5(−1) = 6 − 5 = 1\nOnly 3x + 5y = 1 passes through P",
    "exam": "CGL Tier II - 3 Feb 2022",
    "difficulty": "Hard"
  },
  {
    "id": 405,
    "question": "What is the area (in unit squares) of the triangle enclosed by the graphs of 2x + 5y = 12, x + y = 3 and the x-axis?",
    "options": [
      "2.5",
      "3.5",
      "3",
      "4"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Intersection of 2x + 5y = 12 and x + y = 3: subtract 2(x + y) = 6 to get 3y = 6 ⇒ y = 2, x = 1\nx-intercept of 2x + 5y = 12 is (6, 0); of x + y = 3 is (3, 0)\nVertices: (1, 2), (3, 0), (6, 0)\nBase on x-axis = 6 − 3 = 3, height = 2\nArea = 1/2 × 3 × 2 = 3 sq. units",
    "exam": "CGL Tier II - 3 Feb 2022",
    "difficulty": "Hard"
  },
  {
    "id": 406,
    "question": "What is the area (in unit squares) of the region enclosed by the graphs of the equations 2x - 3y + 6 = 0, 4x + y = 16, and y = 0?",
    "options": [
      "14",
      "11.5",
      "10.5",
      "12"
    ],
    "correct": 0,
    "answer": "14",
    "solution": "2x − 3y + 6 = 0 meets y = 0 at (−3, 0)\n4x + y = 16 meets y = 0 at (4, 0)\nIntersection: y = 16 − 4x ⇒ 2x − 3(16 − 4x) + 6 = 0 ⇒ 14x = 42 ⇒ x = 3, y = 4\nVertices: (−3, 0), (4, 0), (3, 4)\nBase = 4 − (−3) = 7, height = 4\nArea = 1/2 × 7 × 4 = 14 sq. units",
    "exam": "CGL Tier II - 29 Jan 2022",
    "difficulty": "Hard"
  },
  {
    "id": 407,
    "question": "What is the area (in sq. units) of the triangle formed by the graphs of the equations 2x + 5y - 12 = 0, x + y = 3 and y = 0?",
    "options": [
      "3",
      "2",
      "5",
      "6"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "2x + 5y = 12 and x + y = 3 meet at (1, 2) (subtracting 2(x + y) = 6 gives 3y = 6)\nWith y = 0: 2x + 5y = 12 gives (6, 0); x + y = 3 gives (3, 0)\nVertices: (1, 2), (3, 0), (6, 0)\nArea = 1/2 × base 3 × height 2 = 3 sq. units",
    "exam": "CGL Tier II - 16 Nov 2020",
    "difficulty": "Hard"
  },
  {
    "id": 408,
    "question": "The graphs of the linear equations 3x - 2y = 8 and 4x + 3y = 5 intersect at the point P(α, β). What is the value of (2α - β)?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "3x − 2y = 8 ...(1), 4x + 3y = 5 ...(2)\n3 × (1) + 2 × (2): 9x + 8x = 24 + 10 ⇒ 17x = 34 ⇒ x = 2\nFrom (1): 6 − 2y = 8 ⇒ y = −1\nSo α = 2, β = −1\n2α − β = 4 + 1 = 5",
    "exam": "CGL Tier II - 16 Nov 2020",
    "difficulty": "Hard"
  },
  {
    "id": 409,
    "question": "The graphs of the linear equations 4x - 2y = 10 and 4x + ky = 2 intersect at a point (a, 4). The value of k is equal to:",
    "options": [
      "4",
      "-3",
      "3",
      "-4"
    ],
    "correct": 3,
    "answer": "-4",
    "solution": "(a, 4) lies on 4x − 2y = 10: 4a − 8 = 10 ⇒ a = 4.5\n(4.5, 4) lies on 4x + ky = 2: 18 + 4k = 2\n4k = −16 ⇒ k = −4",
    "exam": "CGL Tier II - 18 Nov 2020",
    "difficulty": "Medium"
  },
  {
    "id": 410,
    "question": "What is the reflection of the point (5, -3) in the line y = 3?",
    "options": [
      "(5, 3)",
      "(5, 9)",
      "(5, -6)",
      "(-5, 3)"
    ],
    "correct": 1,
    "answer": "(5, 9)",
    "solution": "Reflection of (x, y) in the line y = a is (x, 2a − y)\nHere a = 3, point (5, −3)\nImage = (5, 2 × 3 − (−3)) = (5, 9)",
    "exam": "CGL Tier II - 18 Nov 2020",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
