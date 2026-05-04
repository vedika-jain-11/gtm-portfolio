// =================================================================
// CaseFile — shared layout for /case-files/<slug> pages.
// Sections, bullets, and process strips are all driven from the data
// passed in. Copy is preserved verbatim — render only.
// =================================================================

import { Fragment } from "react";

export type Block =
  | { type: "para"; text: string }
  | { type: "subhead"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "process"; steps: string[]; label?: string };

export type Section = {
  id: string;
  label: string;
  blocks: Block[];
};

export type CaseFileData = {
  caseLabel: string;
  fileTab: string;
  title: string;
  subtitle: string;
  disclaimer: string;
  status: string;
  signalMaturity: string;
  tools: string[];
  sections: Section[];
};

export function CaseFile({ data }: { data: CaseFileData }) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <TopBar fileTab={data.fileTab} />

      <Header data={data} />

      <Body sections={data.sections} />

      <FooterBack />
    </main>
  );
}

function TopBar({ fileTab }: { fileTab: string }) {
  return (
    <div className="bg-paper paper-grain border-b border-rule sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-4">
        <a
          href="/#cases"
          className="font-mono text-[11px] tracking-widest2 uppercase text-muted hover:text-accent transition"
        >
          ← Back to dossier
        </a>
        <span className="font-mono text-[10px] tracking-widest2 uppercase text-muted">
          {fileTab}
        </span>
      </div>
    </div>
  );
}

function Header({ data }: { data: CaseFileData }) {
  return (
    <section className="bg-paper paper-grain">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <article className="relative paper-card-on-cream rounded-sm p-6 md:p-10 pt-12 md:pt-14 -rotate-[0.2deg]">
          <span className="file-tab">{data.caseLabel}</span>
          <span className="tape" aria-hidden />

          <h1 className="font-serif text-3xl md:text-5xl leading-[1.05] tracking-tight max-w-3xl">
            {data.title}
          </h1>
          <p className="mt-3 text-base md:text-lg text-muted leading-relaxed max-w-3xl">
            {data.subtitle}
          </p>

          <aside
            className="sticky-note relative inline-block mt-7 max-w-md"
            style={{ transform: "rotate(-1.2deg)" }}
          >
            <div className="font-mono text-[10px] tracking-widest2 uppercase text-ink/70 mb-1">
              Note
            </div>
            <p className="font-hand text-[18px] leading-[1.3]">
              {data.disclaimer}
            </p>
          </aside>

          <div className="rule-dotted my-9" />

          <div className="grid sm:grid-cols-3 gap-6 md:gap-10">
            <Meta label="Status" value={data.status} />
            <Meta label="Signal maturity" value={data.signalMaturity} />
            <Meta label="Tools" value={data.tools.join(" · ")} />
          </div>
        </article>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted mb-2">
        {label}
      </div>
      <p className="text-base leading-relaxed text-ink/85">{value}</p>
    </div>
  );
}

function Body({ sections }: { sections: Section[] }) {
  return (
    <section className="bg-paper paper-grain border-t border-rule">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14">
          <SectionNav sections={sections} />

          <div className="md:col-span-9 space-y-14 md:space-y-16">
            {sections.map((s) => (
              <SectionView key={s.id} section={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionNav({ sections }: { sections: Section[] }) {
  return (
    <nav className="hidden md:block md:col-span-3">
      <div className="sticky top-20">
        <div className="font-mono text-[10px] tracking-widest2 uppercase text-muted mb-3">
          Sections
        </div>
        <ol className="space-y-2 text-sm">
          {sections.map((s, i) => (
            <li key={s.id} className="flex gap-2">
              <span className="font-mono text-[10px] text-muted/70 mt-[3px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <a
                href={`#${s.id}`}
                className="text-ink/80 hover:text-accent transition leading-snug"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

function SectionView({ section }: { section: Section }) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted mb-4">
        {section.label}
      </div>
      <div className="space-y-5">
        {section.blocks.map((b, i) => (
          <BlockView key={i} block={b} />
        ))}
      </div>
    </section>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.type === "para") {
    return (
      <p className="text-lg md:text-[19px] leading-[1.6] text-ink/85">
        {block.text}
      </p>
    );
  }
  if (block.type === "subhead") {
    return (
      <h3 className="font-serif text-2xl md:text-3xl leading-tight tracking-tight pt-2">
        {block.text}
      </h3>
    );
  }
  if (block.type === "bullets") {
    return (
      <ul className="space-y-2 pl-0">
        {block.items.map((item, i) => (
          <li
            key={i}
            className="flex gap-3 text-lg md:text-[19px] leading-[1.55] text-ink/85"
          >
            <span aria-hidden className="text-accent font-mono mt-[2px]">
              ›
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "process") {
    return <ProcessStrip steps={block.steps} label={block.label} />;
  }
  return null;
}

function ProcessStrip({ steps, label }: { steps: string[]; label?: string }) {
  return (
    <div className="paper-card-on-cream rounded-sm p-5 md:p-6 mt-2">
      <div className="font-mono text-[10px] tracking-widest2 uppercase text-muted mb-4">
        {label ?? "Workflow"}
      </div>
      <ol className="flex flex-wrap items-center gap-2 md:gap-3">
        {steps.map((step, i) => (
          <Fragment key={i}>
            <li className="bg-paper border border-rule rounded-sm px-3 py-2 font-mono text-[11px] md:text-[12px] tracking-wide uppercase text-ink/80">
              <span className="text-muted/70 mr-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
            {i < steps.length - 1 && (
              <span aria-hidden className="text-accent font-mono text-sm">
                →
              </span>
            )}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}

function FooterBack() {
  return (
    <section className="bg-paper paper-grain border-t border-rule">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-14 flex flex-col items-center gap-3">
        <a
          href="/#cases"
          className="font-mono text-[11px] tracking-widest2 uppercase text-ink hover:text-accent transition"
        >
          ← Back to dossier
        </a>
        <span className="font-mono text-[10px] tracking-widest2 uppercase text-muted">
          End of file
        </span>
      </div>
    </section>
  );
}
