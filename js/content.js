/* Placeholder content shown when the database isn't connected (also mirrors supabase/seed.sql). */
window.DEFAULT_CONTENT = {
 "profile": {
  "id": 1,
  "name": "Irfan Afham Bin Zanodin",
  "roles": [
   "Computer Science Student at UTeM",
   "Aspiring DevSecOps Engineer",
   "Game Developer (Godot)",
   "CompTIA Security+ Certified"
  ],
  "intro": "Life is a story and you are the writer. This is mine so far: what I've studied, built and won, and where I'm heading next.",
  "bio_lead": "I'm a second-year Computer Science (Software Development) student at Universiti Teknikal Malaysia Melaka (UTeM). Before UTeM, I completed a Diploma in Information Technology (Digital Technology) at Politeknik Mersing Johor with a CGPA of 3.76.",
  "bio_body": "I'm working toward DevSecOps: building software with security designed in from the start, not bolted on at the end. My degree teaches me how systems are built; Security+ and pentesting practice teach me how they break. I'm looking for a 2027 internship in software development, DevOps or cybersecurity.",
  "location": "Johor Bahru, Johor · studying in Melaka",
  "programme": "Bachelor of Computer Science (Software Development) with Honours, UTeM · Year 2",
  "languages": "Bahasa Melayu · English",
  "availability": "Open to internship opportunities in 2027",
  "email": "irfanafhm@gmail.com",
  "linkedin_url": "https://www.linkedin.com/in/irfan-afham-206b82301/",
  "github_user": "Limitverse",
  "photo_url": "assets/photos/portrait-cutout.png",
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
   "example": "I produce orchestral and cinematic music and write poetry. One of my songs is on the Beyond page.",
   "sort": 3
  },
  {
   "title": "Detail-Oriented",
   "icon": "search-check",
   "example": "I'm detailed and a bit of a perfectionist. I may take longer to get started, but I don't hand anything in until it's work I'm satisfied with.",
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
   "icon": "clock",
   "example": "I'm always on time and deliver what's needed by the deadline. I kept that up through my 20-week internship at Inspur Tech.",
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
  },
  {
   "period": "2017 – 2021",
   "title": "Sijil Pelajaran Malaysia (SPM)",
   "institution": "SMK Taman Daya 2, Johor Bahru",
   "tags": [
    "Science stream"
   ],
   "points": [],
   "sort": 3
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
   "summary": "This site: a hand-built, game-menu inspired portfolio with a secure admin panel to manage every section.",
   "detail": "Hand-built multi-page site with no framework, in an original game-menu style. Content lives in a Supabase Postgres database protected by row-level security, so visitors can only read and only I can edit through the admin panel. It has accessible keyboard navigation and reduced motion for visitors who ask for it, and is hosted on Vercel with security headers.",
   "tools": [
    "HTML",
    "CSS",
    "JavaScript",
    "Supabase",
    "Vercel"
   ],
   "image_url": "assets/projects/portfolio-v2.jpg",
   "link_url": "https://github.com/Limitverse/Limitverse.github.io",
   "sort": 3
  }
 ],
 "skills": [
  {
   "name": "PHP & Laravel",
   "grp": "technical",
   "evidence": "SmartEduGame back end",
   "level": 0,
   "sort": 1
  },
  {
   "name": "GDScript & Godot Engine",
   "grp": "technical",
   "evidence": "SmartEduGame checkers and Cat Conquest games",
   "level": 0,
   "sort": 2
  },
  {
   "name": "HTML, CSS & JavaScript",
   "grp": "technical",
   "evidence": "This portfolio, built without a framework",
   "level": 0,
   "sort": 3
  },
  {
   "name": "SQL (MySQL, SQL Server)",
   "grp": "technical",
   "evidence": "SmartEduGame database; AutoCount integration at Inspur Tech",
   "level": 0,
   "sort": 4
  },
  {
   "name": "Bootstrap",
   "grp": "technical",
   "evidence": "SmartEduGame front end",
   "level": 0,
   "sort": 5
  },
  {
   "name": "Java",
   "grp": "technical",
   "evidence": "Diploma and degree coursework",
   "level": 0,
   "sort": 6
  },
  {
   "name": "Python",
   "grp": "technical",
   "evidence": "Diploma coursework; AWS LLM League 2024",
   "level": 0,
   "sort": 7
  },
  {
   "name": "C# & .NET",
   "grp": "technical",
   "evidence": "Diploma coursework",
   "level": 0,
   "sort": 8
  },
  {
   "name": "Figma",
   "grp": "design",
   "evidence": "UI mock-ups and wireframes",
   "level": 0,
   "sort": 1
  },
  {
   "name": "Adobe Photoshop",
   "grp": "design",
   "evidence": "Graphics and posters",
   "level": 0,
   "sort": 2
  },
  {
   "name": "Adobe Premiere Pro",
   "grp": "design",
   "evidence": "Video editing; Hackathon 2023 TikTok challenge (Silver)",
   "level": 0,
   "sort": 3
  },
  {
   "name": "Power BI",
   "grp": "design",
   "evidence": "Dashboards for UTeM coursework",
   "level": 0,
   "sort": 4
  },
  {
   "name": "Git & GitHub",
   "grp": "tool",
   "evidence": "Version control for this portfolio",
   "level": 0,
   "sort": 1
  },
  {
   "name": "Supabase (PostgreSQL)",
   "grp": "tool",
   "evidence": "This portfolio's database, login and admin panel",
   "level": 0,
   "sort": 2
  },
  {
   "name": "Vercel",
   "grp": "tool",
   "evidence": "Hosting this portfolio",
   "level": 0,
   "sort": 3
  },
  {
   "name": "cPanel hosting",
   "grp": "tool",
   "evidence": "Deploying SmartEduGame with HTTPS",
   "level": 0,
   "sort": 4
  },
  {
   "name": "OWASP ZAP",
   "grp": "tool",
   "evidence": "Penetration testing SmartEduGame",
   "level": 0,
   "sort": 5
  },
  {
   "name": "AWS SageMaker",
   "grp": "tool",
   "evidence": "Fine-tuning Llama 3 in the LLM League 2024",
   "level": 0,
   "sort": 6
  },
  {
   "name": "Linux / WSL",
   "grp": "tool",
   "evidence": "Everyday development environment",
   "level": 0,
   "sort": 7
  },
  {
   "name": "Networking (Cisco IOS, GNS3)",
   "grp": "tool",
   "evidence": "WAN design report: VLANs, eBGP, IPSec VPN, ACLs, router hardening",
   "level": 0,
   "sort": 8
  },
  {
   "name": "draw.io",
   "grp": "design",
   "evidence": "Flowcharts, ERDs and system design for coursework projects",
   "level": 0,
   "sort": 5
  },
  {
   "name": "OverTheWire, TryHackMe, HackTheBox",
   "grp": "learning",
   "evidence": "Pentesting path: started Bandit, then TryHackMe and HackTheBox",
   "level": 0,
   "sort": 1
  },
  {
   "name": "DevSecOps fundamentals",
   "grp": "learning",
   "evidence": "CI/CD pipelines with security checks built in",
   "level": 0,
   "sort": 2
  },
  {
   "name": "LLM security",
   "grp": "learning",
   "evidence": "How AI models are attacked and defended",
   "level": 0,
   "sort": 3
  },
  {
   "name": "Python scripting",
   "grp": "learning",
   "evidence": "Automation and security tooling",
   "level": 0,
   "sort": 4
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
   "description": "Walt Whitman is my favourite poet. A line I keep coming back to: \"The others are as good as he, only he sees it and they do not.\"",
   "sort": 2
  },
  {
   "title": "Photography",
   "icon": "camera",
   "description": "I take photos of light and everyday places. A few are in the gallery below.",
   "sort": 3
  },
  {
   "title": "Music",
   "icon": "music",
   "description": "Orchestral and cinematic music production. The track above is a work in progress.",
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
