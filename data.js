// data.js
const resumeData = {
  personal: {
    name: "Rama Al Faran",
    title: "AI Engineer | Data Scientist | Full-Stack Developer",
    email: "alfaranrama@gmail.com",
    phone: "+962 79 1824 238",
    whatsapp: "962788567032",
    location: "Amman, Jordan",
    linkedin: "https://www.linkedin.com/in/rama-alfaran-669306237",
    github: "https://github.com/Rama-Alfaran",
    avatar: "images/IMG_1230.JPG.jpeg"
  },

  summary: "Passionate and results-driven Data Science & Artificial Intelligence graduate with hands-on experience in Machine Learning, NLP, data analytics, and AI-powered application development. Experienced in building real-world AI solutions across healthcare, education, and business domains, including multimodal chatbots and deep learning systems achieving up to 92% model performance accuracy. Skilled in transforming raw data into actionable business insights through Power BI dashboards and analytical solutions. Strong background in leadership, technical training, and public speaking with proven experience leading workshops and projects impacting 200+ participants. Currently expanding backend development expertise through ASP.NET Core training to build scalable AI-driven systems.",

  experience: [
    {
      id: 1,
      title: "AI Workshop Facilitator",
      company: "AI in Medical Science & Soft Skills",
      location: "Amman, Jordan",
      date: "2025 – 2026",
      description: [
        "Presented AI-focused workshops simplifying complex healthcare AI concepts into practical applications",
        "Engaged 50+ participants per session through interactive learning sessions",
        "Achieved 90%+ positive feedback ratings for communication clarity and engagement quality"
      ]
    },
    {
      id: 2,
      title: "Ambassador",
      company: "Crown Prince Foundation (Nahno)",
      location: "Amman, Jordan",
      date: "2021 – 2023",
      description: [
        "Represented Zarqa University in national and international events including the Swedish Royal Visit Business Summit",
        "Organized and coordinated 5+ workshops and self-development events reaching over 200 students",
        "Increased student awareness of career growth and technology opportunities"
      ]
    },
    {
      id: 3,
      title: "Ambassador (Core Team Member)",
      company: "Google Developer Group",
      location: "Amman, Jordan",
      date: "2023 – 2024",
      description: [
        "Promoted modern development tools and technical learning opportunities among university students",
        "Increased student participation and engagement in technology events by 30%"
      ]
    },
    {
      id: 4,
      title: "Speaker",
      company: "Career Day \u201cYour Eye on the Future\u201d",
      location: "Amman, Jordan",
      date: "2024",
      description: [
        "Delivered motivational talks to 100+ students about careers in AI and future technology opportunities",
        "Inspired students to pursue technology-driven career paths"
      ]
    },
    {
      id: 5,
      title: "Arduino Course Instructor",
      company: "Zarqa University",
      location: "Amman, Jordan",
      date: "2023 – 2024",
      description: [
        "Designed and delivered hands-on Arduino and embedded systems training for beginners",
        "Trained 40+ students through practical technical projects and exercises",
        "Improved participant technical competency by 70% based on training assessments"
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: "AI History Chatbot – Bringing Historical Figures to Life (Graduation Project)",
      technologies: ["RAG", "NLP", "Gemini API", "TTS/STT", "Vector Database", "LangChain"],
      description: "Designed and developed a multimodal AI chatbot featuring text, voice, and 3D avatar interaction. Incorporated RAG pipelines, NLP models, Gemini API, and TTS/STT technologies. Achieved 85% historical knowledge retrieval accuracy. Tested by 30+ users.",
      github: "https://github.com/Rama-Alfaran/history-figure--chatbot"
    },
    {
      id: 2,
      title: "Tumor Detection System – AI Hackathon Project",
      technologies: ["TensorFlow", "Keras", "Scikit-learn", "Deep Learning"],
      description: "Built a deep learning model for early tumor detection during a 48-hour AI hackathon. Reached a 92% F1-score on testing datasets using machine learning and medical imaging techniques.",
      github: "https://github.com/Rama-Alfaran/Tumer-Detection-"
    },
    {
      id: 3,
      title: "Education Platform (PHP & Laravel)",
      technologies: ["PHP", "Laravel", "MySQL", "Pusher API"],
      description: "Implemented a teacher-student educational platform with real-time communication. Migrated from core PHP to Laravel to improve scalability, maintainability, and security.",
      github: "https://github.com/Rama-Alfaran/Edu-Platform-laravel"
    },
    {
      id: 4,
      title: "Analytics Dashboard & Web Scraping System",
      technologies: ["Python", "Selenium", "Pandas", "NumPy", "Power BI"],
      description: "Built a data analytics dashboard using vendor data collected through automated web scraping (Selenium). Processed large datasets and created visual analytical reports.",
      github: "https://github.com/Rama-Alfaran/Analytics-Dashboard-Web-Scraping-Python-"
    },
    {
      id: 5,
      title: "Power BI Business Analytics Project – Qafza AI Community",
      technologies: ["Power BI"],
      description: "Created interactive Power BI dashboards analyzing sales and profit performance. Included category analysis, sub-category profitability, and geographic sales distribution maps.",
      github: "https://github.com/Rama-Alfaran/Simple-Power-Bi-Project"
    }
  ],

  skills: {
    "Programming Languages": ["Python", "Java", "PHP", "JavaScript"],
    "AI & Machine Learning": ["TensorFlow", "Keras", "Scikit-learn", "NLP", "RAG", "Deep Learning"],
    "Data Analysis & Visualization": ["Pandas", "NumPy", "Power BI"],
    "Web Development": ["HTML", "CSS", "Laravel", "ASP.NET Core"],
    "Tools & Technologies": ["GitHub", "Gemini APIs", "Selenium", "Web Scraping (Selenium)"],
    "Other": ["TTS/STT", "Data Visualization", "Dashboard Design", "Spike Prime"]
  },

  certifications: [
    { name: "Full Stack Developer Training", issuer: "Double Support for Tech", date: "November 2025", image: "images/certs/1000290328_page-0001.jpg" },
    { name: "AWS Certified AI Practitioner - Domain 1 Review", issuer: "Amazon Web Services (AWS)", date: "July 2025", image: "images/certs/AWS certification_page-0001.jpg" },
    { name: "AWS Artificial Intelligence Practitioner Learning Plan", issuer: "Amazon Web Services (AWS)", date: "August 2025", image: "images/certs/AWS2_page-0001.jpg" },
    { name: "Power BI Workshop", issuer: "Qafza Tech", date: "April 2026", image: "images/certs/Rama Hosni Alfaran  (1)_page-0001.jpg" },
    { name: "Introduction to Artificial Intelligence", issuer: "Qafza Tech", date: "July 2025", image: "images/certs/Rama Hosni Alfaran _page-0001.jpg" },
    { name: "Python Advanced Course", issuer: "Zarqa University & Geek Developers Team", date: "March - April 2025", image: "images/certs/Certificate of Participation_page-0001.jpg" },
    { name: "Google Developer Student Clubs Core Member", issuer: "Google DSC", date: "2023 - 2024", image: "images/certs/Google dsc certificate Core member_page-0001.jpg" },
    { name: "Build with AI Hackathon 2025", issuer: "Build with AI Hackathon", date: "October 2025", image: "images/certs/Screenshot 2026-01-07 003046_page-0001.jpg" },
    { name: "Galactic Problem-Solver", issuer: "NASA International Space Apps Challenge", date: "October 2022", image: "images/certs/Screenshot 2026-01-07 004246 (1)_page-0001.jpg" },
    { name: "Artificial Intelligence Training (40 Hours)", issuer: "SHAI - Share Artificial Intelligence", date: "October 2022", image: "images/certs/Training Certification_page-0001.jpg" },
    { name: "Python Programming Training (35 Hours)", issuer: "SHAI - Share Artificial Intelligence", date: "September 2022", image: "images/certs/Traning Certificate_page-0001.jpg" },
    { name: "Sumo Robot Course", issuer: "SHAI - Share Artificial Intelligence", date: "May 2023", image: "images/certs/WhatsApp Image 2026-01-07 at 12.48.25 AM2_page-0001.jpg" },
    { name: "Python Course (25 Hours)", issuer: "IEEE - Al-Balqa Applied University Student Branch", date: "July - September 2022", image: "images/certs/WhatsApp Image 2026-01-07 at 12.48.25 AM1_page-0001.jpg" },
    { name: "Certificate of Appreciation for Arduino Training", issuer: "Zarqa University - Faculty of Information Technology", date: "2025", image: "images/certs/WhatsApp Image 2026-02-02 at 5.40.06 PM_page-0001.jpg" },
    { name: "Skills Booth Volunteer Recognition", issuer: "Skills Booth & HIT.MENA", date: "2023", image: "images/certs/Rama Al faran (1)_page-0001.jpg" },
    { name: "Communication Skills", issuer: "Tena Courses", date: "April 2021", image: "images/certs/WhatsApp Image 2026-01-07 at 12.48.25 AM3_page-0001.jpg" },
    { name: "Financial Management", issuer: "Tena Courses", date: "October 2021", image: "images/certs/WhatsApp Image 2026-01-07 at 12.48.26 AM6_page-0001 (1).jpg" },
    { name: "Spike Prime Robotics Training Program", issuer: "Robotics Training Program", date: "may/2026" ,image:"images/certs/WhatsApp Image 2026-06-22 at 9.19.53 PM (1).jpeg" }
  ],

  volunteering: [
    { name: "Swedish Royal Visit Business Summit", issuer: "Nahno Platform", date: "November 2022", image: "images/certs/vol/Swedish Royal Visit Business Summit_page-0001.jpg" },
    { name: "كعك وشاي - AI & Data Science Event", issuer: "Nahno Platform & SHAI", date: "February 11, 2023", image: "images/certs/vol/participation_certificate1751154546_ar (1)_page-0001.jpg" },
    { name: "Administrative Skills in Work Environment", issuer: "Nahno Platform", date: "March 11, 2023", image: "images/certs/vol/participation_certificate1751154777_ar (1)_page-0001.jpg" },
    { name: "Dates & Water Distribution Campaign", issuer: "Nahno Platform", date: "April 6, 2023", image: "images/certs/vol/participation_certificate1751154994_ar (1)_page-0001.jpg" },
    { name: "Event Organization - Zarqa University", issuer: "Nahno Platform", date: "August 21, 2023", image: "images/certs/vol/participation_certificate1751155204_ar (1)_page-0001.jpg" },
    { name: "Volunteering Recognition 2022-2023", issuer: "Nahno Platform", date: "2022 - 2023", image: "images/certs/vol/participation_certificate1751155446_ar (1)_page-0001.jpg" },
    { name: "International Youth Day Participation", issuer: "Nahno Platform", date: "August 13, 2022", image: "images/certs/vol/participation_certificate1751145344_ar (1)_page-0001.jpg" },
    { name: "Volunteer Leadership Skills", issuer: "Nahno Platform", date: "September 17, 2022", image: "images/certs/vol/participation_certificate1751145817_ar (1)_page-0001.jpg" },
    { name: "Volunteer Orientation - The Pledge 14", issuer: "Nahno Platform", date: "November 28, 2022", image: "images/certs/vol/participation_certificate1751153918_ar (1)_page-0001.jpg" }
  ],

  inProgressCertifications: [
    { name: "Full-Stack Web Development (Laravel)", issuer: "Robotna & DigiSkills" },
    { name: "ASP.NET Core: From Zero to Hero", issuer: "Udemy" }
  ],

  education: [
    {
      degree: "B.Sc. in Data Science and Artificial Intelligence",
      school: "Zarqa University",
      date: "2023 – 2025"
    }
  ],

  competitions: [
    {
      title: "National Sumo Robot Competition",
      organizer: "Al Hussein Technical University",
      date: "2024",
      description: [
        "Designed and programmed an autonomous competitive robot for real-time robotic challenges",
        "Demonstrated strong teamwork, problem-solving, and engineering skills under competition pressure"
      ]
    }
  ],

  leadership: [
    "Leadership & Team Collaboration",
    "Public Speaking & Technical Presentation",
    "Analytical Thinking",
    "Problem Solving Under Pressure",
    "Time Management",
    "Communication Skills",
    "Project Coordination",
    "Technical Training & Facilitation"
  ]
};
