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
