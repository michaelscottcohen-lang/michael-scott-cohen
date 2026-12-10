"use client";

import { track } from "@vercel/analytics";

export default function ResourceLink({ href, label, resource }: { href: string; label: string; resource: string }) {
  return <a href={href} download className="text-link" onClick={() => {
    track("resource_download_clicked", { resource });
  }}>{label} <span aria-hidden="true">↓</span></a>;
}
