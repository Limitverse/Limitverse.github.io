-- Real certificates & awards (2026-12-05). Run once in Supabase > SQL Editor.
alter table public.certificates add column if not exists category text not null default 'certification';
alter table public.certificates add column if not exists description text default '';
do $$ begin
  alter table public.certificates add constraint certificates_category_check check (category in ('certification','award','competition'));
exception when duplicate_object then null; end $$;

delete from public.certificates;  -- removes the placeholder rows
insert into public.certificates (title, category, issuer, year, icon, image_url, description, sort) values
  ('CompTIA Security+ ce', 'certification', 'CompTIA', '2024', 'shield-check', 'assets/certs/comptia-security-plus.jpg', 'Globally recognised cybersecurity certification covering threats, architecture, operations and incident response. Certified 29 February 2024, valid to February 2027.', 1),
  ('AWS Flash: Introduction to Responsible AI', 'certification', 'AWS Training and Certification', '2024', 'brain-circuit', 'assets/certs/aws-responsible-ai.jpg', 'Completed 26 November 2024. Fairness, transparency and safe use of AI systems.', 2),
  ('5G Pioneers Programme', 'certification', 'Ericsson Educate · MY5G', '2024', 'radio-tower', 'assets/certs/ericsson-5g-pioneers.png', 'Completed Modules 01 to 03 of the MY5G Ericsson Malaysia Pioneers Programme, which builds telecom and emerging-technology skills for graduates.', 3),
  ('Gold Medal, Virtual Innovation Competition 2025', 'award', 'Digit360 & UiTM Kelantan', '2025', 'trophy', 'assets/certs/vic-2025-gold.jpg', 'International competition, Tertiary (Science and Technology) category. Awarded to our team for PolyCC SmartEduGame.', 4),
  ('Silver Medal, IRISE 2025', 'award', 'Digit360 & UiTM Kelantan', '2025', 'medal', 'assets/certs/irise-2025-silver.jpg', 'International Research and Information Science Expo 2025, Tertiary (Science and Technology) online category, for PolyCC SmartEduGame.', 5),
  ('GreeNEXT Award', 'award', 'Malaysia Global Sustainability Awards · SustNET', '2025', 'leaf', 'assets/certs/greenext-award.jpg', 'Recognised for PolyCC Smart EduGames'' contribution to sustainability education. The project scored 91% on the P5 Sustainability Scorecard.', 6),
  ('Silver Medal, Video Creative Content TikTok Challenge', 'award', 'Hackathon 2023 · Politeknik Sultan Idris Shah', '2023', 'clapperboard', 'assets/certs/hackathon-2023-silver.jpg', 'Programme Hackathon 2023: Designing Your Future with Extraordinaire, 28 November 2023.', 7),
  ('WorldSkills Malaysia Belia 2024', 'competition', 'Department of Skills Development (JPK)', '2024', 'code-xml', 'assets/certs/worldskills-2024.jpg', 'Pre-qualifying round in IT Software Solutions for Business, held at UTeM on 14 to 15 May 2024.', 8),
  ('PPKomp 2024 Programming Competition', 'competition', 'IIUM Kulliyyah of ICT & Fatihah Education Consultants', '2024', 'terminal', 'assets/certs/ppkomp-2024.jpg', 'Competed in the Tengah category on 11 May 2024.', 9),
  ('PolyCC Large Language Model League 2024', 'competition', 'AWS Malaysia', '2024', 'bot', 'assets/certs/aws-llm-league.jpg', 'Took part in the LLM League, 13 August to 3 September 2024.', 10);
