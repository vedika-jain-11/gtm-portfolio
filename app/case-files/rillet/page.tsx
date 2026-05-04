import type { Metadata } from "next";
import { CaseFile, type CaseFileData } from "../CaseFile";

export const metadata: Metadata = {
  title: "Case File 01 — Finance ops pain before ERP replacement",
  description:
    "A Rillet-inspired signal hunt for an AI-native ERP company.",
};

const DATA: CaseFileData = {
  caseLabel: "Case File 01",
  fileTab: "Dossier · Case 01",
  title: "Finance ops pain before ERP replacement",
  subtitle: "A Rillet-inspired signal hunt for an AI-native ERP company.",
  disclaimer:
    "Note: This was a category sandbox build, not a live project for the company.",
  status: "Open",
  signalMaturity: "Hypothesis built · validation needed",
  tools: [
    "Clay",
    "Claude",
    "billing-platform customer lists",
    "tech-stack enrichment",
    "job-post classification",
    "AI scoring",
  ],
  sections: [
    {
      id: "the-question",
      label: "The question",
      blocks: [
        {
          type: "para",
          text: "How do you find companies likely to feel finance ops pain before they explicitly say they need a new ERP?",
        },
      ],
    },
    {
      id: "the-signal-hypothesis",
      label: "The signal hypothesis",
      blocks: [
        {
          type: "para",
          text: "The best prospects would be B2B software companies with signs of usage-based or hybrid billing, fragmented systems across billing, CRM, and finance, and evidence that finance complexity is starting to surface.",
        },
      ],
    },
    {
      id: "what-i-built",
      label: "What I built",
      blocks: [
        {
          type: "para",
          text: "I didn’t start with a generic list of SaaS companies. I started with companies using modern billing platforms like Metronome, Orb, Lago, m3ter, and Amberflo.",
        },
        {
          type: "para",
          text: "That mattered because the source list itself reflected the cause of the problem: usage-based billing, hybrid contracts, and evolving pricing models. Those create downstream pressure on finance teams around reconciliation, revenue recognition, and reporting.",
        },
        {
          type: "para",
          text: "I used Claude to build an 83-company seed list from customer and logo pages of usage-based billing platforms. Then I built a Clay workflow to enrich and score those accounts using:",
        },
        {
          type: "bullets",
          items: [
            "tech-stack evidence, filtered down to billing, CRM, and finance tools",
            "finance hiring signals",
            "hiring classification: Direct, Adjacent, Both, or None",
            "system fragmentation across billing, CRM, and finance",
            "explicit scoring constraints to avoid over-ranking weak evidence",
            "conservative handling for missing data",
          ],
        },
        {
          type: "process",
          label: "Workflow",
          steps: [
            "Source accounts",
            "Enrich company data",
            "Extract billing / CRM / finance tools",
            "Pull open jobs",
            "Classify finance hiring",
            "Score system fragmentation",
            "Generate “why this account”",
            "Draft outbound angle",
          ],
        },
      ],
    },
    {
      id: "what-broke",
      label: "What broke",
      blocks: [
        {
          type: "para",
          text: "The tech-stack data was initially unusable. BuiltWith returned hundreds of tools, most of which had nothing to do with the problem I was trying to solve.",
        },
        {
          type: "para",
          text: "The hiring signal failed in a non-obvious way. Some rows did not run because the jobs field was marked “Required to run.” At first it looked like a prompt issue, but it was really a configuration issue.",
        },
        {
          type: "para",
          text: "The first scoring logic was too compressed. Too many companies clustered in the same range, which meant the system was not actually prioritizing.",
        },
      ],
    },
    {
      id: "what-changed",
      label: "What changed",
      blocks: [
        {
          type: "para",
          text: "I added an AI extraction layer to pull out only billing, CRM, and finance tools.",
        },
        {
          type: "para",
          text: "I made the hiring prompt return None when job data was missing, so incomplete rows could still produce conservative outputs.",
        },
        {
          type: "para",
          text: "I made system fragmentation the dominant fit signal and finance hiring the secondary “why now” signal.",
        },
      ],
    },
    {
      id: "what-id-validate-next",
      label: "What I’d validate next",
      blocks: [
        {
          type: "para",
          text: "I’d compare the ranked account list against known customers of ERP replacement tools, run a small outbound test, and track whether the score correlates with replies, meetings, opportunities, or sales feedback.",
        },
        {
          type: "para",
          text: "I’d also add stronger investment signals: billing ops hiring, finance systems roles, controller hiring, NetSuite migration language, and manual reconciliation language.",
        },
      ],
    },
    {
      id: "what-i-learned",
      label: "What I learned",
      blocks: [
        {
          type: "para",
          text: "Good GTM engineering starts before enrichment.",
        },
        {
          type: "para",
          text: "The first decision is not “which columns should I add?” It is “what universe of companies is structurally likely to have the pain?”",
        },
        {
          type: "para",
          text: "In this build, the primary source mattered as much as the scoring logic.",
        },
      ],
    },
  ],
};

export default function Page() {
  return <CaseFile data={DATA} />;
}
