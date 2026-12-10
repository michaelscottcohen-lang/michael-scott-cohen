"use client";
import {useEffect,useRef,useState} from "react";
import styles from "./resources.module.css";

export default function ReaderForm(){
  const host=useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const parent=host.current;
    if(!parent)return;
    const target=document.createElement("div");
    const script=document.createElement("script");
    script.async=true;
    script.dataset.uid="9537d5ba4d";
    script.src="https://michael-scott-cohen.kit.com/9537d5ba4d/index.js?v=20261209";
    // An older cached Kit embed can have a button but no address field.
    // Keep the standard form until Kit has supplied a usable replacement.
    const watch=new MutationObserver(()=>{
      if (target.querySelector('form input[name="email_address"]') && target.querySelector("form button")) {
        setReady(true);
        watch.disconnect();
      }
    });
    watch.observe(target,{childList:true,subtree:true});
    parent.appendChild(target);
    target.appendChild(script);
    return ()=>{watch.disconnect();target.remove()};
  },[]);
  return <section className={styles.offer} id="calculator" aria-labelledby="offer-title">
    <p className={styles.eyebrow}>Free merch pricing calculator</p>
    <h2 id="offer-title">Can you take 10% off?</h2>
    <p>On the tote order in my example, that discount costs you almost 28% of your gross profit. Try your own numbers before you call the buyer back.</p>
    <p className={styles.terms}>Get my free merch pricing calculator and three short emails on quoting an order. I’ll also send you The Operator’s Note on Sundays. Unsubscribe anytime. The original book downloads are still free without signup.</p>
    <div ref={host} hidden={!ready}/>
    {!ready&&<form className={styles.direct} action="https://app.kit.com/forms/10310135/subscriptions" method="post">
      <label htmlFor="reader-address">Email address</label>
      <input id="reader-address" type="email" name="email_address" required autoComplete="email" placeholder="you@example.com" />
      <button type="submit">Send me the calculator</button>
    </form>}
    <p className={styles.terms}>After signing up, look for “Your merch pricing calculator” and confirm your email. Check Promotions or spam if it’s missing. Any other newsletter recommendations are optional. Save your original email to reopen the calculator.</p>
  </section>;
}
