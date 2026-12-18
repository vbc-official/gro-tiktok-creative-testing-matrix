#!/usr/bin/env python3
"""Python runner and input validator for gro-tiktok-creative-testing-matrix."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
