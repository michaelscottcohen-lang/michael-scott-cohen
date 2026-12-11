import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SignupForm from "@/components/signup-form";
import StructuredData from "@/components/structured-data";
import { DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/site";

const title = "The Operator’s Note";
const description = "Get The Operator’s Note, a free Sunday email from Michael Scott Cohen about finding customers, building companies and deciding when to sell.";

const selectedIssues = [
  {
    title: "I’ve been writing something",
    date: "2026-09-27",
    displayDate: "September 27, 2026",
    summary: "Why I wrote the branded merchandise sales book I would have wanted when I started.",
    href: "https://michael-scott-cohen.kit.com/posts/i-ve-been-writing-something",
  },
  {
    title: "What Barilla is really buying in GOODLES",
    date: "2026-09-06",
    displayDate: "September 6, 2026",
    summary: "What a young food brand built that an established company couldn’t recreate quickly.",
    href: "https://michael-scott-cohen.kit.com/posts/what-barilla-is-really-buying-in-goodles",
  },
  {
    title: "The scorecard no founder-parent can win",
    date: "2026-08-16",
    displayDate: "August 16, 2026",
    summary: "A decision about travel and family that changed how I think about a productive day.",
    href: "https://michael-scott-cohen.kit.com/posts/the-scorecard-no-founder-parent-can-win",
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/newsletter" },
  openGraph: { title, description, url: `${SITE_URL}/newsletter`, type: "website", images: [DEFAULT_SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [DEFAULT_SOCIAL_IMAGE] },
};

export default function NewsletterPage() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${SITE_URL}/newsletter#page`,
        url: `${SITE_URL}/newsletter`,
        name: title,
        description,
        author: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      }} />
      <main className="content-page newsletter-page">
        <section className="content-shell content-hero newsletter-hero">
          <p className="content-kicker">The Operator’s Note</p>
          <h1>What I’d do on Monday.</h1>
          <p className="content-deck">I’m Michael Scott Cohen. I co-founded Harper+Scott and Local Weather. Every Sunday I write about a decision you’ll face building a business, from who to call for your first order to what to do when someone wants to buy the company.</p>
          <SignupForm id="newsletter-page-email" variant="button" label="Get the next note" />
          <p className="form-note">Free every Sunday. Unsubscribe anytime.</p>
        </section>
        <section className="content-shell content-note">
          <h2>When a buyer’s requests start filling your week</h2>
          <p>Before BDA acquired Harper+Scott, I let its CEO talk to some of our clients. Here’s what I wanted to learn from those conversations and how I’d protect the work my team still had to deliver.</p>
          <Link className="text-link" href="/insights/how-to-keep-running-your-business-while-selling-it">Read the guide and get the weekly checklist <span aria-hidden="true">→</span></Link>
        </section>
        <section className="content-shell content-note">
          <p><Link className="text-link" href="/tools">Explore the free founder tools →</Link></p><h2>Who would you call first?</h2>
          <p>Say you want to put demo clubs in golf simulators. You could spend a month getting ten simulator owners on board and still have zero customers. In this version of the business, the golf brand pays. I’d call the person who runs demos for that brand first.</p>
          <Link className="text-link" href="/insights/how-to-find-your-first-ten-customers">Read the example and get my first ten customers worksheet <span aria-hidden="true">→</span></Link>
        </section>
        <section id="selected-issues" className="content-shell content-note newsletter-issues" aria-labelledby="selected-issues-heading">
          <h2 id="selected-issues-heading">Selected Issues</h2>
          <ul>
            {selectedIssues.map((issue) => (
              <li key={issue.href}>
                <time dateTime={issue.date}>{issue.displayDate}</time>
                <h3><a className="text-link" href={issue.href}>{issue.title} <span aria-hidden="true">↗</span></a></h3>
                <p>{issue.summary}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="content-shell content-note">
          <h2>More from Michael</h2>
          <Link className="text-link" href="/insights">Browse the articles and free guides <span aria-hidden="true">→</span></Link>
        </section>
      </main>
    </>
  );
}
