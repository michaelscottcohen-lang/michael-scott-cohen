"use client";

import {useEffect, useRef, useState} from "react";
import s from "./tools.module.css";

const offers = {
  "start-with-500": {
    id: "10311280", uid: "e24b9de898",
    title: "How I’d get that first booking",
    copy: "I’ll send you the two calls I’d make, the proposal I’d put in front of the buyer and the math that would make me turn down the next job.",
    button: "Send me the $500 lessons",
  },
  "first-ten-customers": {
    id: "10311284", uid: "97c32412a5",
    title: "What I’d say on those first calls",
    copy: "I’ll show you how I’d find the person who writes the check, ask for an introduction and pitch a first order small enough to try.",
    button: "Send me the customer lessons",
  },
};

export default function Lessons({slug}: {slug: string}){
  if (slug !== "start-with-500" && slug !== "first-ten-customers") return null;
  return <Offer key={slug} offer={offers[slug]}/>;
}

function Offer({offer}: {offer: typeof offers[keyof typeof offers]}){
  const host = useRef<HTMLDivElement>(null);
  const fallback = useRef<HTMLFormElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(()=>{
    const parent=host.current;
    if (!parent) return;
    const target=document.createElement("div");
    const script=document.createElement("script");
    script.async=true;
    script.dataset.uid=offer.uid;
    script.src="https://michael-scott-cohen.kit.com/"+offer.uid+"/index.js";
    const watch=new MutationObserver(()=>{
      const input=fallback.current?.elements.namedItem("email_address");
      if (input instanceof HTMLInputElement && (input.value || document.activeElement===input)) return;
      if (target.querySelector('form input[name="email_address"]') && target.querySelector("form button")){
        setReady(true);
        watch.disconnect();
      }
    });
    watch.observe(target,{childList:true,subtree:true});
    parent.appendChild(target);
    target.appendChild(script);
    return ()=>{watch.disconnect();target.remove()};
  },[offer.uid]);

  return <section id="lessons" className={s.lessons} aria-labelledby="lesson-title">
    <p className={s.label}>The Operator’s Note &nbsp; / &nbsp; Founder Series</p>
    <h2 id="lesson-title">{offer.title}</h2>
    <p>{offer.copy}</p>
    <p className={s.terms}>Confirm your email for three free lessons over five days and The Operator’s Note on Sundays. Unsubscribe anytime. You can use the tool without signing up.</p>
    <div ref={host} hidden={!ready}/>
    {!ready && <form ref={fallback} method="post" action={"https://app.kit.com/forms/"+offer.id+"/subscriptions"}>
      <label htmlFor="founder-email">Email address</label>
      <input id="founder-email" type="email" name="email_address" autoComplete="email" placeholder="you@example.com" required/>
      <button type="submit">{offer.button}</button>
    </form>}
    <p className={s.fine}>Look for an email from Michael Scott Cohen. Check Promotions or spam if you miss it. Other newsletter recommendations are optional.</p>
  </section>;
}
