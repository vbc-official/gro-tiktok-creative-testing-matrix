import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "330",
  "slug": "gro-tiktok-creative-testing-matrix",
  "title": "Rapid TikTok Ads Creative Testing Matrix and Spark Ad Scaling",
  "description": "Designs a high-velocity TikTok Ads creative testing matrix, modular hook-body-CTA iteration workflow, and Spark Ad scaling protocol.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Creative Performance Metrics",
      "detail": "2-second view rate, 6-second view rate, average watch time, CTR, CVR, and CPA by video ID."
    },
    {
      "field": "Product Angles & Objections",
      "detail": "Top 3-5 customer pain points, desired outcomes, and purchase objections."
    },
    {
      "field": "Production Capacity",
      "detail": "Weekly volume of creator UGC videos, internal shoots, or modular edits available."
    },
    {
      "field": "Spark Ad Authorization Codes",
      "detail": "Active TikTok post authorization codes from brand or creator handles."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Build the Angle x Hook Testing Matrix",
      "actions": [
        "Define 3 core messaging angles (e.g., Problem-Agitation, Social Proof/Unboxing, Comparison/Us-vs-Them).",
        "Pair each angle with 3 distinct 2-second visual/verbal hooks to create a 9-variation test matrix."
      ]
    },
    {
      "stepTitle": "Isolate Creative Tests in Dedicated Ad Groups",
      "actions": [
        "Run broad targeting (geo, age, language only) in a dedicated Testing Campaign with even budget distribution.",
        "Limit each test ad group to 3-5 variations and run for 48-72 hours or 1.5x Target CPA spend."
      ]
    },
    {
      "stepTitle": "Diagnose Funnel Drop-Off by Video Second",
      "actions": [
        "Check 2-second and 6-second retention rates to separate weak hooks from weak body storytelling.",
        "Check CTR vs. Landing Page CVR to verify whether the ad over-promises or mismatches the landing page."
      ]
    },
    {
      "stepTitle": "Iterate Winners Modularly",
      "actions": [
        "Take the winning body/offer and pair it with 3 new opening hooks, captions, or trending native audio tracks.",
        "Retire losers decisively; never leave fatigued creatives draining budget."
      ]
    },
    {
      "stepTitle": "Graduate Winners to Spark Ad Scaling",
      "actions": [
        "Promote top-performing creator or brand organic posts as Spark Ads inside a separate Scaling Campaign.",
        "Monitor comment sentiment daily and pin high-trust social proof replies or FAQ responses."
      ]
    }
  ],
  "rules": [
    "Thumbstop / 2s Hook Rate Target: >= 30% of impressions.",
    "6s Hold Rate Target: >= 12-15% of impressions (or >= 40% of 2s viewers).",
    "Creative Refresh Cadence: Ship 3-5 new hooks/variants per week for every $5k-$10k/week in spend."
  ],
  "pitfalls": [
    "Running polished 16:9 horizontal brand videos cropped into vertical 9:16 with unreadable text.",
    "Placing critical text overlays in the bottom or right TikTok UI safe-zone where captions and icons cover them.",
    "Editing a winning ad group directly instead of duplicating winners into a scaling campaign."
  ],
  "checklist": [
    "Monthly Angle x Hook creative testing matrix spreadsheet.",
    "TikTok 9:16 safe-zone and modular brief template for creators.",
    "Diagnostic scorecard ranking active videos by Hook Rate, Hold Rate, CTR, and CPA.",
    "Spark Ad scaling checklist with comment moderation SOP."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
