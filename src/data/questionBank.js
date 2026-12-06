const BANK_BY_BUCKET = {
  // Classes 1-2: Visual & Basic Arithmetic + EVS
  "school-1-2": [
    {
      id: "s12-1",
      prompt: "If you have 4 blue stars and find 3 more, how many stars do you have?",
      options: ["6 stars", "7 stars", "8 stars"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Math",
      explanation: "Adding 4 and 3 gives 7 stars in total.",
    },
    {
      id: "s12-2",
      prompt: "Which part of a plant grows under the soil and drinks water?",
      options: ["Root", "Leaf", "Flower"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "EVS",
      explanation: "Roots grow underground and absorb water and nutrients from soil.",
    },
    {
      id: "s12-3",
      prompt: "How many sides does a triangle shape have?",
      options: ["3 sides", "4 sides", "5 sides"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Math",
      explanation: "A triangle always has 3 straight sides and 3 corners.",
    },
    {
      id: "s12-4",
      prompt: "Which animal is known as the 'Ship of the Desert'?",
      options: ["Elephant", "Camel", "Giraffe"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "EVS",
      explanation: "Camels can walk across hot sand and store fat for long desert trips.",
    },
    {
      id: "s12-5",
      prompt: "What is 15 minus 6?",
      options: ["8", "9", "10"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Math",
      explanation: "Counting back 6 steps from 15 lands on 9.",
    },
    {
      id: "s12-6",
      prompt: "Which sense organ helps us hear music and footsteps?",
      options: ["Eyes", "Nose", "Ears"],
      correctIndex: 2,
      difficultyTier: 2,
      subject: "EVS",
      explanation: "Our ears detect sound waves so we can hear.",
    },
    {
      id: "s12-7",
      prompt: "Complete the skip-counting pattern: 2, 4, 6, 8, ___",
      options: ["9", "10", "12"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Math",
      explanation: "Each step adds 2, so 8 + 2 = 10.",
    },
    {
      id: "s12-8",
      prompt: "How many hours are there in one full day and night?",
      options: ["12 hours", "24 hours", "30 hours"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "EVS",
      explanation: "One complete day has 24 hours.",
    },
    {
      id: "s12-9",
      prompt: "If 2 boxes each hold 5 apples, how many apples are there altogether?",
      options: ["7 apples", "10 apples", "12 apples"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Math",
      explanation: "5 + 5 = 10 apples across the 2 boxes.",
    },
    {
      id: "s12-10",
      prompt: "Which of these is a vowel in the English alphabet?",
      options: ["B", "E", "T"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "English",
      explanation: "The five vowels are A, E, I, O, and U.",
    },
  ],

  // Classes 3-4: Arithmetic, Fractions, EVS, Grammar
  "school-3-4": [
    {
      id: "s34-1",
      prompt: "What fraction of a pizza is left if you eat 1 out of 4 equal slices?",
      options: ["1/4", "3/4", "2/4"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Math",
      explanation: "Eating 1 of 4 equal slices leaves 3 out of 4 slices, or 3/4.",
    },
    {
      id: "s34-2",
      prompt: "Which gas do green plants release during photosynthesis in sunlight?",
      options: ["Oxygen", "Nitrogen", "Carbon monoxide"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "EVS",
      explanation: "Plants take in carbon dioxide and release oxygen in sunlight.",
    },
    {
      id: "s34-3",
      prompt: "What is 8 × 7?",
      options: ["54", "56", "63"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Math",
      explanation: "8 multiplied by 7 equals 56.",
    },
    {
      id: "s34-4",
      prompt: "Which planet is closest to the Sun in our solar system?",
      options: ["Venus", "Mercury", "Mars"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "EVS",
      explanation: "Mercury orbits closest to the Sun.",
    },
    {
      id: "s34-5",
      prompt: "Choose the correct plural form of the word 'Child':",
      options: ["Childs", "Children", "Childrens"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "English",
      explanation: "'Children' is the irregular plural form of 'child'.",
    },
    {
      id: "s34-6",
      prompt: "A square has each side equal to 6 cm. What is its perimeter?",
      options: ["12 cm", "24 cm", "36 cm"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Math",
      explanation: "Perimeter of a square = 4 × side = 4 × 6 = 24 cm.",
    },
    {
      id: "s34-7",
      prompt: "Water turning into water vapour when heated by the sun is called:",
      options: ["Condensation", "Evaporation", "Freezing"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "EVS",
      explanation: "Liquid water changing into vapour upon heating is evaporation.",
    },
    {
      id: "s34-8",
      prompt: "Which blood cells help fight germs and infections in our body?",
      options: ["White blood cells", "Red blood cells", "Platelets"],
      correctIndex: 0,
      difficultyTier: 3,
      subject: "Science",
      explanation: "White blood cells are part of the immune system that fights germs.",
    },
    {
      id: "s34-9",
      prompt: "Which fraction is equivalent to 1/2?",
      options: ["2/6", "3/6", "4/6"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Math",
      explanation: "Dividing numerator and denominator of 3/6 by 3 gives 1/2.",
    },
    {
      id: "s34-10",
      prompt: "Which state of matter has a fixed volume but takes its container's shape?",
      options: ["Solid", "Liquid", "Gas"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Science",
      explanation: "Liquids keep their volume while flowing to match the container shape.",
    },
  ],

  // Classes 5-7: Core Math, Science, English, Social Studies
  "school-5-7": [
    {
      id: "s57-1",
      prompt: "What is the LCM (Least Common Multiple) of 6 and 8?",
      options: ["12", "24", "48"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Math",
      explanation: "Multiples of 8 are 8, 16, 24; 24 is the smallest also divisible by 6.",
    },
    {
      id: "s57-2",
      prompt: "Which pigment gives leaves their green colour and traps sunlight?",
      options: ["Haemoglobin", "Chlorophyll", "Melanin"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Science",
      explanation: "Chlorophyll absorbs light energy for photosynthesis.",
    },
    {
      id: "s57-3",
      prompt: "The sum of the three interior angles of any triangle is always:",
      options: ["90°", "180°", "360°"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Math",
      explanation: "By the angle sum property, every triangle's angles add up to 180°.",
    },
    {
      id: "s57-4",
      prompt: "Who was the Chairperson of the Drafting Committee of the Indian Constitution?",
      options: ["Dr. B.R. Ambedkar", "Mahatma Gandhi", "Sardar Patel"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Social Studies",
      explanation: "Dr. B.R. Ambedkar chaired the Drafting Committee of the Constitution.",
    },
    {
      id: "s57-5",
      prompt: "Solve for x: 3x + 5 = 20",
      options: ["x = 4", "x = 5", "x = 6"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Math",
      explanation: "Subtract 5 to get 3x = 15, then divide by 3 to get x = 5.",
    },
    {
      id: "s57-6",
      prompt: "Which acid is naturally found in lemons and oranges?",
      options: ["Hydrochloric acid", "Citric acid", "Acetic acid"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Science",
      explanation: "Citrus fruits like lemons and oranges contain citric acid.",
    },
    {
      id: "s57-7",
      prompt: "Identify the figure of speech: 'The wind whispered through the trees.'",
      options: ["Personification", "Hyperbole", "Simile"],
      correctIndex: 0,
      difficultyTier: 2,
      subject: "English",
      explanation: "Giving a human action ('whispered') to wind is personification.",
    },
    {
      id: "s57-8",
      prompt: "Which layer of the Earth lies directly beneath the crust?",
      options: ["Inner Core", "Mantle", "Outer Core"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Social Studies",
      explanation: "Earth's crust sits on top of the thick silicate mantle.",
    },
    {
      id: "s57-9",
      prompt: "A runner covers 180 metres in 15 seconds. What is their average speed?",
      options: ["10 m/s", "12 m/s", "15 m/s"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Math",
      explanation: "Speed = Distance / Time = 180 / 15 = 12 m/s.",
    },
    {
      id: "s57-10",
      prompt: "Which vitamin is produced by human skin when exposed to sunlight?",
      options: ["Vitamin A", "Vitamin C", "Vitamin D"],
      correctIndex: 2,
      difficultyTier: 3,
      subject: "Science",
      explanation: "Sunlight triggers Vitamin D synthesis in the skin.",
    },
  ],

  // Classes 8-10: Deeper Math, Science, English, Social Studies
  "school-8-10": [
    {
      id: "s810-1",
      prompt: "What is the SI unit of electrical resistance?",
      options: ["Ampere", "Volt", "Ohm"],
      correctIndex: 2,
      difficultyTier: 1,
      subject: "Science",
      explanation: "Electrical resistance is measured in Ohms (Ω).",
    },
    {
      id: "s810-2",
      prompt: "In a right triangle with legs 6 cm and 8 cm, what is the hypotenuse?",
      options: ["10 cm", "12 cm", "14 cm"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Math",
      explanation: "By Pythagoras' theorem, √(6² + 8²) = √(36 + 64) = √100 = 10 cm.",
    },
    {
      id: "s810-3",
      prompt: "Which cell organelle is known as the 'powerhouse of the cell'?",
      options: ["Ribosome", "Mitochondria", "Golgi apparatus"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Science",
      explanation: "Mitochondria generate ATP energy via cellular respiration.",
    },
    {
      id: "s810-4",
      prompt: "Which Fundamental Right in the Indian Constitution abolishes 'Untouchability'?",
      options: ["Right to Equality", "Right to Freedom", "Right against Exploitation"],
      correctIndex: 0,
      difficultyTier: 2,
      subject: "Social Studies",
      explanation: "Article 17 under Right to Equality abolishes untouchability.",
    },
    {
      id: "s810-5",
      prompt: "What is the discriminant (b² - 4ac) of x² - 5x + 6 = 0?",
      options: ["1", "25", "-1"],
      correctIndex: 0,
      difficultyTier: 2,
      subject: "Math",
      explanation: "b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1.",
    },
    {
      id: "s810-6",
      prompt: "What is the chemical formula of Calcium Carbonate (marble/limestone)?",
      options: ["CaO", "CaCO₃", "Ca(OH)₂"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Science",
      explanation: "Calcium carbonate is composed of Ca²⁺ and CO₃²⁻, giving CaCO₃.",
    },
    {
      id: "s810-7",
      prompt: "If sin θ = 1/2 for an acute angle θ, what is cos θ?",
      options: ["1/2", "√3/2", "1/√2"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Math",
      explanation: "sin 30° = 1/2, and cos 30° = √3/2.",
    },
    {
      id: "s810-8",
      prompt: "Change to passive voice: 'The cyber guardian solved the riddle.'",
      options: [
        "The riddle was solved by the cyber guardian.",
        "The riddle is solved by the cyber guardian.",
        "The riddle had solved the cyber guardian.",
      ],
      correctIndex: 0,
      difficultyTier: 2,
      subject: "English",
      explanation: "Simple past active converts to 'was + past participle' in passive.",
    },
    {
      id: "s810-9",
      prompt: "When light passes from air into glass, which property stays constant?",
      options: ["Speed", "Wavelength", "Frequency"],
      correctIndex: 2,
      difficultyTier: 3,
      subject: "Science",
      explanation: "Frequency depends only on the light source; speed and wavelength change.",
    },
    {
      id: "s810-10",
      prompt: "Which treaty ended the First World War in 1919?",
      options: ["Treaty of Vienna", "Treaty of Versailles", "Treaty of Paris"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Social Studies",
      explanation: "The Treaty of Versailles officially ended WWI in June 1919.",
    },
  ],

  // Class 11 & 12: Commerce
  "hs-commerce": [
    {
      id: "hsc-1",
      prompt: "According to the Accounting Equation, Assets are always equal to:",
      options: [
        "Liabilities - Capital",
        "Liabilities + Capital",
        "Revenue - Expenses",
      ],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Accountancy",
      explanation: "The fundamental accounting equation states Assets = Liabilities + Capital.",
    },
    {
      id: "hsc-2",
      prompt: "In the absence of a Partnership Deed, interest on a partner's loan is paid at:",
      options: ["6% p.a.", "10% p.a.", "No interest"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Accountancy",
      explanation: "The Indian Partnership Act 1932 mandates 6% p.a. on partner loans.",
    },
    {
      id: "hsc-3",
      prompt: "When Price Elasticity of Demand (Ed) > 1, demand is classified as:",
      options: ["Perfectly Inelastic", "Relatively Elastic", "Unitary Elastic"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Economics",
      explanation: "Ed > 1 means quantity demanded changes proportionally more than price.",
    },
    {
      id: "hsc-4",
      prompt: "Which management function involves comparing actual results with standards?",
      options: ["Staffing", "Directing", "Controlling"],
      correctIndex: 2,
      difficultyTier: 1,
      subject: "Business Studies",
      explanation: "Controlling measures actual performance against set standards.",
    },
    {
      id: "hsc-5",
      prompt: "Sacrificing Ratio at the admission of a new partner is calculated as:",
      options: [
        "New Ratio - Old Ratio",
        "Old Ratio - New Ratio",
        "Old Ratio + Gaining Ratio",
      ],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Accountancy",
      explanation: "Existing partners sacrifice the difference: Old Share minus New Share.",
    },
    {
      id: "hsc-6",
      prompt: "If MPC (Marginal Propensity to Consume) is 0.8, what is the Investment Multiplier?",
      options: ["4", "5", "8"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Economics",
      explanation: "Multiplier k = 1 / (1 - MPC) = 1 / (1 - 0.8) = 1 / 0.2 = 5.",
    },
    {
      id: "hsc-7",
      prompt: "Who proposed the 14 Principles of Management?",
      options: ["F.W. Taylor", "Henri Fayol", "Peter Drucker"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Business Studies",
      explanation: "Henri Fayol formulated the 14 administrative principles of management.",
    },
    {
      id: "hsc-8",
      prompt: "If Current Assets = ₹3,00,000 and Current Liabilities = ₹1,50,000, Current Ratio is:",
      options: ["2 : 1", "1 : 2", "1.5 : 1"],
      correctIndex: 0,
      difficultyTier: 3,
      subject: "Accountancy",
      explanation: "Current Ratio = 3,00,000 / 1,50,000 = 2 : 1.",
    },
    {
      id: "hsc-9",
      prompt: "Which policy tool is used by the Central Bank to curb inflation?",
      options: [
        "Lowering Repo Rate",
        "Raising Repo Rate",
        "Buying Govt Bonds",
      ],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Economics",
      explanation: "Raising the Repo Rate makes borrowing costlier and reduces money supply.",
    },
    {
      id: "hsc-10",
      prompt: "Which financial market deals exclusively in short-term funds under 1 year?",
      options: ["Capital Market", "Money Market", "Primary Market"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Business Studies",
      explanation: "The Money Market trades short-term liquid instruments up to 1 year.",
    },
  ],

  // Class 11 & 12: Science
  "hs-science": [
    {
      id: "hss-1",
      prompt: "What is the derivative d/dx of sin(2x)?",
      options: ["cos(2x)", "2cos(2x)", "-2cos(2x)"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Mathematics",
      explanation: "By the chain rule, d/dx[sin(2x)] = cos(2x) · 2 = 2cos(2x).",
    },
    {
      id: "hss-2",
      prompt: "Which law relates induced EMF to the rate of change of magnetic flux?",
      options: ["Coulomb's Law", "Faraday's Law", "Boyle's Law"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Physics",
      explanation: "Faraday's law states induced EMF = -dΦ/dt.",
    },
    {
      id: "hss-3",
      prompt: "What is the hybridization of carbon in methane (CH₄)?",
      options: ["sp", "sp²", "sp³"],
      correctIndex: 2,
      difficultyTier: 1,
      subject: "Chemistry",
      explanation: "Four sigma bonds around carbon yield tetrahedral sp³ hybridization.",
    },
    {
      id: "hss-4",
      prompt: "In eukaryotic cells, where does transcription of DNA into mRNA occur?",
      options: ["Nucleus", "Ribosome", "Cytoplasm"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Biology",
      explanation: "DNA resides in the nucleus, where RNA polymerase transcribes mRNA.",
    },
    {
      id: "hss-5",
      prompt: "What is the escape velocity from Earth's surface (approx.)?",
      options: ["7.9 km/s", "11.2 km/s", "15.6 km/s"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Physics",
      explanation: "ve = √(2gR) ≈ 11.2 km/s for Earth.",
    },
    {
      id: "hss-6",
      prompt: "Which functional group defines a ketone?",
      options: ["-CHO", ">C=O (internal)", "-COOH"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Chemistry",
      explanation: "A ketone has a carbonyl (>C=O) bonded to two carbon groups.",
    },
    {
      id: "hss-7",
      prompt: "Evaluate the definite integral ∫₀¹ 3x² dx:",
      options: ["1", "3", "1/3"],
      correctIndex: 0,
      difficultyTier: 2,
      subject: "Mathematics",
      explanation: "Antiderivative of 3x² is x³; evaluated from 0 to 1 gives 1³ - 0 = 1.",
    },
    {
      id: "hss-8",
      prompt: "If two resistors of 4 Ω and 4 Ω are connected in parallel, total resistance is:",
      options: ["8 Ω", "2 Ω", "1 Ω"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Physics",
      explanation: "1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω.",
    },
    {
      id: "hss-9",
      prompt: "Which enzyme unwinds the DNA double helix during replication?",
      options: ["DNA Ligase", "Helicase", "Polymerase"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Biology",
      explanation: "DNA helicase breaks hydrogen bonds between base pairs to unzip DNA.",
    },
    {
      id: "hss-10",
      prompt: "For an ideal gas at constant temperature, if pressure doubles, volume:",
      options: ["Doubles", "Halves", "Quadruples"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Chemistry",
      explanation: "Boyle's Law (PV = constant) means pressure and volume are inversely related.",
    },
  ],

  // Class 11 & 12: Arts / Humanities
  "hs-arts": [
    {
      id: "hsa-1",
      prompt: "In Maslow's hierarchy, which needs sit at the very base of the pyramid?",
      options: ["Esteem needs", "Physiological needs", "Self-actualization"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Psychology",
      explanation: "Basic survival requirements like food, water, and sleep form the base.",
    },
    {
      id: "hsa-2",
      prompt: "Which civilization is famous for Great Bath at Mohenjo-daro?",
      options: ["Mesopotamian", "Indus Valley", "Egyptian"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "History",
      explanation: "The Great Bath is a landmark structure of Mohenjo-daro in the Indus Valley.",
    },
    {
      id: "hsa-3",
      prompt: "Which Article of the Indian Constitution provides the Right to Constitutional Remedies?",
      options: ["Article 14", "Article 32", "Article 370"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Political Science",
      explanation: "Article 32 lets citizens approach the Supreme Court to enforce Fundamental Rights.",
    },
    {
      id: "hsa-4",
      prompt: "What type of rock is basalt, formed from cooled volcanic lava?",
      options: ["Sedimentary", "Igneous", "Metamorphic"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Geography",
      explanation: "Igneous rocks form when molten magma or lava cools and solidifies.",
    },
    {
      id: "hsa-5",
      prompt: "Classical conditioning (bell & dog experiment) was discovered by:",
      options: ["Ivan Pavlov", "Sigmund Freud", "Carl Jung"],
      correctIndex: 0,
      difficultyTier: 2,
      subject: "Psychology",
      explanation: "Russian physiologist Ivan Pavlov demonstrated classical conditioning.",
    },
    {
      id: "hsa-6",
      prompt: "Which winds reverse direction seasonally and bring heavy rain to South Asia?",
      options: ["Trade Winds", "Monsoon Winds", "Polar Easterlies"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Geography",
      explanation: "Monsoons are seasonal reversing winds driven by land-sea heating differences.",
    },
    {
      id: "hsa-7",
      prompt: "Who led the Bolshevik Revolution in Russia in October 1917?",
      options: ["Joseph Stalin", "Vladimir Lenin", "Mikhail Gorbachev"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "History",
      explanation: "Vladimir Lenin led the Bolshevik Party to power in 1917.",
    },
    {
      id: "hsa-8",
      prompt: "In Indian Parliament, a Money Bill can ONLY be introduced in the:",
      options: ["Rajya Sabha", "Lok Sabha", "Joint Session"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Political Science",
      explanation: "Under Article 110, Money Bills originate exclusively in the Lok Sabha.",
    },
    {
      id: "hsa-9",
      prompt: "Cognitive dissonance theory was proposed by which psychologist?",
      options: ["Leon Festinger", "B.F. Skinner", "Jean Piaget"],
      correctIndex: 0,
      difficultyTier: 3,
      subject: "Psychology",
      explanation: "Leon Festinger introduced cognitive dissonance in 1957.",
    },
    {
      id: "hsa-10",
      prompt: "Which line of latitude passes almost halfway through India?",
      options: ["Equator", "Tropic of Cancer", "Tropic of Capricorn"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Geography",
      explanation: "The Tropic of Cancer (23.5° N) passes through 8 Indian states.",
    },
  ],

  // UG: B.Com / BBA / Finance
  "ug-commerce": [
    {
      id: "ugc-1",
      prompt: "Which ratio measures a company's ability to pay short-term debt without selling inventory?",
      options: ["Quick Ratio", "Debt-Equity Ratio", "Gross Profit Ratio"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Corporate Accounting",
      explanation: "Quick Ratio = (Current Assets - Inventory) / Current Liabilities.",
    },
    {
      id: "ugc-2",
      prompt: "Under Indian Income Tax Act, the standard financial year for earning income is called:",
      options: ["Assessment Year", "Previous Year", "Fiscal Quarter"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Taxation",
      explanation: "Income earned in the Previous Year is taxed in the following Assessment Year.",
    },
    {
      id: "ugc-3",
      prompt: "Under the Indian Contract Act 1872, an agreement enforceable by law is a:",
      options: ["Void offer", "Contract", "Quasi-promise"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Business Law",
      explanation: "Section 2(h) defines a contract as an agreement enforceable by law.",
    },
    {
      id: "ugc-4",
      prompt: "Which capital budgeting method accounts for the Time Value of Money?",
      options: ["Payback Period", "Net Present Value (NPV)", "Accounting Rate of Return"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Finance",
      explanation: "NPV discounts future cash flows back to present value using cost of capital.",
    },
    {
      id: "ugc-5",
      prompt: "In Porter's Five Forces model, which is NOT one of the five forces?",
      options: [
        "Threat of New Entrants",
        "Bargaining Power of Buyers",
        "Corporate Tax Rate",
      ],
      correctIndex: 2,
      difficultyTier: 2,
      subject: "Management",
      explanation: "Porter's forces cover rivalry, entrants, substitutes, buyers, and suppliers.",
    },
    {
      id: "ugc-6",
      prompt: "What is the full form of SWOT in strategic management?",
      options: [
        "Strengths, Weaknesses, Opportunities, Threats",
        "Sales, Wealth, Operations, Targets",
        "Systems, Workflows, Objectives, Tactics",
      ],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Management",
      explanation: "SWOT evaluates internal Strengths/Weaknesses and external Opportunities/Threats.",
    },
    {
      id: "ugc-7",
      prompt: "In corporate accounting, 'Forfeited Shares' can be reissued at a discount up to:",
      options: [
        "5% of face value",
        "Amount already forfeited on them",
        "100% of face value",
      ],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Corporate Accounting",
      explanation: "Maximum discount on reissue cannot exceed the amount forfeited per share.",
    },
    {
      id: "ugc-8",
      prompt: "GST in India is best described as a:",
      options: [
        "Direct origin-based tax",
        "Destination-based indirect tax",
        "Wealth surcharge",
      ],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Taxation",
      explanation: "GST is a destination-based consumption tax collected at each value-add stage.",
    },
    {
      id: "ugc-9",
      prompt: "Which principle states 'Caveat Emptor' in Sale of Goods Law?",
      options: ["Let the seller beware", "Let the buyer beware", "No fault liability"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Business Law",
      explanation: "Caveat Emptor places responsibility on the buyer to inspect goods before purchase.",
    },
  ],

  // UG: B.A. / Humanities
  "ug-arts": [
    {
      id: "uga-1",
      prompt: "Who coined the term 'Sociological Imagination' in 1959?",
      options: ["Max Weber", "C. Wright Mills", "Émile Durkheim"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Sociology",
      explanation: "C. Wright Mills linked personal troubles with public history in his 1959 book.",
    },
    {
      id: "uga-2",
      prompt: "In Public Administration, POSDCORB was popularized by:",
      options: ["Luther Gulick", "Woodrow Wilson", "Fredrick Herzberg"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Public Admin",
      explanation: "Luther Gulick formulated POSDCORB to summarize executive functions.",
    },
    {
      id: "uga-3",
      prompt: "Which literary movement emphasized emotion, nature, and individualism in the 1800s?",
      options: ["Romanticism", "Realism", "Modernism"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Literature",
      explanation: "Romanticism celebrated imagination, nature, and emotional depth.",
    },
    {
      id: "uga-4",
      prompt: "Gini Coefficient is a standard economic measure of:",
      options: ["Price inflation", "Income inequality", "Trade deficit"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Economics",
      explanation: "The Gini index ranges from 0 (perfect equality) to 1 (maximum inequality).",
    },
    {
      id: "uga-5",
      prompt: "Max Weber's concept of 'Ideal Type' bureaucracy emphasizes:",
      options: [
        "Informal family ties",
        "Rule-bound hierarchy & merit",
        "Charismatic authority only",
      ],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Sociology",
      explanation: "Weberian bureaucracy relies on written rules, hierarchy, and technical competence.",
    },
    {
      id: "uga-6",
      prompt: "What does 'Stream of Consciousness' refer to in modernist novels?",
      options: [
        "Strict chronological plot",
        "Continuous flow of inner thoughts",
        "Rhyming verse dialogue",
      ],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Literature",
      explanation: "Writers like Virginia Woolf and James Joyce used it to depict raw inner monologue.",
    },
    {
      id: "uga-7",
      prompt: "The Phillips Curve illustrates an inverse short-run trade-off between:",
      options: [
        "GDP and Population",
        "Inflation and Unemployment",
        "Imports and Exports",
      ],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Economics",
      explanation: "Lower unemployment historically correlates with higher wage/price inflation.",
    },
    {
      id: "uga-8",
      prompt: "Which principle in Public Admin means an employee answers to only one superior?",
      options: ["Span of Control", "Unity of Command", "Delegation"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Public Admin",
      explanation: "Unity of Command prevents conflicting orders by assigning one direct supervisor.",
    },
  ],

  // UG: B.Sc. / Pure Sciences
  "ug-science": [
    {
      id: "ugs-1",
      prompt: "According to the Heisenberg Uncertainty Principle, Δx · Δp is always ≥:",
      options: ["h / 4π", "mc²", "kT"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Applied Physics",
      explanation: "Position and momentum uncertainty product is bounded below by ħ/2 = h/4π.",
    },
    {
      id: "ugs-2",
      prompt: "In organic chemistry, an SN1 reaction proceeds through which intermediate?",
      options: ["Carbanion", "Carbocation", "Free radical"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Organic Chemistry",
      explanation: "SN1 is a two-step unimolecular substitution forming a planar carbocation.",
    },
    {
      id: "ugs-3",
      prompt: "In a normal distribution, roughly what % of data falls within ±1 standard deviation?",
      options: ["50%", "68%", "95%"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Statistics",
      explanation: "The empirical 68-95-99.7 rule puts ~68.2% of data within ±1σ of the mean.",
    },
    {
      id: "ugs-4",
      prompt: "Which technique amplifies specific DNA segments exponentially in vitro?",
      options: ["ELISA", "PCR", "Western Blot"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Life Sciences",
      explanation: "Polymerase Chain Reaction (PCR) uses thermal cycling to amplify DNA.",
    },
    {
      id: "ugs-5",
      prompt: "Hückel's rule states a planar cyclic conjugated ring is aromatic if it has:",
      options: ["4n π electrons", "(4n + 2) π electrons", "2n + 1 π electrons"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Organic Chemistry",
      explanation: "Benzene (6 π electrons, n=1) satisfies (4n + 2) π electrons for aromaticity.",
    },
    {
      id: "ugs-6",
      prompt: "What does a p-value < 0.05 typically indicate in hypothesis testing?",
      options: [
        "Null hypothesis is proven 100% true",
        "Reject null hypothesis at α = 0.05",
        "Sample size is zero",
      ],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Statistics",
      explanation: "A p-value below α = 0.05 indicates statistical significance against H₀.",
    },
    {
      id: "ugs-7",
      prompt: "Which Maxwell equation states there are no magnetic monopoles?",
      options: ["∇ · E = ρ/ε₀", "∇ · B = 0", "∇ × E = -∂B/∂t"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Applied Physics",
      explanation: "Gauss's law for magnetism (∇ · B = 0) reflects closed magnetic field loops.",
    },
    {
      id: "ugs-8",
      prompt: "In enzyme kinetics, Vmax is reached when:",
      options: [
        "All enzyme active sites are saturated",
        "Substrate concentration is zero",
        "pH equals zero",
      ],
      correctIndex: 0,
      difficultyTier: 3,
      subject: "Life Sciences",
      explanation: "At high [S], every enzyme molecule is bound to substrate, hitting Vmax.",
    },
  ],

  // UG: B.E. / B.Tech / BCA (Engineering & IT)
  "ug-eng": [
    {
      id: "uge-1",
      prompt: "What is the average-case time complexity of Binary Search on a sorted array?",
      options: ["O(n)", "O(log n)", "O(n log n)"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "DSA",
      explanation: "Binary search halves the search space each step, giving O(log n).",
    },
    {
      id: "uge-2",
      prompt: "Which data structure operates strictly on LIFO (Last-In, First-Out) order?",
      options: ["Queue", "Stack", "Min-Heap"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "DSA",
      explanation: "A Stack pushes and pops elements from the top in LIFO order.",
    },
    {
      id: "uge-3",
      prompt: "In DBMS, what does the 'A' in ACID properties stand for?",
      options: ["Availability", "Atomicity", "Authentication"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "DBMS",
      explanation: "Atomicity ensures a database transaction completes all-or-nothing.",
    },
    {
      id: "uge-4",
      prompt: "Which SQL clause filters groups created by a GROUP BY statement?",
      options: ["WHERE", "HAVING", "ORDER BY"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "DBMS",
      explanation: "HAVING filters aggregated groups, whereas WHERE filters individual rows.",
    },
    {
      id: "uge-5",
      prompt: "Which HTTP method is idempotent and used to replace a resource completely?",
      options: ["POST", "PUT", "PATCH"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Programming",
      explanation: "PUT replaces the target resource and produces the same state on repeat calls.",
    },
    {
      id: "uge-6",
      prompt: "In Transformer AI models, what mechanism weighs relationships between tokens?",
      options: ["Max Pooling", "Self-Attention", "K-Means"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Cloud & AI",
      explanation: "Self-attention computes pairwise relevance weights across sequence tokens.",
    },
    {
      id: "uge-7",
      prompt: "Which traversal of a Binary Search Tree yields keys in sorted ascending order?",
      options: ["Preorder", "Inorder", "Postorder"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "DSA",
      explanation: "Inorder traversal (Left, Root, Right) visits BST nodes in ascending order.",
    },
    {
      id: "uge-8",
      prompt: "In Cloud computing, Kubernetes primarily orchestrates:",
      options: [
        "Relational tables",
        "Containerized workloads",
        "DNS domain registrars",
      ],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Cloud & AI",
      explanation: "Kubernetes automates deployment, scaling, and healing of containers.",
    },
  ],

  // UG: Medical / Pharmacy / Allied Health
  "ug-med": [
    {
      id: "ugm-1",
      prompt: "Which chamber of the human heart pumps oxygenated blood into the aorta?",
      options: ["Right Atrium", "Right Ventricle", "Left Ventricle"],
      correctIndex: 2,
      difficultyTier: 1,
      subject: "Anatomy",
      explanation: "The thick-walled Left Ventricle drives systemic circulation via the aorta.",
    },
    {
      id: "ugm-2",
      prompt: "What does 'Pharmacokinetics' primarily study?",
      options: [
        "What the body does to a drug (ADME)",
        "What the drug does to receptors",
        "Cost of hospital drugs",
      ],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Pharmacology",
      explanation: "Pharmacokinetics tracks Absorption, Distribution, Metabolism, and Excretion.",
    },
    {
      id: "ugm-3",
      prompt: "Which cranial nerve is responsible for transmitting visual signals?",
      options: ["Optic (CN II)", "Vagus (CN X)", "Facial (CN VII)"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Anatomy",
      explanation: "The Optic nerve (CN II) carries visual input from retina to brain.",
    },
    {
      id: "ugm-4",
      prompt: "Which hormone lowers blood glucose by promoting cellular uptake?",
      options: ["Glucagon", "Insulin", "Cortisol"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Physiology",
      explanation: "Pancreatic beta cells secrete insulin to move glucose into cells.",
    },
    {
      id: "ugm-5",
      prompt: "Naloxone is a specific competitive antagonist used to reverse overdose of:",
      options: ["Beta-blockers", "Opioids", "Insulin"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Pharmacology",
      explanation: "Naloxone rapidly displaces opioids from mu-opioid receptors.",
    },
    {
      id: "ugm-6",
      prompt: "What is the functional filtration unit of the human kidney?",
      options: ["Alveolus", "Nephron", "Sarcomere"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Physiology",
      explanation: "Each kidney contains ~1 million nephrons that filter blood plasma.",
    },
    {
      id: "ugm-7",
      prompt: "A drug administered intravenously (IV) has what bioavailability?",
      options: ["50%", "75%", "100%"],
      correctIndex: 2,
      difficultyTier: 3,
      subject: "Pharmacology",
      explanation: "IV injection delivers the entire dose directly into systemic circulation (100%).",
    },
    {
      id: "ugm-8",
      prompt: "Which node acts as the natural pacemaker of the healthy heart?",
      options: ["AV Node", "SA Node", "Purkinje fibers"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Anatomy",
      explanation: "The Sinoatrial (SA) node in the right atrium initiates each heartbeat.",
    },
  ],

  // UG: Competitive Exams & General Aptitude
  "ug-comp": [
    {
      id: "ugp-1",
      prompt: "A train 120m long passes a pole in 6 seconds. What is its speed in km/h?",
      options: ["60 km/h", "72 km/h", "80 km/h"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Quant Aptitude",
      explanation: "Speed = 120/6 = 20 m/s; 20 × (18/5) = 72 km/h.",
    },
    {
      id: "ugp-2",
      prompt: "Find the next term in the series: 3, 9, 27, 81, ___",
      options: ["162", "243", "324"],
      correctIndex: 1,
      difficultyTier: 1,
      subject: "Logical Reasoning",
      explanation: "Each number multiplies by 3: 81 × 3 = 243.",
    },
    {
      id: "ugp-3",
      prompt: "If A is the brother of B, and B is the mother of C, how is A related to C?",
      options: ["Uncle", "Grandfather", "Cousin"],
      correctIndex: 0,
      difficultyTier: 1,
      subject: "Logical Reasoning",
      explanation: "Mother's brother is the maternal uncle.",
    },
    {
      id: "ugp-4",
      prompt: "A shopkeeper marks an item 20% above cost and gives a 10% discount. Net profit %?",
      options: ["8%", "10%", "12%"],
      correctIndex: 0,
      difficultyTier: 2,
      subject: "Quant Aptitude",
      explanation: "100 → 120; 10% off 120 = 108, yielding an 8% net profit.",
    },
    {
      id: "ugp-5",
      prompt: "Which international organization publishes the annual World Economic Outlook?",
      options: ["World Trade Organization", "International Monetary Fund (IMF)", "UNESCO"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Current Affairs",
      explanation: "The IMF publishes the flagship World Economic Outlook report.",
    },
    {
      id: "ugp-6",
      prompt: "Pipe A fills a tank in 12 hours and Pipe B in 6 hours. Together, how long?",
      options: ["3 hours", "4 hours", "4.5 hours"],
      correctIndex: 1,
      difficultyTier: 2,
      subject: "Quant Aptitude",
      explanation: "Combined rate = 1/12 + 1/6 = 3/12 = 1/4 tank/hr → 4 hours.",
    },
    {
      id: "ugp-7",
      prompt: "In a code, 'LORE' is written as 'MPSF'. How is 'MAZE' written?",
      options: ["NBAF", "MZAF", "NCBG"],
      correctIndex: 0,
      difficultyTier: 3,
      subject: "Logical Reasoning",
      explanation: "Each letter shifts +1 forward in the alphabet: M→N, A→B, Z→A, E→F.",
    },
    {
      id: "ugp-8",
      prompt: "What is the compound interest on ₹10,000 at 10% p.a. for 2 years (annual)?",
      options: ["₹2,000", "₹2,100", "₹2,200"],
      correctIndex: 1,
      difficultyTier: 3,
      subject: "Quant Aptitude",
      explanation: "Year 1: ₹1,000; Year 2: ₹1,100 → Total CI = ₹2,100.",
    },
  ],
};

function resolveBucketKey(selection) {
  if (selection.stage === "school") {
    const num = parseInt(selection.classOrCourse.replace(/\D/g, ""), 10) || 5;
    if (num <= 2) return "school-1-2";
    if (num <= 4) return "school-3-4";
    if (num <= 7) return "school-5-7";
    return "school-8-10";
  }

  if (selection.stage === "higher_secondary") {
    if (selection.stream === "Commerce") return "hs-commerce";
    if (selection.stream === "Science") return "hs-science";
    return "hs-arts";
  }

  switch (selection.classOrCourse) {
    case "B.Com / BBA":
    case "B.Com / BBA / Finance":
      return "ug-commerce";
    case "B.A.":
    case "B.A. / Humanities":
      return "ug-arts";
    case "B.Sc.":
    case "B.Sc. / Pure Sciences":
      return "ug-science";
    case "B.E. / B.Tech / BCA":
    case "B.E. / B.Tech / BCA (Engineering & IT)":
      return "ug-eng";
    case "Medical / Pharmacy":
    case "Medical / Pharmacy / Allied Health":
      return "ug-med";
    default:
      return "ug-comp";
  }
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export class QuestionDeck {
  constructor(selection, aiQuestions = []) {
    this.usedIds = new Set();
    const bucketKey = resolveBucketKey(selection);
    const offlineBucket = (BANK_BY_BUCKET[bucketKey] ?? []).map((q) => ({
      ...q,
      source: "offline",
    }));

    const topicLower = (selection?.focusTopic || "").trim().toLowerCase();
    let prioritizedOffline = shuffleArray(offlineBucket);

    if (topicLower) {
      const tokens = topicLower.split(/\s+/).filter((t) => t.length >= 2);
      const matches = [];
      const rest = [];
      for (const q of prioritizedOffline) {
        const hay = `${q.prompt} ${q.subject} ${q.explanation}`.toLowerCase();
        if (tokens.some((tok) => hay.includes(tok))) {
          matches.push(q);
        } else {
          rest.push(q);
        }
      }
      prioritizedOffline = [...matches, ...rest];
    }

    const normalizedAi = aiQuestions.map((q) => ({
      ...q,
      source: "ai",
    }));

    this.questions = [...normalizedAi, ...prioritizedOffline];
  }

  addAiQuestions(newAi) {
    const existingIds = new Set(this.questions.map((q) => q.id));
    const fresh = newAi
      .filter((q) => !existingIds.has(q.id))
      .map((q) => ({ ...q, source: "ai" }));
    this.questions = [...fresh, ...this.questions];
  }

  drawNext(targetTier) {
    // Prefer unused AI questions first, then unused matching tier, then any unused, then recycle
    const unused = this.questions.filter((q) => !this.usedIds.has(q.id));
    const pool = unused.length > 0 ? unused : this.questions;

    if (unused.length === 0) {
      this.usedIds.clear();
    }

    const aiMatch = pool.find((q) => q.source === "ai" && q.difficultyTier === targetTier);
    if (aiMatch) {
      this.usedIds.add(aiMatch.id);
      return aiMatch;
    }

    const aiAny = pool.find((q) => q.source === "ai");
    if (aiAny) {
      this.usedIds.add(aiAny.id);
      return aiAny;
    }

    const tierMatch = pool.find((q) => q.difficultyTier === targetTier);
    const chosen = tierMatch ?? pool[0];
    this.usedIds.add(chosen.id);
    return chosen;
  }
}
