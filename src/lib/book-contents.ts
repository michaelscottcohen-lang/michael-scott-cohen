type Chapter = {
  number: number;
  title: string;
  page: number;
  summary: string;
  guide?: { href: string; label: string };
};

export const chapterGroups: readonly { title: string; chapters: readonly Chapter[] }[] = [
  {
    title: "Find your footing and earn the meeting",
    chapters: [
      { number: 1, title: "Learn the business you are selling", page: 8, summary: "Follow a 20,000-apple order to see what a merchandise salesperson owns. Learn how buyers, suppliers, decorators, and fulfillment partners fit together." },
      { number: 2, title: "Choose a team that can back you up", page: 14, summary: "Find out where a company does its best work and who will help you deliver it. Assess the capabilities and support behind what you plan to sell." },
      { number: 3, title: "Pick a niche and find your opening", page: 17, summary: "Choose a market you can learn and reach. See how a small rush project for Sephora gave Harper+Scott a chance to earn a larger relationship." },
      { number: 4, title: "Get the first meeting", page: 20, summary: "Build a prospect list, find a reason to reach out, and write a first message that gives the buyer a clear next step." },
      { number: 5, title: "Be someone they think to call", page: 28, summary: "Share useful ideas and stay in touch between buying cycles so people remember what you can help with when a project comes up." },
    ],
  },
  {
    title: "Build and price the right offer",
    chapters: [
      { number: 6, title: "Before you sell anything, ask", page: 34, summary: "Use the first conversation to find out who the items are for, why the buyer asked for them, and what a successful project would look like." },
      { number: 7, title: "Know what you are putting in their hands", page: 40, summary: "Evaluate materials, fit, and decoration on the actual item. Learn what to confirm with a supplier before making a quality or performance claim.", guide: { href: "/insights/what-makes-branded-merchandise-high-quality#production-sample-review", label: "How to review a production sample" } },
      { number: 8, title: "Build ideas your team can deliver", page: 45, summary: "Bring suppliers and designers into a clear brief. Build ideas your team can source, make, and deliver on the schedule the buyer needs." },
      { number: 9, title: "Make the deck worth presenting", page: 50, summary: "Create a deck that reflects the buyer’s brand and makes the recommendation easy to explain in an internal meeting." },
      { number: 10, title: "Price the whole order", page: 56, summary: "Check the supplier’s net cost, account for setup and delivery, and use margin and markup correctly when you build or revise a quote.", guide: { href: "/insights/how-to-price-a-branded-merch-order", label: "How to price a branded merch order" } },
    ],
  },
  {
    title: "Get to a decision and deliver",
    chapters: [
      { number: 11, title: "What to say when the buyer pushes back", page: 64, summary: "Find out what’s behind a price objection or an existing supplier relationship. Respond with a relevant comparison, a workable option, or an agreed next step." },
      { number: 12, title: "Help the buyer get to yes", page: 70, summary: "Learn who signs off, what each person needs to see, and which vendor setup or purchasing steps still stand between interest and an order." },
      { number: 13, title: "RFIs and RFPs deserve a decision before a response", page: 77, summary: "Decide whether a formal bid is worth your team’s time. Weigh fit, access to the buyer, submission requirements, and what you can actually prove." },
      { number: 14, title: "Approval is the beginning of delivery", page: 84, summary: "Put the approved product, quantities, artwork, delivery details, and approval owners in one place. Stay involved through production and shipment." },
      { number: 15, title: "Show up when something goes wrong", page: 90, summary: "Get the facts, tell the buyer what happened, and act on the immediate problem. Agree on who owns the fix and when the buyer will hear from you again." },
    ],
  },
  {
    title: "Grow the relationship and keep selling",
    chapters: [
      { number: 16, title: "Get on the plane", page: 94, summary: "Make client visits worth the time. Bring useful samples or ideas and learn what you can from seeing how the client’s team actually works." },
      { number: 17, title: "Earn the next order and introduction", page: 100, summary: "Follow up after delivery, learn how the work performed, and use what you hear to support a reorder or ask for a relevant introduction." },
      { number: 18, title: "Know when a merch store helps", page: 107, summary: "Decide what a store needs to solve for employees or customers. Work through access, inventory, fulfillment, and who will run it after launch.", guide: { href: "/insights/who-can-build-a-company-merch-store", label: "How to choose a merch-store partner" } },
      { number: 19, title: "Put AI to work", page: 113, summary: "Use 20 prompts to help with sales research, call preparation, proposals, and follow-up. Check the output against the brief and your sources.", guide: { href: "/book-resources#prompts", label: "See the 20 AI prompts" } },
      { number: 20, title: "One brief, all the way through", page: 128, summary: "Follow a fictional 250-person employee offsite from its opening request through discovery, product choices, pricing, delivery, and follow-up." },
      { number: 21, title: "It’s a numbers game. Keep showing up.", page: 133, summary: "Build a repeatable prospecting and follow-up routine so new conversations continue even when your current orders get busy." },
    ],
  },
];

export const additionalContents = [
  { title: "Put the book to work", page: 4 },
  { title: "A note before we start", page: 7 },
  { title: "Go enjoy the work", page: 142 },
  { title: "Worksheet index", page: 143 },
  { title: "Worksheet 6: calculation answers", page: 144 },
  { title: "Glossary", page: 145 },
  { title: "Sales research notes", page: 152 },
  { title: "Industry and AI sources", page: 154 },
  { title: "Acknowledgments", page: 157 },
  { title: "About the author", page: 158 },
] as const;
