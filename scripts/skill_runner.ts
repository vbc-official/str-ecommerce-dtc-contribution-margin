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

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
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
