-- Pilot onboarding: what the website's pilot page (/welcome/<checkout id>), Stripe webhook
-- and Cal.com webhook need from the agent's database (Supabase project auevnygowujovpxvlfwq).
--
-- Written in the website repo (docs/pilot-onboarding/migration.sql) for the agent's session
-- to copy into Unmuted-Agent/supabase/migrations/ as the next migration and apply. Safe to run
-- twice. Until it runs, the website keeps working: record_pilot already exists, and every
-- other call below is optional on the website's side.
--
-- Alerts: urgent ones are queued with kind 'payment', so the agent's existing
-- /api/pilot-paid endpoint (called by the website straight after each event) sends them at
-- once, at any hour. loud = true rings; loud = false arrives silently.

-- 1. More about each pilot --------------------------------------------------------------
alter table public.pilots add column if not exists customer_name text;
alter table public.pilots add column if not exists company text;
alter table public.pilots add column if not exists country text;
alter table public.pilots add column if not exists source text;                 -- plan | for | site
alter table public.pilots add column if not exists booked_start timestamptz;    -- the first recording hour
alter table public.pilots add column if not exists booking_uid text;
alter table public.pilots add column if not exists booking_time_zone text;
alter table public.pilots add column if not exists intake jsonb;
alter table public.pilots add column if not exists intake_at timestamptz;
alter table public.pilots add column if not exists refund_requested_at timestamptz;
alter table public.pilots add column if not exists refund_reason text;
alter table public.pilots add column if not exists refunded_at timestamptz;
alter table public.pilots add column if not exists amount_refunded int;
alter table public.pilots add column if not exists disputed_at timestamptz;
alter table public.pilots add column if not exists duplicate_of uuid references public.pilots(id);
alter table public.pilots add column if not exists overbooked boolean not null default false;
alter table public.pilots add column if not exists decision text check (decision in ('stay', 'stop'));
-- the welcome email and reminders the agent sends, by name, so each goes once
alter table public.pilots add column if not exists emails_sent jsonb not null default '{}'::jsonb;

-- Checkouts that never got paid (abandoned or failed), one row per Stripe checkout.
create table if not exists public.pilot_checkouts (
  session_id  text primary key,
  slug        text,
  email       text,
  name        text,
  outcome     text not null check (outcome in ('abandoned', 'payment_failed')),
  is_test     boolean not null default false,
  followed_up_at timestamptz,
  created_at  timestamptz not null default now()
);
alter table public.pilot_checkouts enable row level security;

-- 2. The holiday pause every year, plus the settings list, and duplicates never count ------
create or replace function public.pilot_next_start()
returns date
language plpgsql stable security definer set search_path = public
as $$
declare
  lead int := coalesce((select (value #>> '{}')::int from settings where key = 'pilot_lead_days'), 3);
  cap int := coalesce((select (value #>> '{}')::int from settings where key = 'max_new_pilots_per_week'), 2);
  blocked jsonb := coalesce((select value from settings where key = 'pilot_blocked_mondays'), '[]'::jsonb);
  d date := (now() at time zone 'Asia/Kolkata')::date + lead;
begin
  d := d + ((8 - extract(isodow from d)::int) % 7);   -- next Monday on or after d
  for i in 1..60 loop
    if not blocked ? to_char(d, 'YYYY-MM-DD')
       and not ((extract(month from d) = 12 and extract(day from d) >= 21) or (extract(month from d) = 1 and extract(day from d) <= 1))
       and (select count(*) from pilots p
             where p.start_monday = d and not p.refunded and not p.is_test and p.duplicate_of is null) < cap then
      return d;
    end if;
    d := d + 7;
  end loop;
  return d;
end $$;

-- 3. record_pilot: now also catches a second payment and an overbooked week ---------------
create or replace function public.record_pilot(
  p_token text, p_slug text, p_start date, p_payment_id text, p_email text, p_test boolean default false)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  f founders%rowtype;
  pid uuid;
  first_pilot uuid;
  cancelled int := 0;
  taken int := 0;
  cap int := coalesce((select (value #>> '{}')::int from settings where key = 'max_new_pilots_per_week'), 2);
  who text;
  msg text;
begin
  if p_token is null or p_token <> (select value from app_secrets where name = 'pilot_writer_token') then
    raise exception 'not allowed';
  end if;
  if exists (select 1 from pilots where stripe_payment_id = p_payment_id) then
    return jsonb_build_object('ok', true, 'duplicate', true);
  end if;

  if p_slug is not null then
    select * into f from founders where slug = p_slug;
  end if;
  if f.id is null and p_email is not null then
    select * into f from founders where lower(email) = lower(p_email) limit 1;   -- bought from the website
  end if;

  -- paid already? (same founder, or same email, in the last 60 days, not refunded)
  select id into first_pilot from pilots
   where not refunded and duplicate_of is null and is_test = p_test
     and paid_at > now() - interval '60 days'
     and ((f.id is not null and founder_id = f.id)
          or (p_slug is not null and slug = p_slug)
          or (p_email is not null and lower(customer_email) = lower(p_email)))
   order by paid_at limit 1;

  if first_pilot is null then
    select count(*) into taken from pilots
     where start_monday = p_start and not refunded and not is_test and duplicate_of is null;
  end if;

  insert into pilots (founder_id, slug, paid_at, stripe_payment_id, start_monday, customer_email, is_test,
                      duplicate_of, overbooked)
  values (f.id, coalesce(p_slug, f.slug), now(), p_payment_id, p_start, p_email, p_test,
          first_pilot, first_pilot is null and taken >= cap)
  returning id into pid;

  who := coalesce(nullif(trim(coalesce(f.first_name, '') || ' ' || coalesce(f.last_name, '')), ''), p_email, p_slug);

  if first_pilot is not null then
    insert into alerts (kind, loud, text, founder_id, dedupe_key, is_test)
    values ('payment', true,
      (case when p_test then '[TEST] ' else '' end) ||
      'Paid twice: ' || who || ' just paid $1,000 again. Refund this second payment in Stripe (search ' ||
      coalesce(p_email, who) || '). Their pilot and start date stay as they were. Their page already tells them the refund is coming.',
      f.id, 'pilot:' || p_payment_id, p_test);
    return jsonb_build_object('ok', true, 'pilot_id', pid, 'duplicate_of', first_pilot);
  end if;

  if f.id is not null then
    update founders set status = 'pilot_paid' where id = f.id;
    update touches set status = 'cancelled'
      where founder_id = f.id and status in ('scheduled', 'ready');
    get diagnostics cancelled = row_count;
  end if;

  msg := (case when p_test then '[TEST] ' else '' end) ||
    'Pilot paid: ' || who || coalesce(' (' || f.company || ')', '') || ', $1,000. Starts Monday ' ||
    to_char(p_start, 'FMMonth FMDD') || '. They are on their pilot page now, booking Thursday and answering the questions.';
  if f.id is not null and f.email is not null and p_email is not null and lower(f.email) <> lower(p_email) then
    msg := msg || ' Paid as ' || p_email || ', we know them as ' || f.email || '.';
  end if;
  if f.id is null then
    msg := msg || ' Bought on the website, not from a plan page.';
  end if;
  if taken >= cap then
    msg := msg || ' Heads up: that week now has ' || (taken + 1) || ' pilots (max ' || cap || '). Keep it, or offer them the next Monday.';
  end if;
  if cancelled = 1 then msg := msg || ' 1 outreach touch cancelled.';
  elsif cancelled > 1 then msg := msg || ' ' || cancelled || ' outreach touches cancelled.';
  end if;

  insert into alerts (kind, loud, text, founder_id, dedupe_key, is_test)
  values ('payment', true, msg, f.id, 'pilot:' || p_payment_id, p_test);

  return jsonb_build_object('ok', true, 'pilot_id', pid, 'founder', f.id is not null, 'cancelled', cancelled,
                            'overbooked', taken >= cap);
end $$;

-- 4. Paid already? The pilot button sends a founder who paid to their page instead. -------
create or replace function public.pilot_paid_session(p_token text, p_slug text)
returns text
language plpgsql stable security definer set search_path = public
as $$
begin
  if p_token is null or p_token <> (select value from app_secrets where name = 'pilot_writer_token') then
    raise exception 'not allowed';
  end if;
  return (select stripe_payment_id from pilots
           where slug = p_slug and not refunded and duplicate_of is null and not is_test
           order by paid_at desc limit 1);
end $$;

-- 5. Everything that happens after payment, one entry point -------------------------------
-- kinds: details | intake | booked | booking_cancelled | refund_requested | refunded |
--        dispute | abandoned | payment_failed
create or replace function public.pilot_event(p_token text, p_payment_id text, p_kind text, p_data jsonb)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  p pilots%rowtype;
  who text;
  tag text;
begin
  if p_token is null or p_token <> (select value from app_secrets where name = 'pilot_writer_token') then
    raise exception 'not allowed';
  end if;

  if p_kind in ('abandoned', 'payment_failed') then
    insert into pilot_checkouts (session_id, slug, email, name, outcome, is_test)
    values (p_payment_id, p_data->>'slug', p_data->>'email', p_data->>'name', p_kind, coalesce((p_data->>'test')::boolean, false))
    on conflict (session_id) do nothing;
    -- only worth a note when we know who it was and they haven't paid since
    if (p_data->>'email') is not null or (p_data->>'slug') is not null then
      if not exists (select 1 from pilots where (slug = p_data->>'slug' and p_data->>'slug' is not null)
                        or lower(customer_email) = lower(p_data->>'email')) then
        insert into alerts (kind, loud, text, dedupe_key, is_test)
        values ('payment', false,
          case when p_kind = 'abandoned' then 'Checkout left unpaid: ' else 'Payment failed: ' end ||
          coalesce(p_data->>'name', p_data->>'email', p_data->>'slug') ||
          coalesce(' (' || (p_data->>'email') || ')', '') || '. Nothing to do unless you want to nudge them.',
          'checkout:' || p_payment_id, coalesce((p_data->>'test')::boolean, false))
        on conflict (dedupe_key) do nothing;
      end if;
    end if;
    return jsonb_build_object('ok', true);
  end if;

  -- a Cal booking without the pilot id: match the newest pilot with that email
  if p_payment_id is null and p_kind in ('booked', 'booking_cancelled') and (p_data->>'email') is not null then
    select * into p from pilots
     where lower(customer_email) = lower(p_data->>'email') and not refunded and duplicate_of is null
     order by paid_at desc limit 1;
  else
    select * into p from pilots where stripe_payment_id = p_payment_id;
  end if;
  if p.id is null then
    return jsonb_build_object('ok', true, 'pilot', false);   -- not a pilot (e.g. a 15-minute call)
  end if;

  select coalesce(nullif(trim(coalesce(f.first_name, '') || ' ' || coalesce(f.last_name, '')), ''), p.customer_name, p.customer_email)
    into who from (select 1) x left join founders f on f.id = p.founder_id;
  who := coalesce(who, p.customer_name, p.customer_email, 'A founder');
  tag := case when p.is_test then '[TEST] ' else '' end;

  if p_kind = 'details' then
    update pilots set customer_name = coalesce(p_data->>'name', customer_name),
                      company = coalesce(p_data->>'company', company),
                      country = coalesce(p_data->>'country', country),
                      source = coalesce(p_data->>'source', source)
     where id = p.id;

  elsif p_kind = 'intake' then
    update pilots set intake = p_data, intake_at = now() where id = p.id;
    insert into alerts (kind, loud, text, founder_id, is_test)
    values ('payment', false, tag || who || ' answered the pilot questions. Known for: ' ||
            left(coalesce(p_data->>'known_for', ''), 300), p.founder_id, p.is_test);

  elsif p_kind = 'booked' then
    update pilots set booked_start = coalesce((p_data->>'start')::timestamptz, booked_start, now()),
                      recording_booked_at = coalesce(recording_booked_at, now()),
                      booking_uid = coalesce(p_data->>'uid', booking_uid),
                      booking_time_zone = coalesce(p_data->>'time_zone', booking_time_zone)
     where id = p.id;
    insert into alerts (kind, loud, text, founder_id, dedupe_key, is_test)
    values ('payment', false, tag || who || ' booked their recording hour' ||
            coalesce(': ' || to_char((p_data->>'start')::timestamptz at time zone 'Asia/Kolkata', 'Dy FMMonth FMDD, HH24:MI') || ' IST', '') || '.',
            p.founder_id, 'booked:' || p.id || ':' || coalesce(p_data->>'start', ''), p.is_test)
    on conflict (dedupe_key) do nothing;

  elsif p_kind = 'booking_cancelled' then
    update pilots set booked_start = null where id = p.id;
    insert into alerts (kind, loud, text, founder_id, is_test)
    values ('payment', true, tag || who || ' cancelled their recording hour. Ask them to pick a new time.', p.founder_id, p.is_test);

  elsif p_kind = 'refund_requested' then
    update pilots set refund_requested_at = coalesce(refund_requested_at, now()),
                      refund_reason = coalesce(nullif(p_data->>'reason', ''), refund_reason)
     where id = p.id;
    insert into alerts (kind, loud, text, founder_id, dedupe_key, is_test)
    values ('payment', true, tag || 'Refund asked: ' || who || coalesce(' (' || p.customer_email || ')', '') ||
            '. Refund the $1,000 in Stripe, then they get a confirmation by email.' ||
            coalesce(' Their reason: ' || nullif(p_data->>'reason', ''), ''),
            p.founder_id, 'refundask:' || p.id, p.is_test)
    on conflict (dedupe_key) do nothing;

  elsif p_kind = 'refunded' then
    update pilots set amount_refunded = coalesce((p_data->>'amount_refunded')::int, amount_refunded),
                      refunded = coalesce((p_data->>'full')::boolean, false) or refunded,
                      refunded_at = case when coalesce((p_data->>'full')::boolean, false) then coalesce(refunded_at, now()) else refunded_at end
     where id = p.id;
    if coalesce((p_data->>'full')::boolean, false) and p.duplicate_of is null and p.founder_id is not null then
      update founders set status = 'lost', status_reason = 'pilot refunded' where id = p.founder_id and status = 'pilot_paid';
    end if;
    insert into alerts (kind, loud, text, founder_id, dedupe_key, is_test)
    values ('payment', false, tag || 'Refund done: ' || who || ', $' || coalesce(((p_data->>'amount_refunded')::int / 100)::text, '?') ||
            case when p.duplicate_of is not null then ' (their second payment).' else '. Their slot is free again.' end,
            p.founder_id, 'refunded:' || p.id || ':' || coalesce(p_data->>'amount_refunded', ''), p.is_test)
    on conflict (dedupe_key) do nothing;

  elsif p_kind = 'dispute' then
    update pilots set disputed_at = coalesce(disputed_at, now()) where id = p.id;
    insert into alerts (kind, loud, text, founder_id, dedupe_key, is_test)
    values ('payment', true, tag || 'Chargeback opened: ' || who || coalesce(' (' || p.customer_email || ')', '') ||
            '. Answer it in Stripe within a few days (Payments > Disputes).' || coalesce(' Reason: ' || (p_data->>'reason'), ''),
            p.founder_id, 'dispute:' || p.id, p.is_test)
    on conflict (dedupe_key) do nothing;
  end if;

  return jsonb_build_object('ok', true, 'pilot', true);
end $$;

-- 6. What the pilot page shows -----------------------------------------------------------
create or replace function public.pilot_onboarding(p_token text, p_payment_id text)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare
  p pilots%rowtype;
begin
  if p_token is null or p_token <> (select value from app_secrets where name = 'pilot_writer_token') then
    raise exception 'not allowed';
  end if;
  select * into p from pilots where stripe_payment_id = p_payment_id;
  if p.id is null then return null; end if;
  return jsonb_build_object(
    'start', p.start_monday,
    'booked_start', p.booked_start,
    'intake', p.intake,
    'duplicate_of', p.duplicate_of,
    'overbooked', p.overbooked,
    'refunded', p.refunded,
    'refund_requested', p.refund_requested_at is not null);
end $$;

-- 7. Who can call what: the website calls with the publishable key; each function checks the
--    writer token itself.
revoke all on function public.pilot_paid_session(text, text) from public;
revoke all on function public.pilot_event(text, text, text, jsonb) from public;
revoke all on function public.pilot_onboarding(text, text) from public;
grant execute on function public.pilot_paid_session(text, text) to anon, service_role;
grant execute on function public.pilot_event(text, text, text, jsonb) to anon, service_role;
grant execute on function public.pilot_onboarding(text, text) to anon, service_role;
grant execute on function public.record_pilot(text, text, date, text, text, boolean) to anon, service_role;
grant execute on function public.pilot_next_start() to anon, service_role;
