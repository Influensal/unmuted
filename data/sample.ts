/* One rough answer, turned into a video script, a LinkedIn post and an X post.
   Shown on the homepage and /how-it-works by components/sections/SampleWork.tsx.

   This is an example we wrote, about a company that doesn't exist. It must always
   carry the "not a client" label. When there is a real one a founder has approved,
   replace all of it and drop the label. */
export const SAMPLE_WORK = {
  label: "An example we wrote. Not a client.",
  who: "A founder selling invoicing software to plumbers",
  question: "What did you get wrong about your customers?",
  answer:
    "Yeah so, honestly, I thought plumbers just hated software. And we kept asking people what features they wanted, right? Then I spent a day in a van with one of them. Four apps open on one phone. And it's not that they hate software, it's, you try typing with wet hands. So now you just say what you did and it writes the invoice.",
  pieces: [
    {
      key: "script",
      tab: "Video script",
      note: "About 30 seconds. You read it, we direct you live.",
      lines: [
        { cue: "Open", text: "Plumbers don't hate software. They hate typing with wet hands." },
        { cue: "Story", text: "I spent a day in a van with one of them. Four apps open on one phone." },
        { cue: "Turn", text: "We'd been asking which features were missing. We should have asked when they had a free hand." },
        { cue: "Close", text: "So now you finish the job, say what you did, and the invoice is written." },
      ],
    },
    {
      key: "linkedin",
      tab: "LinkedIn post",
      note: "Same story, written to be read.",
      lines: [
        { text: "I thought plumbers hated software." },
        { text: "Then I spent a day in a van with one. Four apps open on one phone, and wet hands." },
        { text: "We had been asking customers which features they wanted. The better question was: when do you have a free hand?" },
        { text: "So we changed it. Finish the job, say what you did, and the invoice is written." },
        { text: "If you sell to people who work with their hands, go sit in the van first." },
      ],
    },
    {
      key: "x",
      tab: "X post",
      note: "Short, the way you'd text it.",
      lines: [
        { text: "plumbers don't hate software" },
        { text: "they hate typing with wet hands" },
        { text: "took me a day in a van to work that out" },
      ],
    },
  ] as { key: string; tab: string; note: string; lines: { cue?: string; text: string }[] }[],
};
