import {
  Award,
  BookOpenCheck,
  Brain,
  CalendarClock,
  ChartSpline,
  ClipboardCheck,
  Code2,
  Computer,
  GraduationCap,
  Headphones,
  Languages,
  MessageCircleQuestion,
  Microscope,
  MonitorPlay,
  Parentheses,
  PenTool,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Users,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Results", href: "/results" },
  { label: "Faculty", href: "/faculty" },
  { label: "Batches", href: "/batches" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export const stats = [
  { label: "Students Trained", value: 10000, suffix: "+", icon: Users },
  { label: "Success Rate", value: 95, suffix: "%", icon: Target },
  { label: "Expert Faculty", value: 50, suffix: "+", icon: GraduationCap },
  { label: "Selections", value: 300, suffix: "+", icon: CalendarClock },
];

export const resultStats = [
  { label: "Top Rankers", value: 500, suffix: "+", icon: Trophy },
  { label: "Board Toppers", value: 1200, suffix: "+", icon: Award },
  { label: "Students Improved Scores", value: 85, suffix: "%", icon: ChartSpline },
  { label: "Selections", value: 300, suffix: "+", icon: ClipboardCheck },
];

export const features = [
  {
    title: "Expert Faculty",
    description: "Learn from experienced mentors who simplify complex ideas.",
    icon: GraduationCap,
  },
  {
    title: "Smart Classrooms",
    description: "Interactive boards, visual learning, and focused environments.",
    icon: MonitorPlay,
  },
  {
    title: "Personalized Mentorship",
    description: "One-to-one academic guidance and performance planning.",
    icon: Headphones,
  },
  {
    title: "Weekly Mock Tests",
    description: "Exam-style practice that builds speed, accuracy, and calm.",
    icon: ClipboardCheck,
  },
  {
    title: "Doubt Clearing Sessions",
    description: "Dedicated doubt windows after classes and tests.",
    icon: MessageCircleQuestion,
  },
  {
    title: "Performance Tracking",
    description: "Transparent score analytics for students and parents.",
    icon: ChartSpline,
  },
  {
    title: "Parent Progress Updates",
    description: "Regular academic reports and counselor check-ins.",
    icon: Users,
  },
  {
    title: "Flexible Batch Timings",
    description: "Morning, evening, weekend, online, and crash batches.",
    icon: Timer,
  },
];

export const courses = [
  {
    title: "Class 9 Foundation Program",
    slug: "class-9-foundation-program",
    category: "School",
    duration: "10 months",
    mode: "Offline / Hybrid",
    level: "Foundation",
    icon: BookOpenCheck,
    description:
      "Build conceptual clarity in Math, Science, English, and Social Science with structured practice.",
    features: ["NCERT mastery", "Weekly tests", "Concept worksheets", "Parent reports"],
    schedule: "Mon, Wed, Fri - 4:30 PM to 6:30 PM",
    benefits: ["Strong fundamentals", "Better school performance", "Exam confidence"],
  },
  {
    title: "Class 10 Board Excellence Program",
    slug: "class-10-board-excellence-program",
    category: "School",
    duration: "10 months",
    mode: "Offline / Hybrid",
    level: "Board",
    icon: PenTool,
    description:
      "A complete board-focused program with sample papers, revision maps, and writing practice.",
    features: ["Board strategy", "Sample papers", "Answer writing", "Revision tests"],
    schedule: "Tue, Thu, Sat - 5:00 PM to 7:00 PM",
    benefits: ["Higher board scores", "Clear revision plan", "Reduced exam stress"],
  },
  {
    title: "Class 11 Science Program",
    slug: "class-11-science-program",
    category: "School",
    duration: "12 months",
    mode: "Offline / Online",
    level: "Senior Secondary",
    icon: Microscope,
    description:
      "Deep learning for Physics, Chemistry, Mathematics, and Biology with entrance-ready foundations.",
    features: ["PCM/PCB tracks", "Lab concept demos", "Practice modules", "Mentor reviews"],
    schedule: "Mon to Fri - 6:00 PM to 8:00 PM",
    benefits: ["Class 11 clarity", "Entrance readiness", "Scientific thinking"],
  },
  {
    title: "Class 12 Board + Entrance Program",
    slug: "class-12-board-plus-entrance-program",
    category: "Competitive Exams",
    duration: "12 months",
    mode: "Hybrid",
    level: "Advanced",
    icon: Target,
    description:
      "Integrated board and entrance preparation with structured tests and concept revision.",
    features: ["Board + entrance planner", "Mixed practice", "Mock exams", "Doubt desks"],
    schedule: "Mon to Sat - 5:00 PM to 8:00 PM",
    benefits: ["Dual preparation", "Better rank potential", "Consistent revision"],
  },
  {
    title: "JEE Main & Advanced Program",
    slug: "jee-main-and-advanced-program",
    category: "Competitive Exams",
    duration: "18 months",
    mode: "Offline / Hybrid",
    level: "Advanced",
    icon: Brain,
    description:
      "A rigorous engineering entrance program with problem-solving labs and rank-focused testing.",
    features: ["Advanced problem sets", "Rank predictor", "Topic tests", "Mentor strategy"],
    schedule: "Mon, Wed, Fri, Sun - 6:00 PM to 9:00 PM",
    benefits: ["Exam temperament", "Concept depth", "Rank improvement"],
  },
  {
    title: "NEET Complete Program",
    slug: "neet-complete-program",
    category: "Competitive Exams",
    duration: "18 months",
    mode: "Offline / Hybrid",
    level: "Advanced",
    icon: Sparkles,
    description:
      "A complete medical entrance program with NCERT focus, test practice, and revision cycles.",
    features: ["NCERT line-by-line", "Biology maps", "Chapter tests", "Full mocks"],
    schedule: "Tue, Thu, Sat, Sun - 6:00 PM to 9:00 PM",
    benefits: ["Accuracy improvement", "Strong retention", "Consistent test practice"],
  },
  {
    title: "CUET Preparation Program",
    slug: "cuet-preparation-program",
    category: "Competitive Exams",
    duration: "6 months",
    mode: "Online / Offline",
    level: "Entrance",
    icon: Award,
    description:
      "Domain subjects, aptitude, language, and mock tests for college entrance preparation.",
    features: ["Domain practice", "Language drills", "Mock tests", "Score analytics"],
    schedule: "Mon, Wed, Sat - 7:00 PM to 8:30 PM",
    benefits: ["College-ready preparation", "Speed building", "Topic clarity"],
  },
  {
    title: "Spoken English Course",
    slug: "spoken-english-course",
    category: "Skill Courses",
    duration: "3 months",
    mode: "Online / Offline",
    level: "Beginner to Intermediate",
    icon: Languages,
    description:
      "Improve spoken fluency, pronunciation, confidence, and everyday communication.",
    features: ["Speaking labs", "Role plays", "Vocabulary drills", "Confidence coaching"],
    schedule: "Tue, Thu - 6:00 PM to 7:00 PM",
    benefits: ["Better communication", "Interview confidence", "Daily fluency"],
  },
  {
    title: "Basic Computer Course",
    slug: "basic-computer-course",
    category: "Skill Courses",
    duration: "2 months",
    mode: "Offline",
    level: "Beginner",
    icon: Computer,
    description:
      "Practical computer fundamentals, office tools, email, internet safety, and digital skills.",
    features: ["Hands-on labs", "Office tools", "Email basics", "Certificate"],
    schedule: "Mon, Wed, Fri - 3:00 PM to 4:00 PM",
    benefits: ["Digital confidence", "Practical skills", "Work readiness"],
  },
  {
    title: "Coding for Beginners",
    slug: "coding-for-beginners",
    category: "Skill Courses",
    duration: "4 months",
    mode: "Online / Hybrid",
    level: "Beginner",
    icon: Code2,
    description:
      "Learn programming basics through projects, logic building, and friendly mentorship.",
    features: ["Project learning", "Logic drills", "Code reviews", "Portfolio starter"],
    schedule: "Sat, Sun - 11:00 AM to 1:00 PM",
    benefits: ["Coding confidence", "Project mindset", "Problem solving"],
  },
  {
    title: "Aptitude & Reasoning Course",
    slug: "aptitude-and-reasoning-course",
    category: "Skill Courses",
    duration: "3 months",
    mode: "Online / Offline",
    level: "Intermediate",
    icon: Brain,
    description:
      "Quantitative aptitude, logical reasoning, and verbal practice for exams and interviews.",
    features: ["Speed math", "Reasoning drills", "Timed tests", "Shortcut methods"],
    schedule: "Mon, Wed, Fri - 7:00 PM to 8:00 PM",
    benefits: ["Higher speed", "Accuracy gains", "Interview preparation"],
  },
  {
    title: "30-Day Crash Course",
    slug: "30-day-crash-course",
    category: "Crash Courses",
    duration: "30 days",
    mode: "Online / Offline",
    level: "Revision",
    icon: Timer,
    description:
      "Fast revision with high-yield topics, test practice, and last-mile exam strategy.",
    features: ["Rapid revision", "Daily tests", "Formula sheets", "Final strategy"],
    schedule: "Daily - 8:00 AM to 10:00 AM",
    benefits: ["Quick clarity", "Exam momentum", "Focused practice"],
  },
  {
    title: "Revision Test Series",
    slug: "revision-test-series",
    category: "Crash Courses",
    duration: "8 weeks",
    mode: "Online",
    level: "Revision",
    icon: ClipboardCheck,
    description:
      "A structured test series with performance analytics, solutions, and revision guidance.",
    features: ["Full tests", "Detailed solutions", "Analytics", "Rank list"],
    schedule: "Every Sunday - 10:00 AM",
    benefits: ["Test discipline", "Weakness tracking", "Better revision"],
  },
  {
    title: "Doubt Solving Program",
    slug: "doubt-solving-program",
    category: "Crash Courses",
    duration: "Flexible",
    mode: "Online / Offline",
    level: "Support",
    icon: MessageCircleQuestion,
    description:
      "Focused doubt resolution sessions for students who need concept clarity and practice help.",
    features: ["Small groups", "Topic support", "Practice correction", "Mentor notes"],
    schedule: "Flexible slots available",
    benefits: ["Cleared doubts", "Better confidence", "Personalized pace"],
  },
  {
    title: "Personal Mentorship Program",
    slug: "personal-mentorship-program",
    category: "Crash Courses",
    duration: "3 months",
    mode: "Hybrid",
    level: "Support",
    icon: Parentheses,
    description:
      "Academic mentoring, weekly study plans, parent updates, and motivation support.",
    features: ["Study planner", "Weekly calls", "Parent reports", "Goal tracking"],
    schedule: "One mentor session per week",
    benefits: ["Better habits", "More accountability", "Clear goals"],
  },
];

export const faculty = [
  {
    name: "Dr. Meera Sharma",
    subject: "Physics",
    experience: "12 Years Experience",
    qualification: "PhD Physics",
    specialization: "Mechanics and Modern Physics",
    bio: "Known for clear concept breakdowns, visual demonstrations, and exam-focused problem solving.",
    rating: 4.9,
  },
  {
    name: "Arvind Rao",
    subject: "Mathematics",
    experience: "10 Years Experience",
    qualification: "MSc Mathematics",
    specialization: "Calculus, Algebra, and JEE Strategy",
    bio: "Helps students build speed and accuracy through structured practice systems.",
    rating: 4.8,
  },
  {
    name: "Priya Kapoor",
    subject: "Chemistry",
    experience: "9 Years Experience",
    qualification: "MSc Chemistry",
    specialization: "Organic Chemistry and Boards",
    bio: "Makes reactions, mechanisms, and memorization easier with smart recall methods.",
    rating: 4.9,
  },
  {
    name: "Nitin Malhotra",
    subject: "Biology",
    experience: "11 Years Experience",
    qualification: "MSc Biotechnology",
    specialization: "NEET Biology and NCERT Mastery",
    bio: "Guides medical aspirants with precise NCERT reading and visual topic maps.",
    rating: 4.8,
  },
  {
    name: "Sana Khan",
    subject: "English",
    experience: "8 Years Experience",
    qualification: "MA English",
    specialization: "Communication and Board Writing",
    bio: "Builds language confidence through writing frameworks and speaking practice.",
    rating: 4.7,
  },
  {
    name: "Rohit Bansal",
    subject: "Aptitude",
    experience: "9 Years Experience",
    qualification: "MBA, Quantitative Aptitude Specialist",
    specialization: "Reasoning, Speed Math, and Interview Aptitude",
    bio: "Trains students to solve faster with clean methods, timed drills, and calm exam strategy.",
    rating: 4.8,
  },
];

export const results = [
  {
    name: "Aanya Sharma",
    exam: "JEE",
    score: "98.7 Percentile",
    course: "JEE Main & Advanced",
    year: "2026",
    quote: "The test analytics helped me improve every week.",
  },
  {
    name: "Rohan Mehta",
    exam: "NEET",
    score: "675/720",
    course: "NEET Complete",
    year: "2026",
    quote: "NCERT revision and doubt sessions made the biggest difference.",
  },
  {
    name: "Simran Kaur",
    exam: "Boards",
    score: "96.4%",
    course: "Class 12 Board + Entrance",
    year: "2026",
    quote: "I finally had a clear revision plan.",
  },
  {
    name: "Arjun Verma",
    exam: "CUET",
    score: "99 Percentile",
    course: "CUET Preparation",
    year: "2026",
    quote: "Timed mocks helped me stay confident.",
  },
  {
    name: "Kavya Singh",
    exam: "Boards",
    score: "97.2%",
    course: "Class 10 Board Excellence",
    year: "2026",
    quote: "Small batches helped me ask every doubt.",
  },
  {
    name: "Manav Gupta",
    exam: "Skill Courses",
    score: "Top Performer",
    course: "Coding Foundation",
    year: "2026",
    quote: "Project-based learning made coding feel real.",
  },
  {
    name: "Ishaan Gupta",
    exam: "JEE",
    score: "97.9 Percentile",
    course: "JEE Main & Advanced",
    year: "2026",
    quote: "Mentor strategy sessions kept me disciplined.",
  },
  {
    name: "Nisha Thomas",
    exam: "NEET",
    score: "652/720",
    course: "NEET Complete",
    year: "2026",
    quote: "Every weak topic was tracked and repaired.",
  },
];

export const testimonials = [
  {
    name: "Riya Malhotra",
    course: "Class 10 Board Excellence",
    rating: 5,
    type: "student",
    review:
      "demo 2 helped me understand concepts in the easiest way. The teachers are supportive and the test series improved my confidence.",
  },
  {
    name: "Mr. Sandeep Arora",
    course: "Parent Review",
    rating: 5,
    type: "parent",
    review:
      "The regular progress updates and honest counseling helped us understand exactly where our child needed support.",
  },
  {
    name: "Kabir Sethi",
    course: "JEE Main & Advanced",
    rating: 5,
    type: "student",
    review:
      "The mock tests felt realistic, and the mentor feedback helped me fix careless mistakes before the final exam.",
  },
  {
    name: "Anika Bose",
    course: "Spoken English",
    rating: 5,
    type: "student",
    review:
      "I became more comfortable speaking in class and interviews. The sessions were practical and friendly.",
  },
  {
    name: "Mrs. Pooja Verma",
    course: "Parent Review",
    rating: 5,
    type: "parent",
    review:
      "demo 2 feels professional, transparent, and student-focused. The small batch attention made a real difference.",
  },
  {
    name: "Devansh Rao",
    course: "NEET Complete",
    rating: 5,
    type: "student",
    review:
      "Biology revision maps and doubt sessions helped me retain more. I always knew what to study next.",
  },
];

export const batches = [
  {
    course: "Class 10 Board Excellence Program",
    batchName: "Morning Batch",
    days: "Mon, Wed, Fri",
    time: "7:00 AM - 9:00 AM",
    mode: "Offline",
    seatsLeft: 8,
    startDate: "2026-06-24",
  },
  {
    course: "Class 11 Science Program",
    batchName: "Afternoon Batch",
    days: "Tue, Thu, Sat",
    time: "2:30 PM - 4:30 PM",
    mode: "Hybrid",
    seatsLeft: 11,
    startDate: "2026-06-27",
  },
  {
    course: "JEE Main & Advanced Program",
    batchName: "Evening Batch",
    days: "Mon, Wed, Fri, Sun",
    time: "6:00 PM - 9:00 PM",
    mode: "Offline",
    seatsLeft: 5,
    startDate: "2026-07-01",
  },
  {
    course: "NEET Complete Program",
    batchName: "Weekend Batch",
    days: "Sat, Sun",
    time: "10:00 AM - 2:00 PM",
    mode: "Offline",
    seatsLeft: 7,
    startDate: "2026-07-04",
  },
  {
    course: "CUET Preparation Program",
    batchName: "Online Live Batch",
    days: "Tue, Thu, Sat",
    time: "7:00 PM - 8:30 PM",
    mode: "Online",
    seatsLeft: 14,
    startDate: "2026-06-30",
  },
  {
    course: "30-Day Crash Course",
    batchName: "Crash Course Batch",
    days: "Daily",
    time: "8:00 AM - 10:00 AM",
    mode: "Hybrid",
    seatsLeft: 6,
    startDate: "2026-06-22",
  },
];

export const faqs = [
  {
    question: "What courses does demo 2 offer?",
    answer:
      "demo 2 offers school foundation programs, board coaching, JEE, NEET, CUET, spoken English, computer skills, coding, aptitude, crash courses, test series, and mentorship programs.",
  },
  {
    question: "Are classes online or offline?",
    answer:
      "Classes are available in online, offline, and hybrid formats depending on the course and batch schedule.",
  },
  {
    question: "Do you provide study material?",
    answer:
      "Yes. Students receive structured notes, worksheets, practice sets, revision planners, and test solutions.",
  },
  {
    question: "Is there a free demo class?",
    answer:
      "Yes. Students can book a free demo class or counseling session before choosing a program.",
  },
  {
    question: "How can I enroll?",
    answer:
      "Submit the admission form, speak with a counselor, select your preferred course and batch, and complete enrollment.",
  },
  {
    question: "Are doubt sessions available?",
    answer:
      "Yes. demo 2 provides regular doubt clearing sessions after classes, tests, and revision modules.",
  },
  {
    question: "Do you conduct regular tests?",
    answer:
      "Weekly topic tests, monthly mocks, board sample tests, and entrance-style practice tests are included.",
  },
  {
    question: "Can parents track student progress?",
    answer:
      "Yes. Parents receive progress updates, performance reports, and counselor feedback at regular intervals.",
  },
  {
    question: "What is the batch size?",
    answer:
      "Batch sizes are kept focused so teachers can provide attention, feedback, and doubt support.",
  },
  {
    question: "How do I contact a counselor?",
    answer:
      "You can call +91 98765 43210, send a WhatsApp message, email info@demo2.com, or submit the contact form.",
  },
];

export const galleryItems = [
  { title: "Smart Classroom", category: "Classrooms", tone: "from-aqua/70 to-royal/70" },
  { title: "Result Celebration", category: "Awards", tone: "from-aureate/70 to-coral/70" },
  { title: "Career Seminar", category: "Seminars", tone: "from-orchid/70 to-aqua/70" },
  { title: "Coding Workshop", category: "Student Activities", tone: "from-mint/70 to-royal/70" },
  { title: "Parent Meet", category: "Events", tone: "from-coral/70 to-aureate/70" },
  { title: "Mock Test Hall", category: "Classrooms", tone: "from-royal/70 to-orchid/70" },
  { title: "Award Wall", category: "Awards", tone: "from-aureate/70 to-mint/70" },
  { title: "Science Demo Day", category: "Events", tone: "from-aqua/70 to-coral/70" },
  { title: "Student Club", category: "Student Activities", tone: "from-mint/70 to-aqua/70" },
];

export const comparisonRows = [
  {
    label: "Duration",
    foundation: "10-12 months",
    competitive: "12-18 months",
    crash: "30-60 days",
  },
  {
    label: "Tests",
    foundation: "Weekly topic tests",
    competitive: "Mock + rank tests",
    crash: "Daily rapid tests",
  },
  {
    label: "Doubt Support",
    foundation: "Scheduled sessions",
    competitive: "Priority doubt desk",
    crash: "Daily doubt sprint",
  },
  {
    label: "Study Material",
    foundation: "Concept worksheets",
    competitive: "Advanced modules",
    crash: "Revision sheets",
  },
  {
    label: "Mentorship",
    foundation: "Monthly reviews",
    competitive: "Weekly strategy",
    crash: "Focused check-ins",
  },
  {
    label: "Best For",
    foundation: "Class 9-12 clarity",
    competitive: "JEE, NEET, CUET",
    crash: "Final revision",
  },
];

export const parentTrust = [
  "Regular progress updates",
  "Safe learning environment",
  "Transparent communication",
  "Performance reports",
  "Expert counselors",
  "Small batch attention",
];

export const admissionSteps = [
  "Submit Inquiry",
  "Free Counseling",
  "Select Course & Batch",
  "Start Learning",
];
