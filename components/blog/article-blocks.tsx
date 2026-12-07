import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { BlogBlock } from "@/content/blog/types";
import { RichText } from "./rich-text";
import { cn } from "@/lib/utils";

const CALLOUT = {
  tip: { icon: Lightbulb, cls: "bg-[oklch(0.97_0.06_95)] ring-[oklch(0.88_0.12_95)]" },
  warning: { icon: AlertTriangle, cls: "bg-[oklch(0.96_0.04_45)] ring-[oklch(0.85_0.09_45)]" },
  note: { icon: Info, cls: "bg-[oklch(0.96_0.03_310)] ring-[oklch(0.87_0.07_310)]" },
} as const;

/** One article block. Body copy is 17 to 18px with generous leading for long reads. */
export function ArticleBlock({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-[17px] leading-[1.75] text-foreground/85 sm:text-lg">
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className="pt-2 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">{block.text}</h3>;
    case "list":
      return (
        <ul className="space-y-3 text-[17px] leading-[1.7] text-foreground/85 sm:text-lg">
          {block.items.map((item) => (
            <li key={item} className="relative pl-6">
              <span aria-hidden className="absolute top-[0.7em] left-0 size-2 rounded-full bg-primary" />
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="space-y-4">
          {block.items.map((step, i) => (
            <li key={step.title} className="flex gap-4 rounded-2xl bg-card p-5 ring-1 ring-border">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground font-mono text-sm font-semibold text-background">{i + 1}</span>
              <div>
                <p className="font-semibold text-foreground">{step.title}</p>
                <p className="mt-1 leading-relaxed text-foreground/80">
                  <RichText text={step.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl ring-1 ring-border">
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <thead className="bg-foreground text-background">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className={cn(r % 2 ? "bg-card" : "bg-background")}>
                  {row.map((cell, c) => (
                    <td key={c} className={cn("px-4 py-3 align-top leading-relaxed text-foreground/85", c === 0 && "font-medium text-foreground")}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout": {
      const c = CALLOUT[block.tone];
      const Icon = c.icon;
      return (
        <aside className={cn("flex gap-4 rounded-2xl p-5 ring-1", c.cls)}>
          <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-foreground" />
          <div>
            <p className="font-semibold text-foreground">{block.title}</p>
            <p className="mt-1 leading-relaxed text-foreground/85">
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      );
    }
    case "code":
      return (
        <pre className="overflow-x-auto rounded-2xl bg-[#1A1A1A] p-5 text-[14px] leading-relaxed text-[#F4F4F0]">
          <code data-lang={block.lang}>{block.code}</code>
        </pre>
      );
  }
}
