#!/usr/bin/env python3
"""Python runner and input validator for str-ecommerce-dtc-contribution-margin."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "387",
  "slug": "str-ecommerce-dtc-contribution-margin",
  "title": "Direct-to-Consumer (DTC) Ecommerce Unit Economics and Contribution Margin",
  "description": "Calculates true DTC ecommerce order and customer contribution margin after landed COGS, shipping, payment fees, returns, and paid acquisition (MER/ROAS) to prevent unprofitable scaling.",
  "category": "Startup, SaaS & Business Finance",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Order & AOV Data",
      "detail": "Gross sales, discounts, refunds/returns %, and Average Order Value (AOV)."
    },
    {
      "field": "Landed COGS & Fulfillment",
      "detail": "Product manufacturing, freight/duties, pick-pack labor, packaging, and outbound shipping."
    },
    {
      "field": "Payment & Platform Fees",
      "detail": "Gateway fees (e.g., 2.9% + $0.30), Shopify/marketplace commissions, and 3PL storage."
    },
    {
      "field": "Ad Spend & Repeat Rate",
      "detail": "Total paid media spend, agency fees, and 60/90/180-day repeat purchase rates."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Compute Net Revenue and Landed COGS (CM1)",
      "actions": [
        "Start with Gross Order Value, subtract discounts and expected return/refund allowance to get Net Revenue.",
        "Subtract true landed COGS (unit cost + inbound freight + customs/duties) to establish CM1."
      ]
    },
    {
      "stepTitle": "Deduct Variable Fulfillment and Processing (CM2)",
      "actions": [
        "Subtract pick-and-pack fees, box/insert packaging, outbound shipping, and payment processing fees.",
        "Calculate Breakeven ROAS = 1 / CM2 % (the minimum return on ad spend needed before losing money on first order)."
      ]
    },
    {
      "stepTitle": "Apply Paid Acquisition Cost (CM3)",
      "actions": [
        "Subtract Customer Acquisition Cost (or Ad Spend per Order) from CM2 to get true Contribution Margin 3 (CM3).",
        "Compare first-order CM3 against 90-day and 180-day repeat cohort contribution to validate payback."
      ]
    },
    {
      "stepTitle": "Audit MER and Cash Conversion",
      "actions": [
        "Compute blended MER (Total Net Sales / Total Marketing Spend) weekly to detect diminishing ad returns.",
        "Check inventory days on hand and supplier deposit terms to ensure CM3 funds the next inventory PO."
      ]
    },
    {
      "stepTitle": "Identify Margin Levers",
      "actions": [
        "Test raising free-shipping thresholds, bundling high-margin accessories, or renegotiating 3PL/freight rates.",
        "Set hard ad-spend guardrails tied to CM3 % and MER floors."
      ]
    }
  ],
  "rules": [
    "CM1 = Net Revenue - Landed COGS; CM2 = CM1 - Fulfillment - Shipping - Payment Fees - Return Cost.",
    "CM3 = CM2 - Paid Marketing Spend; Breakeven ROAS = 1 / (CM2 / Net Revenue).",
    "MER (Marketing Efficiency Ratio) = Total Net Revenue / Total Paid Ad Spend."
  ],
  "pitfalls": [
    "Using factory unit cost without inbound freight, duties, and packaging, overstating gross margin by 10-15%.",
    "Trusting platform-reported ROAS (which double-counts view-through conversions) instead of blended MER and CM3.",
    "Offering site-wide 20% discounts plus free shipping on low-AOV orders, turning CM2 negative."
  ],
  "checklist": [
    "Order-level CM1, CM2, and CM3 waterfall model",
    "Breakeven ROAS and target MER guardrail table",
    "First-order vs 90/180-day cohort payback analysis",
    "AOV, bundle, and shipping-threshold margin optimization recommendations"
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
