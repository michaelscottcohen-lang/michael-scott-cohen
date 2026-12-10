import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import { BOOK_AMAZON_URL } from "@/lib/book";
import styles from "../book.module.css";

export const metadata: Metadata = { title: "Book updates", robots: { index: false, follow: false }, alternates: { canonical: "/book/thanks" } };

export default function BookThanksPage() {
  return <div className={styles.bookPage}><SiteNav /><main className={styles.thanks}><p className={styles.eyebrow}>So You Want to Sell Branded Merch</p><h1>Thanks for being here.</h1><p>If you arrived from your confirmation email, Kit has recorded your confirmation. You&apos;ll receive book updates and The Operator&apos;s Note.</p><p>The book is available now in paperback and Kindle on Amazon. Signing up for updates does not purchase or reserve a copy.</p><p>Michael Scott Cohen</p><a className={styles.primaryLink} href={BOOK_AMAZON_URL}>Buy on Amazon <span aria-hidden="true">→</span></a><p><Link className={styles.textLink} href="/book">Back to the book <span aria-hidden="true">→</span></Link></p></main></div>;
}
