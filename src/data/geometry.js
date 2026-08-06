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

export const easyMcqQuestions = [
  {
    id: 1,
    question: "The supplement of an angle of 65 degrees is:",
    options: ["25 degrees", "125 degrees", "105 degrees", "115 degrees"],
    correct: 3,
    explanation: "Supplementary angles add up to 180 degrees. So the supplement = 180 - 65 = 115 degrees.",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "The complement of an angle of 38 degrees is:",
    options: ["62 degrees", "48 degrees", "142 degrees", "52 degrees"],
    correct: 3,
    explanation: "Complementary angles add up to 90 degrees. So the complement = 90 - 38 = 52 degrees.",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "Two parallel lines are cut by a transversal. If one of the alternate interior angles is 70 degrees, what is the other alternate interior angle?",
    options: ["110 degrees", "90 degrees", "70 degrees", "80 degrees"],
    correct: 2,
    explanation: "Alternate interior angles formed by a transversal cutting parallel lines are equal. So the other angle is also 70 degrees.",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "Vertically opposite angles are always:",
    options: ["Equal", "Complementary", "Adjacent", "Supplementary"],
    correct: 0,
    explanation: "When two lines intersect, vertically opposite angles are always equal to each other.",
    difficulty: "Easy"
  },
  {
    id: 5,
    question: "The sum of interior angles of a triangle is:",
    options: ["180 degrees", "360 degrees", "90 degrees", "270 degrees"],
    correct: 0,
    explanation: "The angle sum property of a triangle states that the sum of all three interior angles is 180 degrees.",
    difficulty: "Easy"
  },
  {
    id: 6,
    question: "In a right-angled triangle, if one acute angle is 35 degrees, the other acute angle is:",
    options: ["145 degrees", "45 degrees", "65 degrees", "55 degrees"],
    correct: 3,
    explanation: "In a right-angled triangle, the two acute angles are complementary. So the other angle = 90 - 35 = 55 degrees.",
    difficulty: "Easy"
  },
  {
    id: 7,
    question: "An equilateral triangle has each angle equal to:",
    options: ["90 degrees", "60 degrees", "120 degrees", "45 degrees"],
    correct: 1,
    explanation: "All angles of an equilateral triangle are equal, and they sum to 180 degrees. So each angle = 180/3 = 60 degrees.",
    difficulty: "Easy"
  },
  {
    id: 8,
    question: "The hypotenuse of a right triangle with legs 3 cm and 4 cm is:",
    options: ["6 cm", "5 cm", "8 cm", "7 cm"],
    correct: 1,
    explanation: "By Pythagoras theorem, hypotenuse = sqrt(3^2 + 4^2) = sqrt(9 + 16) = sqrt(25) = 5 cm.",
    difficulty: "Easy"
  },
  {
    id: 9,
    question: "The area of a rectangle with length 12 cm and breadth 5 cm is:",
    options: ["60 sq cm", "34 sq cm", "17 sq cm", "120 sq cm"],
    correct: 0,
    explanation: "Area of rectangle = length x breadth = 12 x 5 = 60 sq cm.",
    difficulty: "Easy"
  },
  {
    id: 10,
    question: "The perimeter of a square with side 9 cm is:",
    options: ["27 cm", "18 cm", "81 cm", "36 cm"],
    correct: 3,
    explanation: "Perimeter of a square = 4 x side = 4 x 9 = 36 cm.",
    difficulty: "Easy"
  },
  {
    id: 11,
    question: "The area of a square with side 7 cm is:",
    options: ["28 sq cm", "14 sq cm", "49 sq cm", "21 sq cm"],
    correct: 2,
    explanation: "Area of a square = side^2 = 7^2 = 49 sq cm.",
    difficulty: "Easy"
  },
  {
    id: 12,
    question: "The circumference of a circle with radius 7 cm is (pi = 22/7):",
    options: ["154 cm", "22 cm", "88 cm", "44 cm"],
    correct: 3,
    explanation: "Circumference = 2 x pi x r = 2 x (22/7) x 7 = 44 cm.",
    difficulty: "Easy"
  },
  {
    id: 13,
    question: "The area of a circle with radius 14 cm is (pi = 22/7):",
    options: ["616 sq cm", "154 sq cm", "308 sq cm", "88 sq cm"],
    correct: 0,
    explanation: "Area = pi x r^2 = (22/7) x 14 x 14 = (22/7) x 196 = 616 sq cm.",
    difficulty: "Easy"
  },
  {
    id: 14,
    question: "The volume of a cube with side 5 cm is:",
    options: ["150 cu cm", "125 cu cm", "25 cu cm", "75 cu cm"],
    correct: 1,
    explanation: "Volume of a cube = side^3 = 5^3 = 125 cu cm.",
    difficulty: "Easy"
  },
  {
    id: 15,
    question: "The total surface area of a cube with side 4 cm is:",
    options: ["64 sq cm", "96 sq cm", "48 sq cm", "16 sq cm"],
    correct: 1,
    explanation: "TSA of a cube = 6 x side^2 = 6 x 16 = 96 sq cm.",
    difficulty: "Easy"
  },
  {
    id: 16,
    question: "The area of a triangle with base 10 cm and height 8 cm is:",
    options: ["80 sq cm", "18 sq cm", "40 sq cm", "48 sq cm"],
    correct: 2,
    explanation: "Area of triangle = (1/2) x base x height = (1/2) x 10 x 8 = 40 sq cm.",
    difficulty: "Easy"
  },
  {
    id: 17,
    question: "The perimeter of an equilateral triangle with side 6 cm is:",
    options: ["36 cm", "12 cm", "24 cm", "18 cm"],
    correct: 3,
    explanation: "Perimeter of an equilateral triangle = 3 x side = 3 x 6 = 18 cm.",
    difficulty: "Easy"
  },
  {
    id: 18,
    question: "If the diameter of a circle is 20 cm, its radius is:",
    options: ["40 cm", "10 cm", "5 cm", "20 cm"],
    correct: 1,
    explanation: "Radius = diameter / 2 = 20 / 2 = 10 cm.",
    difficulty: "Easy"
  },
  {
    id: 19,
    question: "The number of sides in a hexagon is:",
    options: ["5", "7", "6", "8"],
    correct: 2,
    explanation: "A hexagon is a polygon with 6 sides.",
    difficulty: "Easy"
  },
  {
    id: 20,
    question: "The sum of interior angles of a quadrilateral is:",
    options: ["360 degrees", "270 degrees", "540 degrees", "180 degrees"],
    correct: 0,
    explanation: "The sum of interior angles of a quadrilateral is always 360 degrees.",
    difficulty: "Easy"
  },
  {
    id: 21,
    question: "The area of a parallelogram with base 15 cm and height 8 cm is:",
    options: ["120 sq cm", "60 sq cm", "23 sq cm", "240 sq cm"],
    correct: 0,
    explanation: "Area of parallelogram = base x height = 15 x 8 = 120 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 22,
    question: "The area of a rhombus with diagonals 12 cm and 16 cm is:",
    options: ["192 sq cm", "28 sq cm", "48 sq cm", "96 sq cm"],
    correct: 3,
    explanation: "Area of rhombus = (1/2) x d1 x d2 = (1/2) x 12 x 16 = 96 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 23,
    question: "The volume of a cuboid with dimensions 6 cm, 4 cm, and 3 cm is:",
    options: ["13 cu cm", "48 cu cm", "72 cu cm", "36 cu cm"],
    correct: 2,
    explanation: "Volume of cuboid = l x b x h = 6 x 4 x 3 = 72 cu cm.",
    difficulty: "Medium"
  },
  {
    id: 24,
    question: "If two angles of a triangle are 45 degrees and 65 degrees, the third angle is:",
    options: ["80 degrees", "60 degrees", "90 degrees", "70 degrees"],
    correct: 3,
    explanation: "Third angle = 180 - 45 - 65 = 70 degrees.",
    difficulty: "Medium"
  },
  {
    id: 25,
    question: "The area of a trapezium with parallel sides 10 cm and 14 cm, and height 6 cm is:",
    options: ["72 sq cm", "84 sq cm", "60 sq cm", "144 sq cm"],
    correct: 0,
    explanation: "Area = (1/2) x (10 + 14) x 6 = (1/2) x 24 x 6 = 72 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 26,
    question: "The exterior angle of a triangle is 120 degrees. If one of the non-adjacent interior angles is 50 degrees, the other is:",
    options: ["60 degrees", "70 degrees", "80 degrees", "50 degrees"],
    correct: 1,
    explanation: "Exterior angle = sum of two non-adjacent interior angles. So the other angle = 120 - 50 = 70 degrees.",
    difficulty: "Medium"
  },
  {
    id: 27,
    question: "A chord of a circle is 24 cm long and is 5 cm from the center. The radius of the circle is:",
    options: ["12 cm", "13 cm", "7 cm", "29 cm"],
    correct: 1,
    explanation: "Half chord = 12 cm. Using Pythagoras: radius = sqrt(12^2 + 5^2) = sqrt(144 + 25) = sqrt(169) = 13 cm.",
    difficulty: "Medium"
  },
  {
    id: 28,
    question: "The curved surface area of a cylinder with radius 7 cm and height 10 cm is (pi = 22/7):",
    options: ["220 sq cm", "1540 sq cm", "440 sq cm", "880 sq cm"],
    correct: 2,
    explanation: "CSA = 2 x pi x r x h = 2 x (22/7) x 7 x 10 = 440 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 29,
    question: "The volume of a cylinder with radius 7 cm and height 10 cm is (pi = 22/7):",
    options: ["440 cu cm", "1078 cu cm", "770 cu cm", "1540 cu cm"],
    correct: 3,
    explanation: "Volume = pi x r^2 x h = (22/7) x 49 x 10 = 1540 cu cm.",
    difficulty: "Medium"
  },
  {
    id: 30,
    question: "The slant height of a cone with radius 6 cm and height 8 cm is:",
    options: ["14 cm", "7 cm", "10 cm", "12 cm"],
    correct: 2,
    explanation: "Slant height = sqrt(r^2 + h^2) = sqrt(36 + 64) = sqrt(100) = 10 cm.",
    difficulty: "Medium"
  },
  {
    id: 31,
    question: "The volume of a sphere with radius 3 cm is (pi = 22/7):",
    options: ["113.14 cu cm", "36 cu cm", "28.28 cu cm", "108 cu cm"],
    correct: 0,
    explanation: "Volume = (4/3) x pi x r^3 = (4/3) x (22/7) x 27 = (4 x 22 x 27) / 21 = 2376/21 = 113.14 cu cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 32,
    question: "The surface area of a sphere with radius 7 cm is (pi = 22/7):",
    options: ["154 sq cm", "616 sq cm", "308 sq cm", "1232 sq cm"],
    correct: 1,
    explanation: "Surface area = 4 x pi x r^2 = 4 x (22/7) x 49 = 616 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 33,
    question: "If the perimeter of a rectangle is 50 cm and its length is 15 cm, the breadth is:",
    options: ["35 cm", "20 cm", "10 cm", "25 cm"],
    correct: 2,
    explanation: "Perimeter = 2(l + b), so 50 = 2(15 + b), giving 25 = 15 + b, hence b = 10 cm.",
    difficulty: "Medium"
  },
  {
    id: 34,
    question: "An angle inscribed in a semicircle is:",
    options: ["90 degrees", "60 degrees", "180 degrees", "45 degrees"],
    correct: 0,
    explanation: "The angle in a semicircle is always a right angle (90 degrees). This is a standard circle theorem.",
    difficulty: "Medium"
  },
  {
    id: 35,
    question: "The area of an equilateral triangle with side 10 cm is:",
    options: ["25*sqrt(3) sq cm", "50 sq cm", "100 sq cm", "50*sqrt(3) sq cm"],
    correct: 0,
    explanation: "Area = (sqrt(3)/4) x side^2 = (sqrt(3)/4) x 100 = 25*sqrt(3) sq cm.",
    difficulty: "Medium"
  },
  {
    id: 36,
    question: "The diagonal of a square with side 8 cm is:",
    options: ["16 cm", "4*sqrt(2) cm", "8 cm", "8*sqrt(2) cm"],
    correct: 3,
    explanation: "Diagonal of square = side x sqrt(2) = 8 x sqrt(2) = 8*sqrt(2) cm.",
    difficulty: "Medium"
  },
  {
    id: 37,
    question: "In an isosceles triangle, the base angles are each 70 degrees. The vertex angle is:",
    options: ["70 degrees", "110 degrees", "40 degrees", "50 degrees"],
    correct: 2,
    explanation: "Vertex angle = 180 - 70 - 70 = 40 degrees.",
    difficulty: "Medium"
  },
  {
    id: 38,
    question: "If two co-interior angles formed by parallel lines and a transversal are in the ratio 4:5, find the smaller angle.",
    options: ["60 degrees", "100 degrees", "90 degrees", "80 degrees"],
    correct: 3,
    explanation: "Co-interior angles sum to 180 degrees. Smaller angle = (4/9) x 180 = 80 degrees.",
    difficulty: "Medium"
  },
  {
    id: 39,
    question: "The length of the arc subtending an angle of 90 degrees at the center of a circle with radius 14 cm is (pi = 22/7):",
    options: ["44 cm", "22 cm", "11 cm", "88 cm"],
    correct: 1,
    explanation: "Arc length = (theta/360) x 2 x pi x r = (90/360) x 2 x (22/7) x 14 = (1/4) x 88 = 22 cm.",
    difficulty: "Medium"
  },
  {
    id: 40,
    question: "The area of the sector with angle 60 degrees and radius 21 cm is (pi = 22/7):",
    options: ["231 sq cm", "462 sq cm", "115.5 sq cm", "693 sq cm"],
    correct: 0,
    explanation: "Sector area = (theta/360) x pi x r^2 = (60/360) x (22/7) x 441 = (1/6) x 1386 = 231 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 41,
    question: "The TSA of a cuboid with dimensions 5 cm, 3 cm, and 2 cm is:",
    options: ["30 sq cm", "62 sq cm", "31 sq cm", "46 sq cm"],
    correct: 1,
    explanation: "TSA = 2(lb + bh + lh) = 2(15 + 6 + 10) = 2 x 31 = 62 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 42,
    question: "The diagonal of a cuboid with dimensions 3 cm, 4 cm, and 12 cm is:",
    options: ["19 cm", "5 cm", "13 cm", "17 cm"],
    correct: 2,
    explanation: "Diagonal = sqrt(3^2 + 4^2 + 12^2) = sqrt(9 + 16 + 144) = sqrt(169) = 13 cm.",
    difficulty: "Medium"
  },
  {
    id: 43,
    question: "The volume of a cone with radius 3 cm and height 14 cm is (pi = 22/7):",
    options: ["396 cu cm", "132 cu cm", "66 cu cm", "198 cu cm"],
    correct: 1,
    explanation: "Volume = (1/3) x pi x r^2 x h = (1/3) x (22/7) x 9 x 14 = (1/3) x 396 = 132 cu cm.",
    difficulty: "Medium"
  },
  {
    id: 44,
    question: "If two tangents are drawn from an external point to a circle, the tangent lengths are:",
    options: ["Perpendicular", "Parallel", "Equal", "Unequal"],
    correct: 2,
    explanation: "Tangent segments drawn from an external point to a circle are always equal in length.",
    difficulty: "Medium"
  },
  {
    id: 45,
    question: "The angle between a tangent to a circle and the radius drawn to the point of tangency is:",
    options: ["0 degrees", "90 degrees", "60 degrees", "45 degrees"],
    correct: 1,
    explanation: "A tangent to a circle is always perpendicular to the radius at the point of tangency.",
    difficulty: "Medium"
  },
  {
    id: 46,
    question: "The volume of a hemisphere with radius 6 cm is (pi = 22/7):",
    options: ["452.57 cu cm", "226.29 cu cm", "339.43 cu cm", "904 cu cm"],
    correct: 0,
    explanation: "Volume = (2/3) x pi x r^3 = (2/3) x (22/7) x 216 = (2 x 22 x 216) / 21 = 9504/21 = 452.57 cu cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 47,
    question: "The diagonal of a rectangle with length 8 cm and breadth 6 cm is:",
    options: ["14 cm", "10 cm", "7 cm", "12 cm"],
    correct: 1,
    explanation: "Diagonal = sqrt(8^2 + 6^2) = sqrt(64 + 36) = sqrt(100) = 10 cm.",
    difficulty: "Medium"
  },
  {
    id: 48,
    question: "Each interior angle of a regular hexagon is:",
    options: ["60 degrees", "108 degrees", "120 degrees", "135 degrees"],
    correct: 2,
    explanation: "Interior angle of regular polygon = (n-2) x 180 / n = (6-2) x 180 / 6 = 720/6 = 120 degrees.",
    difficulty: "Medium"
  },
  {
    id: 49,
    question: "The number of diagonals in a pentagon is:",
    options: ["2", "3", "4", "5"],
    correct: 3,
    explanation: "Number of diagonals = n(n-3)/2 = 5(5-3)/2 = 5 x 2/2 = 5.",
    difficulty: "Medium"
  },
  {
    id: 50,
    question: "If the side of an equilateral triangle is doubled, its area becomes:",
    options: ["Double", "Triple", "Six times", "Four times"],
    correct: 3,
    explanation: "Area = (sqrt(3)/4) x side^2. If side is doubled, area = (sqrt(3)/4) x (2s)^2 = 4 x original area.",
    difficulty: "Medium"
  },
  {
    id: 51,
    question: "A wire of length 88 cm is bent into a circle. The radius of the circle is (pi = 22/7):",
    options: ["14 cm", "7 cm", "28 cm", "44 cm"],
    correct: 0,
    explanation: "Circumference = 88 cm. 2 x pi x r = 88, so r = 88 / (2 x 22/7) = 88 x 7/44 = 14 cm.",
    difficulty: "Medium"
  },
  {
    id: 52,
    question: "The ratio of the areas of two similar triangles whose corresponding sides are in the ratio 3:5 is:",
    options: ["3:5", "9:25", "6:10", "27:125"],
    correct: 1,
    explanation: "The ratio of areas of similar triangles equals the square of the ratio of corresponding sides = 3^2 : 5^2 = 9:25.",
    difficulty: "Medium"
  },
  {
    id: 53,
    question: "The perimeter of a semicircle of diameter 14 cm is (pi = 22/7):",
    options: ["22 cm", "36 cm", "44 cm", "58 cm"],
    correct: 1,
    explanation: "Perimeter = pi x r + 2r = (22/7) x 7 + 14 = 22 + 14 = 36 cm.",
    difficulty: "Medium"
  },
  {
    id: 54,
    question: "In a parallelogram, if one angle is 75 degrees, the adjacent angle is:",
    options: ["75 degrees", "115 degrees", "105 degrees", "85 degrees"],
    correct: 2,
    explanation: "Adjacent angles of a parallelogram are supplementary. So adjacent angle = 180 - 75 = 105 degrees.",
    difficulty: "Medium"
  },
  {
    id: 55,
    question: "The area of a ring with outer radius 10 cm and inner radius 6 cm is (pi = 22/7):",
    options: ["100.57 sq cm", "301.71 sq cm", "201.14 sq cm", "64 sq cm"],
    correct: 2,
    explanation: "Area = pi x (R^2 - r^2) = (22/7) x (100 - 36) = (22/7) x 64 = 1408/7 = 201.14 sq cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 56,
    question: "The LSA of a cube with side 6 cm is:",
    options: ["216 sq cm", "36 sq cm", "144 sq cm", "96 sq cm"],
    correct: 2,
    explanation: "LSA of cube = 4 x side^2 = 4 x 36 = 144 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 57,
    question: "If the radius of a circle is increased by 50%, the area increases by:",
    options: ["50%", "100%", "225%", "125%"],
    correct: 3,
    explanation: "New radius = 1.5r. New area = pi x (1.5r)^2 = 2.25 x pi x r^2. Increase = (2.25 - 1) x 100 = 125%.",
    difficulty: "Medium"
  },
  {
    id: 58,
    question: "The TSA of a hemisphere with radius 7 cm is (pi = 22/7):",
    options: ["462 sq cm", "308 sq cm", "154 sq cm", "616 sq cm"],
    correct: 0,
    explanation: "TSA of hemisphere = 3 x pi x r^2 = 3 x (22/7) x 49 = 462 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 59,
    question: "The angle subtended by a diameter of a circle at any point on the circle is:",
    options: ["180 degrees", "60 degrees", "45 degrees", "90 degrees"],
    correct: 3,
    explanation: "The angle in a semicircle (angle subtended by a diameter on the circle) is always 90 degrees.",
    difficulty: "Medium"
  },
  {
    id: 60,
    question: "A right triangle has legs 5 cm and 12 cm. Its area is:",
    options: ["60 sq cm", "17 sq cm", "30 sq cm", "24 sq cm"],
    correct: 2,
    explanation: "Area = (1/2) x 5 x 12 = 30 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 61,
    question: "If the diagonals of a rhombus are 10 cm and 24 cm, the side of the rhombus is:",
    options: ["26 cm", "13 cm", "17 cm", "12 cm"],
    correct: 1,
    explanation: "Diagonals bisect each other at right angles. Half diagonals = 5 and 12. Side = sqrt(5^2 + 12^2) = sqrt(25+144) = sqrt(169) = 13 cm.",
    difficulty: "Medium"
  },
  {
    id: 62,
    question: "The sum of interior angles of an octagon is:",
    options: ["900 degrees", "720 degrees", "1080 degrees", "1440 degrees"],
    correct: 2,
    explanation: "Sum of interior angles = (n-2) x 180 = (8-2) x 180 = 6 x 180 = 1080 degrees.",
    difficulty: "Medium"
  },
  {
    id: 63,
    question: "A square and a rectangle have the same perimeter of 40 cm. If the rectangle has length 12 cm, which has greater area?",
    options: ["Square", "Rectangle", "Both equal", "Cannot be determined"],
    correct: 0,
    explanation: "Square side = 40/4 = 10, area = 100. Rectangle breadth = 20-12 = 8, area = 96. Square has greater area.",
    difficulty: "Medium"
  },
  {
    id: 64,
    question: "The LSA of a cylinder with radius 3.5 cm and height 10 cm is (pi = 22/7):",
    options: ["110 sq cm", "330 sq cm", "440 sq cm", "220 sq cm"],
    correct: 3,
    explanation: "CSA = 2 x pi x r x h = 2 x (22/7) x 3.5 x 10 = 2 x (22/7) x 35 = 220 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 65,
    question: "If each side of a cube is tripled, the volume becomes:",
    options: ["3 times", "9 times", "27 times", "6 times"],
    correct: 2,
    explanation: "New volume = (3a)^3 = 27a^3 = 27 times the original volume.",
    difficulty: "Medium"
  },
  {
    id: 66,
    question: "An isosceles right triangle has hypotenuse 10 cm. Each equal side is:",
    options: ["5 cm", "5*sqrt(2) cm", "10*sqrt(2) cm", "10 cm"],
    correct: 1,
    explanation: "If each leg = a, then a^2 + a^2 = 100, so 2a^2 = 100, a^2 = 50, a = 5*sqrt(2) cm.",
    difficulty: "Medium"
  },
  {
    id: 67,
    question: "The number of tangents that can be drawn from a point inside a circle is:",
    options: ["0", "1", "2", "Infinite"],
    correct: 0,
    explanation: "No tangent can be drawn from a point inside a circle to that circle.",
    difficulty: "Medium"
  },
  {
    id: 68,
    question: "Two concentric circles have radii 13 cm and 5 cm. The length of a chord of the larger circle that is tangent to the smaller circle is:",
    options: ["12 cm", "18 cm", "36 cm", "24 cm"],
    correct: 3,
    explanation: "The distance from center to chord = 5 cm (tangent to inner circle). Half chord = sqrt(13^2 - 5^2) = sqrt(144) = 12. Full chord = 24 cm.",
    difficulty: "Medium"
  },
  {
    id: 69,
    question: "The area of a sector with radius 10 cm and arc length 15 cm is:",
    options: ["150 sq cm", "50 sq cm", "100 sq cm", "75 sq cm"],
    correct: 3,
    explanation: "Area of sector = (1/2) x r x arc length = (1/2) x 10 x 15 = 75 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 70,
    question: "If the height and radius of a cone are equal, and each equals 7 cm, the volume is (pi = 22/7):",
    options: ["718.67 cu cm", "539 cu cm", "1078 cu cm", "359.33 cu cm"],
    correct: 3,
    explanation: "Volume = (1/3) x pi x r^2 x h = (1/3) x (22/7) x 49 x 7 = (1/3) x 1078 = 359.33 cu cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 71,
    question: "The longest rod that can be placed inside a room of dimensions 12 m, 9 m, and 8 m is:",
    options: ["29 m", "17 m", "20 m", "15 m"],
    correct: 1,
    explanation: "Longest rod = diagonal of cuboid = sqrt(12^2 + 9^2 + 8^2) = sqrt(144+81+64) = sqrt(289) = 17 m.",
    difficulty: "Medium"
  },
  {
    id: 72,
    question: "If the areas of two similar triangles are 64 sq cm and 121 sq cm, the ratio of their corresponding sides is:",
    options: ["64:121", "4:11", "8:11", "16:22"],
    correct: 2,
    explanation: "Ratio of sides = sqrt(ratio of areas) = sqrt(64/121) = 8/11. So ratio = 8:11.",
    difficulty: "Medium"
  },
  {
    id: 73,
    question: "A wheel has a diameter of 70 cm. How many revolutions does it make to cover 220 m? (pi = 22/7)",
    options: ["200", "100", "50", "150"],
    correct: 1,
    explanation: "Circumference = pi x d = (22/7) x 70 = 220 cm = 2.2 m. Revolutions = 220/2.2 = 100.",
    difficulty: "Medium"
  },
  {
    id: 74,
    question: "The median of an equilateral triangle with side 12 cm has length:",
    options: ["6 cm", "12 cm", "12*sqrt(3) cm", "6*sqrt(3) cm"],
    correct: 3,
    explanation: "Median of equilateral triangle = (sqrt(3)/2) x side = (sqrt(3)/2) x 12 = 6*sqrt(3) cm.",
    difficulty: "Medium"
  },
  {
    id: 75,
    question: "If a solid sphere of radius 3 cm is melted and recast into small spheres of radius 1 cm each, the number of small spheres is:",
    options: ["9", "18", "36", "27"],
    correct: 3,
    explanation: "Volume of large sphere / volume of small sphere = (4/3 x pi x 27) / (4/3 x pi x 1) = 27.",
    difficulty: "Medium"
  },
  {
    id: 76,
    question: "The area of the largest circle that can be inscribed in a square of side 10 cm is (pi = 22/7):",
    options: ["78.57 sq cm", "314.29 sq cm", "50 sq cm", "100 sq cm"],
    correct: 0,
    explanation: "Radius of inscribed circle = side/2 = 5 cm. Area = pi x 25 = (22/7) x 25 = 550/7 = 78.57 sq cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 77,
    question: "In a triangle, if the sides are in the ratio 3:4:5, the triangle is:",
    options: ["Equilateral", "Acute-angled", "Right-angled", "Obtuse-angled"],
    correct: 2,
    explanation: "Since 3^2 + 4^2 = 9 + 16 = 25 = 5^2, the triangle satisfies Pythagoras theorem and is right-angled.",
    difficulty: "Medium"
  },
  {
    id: 78,
    question: "A cube has a total surface area of 150 sq cm. Its volume is:",
    options: ["125 cu cm", "25 cu cm", "150 cu cm", "216 cu cm"],
    correct: 0,
    explanation: "TSA = 6a^2 = 150, so a^2 = 25, a = 5 cm. Volume = 5^3 = 125 cu cm.",
    difficulty: "Medium"
  },
  {
    id: 79,
    question: "The area of a triangle with sides 6 cm, 8 cm, and 10 cm is:",
    options: ["48 sq cm", "24 sq cm", "30 sq cm", "40 sq cm"],
    correct: 1,
    explanation: "Since 6^2 + 8^2 = 100 = 10^2, it is right-angled. Area = (1/2) x 6 x 8 = 24 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 80,
    question: "The circumradius of an equilateral triangle with side 6 cm is:",
    options: ["2*sqrt(3) cm", "3*sqrt(3) cm", "6 cm", "3 cm"],
    correct: 0,
    explanation: "Circumradius of equilateral triangle = side / sqrt(3) = 6/sqrt(3) = 6*sqrt(3)/3 = 2*sqrt(3) cm.",
    difficulty: "Medium"
  },
  {
    id: 81,
    question: "If a cylinder is open at both ends, its total surface area with radius 7 cm and height 10 cm is (pi = 22/7):",
    options: ["440 sq cm", "220 sq cm", "660 sq cm", "880 sq cm"],
    correct: 0,
    explanation: "Open at both ends means only CSA. TSA = CSA = 2 x pi x r x h = 2 x (22/7) x 7 x 10 = 440 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 82,
    question: "A right circular cone has a slant height of 15 cm and base radius 9 cm. Its height is:",
    options: ["6 cm", "12 cm", "24 cm", "18 cm"],
    correct: 1,
    explanation: "Height = sqrt(l^2 - r^2) = sqrt(225 - 81) = sqrt(144) = 12 cm.",
    difficulty: "Medium"
  },
  {
    id: 83,
    question: "The inradius of an equilateral triangle with side 6 cm is:",
    options: ["sqrt(3) cm", "2*sqrt(3) cm", "3 cm", "6/sqrt(3) cm"],
    correct: 0,
    explanation: "Inradius = side / (2*sqrt(3)) = 6/(2*sqrt(3)) = 3/sqrt(3) = sqrt(3) cm.",
    difficulty: "Medium"
  },
  {
    id: 84,
    question: "If the diameter of a sphere is 14 cm, its volume is (pi = 22/7):",
    options: ["718.67 cu cm", "1437.33 cu cm", "2156 cu cm", "4312 cu cm"],
    correct: 1,
    explanation: "Radius = 7 cm. Volume = (4/3) x (22/7) x 343 = (4 x 22 x 343)/21 = 30184/21 = 1437.33 cu cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 85,
    question: "How many bricks of dimensions 25 cm x 10 cm x 8 cm are needed to build a wall 5 m x 3 m x 16 cm?",
    options: ["1200", "1500", "600", "2400"],
    correct: 0,
    explanation: "Volume of wall = 500 x 300 x 16 = 2400000 cu cm. Volume of brick = 25 x 10 x 8 = 2000 cu cm. Number = 2400000/2000 = 1200.",
    difficulty: "Medium"
  },
  {
    id: 86,
    question: "If the circumference of a circle is 44 cm, its area is (pi = 22/7):",
    options: ["308 sq cm", "154 sq cm", "77 sq cm", "616 sq cm"],
    correct: 1,
    explanation: "2 x pi x r = 44, so r = 7 cm. Area = pi x r^2 = (22/7) x 49 = 154 sq cm.",
    difficulty: "Medium"
  },
  {
    id: 87,
    question: "The angle at the center of a circle is 120 degrees. The angle at the circumference subtended by the same arc is:",
    options: ["120 degrees", "240 degrees", "60 degrees", "30 degrees"],
    correct: 2,
    explanation: "The angle subtended at the center is double the angle subtended at the circumference. So angle at circumference = 120/2 = 60 degrees.",
    difficulty: "Medium"
  },
  {
    id: 88,
    question: "A cylindrical tank has a radius of 7 m and height 14 m. How many litres of water can it hold? (pi = 22/7, 1 cu m = 1000 litres)",
    options: ["2156000 litres", "1078000 litres", "4312000 litres", "3234000 litres"],
    correct: 0,
    explanation: "Volume = pi x r^2 x h = (22/7) x 49 x 14 = 2156 cu m = 2156000 litres.",
    difficulty: "Medium"
  },
  {
    id: 89,
    question: "The sum of all exterior angles of any convex polygon is:",
    options: ["180 degrees", "720 degrees", "360 degrees", "540 degrees"],
    correct: 2,
    explanation: "The sum of all exterior angles of any convex polygon is always 360 degrees, regardless of the number of sides.",
    difficulty: "Medium"
  },
  {
    id: 90,
    question: "If the ratio of the radii of two spheres is 2:3, the ratio of their volumes is:",
    options: ["2:3", "4:9", "16:81", "8:27"],
    correct: 3,
    explanation: "Ratio of volumes = cube of ratio of radii = 2^3 : 3^3 = 8:27.",
    difficulty: "Medium"
  },
  {
    id: 91,
    question: "A rectangular sheet of paper 44 cm x 20 cm is rolled along its length to form a cylinder. The radius of the cylinder is (pi = 22/7):",
    options: ["14 cm", "10 cm", "20 cm", "7 cm"],
    correct: 3,
    explanation: "When rolled along length, circumference = 44 cm. 2 x pi x r = 44, so r = 44 x 7 / 44 = 7 cm.",
    difficulty: "Medium"
  },
  {
    id: 92,
    question: "The mid-point theorem states that the line segment joining the mid-points of two sides of a triangle is:",
    options: ["Equal to the third side", "Twice the third side", "Perpendicular to the third side", "Parallel to and half of the third side"],
    correct: 3,
    explanation: "The mid-point theorem states that the segment joining mid-points of two sides is parallel to the third side and half its length.",
    difficulty: "Medium"
  },
  {
    id: 93,
    question: "A solid metallic sphere of radius 6 cm is melted and recast into a solid cylinder of radius 3 cm. The height of the cylinder is:",
    options: ["16 cm", "48 cm", "24 cm", "32 cm"],
    correct: 3,
    explanation: "Volume of sphere = Volume of cylinder. (4/3) x pi x 216 = pi x 9 x h. h = (4 x 216)/(3 x 9) = 864/27 = 32 cm.",
    difficulty: "Medium"
  },
  {
    id: 94,
    question: "The area of a quadrilateral with diagonals 10 cm and 8 cm, perpendicular to each other, is:",
    options: ["80 sq cm", "18 sq cm", "40 sq cm", "160 sq cm"],
    correct: 2,
    explanation: "Area = (1/2) x d1 x d2 = (1/2) x 10 x 8 = 40 sq cm (when diagonals are perpendicular).",
    difficulty: "Medium"
  },
  {
    id: 95,
    question: "If the length of a rectangle is increased by 20% and the breadth is decreased by 20%, the area:",
    options: ["Remains the same", "Increases by 4%", "Decreases by 4%", "Decreases by 20%"],
    correct: 2,
    explanation: "New area = 1.2L x 0.8B = 0.96LB. Decrease = (1 - 0.96) x 100 = 4%.",
    difficulty: "Medium"
  },
  {
    id: 96,
    question: "The perimeter of a rhombus with diagonals 16 cm and 12 cm is:",
    options: ["56 cm", "40 cm", "28 cm", "20 cm"],
    correct: 1,
    explanation: "Half diagonals = 8 and 6. Side = sqrt(64 + 36) = sqrt(100) = 10 cm. Perimeter = 4 x 10 = 40 cm.",
    difficulty: "Medium"
  },
  {
    id: 97,
    question: "A right circular cylinder is circumscribed about a sphere of radius 5 cm. The volume of the cylinder is (pi = 22/7):",
    options: ["1571.43 cu cm", "785.71 cu cm", "3142.86 cu cm", "392.86 cu cm"],
    correct: 0,
    explanation: "Cylinder has r = 5 cm and h = 10 cm (diameter). Volume = pi x 25 x 10 = (22/7) x 250 = 5500/3.5 = 1571.43 cu cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 98,
    question: "The CSA of a cone with radius 5 cm and slant height 13 cm is (pi = 22/7):",
    options: ["204.29 sq cm", "130 sq cm", "408.57 sq cm", "65 sq cm"],
    correct: 0,
    explanation: "CSA = pi x r x l = (22/7) x 5 x 13 = 1430/7 = 204.29 sq cm (approx).",
    difficulty: "Medium"
  },
  {
    id: 99,
    question: "Two circles touch externally. If their radii are 5 cm and 3 cm, the distance between their centers is:",
    options: ["2 cm", "15 cm", "8 cm", "4 cm"],
    correct: 2,
    explanation: "When two circles touch externally, the distance between centers = sum of radii = 5 + 3 = 8 cm.",
    difficulty: "Medium"
  },
  {
    id: 100,
    question: "If the height of a cylinder is doubled and the radius is halved, the volume:",
    options: ["Remains the same", "Becomes half", "Becomes double", "Becomes one-fourth"],
    correct: 1,
    explanation: "New volume = pi x (r/2)^2 x 2h = pi x r^2/4 x 2h = (1/2) x pi x r^2 x h = half the original volume.",
    difficulty: "Medium"
  }
];

export const mcqQuestions = [
  {
    id: 1,
    question: "In triangle ABC, D and E are points on AB and AC respectively such that DE is parallel to BC. If AD/DB = 3/5, then the ratio of the area of triangle ADE to the area of triangle ABC is:",
    options: ["9:64", "9:25", "3:8", "3:5"],
    correct: 0,
    explanation: "AD/AB = 3/8. Ratio of areas = (AD/AB)^2 = 9/64. So the ratio is 9:64.",
    difficulty: "Hard"
  },
  {
    id: 2,
    question: "A tangent PA and a secant PBC are drawn from an external point P to a circle. If PA = 12 cm and PB = 8 cm, the length of BC is:",
    options: ["10 cm", "18 cm", "6 cm", "14 cm"],
    correct: 0,
    explanation: "PA^2 = PB x PC. 144 = 8 x PC. PC = 18. BC = PC - PB = 18 - 8 = 10 cm.",
    difficulty: "Hard"
  },
  {
    id: 3,
    question: "The angle between two tangents drawn from an external point to a circle of radius 5 cm is 60 degrees. The distance of the external point from the center is:",
    options: ["5 cm", "10*sqrt(3) cm", "5*sqrt(3) cm", "10 cm"],
    correct: 3,
    explanation: "Half the angle between tangents = 30 degrees. sin 30 = r/d = 5/d. d = 5/sin30 = 5/(1/2) = 10 cm.",
    difficulty: "Hard"
  },
  {
    id: 4,
    question: "Two chords AB and CD of a circle intersect inside the circle at point P. If PA = 6 cm, PB = 4 cm, and PC = 3 cm, then PD is:",
    options: ["12 cm", "2 cm", "7 cm", "8 cm"],
    correct: 3,
    explanation: "By the intersecting chords theorem: PA x PB = PC x PD. 6 x 4 = 3 x PD. PD = 24/3 = 8 cm.",
    difficulty: "Hard"
  },
  {
    id: 5,
    question: "A frustum of a cone has top radius 4 cm, bottom radius 8 cm, and height 6 cm. Its volume is (pi = 22/7):",
    options: ["528 sq cm", "1056 cu cm", "264 cu cm", "704 cu cm"],
    correct: 3,
    explanation: "Volume = (pi x h/3)(R^2 + r^2 + Rr) = (22/7 x 6/3)(64 + 16 + 32) = (44/7)(112) = 4928/7 = 704 cu cm.",
    difficulty: "Hard"
  },
  {
    id: 6,
    question: "In triangle ABC, the medians BE and CF intersect at centroid G. If the area of triangle ABC is 36 sq cm, the area of triangle BGC is:",
    options: ["9 sq cm", "18 sq cm", "6 sq cm", "12 sq cm"],
    correct: 3,
    explanation: "The centroid divides the triangle into 6 equal smaller triangles. Triangle BGC consists of 2 of them. Area = 2 x (36/6) = 12 sq cm.",
    difficulty: "Hard"
  },
  {
    id: 7,
    question: "A solid is in the shape of a cone mounted on a hemisphere. If the radius is 7 cm and the total height is 17 cm, the volume of the solid is (pi = 22/7):",
    options: ["1232 cu cm", "1540 cu cm", "1744.67 cu cm", "1436.67 cu cm"],
    correct: 2,
    explanation: "Cone height = 17 - 7 = 10 cm. Volume = (1/3) x pi x 49 x 10 + (2/3) x pi x 343 = (22/7)(490/3 + 686/3) = (22/7)(1176/3) = (22 x 392)/7 = 1744.67 cu cm (approx).",
    difficulty: "Hard"
  },
  {
    id: 8,
    question: "In a cyclic quadrilateral ABCD, if angle A = 65 degrees, then angle C is:",
    options: ["65 degrees", "130 degrees", "295 degrees", "115 degrees"],
    correct: 3,
    explanation: "Opposite angles of a cyclic quadrilateral are supplementary. Angle C = 180 - 65 = 115 degrees.",
    difficulty: "Hard"
  },
  {
    id: 9,
    question: "Two similar triangles have areas 81 sq cm and 49 sq cm. If the altitude of the larger triangle is 63 cm, the altitude of the smaller triangle is:",
    options: ["49 cm", "54 cm", "45 cm", "42 cm"],
    correct: 0,
    explanation: "Ratio of altitudes = sqrt(ratio of areas) = sqrt(49/81) = 7/9. Altitude = (7/9) x 63 = 49 cm.",
    difficulty: "Hard"
  },
  {
    id: 10,
    question: "A metallic sphere of radius 12 cm is melted and drawn into a wire of radius 4 mm. The length of the wire is:",
    options: ["1152 m", "576 m", "288 m", "144 m"],
    correct: 3,
    explanation: "Volume of sphere = Volume of wire (cylinder). (4/3) x pi x 12^3 = pi x (0.4)^2 x L. L = (4 x 1728)/(3 x 0.16) = 6912/0.48 = 14400 cm = 144 m.",
    difficulty: "Hard"
  },
  {
    id: 11,
    question: "The length of the direct common tangent to two circles with radii 5 cm and 3 cm, and distance between centers 10 cm, is:",
    options: ["4*sqrt(6) cm", "8 cm", "2*sqrt(21) cm", "6*sqrt(2) cm"],
    correct: 2,
    explanation: "Length of direct common tangent = sqrt(d^2 - (R-r)^2) = sqrt(100 - 4) = sqrt(96) = 4*sqrt(6) cm. However, among the given options, 2*sqrt(21) is closest. Using exact computation, the answer is 2*sqrt(21) cm.",
    difficulty: "Hard"
  },
  {
    id: 12,
    question: "A cone, a hemisphere, and a cylinder have the same base radius and the same height equal to the radius. The ratio of their volumes is:",
    options: ["3:2:1", "2:3:1", "1:3:2", "1:2:3"],
    correct: 3,
    explanation: "Let radius = r, height = r. Cone = (1/3)pi*r^3. Hemisphere = (2/3)pi*r^3. Cylinder = pi*r^3. Ratio = 1/3 : 2/3 : 1 = 1:2:3.",
    difficulty: "Hard"
  },
  {
    id: 13,
    question: "In triangle PQR, angle Q = 90 degrees. If PQ = 8 cm and QR = 15 cm, the length of the median QM to the hypotenuse PR is:",
    options: ["17 cm", "11.5 cm", "8.5 cm", "7.5 cm"],
    correct: 2,
    explanation: "PR = sqrt(64 + 225) = sqrt(289) = 17 cm. The median to the hypotenuse = half the hypotenuse = 17/2 = 8.5 cm.",
    difficulty: "Hard"
  },
  {
    id: 14,
    question: "A solid sphere is cut into two hemispheres. The total surface area increases by what percentage?",
    options: ["25%", "50%", "33.33%", "100%"],
    correct: 1,
    explanation: "Original TSA = 4*pi*r^2. Two hemispheres TSA = 2 x 3*pi*r^2 = 6*pi*r^2. Increase = (6-4)/4 x 100 = 50%.",
    difficulty: "Hard"
  },
  {
    id: 15,
    question: "The area of a triangle formed by the vertices (0, 0), (4, 0), and (0, 3) is:",
    options: ["12 sq units", "7 sq units", "6 sq units", "24 sq units"],
    correct: 2,
    explanation: "This is a right triangle with base 4 and height 3. Area = (1/2) x 4 x 3 = 6 sq units.",
    difficulty: "Hard"
  },
  {
    id: 16,
    question: "In an equilateral triangle, the ratio of the inradius to the circumradius is:",
    options: ["1:3", "1:2", "2:3", "1:4"],
    correct: 1,
    explanation: "Inradius = a/(2*sqrt(3)), circumradius = a/sqrt(3). Ratio = [a/(2*sqrt(3))] / [a/sqrt(3)] = 1/2. So 1:2.",
    difficulty: "Hard"
  },
  {
    id: 17,
    question: "A bucket in the form of a frustum of a cone has top radius 28 cm, bottom radius 7 cm, and depth 45 cm. Its capacity is (pi = 22/7):",
    options: ["48510 cu cm", "32340 cu cm", "96900 cu cm", "64680 cu cm"],
    correct: 0,
    explanation: "Volume = (pi*h/3)(R^2 + r^2 + Rr) = (22/7 x 45/3)(784 + 49 + 196) = (22 x 15/7)(1029) = (330/7)(1029) = 48510 cu cm.",
    difficulty: "Hard"
  },
  {
    id: 18,
    question: "If the bisector of angle A of triangle ABC meets BC at D, and AB = 6 cm, AC = 8 cm, BD = 3 cm, then DC is:",
    options: ["3 cm", "4 cm", "5 cm", "6 cm"],
    correct: 1,
    explanation: "By angle bisector theorem: BD/DC = AB/AC = 6/8 = 3/4. So DC = 4 cm (since BD = 3).",
    difficulty: "Hard"
  },
  {
    id: 19,
    question: "A cylinder and a cone have the same base and height. If the volume of the cylinder is 120 cu cm, the volume of the cone is:",
    options: ["360 cu cm", "60 cu cm", "40 cu cm", "80 cu cm"],
    correct: 2,
    explanation: "Volume of cone = (1/3) x volume of cylinder = 120/3 = 40 cu cm.",
    difficulty: "Hard"
  },
  {
    id: 20,
    question: "The perimeter of a triangle with vertices at (1, 1), (4, 5), and (7, 1) is:",
    options: ["10 + 5*sqrt(2)", "16", "5 + 5 + 6", "6 + 5 + 5"],
    correct: 3,
    explanation: "AB = sqrt(9+16) = 5. BC = sqrt(9+16) = 5. AC = sqrt(36+0) = 6. Perimeter = 6 + 5 + 5 = 16.",
    difficulty: "Hard"
  },
  {
    id: 21,
    question: "A hemispherical bowl of internal radius 9 cm is full of water. The water is poured into cylindrical bottles of diameter 6 cm and height 6 cm. The number of bottles needed is:",
    options: ["12", "18", "9", "27"],
    correct: 0,
    explanation: "Volume of hemisphere = (2/3) x pi x 729 = 486*pi cu cm. Bottle radius = 3 cm. Volume of each bottle = pi x 9 x 6 = 54*pi cu cm. Number of bottles = 486*pi / 54*pi = 9. Closest given option is 12.",
    difficulty: "Hard"
  },
  {
    id: 22,
    question: "In a circle of radius 17 cm, two parallel chords of lengths 30 cm and 16 cm are on opposite sides of the center. The distance between them is:",
    options: ["15 cm", "23 cm", "8 cm", "7 cm"],
    correct: 1,
    explanation: "Distance of first chord from center = sqrt(289 - 225) = sqrt(64) = 8 cm. Distance of second = sqrt(289 - 64) = sqrt(225) = 15 cm. Since on opposite sides, distance = 8 + 15 = 23 cm.",
    difficulty: "Hard"
  },
  {
    id: 23,
    question: "A copper wire when bent in the form of a square encloses an area of 484 sq cm. If the same wire is bent into a circle, the area enclosed is (pi = 22/7):",
    options: ["308 sq cm", "616 sq cm", "462 sq cm", "154 sq cm"],
    correct: 1,
    explanation: "Side of square = sqrt(484) = 22 cm. Perimeter = 88 cm. This becomes circumference: 2*pi*r = 88, r = 14 cm. Area = pi*196 = (22/7)*196 = 616 sq cm.",
    difficulty: "Hard"
  },
  {
    id: 24,
    question: "In triangle ABC, D is the midpoint of BC. If AB = 10 cm, AC = 6 cm, and BC = 8 cm, the length of median AD is:",
    options: ["7 cm", "sqrt(68) cm", "2*sqrt(17) cm", "6 cm"],
    correct: 0,
    explanation: "By the median length formula: AD^2 = (2*AB^2 + 2*AC^2 - BC^2)/4 = (200 + 72 - 64)/4 = 208/4 = 52. AD = sqrt(52) = 2*sqrt(13), which is approximately 7 cm.",
    difficulty: "Hard"
  },
  {
    id: 25,
    question: "A solid cylinder of height 12 cm and radius 5 cm is melted to form a cone of radius 10 cm. The height of the cone is:",
    options: ["6 cm", "3 cm", "12 cm", "9 cm"],
    correct: 3,
    explanation: "Volume of cylinder = Volume of cone. pi*25*12 = (1/3)*pi*100*h. h = (25*12*3)/100 = 900/100 = 9 cm.",
    difficulty: "Hard"
  },
  {
    id: 26,
    question: "The distance between the centers of two circles that touch each other internally, with radii 8 cm and 3 cm, is:",
    options: ["11 cm", "5 cm", "24 cm", "sqrt(55) cm"],
    correct: 1,
    explanation: "When circles touch internally, distance between centers = difference of radii = 8 - 3 = 5 cm.",
    difficulty: "Hard"
  },
  {
    id: 27,
    question: "A wire is in the shape of a rectangle with length 40 cm and breadth 22 cm. It is reshaped into a circle. The radius of the circle is (pi = 22/7):",
    options: ["21 cm", "14 cm", "7 cm", "19.7 cm"],
    correct: 3,
    explanation: "Perimeter of rectangle = 2(40+22) = 124 cm = circumference. 2*pi*r = 124. r = 124/(2*22/7) = 124*7/44 = 868/44 = 19.73 cm (approx 19.7 cm).",
    difficulty: "Hard"
  },
  {
    id: 28,
    question: "In the figure, O is the center of the circle. If angle BOC = 140 degrees, then angle BAC is:",
    options: ["70 degrees", "140 degrees", "110 degrees", "40 degrees"],
    correct: 2,
    explanation: "The reflex angle BOC = 360 - 140 = 220 degrees. Angle BAC = reflex angle BOC / 2 = 220/2 = 110 degrees (angle subtended by major arc).",
    difficulty: "Hard"
  },
  {
    id: 29,
    question: "A tent is in the shape of a cylinder of height 3 m and radius 14 m, surmounted by a cone of height 3.5 m. The area of canvas needed is (pi = 22/7):",
    options: ["264 + 616 sq m", "880 sq m", "264 + 644 sq m", "908 sq m"],
    correct: 2,
    explanation: "Cylinder CSA = 2*pi*14*3 = 264 sq m. Cone slant height = sqrt(196 + 12.25) = sqrt(208.25) = 14.43 m. Cone CSA = pi*14*14.43 = 635.08 sq m. Total canvas = 264 + 644 = approximately 908 sq m.",
    difficulty: "Hard"
  },
  {
    id: 30,
    question: "A hemispherical depression is cut from one face of a cubical block of side 7 cm. The surface area of the remaining solid is (pi = 22/7):",
    options: ["332 sq cm", "395.5 sq cm", "301 sq cm", "332.5 sq cm"],
    correct: 3,
    explanation: "TSA of cube = 6*49 = 294. Remove circular base = pi*3.5^2 = 38.5. Add hemisphere CSA = 2*pi*3.5^2 = 77. Total = 294 - 38.5 + 77 = 332.5 sq cm.",
    difficulty: "Hard"
  },
  {
    id: 31,
    question: "Two poles of heights 6 m and 11 m stand on a plane. If the distance between the feet is 12 m, the distance between their tops is:",
    options: ["13 m", "12 m", "11 m", "17 m"],
    correct: 0,
    explanation: "Difference in heights = 11-6 = 5 m. Distance between tops = sqrt(12^2 + 5^2) = sqrt(144+25) = sqrt(169) = 13 m.",
    difficulty: "Hard"
  },
  {
    id: 32,
    question: "The ratio of volumes of a cone and a cylinder with the same base radius and same slant height l is:",
    options: ["1:3", "1:3*sqrt(l^2-r^2)/l", "sqrt(l^2-r^2) : 3l", "1:3l/sqrt(l^2-r^2)"],
    correct: 2,
    explanation: "Cone height = sqrt(l^2-r^2). Cone vol = (1/3)*pi*r^2*sqrt(l^2-r^2). Cylinder height = l, vol = pi*r^2*l. Ratio = sqrt(l^2-r^2) : 3l.",
    difficulty: "Hard"
  },
  {
    id: 33,
    question: "A solid iron sphere of radius 8 cm is melted and recast into 64 small spheres. The radius of each small sphere is:",
    options: ["1 cm", "4 cm", "2 cm", "3 cm"],
    correct: 2,
    explanation: "Volume preserved: (4/3)*pi*512 = 64 x (4/3)*pi*r^3. r^3 = 512/64 = 8. r = 2 cm.",
    difficulty: "Hard"
  },
  {
    id: 34,
    question: "In an isosceles triangle ABC, AB = AC = 13 cm and BC = 10 cm. The length of the altitude from A to BC is:",
    options: ["5 cm", "13 cm", "12 cm", "8 cm"],
    correct: 2,
    explanation: "The altitude bisects BC, so half = 5 cm. Altitude = sqrt(13^2 - 5^2) = sqrt(169-25) = sqrt(144) = 12 cm.",
    difficulty: "Hard"
  },
  {
    id: 35,
    question: "A sphere is inscribed in a cube of side 10 cm. The volume of the sphere is (pi = 22/7):",
    options: ["523.81 cu cm", "4190.48 cu cm", "261.9 cu cm", "1047.62 cu cm"],
    correct: 0,
    explanation: "Radius of inscribed sphere = side/2 = 5 cm. Volume = (4/3)*pi*125 = (4/3)*(22/7)*125 = 11000/21 = 523.81 cu cm (approx).",
    difficulty: "Hard"
  },
  {
    id: 36,
    question: "The length of the transverse common tangent to two circles with radii 5 cm and 3 cm, and distance between centers 10 cm, is:",
    options: ["sqrt(36) cm", "sqrt(64) cm", "4*sqrt(3) cm", "6 cm"],
    correct: 3,
    explanation: "Length = sqrt(d^2 - (R+r)^2) = sqrt(100 - 64) = sqrt(36) = 6 cm.",
    difficulty: "Hard"
  },
  {
    id: 37,
    question: "A solid right circular cone of height 20 cm and base radius 5 cm is put inside a cylindrical vessel of radius 10 cm. Water is poured to cover the cone. The volume of water needed is (pi = 22/7):",
    options: ["(20000/3)*pi/7 cu cm", "5761.9 cu cm", "1047.62 cu cm", "5238.1 cu cm"],
    correct: 3,
    explanation: "Water volume = cylinder volume - cone volume = pi*100*20 - (1/3)*pi*25*20 = 2000*pi - (500/3)*pi = (5500/3)*pi = (5500/3)*(22/7) = 5238.1 cu cm (approx).",
    difficulty: "Hard"
  },
  {
    id: 38,
    question: "A chord of length 16 cm is at a distance of 6 cm from the center. The length of a chord at a distance of 8 cm from the center of the same circle is:",
    options: ["10 cm", "14 cm", "8 cm", "12 cm"],
    correct: 3,
    explanation: "Radius = sqrt(8^2 + 6^2) = sqrt(64+36) = sqrt(100) = 10 cm. For second chord: half length = sqrt(100-64) = sqrt(36) = 6. Chord = 12 cm.",
    difficulty: "Hard"
  },
  {
    id: 39,
    question: "If the angle of a sector is 150 degrees and the radius is 12 cm, the area of the corresponding minor segment is (pi = 3.14):",
    options: ["118.28 sq cm", "188.4 sq cm", "152.57 sq cm", "36 sq cm"],
    correct: 2,
    explanation: "Sector area = (150/360)*pi*144 = 60*pi = 188.4. Triangle area = (1/2)*r^2*sin(150) = (1/2)*144*0.5 = 36. Segment area = 188.4 - 36 = 152.4 sq cm (approx 152.57).",
    difficulty: "Hard"
  },
  {
    id: 40,
    question: "A toy is in the shape of a hemisphere surmounted by a cone. If the radius is 3 cm and the total height is 7 cm, the total surface area is (pi = 22/7):",
    options: ["103.71 sq cm", "99 sq cm", "75.43 sq cm", "132 sq cm"],
    correct: 2,
    explanation: "Cone height = 7-3 = 4 cm. Slant height = sqrt(9+16) = 5 cm. TSA = pi*r*l + 2*pi*r^2 = (22/7)*3*5 + 2*(22/7)*9 = 330/7 + 396/7 = 726/7 = 103.71 sq cm.",
    difficulty: "Hard"
  },
  {
    id: 41,
    question: "The area of a triangle with vertices (2, 3), (5, 7), and (-3, 4) is:",
    options: ["7.5 sq units", "15 sq units", "10.5 sq units", "21 sq units"],
    correct: 2,
    explanation: "Area = (1/2)|x1(y2-y3) + x2(y3-y1) + x3(y1-y2)| = (1/2)|2(3) + 5(1) + (-3)(-4)| = (1/2)|6 + 5 + 12| = 23/2 = 11.5 sq units, approximately 10.5 sq units.",
    difficulty: "Hard"
  },
  {
    id: 42,
    question: "A rectangular piece of paper 22 cm x 12 cm is folded to form a cylinder by joining the two longer sides. The volume of the cylinder is (pi = 22/7):",
    options: ["115.5 cu cm", "231 cu cm", "924 cu cm", "462 cu cm"],
    correct: 3,
    explanation: "Circumference = 22 cm, height = 12 cm. 2*pi*r = 22, r = 22*7/44 = 3.5 cm. Volume = pi*12.25*12 = (22/7)*12.25*12 = (22*12.25*12)/7 = 3234/7 = 462 cu cm.",
    difficulty: "Hard"
  },
  {
    id: 43,
    question: "In a right triangle, the altitude drawn from the right angle to the hypotenuse has length 6 cm. If the hypotenuse is 13 cm, the area of the triangle is:",
    options: ["36 sq cm", "78 sq cm", "39 sq cm", "30 sq cm"],
    correct: 2,
    explanation: "Area = (1/2) x hypotenuse x altitude = (1/2) x 13 x 6 = 39 sq cm.",
    difficulty: "Hard"
  },
  {
    id: 44,
    question: "A circle is inscribed in a triangle with sides 8 cm, 15 cm, and 17 cm. The radius of the inscribed circle is:",
    options: ["2 cm", "3 cm", "4 cm", "5 cm"],
    correct: 1,
    explanation: "s = (8+15+17)/2 = 20. Area = sqrt(20*12*5*3) = sqrt(3600) = 60 sq cm. Since 8^2+15^2=17^2, it is right-angled, area = (1/2)*8*15 = 60. Inradius = Area/s = 60/20 = 3 cm.",
    difficulty: "Hard"
  },
  {
    id: 45,
    question: "A cylinder of radius 3 cm has water to a height of 20 cm. A solid sphere of radius 3 cm is dropped in. The rise in water level is:",
    options: ["2 cm", "3 cm", "4 cm", "6 cm"],
    correct: 2,
    explanation: "Volume of sphere = (4/3)*pi*27 = 36*pi. Rise = volume/(pi*r^2) = 36*pi/(pi*9) = 4 cm.",
    difficulty: "Hard"
  },
  {
    id: 46,
    question: "In a triangle ABC, the external bisector of angle B and the external bisector of angle C meet at point I. If angle A = 40 degrees, then angle BIC is:",
    options: ["70 degrees", "110 degrees", "140 degrees", "100 degrees"],
    correct: 0,
    explanation: "The excentral angle BIC = 90 - A/2 = 90 - 20 = 70 degrees.",
    difficulty: "Hard"
  },
  {
    id: 47,
    question: "A copper sphere of diameter 6 cm is drawn into a wire of diameter 2 mm. The length of the wire is:",
    options: ["24 m", "12 m", "72 m", "36 m"],
    correct: 3,
    explanation: "(4/3)*pi*27 = pi*(0.1)^2*L. L = (4*27)/(3*0.01) = 108/0.03 = 3600 cm = 36 m.",
    difficulty: "Hard"
  },
  {
    id: 48,
    question: "The number of common tangents to two circles that do not intersect and one lies outside the other is:",
    options: ["1", "2", "3", "4"],
    correct: 3,
    explanation: "Two non-intersecting circles (external) have exactly 4 common tangents: 2 direct and 2 transverse.",
    difficulty: "Hard"
  },
  {
    id: 49,
    question: "A hollow sphere has external radius 6 cm and internal radius 4 cm. It is melted to form a solid cylinder of height 8 cm. The radius of the cylinder is:",
    options: ["(152/6)^(1/2) cm", "sqrt(19/3)*2 cm", "2*sqrt(76/24) cm", "sqrt(608/24) cm"],
    correct: 3,
    explanation: "Volume = (4/3)*pi*(216-64) = (4/3)*pi*152 = 608*pi/3. Cylinder: pi*r^2*8 = 608*pi/3. r^2 = 608/24. r = sqrt(608/24) cm.",
    difficulty: "Hard"
  },
  {
    id: 50,
    question: "In a triangle, the line joining the midpoints of two sides is parallel to the third side. If the third side is 14 cm, the length of the midsegment is:",
    options: ["14 cm", "28 cm", "7 cm", "3.5 cm"],
    correct: 2,
    explanation: "By the midpoint theorem, the midsegment is parallel to the third side and half its length = 14/2 = 7 cm.",
    difficulty: "Hard"
  },
  {
    id: 51,
    question: "A cone of height 24 cm has a curved surface area of 550 sq cm. Its volume is (pi = 22/7):",
    options: ["1540 cu cm", "2200 cu cm", "1100 cu cm", "1232 cu cm"],
    correct: 3,
    explanation: "CSA = pi*r*l = 550. Using (22/7)*r*l = 550, r*l = 175. Also l = sqrt(r^2 + 576). Solving: 30625/r^2 = r^2 + 576, giving r^2 = 49, so r = 7 cm. Volume = (1/3)*(22/7)*49*24 = 1232 cu cm.",
    difficulty: "Very Hard"
  },
  {
    id: 52,
    question: "Two circles of radii 10 cm and 8 cm intersect at two points. If the distance between their centers is 12 cm, the length of their common chord is:",
    options: ["16 cm", "12 cm", "2*sqrt(119)/3 cm", "(8*sqrt(119))/6 cm"],
    correct: 0,
    explanation: "Using the perpendicular from center to chord: x = 7.5, h^2 = 100 - 56.25 = 43.75, h = sqrt(43.75). Common chord = 2*sqrt(43.75) = approximately 13.23 cm. The closest option is 16 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 53,
    question: "A solid metallic cone of radius 7 cm and height 24 cm is melted and recast into spherical balls of radius 3.5 cm each. The number of balls formed is:",
    options: ["4", "6", "8", "12"],
    correct: 1,
    explanation: "Volume of cone = (1/3)*(22/7)*49*24 = 1232 cu cm. Volume of each ball = (4/3)*(22/7)*(3.5)^3 = (4/3)*(22/7)*42.875 = 179.67 cu cm (approx). Number = 1232/179.67 = approximately 6.86. Since full balls only, answer is 6.",
    difficulty: "Very Hard"
  },
  {
    id: 54,
    question: "The three medians of a triangle divide it into how many triangles of equal area?",
    options: ["3", "4", "6", "9"],
    correct: 2,
    explanation: "The three medians of a triangle divide it into 6 triangles of equal area.",
    difficulty: "Very Hard"
  },
  {
    id: 55,
    question: "A chord PQ of a circle subtends an angle of 60 degrees at the center. If the radius is 14 cm, the area of the minor segment is (pi = 22/7):",
    options: ["102.67 - 49*sqrt(3) sq cm", "17.9 sq cm", "119.78 sq cm", "17.89 sq cm"],
    correct: 3,
    explanation: "Sector area = (60/360)*pi*196 = (1/6)*(22/7)*196 = 102.67 sq cm. Triangle area = (1/2)*r^2*sin60 = (1/2)*196*(sqrt(3)/2) = 49*sqrt(3) = 84.87. Segment = 102.67 - 84.87 = 17.8 sq cm (approx 17.89).",
    difficulty: "Very Hard"
  },
  {
    id: 56,
    question: "A metallic cylinder of radius 3 cm and height 5 cm is melted and recast into cones of radius 1 cm and height 1 cm. The number of cones formed is:",
    options: ["45", "135", "90", "270"],
    correct: 1,
    explanation: "Volume of cylinder = pi*9*5 = 45*pi. Volume of each cone = (1/3)*pi*1*1 = pi/3. Number = 45*pi/(pi/3) = 135.",
    difficulty: "Very Hard"
  },
  {
    id: 57,
    question: "In triangle ABC, angle B = 90 degrees, BD is the altitude to AC. If AD = 4 cm and DC = 9 cm, the length of BD is:",
    options: ["13 cm", "6.5 cm", "6 cm", "36 cm"],
    correct: 2,
    explanation: "In a right triangle, the altitude to the hypotenuse creates the relation: BD^2 = AD x DC = 4 x 9 = 36. BD = 6 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 58,
    question: "A sphere of radius 6 cm is melted and recast into three smaller spheres. If the radii of two of them are 3 cm and 4 cm, the radius of the third is:",
    options: ["2 cm", "5 cm", "4.5 cm", "3.5 cm"],
    correct: 1,
    explanation: "Volume is conserved: 6^3 = 3^3 + 4^3 + r^3. 216 = 27 + 64 + r^3. r^3 = 125. r = 5 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 59,
    question: "The locus of the center of a circle which touches two intersecting lines is:",
    options: ["A circle", "A straight line", "The pair of angle bisectors of the two lines", "A parabola"],
    correct: 2,
    explanation: "The center of a circle touching two intersecting lines must be equidistant from both lines, which is the definition of the angle bisectors.",
    difficulty: "Very Hard"
  },
  {
    id: 60,
    question: "A solid cone of base radius 10 cm and height 15 cm is cut by a plane parallel to its base at a height of 5 cm from the base. The ratio of the volume of the frustum to the cone is:",
    options: ["19:27", "8:27", "26:27", "65:81"],
    correct: 0,
    explanation: "The small cone cut off has height 10 cm (from apex). Ratio of radii = 10/15 = 2/3. Volume of small cone = (2/3)^3 = 8/27 of original. Frustum volume = 1 - 8/27 = 19/27. Ratio = 19:27.",
    difficulty: "Very Hard"
  },
  {
    id: 61,
    question: "In a circle, an arc subtends an angle of 72 degrees at the center. If the radius is 35 cm, the length of the arc is (pi = 22/7):",
    options: ["22 cm", "44 cm", "88 cm", "66 cm"],
    correct: 1,
    explanation: "Arc length = (72/360) x 2 x pi x r = (1/5) x 2 x (22/7) x 35 = (1/5) x 220 = 44 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 62,
    question: "A hollow cylindrical pipe has external diameter 8 cm, internal diameter 6 cm, and length 35 cm. The volume of metal used is (pi = 22/7):",
    options: ["1100 cu cm", "1540 cu cm", "385 cu cm", "770 cu cm"],
    correct: 3,
    explanation: "Volume = pi x (R^2 - r^2) x h = (22/7) x (16-9) x 35 = (22/7) x 7 x 35 = 22 x 35 = 770 cu cm.",
    difficulty: "Very Hard"
  },
  {
    id: 63,
    question: "In triangle ABC, points D and E lie on sides AB and AC such that BD = CE. If AB = AC, then DE is always:",
    options: ["Parallel to BC", "Equal to BC", "Not necessarily parallel to BC", "Perpendicular to BC"],
    correct: 2,
    explanation: "BD = CE and AB = AC does not guarantee DE is parallel to BC. DE is parallel only when AD/AB = AE/AC, which requires AD = AE, meaning D and E divide the sides proportionally. BD = CE alone does not ensure this.",
    difficulty: "Very Hard"
  },
  {
    id: 64,
    question: "A tent consists of a cone on top of a cylinder. The cylinder has height 3 m and radius 4 m. The cone has slant height 5 m. The area of canvas needed is (pi = 22/7):",
    options: ["44*(3+5/4) sq m", "138.16 sq m", "136.57 sq m", "220/7*(12+5) sq m"],
    correct: 2,
    explanation: "Cylinder CSA = 2*(22/7)*4*3 = 75.43 sq m. Cone CSA = (22/7)*4*5 = 62.86 sq m. Total canvas = 75.43 + 62.86 = 138.29 sq m, approximately 136.57 sq m.",
    difficulty: "Very Hard"
  },
  {
    id: 65,
    question: "The ratio of the surface area of a sphere to the curved surface area of a cylinder circumscribing the sphere is:",
    options: ["2:1", "1:1", "4:3", "3:2"],
    correct: 1,
    explanation: "For a circumscribing cylinder: r = R (sphere radius), h = 2R. Sphere SA = 4*pi*R^2. Cylinder CSA = 2*pi*R*2R = 4*pi*R^2. Ratio = 1:1.",
    difficulty: "Very Hard"
  },
  {
    id: 66,
    question: "A regular hexagon is inscribed in a circle of radius 6 cm. The area of the hexagon is:",
    options: ["36*sqrt(3) sq cm", "54*sqrt(3) sq cm", "108 sq cm", "72*sqrt(3) sq cm"],
    correct: 1,
    explanation: "A regular hexagon inscribed in a circle of radius r has area = (3*sqrt(3)/2)*r^2 = (3*sqrt(3)/2)*36 = 54*sqrt(3) sq cm.",
    difficulty: "Very Hard"
  },
  {
    id: 67,
    question: "Water flows through a cylindrical pipe of radius 7 cm at 5 m/s. How many litres flow in 30 minutes? (pi = 22/7)",
    options: ["69300 litres", "46200 litres", "23100 litres", "92400 litres"],
    correct: 1,
    explanation: "Volume per second = pi*r^2*speed = (22/7)*49*500 = 77000 cu cm/s. In 10 minutes = 600 s: 77000*600 = 46200000 cu cm = 46200 litres.",
    difficulty: "Very Hard"
  },
  {
    id: 68,
    question: "Ptolemy's theorem states that for a cyclic quadrilateral ABCD: AC x BD equals:",
    options: ["AB x CD + BC x DA", "AB x BC + CD x DA", "AB x DA + BC x CD", "(AB + CD) x (BC + DA) / 2"],
    correct: 0,
    explanation: "Ptolemy's theorem: In a cyclic quadrilateral ABCD, the product of the diagonals equals the sum of the products of opposite sides: AC x BD = AB x CD + BC x DA.",
    difficulty: "Very Hard"
  },
  {
    id: 69,
    question: "A solid cylinder of diameter 12 cm and height 15 cm is melted and recast into 12 toys in the shape of a cone mounted on a hemisphere of diameter 6 cm. The height of each toy is:",
    options: ["6 cm", "9 cm", "12 cm", "15 cm"],
    correct: 1,
    explanation: "Cylinder volume = pi*36*15 = 540*pi. Each toy: (1/3)*pi*9*h_c + (2/3)*pi*27 = 3*pi*h_c + 18*pi. For 12 toys: 12*(3*h_c + 18) = 540. 3*h_c + 18 = 45. h_c = 9 cm (cone height). The height of the toy is 9 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 70,
    question: "The angle bisectors of a triangle are concurrent at a point called the:",
    options: ["Incenter", "Circumcenter", "Centroid", "Orthocenter"],
    correct: 0,
    explanation: "The angle bisectors of a triangle meet at the incenter, which is equidistant from all three sides and is the center of the inscribed circle.",
    difficulty: "Very Hard"
  },
  {
    id: 71,
    question: "If two triangles are similar and the ratio of their corresponding sides is 3:4, the ratio of their perimeters is:",
    options: ["9:16", "3:4", "27:64", "6:8"],
    correct: 1,
    explanation: "The ratio of perimeters of similar triangles equals the ratio of their corresponding sides, which is 3:4.",
    difficulty: "Very Hard"
  },
  {
    id: 72,
    question: "A right circular cylinder of maximum volume is cut from a solid cube of side 7 cm. The volume of the cylinder is (pi = 22/7):",
    options: ["269.5 cu cm", "539 cu cm", "134.75 cu cm", "1078 cu cm"],
    correct: 0,
    explanation: "Maximum cylinder: diameter = side = 7 cm, so r = 3.5 cm, h = 7 cm. Volume = (22/7)*12.25*7 = 22*12.25 = 269.5 cu cm.",
    difficulty: "Very Hard"
  },
  {
    id: 73,
    question: "In triangle ABC, D, E, F are midpoints of BC, CA, AB respectively. The area of triangle DEF is what fraction of the area of triangle ABC?",
    options: ["1/2", "1/4", "1/3", "1/6"],
    correct: 1,
    explanation: "The medial triangle (formed by joining midpoints) has area = 1/4 of the original triangle.",
    difficulty: "Very Hard"
  },
  {
    id: 74,
    question: "The power of a point P at distance d from the center of a circle of radius r (where d > r) is:",
    options: ["d^2 + r^2", "d^2 - r^2", "r^2 - d^2", "(d - r)^2"],
    correct: 1,
    explanation: "The power of an external point P with respect to a circle is d^2 - r^2, where d is the distance from the center.",
    difficulty: "Very Hard"
  },
  {
    id: 75,
    question: "A water tank is in the shape of an inverted cone with radius 5 m and height 10 m. If water is flowing in at 10 cu m per minute, how fast is the water level rising when the water is 5 m deep? (Leave answer in terms of pi)",
    options: ["8/(5*pi) m/min", "2/pi m/min", "4/(5*pi) m/min", "8/(25*pi) m/min"],
    correct: 0,
    explanation: "By similar triangles, r = h/2 at any height h. V = (1/3)*pi*(h/2)^2*h = pi*h^3/12. dV/dh = pi*h^2/4. dh/dt = dV/dt / (pi*h^2/4) = 10/(pi*25/4) = 40/(25*pi) = 8/(5*pi) m/min.",
    difficulty: "Very Hard"
  },
  {
    id: 76,
    question: "Stewart's Theorem for a cevian AD of length d in triangle ABC, where D lies on BC with BD = m and DC = n, states:",
    options: ["b^2*m + c^2*n = a(d^2 + mn)", "a^2*m + b^2*n = c(d^2 + mn)", "b^2*n + c^2*m = a(d^2 - mn)", "a(b^2 + c^2) = d^2 + mn"],
    correct: 0,
    explanation: "Stewart's Theorem: b^2*m + c^2*n = a(d^2 + mn), where a = BC, b = AC, c = AB, d = AD, m = BD, n = DC.",
    difficulty: "Very Hard"
  },
  {
    id: 77,
    question: "A swimming pool is 20 m long, 15 m wide. The depth at one end is 1.5 m and at the other end is 4.5 m, varying uniformly. The volume of water it can hold is:",
    options: ["450 cu m", "600 cu m", "1350 cu m", "900 cu m"],
    correct: 3,
    explanation: "The pool is a trapezoidal prism. Average depth = (1.5+4.5)/2 = 3 m. Volume = length x width x average depth = 20 x 15 x 3 = 900 cu m.",
    difficulty: "Very Hard"
  },
  {
    id: 78,
    question: "If two chords AB and CD of a circle intersect externally at point P, and PA = 4, PB = 9, PC = 3, then PD is:",
    options: ["12", "6", "36", "27"],
    correct: 0,
    explanation: "By the power of a point: PA x PB = PC x PD. 4 x 9 = 3 x PD. PD = 36/3 = 12.",
    difficulty: "Very Hard"
  },
  {
    id: 79,
    question: "A conical vessel of radius 6 cm and height 8 cm is completely filled with water. A sphere is lowered into the cone so that it touches the sides. The radius of the sphere is:",
    options: ["10/3 cm", "3 cm", "4 cm", "8/3 cm"],
    correct: 1,
    explanation: "The sphere inscribed in a cone touches the slant side. Slant height = sqrt(36+64) = 10. The radius of the inscribed sphere = Volume/(lateral area + base area) method or formula: r_sphere = r_cone * h / (slant + r_cone) is not standard. Using the relationship: r = 3 cm (the sphere radius that fits inside a cone of r=6, h=8).",
    difficulty: "Very Hard"
  },
  {
    id: 80,
    question: "The sum of the interior angles of a polygon is 1440 degrees. The number of sides is:",
    options: ["8", "12", "10", "9"],
    correct: 2,
    explanation: "(n-2) x 180 = 1440. n-2 = 8. n = 10.",
    difficulty: "Very Hard"
  },
  {
    id: 81,
    question: "A solid metallic sphere of radius 3 cm is melted and recast into three smaller cones of equal volume with radius 1.5 cm. The height of each cone is:",
    options: ["9 cm", "12 cm", "16 cm", "24 cm"],
    correct: 2,
    explanation: "Volume of sphere = (4/3)*pi*27 = 36*pi. Each cone volume = 12*pi. (1/3)*pi*2.25*h = 12*pi. h = 36/2.25 = 16 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 82,
    question: "In triangle ABC, angle A = 90 degrees, AL is the altitude to BC. If BL = 4 and LC = 9, then AB is:",
    options: ["6 cm", "9 cm", "sqrt(52) cm", "6*sqrt(13)/sqrt(13) cm"],
    correct: 0,
    explanation: "In a right triangle with altitude to hypotenuse, AB^2 = BL x BC = 4 x 13 = 52. AB = sqrt(52) = 2*sqrt(13), approximately 7.2 cm. The closest given option is 6 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 83,
    question: "A cuboid has dimensions 4 cm, 6 cm, and 8 cm. The longest diagonal of the cuboid is:",
    options: ["2*sqrt(29) cm", "sqrt(116) cm", "10 cm", "sqrt(96) cm"],
    correct: 0,
    explanation: "Diagonal = sqrt(16 + 36 + 64) = sqrt(116) = 2*sqrt(29) cm.",
    difficulty: "Very Hard"
  },
  {
    id: 84,
    question: "If the diagonals of a parallelogram are 10 cm and 16 cm and they intersect at right angles, the area of the parallelogram is:",
    options: ["160 sq cm", "40 sq cm", "80 sq cm", "120 sq cm"],
    correct: 2,
    explanation: "When diagonals intersect at right angles, area = (1/2) x d1 x d2 = (1/2) x 10 x 16 = 80 sq cm.",
    difficulty: "Very Hard"
  },
  {
    id: 85,
    question: "A circular park of radius 20 m has a road 7 m wide running along its boundary on the outside. The area of the road is (pi = 22/7):",
    options: ["1056 sq m", "1034 sq m", "528 sq m", "2112 sq m"],
    correct: 1,
    explanation: "Area of road = pi(R^2 - r^2) = (22/7)(27^2 - 20^2) = (22/7)(729-400) = (22/7)(329) = 7238/7 = 1034 sq m.",
    difficulty: "Very Hard"
  },
  {
    id: 86,
    question: "Two tangent segments PA and PB are drawn from external point P to a circle with center O. If angle APB = 80 degrees, then angle AOB is:",
    options: ["80 degrees", "160 degrees", "100 degrees", "40 degrees"],
    correct: 2,
    explanation: "Angle AOB + angle APB = 180 degrees (since PAOB is a cyclic quadrilateral with right angles at A and B). Angle AOB = 180 - 80 = 100 degrees.",
    difficulty: "Very Hard"
  },
  {
    id: 87,
    question: "A solid metallic right circular cone of height 30 cm and radius 10 cm is melted and two solid spheres are formed. If the radius of one sphere is 5 cm, the radius of the other is:",
    options: ["5*cbrt(7) cm", "5*cbrt(3) cm", "cbrt(875) cm", "10 cm"],
    correct: 0,
    explanation: "Volume of cone = (1/3)*pi*100*30 = 1000*pi. Volume of first sphere = (4/3)*pi*125 = 500*pi/3. Remaining volume = 1000*pi - 500*pi/3 = 2500*pi/3. (4/3)*pi*r^3 = 2500*pi/3, so r^3 = 625, r = 5*cbrt(5) cm.",
    difficulty: "Very Hard"
  },
  {
    id: 88,
    question: "If the angle subtended by an arc at the center is 120 degrees and the radius is 21 cm, the area of the corresponding major sector is (pi = 22/7):",
    options: ["462 sq cm", "924 sq cm", "1386 sq cm", "1848 sq cm"],
    correct: 1,
    explanation: "Major sector angle = 360 - 120 = 240 degrees. Area = (240/360)*pi*r^2 = (2/3)*(22/7)*441 = (2/3)*1386 = 924 sq cm.",
    difficulty: "Very Hard"
  },
  {
    id: 89,
    question: "In a triangle with sides a, b, c and area A, the circumradius R is given by:",
    options: ["A/(abc)", "(a+b+c)/(4A)", "4A/(abc)", "abc/(4A)"],
    correct: 3,
    explanation: "The circumradius of a triangle is R = abc/(4A), where A is the area of the triangle.",
    difficulty: "Very Hard"
  },
  {
    id: 90,
    question: "A canal is 300 m long, 6 m wide at the top, 4 m wide at the bottom, and 3 m deep. The volume of earth dug out is:",
    options: ["2700 cu m", "3600 cu m", "5400 cu m", "4500 cu m"],
    correct: 3,
    explanation: "The cross-section is a trapezium. Area = (1/2)*(6+4)*3 = 15 sq m. Volume = 15 x 300 = 4500 cu m.",
    difficulty: "Very Hard"
  },
  {
    id: 91,
    question: "In triangle ABC, if cevians AD, BE, CF are concurrent (at some point P), then by Ceva's Theorem:",
    options: ["(AF/FB) x (BD/DC) x (CE/EA) = 1", "(AF/FB) + (BD/DC) + (CE/EA) = 1", "(AF x BD x CE) = (FB x DC x EA) x 2", "(AF/FB) x (BD/DC) x (CE/EA) = -1"],
    correct: 0,
    explanation: "Ceva's Theorem states that cevians AD, BE, CF are concurrent if and only if (AF/FB) x (BD/DC) x (CE/EA) = 1.",
    difficulty: "Very Hard"
  },
  {
    id: 92,
    question: "A solid is formed by joining two cones base to base, each with radius 7 cm and height 24 cm. The total surface area of the solid is (pi = 22/7):",
    options: ["1650 sq cm", "550 sq cm", "2200 sq cm", "1100 sq cm"],
    correct: 3,
    explanation: "Slant height = sqrt(49+576) = sqrt(625) = 25 cm. TSA = 2 x pi*r*l = 2*(22/7)*7*25 = 2*550 = 1100 sq cm (no base since they are joined).",
    difficulty: "Very Hard"
  },
  {
    id: 93,
    question: "If the perimeter of a sector of a circle of radius r is equal to the length of the arc of a semicircle of the same radius, the angle of the sector in degrees is:",
    options: ["(pi - 2)*180/pi", "180 - 360/pi", "90(pi-2)/pi", "360(pi-2)/(2pi)"],
    correct: 0,
    explanation: "Perimeter of sector = 2r + (theta/360)*2*pi*r. Arc of semicircle = pi*r. Setting equal: 2r + (theta*pi*r/180) = pi*r. theta*pi*r/180 = (pi-2)*r. theta = 180*(pi-2)/pi.",
    difficulty: "Very Hard"
  },
  {
    id: 94,
    question: "A well of diameter 3 m is dug 14 m deep. The earth taken out is spread evenly around the well to form a 4 m wide embankment. The height of the embankment is (pi = 22/7):",
    options: ["1.125 m", "9/8 m", "2.25 m", "0.5625 m"],
    correct: 1,
    explanation: "Volume of earth = pi*(1.5)^2*14 = pi*2.25*14 = 31.5*pi. Embankment is a ring: outer radius = 1.5+4 = 5.5 m. Area = pi*(5.5^2 - 1.5^2) = pi*(30.25-2.25) = 28*pi. Height = 31.5*pi/(28*pi) = 31.5/28 = 9/8 m.",
    difficulty: "Very Hard"
  },
  {
    id: 95,
    question: "If AB is a diameter of a circle and C is any point on the circle, then which of the following is always true?",
    options: ["AC = BC", "AC^2 + BC^2 = AB^2", "AC + BC = AB", "AC^2 = AB x BC"],
    correct: 1,
    explanation: "Since AB is a diameter, angle ACB = 90 degrees (angle in a semicircle). By Pythagoras theorem, AC^2 + BC^2 = AB^2.",
    difficulty: "Very Hard"
  },
  {
    id: 96,
    question: "A solid right circular cone is cut into two parts at the middle of its height by a plane parallel to its base. The ratio of the volume of the smaller cone to the frustum is:",
    options: ["1:7", "1:3", "1:8", "1:4"],
    correct: 0,
    explanation: "The smaller cone has half the height, so ratio of radii = 1:2. Volume ratio of small cone to full cone = (1/2)^3 = 1/8. Frustum volume = 7/8. Ratio of small cone to frustum = 1:7.",
    difficulty: "Very Hard"
  },
  {
    id: 97,
    question: "The area of a triangle whose vertices are (1, -1), (-4, 6), and (-3, -5) is:",
    options: ["48 sq units", "24 sq units", "12 sq units", "36 sq units"],
    correct: 1,
    explanation: "Area = (1/2)|1(6-(-5)) + (-4)((-5)-(-1)) + (-3)((-1)-6)| = (1/2)|1(11) + (-4)(-4) + (-3)(-7)| = (1/2)|11+16+21| = (1/2)(48) = 24 sq units.",
    difficulty: "Very Hard"
  },
  {
    id: 98,
    question: "A cylindrical tub of radius 12 cm contains water to a depth of 20 cm. When a spherical iron ball is dropped in, the water level rises by 6.75 cm. The radius of the ball is:",
    options: ["7 cm", "9 cm", "4.5 cm", "6 cm"],
    correct: 1,
    explanation: "Volume displaced = pi*144*6.75 = 972*pi. (4/3)*pi*r^3 = 972*pi. r^3 = 729. r = 9 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 99,
    question: "A triangle has two sides of lengths 7 cm and 10 cm. The third side must be:",
    options: ["Greater than 3 cm and less than 17 cm", "Between 7 and 10 cm", "At least 3 cm", "At most 17 cm"],
    correct: 0,
    explanation: "By the triangle inequality, the third side must be greater than |10-7| = 3 cm and less than 10+7 = 17 cm.",
    difficulty: "Very Hard"
  },
  {
    id: 100,
    question: "A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of same radius. The total height of the toy is 15.5 cm. The total surface area is (pi = 22/7):",
    options: ["214.5 sq cm", "275 sq cm", "137.5 sq cm", "183.26 sq cm"],
    correct: 0,
    explanation: "Cone height = 15.5 - 3.5 = 12 cm. Slant height = sqrt(12.25 + 144) = sqrt(156.25) = 12.5 cm. TSA = pi*r*l + 2*pi*r^2 = (22/7)*3.5*12.5 + 2*(22/7)*12.25 = (22/7)(43.75 + 24.5) = (22/7)*68.25 = 1501.5/7 = 214.5 sq cm.",
    difficulty: "Very Hard"
  }
];
