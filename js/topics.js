// Topic content: lessons, key points, worked examples, and video info.
// To add a real tutorial video, set `youtubeId` to a YouTube video ID (the
// part after `v=` in a YouTube URL). Leave it as null to show a placeholder.
const TOPICS = [
  {
    slug: "place-value",
    title: "Place Value & Number",
    summary: "Reading, writing, comparing and rounding large numbers, including negative numbers.",
    youtubeId: "6dWBGfH55RM",
    sections: [
      {
        heading: "What is place value?",
        body: `Every digit in a number has a value depending on its position.
        In the number <strong>4,705,392</strong>, the 4 is worth four million, while in
        <strong>9,348</strong> the 4 is only worth four hundred. Lining numbers up by place
        value (millions, hundred thousands, ten thousands, thousands, hundreds, tens, ones)
        makes it much easier to compare and order them.`
      },
      {
        heading: "Rounding",
        body: `To round a number, look at the digit immediately to the right of the place
        you are rounding to. If it's 5 or more, round up; if it's less than 5, round down.
        Example: 274,500 rounded to the nearest thousand is 275,000 — the hundreds digit (5)
        tells us to round up.`
      },
      {
        heading: "Negative numbers",
        body: `Negative numbers sit below zero on a number line. To find the difference
        between a negative and a positive number, count the steps across zero.
        Example: the difference between -8 and 5 is 13, because you count 8 steps up to 0,
        then 5 more steps to reach 5.`
      }
    ],
    keyPoints: [
      "Each place is 10 times bigger than the place to its right.",
      "Compare numbers by looking at the largest place value first.",
      "When rounding, '5 or more, round up; 4 or less, let it rest'.",
      "Negative numbers get smaller the further they are from zero."
    ]
  },
  {
    slug: "four-operations",
    title: "Addition, Subtraction, Multiplication & Division",
    summary: "Formal written methods for all four operations with whole numbers, including long division and long multiplication.",
    youtubeId: "bW0V1yBt67Q",
    sections: [
      {
        heading: "Column addition & subtraction",
        body: `Line numbers up by place value and work from the ones column. For
        subtraction, exchange ('borrow') from the next column when you don't have enough
        to take away.`
      },
      {
        heading: "Long multiplication",
        body: `To multiply 346 × 27, multiply 346 by 7, then by 20 (writing a placeholder
        zero), and add the two results together.`
      },
      {
        heading: "Short & long division",
        body: `Short division works well when dividing by a single digit. For larger
        divisors, use long division: divide, multiply, subtract, bring down the next digit,
        and repeat. Remainders can be expressed as remainders, fractions or decimals.`
      },
      {
        heading: "Order of operations",
        body: `Calculations with mixed operations follow BIDMAS/BODMAS: Brackets, Indices
        (powers), Division and Multiplication (left to right), Addition and Subtraction
        (left to right).`
      }
    ],
    keyPoints: [
      "Always line up place value columns carefully.",
      "Check answers using the inverse operation (e.g. check division with multiplication).",
      "BIDMAS tells you the order to carry out a calculation.",
      "Estimate first so you can spot a wrong answer."
    ]
  },
  {
    slug: "fractions",
    title: "Fractions",
    summary: "Simplifying, comparing, and calculating with fractions, including adding, subtracting, multiplying and dividing.",
    youtubeId: "nMBsc2KRQZI",
    sections: [
      {
        heading: "Equivalent fractions & simplifying",
        body: `Multiply or divide the numerator and denominator by the same number to
        find an equivalent fraction. Simplify a fraction by dividing both parts by their
        highest common factor — e.g. 8/12 simplifies to 2/3.`
      },
      {
        heading: "Adding & subtracting fractions",
        body: `Fractions need a common denominator before you can add or subtract them.
        Example: 1/4 + 1/3 = 3/12 + 4/12 = 7/12.`
      },
      {
        heading: "Multiplying & dividing fractions",
        body: `To multiply fractions, multiply the numerators and multiply the
        denominators. To divide by a fraction, multiply by its reciprocal (flip it upside
        down). Example: 2/3 ÷ 1/2 = 2/3 × 2/1 = 4/3.`
      },
      {
        heading: "Mixed numbers & improper fractions",
        body: `A mixed number like 2 1/2 can be written as an improper fraction (5/2) by
        multiplying the whole number by the denominator and adding the numerator.`
      }
    ],
    keyPoints: [
      "Equivalent fractions represent the same amount.",
      "You must find a common denominator to add or subtract fractions.",
      "Dividing by a fraction is the same as multiplying by its reciprocal.",
      "Always simplify your final answer where possible."
    ]
  },
  {
    slug: "decimals-percentages",
    title: "Decimals, Percentages & Ratio",
    summary: "Converting between fractions, decimals and percentages, and calculating percentages of amounts.",
    youtubeId: "9QKc5bZPLv0",
    sections: [
      {
        heading: "Converting between forms",
        body: `Fractions, decimals and percentages are different ways of describing the
        same value. 1/2 = 0.5 = 50%. To convert a fraction to a decimal, divide the
        numerator by the denominator. To convert a decimal to a percentage, multiply by 100.`
      },
      {
        heading: "Finding percentages of amounts",
        body: `To find 15% of 60: find 10% (6) and 5% (3), then add them together to get 9.
        Alternatively, multiply 60 by 0.15.`
      },
      {
        heading: "Ratio and proportion",
        body: `A ratio compares two or more quantities. If the ratio of red to blue
        counters is 3:2 and there are 15 red counters, each 'share' is 15 ÷ 3 = 5, so there
        are 10 blue counters.`
      }
    ],
    keyPoints: [
      "Percent means 'out of 100'.",
      "Find 10% by dividing by 10, then scale up or down to find other percentages.",
      "Ratios compare quantities; proportions describe a part-to-whole relationship.",
      "Simplify ratios by dividing both sides by their highest common factor."
    ]
  },
  {
    slug: "algebra",
    title: "Algebra Basics",
    summary: "Using letters to represent unknown numbers, simple formulae, and solving equations.",
    youtubeId: "30S7WxKcPwg",
    sections: [
      {
        heading: "Expressions and substitution",
        body: `A letter such as x can stand for an unknown number. The expression
        3x + 2 means 'multiply the unknown by 3, then add 2'. If x = 4, the expression
        equals 14.`
      },
      {
        heading: "Solving simple equations",
        body: `To solve 2x + 5 = 17, do the same operation to both sides: subtract 5 from
        both sides (2x = 12), then divide both sides by 2 (x = 6).`
      },
      {
        heading: "Sequences",
        body: `A sequence follows a rule. In the sequence 3, 7, 11, 15..., the rule is
        'add 4 each time'. Spotting the rule lets you predict future terms.`
      }
    ],
    keyPoints: [
      "A letter in algebra represents an unknown or changing number.",
      "Whatever you do to one side of an equation, do to the other.",
      "Find the rule in a sequence by looking at the difference between terms.",
      "Always check a solution by substituting it back into the original equation."
    ]
  },
  {
    slug: "measurement",
    title: "Measurement",
    summary: "Converting units, calculating perimeter, area and volume, and working with time and money.",
    youtubeId: "Qv3EGzRmCYc",
    sections: [
      {
        heading: "Converting units",
        body: `Learn key conversions: 1 km = 1000 m, 1 m = 100 cm, 1 kg = 1000 g,
        1 litre = 1000 ml. Multiply to convert from a larger unit to a smaller one, and
        divide to convert from a smaller unit to a larger one.`
      },
      {
        heading: "Perimeter and area",
        body: `Perimeter is the total distance around the outside of a shape — add up all
        the sides. Area of a rectangle = length × width. Area of a triangle = (base × height) ÷ 2.`
      },
      {
        heading: "Volume",
        body: `The volume of a cuboid = length × width × height, measured in cubic units
        (e.g. cm³).`
      }
    ],
    keyPoints: [
      "Always check units match before adding or comparing measurements.",
      "Area of a rectangle = length × width.",
      "Volume of a cuboid = length × width × height.",
      "Read scales and number lines carefully, checking what each interval represents."
    ]
  },
  {
    slug: "geometry",
    title: "Properties of Shape",
    summary: "Angles, 2D and 3D shapes, symmetry, and coordinates including reflection and translation.",
    youtubeId: "ALcBC-p82Q0",
    sections: [
      {
        heading: "Angles",
        body: `Angles on a straight line add up to 180°. Angles around a point add up to
        360°. Angles in a triangle add up to 180°, and in a quadrilateral they add up to 360°.`
      },
      {
        heading: "2D and 3D shapes",
        body: `2D shapes are flat and have sides and vertices (corners). 3D shapes have
        faces, edges and vertices — for example, a cube has 6 faces, 12 edges and 8 vertices.`
      },
      {
        heading: "Coordinates and transformations",
        body: `Coordinates (x, y) describe a position on a grid: x tells you how far across,
        y tells you how far up. Reflecting a shape flips it over a mirror line; translating a
        shape slides it without turning or flipping it.`
      }
    ],
    keyPoints: [
      "Angles on a straight line total 180°; angles around a point total 360°.",
      "Learn the names and properties of common 2D and 3D shapes.",
      "Coordinates are always written (x, y) — across before up.",
      "Reflection flips a shape; translation slides it."
    ]
  },
  {
    slug: "statistics",
    title: "Statistics",
    summary: "Reading and interpreting tables, bar charts, line graphs and pie charts, and calculating the mean.",
    youtubeId: "x8oPXIrLMc0",
    sections: [
      {
        heading: "Reading charts and tables",
        body: `Always check the title, axis labels and scale of a chart before reading
        values from it. A line graph shows how something changes over time.`
      },
      {
        heading: "Pie charts",
        body: `A pie chart shows proportions of a whole. The whole circle represents 360°
        or 100% of the data.`
      },
      {
        heading: "The mean (average)",
        body: `To find the mean of a set of numbers, add them all together and divide by
        how many numbers there are. Example: the mean of 4, 6, 8 is (4+6+8) ÷ 3 = 6.`
      }
    ],
    keyPoints: [
      "Check the scale on an axis before reading off values.",
      "A pie chart's slices always add up to the whole (360° or 100%).",
      "Mean = total of all values ÷ number of values.",
      "Choose the right chart type for the data you want to show."
    ]
  }
];
