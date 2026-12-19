IBV.add({
  id: "maths-aa",
  syllabus: "Guide for first assessment 2021",
  intro: [
    "Mathematics: Analysis and Approaches has five topics. HL students study all SL content plus additional higher level (AHL) content, marked **HL** below.",
    "",
    "The assessment table below applies to HL. The shared topics include AI-assisted revision notes."
  ],
  assessment: [
    [
      "Paper 1",
      "2 h · no calculator · short and extended-response questions (110 marks)",
      "30%"
    ],
    [
      "Paper 2",
      "2 h · graphic display calculator (GDC) allowed (110 marks)",
      "30%"
    ],
    [
      "Paper 3",
      "1 h · two extended problem-solving questions, GDC allowed (55 marks)",
      "20%"
    ],
    [
      "Internal assessment",
      "Mathematical exploration (12–20 pages)",
      "20%"
    ]
  ],
  generalTips: [
    "Show every step — method marks (M) are awarded even if the final answer is wrong.",
    "Give exact answers in Paper 1 (surds, π, fractions) unless told otherwise; 3 s.f. in Paper 2.",
    "Know your formula booklet — and the formulas that are *not* in it.",
    "Don't forget $+C$ on indefinite integrals."
  ],
  units: [
    {
      title: "Topic 1: Number and algebra",
      topics: [
        {
          title: "Arithmetic and geometric sequences and series",
          summary: [
            "Arithmetic sequences add a fixed difference d. Their nth term is a + (n − 1)d. Geometric sequences multiply by r, giving arⁿ⁻¹.",
            "",
            "### Worked example",
            "For 3, 6, 12, 24 the sum is 3(2⁴ − 1)/(2 − 1) = 45.",
            "",
            "[Watch on YouTube - arithmetic geometric sequences series](https://www.youtube.com/watch?v=Tj89FA-d0f8)"
          ],
          terms: [
            [
              "Common ratio",
              "Multiplier between consecutive terms of a geometric sequence."
            ]
          ],
          questions: [
            {
              q: "Find the sum of the first 12 terms of 5, 8, 11, …",
              a: "The last term is 5 + 11 × 3 = 38. Pairing first with last gives 6 × 43 = 258."
            }
          ],
          tips: [
            "Check whether you need one term or a sum."
          ]
        },
        {
          title: "Exponents and logarithms",
          summary: [
            "For positive inputs, adding logs of the same base gives the log of the product. Subtraction gives the log of a quotient.",
            "",
            "### Worked example",
            "If 3ˣ = 20, take natural logs to get x ln 3 = ln 20, so x ≈ 2.73.",
            "",
            "[Watch on YouTube - exponents logarithms](https://www.youtube.com/watch?v=dhPgUqlqIKk)"
          ],
          terms: [
            [
              "Logarithm",
              "The exponent required to obtain a given positive number from a specified base."
            ]
          ],
          questions: [
            {
              q: "Solve ln x + ln(x − 2) = ln 3.",
              a: "The domain requires x > 2. Solving x² − 2x − 3 = 0 gives 3 or −1. Only 3 works."
            }
          ],
          tips: [
            "Check the original arguments before accepting roots."
          ]
        },
        {
          title: "Simple proof",
          summary: [
            "Represent an arbitrary even integer by 2k and an odd integer by 2k + 1. Use different letters for independent integers.",
            "",
            "### Worked example",
            "Two odd numbers sum to 2m + 1 + 2n + 1 = 2(m + n + 1). The bracket is an integer, so the result is even.",
            "",
            "[Watch on YouTube - proof odd even numbers maths](https://www.youtube.com/watch?v=D0CkdFSWLOA)"
          ],
          terms: [
            [
              "Counterexample",
              "One case that disproves a universal claim."
            ]
          ],
          questions: [
            {
              q: "Prove that the product of consecutive integers is even.",
              a: "One of n and n + 1 must be even. Their product therefore contains a factor of 2."
            }
          ],
          tips: [
            "Examples can suggest a result. A proof must cover every allowed case."
          ]
        },
        {
          title: "Binomial theorem",
          summary: [
            "In (a + b)ⁿ, choose b from r factors and a from the remaining n − r. The resulting term is C(n,r) aⁿ⁻ʳ bʳ.",
            "",
            "### Worked example",
            "The coefficient of x² in (2 + x)⁵ is C(5,2) × 2³ = 80.",
            "",
            "[Watch on YouTube - binomial theorem](https://www.youtube.com/watch?v=6aWMyuQMntw)"
          ],
          terms: [
            [
              "Binomial coefficient",
              "The number of ways of selecting r objects from n without regard to order."
            ]
          ],
          questions: [
            {
              q: "Find the coefficient of x³ in (1 − 2x)⁵.",
              a: "C(5,3)(−2)³ = 10 × (−8) = −80."
            }
          ],
          tips: [
            "The term indexed by r is term number r + 1."
          ]
        },
        {
          title: "Counting principles: permutations and combinations",
          hl: true
        },
        {
          title: "Partial fractions",
          hl: true
        },
        {
          title: "Complex numbers",
          hl: true
        },
        {
          title: "Proof by induction, contradiction and counterexample",
          hl: true
        },
        {
          title: "Systems of linear equations",
          hl: true
        }
      ]
    },
    {
      title: "Topic 2: Functions",
      topics: [
        {
          title: "Lines, functions, domain and range",
          summary: [
            "For a line y = mx + c, the gradient m is change in y divided by change in x. A restricted domain can limit the outputs.",
            "",
            "### Worked example",
            "The line through (1,3) and (4,9) has gradient 6/3 = 2. Substitution gives y = 2x + 1.",
            "",
            "[Watch on YouTube - domain range functions](https://www.youtube.com/watch?v=H40lcwlgPMk)"
          ],
          terms: [
            [
              "Range",
              "All output values attained on the stated domain."
            ]
          ],
          questions: [
            {
              q: "Find the range of f(x) = 2x + 1 for −1 ≤ x < 3.",
              a: "The line increases. Its range is −1 ≤ f(x) < 7 because 3 is excluded."
            }
          ],
          tips: [
            "Mark excluded endpoints with open circles."
          ]
        },
        {
          title: "Composite and inverse functions",
          summary: [
            "In f(g(x)), apply g first. To find an inverse, write y = f(x) and solve for x. The range becomes the inverse domain.",
            "",
            "### Worked example",
            "For f(x) = 3x − 2 and g(x) = x², f(g(x)) = 3x² − 2 while g(f(x)) = (3x − 2)².",
            "",
            "[Watch on YouTube - composite inverse functions](https://www.youtube.com/watch?v=uiMNvOPqrSM)"
          ],
          terms: [
            [
              "Inverse function",
              "A function that reverses an original one-to-one mapping."
            ]
          ],
          questions: [
            {
              q: "Find the inverse of g(x) = x² for x ≤ 0.",
              a: "Taking the negative root recovers the original input. The inverse is −√x for x ≥ 0."
            }
          ],
          tips: [
            "Use the original domain to select the root."
          ]
        },
        {
          title: "Quadratic, rational, exponential and log functions",
          summary: [
            "Vertex form reveals a quadratic’s turning point. For rational functions inspect denominator zeros and cancellations. Exponentials and their inverse logarithms reflect across y = x.",
            "",
            "### Worked example",
            "The graph y = (x − 2)² − 9 has minimum (2,−9). Setting y = 0 gives x = −1 or 5.",
            "",
            "[Watch on YouTube - graphs exponential logarithmic functions](https://www.youtube.com/watch?v=s9My65z94xY)"
          ],
          terms: [
            [
              "Asymptote",
              "A line approached by a graph near a boundary or at large input values."
            ]
          ],
          questions: [
            {
              q: "Find the asymptotes of y = 3/(x − 4) + 2.",
              a: "The denominator vanishes at x = 4. The fraction approaches zero at large input magnitudes, so y = 2 is horizontal."
            }
          ],
          tips: [
            "A cancelled factor can leave a hole instead of a vertical asymptote."
          ]
        },
        {
          title: "Transformations of graphs",
          summary: [
            "In y = a f(x − h) + k, a point (u,v) becomes (u + h, av + k). A negative a reflects vertically before the final shift.",
            "",
            "### Worked example",
            "If f passes through (2,3), then y = −2f(x − 4) + 1 passes through (6,−5).",
            "",
            "[Watch on YouTube - graph transformations](https://www.youtube.com/watch?v=ctVr9NpSiL4)"
          ],
          terms: [
            [
              "Translation",
              "A shift moving each point by the same vector."
            ]
          ],
          questions: [
            {
              q: "Where does (6,4) move under y = f(3x) − 2?",
              a: "Solve 3x = 6 to get x = 2. Subtract 2 from the output to obtain (2,2)."
            }
          ],
          tips: [
            "Track a known point to check horizontal scaling."
          ]
        },
        {
          title: "Polynomial functions and the factor/remainder theorems",
          hl: true
        },
        {
          title: "Rational functions, odd/even functions, modulus",
          hl: true
        },
        {
          title: "Solving inequalities",
          hl: true
        }
      ]
    },
    {
      title: "Topic 3: Geometry and trigonometry",
      topics: [
        {
          title: "3D geometry, volume and surface area",
          summary: [
            "Apply Pythagoras to a base rectangle, then use the base diagonal and height as perpendicular sides. A cuboid has volume lwh and surface area 2(lw + lh + wh).",
            "",
            "### Worked example",
            "A 3 by 4 by 12 cm box has base diagonal 5 cm and space diagonal √(25 + 144) = 13 cm.",
            "",
            "[Watch on YouTube - 3d pythagoras](https://www.youtube.com/watch?v=Fk0Z-ArGMxE)"
          ],
          terms: [
            [
              "Space diagonal",
              "A segment joining opposite vertices of a cuboid through its interior."
            ]
          ],
          questions: [
            {
              q: "A closed cuboid measures 3 cm by 4 cm by 12 cm. Find its volume and total surface area.",
              a: "Volume = 3 × 4 × 12 = 144 cm³. Area = 2(12 + 36 + 48) = 192 cm²."
            }
          ],
          tips: [
            "Draw the right triangle containing the required length."
          ]
        },
        {
          title: "Sine rule, cosine rule and area of a triangle",
          summary: [
            "Use the sine rule a/sin A = b/sin B with a known opposite pair. For two sides and their included angle use c² = a² + b² − 2ab cos C.",
            "",
            "### Worked example",
            "Sides 5 and 7 enclose 60°. The opposite side is √(25 + 49 − 35) = √39.",
            "",
            "[Watch on YouTube - sine cosine rule](https://www.youtube.com/watch?v=j3VLbjsWdHo)"
          ],
          terms: [
            [
              "Included angle",
              "The angle formed by two specified sides."
            ]
          ],
          questions: [
            {
              q: "Two sides of a triangle measure 5 and 7 units. Their included angle is 60°. Find the exact area.",
              a: "Area = ½ × 5 × 7 × sin 60° = 35√3/4 square units."
            }
          ],
          tips: [
            "For an unknown angle found by sine, test the supplementary angle too."
          ]
        },
        {
          title: "Radians, arcs and sectors",
          summary: [
            "With θ in radians, arc length is rθ and sector area is ½r²θ. Convert degrees by multiplying by π/180.",
            "",
            "### Worked example",
            "A 120° sector has angle 2π/3. With radius 6 cm, its arc length is 4π cm.",
            "",
            "[Watch on YouTube - radians arc sector](https://www.youtube.com/watch?v=zjla0LCuiCE)"
          ],
          terms: [
            [
              "Radian",
              "Angle subtended by an arc equal in length to the radius."
            ]
          ],
          questions: [
            {
              q: "A circular sector has radius 6 cm and angle 120°. Find its perimeter and area in terms of π.",
              a: "Perimeter includes two radii, giving 12 + 4π cm. Area = ½ × 36 × 2π/3 = 12π cm²."
            }
          ],
          tips: [
            "Check the calculator angle mode."
          ]
        },
        {
          title: "The unit circle and trig identities",
          summary: [
            "The point at angle θ has coordinates (cos θ, sin θ). Pythagoras gives cos²θ + sin²θ = 1. Where cosine is nonzero, tan θ = sin θ/cos θ.",
            "",
            "### Worked example",
            "At 5π/6 the reference angle is π/6. The point lies in quadrant II, so cosine is −√3/2 and sine is 1/2.",
            "",
            "[Watch on YouTube - unit circle trig](https://www.youtube.com/watch?v=1m9p9iubMLU)"
          ],
          terms: [
            [
              "Unit circle",
              "A circle of radius one centred at the origin."
            ]
          ],
          questions: [
            {
              q: "If sin θ = 3/5 in quadrant II, find tan θ.",
              a: "Cosine is −√(1 − 9/25) = −4/5. Dividing gives −3/4."
            }
          ],
          tips: [
            "Choose the sign using the quadrant."
          ]
        },
        {
          title: "Trig functions and equations",
          summary: [
            "For y = a sin(bx) + d, amplitude is the magnitude of a and the period is 2π divided by the magnitude of b, for nonzero a and b.",
            "",
            "### Worked example",
            "Solve sin x = 1/2 on 0 ≤ x < 2π. Sine is positive in quadrants I and II, giving π/6 and 5π/6.",
            "",
            "[Watch on YouTube - solving trig equations](https://www.youtube.com/watch?v=qOboetZIiM4)"
          ],
          terms: [
            [
              "Period",
              "Smallest positive horizontal shift that repeats the function."
            ]
          ],
          questions: [
            {
              q: "Solve cos(2x) = 0 on 0 ≤ x < 2π.",
              a: "Across 0 ≤ 2x < 4π, the four angles are π/2, 3π/2, 5π/2 and 7π/2. Divide by two for π/4, 3π/4, 5π/4 and 7π/4."
            }
          ],
          tips: [
            "Transform the interval along with the angle."
          ]
        },
        {
          title: "Reciprocal and inverse trig functions; compound angles",
          hl: true
        },
        {
          title: "Vectors, lines and planes",
          hl: true
        }
      ]
    },
    {
      title: "Topic 4: Statistics and probability",
      topics: [
        {
          title: "Sampling and data presentation",
          summary: [
            "Proportional stratification preserves subgroup shares. Select randomly within each group to reduce selection bias. For unequal histogram bins, use frequency density so area represents frequency.",
            "",
            "### Worked example",
            "A year group with 120 of 600 students receives 120/600 × 50 = 10 places in a sample of 50.",
            "",
            "[Watch on YouTube - sampling methods statistics](https://www.youtube.com/watch?v=xQCV5SGMDKs)"
          ],
          terms: [
            [
              "Stratified sample",
              "A sample drawn from subgroups of a population."
            ]
          ],
          questions: [
            {
              q: "A histogram class of width 8 contains 24 observations. Find its height.",
              a: "Frequency density = 24/8 = 3 observations per unit."
            }
          ],
          tips: [
            "Label the vertical axis with the quantity plotted."
          ]
        },
        {
          title: "Measures of central tendency and spread",
          summary: [
            "The median and IQR resist extreme values better than the mean and standard deviation. A box plot shows the median inside a box running from Q1 to Q3.",
            "",
            "### Worked example",
            "For Q1 = 8 and Q3 = 16, IQR = 8. The upper outlier fence is 16 + 1.5 × 8 = 28.",
            "",
            "[Watch on YouTube - box plots quartiles](https://www.youtube.com/watch?v=SUP-mBn2B2E)"
          ],
          terms: [
            [
              "Interquartile range",
              "The difference Q3 − Q1, covering the middle half of the ordered data."
            ]
          ],
          questions: [
            {
              q: "Q1 = 8 and Q3 = 16. Using the 1.5 × IQR rule, decide whether 28 and 31 are upper outliers.",
              a: "Only 31 exceeds 28. A value equal to the fence is inside it."
            }
          ],
          tips: [
            "Use the same quartile convention throughout."
          ]
        },
        {
          title: "Correlation and regression",
          summary: [
            "Pearson’s r measures the strength and direction of linear association. A regression line of y on x estimates y for a given x. A strong association can reflect a third variable.",
            "",
            "### Worked example",
            "A fitted line y = 4 + 1.5x predicts 16 at x = 8. If the observed result is 19, the residual is 19 − 16 = 3.",
            "",
            "[Watch on YouTube - linear regression statistics](https://www.youtube.com/watch?v=cA09_IdteV0)"
          ],
          terms: [
            [
              "Extrapolation",
              "Prediction outside the observed range of the explanatory variable."
            ]
          ],
          questions: [
            {
              q: "A regression uses data from x = 2 to x = 10. Why question its prediction at x = 40?",
              a: "The relationship may change outside the observed interval. A high correlation within the sample cannot validate that extension."
            }
          ],
          tips: [
            "Check the scatter plot for curved patterns and outliers."
          ]
        },
        {
          title: "Probability and Venn/tree diagrams",
          summary: [
            "The union includes either event or both. Subtract the overlap once. On a probability tree multiply along a path, then add mutually exclusive paths.",
            "",
            "### Worked example",
            "If P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3, the union is 0.8. The product 0.6 × 0.5 equals 0.3, so the events are independent.",
            "",
            "[Watch on YouTube - probability venn diagrams](https://www.youtube.com/watch?v=nSyTD8GgfKk)"
          ],
          terms: [
            [
              "Independence",
              "Events are independent when P(A ∩ B) = P(A)P(B)."
            ]
          ],
          questions: [
            {
              q: "P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3. Find P(A given B). Are A and B mutually exclusive?",
              a: "0.3/0.5 = 0.6. They can occur together because the overlap is positive."
            }
          ],
          tips: [
            "Conditional probability divides by the probability of the given event."
          ]
        },
        {
          title: "Discrete random variables and the binomial distribution",
          summary: [
            "For a discrete variable, add the products xP(X = x). A binomial variable counts successes in n independent trials with two outcomes and constant success probability p.",
            "",
            "### Worked example",
            "For X distributed as Bin(5,0.4), the mean is np = 2 and variance is np(1 − p) = 1.2.",
            "",
            "[Watch on YouTube - binomial distribution](https://www.youtube.com/watch?v=iQkHE77Jizs)"
          ],
          terms: [
            [
              "Expected value",
              "The probability-weighted mean of possible outcomes."
            ]
          ],
          questions: [
            {
              q: "Five independent trials each have success probability 0.4. Calculate the probability of at least one success.",
              a: "The probability of zero is 0.6⁵. Its complement is 1 − 0.6⁵ = 0.92224."
            }
          ],
          tips: [
            "At least k means use 1 − P(X ≤ k − 1)."
          ]
        },
        {
          title: "The normal distribution",
          summary: [
            "For a normal variable with mean μ and standard deviation σ, use z = (x − μ)/σ. Areas under the density curve give probabilities.",
            "",
            "### Worked example",
            "With mean 70 and standard deviation 8, a score of 82 gives z = 1.5. The standard normal area to its right is approximately 0.0668.",
            "",
            "[Watch on YouTube - normal distribution z score](https://www.youtube.com/watch?v=4dryDMS_6U4)"
          ],
          terms: [
            [
              "Standard score",
              "The signed number of standard deviations from the mean."
            ]
          ],
          questions: [
            {
              q: "Scores are normally distributed with mean 70 and standard deviation 8. Find the 90th percentile.",
              a: "The lower-tail probability 0.90 gives z ≈ 1.2816. The score is 70 + 8 × 1.2816 ≈ 80.3."
            }
          ],
          tips: [
            "If the model gives variance, take its square root before standardising."
          ]
        },
        {
          title: "Bayes' theorem",
          hl: true
        },
        {
          title: "Continuous random variables",
          hl: true
        }
      ]
    },
    {
      title: "Topic 5: Calculus",
      topics: [
        {
          title: "Differentiation rules",
          summary: [
            "### The rules",
            "| Rule | Formula |",
            "|---|---|",
            "| Power | $\\frac{d}{dx}x^n = nx^{n-1}$ |",
            "| Chain | $\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$ |",
            "| Product | $\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}$ |",
            "| Quotient | $\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v\\frac{du}{dx} - u\\frac{dv}{dx}}{v^2}$ |",
            "",
            "### Standard derivatives",
            "- $\\frac{d}{dx}\\sin x = \\cos x$, $\\frac{d}{dx}\\cos x = -\\sin x$",
            "- $\\frac{d}{dx}e^x = e^x$, $\\frac{d}{dx}\\ln x = \\frac{1}{x}$",
            "",
            "Identify the outermost operation before choosing a rule. A product may contain a composite function.",
            "",
            "### Worked example",
            "For y = e^(3x²), the inner derivative is 6x, giving y′ = 6x e^(3x²).",
            "",
            "[Watch on YouTube - derivative rules](https://www.youtube.com/watch?v=mwFxp69LoQ4)"
          ],
          questions: [
            {
              q: "Differentiate $y = (3x^2 + 1)^5$.",
              marks: 3,
              a: [
                "Let $u = 3x^2 + 1$",
                "So, $y = u^5$",
                "Then, $\\frac{du}{dx} = 6x$",
                "And, $\\frac{dy}{du} = 5u^4$",
                "Using the chain rule: $\\frac{dy}{dx} = 5u^4 \\cdot 6x$",
                "Therefore, $\\frac{dy}{dx} = 30x(3x^2 + 1)^4$"
              ]
            },
            {
              q: "Differentiate x²e^(3x).",
              a: "The product rule gives 2xe^(3x) + 3x²e^(3x)."
            }
          ],
          terms: [
            [
              "Chain rule",
              "Differentiate the outer function and multiply by the derivative of its input."
            ]
          ],
          tips: [
            "Retain the inner derivative when differentiating an exponential."
          ]
        },
        {
          title: "Limits and introduction to differentiation",
          summary: [
            "The gradient between x and x + h is [f(x + h) − f(x)]/h. As h approaches zero the secant gradient approaches the tangent gradient for a differentiable function.",
            "",
            "### Worked example",
            "For f(x) = x² the quotient simplifies to (2xh + h²)/h = 2x + h for h ≠ 0. The limit is 2x.",
            "",
            "[Watch on YouTube - derivative first principles](https://www.youtube.com/watch?v=5DPVkcEOd3s)"
          ],
          terms: [
            [
              "Derivative",
              "Limit of a difference quotient, when it exists."
            ]
          ],
          questions: [
            {
              q: "Find the derivative of 3x² + 1 from first principles.",
              a: "The constant cancels. Divide 6xh + 3h² by h to obtain 6x + 3h. Its limit is 6x."
            }
          ],
          tips: [
            "Simplify before taking the limit."
          ]
        },
        {
          title: "Tangents, normals and stationary points",
          summary: [
            "The tangent gradient is f′(a). For a nonzero finite gradient m the normal gradient is −1/m. At a horizontal tangent the normal is vertical.",
            "",
            "### Worked example",
            "For y = x² at x = 2, the point is (2,4) and gradient is 4. The normal is y − 4 = −(x − 2)/4.",
            "",
            "[Watch on YouTube - tangent normal equations](https://www.youtube.com/watch?v=DwKbDQD9flM)"
          ],
          terms: [
            [
              "Normal",
              "A line perpendicular to the tangent at the given point."
            ]
          ],
          questions: [
            {
              q: "Classify the stationary points of x³ − 3x.",
              a: "Set 3x² − 3 = 0. At x = −1 the second derivative 6x is negative, so (−1,2) is a maximum. At x = 1 it is positive, so (1,−2) is a minimum."
            }
          ],
          tips: [
            "Check for a sign change if the second derivative is zero."
          ]
        },
        {
          title: "Integration and areas",
          summary: [
            "A definite integral gives signed area. Split at crossings and add absolute contributions for total area. For substitution, look for a function multiplied by its derivative.",
            "",
            "### Worked example",
            "For the integral of 2x(x² + 1)³, set u = x² + 1. Then du = 2x dx, giving u⁴/4 + C = (x² + 1)⁴/4 + C.",
            "",
            "[Watch on YouTube - integration area curve](https://www.youtube.com/watch?v=cmMQ8bHb65U)"
          ],
          terms: [
            [
              "Antiderivative",
              "A function whose derivative is the integrand."
            ]
          ],
          questions: [
            {
              q: "Find the total area between y = x − 1 and the axis from x = 0 to 3.",
              a: "Split at x = 1. The two triangles have areas ½ and 2, giving 2.5 square units."
            }
          ],
          tips: [
            "Differentiate your antiderivative to check it."
          ]
        },
        {
          title: "Kinematics",
          summary: [
            "Differentiate displacement to obtain velocity and differentiate again for acceleration. Integrate velocity for displacement and speed for distance.",
            "",
            "### Worked example",
            "For v(t) = 2t − 4 m/s, velocity changes sign at 2 seconds. Over the first 5 seconds displacement is [t² − 4t] from 0 to 5, giving 5 m.",
            "",
            "[Watch on YouTube - kinematics calculus displacement velocity](https://www.youtube.com/watch?v=WABpcU0mHMU)"
          ],
          terms: [
            [
              "Speed",
              "The magnitude of velocity."
            ]
          ],
          questions: [
            {
              q: "A particle has velocity v(t) = 2t − 4 m/s, where t is in seconds. How far does it travel from t = 0 to t = 5?",
              a: "The first interval gives −4 m displacement and the second gives 9 m. Distance = 4 + 9 = 13 m."
            }
          ],
          tips: [
            "Split at changes of direction before adding distances."
          ]
        },
        {
          title: "Limits, continuity and differentiability; L'Hôpital's rule",
          hl: true
        },
        {
          title: "Implicit differentiation and related rates",
          hl: true
        },
        {
          title: "Further integration: by parts and substitution",
          hl: true
        },
        {
          title: "Volumes of revolution",
          hl: true
        },
        {
          title: "Differential equations",
          hl: true
        },
        {
          title: "Maclaurin series",
          hl: true
        }
      ]
    }
  ]
});
