-- Extra safety for the contact form: server-side anti-spam limits.
-- Bots can skip the website and call the API directly, so the limits live in the database.
alter table public.messages add column if not exists ip_hash text;

create or replace function public.messages_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  hdrs json := nullif(current_setting('request.headers', true), '')::json;
  ip text := split_part(coalesce(hdrs->>'x-forwarded-for', hdrs->>'x-real-ip', 'unknown'), ',', 1);
begin
  -- values a visitor must not choose
  new.created_at := now();
  new.is_read := false;
  new.ip_hash := md5('pf-salt-' || trim(ip));   -- stored hashed, never the raw IP

  if (select count(*) from public.messages where ip_hash = new.ip_hash and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'Too many messages. Please try again later.' using errcode = 'P0001';
  end if;
  if (select count(*) from public.messages where lower(email) = lower(new.email) and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'Too many messages. Please try again later.' using errcode = 'P0001';
  end if;
  if (select count(*) from public.messages where created_at > now() - interval '1 hour') >= 30 then
    raise exception 'The inbox is busy. Please try again later.' using errcode = 'P0001';
  end if;
  if new.message ~* '(https?://.*){3,}' then
    raise exception 'Too many links in the message.' using errcode = 'P0001';
  end if;
  return new;
end $$;

drop trigger if exists messages_guard on public.messages;
create trigger messages_guard before insert on public.messages
  for each row execute function public.messages_guard();

select 'contact form limits on' as status;
