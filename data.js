// Structured profile data for Anas Hossain Jaber
// Strictly excludes sensitive personal identity documents and raw exam roll numbers.

window.PORTFOLIO_DATA = {};
window.PORTFOLIO_DATA.PROFILE = {
  monogram: "AHJ",
  name: "Anas Hossain Jaber",
  shortName: "Anas Jaber",
  handle: "AH-Jaber",
  headline: "Electrical & Electronic Engineering Undergraduate · C/C++ & Embedded Learner",
  badge: "BUET EEE '25 · L1T1",
  location: "Savar, Dhaka (BUET Campus)",
  joinedText: "Joined BUET in June/July 2026",
  bio: "First-year Electrical & Electronic Engineering (L1T1) undergraduate at BUET, building a solid foundation in C/C++ programming (CSE 109/110), algorithmic problem solving, and beginner Arduino & Proteus circuit simulations—alongside ~1 year of academic mentorship in Mathematics, Physics, and Chemistry.",
  status: "Open to EEE collaborations, beginner hardware projects & academic tutoring",
  avatarPro: "./assets/avatar-pro.jpg",
  campusPhoto: "./assets/campus-buet.jpg",
  links: {
    email: "ahjaber10020@gmail.com",
    whatsapp: "01640611121",
    whatsappIntl: "8801640611121",
    github: "https://github.com/AH-Jaber",
    githubLeetcodeRepo: "https://github.com/AH-Jaber/LeetCode",
    leetcode: "https://leetcode.com/u/Jaber346/",
    linkedin: "https://www.linkedin.com/in/ah-jaber-489379427/",
    facebook: "https://www.facebook.com/jaber01212/"
  }
};

window.PORTFOLIO_DATA.HERO_METRICS = [
  { label: "BUET EEE", value: "346th", sub: "2025–26 Merit" },
  { label: "LeetCode", value: "122", sub: "Solved (C / C++)" },
  { label: "Proteus", value: "05", sub: "Hardware Sims" },
  { label: "Mentoring", value: "~1 yr", sub: "STEM Tutoring" }
];

window.PORTFOLIO_DATA.SKILLS = {
  active: [
    {
      name: "C Programming",
      level: "Core Foundation",
      context: "BUET CSE 109 / CSE 110 (L1T1) · 118 LeetCode solutions",
      tone: "cyan"
    },
    {
      name: "C++",
      level: "Core Foundation",
      context: "BUET CSE 109 / CSE 110 (L1T1) · STL & algorithmic practice",
      tone: "indigo"
    },
    {
      name: "Proteus ISIS",
      level: "Beginner",
      context: "5 schematic & microcontroller VSM simulation labs",
      tone: "olive"
    },
    {
      name: "Arduino",
      level: "Beginner",
      context: "Arduino Uno I2C 128×64 OLED interfacing, PROGMEM flash optimization & GPIO basics",
      tone: "lime"
    }
  ],
  roadmap: [
    {
      name: "Python",
      horizon: "6–12 Months Roadmap",
      goal: "Scientific scripting, automation & data analysis for EEE"
    },
    {
      name: "MATLAB",
      horizon: "6–12 Months Roadmap",
      goal: "Circuit simulation, linear systems & numerical modeling"
    }
  ]
};

window.PORTFOLIO_DATA.PROJECTS = [
  {
    id: "leetcode-repo",
    category: "software",
    featured: true,
    title: "LeetCode Submissions Archive",
    tag: "DSA · C / C++",
    status: "Active Repository",
    summary:
      "Public GitHub repository documenting solutions to algorithmic and data-structure problems solved on LeetCode, primarily written in C with growing C++ coverage.",
    highlights: [
      "122 total problems solved (94 Easy, 25 Medium, 3 Hard)",
      "222 submissions across 61 active days in the past year",
      "Earned the 50 Days Badge 2026 on LeetCode"
    ],
    stack: ["C", "C++", "Algorithms", "GitHub"],
    url: "https://github.com/AH-Jaber/LeetCode",
    secondaryUrl: "https://leetcode.com/u/Jaber346/",
    secondaryLabel: "LeetCode Profile"
  },
  {
    id: "oled-lyric-visualizer",
    category: "hardware-real",
    featured: true,
    title: "Arduino Uno OLED Lyric & FX Visualizer",
    tag: "Arduino Uno · I2C OLED",
    status: "Hardware Build",
    summary:
      "Built a millisecond-timed visual lyric and animation engine on an Arduino Uno driving a 128×64 I2C SSD1306 OLED at 400 kHz, paired with CapCut audio sync in the demo video.",
    highlights: [
      "Stored 33 timed scenes, lyric strings, and 16×16 pixel-art bitmaps (bats & moon) in Flash via PROGMEM to fit inside 2 KB SRAM",
      "Engineered 7 visual FX modes: typewriter reveal, beat shake, hardware invert flash, glitch bars, and flapping sprite animations",
      "Rendered a live 16-bar procedural bottom equalizer synced to millis() timing (audio mixed in post with CapCut)"
    ],
    stack: ["Arduino Uno", "C++", "SSD1306 OLED", "Adafruit_GFX", "PROGMEM"]
  },
  {
    id: "pir-motion",
    category: "hardware",
    subcat: "sensor",
    featured: false,
    title: "PIR Motion Detector Simulation",
    tag: "Proteus · Beginner",
    status: "VSM Lab",
    summary:
      "Beginner Proteus ISIS simulation modeling a Passive Infrared (PIR) sensor trigger pipeline to detect motion events and drive digital indicator output.",
    highlights: [
      "Digital sensor state polling and debounce logic",
      "Simulated in Proteus ISIS VSM environment (PIR_motion.pdsprj)"
    ],
    stack: ["Proteus ISIS", "PIR Sensor", "Digital I/O"],
    fileRef: "PIR_Motion_Detector/PIR_motion.pdsprj"
  },
  {
    id: "lcd-interfacing",
    category: "hardware",
    subcat: "display",
    featured: false,
    title: "Character LCD Interfacing",
    tag: "Proteus · Beginner",
    status: "VSM Lab",
    summary:
      "Beginner microcontroller-to-LCD circuit simulation demonstrating initialization, cursor addressing, and character output on an alphanumeric display.",
    highlights: [
      "Parallel pin mapping and contrast/enable timing",
      "Simulated in Proteus ISIS VSM (LCD.pdsprj)"
    ],
    stack: ["Proteus ISIS", "16x2 LCD", "Embedded C"],
    fileRef: "LCD/LCD.pdsprj"
  },
  {
    id: "analog-signal-rx",
    category: "hardware",
    subcat: "display",
    featured: false,
    title: "Analog Signal Acquisition Lab",
    tag: "Proteus · Beginner",
    status: "VSM Lab",
    summary:
      "Introductory circuit simulation focused on receiving continuous analog voltage inputs and observing signal levels for microcontroller readout.",
    highlights: [
      "Explores analog input scaling and voltage sensing",
      "Simulated in Proteus ISIS VSM (signal_recieving.pdsprj)"
    ],
    stack: ["Proteus ISIS", "Analog Input", "ADC Basics"],
    fileRef: "Recieve_analog_signal/signal_recieving.pdsprj"
  },
  {
    id: "taking-signal",
    category: "hardware",
    subcat: "sensor",
    featured: false,
    title: "Digital Signal Input Capture",
    tag: "Proteus · Beginner",
    status: "VSM Lab",
    summary:
      "Beginner simulation testing clean digital input signal detection and logic-level switching across microcontroller I/O pins.",
    highlights: [
      "Pull-up / input pin reading and state response",
      "Simulated in Proteus ISIS VSM (New Project2.pdsprj)"
    ],
    stack: ["Proteus ISIS", "Digital Logic", "Microcontroller"],
    fileRef: "taking_signal/New Project2.pdsprj"
  },
  {
    id: "led-blink",
    category: "hardware",
    subcat: "sensor",
    featured: false,
    title: "LED Blink & Timing Control",
    tag: "Proteus · Beginner",
    status: "VSM Lab",
    summary:
      "Foundational embedded hardware 'Hello World' circuit verifying clock configuration, output pin toggling, and current-limiting resistor sizing.",
    highlights: [
      "Digital output toggle loop and resistor protection",
      "Simulated in Proteus ISIS VSM (New Project.pdsprj)"
    ],
    stack: ["Proteus ISIS", "GPIO", "Basic Electronics"],
    fileRef: "led_blink/New Project.pdsprj"
  }
];

window.PORTFOLIO_DATA.LEETCODE_STATS = {
  username: "Jaber346",
  solved: 122,
  totalPool: 4137,
  easy: { solved: 94, total: 979 },
  medium: { solved: 25, total: 2160 },
  hard: { solved: 3, total: 998 },
  submissionsYear: 222,
  activeDays: 61,
  maxStreak: 11,
  badge: "50 Days Badge 2026",
  languages: [
    { name: "C", count: 118 },
    { name: "C++", count: 5 }
  ],
  githubContributions: 182
};

window.PORTFOLIO_DATA.EDUCATION = [
  {
    period: "June 2026 – Present",
    institution: "Bangladesh University of Engineering & Technology (BUET)",
    degree: "B.Sc. in Electrical & Electronic Engineering (EEE)",
    detail: "Level 1 Term 1 (L1T1) · Admitted with Merit Position 346th · Coursework includes CSE 109 & CSE 110 (C/C++)."
  },
  {
    period: "2023 – 2025",
    institution: "B P A T C School & College, Savar",
    degree: "Higher Secondary Certificate (HSC) — Science",
    detail: "GPA 5.00 / 5.00 · Dhaka Education Board."
  },
  {
    period: "Completed 2023",
    institution: "Secondary School Certificate (SSC) — Science",
    degree: "SSC Examination",
    detail: "GPA 5.00 / 5.00 · Awarded General Scholarship."
  }
];

window.PORTFOLIO_DATA.ADMISSION_MERITS = [
  { university: "MIST", rank: "58th", unit: "Engineering", note: "General Merit" },
  { university: "RUET", rank: "185th", unit: "Engineering", note: "Merit Position" },
  { university: "BUTEX", rank: "226th", unit: "Textile Eng.", note: "Merit Position" },
  { university: "DU (A Unit)", rank: "307th", unit: "Science", note: "88.5 / 120 Total" },
  { university: "BUET", rank: "346th", unit: "EEE Allocated", note: "Enrolled" },
  { university: "SUST", rank: "398th", unit: "Unit A1/A2", note: "Merit Position" },
  { university: "CUET", rank: "564th", unit: "Group KA", note: "Merit Position" },
  { university: "KUET", rank: "652nd", unit: "Group KA", note: "Merit Position" }
];

window.PORTFOLIO_DATA.MENTORSHIP = {
  experience: "~1 Year Teaching Experience",
  location: "Offline in Savar, Dhaka · Online Available",
  summary:
    "Focused on strong first-principles concept building, analytical problem-solving, and structured exam preparation for school, college, and university admission students.",
  pillars: [
    "Concept-first derivations instead of rote memorization",
    "Admission-style multi-concept problem sets",
    "Regular progress tracking and doubt-clearing"
  ],
  levels: [
    {
      id: "admission",
      label: "Engineering & Varsity Admission",
      subjects: ["Higher Mathematics", "Physics", "Chemistry"],
      focus: "Written + MCQ speed, analytical traps, and past-paper strategy."
    },
    {
      id: "hsc",
      label: "Class 11–12 (HSC)",
      subjects: ["Higher Mathematics", "Physics", "Chemistry", "ICT"],
      focus: "Board + admission bridge preparation with deep conceptual clarity."
    },
    {
      id: "ssc",
      label: "Class 9–10 (SSC)",
      subjects: ["Mathematics", "Higher Mathematics", "Physics", "Chemistry"],
      focus: "Strong STEM fundamentals ahead of HSC science."
    },
    {
      id: "junior",
      label: "Class 6–8",
      subjects: ["Mathematics"],
      focus: "Number sense, algebra foundations, and logical confidence."
    }
  ]
};
