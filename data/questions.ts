export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export const questions: Question[] = [
  {
    id: 1,
    question:
      "A particle moves in a straight line with uniform acceleration. If it travels distances s₁ and s₂ in the first and second seconds respectively, what is the acceleration?",
    options: ["s₂ - s₁", "2(s₂ - s₁)", "s₂ + s₁", "(s₂ - s₁)/2"],
    answer: "2(s₂ - s₁)",
    topic: "Physics",
    difficulty: "Medium",
  },
  {
    id: 2,
    question:
      "Which of the following represents the correct electronic configuration of Fe²⁺ (Iron II ion)?",
    options: [
      "[Ar] 3d⁶ 4s²",
      "[Ar] 3d⁵ 4s¹",
      "[Ar] 3d⁶",
      "[Ar] 3d⁴ 4s²",
    ],
    answer: "[Ar] 3d⁶",
    topic: "Chemistry",
    difficulty: "Medium",
  },
  {
    id: 3,
    question:
      "If f(x) = x² - 3x + 2, what are the roots of the equation f(x) = 0?",
    options: ["x = 1, x = 2", "x = -1, x = -2", "x = 1, x = -2", "x = -1, x = 2"],
    answer: "x = 1, x = 2",
    topic: "Mathematics",
    difficulty: "Easy",
  },
  {
    id: 4,
    question:
      "What is the de Broglie wavelength of an electron accelerated through a potential difference of 100V?",
    options: ["1.22 Å", "0.122 Å", "12.2 Å", "0.0122 Å"],
    answer: "1.22 Å",
    topic: "Physics",
    difficulty: "Hard",
  },
  {
    id: 5,
    question:
      "The number of orbitals in the 4th shell (n = 4) of an atom is:",
    options: ["9", "16", "4", "8"],
    answer: "16",
    topic: "Chemistry",
    difficulty: "Easy",
  },
  {
    id: 6,
    question:
      "If the sum of an infinite geometric series is 3 and the first term is 1, what is the common ratio?",
    options: ["1/3", "2/3", "1/2", "3/4"],
    answer: "2/3",
    topic: "Mathematics",
    difficulty: "Medium",
  },
  {
    id: 7,
    question:
      "A capacitor of capacitance C is charged to a potential V. The energy stored in the capacitor is:",
    options: ["CV²", "CV²/2", "2CV²", "CV/2"],
    answer: "CV²/2",
    topic: "Physics",
    difficulty: "Easy",
  },
  {
    id: 8,
    question:
      "Which of the following is NOT a colligative property of solutions?",
    options: [
      "Elevation in boiling point",
      "Depression in freezing point",
      "Osmotic pressure",
      "Optical activity",
    ],
    answer: "Optical activity",
    topic: "Chemistry",
    difficulty: "Easy",
  },
  {
    id: 9,
    question:
      "The value of ∫₀^π sin(x) dx is:",
    options: ["0", "1", "2", "π"],
    answer: "2",
    topic: "Mathematics",
    difficulty: "Medium",
  },
  {
    id: 10,
    question:
      "Which law states that the pressure of a gas is inversely proportional to its volume at constant temperature?",
    options: ["Charles' Law", "Avogadro's Law", "Boyle's Law", "Gay-Lussac's Law"],
    answer: "Boyle's Law",
    topic: "Chemistry",
    difficulty: "Easy",
  },
];
