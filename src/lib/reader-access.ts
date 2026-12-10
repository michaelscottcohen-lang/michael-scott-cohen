import { createHash } from "node:crypto";

export const passName = "msc_reader";
export const calculatorPath = "/book-resources/calculator";

export function hasReaderLink(key?: string) {
  return Boolean(key && /^[a-f0-9]{36}$/.test(key) &&
    createHash("sha256").update(key).digest("hex") === "0fe80251f66bb09214708c1d1de67765f7d3ee1935438003bb9668ae8103d4be");
}
