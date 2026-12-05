-- ALL pending updates (2026-12-05): skills evidence, new personal text, cut-out photo. Run once.
-- Skills as evidence lists instead of self-rated bars (2026-12-05). ASCII-only. Run once in Supabase > SQL Editor.
alter table public.skills add column if not exists evidence text default '';
delete from public.skills;
insert into public.skills (name, grp, evidence, level, sort) values
  ('PHP & Laravel', 'technical', 'SmartEduGame back end', 0, 1),
  ('GDScript & Godot Engine', 'technical', 'SmartEduGame checkers and Cat Conquest games', 0, 2),
  ('HTML, CSS & JavaScript', 'technical', 'This portfolio, built without a framework', 0, 3),
  ('SQL (MySQL, SQL Server)', 'technical', 'SmartEduGame database; AutoCount integration at Inspur Tech', 0, 4),
  ('Bootstrap', 'technical', 'SmartEduGame front end', 0, 5),
  ('Java', 'technical', 'Diploma and degree coursework', 0, 6),
  ('Python', 'technical', 'Diploma coursework; AWS LLM League 2024', 0, 7),
  ('C# & .NET', 'technical', 'Diploma coursework', 0, 8),
  ('Figma', 'design', 'UI mock-ups and wireframes', 0, 1),
  ('Adobe Photoshop', 'design', 'Graphics and posters', 0, 2),
  ('Adobe Premiere Pro', 'design', 'Video editing; Hackathon 2023 TikTok challenge (Silver)', 0, 3),
  ('Power BI', 'design', 'Dashboards for UTeM coursework', 0, 4),
  ('Git & GitHub', 'tool', 'Version control for this portfolio', 0, 1),
  ('Supabase (PostgreSQL)', 'tool', 'This portfolio''s database, login and admin panel', 0, 2),
  ('Vercel', 'tool', 'Hosting this portfolio', 0, 3),
  ('cPanel hosting', 'tool', 'Deploying SmartEduGame with HTTPS', 0, 4),
  ('OWASP ZAP', 'tool', 'Penetration testing SmartEduGame', 0, 5),
  ('AWS SageMaker', 'tool', 'Fine-tuning Llama 3 in the LLM League 2024', 0, 6),
  ('Linux / WSL', 'tool', 'Everyday development environment', 0, 7);

-- New text: DevSecOps goal, intro motto, qualities, hobbies, learning list (2026-12-05). ASCII-only.
alter table public.skills drop constraint if exists skills_grp_check;
alter table public.skills add constraint skills_grp_check check (grp in ('technical','design','tool','learning'));
update public.profile set roles = array['Computer Science Student at UTeM', 'Aspiring DevSecOps Engineer', 'Game Developer (Godot)', 'CompTIA Security+ Certified']::text[], intro = 'Life is a story and you are the writer. This is mine so far: what I''ve studied, built and won, and where I''m heading next.', bio_body = 'I''m working toward DevSecOps: building software with security designed in from the start, not bolted on at the end. My degree teaches me how systems are built; Security+ and pentesting practice teach me how they break. I''m looking for a 2027 internship in software development, DevOps or cybersecurity.', updated_at = now() where id = 1;
update public.qualities set title = 'Reliable', icon = 'clock', example = 'I''m always on time and deliver what''s needed by the deadline. I kept that up through my 20-week internship at Inspur Tech.' where title = 'Reliable';
update public.qualities set icon = 'search-check', example = 'I''m detailed and a bit of a perfectionist. I may take longer to get started, but I don''t hand anything in until it''s work I''m satisfied with.' where title = 'Detail-Oriented';
update public.qualities set title = 'Creative', icon = 'palette', example = 'I produce orchestral and cinematic music and write poetry. One of my songs is on the Beyond page.' where title = 'Creative';
update public.hobbies set description = 'Walt Whitman is my favourite poet. A line I keep coming back to: "The others are as good as he, only he sees it and they do not."' where title = 'Poetry';
update public.hobbies set description = 'Orchestral and cinematic music production. The track above is a work in progress.' where title = 'Music';
update public.hobbies set description = 'I take photos of light and everyday places. A few are in the gallery below.' where title = 'Photography';
insert into public.skills (name, grp, evidence, level, sort) values
  ('Networking (Cisco IOS, GNS3)', 'tool', 'WAN design report: VLANs, eBGP, IPSec VPN, ACLs, router hardening', 0, 8),
  ('draw.io', 'design', 'Flowcharts, ERDs and system design for coursework projects', 0, 5),
  ('OverTheWire, TryHackMe, HackTheBox', 'learning', 'Pentesting path: started Bandit, then TryHackMe and HackTheBox', 0, 1),
  ('DevSecOps fundamentals', 'learning', 'CI/CD pipelines with security checks built in', 0, 2),
  ('LLM security', 'learning', 'How AI models are attacked and defended', 0, 3),
  ('Python scripting', 'learning', 'Automation and security tooling', 0, 4);

update public.profile set photo_url = 'assets/photos/portrait-cutout.png', updated_at = now() where id = 1;
