"use client";
import Link from "next/link";
import {useState} from "react";
import {example,compare,buyerNote,money,type Inputs,type Choice} from "@/lib/quote";
import s from "./calculator.module.css";
const pct=(x:number|null)=>x===null?"—":(100*x).toFixed(1)+"%";
const labels:Record<keyof Inputs,string>={quantity:"Quantity",product:"Product per unit ($)",decoration:"Printing per unit ($)",packing:"Removable packing per unit ($)",setup:"Setup total ($)",freight:"Freight total ($)",other:"Other direct costs ($)",margin:"Target margin (%)",discount:"Requested discount (%)"};
const start={...example,discount:"10"};
export default function Calculator(){
 const [v,set]=useState<Inputs>(start),[item,describe]=useState("printed totes"),[choice,choose]=useState<Choice>("profit"),[msg,status]=useState("");
 const r=compare(v),note=buyerNote(v,item,choice);
 return <main className={s.wrap} onChange={()=>status("")}>
 <div className={s.internal}>
 <p className={s.kicker}>Michael Scott Cohen &nbsp; / &nbsp; Chapter 10</p><h1>What do you keep?</h1>
 <p>The buyer wants 10% off. If their team will unwrap all 250 totes at the hotel, ask what happens if you ship them in bulk. Compare the options below, then try your own order.</p>
 <div className={s.grid}><section><h2>Your order</h2><div className={s.fields}>
 {(Object.keys(labels) as (keyof Inputs)[]).map(k=><label key={k}>{labels[k]}<input inputMode={k==="quantity"?"numeric":"decimal"} autoComplete="off" value={v[k]} onChange={e=>set({...v,[k]:e.target.value})}/></label>)}
 </div><button onClick={()=>{set(start);describe("printed totes");choose("profit");status("")}}>Reset tote example</button>
 <p className={s.note}>Put unavoidable packing in other direct costs. The discount applies only to the original order. Both bulk quotes assume the supplier removes the packing charge and freight stays the same. Confirm both before quoting.</p></section>
 <section className={s.result} aria-live="polite"><p className={s.kicker}>Internal figures · Before tax</p>
 {"error" in r?<p>{r.error}</p>:<>
 <h2>{money(r.base.unit)} each</h2><p>Original unit price · {money(r.base.cost)} total direct cost</p>
 <table><thead><tr><th scope="col">Offer</th><th scope="col">Buyer pays</th><th scope="col">Gross profit</th></tr></thead><tbody>
 {Object.values(r.offers).map(o=><tr key={o.name}><th scope="row">{o.name}</th><td>{money(o.total)}<small>{o.total%Number(v.quantity)===0?money(o.total/Number(v.quantity))+" each":"Order total"}</small></td><td>{money(o.profit)}<small>{pct(o.margin)} margin</small></td></tr>)}
 </tbody></table>
 <p>The discount costs you {money(r.base.loss)}{r.base.cut!==null?" ("+pct(r.base.cut)+" of your gross profit)":""}.</p>
 {r.saved>0?<><p className={s.impact}>Bulk packing can save the buyer {money(r.saved)} while you keep {money(r.base.profit)} in gross profit.</p><p>Keeping the target margin instead gives the buyer another {money(r.offers.profit.total-r.offers.margin.total)}.</p></>:<p>There is no removable packing cost in this order.</p>}
 {r.base.after<0&&<strong>The discounted order loses money before overhead.</strong>}
 <p className={s.note}>Unit prices round up to the next cent when needed to meet the target. The discount rounds once on the order total.</p></>}</section></div>
 <section className={s.reply}><h2>What I’d send the buyer</h2><p>Check the description, supplier pricing and terms. Copy and print include only the message below. Turn off browser headers and footers when printing.</p>
 <label>Describe the items<input value={item} maxLength={120} autoComplete="off" onChange={e=>describe(e.target.value)}/></label>
 <label>What should the buyer see?<select value={choice} onChange={e=>choose(e.target.value as Choice)}>
 <option value="profit">Original and bulk at the same profit</option><option value="margin">Original and bulk at target margin</option><option value="discount">Original and discounted</option><option value="original">Original only</option></select></label>
 {note?<><p className={s.message}>{note}</p>{r.offers&&r.offers[choice].profit<0&&<strong>This offer is below your cost. Check it before sharing.</strong>}</>:<p>Enter an item description and a valid order. For bulk quotes, include removable packing and a positive bulk price. Otherwise choose a different offer.</p>}
 <div className={s.actions}><button disabled={!note} onClick={async()=>{try{await navigator.clipboard.writeText(note);status("Buyer message copied.")}catch{status("Select the message above and copy it manually.")}}}>Copy buyer message</button><button disabled={!note} onClick={()=>window.print()}>Print buyer message / PDF</button><button disabled={"error" in r} onClick={()=>{if(!(r.offers))return;const data=["INTERNAL · Includes costs and gross profit",...Object.entries(v).map(([k,x])=>labels[k as keyof Inputs]+"  "+x),...Object.values(r.offers).map(o=>o.name+"   Total "+money(o.total)+"   Gross profit "+money(o.profit)+"   Margin "+pct(o.margin))].join("\n");const url=URL.createObjectURL(new Blob([data],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.download="internal-order-costs.txt";a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}}>Save internal costs (.txt)</button></div><p role="status">{msg}</p></section>
 <p className={s.note}>Your entries stay in this tab and reset on reload. Keep the original email to reopen the calculator.</p><div className={s.actions}><Link href="/book-resources">Book resources</Link><Link href="/tools">All founder tools</Link></div></div>
 <div className={s.print}>{note}</div></main>
}
