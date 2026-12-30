/* One rough answer, turned into a video script, a LinkedIn post and an X post.
   Shown on the homepage and /how-it-works by components/sections/SampleWork.tsx.

   This is an example we wrote, about a company that doesn't exist. It must always
   carry the "not a client" label. When there is a real one a founder has approved,
   replace all of it and drop the label. */
export const SAMPLE_WORK = {
  label: "An example we wrote. Not a client.",
  who: "A founder selling invoicing software to plumbers",
  question: "What did you get wrong about your customers?",
  /* `cut` is filler we would strike; `used` lists the pieces built from those words */
  answer: [
    { text: "Yeah so, honestly, ", cut: true },
    { text: "I thought plumbers just hated software.", used: ["linkedin"] },
    { text: " And " },
    { text: "we kept asking people what features they wanted", used: ["script", "linkedin"] },
    { text: ", right?", cut: true },
    { text: " Then " },
    { text: "I spent a day in a van", used: ["script", "linkedin", "x"] },
    { text: " with one of them. Four apps open on one phone.", used: ["script", "linkedin"] },
    { text: " And it's not that " },
    { text: "they hate software", used: ["script", "x"] },
    { text: ", it's, you try", cut: true },
    { text: " " },
    { text: "typing with wet hands.", used: ["script", "linkedin", "x"] },
    { text: " So now you just " },
    { text: "say what you did and it writes the invoice.", used: ["script", "linkedin"] },
  ] as { text: string; cut?: boolean; used?: string[] }[],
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
