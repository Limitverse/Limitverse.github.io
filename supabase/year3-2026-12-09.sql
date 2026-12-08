-- Year 2 -> Year 3 (UTeM, sem 3/1, 2026/2027)
update public.profile set
  bio_lead  = replace(bio_lead, 'second-year', 'third-year'),
  programme = replace(programme, 'Year 2', 'Year 3');
update public.education
  set tags = array_replace(tags, 'Year 2', 'Year 3')
  where 'Year 2' = any(tags);
select bio_lead, programme from public.profile;
