import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import BookInterestForm from "@/components/book-interest-form";
import { SITE_URL } from "@/lib/site";
import { BOOK_AMAZON_URL, BOOK_KINDLE_URL } from "@/lib/book";
import { additionalContents, chapterGroups } from "@/lib/book-contents";
import styles from "./book.module.css";

const title = "So You Want to Sell Branded Merch";
const description = "Explore all 21 chapters of Michael Scott Cohen’s branded merchandise sales book, from finding clients and reviewing samples to pricing and growing accounts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/book" },
  openGraph: { title, description, url: `${SITE_URL}/book`, type: "website", images: [{ url: `${SITE_URL}/images/book/cover.webp`, width: 1008, height: 1440, alt: `${title} by Michael Scott Cohen` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/images/book/cover.webp`] },
};

export default async function BookPage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const { interest } = await searchParams;
  return (
    <div className={styles.bookPage}>
      <SiteNav />
      <main id="book-main">
        <section className={styles.hero} aria-labelledby="book-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Available now · A book by Michael Scott Cohen</p>
            <h1 id="book-title">So You Want to Sell <em>Branded Merch</em></h1>
            <p className={styles.subtitle}>A Salesperson&apos;s Guide to Winning Clients and Growing Accounts</p>
            <p className={styles.intro}>There&apos;s a lot of business out there. This book is about getting in front of the right people, asking better questions and delivering when they count on you.</p>
            <a className={styles.primaryLink} href={BOOK_AMAZON_URL}>Buy paperback on Amazon <span aria-hidden="true">→</span></a>
            <p className={styles.resourceLink}><a className={styles.textLink} href={BOOK_KINDLE_URL}>Buy the Kindle edition <span aria-hidden="true">→</span></a></p>
            <p className={styles.resourceLink}><a className={styles.textLink} href="#contents">Browse the table of contents <span aria-hidden="true">↓</span></a></p>
            <p className={styles.resourceLink}><Link className={styles.textLink} href="/book-resources#calculator">Try the free merch pricing calculator →</Link></p>
            <p className={styles.resourceLink}><Link className={styles.textLink} href="/book-resources">Get the free worksheets and AI prompts <span aria-hidden="true">→</span></Link></p>
            <p className={styles.releaseNote}>Available now in paperback and Kindle. Order directly on Amazon.</p>
            <div className={styles.authorLine}><strong>Michael Scott Cohen</strong><span>Co-founder of Harper+Scott</span></div>
          </div>
          <figure className={styles.bookStage}>
            <div className={styles.cover}><Image src="/images/book/cover.webp" alt="Cover of So You Want to Sell Branded Merch by Michael Scott Cohen" width={1008} height={1440} sizes="(max-width: 760px) 70vw, 370px" priority /></div>
            <figcaption>Full-color paperback · 7 × 10 inches · 158 pages</figcaption>
          </figure>
        </section>

        <div className={styles.numbers} aria-label="Inside the book">
          <p><strong>21</strong><span>chapters grounded<br />in the work</span></p>
          <p><strong>16</strong><span>worksheets to<br />put it into practice</span></p>
          <p><strong>20</strong><span>AI prompts to adapt<br />to your day</span></p>
        </div>

        <section id="book-updates" className={styles.signupSection} aria-labelledby="updates-heading">
          <div>
            <p className={styles.eyebrow}>Get your copy</p>
            <h2 id="updates-heading">The book is here.<br /><em>Put it to work.</em></h2>
            <p>Order your copy on Amazon. For book updates or a team-order inquiry, use the form.</p>
            <a className={styles.primaryLink} href={BOOK_AMAZON_URL}>Buy on Amazon <span aria-hidden="true">→</span></a>
            <p className={styles.small}>The form is for updates and inquiries. Book purchases happen on Amazon.</p>
          </div>
          <BookInterestForm initialInterest={interest === "team" ? "team" : "individual"} />
        </section>

        <section id="contents" className={styles.lessons} aria-labelledby="contents-heading">
          <h2 id="contents-heading">Table of contents</h2>
          <p className={styles.sectionIntro}>21 chapter summaries. Page numbers refer to the paperback edition.</p>
          <div className={styles.chapterGrid}>
            {chapterGroups.map((group) => (
              <section className={styles.chapterGroup} key={group.title}>
                <h3>{group.title}</h3>
                <ol start={group.chapters[0].number}>
                  {group.chapters.map((chapter) => (
                    <li id={`chapter-${chapter.number}`} key={chapter.number}>
                      <div className={styles.chapterTitle}>
                        <h4>{chapter.title}</h4>
                        <span>p. {chapter.page}</span>
                      </div>
                      <p>{chapter.summary}</p>
                      {chapter.guide ? <Link className={styles.textLink} href={chapter.guide.href}>{chapter.guide.label} <span aria-hidden="true">→</span></Link> : null}
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          <details className={styles.additionalContents}>
            <summary>Introduction, worksheets, glossary, and sources</summary>
            <ul>{additionalContents.map((entry) => (
              <li key={entry.title}><span>{entry.title}</span><span>p. {entry.page}</span></li>
            ))}</ul>
          </details>
          <p><Link className={styles.textLink} href="/book-resources#worksheets">Get the free companion workbook <span aria-hidden="true">→</span></Link></p>
        </section>

        <section className={styles.authorNote} aria-labelledby="note-heading">
          <div><p className={styles.eyebrow}>The stories behind the lessons</p><h2 id="note-heading">My first big order?<br /><em>20,000 apples.</em></h2></div>
          <div><p>One of my early projects sent me looking for 20,000 Granny Smith apples. That story is in the book, alongside the everyday work of making calls, following up, understanding the assignment and keeping your word.</p><p>I wanted to put the lessons I&apos;ve learned into something a salesperson could actually use.</p><p className={styles.signature}>Michael Scott Cohen</p></div>
        </section>

        <section className={styles.teamSection} aria-labelledby="team-heading">
          <div><p className={styles.eyebrow}>For sales leaders</p><h2 id="team-heading">Give your team a book<br /><em>they can put to work.</em></h2><p>Welcome a new salesperson. Read a chapter together. Work through an exercise using a real opportunity.</p></div>
          <div className={styles.teamOffer}><p className={styles.eyebrow}>Signed company copies</p><p className={styles.teamPrice}>$24.99 <span>per book · 25 or more</span></p><p>Shipping and applicable tax are additional. Tell me your approximate quantity in the form, and we&apos;ll follow up about availability and ordering for your team.</p><a href="/book?interest=team#book-updates" className={styles.textLink}>Ask about copies for my team <span aria-hidden="true">→</span></a></div>
        </section>
      </main>
      <footer className={styles.footer}><Link href="/">MSC.</Link><span>Michael Scott Cohen</span><Link href="/newsletter">The Operator&apos;s Note <span aria-hidden="true">→</span></Link></footer>
    </div>
  );
}
