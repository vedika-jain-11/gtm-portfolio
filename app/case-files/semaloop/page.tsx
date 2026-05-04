import type { Metadata } from "next";
import { CaseFile, type CaseFileData } from "../CaseFile";

export const metadata: Metadata = {
  title: "Case File 03 — QA signals for AI product reliability",
  description:
    "A Semaloop signal hunt for iOS app testing and release reliability.",
};

const DATA: CaseFileData = {
  caseLabel: "Case File 03",
  fileTab: "Dossier · Case 03",
  title: "QA signals for AI product reliability",
  subtitle:
    "A Semaloop signal hunt for iOS app testing and release reliability.",
  disclaimer:
    "Note: Semaloop is a Weekend Fund portfolio company. I’m helping the founders think through GTM and waiting for founder feedback before sending live emails.",
  status: "Active investigation",
  signalMaturity: "System built · founder feedback pending",
  tools: [
    "Clay",
    "app-store/company research",
    "QA enrichment",
    "product-behavior classification",
    "segment routing",
  ],
  sections: [
    {
      id: "the-question",
      label: "The question",
      blocks: [
        {
          type: "para",
          text: "How do you segment accounts for a product where the best buyers are not defined by company size, industry, or whether the company “uses AI,” but by how the product behaves?",
        },
      ],
    },
    {
      id: "the-context",
      label: "The context",
      blocks: [
        {
          type: "para",
          text: "Semaloop helps app developers test iOS app behavior in plain English instead of writing brittle selectors. It runs on real devices and adapts when the UI changes.",
        },
        {
          type: "para",
          text: "The product is not a generic testing tool for every app. It becomes much more valuable when app behavior is hard to assert directly, like voice, transcription, or generative AI.",
        },
        {
          type: "para",
          text: "That makes Semaloop an interesting GTM problem. Normal filters like company size, category, industry, and even “is this an AI company?” are too blunt. What matters is whether the product behaves in a way that makes traditional testing brittle.",
        },
      ],
    },
    {
      id: "the-signal-hypothesis",
      label: "The signal hypothesis",
      blocks: [
        {
          type: "para",
          text: "All of the companies in my list could technically be relevant. But the reason they would buy Semaloop differs depending on how their product breaks.",
        },
        {
          type: "para",
          text: "My working hypothesis became:",
        },
        {
          type: "subhead",
          text: "Segment = how the product breaks. Buyer = who owns the problem.",
        },
        {
          type: "para",
          text: "That was the unlock.",
        },
      ],
    },
    {
      id: "the-first-pass",
      label: "The first pass",
      blocks: [
        {
          type: "para",
          text: "My first cut was product-type driven: voice vs. generative.",
        },
        {
          type: "para",
          text: "That helped, but it was not enough. I realized I was mixing two different questions:",
        },
        {
          type: "bullets",
          items: [
            "What is the product failure mode?",
            "Who inside the company likely owns that failure mode?",
          ],
        },
        {
          type: "para",
          text: "QA presence was not a clean segment. Some generative apps had QA teams. Some voice apps did not. QA showed up across both segments and company sizes.",
        },
        {
          type: "para",
          text: "So I stopped treating QA as a segment and started treating it as a routing layer.",
        },
      ],
    },
    {
      id: "the-better-segmentation",
      label: "The better segmentation",
      blocks: [
        {
          type: "para",
          text: "I split the market by product failure mode:",
        },
        {
          type: "subhead",
          text: "Segment 1: Generative correctness",
        },
        {
          type: "para",
          text: "These are products where the core experience depends on AI-generated output: text, images, code, music, or summaries.",
        },
        {
          type: "para",
          text: "The pain is not just “is it broken?” It is: how do we know what correct looks like when the output changes every time?",
        },
        {
          type: "subhead",
          text: "Segment 2: Release reliability",
        },
        {
          type: "para",
          text: "These are products where the team knows what correct looks like, but manual testing does not scale.",
        },
        {
          type: "para",
          text: "The pain is regression risk: the product used to work, now it works worse, and users notice.",
        },
        {
          type: "para",
          text: "These segments can overlap. For outbound, I forced a primary segment based on what I could observe from the outside.",
        },
      ],
    },
    {
      id: "the-routing-logic",
      label: "The routing logic",
      blocks: [
        {
          type: "para",
          text: "I changed the routing logic to:",
        },
        {
          type: "process",
          label: "Routing",
          steps: [
            "QA signal exists → Release reliability",
            "Else, non-deterministic + screen-evaluable → Generative correctness",
            "Else → Unassigned",
          ],
        },
        {
          type: "para",
          text: "I chose this because QA presence was the stronger observable buying trigger. If a company is already investing in QA, the pain is likely more operational and release-driven.",
        },
      ],
    },
    {
      id: "what-i-built",
      label: "What I built",
      blocks: [
        {
          type: "para",
          text: "I added fields specifically for outbound personalization and routing:",
        },
        {
          type: "bullets",
          items: [
            "AI function: translation, summarization, video generation, speech feedback, etc.",
            "Screen-evaluable output: whether Semaloop can reasonably evaluate the output from what appears on screen.",
            "QA signal: whether the company has QA people or is hiring for QA roles.",
            "Release recency / notes: whether the company shipped recently or had a specific product update.",
          ],
        },
        {
          type: "para",
          text: "The goal was not just to score accounts. It was to make the rep’s next step obvious: which segment is this account in, why is it there, and what angle should the rep use?",
        },
      ],
    },
    {
      id: "what-broke",
      label: "What broke",
      blocks: [
        {
          type: "para",
          text: "My first segmentation was too product-type driven. “Voice” and “generative” were useful, but they did not cleanly map to buying motion.",
        },
        {
          type: "para",
          text: "The “AI vs. non-AI” filter was too broad. Plenty of AI apps do not have the testing problem Semaloop is built for.",
        },
        {
          type: "para",
          text: "Non-determinism was also too strict as a gate. Some mostly deterministic products still have real release reliability pain. Semaloop already has customers that prove this.",
        },
      ],
    },
    {
      id: "what-i-learned",
      label: "What I learned",
      blocks: [
        {
          type: "para",
          text: "The biggest lesson was that product behavior and buying trigger are not always the same thing.",
        },
        {
          type: "para",
          text: "A product can have a generative correctness problem, but the observable buying signal might be QA. Another product can be AI-heavy, but not screen-evaluable, which makes it a weaker first-batch fit for Semaloop.",
        },
        {
          type: "para",
          text: "The cleaner model is:",
        },
        {
          type: "subhead",
          text: "Segment by how the product breaks. Route by who owns the problem.",
        },
      ],
    },
    {
      id: "what-id-validate-next",
      label: "What I’d validate next",
      blocks: [
        {
          type: "para",
          text: "I’m waiting to sanity-check the logic with the Semaloop founders before sending live emails. Since Semaloop is a Weekend Fund portfolio company, this one is real for me, and I want to be careful before putting anything in front of prospects.",
        },
        {
          type: "para",
          text: "Once the logic is validated, I’d run manual sends first, compare replies by segment, and use founder feedback to refine the routing logic before scaling the motion.",
        },
      ],
    },
  ],
};

export default function Page() {
  return <CaseFile data={DATA} />;
}
