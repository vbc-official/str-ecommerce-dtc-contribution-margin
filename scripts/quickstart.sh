#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="387"
SKILL_SLUG="str-ecommerce-dtc-contribution-margin"
REPO_URL="https://github.com/vbc-official/str-ecommerce-dtc-contribution-margin.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Order & AOV Data" "Gross sales, discounts, refunds/returns %, and Average Order Value (AOV)."
  printf '  - %s: %s\n' "Landed COGS & Fulfillment" "Product manufacturing, freight/duties, pick-pack labor, packaging, and outbound shipping."
  printf '  - %s: %s\n' "Payment & Platform Fees" "Gateway fees (e.g., 2.9% + $0.30), Shopify/marketplace commissions, and 3PL storage."
  printf '  - %s: %s\n' "Ad Spend & Repeat Rate" "Total paid media spend, agency fees, and 60/90/180-day repeat purchase rates."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Order-level CM1, CM2, and CM3 waterfall model"
  printf '%s\n' "2. [ ] Breakeven ROAS and target MER guardrail table"
  printf '%s\n' "3. [ ] First-order vs 90/180-day cohort payback analysis"
  printf '%s\n' "4. [ ] AOV, bundle, and shipping-threshold margin optimization recommendations"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
