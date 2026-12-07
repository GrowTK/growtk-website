import Link from "next/link";
import { Fragment } from "react";

/** Renders the two inline marks the blog allows: **bold** and [text](href). */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-semibold text-foreground">{bold[1]}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "cursor-pointer font-medium text-foreground underline decoration-primary/60 decoration-2 underline-offset-4 transition-colors hover:decoration-primary focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none";
          return href.startsWith("/") ? (
            <Link key={i} href={href} className={cls}>{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
