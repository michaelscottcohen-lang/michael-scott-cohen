"use client";
import {useState} from "react";
import {scenario,type Tool} from "@/lib/tools";
import s from "./tools.module.css";
export default function Exercise({tool:t}:{tool:Tool}){
 const cash=t.slug==="start-with-500",buyers=t.slug==="first-ten-customers";
 const labels=cash?["Paid directly to supplier ($)","Fee paid to you ($)","Your costs including travel ($)","Your hours including sales","Starting cash ($)"]:["Tasks per week","Current minutes per task","Trial minutes per task before review","Review and correction minutes per task","One-time setup hours"];
 const initial=cash?["2400","600","50","10","500"]:["50","12","3","4","5"];
 const [values,set]=useState(initial),[yes,check]=useState<number[]>([]),[names,write]=useState<string[]>(Array(10).fill("")),[note,edit]=useState("");
 const output=scenario(t.slug,values),gap=t.questions?.findIndex((_,i)=>!yes.includes(i)),advice=t.advice?.[gap===-1?t.questions!.length:gap??0];
 const lines=buyers?names.map((v,i)=>(i+1)+". "+v):t.questions?[...t.questions.map((x,i)=>(yes.includes(i)?"Done · ":"Open · ")+x),"Next step",advice]:[...labels.map((x,i)=>x+"   "+values[i]),...(output??[]).map(r=>r.join("   "))];
 function save(){const url=URL.createObjectURL(new Blob([[t.title,"Michael Scott Cohen","",...lines,"",note].join("\n")],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=t.slug+".txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <section className={s.panel}><h2>{buyers?"Your first ten calls":t.questions?"What can you show today?":"Try your numbers"}</h2>
 {buyers?<><p>For each prospect, write a name, a reason to call and a next step. Initials are fine.</p>{names.map((x,i)=><label key={i}>Prospect {i+1}<input value={x} autoComplete="off" placeholder={i===0?"A. · new driver launch · call Tuesday":""} onChange={e=>write(names.map((n,j)=>i===j?e.target.value:n))}/></label>)}<p>{names.filter(n=>n.trim()).length} of 10 calls planned</p></>:t.questions?<>{t.questions.map((x,i)=><label key={x} className={s.check}><input type="checkbox" checked={yes.includes(i)} onChange={e=>check(e.target.checked?[...yes,i]:yes.filter(j=>j!==i))}/>{x}</label>)}<div className={s.answer} aria-live="polite"><b>What I’d do next</b><p>{advice}</p></div></>:<>
 {labels.map((x,i)=><label key={x}>{x}<input inputMode="decimal" value={values[i]} autoComplete="off" onChange={e=>set(values.map((v,j)=>j===i?e.target.value:v))}/></label>)}
 <div className={s.answer} aria-live="polite">{output?output.map(([x,y])=><p key={x}>{x}<strong>{y}</strong></p>):<p>Use nonnegative numbers with up to two decimals. {cash?"Hours must be positive.":"Enter a positive whole number of tasks."}</p>}</div>
 <p>{cash?"Try doubling your hours. The fee stays the same. What happens to your hourly earnings?":"A negative number means the trial took more time. Check the quality of the work before expanding it."}</p><button onClick={()=>set(initial)}>Restore example numbers</button></>}
 <label>What will you do this week?<textarea rows={2} value={note} onChange={e=>edit(e.target.value)}/></label>
 <button className={s.save} disabled={!buyers&&!t.questions&&!output} onClick={save}>Download my notes (.txt)</button>
 <p className={s.fine}>Your answers stay in this tab. Download a copy before leaving or refreshing. Keep sensitive details out of your notes.</p></section>
}
