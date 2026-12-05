/* Placeholder content shown when the database isn't connected (also mirrors supabase/seed.sql). */
window.DEFAULT_CONTENT = {
 "profile": {
  "id": 1,
  "name": "Irfan Afham Bin Zanodin",
  "roles": [
   "Computer Science Student at UTeM",
   "Software Developer in the Making",
   "Game Developer (Godot)",
   "CompTIA Security+ Certified"
  ],
  "intro": "Welcome to my enchanted atlas: a collection of my studies, projects and the little things that make me who I am. Wander through each chapter to discover my journey.",
  "bio_lead": "I'm a second-year Computer Science (Software Development) student at Universiti Teknikal Malaysia Melaka (UTeM). Before UTeM, I completed a Diploma in Information Technology (Digital Technology) at Politeknik Mersing Johor with a CGPA of 3.76.",
  "bio_body": "Write 2–3 sentences about what you enjoy building, what kind of problems you like to solve, and what you're looking for. Keep it warm and honest: this is where recruiters decide if they want to keep reading.",
  "location": "Johor Bahru, Johor · studying in Melaka",
  "programme": "Bachelor of Computer Science (Software Development) with Honours, UTeM · Year 2",
  "languages": "Bahasa Melayu · English",
  "availability": "Open to internship opportunities in 2027",
  "email": "irfanafhm@gmail.com",
  "linkedin_url": "https://www.linkedin.com/in/irfan-afham-206b82301/",
  "github_user": "Limitverse",
  "photo_url": "assets/photos/portrait-v2.jpg",
  "resume_url": "assets/docs/Irfan_Afham_Resume.pdf",
  "song_title": "My Heart, My Instrument",
  "song_desc": "A song I'm producing. This is a work-in-progress cut. Press play whenever you're ready; it never starts on its own.",
  "song_url": "assets/audio/my-heart-my-instrument.mp3"
 },
 "qualities": [
  {
   "title": "Curious",
   "icon": "compass",
   "example": "I learned Godot Engine to build the games for my final year project, and taught myself Supabase and Vercel to build this portfolio.",
   "sort": 1
  },
  {
   "title": "Team Player",
   "icon": "handshake",
   "example": "In my final year project I kept our team of three on schedule, following up on tasks so we finished on time and went on to win four awards.",
   "sort": 2
  },
  {
   "title": "Creative",
   "icon": "palette",
   "example": "I care about how things look and feel, like this portfolio's design.",
   "sort": 3
  },
  {
   "title": "Detail-Oriented",
   "icon": "search",
   "example": "Example: [a bug you tracked down or a report you polished].",
   "sort": 4
  },
  {
   "title": "Adaptable",
   "icon": "sprout",
   "example": "Moving from diploma to degree taught me to adapt quickly to new environments.",
   "sort": 5
  },
  {
   "title": "Reliable",
   "icon": "hourglass",
   "example": "Example: [meeting a tight deadline, or a role where people depended on you].",
   "sort": 6
  }
 ],
 "education": [
  {
   "period": "Sep 2025 – Present",
   "title": "Bachelor of Computer Science (Software Development) with Honours",
   "institution": "Universiti Teknikal Malaysia Melaka (UTeM)",
   "tags": [
    "Year 2",
    "Faculty: FTMK"
   ],
   "points": [
    "Relevant courses: Human-Computer Interaction and software development",
    "Building this portfolio as a live, maintained e-portfolio (see Works)"
   ],
   "sort": 1
  },
  {
   "period": "Aug 2022 – May 2025",
   "title": "Diploma in Information Technology (Digital Technology)",
   "institution": "Politeknik Mersing Johor (PMJ)",
   "tags": [
    "CGPA: 3.76",
    "GPA 4.00 in Semesters 5 & 6"
   ],
   "points": [
    "Final year project: PolyCC SmartEduGame, a game-based learning platform (see Works)",
    "Industrial training at Inspur Tech Sdn. Bhd., Johor Bahru (Jan – May 2025)",
    "Project awards: Gold at VIC 2025, Silver at IRISE 2025, GreeNEXT Award, Silver at PIEx V16"
   ],
   "sort": 2
  }
 ],
 "projects": [
  {
   "title": "PolyCC SmartEduGame (SMEGs)",
   "category": "web",
   "icon": "gamepad-2",
   "year": "2024",
   "role": "Game & back-end developer",
   "team": "Team of 3 · Final year project",
   "summary": "A game-based learning platform where students play online checkers and must answer lecturer-validated questions to win moves and points.",
   "detail": "Built for Politeknik METrO Johor Bahru as our diploma final year project. Students compete in online checkers and answer questions from their opponent's question bank, while lecturers validate questions and track performance through rankings and reports. I built the games in Godot Engine 4.3 with GDScript, the checkers game and the Cat Conquest mini-game, worked on the Laravel back end, and helped coordinate tasks to keep the team on schedule. The platform uses OTP login, CSRF protection, rate limiting and OWASP ZAP penetration testing. It went on to win Gold at the Virtual Innovation Competition 2025, Silver at IRISE 2025 and PIEx V16, and the GreeNEXT sustainability award.",
   "tools": [
    "Godot Engine 4.3",
    "GDScript",
    "Laravel 10",
    "PHP 8.3",
    "MySQL",
    "Bootstrap 5",
    "JavaScript",
    "OWASP ZAP"
   ],
   "image_url": "assets/projects/smartedugame.jpg",
   "link_url": "",
   "sort": 1
  },
  {
   "title": "AutoCount and Web System Integration",
   "category": "data",
   "icon": "database",
   "year": "2025",
   "role": "Industrial trainee",
   "team": "IT department, Inspur Tech Sdn. Bhd.",
   "summary": "Connected the AutoCount accounting database to the company's web system so sales and delivery orders could be entered once, online.",
   "detail": "During my 20-week industrial training I linked the AutoCount database with a Microsoft SQL Server instance through SSMS, then configured network access and firewall rules so the company server could reach it. I then implemented and tested direct insertion of Sales Orders and Delivery Orders from the web system, including image uploads for delivery orders, and confirmed the transactions appeared correctly in AutoCount. This replaced manual PDF imports with a streamlined web workflow. I also helped upgrade the technicians' website and supported general IT maintenance.",
   "tools": [
    "SQL Server",
    "SSMS",
    "AutoCount",
    "Networking & firewall"
   ],
   "image_url": "",
   "link_url": "",
   "sort": 2
  },
  {
   "title": "Personal E-Portfolio",
   "category": "web",
   "icon": "sparkles",
   "year": "2026",
   "role": "Designer & developer",
   "team": "Solo",
   "summary": "This site: a fairy-tale themed portfolio with a secure admin panel to manage every section.",
   "detail": "Hand-built multi-page site with no framework. Content lives in a Supabase Postgres database protected by row-level security, so visitors can only read and only I can edit through the admin panel. It includes a light and dark theme, accessible keyboard navigation, and reduced motion for visitors who ask for it. It is hosted on Vercel with security headers.",
   "tools": [
    "HTML",
    "CSS",
    "JavaScript",
    "Supabase",
    "Vercel"
   ],
   "image_url": "assets/projects/portfolio.jpg",
   "link_url": "https://github.com/Limitverse/Limitverse.github.io",
   "sort": 3
  }
 ],
 "skills": [
  {
   "name": "HTML & CSS",
   "grp": "technical",
   "level": 85,
   "sort": 1
  },
  {
   "name": "JavaScript",
   "grp": "technical",
   "level": 70,
   "sort": 2
  },
  {
   "name": "PHP & Laravel",
   "grp": "technical",
   "level": 70,
   "sort": 3
  },
  {
   "name": "SQL (MySQL, SQL Server)",
   "grp": "technical",
   "level": 70,
   "sort": 4
  },
  {
   "name": "GDScript (Godot)",
   "grp": "technical",
   "level": 70,
   "sort": 5
  },
  {
   "name": "Java",
   "grp": "technical",
   "level": 60,
   "sort": 6
  },
  {
   "name": "Python",
   "grp": "technical",
   "level": 55,
   "sort": 7
  },
  {
   "name": "C# & .NET",
   "grp": "technical",
   "level": 50,
   "sort": 8
  },
  {
   "name": "Teamwork",
   "grp": "design",
   "level": 85,
   "sort": 1
  },
  {
   "name": "Leadership",
   "grp": "design",
   "level": 80,
   "sort": 2
  },
  {
   "name": "Critical Thinking",
   "grp": "design",
   "level": 75,
   "sort": 3
  },
  {
   "name": "UI/UX Design (Figma)",
   "grp": "design",
   "level": 70,
   "sort": 4
  },
  {
   "name": "Photo & Video Editing",
   "grp": "design",
   "level": 70,
   "sort": 5
  },
  {
   "name": "Data Viz (Power BI)",
   "grp": "design",
   "level": 60,
   "sort": 6
  },
  {
   "name": "VS Code",
   "grp": "tool",
   "level": 0,
   "sort": 1
  },
  {
   "name": "Visual Studio",
   "grp": "tool",
   "level": 0,
   "sort": 2
  },
  {
   "name": "Godot Engine",
   "grp": "tool",
   "level": 0,
   "sort": 3
  },
  {
   "name": "Laragon / XAMPP",
   "grp": "tool",
   "level": 0,
   "sort": 4
  },
  {
   "name": "MySQL",
   "grp": "tool",
   "level": 0,
   "sort": 5
  },
  {
   "name": "Microsoft SQL Server",
   "grp": "tool",
   "level": 0,
   "sort": 6
  },
  {
   "name": "Bootstrap",
   "grp": "tool",
   "level": 0,
   "sort": 7
  },
  {
   "name": "Vue",
   "grp": "tool",
   "level": 0,
   "sort": 8
  },
  {
   "name": "WordPress",
   "grp": "tool",
   "level": 0,
   "sort": 9
  },
  {
   "name": "Android Studio",
   "grp": "tool",
   "level": 0,
   "sort": 10
  },
  {
   "name": "NetBeans",
   "grp": "tool",
   "level": 0,
   "sort": 11
  },
  {
   "name": "C++",
   "grp": "tool",
   "level": 0,
   "sort": 12
  },
  {
   "name": "Visual Basic",
   "grp": "tool",
   "level": 0,
   "sort": 13
  },
  {
   "name": "Git & GitHub",
   "grp": "tool",
   "level": 0,
   "sort": 14
  },
  {
   "name": "Supabase",
   "grp": "tool",
   "level": 0,
   "sort": 15
  },
  {
   "name": "Figma",
   "grp": "tool",
   "level": 0,
   "sort": 16
  },
  {
   "name": "Power BI",
   "grp": "tool",
   "level": 0,
   "sort": 17
  },
  {
   "name": "Adobe Photoshop",
   "grp": "tool",
   "level": 0,
   "sort": 18
  },
  {
   "name": "Adobe Premiere Pro",
   "grp": "tool",
   "level": 0,
   "sort": 19
  },
  {
   "name": "Linux / WSL",
   "grp": "tool",
   "level": 0,
   "sort": 20
  },
  {
   "name": "Microsoft Office",
   "grp": "tool",
   "level": 0,
   "sort": 21
  }
 ],
 "certificates": [
  {
   "title": "CompTIA Security+ ce",
   "category": "certification",
   "issuer": "CompTIA",
   "year": "2024",
   "icon": "shield-check",
   "image_url": "assets/certs/comptia-security-plus.jpg",
   "description": "Globally recognised cybersecurity certification covering threats, architecture, operations and incident response. Certified 29 February 2024, valid to February 2027.",
   "sort": 1
  },
  {
   "title": "AWS Flash: Introduction to Responsible AI",
   "category": "certification",
   "issuer": "AWS Training and Certification",
   "year": "2024",
   "icon": "brain-circuit",
   "image_url": "assets/certs/aws-responsible-ai.jpg",
   "description": "Completed 26 November 2024. Fairness, transparency and safe use of AI systems.",
   "sort": 2
  },
  {
   "title": "5G Pioneers Programme",
   "category": "certification",
   "issuer": "Ericsson Educate · MY5G",
   "year": "2024",
   "icon": "radio-tower",
   "image_url": "assets/certs/ericsson-5g-pioneers.png",
   "description": "Completed Modules 01 to 03 of the MY5G Ericsson Malaysia Pioneers Programme, which builds telecom and emerging-technology skills for graduates.",
   "sort": 3
  },
  {
   "title": "Gold Medal, Virtual Innovation Competition 2025",
   "category": "award",
   "issuer": "Digit360 & UiTM Kelantan",
   "year": "2025",
   "icon": "trophy",
   "image_url": "assets/certs/vic-2025-gold.jpg",
   "description": "International competition, Tertiary (Science and Technology) category. Awarded to our team for PolyCC SmartEduGame.",
   "sort": 4
  },
  {
   "title": "Silver Medal, IRISE 2025",
   "category": "award",
   "issuer": "Digit360 & UiTM Kelantan",
   "year": "2025",
   "icon": "medal",
   "image_url": "assets/certs/irise-2025-silver.jpg",
   "description": "International Research and Information Science Expo 2025, Tertiary (Science and Technology) online category, for PolyCC SmartEduGame.",
   "sort": 5
  },
  {
   "title": "GreeNEXT Award",
   "category": "award",
   "issuer": "Malaysia Global Sustainability Awards · SustNET",
   "year": "2025",
   "icon": "leaf",
   "image_url": "assets/certs/greenext-award.jpg",
   "description": "Recognised for PolyCC Smart EduGames' contribution to sustainability education. The project scored 91% on the P5 Sustainability Scorecard.",
   "sort": 6
  },
  {
   "title": "Silver Medal, Video Creative Content TikTok Challenge",
   "category": "award",
   "issuer": "Hackathon 2023 · Politeknik Sultan Idris Shah",
   "year": "2023",
   "icon": "clapperboard",
   "image_url": "assets/certs/hackathon-2023-silver.jpg",
   "description": "Programme Hackathon 2023: Designing Your Future with Extraordinaire, 28 November 2023.",
   "sort": 7
  },
  {
   "title": "Bronze Medal, PolyCCSkills 2024",
   "category": "award",
   "issuer": "IT Software Solution for Business · National level",
   "year": "2024",
   "icon": "medal",
   "image_url": "",
   "description": "National-level skills competition for polytechnics and community colleges, 1 to 4 July 2024.",
   "sort": 8
  },
  {
   "title": "WorldSkills Malaysia Belia 2024",
   "category": "competition",
   "issuer": "Department of Skills Development (JPK)",
   "year": "2024",
   "icon": "code-xml",
   "image_url": "assets/certs/worldskills-2024.jpg",
   "description": "Pre-qualifying round in IT Software Solutions for Business, held at UTeM on 14 to 15 May 2024.",
   "sort": 9
  },
  {
   "title": "PPKomp 2024 Programming Competition",
   "category": "competition",
   "issuer": "IIUM Kulliyyah of ICT & Fatihah Education Consultants",
   "year": "2024",
   "icon": "terminal",
   "image_url": "assets/certs/ppkomp-2024.jpg",
   "description": "Competed in the Tengah category on 11 May 2024.",
   "sort": 10
  },
  {
   "title": "PolyCC Large Language Model League 2024",
   "category": "competition",
   "issuer": "AWS Malaysia",
   "year": "2024",
   "icon": "bot",
   "image_url": "assets/certs/aws-llm-league.jpg",
   "description": "Generative AI competition using Llama 3 on AWS SageMaker, 13 August to 3 September 2024.",
   "sort": 11
  }
 ],
 "hobbies": [
  {
   "title": "Reading novels",
   "icon": "book-open",
   "description": "I'm drawn to fiction that asks big questions. A recent read: The Stranger by Albert Camus.",
   "sort": 1
  },
  {
   "title": "Poetry",
   "icon": "feather",
   "description": "I lose myself in poetry. It taught me that every word should earn its place, in a poem or on a screen.",
   "sort": 2
  },
  {
   "title": "Photography",
   "icon": "camera",
   "description": "Chasing light, angles and quiet everyday moments. A few of my frames are in the gallery below.",
   "sort": 3
  },
  {
   "title": "Music",
   "icon": "music",
   "description": "Producing my own songs. The track above is a work in progress.",
   "sort": 4
  }
 ],
 "gallery": [
  {
   "caption": "Afternoon light",
   "image_url": "assets/photos/afternoon-light.jpg",
   "sort": 1
  },
  {
   "caption": "Night shoot",
   "image_url": "assets/photos/night-shoot.jpg",
   "sort": 2
  },
  {
   "caption": "Through a fisheye lens",
   "image_url": "assets/photos/fisheye-sky.jpg",
   "sort": 3
  },
  {
   "caption": "Coffee and code",
   "image_url": "assets/photos/coffee-and-code.jpg",
   "sort": 4
  }
 ]
};
