export type Lang = "bn" | "en";

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface CourseModule {
  title: LocalizedText;
  topics: LocalizedText[];
}

export interface Course {
  slug: string;
  year: 1 | 2 | 3 | 4;
  code: string;
  featured: boolean;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  price: number;
  originalPrice: number;
  duration: LocalizedText;
  classesCount: string;
  enrolledCount: string;
  demoYoutubeUrl: string;
  highlights: LocalizedText[];
  syllabus: CourseModule[];
}

/**
 * ============================================================
 * SINGLE CONFIG FILE — EDIT YOUR CLIENT DETAILS HERE
 * ============================================================
 * Update bKash/Nagad numbers, WhatsApp, prices, and links below.
 * Set NEXT_PUBLIC_META_PIXEL_ID in .env.local for Meta Pixel.
 */
export const SITE_CONFIG = {
  brandName: {
    bn: "সরলরেখা একাডেমি",
    en: "Sorolrekha Academy",
  },
  foundedYear: "2019",
  location: {
    bn: "চাঁদপুর, বাংলাদেশ (অনলাইন সারা বাংলাদেশে)",
    en: "Chandpur, Bangladesh (Online Nationwide)",
  },
  tagline: {
    bn: "অনার্স গণিত বিভাগের ১ম থেকে ৪র্থ বর্ষের শিক্ষার্থীদের বিশ্বস্ত সঙ্গী।",
    en: "The trusted academic partner for National University Honours Mathematics (1st–4th Year).",
  },
  antiMemorizationMotto: {
    bn: "ব্যাসিকের বয়ান দিয়ে যারা মুখস্থ গেলানো কোর্স সেল করে, তাদেরকে না বলুন। কনসেপ্ট বুঝে গণিত শিখুন।",
    en: "Say no to rote-memorization courses. Master National University Honours Mathematics from first principles.",
  },
  contact: {
    phoneDisplay: "01635-070359",
    phoneRaw: "8801635070359",
    whatsappNumber: "8801635070359",
    email: "sorolrekhaacademy@gmail.com",
    facebookUrl: "https://www.facebook.com/sorolrekhaacademy",
    messengerUrl: "https://m.me/sorolrekhaacademy",
    youtubeUrl: "https://www.youtube.com/@sorolrekhaacademy3311",
    playStoreUrl:
      "https://play.google.com/store/search?q=SOROLREKHA+ACADEMY&c=apps",
  },
  // Replace with your client's actual bKash & Nagad numbers if different
  payment: {
    bkashNumber: "01635-070359",
    nagadNumber: "01635-070359",
    accountType: {
      bn: "পার্সোনাল (Send Money)",
      en: "Personal (Send Money)",
    },
    isPlaceholderNote: true,
  },
  stats: [
    {
      value: "16,700+",
      label: { bn: "ফেসবুক ফলোয়ার", en: "Facebook Followers" },
    },
    {
      value: "2019",
      label: { bn: "প্রতিষ্ঠাকাল", en: "Established Since" },
    },
    {
      value: "1st–4th",
      label: { bn: "অনার্স গণিত বর্ষ", en: "NU Honours Years" },
    },
    {
      value: "100%",
      label: { bn: "কনসেপ্ট-ভিত্তিক ক্লাস", en: "Concept-First Classes" },
    },
  ],
};

export const COURSES: Course[] = [
  {
    slug: "nu-honours-1st-year-complete-math",
    year: 1,
    code: "NU-MATH-100",
    featured: true,
    badge: { bn: "সর্বাধিক জনপ্রিয়", en: "Most Popular" },
    title: {
      bn: "অনার্স ১ম বর্ষ — সম্পূর্ণ গণিত বান্ডেল",
      en: "NU Honours 1st Year — Complete Math Bundle",
    },
    subtitle: {
      bn: "Fundamental of Math, Calculus-I, Linear Algebra ও Geometry — একসাথে সম্পূর্ণ প্রস্তুতি",
      en: "Fundamental of Math, Calculus-I, Linear Algebra & Geometry — complete exam mastery",
    },
    description: {
      bn: "জাতীয় বিশ্ববিদ্যালয়ের অনার্স ১ম বর্ষের সবগুলো মেজর গণিত বিষয়ের অধ্যায়ভিত্তিক বেসিক থেকে বোর্ড প্রশ্ন সমাধান। মুখস্থ নয়, প্রতিটি থিওরেম ও প্রবলেম যুক্তি দিয়ে শেখানো হয়।",
      en: "Chapter-by-chapter conceptual classes covering every major 1st Year NU Honours Mathematics paper, from foundational theorems to past board solutions.",
    },
    price: 1490,
    originalPrice: 2500,
    duration: { bn: "৬ মাস + বোর্ড পরীক্ষা পর্যন্ত", en: "6 Months + Until Board Exam" },
    classesCount: "120+ Classes",
    enrolledCount: "1,450+",
    demoYoutubeUrl: "https://www.youtube.com/@sorolrekhaacademy3311",
    highlights: [
      { bn: "প্রতিটি অধ্যায়ের জিরো-টু-অ্যাডভান্সড রেকর্ডেড ও লাইভ ক্লাস", en: "Zero-to-advanced recorded & live classes for every chapter" },
      { bn: "বিগত ১০ বছরের জাতীয় বিশ্ববিদ্যালয়ের প্রশ্ন সমাধান", en: "Last 10 years of National University board question solutions" },
      { bn: "অধ্যায়ভিত্তিক হ্যান্ডনোট ও সাজেশন PDF", en: "Chapter-wise lecture notes and exam suggestion PDFs" },
      { bn: "ডেডিকেটেড ডাউট সলভিং সাপোর্ট গ্রুপ", en: "Dedicated doubt-solving student support group" },
    ],
    syllabus: [
      {
        title: { bn: "Fundamental of Mathematics", en: "Fundamental of Mathematics" },
        topics: [
          { bn: "Logic, Set Theory ও Relations", en: "Logic, Set Theory & Relations" },
          { bn: "De Moivre's Theorem ও Complex Numbers", en: "De Moivre's Theorem & Complex Numbers" },
          { bn: "Theory of Equations ও Summation of Series", en: "Theory of Equations & Summation of Series" },
        ],
      },
      {
        title: { bn: "Calculus-I", en: "Calculus-I" },
        topics: [
          { bn: "Limits, Continuity ও Differentiability", en: "Limits, Continuity & Differentiability" },
          { bn: "Leibnitz Theorem ও Mean Value Theorems", en: "Leibnitz Theorem & Mean Value Theorems" },
          { bn: "Definite Integrals, Reduction Formula ও Area/Volume", en: "Definite Integrals, Reduction Formula & Area/Volume" },
        ],
      },
      {
        title: { bn: "Linear Algebra & Analytic Geometry", en: "Linear Algebra & Analytic Geometry" },
        topics: [
          { bn: "Matrices, Determinants ও System of Linear Equations", en: "Matrices, Determinants & Linear Systems" },
          { bn: "Vector Spaces, Basis, Dimension ও Eigenvalues", en: "Vector Spaces, Basis, Dimension & Eigenvalues" },
          { bn: "2D & 3D Coordinate Geometry এবং Vector Calculus", en: "2D & 3D Coordinate Geometry & Vector Calculus" },
        ],
      },
    ],
  },
  {
    slug: "nu-honours-2nd-year-complete-math",
    year: 2,
    code: "NU-MATH-200",
    featured: true,
    badge: { bn: "বোর্ড স্পেশাল", en: "Board Special" },
    title: {
      bn: "অনার্স ২য় বর্ষ — সম্পূর্ণ গণিত বান্ডেল",
      en: "NU Honours 2nd Year — Complete Math Bundle",
    },
    subtitle: {
      bn: "Calculus-II, Ordinary Differential Equations (ODE) ও FORTRAN প্রোগ্রামিং",
      en: "Calculus-II, Ordinary Differential Equations (ODE) & FORTRAN Programming",
    },
    description: {
      bn: "২য় বর্ষের কঠিন টপিকগুলো যেমন মাল্টিভেরিয়েবল ক্যালকুলাস, ODE এবং ফরট্রান প্রোগ্রামিং সহজ ভাষায় ধাপে ধাপে শেখানো হয়।",
      en: "Master challenging 2nd Year papers including Multivariable Calculus, Ordinary Differential Equations, and FORTRAN programming with structured explanations.",
    },
    price: 1590,
    originalPrice: 2600,
    duration: { bn: "৬ মাস + বোর্ড পরীক্ষা পর্যন্ত", en: "6 Months + Until Board Exam" },
    classesCount: "110+ Classes",
    enrolledCount: "1,180+",
    demoYoutubeUrl: "https://www.youtube.com/@sorolrekhaacademy3311",
    highlights: [
      { bn: "Calculus-II এর Vector Calculus, Green's, Stokes' ও Divergence Theorem সহজ ব্যাখ্যা", en: "Clear breakdown of Green's, Stokes' & Divergence Theorems" },
      { bn: "ODE এর প্রতিটি মেথড ও সিরিজ সল্যুশন হাতে-কলমে সমাধান", en: "Step-by-step solutions for all ODE methods and series solutions" },
      { bn: "FORTRAN প্রোগ্রামিং লাইভ কোডিং ও খাতায় লেখার কৌশল", en: "FORTRAN programming logic & exam writing technique" },
      { bn: "পরীক্ষার আগে ওয়ান-শট রিভিশন ও সুপার সাজেশন", en: "Pre-exam One-Shot revision classes and super suggestions" },
    ],
    syllabus: [
      {
        title: { bn: "Calculus-II", en: "Calculus-II" },
        topics: [
          { bn: "Vector-Valued Functions ও Partial Derivatives", en: "Vector-Valued Functions & Partial Derivatives" },
          { bn: "Multiple Integrals (Double & Triple)", en: "Multiple Integrals (Double & Triple)" },
          { bn: "Green's, Divergence ও Stokes' Theorems", en: "Green's, Divergence & Stokes' Theorems" },
        ],
      },
      {
        title: { bn: "Ordinary Differential Equations (ODE)", en: "Ordinary Differential Equations (ODE)" },
        topics: [
          { bn: "First Order & Higher Order Linear Equations", en: "First Order & Higher Order Linear Equations" },
          { bn: "Series Solutions (Frobenius Method)", en: "Series Solutions (Frobenius Method)" },
          { bn: "System of Linear Differential Equations", en: "System of Linear Differential Equations" },
        ],
      },
      {
        title: { bn: "Computer Programming (FORTRAN)", en: "Computer Programming (FORTRAN)" },
        topics: [
          { bn: "Algorithms, Flowcharts ও FORTRAN Syntax", en: "Algorithms, Flowcharts & FORTRAN Syntax" },
          { bn: "Loops, Arrays ও Subprograms", en: "Loops, Arrays & Subprograms" },
          { bn: "বোর্ড পরীক্ষার গুরুত্বপূর্ণ প্রোগ্রাম সমাধান", en: "Important board exam programming problems" },
        ],
      },
    ],
  },
  {
    slug: "nu-honours-3rd-year-complete-math",
    year: 3,
    code: "NU-MATH-300",
    featured: true,
    badge: { bn: "বেস্ট সেলার", en: "Best Seller" },
    title: {
      bn: "অনার্স ৩য় বর্ষ — সম্পূর্ণ গণিত বান্ডেল",
      en: "NU Honours 3rd Year — Complete Math Bundle",
    },
    subtitle: {
      bn: "Real Analysis, Abstract Algebra, Complex Analysis, Numerical Analysis ও Mechanics",
      en: "Real Analysis, Abstract Algebra, Complex Analysis, Numerical Analysis & Mechanics",
    },
    description: {
      bn: "৩য় বর্ষের সবচেয়ে গুরুত্বপূর্ণ ও থিওরি-সমৃদ্ধ পেপারগুলো যেমন Real Analysis এবং Abstract Algebra মুখস্থ ছাড়াই গভীরভাবে বোঝার একমাত্র নির্ভরযোগ্য কোর্স।",
      en: "Understand proof-heavy 3rd Year papers like Real Analysis and Abstract Algebra deeply without blind memorization.",
    },
    price: 1890,
    originalPrice: 3000,
    duration: { bn: "৮ মাস + বোর্ড পরীক্ষা পর্যন্ত", en: "8 Months + Until Board Exam" },
    classesCount: "160+ Classes",
    enrolledCount: "1,620+",
    demoYoutubeUrl: "https://www.youtube.com/@sorolrekhaacademy3311",
    highlights: [
      { bn: "Real Analysis ও Abstract Algebra এর প্রতিটি প্রুফ লজিকসহ বিশ্লেষণ", en: "Logical proof walkthroughs for Real Analysis & Abstract Algebra" },
      { bn: "Numerical Analysis এর ক্যালকুলেটর শর্টকাট ও নির্ভুল টেবিল তৈরি", en: "Numerical Analysis calculator workflow & error-free tables" },
      { bn: "Complex Analysis ও Linear Programming এর ১০০% কমন উপযোগী ক্লাস", en: "High-yield Complex Analysis & Linear Programming classes" },
      { bn: "সম্পূর্ণ পেপার-ওয়াইজ মডেল টেস্ট ও সাজেশন PDF", en: "Paper-wise model tests and curated suggestion PDFs" },
    ],
    syllabus: [
      {
        title: { bn: "Real Analysis & Abstract Algebra", en: "Real Analysis & Abstract Algebra" },
        topics: [
          { bn: "বাস্তব অনুক্রম (Real Sequences), Convergence ও Cauchy Criterion", en: "Real Sequences, Convergence & Cauchy Criterion" },
          { bn: "Riemann Integration ও Infinite Series", en: "Riemann Integration & Infinite Series" },
          { bn: "Groups, Subgroups, Normal Subgroups, Rings & Fields", en: "Groups, Subgroups, Normal Subgroups, Rings & Fields" },
        ],
      },
      {
        title: { bn: "Complex Analysis & Numerical Analysis", en: "Complex Analysis & Numerical Analysis" },
        topics: [
          { bn: "Analytic Functions, Cauchy-Riemann Equations ও Residue Theorem", en: "Analytic Functions, Cauchy-Riemann & Residue Theorem" },
          { bn: "Interpolation, Numerical Differentiation & Integration", en: "Interpolation, Numerical Differentiation & Integration" },
          { bn: "Runge-Kutta ও Newton-Raphson Method", en: "Runge-Kutta & Newton-Raphson Method" },
        ],
      },
      {
        title: { bn: "Mechanics & Linear Programming", en: "Mechanics & Linear Programming" },
        topics: [
          { bn: "Statics, Dynamics ও Virtual Work", en: "Statics, Dynamics & Virtual Work" },
          { bn: "Simplex Method, Duality ও Transportation Problems", en: "Simplex Method, Duality & Transportation Problems" },
        ],
      },
    ],
  },
  {
    slug: "nu-honours-4th-year-complete-math",
    year: 4,
    code: "NU-MATH-400",
    featured: true,
    badge: { bn: "ফাইনাল ইয়ার", en: "Final Year" },
    title: {
      bn: "অনার্স ৪র্থ বর্ষ — সম্পূর্ণ গণিত বান্ডেল",
      en: "NU Honours 4th Year — Complete Math Bundle",
    },
    subtitle: {
      bn: "Applied Math, PDE, Topology & Functional Analysis, Tensor ও Discrete Math",
      en: "Applied Math, PDE, Topology & Functional Analysis, Tensor & Discrete Math",
    },
    description: {
      bn: "ফাইনাল ইয়ারে ভালো সিজিপিএ (First Class) নিশ্চিত করতে ৪র্থ বর্ষের সকল জটিল পেপারের সুসংগঠিত ক্লাস ও ফাইনাল সাজেশন।",
      en: "Secure a strong First Class CGPA in your final year with organized coverage of every 4th Year NU Honours Mathematics paper.",
    },
    price: 1990,
    originalPrice: 3200,
    duration: { bn: "৮ মাস + ফাইনাল পরীক্ষা পর্যন্ত", en: "8 Months + Until Final Exam" },
    classesCount: "170+ Classes",
    enrolledCount: "980+",
    demoYoutubeUrl: "https://www.youtube.com/@sorolrekhaacademy3311",
    highlights: [
      { bn: "Methods of Applied Mathematics (Laplace, Fourier, Bessel, Legendre) পূর্ণাঙ্গ ক্লাস", en: "Full coverage of Laplace, Fourier, Bessel & Legendre functions" },
      { bn: "Partial Differential Equations (PDE) ও Tensor Analysis এর সহজ সমাধান", en: "Clear problem-solving for PDE & Tensor Analysis" },
      { bn: "Topology & Functional Analysis এর প্রুফ মনে রাখার যৌক্তিক কৌশল", en: "Logical intuition for Topology & Functional Analysis proofs" },
      { bn: "বিগত বছরের প্রশ্ন অ্যানালাইসিস ও ভাইভা গাইডলাইন", en: "Past board analysis and Final Year viva preparation guide" },
    ],
    syllabus: [
      {
        title: { bn: "Methods of Applied Mathematics & PDE", en: "Methods of Applied Mathematics & PDE" },
        topics: [
          { bn: "Laplace & Fourier Transforms এবং Boundary Value Problems", en: "Laplace & Fourier Transforms & Boundary Value Problems" },
          { bn: "Legendre, Bessel ও Hermite Polynomials", en: "Legendre, Bessel & Hermite Polynomials" },
          { bn: "First & Second Order PDE, Wave & Heat Equations", en: "First & Second Order PDE, Wave & Heat Equations" },
        ],
      },
      {
        title: { bn: "Topology, Functional & Tensor Analysis", en: "Topology, Functional & Tensor Analysis" },
        topics: [
          { bn: "Metric Spaces, Topological Spaces ও Compactness", en: "Metric Spaces, Topological Spaces & Compactness" },
          { bn: "Banach & Hilbert Spaces, Hahn-Banach Theorem", en: "Banach & Hilbert Spaces, Hahn-Banach Theorem" },
          { bn: "Covariant, Contravariant Tensors ও Riemannian Geometry", en: "Covariant, Contravariant Tensors & Riemannian Geometry" },
        ],
      },
    ],
  },
  {
    slug: "real-analysis-mastery",
    year: 3,
    code: "NU-MATH-301",
    featured: false,
    badge: { bn: "সিঙ্গেল পেপার", en: "Single Paper" },
    title: {
      bn: "Real Analysis — জিরো টু প্রো স্পেশাল ব্যাচ",
      en: "Real Analysis — Zero to Pro Special Batch",
    },
    subtitle: {
      bn: "৩য় বর্ষের সবচেয়ে চ্যালেঞ্জিং পেপার Real Analysis-এ নিশ্চিত A+ প্রস্তুতি",
      en: "Master the most challenging 3rd Year paper with crystal-clear proof intuition",
    },
    description: {
      bn: "বাস্তব অনুক্রম (Real Sequences), লিমিট, কন্টিনিউটি এবং রিম্যান ইন্টিগ্রেশন নিয়ে যাদের ভয় আছে, তাদের জন্য এই ডেডিকেটেড ব্যাচ।",
      en: "Built for students who struggle with Real Sequences, ε-δ proofs, and Riemann Integration.",
    },
    price: 750,
    originalPrice: 1200,
    duration: { bn: "৪ মাস + পরীক্ষা পর্যন্ত", en: "4 Months + Until Exam" },
    classesCount: "45+ Classes",
    enrolledCount: "840+",
    demoYoutubeUrl: "https://www.youtube.com/@sorolrekhaacademy3311",
    highlights: [
      { bn: "ε-δ (Epsilon-Delta) সংজ্ঞার ভয় চিরতরে দূর হবে", en: "Demystify ε-δ proofs permanently" },
      { bn: "বাস্তব অনুক্রম ও সিরিজের সকল গুরুত্বপূর্ণ থিওরেম সমাধান", en: "Complete coverage of Real Sequences & Series theorems" },
      { bn: "বোর্ড পরীক্ষার বাছাইকৃত প্রবলেম ব্যাংক PDF", en: "Curated board exam problem bank PDF" },
    ],
    syllabus: [
      {
        title: { bn: "Real Numbers & Sequences", en: "Real Numbers & Sequences" },
        topics: [
          { bn: "Supremum, Infimum ও Completeness Axiom", en: "Supremum, Infimum & Completeness Axiom" },
          { bn: "বাস্তব অনুক্রম, Bolzano-Weierstrass ও Cauchy Sequences", en: "Real Sequences, Bolzano-Weierstrass & Cauchy Sequences" },
        ],
      },
      {
        title: { bn: "Continuity & Riemann Integration", en: "Continuity & Riemann Integration" },
        topics: [
          { bn: "Uniform Continuity ও Mean Value Theorems", en: "Uniform Continuity & Mean Value Theorems" },
          { bn: "Darboux Sums ও Fundamental Theorem of Calculus", en: "Darboux Sums & Fundamental Theorem of Calculus" },
        ],
      },
    ],
  },
  {
    slug: "calculus-1-and-linear-algebra",
    year: 1,
    code: "NU-MATH-102",
    featured: false,
    badge: { bn: "ফাউন্ডেশন", en: "Foundation" },
    title: {
      bn: "Calculus-I ও Linear Algebra কম্বো ব্যাচ",
      en: "Calculus-I & Linear Algebra Combo Batch",
    },
    subtitle: {
      bn: "১ম বর্ষের সবচেয়ে গুরুত্বপূর্ণ দুটি বিষয়ের মজবুত ভিত্তি তৈরি করুন",
      en: "Build a rock-solid foundation in the two core 1st Year mathematics papers",
    },
    description: {
      bn: "অনার্সের পরবর্তী বর্ষগুলোতে ভালো করতে চাইলে Calculus-I ও Linear Algebra-র বেসিক শক্ত করা জরুরি। এই ব্যাচে প্রতিটি টপিক গোড়া থেকে শেখানো হয়।",
      en: "Strong Calculus-I and Linear Algebra fundamentals make 2nd, 3rd, and 4th Year effortless. Learn every concept from scratch.",
    },
    price: 790,
    originalPrice: 1250,
    duration: { bn: "৪ মাস + পরীক্ষা পর্যন্ত", en: "4 Months + Until Exam" },
    classesCount: "60+ Classes",
    enrolledCount: "720+",
    demoYoutubeUrl: "https://www.youtube.com/@sorolrekhaacademy3311",
    highlights: [
      { bn: "ইন্টিগ্রেশন ও ডিফারেনশিয়েশন এর সকল ফর্মুলা ও প্রুফ", en: "Complete differentiation & integration proofs and techniques" },
      { bn: "ভেক্টর স্পেস, লিনিয়ার ট্রান্সফরমেশন ও আইগেনভ্যালু সহজ ব্যাখ্যা", en: "Intuitive Vector Spaces, Linear Transformations & Eigenvalues" },
      { bn: "অধ্যায় শেষে কুইজ ও বোর্ড প্রশ্ন সলভ ক্লাস", en: "Chapter quizzes and board question solve sessions" },
    ],
    syllabus: [
      {
        title: { bn: "Calculus-I Core", en: "Calculus-I Core" },
        topics: [
          { bn: "Limit, Continuity ও Successive Differentiation", en: "Limit, Continuity & Successive Differentiation" },
          { bn: "Reduction Formulas ও Applications of Integration", en: "Reduction Formulas & Applications of Integration" },
        ],
      },
      {
        title: { bn: "Linear Algebra Core", en: "Linear Algebra Core" },
        topics: [
          { bn: "Rank of Matrix, Echelon Form ও Linear Systems", en: "Rank of Matrix, Echelon Form & Linear Systems" },
          { bn: "Vector Spaces, Basis, Dimension ও Cayley-Hamilton Theorem", en: "Vector Spaces, Basis, Dimension & Cayley-Hamilton Theorem" },
        ],
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: { bn: "তানভীর আহমেদ", en: "Tanvir Ahmed" },
    college: {
      bn: "অনার্স ৩য় বর্ষ, চাঁদপুর সরকারি কলেজ",
      en: "Honours 3rd Year, Chandpur Govt. College",
    },
    quote: {
      bn: "Real Analysis আগে শুধু মুখস্থ করার চেষ্টা করতাম, পরীক্ষার হলে ভুলে যেতাম। সরলরেখা একাডেমির ক্লাস করার পর প্রথমবার প্রতিটি থিওরেম বুঝে নিজে প্রমাণ করতে পেরেছি।",
      en: "I used to try memorizing Real Analysis and blanked out in exams. After joining Sorolrekha Academy, I actually understood the logic behind every theorem.",
    },
  },
  {
    name: { bn: "নুসরাত জাহান মিম", en: "Nusrat Jahan Mim" },
    college: {
      bn: "অনার্স ২য় বর্ষ, ইডেন মহিলা কলেজ",
      en: "Honours 2nd Year, Eden Mohila College",
    },
    quote: {
      bn: "ODE আর Calculus-II নিয়ে খুব দুশ্চিন্তায় ছিলাম। স্যারের অধ্যায়ভিত্তিক ক্লাস আর হ্যান্ডনোট ফলো করে আমার ২য় বর্ষের প্রস্তুতি অনেক সহজ হয়ে গেছে।",
      en: "I was really stressed about ODE and Calculus-II. Following the chapter-wise classes and lecture notes made my 2nd Year prep smooth and confident.",
    },
  },
  {
    name: { bn: "মাহমুদুল হাসান", en: "Mahmudul Hasan" },
    college: {
      bn: "অনার্স ৪র্থ বর্ষ, রাজশাহী কলেজ",
      en: "Honours 4th Year, Rajshahi College",
    },
    quote: {
      bn: "ফেসবুক অ্যাড দেখে প্রথমে ইউটিউবে ফ্রি ক্লাস চেক করেছিলাম। ক্লাস কোয়ালিটি এতটাই ভালো লেগেছিল যে সরাসরি ৪র্থ বর্ষের ফুল বান্ডেলে ভর্তি হয়ে যাই।",
      en: "I saw a Facebook ad and checked their free YouTube classes first. The teaching quality was so clear that I enrolled in the full 4th Year bundle right away.",
    },
  },
];

export const FAQS = [
  {
    q: {
      bn: "ভর্তি হওয়ার পর ক্লাস কীভাবে এবং কোথায় করব?",
      en: "How and where will I attend classes after enrolling?",
    },
    a: {
      bn: "ভর্তি কনফার্ম হওয়ার পর আপনাকে আমাদের SOROLREKHA ACADEMY অ্যাপ এবং প্রাইভেট গ্রুপে যুক্ত করে দেওয়া হবে। আপনি মোবাইল বা ল্যাপটপ থেকে যেকোনো সময় ক্লাস করতে পারবেন।",
      en: "Once your enrollment is verified, we add you to the SOROLREKHA ACADEMY app and private batch group. You can watch classes anytime on mobile or laptop.",
    },
  },
  {
    q: {
      bn: "বিকাশ বা নগদে পেমেন্ট করার কতক্ষণ পর কোর্স অ্যাক্সেস পাব?",
      en: "How long does it take to get course access after bKash/Nagad payment?",
    },
    a: {
      bn: "পেমেন্ট করে অর্ডার ফর্ম সাবমিট করার পর হোয়াটসঅ্যাপ বা মেসেঞ্জারে কনফার্মেশন পাঠালে সাধারণত ১৫ থেকে ৩০ মিনিটের মধ্যেই অ্যাক্সেস চালু করে দেওয়া হয়।",
      en: "After submitting the form with your bKash/Nagad Transaction ID and confirming on WhatsApp or Messenger, access is usually activated within 15–30 minutes.",
    },
  },
  {
    q: {
      bn: "ভর্তি হওয়ার আগে কি ডেমো ক্লাস দেখার সুযোগ আছে?",
      en: "Can I watch free demo classes before enrolling?",
    },
    a: {
      bn: "অবশ্যই! আমাদের ইউটিউব চ্যানেলে (sorolrekha Academy) প্রচুর ফ্রি ক্লাস রয়েছে। আমাদের ক্লাস কোয়ালিটি যাচাই করে তারপর নিশ্চিন্তে ভর্তি হোন।",
      en: "Yes! Our YouTube channel (sorolrekha Academy) has many free chapter classes. Check our teaching quality first, then enroll with confidence.",
    },
  },
  {
    q: {
      bn: "আমি কি যেকোনো একটি সিঙ্গেল পেপার বা নির্দিষ্ট বর্ষের কোর্স নিতে পারব?",
      en: "Can I enroll in a single paper or a full year bundle?",
    },
    a: {
      bn: "হ্যাঁ, আমাদের ফুল ইয়ার বান্ডেল এবং আলাদা সিঙ্গেল পেপার — দুই ধরনের কোর্সই আছে। আপনার প্রয়োজন অনুযায়ী কোর্স বেছে নিতে পারবেন বা হোয়াটসঅ্যাপে কথা বলে নিতে পারবেন।",
      en: "Yes, we offer both full-year bundles and single-paper courses. Pick the one you need or message us on WhatsApp for guidance.",
    },
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function formatTaka(amount: number, lang: Lang): string {
  const formatted = amount.toLocaleString("en-US");
  return lang === "bn" ? `৳${formatted}` : `BDT ${formatted}`;
}
