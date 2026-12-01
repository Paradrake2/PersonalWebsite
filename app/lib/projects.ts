export type ProjectScreenshot = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  technologies: string[];
  problem: string;
  decisions: string[];
  features: string[];
  source: string;
  demo?: string;
  demoLabel?: string;
  note?: string;
  image?: string;
  imageAlt?: string;
  screenshots?: ProjectScreenshot[];
};

export const projects: Project[] = [
  {
    slug: "untitleddicegame",
    image: "/projects/untitleddicegame/Screenshot 2026-11-18 194041.png",
    imageAlt: "Untitled Dice Game combat prototype showing an enemy, turn indicator, and six card slots",
    screenshots: [
      {
        src: "/projects/untitleddicegame/Screenshot 2026-11-18 194041.png",
        alt: "Combat screen with enemy stats above a six-slot loadout of attack, shield, and fire cards",
        title: "Turn-based combat",
        caption: "A battle screen showing the enemy, current turn, and equipped cards.",
        width: 758,
        height: 460,
      },
      {
        src: "/projects/untitleddicegame/Screenshot 2026-11-18 193946.png",
        alt: "Main menu with gem-based upgrades on the left and a grid of achievement icons on the right",
        title: "Progression and achievements",
        caption: "The main menu, with upgrades on the left and achievements on the right.",
        width: 865,
        height: 486,
      },
      {
        src: "/projects/untitleddicegame/Screenshot 2026-11-18 194001.png",
        alt: "Card shop showing the current loadout beside separate purchasable and upgradable card sections",
        title: "Card shop and loadout",
        caption: "Buy new cards or upgrade the ones you have, with your loadout shown on the left.",
        width: 856,
        height: 474,
      },
    ],
    title: "Untitled Dice Game",
    category: "Game development",
    summary: "A turn-based game I’m making in Unity. Dice rolls decide which cards you play.",
    role: "Game creator and developer",
    technologies: ["Unity", "C#", "ScriptableObjects"],
    problem: "I wanted to make a game where the dice add some luck, but choosing your cards, rerolls, and upgrades still matters.",
    decisions: [
      "Each die face is tied to a card slot. Matching dice and combinations like straights can change how strong a card is.",
      "I use ScriptableObjects for card stats and upgrades. Cards get copied at runtime so a run’s upgrades don’t change the original assets.",
      "The combat code sends events to the UI for animations. Run data is saved so you can leave and come back to a game.",
    ],
    features: ["Reroll individual dice and get bonuses for combinations", "Arrange cards in a loadout for turn-based battles", "Upgrade cards, apply status effects, and save a run"],
    source: "https://github.com/Paradrake2/UntitledDiceGame",
  },
  {
    slug: "sec-incident-api",
    image: "/projects/sec-incident-api.png",
    imageAlt: "Swagger documentation showing the incident creation, assessment, and review API endpoints",
    title: "SEC Incident API",
    category: "Backend engineering",
    summary: "A team project for a class: an API that stores incident reports and tracks their review.",
    role: "Team 105 (class project)",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "pytest"],
    problem: "Our API takes incident reports from another team’s detection service. It stores the submitted evidence and tracks each report as it gets assessed and reviewed.",
    decisions: [
      "The detection service submits reports through a REST API, so the two projects can run separately.",
      "Reports move through named states. That keeps automated screening separate from a person’s review.",
      "Reports are stored in PostgreSQL. We use automated API tests to check the routes and expected responses.",
    ],
    features: ["Submit and retrieve incident reports", "Track assessments and review decisions", "Link related incidents"],
    source: "https://github.com/Paradrake2/sec450-incident-api",
    demo: "https://sec450-incident-api.onrender.com/docs",
    demoLabel: "View API docs",
    note: "This is a class prototype using test data. The public demo has no login, so don’t submit real incident information. Its screening results and draft output still need human review.",
  },
  {
    slug: "arrowcube",
    image: "/projects/arrowcube.png",
    imageAlt: "Arrow Cube browser game with a cube of directional arrows",
    title: "Arrow Cube",
    category: "Puzzle game",
    summary: "A 3D puzzle game where you clear arrows from a cube in the right order.",
    role: "Game developer",
    technologies: ["Unity", "3D puzzles", "Browser game"],
    problem: "The basic rule is simple: remove arrows from the cube. The puzzle is figuring out which ones can go first.",
    decisions: [
      "Putting the arrows on a cube makes you think about the puzzle in three dimensions.",
      "You can play the browser build on itch.io without installing anything.",
    ],
    features: ["3D cube puzzles", "Arrows that have to be removed in the right order", "Browser version on itch.io"],
    source: "https://github.com/Paradrake2/ArrowCube",
    demo: "https://paradrake2.itch.io/arrowcube",
    demoLabel: "Play on itch.io",
  },
  {
    slug: "turingmachine",
    image: "/projects/turingmachine.png",
    imageAlt: "The Turing machine simulator with tape input, states, and transition rule controls",
    title: "Turing Machine Simulator",
    category: "Interactive learning",
    summary: "I made this to help me understand Turing machines for class. You can set up a tape, states, and rules, then run it.",
    role: "Developer",
    technologies: ["TypeScript", "React", "Next.js"],
    problem: "I wanted to see what actually happens when a Turing machine follows its rules. The simulator lets you change the setup and check the final tape and state.",
    decisions: [
      "Each rule says which state and symbol to look for, what to write, which state to enter next, and which way to move.",
      "The machine runs in your browser, so you don’t need to send anything to a server.",
      "Runs stop after 1,000 steps to keep a rule set that loops forever from freezing the page.",
    ],
    features: ["Editable input and alphabet", "Custom states and acceptance conditions", "Configurable transition rules"],
    source: "https://github.com/Paradrake2/TuringMachineProject",
    demo: "/projects/turingmachine#simulator",
    demoLabel: "Try the simulator",
  },
];
