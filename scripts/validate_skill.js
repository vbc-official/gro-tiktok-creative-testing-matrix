#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
