// Blog posts. Kept generic and free of unverifiable specifics (no airport
// fees, no Massport rule details) so nothing on the page can go stale.
// TODO(client): review posts and add real local detail / photos.
export const blogPosts = [
  {
    slug: 'logan-airport-pickup-guide',
    title: 'Logan Airport Pickup Guide for Dedham Travelers',
    description:
      'How a pre-booked car service pickup at Boston Logan works: what to send your driver, where to meet, and how flight tracking covers delays.',
    date: '2026-11-22',
    body: [
      ['p', 'Landing at Boston Logan with luggage and no plan for the ride home is how a good trip gets stressful. A pre-booked car service takes that out of the equation. Here is how a pickup works with Dedham Airport Taxi & Livery.'],
      ['h2', 'Send three things when you book'],
      ['p', 'Your airline, your flight number and your arrival date. With those, the driver can follow the flight on a live tracker instead of guessing from the scheduled time, so an early landing or a delay does not change anything for you.'],
      ['h2', 'Tell us how many people and bags'],
      ['p', 'Sedans fit up to 3 passengers and SUVs 3–6 passengers. If you are travelling with large bags, golf clubs or a stroller, mention it so we send the right vehicle. Child seats (infant, toddler or booster) can be added on the form.'],
      ['h2', 'Meeting your driver'],
      ['p', 'After you land and have your bags, call or text the number on your confirmation and the driver will tell you exactly where they are waiting. If you will be offline after landing, share a second contact number when you book.'],
      ['h2', 'Departures from Dedham'],
      ['p', 'For flights out of Logan, book a pickup time that leaves room for traffic on I-93 and the tunnel. We confirm the pickup time with you the day before. Early-morning flights are the ones to book furthest ahead.'],
      ['h2', 'Round trips'],
      ['p', 'Booking both ways at once means one confirmation and the same team on both ends. Add your return flight number on the form and we handle the rest.'],
    ],
  },
  {
    slug: 'best-time-to-leave-dedham-for-logan',
    title: 'What Time to Leave Dedham for Logan Airport',
    description:
      'Typical Dedham-to-Logan drive times, why rush hour and weather change them, and how to pick a pickup time for domestic and international flights.',
    date: '2026-11-22',
    body: [
      ['p', 'Dedham sits about 13 miles from Logan, usually a 25–35 minute drive. Traffic is what makes that number unreliable, so the real question is how much buffer to plan.'],
      ['h2', 'The base drive time'],
      ['p', 'Outside of busy periods, plan on roughly 25–35 minutes from Dedham to the terminals. That is the figure on our Dedham page; it is an estimate, not a guarantee.'],
      ['h2', 'When it takes longer'],
      ['p', 'Weekday morning and late-afternoon commutes on I-93 and Route 1, Friday afternoons, holiday weekends, snow and heavy rain can all add significant time. Events at TD Garden and Fenway can also slow the roads into the city.'],
      ['h2', 'A simple rule for choosing pickup time'],
      ['p', 'Decide when you want to be at the terminal, then work back: the drive time for that hour of the day, plus a cushion for traffic. Check your airline for its recommended arrival time, especially for international flights.'],
      ['h2', 'Let us plan it with you'],
      ['p', 'Tell us your flight time when you book and we will suggest a pickup time and confirm it the day before. Weather days and early flights are exactly when a pre-booked driver is worth it.'],
    ],
  },
];

export const blogPath = (slug) => `/blog/${slug}`;
