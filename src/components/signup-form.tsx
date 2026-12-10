"use client";
import {track} from "@vercel/analytics";

// Kit hosts the signup and handles consent. An outbound click is not a confirmed signup.
export default function SignupForm({id,label="Get the Sunday note",variant="inline"}:{id:string,label?:string,variant?:"inline"|"button"}){
 const query=new URLSearchParams({utm_source:"michaelscottcohen.com",utm_medium:"website",utm_campaign:"sunday_note",utm_content:id});
 return <div className={"kit-link "+variant}><a href={"https://michael-scott-cohen.kit.com/?"+query.toString()} onClick={()=>track("newsletter_signup_click",{placement:id})}>{label} →</a>
 <small>Enter your email on Kit.</small></div>;
}
