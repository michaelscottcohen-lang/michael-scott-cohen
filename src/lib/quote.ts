// Prices are rounded to cents. The target applies to the full order before tax.
export const example = { quantity:"250", product:"4.80", decoration:"1.60", packing:"0.48", setup:"80", freight:"200", other:"0", margin:"36", discount:"0" };
export type Inputs = typeof example;
export function price(v:Inputs) {
  const q = Number(v.quantity);
  if (!/^\d+$/.test(v.quantity) || q < 1 || q > 1000000) return { error:"Enter a whole quantity between 1 and 1,000,000." } as const;
  if (Object.values(v).some(x=>!/^\d{0,8}(?:\.\d{0,2})?$/.test(x) || !Number.isFinite(parseFloat(x))))
    return { error:"Use nonnegative numbers with up to two decimal places. Enter zero for unused costs." } as const;
  const cents=(s:string)=>Math.round(Number(s)*100);
  const m=cents(v.margin), d=cents(v.discount);
  if (m>=10000 || d>10000) return {error:"Margin must be below 100%. Discount can be up to 100%."} as const;
  const cost=q*(cents(v.product)+cents(v.decoration)+cents(v.packing))+cents(v.setup)+cents(v.freight)+cents(v.other);
  if (!cost || cost>10000000000) return {error:"Enter total costs above zero and no higher than $100 million."} as const;
  const unit=Math.ceil(cost*10000/((10000-m)*q));
  const total=unit*q;
  if(total>900000000000) return {error:"This quote is too large. Check your costs and margin."} as const;
  const net=Math.round(total*(10000-d)/10000);
  const profit=total-cost, after=net-cost;
  return {unit,total,cost,net,profit,after,margin:profit/total,discountMargin:net?after/net:null,loss:total-net,cut:profit?(total-net)/profit:null};
}

export function compare(v:Inputs){
  const base=price(v);
  if(base.error)return {error:base.error};
  const saved=Number(v.quantity)*Math.round(Number(v.packing)*100);
  const cost=base.cost-saved;
  const q=Number(v.quantity);
  const target=cost===0?0:Math.ceil(cost*10000/((10000-Math.round(Number(v.margin)*100))*q))*q;
  const offer=(name:string,total:number,direct:number)=>({name,total,profit:total-direct,margin:total?(total-direct)/total:null});
  return {base,saved,offers:{
    original:offer("Original",base.total,base.cost),
    discount:offer("Discount",base.net,base.cost),
    margin:offer("Bulk at target margin",target,cost),
    profit:offer("Bulk at same profit",base.total-saved,cost)
  }};
}

export const money=(n:number)=>(n/100).toLocaleString("en-US",{style:"currency",currency:"USD"});
export type Choice="original"|"discount"|"margin"|"profit";
export function buyerNote(v:Inputs,item:string,key:Choice){
  const r=compare(v);
  if("error" in r||!item.trim())return "";
  const alt=r.offers[key],bulk=key==="margin"||key==="profit";
  if(alt.total<=0||(bulk&&!r.saved))return "";
  const original="For the "+Number(v.quantity).toLocaleString("en-US")+" "+item.trim()+", the estimate "+(r.saved?"with individual packing ":"")+"is "+money(r.base.total)+" ("+money(r.base.unit)+" each).";
  const change=bulk?"If we can pack them in bulk, the total comes down to "+money(alt.total)+" ("+money(alt.total/Number(v.quantity))+" each). That saves you "+money(r.base.total-alt.total)+". Would that work for your team?":key==="discount"?"With the requested discount, the total would be "+money(alt.total)+".":"";
  return [original,change,"Pricing excludes tax. Can you send the delivery address and the date you need these in hand so I can confirm freight and timing?"].filter(Boolean).join("\n\n");
}
