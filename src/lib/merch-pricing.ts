import type { Insight } from "./insights";
import { CONTENT_DATES } from "./site";

export const merchPricing: Insight = {
  slug: "how-to-price-a-branded-merch-order",
  title: "How to Price a Branded Merch Order",
  description: "Calculate the full cost of a branded merchandise order, turn a target gross margin into a quote, and see how a discount affects profit.",
  eyebrow: "Branded merchandise · Pricing guide",
  published: CONTENT_DATES.book,
  updated: CONTENT_DATES.founderGuide,
  readTime: "5 min read",
  lede: "Add up the full cost of the order, from the product and decoration through packaging and delivery. Then divide direct cost by one minus your target gross margin to calculate the selling price before tax. Confirm the scope and delivery assumptions before you quote.",
  related: ["how-to-choose-branded-merchandise-company", "what-makes-branded-merchandise-high-quality"],
  sourceNote: "This guide applies Chapter 10, “Price the whole order,” from Michael’s book to a new worked example.",
  sections: [
    {
      heading: "Start with the supplier’s confirmed net cost",
      paragraphs: [
        "Ask for the price your company will actually pay at the quantity you plan to order. Check which decoration locations, setup, and packaging are included. If the supplier uses a published list price and a trade discount, confirm the code for that quantity. A net quote already reflects your cost.",
        "For a custom or recurring program, ask about tooling, samples, warehousing, and pick-and-pack fees. Decide which charges are part of this order and which the buyer will see later.",
      ],
    },
    {
      heading: "Price the full order",
      paragraphs: [
        "Say you’re quoting 250 decorated totes with individual packing and delivery to one office. These figures are illustrative and exclude tax, overhead, and commission.",
      ],
      links: [{ label: "Try this order with your numbers in the free pricing calculator", href: "/book-resources#calculator" }],
      table: {
        caption: "Example direct costs for 250 totes",
        headers: ["Cost", "Calculation", "Amount"],
        rows: [
          ["Blank totes", "250 × $4.80", "$1,200"],
          ["Decoration", "250 × $1.60", "$400"],
          ["Setup", "One charge", "$80"],
          ["Individual packing", "250 × $0.48", "$120"],
          ["Freight", "Estimate for one destination", "$200"],
          ["Total direct cost", "$1,200 + $400 + $80 + $120 + $200", "$2,000"],
        ],
      },
    },
    {
      heading: "Calculate the selling price and check your margin",
      paragraphs: [
        "For this example, assume a 36% target gross margin. The selling price is $2,000 ÷ (1 − 0.36) = $3,125, or $12.50 per tote. Gross profit is $3,125 − $2,000 = $1,125. Use your team’s cost definitions, margin targets, and rounding rules on real quotes.",
      ],
      bullets: [
        "Gross margin = gross profit ÷ selling price. Here, $1,125 ÷ $3,125 = 36%.",
        "Markup = gross profit ÷ direct cost. Here, $1,125 ÷ $2,000 = 56.25%.",
      ],
    },
    {
      heading: "Recalculate before offering a discount",
      paragraphs: [
        "A 10% discount drops the selling price to $2,812.50. With the same $2,000 cost, gross profit falls to $812.50, a drop of about 28%. Work out what the change does to the order before you agree to it.",
        "When the budget is firm, ask what the buyer can change. A simpler pack, one fewer decoration location, or consolidated shipping may lower costs while preserving what matters to the recipient. Get the revised costs and schedule confirmed before you promise savings.",
      ],
    },
    {
      heading: "Make the quote easy to compare",
      paragraphs: [
        "State the exact item, quantity, decoration method and locations, packaging, destination, and expected arrival date. Show the total, which charges are estimates, and what could change the price. A buyer comparing two proposals should be able to see what each supplier is committing to deliver.",
      ],
      links: [
        { label: "Open the pricing worksheet and answer key", href: "/book-resources#worksheets" },
        { label: "See Chapter 10 in the book’s table of contents", href: "/book#chapter-10" },
      ],
    },
  ],
};
