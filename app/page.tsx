// =================================================================
// Copy convention
// =================================================================
// All copy lives in the data arrays below or directly in JSX. Anything
// inside square brackets — e.g. [ADD: short note] — is a placeholder.
// Replace with your own words, or delete the line if you don't want it.
//
// Verbatim user copy is marked with the comment `// user copy`.
// Anything not marked is structural scaffolding (eyebrows, framework
// labels like "Status:", "Output:", file numbers, etc.) — edit freely.
// =================================================================

// ---------- Signals ----------

type Signal = {
  id: string;
  label: string;
  whatItShows: string;
  howMislead: string;
  strongerWith: string;
  seenIn: string;
  // Drives the red string from the card to a case anchor at the bottom of
  // the cork board. Pick the case file most central to this signal.
  related: "01" | "02" | "03";
};

// 6 signal cards — user copy below.
const SIGNALS: Signal[] = [
  {
    id: "01",
    label: "Hiring patterns",
    whatItShows:
      "A company is allocating people to a problem. Investment + pain is a stronger sign that pain alone.",
    howMislead:
      "Hiring can mean baseline growth, not urgency. The role language matters more than the team.",
    strongerWith:
      "Job descriptions mentioning systems, tooling, automation, migration, revenue recognition, workflow ownership, or signs the current process is breaking.",
    seenIn: "ERP replacement · AI support automation",
    related: "01",
  },
  {
    id: "02",
    label: "Customer pain",
    whatItShows:
      "The pain is visible from the outside: customers are complaining, workflows are breaking, or expectations are not being met.",
    howMislead:
      "Pain does not tell you the root cause. A bad review could point to product quality, pricing, fulfillment, support, onboarding, or customer fit.",
    strongerWith:
      "Investment signals like hiring tooling roles, self-service language, automation initiatives, frequent help center changes, or support process updates.",
    seenIn: "AI support automation",
    related: "02",
  },
  {
    id: "03",
    label: "Product usage",
    whatItShows:
      "This is a great signal because it’s an owned signal! A team is already behaving like a qualified account. Usage can reveal workflow depth before a buyer talks to sales.",
    howMislead:
      "Usage does not always mean budget, authority, or urgency. Activity from one team can still be a hobby, not a company-wide priority.",
    strongerWith:
      "Multiple active teams, admin activity, enterprise domains, seat expansion, repeated usage, integrations, or cross-functional adoption.",
    seenIn: "future case file",
    related: "03",
  },
  {
    id: "04",
    label: "Tech stack/workflow complexity",
    whatItShows:
      "A company may be stitching work together across too many systems, creating manual reconciliation, reporting gaps, or operational drag.",
    howMislead:
      "Tech stack data is noisy. A tool appearing in enrichment data does not mean it matters to the workflow.",
    strongerWith:
      "Systems/process hiring, migration language, reporting ownership, billing/accounting complexity, data quality pain, or complaints about manual work.",
    seenIn: "ERP replacement",
    related: "01",
  },
  {
    id: "05",
    label: "Company inflection points",
    whatItShows:
      "Something changed: funding, rapid growth, new leadership, segment expansion, pricing changes, or a new GTM motion.",
    howMislead:
      "Inflection is too broad on its own. “Recently raised” only matters if you know what opoortunity or pressure the change creates.",
    strongerWith:
      "Specific pain evidence, hiring, adjacent tooling, workflow changes, or new operational owners.",
    seenIn: "ERP replacement",
    related: "01",
  },
  {
    id: "06",
    label: "Vertical-specific evidence",
    whatItShows:
      "Pain that only appears in the language, systems, regulations, or workflows of a specific industry.",
    howMislead:
      "Outsiders can misread it without domain context. Generic enrichment often misses why the signal matters.",
    strongerWith:
      "Buyer-specific language, regulatory timing, partner ecosystems, operational changes, tooling adoption, or industry-specific hiring.",
    seenIn: "ERP replacement · AI support automation",
    related: "02",
  },
];

// String paths drawn from each signal's pin to its matching case anchor.
// Coordinates are percentages of the SVG viewBox (0–100). Layout assumes
// 3 columns × 2 rows on lg+, with cases pinned along the bottom.
const STRINGS = [
  { from: "01", to: "01", d: "M 16.67 4 Q 17 60 18 92" },
  { from: "02", to: "02", d: "M 50 4 Q 50 60 50 92" },
  { from: "03", to: "03", d: "M 83.33 4 Q 83 60 82 92" },
  { from: "04", to: "01", d: "M 16.67 50 Q 17 75 18 92" },
  { from: "05", to: "01", d: "M 50 50 Q 35 75 18 92" },
  { from: "06", to: "02", d: "M 83.33 50 Q 67 75 50 92" },
];

// ---------- Case files ----------

type CaseFile = {
  no: "01" | "02" | "03";
  slug: "rillet" | "sierra" | "semaloop";
  title: string;
  subtitle: string;
  signalHypothesis: string;
  signalsUsed: string;
  systemAction: string;
  status: string;
};

const CASES: CaseFile[] = [
  {
    no: "01",
    slug: "rillet",
    title: "Finance ops pain before ERP replacement",
    subtitle: "A Rillet-inspired signal hunt for an AI-native ERP company.",
    signalHypothesis:
      "Usage-based B2B software companies with fragmented billing/CRM/finance systems and active finance systems hiring may be outgrowing their finance ops stack.",
    signalsUsed:
      "Usage-based billing · system fragmentation · finance hiring · revenue recognition language",
    systemAction:
      "Prioritize accounts and generate a “why this account” explanation.",
    status: "Hypothesis built · validation needed",
  },
  {
    no: "02",
    slug: "sierra",
    title: "Support pain before AI automation",
    subtitle:
      "A Sierra-inspired signal hunt for an AI customer support company.",
    signalHypothesis:
      "High-volume support companies with recent customer pain and CX/support investment may be ready for AI support automation.",
    signalsUsed:
      "Negative reviews · pain themes · CX/support hiring · hiring intent",
    systemAction:
      "Route accounts by whether customer pain and hiring intent are aligned.",
    status: "Hypothesis built · validation needed",
  },
  {
    no: "03",
    slug: "semaloop",
    title: "QA signals for AI product reliability",
    subtitle:
      "A Semaloop-inspired signal hunt for AI testing and release reliability.",
    signalHypothesis:
      "AI products with non-deterministic outputs, QA hiring, and human review workflows may be feeling release reliability pain.",
    signalsUsed:
      "Product failure mode · screen-evaluable output · QA presence · release context",
    systemAction:
      "Segment by how the product breaks, then route by who owns the problem.",
    status: "Active investigation",
  },
];

// ---------- Method notes ----------

const NOTES = [
  {
    no: "01",
    title: "Clay thinks in records. Code thinks in processes.", // user copy
    body: "[ADD: 1–2 short paragraphs.]",
  },
  {
    no: "02",
    title: "Pain is not a buying signal until you see investment.", // user copy
    body: "[ADD: 1–2 short paragraphs.]",
  },
  {
    no: "03",
    title: "Enrichment won’t save you from not having a hypothesis.", // user copy
    body: "[ADD: 1–2 short paragraphs.]",
  },
];

// =================================================================
// Page
// =================================================================

export default function Page() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Hero />
      <SignalsSection />
      <Cases />
      <Method />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

// =================================================================
// HERO — corkboard with the headline pinned at the centre
// =================================================================

function Hero() {
  return (
    <section
      id="top"
      className="relative corkboard overflow-hidden pt-7 md:pt-10 pb-20 md:pb-28"
    >
      <CorkHeader />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 mt-12 md:mt-16">
        {/* Polaroid photo of the subject, taped to the cork board.
            Drop your jpg/png at portfolio/public/vedika.jpg (or change the
            src path below). Hidden on small screens to keep the hero clean. */}
        <figure
          className="hidden md:block absolute top-6 left-0 lg:-left-2 z-20"
          style={{ width: 156, transform: "rotate(-4deg)" }}
        >
          <span
            className="absolute -top-3 -left-2 w-16 h-5"
            style={{
              background: "rgba(225, 210, 155, 0.55)",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              mixBlendMode: "multiply",
              transform: "rotate(-14deg)",
            }}
            aria-hidden
          />
          <span
            className="absolute -top-3 -right-2 w-16 h-5"
            style={{
              background: "rgba(225, 210, 155, 0.55)",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              mixBlendMode: "multiply",
              transform: "rotate(14deg)",
            }}
            aria-hidden
          />
          <div className="bg-paper p-2.5 pb-7 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.35),0_2px_4px_rgba(0,0,0,0.15)]">
            <div
              className="block w-full aspect-square bg-rule"
              style={{
                backgroundImage: "url('/vedika.jpeg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              role="img"
              aria-label="Vedika Jain"
            />
            <figcaption className="mt-2 font-mono text-[9px] tracking-widest2 uppercase text-muted text-center">
              Subject · 0001
            </figcaption>
          </div>
        </figure>

        {/* Sticky note — handwritten investigator note (desktop only) */}
        <aside
          className="sticky-note hidden lg:block absolute top-28 right-10 max-w-[260px] z-20"
          style={{ transform: "rotate(3deg)" }}
        >
          {/* user copy */}
          <p className="font-hand text-[20px] leading-[1.2]">
            This portfolio is a set of signal hunts. Some are built systems.
            Some are working theories.
          </p>
        </aside>

        {/* Main pinned headline card */}
        <article
          className="relative paper-card rounded-sm px-6 sm:px-10 md:px-14 py-10 md:py-14 max-w-4xl mx-auto"
          style={{ transform: "rotate(-0.4deg)" }}
        >
          <span className="pin" />

          <div className="flex items-baseline gap-3 mb-7 flex-wrap">
            <span className="evidence-badge">
              DOSSIER 0001 · SUBJECT: VEDIKA JAIN
            </span>
            <span className="font-mono text-[10px] tracking-widest2 uppercase text-muted ml-auto hidden sm:inline">
              Filed · 2026
            </span>
          </div>

          {/* user copy */}
          <h1 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] lg:text-[96px] leading-[0.95] tracking-tight">
            Buyer intent
            <br />
            leaves fingerprints.
          </h1>

          {/* Wedge paragraph — user copy */}
          <p className="mt-8 max-w-2xl text-lg md:text-xl leading-[1.55] text-ink">
            I build signal-driven GTM systems for post-PMF B2B companies. I
            look for evidence of pain and investment while the signal is still
            messy, then turn what holds up into pipeline.
          </p>

          {/* Credibility row — user copy */}
          <p className="mt-5 max-w-2xl text-[14px] md:text-[15px] leading-relaxed text-muted">
            Weekend Fund GP who made hundreds of investments · Former
            ops/product at TrueLayer and Stripe · AlphaForge GTM Engineering
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            {/* user copy: CTA labels */}
            <a
              href="#cases"
              className="inline-flex items-center gap-3 px-5 py-3 bg-ink text-paper rounded-sm font-mono text-[12px] tracking-widest2 uppercase hover:bg-accent transition"
            >
              → Open the case files
            </a>
            <a
              href="#method"
              className="inline-flex items-center gap-2 px-5 py-3 border border-ink/80 text-ink rounded-sm font-mono text-[12px] tracking-widest2 uppercase hover:border-accent hover:text-accent transition"
            >
              Read the method notes
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

function CorkHeader() {
  return (
    <header className="relative max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between gap-4 z-30">
      <a href="#top" className="flex items-baseline gap-3 shrink-0">
        <span className="font-serif text-2xl text-paper leading-none">VJ</span>
        <span className="font-mono text-[11px] tracking-widest2 uppercase text-paper/80 hidden sm:inline">
          Vedika Jain
        </span>
      </a>
      <nav className="hidden md:flex items-center gap-6 font-mono text-[11px] tracking-widest2 uppercase text-paper/80">
        <a href="#signals" className="hover:text-paper">Signals</a>
        <a href="#cases" className="hover:text-paper">Case Files</a>
        <a href="#method" className="hover:text-paper">Method Notes</a>
        <a href="#about" className="hover:text-paper">About</a>
        <a href="#contact" className="hover:text-paper">Tip line</a>
      </nav>
      <span className="font-mono text-[11px] tracking-widest2 uppercase text-paper shrink-0 flex items-center gap-1.5">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
        [STATUS]
      </span>
    </header>
  );
}

// =================================================================
// SIGNALS — cork panel with pinned cards + red strings
// =================================================================

function SignalsSection() {
  return (
    <section id="signals" className="bg-paper paper-grain">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <SectionHead
          eyebrow="Signals"
          // user copy
          title="Where the evidence shows up"
          // user copy
          intro="I don't start with data. I start with a hypothesis and ask where the evidence should show up."
        />

        <div className="relative corkboard rounded-md mt-14 px-5 md:px-8 pt-6 md:pt-8 pb-8 md:pb-10 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]">
          {/* Cards on top, anchors below, SVG strings underneath */}
          <div className="board-wrap relative">
            {/* Red string SVG underlay (lg only) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-0"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              {STRINGS.map((s, i) => (
                <path
                  key={i}
                  className="string-path"
                  d={s.d}
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  data-string={s.from}
                  data-to={s.to}
                />
              ))}
            </svg>

            {/* Cards: 3 cols × 2 rows on lg, 2 on sm, 1 on mobile (row-flow) */}
            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 z-10">
              {SIGNALS.map((s, i) => (
                <SignalCard key={s.id} signal={s} tilt={tiltFor(i)} />
              ))}
            </div>

            {/* Case anchors — pinned at the bottom, the strings land here */}
            <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-14 md:mt-20 z-10">
              {CASES.map((c, i) => (
                <CaseAnchor
                  key={c.no}
                  no={c.no}
                  title={c.title}
                  status={c.status}
                  tilt={anchorTilt(i)}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function tiltFor(i: number) {
  const tilts = [
    "-rotate-[0.6deg]",
    "rotate-[0.5deg]",
    "-rotate-[0.3deg]",
    "rotate-[0.7deg]",
    "rotate-[0.4deg]",
    "-rotate-[0.5deg]",
    "rotate-[0.3deg]",
    "-rotate-[0.7deg]",
  ];
  return tilts[i % tilts.length];
}

function anchorTilt(i: number) {
  return ["-rotate-[0.8deg]", "rotate-[0.5deg]", "-rotate-[0.4deg]"][i % 3];
}

function SignalCard({ signal, tilt }: { signal: Signal; tilt: string }) {
  return (
    <a
      href={`#case-${signal.related}`}
      data-card={signal.id}
      className={`signal-card group relative flex flex-col paper-card rounded-sm p-5 md:p-6 transition transform-gpu ${tilt} hover:rotate-0 hover:-translate-y-0.5 cursor-pointer no-underline`}
    >
      <span className="pin" />

      <div className="mb-3">
        <span className="evidence-badge">SIGNAL {signal.id}</span>
      </div>

      <h3 className="font-serif text-xl md:text-[22px] leading-tight tracking-tight text-ink mb-5">
        {signal.label}
      </h3>

      <div className="space-y-4 flex-1">
        <SignalField label="What it can show" value={signal.whatItShows} />
        <SignalField label="How it can mislead" value={signal.howMislead} />
        <SignalField label="Stronger when paired with" value={signal.strongerWith} />
      </div>

      <div className="rule-dotted my-4" />

      <div className="text-[13px] leading-relaxed text-muted">
        <span className="font-mono text-[10px] uppercase tracking-widest2 text-ink/70 mr-1.5 group-hover:text-accent transition">
          Seen in
        </span>
        {signal.seenIn}
      </div>
    </a>
  );
}

function SignalField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-widest2 uppercase text-muted mb-1">
        {label}
      </div>
      <p className="text-[14px] leading-[1.5] text-ink/85">{value}</p>
    </div>
  );
}

function CaseAnchor({
  no,
  title,
  status,
  tilt,
}: {
  no: string;
  title: string;
  status: string;
  tilt: string;
}) {
  return (
    <a
      href={`#case-${no}`}
      data-anchor={no}
      className={`case-anchor relative block paper-card rounded-sm px-5 py-4 transition transform-gpu ${tilt} hover:rotate-0 hover:-translate-y-0.5 group`}
    >
      <span className="pin pin-amber" />
      <div className="flex items-baseline justify-between mb-2">
        <span className="font-mono text-[10px] tracking-widest2 uppercase text-muted">
          File → Case {no}
        </span>
        <span className="font-mono text-[9px] tracking-widest2 uppercase text-muted/80">
          {status}
        </span>
      </div>
      <div className="font-serif text-base leading-tight text-ink mb-2 line-clamp-2">
        {title}
      </div>
      <div className="font-mono text-[10px] tracking-widest2 uppercase text-muted group-hover:text-accent transition">
        → Open file
      </div>
    </a>
  );
}

// =================================================================
// CASE FILES — folder/dossier cards on cream
// =================================================================

function Cases() {
  return (
    <section id="cases" className="bg-paper paper-grain border-t border-rule">
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <SectionHead
          eyebrow="Case Files"
          title="Three signal hunts"
          intro="Each one started with a hypothesis about where buyer pain should show up, then turned into a system for testing whether the signal was real."
        />

        <div className="relative mt-16 md:mt-20 grid gap-12 md:gap-16">
          {/* Sticky note — signal hypothesis, pinned to the right of case 1 (desktop only) */}
          <aside
            className="sticky-note hidden lg:block absolute -top-4 -right-4 max-w-[280px] z-20"
            style={{ transform: "rotate(3deg)" }}
          >
            <div className="font-mono text-[10px] tracking-widest2 uppercase text-ink/70 mb-2">
              The Signal Hypothesis
            </div>
            <div className="space-y-2 font-hand text-[18px] leading-[1.25]">
              <p>For [buyer universe], if [pain] is real, I expect to see [evidence].</p>
              <p>I’d believe it is worth acting on if I also see [investment] and [timing].</p>
              <p>If present, the system should [action].</p>
              <p>I’ll validate it by measuring [outcome].</p>
            </div>
          </aside>

          {CASES.map((c, i) => (
            <CaseCard key={c.no} c={c} tilt={caseTilt(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function caseTilt(i: number) {
  return ["-rotate-[0.25deg]", "rotate-[0.2deg]", "-rotate-[0.3deg]"][i % 3];
}

function CaseCard({ c, tilt }: { c: CaseFile; tilt: string }) {
  return (
    <article
      id={`case-${c.no}`}
      className={`group relative paper-card-on-cream rounded-sm p-6 md:p-10 pt-10 md:pt-12 scroll-mt-24 transition-transform ${tilt}`}
    >
      <span className="file-tab">CASE FILE {c.no}</span>
      <span className="tape" aria-hidden />

      <h3 className="font-serif text-3xl md:text-4xl leading-[1.1] tracking-tight max-w-3xl">
        {c.title}
      </h3>
      <p className="mt-3 text-base md:text-lg text-muted leading-relaxed max-w-3xl">
        {c.subtitle}
      </p>

      <div className="rule-dotted my-8" />

      <div className="space-y-7">
        <CaseField label="Signal hypothesis" value={c.signalHypothesis} />
        <CaseField label="Signals used" value={c.signalsUsed} />
        <CaseField label="System action" value={c.systemAction} />
        <CaseField label="Status" value={c.status} />
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <a
          href={`/case-files/${c.slug}`}
          className="font-mono text-[11px] tracking-widest2 uppercase text-ink hover:text-accent transition"
        >
          → Open full file
        </a>
        <span className="font-mono text-[10px] tracking-widest2 uppercase text-muted">
          /case-files/{c.slug}
        </span>
      </div>
    </article>
  );
}

function CaseField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted mb-2">
        {label}
      </div>
      <p className="text-base md:text-lg leading-[1.55] text-ink/85 max-w-3xl">
        {value}
      </p>
    </div>
  );
}

// =================================================================
// METHOD NOTES — pinned papers on cream
// =================================================================

function Method() {
  return (
    <section id="method" className="bg-paper paper-grain border-t border-rule">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <SectionHead
          eyebrow="Method Notes"
          title="Working theories from the case board"
          intro={[]}
        />
        <div className="mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
          {NOTES.map((n, i) => (
            <article
              key={n.no}
              className={`relative flex flex-col paper-card-on-cream rounded-sm p-6 md:p-7 pt-9 transition hover:-translate-y-0.5 ${noteTilt(i)} hover:rotate-0`}
            >
              <span className="pin" />
              <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted mb-4">
                Note {n.no}
              </div>
              <h3 className="font-serif text-2xl leading-[1.15] tracking-tight mb-4">
                {n.title}
              </h3>
              <p className="text-[15px] md:text-base leading-relaxed text-ink/80">
                {n.body}
              </p>
              <a
                href="#contact"
                className="mt-6 font-mono text-[11px] tracking-widest2 uppercase text-ink hover:text-accent transition inline-flex items-center gap-2"
              >
                Read note →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function noteTilt(i: number) {
  return ["-rotate-[0.6deg]", "rotate-[0.4deg]", "-rotate-[0.3deg]"][i % 3];
}

// =================================================================
// ABOUT — investigator profile / personnel file
// =================================================================

function About() {
  return (
    <section id="about" className="bg-paper paper-grain border-t border-rule">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <SectionHead
          eyebrow="The Investigator"
          title="I was probably always going to end up building signal systems."
          intro={[]}
        />

        <article
          className="relative paper-card-on-cream rounded-sm mt-14 p-6 md:p-10 pt-10 md:pt-12 -rotate-[0.2deg]"
        >
          <span className="file-tab">DOSSIER · VJ-002</span>

          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            {/* Left: identifying details, like a personnel form */}
            <div className="md:col-span-4 space-y-5">
              <div>
                <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted mb-1">
                  Name
                </div>
                <div className="font-serif text-2xl leading-tight">
                  Vedika Jain
                </div>
              </div>
              <div className="rule-dotted" />
              <Field label="Currently" value="Building signal-driven GTM systems" />
              <Field label="Previously" value="Weekend Fund" />
              <Field label="Earlier" value="TrueLayer · Stripe" />
              <Field label="Origin" value="200+ Nancy Drew books" />
              <Field label="Tools" value="Clay · Claude Code · Python · APIs" />
              <Field label="Subject of choice" value="GTM alpha" />
            </div>

            {/* Right: narrative */}
            <div className="md:col-span-8 relative">
              {/* Handwritten margin note (desktop only) */}
              <aside
                className="hidden md:block absolute -right-2 top-2 font-hand text-accent text-[24px] leading-tight max-w-[140px]"
                style={{ transform: "rotate(4deg)" }}
              >
                I love this stuff
              </aside>

              <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted mb-3">
                Background
              </div>
              <p className="text-lg md:text-xl leading-[1.55] text-ink/85">
                I was probably always going to end up building signal systems.
              </p>
              <p className="mt-5 text-lg md:text-xl leading-[1.55] text-ink/85">
                As a kid, I read 200+ Nancy Drew books in a year. Later, I got pulled into real investigations: the Aarushi Talwar case, true-crime rabbit holes, Air Crash Investigation, and even an actual break-in in my downstairs neighbors’ apartment.
              </p>
              <p className="mt-5 text-lg md:text-xl leading-[1.55] text-ink/85">
                What I love is not the drama. It’s the method. The best investigators don’t jump from one clue to a conclusion. They collect evidence, separate signal from noise, watch for false positives, and keep revising the hypothesis until it clicks.
              </p>
              <p className="mt-5 text-lg md:text-xl leading-[1.55] text-ink/85">
                That is also how I think about GTM. Buyer intent rarely announces itself cleanly. It leaks out through hiring patterns, product usage, customer reviews, tech stacks, workflow changes, funding events, and category shifts.
              </p>
              <p className="mt-5 text-lg md:text-xl leading-[1.55] text-ink/85">
                I build systems that find those clues, test whether they generate pipeline, and turn the ones that hold up into repeatable systems.
              </p>

              <div className="rule-dotted my-7" />
              <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted">
                End of dossier
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-widest2 uppercase text-muted mb-0.5">
        {label}
      </div>
      <div className="text-[15px] md:text-base text-ink">{value}</div>
    </div>
  );
}

// =================================================================
// CONTACT — pinned tip line on a small cork panel
// =================================================================

function Contact() {
  return (
    <section
      id="contact"
      className="relative corkboard border-t border-rule overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="font-mono text-[11px] tracking-widest2 uppercase text-paper/85 mb-6">
          Tip Line / Dead Drop
        </div>

        <div className="relative">
          {/* Big pinned card with the headline + email */}
          <div
            className="relative paper-card rounded-sm p-7 md:p-10 max-w-4xl"
            style={{ transform: "rotate(-0.4deg)" }}
          >
            <span className="pin" />
            {/* user copy */}
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
              Leave a tip.
            </h2>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-ink/85 leading-[1.55]">
              If you’re building GTM at a post-PMF B2B company and suspect there’s signal hiding in your market, I’d love to go investigate. Reach out.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href="mailto:vedikajain.350@gmail.com"
                className="font-serif text-3xl md:text-4xl underline decoration-from-font underline-offset-[6px] hover:text-accent"
              >
                vedikajain.350@gmail.com
              </a>
              <a
                href="https://twitter.com/vedikaja_in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] tracking-widest2 uppercase text-muted hover:text-ink"
              >
                Twitter / X →
              </a>
              <a
                href="https://www.linkedin.com/in/vedikajain"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] tracking-widest2 uppercase text-muted hover:text-ink"
              >
                LinkedIn →
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// =================================================================
// FOOTER
// =================================================================

function Footer() {
  return (
    <footer className="bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-widest2 uppercase text-muted">
          <span>© Vedika Jain · 2026</span>
          <span className="hidden sm:inline">[ADD: optional middle line]</span>
          <span>Set in Inter / Instrument Serif / JetBrains Mono / Caveat</span>
        </div>
      </div>
    </footer>
  );
}

// =================================================================
// Helpers
// =================================================================

function SectionHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  // Accept a single string or an array of paragraphs.
  intro: string | string[];
}) {
  const paragraphs = Array.isArray(intro) ? intro : [intro];
  return (
    <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end">
      <div className="md:col-span-6">
        <div className="font-mono text-[11px] tracking-widest2 uppercase text-muted mb-3">
          {eyebrow}
        </div>
        <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight">
          {title}
        </h2>
      </div>
      <div className="md:col-span-6 max-w-2xl space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-lg leading-[1.55] text-ink/80">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
