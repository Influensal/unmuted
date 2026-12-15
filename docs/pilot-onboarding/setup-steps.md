# Pilot onboarding: what Abhinav clicks

Do these one at a time, only when Claude says the step is next. Nothing here is needed to
look at the new pages; it's needed before real founders use them.

## Stripe (dashboard.stripe.com)

1. **Name on checkout and card statements.** Settings > Business > Public details.
   Public business name: `Unmuted Studio`. Statement descriptor: `UNMUTED STUDIO`.
   Shortened descriptor: `UNMUTED`. Save.
2. **Receipts.** Settings > Customer emails. Turn on "Successful payments" and "Refunds". Save.
3. **Webhook events.** Developers > Webhooks > the endpoint ending in
   `/api/stripe/webhook` > "..." > Update details > Select events. Keep the two that are there
   and add: `checkout.session.expired`, `checkout.session.async_payment_failed`,
   `charge.refunded`, `charge.dispute.created`. Save.
4. **Invoices (optional).** If Settings > Billing > Invoices is available on the account, tell
   Claude; the site then sets `STRIPE_INVOICES=1` and every pilot gets a proper invoice PDF.
5. **Stay link for day 12.** Product catalog > Add product: `Unmuted 90, month one (pilot credit applied)`,
   one-time price $3,000. Then Payment links > New > that product > Create. Send Claude the link.

## Cal.com (cal.com, the unmuted account)

1. **Onboarding call.** Event types > New: title `Pilot onboarding call`, URL `pilot-onboarding`,
   60 minutes, Google Meet. Availability: any day and hours you can record. To keep the holiday
   break, add Dec 21 to Jan 1 as a date override with no hours. No weekly limit. Save.
   (Until then the site uses your existing `60 Min Meeting`.)
2. **Webhook.** Settings > Developer > Webhooks > New. URL:
   `https://www.unmutedstudio.com/api/cal/webhook`. Events: Booking created, Booking rescheduled,
   Booking cancelled. Secret: a long random string (Claude can make one). Save.

## Vercel (the unmuted-studio project, your account)

Settings > Environment Variables, Production:
- `CAL_WEBHOOK_SECRET` = the Cal secret above
- `CAL_RECORDING_LINK` = `unmuted/pilot-onboarding` (once step Cal 1 is done)
- `STRIPE_INVOICES` = `1` (only if Stripe step 4 worked)

Then Deployments > the latest > "..." > Redeploy.
