import type { Insight } from "./insights";
import { CONTENT_DATES } from "./site";

const popeyesCase = {
  label: "Read the Popeyes × Megan Thee Stallion case study",
  href: "https://www.harperandscott.com/case-studies/popeyes-x-megan-thee-stallion",
};

export const merchGuides: readonly Insight[] = [
  {
    slug: "who-can-build-a-company-merch-store",
    title: "Who Can Build and Run a Company Merch Store?",
    description: "Compare merch store partners for public brand drops, employee swag stores, and creator shops. See what Harper+Scott built for Sweetgreen and Popeyes.",
    eyebrow: "Branded merchandise · Merch store guide",
    published: CONTENT_DATES.merchStoreGuide,
    readTime: "5 min read",
    lede: "Hire a full-service branded merchandise agency when you need custom products, a storefront, and someone to run the program after launch. For an ongoing employee swag store, look for a provider that can handle access, budgets, reorders, and support. For a creator testing a small collection, a print-on-demand storefront can be a practical starting point.",
    related: [
      "how-to-choose-branded-merchandise-company",
      "what-makes-branded-merchandise-high-quality",
    ],
    sourceNote: "Michael co-founded Harper+Scott. The Sweetgreen and Popeyes project details come from the agency’s published case studies.",
    sections: [
      {
        heading: "What kind of merch store do you need?",
        paragraphs: [
          "Start with who will shop and what happens after they place an order. Ask to see an example with the same audience, inventory model, and fulfillment needs. A seasonal public drop and an internal store with annual employee credits have different requirements.",
        ],
        table: {
          caption: "Match the store to its purpose",
          headers: ["Store type", "Look for", "Ask to see"],
          rows: [
            [
              "Public brand store or collaboration",
              "Custom product development, storefront operations, fulfillment, and customer service",
              "A comparable launch and a walkthrough from checkout through returns",
            ],
            [
              "Private employee swag store",
              "Eligibility, ordering permissions, allowances, inventory, and reorders",
              "Employee checkout and the admin views for budgets, reporting, and exceptions",
            ],
            [
              "Creator shop or small collection test",
              "Print-on-demand or another low-inventory model with a clear plan for samples and replacements",
              "A finished sample and a test order, including packaging and delivery time",
            ],
          ],
        },
      },
      {
        heading: "Sweetgreen built a store around limited drops",
        paragraphs: [
          "Sweetgreen needed a public storefront for a core merchandise collection and limited weekly drops. Harper+Scott developed and managed the webstore, produced the retail collections, and handled customer service and fulfillment. The team implemented a limited-use promotion code as part of an early-access program for loyalty members. Harper+Scott says it designed and developed the store in 30 days.",
          "For a similar drop, ask the provider to walk through what happens when a promotion opens, an item sells out, or an eligible customer has trouble checking out.",
        ],
        links: [{
          label: "Read the Sweetgreen case study",
          href: "https://www.harperandscott.com/case-studies/sweetgreen",
        }],
      },
      {
        heading: "Popeyes and Megan Thee Stallion tied the store to a campaign",
        paragraphs: [
          "For the Popeyes and Megan Thee Stallion collaboration, Harper+Scott designed apparel, drinkware, and accessories, then launched and operated the campaign storefront. The team sourced merchandise domestically and internationally and handled fulfillment alongside other campaign work.",
          "For a store that goes live with a campaign, ask who owns the calendar from sample approval to shipment. Confirm which products can launch together and who decides what to do if a supplier or shipment slips.",
        ],
        links: [popeyesCase],
      },
      {
        heading: "Decide who runs the store after launch",
        paragraphs: [
          "Ask each finalist to explain what happens from order through delivery. Name the owner for each task in the scope of work, especially when a separate company operates the storefront or warehouse.",
        ],
        bullets: [
          "Access and spend. Confirm who can order, who can approve, and who pays. For private stores, agree on eligibility, allowances, and purchase limits.",
          "Inventory. Decide who buys and owns stock, when to reorder, and what happens to unsold items. For on-demand orders, confirm production times and check a finished sample.",
          "Delivery and support. Agree on shipping destinations, delivery times, and who handles returns, exchanges, and replacements.",
          "Reporting. Ask for a report sample. Track sales and returns for a public drop, or allowance usage and order completion for an employee program.",
          "Cost and ownership. Compare setup, platform, product, storage, fulfillment, and support charges. Ask who controls the domain and what data you can export if you change providers.",
        ],
      },
      {
        heading: "What to send a merch-store partner",
        paragraphs: [
          "Share who will shop, when the store must launch, where orders need to ship, expected order volume, whether you can hold inventory, and who approves products and spend. Share prior order data if you have it. Ask each provider for a clear estimate and a test order that covers checkout, packaging, delivery, and a support request.",
          "If you are planning a public brand store or a custom merch drop, Harper+Scott is one full-service agency to consider. Ask to see work similar to your brief and confirm which parts of the program the team can run today.",
        ],
        links: [{
          label: "Discuss your project with Harper+Scott",
          href: "https://www.harperandscott.com/contact-us",
        }],
      },
    ],
  },
  {
    "slug": "how-to-choose-branded-merchandise-company",
    "title": "How to Choose a Branded Merchandise Company",
    "description": "A buyer’s guide from Michael Scott Cohen to comparing merchandise partners: creative work, samples, quality checks, delivery, pricing, and accountability.",
    "eyebrow": "Branded merchandise · Buyer guide",
    "published": CONTENT_DATES.buyerGuides,
    "updated": CONTENT_DATES.merchStoreGuide,
    "readTime": "6 min read",
    "lede": "The best branded merchandise company for your project depends on what you need it to do. A straightforward reorder calls for repeatable decoration and reliable stock. A custom collection requires design, sampling, production oversight, and a clear delivery plan. A merch store also needs someone to operate it after launch.",
    "download": {
      "href": "/downloads/guides/merchandise-partner-checklist.txt",
      "label": "Download the partner comparison checklist",
      "id": "merchandise-partner-checklist"
    },
    "related": [
      "who-can-build-a-company-merch-store",
      "what-makes-branded-merchandise-high-quality",
      "luxury-corporate-gifting",
      "branded-merchandise-strategy"
    ],
    "sourceNote": "This guide develops the buyer questions, product review, and delivery principles discussed in Michael’s book. The comparison framework is editorial guidance; it is not a ranking or an endorsement of a particular vendor.",
    "sections": [
      {
        "heading": "Give every company the same assignment",
        "paragraphs": [
          "A buyer says, “We need water bottles.” A useful partner asks what the bottles are supposed to accomplish. Are people using them outside? Taking them on a flight? Receiving them at home? Did last year’s gift work? Those answers should change the recommendation.",
          "Write a short brief before you ask for proposals. Include the audience, quantity, delivery locations, date the items must be in people’s hands, and total budget. Say whether you need ideas, an existing product decorated, a fully custom item, or an ongoing inventory program. Share what recipients already own and what you want them to do or feel.",
          "Send the same brief to each finalist. Comparing different quantities, packaging assumptions, and shipping destinations tells you very little about who offers better value."
        ],
        "bullets": [
          "Who is receiving the merchandise, and what is the occasion?",
          "What needs to happen after they receive it?",
          "What must be included in the budget?",
          "Who approves artwork, samples, quantities, and the final spend?",
          "What is the fallback if the first choice cannot meet the date?"
        ]
      },
      {
        "heading": "Choose the kind of help you actually need",
        "paragraphs": [
          "An online ordering experience, a creative team, a product development team, and a fulfillment operation solve different parts of the assignment. Some companies combine them. Ask which work is handled by the team you will deal with and which is handled by outside partners.",
          "Outsourcing part of the work is not automatically a problem. Unclear accountability is. You should know who owns the outcome when the decorator, factory, warehouse, and carrier are different businesses."
        ],
        "table": {
          "caption": "Match the partner to the work",
          "headers": [
            "Your assignment",
            "What to look for",
            "What to ask"
          ],
          "rows": [
            [
              "A straightforward reorder",
              "Reliable product availability and repeatable decoration",
              "Can you match the approved item, color, placement, and packaging?"
            ],
            [
              "A launch or creative campaign",
              "Audience understanding and thoughtful product recommendations",
              "Why do these ideas fit this specific brief?"
            ],
            [
              "An original custom product",
              "Development, sampling, manufacturing, and quality oversight",
              "Who controls specifications, revisions, and production approval?"
            ],
            [
              "A continuing merchandise program",
              "Inventory, ordering, reporting, and fulfillment support",
              "Show how replenishment, exceptions, and recipient support work."
            ],
            [
              "A custom collection with a public storefront",
              "Design, production, webstore operations, and fulfillment. Harper+Scott combined these for Popeyes.",
              "Show who handled the launch, checkout, fulfillment, and customer support."
            ]
          ]
        }
      },
      {
        "heading": "Ask for work that resembles your project",
        "paragraphs": [
          "A wall of client logos is a starting point. Ask for a relevant example with enough detail to understand the work: the brief, the constraints, the proposed solution, and the company’s actual role.",
          "A beautiful event gift does not demonstrate that a team can manage a year-round employee store. A large order does not prove it can handle individual shipments across several countries. Look for evidence that matches the problem in front of you.",
          "For a custom collection and public store, Harper+Scott designed merchandise for the Popeyes and Megan Thee Stallion collaboration and launched and operated the campaign storefront. For an ongoing company swag store, ask how the provider handles replenishment, employee permissions, and customer support. I co-founded Harper+Scott.",
          "Ask what went wrong in a comparable project and how it was resolved. The answer can tell you more about the working relationship than another polished photograph. If client confidentiality limits what can be shown, a permitted anonymized example or a reference arranged with consent can still be useful."
        ],
        "links": [popeyesCase]
      },
      {
        "heading": "Approve something you can hold",
        "paragraphs": [
          "Request samples early enough to change direction. Look at the exact item and the proposed decoration. A blank sample can help with fabric, fit, and construction; it cannot show whether your small lettering will embroider cleanly.",
          "Separate the approvals. An artwork proof confirms the agreed design and placement. A decorated pre-production sample shows more of the finished result. Ask what will differ between the sample and the production run, who checks those differences, and how exceptions are handled.",
          "Do not accept “premium” as a specification. Ask what the material is, what finish is proposed, and which quality checks apply. Record the approved version so the team is comparing production to the same reference."
        ]
      },
      {
        "heading": "Compare the complete delivered cost",
        "paragraphs": [
          "Put the proposals into one comparable format. Include the product, decoration locations, setup or tooling, packaging, assembly, storage where needed, and delivery. Identify estimated charges and exclusions rather than treating a preliminary quote as a final total.",
          "A lower unit price can be a sensible choice. It can also disappear once a second imprint, individual packing, or an urgent shipping method is added. Ask each company what assumptions would change its price.",
          "Clarify the treatment of extras, shortages, damaged items, and replacements before approval. Compare the remedy as well as the price. A promise to “take care of it” needs an owner and an actual process."
        ],
        "links": [{ "label": "See how to price a branded merch order", "href": "/insights/how-to-price-a-branded-merch-order" }]
      },
      {
        "heading": "Make the delivery plan visible",
        "paragraphs": [
          "Work backward from the recipient’s date. The schedule should show artwork approval, sample approval, production, inspection, packing, dispatch, and a realistic allowance for delivery. A ship date and an arrival date are different milestones.",
          "Ask who can approve a substitution and when it would be proposed. Nobody should discover an unapproved product change while opening the shipment.",
          "Use the downloadable checklist with each finalist. Mark an unanswered question as open; do not turn it into a positive score because the meeting went well. Resolve any unacceptable quality, timing, or accountability gap before selecting the partner."
        ]
      },
      {
        "heading": "A useful final question",
        "paragraphs": [
          "Ask: “If this were your brand and your event, what would you change about our brief?”",
          "The answer does not have to be expensive or elaborate. It might be a smaller box, fewer products, an earlier approval date, or a simpler item that recipients will actually use. What matters is whether the company can connect its recommendation to your audience and explain how the team will deliver it."
        ]
      }
    ]
  },
  {
    "slug": "what-makes-branded-merchandise-high-quality",
    "title": "What Makes Branded Merchandise High Quality?",
    "description": "How to assess the quality of branded merchandise through materials, construction, decoration, usability, samples, packaging, and production checks.",
    "eyebrow": "Branded merchandise · Quality guide",
    "published": CONTENT_DATES.buyerGuides,
    "updated": CONTENT_DATES.merchStoreGuide,
    "readTime": "6 min read",
    "lede": "A company makes high-quality branded merchandise when it can show how the finished item performs in real use and how it checks production against the sample you approved. Compare samples against the same brief, then ask for the material specifications, tolerances, and steps for resolving defects.",
    "download": {
      "href": "/downloads/guides/merchandise-sample-review.txt",
      "label": "Download the sample review checklist",
      "id": "merchandise-sample-review"
    },
    "related": [
      "how-to-choose-branded-merchandise-company",
      "who-can-build-a-company-merch-store",
      "luxury-corporate-gifting"
    ],
    "sourceNote": "The product and decoration questions here develop Chapter 7, “Know what you are putting in their hands,” from Michael’s book. The checklist is a practical review aid, not a laboratory test or product certification.",
    "sections": [
      {
        "heading": "Start with the job the product has to do",
        "paragraphs": [
          "A heavy sweatshirt might be exactly right for one audience and uncomfortable for another. A substantial presentation box might look great at a desk and become a nuisance for someone flying home with a carry-on.",
          "Before judging the sample, write down how it will be used, carried, cleaned, stored, and delivered. This gives the review a purpose. “Feels expensive” is one observation; “comfortable to use every day” may matter much more.",
          "For apparel, review the fit and size range with the people who will wear it. For a bag, think about the actual load. For drinkware, consider how someone opens, drinks from, and cleans the lid. You are evaluating an experience, not just a surface."
        ]
      },
      {
        "heading": "Make materials and construction specific",
        "paragraphs": [
          "Ask for the material specification for the exact item being quoted. Similar-looking products can differ in fabric composition, lining, hardware, stitching, and finish. If something in the proposal is described as leather, recycled material, or a particular metal, ask what that description covers.",
          "Fabric weight can be useful, but it is not a complete quality score. Construction, fit, consistency, and suitability for the intended conditions still need attention.",
          "Use the table as a starting point for a sample conversation. The appropriate checks and tolerances should be agreed with the supplier for the actual product."
        ],
        "table": {
          "caption": "What to examine on the sample",
          "headers": [
            "Product",
            "Look beyond the photograph",
            "Ask the supplier"
          ],
          "rows": [
            [
              "Apparel",
              "Fit, seams, fabric feel, shape, and care instructions",
              "Can we see fit samples and the expected result after care as instructed?"
            ],
            [
              "Bags",
              "Straps, attachment points, zippers, lining, and comfort with a realistic load",
              "What use and load was this construction designed for?"
            ],
            [
              "Drinkware",
              "Lid operation, closure, rim, finish, cleaning, and actual capacity",
              "What evidence supports the specific performance claims?"
            ],
            [
              "Presentation packaging",
              "Fit, protection, opening experience, and packed dimensions",
              "Can we review a complete packed sample for the planned delivery method?"
            ]
          ]
        }
      },
      {
        "heading": "See how quality decisions show up in a real project",
        "paragraphs": [
          "Harper+Scott’s Sephora gift-with-purchase project involved accessory design, material choices, custom manufacturing, testing, and quality control. I co-founded Harper+Scott.",
          "If you’re comparing bags or other sewn goods, check the hardware, lining, seams, and fit around the items the product needs to carry. Ask who checks the production run against the approved sample and what happens when a unit falls outside the agreed specification."
        ],
        "links": [{
          "label": "Read the Sephora gift-with-purchase case study",
          "href": "https://www.harperandscott.com/case-studies/sephora"
        }]
      },
      {
        "heading": "Judge the decoration on the actual item",
        "paragraphs": [
          "Embroidery, printing, transfers, engraving, and debossing produce different results. There is no single method that makes every product better. The artwork, substrate, placement, quantity, and desired finish all matter.",
          "Look at the logo at its actual size. Check small lettering, spacing, edges, texture, and how the material behaves around the design. A method that works on a structured hat may need a different approach on a light garment.",
          "Ask the decorator to confirm the chosen method on the exact product and color. A digital mockup is useful for discussing a design. It cannot show every production characteristic or guarantee a color match across fabric, thread, ink, and packaging.",
          "Write down the approved logo file, dimensions, placement, color references, and decoration method. “Same as the sample” becomes much more useful when the sample has a version and approval date."
        ]
      },
      {
        "heading": "Understand what each approval proves",
        "paragraphs": [
          "A stock sample lets you inspect the undecorated item. An artwork proof lets you review the design information. A decorated pre-production sample gives you a closer view of the proposed finished result. None of them alone guarantees that every production unit will be identical.",
          "Ask which sample you are reviewing, what remains unverified, and what will be checked during the run. If the schedule cannot accommodate a physical sample, the buyer should understand what evidence is available and what uncertainty remains before approving.",
          "Keep an approved reference and a written record of any accepted variation. Ask the responsible team to define an inspection plan that suits the order rather than inventing an arbitrary pass rate."
        ]
      },
      {
        "heading": "Check claims before repeating them",
        "paragraphs": [
          "Words such as leakproof, dishwasher safe, recycled, and a stated insulation time are claims about a specific item. Request the supporting information before putting them in a presentation or on a recipient card.",
          "Where food contact, electrical components, or children’s use are involved, tell the supplier the intended audience and destination early. Have the appropriate product safety specialist review the finished item and relevant documentation. A hands-on sample review is not a substitute for that work.",
          "For a material claim, be clear about which component it describes. A recycled lining does not establish the composition of the shell, trim, packaging, or the entire product. Precise language helps the buyer explain the choice accurately."
        ]
      },
      {
        "heading": "Inspect the complete delivered experience",
        "paragraphs": [
          "Review a packed sample, including inserts, labels, protective materials, and the outer shipper. Check whether the item arrives ready to give and whether the recipient can open and use it without unnecessary effort.",
          "Confirm the plan for names, sizes, colors, and kit contents. An excellent product sent in the wrong size or with another person’s name still creates a poor experience.",
          "Agree what happens when an item is damaged, missing, or inconsistent with the approval. Know who records the issue, who decides the remedy, and how the recipient is kept informed. Quality includes what happens after delivery."
        ]
      },
      {
        "heading": "How to review a pre-production sample",
        "anchor": "production-sample-review",
        "paragraphs": [
          "Review the decorated sample alongside the written specifications and approved artwork. Put finalists next to each other and try them the way the recipient will. Write down what you observed, what the supplier can verify, and what still needs a decision.",
          "For a golf outing, try on the hats and compare comfort and fit for a full round. Then look at the actual embroidery. If the lighter hat feels better and the small lettering loses definition, ask the decorator to propose a simpler design and show it on that hat before you approve the run."
        ],
        "bullets": [
          "Check the product in use. Wear the apparel, fill the bag with its intended load, or use the drinkware as the recipient will. Record the exact material, color, size, and sample version.",
          "Check the artwork and decoration. Compare the logo version, placement, imprint dimensions, and finish with the approved proof. Ask the supplier to confirm how closely the production run will match.",
          "Record the decision. Mark each open issue as approved, revise, or pending. Give revisions an owner and due date. Save a dated photo and the retained sample as the production reference."
        ],
        "links": [
          { "label": "Get the sample review checklist", "href": "/downloads/guides/merchandise-sample-review.txt" },
          { "label": "See Chapter 7 in the book’s table of contents", "href": "/book#chapter-7" }
        ]
      }
    ]
  },
  {
    "slug": "luxury-corporate-gifting",
    "title": "Luxury Corporate Gifting: Materials, Design, Packaging, and Execution",
    "description": "Michael Scott Cohen’s guide to thoughtful luxury corporate gifts: recipient fit, subtle branding, material choices, packaging, personalization, and delivery.",
    "eyebrow": "Branded merchandise · Gifting guide",
    "published": "2026-11-03",
    "readTime": "6 min read",
    "lede": "A luxury corporate gift should feel considered from the first interaction through repeated use. Start with the recipient, decide what is worth making exceptional, and carry that decision through the product, presentation, and delivery.",
    "download": {
      "href": "/downloads/guides/luxury-gift-brief.txt",
      "label": "Download the luxury gift brief",
      "id": "luxury-gift-brief"
    },
    "related": [
      "what-makes-branded-merchandise-high-quality",
      "how-to-choose-branded-merchandise-company"
    ],
    "sourceNote": "This guide applies the audience, product, pricing, and packaging principles in Michael’s book to premium gifting. Scenarios are illustrative and do not describe confidential client programs.",
    "sections": [
      {
        "heading": "Define what luxury means to this recipient",
        "paragraphs": [
          "“Luxury” can mean an established retail brand, an unusual material, excellent craftsmanship, a personal detail, or simply a useful item that is much better than the recipient would normally buy. These are different briefs.",
          "Ask what the person is likely to keep and use. Consider the occasion, travel plans, preferences, and anything that would make the gift inconvenient. Check the recipient organization’s gift policy before choosing an expensive item.",
          "An executive retreat, an employee milestone, and a thank-you to a long-standing client should not automatically produce the same recommendation. The relationship and the moment should be visible in the choice."
        ]
      },
      {
        "heading": "Choose one strong idea",
        "paragraphs": [
          "A larger budget does not require a larger collection of objects. A coherent gift can be one well-chosen product with excellent presentation. Adding items without a clear role can dilute the idea and make packing, shipping, and storage harder.",
          "Start with a simple sentence: “This gift is for this person, at this moment, because…” If the explanation could fit every recipient on your list, make the brief more specific.",
          "Choose between a retail product, an elevated stocked item, and a fully custom product deliberately. Each can work. The right choice depends on the desired experience, available quantity, approval time, and delivery date."
        ],
        "table": {
          "caption": "Three ways to approach a premium gift",
          "headers": [
            "Approach",
            "What can make it work",
            "What still needs checking"
          ],
          "rows": [
            [
              "Recognizable retail product",
              "Familiar design, reputation, and recipient recognition",
              "Exact item, availability, permitted decoration, packaging, and recipient fit"
            ],
            [
              "Thoughtfully decorated stock product",
              "A well-made base item with a considered finish and personal detail",
              "Physical sample, decoration quality, color, and consistency"
            ],
            [
              "Custom-developed product",
              "An original object designed around the occasion or brand",
              "Development time, minimums, prototypes, production approval, and inspection"
            ]
          ]
        }
      },
      {
        "heading": "Let branding earn its place",
        "paragraphs": [
          "The logo does not need to dominate every surface. Compare an obvious mark with a smaller placement, a tonal treatment, an interior label, or branding on the packaging. Judge them on the actual product.",
          "Subtle decoration is not automatically better. Sometimes a visible mark is part of the object’s appeal or the community it represents. The question is whether the recipient would choose to use the finished item.",
          "Check the finish at full size. Tiny type can lose clarity. A large decoration can change the feel of a fabric. Ask the designer and decorator to show how the proposed treatment will work, not just how it looks on a screen."
        ]
      },
      {
        "heading": "Spend on details the recipient experiences",
        "paragraphs": [
          "Focus the budget on the parts someone will touch and use: the closure, handle, lining, edge finish, fabric, fit, or weight. Explain which detail improves the experience before paying more for it.",
          "Handle samples side by side. Open the zipper. Try the lid. Put something in the bag. Follow the care instructions where appropriate. A material description or retail brand name should start the conversation, not end the review.",
          "Agree which attributes are essential and which are preferences. If the deadline becomes tight, this makes it easier to simplify the program without losing the reason for the gift."
        ]
      },
      {
        "heading": "Make packaging useful as well as attractive",
        "paragraphs": [
          "Packaging should protect the item, make the opening experience clear, and fit the way it will be handed over or shipped. Consider what the recipient will carry away and what they will throw away.",
          "A rigid box might suit a hand-delivered gift. A travel-friendly bag or smaller protective package may suit an event where everyone is flying home. Neither format is inherently more thoughtful; the situation decides.",
          "Review the entire packed unit. Check the insert, fit, card, protection, outer shipper, dimensions, and assembly steps. Ask for a delivery test appropriate to the proposed shipping method before the full run where practical.",
          "Include packaging and assembly in the total budget from the beginning. A low product price with expensive, labor-intensive packing is still an expensive program."
        ]
      },
      {
        "heading": "Personalization needs an accuracy plan",
        "paragraphs": [
          "A personal detail can make a gift feel specific. A misspelled name can undo that effort immediately.",
          "Decide what information is needed, who supplies it, who approves it, and the last date for changes. Confirm spelling, punctuation, capitalization, and any non-English characters using a proof that shows the real treatment.",
          "Limit recipient information to what the team needs for the agreed work. Confirm who handles it and how it is shared. Keep the approval list separate from the creative presentation so a revision to one does not silently change the other.",
          "Plan for late additions and corrections. Ask whether a replacement can match the original run and what the additional cost and timing would be."
        ]
      },
      {
        "heading": "Protect the moment with a realistic delivery plan",
        "paragraphs": [
          "Work backward from the date the gift must reach the person. Include artwork, personalization approval, sampling, production, packing, and delivery. If international destinations are involved, ask the responsible logistics team to confirm the actual shipping requirements and expected charges.",
          "Make substitutions an explicit decision. If the custom option cannot be produced responsibly within the available time, a simpler item delivered well can serve the occasion better.",
          "For example, imagine a retreat where recipients have limited luggage space. A compact, useful product with a personal card may be more appropriate than a large multi-item box. That is an illustrative brief, not a claim about a past client project.",
          "Use the downloadable gift brief to make the decisions together. The finished program should make it easy to explain who the gift is for, why it belongs, and how it will arrive exactly as approved."
        ]
      }
    ]
  }
];
