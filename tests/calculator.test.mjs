import test from 'node:test';
import assert from 'node:assert/strict';
import {example,price} from '../src/lib/quote.ts';
import {hasReaderLink} from '../src/lib/reader-access.ts';
test('chapter example, discount and bulk packing match the reader emails',()=>{
 const r=price({...example,discount:"10"});
 assert.deepEqual([r.unit,r.cost,r.total,r.profit,r.after,r.loss],[1250,200000,312500,112500,81250,31250]);
 assert.equal(Math.round(r.cut*100),28);
 const bulk=price({...example,packing:"0"});
 assert.equal(300500-bulk.cost,112500);
});
test('rounding, loss, free orders and invalid inputs',()=>{
 assert.equal(price({...example,margin:"35"}).unit,1231);
 assert.ok(price({...example,discount:"99"}).after<0);
 assert.equal(price({...example,discount:"100"}).discountMargin,null);
 for(const change of [{quantity:"0"},{quantity:"1.5"},{product:""},{packing:"-1"},{margin:"100"},{discount:"101"}])assert.ok(price({...example,...change}).error);
});
test('direct access and bogus email links fail closed',()=>{
 for(const value of [undefined,"","open","a".repeat(36)])assert.equal(hasReaderLink(value),false);
});

test('calculator signup has a direct email field when the Kit embed is incomplete',async()=>{
 const {readFile}=await import('node:fs/promises');
 const form=await readFile(new URL('../src/app/book-resources/reader-form.tsx',import.meta.url),'utf8');
 assert.match(form,/name="email_address" required/);
 assert.ok(form.includes('https://app.kit.com/forms/10310135/subscriptions'));
 assert.ok(form.includes('target.querySelector(\'form input[name="email_address"]\')'));
 assert.ok(form.includes('The Operator’s Note on Sundays'));
});

import {compare,buyerNote} from '../src/lib/quote.ts';
test('the actual buyer quote matches the two bulk lessons without stacking discounts',()=>{
 const v={...example,discount:'10'},r=compare(v);
 assert.deepEqual(Object.values(r.offers).map(x=>[x.total,x.profit]),[[312500,112500],[281250,81250],[293750,105750],[300500,112500]]);
 const msg=buyerNote(v,'printed totes','profit');
 for(const x of ['$3,005.00','$12.02','$120.00'])assert.ok(msg.includes(x));
 for(const k of Object.keys(r.offers))assert.doesNotMatch(buyerNote(v,'totes',k),/profit|margin|\$2,000|\$1,125|\$1,880/i);
 assert.equal(buyerNote({...v,packing:'0'},'totes','profit'),'');
 assert.equal(buyerNote({...v,quantity:''},'totes','profit'),'');
});
