#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
