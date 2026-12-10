import test from "node:test";
import assert from "node:assert/strict";
import {scenario,tools} from "../src/lib/tools.ts";
import {readFile} from "node:fs/promises";
test("the founder exercises cover decisions from first sale to delegation",()=>{
 assert.equal(new Set(tools.map(x=>x.slug)).size,5);
 for(const t of tools){assert.ok(tools.some(n=>n.slug===t.next));if(t.questions)assert.equal(t.advice.length,t.questions.length+1)}
 assert.deepEqual(scenario("start-with-500",["2400","600","50","10","500"]).map(x=>x[1]),["$3,000.00","$550.00","$55.00","$450.00"]);
 assert.equal(scenario("start-with-500",["2400","600","50","0","500"]),null);
 assert.equal(scenario("where-to-use-ai",["60","12","3","4","5"])[2][1],"5 hours");
 assert.equal(scenario("where-to-use-ai",["60","6","3","4","5"])[3][1],"No time saved");
});
test("newsletter uses the verified Kit site and counts clicks separately",async()=>{
 const src=await readFile("src/components/signup-form.tsx","utf8");
 assert.ok(src.includes("https://michael-scott-cohen.kit.com/?"));assert.ok(src.includes("utm_content:id"));assert.ok(!src.includes("/api/subscribe"));
});
test("each founder series has its own opt-in, disclosure and working fallback",async()=>{
 const src=await readFile("src/app/tools/lessons.tsx","utf8");
 assert.match(src,/"start-with-500": \{\s*id: "10311280", uid: "e24b9de898"/);
 assert.match(src,/"first-ten-customers": \{\s*id: "10311284", uid: "97c32412a5"/);
 assert.match(src,/three free lessons over five days and The Operator’s Note on Sundays/);
 assert.match(src,/name="email_address"/);
 assert.doesNotMatch(src,/10310135|book-resources\/open/);
});
