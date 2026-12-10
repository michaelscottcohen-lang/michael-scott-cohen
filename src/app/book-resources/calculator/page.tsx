import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hasReaderLink, passName } from "@/lib/reader-access";
import Calculator from "./calculator";
export const metadata = { title: "Merch pricing calculator", robots: { index: false, follow: false } };
export default async function Page() {
  if (!hasReaderLink((await cookies()).get(passName)?.value)) redirect("/book-resources#calculator");
  return <Calculator />;
}
