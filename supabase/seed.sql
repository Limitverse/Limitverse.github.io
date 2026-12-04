-- Starter placeholder content: run AFTER schema.sql. Edit everything later in /admin.

insert into public.profile (id,name,roles,intro,bio_lead,bio_body,location,programme,languages,availability,email,linkedin_url,github_user,photo_url,resume_url,song_title,song_desc,song_url) values (1,'Hamnii',array['IT Student at UTeM','Aspiring Developer','UI / UX Enthusiast','Curious Problem Solver']::text[],'Welcome to my enchanted atlas: a collection of my studies, projects and the little things that make me who I am. Wander through each chapter to discover my journey.','I''m a [Year] student taking [Programme name] at Universiti Teknikal Malaysia Melaka (UTeM). Before UTeM, I completed my Diploma in [Course] at [Institution].','Write 2–3 sentences about what you enjoy building, what kind of problems you like to solve, and what you''re looking for. Keep it warm and honest: this is where recruiters decide if they want to keep reading.','[City], Malaysia','[Programme], UTeM · Expected graduation [Year]','Bahasa Melayu · English','Open to internship in [field] from [Month Year]','your.email@example.com','https://www.linkedin.com/','Limitverse','','','[Song Title]','A short clip of a song I [wrote / sang / produced]. Press play whenever you''re ready. It never starts on its own.','') on conflict (id) do nothing;

insert into public.qualities (title,icon,example,sort) values
  ('Curious','compass','I learn new tools on my own. Example: [how you taught yourself something for a project].',1),
  ('Team Player','handshake','Example: [a group project where you coordinated or supported the team].',2),
  ('Creative','palette','I care about how things look and feel, like this portfolio''s design.',3),
  ('Detail-Oriented','search','Example: [a bug you tracked down or a report you polished].',4),
  ('Adaptable','sprout','Moving from diploma to degree taught me to adapt quickly to new environments.',5),
  ('Reliable','hourglass','Example: [meeting a tight deadline, or a role where people depended on you].',6);

insert into public.education (period,title,institution,tags,points,sort) values
  ('[2024] – Present','Bachelor of [Programme]','Universiti Teknikal Malaysia Melaka (UTeM)',array['CGPA: [x.xx]','Faculty: FTMK']::text[],array['Relevant courses: Human-Computer Interaction, [Course], [Course]','Key project: [name] (see Works)','Activities / clubs: [e.g. committee member of …]']::text[],1),
  ('[2021] – [2024]','Diploma in [Course]','[Institution name]',array['CGPA: [x.xx]','Dean''s List ×[n]']::text[],array['Final year project: [title]','Industrial training at [company] (if any)','Achievements: [competition, award, role]']::text[],2),
  ('[2016] – [2020]','Sijil Pelajaran Malaysia (SPM)','[School name]',array['Result: [e.g. 5A]']::text[],array['Stream: [Science / ICT / …]','Co-curriculum: [club / sport / uniform body]']::text[],3);

insert into public.projects (title,category,icon,year,role,team,summary,detail,tools,image_url,link_url,sort) values
  ('Project Title One','web','globe','2024','Full-stack developer','Group of 4','Short one-line description of what this project does and who it helps.','Describe the problem, what you built, and the result. Mention one challenge you solved.',array['HTML','CSS','JavaScript','PHP','MySQL']::text[],'','',1),
  ('Project Title Two','mobile','smartphone','2024','UI designer & developer','Solo','Short one-line description of a mobile app project.','Explain the app''s main features and what you learned.',array['Flutter','Firebase']::text[],'','',2),
  ('Project Title Three','design','pen-tool','2023','UI/UX designer','Group of 3','Short one-line description of a UI/UX or design project.','Show your design process: research, wireframes, prototype, testing.',array['Figma','Canva']::text[],'','',3),
  ('Project Title Four','data','chart-column','2025','Data analyst','Group of 5','Short one-line description of a data / dashboard project.','What data, what insights, what tools.',array['Power BI','Excel','SQL']::text[],'','',4),
  ('Project Title Five','web','shopping-cart','2023','Front-end developer','Group of 4','Short one-line description of another diploma project.','Key features and your contribution.',array['Bootstrap','JavaScript']::text[],'','',5),
  ('Project Title Six','other','wrench','2022','Developer','Solo','Short one-line description: freelance or personal project.','Anything else worth showing: client work, hackathon, competition.',array['Python']::text[],'','',6);

insert into public.skills (name,grp,level,sort) values
  ('HTML & CSS','technical',85,1),
  ('JavaScript','technical',65,2),
  ('Java','technical',60,3),
  ('SQL / Databases','technical',62,4),
  ('Python','technical',40,5),
  ('UI/UX Design (Figma)','design',75,1),
  ('Data Viz (Power BI)','design',60,2),
  ('Communication','design',80,3),
  ('Teamwork','design',85,4),
  ('Problem Solving','design',70,5),
  ('VS Code','tool',0,1),
  ('Git & GitHub','tool',0,2),
  ('Figma','tool',0,3),
  ('Power BI','tool',0,4),
  ('MySQL','tool',0,5),
  ('Supabase','tool',0,6),
  ('Microsoft Office','tool',0,7),
  ('Linux / WSL','tool',0,8);

insert into public.certificates (title,issuer,year,icon,image_url,sort) values
  ('Certificate Title','Issuer','Year','scroll-text','',1),
  ('Certificate Title','Issuer','Year','award','',2),
  ('Certificate Title','Issuer','Year','medal','',3),
  ('Certificate Title','Issuer','Year','badge-check','',4),
  ('Certificate Title','Issuer','Year','trophy','',5),
  ('Certificate Title','Issuer','Year','scroll-text','',6);

insert into public.hobbies (title,icon,description,sort) values
  ('Music','mic-vocal','Singing and songwriting. Describe your style or what inspires your songs.',1),
  ('[Hobby Two]','gamepad-2','What you enjoy about it and what it taught you.',2),
  ('[Hobby Three]','book-open','Keep it short, genuine and a little personal.',3);

insert into public.gallery (caption,image_url,sort) values
  ('Photo 1','',1),
  ('Photo 2','',2),
  ('Photo 3','',3),
  ('Photo 4','',4);
