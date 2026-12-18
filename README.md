# Direct-to-Consumer (DTC) Ecommerce Unit Economics and Contribution Margin (Kinh tế học đơn vị và biên đóng góp cho thương mại điện tử DTC)

> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-ecommerce-dtc-contribution-margin` | **License:** MIT

- **EN:** Calculates true DTC ecommerce order and customer contribution margin after landed COGS, shipping, payment fees, returns, and paid acquisition (MER/ROAS) to prevent unprofitable scaling.
- **VI:** **Kinh tế học đơn vị và biên đóng góp cho thương mại điện tử DTC** - Tính toán chính xác biên đóng góp thực tế trên từng đơn hàng và khách hàng DTC sau giá vốn nhập kho, vận chuyển, phí thanh toán, đổi trả và chi phí quảng cáo (MER/ROAS) để tránh mở rộng lỗ.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Direct-to-Consumer (DTC) Ecommerce Unit Economics and Contribution Margin** (**Kinh tế học đơn vị và biên đóng góp cho thương mại điện tử DTC**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Scaling Meta, TikTok, or Google Shopping ad spend and needing to know the exact breakeven ROAS.
- Auditing why top-line Shopify/storefront revenue is growing while bank cash is shrinking.
- Evaluating bundle pricing, free-shipping thresholds, and wholesale vs DTC channel margins.

**Sample Prompts (EN / VI):**
- *"Use `str-ecommerce-dtc-contribution-margin` to execute Direct-to-Consumer (DTC) Ecommerce Unit Economics and Contribution Margin for my current project."*
- *"Áp dụng skill `str-ecommerce-dtc-contribution-margin` (Kinh tế học đơn vị và biên đóng góp cho thương mại điện tử DTC) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Direct-to-Consumer (DTC) Ecommerce Unit Economics and Contribution Margin."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Measure Contribution Margin 1 (CM1: Gross Margin after landed COGS), CM2 (after fulfillment/shipping/returns), and CM3 (after paid ad spend).
- Track Marketing Efficiency Ratio (MER = Total Revenue / Total Ad Spend) alongside platform ROAS to catch attribution inflation.
- Model cash tied up in inventory reorder cycles separately from P&L order profitability.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Order & AOV Data** | Gross sales, discounts, refunds/returns %, and Average Order Value (AOV). |
| **Landed COGS & Fulfillment** | Product manufacturing, freight/duties, pick-pack labor, packaging, and outbound shipping. |
| **Payment & Platform Fees** | Gateway fees (e.g., 2.9% + $0.30), Shopify/marketplace commissions, and 3PL storage. |
| **Ad Spend & Repeat Rate** | Total paid media spend, agency fees, and 60/90/180-day repeat purchase rates. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Order & AOV Data": "<Gross sales, discounts, refunds/returns %, and A>",
  "Landed COGS & Fulfillment": "<Product manufacturing, freight/duties, pick-pack>",
  "Payment & Platform Fees": "<Gateway fees (e.g., 2.9% + $0.30), Shopify/marke>",
  "Ad Spend & Repeat Rate": "<Total paid media spend, agency fees, and 60/90/1>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Compute Net Revenue and Landed COGS (CM1)
  - Start with Gross Order Value, subtract discounts and expected return/refund allowance to get Net Revenue.
  - Subtract true landed COGS (unit cost + inbound freight + customs/duties) to establish CM1.

### Step 2: Deduct Variable Fulfillment and Processing (CM2)
  - Subtract pick-and-pack fees, box/insert packaging, outbound shipping, and payment processing fees.
  - Calculate Breakeven ROAS = 1 / CM2 % (the minimum return on ad spend needed before losing money on first order).

### Step 3: Apply Paid Acquisition Cost (CM3)
  - Subtract Customer Acquisition Cost (or Ad Spend per Order) from CM2 to get true Contribution Margin 3 (CM3).
  - Compare first-order CM3 against 90-day and 180-day repeat cohort contribution to validate payback.

### Step 4: Audit MER and Cash Conversion
  - Compute blended MER (Total Net Sales / Total Marketing Spend) weekly to detect diminishing ad returns.
  - Check inventory days on hand and supplier deposit terms to ensure CM3 funds the next inventory PO.

### Step 5: Identify Margin Levers
  - Test raising free-shipping thresholds, bundling high-margin accessories, or renegotiating 3PL/freight rates.
  - Set hard ad-spend guardrails tied to CM3 % and MER floors.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- CM1 = Net Revenue - Landed COGS; CM2 = CM1 - Fulfillment - Shipping - Payment Fees - Return Cost.
- CM3 = CM2 - Paid Marketing Spend; Breakeven ROAS = 1 / (CM2 / Net Revenue).
- MER (Marketing Efficiency Ratio) = Total Net Revenue / Total Paid Ad Spend.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using factory unit cost without inbound freight, duties, and packaging, overstating gross margin by 10-15%.
- [!] Trusting platform-reported ROAS (which double-counts view-through conversions) instead of blended MER and CM3.
- [!] Offering site-wide 20% discounts plus free shipping on low-AOV orders, turning CM2 negative.

### Verification Checklist
- [ ] Order-level CM1, CM2, and CM3 waterfall model
- [ ] Breakeven ROAS and target MER guardrail table
- [ ] First-order vs 90/180-day cohort payback analysis
- [ ] AOV, bundle, and shipping-threshold margin optimization recommendations

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/str-ecommerce-dtc-contribution-margin.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\str-ecommerce-dtc-contribution-margin` (Windows) or `~/.gemini/config/plugins/str-ecommerce-dtc-contribution-margin` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/str-ecommerce-dtc-contribution-margin/` into `.agents/skills/str-ecommerce-dtc-contribution-margin` or `.claude/skills/str-ecommerce-dtc-contribution-margin`.

### Repository Layout / Cấu trúc tệp
```text
str-ecommerce-dtc-contribution-margin/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/str-ecommerce-dtc-contribution-margin/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
