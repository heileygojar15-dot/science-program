const COURSES = [
  {
    id: "biology-cells",
    category: "Biology",
    title: "Cell Structure & Function",
    description: "Review organelles, cellular respiration, and the basics of living cells.",
    questions: [
      {
        prompt: "Which organelle is primarily responsible for producing ATP through cellular respiration?",
        choices: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
        answerIndex: 1,
        hint: "It is often called the 'powerhouse of the cell.'",
        explanation: "Mitochondria break down glucose in the presence of oxygen to generate ATP, the cell's main energy currency."
      },
      {
        prompt: "Which structure is found in plant cells but NOT in animal cells?",
        choices: ["Cell membrane", "Nucleus", "Cell wall", "Mitochondria"],
        answerIndex: 2,
        hint: "Plants need a rigid outer layer to stay upright.",
        explanation: "Plant cells have a rigid cell wall made of cellulose outside their cell membrane, along with chloroplasts and a large central vacuole."
      },
      {
        prompt: "What is the main function of ribosomes in a cell?",
        choices: [
          "Storing genetic information",
          "Synthesizing proteins",
          "Breaking down waste materials",
          "Producing sunlight energy"
        ],
        answerIndex: 1,
        hint: "They read messenger RNA (mRNA) to assemble amino acids.",
        explanation: "Ribosomes link amino acids together according to mRNA instructions to build proteins."
      },
      {
        prompt: "During photosynthesis, which gas do plants take in from the atmosphere?",
        choices: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answerIndex: 2,
        hint: "Plants use this gas along with water and sunlight to make glucose.",
        explanation: "Plants absorb carbon dioxide (CO₂) through their stomata and release oxygen (O₂) as a byproduct."
      }
    ]
  },
  {
    id: "chemistry-basics",
    category: "Chemistry",
    title: "Atoms, Elements & Reactions",
    description: "Practice atomic structure, the periodic table, and pH basics.",
    questions: [
      {
        prompt: "Which subatomic particle determines the atomic number and identity of an element?",
        choices: ["Neutron", "Electron", "Proton", "Positron"],
        answerIndex: 2,
        hint: "This positively charged particle sits in the nucleus.",
        explanation: "The atomic number equals the number of protons in an atom's nucleus. Changing the proton count changes the element."
      },
      {
        prompt: "A solution with a pH of 3 is classified as:",
        choices: ["Strongly basic", "Neutral", "Slightly basic", "Acidic"],
        answerIndex: 3,
        hint: "The pH scale runs from 0 to 14, with 7 right in the middle.",
        explanation: "Values below 7 are acidic, 7 is neutral (like pure water), and values above 7 are basic (alkaline)."
      },
      {
        prompt: "What is the chemical symbol for the element Sodium?",
        choices: ["So", "Sd", "Na", "S"],
        answerIndex: 2,
        hint: "Its symbol comes from the Latin word 'natrium.'",
        explanation: "Sodium's symbol is Na, while S stands for Sulfur."
      },
      {
        prompt: "What type of chemical bond is formed when two atoms share electrons?",
        choices: ["Ionic bond", "Covalent bond", "Metallic bond", "Hydrogen bond"],
        answerIndex: 1,
        hint: "Think of the prefix 'co-' meaning together or shared.",
        explanation: "Covalent bonds form when atoms share pairs of electrons, as in water (H₂O) or carbon dioxide (CO₂)."
      }
    ]
  },
  {
    id: "physics-motion",
    category: "Physics",
    title: "Forces, Motion & Energy",
    description: "Master Newton's laws, speed formulas, and energy transformations.",
    questions: [
      {
        prompt: "According to Newton's Second Law of Motion, what is the formula for Force?",
        choices: ["F = m / a", "F = m × a", "F = m × v", "F = a / m"],
        answerIndex: 1,
        hint: "Force equals mass times acceleration.",
        explanation: "Newton's Second Law states that F = ma, where force (in Newtons) is the product of mass (kg) and acceleration (m/s²)."
      },
      {
        prompt: "A runner travels 100 meters in 20 seconds. What is their average speed?",
        choices: ["5 m/s", "20 m/s", "80 m/s", "2,000 m/s"],
        answerIndex: 0,
        hint: "Speed = Distance ÷ Time.",
        explanation: "Dividing 100 meters by 20 seconds gives an average speed of 5 m/s."
      },
      {
        prompt: "Which type of energy is stored in an object due to its height above the ground?",
        choices: [
          "Kinetic energy",
          "Thermal energy",
          "Gravitational potential energy",
          "Chemical energy"
        ],
        answerIndex: 2,
        hint: "This is stored energy of position, not motion.",
        explanation: "Gravitational potential energy depends on an object's mass, gravity, and height (PE = mgh)."
      },
      {
        prompt: "What is the SI unit of electrical resistance?",
        choices: ["Volt", "Ampere", "Watt", "Ohm"],
        answerIndex: 3,
        hint: "It is represented by the Greek letter omega (Ω).",
        explanation: "Resistance is measured in Ohms (Ω). Volts measure voltage, Amperes measure current, and Watts measure power."
      }
    ]
  }
];
