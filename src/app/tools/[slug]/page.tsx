import Link from "next/link";
import {notFound} from "next/navigation";
import SiteNav from "@/components/site-nav";
import SignupForm from "@/components/signup-form";
import StructuredData from "@/components/structured-data";
import {tools} from "@/lib/tools";
import {SITE_URL,DEFAULT_SOCIAL_IMAGE} from "@/lib/site";
import Lessons from "../lessons";
import Exercise from "../exercise";
import s from "../tools.module.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>tools.map(({slug})=>({slug}));
async function get(p:Props){const {slug}=await p.params;return tools.find(t=>t.slug===slug)??notFound()}
export async function generateMetadata(p:Props){const t=await get(p),url="/tools/"+t.slug;return {title:t.title,description:t.summary,alternates:{canonical:url},openGraph:{title:t.title,description:t.summary,url:SITE_URL+url,images:[DEFAULT_SOCIAL_IMAGE]}}}
export default async function Page(p:Props){const t=await get(p),next=tools.find(x=>x.slug===t.next)!;return <><SiteNav/><StructuredData data={{"@context":"https://schema.org","@type":"WebPage",name:t.title,description:t.summary,url:SITE_URL+"/tools/"+t.slug,author:{"@id":SITE_URL+"/#person"}}}/>
<main className={s.page}><Link href="/tools">← All founder tools</Link><p className={s.label}>Michael Scott Cohen &nbsp; / &nbsp; {t.stage}</p><h1>{t.title}</h1><p className={s.lede}>{t.example}</p>{(t.slug==="start-with-500"||t.slug==="first-ten-customers")&&<p><Link href="#lessons">Get the three email lessons →</Link></p>}
<div className={s.split}><div><h2>What I’d do</h2><ol>{t.steps.map(x=><li key={x}>{x}</li>)}</ol>
{t.slug==="first-ten-customers"&&<><Link href="/insights/how-to-find-your-first-ten-customers">Read the full guide</Link><p><a href="/downloads/guides/first-ten-customers.txt" download>Download the blank worksheet</a></p></>}
{t.slug==="ready-to-sell"&&<p>This exercise helps you spot work to delegate. It cannot determine a company’s value or whether you should sell.</p>}<Lessons slug={t.slug}/></div><Exercise tool={t}/></div>
<div className={s.end}><Link href={"/tools/"+next.slug}>Next up · {next.title} →</Link><h2>The Operator’s Note</h2><p>Get one note every Sunday on building and running a business. Free. Unsubscribe anytime.</p><SignupForm id={t.slug} label="Get the Sunday note"/></div></main></>}
