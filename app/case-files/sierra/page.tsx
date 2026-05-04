import type { Metadata } from "next";
import { CaseFile, type CaseFileData } from "../CaseFile";

export const metadata: Metadata = {
  title: "Case File 02 — Support pain before AI automation",
  description:
    "A Sierra-inspired signal hunt for an AI customer support company.",
};

const DATA: CaseFileData = {
  caseLabel: "Case File 02",
  fileTab: "Dossier · Case 02",
  title: "Support pain before AI automation",
  subtitle:
    "A Sierra-inspired signal hunt for an AI customer support company.",
  disclaimer:
    "Note: This was a category sandbox build, not a live project for the company.",
  status: "Open",
  signalMaturity: "Hypothesis built · validation needed",
  tools: [
    "Clay",
    "Claygent",
    "Trustpilot review scraping",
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
          text: "How do you identify companies that may be ready for AI support automation before they request a demo?",
        },
      ],
    },
    {
      id: "the-signal-hypothesis",
      label: "The signal hypothesis",
      blocks: [
        {
          type: "para",
          text: "The best near-term prospects are not just companies with customer support pain, and not just companies investing in support. They are companies showing both at the same time.",
        },
      ],
    },
    {
      id: "the-first-pass",
      label: "The first pass",
      blocks: [
        {
          type: "para",
          text: "I started with a manually curated account list seeded from Sierra customer lookalikes. I chose manual curation over a larger automated list because I wanted a set of companies I could defend and reason through.",
        },
        {
          type: "para",
          text: "The first version monitored each company for:",
        },
        {
          type: "bullets",
          items: [
            "Trustpilot rating as a proxy for customer pain",
            "CX/support hiring activity as a proxy for operational pressure",
            "job-description intent as a proxy for how the company was trying to solve the problem",
            "a final prioritization layer for rep action",
          ],
        },
        {
          type: "para",
          text: "That produced a scored account list with 11 out of 40 companies in a “Call this week” bucket.",
        },
      ],
    },
    {
      id: "what-was-missing",
      label: "What was missing",
      blocks: [
        {
          type: "para",
          text: "A Trustpilot star rating was too blunt. A 1.7 rating could mean refund disputes, slow responses, rude agents, product quality issues, or something else entirely. Those are different problems and require different Sierra angles.",
        },
        {
          type: "para",
          text: "Hiring volume alone was also too blunt. It did not tell me whether the company was hiring to solve the pain customers were actually describing.",
        },
      ],
    },
    {
      id: "the-better-system",
      label: "The better system",
      blocks: [
        {
          type: "para",
          text: "I split the workflow into two independent tracks.",
        },
        {
          type: "process",
          label: "Customer pain track",
          steps: [
            "Recent negative reviews",
            "Pain classification",
          ],
        },
        {
          type: "process",
          label: "Hiring intent track",
          steps: [
            "Job descriptions",
            "Investment classification",
          ],
        },
        {
          type: "process",
          label: "Synthesis",
          steps: [
            "Pain + investment alignment",
            "Rep action",
          ],
        },
        {
          type: "para",
          text: "The key design choice was treating customer pain and hiring intent as independent signals. One tells you what customers are frustrated by. The other tells you how the company thinks it should solve the problem.",
        },
      ],
    },
    {
      id: "what-i-built",
      label: "What I built",
      blocks: [
        {
          type: "para",
          text: "The workflow scraped recent 1–2 star Trustpilot reviews, classified the pain type, classified hiring intent from job descriptions, then synthesized whether the pain and hiring intent were aligned, partial, misaligned, unclear, or missing.",
        },
        {
          type: "para",
          text: "The output included:",
        },
        {
          type: "bullets",
          items: [
            "reasoning",
            "Sierra angle",
            "outreach track",
            "revised priority",
            "rep action",
          ],
        },
      ],
    },
    {
      id: "what-worked",
      label: "What worked",
      blocks: [
        {
          type: "para",
          text: "The synthesis column was the most useful part of the build. It caught cases where customers were complaining about one thing and the company was hiring to solve another.",
        },
        {
          type: "para",
          text: "Aligned and misaligned accounts need different rep playbooks. An aligned company has likely diagnosed the problem and is evaluating fixes. A misaligned company may need the problem reframed before the product conversation makes sense.",
        },
      ],
    },
    {
      id: "what-broke",
      label: "What broke",
      blocks: [
        {
          type: "para",
          text: "Trustpilot URL formats were inconsistent, so my first version missed valid review pages.",
        },
        {
          type: "para",
          text: "My first recency logic was wrong. Some pain was labeled acute even when the supporting quote was 10 months old.",
        },
        {
          type: "para",
          text: "A few prospects were already Sierra customers, including Nordstrom and Chime, so I removed them.",
        },
      ],
    },
    {
      id: "what-id-validate-next",
      label: "What I’d validate next",
      blocks: [
        {
          type: "para",
          text: "I’d test whether accounts with both customer pain and aligned investment signals produce higher replies or meetings than accounts with pain alone.",
        },
        {
          type: "para",
          text: "I’d also validate whether misaligned accounts are worth contacting at all, or whether they require too much education to be good near-term prospects.",
        },
      ],
    },
    {
      id: "what-i-learned",
      label: "What I learned",
      blocks: [
        {
          type: "para",
          text: "Pain and investment should be modeled separately before they are combined.",
        },
        {
          type: "para",
          text: "Pain tells you what customers are experiencing. Investment tells you how the company is mobilizing. The GTM insight comes from whether those two things line up.",
        },
      ],
    },
  ],
};

export default function Page() {
  return <CaseFile data={DATA} />;
}
