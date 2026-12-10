import StructuredData from "@/components/structured-data";
import { SITE_URL } from "@/lib/site";

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return <><StructuredData data={{
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${SITE_URL}/book#book`,
    name: "So You Want to Sell Branded Merch",
    alternativeHeadline: "A Salesperson's Guide to Winning Clients and Growing Accounts",
    url: `${SITE_URL}/book`,
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Michael Scott Cohen", url: `${SITE_URL}/` },
    image: `${SITE_URL}/images/book/cover.webp`,
    inLanguage: "en",
    bookFormat: "https://schema.org/Paperback",
    numberOfPages: 158,
  }} />{children}</>;
}
