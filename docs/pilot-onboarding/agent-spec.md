# Pilot onboarding: what the agent needs to do

For the Unmuted-Agent session. The website side is built (branch `pilot-onboarding` in the
website repo). The website never sends email: every email below goes from
**abhinav@unmutedstudio.com** through the agent's Gmail API mailbox, plain text, all in **one
Gmail thread per pilot**, so a founder's reply lands in Abhinav's inbox in context.
Never from influensal.com, never from the .space/.site cold mailboxes, no em dashes, no
invented names or results.

## 1. Apply the migration

Copy `docs/pilot-onboarding/migration.sql` (website repo) into `supabase/migrations/` as the next
migration and apply it. It adds pilot columns, `pilot_checkouts`, a new `record_pilot`
(catches double payments and overbooked weeks, matches website buyers by email), an automatic
Dec 21 to Jan 1 pause in `pilot_next_start`, and three token-checked functions the website
calls: `pilot_paid_session`, `pilot_event`, `pilot_onboarding`.

Alerts need no new code: every pilot alert is queued with `kind = 'payment'`, and the website
calls the existing `/api/pilot-paid` right after each event, which sends them at once
(`loud` rings, the rest arrive silently).

Also remove the recording kit from `content/business_facts.md` and from `src/lib/dates.ts`
(Abhinav, 2026-12-15: there is no kit; founders record on their own phone or laptop on a
directed video call). New plan pages and emails must not mention a kit or shipping.

## 2. Emails

The founder's page is `https://www.unmutedstudio.com/welcome/<pilots.stripe_payment_id>`.
"Thursday" below is `start_monday + 3`. Send each email once (record it in
`pilots.emails_sent`, e.g. `{"welcome": "2026-12-16T10:02:11Z"}`). Skip every email for
`refunded` pilots and for `duplicate_of is not null` (except email R2). Test pilots
(`is_test`) go only to Abhinav's own address.

Recipient: `pilots.customer_email`. If the founder record has a different `email`, put that one
in Cc on email 1 only.

| # | When | Condition | Subject |
|---|---|---|---|
| 1 | Within a minute of payment (the website pings `/api/pilot-paid`; send it there, the hourly check is the backup) | always | You're in, {first} |
| 2 | 24 h after payment | not booked (`booked_start is null`) | Re: You're in, {first} |
| 3 | Friday before the start, 10:00 their time zone (or 10:00 ET if unknown) | always | Your first week |
| 4 | Tuesday of week 1 (day 2) | always | Your profile, ready to approve |
| 5 | Wednesday of week 1 (day 3) | always | Your scripts for tomorrow |
| 6 | Friday of week 1 (day 5) | always | Week one to approve (10 minutes) |
| 7 | Monday of week 2 (day 8) | always | Your first videos |
| 8 | Friday of week 2 (day 12) | always | Your two weeks, and what's next |
| 9 | Monday after day 14 | `decision is null` | Re: Your two weeks, and what's next |
| R1 | When `refund_requested_at` is set | | Re: You're in, {first} |
| R2 | When `refunded_at` is set (full refund) | | Your refund is done |
| A1 | 24 h after an abandoned checkout | `pilot_checkouts.outcome = 'abandoned'`, email known, no pilot paid since, `followed_up_at is null` | Your pilot |

Emails 4 to 8 carry real work (links to approve), so the agent drafts them and Abhinav
approves them in the dashboard like other content. Emails 1, 2, 3, 9, R1, R2 and A1 are fixed
text and go out by themselves.

### Email 1
```
Subject: You're in, {first}

Hi {first},

Thanks, your $1,000 came through. Your pilot starts Monday, {start}.

Two things on your page, about five minutes:
1. Book your first recording hour (Thursday, {thursday})
2. Four short questions, so the first scripts sound like you

{page}

You record on your own phone or laptop. No kit, no studio. We direct you live.

If you wouldn't post what we make, you get the full $1,000 back.

Reply to this email any time. It comes straight to me.

Abhinav
```
Holiday version (paid Dec 21 to Jan 1): add before the sign-off:
`We're off from December 21 to January 1, so replies may take a day. Your start date stays the same.`

### Email 2
```
One thing left: pick your Thursday hour for {thursday}, so your scripts are ready for it.
{page}

Abhinav
```
If the questions are also unanswered, add: `And the four questions, if you have three minutes.`
Alert Abhinav (quiet) at 48 h if still not booked; loud on the Friday before the start.

### Email 3
```
Subject: Your first week

Hi {first},

Here's your first week:

Tuesday: your new profile (LinkedIn headline, About, banner, X bio) to approve
Wednesday: your scripts for Thursday
Thursday {time}: we record for an hour. Phone or laptop at eye level, light in front of you, a quiet room.
Friday: your first written posts to approve, about 10 minutes

Everything comes by email. Your page has the whole two weeks: {page}

Abhinav
```
If not booked, the Thursday line reads: `Thursday: we record for an hour. Pick your time here: {page}`.

### Email 8 (day 12)
Recap first (what went out, what people responded to, what we'd do next), then:
```
Stay or stop, your call:

Stay: it becomes Unmuted 90 at $4,000 a month for 90 days, with your $1,000 off month one.
Month one is $3,000: {stripe payment link for $3,000}
Stop: just reply "stop". Anything that went out is yours.

And if you wouldn't post what we made, reply "refund" and you get the full $1,000 back.

Abhinav
```
Nothing is ever charged automatically. The $3,000 link is a Stripe Payment Link Abhinav makes
once (see setup steps). When it's paid, set `decision = 'stay'` and alert Abhinav (loud).

### Email R1 (refund asked)
```
Got it. I'll send your $1,000 back today and confirm here when it's done.

Abhinav
```

### Email R2 (refund done)
```
Subject: Your refund is done

Hi {first},

Your $1,000 refund is done on our side. Banks take 5 to 10 business days to show it.
Anything that already went out is yours to keep. Thanks for giving it a go.

Abhinav
```
For a second payment (`duplicate_of` set): `Your second $1,000 payment is refunded. Your pilot is unchanged.`

### Email A1 (abandoned checkout)
```
Subject: Your pilot

Hi {first},

Saw you started the pilot checkout and didn't finish. Anything I can answer?

Abhinav
```
Only once per founder, never to someone who has paid, never after they said stop.

## 3. Reply handling

A reply on a pilot thread that contains "refund" (and isn't Abhinav quoting it): call
`pilot_event(..., 'refund_requested', {"reason": <first 300 chars>})`. A reply with "stop" after
email 8: set `decision = 'stop'`, quiet alert. Any other reply: the normal reply alert.

## 4. Telegram alerts (already queued by the database)

Loud: paid, paid twice, overbooked week (inside the paid alert), refund asked, recording
cancelled, chargeback. Quiet: questions answered, recording booked, refund done, checkout left
unpaid, payment failed. Add from the agent's timer: not booked after 48 h (quiet), not booked by
the Friday before the start (loud), day-14 outcome (stay / stop / silent).
