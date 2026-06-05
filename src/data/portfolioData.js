export const personalInfo = {
  name: "Rahul Nagula",
  title: "Vibe Coder",
  tagline: "Turning raw data into meaningful insights that drive business growth.",
  email: "22271a6627rahulnagula@gmail.com",
  phone: "+91 9642860668",
  location: "Karimnagar, Telangana, India",
  github: "https://github.com/rahulnagula",
  linkedin: "https://linkedin.com/in/rahulnagula",
  objective: "To secure a challenging and rewarding AI Generalist role, utilizing my skills and knowledge to drive business growth.",
};

export const education = [
  { degree: "B.Tech", institution: "Jyothishmathi Institute of Technology and Science", year: "2022 – 2026", percentage: "75%" },
  { degree: "Intermediate (MPC)", institution: "Alphores Jr. College", year: "2020 – 2022", percentage: "65%" },
  { degree: "SSC", institution: "Ratnam Global High School", year: "2019 – 2020", percentage: "100%" },
];

export const technicalSkills = [
  { category: "Programming Languages", skills: [{ name: "Python", level: 80 }, { name: "SQL", level: 75 }, { name: "C", level: 60 }] },
  { category: "Data & Visualization", skills: [{ name: "Microsoft Excel", level: 85 }, { name: "Power BI", level: 70 }] },
  { category: "AI & Automation", skills: [{ name: "Google Gemini API", level: 85 }, { name: "Automation Scripting", level: 82 }, { name: "Machine Learning", level: 75 }, { name: "Deep Learning", level: 70 }] },
  { category: "Database", skills: [{ name: "MySQL", level: 72 }] },
  { category: "Operating Systems", skills: [{ name: "Windows", level: 90 }, { name: "Linux", level: 65 }] },
];

export const projects = [
  {
    id: 4,
    title: "Autonomous AI YouTube Shorts Creator Agent",
    description: "Designed and built a fully automated end-to-end AI agent in Python that produces and uploads vertical YouTube Shorts entirely from scratch. The agent uses Google Gemini API to research trending topics and draft highly engaging scripts, utilizes Microsoft Edge TTS for human-like neural voiceovers, transcribes audio locally with Faster-Whisper for word-level precision, compiles high-definition 9:16 video crops with styled animated subtitle layers using MoviePy, and autonomously publishes the finished video via the YouTube Data API.",
    tech: ["Python", "Google Gemini API", "MoviePy", "Faster-Whisper", "Edge TTS", "YouTube API v3", "yt-dlp", "OAuth 2.0"],
    category: "AI & Automation",
    icon: "⚡",
    github: "#",
    points: [
      "Built an autonomous Python-based agent that completes the entire content creation and publishing pipeline without human intervention.",
      "Integrated Google Gemini 2.5 Flash for high-quality, high-retention creative scripting and SEO metadata generation.",
      "Leveraged Edge TTS to synthesize extremely natural, high-fidelity voiceovers using custom neural voice profiles.",
      "Engineered an automated asset engine with yt-dlp that downloads and rotates copyright-free gameplay backgrounds deterministically every 48 hours.",
      "Deployed Faster-Whisper to transcribe audio at a word level, producing millisecond-accurate timestamps for subtitle matching.",
      "Utilized MoviePy to crop 16:9 gameplay footage to a vertical 9:16 aspect ratio (1080x1920) and overlay synchronized dynamic subtitles styled with custom strokes and shadows.",
      "Configured Google OAuth 2.0 with cached token credentials to securely authenticate and upload completed videos directly to YouTube as public Shorts."
    ]
  },
  {
    id: 1,
    title: "Loan Approval Prediction",
    description: "A machine learning model that predicts loan approval outcomes using logistic regression. Analyzes applicant financial and demographic data to provide accurate predictions, streamlining financial decision-making.",
    tech: ["Python", "Logistic Regression", "Pandas", "Scikit-learn", "Matplotlib"],
    category: "Machine Learning",
    icon: "🤖",
    github: "#",
  },
  {
    id: 2,
    title: "Deep Learning Based Low Light Image Enhancement",
    description: "Developed an advanced image enhancement system leveraging the ZERO-DCE++ (Zero-Reference Deep Curve Estimation) model to dramatically improve visibility in low-light and underexposed images — without requiring paired training data. The system applies learnable curve mappings to enhance brightness, contrast, and color fidelity. Integrated a web-based interface for real-time image upload and enhanced output preview. Optimized the model pipeline for efficiency, reducing inference time while maintaining high visual quality across diverse lighting conditions.",
    tech: ["Python", "ZERO-DCE++", "Deep Learning", "C", "JavaScript", "HTML", "OpenCV", "TensorFlow"],
    category: "Deep Learning",
    icon: "🌅",
    github: "#",
    points: [
      "Implemented ZERO-DCE++ model for zero-reference low-light enhancement",
      "Achieved improved brightness & contrast without paired training datasets",
      "Built a real-time web interface for image upload and result preview",
      "Optimized inference pipeline for faster processing on standard hardware",
      "Applied color correction and noise suppression techniques post-enhancement",
    ],
  },
  {
    id: 3,
    title: "AURA — Coffee Product Website",
    description: "Designed and developed AURA, a premium multi-page coffee product website with a focus on immersive user experience and modern aesthetics. Features smooth page transitions, parallax scroll effects, an interactive product catalog, and a fully responsive layout. Built with React and Vite for blazing-fast performance, with Framer Motion powering fluid animations throughout the site.",
    tech: ["React", "Vite", "Framer Motion", "CSS3", "JavaScript", "Lucide React"],
    category: "Web Development",
    icon: "☕",
    github: "#",
    points: [
      "Built a fully responsive multi-page coffee product website using React + Vite",
      "Implemented smooth page transitions and parallax scroll background effects",
      "Designed an interactive product catalog with category filters and hover animations",
      "Used Framer Motion for entrance animations and micro-interactions throughout",
      "Achieved fast load times and clean component architecture with reusable UI elements",
    ],
  },
];

export const certifications = [
  { name: "Python Programming", issuer: "Scalar", description: "Certified Python course covering core programming concepts, data structures, and problem-solving." },
];

export const softSkills = ["Strong analytical & problem-solving skills", "Effective communication & teamwork", "Quick learner & adaptability"];

export const hobbies = [{ name: "Watching Anime" }, { name: "Listening to Music" }, { name: "Playing Games" }];

export const stats = [
  { label: "Projects", value: "4+" },
  { label: "Technical Skills", value: "12+" },
  { label: "SSC Score", value: "100%" },
  { label: "B.Tech CGPA", value: "7.5" },
];
