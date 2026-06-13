export type LevelItem = {
  category: string
  sub: string[]
}

export type LevelData = {
  level: number
  title: string
  subtitle: string
  description: string
  items: LevelItem[]
  codeBlock: string
  accent: string
  visual: string
}

export const levelsData: LevelData[] = [
  {
    level: 1,
    title: "Fundamental Particles",
    subtitle: "Quarks, Leptons, and Bosons",
    description:
      "The building blocks of matter are fundamental particles—the smallest known units of matter and energy. These particles interact through fundamental forces: the strong nuclear force, electromagnetism, and the weak nuclear force.",
    items: [
      { category: "Quarks", sub: ["Up", "Down", "Charm", "Strange", "Top", "Bottom"] },
      { category: "Leptons", sub: ["Electron", "Muon", "Tau", "Neutrinos"] },
      { category: "Bosons", sub: ["Photons", "Gluons", "W and Z bosons", "Higgs boson"] },
    ],
    codeBlock: "Fundamental Particles\n├── Quarks\n├── Leptons\n└── Bosons",
    accent: "#2563EB",
    visual: "particles",
  },
  {
    level: 2,
    title: "Atoms",
    subtitle: "Protons, Neutrons, and Electrons",
    description:
      "Quarks combine to form protons and neutrons, the building blocks of atomic nuclei. Protons and neutrons are held together by the strong nuclear force. Electrons orbit the nucleus due to electromagnetic force.",
    items: [
      { category: "Protons", sub: ["2 up quarks + 1 down quark"] },
      { category: "Neutrons", sub: ["2 down quarks + 1 up quark"] },
      { category: "Electrons", sub: ["Leptons orbiting the nucleus"] },
    ],
    codeBlock: "Atom\n├── Nucleus\n│   ├── Protons\n│   └── Neutrons\n└── Electrons",
    accent: "#0F766E",
    visual: "atom",
  },
  {
    level: 3,
    title: "Molecules",
    subtitle: "Chemical Bonds",
    description:
      "Atoms combine to form molecules through chemical bonds—the result of electromagnetic interactions between electrons. The type of bond determines molecular properties and behavior at the macro scale.",
    items: [
      { category: "Covalent bonds", sub: ["Sharing of electrons between atoms"] },
      { category: "Ionic bonds", sub: ["Transfer of electrons between atoms"] },
      { category: "Metallic bonds", sub: ["Delocalization of electrons in a sea"] },
    ],
    codeBlock: "Atoms + Chemical Bonds = Molecules",
    accent: "#7C3AED",
    visual: "molecule",
  },
  {
    level: 4,
    title: "Biomolecules",
    subtitle: "Carbohydrates, Proteins, Nucleic Acids, and Lipids",
    description:
      "Molecules combine to form biomolecules—the chemical building blocks of life. Biomolecules carry out the essential functions of living systems, from energy storage to genetic information.",
    items: [
      { category: "Carbohydrates", sub: ["Sugars", "Starches", "Fibers"] },
      { category: "Proteins", sub: ["Amino acids", "Polypeptides", "Enzymes"] },
      { category: "Nucleic acids", sub: ["DNA", "RNA"] },
      { category: "Lipids", sub: ["Fats", "Oils", "Waxes"] },
    ],
    codeBlock: "Biomolecules\n├── Carbohydrates\n├── Proteins\n├── Nucleic acids\n└── Lipids",
    accent: "#D97706",
    visual: "biomolecule",
  },
  {
    level: 5,
    title: "Cells",
    subtitle: "Prokaryotic and Eukaryotic Cells",
    description:
      "Biomolecules organize into cells—the basic units of life. Every living organism is made of one or more cells. Each cell carries out all the fundamental processes required for life, from metabolism to reproduction.",
    items: [
      { category: "Prokaryotic cells", sub: ["Bacteria", "Archaea"] },
      { category: "Eukaryotic cells", sub: ["Plants", "Animals", "Fungi", "Protists"] },
    ],
    codeBlock: "Cells\n├── Prokaryotic cells\n└── Eukaryotic cells",
    accent: "#E11D48",
    visual: "cell",
  },
  {
    level: 6,
    title: "Tissues",
    subtitle: "Epithelial, Connective, Muscle, and Nervous Tissue",
    description:
      "Cells combine into tissues—groups of similar cells that work together to perform specific functions. Each tissue type has a unique structure enabling it to carry out its specialized role in the body.",
    items: [
      { category: "Epithelial tissue", sub: ["Lining of organs and glands"] },
      { category: "Connective tissue", sub: ["Support, structure, and connectivity"] },
      { category: "Muscle tissue", sub: ["Contracts to produce movement"] },
      { category: "Nervous tissue", sub: ["Transmits and processes information"] },
    ],
    codeBlock: "Cells + Shared Function = Tissue",
    accent: "#2563EB",
    visual: "tissue",
  },
  {
    level: 7,
    title: "Organs",
    subtitle: "Specialized Structures",
    description:
      "Tissues combine to form organs—specialized structures that perform specific functions essential to survival. Each organ is composed of multiple tissue types working in concert to maintain life.",
    items: [
      { category: "Examples", sub: ["Heart", "Lungs", "Liver", "Kidneys", "Brain"] },
    ],
    codeBlock: "Tissues → Organs",
    accent: "#0F766E",
    visual: "organ",
  },
  {
    level: 8,
    title: "Organ Systems",
    subtitle: "Integrated Functions",
    description:
      "Organs combine to form organ systems that work together to maintain the health and function of the whole body. Each system has a primary role but interacts constantly with others to maintain homeostasis.",
    items: [
      {
        category: "Examples",
        sub: ["Circulatory system", "Respiratory system", "Digestive system", "Nervous system"],
      },
    ],
    codeBlock: "Organs → Organ Systems",
    accent: "#7C3AED",
    visual: "system",
  },
  {
    level: 9,
    title: "Human Being",
    subtitle: "Complex Organism",
    description:
      "Organ systems combine to form a human being—a dynamic, self-regulating organism of approximately 37.2 trillion cells. The human body maintains homeostasis, grows, develops, and responds to its environment through an extraordinary network of interacting systems.",
    items: [
      {
        category: "Properties",
        sub: ["Maintains homeostasis", "Grows and develops", "Responds to environment", "Learns and adapts"],
      },
    ],
    codeBlock: "Organ Systems → Human Body → Human Being",
    accent: "#E11D48",
    visual: "human",
  },
]
