-- Résumé, skills, PolyCCSkills award, SmartEduGame role (2026-12-05). Run once in Supabase > SQL Editor.
update public.profile set resume_url = 'assets/docs/Irfan_Afham_Resume.pdf', updated_at = now() where id = 1;

update public.certificates set sort = sort + 1 where sort >= 8;
insert into public.certificates (title, category, issuer, year, icon, image_url, description, sort) values ('Bronze Medal, PolyCCSkills 2024', 'award', 'IT Software Solution for Business · National level', '2024', 'medal', '', 'National-level skills competition for polytechnics and community colleges, 1 to 4 July 2024.', 8);
update public.certificates set description = 'Generative AI competition using Llama 3 on AWS SageMaker, 13 August to 3 September 2024.' where title = 'PolyCC Large Language Model League 2024';

update public.projects set role = 'Game & back-end developer', detail = 'Built for Politeknik METrO Johor Bahru as our diploma final year project. Students compete in online checkers and answer questions from their opponent''s question bank, while lecturers validate questions and track performance through rankings and reports. I built the games in Godot Engine 4.3 with GDScript, the checkers game and the Cat Conquest mini-game, worked on the Laravel back end, and helped coordinate tasks to keep the team on schedule. The platform uses OTP login, CSRF protection, rate limiting and OWASP ZAP penetration testing. It went on to win Gold at the Virtual Innovation Competition 2025, Silver at IRISE 2025 and PIEx V16, and the GreeNEXT sustainability award.', tools = array['Godot Engine 4.3', 'GDScript', 'Laravel 10', 'PHP 8.3', 'MySQL', 'Bootstrap 5', 'JavaScript', 'OWASP ZAP']::text[] where title = 'PolyCC SmartEduGame (SMEGs)';

delete from public.skills;
insert into public.skills (name, grp, level, sort) values
  ('HTML & CSS', 'technical', 85, 1),
  ('JavaScript', 'technical', 70, 2),
  ('PHP & Laravel', 'technical', 70, 3),
  ('SQL (MySQL, SQL Server)', 'technical', 70, 4),
  ('GDScript (Godot)', 'technical', 70, 5),
  ('Java', 'technical', 60, 6),
  ('Python', 'technical', 55, 7),
  ('C# & .NET', 'technical', 50, 8),
  ('Teamwork', 'design', 85, 1),
  ('Leadership', 'design', 80, 2),
  ('Critical Thinking', 'design', 75, 3),
  ('UI/UX Design (Figma)', 'design', 70, 4),
  ('Photo & Video Editing', 'design', 70, 5),
  ('Data Viz (Power BI)', 'design', 60, 6),
  ('VS Code', 'tool', 0, 1),
  ('Visual Studio', 'tool', 0, 2),
  ('Godot Engine', 'tool', 0, 3),
  ('Laragon / XAMPP', 'tool', 0, 4),
  ('MySQL', 'tool', 0, 5),
  ('Microsoft SQL Server', 'tool', 0, 6),
  ('Bootstrap', 'tool', 0, 7),
  ('Vue', 'tool', 0, 8),
  ('WordPress', 'tool', 0, 9),
  ('Android Studio', 'tool', 0, 10),
  ('NetBeans', 'tool', 0, 11),
  ('C++', 'tool', 0, 12),
  ('Visual Basic', 'tool', 0, 13),
  ('Git & GitHub', 'tool', 0, 14),
  ('Supabase', 'tool', 0, 15),
  ('Figma', 'tool', 0, 16),
  ('Power BI', 'tool', 0, 17),
  ('Adobe Photoshop', 'tool', 0, 18),
  ('Adobe Premiere Pro', 'tool', 0, 19),
  ('Linux / WSL', 'tool', 0, 20),
  ('Microsoft Office', 'tool', 0, 21);
