// Question bank. Each topic has `fixed` questions and optional `generators`
// that create randomised arithmetic questions on the fly, so practice never
// runs out of fresh material.
//
// Question shape: { text, choices: [..] (optional, for multiple choice),
//                    answer (string/number expected), explanation }

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const QUESTION_BANK = {
  "place-value": {
    fixed: [
      { text: "What is the value of the 6 in 364,128?", answer: "60000", explanation: "6 is in the ten-thousands place, so it's worth 60,000." },
      { text: "Round 48,732 to the nearest thousand.", answer: "49000", explanation: "The hundreds digit is 7, so round up to 49,000." },
      { text: "Order these from smallest to largest: 3098, 3980, 3089, 3908 (give the smallest)", answer: "3089", explanation: "Comparing digit by digit, 3089 is the smallest." },
      { text: "What is -7 + 12?", answer: "5", explanation: "Starting at -7 and moving 12 places up the number line lands on 5." },
      { text: "Find the difference between -4 and 9.", answer: "13", explanation: "Count from -4 up to 9: 4 + 9 = 13." }
    ],
    generators: [
      () => {
        const n = rand(100000, 999999);
        const digits = String(n).split("");
        const idx = rand(0, digits.length - 1);
        const place = Math.pow(10, digits.length - 1 - idx);
        return {
          text: `In the number ${Number(n).toLocaleString()}, what is the value of the digit ${digits[idx]} in the ${"thousands/ones".split("/")[0]} position counted from the left at position ${idx + 1}?`,
          answer: String(Number(digits[idx]) * place),
          explanation: `That digit is worth ${digits[idx]} × ${place.toLocaleString()} = ${(Number(digits[idx]) * place).toLocaleString()}.`
        };
      },
      () => {
        const n = rand(1000, 999999);
        const roundTo = [10, 100, 1000][rand(0, 2)];
        const rounded = Math.round(n / roundTo) * roundTo;
        return {
          text: `Round ${n.toLocaleString()} to the nearest ${roundTo}.`,
          answer: String(rounded),
          explanation: `${n.toLocaleString()} rounds to ${rounded.toLocaleString()} to the nearest ${roundTo}.`
        };
      }
    ]
  },
  "four-operations": {
    fixed: [
      { text: "Calculate 3 + 4 × 5 using BIDMAS.", answer: "23", explanation: "Multiply first: 4 × 5 = 20, then add 3 = 23." },
      { text: "Calculate (2 + 3) × 6.", answer: "30", explanation: "Brackets first: 2 + 3 = 5, then 5 × 6 = 30." },
      { text: "What is 432 ÷ 8?", answer: "54", explanation: "8 × 54 = 432." },
      { text: "What is 27 × 14?", answer: "378", explanation: "27 × 10 = 270, 27 × 4 = 108, total = 378." }
    ],
    generators: [
      () => {
        const a = rand(100, 999), b = rand(10, 99);
        return { text: `Calculate ${a} + ${b}.`, answer: String(a + b), explanation: `${a} + ${b} = ${a + b}.` };
      },
      () => {
        const a = rand(200, 999), b = rand(10, 199);
        return { text: `Calculate ${a} - ${b}.`, answer: String(a - b), explanation: `${a} - ${b} = ${a - b}.` };
      },
      () => {
        const a = rand(12, 99), b = rand(2, 12);
        return { text: `Calculate ${a} × ${b}.`, answer: String(a * b), explanation: `${a} × ${b} = ${a * b}.` };
      },
      () => {
        const b = rand(2, 12), q = rand(5, 40), a = b * q;
        return { text: `Calculate ${a} ÷ ${b}.`, answer: String(q), explanation: `${b} × ${q} = ${a}, so ${a} ÷ ${b} = ${q}.` };
      }
    ]
  },
  fractions: {
    fixed: [
      { text: "Simplify 8/12 to its simplest form.", answer: "2/3", explanation: "Divide top and bottom by 4: 8÷4=2, 12÷4=3." },
      { text: "Calculate 1/4 + 1/3. Give your answer as a fraction (e.g. 7/12).", answer: "7/12", explanation: "1/4 = 3/12 and 1/3 = 4/12, so the total is 7/12." },
      { text: "Calculate 2/3 × 3/4. Give your answer in simplest form.", answer: "1/2", explanation: "2/3 × 3/4 = 6/12 = 1/2." },
      { text: "Calculate 2/3 ÷ 1/2. Give your answer as a fraction.", answer: "4/3", explanation: "Multiply by the reciprocal: 2/3 × 2/1 = 4/3." },
      { text: "Write 7/2 as a mixed number (e.g. 1 1/2).", answer: "3 1/2", explanation: "7 ÷ 2 = 3 remainder 1, so 7/2 = 3 1/2." }
    ],
    generators: [
      () => {
        const d = rand(2, 9), n = rand(1, d - 1), m = rand(2, 5);
        return {
          text: `Find an equivalent fraction to ${n}/${d} with a denominator of ${d * m}.`,
          answer: `${n * m}/${d * m}`,
          explanation: `Multiply top and bottom by ${m}: ${n}/${d} = ${n * m}/${d * m}.`
        };
      }
    ]
  },
  "decimals-percentages": {
    fixed: [
      { text: "Write 0.6 as a fraction in its simplest form.", answer: "3/5", explanation: "0.6 = 6/10 = 3/5." },
      { text: "Write 3/4 as a percentage.", answer: "75%", explanation: "3/4 = 0.75 = 75%." },
      { text: "Find 15% of 60.", answer: "9", explanation: "10% of 60 = 6, 5% of 60 = 3, so 15% = 9." },
      { text: "Share £40 in the ratio 3:5. What is the larger share?", answer: "25", explanation: "There are 8 shares in total; each share is £5; the larger share (5 parts) is £25." }
    ],
    generators: [
      () => {
        const pct = [10, 20, 25, 50, 5][rand(0, 4)];
        const base = rand(2, 40) * 4;
        return {
          text: `Find ${pct}% of ${base}.`,
          answer: String((pct / 100) * base),
          explanation: `${pct}% of ${base} = ${(pct / 100) * base}.`
        };
      }
    ]
  },
  algebra: {
    fixed: [
      { text: "If x = 5, what is 3x + 2?", answer: "17", explanation: "3 × 5 = 15, plus 2 = 17." },
      { text: "Solve for x: 2x + 5 = 17.", answer: "6", explanation: "2x = 12, so x = 6." },
      { text: "Solve for x: x - 4 = 9.", answer: "13", explanation: "Add 4 to both sides: x = 13." },
      { text: "What is the next term in the sequence 3, 7, 11, 15, ...?", answer: "19", explanation: "The rule is 'add 4', so 15 + 4 = 19." }
    ],
    generators: [
      () => {
        const x = rand(2, 12), c = rand(1, 10), m = rand(2, 6);
        return { text: `If x = ${x}, what is ${m}x + ${c}?`, answer: String(m * x + c), explanation: `${m} × ${x} = ${m * x}, plus ${c} = ${m * x + c}.` };
      },
      () => {
        const x = rand(2, 20), c = rand(1, 10), m = rand(2, 6);
        const result = m * x + c;
        return {
          text: `Solve for x: ${m}x + ${c} = ${result}.`,
          answer: String(x),
          explanation: `Subtract ${c} from both sides to get ${m}x = ${result - c}, then divide by ${m} to get x = ${x}.`
        };
      }
    ]
  },
  measurement: {
    fixed: [
      { text: "Convert 3.2 km to metres.", answer: "3200", explanation: "1 km = 1000 m, so 3.2 km = 3200 m." },
      { text: "Convert 4500 g to kilograms.", answer: "4.5", explanation: "1000 g = 1 kg, so 4500 g = 4.5 kg." },
      { text: "Find the area of a rectangle 8 cm by 5 cm.", answer: "40", explanation: "Area = length × width = 8 × 5 = 40 cm²." },
      { text: "Find the perimeter of a rectangle 8 cm by 5 cm.", answer: "26", explanation: "Perimeter = 2 × (8 + 5) = 26 cm." },
      { text: "Find the volume of a cuboid 4 cm × 3 cm × 2 cm.", answer: "24", explanation: "Volume = 4 × 3 × 2 = 24 cm³." }
    ],
    generators: [
      () => {
        const l = rand(3, 20), w = rand(3, 20);
        return { text: `Find the area of a rectangle ${l} cm by ${w} cm.`, answer: String(l * w), explanation: `Area = ${l} × ${w} = ${l * w} cm².` };
      },
      () => {
        const l = rand(3, 20), w = rand(3, 20);
        return { text: `Find the perimeter of a rectangle ${l} cm by ${w} cm.`, answer: String(2 * (l + w)), explanation: `Perimeter = 2 × (${l} + ${w}) = ${2 * (l + w)} cm.` };
      }
    ]
  },
  geometry: {
    fixed: [
      { text: "A triangle has angles of 50° and 60°. What is the third angle?", answer: "70", explanation: "Angles in a triangle sum to 180°: 180 - 50 - 60 = 70." },
      { text: "Two angles on a straight line are 35° and x°. What is x?", answer: "145", explanation: "Angles on a straight line sum to 180°: 180 - 35 = 145." },
      { text: "How many faces does a cube have?", answer: "6", explanation: "A cube has 6 square faces." },
      { text: "How many edges does a cube have?", answer: "12", explanation: "A cube has 12 edges." },
      { text: "What are the coordinates of a point 3 across and 4 up from the origin?", answer: "(3,4)", explanation: "Coordinates are written (x, y), so (3, 4)." }
    ],
    generators: [
      () => {
        const a = rand(20, 90), b = rand(20, 90 - 0);
        const c = 180 - a - b > 0 ? 180 - a - b : 40;
        return { text: `A triangle has angles of ${a}° and ${b}°. What is the third angle?`, answer: String(180 - a - b), explanation: `180 - ${a} - ${b} = ${180 - a - b}.` };
      }
    ]
  },
  statistics: {
    fixed: [
      { text: "Find the mean of 4, 6, 8.", answer: "6", explanation: "(4 + 6 + 8) ÷ 3 = 6." },
      { text: "Find the mean of 2, 4, 6, 8.", answer: "5", explanation: "(2 + 4 + 6 + 8) ÷ 4 = 5." },
      { text: "A pie chart shows a whole class. What percentage does the whole pie chart represent?", answer: "100%", explanation: "A pie chart always represents the whole, i.e. 100%." }
    ],
    generators: [
      () => {
        const nums = Array.from({ length: 4 }, () => rand(2, 20));
        const sum = nums.reduce((a, b) => a + b, 0);
        if (sum % 4 !== 0) return null;
        return {
          text: `Find the mean of ${nums.join(", ")}.`,
          answer: String(sum / 4),
          explanation: `(${nums.join(" + ")}) ÷ 4 = ${sum / 4}.`
        };
      }
    ]
  }
};

// Builds a pool of `count` questions for a topic, mixing fixed and generated.
function buildQuestionSet(slug, count) {
  const bank = QUESTION_BANK[slug];
  if (!bank) return [];
  const pool = [...bank.fixed];
  let attempts = 0;
  while (pool.length < count && attempts < count * 10) {
    attempts++;
    const gens = bank.generators || [];
    if (gens.length === 0) break;
    const g = gens[rand(0, gens.length - 1)]();
    if (g) pool.push(g);
  }
  // shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

function normaliseAnswer(str) {
  return String(str).trim().toLowerCase().replace(/\s+/g, "").replace(/£/g, "").replace(/%$/, "");
}

function checkAnswer(given, expected) {
  return normaliseAnswer(given) === normaliseAnswer(expected);
}
