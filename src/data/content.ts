// =============================================================
// ZERODHA VARSITY TRIBE — 2026 IN REVIEW & 2027 EDITION
// Content Store: 2026 Tribe Activities, School Sessions & Voices
// =============================================================

export type Activity = {
  id: string;
  name: string;
  objective: string;
  how: string;
  participation: string;
  result: string;
  tribeReflection: string;
  studentReaction: string;
  accent: "sky" | "lavender" | "coral" | "yellow";
};

export const activities: Activity[] = [
  {
    id: "tribe-member-sessions",
    name: "Tribe Member-Led Sessions & Open Discussions",
    objective:
      "Build peer-to-peer financial curiosity where young people learn and teach money together.",
    how: "Student members hosted interactive deep dives on personal finance, investing, trading, and wealth building.",
    participation:
      "65 Tribe members debated market fundamentals, risk, and everyday money habits in open forums.",
    result:
      "18 Tribe events across 2026 reached more than 600 students with practical, jargon-free insights.",
    tribeReflection:
      "Peer-led conversations made complex capital market ideas feel approachable from day one.",
    studentReaction:
      "“Discussing investing with peers made finance feel like something we actually own.”",
    accent: "sky",
  },
  {
    id: "tribe-offline-meetups",
    name: "Tribe Offline Meetups & #2 Leaderboard Recognition",
    objective:
      "Turn online financial curiosity into real-world community, writing, and mentorship.",
    how: "In-person Tribe meetups, Breakfast with the Zerodha Tribe (PE, VC & finance quiz), and conversations with Nithin Kamath & Karthik Rangappa—where Pavan Kumar was recognised as #2 on the Tribe leaderboard.",
    participation:
      "Members collaborated on portfolio builds, financial essays, market case studies, and live Q&A sessions.",
    result:
      "Strengthened a student-only finance community that carried momentum straight into 2027.",
    tribeReflection:
      "Bringing members into the same room sparked collaborations that no online thread could replicate.",
    studentReaction:
      "“Worth every moment—from showing Nithin the site to #2 on the Tribe leaderboard.”",
    accent: "lavender",
  },
  {
    id: "hongirana-outreach",
    name: "Hongirana School Outreach · July 2026 (Pavan & Komal)",
    objective: "Take practical financial literacy and entrepreneurship to Class IX & X students.",
    how: "In collaboration with Mentors for Kids Foundation (led by Ranjani), three simultaneous group sessions were facilitated by Shreya & Ranjani, Pavan & Komal, and Dhruv & Vaibhav.",
    participation:
      "Students at Hongirana School of Excellence engaged in hands-on saving, investing, and business-idea activities.",
    result:
      "Students connected everyday habits and problem-solving directly to entrepreneurship and long-term wealth.",
    tribeReflection:
      "Pavan & Komal's group discussions showed how fast high-schoolers grasp real financial habits when taught interactively.",
    studentReaction:
      "“Small financial habits today can make a big difference in the future.” — Chirag Bhat, Class 10",
    accent: "coral",
  },
  {
    id: "intro-tribe-finance",
    name: "Intro to Tribe & Finance",
    objective: "Demystify money myths and introduce basic economic literacy for schools.",
    how: "Interactive open forum with Afan discussing everyday financial choices, inflation, and mindset.",
    participation: "Students openly shared their earliest perceptions of money and savings.",
    result: "Established an approachable, doubt-friendly classroom environment.",
    tribeReflection: "Seeing students realize finance is a daily life skill was remarkable.",
    studentReaction: "“I finally understood why money isn't just about saving in a piggy bank.”",
    accent: "sky",
  },
  {
    id: "smart-budgeting",
    name: "Smart Budgeting & Saving, Credit Cards & Digital Payments",
    objective: "Master cashflow budgeting and avoid impulse credit card traps.",
    how: "Simulated monthly expenses, 50/30/20 allocation drills, and UPI traps breakdown with Jeevan.",
    participation: "Teams audited mock teen monthly budgets and spotted wasteful leaks.",
    result: "Every student built a personalized monthly budget with an emergency fund.",
    tribeReflection: "Teenagers grasped the danger of revolving credit interest immediately.",
    studentReaction: "“The credit card minimum-due trap was an eye-opener!”",
    accent: "coral",
  },
  {
    id: "basics-insurance",
    name: "Basics of Insurance",
    objective: "Understand risk transfer and why insurance is not an investment.",
    how: "Examining real crisis scenarios with Chirag where lack of insurance wiped out family savings.",
    participation: "Students debated term vs endowment policies and health coverage limits.",
    result:
      "Clear understanding of safeguarding health, life, and assets against catastrophic risk.",
    tribeReflection: "Students asked practical questions about protecting their families.",
    studentReaction: "“Now I understand insurance is protection, not a money-multiplying scheme.”",
    accent: "yellow",
  },
  {
    id: "online-scams",
    name: "Online Scams & Fraud Safety",
    objective: "Spot digital fraud, phishing, fake tip telegram groups, and Ponzi schemes.",
    how: "Audited genuine scam screenshots with Manoj and dissected fraudsters' psychological tricks.",
    participation: "Teams identified red flags in suspicious job offers and crypto schemes.",
    result: "Equipped students with a high defense reflex against get-rich-quick lures.",
    tribeReflection: "Financial self-defense is just as critical as earning money.",
    studentReaction: "“I showed these scam screenshots to my parents so they don't get tricked.”",
    accent: "coral",
  },
  {
    id: "intro-stocks",
    name: "Intro to Stocks & Markets",
    objective: "Understand equity ownership, stock exchange mechanics, and price discovery.",
    how: "Deconstructing familiar consumer brands and tracing how shares are traded.",
    participation:
      "Students explored how companies raise capital and what makes stock prices move.",
    result: "Replaced speculative gambling notions with sound equity ownership principles.",
    tribeReflection:
      "Demystifying market mechanics gave them a completely new outlook on businesses.",
    studentReaction: "“Owning a share means owning a real piece of a company's future profits.”",
    accent: "sky",
  },
  {
    id: "compounding-growth",
    name: "Power of Compounding & Growth",
    objective: "Visualize exponential mathematical growth and starting early.",
    how: "Simulating 10, 20, and 30-year systematic investment trajectories.",
    participation: "Students compared starting at age 18 vs age 28 with modest amounts.",
    result: "Discovered that time in the market consistently beats timing the market.",
    tribeReflection: "The visual compounding graph caused an unforgettable 'aha!' moment.",
    studentReaction: "“Starting with just ₹500 today beats waiting until I have a big salary.”",
    accent: "lavender",
  },
  {
    id: "taxes-earning",
    name: "Basics of Taxes & Earning",
    objective: "Demystify direct vs indirect taxes, GST, and reading payslips.",
    how: "Walking through simple income tax brackets, deductions, and consumer bills with Chaitra.",
    participation: "Students calculated GST on everyday restaurant and store bills.",
    result: "Understood where taxes go and how to plan deductions legally.",
    tribeReflection: "Taxes ceased being scary once broken down into simple percentages.",
    studentReaction: "“I now know how to read the tax breakdown on any store receipt.”",
    accent: "yellow",
  },
  {
    id: "startup-vc",
    name: "Startup Investments & VC",
    objective: "Learn how modern businesses raise venture capital and scale.",
    how: "Analyzing real startup pitch decks, unit economics, and competitive moats.",
    participation: "Student teams acted as angel investors picking between business models.",
    result: "Gained an understanding of entrepreneurial risk, burn rates, and valuation.",
    tribeReflection: "Their instincts for identifying sustainable business models were sharp.",
    studentReaction: "“It made me want to build my own startup with healthy unit economics!”",
    accent: "coral",
  },
  {
    id: "future-planning",
    name: "Financial Planning for the Future",
    objective: "Formulate a personalized multi-year financial independence roadmap.",
    how: "Goal-based planning: education, emergency funds, retirement, and diversification.",
    participation: "Each student mapped out 5-year and 10-year milestones.",
    result: "A cohesive, actionable roadmap to guide lifelong financial choices.",
    tribeReflection: "Synthesizing all 2026 topics into one personal plan cemented their learning.",
    studentReaction: "“I feel prepared and in control of my future finances heading into 2027.”",
    accent: "sky",
  },
];

export type StudentQuote = {
  id: string;
  quote: string;
  author: string;
  school: string;
  session: string;
  accent: "sky" | "lavender" | "coral" | "yellow";
};

export const studentQuotes: StudentQuote[] = [
  {
    id: "q-hongirana-1",
    quote:
      "Finance always felt like something only for adults, but this session helped me understand how small financial habits today can make a big difference in the future.",
    author: "Chirag Bhat",
    school: "Class 10 · Hongirana School of Excellence",
    session: "Tribe × Mentors for Kids (Pavan & Komal)",
    accent: "coral",
  },
  {
    id: "q-hongirana-2",
    quote:
      "The business activity inspired us to think creatively and showed us that every successful business starts with a simple idea that solves a real problem.",
    author: "Kulsumbi",
    school: "Class 9 · Hongirana School of Excellence",
    session: "Tribe × Mentors for Kids",
    accent: "lavender",
  },
  {
    id: "q1",
    quote:
      "Afan's intro session made me realize finance isn't dry formulas—it's about making smart everyday decisions.",
    author: "Rohan S.",
    school: "School Student",
    session: "Intro to Tribe & Finance",
    accent: "sky",
  },
  {
    id: "q2",
    quote:
      "Jeevan showed us how credit cards make money from high interest. I'll always clear my balance in full.",
    author: "Ananya M.",
    school: "School Student",
    session: "Smart Budgeting & Credit Cards",
    accent: "coral",
  },
  {
    id: "q3",
    quote:
      "Chirag explained insurance as risk protection rather than investment. That completely flipped my view.",
    author: "Aditya K.",
    school: "School Student",
    session: "Basics of Insurance",
    accent: "yellow",
  },
  {
    id: "q4",
    quote:
      "Manoj's breakdown of online scam techniques gave me exact tools to protect my grandparents from cyber fraud.",
    author: "Sneha P.",
    school: "School Student",
    session: "Online Scams & Safety",
    accent: "coral",
  },
];

export type Feedback = {
  id: string;
  quote: string;
  theme: "Learning" | "Confidence" | "Engagement" | "Finance" | "Technology" | "Activities";
  author: string;
};

export const feedback: Feedback[] = [
  {
    id: "f1",
    quote:
      "Finance always felt like something only for adults, until our Tribe session showed how small habits today shape the future.",
    theme: "Finance",
    author: "Chirag Bhat · Class 10",
  },
  {
    id: "f2",
    quote:
      "The business activity inspired us to think creatively—every successful venture starts by solving a real problem.",
    theme: "Activities",
    author: "Kulsumbi · Class 9",
  },
  {
    id: "f3",
    quote:
      "I felt comfortable asking any doubt without fear of being judged during our Tribe discussions.",
    theme: "Confidence",
    author: "Tribe Student",
  },
  {
    id: "f4",
    quote: "The sessions were vibrant and full of open debate. Time flew by so fast!",
    theme: "Engagement",
    author: "Tribe Student",
  },
  {
    id: "f5",
    quote: "I now know the difference between risk management and pure speculation.",
    theme: "Learning",
    author: "Tribe Student",
  },
  {
    id: "f6",
    quote:
      "Understanding digital payment fraud helps me and my family stay safe online heading into 2027.",
    theme: "Technology",
    author: "Tribe Student",
  },
];

export type TimelineStop = {
  id: string;
  time: string;
  title: string;
  description: string;
};

export const timeline: TimelineStop[] = [
  {
    id: "t1",
    time: "May 12, 2026",
    title: "Peer Engagement · Mentor For Kids",
    description:
      "Pavan Kumar & Tribe facilitated peer engagement sessions with Mentor For Kids students, supported by Karthik Rangappa & Zerodha Varsity.",
  },
  {
    id: "t2",
    time: "July 17, 2026",
    title: "Hongirana School Outreach (Pavan & Komal)",
    description:
      "Tribe × Mentors for Kids Foundation reached Classes IX & X in three simultaneous interactive groups.",
  },
  {
    id: "t3",
    time: "July 26, 2026",
    title: "Meetup with Nithin Kamath & #2 Leaderboard",
    description:
      "Showed Nithin the portfolio site, spoke with Karthik Rangappa, and recognised as #2 on the Zerodha Varsity Tribe leaderboard.",
  },
  {
    id: "t4",
    time: "Sep 6, 2026",
    title: "Breakfast with the Zerodha Tribe",
    description:
      "PE, VC, finance discussions, and a high-energy finance quiz with Karthik Rangappa and Tribe members.",
  },
  {
    id: "t5",
    time: "Oct 2026",
    title: "10-Session School Series & Ramagondanahalli",
    description:
      "Afan, Jeevan, Chirag, Manoj, and Chaitra led interactive sessions from money mindset to VC and future planning.",
  },
  {
    id: "t6",
    time: "Late 2026",
    title: "ZVT Premier League & 600+ Students Reached",
    description:
      "65 Tribe members closed 2026 with 18 events, night cricket under the lights, and 600+ students inspired.",
  },
  {
    id: "t7",
    time: "Jan 1, 2027",
    title: "Happy New Year 2027 · Next Chapter",
    description:
      "Carrying 2026's momentum into 2027 with deeper peer learning, new schools, and bolder student-led projects.",
  },
];

export type ImpactStat = {
  id: string;
  value: number;
  suffix: string;
  label: string;
};

export const impactStats: ImpactStat[] = [
  { id: "s1", value: 65, suffix: "+", label: "Varsity Tribe Members" },
  { id: "s2", value: 18, suffix: "", label: "Tribe Events in 2026" },
  { id: "s3", value: 600, suffix: "+", label: "Students Reached" },
  { id: "s4", value: 10, suffix: "", label: "Core Finance Sessions" },
  { id: "s5", value: 15, suffix: "+", label: "Moments Documented" },
  { id: "s6", value: 2027, suffix: "", label: "New Year Chapter" },
];

export const rippleNodes = [
  "Curiosity",
  "Peer Learning",
  "Smart Budgeting",
  "Risk Awareness",
  "Compound Investing",
  "Hello 2027",
];

export const behindScenes = [
  {
    id: "b1",
    title: "Member-Led Curriculum",
    text: "Tribe members and mentors co-designed relatable sessions on money, markets, and entrepreneurship.",
  },
  {
    id: "b2",
    title: "School & Campus Outreach",
    text: "From Hongirana School of Excellence with Pavan & Komal to our 10-session school series with Afan, Jeevan & Chirag.",
  },
  {
    id: "b3",
    title: "Offline Meetups & Writing",
    text: "Thought-leadership workshops and in-person meetups connecting curious students across cities.",
  },
  {
    id: "b4",
    title: "Open Questioning Space",
    text: "Creating an atmosphere where students freely ask about pocket money, credit cards, and investments.",
  },
  {
    id: "b5",
    title: "Stepping Into 2027",
    text: "Turning 2026's 18 events and 600+ student conversations into lifelong financial independence.",
  },
];
